import * as THREE from 'three';
export function makeRacket(col, face) {
  const g = new THREE.Group(), s = new THREE.Shape(); const cx = .262, a = .132, b = .128;
  // teardrop outline
  const pts = []; for (let i = 0; i <= 60; i++) { const t = -Math.PI * .80 + i / 60 * Math.PI * 1.6; pts.push(new THREE.Vector2(cx + Math.cos(t) * a, Math.sin(t) * b)); }
  pts.push(new THREE.Vector2(.085, .022), new THREE.Vector2(.085, -.022)); s.setFromPoints(pts);
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const x = cx + .008 + (i + (j & 1) * .5) * .0205, y = j * .0185; if (((x - cx) / a) ** 2 + (y / b) ** 2 < .50) { const h = new THREE.Path(); h.absarc(x, y, .0052, 0, 6.283, true); s.holes.push(h); } }
  // throat opening
  const th = new THREE.Path(); th.moveTo(.105, 0); th.lineTo(.140, .030); th.quadraticCurveTo(.150, 0, .140, -.030); th.closePath(); s.holes.push(th);
  const geo = new THREE.ExtrudeGeometry(s, { depth: .026, bevelEnabled: true, bevelSize: .005, bevelThickness: .005, bevelSegments: 2, curveSegments: 10 }); geo.translate(0, 0, -.013);
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); // face print, uv = metres
  const S = 512 / .32, px = v => (v - .08) * S, py = v => 256 - v * S;
  x.fillStyle = '#101216'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 64; i++) for (let j = 0; j < 64; j++) { x.fillStyle = (i + j) % 2 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.2)'; x.fillRect(i * 8, j * 8, 8, 8); }
  x.strokeStyle = col; x.lineWidth = 20; x.beginPath(); x.ellipse(px(cx), 256, a * S - 8, b * S - 8, 0, 0, 7); x.stroke();
  x.fillStyle = col; x.beginPath(); x.moveTo(px(.15), py(-.12)); x.lineTo(px(.22), py(-.13)); x.lineTo(px(.40), py(.06)); x.lineTo(px(.40), py(.02)); x.lineTo(px(.40), py(.09)); x.closePath(); x.globalAlpha = .85; x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1 / .32, 1 / .32); t.offset.set(-.08 / .32, .5); t.anisotropy = 8;
  const m = new THREE.MeshPhysicalMaterial({ map: t, roughness: .32, clearcoat: .7, clearcoatRoughness: .2 }), e = new THREE.MeshPhysicalMaterial({ color: col, roughness: .35, clearcoat: .6 });
  const mesh = new THREE.Mesh(geo, [m, e]); mesh.rotation.x = -Math.PI / 2; g.add(mesh);
  const hg = new THREE.CylinderGeometry(.0165, .0175, .165, 14); hg.rotateZ(-Math.PI / 2); hg.scale(1, 1.0, .88);
  const grip = new THREE.Mesh(hg, new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: .85 })); grip.position.x = .012; g.add(grip);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.020, .020, .012, 14), e); cap.rotation.z = Math.PI / 2; cap.position.x = -.074; g.add(cap);
  g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); return g;
}
export function makeBall() {
  const m = new THREE.MeshPhysicalMaterial({ color: 0xcfe83a, roughness: .95, sheen: 1, sheenColor: new THREE.Color(0xe9ff70), emissive: 0x9ab820, emissiveIntensity: .35 });
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=normalize(position);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <color_fragment>', `vec3 o=normalize(vO); float a=atan(o.z,o.x); float d=abs(o.y-.55*sin(2.0*a)*sqrt(1.0-o.y*o.y*.6)); diffuseColor.rgb=mix(vec3(.93),diffuseColor.rgb,smoothstep(.045,.07,d)); float n=fract(sin(dot(floor(o*90.0),vec3(12.9,78.2,37.7)))*43758.5); diffuseColor.rgb*=.82+.3*n;`); };
  const b = new THREE.Mesh(new THREE.SphereGeometry(.0335, 40, 28), m); b.castShadow = true; return b;
}
