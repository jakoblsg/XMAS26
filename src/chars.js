import * as THREE from 'three';
const TA = { f4: Float32Array, i2: Int16Array, i1: Int8Array, u1: Uint8Array, u2: Uint16Array, u4: Uint32Array };
export async function loadChar(base, name, onp) {
  const [j, b, tex] = await Promise.all([
    fetch(`${base}${name}.json`).then(r => r.json()),
    fetch(`${base}${name}.bin`).then(r => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),
    new THREE.TextureLoader().loadAsync(`${base}${name}.jpg`)]);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  onp && onp();
  return { j, b, tex, name };
}
const attr = (b, r, n, norm) => new THREE.BufferAttribute(new TA[r[2]](b, r[0], r[1]), n, norm);

// procedural fabric + skin micro detail
export function noiseTex(size, fn, repeat = true) {
  const d = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const v = fn(x, y, size); d.set([v[0], v[1], v[2], v[3] ?? 255], (y * size + x) * 4); }
  const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
let weaveT, poreT;
function details() {
  if (weaveT) return;
  weaveT = noiseTex(64, (x, y, s) => { const k = Math.PI * 2 / 16; const a = Math.sin((x + (Math.floor(y / 8) % 2) * 8) * k) * .5 + .5, b = Math.sin(y * k * 2) * .5 + .5; const v = 255 * (.35 + .65 * a * b); return [v, v, v]; });
  const h = []; const S = 256; let sd = 7; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < S * S; i++) h.push(R());
  const g = (x, y) => h[((y + S) % S) * S + (x + S) % S];
  poreT = noiseTex(S, (x, y) => { let v = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) v += g(x + i, y + j) / 9; v = 128 + (v - .5) * 520; v = Math.max(0, Math.min(255, v)); return [v, v, v]; });
}
export const skinU = { uWrap: { value: 1 } };
function skinMat(tex) {
  details();
  const m = new THREE.MeshPhysicalMaterial({ map: tex, roughness: .52, specularIntensity: .55, bumpMap: poreT, bumpScale: .16, sheen: .25, sheenRoughness: .5, sheenColor: new THREE.Color(.6, .25, .18), clearcoat: .10, clearcoatRoughness: .38 });
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader
      .replace('#include <bumpmap_pars_fragment>', THREE.ShaderChunk.bumpmap_pars_fragment.replaceAll('vBumpMapUv', '(vBumpMapUv*14.0)'))
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n radiance *= vec3(.62,.50,.42); irradiance *= vec3(.88,.60,.44);')
      // cheap subsurface: warm light wraps past the terminator
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(
        'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );',
        `reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
         { float nl = dot( geometryNormal, directLight.direction ); vec3 w = vec3(0.42,0.16,0.09);
           vec3 wrap = clamp((vec3(nl)+w)/(1.0+w),0.0,1.0) - vec3(clamp(nl,0.0,1.0));
           reflectedLight.directDiffuse += max(wrap,0.0)*directLight.color*BRDF_Lambert( material.diffuseContribution )*1.1; }`));
  };
  m.customProgramCacheKey = () => 'skin';
  return m;
}
function clothMat(o) {
  details();
  const m = new THREE.MeshPhysicalMaterial({ color: o.color, roughness: o.rough ?? .82, specularIntensity: .35, side: THREE.DoubleSide, bumpMap: weaveT, bumpScale: o.bump ?? .5, sheen: .5, sheenRoughness: .55, sheenColor: new THREE.Color(o.sheen ?? 0x8899bb) });
  m.onBeforeCompile = s => {
    s.uniforms.uA = { value: new THREE.Color(o.accent ?? o.color) }; s.uniforms.uK = { value: o.kind || 0 }; s.uniforms.uH = { value: o.h || 1.8 };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest; attribute vec3 aEdge; varying vec3 vEdge;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position; vEdge = aEdge;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest; varying vec3 vEdge; uniform vec3 uA; uniform float uK; uniform float uH;')
      .replace('#include <bumpmap_pars_fragment>', THREE.ShaderChunk.bumpmap_pars_fragment.replaceAll('vBumpMapUv', '(vBumpMapUv*110.0)'))
      .replace('#include <color_fragment>', `#include <color_fragment>
        { vec3 p = vRest; float aa = fwidth(p.y)+1e-5;
          if (uK < .5) { // shirt: contrast cuffs, collar rib, side panels
            vec3 w = fwidth(vEdge)+1e-4; float cuff = 1.0-smoothstep(.20-w.x,.20+w.x,vEdge.x); float line = smoothstep(.27,.27+w.x,vEdge.x)*(1.0-smoothstep(.33,.33+w.x,vEdge.x));
            diffuseColor.rgb = mix(diffuseColor.rgb, uA, max(cuff*.0,line)); diffuseColor.rgb = mix(diffuseColor.rgb, uA, 1.0-smoothstep(.17-w.y,.17+w.y,vEdge.y));
            float hem = smoothstep(.02,.0,abs(vEdge.z-.35)); diffuseColor.rgb *= 1.0-.25*hem;
          } else if (uK < 1.5) { // shorts: side stripe
            float ax = abs(p.x); float s2 = smoothstep(.007+aa,.007-aa, abs(p.z-.004)) * step(.12,ax);
            diffuseColor.rgb = mix(diffuseColor.rgb, uA, s2);
          } else if (uK < 2.5) { // shoe: sole / upper / collar
            float sole = smoothstep(.026+aa,.026-aa,p.y + .10*max(0.0,-p.z+.0)*0.0);
            float band = smoothstep(.0025+aa,.0025-aa,abs(p.y-.012));
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86), sole); diffuseColor.rgb = mix(diffuseColor.rgb, uA, band);
            float st = smoothstep(.006,.004,abs(fract((p.z-p.y*.8)*22.0)-.5)*.045) * step(.034,p.y)*step(p.y,.075)*step(-.02,p.z)*step(p.z,.09);
            diffuseColor.rgb = mix(diffuseColor.rgb, uA, st*.9);
          } }`);
    if (o.kind == 2) s.fragmentShader = s.fragmentShader.replaceAll('(vBumpMapUv*110.0)', '(vBumpMapUv*60.0)');
  };
  m.customProgramCacheKey = () => 'cloth' + (o.kind || 0);
  return m;
}
function eyeMat(iris) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#cfc4ba'; g.fillRect(0, 0, 256, 256);
  let gr = g.createRadialGradient(128, 128, 40, 128, 128, 128); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(150,60,50,.45)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const r = 54; gr = g.createRadialGradient(128, 128, 18, 128, 128, r); gr.addColorStop(0, iris[0]); gr.addColorStop(.75, iris[1]); gr.addColorStop(1, '#15110f');
  g.fillStyle = gr; g.beginPath(); g.arc(128, 128, r, 0, 7); g.fill();
  g.globalAlpha = .35; for (let i = 0; i < 90; i++) { const a = i / 90 * 6.283; g.strokeStyle = i % 2 ? '#fff' : '#000'; g.lineWidth = .8; g.beginPath(); g.moveTo(128 + Math.cos(a) * 22, 128 + Math.sin(a) * 22); g.lineTo(128 + Math.cos(a) * 48, 128 + Math.sin(a) * 48); g.stroke(); }
  g.globalAlpha = 1; g.fillStyle = '#050505'; g.beginPath(); g.arc(128, 128, 21, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshPhysicalMaterial({ map: t, color: 0xc8c0b8, roughness: .18, clearcoat: 1, clearcoatRoughness: .03 });
}
export function makeChar(src, look) {
  const { j, b, tex } = src; const root = new THREE.Group(); root.name = src.name;
  const H = j.top;
  const bones = j.bones.map(o => { const n = new THREE.Bone(); n.name = o.name; return n; }), B = {};
  j.bones.forEach((o, i) => {
    B[o.name] = bones[i]; const p = o.parent >= 0 ? j.bones[o.parent].head : [0, 0, 0];
    bones[i].position.set(o.head[0] - p[0], o.head[1] - p[1], o.head[2] - p[2]); (o.parent >= 0 ? bones[o.parent] : root).add(bones[i]);
  });
  root.updateMatrixWorld(true);
  const skel = new THREE.Skeleton(bones);
  const mats = {
    body: skinMat(tex), shirt: clothMat({ color: look.shirt, accent: look.accent, kind: 0, h: H, sheen: look.sheen }), shorts: clothMat({ color: look.shorts, accent: look.accent, kind: 1, rough: .7 }),
    shoe: clothMat({ color: look.shoe, accent: look.shoeAccent, kind: 2, rough: .55, bump: .25 }), sock: clothMat({ color: 0xe9e9ea, kind: 3 }),
    teeth: new THREE.MeshPhysicalMaterial({ color: 0xe6ded2, roughness: .3 }), tongue: new THREE.MeshStandardMaterial({ color: 0x7a3030, roughness: .5 }),
    lash: new THREE.MeshStandardMaterial({ color: look.lash ?? 0x120c09, roughness: .9, side: THREE.DoubleSide, transparent: true, opacity: .55 }),
    hair: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .46, side: THREE.DoubleSide, specularIntensity: .6, sheen: .4, sheenRoughness: .35, sheenColor: new THREE.Color(look.hairSheen ?? 0x886644) })
  };
  const meshes = {}; let bodyMesh;
  for (const k in j.parts) {
    const p = j.parts[k], g = new THREE.BufferGeometry();
    { const q = new Uint16Array(b, p.pos[0], p.pos[1]), f = new Float32Array(q.length), [lo, ex] = p.q; for (let i = 0; i < q.length; i++) f[i] = lo[i % 3] + q[i] / 65535 * ex[i % 3]; g.setAttribute('position', new THREE.BufferAttribute(f, 3)); } g.setAttribute('normal', attr(b, p.nor, 3, true)); g.setIndex(attr(b, p.idx, 1));
    if (!p.bone && k != 'body') g.setAttribute('aEdge', p.col ? attr(b, p.col, 3, true) : new THREE.BufferAttribute(new Uint8Array(p.pos[1]).fill(255), 3, true));
    if (p.uv) g.setAttribute('uv', attr(b, p.uv, 2)); if (p.col && p.bone) { g.setAttribute('color', attr(b, p.col, 3, true)); }
    let m;
    if (p.bone) {
      m = new THREE.Mesh(g, mats[k]); const h = j.bones.find(o => o.name == p.bone).head; m.position.set(-h[0], -h[1], -h[2]); B[p.bone].add(m);
    } else {
      g.setAttribute('skinIndex', attr(b, p.si, 4)); g.setAttribute('skinWeight', attr(b, p.sw, 4, true));
      if (p.mor) { g.morphAttributes.position = Object.values(p.mor).map(r => new THREE.BufferAttribute(Float32Array.from(new Int16Array(b, r[0], r[1]), v => v * 2e-6), 3)); g.morphTargetsRelative = true; }
      m = new THREE.SkinnedMesh(g, mats[k]); root.add(m); m.bind(skel, new THREE.Matrix4()); m.frustumCulled = false;
      if (p.mor) { m.updateMorphTargets(); bodyMesh = m; }
    }
    m.castShadow = !['teeth', 'tongue', 'lash'].includes(k); m.receiveShadow = true; meshes[k] = m;
  }
  const hh = j.bones.find(o => o.name == 'head').head, em = eyeMat(look.iris), eyes = [];
  for (const s of 'lr') {
    const [c, r] = j['eye_' + s], g = new THREE.SphereGeometry(r, 32, 24); // planar iris projection on +z
    const uv = g.attributes.uv, ps = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, .5 + ps.getX(i) / r * .5, .5 + ps.getY(i) / r * .5);
    const e = new THREE.Mesh(g, em); e.position.set(c[0] - hh[0], c[1] - hh[1], c[2] - hh[2]); B.head.add(e); eyes.push(e);
  }
  return { root, B, bones, meshes, eyes, body: bodyMesh, j, H, look };
}
