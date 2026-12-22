import * as THREE from 'three';
import { U, GATE_Z, smooth, ring } from './world.js';
import { Rig, poseActor } from './pose.js';
import { makeRacket, makeBall } from './racket.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;
export const START_RANK = 10534;
// ---------- choreography (action seconds)
const HERO = 'blond';                      // who hits the final smash
const C0 = [0, -5.2], P1 = [-2.3, 5.6], P2 = [2.3, 5.6], hx = HERO == 'blond' ? 1.0 : -1.0;
const cb = (x, y) => V(x, y, -4.6);
const HS = V(hx + .20, 2.80, 6.05);         // smash contact
const FL = V(1.95, .034, -3.4), TB = 12.05;  // floor impact
export const EV = [
  { t: 1.0, p: cb(-.45, 1.22), who: 'coach', type: 'volley' }, { t: 2.35, p: V(P1[0] + .78, .86, 5.12), who: 'dark', type: 'fore', b: [.62, -1.75, 3.3] },
  { t: 3.35, p: cb(-.5, 1.32), who: 'coach', type: 'volley' }, { t: 4.6, p: V(P2[0] - .52, .95, 5.08), who: 'blond', type: 'back', b: [.62, 1.5, 3.2] },
  { t: 5.6, p: cb(-.42, 1.28), who: 'coach', type: 'volley' }, { t: 6.55, p: V(P1[0] + .5, 1.36, 4.98), who: 'dark', type: 'volley' },
  { t: 7.4, p: cb(-.5, 1.36), who: 'coach', type: 'volley' }, { t: 8.7, p: V(P2[0] + .78, .86, 5.12), who: 'blond', type: 'fore', b: [.62, 2.6, 3.3] },
  { t: 9.7, p: cb(-.45, 1.12), who: 'coach', type: 'volley' }, { t: 11.75, p: HS, who: HERO, type: 'smash' }];
const G = 9.81, arc = (a, b, ta, tb, t, o) => { const T = tb - ta, u = t - ta, vy = (b.y - a.y) / T + .5 * G * T; return o.set(a.x + (b.x - a.x) * u / T, a.y + vy * u - .5 * G * u * u, a.z + (b.z - a.z) * u / T); };
export const APEX = V(0, 0, 0);
export function ballAt(a, o = V()) {
  if (a <= EV[0].t) { const k = smooth(EV[0].t - .45, EV[0].t, a); return o.set(-.05 - .40 * k, 1.12 + .10 * k + Math.sin(k * 3.14) * .12, -4.75 + .15 * k); }
  for (let i = 1; i < EV.length; i++) if (a <= EV[i].t) { const A = EV[i - 1], B = EV[i]; if (B.b) { const tb = lerp(A.t, B.t, B.b[0]), bp = V(B.b[1], .0335, B.b[2]); return a < tb ? arc(A.p, bp, A.t, tb, a, o) : arc(bp, B.p, tb, B.t, a, o); } return arc(A.p, B.p, A.t, B.t, a, o); }
  if (a < TB) return o.lerpVectors(HS, FL, (a - 11.75) / (TB - 11.75));
  const u = a - TB; return o.set(FL.x - .10 * u, FL.y + 33.5 * u - .5 * G * u * u, FL.z - 5.6 * u);
}
const APT = TB + 33.5 / G; ballAt(APT, APEX);
// ---------- keyed curves
function curve(ks, t) { const n = ks.length; if (t <= ks[0][0]) return ks[0][1].slice(); if (t >= ks[n - 1][0]) return ks[n - 1][1].slice(); let i = 0; while (ks[i + 1][0] < t) i++; const [ta, A] = ks[i], [tb, B] = ks[i + 1], P = ks[Math.max(0, i - 1)], N = ks[Math.min(n - 1, i + 2)], h = tb - ta, u = (t - ta) / h; return A.map((a, k) => { const m0 = i ? (B[k] - P[1][k]) / (tb - P[0]) : 0, m1 = i + 2 < n ? (N[1][k] - a) / (N[0] - ta) : 0; return (2 * u ** 3 - 3 * u * u + 1) * a + (u ** 3 - 2 * u * u + u) * h * m0 + (-2 * u ** 3 + 3 * u * u) * B[k] + (u ** 3 - u * u) * h * m1; }); }
const pl = (ks, t) => { let i = 0; if (t <= ks[0][0]) return ks[0][1]; while (i < ks.length - 1 && ks[i + 1][0] < t) i++; if (i >= ks.length - 1) return ks.at(-1)[1]; const u = (t - ks[i][0]) / (ks[i + 1][0] - ks[i][0]); return lerp(ks[i][1], ks[i + 1][1], u); };
// ---------- timeline
export const K = { count0: 2.0, count1: 10.0, open: 11.4, power: 16.3, s2: 23.4, s3: 27.6, s4: 31.2, s5: 34.8, s6: 37.8, hit: 44.6, chase: 45.35, floor: 46.05, out: 47.25, apex: 50.7, end: 64 };
const SM = [[K.s6, 9.55], [39.9, 11.0], [41.3, 11.24], [42.7, 11.46], [43.9, 11.62], [K.hit, 11.75], [K.chase, 11.875], [K.floor, TB], [K.floor + .55, 12.30], [K.apex, APT], [72, APT + 1]];
export const SHOTS = [
  { t: 0, a: T => T - 17 }, { t: K.s2, a: T => 1.55 + (T - K.s2) * 1.0 }, { t: K.s3, a: T => 1.55 + (T - K.s3) * .44 }, { t: K.s4, a: T => 3.85 + (T - K.s4) * .43 }, { t: K.s5, a: T => 6.25 + (T - K.s5) * 1.0 }, { t: K.s6, a: T => pl(SM, T) }];
export const shotAt = T => { let i = 0; while (i < SHOTS.length - 1 && T >= SHOTS[i + 1].t) i++; return i; };
export const actionAt = T => SHOTS[shotAt(T)].a(T);
export function rankAt(T) { const u = clamp((T - K.count0) / (K.count1 - K.count0), 0, 1); if (u >= 1) return 1; const e = Math.pow(u, 1.55); return Math.max(1, Math.round(Math.exp(lerp(Math.log(START_RANK), 0, e * (1 - .0)) + (1 - u) * 0))); }

export class Film {
  constructor(scene, T, q) {
    Object.assign(this, { scene, W: null, T, q }); this.actors = {}; this.cam = new THREE.PerspectiveCamera(35, 1, .08, 3000); this.S = { dof: [0, 5, 0], mb: 0, t: 0, exp: 1, fade: 1, flash: 0, shock: 0, shockP: [.5, .5], tint: [1, 1, 1], bloom: .10 };
    this.ball = makeBall(); scene.add(this.ball); this.fx(); this.date();
  }
  adopt(W, chars) { this.W = W;
    const def = { dark: { moves: [[-99, -98, P1[0], P1[1], Math.PI]], ph: 0 }, blond: { moves: [[-99, -98, P2[0], P2[1], Math.PI]], ph: 2 }, coach: { moves: [[-99, -98, C0[0], C0[1], 0]], ph: 4, ready: { hy: .05, ch: [.20, -.05, 0], pel: [.10, 0, 0] } } };
    def[HERO].moves.push([9.75, 11.0, hx, 6.40, Math.PI]);
    const col = { dark: '#d9f04a', blond: '#f05a3c', coach: '#dfe5ee' };
    for (const n in chars) { const c = chars[n], a = { ...def[n], rig: new Rig(c), ch: c, hits: EV.filter(e => e.who == n).map(e => ({ t: e.t, type: e.type, ball: e.p })) }; a.rk = makeRacket(col[n]); c.root.add(a.rk); W.inside.add(c.root); this.actors[n] = a; }
  }
  fx() {
    const n = 40, g = new THREE.BufferGeometry(); this.tr = { n, p: new Float32Array(n * 6), a: new Float32Array(n * 2) }; const id = []; for (let i = 0; i < n - 1; i++) { const k = i * 2; id.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } g.setIndex(id); g.setAttribute('position', new THREE.BufferAttribute(this.tr.p, 3)); g.setAttribute('a', new THREE.BufferAttribute(this.tr.a, 1));
    this.trail = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, blending: THREE.AdditiveBlending, uniforms: { k: { value: 1 } }, vertexShader: 'attribute float a; varying float v; void main(){v=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'varying float v; uniform float k; void main(){gl_FragColor=vec4(mix(vec3(.75,1.,.12),vec3(1.,1.,.8),v)*v*v*k,1.);}' })); this.trail.frustumCulled = false; this.trail.renderOrder = 12; this.scene.add(this.trail);
    const mk = (n, up, spd, col, grav) => { const P = new Float32Array(n * 3), S = new Float32Array(n); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, e = up ? Math.pow(Math.random(), 1.6) * 1.2 : Math.acos(2 * Math.random() - 1) - Math.PI / 2, s = spd * (.25 + Math.random()); P.set([Math.cos(a) * Math.cos(e) * s, Math.sin(e) * s, Math.sin(a) * Math.cos(e) * s], i * 3); S[i] = Math.random(); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('s', new THREE.BufferAttribute(S, 1));
      const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { o: { value: V() }, t: { value: 0 }, uPx: { value: 900 }, c: { value: new THREE.Color(...col) }, g: { value: grav } }, vertexShader: 'attribute float s; uniform vec3 o; uniform float t,uPx,g; varying float a; void main(){ float d=(1.-exp(-t*2.6))/2.6; vec3 p=o+position*d; p.y=max(p.y-g*t*t*.5,.01); vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; a=max(0.,1.-t/(.5+s*1.1)); gl_PointSize=clamp((.012+.02*s)*uPx/-m.z,1.,22.); }', fragmentShader: 'varying float a; uniform vec3 c; void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c*a*a*exp(-d*d*3.),1.);}' })); m.frustumCulled = false; m.visible = false; this.scene.add(m); return m; };
    this.sparks = mk(420, false, 9, [3, 3.4, 1.0], 4); this.dustB = mk(900, true, 8, [.9, .85, .7], 7);
    this.ringM = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v; uniform float t; void main(){float r=length(v); float w=1.-exp(-t*3.2); float a=exp(-pow((r-w)*18.,2.))*exp(-t*2.6)*1.5+exp(-r*r*60.)*exp(-t*5.)*1.5; gl_FragColor=vec4(vec3(.85,1.,.35)*a*smoothstep(1.,.9,r),1.);}' })); this.ringM.rotation.x = -Math.PI / 2; this.ringM.position.set(FL.x, .02, FL.z); this.ringM.scale.setScalar(11); this.ringM.visible = false; this.scene.add(this.ringM);
  }
  date() { // the ball bursts into light that settles into the date
    const c = document.createElement('canvas'); c.width = 2048; c.height = 720; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 720); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = '900 470px "SofiaXC"'; x.fillText('7. Januar', 1024, 405); x.font = '850 196px "SofiaXC"'; x.fillText('oder wann immer du kannst', 1024, 640);
    const d = x.getImageData(0, 0, 2048, 720).data, pts = []; let x0 = 2048, x1 = 0; for (let y = 0; y < 720; y += 1) for (let i = 0; i < 2048; i += 1) if (d[(y * 2048 + i) * 4] > 128) { pts.push(i, y); if (i < x0) x0 = i; if (i > x1) x1 = i; }
    this.textW = x1 - x0; const n = this.q.date, P = new Float32Array(n * 3), D = new Float32Array(n * 3), S = new Float32Array(n * 2), m = pts.length / 2;
    for (let i = 0; i < n; i++) { const k = Math.floor((i + Math.random()) / n * m) * 2; P.set([(pts[k] - 1024 + Math.random()) / this.textW, (235 - pts[k + 1] + Math.random()) / this.textW, (Math.random() - .5) * .012], i * 3); const a = Math.random() * 6.283, z = 2 * Math.random() - 1, s = Math.sqrt(1 - z * z), r = .55 + .45 * Math.random(); D.set([Math.cos(a) * s * r, Math.sin(a) * s * r, z * r], i * 3); S.set([Math.random(), Math.random()], i * 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('d', new THREE.BufferAttribute(D, 3)); g.setAttribute('s', new THREE.BufferAttribute(S, 2));
    this.dateU = { t: { value: 0 }, w: { value: 100 }, o: { value: APEX.clone() }, c: { value: V() }, uPx: { value: 900 } };
    this.dateP = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.dateU, vertexShader: `attribute vec3 d; attribute vec2 s; uniform float t,w,uPx; uniform vec3 o,c; varying vec3 vC; void main(){ float e=1.-exp(-t*2.4); vec3 b=o+d*e*w*.44; b.y-=t*t*1.1; b+=vec3(sin(t*2.+s.x*40.),cos(t*1.7+s.y*40.),sin(t*1.3+s.x*20.))*w*.004*t; float u=clamp((t-.9-s.x*.9)/2.0,0.,1.); u=u*u*u*(u*(u*6.-15.)+10.); vec3 q=c+position*w; vec3 mid=mix(b,q,u); mid+=vec3(-(q.y-b.y),q.x-b.x,0.)*sin(u*3.1416)*.10; mid+=vec3(sin(t*1.1+s.x*60.),cos(t*.9+s.y*60.),0.)*w*.0006*u; vec4 m=viewMatrix*vec4(mid,1.); gl_Position=projectionMatrix*m; float tw=.65+.6*pow(.5+.5*sin(t*(2.+s.y*5.)+s.x*80.),4.); float inb=exp(-t*3.)*4.; vec3 g1=mix(vec3(1.,.50,.10),vec3(1.,.82,.45),s.y); g1=mix(g1,vec3(.80,1.,.22),step(.90,s.x)); vC=g1*(tw*mix(1.0,.62,u)+inb); float sz=mix(.0044,.0036,u)*w*(.6+.7*s.y); gl_PointSize=clamp(sz*uPx/-m.z,1.4,30.); }`,
      fragmentShader: 'varying vec3 vC; void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vC*(exp(-d*d*5.)+.8*exp(-d*d*28.))*smoothstep(1.,.8,d),1.);}' })); this.dateP.frustumCulled = false; this.dateP.renderOrder = 15; this.dateP.visible = false; this.scene.add(this.dateP);
    const t = new THREE.CanvasTexture(c); t.generateMipmaps = true; this.solid = new THREE.Mesh(new THREE.PlaneGeometry(2048 / this.textW, 720 / this.textW), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { m: { value: t }, a: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v; uniform sampler2D m; uniform float a,t; void main(){float k=texture2D(m,v).r; float sw=exp(-pow((v.x-fract(t*.16)*1.8+.4+v.y*.12)*9.,2.)); gl_FragColor=vec4(mix(vec3(1.,.40,.07),vec3(1.,.74,.30),smoothstep(.2,.8,v.y))*k*a*(.55+1.3*sw),1.);}' })); this.solid.geometry.translate(0, (235 - 360) / this.textW, 0); this.solid.renderOrder = 14; this.solid.visible = false; this.scene.add(this.solid);
  }
  fov(f, k = 1) { const a = this.cam.aspect; const m = a < 1.5 ? Math.min(2.2, Math.pow(1.5 / a, .55 * k)) : 1; this.cam.fov = 2 * Math.atan(Math.tan(f * Math.PI / 360) * m) * 180 / Math.PI; this.cam.updateProjectionMatrix(); }
  gateDist(f = 34) { const h = Math.tan(f * Math.PI / 360) * this.cam.aspect; return Math.max(10.2, 5.4 / (2 * h * .86)); }
  setPx(h) { const k = h / (2 * Math.tan(this.cam.fov * Math.PI / 360)); for (const m of [...(this.W ? [this.W.phones, this.W.dust, this.W.snow] : []), this.sparks, this.dustB, this.dateP]) m.material.uniforms.uPx.value = k; }
  look(p, t, roll = 0, hand = 0, T = 0, top = false) { const c = this.cam; const h = hand * .05; c.position.set(p[0] + (Math.sin(T * 1.7) + .5 * Math.sin(T * 3.9 + 1)) * h, p[1] + (Math.sin(T * 1.3 + 2) + .5 * Math.sin(T * 4.3)) * h, p[2] + Math.sin(T * 1.1 + 4) * h); top ? c.up.set(Math.sin(roll), 0, -Math.cos(roll)) : c.up.set(Math.sin(roll), Math.cos(roll), 0); c.lookAt(t[0] + Math.sin(T * 2.1 + 1) * h * .5, t[1] + Math.sin(T * 1.9) * h * .5, t[2]); c.updateMatrixWorld(); }
  // idle view in front of the closed gate, used by the pages before the film
  gate(t, lamps, on) { const S = this.S, W = this.W; U.uT.value = t; this.fov(34, 0); if (W) W.inside.visible = W.outside.visible = W.sky.visible = W.snow.visible = false; this.T.root.visible = true; this.ball.visible = this.trail.visible = this.dateP.visible = this.solid.visible = this.sparks.visible = this.dustB.visible = this.ringM.visible = false; this.scene.environmentIntensity = .25;
    this.T.set({ lamps, open: 0, on, t }); const d = this.gateDist(); this.look([Math.sin(t * .11) * .35, 1.75 + Math.sin(t * .17) * .06, GATE_Z + d], [0, 2.18, GATE_Z], 0, .25, t); Object.assign(S, { dof: [26, d, 7], mb: 0, t, exp: 1.15, fade: 1, flash: 0, shock: 0, bloom: .11 }); }
  update(T, dt) {
    const { W, S } = this, cam = this.cam, si = shotAt(T), a = actionAt(T); U.uT.value = T + 20; S.t = T; S.flash = 0; S.shock = 0; S.fade = 1; S.exp = 1; S.tint = [1, 1, 1]; S.bloom = .10; S.dof = [0, 5, 0];
    this.T.root.visible = T < K.floor + .25; W.inside.visible = T > K.open - .05 && T < K.end + 99; W.outside.visible = T > K.floor + .35; W.sky.visible = T > 15; W.snow.visible = T > 15; W.crowd.forEach(c => c.visible = T < K.apex + 2.6);
    cam.near = T > K.out ? 1 : .08; cam.updateProjectionMatrix();
    let sh = 0; // camera shake
    // light cues
    let p = 1; if (T < K.power + 1.4) { p = .07; for (let i = 0; i < 4; i++) { const u = T - K.power - i * .33; if (u > 0) p += .2325 * (u < .07 ? 1.6 : 1); } }
    if (T > K.s6 && T < K.hit) p = lerp(1, .92, smooth(K.s6, 42, T)); W.power(p); if (T > K.floor + .65) W.power(.9);
    this.scene.environmentIntensity = T < K.power ? .16 : .75 * p; U.uEx.value = T < 14 ? .2 : pl([[14, .5], [19, 1], [24, .45], [37, .5], [40, .12], [44.5, .05], [44.9, 1], [60, 1]], T);
    const cq = Math.max(0, clamp((T - K.count0) / (K.count1 - K.count0), 0, 1));
    this.T.set({ lamps: T < K.open ? 1.0 + 8.2 * smooth(.3, K.count1, T) : 9, open: easeGate((T - K.open - .35) / 2.9), on: T < K.open ? .8 + .5 * cq : 1.25 * (T > 15 ? 1 - smooth(15, 17, T) : 1), warm: 1 - smooth(K.count1, K.open + 1, T) * .75, t: T });
    W.tick(T + 3);
    // actors
    const bp = ballAt(a), vis = T > 14 && T < K.out + .2; for (const n in this.actors) { const A = this.actors[n]; A.ch.root.visible = vis; if (!vis) continue; A.smile = n == 'coach' ? .25 : (T > K.s5 && T < K.s6 ? .9 : n == 'blond' ? .7 : .4); A.look = null; poseActor(A, a, bp); A.rk.position.copy(A.rig.gripW); A.rk.quaternion.copy(A.rig.gripQ); }
    // ball + trail
    this.ball.visible = T > 14 && T < K.apex; this.ball.position.copy(bp); this.ball.rotation.set(a * 9, a * 5, 0); { const d = cam.position.distanceTo(bp); this.ball.scale.setScalar(T > K.out ? 2.6 : 1.12 + smooth(6, 26, d) * .9); this.ball.material.emissiveIntensity = T > K.out ? 1.6 : .35; }
    let foc = [bp.x, bp.y, bp.z];
    if (si == 0) {
      const d0 = this.gateDist(), z0 = GATE_Z + d0; const sk = smooth(6, K.count1, T) * .10 + (T > K.count1 && T < K.count1 + .5 ? .5 * (1 - (T - K.count1) * 2) : 0) + (T > K.open && T < K.open + 3.1 ? .22 : 0); sh = sk;
      const zi = d => GATE_Z + d; const P = curve([[0, [.55, 1.45, z0 + 1.2, 0, 2.3, GATE_Z]], [K.count1, [0, 1.75, zi(d0 * .80), 0, 2.45, GATE_Z]], [K.open + .6, [0, 1.72, zi(d0 * .78), 0, 2.3, GATE_Z - 2]], [13.6, [0, 1.65, zi(d0 * .42 + .8), 0, 1.9, GATE_Z - 12]], [15.2, [0, 1.6, 29, 0, 1.6, 10]], [16.4, [0, 1.75, 20.5, 0, 1.7, 0]], [17.5, [-.2, 3.6, 15.4, 0, 1.9, -2]], [18.7, [-2.2, 7.2, 10.6, 0, 1.6, -2]], [20.6, [-9.5, 9.6, 2.0, .2, 1.2, 0]], [22.3, [-11.6, 7.4, -7.5, .6, 1.2, 1.2]], [K.s2, [-10.2, 5.8, -11.5, .6, 1.3, 2]]], T);
      this.fov(pl([[0, 34], [K.count1, 34], [14, 38], [17, 46], [21, 42], [K.s2, 38]], T), T < 13 ? 0 : 1); this.look(P, P.slice(3), T > 17 ? Math.sin((T - 17) * .5) * .05 : 0, .35, T);
      S.dof = T < K.open + 1 ? [30, cam.position.z - GATE_Z, 8] : [14, 24, 4]; S.exp = T < 14.5 ? 1.12 : pl([[14.5, 1.12], [16.4, 1.35], [17.6, .95], [19, .88]], T); if (T > K.count1 && T < K.count1 + .3) S.flash = .20 * (1 - (T - K.count1) / .3);
    } else if (si == 1) { const u = (T - K.s2) / (K.s3 - K.s2); if (cam.aspect < 1.2) { this.fov(44); this.look([.8 - 1.6 * u, 1.5 + 1.2 * u, 15.2 - .5 * u], [0, 1.4, 0], 0, .6, T); S.dof = [30, 9.6, 6]; } else { this.fov(44, .8); this.look([1.0 - 2.0 * u, .62 + .75 * u, 9.55 - .35 * u], [.25 - .5 * u, 1.22, -1], .02 - .04 * u, .6, T); S.dof = [30, 4.4, 8]; } S.exp = .95; }
    else if (si == 2) { const u = (T - K.s3) / (K.s4 - K.s3); this.fov(21); this.look([P1[0] + 2.9 - .9 * u, 1.32 + .1 * u, 1.55 + .1 * u], [P1[0] + .22, 1.30, 5.55], .02, .5, T); S.dof = [62, 4.1, 15]; S.exp = .92; }
    else if (si == 3) { const u = (T - K.s4) / (K.s5 - K.s4); this.fov(21); this.look([P2[0] - 3.0 + 1.0 * u, 1.45 - .1 * u, 1.7 - .15 * u], [P2[0] - .18, 1.32, 5.55], -.02, .5, T); S.dof = [62, 4.3, 15]; S.exp = .92; }
    else if (si == 4) { const u = (T - K.s5) / (K.s6 - K.s5); this.fov(31); this.look([1.55 - .7 * u, 1.95 - .1 * u, -7.6 + .5 * u], [-.05, 1.12, 5], .0, .6, T); S.dof = [34, 11.5, 11]; S.exp = .95; }
    else if (T < K.chase) { // the lob, then time almost stops
      const u = T - K.s6, tr = curve([[K.s6, [0]], [40, [.32]], [42.4, [.66]], [K.hit, [.96]], [K.chase, [1.02]]], T)[0], e = smooth(0, 1, tr); const ang = lerp(-1.72, 1.02, e), r = lerp(5.0, 3.7, smooth(0, .75, tr)), cy = lerp(.55, 1.0, e); const cx = hx, cz = 6.3; // orbit
      const lookY = lerp(1.6, 2.02, smooth(.2, .8, tr)); this.fov(lerp(36, 40, e)); this.look([cx + Math.sin(ang) * r, cy, cz - Math.cos(ang) * r], [cx + .05, lookY, cz - .1], .07 * Math.sin(tr * 3), .5, T); S.dof = [50, r - .1, 13]; S.exp = .95; S.tint = [lerp(1, .93, e), 1, lerp(1, 1.07, e)]; sh = smooth(43.6, K.hit, T) * .05 + (T > K.hit ? .5 * Math.exp(-(T - K.hit) * 5) : 0);
    } else { // ride with the ball
      if (T < K.floor) { const k = (T - K.chase) / (K.floor - K.chase), e = smooth(0, 1, k), dir = FL.clone().sub(HS).normalize(); const side = V(.55, .22, 0); const c = bp.clone().addScaledVector(dir, -lerp(1.5, 1.25, k)).add(side); c.y = Math.max(c.y, .25); this.fov(lerp(44, 56, e)); const tg = bp.clone().addScaledVector(dir, 2.5); this.look([c.x, c.y, c.z], [tg.x, tg.y, tg.z], .10 * e, 0, T); S.dof = [16, 1.6, 9]; sh = .10; }
      else if (T >= K.out && T < K.apex) { // above the ball, looking back down through the roof
        const u = (T - K.out) / (K.apex - K.out), e = smooth(0, 1, u); this.fov(lerp(64, 50, e)); const c = V(bp.x + 1.1 - .5 * e, bp.y + 3.4 + .8 * e, bp.z + 1.9 + .8 * e); const tg = V(bp.x, bp.y, bp.z).lerp(V(0, 0, -3), .22 - .10 * e); this.look([c.x, c.y, c.z], [tg.x, tg.y, tg.z], .95 - .8 * u, 0, T, true); S.dof = [10, 4.5, 4]; sh = .05 * (1 - u); }
      else if (T < K.apex) { const w = T - K.floor, e = smooth(0, 1.1, w); const back = lerp(1.55, 3.6, smooth(0, 2.2, w)); const P0 = V(FL.x + .62, .42, FL.z + 1.35), Pf = V(bp.x + .5, bp.y - back * .92, bp.z + back * .75 + .6); const c = P0.lerp(Pf, smooth(.08, .85, w)); this.fov(lerp(56, 62, e) - 12 * smooth(2.4, 4.6, w)); const tg = bp.clone().add(V(0, 1.2 * smooth(0, 1, w), 0)); this.look([c.x, c.y, c.z], [tg.x, tg.y, tg.z], .10 + w * .10 - .55 * smooth(1.5, 4.6, w), 0, T); S.dof = [6, 3, 4]; sh = .35 * Math.exp(-w * 2.2) + .03; }
      else this.finale(T);
      S.exp = T > K.floor + .85 ? 1.12 : .95;
    }
    // impact accents
    const hu = T - K.hit, fu = T - K.floor; if (hu >= 0 && hu < 1.2) { S.flash = .20 * Math.exp(-hu * 18); S.shock = hu * 1.3; S.shockP = this.proj(HS); }
    if (fu >= 0 && fu < 1.2) { S.flash = .32 * Math.exp(-fu * 16); S.shock = fu * 1.4; S.shockP = this.proj(FL); }
    const spark = (m, o, u, on) => { m.visible = on; m.material.uniforms.o.value.copy(o); m.material.uniforms.t.value = u; }; spark(this.sparks, HS, hu * .55, hu > 0 && hu < 2); spark(this.dustB, FL, fu, fu > 0 && fu < 2.5); this.ringM.visible = fu > 0 && fu < 2.5; this.ringM.material.uniforms.t.value = fu;
    U.uFlash.value = (hu > 0 ? 7 * Math.exp(-hu * 5) : 0) + (fu > 0 ? 6 * Math.exp(-fu * 5) : 0); U.uFlashP.value.copy(fu > 0 ? FL : HS); W.flash.intensity = U.uFlash.value * 3.5; W.flash.position.copy(fu > 0 ? V(FL.x, 1.6, FL.z) : HS);
    // trail in action time
    { const fast = a > 11.75 ? 1 : .55, span = a > TB ? .38 : a > 11.75 ? .16 : .13, n = this.tr.n, q = V(), q2 = V(), s = V(); this.trail.visible = this.ball.visible && a > 1; this.trail.material.uniforms.k.value = (a > TB ? .6 : a > 11.75 ? .9 : .42); for (let i = 0; i < n; i++) { const f = 1 - i / (n - 1), t = a - f * span; ballAt(t, q); ballAt(t + .004, q2); s.copy(q2).sub(q).cross(V().copy(cam.position).sub(q)).normalize().multiplyScalar(.026 * Math.min(1, cam.position.distanceTo(q) / 1.6) * (1 - f * .85) * this.ball.scale.x); const k = i * 6; this.tr.p.set([q.x + s.x, q.y + s.y, q.z + s.z, q.x - s.x, q.y - s.y, q.z - s.z], k); this.tr.a[i * 2] = this.tr.a[i * 2 + 1] = (1 - f) * ((a > 11.75 ? t > 11.75 : true) ? 1 : 0); } this.trail.geometry.attributes.position.needsUpdate = this.trail.geometry.attributes.a.needsUpdate = true; }
    if (sh > 0) { cam.rotateZ(Math.sin(T * 41) * .010 * sh); cam.rotateX((Math.sin(T * 53 + 1) + Math.sin(T * 31)) * .012 * sh); cam.rotateY((Math.sin(T * 47 + 2) + Math.sin(T * 29)) * .010 * sh); cam.updateMatrixWorld(); }
    for (let i = 1; i < SHOTS.length; i++) { const d = T - SHOTS[i].t; if (d >= 0 && d < .10) S.flash = Math.max(S.flash, .035); }
    // half-open shutter at 24 fps, independent of the display rate
    S.mb = dt > 0 ? Math.min(3, (1 / 48) / dt) * (T > K.hit ? .9 : 1) : 0;
  }
  poseOnly(A, a, b) { poseActor(A, a, b); A.rk.position.copy(A.rig.gripW); A.rk.quaternion.copy(A.rig.gripQ); A.ch.root.updateMatrixWorld(true); }
  proj(p) { const v = p.clone().project(this.cam); return v.z < 1 ? [clamp(v.x * .5 + .5, -.2, 1.2), clamp(v.y * .5 + .5, -.2, 1.2)] : [.5, .5]; }
  finale(T) {
    const t = T - K.apex, S = this.S; this.fov(42, .55); const cam = this.cam, tanV = Math.tan(cam.fov * Math.PI / 360), tanH = tanV * cam.aspect; const D = 150, wide = Math.min(150, 2 * D * tanH * .80); const e = 1 - Math.exp(-t * 1.05), e2 = smooth(0, 3.4, t);
    const C = V(0, APEX.y + (cam.aspect < 1 ? 14 : 8), APEX.z); const pf = [Math.sin(t * .07) * 9, 86 + t * .35, APEX.z + D - t * .5], p0 = [APEX.x + .6, APEX.y + 4.2, APEX.z + 2.7]; const k = smooth(0, 1, Math.min(1, t / 3.3)) * .55 + e * .45; const P = p0.map((v, i) => lerp(v, pf[i], k));
    const look = V(APEX.x, APEX.y, APEX.z).lerp(V(0, 0, -3), .12).lerp(V(0, C.y - 24 - (cam.aspect < 1 ? 8 : 0), APEX.z), smooth(0, 3.2, t)); this.look(P, [look.x, look.y, look.z], 0, .3, T);
    this.dateP.visible = true; this.dateU.t.value = t; this.dateU.w.value = wide; this.dateU.o.value.copy(APEX); this.dateU.c.value.copy(C); this.solid.visible = t > 2.6; this.solid.position.copy(C); this.solid.scale.setScalar(wide); this.solid.material.uniforms.a.value = smooth(2.6, 4.6, t) * 1.25; this.solid.material.uniforms.t.value = t;
    S.dof = [0, 5, 0]; S.flash = .5 * Math.exp(-t * 7); S.shock = t < .75 ? t * 1.3 : 0; S.shockP = [.5, .5]; S.bloom = .13;
  }
}
const easeGate = u => { u = clamp(u, 0, 1); const k = u < .10 ? u * .25 : .025 + .975 * smooth(.10, 1, u); return u <= 0 ? 0 : k; };
