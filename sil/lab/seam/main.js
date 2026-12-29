// 두 화면을 잇는 시안(S2). 프롤로그의 빈자리 → 실 한 가닥 → 바흐 에어의 '붙들기' → 다시 실 한 가닥.
// 가(wall): 당긴 실에서 옥색이 번져 화면이 물들고, 나올 때 색이 빠져 실에만 남아요. 나(yarn): 바탕은 어두운 채 실만 물들어요.
// 캔버스와 WebGL2 장치 하나, 소리 장치 하나를 두 화면이 번갈아 써요.
import { World } from './s/world.js'; import { SEAT } from './s/forms.js';
import { Loom, FX, mix } from './b/loom.js'; import { Sound } from './b/sound.js'; import { $, $$, still as calm, cl, ez } from './b/ui.js';
import { Host } from './host.js'; import { Dye } from './dye.js'; import { WAY, JADE, IVORY } from './pals.js'; import air from './air.js';

const Q = new URLSearchParams(location.search), body = document.body, tale = $('#tale'), tip = $('#tip'), cv = $('#gl');
const TALE = {
  show: '<p class="b">막을 이루던 실이<br>악기의 줄이 됐어요.</p><p class="s">객석에 빈자리가 하나 있어요.</p>',
  first: '<p class="b">객석의 불이 꺼지고<br>실 한 가닥이 남았어요.</p><p class="b">반대쪽 끝은<br>누가 잡고 있을까요?</p>',
  again: '<p class="b">바흐의 〈에어〉에서 물든 색이<br>내 실에 남았어요.</p>', back: '<p class="b">실 한 가닥으로<br>돌아왔어요.</p>' };
const CHORD = [50, 57, 62, 66, 69, 74, 78], THIN = .012, NS = 10, REACH = 3; // 화음의 끝 음이 곧 붙들 음(파♯)이에요

// ---- 장치 하나씩
FX.lite = Q.has('lite') ? Q.get('lite') !== '0' : (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
const S = new Sound(body.dataset.sound || '../../../baroque/'); S.lite = FX.lite;
const L = new Loom(cv), gl = L.gl; let world, dye, A;
// 느리다고 알려진 그림 장치는 처음부터 가벼운 화면으로(baroque/src/main.js의 SLOW와 같은 목록)
const SLOW = /Mali-(T|G31|G51|G52)|PowerVR|Adreno[^0-9]*(3|4|50|51|60|61[0-2])\d*\b|SwiftShader|llvmpipe|Basic Render|UHD Graphics (600|605)|HD Graphics (4|5)0\d\b|\(JSL\)/i;
if (!FX.lite && !Q.has('lite') && SLOW.test(L.chip)) { FX.lite = S.lite = true; L.q = 1.25; }
// 프롤로그의 실은 WebGL1의 이름으로 그려요. 같은 일을 하는 WebGL2 이름으로 이어 줘요
const shim = () => { const o = gl.getExtension.bind(gl), x = { vertexAttribDivisorANGLE: (i, d) => gl.vertexAttribDivisor(i, d), drawArraysInstancedANGLE: (m, f, n, p) => gl.drawArraysInstanced(m, f, n, p) }; gl.getExtension = (n) => (n === 'ANGLE_instanced_arrays' ? x : o(n)); };
const note = (m, v = .5, o = {}) => S.ready('hf') && S.on && S.play('hf', m, { v, bus: 'main', ...o });
const wake = async () => { try { await S.unlock(); if (S.on && !S.ready('hf')) await S.bank('hf'); if (S.on && G.nos) { G.nos = false; A.where(''); } } catch (e) { /* 소리 없이도 이어 가요 */ } };

// ---- 지금
const G = { ph: '', t: 0, way: 'wall', z: 0, zt: 0, p: 0, tp: 0, held: null, tint: 0, main: 1, hand: 0, vis: false, hv: 0, cut: null, idle: 3, ks: 0, dark: 1 };
const H = { x: 0, y: 0, vx: 0, vy: 0 }, X = Array.from({ length: NS }, (_, j) => ({ x: 0, v: 0, w: 8 + 5 * ((j * .618) % 1), vib: 0, ox: (((j * .7548) % 1) - .5) * .7, d: .75 + .5 * ((j * .4142) % 1) }));
let w = innerWidth, h = innerHeight, T = 0, last = performance.now(), slow = [], auto = 0;
const way = () => WAY[G.way], span = () => Math.min(w, h * 1.1), lerp = (a, b, t) => a + (b - a) * t;
const say = (html) => { if (tale.dataset.t === html) return; tale.dataset.t = html; tale.classList.add('off'); clearTimeout(say.t); say.t = setTimeout(() => { tale.innerHTML = html; tale.classList.remove('off'); }, tale.innerHTML ? (calm ? 0 : 300) : 0); };
const phase = (p) => { body.classList.toggle('seat', p === 'show'); G.ph = p; G.t = 0; body.classList.toggle('dark', p !== 'act' && p !== 'enter'); body.classList.toggle('rest', p === 'sit' || p === 'enter' || p === 'leave'); body.classList.toggle('wait', p === 'enter' || p === 'leave' || p === 'sit'); if (p !== 'act' && p !== 'enter') A.paint(WAY.yarn.pal, true); name(); A.stir(6000); };
// 화면 읽기 도구에 들려줄 캔버스의 이름: 만질 수 있을 때만 단추예요
const LABEL = { show: '빈자리에 앉기', gate: '실 당기기. 스페이스를 누르고 있으면 당겨져요', act: '실 잡기. 스페이스를 누르고 있으면 잡고, 떼면 놓아요' };
const name = () => { const t = (G.ph !== 'act' || A.keyFn) && LABEL[G.ph]; cv.setAttribute('role', t ? 'button' : 'img'); cv.setAttribute('aria-label', t || '실로 만든 조각'); };

// 단추가 사라져 초점을 잃었으면 지금 할 일에 놓아요
const focus = () => { if (document.activeElement === body || !document.activeElement) $('#btDo').focus({ preventScroll: true }); };
// ---- 객석
function show(first) { G.held = null; body.classList.remove('held'); A.leave(); A.scene = null; world.set(7); for (let n = 0; n < 150; n++) world.step(1, 1 / 60, true); world.c = 1; Object.assign(G, { z: 0, zt: 0, p: 0, tp: 0, tint: 0, main: 1, hand: 0, vis: false, cut: null }); phase('show'); say(TALE.show); A.prev(''); A.main('자리에 앉기', sit); if (first !== true) focus(); }
function sit() { wake().then(() => { if (G.ph === 'sit') [62, 57, 53, 50, 45, 38].forEach((m, k) => note(m, .4 - k * .03, { t: S.now + .3 + k * .34, dur: 3 })); }); world.set(8); phase('sit'); say(''); A.main(''); A.prev(''); }
// ---- 실 한 가닥
function gate(from) { phase('gate'); G.p = G.tp = 0; G.held = null; G.z = G.zt = 0; say(from === 'sit' ? TALE.first : G.cut ? TALE.again + `<p class="s">매듭은 내가 손을 놓은 자리예요.</p>` : from === 'reveal' ? TALE.again : TALE.back); A.main('실 당기기', () => {}); A.prev('객석부터 다시', () => show()); focus(); }
// 화면 높이 v에서 첫 실이 지나는 자리
const rest = () => { const a = world.spot([.17 * -5.4 / 1.0143, -5.4 / 1.0143, 0]), b = world.spot([.17 * 5.4 / 1.0143, 5.4 / 1.0143, 0]), v = w / h < .95 ? .40 : .46, t = (v - a[1]) / (b[1] - a[1]); return { lo: [a[0] * w, a[1] * h], hi: [b[0] * w, b[1] * h], at: [lerp(a[0], b[0], t) * w, v * h] }; };
// 활동에서 내 실이 걸리는 자리: 잡는 끝(e)과 왼쪽 벽 너머(f)
const hung = () => { const W = A.scene; if (!W) return null; L.VPm = A.cam.mat(w / h, h).VP; const y = W.Y(78), e = L.spot(0, y, W.zh(W.T)), f = L.spot(-9, y, W.zh(W.T)); return e && f ? { e: [e.x, e.y], f: [f.x, f.y] } : null; };

function grab(x, y, key) { if (G.ph !== 'gate' || G.held) return; wake(); const r = rest(); G.held = { x, y, key, t: performance.now(), ox: r.at[0], oy: key ? r.at[1] : cl(y, h * .1, h * .9) }; if (!key) { const t = (G.held.oy - r.lo[1]) / (r.hi[1] - r.lo[1]); G.held.ox = lerp(r.lo[0], r.hi[0], t); } H.x = G.held.ox; H.y = G.held.oy; H.vx = H.vy = 0; G.ks = 0; body.classList.add('held'); tale.classList.add('off'); note(50, .4, { dur: 2 }); A.stir(3000); }
function pull(x, y) { const g = G.held; if (!g || g.key) return; g.dx = x - g.x; g.dy = y - g.y; G.tp = cl(Math.hypot(g.dx, g.dy) / (.34 * span()), 0, 1.05); A.stir(); }
function drop(cut) { const g = G.held; if (!g) return; G.held = null; body.classList.remove('held'); A.stir(3000); if (!cut && cl(G.tp) > .62) return enter(); /* 빨리 당겨도 손이 닿은 자리로 봐요 */ G.tp = 0; tale.classList.remove('off'); if (!calm) for (const s of X) s.vib = .03 + .05 * G.p; note(50, .35, { dur: 1.6 }); }

// ---- 들어가기: 끝까지 당긴 실이 활동의 자리에 걸리고, 색이 번져요
function enter() { phase('enter'); G.cut = null; say(''); G.tp = 1; A.seen0 = false; G.vis = false; G.zt = way().wet ? 1 : 0; A.paint(way().pal); A.prev(''); A.go(); A.seen0 = false; A.relay(); /* 글이 놓인 뒤의 자리로 바로 */ A.scene.lrTo = 0; A.scene.lr = 0; CHORD.slice(1).forEach((m, k) => note(m, .5, { t: S.now + k * .045, dur: 2.6 })); }
function start() { G.vis = true; G.hv = 0; A.scene.wT = THIN; }
function ready() { phase('act'); const W = A.scene; W.lrTo = null; A.show(); A.prev('실로 돌아가기', () => leave('back')); A.el.focus({ preventScroll: true }); }
// ---- 나오기: 천이 내 실로 감겨 올라가고, 색이 빠져 실에만 남고, 실이 다시 서요
function leave(how) {
  if (G.ph !== 'act') return; const W = A.scene, k = A.D.found.air, e = hung(); G.how = how; const c = how === 'reveal' && W.cutT != null ? L.spot((W.cutT - W.T) * W.sx, W.Y(78), W.zh(W.cutT)) : null; A.leave(); A.main(''); A.prev(''); A.where('');
  G.cut = how === 'reveal' ? { d: c && e ? cl(Math.hypot(c.x - e.e[0], c.y - e.e[1]) / w, .10, .30) : .10, k: k + 3 } /* d는 화면 높이에 대한 몫 */ : null; Object.assign(W, { held: false, run: false, live: false, lrTo: 0, loop: W.loop, showTo: W.show }); G.zt = 0; G.out = null; G.hold = null; phase('leave'); [78, 74, 69, 66, 62, 57, 50].forEach((m, j) => note(m, .34 - j * .02, { t: S.now + .1 + j * .2, dur: 2.6 }));
}
function setWay(k) {
  G.way = k; $$('#ways button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.way === k)); try { history.replaceState(null, '', k === 'yarn' ? '?나' : location.pathname); } catch (e) { /* */ }
  if (G.ph === 'act' || G.ph === 'enter') { A.paint(way().pal); G.zt = way().wet ? 1 : 0; const W = A.scene; Object.assign(W, { col: way().pal.col, web0: way().web0, webA: way().webA, noShade: !way().wet, key: '' }); if (G.ph === 'act') { W.wT = way().wT; W.wB = way().wB; } A.stir(4000); }
}

// ---- 한 장
function strands(dt, E, D1, HA) {
  // 실 열 가닥이 한 가닥처럼 겹쳐 있어요. 당기면 저마다 조금씩 늦게 따라와서 부채처럼 벌어졌다가 다시 한 줄이 돼요
  const r = rest(), D = world.depth([0, 0, 0]), W = world.W, far = 1.5 * Math.max(w, h), at = (p) => world.at(p[0] / w, p[1] / h, D), up = Math.atan2(r.hi[1] - H.y, r.hi[0] - H.x), to = E ? Math.atan2(E.f[1] - E.e[1], E.f[0] - E.e[0]) : -Math.PI; let a1 = to; while (a1 > up) a1 -= 2 * Math.PI; if (up - a1 > Math.PI * 1.2) a1 += 2 * Math.PI; let n = 0, mv = 0, sx = 0, sy = 0, kn = null; const lo = [r.lo[0], r.lo[1]];
  for (const s of X) {
    const tg = G.tp > 1 ? 1 : G.tp; for (let k = 0; k < 2; k++) { const f = s.w * (G.ph === 'leave' ? .62 : 1); s.v += ((tg - s.x) * f * f - s.v * 1.5 * f) * dt / 2; s.x += s.v * dt / 2; } if (calm) { s.x = tg; s.v = 0; } mv = Math.max(mv, Math.abs(tg - s.x) + Math.abs(s.v) * .05); s.vib *= Math.exp(-dt * 2.1); const x = cl(s.x, 0, 1.03), a = lerp(up, a1, ez(cl((x - .12) / .88))), dx = Math.cos(a), dy = Math.sin(a), N = [H.x - dy * s.ox, H.y + dx * s.ox], P = [N[0] + dx * far, N[1] + dy * far]; sx += dx; sy += dy; if (s === X[4]) kn = [dx, dy, N];
    const vib = s.vib + (calm ? 0 : Math.min(.02, Math.abs(s.v) * .004)), ti = cl(G.tint * s.d * 1.35), M = [lerp(N[0], P[0], ti), lerp(N[1], P[1], ti)], wet = way().wet ? cl(G.z * 5) : 0, dyed = lerp3(JADE, [.97, 1, .965], wet), b = .75;
    if (ti > .001) W.lead(n++, at(N), at(M), b, dyed, 0, vib); if (ti < .999) W.lead(n++, at(M), at(P), b, G.old ? JADE : IVORY, 0, vib);
    const low = 1 - ez(cl((x - .1) / .62)); if (low > .002) { const B = [lerp(N[0], lo[0] + s.ox, low), lerp(N[1], lo[1], low)]; W.lead(n++, at(N), at(B), b, G.old ? JADE : IVORY, 0, vib * low); }
  }
  // 매듭: 활동에서 손을 놓은 자리. 짧고 곧은 실 여섯이 엇갈려 묶여요
  if (G.cut && HA > .02) { const c = [kn[2][0] + kn[0] * G.cut.d * h, kn[2][1] + kn[1] * G.cut.d * h], R = Math.max(7, h * .0105); G.knot = c; for (let k = 0; k < 7; k++) { const a = k * 2.4 + .5, b = a + 2.2; W.lead(n++, at([c[0] + R * Math.cos(a), c[1] + R * Math.sin(a) * .8]), at([c[0] + R * Math.cos(b), c[1] + R * Math.sin(b) * .8]), 1.3, [1, .86, .52], 0, 0); } } else G.knot = null;
  W.ln = n; world.hand = HA; G.mv = mv; const m = Math.hypot(sx, sy) || 1; return D1 || [sx / m, sy / m];
}
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

function frame(now) {
  requestAnimationFrame(frame); if (document.hidden || L.lost) { last = now; return; } const quiet = now > A.hot && !(A.seq && A.seq.run) && !S.live.size && !G.held; if (now - last < (quiet ? 30 : 0)) return; const gap = now - last, dt = Math.min(.05, gap / 1000); last = now; T += dt; A.t = T; G.t += dt; w = innerWidth; h = innerHeight;
  const [W, Hh, d] = L.size(), sc = A.scene, ph = G.ph; gl.bindVertexArray(null);
  if (ph === 'show' || ph === 'sit') { const r = world.step(ph === 'show' ? 1 : cl(G.t / (calm ? .4 : 5)), dt, calm); world.look(W, Hh); world.fade = 1; world.hand = 0; world.knot = null; world.W.ln = 0; world.draw(W, Hh); pace(gap, quiet); hint(ph === 'show' ? '빈자리에 앉아 보세요' : ''); if (ph === 'sit' && G.t > (calm ? .4 : 5) && (r < .012 || G.t > 7)) { const q = rest(); H.x = q.at[0]; H.y = q.at[1]; H.vx = H.vy = 0; for (const s of X) s.x = s.v = s.vib = 0; G.tint = 0; G.old = false; G.main = 1; G.hand = 0; gate('sit'); } return; }
  world.t += dt; world.look(W, Hh); world.knot = null; const g = G.held, r = rest();
  // 당기기
  if (g && g.key) { G.tp = Math.min(1.02, G.tp + dt * (g.key === 'full' ? .95 : .7)); g.dx = .30 * span() * G.tp; g.dy = .10 * span() * G.tp; if (g.key === 'full' && G.tp >= 1) { G.p = 1; drop(); } A.stir(); }
  if (ph === 'gate') { G.p += ((g ? cl(G.tp) : 0) - G.p) * (1 - Math.exp(-dt * (g ? 10 : 6))); G.tint = G.old ? 1 : cl((G.p - .06) / .62); G.zt = way().wet ? .175 * ez(cl((G.p - .30) / .70)) : 0; G.z = G.zt; if (g) { const k = Math.round(G.p * 6); if (k !== G.ks) { if (k > G.ks) note(CHORD[k], .5, { dur: 3 }); G.ks = k; if (!calm) for (const s of X) s.vib = Math.max(s.vib, .012); } if (G.tp >= 1 && !g.key) { g.full = (g.full || 0) + dt; if (g.full > 1.6) drop(); } else g.full = 0; } }
  if (ph === 'enter') { G.p += (1 - G.p) * (1 - Math.exp(-dt * 10)); G.tint = G.old ? 1 : cl((G.p - .06) / .62); }
  const E = sc && (ph === 'enter' || ph === 'leave' || ph === 'act') ? hung() : null;
  // 손: 잡으면 손가락에, 놓으면 걸릴 자리나 제자리로
  const to = ph === 'enter' ? E : ph === 'leave' && G.vis ? G.hold : null, tx = g ? g.ox + (g.dx || 0) : to ? to.e[0] : r.at[0], ty = g ? g.oy + (g.dy || 0) : to ? to.e[1] : r.at[1]; if (g) { const f = 1 - Math.exp(-dt * 40); H.x += (tx - H.x) * f; H.y += (ty - H.y) * f; H.vx = H.vy = 0; } else if (calm) { H.x = tx; H.y = ty; } else for (const [a, b, c] of [['x', 'vx', tx], ['y', 'vy', ty]]) for (let k = 0; k < 2; k++) { H[b] += ((c - H[a]) * 95 - H[b] * (ph === 'gate' ? 11 : 16)) * dt / 2; H[a] += H[b] * dt / 2; }
  if (Math.abs(H.vx) + Math.abs(H.vy) > 3) A.stir(300);
  // 번진 정도: 들어갈 때는 스미듯 시작해 빨라지고, 나올 때는 끝에서 천천히 실로 빨려 들어가요
  if (ph !== 'gate') { const v = calm ? 4 : ph === 'leave' ? .62 : .52; if (ph !== 'leave' || G.t > .25) G.z += cl(G.zt - G.z, -v * dt, v * dt); if (G.z !== G.zt) A.stir(300); }

  // ---- 바탕
  let dir = [-1, 0], from = [H.x, H.y]; const HA = ph === 'enter' ? (G.vis ? 1 - cl(G.hv / .35) : 1) : ph === 'leave' ? cl(G.out == null ? 0 : G.out / .25) : ph === 'act' ? 0 : G.hand; const full = way().wet || G.z > 0;
  world.W.ln = 0; if (ph === 'gate') { G.hand = Math.min(1, G.hand + dt * 3); G.main = Math.max(0, G.main - dt * 2.2); } else G.main = 0;
  if (ph === 'act' || (ph === 'leave' && G.out == null)) { if (E) { const m = Math.hypot(E.f[0] - E.e[0], E.f[1] - E.e[1]); dir = [(E.f[0] - E.e[0]) / m, (E.f[1] - E.e[1]) / m]; from = E.e; H.x = E.e[0]; H.y = E.e[1]; H.vx = H.vy = 0; } }
  else dir = strands(dt, ph === 'enter' ? E : ph === 'leave' ? G.hold : null, null, HA);
  const lx = way().pal, wallC = A.wall, flood = ph === 'gate' ? 0 : 1; void lx; void full; const R = REACH * h * Math.pow(cl(G.z), 1.6), Sx = ph === 'gate' ? w * (.05 + .75 * G.p) : ph === 'enter' ? w * (.05 + .75 * G.p + 8 * cl((G.z - .17) * 4)) : w * 9; void flood;
  if (G.z < 1 || calm || !G.vis) dye.draw(W, Hh, { e: from, d: dir, R: calm ? 0 : R, S: Sx, w: G.dyeW, q: d, o: world.spot([0, .05, 0]), flat: calm ? G.z : 0 });

  // ---- 활동의 실
  if (sc) {
    A.cam.step(calm ? 1 : dt, 2.6); for (let i = 0; i < 3; i++) wallC[i] += (A.wallTo[i] - wallC[i]) * (1 - Math.exp(-dt * 4)); if (ph === 'act' || ph === 'enter') { if (ph === 'act') A.tick && A.tick(dt, T); }
    const y = way();
    if (ph === 'enter') { if (!G.vis && ((G.t > .6 && G.mv < .03 && Math.hypot(H.x - E.e[0], H.y - E.e[1]) < 2.5) || G.t > 1.6 || calm)) start(); if (G.vis) { G.hv += dt; const u = ez(cl((G.hv - .1) / .6)); sc.wT = lerp(THIN, y.wT, u); sc.key = ''; if (G.hv > .3) sc.lrTo = .36; if (G.hv > .75 && (G.z >= G.zt * .72 || calm)) { sc.wT = y.wT; ready(); } } }
    if (ph === 'leave') { const u = ez(cl(G.t / .95)), v = ez(cl((G.t - .7) / .55)); sc.fold = sc.veil ? 0 : u; sc.wT = lerp(y.wT, THIN, v); sc.wB = sc.veil ? y.wB : lerp(y.wB, THIN, v); sc.webA = y.webA * (1 - u); sc.web0 = Math.max(.001, y.web0 * (1 - u)); sc.col = { ...y.pal.col, top: [...lerp3(y.pal.col.top, JADE, ez(cl(1.25 - G.z * 2))), 1] }; sc.bassKeep = 1; sc.key = ''; if (G.t > .5) sc.loop = null; if (G.t > (calm ? .1 : y.wet ? 1.35 : 1.2) && G.out == null && G.z < .30) { G.out = 0; G.tp = 1; G.p = 1; G.tint = 1; G.old = true; for (const s of X) { s.x = 1; s.v = 0; s.vib = 0; } H.x = E.e[0]; H.y = E.e[1]; H.vx = H.vy = 0; G.hold = E; } }
    if (G.vis) { sc.frame(dt, T); L.keep = G.z < 1 || calm; L.begin(A.cam, G.z >= 1 ? wallC : mix([.043, .039, .039, 1], [...G.dyeW.slice(0, 3), 1], cl(G.z)), sc.fog, T); sc.draw(L); if (ph === 'act') A.pin(); }
  }
  // 나오는 실이 다 겹쳐지면 활동의 실을 걷고, 실을 다시 세워요
  if (ph === 'leave' && G.out != null) { G.out += dt; if (G.out > .3 && A.scene) { A.scene = null; G.vis = false; G.tp = 0; if (!calm) for (const s of X) s.vib = .02; } if (!A.scene && G.out > .6 && G.z <= 0 && G.mv < .05) { G.hand = 1; gate(G.how); } }
  // ---- 어둠 속의 실과 매듭의 빛
  if (ph === 'gate' || ph === 'enter' || (ph === 'leave' && G.out != null)) { gl.bindVertexArray(null); if (ph === 'gate') { const a = (g ? .9 : .75) * G.hand; world.knot = [H.x / w, H.y / h, (g ? 46 : 40 + 5 * Math.sin(T * 2)) * d, a]; G.idle -= dt; if (!g && !calm && G.idle < 0) { G.idle = 3.4; for (const s of X) s.vib = Math.max(s.vib, .012); } } world.fade = G.main; if (G.main > .004) { world.W.ends(0, [0, 0, 0], [0, 0, 0]); } world.threads(W, Hh); }
  if (G.knot && ph === 'gate' && !g) { const k = G.cut; A.mark('my', `${k.k}에서 놓았어요`, { cls: 'my', at: () => ({ px: G.knot || [0, 0] }) }); A.pin(); } else if (ph !== 'act' && A.marks.size) A.unmark();
  hint(ph === 'gate' && !g && G.p < .05 ? (G.old ? '다시 당기면 〈에어〉로 들어가요' : '실을 잡고 옆으로 당겨 보세요') : '');
  pace(gap, quiet);
}
// 느린 기기: 두 번 잇따라 느리면 선명도를 낮춰요(띄엄띄엄 느린 것은 세지 않아요)
function pace(gap, quiet) { if (quiet || gap >= 200) return; slow.push(gap); if (slow.length <= 40) return; const m = slow.sort((a, b) => a - b)[20]; slow = []; if (m <= 34) { auto = 0; return; } if (++auto > 1 && L.q > .75) { L.q = Math.max(.75, Math.min(L.q, devicePixelRatio || 1) * .75); auto = 0; } }
function hint(t) { if (t && tip.textContent !== t) tip.textContent = t; tip.style.opacity = t ? 1 : 0; if (!t) return; const tw = tip.offsetWidth; let x, y; if (G.ph === 'show') { const c = world.spot([SEAT[0], SEAT[1] + 1.5, SEAT[2]]); x = c[0] * w - tw / 2; y = c[1] * h - 40; } else { x = H.x + 34; y = H.y - 14; if (x + tw > w - 12) { x = H.x - tw / 2; y = H.y + 34; } } tip.style.transform = `translate(${cl(x, 12, w - tw - 12).toFixed(1)}px,${cl(y, 56, h - 130).toFixed(1)}px)`; }

// ---- 손짓
function bind() {
  let id = null; const ev = (t, e) => { const p = A.ptr; if (p && p[t]) p[t]({ x: e.clientX, y: e.clientY, u: e.clientX / w, v: e.clientY / h, touch: e.pointerType === 'touch', t: e.timeStamp }); };
  cv.addEventListener('pointerdown', (e) => { if (id != null || (e.button && e.pointerType === 'mouse')) return; id = e.pointerId; try { cv.setPointerCapture(id); } catch (x) { /* */ } wake(); if (G.ph === 'act') return ev('down', e); if (G.ph === 'gate') return grab(e.clientX, e.clientY); if (G.ph === 'show') { const c = world.spot([SEAT[0], SEAT[1] + .6, SEAT[2]]); if (Math.hypot(c[0] * w - e.clientX, c[1] * h - e.clientY) < Math.max(64, h * .13)) sit(); } });
  cv.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; if (G.ph === 'act') ev('move', e); else pull(e.clientX, e.clientY); });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => { if (e.pointerId !== id) return; id = null; if (G.held && !G.held.key) drop(t === 'pointercancel'); else if (G.ph === 'act') ev(t === 'pointercancel' && A.ptr && A.ptr.cancel ? 'cancel' : 'up', e); }); cv.addEventListener('contextmenu', (e) => e.preventDefault());
  // 단추와 자판: 누르고 있으면 그만큼 당기고, 톡 누르면 끝까지 당겨요
  const bt = $('#btDo'); let pt = 0; const press = () => { if (G.ph !== 'gate' || G.held) return false; pt = performance.now(); grab(0, 0, 'hold'); return true; }, let1 = () => { if (!pt) return; const t = performance.now() - pt; pt = 0; if (G.held && G.held.key === 'hold') { if (t < 280) G.held.key = 'full'; else drop(); } };
  bt.addEventListener('pointerdown', (e) => { if (!e.button) press(); }); addEventListener('pointerup', let1); addEventListener('pointercancel', () => { pt = 0; if (G.held && G.held.key === 'hold') drop(true); }); bt.addEventListener('contextmenu', (e) => e.preventDefault());
  addEventListener('keydown', (e) => { A.stir(); if (e.ctrlKey || e.metaKey || e.altKey) return; const a = document.activeElement, onb = a && a.tagName === 'BUTTON'; if (G.ph === 'gate' && (e.key === ' ' || e.key === 'Enter') && (!onb || a === bt)) { e.preventDefault(); if (!e.repeat) press(); return; } if (G.ph === 'show' && !onb && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); return sit(); } if (G.ph !== 'act' || !A.keyFn || (onb && (e.key === 'Enter' || e.key === ' '))) return; if (A.keyFn(e.key, e) === false) e.preventDefault(); });
  // 누름 없이 click만 오는 도구(화면 읽기, 스위치, 음성)로도 당겨지게
  for (const q of [bt, cv]) q.addEventListener('click', (e) => { if (e.detail) return; if (G.ph === 'gate') grab(0, 0, 'full'); else if (q === cv && G.ph === 'show') sit(); else if (q === cv && G.ph === 'act' && A.keyFn) A.doFn(); }); bt.addEventListener('keyup', (e) => { if (e.key === ' ' && G.ph === 'gate') e.preventDefault(); });
  addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') let1(); A.keyUp && A.keyUp(e.key); });
  $$('#ways button').forEach((b) => { b.onclick = () => { if (G.ph === 'leave') return; setWay(b.dataset.way); }; }); $('#btMute').onclick = (e) => { S.unlock(); S.mute(!S.muted); e.currentTarget.textContent = S.muted ? '소리 켜기' : '소리 끄기'; e.currentTarget.setAttribute('aria-pressed', S.muted); };
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => A.relay(), 120); A.stir(); }); for (const t of ['pointerdown', 'pointermove']) addEventListener(t, () => A.stir(), { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { drop(true); A.cut(); S.ctx && S.ctx.suspend(); } else if (S.ctx) S.ctx.resume(); }); S.addEventListener('halt', () => A.cut()); for (const t of ['pointerup', 'touchend', 'keydown']) addEventListener(t, () => { if (S.ctx && S.ctx.state !== 'running') wake(); }, { capture: true, passive: true }); S.addEventListener('fail', () => { G.nos = true; A.cut(); A.where('소리를 불러오지 못했어요. 인터넷을 확인해 주세요.'); });
}
function boot() {
  if (!gl) { tale.innerHTML = '<p class="b">이 기기에서는 이 시안을 그릴 수 없어요.</p><p class="s">크롬이나 엣지에서 열어 주세요.</p>'; return; }
  shim(); const make = () => { world = new World(gl, FX.lite); dye = new Dye(gl); }; make(); G.dyeW = WAY.wall.pal.col.wall; A = new Host(L, S, air); A.onrun = () => { const W = A.scene, y = way(); Object.assign(W, { wT: y.wT, wB: y.wB, web0: y.web0, webA: y.webA, noShade: !y.wet }); }; A.onnext = () => leave('reveal'); A.onmain = name; L.onrestore = () => { make(); show(); };
  bind(); setWay(Q.has('나') || Q.get('way') === 'yarn' ? 'yarn' : 'wall'); S.warm('hf', 'o8'); show(true); requestAnimationFrame(frame);
}
window.seam = { G, H, X, L, S, get A() { return A; }, get world() { return world; }, show, sit, gate, enter, leave, setWay };
boot();
