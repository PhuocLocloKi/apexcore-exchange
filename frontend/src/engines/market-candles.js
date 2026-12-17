import {
  Color, CylinderGeometry, DynamicDrawUsage, Group, InstancedMesh, MeshStandardMaterial, Object3D
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { candleHeight, candleReplay, makeCandleTape } from './market-candle-data.mjs';

export function buildCandles(root, {
  count, step, width, height, baseline = 40, volume = 0, phase = 0, offset = 0, tint = 1, depth = () => 0
}) {
  const group = new Group();
  root.add(group);
  const steel = new MeshStandardMaterial({color:'#ffffff',roughness:.33,metalness:.24,emissive:'#211b32',emissiveIntensity:.20});
  const filament = new MeshStandardMaterial({color:'#ffffff',roughness:.46,metalness:.2,emissive:'#4c465c',emissiveIntensity:.15});
  const body = new RoundedBoxGeometry(1,1,1,1,.055);
  const wick = new CylinderGeometry(.5,.5,1,6);
  const bodies = new InstancedMesh(body,steel,count);
  const wicks = new InstancedMesh(wick,filament,count);
  const histogram = volume ? new InstancedMesh(body,steel,count) : null;
  const layers = [bodies,wicks];
  if (histogram) layers.push(histogram);
  for (const mesh of layers) {
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.frustumCulled = false;
    group.add(mesh);
  }
  const shades = ['#d66476','#a49cb6','#50b99d'].map(color=>new Color(color).multiplyScalar(tint));
  const pose = new Object3D(), measurements = {};
  const replay = candleReplay(makeCandleTape(phase),count,offset);
  const priceOffset = baseline*height;
  const last = count-1;
  const centering = last*.5;

  function write(mesh, i, x, y, z, sx, sy, sz, shade) {
    pose.position.set(x,y,z);
    pose.scale.set(sx,sy,sz);
    pose.updateMatrix();
    mesh.setMatrixAt(i,pose.matrix);
    mesh.setColorAt(i,shade);
  }

  function update(dt) {
    const rolled = replay.update(dt);
    group.position.x = step*replay.shift;
    for (let i = rolled ? 0 : last; i < count; i++) {
      const candle = replay.window[i];
      const x = (i-centering)*step;
      const z = depth(x);
      const value = candleHeight(candle,height,width*.18,measurements);
      const shade = shades[value.direction+1];
      write(bodies,i,x,value.center-priceOffset,z,width,value.body,width*.62,shade);
      write(wicks,i,x,value.wickCenter-priceOffset,z,width*.135,value.wick,width*.135,shade);
      if (histogram) {
        const bar = Math.max(.001,candle.volume*volume);
        write(histogram,i,x,-1.39+bar*.5,z+.16,width*.72,bar,width*.78,shade);
      }
    }
    for (const mesh of layers) {
      if (!rolled && !mesh.instanceMatrix.updateRanges.length) mesh.instanceMatrix.addUpdateRange(last*16,16);
      if (!rolled && !mesh.instanceColor.updateRanges.length) mesh.instanceColor.addUpdateRange(last*3,3);
      if (rolled) {
        mesh.instanceMatrix.clearUpdateRanges();
        mesh.instanceColor.clearUpdateRanges();
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
    }
  }
  update(0);
  return {update,replay};
}
