import * as THREE from 'three';
import { CONFIG } from './config.js';
import { buildWorld, buildTunnel, U } from './world.js';
import { loadChar, makeChar } from './chars.js';
import { LOOKS } from './looks.js';
import { Film, K, rankAt } from './film.js';
import { Post } from './post.js';
import { Score } from './audio.js';
import { startSanta } from './santa.js';
const PRE = !!window.PREVIEW || new URLSearchParams(location.search).has('vorschau');
const $ = s => document.querySelector(s), Q = new URLSearchParams(location.search);
const mobile = Q.has('m') ? Q.get('m') == '1' : matchMedia('(pointer:coarse)').matches;
const q = mobile ? { crowd: .55, hiRows: 3, phones: 420, shadows: 2, sm: 1024, dust: 350, snow: 1400, city: 900, date: 9000, dof: 14, mb: 6, msaa: 2, mp: 1.0e6 } : { crowd: 1, hiRows: 7, phones: 900, shadows: 4, sm: 2048, dust: 800, snow: 3200, city: 1800, date: 20000, dof: 30, mb: 10, msaa: 4, mp: 2.3e6 };
if (Q.has('lite')) Object.assign(q, { msaa: 0, shadows: 2, sm: 1024 });
let R, scene, T, W, film, post, score, stage = '', t0 = 0, playing = false, muted = false, scale = 1, lamps = .0, lampsTo = 1, ledKey = '', ready = null, filmT = 0, last = 0, slow = 0, frames = 0, H = 0;
const store = { get: () => { try { return localStorage.getItem('arne-stage'); } catch { return null; } }, set: v => { try { localStorage.setItem('arne-stage', v); } catch { } } };
const norm = s => s.trim().toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');

function led(key, fn) { if (key == ledKey) return; ledKey = key; const { x, t, c } = T.led; x.fillStyle = '#010203'; x.fillRect(0, 0, c.width, c.height); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; fn(x, c.width, c.height); t.needsUpdate = true; }
const text = (x, s, y, size, col, wg = 800) => { x.fillStyle = col; x.font = `${wg} ${size}px SofiaXC, sans-serif`; x.fillText(s, 768, y); };
function digits(x, s, y, size, col, wg = 900) { x.fillStyle = col; x.font = `${wg} ${size}px SofiaXC, sans-serif`; const w = x.measureText('0').width * 1.03, ws = [...s].map(c => /\d/.test(c) ? w : x.measureText(c).width * 1.15); let p = 768 - ws.reduce((a, b) => a + b, 0) / 2;[...s].forEach((c, i) => { x.fillText(c, p + ws[i] / 2, y); p += ws[i]; }); }
let skipped = false, santa = null, shown = '';
function countdown() {
  const ms = new Date(CONFIG.target) - Date.now(); if (ms <= 0 || skipped) { for (const k of 'dhms') $('#n' + k).textContent = '00'; [['d', 'Tage'], ['h', 'Stunden'], ['m', 'Minuten'], ['s', 'Sekunden']].forEach(([k, t]) => { $('#l' + k).textContent = t; }); $('#clock').classList.add('done'); go('pw'); return; }
  const s = Math.ceil(ms / 1000), v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60], p = n => String(n).padStart(2, '0'), key = v.join(); if (key == shown) return; shown = key;
  [...'dhms'].forEach((k, i) => { $('#n' + k).textContent = p(v[i]); $('#l' + k).textContent = [['Tag', 'Tage'], ['Stunde', 'Stunden'], ['Minute', 'Minuten'], ['Sekunde', 'Sekunden']][i][v[i] == 1 ? 0 : 1]; });
  if (v[3] == 0 || !$('#live').textContent) $('#live').textContent = `Noch ${v[0]} Tage, ${v[1]} Stunden und ${v[2]} Minuten.`;
}
const units = [...document.querySelectorAll('#clock>div')].map(e => ({ e, a: 0, v: 0, y: 0, w: 0 }));
function bump(x, y, r, dir) { for (const o of units) { const b = o.b ||= o.e.getBoundingClientRect(); if (Math.abs(x - (b.left + b.right) / 2) < b.width / 2 && y > b.top - r && y < b.bottom + r) { if (!o.hit) { o.v += dir * 7; o.w -= 260; } o.hit = 1; } else o.hit = 0; o.v += (-o.a * 90 - o.v * 5) / 60; o.a += o.v / 60; o.w += (-o.y * 90 - o.w * 6) / 60; o.y += o.w / 60; o.e.style.transform = `translateY(${o.y.toFixed(2)}px) rotate(${(o.a * 9).toFixed(2)}deg)`; } }
addEventListener('resize', () => units.forEach(o => { o.b = null; }));
function ranking(t) { const n = rankAt(t), u = Math.min(1, Math.max(0, (t - K.count0) / (K.count1 - K.count0))), done = n == 1; const col = done ? '#e6ff4d' : `rgb(${255 - 40 * u},${243 + 8 * u},${223 - 130 * u})`; const f = n.toLocaleString('de-DE');
  led('r' + n + (done && t > K.count1 + .15), x => { if (done) { digits(x, 'PLATZ 1', 372, 380, col); text(x, 'Da wollen wir hin', 476, 78, '#fff3df', 700); } else { text(x, 'Unser Platz im Deutschland-Ranking', 104, 82, '#ffb765', 700); digits(x, f, 440, 400, col); } }); }
function go(s) {
  stage = s; for (const e of document.querySelectorAll('.sheet')) e.classList.toggle('on', e.id == s); lampsTo = { riddle: 5, load: 5 }[s] ?? 1; document.body.classList.toggle('outside', s == 'wait' || s == 'pw'); if (s == 'riddle' && santa) { santa.stop(); santa = null; }
  if (s == 'riddle') led('riddle', x => { text(x, 'WER WAR ES?', 345, 290, '#fff3df', 900); });
  if (s == 'pw' || s == 'riddle') { if (s == 'riddle') prepare(); if (!mobile) setTimeout(() => $('#' + s + ' input').focus({ preventScroll: true }), 900); }
}
const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] != b[j - 1])); p = c; } return p[b.length]; };
const okPw = v => v.startsWith(norm(CONFIG.password)) || lev(v, norm(CONFIG.password)) <= 1 || 'Das ist nicht das Passwort. Versuch es noch einmal.';
const okSol = v => { const [f, l] = CONFIG.solution.map(norm); if (lev(v, f + l) <= 2 || lev(v, l + f) <= 2) return true; return v == f || v == l ? 'Fast! Es fehlt noch die andere Hälfte des Namens.' : 'Falsche Anklage. Schau dir die Hinweise noch einmal an.'; };
function bind(id, check, next) { const f = $(id + ' form'), i = f.querySelector('input'), m = $(id + ' .msg'); f.addEventListener('submit', e => { e.preventDefault(); const v = norm(i.value), k = v ? check(v) : 'Hier fehlt noch deine Antwort.'; if (k === true) { m.textContent = ''; i.blur(); next(); } else { m.textContent = k; f.classList.remove('no'); void f.offsetWidth; f.classList.add('no'); i.select(); } }); i.addEventListener('input', () => m.textContent = ''); }

function prepare() { return ready ||= (async () => {
  const names = ['dark', 'blond', 'coach']; const [crowd, ...cs] = await Promise.all([fetch('assets/crowd.json').then(r => r.json()), ...names.map(n => loadChar('assets/', n))]);
  await new Promise(r => setTimeout(r, 30)); W = buildWorld(scene, crowd, q); W.inside.visible = W.outside.visible = false; const chars = {}; for (let i = 0; i < 3; i++) { chars[names[i]] = makeChar(cs[i], LOOKS[names[i]]); await new Promise(r => setTimeout(r, 10)); }
  film.adopt(W, chars);
  // reflections: capture the lit arena once
  const rt = new THREE.WebGLCubeRenderTarget(mobile ? 128 : 256, { type: THREE.HalfFloatType }), cc = new THREE.CubeCamera(.3, 2000, rt); cc.position.set(0, 2.6, 0); scene.add(cc); W.inside.visible = W.sky.visible = true; W.power(1); T.root.visible = false; for (const a of Object.values(film.actors)) a.ch.root.visible = false; W.beams.forEach(b => b.visible = false); W.glass.visible = false; W.snow.visible = W.dust.visible = false; cc.update(R, scene); const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromCubemap(rt.texture).texture; W.beams.forEach(b => b.visible = true); W.dust.visible = W.snow.visible = true; rt.dispose(); scene.remove(cc); T.root.visible = true;
  // warm up every shot so nothing stalls during the film
  if (!Q.has('nowarm')) for (const t of [12.5, 16, 18.2, 21, 25, 29, 33, 36, 42, K.hit + .1, K.floor + .1, 47, 49, K.apex + .3, K.apex + 5]) { if (playing) break; film.update(t, 1 / 24); draw(true); if (stage != 'film') { film.gate(performance.now() / 1000, lamps, .5); draw(); } await new Promise(r => setTimeout(r, 0)); }
  return true; })().catch(e => { console.error(e); fallback(); throw e; }); }
function draw(tiny) { film.setPx(H); if (tiny) { R.setRenderTarget(warm ||= new THREE.WebGLRenderTarget(64, 36, { type: THREE.HalfFloatType, samples: q.msaa })); R.render(scene, film.cam); return; } post.render(scene, film.cam, film.S); } let warm;
function size() { const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2), k = Math.min(1, Math.sqrt(q.mp / (w * h * d * d))) * scale; R.setPixelRatio(1); const x = Math.max(2, Math.round(w * d * k)), y = Math.max(2, Math.round(h * d * k)); R.setSize(x, y, false); film.cam.aspect = x / y; film.cam.updateProjectionMatrix(); post.size(x, y); H = y; document.documentElement.style.setProperty('--lb', Math.max(0, (h - w / 2.39) / 2) + 'px'); }
async function play(at = 0) { go('load'); try { score ||= new Score(); score.c.resume(); } catch { } try { await prepare(); } catch { return; } store.set('film'); go('film'); document.body.classList.add('film'); $('.tools').classList.add('on'); playing = true; t0 = performance.now() / 1000 - at; filmT = at; post.cut = true; if (score) { score.start(at); score.mute(muted); } $('#live').textContent = 'Der Film läuft: Unser Ranking zählt von 10.534 auf Platz 1 herunter, das Tor öffnet sich zur Padel-Arena.'; }
function end() { document.body.classList.remove('film'); $('.tools').classList.remove('on'); for (const e of document.querySelectorAll('.sheet')) e.classList.toggle('on', e.id == 'end'); stage = 'end'; $('#live').textContent = '7. Januar oder wann immer du kannst: Padel-Training für uns zwei. Frohe Weihnachten, Arne!'; }
function fallback() { playing = false; document.body.style.background = '#0b1020'; for (const e of document.querySelectorAll('.sheet')) e.classList.toggle('on', e.id == 'end'); $('.tools').classList.remove('on'); $('#again').hidden = true; }
let si = -1;
function loop() {
  requestAnimationFrame(loop); const now = performance.now() / 1000, dt = Math.min(.2, now - last); last = now; if (document.hidden) return;
  if (stage == 'wait') countdown(); if (stage == 'wait' || stage == 'pw') return;
  if (playing) {
    const t = now - t0, p = filmT; filmT = t; const c = cutIndex(t); if (c != si) { si = c; post.cut = true; }
    if (t < K.open + 1) ranking(t); film.update(t, Math.max(1 / 240, t - p)); draw();
    if (stage == 'film' && t > K.apex + 5.4) end();
    // drop resolution when the device cannot keep up
    if (t > .5) { frames++; slow += dt; if (frames == 45) { const a = slow / 45; if (a > 1 / 33 && scale > .5) { scale *= a > 1 / 20 ? .72 : .85; size(); } frames = 0; slow = 0; } }
  } else { lamps += (lampsTo - lamps) * Math.min(1, dt * 1.2); film.gate(now, lamps, .8); draw(); }
}
const cutIndex = t => [23.4, 27.6, 31.2, 34.8, 37.8, K.chase, K.out].filter(x => t >= x).length;
async function boot() {
  document.body.classList.add('outside'); santa = startSanta($('#sky'), $('#fly'), bump); countdown(); $('#wait').classList.add('on'); if (PRE) { $('#pre').hidden = false; $('#pre').onclick = () => { skipped = true; }; if (window.PREVIEW) { $('#dl').hidden = true; } } await new Promise(r => setTimeout(r, 60));
  $('#dl').href = CONFIG.pdf; $('#dl').download = CONFIG.pdfName;
  try { R = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: Q.has('dbg') }); } catch (e) { fallbackUI(); return; }
  R.toneMapping = THREE.NoToneMapping; R.outputColorSpace = THREE.LinearSRGBColorSpace; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  await Promise.all([document.fonts.load('900 100px SofiaXC'), document.fonts.load('500 18px Sofia')]).catch(() => { });
  scene = new THREE.Scene(); { // small studio environment for the tunnel until the arena is captured
    const e = new THREE.Scene(); e.background = new THREE.Color(.02, .02, .025); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.4, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 4.2, 2), side: 2 })); m.position.set(s * 2.4, 2, -8 + i * 3.2); m.lookAt(0, 0, m.position.z); e.add(m); } scene.environment = new THREE.PMREMGenerator(R).fromScene(e, .03).texture; }
  T = buildTunnel(scene); film = new Film(scene, T, q); post = new Post(R, q); size(); addEventListener('resize', size);
  if (PRE) { $('#i1').placeholder = 'Vorschau: Danke'; $('#i2').placeholder = 'Marvin Eckert'; }
  bind('#pw', v => PRE && okPw(v) !== true && okSol(v) === true ? 'Das ist das Lösungswort für das Tor. Hier kommt „Danke“ rein.' : okPw(v), () => { store.set('riddle'); go('riddle'); }); bind('#riddle', okSol, () => play());
  $('#again').onclick = () => play(); $('#skip').onclick = () => { t0 = performance.now() / 1000 - K.apex; post.cut = true; score && score.start(K.apex); }; $('#snd').onclick = () => { muted = !muted; score && score.mute(muted); $('#snd').textContent = muted ? 'Ton an' : 'Ton aus'; };
  const open = Date.now() >= new Date(CONFIG.target) || 0; const s = store.get(); go(open && s && !PRE ? 'riddle' : 'wait');
  if (Q.has('dbg')) { window.K = K; window.ui = go; window.gateShot = (s, l) => { go(s); lamps = l; film.gate(5, l, .7); draw(); }; window.at = async t => { await prepare(); playing = true; if (t < 13) ranking(t); film.update(Math.max(0, t - 1 / 24), 1 / 24); film.cam.updateMatrixWorld(); const m = new THREE.Matrix4().multiplyMatrices(film.cam.projectionMatrix, film.cam.matrixWorld.clone().invert()); const c0 = cutIndex(t - 1 / 24); film.update(t, 1 / 24); if (c0 == cutIndex(t)) { post.cut = false; post.prev.copy(m); } else post.cut = true; draw(); }; window.endUI = end; window.sm = async (a, o) => { await window.at(43); const A = film.actors.blond, b = (await import('./film.js')).ballAt(a); film.poseOnly(A, a, b); film.ball.position.copy(b); film.cam.fov = 38; film.cam.updateProjectionMatrix(); film.look([1 + o[0], 1.7, 6.3 + o[1]], [1, 1.75, 6.3]); film.S.dof = [0, 5, 0]; film.S.tint = [1.3, 1.3, 1.3]; post.cut = true; draw(); }; window.face = async (t, n, o, f) => { await window.at(t); const h = film.actors[n].ch.B.head.getWorldPosition(new THREE.Vector3()); h.y += .08; film.cam.fov = f; film.cam.updateProjectionMatrix(); film.look([h.x + o[0], h.y + o[1], h.z + o[2]], [h.x, h.y, h.z]); film.S.dof = [60, Math.hypot(...o), 12]; post.cut = true; draw(); }; window.santa = santa; window.ready = 1; return; }
  if (Q.has('film')) { play(+Q.get('film') || 0); }
  last = performance.now() / 1000; loop();
}
function fallbackUI() { // no WebGL: the pages still work, only without the 3D film
  const s = i => { document.body.classList.toggle('outside', i == 'wait' || i == 'pw'); for (const e of document.querySelectorAll('.sheet')) e.classList.toggle('on', e.id == i); }; if (PRE) { $('#i1').placeholder = 'Vorschau: Danke'; $('#i2').placeholder = 'Marvin Eckert'; }
  bind('#pw', v => PRE && okPw(v) !== true && okSol(v) === true ? 'Das ist das Lösungswort für das Tor. Hier kommt „Danke“ rein.' : okPw(v), () => s('riddle')); bind('#riddle', okSol, () => fallback()); const chk = () => { if (Date.now() >= new Date(CONFIG.target) || skipped) { s('pw'); } else { s('wait'); countdown(); setTimeout(chk, 1000); } }; chk(); }
boot();
