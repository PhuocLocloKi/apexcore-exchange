import {
  ACESFilmicToneMapping, AmbientLight, CanvasTexture, Color, DirectionalLight, EquirectangularReflectionMapping,
  FogExp2, Group, MathUtils, PerspectiveCamera, PMREMGenerator, Scene, SRGBColorSpace, Vector2, Vector3, WebGLRenderer
} from 'three';
import { buildHeart } from './market-heart.js';
import { buildLab } from './market-lab.js';
import { buildArchitecture, buildCurrent, buildMarketWorld, buildWorkspace, buildMark, stations } from './market-world-art.js';
import { clamp, marketMaterials, pathThrough, smooth } from './market-materials.js';
function environment(renderer) {
  const canvas = document.createElement('canvas');
  canvas.width=256;
  canvas.height=128;
  const context=canvas.getContext('2d');
  context.fillStyle='#302443';
  context.fillRect(0,0,256,128);
  for(const [color,x,y,width,height] of [
    ['#f0e6ff',18,24,38,63], ['#a78be3',83,12,50,15],
    ['#7656e8',168,45,37,54], ['#faf4ff',226,25,9,65]
  ]) {
    context.fillStyle=color;
    context.fillRect(x,y,width,height);
  }
  const source=new CanvasTexture(canvas);
  source.colorSpace=SRGBColorSpace;
  source.mapping=EquirectangularReflectionMapping;
  const pmrem=new PMREMGenerator(renderer);
  const target=pmrem.fromEquirectangular(source);
  source.dispose();
  pmrem.dispose();
  return target;
}

const shots = [
  { eye: [.96,.48,9.25], focus: [0,.06,stations[0]], progress: 0, aspect: 1.15, framing:.96 },
  { eye: [1.95,.46,3.1], focus: [1.08,.10,stations[1]+4.1], progress: 1, aspect: 1.25, framing:.64 },
  { eye: [3.42,1.82,stations[2]+7.8], focus: [1.4,.10,stations[2]], progress: 2, aspect: 1.30 },
  { eye: [2.62,1.82,stations[3]+10.8], focus: [.92,.55,stations[3]], progress: 3, aspect: 1.5, framing:.94 },
  { eye: [-.3,1.5,stations[4]+6], focus: [-1.12,.08,stations[4]], progress: 4, aspect: 1.16 },
  { eye: [2.35,1.24,stations[5]+6.7], focus: [1.24,.04,stations[5]], progress: 4.34, aspect: 1.18 },
  { eye: [.38,1.52,stations[6]+6.6], focus: [-.61,.1,stations[6]], progress: 4.67, aspect: 1.18 },
  { eye: [.82,.92,stations[7]+8.8], focus: [0,.34,stations[7]], progress: 5, aspect: 1.18 }
];

const cameraRail = pathThrough(shots.map(shot => shot.eye));
const focusRail = pathThrough(shots.map(shot => shot.focus));

function disposeScene(scene, shared) {
  const geometries = new Set(), materials = new Set(Object.values(shared)), textures = new Set();
  scene.traverse(object => {
    if (object.geometry) geometries.add(object.geometry);
    if (object.isInstancedMesh) object.dispose();
    for (const material of [].concat(object.material || [])) materials.add(material);
  });
  for (const material of materials) {
    for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
  }
  for (const resource of [...geometries, ...materials, ...textures]) resource.dispose();
}

export function mountMarketScenes(world, sound) {
  const canvas = document.createElement('canvas');
  canvas.className = 'market-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const smallDevice = matchMedia('(max-width: 850px), (pointer: coarse)').matches || navigator.deviceMemory <= 4;
  const context = canvas.getContext('webgl2', {alpha: true, antialias: false, powerPreference: 'low-power'});
  if (!context) return null;
  const adapterInfo = context.getExtension('WEBGL_debug_renderer_info');
  const software = adapterInfo && /SwiftShader|llvmpipe|software/i.test(context.getParameter(adapterInfo.UNMASKED_RENDERER_WEBGL));
  const compact = smallDevice || software;

  const renderer = new WebGLRenderer({canvas, context, alpha: true});
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.21;
  renderer.transmissionResolutionScale = .55;
  const scene = new Scene();
  const colorDark = new Color('#100b1b'), colorLight = new Color('#b4a4cb');
  scene.fog = new FogExp2(colorDark, .058);
  let studio = environment(renderer);
  scene.environment = studio.texture;
  const key = new DirectionalLight('#fbf1ff', 2.94);
  const fill = new DirectionalLight('#b4a2dd', 1.30);
  const rim = new DirectionalLight('#b49aff', 3.1);
  key.position.set(3,6,5);
  fill.position.set(-5,1,4);
  rim.position.set(-3,3,-6);
  scene.add(key, fill, rim, new AmbientLight('#ded2ef', .79));

  const shared = marketMaterials(compact);
  const roots = shots.map(({focus}) => {
    const root = new Group();
    root.position.set(focus[0], 0, focus[2]);
    scene.add(root);
    return root;
  });
  const heart = buildHeart(roots[0], compact, sound, shared);
  const current = buildCurrent(scene, compact);
  const landscape = buildArchitecture(scene, shared, compact);
  roots[2].scale.setScalar(1.17);
  let atlas, lab, workspace, mark;

  const stages = [...world.querySelectorAll('[data-shot]')];
  const heartStage = stages[0];
  const stillLabel = heartStage.getAttribute('aria-label');
  const backdrop = world.querySelector('.world-backdrop');
  backdrop.append(canvas);
  const camera = new PerspectiveCamera(36,1,.12,88);
  const look = new Vector3();
  const corners = [];
  for (const x of [heart.bounds.min.x,heart.bounds.max.x]) {
    for (const y of [heart.bounds.min.y,heart.bounds.max.y]) {
      for (const z of [heart.bounds.min.z,heart.bounds.max.z]) corners.push(new Vector3(x,y,z));
    }
  }
  const eyePoint = new Vector3();
  const lifetime = new AbortController();
  const events = {signal:lifetime.signal};
  const passive = {...events, passive:true};
  const pointer = {ndc:new Vector2(),x:0,y:0,inside:false,mode:'none'};
  let hover = null, tap = null, width = 0, height = 0, frame = 0, previous = 0, time = 0;
  let bounds = [], position = null, affected = true, lost = false, shown = false;
  let slowFrames = 0, measuredFrames = 0, sample = 0;
  let lastCue = -Infinity, lastProgress = 0;
  let ratio = Math.min(devicePixelRatio,software ? .82 : compact ? 1.1 : 1.45);
  const debug = import.meta.env.DEV;

  function ready(value) {
    shown = value;
    world.classList.toggle('world-ready',value);
    heartStage.setAttribute('role',value ? 'button' : 'img');
    heartStage.setAttribute('aria-label',value ? heartStage.dataset.interactiveLabel : stillLabel);
    if (value) heartStage.tabIndex = 0;
    else heartStage.removeAttribute('tabindex');
  }

  function measure() {
    const scroll = window.scrollY;
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight;
    if (width !== viewportWidth || height !== viewportHeight) {
      width = viewportWidth;
      height = viewportHeight;
      renderer.setPixelRatio(ratio);
      renderer.setSize(width,height,false);
      camera.aspect = width/height;
    }
    const max = document.documentElement.scrollHeight-height;
    bounds = stages.map((stage,index) => {
      const rect = stage.getBoundingClientRect();
      const center = rect.top+scroll+rect.height/2;
      const stop = index === 0 ? 0 : index === stages.length-1 ? max : clamp(center-height*.5,0,max);
      return {center, stop, left:rect.left, width:rect.width, height:rect.height};
    });
    affected = false;
  }

  function sampleShot(scroll) {
    let shot = 0;
    while (shot < bounds.length-2 && scroll > bounds[shot+1].stop) shot++;
    const from = bounds[shot], to = bounds[shot+1];
    return shot+clamp((scroll-from.stop)/Math.max(1,to.stop-from.stop));
  }

  function track(x, y) {
    pointer.ndc.set(x/width*2-1,1-y/height*2);
  }

  function request() {
    if (!frame && !lost && !document.hidden) frame=requestAnimationFrame(draw);
  }

  function draw(now) {
    frame = 0;
    if (lost || document.hidden) return;
    if (affected) measure();
    if (!width || !height) return;
    const scroll = window.scrollY;
    const interval = previous ? now-previous : 16.7;
    const dt = Math.min(interval,100)/1000;
    const replayDt = Math.min(interval,240)/1000;
    previous = now;
    time += dt;
    const target = sampleShot(scroll);
    const delta = position === null ? 0 : Math.abs(target-position);
    const damping = 1-Math.exp(-13*dt);
    position = position === null || delta < .001 || delta > 1.7 ? target : MathUtils.lerp(position,target,damping);
    const index = Math.min(Math.floor(position),shots.length-2);
    const mix = position-index;
    const from = bounds[index], to = bounds[index+1];
    const progress = MathUtils.lerp(shots[index].progress,shots[index+1].progress,mix);
    const centerX = MathUtils.lerp(from.left+from.width/2,to.left+to.width/2,mix);
    const centerY = clamp(MathUtils.lerp(from.center,to.center,mix)-scroll,height*.23,height*.83);
    const stageHeight = MathUtils.lerp(from.height,to.height,mix);
    const stageWidth = MathUtils.lerp(from.width,to.width,mix);
    const artAspect = MathUtils.lerp(shots[index].aspect,shots[index+1].aspect,mix);

    pointer.inside = Boolean(hover?.heart && progress < .57);
    if (hover) track(hover.x,hover.y);
    const pointerX = hover ? pointer.ndc.x : 0;
    const pointerY = hover ? pointer.ndc.y : 0;
    pointer.x = MathUtils.lerp(pointer.x,pointerX,damping);
    pointer.y = MathUtils.lerp(pointer.y,pointerY,damping);
    cameraRail.getPoint(position/(shots.length-1),camera.position);
    focusRail.getPoint(position/(shots.length-1),look);
    camera.position.x += pointer.x*.23;
    camera.position.y += pointer.y*.13;
    camera.lookAt(look);
    camera.updateMatrixWorld();
    const framing = MathUtils.lerp(shots[index].framing ?? 1,shots[index+1].framing ?? 1,mix);
    camera.zoom = clamp(Math.min(stageHeight,stageWidth/artAspect)/height*1.22*framing,.17,1.15);
    if (position < .48) {
      // Fit the authored silhouette and its fracture margin into the stage and below the sticky header.
      const plane = Math.tan(MathUtils.degToRad(camera.fov/2))*height;
      const safeY = Math.min(stageHeight*.87,2*(centerY-(width<=1024?60:72)-16));
      let fit = camera.zoom;
      for (const corner of corners) {
        eyePoint.copy(corner).applyMatrix4(camera.matrixWorldInverse);
        const distance = -eyePoint.z;
        fit = Math.min(fit,stageWidth*.88*distance/(Math.abs(eyePoint.x)*plane),
          Math.max(48,safeY)*distance/(Math.abs(eyePoint.y)*plane));
      }
      camera.zoom = MathUtils.lerp(fit,camera.zoom,smooth(.06,.48,position));
    }
    camera.setViewOffset(width,height,width/2-centerX,height/2-centerY,width,height);

    const lightTheme = document.documentElement.dataset.theme === 'light';
    scene.fog.color.copy(lightTheme ? colorLight : colorDark);
    scene.fog.density = .05 + .009*smooth(2.3,3.4,progress);
    rim.intensity = 3.1 + 1.15*smooth(.17,1.17,progress)*(1-smooth(1.25,2.2,progress)) + pointer.x*.19;
    roots.forEach((root,i) => {
      root.visible = i===0 ? progress<2.11 : (i!==1 && Math.abs(position-i)<1.13);
    });
    roots[3].visible = position>2.43 && position<3.85;
    roots[7].visible = position>6.42;
    if (roots[0].visible) heart.update({dt,time,pointer,camera,progress,stage:heartStage});
    if (roots[2].visible) {
      atlas ??= buildMarketWorld(roots[2],compact,shared);
      atlas.update(time,pointer,progress);
    }
    if (roots[3].visible) {
      lab ??= buildLab(roots[3],compact,shared);
      lab.update(smooth(2.43,3.02,progress),pointer,replayDt);
    }
    if (position>2.5 && position<7) {
      workspace ??= buildWorkspace(roots.slice(4,7),shared);
      const feature = hover?.workspace ?? document.activeElement?.dataset.workspace;
      const active = ['markets','trade','wallet'].indexOf(feature);
      workspace.update(time,pointer,progress,active,roots[5].visible ? replayDt : 0);
    }
    if (roots[7].visible) {
      mark ??= buildMark(roots[7],shared);
      mark.update(progress);
    }
    if (delta < .6 && time-lastCue > 1.2 &&
        ((lastProgress < 1.92 && progress >= 1.92) || (lastProgress < 2.95 && progress >= 2.95))) {
      sound('signal');
      lastCue=time;
    }
    lastProgress=progress;
    landscape.update(replayDt,time,pointer,progress);
    current.update(progress,time);
    renderer.render(scene,camera);
    if (!shown) ready(true);

    if (debug) {
      const data = world.dataset;
      data.position = position.toFixed(3);
      data.chapter = stages[Math.round(position)].dataset.shot;
      data.camera = camera.position.toArray().map(value=>value.toFixed(2)).join(',');
      data.calls = renderer.info.render.calls;
      data.triangles = renderer.info.render.triangles;
      data.candle = JSON.stringify({index:landscape.replay.index,tick:landscape.replay.tick,...landscape.replay.forming});
      if (lab && roots[3].visible) data.labCandle = JSON.stringify({index:lab.replay.index,...lab.replay.forming});
      else delete data.labCandle;
      data.quality = compact ? 'compact' : ratio < 1 ? 'adaptive' : 'full';
      data.dpr = ratio.toFixed(2);
    }

    if (interval < 1500 && position < 6.999) {
      measuredFrames++;
      sample += interval;
      if (interval > 27) slowFrames++;
      if (measuredFrames >= 50) {
        if (sample/measuredFrames > 26 && slowFrames/measuredFrames > .6 && ratio>.68) {
          ratio = Math.max(.67,ratio*.83);
          renderer.setPixelRatio(ratio);
          renderer.setSize(width,height,false);
        }
        measuredFrames = slowFrames = sample = 0;
      }
    }
    if (position < 6.999 || delta > .001 || Math.abs(pointer.x-pointerX)+Math.abs(pointer.y-pointerY)>.015) request();
    else previous = 0;
  }

  function clearInput() {
    hover = tap = null;
    heart.reset();
    heartStage.dataset.heartState = 'idle';
  }

  const resize = new ResizeObserver(() => { affected = true; request(); });
  resize.observe(world);
  for (const stage of stages) resize.observe(stage);
  const theme = new MutationObserver(request);
  theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

  world.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    pointer.mode = 'mouse';
    hover = {
      x:event.clientX,y:event.clientY,heart:heartStage.contains(event.target),
      workspace:event.target.closest('[data-workspace]')?.dataset.workspace
    };
    request();
  },passive);
  world.addEventListener('pointerleave',()=>{ hover=null; request(); },events);
  heartStage.addEventListener('pointerdown',event=>{
    if (!event.isPrimary) { tap = null; return; }
    if (!shown || position >= .57 || event.pointerType === 'mouse') return;
    track(event.clientX,event.clientY);
    if (heart.receive(pointer.ndc,camera)) tap = {id:event.pointerId,x:event.clientX,y:event.clientY};
    hover = null;
    pointer.mode = event.pointerType;
  },passive);
  heartStage.addEventListener('pointerup',event=>{
    const origin = tap;
    tap = null;
    if (!origin || origin.id!==event.pointerId || position>=.57 ||
        Math.hypot(event.clientX-origin.x,event.clientY-origin.y)>8) return;
    track(event.clientX,event.clientY);
    if (heart.receive(pointer.ndc,camera)) heart.tap(time);
  },passive);
  heartStage.addEventListener('pointercancel',()=>{tap=null;},events);
  heartStage.addEventListener('keydown', event => {
    if (!shown || event.repeat || !['Enter',' '].includes(event.key)) return;
    event.preventDefault();
    if (position >= .57) {
      window.scrollTo(0,0);
      position = null;
    }
    pointer.mode='keyboard';
    heart.tap(time);
    request();
  },events);

  window.addEventListener('scroll',request,passive);
  window.addEventListener('resize',()=>{affected=true;request();},passive);
  window.addEventListener('blur',clearInput,events);
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame=previous=0;
      clearInput();
    } else {
      position=null;
      request();
    }
  },events);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    lost = true;
    cancelAnimationFrame(frame);
    frame=previous=0;
    clearInput();
    ready(false);
  },events);
  canvas.addEventListener('webglcontextrestored',()=>{
    studio.dispose();
    studio=environment(renderer);
    scene.environment=studio.texture;
    lost=false;
    position=null;
    affected=true;
    request();
  },events);
  request();

  return () => {
    lifetime.abort();
    resize.disconnect();
    theme.disconnect();
    cancelAnimationFrame(frame);
    disposeScene(scene,shared);
    studio.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    ready(false);
    canvas.remove();
  };
};
