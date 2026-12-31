// 혼자 남은 반주자. 손짓은 하나예요: 꾹 잡고 있다가 놓으면 떠나요. 바이마르에서 배우고, 악기들을 떠나보내고, 마지막 실 하나는 놓아도 떠나지 않아요.
//
// 악기마다 실 뭉치가 따로 움직이고 녹음의 때에 맞춰 떠나고 돌아와서, 엔진의 두 모양 사이를 옮기는 방식으로는 그릴 수 없어요. 그래서 걸음의 draw에서 제 무대를 그려요.
//   alone-stage.js  무대(Hall), 눈(Eye), 그리기(Brush)      alone-shapes.js  악기와 사람의 모양
//   alone-print.js  판화 껍질(Shell)                        alone-sound.js   진짜 연주 녹음(Band). 악보는 alone-score.js
// 엔진의 실은 첫 실과 마지막 실에만 보이고, 가운데 모양에서는 빛이 0이에요. 앞뒤 자리와는 엔진의 실로 이어져요.
// 3D가 안 되는 기기에서는 같은 셈이 그대로 돌고, 멈춘 그림 위에 이름표와 안내만 얹어요(그림은 test/s9_still.py가 만들어요).
import { cl, ez, mix, sm } from '../gl.js'; import { dyed } from '../shape.js'; import { pull } from '../hands.js';
import { AMB, EMBER, GOLD, IVORY, cem, mixc } from './alone-shapes.js'; import { Brush, Eye, GILT, GREEN, Hall, NAME, SIX, mixE } from './alone-stage.js'; import { Shell, drop as dropPrint, load } from './alone-print.js';
import { Band, PITCH, REC, T143, T154, T219, at, where } from './alone-sound.js';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, DYE = '#a9cc3f', F = 12, clock = () => performance.now();
const T2 = (b, s = '', w = '') => `<p class="b">${b}</p>` + (s && `<p class="s">${s}</p>`) + (w && `<p class="w">${w}</p>`);

// ---- 무대에서 일어나는 일. G는 장면 내내, u는 걸음마다 새로
const hall = new Hall(), shell = new Shell(calm), eye = new Eye(); let band = null, brush = null, u = {}, time = 0, was = 0, recent = [], L = [];
const G = { cam: null, home: 'town', key: '', mus: false, one: 1, pull: 0, up: 0, tieB: 1, n: 0, nT: 0, bar: 0, kd: [0, 0], drag: [0, 0], tie: {}, slip: {}, ga: 0, tip: '', K: null, A: null, town: null, warm: false, away: false, shot: false }; // shot: 멈춘 그림을 찍는 중(test/s9_still.py)
const want = (o) => Object.assign(hall.want, o), all = (v) => want({ fl: v, v1: v, v2: v, va: v, vc: v, vn: v });
const LOW = ['vc', 'vn'], MID = ['fl', 'v1', 'v2', 'va'], BACK = 1.25; // BACK: 실이 날아와 제자리에 서는 데 걸리는 시간. 219마디 첫 박에 맞춰 도착해요
const player = (v) => { shell.want.man = v > 0 ? 1 : 0; shell.to.man = v; want({ man: v * .85 }); }, lid = (v) => { shell.want.lid = v > 0 ? 1 : 0; shell.to.lid = v; }; // 연주자: 판화를 썼으면 종이가, 못 썼으면 실이 앉아요

// ---- 화면. 3D가 안 되면 그림을 만든 눈으로 셈해서 이름표와 잡을 자리를 그림에 맞춰요. 그림은 가로와 세로 두 벌이고, 처음 열었을 때의 쪽으로 받아요
const asPic = () => box.still || G.shot; // 멈춘 그림을 쓰거나 찍는 중
const TALL = innerWidth / innerHeight < .95, pic = (k) => `a/alone/${k}${TALL ? '-p' : ''}.jpg`;
let box = { x: 0, y: 0, w: 1, h: 1, still: false }; const port = () => (box.still ? TALL : box.w / box.h < .95), flat = () => !port() && box.h < 520;
function lens(c) { if (c.world) { box = { x: 0, y: 0, w: c.w, h: c.h, still: false }; return; } const r = TALL ? 9 / 16 : 16 / 9, w = Math.max(c.w, c.h * r), h = w / r; box = { x: (c.w - w) / 2, y: (c.h - h) / 2, w, h, still: true }; }
const px = (P) => { const s = eye.spot(P); return [box.x + s[0] * box.w, box.y + s[1] * box.h]; };
const E0 = { need: 1.6, pa: .5, bg: [.0056, .0038, .0028] }, EYES = { wide: { // 가로 화면. 글이 왼쪽 아래에 놓이니 무대를 위로 올려요
  wide: { ...E0, eye: [1.1, 3.2, 11.4], at: [1.1, 2.9, -1], sh: [.06, .28], pn: 1, psh: [0, 0] }, solo: { ...E0, eye: [.6, 3.4, 14.0], at: [.6, 4.0, -1], sh: [.12, .16], pn: 1, psh: [0, 0] },
  seat: { ...E0, eye: [-1.8, 2.3, 7.0], at: [-1.8, 1.9, -.4], sh: [.26, .20], pn: 1, psh: [0, 0] }, town: { ...E0, eye: [-10.7, 2.4, 8.8], at: [-10.7, 2.3, 0], sh: [0, .17], pn: 1, psh: [0, 0] } }, tall: { // 세로 화면
  wide: { ...E0, eye: [.1, 5.1, 12.2], at: [.1, 4.6, -1], sh: [0, 0], pn: .93, psh: [0, .33] }, solo: { ...E0, eye: [.3, 5.2, 14.4], at: [.3, 5.4, -1], sh: [0, 0], pn: .84, psh: [0, .31] },
  seat: { ...E0, eye: [-2.9, 2.8, 8.4], at: [-2.9, 2.3, -.4], sh: [0, 0], pn: .98, psh: [0, .28] }, town: { ...E0, eye: [-11.05, 2.6, 9.0], at: [-11.05, 2.2, 0], sh: [0, 0], pn: 1.26, psh: [0, .30] } } };
const EY = (id) => { const E = EYES[port() ? 'tall' : 'wide'][id]; return flat() && id !== 'town' ? { ...E, sh: [E.sh[0] + .13, E.sh[1]] } : id === 'seat' && asPic() ? { ...E, sh: [E.sh[0] + .04, E.sh[1] + .07] } : E; }; // 높이가 낮은 화면에서는 글이 위로 올라오니 무대를 오른쪽으로 더 비켜요
function camTo(c, id, sec) { G.home = id; const E = EY(id); G.cam = calm || !eye.E ? null : { a: eye.E, b: E, t: 0, d: sec }; if (!G.cam) { if (calm && c && eye.E !== E) c.st.fade = 0; eye.E = E; } }
const look = (w, h) => eye.look(w, h, calm || asPic());

// ---- 이름표와 안내. 잡고 있는 동안에도 안내가 보여야 해서 엔진의 안내 글을 쓰지 않아요. [{ P 무대의 자리, t 글, x·y 비켜 놓는 만큼, a 진하기, on 고른 자리, w 작은 화면에서는 안내가 보이거나 글이 그 자리까지 올라온 동안 비켜 줌 }]
let layer = null; const act = document.querySelector('#act'), hit = document.querySelector('#hit'), say = document.querySelector('#say');
function tags(c) {
  if (!layer) { if (!L.length && !G.tip) return; layer = document.createElement('div'); layer.id = 'al'; layer.setAttribute('aria-hidden', 'true'); layer.innerHTML = '<style>#al{position:fixed;inset:0;pointer-events:none}#al>*{position:absolute;left:0;top:0;margin:0;opacity:0;font-weight:800;white-space:nowrap;transition:opacity .25s;text-shadow:0 0 3px #000,0 0 8px #000,0 0 16px #000,0 0 16px #000}#al span{font-size:clamp(16px,1.25vw,23px)}#al p{font-size:clamp(17px,1.3vw,24px)}#al .on{color:var(--a)}#al .cut{transition:none}@media(prefers-reduced-motion:reduce){#al>*{transition:none}}</style>' + '<span></span>'.repeat(6) + '<p></p>'; document.body.insertBefore(layer, document.querySelector('#top')); layer.spans = [...layer.querySelectorAll('span')]; layer.tip = layer.querySelector('p'); }
  const { w, h } = c, P = port(), now = performance.now(); if (G.tip && (P ? h < 760 || G.tip.length > 16 : flat())) layer.shy = now + 260; /* 안내가 다 흐려진 뒤에 이름이 돌아와요 */ const hint = now < layer.shy, put = (el, o, t, x, y) => { if (el.o !== o) el.style.opacity = el.o = o; if (t && el.t !== t) { el.textContent = el.t = t; el.w = el.offsetWidth; el.h = el.offsetHeight; el.k = ''; } if (!t) return; const [X, Y] = [x(el), y(el)], k = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`; if (el.k !== k) el.style.transform = el.k = k; };
  if (layer.cw !== w) { layer.cw = w; for (const el of [...layer.spans, layer.tip]) el.t = ''; }
  if (!layer.top || !(layer.n = (layer.n | 0) + 1 & 3)) layer.top = say.getBoundingClientRect().top; // 글의 맨 위. 글이 바뀌면 자리도 바뀌어요
  layer.spans.forEach((el, i) => { const l = L[i]; if (!l) return put(el, 0); const [X, Y] = px(l.P), cut = !!l.w && (hint || P && Y + (l.y || 0) + 14 > layer.top); if (el.cut !== cut) el.classList.toggle('cut', el.cut = cut); const a = cut ? 0 : +((l.a == null ? 1 : l.a) * (1 - G.one)).toFixed(2); if (!a) return put(el, 0); /* 사라지는 이름은 있던 자리에서 흐려져요 */ if (el.on !== !!l.on) el.classList.toggle('on', el.on = !!l.on); put(el, a, l.t, (e) => cl(X + (l.x || 0) - e.w / 2, 8, w - 8 - e.w), (e) => Math.max(flat() ? 48 : P ? 70 : 58, Y + (l.y || 0) - e.h / 2)); });
  if (!G.tip) return put(layer.tip, 0); const [kx, ky] = knot(), on = held(c), side = G.home === 'town', low = !P && h <= 560;
  put(layer.tip, 1, G.tip, (e) => cl(low ? kx + 24 : kx - e.w / 2, 12, w - e.w - 12), () => cl(ky + (side ? 34 : low ? -40 : P || !on ? 40 : -68), 60, Math.min(h - 40, P ? layer.top - 30 : h)));
}

// ---- 음악이 어디까지 왔는지로 누가 있고 없는지를 정해요. 플루트는 154마디 뒤로 돌아오지 않아요
function players(p) { const a = p >= T143, b = p >= T154, c = p >= T219 - (calm ? .3 : BACK); for (const k of LOW) hall.way[k] = G.mus && a && !c; for (const k of MID) hall.way[k] = G.mus && b && (k === 'fl' || !c); hall.opening = G.mus && b && !c; for (const k of SIX) if (G.mus && c && k !== 'fl') G.slip[k] = 0; else if (hall.way[k]) G.slip[k] = 1; }
function lights(p) {
  const o = {}, put = (k, v) => { o[k] = Math.max(o[k] || 0, v); }; if (band.run) band.each((i, m, s) => { const d = 1 - .45 * Math.min(1, s); if (i < 6) put(SIX[i], d); else { put('keys', d); put('case', .35 + .4 * hall.open); } });
  if (band.run && p > was && p - was < .3) band.hits(was, p, (m) => { hall.pluck(m, hall.open > .3 ? .85 : .6); shell.hit(m); recent.unshift(m); recent.length = Math.min(5, recent.length); }); was = p; return o;
}

// ---- 손에 잡히는 매듭과, 거기서 악기마다 뻗는 실
const KD = 8, SEAT = ['a-end', 'a-gold', 'a-thread'], low = () => (asPic() ? .57 : innerHeight < 720 ? .545 : .60); // 작은 세로 화면에서는 글이 높이 올라와 매듭을 조금 올려요
let me = ''; const isTown = () => me === 'a-first' || me === 'a-town' || me === 'a-walk', seat = () => SEAT.includes(me);
const base = () => (isTown() ? (port() ? [asPic() ? .74 : .78, .55] : asPic() ? [.80, .64] : [.87, .64]) : seat() ? [port() ? .62 : .70, 1.06] : port() ? [.5, low()] : [.60, .80]), knot = () => { const b = base(); return [box.x + (b[0] + G.kd[0]) * box.w, box.y + (b[1] + G.kd[1]) * box.h]; };
const from = () => (isTown() ? [hall.bach[0] + .12, 1.42, hall.bach[2] + .1] : seat() ? (shell.ok ? shell.hand() : [-3.02, 1.24, .35]) : cem(.62, .93, .04)); // 내 실의 저쪽 끝: 바흐의 손, 하프시코드의 줄, 연주자의 손
// b: 내 실의 밝기. 첫 실과 마지막 실에서는 엔진의 실이 보이는 만큼 어두워져요
function ties(dt, b = 1) {
  const s = G.kd, k = base(), K = eye.at(k[0] + s[0], k[1] + s[1], KD), asp = box.w / box.h, f = ez(1 - G.one), lo = eye.at(.5 - .085 / asp, 1, KD), hi = eye.at(.5 + .085 / asp, 0, KD), [o1, o2] = seat() ? [hi, lo] : [lo, hi], M = (A, B) => A.map((v, i) => mix(v, B[i], f)); G.K = K; let hum = 0; for (let i = 0; i < 72; i += 3) hum = Math.max(hum, hall.bin[i]);
  for (const id of SIX) { const t = G.tie[id] = (G.tie[id] || 0) + ((G.slip[id] ? 1 : 0) - (G.tie[id] || 0)) * (1 - Math.exp(-dt * (calm ? 30 : 7))); if (t > .985 || hall.dim[id] < .02 || f < .02) continue; const A = hall.tail(id), B = K.map((v, i) => mix(v, A[i] + (i === 1 ? -.5 : 0), t)), a = hall.act[id] || 0, w = LOW.includes(id) ? .10 : .055; for (let j = -1; j <= 1; j++) hall.tie([A[0] + j * w, A[1], A[2]], [B[0] + j * .035, B[1], B[2]], mixc(GOLD, LOW.includes(id) ? EMBER : IVORY, .4), (.30 + .24 * G.pull + .55 * a) * hall.dim[id] * (1 - t) * f, .012, .03 * a, -.3); }
  const A0 = me === 'a-thread' && G.keep ? G.keep.A || (G.keep.A = G.A || from()) : from(), A = G.A = G.A && f > .02 && !calm ? G.A.map((v, i) => mix(v, A0[i], isTown() ? 1 : 1 - Math.exp(-dt * 4))) : A0; for (let j = -2; j <= 2; j++) { const e = Math.abs(j), P = M(o1, [A[0] + j * .05 * f, A[1], A[2]]), R = M(o2, [K[0] + j * .035 * f, K[1], K[2]]); if (e && f < .03) continue; hall.tie(P, R, e ? mixc(GREEN, IVORY, .18) : GREEN, (e ? .55 * f : mix(1.35, 2.2, G.one)) * (.72 + .28 * Math.max(G.pull, G.one)) * b, e ? .010 : .017, .05 * hum * f, 0, true); }
}
// 종이를 매단 실
const hang = () => { for (const k of shell.pins()) for (let j = 0; j < k.n; j++) hall.tie([k.P[0] + (j - .5) * .03, k.P[1], k.P[2]], [k.Q[0] + (j - .5) * .12, k.Q[1], k.Q[2]], IVORY, k.b, .010); };
const nameAll = () => { const P = port(), t = (id, x = 0, y = 0, b = 1.62) => ({ P: hall.at(id, [0, id === 'fl' ? .02 : b, 0]), t: NAME[id], y: -18 + y, x, a: hall.want[id] > .5 ? 1 : .8 }), v1 = hall.at('v1', [0, 1.62, 0]), v2 = hall.at('v2', [0, 1.62, 0]); return [t('fl', P ? 0 : -14, P ? 0 : -6), { P: P ? [(v1[0] + v2[0]) / 2, hall.at('v1', [0, 0, 0])[1], v1[2]] : v2, t: '바이올린 둘', y: P ? 14 : -20, x: P ? 0 : -6 }, P ? t('va', 0, 32, 0) : t('va'), t('vc'), t('vn'), { P: cem(P ? 4.6 : 3.4, 1, -.62), t: '하프시코드', y: 14, on: 1, w: 1 }]; };

// ---- 1717년 바이마르, 스물여섯 날. 날마다 성에서 온 실이 한 가닥씩 늘고, 12월 2일에 성 쪽에서 모두 풀려요. 근거는 .project/facts/living.md
const day = (d) => (d < 25 ? `11월 ${6 + d}일` : `12월 ${d - 24}일`), GATE = [-7.9, 0, .5], newTown = (d = 0) => { G.town = { f: d, day: d, lean: 0, free: d >= 26 ? -1e9 : 0, on: Array(26).fill(d >= 26 ? 1 : 0), gone: Array(26).fill(0) }; };
function town(dt, b = 1) {
  const x = G.town, m = hall.bach, t = clock(); for (let i = 0; i < 26; i++) {
    const n = x.on[i] = cl(x.on[i] + (i <= x.day ? dt / (calm ? .05 : .28) : 0)), g = x.gone[i] = cl(x.gone[i] + (x.free && t - x.free > (calm ? 0 : 250 + i * 38) ? dt / (calm ? .1 : 1.0) : 0)); if (!n || g >= 1) continue;
    const r = (i * .618) % 1, A = shell.window(i), dy = shell.drop.castle, Y = [m[0] - .10, 1.02 + .5 * ((i * .382) % 1), m[2] + (r - .5) * .4], e = g * g, f = ez(g * 1.6 - .6), P = [mix(A[0], A[0] + 1.6 + r, e), mix(A[1] + dy, .04, e), mix(A[2], 1.2 + 1.4 * r, e)], R = [mix(Y[0], Y[0] - .5 - r, f), mix(Y[1], .04, f), mix(Y[2], .6 + 1.4 * r, f)]; // 성 쪽 끝이 먼저 미끄러져 내려와요
    hall.tie(P.map((v, k) => mix(R[k], v, ez(n))), R, mixc(IVORY, EMBER, .25 + .4 * e), (.50 + .35 * x.lean) * (1 - e * .8) * (1 - sm(.8, 1, g)) * b, .012, .03 * x.lean * (1 - e), 0); }
  if (!shell.ok) for (const [a, z, y0, y1] of [[-14.4, -13.9, 2.2, 4.4], [-14.0, -12.8, 1.9, 3.3], [-12.0, -9.6, 1.9, 3.3]]) for (let i = 0, k = Math.round((z - a) / .09); i <= k; i++) hall.tie([mix(a, z, i / k), y0, 0], [mix(a, z, i / k), y1, 0], AMB, .34 * shell.p.castle, .02); // 판화를 못 쓰면 성도 실로 세워요
}

// ---- 빈자리, 마디 수, 금빛 실
const empty = (e) => { for (const [v, k] of [[-1, 0], [1, 1]]) { const Q = hall.at('fl', [v * .48, 0, 0]), s = calm ? 0 : .05 * Math.sin(time * 1.1 + k * 1.9); for (let j = 0; j < 2; j++) hall.tie([Q[0] + (j - .5) * .03, Q[1] + 6, Q[2]], [Q[0] + s + (j - .5) * .05, mix(Q[1] + 6, Q[1] - .42, ez(e)), Q[2]], IVORY, .95, .013); } };
// 혼자 연주한 마디를 세요. 같은 데를 되풀이해 듣는 동안에도 마디는 흐르고, 건너뛰면 빠르게 넘어가요
function count(c, dt, p) { const b = where(p).b; if (p < T154) return; if (G.bar !== b) { if (b >= 217) G.nT = b - 153; else if (!u.back) G.nT = Math.min(60, G.nT + 1); G.bar = b; } if (G.n < G.nT) { G.n = Math.min(G.nT, G.n + dt * Math.max(1.2, (G.nT - G.n) * 3)); c.poke(); } }
const tally = () => ({ P: cem(port() || flat() ? 5.1 : 4.2, 1, -.75), t: `혼자 ${Math.max(1, Math.round(G.n))}마디째`, on: 1, w: 1 });
// 뚜껑의 판화를 썼으면 그 그림 속 쾨텐 성에서, 못 썼으면 화면 밖에서 뻗어 와요. 장면이 끝날 때는 바흐의 몸을 떠나 내 실을 가로질러 남아요(x 옮겨 간 만큼)
const side = () => (port() ? [-5.0, 0, -1.8] : [-5.5, 0, -1.0]); // 끝에서 바흐가 서는 자리
const gold = (g) => { const S0 = side(), P = [S0[0] + .02, 2.0, S0[2]], a = eye.at(1.03, .05, 9.5), o = []; for (let j = -2; j <= 2; j++) { const A = shell.ok ? shell.court(j & 1, j) : [a[0], a[1] + j * .10, a[2]], Q = [P[0] + j * .02, P[1] + j * .05, P[2]]; o.push([A, A.map((v, k) => mix(v, Q[k], ez(g))), (j ? .8 : 1.6) * Math.min(1, g * 3), j ? .012 : .020]); } return o; };
let coin = null; function weft(c, g, x) {
  if (!x || !coin) coin = gold(1).flatMap(([A, B, b, w]) => [[A, B, b, w], [A, B, 0, w]]).map(([A, B, b, w]) => [[A, B].map((P) => { const s = eye.spot(P), C = eye.C; return [s[0], s[1], -((P[0] - C.eye[0]) * C.z[0] + (P[1] - C.eye[1]) * C.z[1] + (P[2] - C.eye[2]) * C.z[2])]; }), b, w]);
  const v = port() ? .29 : .33, to = [[1.04, v - .05], [-.04, v + .05]]; coin.forEach(([E, b, w], j) => { const o = (((j * .7548) % 1) - .5) * .7 * x, [P, Q] = E.map((s, i) => eye.at(mix(s[0], to[i][0], x), mix(s[1], to[i][1], x) + o / box.h, mix(s[2], 9, x))); hall.tie(P, Q, GILT, mix(b, .75, x) * g, mix(w, .0112, x), 0, mix(-.2, 0, x), true); });
}
// 연주자의 이름은 눈이 다 옮겨 간 뒤에 떠요. 옮겨 가는 동안에는 왼쪽 아래 제목 위를 지나가요
const sitter = (up) => ({ ...(up && port() && innerHeight < 700 ? { P: [-3.4, 2.42, .45], t: '연주자' } : { P: [-3.5, -.26, .45], t: '하프시코드 연주자' }), a: G.cam ? 0 : .95 });

// ---- 매 장
const held = (c) => c.st.held && !u.brush && me !== 'a-first';
// 주소로 바로 열었으면 판화를 그림 장치에 올리는 일은 화면이 다 켜진 뒤(9초)로 미뤄요. 실을 잡으면 그때 바로 올려요
function each(c, dt) {
  const { st } = c, o0 = c.step; time += dt; band.tend(); lens(c); if (me !== 'a-first' || st.held || st.p > 0 || !c.world || performance.now() > 9000) shell.bind(c.world ? c.world.gl : null, c.world); hall.t = eye.t = calm ? 0 : time; hall.free.length = 0; L = []; G.tip = ''; if (!(me === 'a-thread' && st.p > .9)) c.S.cents = PITCH;
  const key = `${port()}${flat()}${box.still}`; if (G.key !== key) { G.key = key; hall.stage(port()); G.cam = null; eye.E = EY(G.home); G.A = null; } if (G.cam) { G.cam.t = Math.min(1, G.cam.t + dt / G.cam.d); eye.E = mixE(G.cam.a, G.cam.b, ez(G.cam.t)); if (G.cam.t >= 1) G.cam = null; c.poke(); } look(box.w, box.h);
  if (G.mus && !seat() && !band.run && !G.away) band.again(); if (band.run) c.poke();
  const K = held(c), dn = isTown() ? [.05, 0] : [0, .035]; G.pull += ((K ? 1 : 0) - G.pull) * (1 - Math.exp(-dt * 8)); G.up += ((K || band.run ? 1 : 0) - G.up) * (1 - Math.exp(-dt * 4)); if (Math.abs(G.pull - (K ? 1 : 0)) + Math.abs(G.up - (K || band.run ? 1 : 0)) > .01) c.poke(); for (let i = 0; i < 2; i++) { const t = K && !box.still ? dn[i] + cl(G.drag[i] * .5, i ? -.12 : -.16, i ? .10 : .16) : 0; G.kd[i] += (t - G.kd[i]) * (1 - Math.exp(-dt * 10)); }
  o0.tick(c, dt); const o = c.step; if (o !== o0) { hall.free.length = 0; L = []; if (o.tick) o.tick(c, 0); else return; }
  const p = band.pos; players(p); for (const [i, k] of SIX.entries()) hall.lift[k] = -.34 * (1 - G.up) * (1 + .3 * Math.sin(i * 2)); if (hall.touch) { hall.touch.v *= Math.exp(-dt * 1.8); if (hall.touch.v < .02) hall.touch = null; c.poke(); }
  if (hall.light(lights(p), dt) > .004) c.poke(); if (hall.step(dt, calm)) c.poke(); if (shell.step(dt, time)) c.poke(); hall.paper = shell.ok ? 1 : 0; if (shell.ok) { hall.lidA = shell.angle; shell.pose(); } hang(); ties(dt, G.tieB);
  const show = st.mode === 'pull' && me !== 'a-first'; G.ga += ((show ? 1 : 0) - G.ga) * (1 - Math.exp(-dt * 6)); if (Math.abs(G.ga - (show ? 1 : 0)) > .01) c.poke(); tags(c);
}
// 다 쓴 것을 그림 장치에서 치워요. 다시 필요하면 저절로 다시 만들어요
function clear() { if (brush) brush.free(); brush = null; shell.free(); G.warm = false; }
function paint(c, W, H) {
  const { world, st } = c, first = me === 'a-first', last = me === 'a-thread', bare = (first && st.p < .003 && G.tieB < .003) || (last && st.p > .985); if (last && st.p > .985) { if (brush) clear(); dropPrint(); return world.draw(W, H); } if (bare && (G.warm || !shell.ok)) return world.draw(W, H);
  if (!brush || brush.world !== world || brush.gl !== world.gl) { if (brush) brush.free(); const n = world.N; brush = new Brush(world, n); hall.density(n > 2000 ? 1 : n > 1200 ? .60 : .34); }
  look(W, H); const m = eye.spot(eye.E.at), g = G.one, e = world.spot([0, .05, 0]), k = base(), br = calm ? 0 : Math.sin(time * 2.1);
  brush.draw(hall, eye, shell, { w: W, h: H, q: c.q, fade: bare ? 0 : st.fade, bg: { C: eye.E.bg.map((v, i) => mix(v, [.010, .008, .007][i], g)), O: [mix(m[0], e[0], g), mix(1 - m[1], 1 - e[1], g)] }, knots: G.ga > .01 ? [[k[0] + G.kd[0], k[1] + G.kd[1], held(c) ? 62 : 48 + 5 * br, G.ga * (1 - g)]] : [] });
  if (bare) { G.warm = true; return world.draw(W, H); } if (first || last) world.threads(W, H); // 첫 화면에서 쉬는 동안 한 번 그려 두어서, 당기기 시작할 때 화면이 끊기지 않아요
}

// ---- 걸음에 들어설 때. 이전 장면으로 돌아왔거나 바로 왔으면(jump) 그 걸음까지 온 것처럼 무대를 차려요
const slack = (v = 0) => { for (const k of SIX) G.slip[k] = G.tie[k] = v; };
function fresh() { hall.reset(); shell.reset(); for (const k of SIX) hall.way[k] = false; slack(); Object.assign(G, { cam: null, mus: false, one: 0, pull: 0, up: 0, tieB: 1, n: 0, nT: 0, bar: 0, kd: [0, 0], drag: [0, 0], ga: 0, A: null }); newTown(); hall.bach = GATE.slice(); hall.split = 0; was = 0; recent = []; coin = null; }
// 옮겨 가던 것을 모두 끝난 자리로
function snap() { players(band.pos); for (const k in hall.want) hall.dim[k] = hall.want[k]; for (const k of SIX) { hall.go[k] = hall.way[k] ? 1 : 0; G.tie[k] = G.slip[k] ? 1 : 0; } hall.open = hall.opening ? 1 : 0; Object.assign(shell.p, shell.want); Object.assign(shell.lit, shell.to); G.cam = null; eye.E = EY(G.home); }
const into = (f, pre) => (c, jump) => {
  const was0 = me; me = c.step.id; u = {}; G.away = false; G.drag = [0, 0]; band = band || new Band(c.S); lens(c); const anew = jump || me === 'a-first' || !was0; G.key = `${port()}${flat()}${box.still}`; if (hall.tall !== port()) hall.stage(port()); if (!hall.q) hall.density(1);
  if (anew) { fresh(); band.rest(0); if (pre) pre(c); } f(c, anew); if (anew) snap(); hit.setAttribute('aria-label', `${c.step.aria || '실 당기기'}. ${c.step.how || '스페이스를 눌러도 돼요'}`);
};
const hide = (c) => { c.st.mode = 'hold'; document.body.classList.add('rest'); act.hidden = true; }; // 손을 놓은 뒤 다음 걸음까지는 잡을 것이 없어요. 단추는 자리만 지켜요
const full = (c) => { camTo(c, 'wide', 3); all(1); want({ cem: .8 }); player(.9); lid(.5); hall.glow = .2; hall.sailB = .5; };
const play = (x, z, l) => { band.play([[x, z], ...(l ? [l] : [])], { loop: !!l }); }, SOLO = [at(155), at(160)], HOLD = [at(147), at(152)];
const seven = () => { all(1); want({ cem: .8, bach: 0 }); player(.8); lid(.5); G.home = 'wide'; G.mus = true; G.up = 1; };
const shut = () => { for (const k of SIX) G.slip[k] = 1; all(.10); want({ cem: .85, bach: 0 }); player(1.35); lid(.45); hall.sailB = .34; hall.glow = .1; };

// ---- 손: 꾹 잡고 있기. 짧게 톡 누르면 잡은 채로 있고, 한 번 더 누르면 놓아요. 두 번째를 누르지 않아도 읽을 틈을 두고 저절로 놓여요(REST초)
const TAP = 600, REST = 5, since = () => clock() - (u.t0 || 0), nearK = (x, y) => { const k = knot(); return Math.hypot(k[0] - x, k[1] - y) < Math.max(92, Math.min(box.w, box.h) * .16); };
const grip = {
  ...pull, home: () => { const b = base(); return [box.x + b[0] * box.w, box.y + b[1] * box.h]; }, tie(c) { c.lead = []; }, far: () => false, knot() {}, run() {}, beat: () => 0, tipAt: () => [0, 0],
  down(c, x, y) { u.brush = false; if (me === 'a-solo' && !c.grab.key && !nearK(x, y)) { u.brush = true; stroke(c, x, y); return; } u.t0 = clock(); u.rest = 0; G.drag = [0, 0]; if (c.step.got) c.step.got(c); },
  move(c, dx, dy) { if (u.brush) stroke(c, c.grab.x + dx, c.grab.y + dy); else G.drag = [dx / c.w, dy / c.h]; },
  press(c, dt) { if (c.grab.key === 'full' && c.step.ready(c) && (u.rest += dt) > REST) c.up(); },
  up(c, cut) { if (u.brush) { u.brush = false; return ''; } if (!cut && c.grab.key !== 'full' && since() < TAP) return 'on'; G.drag = [0, 0]; if (!cut) c.step.off(c); return ''; },
  path: (c) => ({ hold: c.step.sec }),
};
// 잡힌 채로 있을 때 한 번 더 누르면 놓아요. 엔진은 이 누름을 새로 잡는 것으로 여기니 먼저 받아요
let at0 = null; const latched = () => at0 && at0.step.hand === grip && at0.st.mode === 'pull' && at0.st.held && at0.grab && at0.grab.key === 'full' && since() > TAP;
addEventListener('click', (e) => { if (latched() && act.contains(e.target)) { e.stopPropagation(); at0.up(); } }, true);
addEventListener('pointerup', (e) => { if (latched() && e.target === hit && since() > TAP + 200) at0.up(); }, true);
addEventListener('keydown', (e) => { if (!e.repeat && [' ', 'Enter', 'ArrowDown', 'ArrowRight'].includes(e.key) && latched() && !(e.target.closest && e.target.closest('dialog,header,#back,#index'))) { e.preventDefault(); e.stopPropagation(); at0.up(); } }, true);
// 자리를 비워 멎은 음악은 돌아와서 무엇이든 만지면 멎은 자리부터 이어져요
for (const k of ['pointerdown', 'keydown']) addEventListener(k, () => { G.away = false; }, true);
// 하프시코드의 줄을 쓸면 방금 녹음에서 울린 음 가운데 그 자리에 가까운 것이 작게 따라 울려요. 그래서 음악과 어긋나지 않아요
function stroke(c, x, y) { if (hall.open < .3) return; let b = 1e9, v = .5; for (let i = 0; i < hall.F.length; i += 9) { const o = hall.F[i]; if (hall.go[o.id] < .8) continue; const a = px(o.S), z = px(o.E), dx = z[0] - a[0], dy = z[1] - a[1], t = cl(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)), d = Math.hypot(a[0] + dx * t - x, a[1] + dy * t - y); if (d < b) { b = d; v = o.u; } } if (b < 60) { hall.touch = { u: v, v: 1 }; echo(c, v); c.poke(1.5); } }
let eT = 0, eM = 0; function echo(c, v) { const t = clock(); if (t - eT < 105 || !recent.length || !band.run) return; const m = 40 + v * 48; let b = null; for (const r of recent) for (let k = r - 36; k <= 90; k += 12) if (k > 38 && (b === null || Math.abs(k - m) < Math.abs(b - m))) b = k; if (b === null || b === eM && t - eT < 260) return; eT = t; eM = b; c.note(b, .34, { dur: .9 }); }

// ---- 떠나보내기. 저절로 가는 두 걸음(a-stop1, a-stop2)은 초가 아니라 녹음이 그 마디에 닿은 때에 끝나요. 그래서 st.auto를 1에 닿지 않게 붙들어요
const leave = (c, ids) => { for (const k of ids) G.slip[k] = 1; c.note(LOW.includes(ids[0]) ? 38 : 57, .22, { dur: .5 }); }, till = (c, t) => { c.st.auto = .86 * ez((band.pos - t + .8) / .8); };
const label = (c) => { if (c.st.mode === 'pull') c.label(held(c) ? '놓기' : '꾹 잡기'); };
const FIRST = T2('손을 놓으면<br>누가 먼저 멈출까요?'), NEXT = T2('이번에는<br>누가 멈출까요?'), STAY = T2('손을 놓았는데도<br>실 하나는 팽팽해요.', '하프시코드 혼자 예순다섯 마디를 연주해요. 남은 실을 꾹 잡아 보세요.');
const GOLDEN = T2('금빛 실의 끝은<br>쾨텐의 영주가 잡고 있어요.', '바흐는 1717년부터 쾨텐 궁정에서 일하며 한 해에 그때 독일 돈 400탈러를 받았어요.', '연주: 어드벤트 체임버 오케스트라 <span style="white-space:nowrap">(CC BY-SA 2.0)</span><br>판화: 노이마르크의 책 1668년, 메리안 1650년, 바이겔 1720년쯤');

const STEPS = [
  { id: 'a-first', from: 'first', to: 'town', lag: () => .5, along: true, tip: '오른쪽으로 당겨 보세요', label: '오른쪽으로 당기기', rest: [.60, .60], port: [.52, .42], dir: [1, 0], len: .34, chord: [50, 57, 62, 66, 69, 74, 78],
    now: T2('혼자 남은 반주자', '이번 협주곡에서는 다른 악기를 받쳐 주던 사람이 혼자 남아요. 브란덴부르크 협주곡 5번이에요. 바흐가 이 곡을 바치기 네 해 전으로 먼저 가요.'),
    enter: into(() => { document.body.classList.add('door'); G.home = 'town'; slack(1); G.one = 1; G.tieB = 0; }),
    // 당긴 만큼 성이 올라오고, 내 실의 저쪽 끝을 바흐가 잡아요
    tick(c) { const { p } = c.st, w = c.world; G.one = 1 - ez(p); shell.p.castle = shell.want.castle = sm(.04, 1, p); shell.lit.castle = shell.to.castle = 1.35; hall.dim.bach = hall.want.bach = sm(.2, .95, p); let d = 0; if (w) for (let i = 0; i < w.N; i += 280) d += w.W.D[i * 4] / Math.ceil(w.N / 280); G.tieB = w ? cl(d) : 1; } },
  { id: 'a-town', to: 'held', hand: grip, label: '꾹 잡기', aria: '꾹 잡고 버티기', how: '스페이스를 누르고 있으면 버텨요', sec: 7, now: T2('1717년 11월 6일,<br>바흐는 바이마르에서 갇혔어요.', '공작의 궁정에서 일하던 바흐가 그만두게 해 달라고 고집했기 때문이에요. 실을 꾹 잡고 함께 버텨 보세요.', '판화: 〈바이마르 영주의 성 빌헬름스부르크〉, 1668년 독일'),
    enter: into(() => { G.home = 'town'; slack(1); G.one = 0; G.tieB = 1; newTown(); all(0); want({ bach: 1, cem: 0 }); shell.want.castle = 1; shell.to.castle = 1.35; }),
    ready: () => !!G.town.free, off(c) { if (!G.town.free || u.off) return; u.off = Math.max(clock(), G.town.free + (calm ? 1200 : 2600)); c.note(62, .4, { dur: 2.4 }); hide(c); },
    tick(c, dt) {
      const x = G.town, t = clock(), on = held(c); x.lean += ((on && !x.free ? 1 : 0) - x.lean) * (1 - Math.exp(-dt * 6)); if (x.lean > .01 || on || x.free) c.poke();
      if (!x.free && on && since() > 250) { x.f += dt * 4.4; const d = Math.min(26, Math.floor(x.f)); if (d !== x.day) { x.day = d; c.note([50, 53, 57, 62, 65, 69][d % 6] + (d > 13 ? 12 : 0), .2 + d * .008, { dur: .5 }); } if (d >= 26) { x.free = t; shell.jolt.y += 1.4; c.text(T2('12월 2일, 스물여섯 날 만에<br>바흐는 풀려났어요.', '공작의 노여움을 샀지만, 바라던 대로 그만두게 됐어요. 이제 실을 놓아 보세요.')); c.note(38, .6, { dur: 3 }); c.note(50, .45, { dur: 3 }); } }
      if (box.still) c.st.p = Math.min(1, x.f / 26); if (u.off && t > u.off) { c.next(); return; } town(dt);
      L = [{ P: [hall.bach[0], 2.72, hall.bach[2]], t: day(x.day), on: 1 }, u.off ? null : { P: G.K || from(), t: '새 일자리 쪽', y: -46, w: port() && c.h < 600 }, shell.ok ? null : { P: [-11.5, 4.1, 0], t: '바이마르 성' }]; G.tip = u.off ? '' : x.free ? '이제 놓아 보세요' : on ? '' : x.day ? '다시 꾹 잡아 보세요' : '꾹 잡고 버텨 보세요'; label(c); } },
  // 걸음은 처음부터 끝까지 한결같아요. 하프시코드 앞에 닿으면 일곱 악기의 실로 흩어져요
  { id: 'a-walk', to: 'all', auto: 7.1, stay: calm, button: '이어서', now: T2('바흐는 쾨텐으로 가서<br>궁정 악단을 맡았어요.', '그해 8월에 이미 쾨텐의 영주와 약속해 둔 자리였어요.', '판화: 〈쾨텐〉, 1650년 독일. 하프시코드 뚜껑에 붙여 보았어요.'),
    enter: into((c) => { camTo(c, 'wide', 5.4); want({ bach: 1, cem: .7 }); lid(.5); shell.want.castle = 1; shell.to.castle = .4; }, () => { G.home = 'town'; slack(1); newTown(26); }),
    tick(c, dt) {
      const s = c.st.mode === 'wait' ? 1 : c.st.auto, w = cl(s * 7.1 / 5.2), e = w < .12 ? w * w / .24 : w > .88 ? 1 - (1 - w) ** 2 / .24 : (w - .06) / .88; hall.bach = [mix(GATE[0], -4.3, e), calm ? 0 : .022 * Math.abs(Math.sin(e * 26)), mix(GATE[2], .2, e)]; if (w >= 1) { shell.want.castle = 0; all(.42); hall.split = cl((s * 7.1 - 5.2) / 1.85); if (hall.split >= 1) { want({ bach: 0 }); hall.dim.bach = 0; if (c.st.mode === 'auto' && !calm) { c.next(); return; } } }
      town(dt); L = [{ P: [hall.bach[0], 2.72, hall.bach[2]], t: '바흐', on: 1, a: 1 - sm(.88, 1, w) }]; } },
  { id: 'a-all', to: 'all', hand: grip, label: '꾹 잡기', aria: '꾹 잡기', how: '스페이스를 누르고 있으면 함께 연주해요', sec: 2.4, now: T2('여섯 악기와 하프시코드가<br>실 한 매듭에 묶여 있어요.', '네 해 뒤인 1721년에 바흐가 브란덴부르크의 귀족에게 바친 협주곡 여섯 곡 가운데 다섯 번째예요. 매듭을 꾹 잡으면 함께 연주해요.', '판화: 〈오르간 연주자〉, 1720년쯤 독일. 바흐를 그린 그림은 아니에요.'),
    enter: into((c, anew) => { slack(); want({ cem: .7, bach: 0 }); player(.8); lid(.5); shell.want.castle = 0; all(.42); if (anew) G.home = 'wide'; else if (G.home !== 'wide') camTo(c, 'wide', 3); }),
    ready: () => since() > 5000, got(c) { if (u.on) return; u.on = clock(); G.mus = true; play(at(139), at(143), [at(139), at(143)]); all(1); want({ cem: .8 }); c.text(T2('일곱 악기가 함께 연주해요.', '하프시코드는 벌써 빠른 음을 촘촘히 연주하고 있어요.')); },
    off(c) { if (!u.on || u.off) return; u.off = Math.max(clock(), u.on + 1700); if (!u.ask) c.text(FIRST); hide(c); },
    tick(c) { L = nameAll(); if (u.off) { c.poke(); if (clock() >= u.off) { leave(c, LOW); band.jump(143, 2, at(152), [HOLD], { loop: true }); c.next(); } return; } if (held(c) && since() > 5000 && !u.ask) { u.ask = true; c.text(FIRST); } G.tip = !held(c) ? '꾹 잡고 있어 보세요' : u.ask ? '이제 놓아 보세요' : ''; label(c); } }, // 놓기 전에 물어서, 놓는 일이 짐작을 확인하는 일이 돼요
  { id: 'a-stop1', to: 'low', auto: 60, now: FIRST, enter: into(() => { for (const k of LOW) G.slip[k] = 1; }, () => { seven(); play(at(141), at(152), HOLD); }), tick(c) { L = nameAll(); till(c, T143); if (band.pos >= T143) c.next(); } },
  { id: 'a-low', to: 'low', hand: grip, label: '꾹 잡기', aria: '다시 꾹 잡기', how: '스페이스를 눌렀다가 떼 보세요', sec: 1.4, now: T2('첼로와 비올로네가<br>먼저 멈췄어요.', '둘 다 낮은 소리를 내는 현악기예요. 남은 실을 다시 잡았다가 놓아 보세요.'),
    enter: into(() => {}, () => { seven(); band.hold = at(147); play(at(147), at(152), HOLD); }), ready: () => since() > 1200, got(c) { all(1); if (!u.off) c.text(NEXT); },
    off(c) { if (u.off) return; u.off = Math.max(clock(), u.t0 + 900); hide(c); },
    tick(c) { L = LOW.map((k) => ({ P: hall.at(k, [0, 1.0, 0]), t: NAME[k], a: Math.max(0, 1 - hall.go[k] * 3) })); if (u.off) { c.poke(); if (clock() >= u.off) { leave(c, MID); band.jump(154, 2, at(160), [SOLO], { loop: true }); c.next(); } return; } G.tip = held(c) ? '놓아 보세요' : hall.go.vc > .9 ? '다시 꾹 잡아 보세요' : ''; label(c); } },
  { id: 'a-stop2', to: 'solo', auto: 60, now: NEXT, enter: into(() => { for (const k of SIX) G.slip[k] = 1; }, () => { seven(); band.hold = at(152); play(at(152), at(160), SOLO); }),
    tick(c, dt) {
      const p = band.pos; till(c, T154); if (!u.a && p >= T154 && p < T219 - 9) { u.a = clock(); c.text(T2('나머지 네 악기도<br>함께 멈췄어요.', '바이올린 둘과 비올라, 플루트예요.')); solo(c, 5); } if (u.a) { c.st.auto = .86; L = [tally()]; if (clock() - u.a > 6000) { c.next(); return; } } count(c, dt, p); } },
  { id: 'a-solo', to: 'solo', hand: grip, label: '꾹 잡기', aria: '끝까지 잡고 버티기', how: '스페이스를 누르고 있으면 버텨요', sec: 6.8, now: STAY,
    enter: into((c, anew) => { u.f = 0; if (anew) solo(c, 0); }, () => { seven(); for (const k of SIX) G.slip[k] = 1; G.n = G.nT = 5; band.hold = at(156); play(at(156), at(160), SOLO); }), ready: () => false,
    got(c) { if (!u.h) { u.h = true; c.text(T2('하프시코드는<br>아직 멈추지 않아요.', '끝까지 함께 버텨 보세요. 가운데 마디들은 빨리 지나가요.')); } }, off() { u.slip = true; },
    tick(c, dt) {
      const p = band.pos, on = held(c); if (!u.back && on) { u.f += dt / 6; G.nT = Math.max(G.nT, Math.min(60, Math.round(6 + 56 * u.f))); hall.touch = { u: .02 + .96 * cl(u.f), v: 1 }; if (u.f >= 1 && p < T219 - 9) { u.back = true; G.nT = 63; band.jump(219, 3, 78.2, [], { fi: .28 }); c.text(T2('합주가 돌아와요.', '이제 실을 놓아도 돼요.')); hide(c); } }
      hall.sailB = 1 + .5 * cl(u.f); shell.lean.to = on ? 1 : 0; count(c, dt, p); L = [tally()]; if (!u.back) { G.tip = on ? '' : u.slip ? '놓아도 떠나지 않아요. 다시 잡아 보세요' : '남은 실을 꾹 잡아 보세요'; label(c); } if (u.back && p >= T219 && p > 60) c.next(); } },
  { id: 'a-back', to: 'back', auto: 4, stay: true, button: '이어서', now: T2('다섯 악기가 돌아왔는데<br>한 자리가 비어 있어요.', '플루트는 이 악장이 끝날 때까지 쉬어요. 하프시코드 혼자 연주한 예순다섯 마디는 앞과 끝만 들려주었어요.'),
    enter: into((c) => { full(c); shell.lean.to = 0; }, () => { G.home = 'wide'; G.mus = true; G.up = 1; G.slip.fl = 1; band.hold = T219 + .2; play(T219 + .2, 78.2); }), tick(c, dt) { empty(u.e = Math.min(1, (u.e || 0) + dt / (calm ? .3 : 1.6))); L = [{ P: hall.at('fl', [0, 0, 0]), t: '플루트 자리', a: .95 }]; if (!calm) c.poke(); } },
  { id: 'a-end', to: 'end', auto: 3, stay: true, button: '이어서', now: T2('반대쪽 끝은 모두를 받쳐 주던<br>하프시코드 연주자가 잡고 있었어요.', '여럿이 함께 연주할 때 하프시코드는 주로 다른 악기를 받쳐 주었어요. 협주곡에서 이렇게 길게 혼자 나서는 일은 드물었어요.'),
    enter: into((c) => { band.stop(1.2); shut(); camTo(c, 'seat', 3); }, () => { G.mus = true; G.home = 'seat'; band.hold = 78; }), tick(c) { L = [sitter(c.h < 600)]; } },
  { id: 'a-gold', to: 'gold', auto: 4.6, stay: true, button: '이어서', now: GOLDEN,
    enter: into((c) => { shut(); u.g = 0; hall.bach = side(); hall.split = calm ? 0 : 1; want({ bach: 1 }); [62, 66, 69, 74, 78, 81].forEach((m, k) => c.note(m, .42 - k * .02, { t: c.S.now + .2 + k * .13, dur: 2.4 })); }, () => { G.mus = true; G.home = 'seat'; band.hold = 78; }),
    tick(c, dt) { hall.split = Math.max(0, hall.split - dt / 2.2); if (hall.split < .25) u.g += (1 - u.g) * (1 - Math.exp(-dt * (calm ? 30 : 2.2))); if (u.g < .995) c.poke(); for (const [A, B, b, w] of gold(u.g)) hall.tie(A, B, GILT, b, w, 0, -.2); const b = hall.bach; L = [sitter(true), { P: [b[0], 2.45, b[2]], t: '바흐', on: 1, a: sm(.4, 0, hall.split) }]; } },
  // 다시 실 한 가닥으로. 내 실은 그대로 남고, 영주의 금빛 실이 그 실을 가로질러요
  { id: 'a-thread', to: 'last', auto: 5, stay: calm, button: '이어서', lag: () => 1, now: T2('바흐에게 일을 맡긴<br>영주의 실도 한 가닥 남았어요.'),
    enter: into((c) => { G.keep = { ...hall.dim, ...Object.fromEntries(Object.entries(shell.p).map(([k, v]) => ['p' + k, v])), sail: hall.sailB, glow: hall.glow }; band.free(); G.keep.A = null; [57, 62, 66, 69, 74].forEach((m, k) => c.note(m, .5, { t: c.S.now + .4 + k * .7, dur: 2 })); }, () => { shut(); want({ bach: 1 }); hall.bach = side(); G.home = 'seat'; band.hold = 78; G.mus = true; }),
    tick(c) { const { p } = c.st, w = c.world, k = 1 - ez(p / .42), o = G.keep; for (const id in hall.want) hall.dim[id] = hall.want[id] = (o[id] || 0) * k; for (const id in shell.p) { shell.p[id] = (o['p' + id] || 0) * (id === 'lid' ? k * k : k); shell.want[id] = shell.p[id]; } hall.sailB = o.sail * k; hall.glow = o.glow * k; G.one = ez((p - .04) / .46); let d = 0; if (w) for (let i = 0; i < w.N; i += 280) d += w.W.D[i * 4] / Math.ceil(w.N / 280); G.tieB = w ? 1 - cl(d) : 1; weft(c, calm ? 1 : 1 - ez((p - .90) / .08), ez((p - .08) / .50)); if (p > .9) c.S.cents = 0; } },
];
const solo = (c, sec) => { if (sec) camTo(c, 'solo', sec); else G.home = 'solo'; want({ cem: 1 }); player(1.25); lid(.17); hall.glow = 1; };

// 가운데 모양에서는 엔진의 실이 어두워요. 자리는 한 가닥 그대로라서, 앞뒤에서 저절로 스며 나오고 스며들어요
const line = dyed(DYE), dark = (k) => ({ ...line, still: pic(k), make: (N) => { const o = line.make(N); for (let i = 0; i < N; i++) o[i * F + 7] = 0; return o; } });
export default {
  shapes: { first: { ...line, still: pic('first') }, ...Object.fromEntries(['town', 'held', 'all', 'low', 'solo', 'back', 'end', 'gold'].map((k) => [k, dark(k)])), last: { ...line, still: pic('last') } },
  steps: STEPS.map((o) => ({ ...o, enter(c, jump) { at0 = c; o.enter(c, jump); }, frame: each, draw: paint })),
  need: (c) => { load().catch(() => {}); c.S.fetchRec(REC); },
  hush: (c) => { G.away = true; if (band) band.stop(.2); L = []; G.tip = ''; if (layer) tags(c); clear(); c.S.cents = 0; },
};
// 시험이 들여다보는 자리(test/s9*.py)
export const peek = () => ({ id: me, pos: band ? band.pos : 0, heard: band ? band.heard : 0, use: !!(band && band.use), go: { ...hall.go }, mv: { ...hall.mv }, act: { ...hall.act }, slip: { ...G.slip }, ok: shell.ok, n: brush ? brush.W.n : 0, cap: brush ? brush.cap : 0, knot: knot(), tip: G.tip, bar: G.n, day: G.town ? G.town.day : 0, one: G.one, tieB: G.tieB });
export { G, hall, shell, eye };
