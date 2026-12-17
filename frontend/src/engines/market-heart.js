import {
  Box3, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial,
  OctahedronGeometry, Raycaster, Shape, SphereGeometry, Vector3
} from 'three';
import { clamp, contactShadow, pathThrough, ribbonGeometry, smooth, tubing } from './market-materials.js';

function silhouette() {
  const shape = new Shape();
  shape.moveTo(0, -2.05);
  shape.bezierCurveTo(1.62, -.94, 2.03, .04, 1.91, .96);
  shape.bezierCurveTo(1.8, 2.08, .68, 2.04, -.08, 1.14);
  shape.bezierCurveTo(-.66, 1.9, -1.83, 1.93, -1.95, .83);
  shape.bezierCurveTo(-2.06, -.18, -1.18, -1.46, 0, -2.05);
  return shape;
}

export function marketGlyphs(materials) {
  const { silver, ceramic, light, glass } = materials;
  const crypto = new Group();
  for (const [size, y, mat] of [[.31,.1,glass],[.19,-.23,silver]]) {
    const shard = new Mesh(new OctahedronGeometry(size),mat);
    shard.scale.set(.78,1.26,.78);
    shard.position.y=y;
    crypto.add(shard);
  }
  const forex = new Group();
  for (const side of [-1,1]) {
    const line = pathThrough([[-.3*side,.14*side,0],[.08*side,.14*side,0],[.31*side,.14*side,0]]);
    forex.add(tubing(line,.031,silver,8));
    const arrow = new Mesh(new CylinderGeometry(0,.093,.16,4),ceramic);
    arrow.rotation.z=-Math.PI/2*side;
    arrow.position.set(.26*side,.14*side,0);
    forex.add(arrow);
  }
  const equities = new Group();
  for (let i=0; i<3; i++) {
    const y = (i-1)*.16;
    const body = new Mesh(new CylinderGeometry(.071,.071,.26,6),i===1?glass:silver);
    body.position.set(i*.19-.19,y,0);
    const wick = new Mesh(new CylinderGeometry(.017,.017,.45,8),light);
    wick.position.copy(body.position);
    equities.add(body,wick);
  }
  const ingot = new Shape();
  ingot.moveTo(-.28,-.16); ingot.lineTo(.28,-.16); ingot.lineTo(.21,.14);
  ingot.lineTo(-.2,.14); ingot.closePath();
  const commodity = new Group();
  const bar = new Mesh(new ExtrudeGeometry(ingot,{depth:.11,bevelSize:.038,bevelThickness:.034,bevelSegments:3,steps:1}),silver);
  commodity.add(bar);
  return [crypto,forex,equities,commodity];
}

export function buildHeart(root, compact, sound, materials) {
  const skin = new Group();
  const assembly = new Group();
  root.add(assembly);
  assembly.add(skin);
  const { silver, ceramic, graphite, glass, foil } = materials;
  [silver, ceramic, glass, foil].forEach(material => { material.side=DoubleSide; material.forceSinglePass=true; });
  const outline = silhouette();
  const parts = [];
  const count = compact ? 28 : 42;
  const full = Math.PI * 2;
  const spine = new Vector3(-.16, .02, 0);
  const hullPoint = (phase, sweep, lift) => {
    const edge = outline.getPoint(((phase % 1)+1)%1);
    const radius = Math.sin(sweep);
    const belly = Math.cos(sweep) * (sweep<Math.PI/2 ? 1.22 : .72);
    return new Vector3(
      spine.x + (edge.x-spine.x)*radius + .16*Math.sin(sweep*2),
      spine.y + (edge.y-spine.y)*radius,
      belly + edge.x*.09*radius + .14*Math.sin(edge.y*1.22)*radius + lift
    );
  };
  const body = new SphereGeometry(1,compact?48:72,compact?24:36);
  const vertices = body.attributes.position, uv = body.attributes.uv;
  for (let i=0; i<vertices.count; i++) {
    const point = hullPoint(uv.getX(i),(1-uv.getY(i))*Math.PI,-.016);
    vertices.setXYZ(i,point.x*.972,point.y*.979,point.z*.954);
  }
  body.computeVertexNormals();
  const core = new Mesh(body,graphite);
  skin.add(core);
  for (let i=0; i<count; i++) {
    const phase=(i+.5)/count;
    const start = .19 + .072*Math.sin(i*2.2);
    const length = 2.66 - .13*Math.cos(i*1.7);
    const sample = (travel, across, bevel) => {
      const t = travel/length;
      const seam = phase + .081*Math.sin(t*2.95) - .054*t;
      const turn = .82 + .1*Math.sin(t*Math.PI*2+i*.58);
      const crown = .055*Math.sin(t*Math.PI) + .022*Math.sin(i*1.49);
      return hullPoint(seam + across*turn, start+travel,
        crown + bevel*Math.max(.38,Math.sin(t*Math.PI)) - Math.abs(across)*2.4);
    };
    const width = (.55+.028*Math.sin(i*2.7))/count;
    const home = sample(length*.51,0,0);
    const plate = ribbonGeometry(sample,length,width,compact?34:52,compact?8:12,.027);
    plate.translate(-home.x,-home.y,-home.z);
    const material = i%11===3 || i%11===4 ? foil : i%7<3 ? silver : i%8===6 ? glass : ceramic;
    const mesh = new Mesh(plate,material);
    mesh.position.copy(home);
    skin.add(mesh);
    const seed = Math.sin(i*2.13+.44);
    const burst = new Vector3(home.x*.55 + seed*.16,home.y*.46 + seed*.19,.29+.52*Math.cos(i*.89));
    parts.push({mesh,home,burst,seed,phase:i/count});
  }

  const ridges = [
    [[-.12,-1.69,.51],[-.60,-.96,.90],[-.54,-.10,1.17],[-.25,.61,1.20],[-.04,1.12,.89],[-.25,1.51,.47]],
    [[-.14,-1.65,.52],[-.08,-1.22,.75],[.26,-.62,.99],[.47,.12,1.05],[.54,.89,.84],[.89,1.53,.43]],
    [[-.62,.16,1.04],[-1.02,.50,1.02],[-1.15,.98,.91],[-.91,1.44,.58],[-.63,1.57,.38]]
  ];
  ridges.forEach((points,i)=>{
    const curve = pathThrough(points);
    const center = curve.getPoint(.5);
    const ridge = ribbonGeometry((distance, across, bevel)=>{
      const point = curve.getPoint(distance);
      const tangent = curve.getTangent(distance);
      return point.set(point.x-tangent.y*across,point.y+tangent.x*across,point.z+bevel);
    },1,i===0?.069:.047,40,8,.032);
    ridge.translate(-center.x,-center.y,-center.z);
    const mesh = new Mesh(ridge,i===0?silver:i===1?glass:foil);
    mesh.position.copy(center);
    skin.add(mesh);
    parts.push({mesh,home:center,burst:new Vector3((i-1)*.56,.34,.40),seed:i-.7,phase:.19+i*.25});
  });
  const proxy = new Mesh(
    new ExtrudeGeometry(outline,{depth:1.61,bevelEnabled:false,curveSegments:32}),
    new MeshBasicMaterial({visible:false,side:DoubleSide})
  );
  proxy.position.z=-.65;
  skin.add(proxy);

  const satellites = marketGlyphs(materials);
  assembly.add(...satellites);
  const positions=[[-2.08,.77,-.22],[2.08,.68,-.51],[-1.96,-1.02,-.41],[1.85,-1.25,-.24]];
  satellites.forEach((item,i)=>{
    item.position.set(...positions[i]);
    item.scale.setScalar(.58);
  });
  const bounds = new Box3().setFromObject(assembly).expandByVector(new Vector3(.22,.20,.28));
  const shadow=contactShadow(6.4,4.5);
  shadow.position.set(0,-2.16,.28);
  root.add(shadow);
  const raycaster=new Raycaster();
  const hitLocal=new Vector3(), flow=new Vector3();
  const hits=[];
  let power=0,touchUntil=0,lastHit=-Infinity,started=0,soundAt=-10,status='idle';
  const receive = (point,camera) => {
    proxy.updateWorldMatrix(true,false);
    raycaster.setFromCamera(point,camera);
    hits.length=0;
    const hit=raycaster.intersectObject(proxy,false,hits)[0];
    if (hit) hitLocal.copy(skin.worldToLocal(hit.point));
    return Boolean(hit);
  };

  return {
    receive,bounds,
    tap(time) { touchUntil=time+1.11; },
    reset() { power=0; touchUntil=0; lastHit=-Infinity; status='idle'; },
    update({dt,time,pointer,camera,progress,stage}) {
      if (pointer.inside && pointer.mode==='mouse' && receive(pointer.ndc,camera)) lastHit=time;
      const open=(pointer.mode==='mouse' && time-lastHit<.11) || time<touchUntil;
      if (open && (status==='idle' || status==='reassemble')) {
        started=time;
        if(time-soundAt>.48) sound('fracture');
        soundAt=time;
        status='impulse';
      } else if (!open && status!=='idle' && status!=='reassemble') {
        status='reassemble';
        if (time-soundAt>.35) sound('reassemble');
      }
      if (open && time-started>.09) status=time-started>.57?'suspended':'fracture';
      if (!open && power<.013) status='idle';
      power=status==='idle'?0:power+((open?1:0)-power)*(1-Math.exp(-dt*(open?5.3:6.3)));
      if (stage.dataset.heartState!==status) stage.dataset.heartState=status;
      const pulse=smooth(.24,1.67,progress);
      const transfer=smooth(.81,2.19,progress);
      const beat = .017*Math.pow(Math.max(0,Math.sin(time*1.9)),7);
      skin.scale.setScalar(1+beat*(1-pulse));
      skin.rotation.set(.07+pointer.y*.09+pulse*.21,-.19+pointer.x*.13+pulse*.37,-.11+Math.sin(time*.64)*.024);
      core.scale.setScalar(1-.69*Math.max(power,pulse));
      core.visible=transfer<.85;


      for (const {mesh,home,burst,seed,phase,rest} of parts) {
        const distance=Math.min(5,Math.hypot(hitLocal.x-home.x,hitLocal.y-home.y));
        const local=clamp(power-distance*.042*(1-smooth(0,.65,power)))*(1-distance*.05);
        const split=smooth(.23+phase*.38,1.6+phase*.24,progress);
        flow.set(
          (1.5+Math.cos(phase*full)*1.7)*transfer+(pointer.x*.29+Math.sin(time*1.7+seed*3)*.063)*local,
          Math.sin(phase*full+transfer*2.2)*1.38*transfer+pointer.y*.23*local,
          -(11.7+phase*6.3)*transfer
        );
        mesh.position.copy(home).addScaledVector(burst,local*.76+split*.96).add(flow);
        mesh.rotation.set((rest?.x??0)+seed*(local*.54+split*.87),(rest?.y??0)+seed*(local*.30+split*1.24),
          (rest?.z??0)+seed*(local*.23+split*.57));
        mesh.scale.setScalar(1-.89*transfer);
      }
      satellites.forEach((item,i)=>{
        const [x,y,z]=positions[i];
        item.position.set(x+pointer.x*.12+Math.sin(time*.8+i)*.13+pulse*1.6,y+Math.sin(time*.86+i)*.13,z-transfer*7);
        item.rotation.set(.19, Math.sin(time*.68+i)*.27, .12*(i-1));
        item.scale.setScalar(.58-transfer*.39);
      });
      shadow.material.opacity=1-pulse;
    }
  };
}

