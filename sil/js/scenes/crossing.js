// 건너간 악보: 바이올린 둘과 비올라의 세 가닥을 당겨 듣고, 그 실을 한 가닥씩 오르간의 두 손과 발에 옮겨 걸어요. 끝에는 악보의 두 끝(비발디와 바흐)과 악보를 산 사람들이 보여요.
// 사실의 근거는 .project/stages/S8.md에 있어요. 모양은 crossing-stage.js, 음은 crossing-score.js, 소리는 crossing-sound.js
import { IVORY, cl, dyed, ez, mix, rnd, sm, x as X, y as Y, z as Z } from '../shape.js'; import { at as attr, off, set, spot, up, view } from '../gl.js'; import { pull } from '../hands.js';
import { BACH, LINE, PAIR, VC, tiny, allAt, heart, hold, hook, joint, knotAt, nut, port, rest, stageOf, state } from './crossing-stage.js'; import { Band, low } from './crossing-sound.js'; import { print } from './crossing-print.js';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, HAND = { r: '오른손', l: '왼손', f: '발' }, GREEN = '#a9cc3f';

// ---- 이 장면의 기억. now 지금 무대, u 이 걸음에서만 쓰는 것, band 악단, last 뜯은 음, coin 악보를 산 사람들의 실이 있던 자리
let now = null, u = {}, band = null, last = [], beads = [], coin = null;
// 걸음마다 시작하는 무대의 모습(이전 장면으로 돌아왔을 때와 멈춘 그림에도 써요). demo 멈춘 그림에서 띠 위에 얹어 둘 음표
const demo = [0, 1, 2].map((i) => Array.from({ length: 9 }, (_, j) => [(j + .4 + .4 * rnd(j, i)) / 9.6, [0, 1.5, .5, -1, 2, 1, -.5, 0, 1][(j + i * 3) % 9], .9])), dims = (v, org, e = 0) => ({ v0: v, v1: v, v2: v, org, e }), all = (f) => ({ h: f ? [...BACH] : [null, null, null], un: f ? [1, 1, 1] : [0, 0, 0] });
const SET = {
  trio: { dim: dims(.5, .16) }, play: { u: .25, dim: dims(1, .16), trail: demo, lit: ['v0', 'v1', 'v2', 's0', 's1', 's2'] }, hang: { mode: 'hang', ...all(false), dim: dims(.6, .42) },
  hung: { mode: 'hang', ...all(true), dim: dims(.26, .84), trail: demo, lit: ['o69', 'o65', 's74', 's69', 's77', 'p50', 'keyr', 'keyl', 'keyf'] }, all: { mode: 'all', ...all(true), e: 1, ff: 1, dim: dims(.4, 1, .55), lit: ['o76', 'o64', 'o69', 'o61', 's64', 's69', 'p45', 'p52', 'keyr', 'keyf', 'case', 'glory', 'tu'] },
}; SET.two = SET.all; SET.more = { ...SET.hung, mode: 'all', e: 0, dim: dims(.4, .84, .55) };
const still = (k) => ({ ...SET[k], trail: SET[k].trail || [] });
// 멈춘 그림을 찍을 때(test/s8_still.py) 그 모습으로 세워요
export const pose = (k) => { now = state(still(k)); };

// ---- 눈. low 낮은 가로 화면(휴대폰을 눕힌 것)에서 글에 가리지 않게 올리는 만큼, need 가로 화면에서 꼭 들어와야 하는 가로세로 비, pn 세로 화면에서의 비, pa 이보다 넓은 세로 화면에서는 높이에 맞춤(글에 가리지 않게), tiny 아주 작은 휴대폰(320×568)에서 물러나는 배수와 올리는 만큼
const eye = (E, T = E) => {
  const one = (e) => { const v = [0, 1, 2].map((i) => e.eye[i] - e.at[i]), d = Math.hypot(...v); return { d, a: Math.atan2(v[0], v[2]), e: Math.asin(v[1] / d), at: e.at, sh: e.sh || [0, 0] }; }, W = one(E), P = one(T), me = () => (port() ? P : W);
  return { lift: T.up, cam: { bg: [.0052, .0036, .0028], get d() { return me().d; }, get a() { return me().a; }, get e() { return me().e; }, get at() { return T.tiny && tiny() ? [me().at[0], me().at[1] - T.tiny[1], me().at[2]] : me().at; }, get sh() { return !port() && innerHeight < 520 && E.low ? E.low : me().sh; }, get fit() { const f = this.far(innerWidth / innerHeight); return T.tiny && tiny() ? [f[0], f[1] * T.tiny[0]] : f; }, far: (r) => [Math.max(1, E.need / r) / Math.max(1, 1.5 / r), T.pn / Math.min(r, T.pa) / Math.max(1, .52 / r)] } };
};
const WIDE = eye({ eye: [0, 4.1, 17.2], at: [0, 3.75, 0], sh: [0, -.02], need: 1.62 }, { eye: [0, 6.3, 19], at: [0, 6.3, 0], pa: .44, pn: .73, up: .25, tiny: [1.18, 1.2] }), END = eye({ eye: [0, 1.7, 7.4], at: [0, 1.15, 0], sh: [0, .22], low: [0, .37], need: 1.62 }, { eye: [0, 1.7, 7.4], at: [0, 1.15, 0], pa: 9, pn: .98, up: .34 });
// 3D가 안 되는 기기의 그림은 가로와 세로 두 벌이에요. 처음 열었을 때의 쪽으로 받아요
const TALL = innerWidth / innerHeight < .95, pic = (k) => `a/crossing/${k}${TALL ? '-p' : ''}.jpg`;
const live = (k) => ({ ...WIDE, live: 'stage', still: pic(k), make: (N) => { const s = stageOf(N); if (!s.woven) s.weave(state(still(k))); s.woven = true; return s.O; } }), ends = (k) => ({ ...END, live: 'end', still: pic(k), make: (N) => { const s = stageOf(N); s.fin(now || state()); return s.X; } });
// 지금 화면을 보는 눈. 3D가 안 되면 그림을 그린 눈으로 셈해서 이름표와 잡을 자리를 그림에 맞춰요
let far = WIDE; const lens = (c) => {
  if (c.world && c.world.C) return { C: c.world.C, x: 0, y: 0, w: c.w, h: c.h }; hold(TALL); const r = TALL ? 9 / 16 : 16 / 9, w = Math.max(c.w, c.h * r), h = w / r, k = far.cam, f = TALL ? k.far(r)[1] * Math.max(1, .52 / r) : k.far(r)[0] * Math.max(1, 1.5 / r), d = k.d * f;
  return { C: view([k.at[0] + Math.sin(k.a) * Math.cos(k.e) * d, k.at[1] + Math.sin(k.e) * d, k.at[2] + Math.cos(k.a) * Math.cos(k.e) * d], k.at, .74, r, h, { shift: TALL ? [0, far.lift] : k.sh }), x: (c.w - w) / 2, y: (c.h - h) / 2, w, h };
};
const px = (c, P) => { const l = lens(c), s = spot(l.C, P); return [l.x + s[0] * l.w, l.y + s[1] * l.h]; }, dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const deep = (c, P) => { const { C } = lens(c); return -((P[0] - C.eye[0]) * C.z[0] + (P[1] - C.eye[1]) * C.z[1] + (P[2] - C.eye[2]) * C.z[2]); };
const back = (c, [x, y], d) => { const l = lens(c), { C } = l, a = ((x - l.x) / l.w * 2 - 1 - C.shift[0]) / C.f * C.asp, b = (1 - (y - l.y) / l.h * 2 - C.shift[1]) / C.f; return [0, 1, 2].map((i) => C.eye[i] + d * (C.x[i] * a + C.y[i] * b - C.z[i])); };

// ---- 그리기. 무대가 물린 쪽의 자리는 바뀐 장마다 다시 적어 올려요. 두 쪽이 같은 무대면 한 번만 올리고 둘이 함께 읽어요
const mem = { world: null, flip: null, a: -1, b: -1, ka: '', kb: '' };
function lay(W, to, [O, E], c, flip) {
  const { gl, D } = W; let buzz = 0; to.set(O); for (let i = 0, e = c, o = 0; i < W.N; i++, e += 4, o += 12) { D[e] = E[i * 2 + 1]; const v = i * 4 + 1; if (E[i * 2] > buzz) buzz = E[i * 2]; if (D[v] < E[i * 2]) D[v] = E[i * 2]; if (!flip || !flip[i]) continue; to[o + 4] = -to[o + 4]; to[o + 5] = -to[o + 5]; to[o + 6] = -to[o + 6]; const g = to[o + 11]; if (g < 0) to[o + 11] = g > -20 ? g - 20 : g + 20; } up(gl, c === 2 ? W.ab : W.bb, to); return buzz;
}
// 무대가 앞 장과 똑같은지 견주는 글. 똑같으면 다시 적지 않아서, 가만히 둔 화면에서 느린 기기가 쉬어요. 소리가 나는 동안과 떨리는 실이 있을 때는 늘 다시 적어요('')
const same = (k) => { if (k === 'end') return calm ? `end ${port()}` : ''; if (k !== 'stage' || band && band.run) return ''; const { mode, u, e, ff, live, h, un, p, dim, bow, act, trail } = now; let lit = 0; if (act) for (const v of act) lit += v; return [mode, port(), live, h, trail.map((t) => t.length), [u, e, ff, lit, ...un, ...p.flat(), ...Object.values(dim), ...bow.map((b) => b.x)].map((v) => v.toFixed(4))].join(); };
function paint(c, w, h) {
  const { world } = c, { W, N, list } = world, s = stageOf(N), A = list[world.a].live, B = list[world.b].live, of = (k) => (k === 'stage' ? [s.O, s.E] : k ? [s.X, s.XE] : null); hold(null); if (!now) now = state(still('trio'));
  if (mem.world !== world) { mem.world = world; mem.flip = new Uint8Array(N); mem.a = -1; } const turn = mem.a !== world.a || mem.b !== world.b; if (turn) mem.ka = mem.kb = '';
  const ka = same(A), kb = same(B), da = A && !(ka && ka === mem.ka), db = B && !(kb && kb === mem.kb); if ((da && A === 'stage') || (db && B === 'stage')) s.weave(now); if ((da && A === 'end') || (db && B === 'end')) s.fin(now); const a = of(A), b = of(B);
  // 실의 앞뒤를 옮겨 갈 모양에 맞춰요. 안 맞으면 가는 동안 실이 뒤집혀요
  if (turn) { mem.a = world.a; mem.b = world.b; const P = a ? a[0] : W.A, Q = b ? b[0] : W.B; for (let i = 0, o = 4; i < N; i++, o += 12) mem.flip[i] = A !== B && P[o] * Q[o] + P[o + 1] * Q[o + 1] + P[o + 2] * Q[o + 2] < 0 ? 1 : 0; }
  const one = A && A === B, was = W.bb; if (da) { mem.ka = lay(W, W.A, a, 2, !b && mem.flip) ? '' : ka; if (one) for (let i = 2; i < N * 4; i += 4) W.D[i + 1] = W.D[i]; } if (one) W.bb = W.ab; else if (db) mem.kb = lay(W, W.B, b, 3, mem.flip) ? '' : kb;
  try { world.draw(w, h); } finally { W.bb = was; W.LD.fill(0); } if (END === far) print.draw(world, w, h, c.dt || 0, calm, IVORY); if (beads.length) glow(c, w, h); beads = [];
}
// 매듭 여럿. 엔진의 매듭과 같은 빛에 색만 입혀요. beads [화면의 점, 반지름, 밝기, 색]
function glow(c, w, h) { const { world } = c, { gl } = world; gl.enable(gl.BLEND); gl.blendFunc(gl.CONSTANT_COLOR, gl.ONE); gl.useProgram(world.kp.p); off(gl); attr(gl, 0, world.kb, 2); for (const [[x, y], r, b, k] of beads) { const m = Math.max(1, k[0], k[1] / .86, k[2] / .62); gl.blendColor(k[0] / m, k[1] / .86 / m, k[2] / .62 / m, 1); set(gl, world.kp, { K: [x / c.w, 1 - y / c.h, r * c.q / h, b * m * world.fade], ASP: w / h }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } gl.blendFunc(gl.ONE, gl.ONE); }

// ---- 이름표. 실의 끝과 걸 자리를 따라다녀요. [{ P 무대의 자리, t 글, s 어느 쪽에(-1 왼쪽, 1 오른쪽, 0 가운데), x, y 비켜 놓는 만큼, a 진하기, on 고른 자리 }]
let layer = null; function tags(c, L) {
  if (!layer) { if (!L.length) return; layer = document.createElement('div'); layer.id = 'xl'; layer.setAttribute('aria-hidden', 'true'); layer.innerHTML = '<style>#xl{position:fixed;inset:0;pointer-events:none}#xl span{position:absolute;left:0;top:0;opacity:0;font-weight:800;font-size:clamp(16px,1.25vw,23px);white-space:nowrap;transition:opacity .25s;text-shadow:0 0 3px #000,0 0 8px #000,0 0 16px #000,0 0 16px #000}#xl .on{color:var(--a)}@media(prefers-reduced-motion:reduce){#xl span{transition:none}}</style>' + '<span></span>'.repeat(6); document.body.insertBefore(layer, document.querySelector('#top')); layer.spans = [...layer.querySelectorAll('span')]; }
  layer.spans.forEach((el, i) => { const l = L[i], o = l ? l.a == null ? 1 : l.a : 0; if (el.o !== o) el.style.opacity = el.o = o; if (!l) return; if (el.t !== l.t) { el.textContent = el.t = l.t; el.w = el.offsetWidth; el.h = el.offsetHeight; } if (el.on !== !!l.on) el.classList.toggle('on', el.on = !!l.on); const [x, y] = px(c, l.P), k = `translate(${cl(x + (l.x || 0) + (l.s < 0 ? -20 - el.w : l.s ? 20 : -el.w / 2), 8, c.w - 8 - el.w).toFixed(1)}px,${(y + (l.y || 0) - el.h / 2).toFixed(1)}px)`; if (el.k !== k) el.style.transform = el.k = k; });
}

// ---- 울리는 음과 화면. 어느 악기가 어느 음을 맡는지: 구간 A(17~25마디)와 B(55~62마디)는 두 바이올린의 몫이 서로 달라요
const WHO = { A: { up: 0, in: 1, lh: 2, lo: 2, pd: 2 }, B: { up: 1, in: 0, lh: 2, pd: 2 } }, both = (e) => (e.big ? e.v === 'pd' ? 'F' : 'O' : 'S'), lineOf = (e) => LINE.findIndex((l) => l.v === e.v);
// 악보의 줄 자리: -2~2가 다섯 줄, 넘치면 바깥으로
const DIA = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 6, 6], stave = (m, v) => cl((Math.floor(m / 12) * 7 + DIA[m % 12] - (v === 'pd' || v === 'lh' || v === 'lo' ? 36 : 41)) * .5, -3.2, 3.2);
function lights() {
  const o = {}, put = (k, v) => { o[k] = Math.max(o[k] || 0, v); };
  band.each((e, s, f) => {
    const d = 1 - .4 * f; if (band.tape) { const i = WHO[s.k][e.v]; put('s' + i, d); put('v' + i, .8 * d); if (e.big) put('tu', d); } const k = band.seat(e, s); if (!k) return; const m = e.m < 55 ? e.m + 12 : e.m;
    if (k === 'r' || k === 'O') { put('o' + m, d); put('keyr', .6); if (k === 'O') { put('s' + m, .5 * d); put('case', .9); put('glory', .62 + .38 * d); } } else if (k === 'l' || k === 'S') { put('s' + m, d); put('keyl', .6); } else { put('p' + low(e.m), d); put('keyf', .7); }
  }); return o;
}
// 활: 새 음마다 방향을 바꿔요
function bows(dt) { const on = [0, 0, 0]; if (band.tape) band.each((e, s) => { const i = WHO[s.k][e.v], B = now.bow[i], k = s.t0 + ':' + e.b; on[i] = 1; if (B.k !== k) { B.k = k; B.d *= -1; } }); now.bow.forEach((B, i) => { B.x = cl(B.x + B.d * on[i] * dt * 1.5, -.9, .9); if (Math.abs(B.x) >= .9) B.d = -Math.sign(B.x); }); }
// 띠 위의 음표. 바이올린 쪽에서는 울린 뒤에 떠나고(out), 오르간 쪽에서는 닿을 때 울려요
const notes = (v, out, sec) => { const n = []; band.span(out ? -sec : 0, out ? 0 : sec, (e, d) => { if (e.v === v && !e.big) n.push(out ? [-d / sec, stave(e.m, v), 1 + d / sec * .5] : [1 - d / sec, stave(e.m, v), .55 + .45 * (1 - d / sec)]); }); return n; };

// ---- 매 장
const near = (a, b, dt, k) => a + (b - a) * (1 - Math.exp(-dt * k)), aim = (k, v) => { now.aim[k] = v; }, aims = (v, org, e = 0) => Object.assign(now.aim, dims(v, org, e));
function tick(c, dt) {
  now.t += calm ? 0 : dt; band.tend(); if (band.run) c.poke(); for (const k in now.dim) { const d = now.aim[k] - now.dim[k]; now.dim[k] = near(now.dim[k], now.aim[k], dt, 3); if (Math.abs(d) > .004) c.poke(); } bows(dt); const s = c.world && stageOf(c.world.N); if (!s) return;
  if (s.light(now, lights(), dt) > .002) c.poke(); now.live = band.run && band.tape; now.trail = LINE.map((l) => notes(l.v, band.tape, s.D.sec));
}
const each = (f) => (c, dt) => { if (f) f(c, dt); if (now) tick(c, dt); };
// 걸음에 들어설 때. k 이전 장면으로 돌아왔거나 바로 왔을 때의 무대, f 그 밖에 할 일
const into = (k, f, anew) => (c, jump) => { band = band || new Band(c.S); u = {}; mem.a = -1; beads = []; far = ['x-two', 'x-buy', 'x-thread', 'x-out'].includes(c.step.id) ? END : WIDE; if (far === WIDE || (jump && c.step.id === 'x-two')) print.cut(); else if (jump) print.full(); else if (c.step.id === 'x-buy') print.show(1); tags(c, []); if (jump || anew || !now) { band.stop(); now = state(still(k)); now.trail = []; } if (c.world) { hold(null); c.world.look(c.w * c.q, c.h * c.q); } else hold(TALL); if (f) f(c, jump); };
const breath = (c) => (calm || c.st.held ? 0 : Math.sin(c.T * 2.1)), knot = (c, [x, y], r = 48) => { if (c.world && c.hand.a > .01) { c.world.knot = [x / c.w, y / c.h, r * c.q, c.hand.a]; if (!calm) c.poke(); } };

// ---- 손짓 1. 세 가닥을 함께 당기기
const base = { ...pull, far: () => false, tie(c) { c.lead = []; } };
const gather = {
  ...base, home: (c) => px(c, knotAt(now ? now.u : 0)),
  down() { u.w = u.to || 0; }, move(c, dx, dy) { u.to = cl(u.w + (port() ? dy : dx) / (c.span() * .17)); }, press(c, dt) { u.to = cl((u.to || 0) + dt * 1.6); },
  up(c, cut) { if (!cut && c.grab.key === 'hold') return 'on'; u.to = !cut && u.to > .45 ? 1 : 0; },
  run(c, dt) { const v = now.u; now.u = near(v, u.to || 0, dt, 9); c.st.p = cl(now.u); if (Math.abs(now.u - v) > 1e-4) c.poke(); if (now.u > .9) c.next(); },
  knot(c) { const [x, y] = this.home(c), b = c.st.held ? 0 : 6 + 7 * breath(c); knot(c, port() ? [x, y + b] : [x + b, y], c.st.held ? 60 : 48 + 5 * breath(c)); },
  tipAt: (c, b) => { const [x, y] = px(c, knotAt(0)); return port() ? [x, y + 30] : [x + 28 + b / 2, y - 15]; }, path: (c) => (port() ? { dx: 0, dy: c.span() * .19 } : { dx: c.span() * .19, dy: 0 }),
};
// ---- 손짓 2. 옮겨 걸기. 실 끝을 잡아 오르간의 자리에 걸어요. 다 건 뒤에도 바꿔 걸 수 있어요(always)
const LOOP = ['B', 4, 28], loop = () => { if (!band.run) band.play([LOOP], { loop: LOOP, lead: .1 }); }, full = () => now.h.every(Boolean), bach = () => now.h.every((k, i) => k === BACH[i]), empty = () => now.h.findIndex((k) => !k), seat = (i) => (now.h.includes(BACH[i]) ? BACH.find((k) => !now.h.includes(k)) || 'r' : BACH[i]);
const hit = (c, a) => { let b = Math.max(54, c.span() * .11), r = null; for (const k in HAND) { const d = dist(px(c, hook(k)), a); if (d < b) { b = d; r = k; } } return r; };
const T2 = (b, s = '', w = '') => `<p class="b">${b}</p>` + (s && `<p class="s">${s}</p>`) + (w && `<p class="w">${w}</p>`);
function hang(c, i, k) {
  const { h, un } = now, j = h.findIndex((v, n) => v === k && n !== i), old = h[i], drop = j >= 0 && !old; if (j >= 0) { h[j] = old || null; if (!old) un[j] = 0; } h[i] = k; un[i] = 0; c.poke(4); loop(); const l = LINE[i];
  if (full()) { u.at = performance.now(); c.text(bach() ? T2('세 가닥을 오르간 연주자<br>한 사람이 맡았어요.', '바흐는 비발디의 이 곡을 오르간 한 대로 칠 수 있게 고쳐 썼어요. 이 대목은 지금 건 것과 똑같이 나누었어요.') : T2('세 가닥을 오르간 연주자<br>한 사람이 맡았어요.', '자리를 바꿔 걸면 소리의 느낌이 달라져요. 이 곡을 오르간 곡으로 고쳐 쓴 바흐는 어떻게 걸었을까요?')); return; }
  const why = drop ? '한 자리에는 한 가닥만 걸 수 있어서, 먼저 건 실은 풀렸어요.' : k === 'f' && l.v !== 'pd' ? '발건반에는 높은 음이 없어서, 더 낮은 소리로 울려요.' : l.v === 'in' ? '쉬지 않고 흐르는 빠른 음이에요.' : l.v === 'up' ? '말하듯이 짧게 끊어지는 멜로디예요.' : '비올라가 여러 번씩 되풀이하던 음이에요.'; c.text(T2(`${HAND[k]}이 ${l.n}${l.v === 'up' ? '를' : '을'} 맡았어요.`, why));
}
// 세 가닥을 다 건 뒤의 큰 단추: 다르게 걸었으면 바흐처럼, 같으면 다음으로
function onward(c) { if (performance.now() - (u.at || 0) < 900) return; if (bach()) { c.next(); return; } now.h = [...BACH]; now.un = [0, 0, 0]; u.at = performance.now(); loop(); c.text(T2('바흐는 이렇게 맡겼어요.', '이 대목에서 멜로디는 오른손, 잔물결은 왼손, 되풀이하는 음은 발에 맡겼어요.')); c.poke(3); }
const move = {
  ...base, always: true, home: (c) => px(c, now.p[Math.max(0, u.k >= 0 ? u.k : empty())]),
  down(c, x, y) {
    u.skip = false; u.near = null; if (c.grab.key) { if (full()) { u.k = -1; u.skip = true; onward(c); return; } u.k = empty(); u.kt = 0; u.from = now.p[u.k]; return; } if (now.h.some(Boolean)) loop();
    let b = Math.max(120, c.span() * .30), k = -1; LINE.forEach((l, i) => { const d = dist(px(c, now.p[i]), [x, y]); if (d < b) { b = d; k = i; } }); u.k = k; if (k < 0) return; const a = px(c, now.p[k]); u.off = [a[0] - x, a[1] - y]; u.far = false;
  },
  move(c, dx, dy) { if (!(u.k >= 0)) return; u.far = u.far || Math.hypot(dx, dy) > 8; if (!u.far) return; const a = [c.grab.x + dx + u.off[0] * .4, c.grab.y + dy + u.off[1] * .4], k = hit(c, a); now.p[u.k] = back(c, a, k ? deep(c, hook(k)) - .2 : deep(c, rest(LINE[u.k].i)) - .5); u.near = k; },
  press(c, dt) { if (u.skip) { if (c.grab.key === 'full') c.up(); return; } u.kt = Math.min(1, u.kt + dt * 1.5); const B = hook(seat(u.k)), t = ez(u.kt); now.p[u.k] = u.from.map((v, i) => mix(v, B[i], t)); if (u.kt >= 1) { c.grab.key = 'full'; c.up(); } },
  up(c, cut) {
    const i = u.k, { key } = c.grab; if (u.skip || !(i >= 0)) { u.skip = false; return; } if (key === 'hold' && !cut) return 'on'; const k = key ? seat(i) : hit(c, px(c, now.p[i])), was = now.h[i]; u.k = -1; u.near = null; if (cut || (!key && !u.far)) return;
    if (k) hang(c, i, k); else if (was) { now.h[i] = null; now.un[i] = 0; c.note(57, .3, { dur: .4 }); c.text(T2('한 가닥이 풀렸어요.', '빈자리에 다시 걸어 보세요.')); }
  },
  run() {}, knot(c) { const br = breath(c), a = c.hand.a; LINE.forEach((l, i) => beads.push([px(c, now.p[i]), u.k === i ? 60 : now.h[i] ? 40 : 50 + 5 * br, a, VC[i]])); for (const k in HAND) if (!now.h.includes(k)) beads.push([px(c, hook(k)), u.near === k ? 44 : 26, a, [.62, .5, .36]]); if (!full() && !calm) c.poke(); },
  tipAt: (c) => { const L = [0, 1, 2].filter((i) => !now.h[i]).map((i) => px(c, now.p[i])); return !L.length ? [0, 0] : port() ? [L[0][0], Math.max(...L.map((a) => a[1])) + 54] : [L[0][0], L[0][1] + (c.h < 520 ? 24 : 34)]; },
  path: (c) => { const i = empty(); if (i < 0) return { dx: 0, dy: 0 }; const a = px(c, now.p[i]), b = px(c, hook(seat(i))); return { dx: b[0] - a[0], dy: b[1] - a[1] }; },
};
// 실의 끝은 걸린 자리나 쉬는 자리로 돌아가고, 걸린 실은 관까지 펼쳐져요
function hanging(c, dt) {
  const n = now.h.filter(Boolean).length, k = calm ? 40 : 9; LINE.forEach((l, i) => { const at = now.h[i], goal = at ? hook(at) : rest(l.i), on = at && u.k !== i ? 1 : 0; if (u.k !== i) { const p = now.p[i]; now.p[i] = p.map((v, j) => near(v, goal[j], dt, k)); if (Math.abs(p[0] - goal[0]) + Math.abs(p[1] - goal[1]) > .01) c.poke(); } now.un[i] = near(now.un[i], on, dt, on ? 5 : 14); if (Math.abs(on - now.un[i]) > .01) c.poke(); aim('v' + l.i, at ? .26 : .6); });
  aim('org', .42 + .14 * n); const { st, step } = c, ok = n > 2; if (st.mode === 'pull' || st.mode === 'wait') { st.mode = ok ? 'wait' : 'pull'; st.p = c.world ? 0 : n / 3; } step.tip = ok ? '' : n ? `${['', '두', '한'][n]} 가닥 남았어요` : TIP; c.label(!ok ? '옮겨 걸기' : bach() ? '이어서' : '바흐처럼 걸기');
  const L = Object.keys(HAND).map((h) => ({ P: hook(h), t: HAND[h] + (now.h.includes(h) ? ' · ' + LINE[now.h.indexOf(h)].s : ''), a: ok && !st.held ? .75 : 1, s: h === 'l' ? -1 : 1, on: u.near === h })); LINE.forEach((l, i) => { if (!now.h[i]) L.push({ P: now.p[i], t: l.s, a: u.near && u.k === i ? 0 : 1, s: port() ? 0 : 1, y: port() ? 34 : 0 }); }); tags(c, L);
}
// ---- 손짓 3. 함께 연주하던 다섯의 실을 한꺼번에 오르간으로
const tutti = {
  ...base, home: (c) => px(c, allAt(now ? now.e : 0)),
  down(c) { u.w = u.to || 0; const a = px(c, joint()), b = px(c, heart()); u.r = Math.max(90, dist(a, b)); u.d = [(b[0] - a[0]) / u.r, (b[1] - a[1]) / u.r]; }, move(c, dx, dy) { u.to = cl(u.w + (dx * u.d[0] + dy * u.d[1]) / u.r * 1.1); }, press(c, dt) { u.to = cl((u.to || 0) + dt * 1.1); },
  up(c, cut) { if (!cut && c.grab.key === 'hold') return 'on'; u.to = !cut && u.to > .55 ? 1 : 0; },
  run(c, dt) { const v = now.e; now.e = near(v, u.to || 0, dt, 8); c.st.p = cl(now.e); if (Math.abs(now.e - v) > 1e-4) c.poke(); if (now.e > .93) c.next(); },
  knot: gather.knot, tipAt: (c) => { const [x, y] = px(c, joint()); return [x, y - 66]; }, path: (c) => { const a = px(c, joint()), b = px(c, heart()); return { dx: b[0] - a[0], dy: b[1] - a[1] }; },
};

// ---- 악보를 산 사람들의 실(씨실). 악보에 닿았다가, 장면이 끝날 때는 내 실을 가로질러 남아요. g 밝기, x 내 실 곁으로 옮겨 온 만큼
const COIN = [1, .70, .26];
function buyers(c, g, x) {
  const { world, w, h } = c; if (!world || !world.C) return; const { buy, mid } = PAIR(), v = port() ? .29 : .33, to = [[-.04, v + .05], [1.04, v - .05]]; if (!x || !coin) coin = Array.from({ length: 10 }, (_, j) => { const k = (j >> 1) - 2; return [[buy[0] + k * .08, buy[1], buy[2]], [mid[0] + k * .05, mid[1] - .02, mid[2]]].map((P) => [...world.spot(P), world.depth(P)]); });
  coin.forEach((E, j) => { const o = (((j * .7548) % 1) - .5) * .7 * x, [P, Q] = E.map((s, i) => world.at(mix(s[0], to[1 - i][0], x), mix(s[1], to[1 - i][1], x) + o / h, mix(s[2], 9, x))); world.W.lead(j, P, Q, mix(.65, .75, x), COIN, mix(-.4, 0, x), 0); world.W.LD[j * 4 + 2] = world.W.LD[j * 4 + 3] = mix(.016, .0112, x); }); world.W.ln = coin.length; world.hand = g * c.st.fade;
}
const faces = (c, a) => { const p = PAIR(); tags(c, a < .02 ? [] : [['비발디', p.viv], ['바흐', p.man]].map(([t, P]) => ({ P, t, s: 0, y: 26, a }))); };

// ---- 글
const TIP = '실 끝을 잡아 오르간에 걸어 보세요', PULL = () => (port() ? '아래로 당겨 보세요' : '오른쪽으로 당겨 보세요');
const MORE = T2('함께 연주하던<br>사람들이 더 있어요.', '이 사람들의 실도 한꺼번에 오르간으로 당겨 보세요.'), TUTTI = T2('모두가 함께 연주하던<br>대목이에요.', '오르간에서는 한 사람이 두 손과 발로 큰 소리를 내요.');
const HEAR = T2('세 가닥이 서로<br>다른 일을 하고 있어요.', '바이올린 하나는 멜로디를, 다른 하나는 잔물결처럼 빠른 음을 연주해요. 비올라는 한 음을 여러 번씩 되풀이해요.'), LATE = T2('바이올린 연주를<br>받고 있어요.', '다 받으면 바로 들려줘요. 기다리지 않고 ‘이어서’를 눌러도 돼요.');
// 진짜 바이올린을 듣는 하나뿐인 자리예요. 녹음이 아직 안 왔으면 조용한 채로 지나가지 않고 기다렸다가 처음부터 들려줘요. 소리를 끄거나 소리가 안 나는 기기에서는 기다리지 않고 화면만 가요.
// 듣다가 자리를 비웠으면 돌아와도 저절로 울리지 않고(활동과 같은 약속) 큰 단추가 '다시 듣기'가 돼요. u.on 울리기 시작함, u.heard 끝까지 들음, u.since 기다리기 시작한 때
const cut = () => u.on && !u.heard && !band.run;
function listen(c) {
  if (u.heard) return; const { S, st, step } = c, t = performance.now(), late = S.on && !S.deaf && !S.muted && !band.can(true, ['B']), veil = document.querySelector('.cr-veil');
  if (cut()) { c.label('다시 듣기'); return; } if (band.run) { if (!late || band.use) return; band.stop(); u.on = false; }
  if (!late && !veil) { u.on = true; u.since = 0; c.text(HEAR); band.play([['B', 0, 32]], { tape: true, onend: () => { u.heard = true; if (c.step === step && st.mode === 'wait') c.next(); } }); return; }
  u.since = u.since || t; if (late && !veil && t - u.since > 600) { c.text(LATE); if (st.mode === 'auto') st.auto = 1; } clearTimeout(u.look); u.look = setTimeout(() => { if (c.step === step) c.poke(.05); }, 300);
}
const roles = (c) => tags(c, LINE.map((l) => ({ P: nut(l.i), t: l.s, s: 0, x: port() ? [-10, 34, 10][l.i] : 44, y: port() ? 22 : l.i === 2 ? 30 : -30 })));

export default {
  shapes: {
    first: { ...dyed(GREEN), still: pic('first') }, trio: live('trio'), play: live('play'), hang: live('hang'), hung: live('hung'), more: live('more'), all: live('all'), two: ends('two'), buyers: ends('buyers'), last: { ...dyed(GREEN), still: pic('last') },
  },
  need: (c) => { if (c.world) stageOf(c.world.N); c.S.warm('o8', 'of', 'o4'); c.S.fetchRec('crossing/vb'); if (c.world) setTimeout(print.fetch, 9000); }, // 끝에서만 쓰는 악보 그림은 첫 화면의 것이 다 온 뒤에 받아요. 바로 끝을 열면 그 자리에서 받아요
  hush: (c) => { if (band) band.stop(); for (const n of last) if (n) n.stop(0, true); last = []; tags(c, []); print.rest(); },
  steps: [
    // door: 실 한 가닥만 서 있는 걸음이라는 엔진의 표시(안내가 실 옆에 서요). 첫 그림을 따로 두어서 여기서 붙여요
    { id: 'x-first', from: 'first', to: 'trio', enter: into('trio', () => { document.body.classList.add('door'); }, true), draw: paint, frame: each(), lag: (i, T) => .7 * cl((X(T, i) + 9) / 18) + .3 * rnd(i, 41), spread: 1.1, swirl: [0, 0, 0, .5], along: true,
      tip: '실을 당겨 보세요', label: '실 당기기', rest: [.60, .60], port: [.52, .42], dir: [1, 0], len: .34, chord: [45, 52, 57, 60, 64, 69, 72],
      now: T2('실 한 가닥이<br>남았어요.', '1711년, 비발디의 협주곡이 암스테르담에서 악보로 인쇄됐어요. 이 실을 당겨 그 음악을 만나 볼까요?'),
      then: T2('바이올린 두 대와 비올라가<br>실을 한 가닥씩 쥐고 있어요.', '세 가닥을 함께 당기면 비발디의 협주곡이 울려요.') },
    { id: 'x-pull', to: 'play', hand: gather, enter: into('trio', (c) => { c.step.tip = PULL(); now.u = 0; aims(.5, .16); }), draw: paint, frame: each((c) => { c.step.tip = PULL(); }), tip: '오른쪽으로 당겨 보세요', label: '당기기', how: '스페이스를 누르고 있으면 당겨져요' },
    { id: 'x-listen', auto: 5, stay: true, button: '이어서', enter: into('play', (c) => { aims(1, .16); band.seat = () => null; listen(c); }), draw: paint, frame: each((c, dt) => { now.u = near(now.u, .25, dt, 9); roles(c); listen(c); }), press: (c) => { if (!cut()) { c.next(); return; } u.on = false; c.label('이어서'); listen(c); }, now: HEAR },
    { id: 'x-hang', from: 'hang', to: 'hung', hand: move, enter: into('hang', (c, jump) => { const K = knotAt(now.u); band.stop(); u.k = -1; Object.assign(now, { mode: 'hang', live: 0, trail: [], ...all(false), p: LINE.map((l) => (jump ? rest(l.i) : [...K])) }); aims(.6, .42); band.seat = (e) => { const i = lineOf(e); return i < 0 ? null : e.big ? both(e) : now.h[i]; }; }), draw: paint, frame: each(hanging), press: onward,
      tip: TIP, label: '옮겨 걸기', how: '스페이스를 누르면 한 가닥씩 걸려요', now: T2('이번에는 오르간 한 대가<br>세 가닥을 모두 맡아요.', '실 끝을 잡아 오른손, 왼손, 발 자리에 하나씩 걸어 보세요. 어디에 걸어도 돼요.') },
    { id: 'x-all', from: 'more', to: 'all', hand: tutti, enter: into('more', (c, jump) => { Object.assign(now, { mode: 'all', e: 0, ff: 0, ...all(true) }); aims(.4, .84, .55); band.seat = (e) => (e.big || lineOf(e) < 0 ? both(e) : BACH[lineOf(e)]); if (jump) loop(); }), draw: paint, frame: each(), tip: '오르간 쪽으로 당겨 보세요', label: '모두 당기기', how: '스페이스를 누르고 있으면 당겨져요', now: MORE },
    // 다음 마디의 첫 박에서 모두의 대목으로 넘어가요. 글은 그 소리가 난 다음에 바뀌어요(움직임을 줄인 화면에서는 '이어서'가 바로 나오므로 글도 기다리지 않아요)
    { id: 'x-glory', auto: 7.5, stay: true, button: '이어서', enter: into('all', (c, jump) => { now.mode = 'all'; aims(.4, 1, .55); band.seat = (e) => (e.big || lineOf(e) < 0 ? both(e) : BACH[lineOf(e)]); const L = [['B', 28, 32], ['A', 28, 35]]; if (band.run) u.say = band.jump(L); else { now.ff = 0; band.play(L); u.say = band.now(); } u.said = calm; if (calm) c.text(TUTTI); }), draw: paint,
      frame: each((c, dt) => { now.e = near(now.e, 1, dt, 8); now.ff = near(now.ff, 1, dt, 3); if (!u.said && (!band.run || band.now() > u.say + .8)) { u.said = true; c.text(TUTTI); } if (now.ff < .99) c.poke(); }), now: MORE },
    { id: 'x-two', to: 'two', auto: 3, stay: true, button: '이어서', enter: into('all', () => { band.stop(); aims(.4, .6, .3); }), draw: paint, frame: each((c) => { if (c.st.p > .5) print.show(1); faces(c, ez((c.st.p - .55) / .4)); if (!calm) c.poke(); }), lag: (i, T, A) => cl(Math.hypot(X(A, i) - X(T, i), Y(A, i) - 1) / 13), spread: .9,
      now: T2('이 곡의 반대쪽 끝은<br>바흐가 잡고 있었어요.', '베네치아의 비발디가 쓴 곡이 악보에 실려 독일의 바흐에게 건너갔어요.', '<span style="white-space:nowrap;letter-spacing:-.03em">그림: 1723년쯤 암스테르담에서 인쇄한 악보</span>') },
    { id: 'x-buy', to: 'buyers', auto: 2.6, stay: true, button: '이어서', enter: into('two', (c) => { const t = c.S.now + .5; last = [76, 69, 69, 76, 77, 77, 77, 76, 74, 76].map((m, k) => c.note(m, .5, { t: t + [0, 1, 2, 3, 4, 5, 6, 7, 7.5, 8][k] * .27, dur: .8 })); }), draw: paint, frame: each((c, dt) => { u.g = calm ? 1 : near(u.g || 0, 1, dt, 2.4); buyers(c, u.g, 0); faces(c, c.h < 520 ? 0 : 1); if (!calm) c.poke(); }),
      now: T2('새로 나타난 금빛 실은<br>악보를 산 사람들이에요.', '이 곡의 악보는 1711년에 처음 나온 뒤로 여러 번 다시 인쇄됐어요. 걸린 악보도 그중 하나예요.', '바이올린 연주: 어드벤트 체임버 오케스트라 <span style="white-space:nowrap">(CC BY-SA 2.0)</span>') },
    // 다시 실 한 가닥으로. 두 사람 사이의 악보가 내 실이 되고, 악보를 산 사람들의 실이 그 실을 가로질러요
    { id: 'x-thread', to: 'last', auto: 5, stay: true, button: '이어서', enter: into('two', () => { band.free(); }), draw: paint, frame: each((c) => { print.show(0); buyers(c, 1, ez((c.st.p - .10) / .42)); }), lag: (i, T, A) => 1 - Math.hypot(X(A, i), Y(A, i) - 1, Z(A, i)) / 5, spread: 1.2, now: T2('악보를 산 사람들의 실도<br>한 가닥 남았어요.', '그 금빛 실을 내 실에 엮어 두어요.') },
    { id: 'x-out', auto: .7, enter: into('two'), draw: paint, frame: each((c) => { print.show(0); buyers(c, 1 - ez(c.st.auto), 1); }) },
  ],
};
