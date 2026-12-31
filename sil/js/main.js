// 엔진: 차례(order.js)대로 장면을 받아 잇고, 손짓과 글과 소리를 실의 세계에 이어요. 장면을 더할 때는 고치지 않아요(DESIGN.md 4절).
import { World } from './world.js'; import { Sound } from './sound.js'; import { cl } from './gl.js'; import { ORDER, ALL } from './order.js'; import { pull } from './hands.js';
import * as lesson from '../lesson/gate.js'; import { saved, mine } from '../lesson/mine.js'; import { frame as board } from '../lesson/frame.js'; // 활동으로 들어가는 문과, 활동을 두르는 틀(차례, 인쇄, 제출 기록)
const $ = (s) => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, body = document.body, hit = $('#hit'), say = $('#say'), tip = $('#tip'), act = $('#act'), back = $('#back'); let cv = $('#cv');

// ---- 장면이 쓰는 도구 c
const S = new Sound(''), U = [], LIST = []; // U 걸음을 차례로 이은 것, LIST 모양을 차례로 이은 것
// i 지금 걸음, p 다음 모양으로 간 정도, tp 가려는 정도, mode: pull 손짓을 기다림, auto 저절로 감, hold 잠깐 멈춤, settle 실이 자리 잡는 중, wait 다 하고 쉬는 중
const st = { i: 0, p: 0, tp: 0, held: false, mode: 'pull', auto: 0, wait: 0, fade: 1, breath: 0 }, hand = { x: 0, y: 0, vx: 0, vy: 0, a: 0, fx: 0, fy: 0 };
const c = {
  S, st, hand, calm, world: null, still: false, lead: [], grab: null, q: Math.min(2, devicePixelRatio || 1), w: innerWidth, h: innerHeight, T: 0, dt: 0,
  get step() { return over || U[st.i]; }, get H() { return c.step.hand; },
  port: () => c.w / c.h < .95, span: () => Math.min(c.w, c.h * 1.1), home: () => c.H.home(c),
  // 하프시코드 음 하나. o: { t 시각, dur 길이(초) }
  note: (m, v = .6, o = {}) => S.ready('hf') && S.play('hf', m, { v, bus: 'main', ...o }),
  // 걸음의 화음을 주르륵
  strike: (v, gap) => c.step.chord.slice(0, 5).forEach((m, k) => c.note(m, v, { t: S.now + k * gap, dur: 2.8 })),
  // 앞으로 몇 초 동안은 계속 그려요. 화면을 바꾸면 불러요
  poke: (sec = .2) => { live = Math.max(live, performance.now() + sec * 1000); ask(); },
  // 실 몇십 가닥을 떨게 해요
  ring: (a) => { const { world } = c; if (!world || calm) return; for (let i = 0; i < world.N; i += 40) world.W.pluck(i, a * (.45 + .55 * ((i * .0137) % 1))); },
  text, strum, up, done, next, go, quietly: () => quiet(),
  // 큰 단추의 이름. 한 걸음 안에서 할 일이 바뀔 때 불러요(걸음을 옮기면 그 걸음의 label로 돌아가요)
  label: (t) => { if (act.textContent === t) return; act.style.minWidth = act.offsetWidth + 'px'; act.textContent = t; }, // 누르고 있는 손가락 밑에서 단추가 줄지 않게 너비는 그대로 둬요
};
let over = null; // 걸음 앞에 잠깐 세운 화면('지금까지 내 실')
let live = 0, raf = 0, last = 0, chain = false, inside = false, beat = 0, cross = null, lastNote = 0, going = false, came = 0; // cross 실을 스치는 손가락의 자리, going 다음 장면을 받는 중, came 이 걸음에 온 시각
const ask = () => { if (!raf && !document.hidden) { raf = requestAnimationFrame(frame); chain = inside; } };
function text(html) { if (say.dataset.t === (html || '')) return; say.dataset.t = html || ''; say.classList.add('off'); clearTimeout(text.t); text.t = setTimeout(() => { say.innerHTML = html || ''; say.classList.remove('off'); }, say.innerHTML ? (calm ? 0 : 260) : 0); }
async function wake() { try { await S.unlock(); if (S.on && !S.ready('hf')) await S.bank('hf'); } catch (e) { /* 소리 없이도 이어 가요 */ } }

// ---- 차례대로 받기. 실 한 가닥에서 시작하는 자리마다 새 묶음이에요. 앞의 두 묶음만 받으면 시작하고 나머지는 뒤에서 받아요
const parts = []; const ACTS = !/[?&]acts=0/.test(location.search); // ?acts=0: 활동과 제출을 빼고 시대 장면만(시험용)
for (const r of ORDER.filter((r) => r.file && (ACTS || r.kind === 'scene'))) if (!parts.length || r.first !== ALL) parts.push([r]); else parts[parts.length - 1].push(r);
// 주소로 뒤의 장면을 바로 열 때는 남은 파일을 한꺼번에 받기 시작해요. 이어 붙이는 차례는 아래의 load 그대로예요
if (location.hash.length > 1) for (const r of parts.flat()) import(r.kind === 'scene' ? `./scenes/${r.file}.js` : `../lesson/${r.lesson}/gates.js`).catch(() => {});
let part = 0, left = parts.length, line = Promise.resolve(); // left 아직 차례에 이어 붙이지 않은 묶음의 수(받는 중인 것도)
// 앞의 것을 다 받은 뒤에 다음 것을 받아요. 늦게 온 장면이 차례를 바꾸지 않게
const load = () => (line = line.then(take, take));
async function take() { const rows = parts.shift(); if (!rows) return false; try { await add(rows); } finally { left--; } return true; }
async function add(rows) {
  const url = (r) => (r.kind === 'scene' ? `./scenes/${r.file}.js` : `../lesson/${r.lesson}/gates.js`), wrap = (r, x) => (r.kind === 'scene' ? x : lesson.gate(r, x)), got = await Promise.all(rows.map((r) => import(url(r)).catch(() => import(url(r) + '?2')).then((m) => wrap(r, m.default), (e) => { console.error(`장면을 받지 못해 건너뛰어요: ${r.file}`, e); })));
  got.forEach((sc, n) => {
    if (!sc) return; const at = {}, row = rows[n], bad = (o, why) => new Error(`scenes/${row.file}.js의 걸음 ${o.id}: ${why}`); for (const k in sc.shapes) { at[k] = LIST.length; LIST.push({ ...sc.shapes[k], name: `${row.id}.${k}`, part }); }
    sc.steps.forEach((o) => { for (const k of ['from', 'to']) if (o[k] && !(o[k] in at)) throw bad(o, `${k}에 적은 모양 '${o[k]}'이 shapes에 없어요`); if (U.some((x) => x.id === o.id)) throw bad(o, '같은 이름의 걸음이 이미 있어요'); U.push({ hand: pull, ...o, scene: sc, row, part, from: o.from ? at[o.from] : null, to: o.to ? at[o.to] : null }); });
  }); part++; link();
}
// 걸음마다 물릴 두 모양 a → b. from이 있으면 거기서, 없으면 앞 걸음이 끝난 모양에서 시작해요. to가 있으면 지금 모양에서 to로 가고, 없으면 그 자리에 머물러요. 손짓 없이 머무는 걸음(auto)은 앞 걸음이 도착한 그대로 두어 실이 흔들리지 않아요
function link() {
  let cur = 0; U.forEach((o, i) => {
    if (o.from != null) cur = o.from; if (o.to != null) { o.a = cur; o.b = cur = o.to; o.via = o; o.full = false; return; } const p = U[i - 1], n = o.act ? null : U.slice(i + 1).find((x) => x.to != null); /* [S14] 활동의 문은 제 실 한 가닥뿐이에요. 뒤 장면의 모양을 미리 잡으면 당길 때 눈이 그 장면 쪽으로 물러나 실이 짧아져요 */
    if (o.full = !!(p && p.to === cur && o.auto && !o.hand.always)) { o.a = p.a; o.b = p.b; o.via = p; } else { o.a = cur; o.b = n ? n.to : cur; o.via = n || {}; }
  });
}
const find = (id) => { const i = U.findIndex((o) => o.id === id); return i < 0 ? U.findIndex((o) => o.row.id === id) : i; };

// ---- 화면 하나. 느린 기기는 실을 줄이고, 가장 느린 기기는 모서리 다듬기도 꺼요(그것은 캔버스를 만들 때만 정할 수 있어 새 캔버스로 바꿔요)
const TIER = [{ N: 2800 }, { N: 1700 }, { N: 1000, q: .7, rough: true }]; let tier = 0, gl = null; const pics = {}, fixed = /[?&]light=([012])/.exec(location.search); // ?light=0|1|2: 저절로 바뀌지 않게 붙들어 두기(시험용)
// 활동은 WebGL2로 그려요. 한 캔버스에서 장면과 활동을 이어 그리려고 장면도 WebGL2에서 돌리고, WebGL1에서 쓰던 이름만 맞춰 줘요. WebGL2가 없으면 장면은 WebGL1로, 활동은 따로 얹은 평면 캔버스(#cv2)로 그려요
function shim(gl) { const get = gl.getExtension.bind(gl), x = { vertexAttribDivisorANGLE: (i, d) => gl.vertexAttribDivisor(i, d), drawArraysInstancedANGLE: (m, f, n, p) => gl.drawArraysInstanced(m, f, n, p) }; gl.two = true; gl.getExtension = (n) => (n === 'ANGLE_instanced_arrays' ? x : get(n)); }
function stage(n) {
  const T = TIER[n], rough = !!T.rough; if (T.q) c.q = Math.min(c.q, T.q);
  if (c.world) c.world.free(); c.world = null;
  if (gl && rough !== gl.rough) { const e = cv.cloneNode(); cv.replaceWith(e); const x = gl.getExtension('WEBGL_lose_context'); cv = e; if (x) x.loseContext(); gl = null; }
  if (!gl) {
    const set = { antialias: !rough, alpha: false, powerPreference: 'high-performance' }; gl = !/[?&](2d|gl1)\b/.test(location.search) && cv.getContext('webgl2', set); if (gl) shim(gl); else gl = cv.getContext('webgl', set); if (!gl) throw new Error('webgl'); gl.rough = rough; const me = cv;
    me.addEventListener('webglcontextlost', (e) => { if (me === cv) { e.preventDefault(); c.world = null; clearTimeout(plain.t); plain.t = setTimeout(plain, 3000); } }); me.addEventListener('webglcontextrestored', () => { if (me === cv) { clearTimeout(plain.t); c.world = null; build(tier); if (st.mode === 'act') { const o = c.step; c.world.set(o.a, o.b, o.via); lesson.mend(c); ask(); } else { lesson.mend(c); size(); if (over && shown) my(shown); else go(st.i, true); } } });
  }
  tier = n; c.world = new World(gl, T.N, LIST); for (const k in pics) if (pics[k].ready) c.world.picture(k, pics[k]); cv.width = Math.round(c.w * c.q); cv.height = Math.round(c.h * c.q);
}
// 3D를 못 쓰거나 쓰다가 끊겨 3초 안에 돌아오지 않으면 멈춘 그림으로 넘어가요. 돌아오면 다시 3D로
function plain(on = true) { c.still = !!on; cv.style.display = on ? 'none' : ''; $('#still').style.display = on ? 'block' : ''; if (on) { c.world = null; if (st.mode === 'act') lesson.mend(c); c.poke(1); } }
function build(n) { try { stage(n); if (c.still) plain(false); } catch (e) { plain(); } }
// 앞으로 쓸 것을 미리: 모양은 틈틈이 하나씩 만들고, 그림과 녹음은 일곱 걸음 앞에서 받아요
let made = 0;
function ahead(ms = 700) {
  clearTimeout(made); made = setTimeout(() => {
    if (st.held || st.mode === 'auto') return ahead(300); const k = c.world ? LIST.findIndex((s, i) => s.part <= c.step.part + 1 && !c.world.f[i]) : -1; if (k < 0) { made = 0; return; } c.world.get(k); ahead(120);
  }, ms);
}
const asked = new Set();
let again = 0; // 그림을 못 받아 다시 받아 본 횟수
function near() { for (const o of U.slice(st.i, st.i + 8)) { for (const k of [o.a, o.b]) { const p = LIST[k].pic; if (p && !pics[p.src]) { const im = pics[p.src] = new Image(); im.onload = () => { im.ready = true; if (c.world) c.world.picture(p.src, im); c.poke(); }; im.onerror = () => { delete pics[p.src]; if (again++ < 5) setTimeout(near, 3000); }; im.src = p.src; } } if (o.scene.need && !asked.has(o.scene)) { asked.add(o.scene); o.scene.need(c); } } }

const weak = () => (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
let T = null; // 틀(차례, 기록)
// 다시 열었을 때와 끝까지 했을 때: 지금까지 내 실
let shown = null; // 보여 준 것(그림 장치가 끊겼다 돌아오면 같은 화면을 다시 세워요)
function my(to) { const i = find(to.id); if (i < 0) return false; shown = to; go(i, true, mine(c, U[i], to, { go: () => go(i), list: () => T.show(true), chord: (id) => (U.find((o) => o.row.id === id && o.chord) || { chord: [50, 57, 62] }).chord })); if (to.end) { st.mode = 'wait'; st.p = st.tp = 1; act.hidden = false; } return true; }
async function boot() {
  T = board({ S, c, open, away, app: () => lesson.need(c, U.find((o) => o.act).row).then(lesson.app) }); const to = ACTS && !location.hash ? saved() : null;
  await load(); await load(); const [hash, step] = location.hash.slice(1).split('/'), want = hash || (to && to.id); while (want && find(want) < 0 && await load());
  build(fixed ? +fixed[1] : weak() ? 1 : 0);
  lesson.wire({ gl: () => (c.world ? gl : null), cv: () => cv, flat: (on) => { const e = $('#cv2'); e.hidden = !on; return e; }, open, next: async () => { size(); const i = st.i, n = opens; while (st.i + 1 >= U.length && left) { await load(); if (st.i !== i || opens !== n) return; /* 기다리는 사이 다른 자리로 갔어요 */ } if (ended()) { const r = c.step.row; if (r.kind === 'scene') T.done(r.id); /* [S15] 맨 끝이 배우는 글이면 여기서 했다고 적어요 */ my({ id: r.id, k: 0, end: true }); } else next(true); }, again: () => { size(); go(st.i); } });
  size(); if (!to || !my(to)) go(Math.max(0, find(want)), true); if (step && c.step.act) lesson.direct(c, +step); else S.warm('hf'); window.sil = { lesson: lesson.state, get app() { return lesson.app(); }, open, st, hand, go, U, LIST, c, path: () => (free() ? c.H.path(c) : null), goal: () => (c.step.goal ? c.step.goal(c) : null), get q() { return c.q; }, get world() { return c.world; } };
  while (await load()) near(); window.sil.all = true;
}
function size() { c.w = innerWidth; c.h = innerHeight; if (c.world) { cv.width = Math.round(c.w * c.q); cv.height = Math.round(c.h * c.q); } if (!st.held) place(); c.poke(.3); }
function place() { const [x, y] = c.home(); hand.x = x; hand.y = y; hand.vx = hand.vy = hand.fx = hand.fy = 0; }
function tie() { c.lead = []; if (!c.world || c.step.auto) return; c.world.look(cv.width, cv.height); c.H.tie(c); }

// 다른 자리로 바로. k가 있으면 문을 지나지 않고 그 활동의 k번째 단계로
let opens = 0; // 차례에서 고른 자리로 정말 간 횟수. 다음 자리를 기다리는 사이 늘었으면 그 자리에 머물러요. 고르기만 하고 못 갔으면 늘지 않아서 다음 자리로 이어져요
let asks = 0; // 가고 싶다고 한 차례. 받는 동안 다른 자리를 고르거나 실을 잡으면 먼저 것은 없던 일이 돼요
async function open(id, k) {
  const turn = ++asks; if (find(id) < 0 && ORDER.some((r) => r.id === id)) { // 아직 안 온 묶음이면 기다려요
    const tell = (t) => { if (st.mode === 'act') lesson.app().where(t); else text(`<p class="b">${t}</p>`); }; tell('활동을 받고 있어요.'); while (find(id) < 0 && left && turn === asks) await load(); if (turn !== asks) return; if (find(id) < 0) return tell('이 자리를 받지 못했어요. 인터넷을 확인하고 새로 고침해 주세요.');
  }
  const i = find(id); if (i < 0) return; opens++; quiet(); lesson.stop(); size(); go(i, true); if (k != null && c.step.act) lesson.direct(c, k);
}
// 자리를 비웠을 때: 잡고 있던 것을 놓고 소리를 멈춰요
function away() { up(true); S.hush(); quiet(); if (st.mode === 'act') lesson.cut(); }
// ---- 걸음 옮기기. jump: 이어서 가는 것이 아니라 바로 그 걸음에서 시작
function go(i, jump, o0 = null) {
  over = o0 && { ...U[i], ...o0 }; const from = U[st.i]; if (from && !jump && from.row !== U[i].row && from.row.kind === 'scene') T.done(from.row.id); T.at(U[i].row, jump); st.i = i; st.p = st.tp = 0; st.held = false; st.wait = st.auto = 0; c.grab = null; beat = 0; const o = c.step, { world } = c, was = U[i - 1]; st.mode = o.auto ? 'auto' : 'pull'; body.classList.toggle('rest', !!o.auto); body.classList.remove('pull');
  if (world) {
    const same = world.a === o.a && world.b === o.b; if (jump || !same) world.set(o.a, o.b, o.via, !jump && world.a === o.a); if (o.full && jump) for (let n = 0; n < 160; n++) world.step(1, 1 / 60, true);
    world.grab = [0, 0, 0]; if (jump) { st.fade = 0; world.c = o.full ? 1 : 0; }
  }
  came = performance.now(); if (o.full) st.p = 1; text(o.now || (was && was.then) || ''); back.hidden = i < 2 || !!o.solo; act.hidden = !!o.auto; body.classList.toggle('door', !!o.act || !!o.solo || (!o.auto && !!LIST[o.a] && LIST[o.a].still === 'a/f0.jpg')); /* door: 실 한 가닥만 서 있는 걸음 */ if (!o.auto) { act.style.minWidth = ''; act.textContent = o.label || '실 당기기'; } /* 저절로 가는 걸음에서는 단추가 숨은 채 자리만 지켜요(style.css). 이름을 바꾸면 그 너비만큼 '이전 장면'이 옮겨 와요 */ hit.setAttribute('aria-label', (o.tip || '실 당기기') + '. ' + (o.how || '스페이스를 누르고 있으면 당겨져요'));
  hand.a = 0; if (o.enter) o.enter(c, jump); lesson.handed(c); place(); tie(); near(); if (!made) ahead(); c.poke(12);
}
// 저절로 넘어가던 걸음이 맨 끝이면(self) 처음으로 돌아가지 않고 단추를 기다려요
const ended = () => st.i + 1 >= U.length && !left;
async function next(self) {
  const i = st.i; if (i + 1 >= U.length && left) { if (going) return; going = true; try { while (i + 1 >= U.length && left) await load(); } finally { going = false; } if (st.i !== i) return; }
  if (i + 1 < U.length) go(i + 1); else if (self) arrive(); else go(0, true);
}
// 끝까지 했을 때: 소리와 글이 먼저 오고, 실이 다 자리 잡으면 다음 걸음을 물려요
function done() { if (st.mode === 'settle') return; const o = c.step; st.held = false; body.classList.remove('pull'); if (o.chord) c.strike(.55, .045); if (o.done) o.done(c); st.p = 1; st.mode = 'settle'; st.wait = 0; if (o.then) text(o.then); act.hidden = true; if (c.still) next(true); }
function arrive() { const o = c.step; if (!o.stay && !ended()) { st.mode = 'settle'; st.wait = 0; if (c.still) next(true); return; } st.mode = 'wait'; body.classList.remove('rest'); act.hidden = false; act.style.minWidth = ''; act.textContent = o.button || (ended() ? '처음부터' : '이어 가기'); if (!o.hand.always) act.focus({ preventScroll: true }); c.poke(8); }
const press = () => { asks++; if (c.step.press) c.step.press(c); else next(); };
const quiet = () => { S.stopTape(.3); if (c.step.scene.hush) c.step.scene.hush(c); };

// ---- 손짓을 받아 지금 걸음의 손짓(H)에 건네요
const free = () => st.mode === 'pull' || (st.mode === 'wait' && c.H.always); // 지금 잡을 수 있는지
function down(x, y, key) {
  wake(); if (st.held) return; const o = c.step; if (st.mode === 'wait' && !c.H.always && !key) { const g = o.goal && o.goal(c); if (g && Math.hypot(g[0] - x, g[1] - y) < Math.max(56, c.h * .10)) return press(); cross = [x, y]; strum(x, y, x, y, true); return; }
  if (free()) { asks++; st.held = true; c.grab = { x, y, key }; hand.fx = hand.fy = 0; body.classList.add('pull'); if (o.grab) o.grab(c); c.H.down(c, x, y); } else if (!key) cross = [x, y]; c.poke();
}
function move(x, y) { if (cross && !st.held) { strum(cross[0], cross[1], x, y); cross = [x, y]; return; } const { grab } = c; if (!st.held || !grab || grab.key) return; c.poke(); c.H.move(c, x - grab.x, y - grab.y); }
function up(cut) { cross = null; if (!st.held) return; st.held = false; body.classList.remove('pull'); c.poke(3); if (c.H.up(c, cut) === 'on') { st.held = true; c.grab.key = 'full'; body.classList.add('pull'); } } // 'on': 큰 단추를 조금 누르다 뗀 것. 되돌리지 않고 끝까지 이어 가요
// 손가락이 가로지른 실을 뜯어요. 짧은 줄은 높게, 긴 줄은 낮게 울려요
function strum(x0, y0, x1, y1, tap) {
  const { world, w, h } = c; if (!world || !world.C) return; const { W, N, C } = world, A = [0, 0, 0], B = [0, 0, 0], out = [], a0 = [x0, y0], a1 = [x1, y1], side = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  for (let i = 0; i < N; i++) { if (W.lit(i) < .03) continue; W.ends(i, A, B); if (world.depth(A) < .3 || world.depth(B) < .3) continue; const p = world.spot(A), r = world.spot(B); p[0] *= w; p[1] *= h; r[0] *= w; r[1] *= h; const l = Math.hypot(r[0] - p[0], r[1] - p[1]) + 1e-6, d1 = side(p, r, a1) / l, d0 = side(p, r, a0) / l, t = ((x1 - p[0]) * (r[0] - p[0]) + (y1 - p[1]) * (r[1] - p[1])) / l / l; if (t < .01 || t > .99) continue; if (!(d0 * d1 < 0 || (tap && Math.abs(d1) < 7))) continue; W.pluck(i, 6 * c.q * world.depth(A) / C.px); out.push([i, l]); if (out.length > 60) break; }
  if (!out.length) return; c.poke(2.5); const now = performance.now(); if (now - lastNote < 55) return; lastNote = now; const SC = [50, 53, 57, 60, 62, 65, 69, 72, 74, 77, 81]; const [i, l] = out[out.length >> 1], k = cl(1 - Math.log(l / h * 3 + .12) / 2.2 - .75), m = SC[Math.round(cl(k * .7 + ((i * .618) % 1) * .3) * (SC.length - 1))]; c.note(m, .42, { dur: 1.8 });
}

// 손가락 하나만 따라가요. 잡고 있는 동안 다른 손가락이나 손바닥이 닿아도 흔들리지 않게
let finger = null, seen = null; const off = (cut, lost) => (e) => { if (e.pointerId !== finger) return; finger = null; cross = null; lesson.input.up(e, cut && !lost); if (c.grab && !c.grab.key) up(cut); };
hit.addEventListener('pointerdown', (e) => { if (e.button || (finger !== null && !e.isPrimary)) return; finger = e.pointerId; try { hit.setPointerCapture(e.pointerId); } catch (_) { /* */ } seen = e; if (st.mode === 'act') { wake(); lesson.input.down(e); return ask(); } down(e.clientX, e.clientY); });
hit.addEventListener('pointermove', (e) => { if (st.mode === 'act') return lesson.input.move(e, e.pointerId === finger, finger === null); if (e.pointerId === finger) move(e.clientX, e.clientY); }); hit.addEventListener('pointerup', off()); hit.addEventListener('pointercancel', off(true)); hit.addEventListener('lostpointercapture', off(true, true)); hit.addEventListener('contextmenu', (e) => e.preventDefault()); // lostpointercapture: 붙든 것을 기기가 빼앗아 가도 굳지 않게
// 빠르게 쓸고 나면 크롬이 그것을 화면 밀기로 여겨, 바로 다음 누르기를 '밀리던 화면을 멈추려는 것'으로 삼켜요(touch-action: none이어도 그래요). 그래서 쓸기를 막아요. 넘겨 읽을 것이 있는 자리(보기 줄)는 막지 않고, 누르다 조금 흔들린 것도 막지 않아요
let sw = [0, 0, false]; const rolls = (x, top) => { for (; x; x = x.parentElement) { if (x.scrollHeight > x.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(x).overflowY)) return true; if (x === top) return false; } return false; };
for (const q of ['#hit', '#top', '#nav', '#hud', '#strip', '#play']) { const el = $(q); el.addEventListener('touchstart', (e) => { const t = e.touches[0]; sw = [t.clientX, t.clientY, rolls(e.target, el)]; }, { passive: true }); el.addEventListener('touchmove', (e) => { const t = e.touches[0]; if (e.cancelable && !sw[2] && Math.hypot(t.clientX - sw[0], t.clientY - sw[1]) > 12) e.preventDefault(); }, { passive: false }); }
// 큰 단추와 스페이스: 누르고 있으면 그만큼 하고, 톡 누르면 끝까지 해요. 누른 시간은 손가락이 닿고 떨어진 때(timeStamp)로 재요. 지금 시각으로 재면 느린 기기에서 첫 누름(소리 장치를 켜느라 화면이 밀려요)이 길게 누른 것이 돼요
const TAP = 260, at = (e) => e.timeStamp || performance.now(), release = (ms) => { if (c.grab && c.grab.key === 'hold') { if (ms < TAP) c.grab.key = 'full'; else up(); } }; let pt = 0, thumb = null, held = false;
const early = (e) => performance.now() - came < (e && e.detail && st.mode === 'wait' ? 900 : 400); // 걸음이 막 바뀌었을 때 두 번째로 누른 것은 받지 않아요. 같은 자리의 단추가 다른 일을 하게 됐으니까요. 글을 읽고 누르는 '이어서'는 더 기다려요. 두 번 톡 누른 손가락이 새 글을 못 본 채 넘기지 않게요
act.addEventListener('pointerdown', (e) => { held = false; if (e.button || pt || st.mode !== 'pull' || early()) return; pt = at(e); thumb = e.pointerId; down(0, 0, 'hold'); }); addEventListener('pointerup', (e) => { if (!pt || e.pointerId !== thumb) return; const ms = at(e) - pt; held = ms >= TAP; release(ms); pt = 0; }); addEventListener('pointercancel', (e) => { if (pt && e.pointerId === thumb) { pt = 0; up(true); } });
act.addEventListener('keydown', (e) => { if (e.repeat) e.preventDefault(); });
act.addEventListener('click', (e) => { const skip = held && e.detail; held = false; if (skip || early(e)) return; if (st.mode === 'wait') return press(); if (st.mode === 'pull' && !st.held) down(0, 0, 'full'); });
let typed = '', kt = 0; // 누르고 있는 글쇠와 누른 때
addEventListener('keydown', (e) => { if (e.target.closest && e.target.closest('dialog,.cr-veil,textarea,input,#index')) return; if (st.mode === 'act') return lesson.input.key(e); if (e.target.closest && e.target.closest('header,#back,#act,#strip')) return; if (![' ', 'Enter', 'ArrowDown', 'ArrowRight'].includes(e.key)) return; e.preventDefault(); if (e.repeat || typed) return; typed = e.key; kt = at(e); if (st.mode === 'wait' && !c.H.always) press(); else down(0, 0, 'hold'); });
addEventListener('keyup', (e) => { lesson.input.keyUp(e.key, at(e)); if (e.key !== typed) return; typed = ''; e.preventDefault(); release(at(e) - kt); });
addEventListener('blur', () => { typed = ''; pt = 0; if (finger !== null && seen) lesson.input.up(seen, true); finger = null; up(true); }); // 다른 창으로 가면 떼는 것을 알 수 없어요. 활동에서는 끊긴 것으로 쳐요(스스로 놓은 것으로 치면 못 견디고 놓은 자리나 첫 답으로 적혀요)
// 누르던 큰 단추가 사라지면 그 자리로 '이전 장면'이 옮겨 와요. 거기서 손가락을 떼면 크롬은 '이전 장면'을 누른 것으로 쳐요. 그래서 다른 데서 누르기 시작한 손가락이 떨어진 것은 받지 않아요. 자판과 화면 읽기 프로그램은 손가락 누름 없이 click만 보내니 그대로 들어요
// 큰 단추를 누른 자리를 곧바로 다시 누른 것도 받지 않아요(twice). 큰 단추를 두 번 누른 것이지 '이전 장면'을 누르려던 것이 아니에요
let began = null, lift = 0, spot = null; const twice = (e) => spot && at(e) - spot.t < 1500 && Math.hypot(e.clientX - spot.x, e.clientY - spot.y) < 48; addEventListener('pointerdown', (e) => { clearTimeout(lift); began = e.target; if (act.contains(e.target)) spot = { x: e.clientX, y: e.clientY, t: at(e) }; }, true); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { clearTimeout(lift); lift = setTimeout(() => { began = null; }, 400); }, true);
back.addEventListener('click', (e) => { if (e.detail && ((began && !back.contains(began)) || twice(e))) return; asks++; let i = st.i - 1; while (i > 0 && U[i].auto) i--; quiet(); go(i, true); });
$('#snd').addEventListener('click', () => { S.mute(!S.muted); if (!S.muted) wake(); }); S.addEventListener('mute', () => { const b = $('#snd'); b.textContent = S.muted ? '소리 켜기' : '소리 끄기'; b.setAttribute('aria-pressed', S.muted); });
for (const t of ['pointerup', 'touchend', 'keydown']) addEventListener(t, () => { if (S.ctx && S.ctx.state !== 'running' && !document.hidden) S.unlock(); }, { capture: true, passive: true }); // 멈춘 소리 장치는 다음에 만질 때 다시 켜요
$('#src').addEventListener('click', () => { $('#credit').showModal(); $('#credit').scrollTop = 0; }); $('#close').addEventListener('click', () => $('#credit').close());
addEventListener('resize', () => { if (window.sil) { size(); tie(); } }); addEventListener('hashchange', () => { const [id, k] = location.hash.slice(1).split('/'); if (window.sil && id) open(id, k ? +k : null); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { up(true); if (st.mode === 'act') lesson.cut(); if (S.ctx) S.ctx.suspend(); } else { if (S.ctx) S.ctx.resume(); cancelAnimationFrame(raf); raf = 0; if (window.sil) c.poke(1); } });

// ---- 매 장
function frame(now) {
  raf = 0; inside = true; if (st.mode === 'act') { if (now - last >= lesson.idle(now)) { const d = c.dt = Math.min(.05, (now - last) / 1000 || .016); last = now; c.T += d; lesson.frame(c, d); } ask(); inside = false; return; }
  const o = c.step, real = chain, gap = now - last, dt = c.dt = Math.min(.05, gap / 1000 || .016), { w, h } = c; last = now; c.T += dt; c.gap = real ? gap : 0; // [S12] 쉬지 않고 이어 그렸을 때만 앞 장과의 사이(ms). 초상이 느린지 볼 때 써요(talk.js)
  if (st.held) { if (c.grab && c.grab.key) c.H.press(c, dt); c.poke(); }
  if (st.mode === 'auto') { const a = c.step; st.auto += dt / (calm ? .4 : a.auto); st.p = a.full ? 1 : a.to == null ? 0 : cl(st.auto); c.poke(); if (st.auto >= 1) arrive(); }
  else if (free()) c.H.run(c, dt);
  else if (st.mode === 'settle') { st.wait += dt; c.poke(); if ((c.world && c.world.W.rest < .012 && st.wait > .15) || st.wait > 2.4) next(true); }
  const { world, H } = c;
  // 하는 만큼 한 음씩
  if (st.held && o.chord) { const k = H.beat(c); if (k !== beat) { beat = k; if (!calm) c.lead.forEach((l) => { l.v = Math.max(l.v, .02); }); c.note(o.chord[cl(k, 0, 6)], .5); } }
  if (st.mode === 'pull') { if (st.held && H.far(c)) say.classList.add('off'); else if (!st.held && st.p < .1 && say.innerHTML) say.classList.remove('off'); }
  // 매듭: 잡으면 손가락에 붙고, 놓으면 제 무게로 돌아가요
  const [hx, hy] = c.home(), idle = st.mode === 'pull' && !st.held && !calm ? 6 * Math.max(0, Math.sin(c.T * 1.9)) ** 3 : 0, d = o.dir || [.8, .1], X = hx + (st.held ? hand.fx : d[0] * idle), Y = hy + (st.held ? hand.fy : d[1] * idle);
  if (st.held) { const f = 1 - Math.exp(-dt * 40); hand.x += (X - hand.x) * f; hand.y += (Y - hand.y) * f; hand.vx = hand.vy = 0; } else for (const [a, b, z] of [['x', 'vx', X], ['y', 'vy', Y]]) { hand[b] += ((z - hand[a]) * 170 - hand[b] * (calm ? 26 : 9)) * dt; hand[a] += hand[b] * dt; } if (Math.abs(hand.vx) + Math.abs(hand.vy) > 4) c.poke();
  const on = free() ? 1 : 0; hand.a += (on - hand.a) * (1 - Math.exp(-dt * (on ? 3.5 : 7))); if (Math.abs(on - hand.a) > .01) c.poke(); st.fade += (1 - st.fade) * (1 - Math.exp(-dt * 3.2)); if (st.fade < .99) c.poke();
  if (world) {
    if (world.step(st.p, dt, calm) > .002) c.poke(); const W = cv.width, Z = cv.height; world.look(W, Z); world.fade = st.fade; world.hand = hand.a * st.fade; world.knot = null; world.W.ln = 0; world.grab = [0, 0, 0]; world.t0 = .5; H.knot(c, hx, hy, on); if (c.step.frame) c.step.frame(c, dt); show(W, Z);
  } else if (c.still) { flat(c.step); if (c.step.frame) c.step.frame(c, dt); }
  const t = !st.held && ((st.mode === 'pull' && st.p < .03) || st.mode === 'wait') ? o.tip || '' : ''; if (t && tip.textContent !== t) tip.textContent = t; tip.style.opacity = t ? 1 : 0;
  if (t) { const b = tip.offsetWidth, [x, y] = (o.tipAt && o.tipAt(c, b)) || H.tipAt(c, b); tip.style.transform = `translate(${cl(x - b / 2, 12, w - b - 12).toFixed(1)}px,${cl(y, 50, h - 130).toFixed(1)}px)`; }
  // 가만히 두면 눈이 아주 천천히 움직이다가, 한참 손대지 않으면 멈춰 쉬어요
  if (now < live || (!calm && now < live + 16000 && st.mode !== 'auto')) ask(); inside = false; judge(gap, real && now < live);
}
// 느린 기기: 쉬지 않고 이어 그린 장 사이의 시간을 재서(가운데 값) 가볍게 해요. 1초 20장에 못 미치는 일이 없게 하는 것이 목표예요.
// 조금 느리면 선명도 → 실 1700 → 다시 선명도를 한 단계씩. 많이 느리면(1초 14장 아래) 선명도를 1로, 그래도 느리면 바로 가장 가벼운 화면으로
// 선명도를 낮추고 실까지 줄였는데도 그대로이고 1초 22장은 넘으면, 화면이 원래 그만큼만 그리는 것(24·25Hz 전자칠판)이니 처음대로 되돌려요. 되돌리기는 한 번뿐이라 오락가락하지 않아요
// 느릴수록 27장을 다 모으는 데 오래 걸리니 1.6초가 지나면 정해요. 처음 켤 때 한두 번 끊기는 것에는 속지 않아요(넷 가운데 셋이 느려야 해요)
let slow = [], sum = 0, before = 1e9, limit = 34, from = null; // from 낮추기 시작한 때의 걸음, 단계, 선명도, 한 장의 시간
function judge(gap, real) {
  if (!real || !c.world || fixed) { slow = []; sum = 0; return; } slow.push(gap); sum += gap; if (slow.length < 27 && (sum < 1600 || slow.length < 4)) return;
  const m = slow.sort((a, b) => a - b)[(slow.length - 1) >> 1], gain = m < before * .95, far = m > 70; slow = []; sum = 0; before = m;
  if (m <= limit || (from && from.i !== st.i)) from = null; if (m <= limit) return;
  if (limit === 34 && from && tier > from.tier && m < 46 && m > from.m * .95) { limit = 50; c.q = from.q; lighten(from.tier); from = null; return paint(); }
  from = from || { i: st.i, tier, q: c.q, m };
  if (c.q > 1) c.q = far ? 1 : Math.max(1, c.q * .72); else if (far && tier < 2) lighten(2); else if (tier < 1) lighten(1); else if (tier < 2 && c.q > .7) c.q *= .82; else if (m > 50 && tier < 2) lighten(2);
  else if (m > 50 && c.q > .5 && gain) c.q *= .85; else return; // 가장 가벼운 화면에서는 낮춘 보람이 있을 때만 더 낮춰요
  paint();
}
// 캔버스의 크기를 바꾸면 그림이 지워지니 같은 장에서 바로 다시 그려요
function paint() { const { world } = c; if (!world) return; cv.width = Math.round(c.w * c.q); cv.height = Math.round(c.h * c.q); world.look(cv.width, cv.height); world.fade = st.fade; show(cv.width, cv.height); }
// 걸음이 제 그리기를 가졌으면(활동의 문) 그것으로
function show(W, Z) { if (c.step.draw) c.step.draw(c, W, Z); else c.world.draw(W, Z); }
// 실의 수를 줄여 화면을 새로 만들어요. 지금 모양과 손짓은 그대로 이어져요
function lighten(n) { const o = c.step, e = c.world.c, t = c.world.t; build(n); const { world } = c; if (!world) return; world.set(o.a, o.b, o.via); for (let i = 0; i < 90; i++) world.step(st.p, 1 / 60, true); world.c = e; world.t = t; tie(); ahead(); }
// 3D를 못 쓰는 기기: 미리 그려 둔 그림을 한 만큼 겹쳐 넘겨요. 세로 화면용 그림(모양의 tall)이 따로 있으면 그것을 써요
function flat(o) { const el = $('#still'); if (!el.firstChild) el.innerHTML = '<img alt=""><img alt="">'; const pic = (k) => { while (k > 0 && !LIST[k].still) k--; return (c.port() && LIST[k].tall) || LIST[k].still; }, [A, B] = el.children, a = pic(o.full ? o.b : o.a), b = pic(o.b); if (!A.src.endsWith(a)) A.src = a; if (!B.src.endsWith(b)) B.src = b; B.style.opacity = o.full || o.to == null ? 0 : cl(st.p); }
boot();
