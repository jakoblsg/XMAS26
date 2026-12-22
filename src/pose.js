import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion();
const m4 = new THREE.Matrix4(), t1 = V(), t2 = V(), t3 = V();
// orthonormal basis quaternion: x along d, y toward p
export function basisQ(d, p, out = Q()) {
  const x = d.clone().normalize(), z = x.clone().cross(p).normalize(), y = z.clone().cross(x);
  return out.setFromRotationMatrix(m4.makeBasis(x, y, z));
}
export const eul = (x, y, z, o = 'YXZ') => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, o));
export class Rig {
  constructor(ch) {
    this.ch = ch; const J = this.J = {}; for (const b of ch.j.bones) J[b.name] = V(...b.head);
    this.wq = {}; this.wp = {}; this.par = {}; ch.j.bones.forEach(b => { this.par[b.name] = b.parent >= 0 ? ch.j.bones[b.parent].name : null; });
    this.limb = {};
    for (const s of 'lr') {
      this.limb['arm' + s] = this.mk('upperarm_' + s, 'lowerarm_' + s, 'hand_' + s, V(0, -.25, -1));
      this.limb['leg' + s] = this.mk('thigh_' + s, 'calf_' + s, 'foot_' + s, V(0, 0, 1));
      const h = J['hand_' + s], i = J['index_01_' + s], p = J['pinky_01_' + s], m = J['middle_01_' + s], hd = m.clone().sub(h).normalize();
      let n = i.clone().sub(h).cross(p.clone().sub(h)).normalize(); // palm side: toward the thumb-tip side
      const th = J['thumb_03_' + s].clone().sub(m); if (n.dot(th) < 0) n.negate();
      const across = i.clone().sub(p).normalize();
      this['palm' + s] = n; this['hdir' + s] = hd;
      const rd = across.clone().multiplyScalar(.80).add(hd.clone().multiplyScalar(.55)).normalize();
      this['grip' + s] = { q: basisQ(rd, n).invert(), off: m.clone().sub(h).multiplyScalar(.80).add(n.clone().multiplyScalar(.034)) };
      this['curl' + s] = {}; for (const f of ['index', 'middle', 'ring', 'pinky']) { const a = J[f + '_02_' + s].clone().sub(J[f + '_01_' + s]).normalize(); this['curl' + s][f] = a.cross(n).normalize(); }
      this['thax' + s] = J['thumb_03_' + s].clone().sub(J['thumb_01_' + s]).normalize().cross(n.clone().addScaledVector(across, -.6)).normalize();
    }
    this.fh = J.foot_l.y; this.hipH = J.thigh_l.y; this.gripW = V(); this.gripQ = Q();
  }
  mk(a, b, c, pole) {
    const J = this.J, d1 = J[b].clone().sub(J[a]), d2 = J[c].clone().sub(J[b]);
    return { a, b, c, l1: d1.length(), l2: d2.length(), r1: basisQ(d1, pole).invert(), r2: basisQ(d2, pole).invert() };
  }
  // set world (character space) rotation of a bone and derive its position from the parent
  set(n, q) {
    const p = this.par[n], b = this.ch.B[n];
    if (p) { this.wp[n] = this.J[n].clone().sub(this.J[p]).applyQuaternion(this.wq[p]).add(this.wp[p]); b.quaternion.copy(this.wq[p]).invert().multiply(q); }
    else { this.wp[n] = this.J[n].clone(); b.quaternion.copy(q); }
    this.wq[n] = q.clone(); return this.wp[n];
  }
  ik(L, target, pole) {
    const A = this.wp[L.a] = this.J[L.a].clone().sub(this.J[this.par[L.a]]).applyQuaternion(this.wq[this.par[L.a]]).add(this.wp[this.par[L.a]]);
    const d = target.clone().sub(A); let D = d.length(); const mx = (L.l1 + L.l2) * .997; if (D > mx) { d.multiplyScalar(mx / D); D = mx; } D = Math.max(D, Math.abs(L.l1 - L.l2) + .02);
    d.normalize(); const pp = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
    const ca = THREE.MathUtils.clamp((L.l1 * L.l1 + D * D - L.l2 * L.l2) / (2 * L.l1 * D), -1, 1), sa = Math.sqrt(1 - ca * ca);
    const K = A.clone().addScaledVector(d, ca * L.l1).addScaledVector(pp, sa * L.l1), E = A.clone().addScaledVector(d, D);
    this.set(L.a, basisQ(K.clone().sub(A), pp).multiply(L.r1)); this.set(L.b, basisQ(E.clone().sub(K), pp).multiply(L.r2));
  }
  curl(s, a, thumb = a) {
    for (const f in this['curl' + s]) for (let i = 1; i < 4; i++) this.ch.B[`${f}_0${i}_${s}`].quaternion.setFromAxisAngle(this['curl' + s][f], a * [0, .95, 1.15, .7][i]);
    for (let i = 1; i < 4; i++) this.ch.B[`thumb_0${i}_${s}`].quaternion.setFromAxisAngle(this['thax' + s], thumb * [0, .15, .45, .5][i]);
  }
  /* p: {x,z,yaw, hy (pelvis drop), py (jump), pel:[pitch,yaw,roll], ch:[pitch,yaw,roll], g grip pos (heading space, metres from ground),
        rd racket dir, rn racket face normal, l left hand pos, fl:[x,y,z,yaw,pitch], fr, look: world vec, ep elbow pole r, el } */
  apply(p) {
    const { ch } = this, H = ch.H / 1.85; ch.root.position.set(p.x, 0, p.z); ch.root.rotation.y = p.yaw;
    const pel = eul(p.pel[0], p.pel[1], p.pel[2]);
    this.wq.Root = Q(); this.wp.Root = V(p.px || 0, p.py - p.hy * H, p.pz || 0); ch.B.Root.position.copy(this.wp.Root); ch.B.Root.quaternion.identity();
    this.set('pelvis', pel); this.wp.pelvis = this.J.pelvis.clone().sub(this.J.Root).add(this.wp.Root);
    const c = p.ch; for (let i = 1; i < 4; i++) { const f = [0, .28, .62, 1][i]; this.set('spine_0' + i, eul(p.pel[0] + (c[0] - p.pel[0]) * f, p.pel[1] + (c[1] - p.pel[1]) * f, p.pel[2] + (c[2] - p.pel[2]) * f)); }
    const cq = this.wq.spine_03;
    // legs
    for (const s of 'lr') {
      const f = p['f' + s], tgt = V(f[0], f[1] + this.fh, f[2]), fy = f[3], fp = f[4] || 0; const fq = eul(fp, fy, 0);
      const heel = Math.max(0, fp); tgt.y += Math.sin(heel) * .13; tgt.add(V(Math.sin(fy), 0, Math.cos(fy)).multiplyScalar(-(1 - Math.cos(heel)) * -.13));
      const kp = V(Math.sin(fy * .8 + p.pel[1] * .2) + (s == 'l' ? .12 : -.12), .1, Math.cos(fy * .8)); this.ik(this.limb['leg' + s], tgt, kp); this.set('foot_' + s, fq);
      ch.B['ball_' + s].quaternion.setFromAxisAngle(V(1, 0, 0), -heel * .9);
    }
    // head
    const nq = Q(); { const e = new THREE.Euler().setFromQuaternion(cq, 'YXZ');
      const hp = this.wp.spine_03.clone().add(V(0, .35, 0)), lw = p.look.clone().sub(ch.root.position).applyAxisAngle(V(0, 1, 0), -p.yaw).sub(hp);
      let ly = Math.atan2(lw.x, lw.z), lp = -Math.atan2(lw.y, Math.hypot(lw.x, lw.z)); const dy = THREE.MathUtils.clamp(Math.atan2(Math.sin(ly - e.y), Math.cos(ly - e.y)), -1.25, 1.25); ly = e.y + dy; p.eyePitch = lp * .3; lp = THREE.MathUtils.clamp(lp * .74, -.95, .42);
      const hq = eul(lp, ly, 0); nq.copy(cq).slerp(hq, .45); this.set('neck_01', nq); this.set('head', hq);
      const eo = THREE.MathUtils.clamp((p.eyeYaw || 0), -.3, .3); for (const ey of ch.eyes) ey.rotation.set(THREE.MathUtils.clamp(p.eyePitch || 0, -.25, .25), eo, 0); }
    // racket arm
    const g = V(...p.g), rd = V(...p.rd).normalize(), hq = basisQ(rd, V(...p.rn)).multiply(this.gripr.q), wr = g.clone().sub(this.gripr.off.clone().applyQuaternion(hq));
    this.arm('r', wr, V(...p.ep), hq); this.curl('r', 1.22, 1.5);
    const lw = V(...p.l); this.arm('l', lw, V(...p.el), p.lq || null); this.curl('l', p.lc ?? .45, .35);
    this.gripW.copy(this.wp.hand_r).add(this.gripr.off.clone().applyQuaternion(hq)); this.gripQ.copy(basisQ(rd, V(...p.rn)));
    const bl = p.t !== undefined ? blink(p.t + ch.H * 37) : 0; if (ch.body) { ch.body.morphTargetInfluences[0] = bl; ch.body.morphTargetInfluences[1] = p.smile ?? .35; }
  }
  arm(s, wr, pole, hq) {
    const sh = this.J['upperarm_' + s].clone().sub(this.J.spine_03).applyQuaternion(this.wq.spine_03).add(this.wp.spine_03), d = wr.clone().sub(sh).normalize();
    const up = Math.max(0, d.y), cq = this.wq.spine_03.clone(), sg = s == 'l' ? 1 : -1; const fwd = d.clone().applyQuaternion(cq.clone().invert());
    this.set('clavicle_' + s, cq.multiply(eul(0, -sg * THREE.MathUtils.clamp(fwd.z, -.4, 1) * .28, sg * up * .42, 'XYZ')));
    this.ik(this.limb['arm' + s], wr, pole);
    if (!hq) hq = this.wq['lowerarm_' + s].clone();
    else { // share the twist with the forearm
      const L = this.limb['arm' + s], ax = this.wp['lowerarm_' + s].clone().negate().add(wr).normalize(), rel = hq.clone().multiply(this.wq['lowerarm_' + s].clone().invert());
      const pr = ax.dot(V(rel.x, rel.y, rel.z)), tw = new THREE.Quaternion(ax.x * pr, ax.y * pr, ax.z * pr, rel.w).normalize(); if (tw.w < 0) tw.set(-tw.x, -tw.y, -tw.z, -tw.w);
      const lq = Q().slerp(tw, .55).multiply(this.wq['lowerarm_' + s]); this.set('lowerarm_' + s, lq);
    }
    this.set('hand_' + s, hq);
  }
}
const blink = t => { const c = (t % 3.7) / .16; return c < 1 ? Math.sin(c * Math.PI) : 0; };

// ---------- keyframed poses -------------------------------------------------
const lerpA = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;
export const READY = { hy: .11, py: 0, pel: [.22, 0, 0], ch: [.42, -.05, 0], g: [-.10, .98, .42], rd: [.55, .62, .35], rn: [.45, 0, 1], l: [.13, 1.13, .47], ep: [-.7, -.6, -.4], el: [.55, -.85, -.35], lc: .7 };
const mirror = null;
export const SW = {
  // forehand drive, contact offset is added to g at key 0
  fore: [
    [-.75, {}], [-.42, { hy: .13, pel: [.12, -.55, 0], ch: [.22, -1.05, 0], g: [-.62, 1.18, -.22], rd: [-.55, .60, -.55], rn: [-.75, .1, .45], l: [-.02, 1.22, .42], ep: [-.5, -.5, -.9], lc: .3 }],
    [-.16, { hy: .15, pel: [.15, -.25, 0], ch: [.25, -.60, 0], g: [-.62, .88, .02], rd: [-.75, -.10, -.45], rn: [-.35, .15, .95], l: [.28, 1.15, .38], ep: [-.4, -.6, -.8], lc: .3 }],
    [0, { hy: .11, pel: [.14, .10, 0], ch: [.22, .05, 0], g: 'C', rd: [-.92, .18, .25], rn: [.08, .12, 1], l: [.36, 1.12, .22], ep: [-.5, -.8, -.3], lc: .3 }],
    [.16, { hy: .08, pel: [.10, .35, 0], ch: [.16, .55, 0], g: [.02, 1.32, .62], rd: [.10, .75, .55], rn: [.85, .1, .45], l: [.38, 1.10, .05], ep: [-.7, -.2, .2], lc: .3 }],
    [.36, { hy: .08, pel: [.10, .40, 0], ch: [.16, .80, 0], g: [.24, 1.48, .22], rd: [.55, .30, -.75], rn: [.75, .2, .55], l: [.34, 1.10, .10], ep: [-.4, -.1, .8] }], [.8, {}]],
  back: [
    [-.75, {}], [-.42, { hy: .13, pel: [.12, .55, 0], ch: [.24, 1.05, 0], g: [.42, 1.20, .08], rd: [.45, .72, -.45], rn: [-.75, .0, .55], l: [.55, 1.24, -.02], ep: [-.3, -.6, .5], lc: .8 }],
    [-.16, { hy: .15, pel: [.15, .35, 0], ch: [.26, .75, 0], g: [.34, .98, .26], rd: [.80, .15, .05], rn: [-.2, .15, .95], l: [.45, 1.12, .10], ep: [-.4, -.6, .5], lc: .6 }],
    [0, { hy: .11, pel: [.14, .15, 0], ch: [.22, .30, 0], g: 'C', rd: [.90, .22, .22], rn: [-.08, .12, 1], l: [.40, 1.02, -.02], ep: [-.4, -.7, .4], el: [.35, -.5, -.8], lc: .4 }],
    [.18, { hy: .09, pel: [.12, -.10, 0], ch: [.18, -.30, 0], g: [-.48, 1.30, .50], rd: [-.35, .75, .45], rn: [-.85, .1, .45], l: [.42, 1.00, -.10], ep: [-.6, -.7, -.1], el: [.35, -.5, -.8], lc: .4 }], [.75, {}]],
  volley: [
    [-.5, {}], [-.22, { hy: .10, pel: [.16, -.18, 0], ch: [.28, -.42, 0], g: [-.46, 1.32, .26], rd: [-.30, .90, -.10], rn: [-.15, .2, 1], l: [.20, 1.22, .42], ep: [-.6, -.8, -.3], lc: .3 }],
    [0, { hy: .13, pel: [.18, -.02, 0], ch: [.34, -.10, 0], g: 'C', rd: [-.55, .78, .22], rn: [.05, .25, 1], l: [.28, 1.18, .36], ep: [-.6, -.8, -.2], lc: .3 }],
    [.16, { hy: .12, pel: [.18, .05, 0], ch: [.34, .05, 0], g: [-.24, 1.12, .66], rd: [-.35, .55, .70], rn: [.2, .5, .85], l: [.24, 1.14, .38], ep: [-.7, -.6, -.2] }], [.6, {}]],
  smash: [ // hand heights include the jump
    [-1.45, {}], [-1.0, { hy: .10, pel: [.02, -.80, 0], ch: [-.04, -1.15, .05], g: [-.40, 1.50, -.06], rd: [-.05, .95, -.20], rn: [-.86, 0, .5], l: [.16, 1.74, .44], ep: [-.9, -.45, -.4], el: [.7, -.3, .2], lc: .15 }],
    [-.55, { hy: .21, pel: [.02, -.82, 0], ch: [-.14, -1.18, .10], g: [-.50, 1.66, -.14], rd: [.12, .90, -.34], rn: [-.88, .05, .45], l: [.10, 1.96, .42], ep: [-.95, -.25, -.4], el: [.7, -.3, .2], lc: .1 }],
    [-.30, { hy: .05, py: .20, pel: [-.04, -.60, 0], ch: [-.18, -.92, .14], g: [-.50, 1.90, -.16], rd: [.22, .55, -.76], rn: [-.90, .20, .35], l: [.18, 2.06, .44], ep: [-.95, .05, -.2], el: [.7, -.3, .2], lc: .15 }],
    [-.15, { hy: 0, py: .36, pel: [-.04, -.34, 0], ch: [-.16, -.56, .18], g: [-.40, 2.08, -.16], rd: [.20, -.50, -.82], rn: [-.92, .10, .34], l: [.26, 1.88, .42], ep: [-.80, .60, .10], el: [.7, -.4, .1], lc: .25 }],
    [-.06, { hy: 0, py: .43, pel: [0, -.12, 0], ch: [-.05, -.24, .21], g: [-.34, 2.34, .0], rd: [.02, .42, -.80], rn: [-.62, .25, .72], l: [.32, 1.62, .36], ep: [-.80, .50, .30], el: [.8, -.4, -.1], lc: .4 }],
    [0, { hy: 0, py: .45, pel: [.04, .05, 0], ch: [.06, .0, .22], g: 'C', rd: [.08, .95, .22], rn: [0, -.24, .96], l: [.34, 1.42, .28], ep: [-.8, .3, .3], el: [.8, -.4, -.2], lc: .5 }],
    [.09, { hy: 0, py: .40, pel: [.14, .18, 0], ch: [.34, .30, .16], g: [-.18, 2.16, .62], rd: [.0, .10, 1], rn: [0, -1, .10], l: [.32, 1.30, .22], ep: [-.9, .2, .1], el: [.8, -.4, -.3], lc: .6 }],
    [.24, { hy: .02, py: .16, pel: [.26, .34, 0], ch: [.60, .56, .06], g: [.06, 1.38, .66], rd: [.15, -.88, .42], rn: [.05, -.42, -.90], l: [.28, 1.14, .20], ep: [-.95, .05, .1], lc: .6 }],
    [.44, { hy: .18, py: 0, pel: [.30, .40, 0], ch: [.62, .66, 0], g: [.26, .96, .44], rd: [.55, -.76, -.05], rn: [.25, .12, -.95], l: [.26, 1.02, .22], ep: [-.9, -.2, .2], lc: .6 }],
    [.80, { hy: .16, pel: [.26, .2, 0], ch: [.48, .28, 0], g: [.10, .96, .44], rd: [.70, .15, .20], rn: [.2, -.2, -.9], l: [.22, 1.05, .34], ep: [-.8, -.4, 0] }], [1.35, {}]]
};
const KEYS = ['hy', 'py', 'pel', 'ch', 'g', 'rd', 'rn', 'l', 'ep', 'el', 'lc'];
function sampleKeys(ks, t) { // ks: [[t, pose]...]; monotone-ish cubic
  if (t <= ks[0][0]) return ks[0][1]; const n = ks.length; if (t >= ks[n - 1][0]) return ks[n - 1][1];
  let i = 0; while (ks[i + 1][0] < t) i++;
  const [ta, A] = ks[i], [tb, B] = ks[i + 1], P = i ? ks[i - 1] : ks[i], N = i + 2 < n ? ks[i + 2] : ks[i + 1], h = tb - ta, u = (t - ta) / h, o = {};
  const h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u;
  const f = (a, b, p, q) => { const s = (b - a) / h; let m0 = i ? (b - p) / (tb - P[0]) : 0, m1 = i + 2 < n ? (q - a) / (N[0] - ta) : 0; const c = 3 * Math.abs(s); m0 = Math.max(-c, Math.min(c, m0)); m1 = Math.max(-c, Math.min(c, m1)); return h00 * a + h10 * h * m0 + h01 * b + h11 * h * m1; };
  // the racket is blended as a rotation, so it can never collapse or flip half way
  const qs = [P, ks[i], ks[i + 1], N].map(k => basisQ(V(...k[1].rd).normalize(), V(...k[1].rn)).toArray()); for (const j of [2, 0, 3]) { const w = j == 2 ? qs[1] : j == 0 ? qs[1] : qs[2]; if (qs[j].reduce((a, v, n) => a + v * w[n], 0) < 0) qs[j] = qs[j].map(v => -v); }
  const rq = new THREE.Quaternion(...[0, 1, 2, 3].map(j => f(qs[1][j], qs[2][j], qs[0][j], qs[3][j]))).normalize();
  for (const k of KEYS) o[k] = Array.isArray(A[k]) ? A[k].map((v, j) => f(v, B[k][j], P[1][k][j], N[1][k][j])) : f(A[k], B[k], P[1][k], N[1][k]);
  o.rd = V(1, 0, 0).applyQuaternion(rq).toArray(); o.rn = V(0, 1, 0).applyQuaternion(rq).toArray(); return o;
}
export const RACK = .262; // grip centre -> sweet spot
/* actor: {rig, base yaw, moves:[[t0,t1,x,z,yaw]], hits:[{t,type,ball:Vector3}]} */
export function poseActor(a, t, ball) {
  const mv = a.moves; let x = mv[0][2], z = mv[0][3], yaw = mv[0][4]; const sw = .19;
  const foot = s => { // planted feet that step in turn while the root travels
    let fx, fz, fyw, lift = 0; const sg = s == 'l' ? 1 : -1;
    const stance = m => [m[2] + Math.cos(m[4]) * sg * (sw + .05), m[3] - Math.sin(m[4]) * sg * (sw + .05), m[4] + sg * .28];
    [fx, fz, fyw] = stance(mv[0]);
    for (let i = 1; i < mv.length; i++) { const m = mv[i], pm = mv[i - 1], n = Math.max(1, Math.round(Math.hypot(m[2] - pm[2], m[3] - pm[3]) / .75)), D = (m[1] - m[0]) / n;
      for (let k = 0; k < n; k++) { const L = Math.sign((m[2] - pm[2]) * Math.cos(m[4]) - (m[3] - pm[3]) * Math.sin(m[4])) == sg; const a0 = m[0] + D * (k + (L ? 0 : .42)), a1 = a0 + D * .56;
        const q = (k + 1) / n, M = [0, 0, pm[2] + (m[2] - pm[2]) * q, pm[3] + (m[3] - pm[3]) * q, pm[4] + (m[4] - pm[4]) * q], S = stance(M);
        if (t >= a1) { [fx, fz, fyw] = S; } else if (t > a0) { const u = (t - a0) / (a1 - a0), e = u * u * (3 - 2 * u); fx += (S[0] - fx) * e; fz += (S[1] - fz) * e; fyw += (S[2] - fyw) * e; lift = Math.sin(u * Math.PI) * .10; return [fx, fz, fyw, lift]; } } }
    return [fx, fz, fyw, lift];
  };
  for (let i = 1; i < mv.length; i++) { const m = mv[i]; if (t > m[0]) { const u = Math.min(1, (t - m[0]) / (m[1] - m[0])), e = u * u * (3 - 2 * u), p = mv[i - 1]; x = p[2] + (m[2] - p[2]) * e; z = p[3] + (m[3] - p[3]) * e; yaw = p[4] + (m[4] - p[4]) * e; } }
  // breathing / split-step rhythm
  const w = t * 2 * Math.PI * 1.15 + (a.ph || 0), rest = { ...READY, ...(a.ready || {}) };
  let P = rest, act = 0;
  for (const h of a.hits) { const K = SW[h.type], r0 = K[0][0], r1 = K[K.length - 1][0], u = t - h.t; if (u < r0 || u > r1) continue;
    if (!h.keys) { // solve the contact pose so the sweet spot meets the ball exactly
      const my = yaw; let hx, hz, hyaw; { const m = rootAt(mv, h.t); hx = m[0]; hz = m[1]; hyaw = m[2]; }
      const loc = h.ball.clone().sub(V(hx, 0, hz)).applyAxisAngle(V(0, 1, 0), -hyaw);
      h.keys = K.map(([kt, k]) => { const o = { ...rest, ...k }; if (o.g === 'C') { const d = V(...o.rd).normalize(); o.g = loc.clone().addScaledVector(d, -RACK).toArray(); } return [kt, o]; });
    }
    P = sampleKeys(h.keys, u); act = 1 - THREE.MathUtils.smoothstep(Math.abs(u), .3, .7); break; }
  const id = 1 - act, bob = Math.sin(w) * .014 * id, sway = Math.sin(w * .5 + 1) * .025 * id;
  const p = { ...P, x, z, yaw, t, px: sway, pz: 0, hy: P.hy + .012 - bob, pel: [...P.pel], ch: [...P.ch], g: [...P.g], l: [...P.l] };
  if (P !== rest || 1) { p.pel[2] += sway * .6; p.ch[1] += Math.sin(w * .5) * .04 * id; p.g[1] -= -bob; p.l[1] += bob; }
  const inv = (fx, fz, fy, lf, s) => { const dx = fx - x, dz = fz - z, c = Math.cos(yaw), sn = Math.sin(yaw); return [dx * c - dz * sn, lf, dx * sn + dz * c, fy - yaw, lf * 2.2]; };
  for (const s of 'lr') { const f = foot(s); p['f' + s] = inv(f[0], f[1], f[2], f[3], s);
    if (p.py > .001) { const k = p.py; p['f' + s][1] += k * (s == 'r' ? 1.45 : .92); p['f' + s][2] -= k * (s == 'r' ? 1.0 : .05); p['f' + s][4] += k * (s == 'r' ? 2.6 : 1.3); } else p['f' + s][4] += Math.max(0, .10 + Math.sin(w + (s == 'l' ? 0 : 2.2)) * .10) * id + act * .12 * (s == 'r' ? 1.6 : .3); }
  p.look = a.look ? a.look(t) || ball : ball; p.smile = a.smile ?? .4;
  a.rig.apply(p); return p;
}
function rootAt(mv, t) { let x = mv[0][2], z = mv[0][3], y = mv[0][4]; for (let i = 1; i < mv.length; i++) { const m = mv[i]; if (t > m[0]) { const u = Math.min(1, (t - m[0]) / (m[1] - m[0])), e = u * u * (3 - 2 * u), p = mv[i - 1]; x = p[2] + (m[2] - p[2]) * e; z = p[3] + (m[3] - p[3]) * e; y = p[4] + (m[4] - p[4]) * e; } } return [x, z, y]; }
