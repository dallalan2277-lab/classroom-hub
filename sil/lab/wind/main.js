// 손짓 시안 둘. 가: 내가 풀무꾼이 되어 막대를 눌러 바람을 이어요. 나: 내가 연주자가 되어 종을 울려 바람을 부르고 관을 눌러요. 두 시안은 같은 끝에서 만나요.
import { cl, mix, ez, sm } from './gl.js'; import { Scene, mixE } from './scene.js'; import { PINK, GILT, IVORY, GOLD, mixc, SCALE, KNOB, BELL, BX, PIPES, far, tread } from './world.js';
import { Sound } from './sound.js'; import { NOTES, BPM, HEAD } from './score.js'; import { Wind, Organ, Tune, Noises, Treader } from './wind.js';
const $ = (s) => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cv = $('#cv'), hit = $('#hit'), say = $('#say'), tipEl = $('#tip'), act = $('#act'), again = $('#again'), lbs = [...document.querySelectorAll('#lb span')], body = document.body, BASE = window.SIL_BASE || './', Q = new URLSearchParams(location.search), PI = Math.PI;

// ---- 소리
const S = new Sound(BASE); S.from = { o8: window.SIL_BASE ? 'a/' : '../../../baroque/a/', o4: window.SIL_BASE ? 'a/' : '../../../baroque/a/' }; let muted = false;
const O = new Organ(S), T = new Tune(O, NOTES, BPM), W = new Wind(), N = new Noises(S), man = new Treader(W);
async function wake() { try { await S.unlock(); if (S.ctx) { O.bus(); await Promise.all([S.bank('o8'), S.bank('o4').catch(() => {})]); } } catch (e) { /* 소리 없이도 가요 */ } }

// ---- 화면
let gl, scene, q = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight, raf = 0, last = 0, live = 0, slow = [], time = 0, labels = []; const H = () => scene.H, port = () => w / h < .95;
const weak = Q.has('light') ? +Q.get('light') : Q.has('lite') || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3 ? 1 : 0;
const G = { way: 'a', i: -1, x: {}, tip: '', btn: '', run: 0, one: 1, oneT: 1, home: 'back', turn: 0, turnT: 0 }; let steps = [];
const poke = (sec = .3) => { live = Math.max(live, performance.now() + sec * 1000); if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };
function text(html) { if (say.dataset.t === (html || '')) return; say.dataset.t = html || ''; say.classList.add('off'); clearTimeout(text.t); text.t = setTimeout(() => { say.innerHTML = html || ''; say.classList.remove('off'); }, say.innerHTML && !calm ? 260 : 0); }
const T2 = (b, s, w2) => `<p class="b">${b}</p>` + (s ? `<p class="s">${s}</p>` : '') + (w2 ? `<p class="w">${w2}</p>` : '');
const px = (P) => { const s = scene.spot(P); return [s[0] * w, s[1] * h]; };
const BG = [.0052, .0036, .0028], EYES = {
  wide: { back: { a: PI, e: .27, at: [0, 1.95, -5.4], ht: 7.4, wd: 11.5, sh: [.22, .08], bg: BG }, front: { a: .10, e: .02, at: [0, 4.25, 0], ht: 10.3, wd: 17.2, sh: [.27, 0], bg: BG }, close: { a: .05, e: .03, at: [.12, 2.75, 0], ht: 6.7, wd: 9.6, sh: [.27, .02], bg: BG }, side: { a: 2.22, e: .15, at: [0, 3.0, -3.9], ht: 11.0, wd: 19.5, sh: [.17, .06], bg: BG }, near: { a: 2.42, e: .10, at: [0, 1.95, -6.6], ht: 6.2, wd: 10.6, sh: [.22, .10], bg: BG } },
  tall: { back: { a: PI, e: .30, at: [0, 2.0, -5.4], ht: 12.4, wd: 6.6, sh: [0, .30], bg: BG }, front: { a: .10, e: .02, at: [0, 4.2, 0], ht: 17.5, wd: 11.6, sh: [0, .32], bg: BG }, close: { a: .04, e: .03, at: [.12, 2.6, 0], ht: 11.2, wd: 5.3, sh: [0, .33], bg: BG }, side: { a: 2.30, e: .20, at: [0, 2.9, -4.2], ht: 17, wd: 11.8, sh: [0, .32], bg: BG }, near: { a: 2.42, e: .14, at: [0, 1.9, -6.8], ht: 9.6, wd: 6.2, sh: [0, .34], bg: BG } } };
const EY = (id) => { const E = EYES[port() ? 'tall' : 'wide']; return id === 'turn' ? mixE(E.front, E.side, ez(G.turn)) : E[id]; };
function camTo(id, sec) { G.home = id; const E = EY(id); if (calm) { scene.E = E; scene.fade = 0; G.cam = null; } else G.cam = { a: scene.E, t: 0, d: sec }; }
const now = () => steps[G.i] || {}, want = (o) => Object.assign(H().want, o);
function go(i) { G.i = i; G.t0 = performance.now(); G.x = {}; const o = now(); G.tip = ''; labels = []; G.btn = o.btn || ''; if (o.say) text(o.say); if (o.enter) o.enter(G.x); aria(); again.hidden = i < 1; poke(12); }
const next = () => go(G.i + 1), after = (sec, f) => { const i = G.i, run = G.run; setTimeout(() => { if (G.i === i && G.run === run) f(); }, sec * 1000); };
const aria = () => { const o = now(), t = (G.tip || o.aria || '이어서') + (o.lever ? '. 왼쪽 화살표와 오른쪽 화살표로 두 막대를, 스페이스로 빈 쪽 막대를 눌러요' : o.pipes ? '. 스페이스를 누르고 있으면 다음 음이 울려요' : o.knob || o.turn ? '. 스페이스를 눌러도 돼요' : ''); if (hit.getAttribute('aria-label') !== t) hit.setAttribute('aria-label', t); };

// ---- 바람과 멜로디를 세계에 옮겨요
const TR = [0, 0, 0]; let song = -1; const keys = new Map(); // keys: 손가락마다 누르고 있는 관
function world(dt) {
  const L = H(), use = song >= 0 || keys.size > 0; for (const [e, i] of W.step(dt, use)) { if (e === 'land') N.thud(.55, 62); if (e === 'full') N.thud(.75, 88); if (now().on) now().on(G.x, e, i); }
  const up = W.press.some((p, i) => p && W.v[i] < .98 && W.want[i] !== null || W.auto[i]); N.air(up ? .9 : Math.max(W.flow[0], W.flow[1]) * W.p, up ? 1 : 0); O.step(W.p);
  song = T.step(W.p); if (T.again) { T.again = false; } if (song >= 0) L.gone[song] = true; if (T.end && T.go) { T.go = false; if (now().done) now().done(G.x); }
  L.p = W.p; L.v[0] = W.v[0]; L.v[1] = W.v[1]; L.flow[0] = W.flow[0]; L.flow[1] = W.flow[1]; for (let i = 0; i < 2; i++) L.hold[i] += ((W.press[i] ? 1 : 0) - L.hold[i]) * (1 - Math.exp(-dt * 12)); L.on.fill(0); const lit = (m, v) => { const k = SCALE.indexOf(m); if (k >= 0) L.on[k] = Math.max(L.on[k], v); }; if (song >= 0) lit(NOTES[song].m, 1); for (const k of keys.values()) lit(SCALE[k.k], W.p > .2 ? 1 : .12); L.breath = song >= 0 || keys.size && W.p > .2 ? 1 : 0;
  // 풀무꾼의 발: 막대를 따라 내려갔다가 디딤대를 넘어 다른 막대로
  const [i, pr, x] = man.step(dt), A = tread(i, W.v[i]), B = tread(1 - i, W.v[1 - i]), e = ez(x), at = L.at; at[0] = mix(A[0], B[0], e); at[1] = mix(A[1], B[1], e) + .05 + .34 * Math.sin(PI * e) * (calm ? .4 : 1); at[2] = mix(A[2], B[2], e) + .05; at[4] = x > 0 ? Math.sin(PI * 2 * e) * (B[0] > A[0] ? -1 : 1) : 0; at[3] = x > 0 ? Math.sin(PI * e) * .5 : .5 * Math.sin(PI * Math.min(1, pr)); L.sway = calm ? 0 : (B[0] > A[0] ? 1 : -1) * Math.sin(PI * e) * .8;
}
const stopAll = () => { T.reset(); for (const id of [...keys.keys()]) keyUp(id); O.hush(); song = -1; W.reset(); man.reset(); N.air(0); };

// ---- 앞 장면에서 받은 연지 실 한 가닥. 언제나 한쪽 끝은 내 손, 반대쪽 끝은 누군가의 손에 있어요
function strand(P, b = 1, w0 = .020) { const deep = mix(.26, .95, G.turn);
  const L = H(), f = ez(1 - G.one), asp = w / h, o1 = scene.at(.5 - .085 / asp, 1, 8), o2 = scene.at(.5 + .085 / asp, 0, 8), M = (A, B) => A.map((v, i) => mix(v, B[i], f));
  for (let i = 0; i < P.length - 1; i++) { const a = i ? P[i] : M(o1, P[0]), c = i ? P[i + 1] : M(o2, P[1]); if (i && f < .5) continue; L.tie(a, c, PINK, (i ? (f - .5) * 2 * deep : 1) * 1.5 * b, w0 * L.wide ** .5, L.breath * .02 * f, 0); if (f > .3) for (const d of [-1, 1]) L.tie(a.map((v, k) => v + (k === 1 ? .022 * d : 0)), c.map((v, k) => v + (k === 1 ? .022 * d : 0)), mixc(PINK, IVORY, .3), .4 * b * f * (i ? deep : 1), w0 * .6, 0, 0); }
}
const link = (hand) => { const P = [[KNOB[0], KNOB[1], KNOB[2]], [BELL[0], BELL[1] + .02, BELL[2]]]; return hand ? [hand, ...P] : P; }; // 손잡이에서 오르간 뒤의 작은 종까지
// 손잡이: 실로 감은 작은 매듭
function knob(v) { const L = H(); if (v < .01) return; const K = hand(); for (let i = 0; i < 9; i++) { const u = i / 8 * 2 - 1, r = .12 * Math.sqrt(1 - u * u * .75); L.tie([K[0] - r, K[1] + u * .11, K[2]], [K[0] + r, K[1] + u * .11, K[2]], mixc(GOLD, IVORY, .5 - u * .5), .8 * v, .024 * L.wide ** .5, 0, .8); } for (let i = 0; i < 6; i++) L.tie([KNOB[0] - .16, KNOB[1] + .05 * (i - 2.5), KNOB[2] - .02], [KNOB[0] + .16, KNOB[1] + .05 * (i - 2.5), KNOB[2] - .02], GOLD, .35 * v, .015, 0, .6); }
const hand = () => { const k = G.kn || [0, 0]; return [KNOB[0] + k[0], KNOB[1] - .22 + k[1], KNOB[2] + .25]; };

// ---- 끝: 반대쪽 끝에 있던 사람과, 그 사람의 삯을 낸 교회의 금빛 실
const endLabels = () => { const L = H(), m = L.at; return [{ P: [.4, 5.25, 0], t: '오르간의 관' }, { P: [BX[1] - 1.1, .78, -5.0], t: '풀무', y: 30 }, { P: [m[0], m[1] + 2.0, m[2]], t: '풀무꾼', y: -44, on: 1 }]; };
const chest = () => { const m = H().at; return [m[0] + .1, m[1] + 1.15, m[2]]; };
const gold = (x) => { const L = H(), P = chest(), a = scene.at(port() ? 1.04 : 1.03, .03, 9); for (let j = -2; j <= 2; j++) L.tie([a[0], a[1] + j * .10, a[2]], [P[0] + j * .02, P[1] + j * .03, P[2]], GILT, (j ? .7 : 1.5) * x.g * (1 - G.one), j ? .012 : .020, 0, -.2); };
const CR = '실로 상상한 장면이에요. 풀무가 움직이는 빠르기도 이 화면이 정했어요.';
const END = [
  { id: 'turn', turn: true, aria: '오르간 돌려 보기', enter: (x) => { G.turn = 0; G.turnT = 0; x.b0 = G.home; camTo('front', G.way === 'a' ? 5 : 3); want({ org: 1, bel: 0, man: 0, bell: 0 }); if (G.way === 'a') text(T2('앞으로 나와 보니<br>오르간만 보여요.', '멜로디가 지나간 자리에 물결치는 처마가 생겼어요. 음이 높으면 솟고, 낮으면 내려와요.')); else text(T2('이 바람은<br>누가 보내 줄까요?', '손잡이의 실은 오르간 뒤로 이어져 있어요.')); x.d = G.way === 'a' ? 5.2 : 3; man.begin(); after(G.way === 'a' ? 3.2 : 1.6, () => { if (G.way !== 'a') H().gone.fill(false); T.start(0, { loop: true }); }); after(x.d, () => { x.ok = true; }); },
    tick: (x) => { if (x.ok && !x.out) { G.tip = G.turnT < .1 ? '옆으로 당겨 뒤를 보세요' : ''; G.btn = '뒤쪽 보기'; } const t = G.turn; want({ bel: sm(.12, .5, t), man: sm(.3, .65, t), bell: sm(.12, .5, t) }); if (!G.cam) G.home = 'turn'; if (G.turnT >= .98 && t > .94 && !x.out) { x.out = true; next(); } },
    pink: () => G.home === 'turn' ? link(hand()) : link(hand()), knob: true },
  { id: 'end', btn: '이어서', say: T2('반대쪽 끝에는<br>바람을 넣는 사람이 있었어요.', '이런 사람을 풀무꾼이라고 해요. 풀무꾼이 막대를 밟아 풀무를 채우고, 연주자는 작은 종을 울려 풀무꾼을 불렀어요.'), enter: () => { G.home = 'side'; G.turnT = G.turn = 1; want({ org: 1, bel: 1, man: 1, bell: 1 }); man.begin(); if (!T.go) T.start(0, { loop: true }); }, tick: () => { labels = endLabels(); }, pink: () => link(hand()), knob: true, click: () => next() },
  { id: 'gold', btn: '마치기', say: T2('금빛 실은 풀무꾼에게<br>삯을 준 교회예요.', '1705년 독일 베르벤에서는 교회 금고에서 풀무꾼에게 4탈러 3그로셴을 주었어요. 도시가 삯을 준 곳도 있어요.', CR), enter: (x) => { x.g = calm ? 1 : 0; camTo('near', 3.4); }, tick: (x, dt) => { x.g += (1 - x.g) * (1 - Math.exp(-dt * 2.2)); gold(x); labels = [endLabels()[2]]; }, pink: () => link(hand()), knob: true, click: () => next() },
  { id: 'out', enter: () => { text(''); G.oneT = 1; T.stop(); man.reset(); want({ org: 0, bel: 0, man: 0, bell: 0 }); after(calm ? .6 : 2.6, () => start(G.way, true)); }, pink: () => link(hand()) }];

// ---- 시안 가: 내가 풀무꾼
const bar = (i) => [tread(i, W.v[i]), far(i, W.v[i])].map((p) => [p[0], p[1] + .07, p[2]]);
const A = [
  { id: 'call', lever: 1, aria: '막대 누르기', say: T2('작은 종이 울려요.', '오르간 앞의 연주자가 바람을 보내 달라고 풀무꾼을 부르는 소리예요.'), enter: (x) => { G.oneT = 0; G.cam = null; G.home = 'back'; scene.E = EY('back'); want({ org: .55, bel: 1, bell: 1, man: 0 }); x.t = -.7; },
    tick: (x, dt) => { x.t += dt; if (x.t > (x.n ? 4.2 : 0) && W.v[0] < .05 && !W.press[0]) { x.t = 0; x.n = 1; H().ring = 1; N.bell(0); } const pr = W.press[0] || W.auto[0]; G.tip = pr ? (W.v[0] > .97 && !W.auto[0] ? '이제 손을 떼세요' : '') : W.v[0] > .05 ? '' : '막대를 누르세요'; G.btn = pr || W.v[0] > .05 ? '' : '막대 누르기'; }, on: (x, e) => { if (e === 'free' && W.v[0] > .3) next(); }, pink: () => bar(0) },
  { id: 'one', lever: 0, say: T2('윗판이 내려오며<br>바람을 밀어 보내요.', '바람이 닿은 관의 실은 팽팽해지고, 멜로디가 울려요.'), enter: () => { want({ org: 1 }); T.start(0); }, tick: (x) => { if (T.cut && !x.c) { x.c = performance.now(); T.cut = false; T.stop(); text(T2('바람이 다하자<br>소리도 끊겼어요.', '다시 막대를 누르는 동안에는 바람이 나오지 않아요. 그래서 풀무는 적어도 두 개가 있어야 했어요.')); after(4.6, next); G.btn = ''; } }, pink: () => bar(0) },
  { id: 'keep', lever: 2, aria: '두 막대를 번갈아 누르기', say: T2('두 막대를 번갈아 눌러<br>멜로디를 끝까지 이어 보세요.', '한쪽이 내려오는 동안 다른 쪽을 채우면 돼요.'), enter: (x) => { H().gone.fill(false); T.cut = false; T.start(0); x.f = 0; },
    tick: (x) => { const n = W.next, o = 1 - n, busy = W.press[0] || W.press[1] || W.auto[0] || W.auto[1], low = W.v[n] < .25 && (W.press[o] || W.v[o] < .55); if (!x.end) { G.tip = !busy && W.v[n] < .3 && W.v[o] < .6 ? (n ? '오른쪽을 누르세요' : '왼쪽을 누르세요') : [0, 1].some((i) => W.press[i] && W.v[i] > .985 && W.v[1 - i] < .3) ? '손을 떼세요' : ''; G.btn = low || !busy ? '빈 쪽 누르기' : ''; x.side = n; }
      if (T.cut) { T.cut = false; x.f++; text(T2('바람이 끊겼어요.', '막대를 누르면 멈춘 음부터 이어져요.')); x.w = true; } if (x.w && W.p > .8 && song >= 0) { x.w = false; text(T2('두 막대를 번갈아 눌러<br>멜로디를 끝까지 이어 보세요.', '한쪽이 내려오는 동안 다른 쪽을 채우면 돼요.')); } },
    done: (x) => { x.end = true; G.tip = ''; G.btn = ''; text(T2('바람을 끝까지 이었어요.', '바흐의 푸가 사단조는 이 멜로디로 시작해요.')); after(2.6, next); }, pink: (x) => bar(x.side || 0) }];

// ---- 시안 나: 내가 연주자
const B = [
  { id: 'mute', pipes: 1, aria: '관 누르기', say: T2('관을 하나 눌러 보세요.'), enter: (x) => { G.oneT = 0; G.cam = null; G.home = 'close'; scene.E = EY('close'); want({ org: 1, bel: 0, man: 0, bell: 0 }); x.k = 2; G.kn = [0, 0]; }, tick: (x) => { G.tip = x.n ? '' : '여기를 누르세요'; G.btn = x.n ? '' : '관 누르기'; }, press: (x) => { N.thud(.5, 150); if (x.n) return; x.n = 1; text(T2('소리가 나지 않아요.', '오르간은 관에 바람이 들어와야 소리를 내요.')); after(2.6, next); }, target: (x) => x.n ? -1 : 2, pink: () => link(hand()), knob: true },
  { id: 'pull', knob: true, pull: true, aria: '손잡이 당기기', say: T2('손잡이를 당겨<br>작은 종을 울려 보세요.', '바람을 보내 달라고 부르는 종이에요.'), tick: (x) => { G.tip = x.n ? '' : '아래로 당기세요'; G.btn = x.n ? '' : '손잡이 당기기'; }, rang: (x) => { if (x.n) return; x.n = 1; text(T2('오르간 뒤에서<br>누군가 바람을 보내 줘요.')); after(.9, () => { W.auto[0] = 1; }); after(2.7, next); }, pink: () => link(hand()) },
  { id: 'play', pipes: 2, knob: true, aria: '빛나는 관을 차례로 누르기', say: T2('빛나는 관을<br>차례로 눌러 보세요.', '누르고 있는 동안 소리가 이어져요. 바흐의 푸가 사단조가 시작되는 열한 음이에요.'), enter: (x) => { x.i = 0; },
    target: (x) => x.out || x.i >= HEAD ? -1 : SCALE.indexOf(NOTES[x.i].m), press: (x, k) => { if (W.p < .3) { N.thud(.5, 150); return; } if (x.i < HEAD && SCALE[k] === NOTES[x.i].m) { H().gone[x.i] = true; x.i++; if (x.i === 6 && !x.two) W.v[0] = W.v[1] = 0, W.v[0] = .13; if (x.i >= HEAD) { G.tip = ''; G.btn = ''; x.fin = true; } } }, up: (x) => { if (x.fin && !x.gone) { x.gone = true; text(T2('바흐의 푸가가 시작되는<br>열한 음을 연주했어요.')); after(1.6, next); } },
    tick: (x) => { if (!x.fin && !x.out && W.p < .22) { x.out = true; text(T2('바람이 다하자<br>소리도 끊겼어요.', '종을 다시 울려 바람을 불러 보세요.')); } if (x.out && x.ok && W.p > .8) { x.out = false; x.ok = false; x.two = true; text(T2('바람이 다시 와요.', '남은 음을 이어서 눌러 보세요.')); } G.tip = x.fin ? '' : x.out ? (x.ok ? '' : '아래로 당기세요') : x.i < 1 ? '여기를 꾹 누르세요' : ''; G.btn = x.fin || x.ok ? '' : x.out ? '손잡이 당기기' : '빛나는 관 누르기'; }, get pull() { return !!G.x.out; }, rang: (x) => { if (!x.out || x.ok) return; x.ok = true; after(.8, () => man.begin()); }, pink: () => link(hand()) }];

const ways = () => { for (const b of document.querySelectorAll('#ways button')) b.setAttribute('aria-pressed', b.dataset.way === G.way); };
function start(way, idle) {
  G.way = way; G.run++; stopAll(); held.clear(); G.kn = [0, 0]; G.drag = null; const L = H(), f = scene.fade; L.reset(); Object.assign(G, { cam: null, one: 1, oneT: 1, turn: 0, turnT: 0 }); body.classList.remove('pull'); scene.fade = idle ? 1 : f; steps = way === 'a' ? [...A, ...END] : [...B, ...END]; ways(); G.home = way === 'a' ? 'back' : 'close'; scene.E = EY(G.home);
  if (idle) { G.i = -1; G.x = {}; labels = []; text(T2(way === 'a' ? '바람을 넣는 사람' : '바람을 넣는 사람', way === 'a' ? '바흐의 푸가 사단조에 바람을 넣어 봐요.' : '바흐의 푸가 사단조를 오르간으로 연주해 봐요.', '소리를 켜고 시작해 주세요.')); G.btn = '시작하기'; again.hidden = true; G.tip = ''; poke(4); return; } go(0);
}

// ---- 손: 막대는 누르고 있으면 내려가고 떼면 올라와요. 두 손가락으로 두 막대를 따로 눌러도 돼요
const held = new Map(); // 손가락이나 자판 → 막대
const travel = (i) => Math.max(40, px(tread(i, 1))[1] - px(tread(i, 0))[1]);
function leverDown(id, i, y) { const o = now(); if (!o.lever || o.lever === 1 && i !== 0) return false; for (const v of held.values()) if (v.i === i) return false; held.set(id, { i, y, ly: y, t: performance.now(), v: W.v[i] }); W.auto[i] = 0; W.want[i] = W.v[i]; body.classList.add('pull'); N.thud(.3, 120); poke(3); return true; }
function leverUp(id) { const K = held.get(id); if (!K) return; held.delete(id); W.want[K.i] = null; if (performance.now() - K.t < 260 && Math.abs(K.ly - K.y) < 14) W.tap(K.i); if (!held.size) body.classList.remove('pull'); poke(3); }
const leverHold = () => { for (const K of held.values()) { const t = (performance.now() - K.t) / 1000; W.want[K.i] = cl(Math.max(K.v + (K.ly - K.y) / travel(K.i), K.v + Math.max(0, t - .10) / .55)); } };
const levelTap = (i) => { const o = now(); if (!o.lever || W.press[i] || W.auto[i]) return; W.tap(o.lever === 1 ? 0 : i); N.thud(.3, 120); poke(3); };
const nearLever = (x) => now().lever === 1 ? 0 : x < (px(tread(0, .5))[0] + px(tread(1, .5))[0]) / 2 ? 0 : 1;
// 관: 누르는 동안 울려요. 미끄러지면 옆 관으로 옮겨 가요
const nearPipe = (x, y) => { let b = -1, d = 1e9; for (let k = 0; k < 7; k++) { const p = px([PIPES[k].x, PIPES[k].y + 1, PIPES[k].z]), e = Math.abs(p[0] - x); if (e < d) { d = e; b = k; } } const top = px([0, 5.6, 0])[1], low = px([0, .75, .3])[1]; return d < Math.max(30, gapX() * .62) && y > top - 20 && y < low + 26 ? b : -1; }, gapX = () => Math.abs(px([.57, 3, .26])[0] - px([0, 3, .26])[0]);
function keyDown(id, k) { const o = now(); if (!o.pipes || k < 0) return; const had = keys.get(id); if (had) { if (had.k === k) return; O.close(had.n); } keys.set(id, { k, t: performance.now(), n: O.open(SCALE[k]) }); if (o.press) o.press(G.x, k); poke(3); }
function keyUp(id) { const K = keys.get(id); if (!K) return; const el = performance.now() - K.t; if (el < 240) { setTimeout(() => { if (keys.get(id) === K) { O.close(K.n); keys.delete(id); fin(); } }, 240 - el); return; } O.close(K.n); keys.delete(id); fin(); } const fin = () => { const o = now(); if (o.up) o.up(G.x); poke(3); };
// 손잡이 당기기와 오르간 돌리기
const isPull = () => { const o = now(); return !!o.pull; }, kpx = () => { const k = px([KNOB[0], KNOB[1] - .22, KNOB[2] + .25]); return k; }, unit = () => Math.abs(px([KNOB[0], KNOB[1] - 1, KNOB[2]])[1] - px(KNOB)[1]) || 60;
function ringIt() { if (G.x.lock) return; G.x.lock = true; H().ring = 1; N.bell(1); if (now().rang) now().rang(G.x); setTimeout(() => { G.x.lock = false; }, 700); poke(3); }
const autoPull = () => { G.pullA = performance.now(); poke(2); };
hit.addEventListener('pointerdown', (e) => { if (e.button || G.i < 0) return; try { hit.setPointerCapture(e.pointerId); } catch (_) { /* */ } if (S.ctx && !S.on) S.unlock(); const o = now(), x = e.clientX, y = e.clientY; if (o.lever) { leverDown(e.pointerId, nearLever(x), y); return; } if (isPull()) { const k = kpx(); if (o.pipes && Math.hypot(k[0] - x, k[1] - y) > 90) { keyDown(e.pointerId, nearPipe(x, y)); return; } G.drag = { id: e.pointerId, k: 'pull', x, y, lx: x, ly: y, t: performance.now() }; body.classList.add('pull'); return; } if (o.pipes) { keyDown(e.pointerId, nearPipe(x, y)); return; } if (o.turn && G.x.ok) { G.drag = { id: e.pointerId, k: 'turn', x, y, lx: x, ly: y, t: performance.now(), v: G.turnT }; body.classList.add('pull'); poke(3); } });
hit.addEventListener('pointermove', (e) => { const x = e.clientX, y = e.clientY, K = held.get(e.pointerId), D = G.drag; if (K) { K.ly = y; poke(); return; } if (keys.has(e.pointerId)) { const k = nearPipe(x, y); if (k >= 0) keyDown(e.pointerId, k); return; } if (D && D.id === e.pointerId) { D.lx = x; D.ly = y; if (D.k === 'pull') { const u = unit(), d = Math.hypot(x - D.x, y - D.y) / u, s = Math.min(1, .75 / Math.max(.01, d)); G.kn = [(x - D.x) / u * s, -(y - D.y) / u * s]; if (d > .42 && !D.r) { D.r = true; ringIt(); } } else { const d = (x - D.x) / Math.min(w * .5, 520); G.turnT = cl(D.v + Math.abs(d)); } poke(); } });
const pup = (e, cancel) => { leverUp(e.pointerId); keyUp(e.pointerId); const D = G.drag; if (D && D.id === e.pointerId) { G.drag = null; body.classList.remove('pull'); const tap = !cancel && performance.now() - D.t < 300 && Math.hypot(D.lx - D.x, D.ly - D.y) < 14; if (D.k === 'pull') { if (tap && !D.r) autoPull(); } else if (tap || G.turnT > .32) G.turnT = 1; else G.turnT = 0; poke(3); } };
hit.addEventListener('pointerup', (e) => pup(e)); hit.addEventListener('pointercancel', (e) => pup(e, true)); hit.addEventListener('contextmenu', (e) => e.preventDefault());
const fresh = () => performance.now() - G.t0 < 600; // 단계가 막 바뀌었을 때 두 번 눌린 것은 받지 않아요
const begin = async () => { if (G.wait) return; G.wait = true; act.textContent = '소리 받는 중'; await Promise.race([wake(), new Promise((r) => setTimeout(r, 9000))]); G.wait = false; start(G.way); };
// 단추와 스페이스가 하는 일. 관은 누르고 있는 동안 울려야 해서 down과 up을 따로 받아요
function tapDown(id) { const o = now(); if (G.i < 0) { begin(); return; } if (S.ctx && !S.on) S.unlock(); if (o.click) { if (G.btn && !fresh()) o.click(G.x); return; } if (o.lever) { levelTap(o.lever === 1 ? 0 : W.next); return; } if (isPull()) { if (G.btn) autoPull(); return; } if (o.pipes) { const k = o.target ? o.target(G.x) : -1; if (k >= 0) keyDown(id, k); return; } if (o.turn && G.x.ok) { G.turnT = 1; poke(4); } }
let eat = 0; act.addEventListener('pointerdown', (e) => { if (e.button || G.i < 0 || !now().pipes || isPull()) return; eat = performance.now(); tapDown('btn'); }); addEventListener('pointerup', () => keyUp('btn')); addEventListener('pointercancel', () => keyUp('btn')); act.addEventListener('contextmenu', (e) => e.preventDefault());
act.addEventListener('click', () => { if (performance.now() - eat < 3000 && eat) { eat = 0; return; } tapDown('clk'); setTimeout(() => keyUp('clk'), 420); });
const KEY = new Set(); const onKey = (e, d) => { const f = e.target.closest && e.target.closest('button'); if (f && !(f === act && now().pipes)) return; const k = e.key, o = now(); if (![' ', 'Enter', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(k) && !(o.pipes && k >= '1' && k <= '7')) return; e.preventDefault(); if (e.repeat) return; const id = 'k' + k; if (!d) { KEY.delete(id); leverUp(id); keyUp(id); return; } if (KEY.has(id)) return; KEY.add(id); if (o.lever && (k === 'ArrowLeft' || k === 'ArrowRight') && G.i >= 0) { leverDown(id, k === 'ArrowLeft' || o.lever === 1 ? 0 : 1, 0); return; } if (o.pipes && k >= '1' && k <= '7') { keyDown(id, +k - 1); return; } tapDown(id); };
addEventListener('keydown', (e) => onKey(e, true)); addEventListener('keyup', (e) => onKey(e, false)); addEventListener('blur', () => { KEY.clear(); for (const id of [...held.keys()]) leverUp(id); for (const id of [...keys.keys()]) keyUp(id); });
$('#snd').addEventListener('click', (e) => { muted = !muted; S.mute(muted); e.currentTarget.textContent = muted ? '소리 켜기' : '소리 끄기'; e.currentTarget.setAttribute('aria-pressed', muted); }); again.addEventListener('click', () => start(G.way)); for (const b of document.querySelectorAll('#ways button')) b.addEventListener('click', () => { if (!G.wait) { start(b.dataset.way, true); return; } G.way = b.dataset.way; ways(); });
addEventListener('resize', () => { const p = port(); size(); if (p !== port()) { G.cam = null; } scene.E = EY(G.home); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { for (const id of [...held.keys()]) leverUp(id); for (const id of [...keys.keys()]) keyUp(id); if (T.run) T.cancel(); S.ctx && S.ctx.suspend(); } else { S.ctx && S.ctx.resume(); cancelAnimationFrame(raf); raf = 0; last = performance.now(); poke(1); } });
function size() { w = innerWidth; h = innerHeight; cv.width = Math.round(w * q); cv.height = Math.round(h * q); poke(.4); }

// ---- 매 장
function frame(ts) {
  raf = 0; const gap = ts - last, dt = Math.min(.05, gap / 1000 || .016); last = ts; time += dt; scene.t = time; const L = H(), o0 = now(); L.t = calm ? 0 : time; L.free.length = 0; if (G.i >= 0) poke(1);
  G.turn += (G.turnT - G.turn) * (1 - Math.exp(-dt * (calm ? 30 : G.drag ? 9 : 2.4))); if (G.cam) { G.cam.t = Math.min(1, G.cam.t + dt / G.cam.d); scene.E = mixE(G.cam.a, EY(G.home), ez(G.cam.t)); if (G.cam.t >= 1) G.cam = null; } else if (G.i >= 0) scene.E = EY(G.home);
  scene.look(cv.width, cv.height, calm); G.one += (G.oneT - G.one) * (1 - Math.exp(-dt * (calm ? 20 : 2.4))); if (Math.abs(G.oneT - G.one) > .002) poke();
  leverHold(); if (G.pullA) { const t = (performance.now() - G.pullA) / 1000; G.kn = [0, -.6 * Math.sin(PI * cl(t / .7))]; if (t > .28 && !G.pullR) { G.pullR = true; ringIt(); } if (t > .7) { G.pullA = 0; G.pullR = false; G.kn = [0, 0]; } } else if (!G.drag || G.drag.k !== 'pull') G.kn = (G.kn || [0, 0]).map((v) => v * Math.exp(-dt * 9));
  world(dt); const at0 = G.i; if (o0.tick) o0.tick(G.x, dt); if (G.i !== at0 && now().tick) { L.free.length = 0; now().tick(G.x, 0); }
  L.step(dt, calm); const o = now(), S0 = o.pink ? o.pink(G.x) : [[0, 0, 0], [0, 1, 0]]; strand(G.i < 0 ? [[0, 0, 0], [0, 1, 0]] : S0); G.ko = (G.ko || 0) + ((o.knob && (o.id !== 'turn' || true) ? 1 : 0) - (G.ko || 0)) * (1 - Math.exp(-dt * 5)); knob(G.ko * L.dim.org * (1 - G.one));
  scene.fade += (1 - scene.fade) * (1 - Math.exp(-dt * 4)); if (scene.fade < .99) poke(); const br = calm ? .5 : .5 + .5 * Math.sin(time * 3.2), kn = scene.knots = []; let tp = null; const f = 1 - G.one, dot = (P, r, a, c) => { const s = scene.spot(P); kn.push([s[0], s[1], r, a * f, c]); return [s[0] * w, s[1] * h]; };
  if (G.i >= 0 && o.lever) { const list = o.lever === 1 ? [0] : [0, 1], hint = o.lever === 1 ? 0 : W.next; for (const i of list) { const t = tread(i, W.v[i]), P = [t[0], t[1] + .07, t[2]], me = i === hint && !W.press[i], s = dot(P, me ? 44 + 7 * br : 32, W.press[i] ? .75 : me ? 1 : .45, [1, .74, .72]); if (i === hint || !tp) tp = s; const D = [...held.values()].find((K) => K.i === i); if (D && W.v[i] > .97) tp = s; } }
  else if (G.i >= 0 && isPull()) tp = dot(hand(), 46 + 7 * br, 1, [1, .74, .72]); else if (G.i >= 0 && o.pipes && o.target) { const k = o.target(G.x); if (k >= 0) { const P = PIPES[k]; tp = dot([P.x, P.y + .52, P.z + P.r], 40 + 7 * br, [...keys.values()].some((a) => a.k === k) ? .6 : 1, [1, .74, .72]); L.on[k] = Math.max(L.on[k], .16 + .14 * br); } } else if (G.i >= 0 && o.turn && G.x.ok) tp = dot(hand(), 46 + 7 * br, 1 - G.turn, [1, .74, .72]);
  L.fill(); scene.draw(cv.width, cv.height, q);
  if (tipEl.textContent !== G.tip && G.tip) tipEl.textContent = G.tip; tipEl.style.opacity = G.tip && tp ? 1 : 0; if (G.tip && tp) { const tw = tipEl.offsetWidth, th = tipEl.offsetHeight, side = !port() && (isPull() || o.turn), ty = side ? tp[1] - th / 2 : tp[1] + (o.lever ? -30 - th : isPull() || o.turn ? 30 : 34), tx = side ? tp[0] - tw - 34 : tp[0] - tw / 2; tipEl.style.transform = `translate(${cl(tx, 12, w - tw - 12).toFixed(1)}px,${cl(ty, 60, h - 40).toFixed(1)}px)`; } aria();
  lbs.forEach((el, i) => { const l = labels[i]; el.style.opacity = l ? (l.a == null ? 1 : l.a) * (1 - G.one) : 0; if (!l) return; if (el.textContent !== l.t) el.textContent = l.t; el.classList.toggle('on', !!l.on); const a = px(l.P); el.style.transform = `translate(${cl(a[0] + (l.x || 0) - el.offsetWidth / 2, 8, w - 8 - el.offsetWidth).toFixed(1)}px,${Math.max(58, a[1] + (l.y || 0) - el.offsetHeight / 2).toFixed(1)}px)`; });
  if (!G.wait) { act.hidden = !G.btn; if (G.btn && act.textContent !== G.btn) act.textContent = G.btn; }
  if (gap < 200 && ts < live) { slow.push(gap); if (slow.length > 26) { const m = slow.sort((a, b) => a - b)[13]; slow = []; if (m > 34) { if (q > 1) q = Math.max(1, q * .72); else if (L.lite < 2) { const s = new Scene(gl, L.lite + 1, NOTES); s.H.copy(L); s.E = scene.E; s.fade = scene.fade; s.t = scene.t; scene = s; scene.look(cv.width, cv.height, calm); } else if (q > .7) q *= .82; cv.width = Math.round(w * q); cv.height = Math.round(h * q); } } } else slow = [];
  if (G.log) G.log({ id: now().id, p: W.p, v: [...W.v], song, i: T.i }); if (ts < live && !raf) raf = requestAnimationFrame(frame);
}
function boot() { try { gl = cv.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) throw 0; scene = new Scene(gl, weak, NOTES); } catch (e) { text(T2('이 기기에서는 시안을 그릴 수 없어요.')); act.hidden = true; return; } size(); start(Q.get('way') === 'b' ? 'b' : 'a', true); S.warm('o8', 'o4'); }
window.lab = { get steps() { return steps; }, G, S, W, T, O, N, man, keys, px, go, get H() { return H(); }, get scene() { return scene; }, get q() { return q; }, get n() { return H().W.n; }, get id() { return now().id || ''; }, get song() { return song; }, tread: (i, v) => px(tread(i, v ?? W.v[i])), pipe: (k) => px([PIPES[k].x, PIPES[k].y + 1, PIPES[k].z]), knob: () => px(hand()) };
boot();
