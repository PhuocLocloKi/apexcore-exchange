import {
  BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, PlaneGeometry, SRGBColorSpace, TubeGeometry, Vector3
} from 'three';

export const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
export function smooth(from, to, n) {
  const x = clamp((n - from) / (to - from));
  return x * x * (3 - 2 * x);
}

function texture(width, height, draw, color = false) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const map = new CanvasTexture(canvas);
  if (color) map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function marketMaterials(compact) {
  const brush = texture(256, 128, (ctx, width, height) => {
    const image = ctx.createImageData(width, height);
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const k = (width * y + x) * 4;
      const value = 149 + 19 * Math.sin(y * 2.9 + Math.sin(x * .09)) + 10 * Math.sin(x * 7.37 + y * 15.69);
      image.data.set([value, value, value, 255], k);
    }
    ctx.putImageData(image, 0, 0);
  });
  const paper = texture(compact ? 256 : 512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#a9a0bf';
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = .68;
    for (let i = 0; i < 28; i++) {
      ctx.strokeStyle = i % 3 ? '#54406b70' : '#e5d8efae';
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const y = h * .52 + Math.sin(x / w * 23 + i * .26) * 30 + Math.cos(x / w * 38 - i * .17) * 17;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = '#d2bbefb8';
    for (const y of [10, 14, h-14, h-10]) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    for (let i = 0; i < 1000; i++) {
      ctx.fillStyle = i % 2 ? '#fff1' : '#30213a18';
      ctx.fillRect((i * 97.13) % w, (i * 23.31) % h, 2.4, 1);
    }
  }, true);
  const silver = new MeshPhysicalMaterial({
    color: '#b3aebd', metalness: .9, roughness: .56, roughnessMap: brush, bumpMap: brush, bumpScale: .018, envMapIntensity: 1.08
  });
  const graphite = new MeshPhysicalMaterial({
    color: '#363142', metalness: .88, roughness: .45, roughnessMap: brush, bumpMap: brush, bumpScale: .017
  });
  const ceramic = new MeshPhysicalMaterial({
    color: '#382951', metalness: .34, roughness: .48, clearcoat: .42, clearcoatRoughness: .38
  });
  const glass = new MeshPhysicalMaterial({
    color: '#7963a6', metalness: .19, roughness: .3, clearcoat: .8, clearcoatRoughness: .23,
    transmission: compact ? 0 : .32, thickness: .32, ior: 1.48, envMapIntensity: 1.4,
    transparent: compact, opacity: compact ? .82 : 1
  });
  const foil = new MeshPhysicalMaterial({
    color: '#c2afd0', map: paper, bumpMap: brush, bumpScale: .014, roughness: .74, metalness: .15
  });
  const light = new MeshBasicMaterial({ color: '#c5adff' });
  return { silver, graphite, ceramic, glass, foil, light };
}

// Thick swept lamella. Cross-section rounds the ends and lateral bevels; the surface
// normals stay continuous along the sweep and at the edge.
export function ribbonGeometry(sample, length, width, segments, sections, inset) {
  const geometry = new BufferGeometry();
  const positions = [], uvs = [], index = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    for (let j = 0; j <= sections; j++) {
      const angle = (j % sections) / sections * Math.PI * 2;
      const p = sample(t * length, Math.cos(angle) * width, Math.sin(angle) * inset);
      positions.push(p.x, p.y, p.z);
      uvs.push(t, j / sections);
      if (i && j) {
        const at = i * (sections + 1) + j;
        const row = sections + 1;
        index.push(at-row-1, at-1, at, at-row-1, at, at-row);
      }
    }
  }
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute('uv', new BufferAttribute(new Float32Array(uvs), 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  const normals = geometry.attributes.normal;
  const a = new Vector3(), b = new Vector3();
  for (let i = 0; i <= segments; i++) {
    const first = i * (sections + 1), last = first + sections;
    a.fromBufferAttribute(normals, first).add(b.fromBufferAttribute(normals, last)).normalize();
    normals.setXYZ(first, a.x, a.y, a.z);
    normals.setXYZ(last, a.x, a.y, a.z);
  }
  return geometry;
}

export const pathThrough = points => new CatmullRomCurve3(points.map(p => new Vector3(...p)));

export function tubing(curve, radius, material, segments = 48, sides = 8) {
  return new Mesh(new TubeGeometry(curve, segments, radius, sides, false), material);
}

export function contactShadow(width, height) {
  const map = texture(128, 128, (ctx, w, h) => {
    const shade = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w/2);
    shade.addColorStop(0, '#07040de8');
    shade.addColorStop(.4, '#140a22a8');
    shade.addColorStop(1, '#150c2300');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, w, h);
  }, true);
  const shadow = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({
    map, transparent: true, depthWrite: false, toneMapped: false
  }));
  shadow.rotation.x = -Math.PI / 2;
  return shadow;
}
