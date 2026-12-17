import {
  BufferGeometry, CylinderGeometry, ExtrudeGeometry, Group, IcosahedronGeometry, InstancedMesh, LineBasicMaterial,
  LineSegments, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, Object3D, PlaneGeometry, Shape, SphereGeometry,
  TorusGeometry, Vector3
} from 'three';
import { marketGlyphs } from './market-heart.js';
import { pathThrough, smooth, tubing } from './market-materials.js';
import { buildCandles } from './market-candles.js';
import { demoPortfolio } from '../../js/demo-portfolio.js';

export const stations = [0, -7, -17, -28, -39, -47, -55, -64];

export function buildArchitecture(scene, materials, compact) {
  const floor = new Mesh(new PlaneGeometry(90,126),new MeshPhysicalMaterial({
    color:'#120f19',metalness:.24,roughness:.80,roughnessMap:materials.graphite.roughnessMap,envMapIntensity:.45
  }));
  floor.rotation.x=-Math.PI/2;
  floor.position.set(0,-3.9,-24);
  scene.add(floor);
  const seams=[];
  for (let z=7;z>=-79;z-=3.3) seams.push(new Vector3(-19,-3.88,z),new Vector3(19,-3.88,z));
  for (let x=-20;x<=20;x+=2.65) seams.push(new Vector3(x,-3.88,8),new Vector3(x,-3.88,-83));
  scene.add(new LineSegments(new BufferGeometry().setFromPoints(seams),
    new LineBasicMaterial({color:'#655285',transparent:true,opacity:.20})));
  const count = compact ? 24 : 48;
  const bands = [
    {x:6.1,y:-2.48,z:-43,angle:-1.60,width:.34,height:.19,tint:.66,length:72,offset:19},
    {x:-8.1,y:-3.14,z:-42,angle:-1.50,width:.27,height:.15,tint:.38,length:82,offset:8},
    {x:15.4,y:-2.05,z:-34,angle:.85,width:.26,height:.19,tint:.58,length:67,offset:3}
  ].map(({x,y,z,angle,width,height,tint,length,offset}, i) => {
    const lane = new Group();
    lane.position.set(x,y,z);
    lane.rotation.y = angle;
    scene.add(lane);
    const candles = buildCandles(lane,{count,step:length/(count-1),width,height,tint,offset,phase:i*4});
    return {lane,candles,x,y,angle};
  });
  const silhouettes=new Group();
  silhouettes.position.set(6,-3.67,stations[3]-4.4);
  scene.add(silhouettes);
  const torso=new CylinderGeometry(.075,.11,.34,7),head=new SphereGeometry(.058,10,8),leg=new CylinderGeometry(.025,.04,.27,6);
  for(let i=0;i<(compact?3:6);i++) {
    const person=new Group();
    const body=new Mesh(torso,materials.graphite);
    const face=new Mesh(head,materials.graphite);
    face.position.y=.235;
    person.add(body,face);
    for(const sign of [-1,1]) {
      const limb = new Mesh(leg,materials.graphite);
      limb.position.set(.047*sign,-.283,.014*sign);
      limb.rotation.z=.12*sign;
      person.add(limb);
    }
    person.position.set(i*.57-1.7,.4,Math.sin(i)*1.13);
    person.rotation.y=i*.71;
    silhouettes.add(person);
  }
  return {
    replay: bands[0].candles.replay,
    update(dt,time,pointer,progress) {
      for (const [i,{lane,candles,x,y,angle}] of bands.entries()) {
        const influence = (.16-i*.04)*(1-smooth(4.8,5,progress));
        lane.position.x = x + pointer.x*influence;
        lane.position.y = y + (pointer.y + Math.sin(time*.42+i)*.3)*influence;
        lane.rotation.y = angle + pointer.x*.009;
        candles.update(dt);
      }
    }
  };
}

export function buildCurrent(scene, compact) {
  const ends = [[.92,-1.65,.7],[2.83,-1.76,-5],[2.8,-1.68,-11],[1.65,-1.54,-17.7],
    [-.4,-1.92,-22],[.42,-2.05,-28.8],[-1.7,-1.65,-34],[-2.9,-1.66,-39.8],[2.75,-1.59,-47.9],
    [-2.6,-1.58,-55.8],[-2.65,-1.52,-60],[0,-1.38,-65.1]];
  const root = new Group();
  scene.add(root);
  const routes = [];
  for (let i=0;i<(compact?2:3);i++) {
    const curve=pathThrough(ends.map(([x,y,z],j)=>[
      x+Math.sin(i*.58+j*.94)*(1-j/(ends.length-1))*.30,
      y+Math.cos(i*.51+j*.74)*(1-j/(ends.length-1))*.16,z
    ]));
    const mat=new MeshBasicMaterial({color:i===0?'#ad8cf6':'#8372c5',transparent:true,opacity:i===0?.47:.21,depthWrite:false});
    const trace=tubing(curve,i===0?.016:.008,mat,200,5);
    root.add(trace);
    routes.push(curve);
  }
  const glint=new MeshBasicMaterial({color:'#dfccff',transparent:true,opacity:.82});
  const packets=new InstancedMesh(new IcosahedronGeometry(1,0),glint,compact?20:34);
  packets.frustumCulled=false;
  root.add(packets);
  const pose=new Object3D();
  return {
    update(progress,time) {
      const spread = .22+smooth(.15,.9,progress)*.78;
      root.visible = progress>.045;
      for(let i=0;i<packets.count;i++) {
        const route = routes[i%routes.length];
        const along = ((.038*i + .034*time + progress*.153) % 1);
        route.getPoint(along,pose.position);
        pose.scale.setScalar((.011+.023*(i%5)/4)*spread*smooth(0,.05,along)*(1-smooth(.96,1,along)));
        pose.updateMatrix();
        packets.setMatrixAt(i,pose.matrix);
      }
      packets.instanceMatrix.needsUpdate=true;
    }
  };
}

export function buildMarketWorld(root, compact, materials) {
  const cluster = new Group();
  const { graphite, silver, ceramic, glass } = materials;
  const glyphs = marketGlyphs(materials);
  const hubs = [[-1.48,.68,-.12],[1.63,.71,-.27],[-1.29,-.71,.27],[1.38,-.69,.24]];
  const feeders = [];
  const filaments = new MeshBasicMaterial({color:'#9b7fcd',transparent:true,opacity:.57,depthWrite:false});
  const backing = new CylinderGeometry(.39,.43,.11,6);
  const bezel = new TorusGeometry(.36,.019,8,6);
  const light = new MeshBasicMaterial({color:'#cab7ff'});
  root.add(cluster);
  for (const [i,[x,y,z]] of hubs.entries()) {
    const node = new Group();
    node.position.set(x,y,z);
    node.rotation.y = x*.092;
    const socket = new Mesh(backing,graphite);
    socket.rotation.x=Math.PI/2;
    socket.position.z=-.13;
    const trim = new Mesh(bezel,silver);
    trim.position.z=-.075;
    trim.rotation.z=Math.PI/6;
    glyphs[i].scale.setScalar(.72);
    glyphs[i].position.z=.07;
    node.add(socket,trim,glyphs[i]);
    cluster.add(node);
    const side = Math.sign(x);
    const path = pathThrough([[side*.34,y*.43,-.51],[x*.55,y*.68,-.64],[x*.86,y,-.43],[x,y,z-.18]]);
    feeders.push(path);
    cluster.add(tubing(path,.015,filaments,26,6));
  }
  const spine = new Group();
  spine.rotation.x = Math.PI/2;
  spine.rotation.y = -.23;
  const core = new Mesh(new CylinderGeometry(.39,.50,.22,6),graphite);
  const cap = new Mesh(new CylinderGeometry(.26,.36,.13,6),glass);
  cap.position.y=.17;
  const collar = new Mesh(new CylinderGeometry(.49,.45,.038,6),silver);
  collar.position.y=.10;
  const lower = new Mesh(new CylinderGeometry(.32,.24,.12,6),ceramic);
  lower.position.y=-.15;
  spine.add(core,cap,collar,lower);
  cluster.add(spine);
  const signals = new InstancedMesh(new IcosahedronGeometry(1,0),light,compact?8:16);
  signals.frustumCulled=false;
  cluster.add(signals);
  const pose = new Object3D();
  return {
    update(time,pointer,progress) {
      cluster.rotation.set(.09+pointer.y*.068,-.23+Math.sin(time*.35)*.15+pointer.x*.13,-.075);
      cluster.position.y=.10*Math.sin(time*.55);
      for(let i=0;i<signals.count;i++) {
        const distance = (time*.25 + (i>>2)*.29 + i*.07 + progress*.07)%1;
        feeders[i%4].getPoint(distance,pose.position);
        pose.scale.setScalar(.026*smooth(0,.12,distance)*(1-smooth(.82,1,distance)));
        pose.updateMatrix();
        signals.setMatrixAt(i,pose.matrix);
      }
      signals.instanceMatrix.needsUpdate=true;
    }
  };
}

function allocation(materials) {
  const group = new Group();
  const {allocations,total} = demoPortfolio();
  const finishes = [materials.glass,materials.silver,materials.ceramic,materials.graphite];
  let start = -Math.PI*.18;
  for (const [i,holding] of allocations.entries()) {
    const angle = (holding.value/total)*Math.PI*2;
    const gap = Math.min(.035,angle*.08);
    const shape = new Shape();
    shape.absarc(0,0,1.22,start+gap,start+angle-gap,false);
    shape.absarc(0,0,.69,start+angle-gap,start+gap,true);
    shape.closePath();
    const slice = new Mesh(new ExtrudeGeometry(shape,{
      depth:.21,bevelSize:.027,bevelThickness:.033,bevelSegments:3,curveSegments:24
    }),finishes[i]);
    group.add(slice);
    start += angle;
  }
  const setting = new Mesh(new TorusGeometry(1.25,.018,7,76),materials.silver);
  setting.position.z=-.082;
  group.add(setting);
  return group;
}

function tradeCore(group, materials) {
  const frame = new TorusGeometry(1.38,.027,9,54,Math.PI*1.38);
  for (const side of [-1,1]) {
    const trim = new Mesh(frame,side===1?materials.silver:materials.graphite);
    trim.scale.y=.77;
    trim.position.z=-.38-(side===1?.16:0);
    trim.rotation.z=side*Math.PI*.54;
    group.add(trim);
  }
  return buildCandles(group,{count:5,step:.39,width:.22,height:.093,baseline:53,phase:4,offset:16});
}

export function buildWorkspace(roots,materials) {
  const [markets,trade,portfolio]=roots;
  const preview=buildMarketWorld(markets,true,materials);
  const chart = new Group();
  const candles = tradeCore(chart,materials);
  const disc=allocation(materials);
  trade.add(chart);
  portfolio.add(disc);
  return {
    update(time,pointer,progress,active,dt) {
      preview.update(time*.53,pointer,progress);
      if (trade.visible) candles.update(dt);
      chart.rotation.set(.11+pointer.y*.09*(active===1),-.20+Math.sin(time*.5)*.18+pointer.x*.12*(active===1),-.07);
      disc.rotation.set(.29+.075*Math.sin(time*.6)+pointer.y*.09*(active===2),-.29+Math.sin(time*.43)*.13+pointer.x*.1*(active===2),-.14);
    }
  };
}

export function buildMark(root, materials) {
  const mark=new Group();
  root.add(mark);
  const polygons = [
    [[-1.55,-1.05],[-.99,-1.05],[.23,1.17],[0,1.61]],
    [[0,1.61],[.25,1.16],[1.54,-1.05],[.95,-1.05]],
    [[-.68,-1.05],[.68,-1.05],[.33,-.43],[-.33,-.43]],
    [[0,.42],[.20,.05],[0,-.10],[-.20,.05]]
  ];
  for(const [i,points] of polygons.entries()) {
    const shape=new Shape();
    points.forEach(([x,y],j)=>j?shape.lineTo(x,y):shape.moveTo(x,y));
    shape.closePath();
    mark.add(new Mesh(new ExtrudeGeometry(shape,{depth:.29,bevelSize:.052,bevelThickness:.078,bevelSegments:4}),i===1?materials.ceramic:materials.silver));
  }
  return {
    update(progress) {
      const reveal=smooth(3.96,5,progress);
      mark.rotation.set(.18*(1-reveal),-.92+reveal*.74,-.05);
      mark.scale.setScalar(.37+.63*reveal);
      mark.children[0].position.x=-(1-reveal)*.43;
      mark.children[1].position.x=(1-reveal)*.45;
      mark.children[2].position.y=-(1-reveal)*.41;
    }
  };
}



