import {
  BufferAttribute, BufferGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group,
  LineBasicMaterial, LineSegments, Mesh, MeshPhysicalMaterial, Shape, TorusGeometry, Vector3
} from 'three';
import { buildCandles } from './market-candles.js';
import { pathThrough, tubing } from './market-materials.js';

const bend = x => .057*x*x;
function glassPanel(width,height,offset,material) {
  const w=width/2,h=height/2,r=.24;
  const shape=new Shape();
  shape.moveTo(-w+r,-h);
  shape.lineTo(w-r,-h); shape.quadraticCurveTo(w,-h,w,-h+r);
  shape.lineTo(w,h-r); shape.quadraticCurveTo(w,h,w-r,h);
  shape.lineTo(-w+r,h); shape.quadraticCurveTo(-w,h,-w,h-r);
  shape.lineTo(-w,-h+r); shape.quadraticCurveTo(-w,-h,-w+r,-h);
  const geometry=new ExtrudeGeometry(shape,{depth:.07,bevelSize:.037,bevelThickness:.04,bevelSegments:3,curveSegments:8,steps:1});
  // Extrusion caps are triangulated across the interior. A separately sampled curved face
  // carries the glass; the swept frame follows exactly the same profile.
  const thickness = geometry.attributes.position;
  for(let i=0;i<thickness.count;i++) thickness.setZ(i,thickness.getZ(i)+bend(thickness.getX(i)));
  geometry.computeVertexNormals();
  const glass=new Group();
  const vertices=[],indices=[];
  for(let i=0;i<=40;i++) {
    const x=(i/40-.5)*width;
    const distance=Math.max(0,Math.abs(x)-(w-r));
    const y=h-r+Math.sqrt(Math.max(0,r*r-distance*distance));
    vertices.push(x,-y,bend(x)+.045,x,y,bend(x)+.045);
    if(i) indices.push(i*2-2,i*2,i*2+1,i*2-2,i*2+1,i*2-1);
  }
  const face=new BufferGeometry();
  face.setAttribute('position',new BufferAttribute(new Float32Array(vertices),3));
  face.setIndex(indices);
  face.computeVertexNormals();
  const edges = new Mesh(geometry,material.edge);
  const { start,count } = geometry.groups[1];
  geometry.clearGroups();
  geometry.setDrawRange(start,count);
  glass.add(new Mesh(face,material.face),edges);
  glass.position.set(0,.57,offset);
  return glass;
}

export function buildLab(root, compact, materials) {
  const panel = new Group();
  root.add(panel);
  const { silver, graphite, ceramic } = materials;
  const pane = glassPanel(6.12,4.32,-.69,{
    edge: silver,
    face: new MeshPhysicalMaterial({
      color:'#473359',metalness:.2,roughness:.35,clearcoat:.6,transparent:true,opacity:.29,
      side:DoubleSide,depthWrite:false,forceSinglePass:true
    })
  });
  panel.add(pane);
  const consoleBase = new Mesh(new CylinderGeometry(3.17,3.27,.23,compact?40:64),graphite);
  consoleBase.scale.z=.50;
  consoleBase.position.set(0,-1.71,-.28);
  const ledge = new Mesh(new CylinderGeometry(3.03,3.10,.07,compact?40:64),ceramic);
  ledge.scale.z=.50;
  ledge.position.set(0,-1.56,-.28);
  const rim = new Mesh(new TorusGeometry(3.04,.017,6,64),silver);
  rim.rotation.x=-Math.PI/2;
  rim.scale.y=.50;
  rim.position.copy(ledge.position);
  panel.add(consoleBase,ledge,rim);

  const segments = [], left = -2.69, right = 2.69, bottom = -.70, top = 2.47;
  for (let row=0; row<=8; row++) {
    const y=bottom+(top-bottom)*row/8;
    for (let i=0; i<32; i++) {
      const a=left+(right-left)*i/32, b=left+(right-left)*(i+1)/32;
      segments.push(new Vector3(a,y,bend(a)-.41),new Vector3(b,y,bend(b)-.41));
    }
  }
  for (let col=0; col<=12; col++) {
    const x=left+(right-left)*col/12;
    segments.push(new Vector3(x,-1.37,bend(x)-.41),new Vector3(x,top,bend(x)-.41));
  }
  panel.add(new LineSegments(new BufferGeometry().setFromPoints(segments),
    new LineBasicMaterial({color:'#a684c8',transparent:true,opacity:.24})));
  for (const y of [bottom,-1.39]) {
    const line = pathThrough([left,-1.4,0,1.4,right].map(x=>[x,y,bend(x)-.38]));
    panel.add(tubing(line,.010,materials.light,40,5));
  }
  const count = compact ? 20 : 28;
  const chart = buildCandles(panel,{
    count,step:5.05/(count-1),width:compact?.15:.12,height:.113,baseline:45,volume:.0052,phase:5,offset:14,
    depth:x=>bend(x)-.10
  });
  return {
    replay: chart.replay,
    update(reveal,pointer,dt) {
      panel.position.set(0,-.23*(1-reveal),-1.15*(1-reveal));
      panel.rotation.set(.04+pointer.y*.045,-.11+(1-reveal)*-.14+pointer.x*.048,-.015);
      chart.update(dt);
    }
  };
}
