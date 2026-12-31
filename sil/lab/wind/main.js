// 바람을 넣는 사람. 내가 연주자가 되어 종을 울려 바람을 부르고 관을 눌러 연주한 뒤, 오르간을 돌려 반대쪽 끝의 풀무꾼을 만나요.
// 2026-12-30 선생님이 두 손짓 시안 가운데 이쪽을 고르셨어요. 풀무꾼이 되어 보는 시안은 커밋 e8769d1에 남아 있어요.
import { cl, mix, ez, sm } from './gl.js'; import { Scene, mixE } from './scene.js'; import { PINK, GILT, IVORY, GOLD, mixc, SCALE, KNOB, BELL, BX, PIPES } from './world.js';
import { Sound } from './sound.js'; import { NOTES, BPM, HEAD } from './score.js'; import { Wind, Organ, Tune, Noises, Treader } from './wind.js';
const $ = (s) => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cv = $('#cv'), hit = $('#hit'), say = $('#say'), tipEl = $('#tip'), act = $('#act'), again = $('#again'), lbs = [...document.querySelectorAll('#lb span')], body = document.body, BASE = window.SIL_BASE || './', Q = new URLSearchParams(location.search), PI = Math.PI;

// ---- 소리
const S = new Sound(BASE); S.ext = window.SIL_EXT; S.from = { o8: window.SIL_BASE ? 'a/' : '../../../baroque/a/', o4: window.SIL_BASE ? 'a/' : '../../../baroque/a/' }; let muted = false;
const O = new Organ(S), T = new Tune(O, NOTES, BPM), W = new Wind(), N = new Noises(S), man = new Treader(W);
async function wake() { try { await S.unlock(); if (S.ctx) { O.bus(); await Promise.all([S.bank('o8'), S.bank('o4').catch(() => {})]); } } catch (e) { /* 소리 없이도 가요 */ } }

// ---- 화면
let gl, scene, q = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight, raf = 0, last = 0, live = 0, slow = [], time = 0, labels = []; const H = () => scene.H, port = () => w / h < .95;
const weak = Q.has('light') ? +Q.get('light') : Q.has('lite') || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3 ? 1 : 0;
const G = { i: -1, x: {}, tip: '', btn: '', run: 0, one: 1, oneT: 1, home: 'close', turn: 0, turnT: 0, gg: 0, ge: 0 }; let steps = [];
const poke = (sec = .3) => { if (!scene) return; live = Math.max(live, performance.now() + sec * 1000); if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };
function text(html) { if (say.dataset.t === (html || '')) return; say.dataset.t = html || ''; say.classList.add('off'); clearTimeout(text.t); text.t = setTimeout(() => { say.innerHTML = html || ''; say.classList.remove('off'); }, say.innerHTML && !calm ? 260 : 0); }
const T2 = (b, s, w2) => `<p class="b">${b}</p>` + (s ? `<p class="s">${s}</p>` : '') + (w2 ? `<p class="w">${w2}</p>` : '');
const px = (P) => { const s = scene.spot(P); return [s[0] * w, s[1] * h]; };
const BG = [.0052, .0036, .0028], EYES = {
  wide: { front: { a: .12, e: .02, at: [0, 5.75, 0], ht: 12.3, wd: 14.6, sh: [.26, 0], bg: BG }, close: { a: .07, e: .03, at: [.12, 3.05, 0], ht: 7.3, wd: 9.6, sh: [.27, .02], bg: BG }, side: { a: 1.98, e: .13, at: [0, 3.15, -4.6], ht: 9.4, wd: 14.2, sh: [.20, .02], bg: BG }, near: { a: 1.98, e: .10, at: [0, 1.62, -7.0], ht: 5.1, wd: 8.1, sh: [.25, .24], bg: BG } },
  tall: { front: { a: .12, e: .02, at: [0, 5.3, 0], ht: 19.5, wd: 10.2, sh: [0, .26], bg: BG }, close: { a: .05, e: .03, at: [.22, 2.9, 0], ht: 9.0, wd: 5.0, sh: [0, .18], bg: BG }, side: { a: 1.98, e: .16, at: [0, 3.6, -4.2], ht: 18, wd: 11.4, sh: [0, .30], bg: BG }, near: { a: 1.98, e: .12, at: [0, 1.75, -7.1], ht: 7.6, wd: 4.7, sh: [0, .36], bg: BG } } };
EYES.low = { ...EYES.wide, close: { ...EYES.wide.close, ht: 5.6, wd: 8.4, at: [.12, 2.3, 0], sh: [.20, .02] }, side: { ...EYES.wide.side, sh: [.21, .09] }, near: { ...EYES.wide.near, a: 2.38, at: [0, 1.62, -7.7], ht: 4.6, sh: [.48, .14] } };
const EY = (id) => { const E = EYES[port() ? 'tall' : h < 520 ? 'low' : 'wide']; return id === 'turn' ? mixE(E.front, E.side, ez(G.turn)) : E[id]; };
function camTo(id, sec) { G.home = id; const E = EY(id); if (calm) { scene.E = E; scene.fade = 0; G.cam = null; } else G.cam = { a: scene.E, t: 0, d: sec }; }
const now = () => steps[G.i] || {}, want = (o) => Object.assign(H().want, o);
function go(i) { G.i = i; G.t0 = performance.now(); G.x = {}; const o = now(); G.tip = ''; labels = []; G.btn = o.btn || ''; if (o.say) text(o.say + (i === 0 && G.quiet && !S.ready('o8') ? '<p class="w">소리를 받지 못했어요. 화면만으로 이어 갈게요.</p>' : '')); if (o.enter) o.enter(G.x); aria(); again.hidden = i < 1; poke(12); }
const next = () => go(G.i + 1), after = (sec, f) => { const i = G.i, run = G.run; setTimeout(() => { if (G.i === i && G.run === run) f(); }, sec * 1000); };
const live2 = $('#tl'), aria = () => { const o = now(), t = G.i < 0 ? '시작하기' : (G.tip || (G.btn === '이어서' ? G.btn : o.aria) || '이어서') + (o.pull ? '. 스페이스를 누르면 손잡이를 당겨요' : o.pipes ? '. 스페이스를 누르고 있으면 다음 음이 울려요' : o.turn ? '. 스페이스를 눌러도 돼요' : ''); if (hit.getAttribute('aria-label') !== t) hit.setAttribute('aria-label', t); if (live2.textContent !== G.tip) live2.textContent = G.tip; };

// ---- 바람과 멜로디를 세계에 옮겨요
const TR = [0, 0, 0]; let song = -1; const keys = new Map(); // keys: 손가락마다 누르고 있는 관
function world(dt) {
  const L = H(), use = song >= 0 || keys.size > 0; for (const [e, i] of W.step(dt, use)) { if (e === 'land') N.thud(.55, 62); if (e === 'full') N.thud(.75, 88); if (now().on) now().on(G.x, e, i); }
  const up = W.press.some((p, i) => p && W.v[i] < .98 && W.want[i] !== null || W.auto[i]); N.air(up ? .9 : Math.max(W.flow[0], W.flow[1]) * W.p, up ? 1 : 0); O.step(W.p);
  song = T.step(W.p); if (T.again) { T.again = false; } if (song >= 0) L.gone[song] = true; if (T.end && T.go) { T.go = false; if (now().done) now().done(G.x); }
  L.p = W.p; L.v[0] = W.v[0]; L.v[1] = W.v[1]; L.flow[0] = W.flow[0]; L.flow[1] = W.flow[1]; L.on.fill(0); const lit = (m, v) => { const k = SCALE.indexOf(m); if (k >= 0) L.on[k] = Math.max(L.on[k], v); }; if (song >= 0) lit(NOTES[song].m, 1); for (const k of keys.values()) lit(SCALE[k.k], W.p > .2 ? 1 : .12); L.breath = song >= 0 || keys.size && W.p > .2 ? 1 : 0;
  // 풀무꾼: 두 발은 늘 두 막대 위에 있고, 한 발씩 번갈아 밟아요. at[3]은 무릎을 굽힌 정도, at[5]는 몸이 실린 쪽
  const [i, , x] = man.step(dt), e = ez(x), at = L.at, sd = i ? -1 : 1, k = 1 - Math.exp(-dt * 9); at[3] += (mix(1 - W.v[i], 1 - W.v[1 - i], e) - at[3]) * k; at[5] += (sd * (1 - 2 * e) - at[5]) * k;
}
const stopAll = () => { T.reset(); for (const id of [...keys.keys()]) keyUp(id); O.hush(); song = -1; W.reset(); man.reset(); N.air(0); };

// ---- 앞 장면에서 받은 연지 실 한 가닥. 언제나 한쪽 끝은 내 손, 반대쪽 끝은 누군가의 손에 있어요
function strand(P, b = 1, w0 = .020) {
  const L = H(), f = ez(1 - G.one), asp = w / h, o1 = scene.at(.5 - .085 / asp, 1, 8), o2 = scene.at(.5 + .085 / asp, 0, 8), M = (A, B) => A.map((v, i) => mix(v, B[i], f));
  const line = (a, c, b1) => { L.tie(a, c, PINK, b1 * 1.5 * b, w0 * L.wide ** .5, L.breath * .02 * f, 0); if (f > .3) for (const d of [-1, 1]) L.tie(a.map((v, k) => v + (k === 1 ? .022 * d : 0)), c.map((v, k) => v + (k === 1 ? .022 * d : 0)), mixc(PINK, IVORY, .3), .4 * b * f * b1, w0 * .6, 0, 0); };
  line(M(o1, P[0]), M(o2, P[1]), 1); if (f < .5) return; for (let i = 1; i < P.length - 1; i++) for (let k = 0; k < 6; k++) line(mix3(P[i], P[i + 1], k / 6), mix3(P[i], P[i + 1], (k + 1) / 6), (f - .5) * 2 * mix((1 - (k + .5) / 6) ** 1.3 * .6, .95, G.turn));
}
const link = (hand) => { const P = [[KNOB[0], KNOB[1], KNOB[2]], [BELL[0], BELL[1] + .02, BELL[2]]]; return hand ? [hand, ...P] : P; }; // 손잡이에서 오르간 뒤의 작은 종까지
// 손잡이: 실로 감은 작은 매듭
function knob(v) { const L = H(); if (v < .01) return; const K = hand(); for (let i = 0; i < 9; i++) { const u = i / 8 * 2 - 1, r = .12 * Math.sqrt(1 - u * u * .75); L.tie([K[0] - r, K[1] + u * .11, K[2]], [K[0] + r, K[1] + u * .11, K[2]], mixc(GOLD, IVORY, .5 - u * .5), .8 * v, .024 * L.wide ** .5, 0, .8); } for (let i = 0; i < 6; i++) L.tie([KNOB[0] - .16, KNOB[1] + .05 * (i - 2.5), KNOB[2] - .02], [KNOB[0] + .16, KNOB[1] + .05 * (i - 2.5), KNOB[2] - .02], GOLD, .35 * v, .015, 0, .6); }
const hand = () => { const k = G.kn || [0, 0]; return [KNOB[0] + k[0], KNOB[1] - .22 + k[1], KNOB[2] + .25]; };

// ---- 끝: 반대쪽 끝에 있던 사람과, 그 사람에게 품삯을 준 교회의 금빛 실
const endLabels = () => { const m = scene.Z.head || [0, 2.6, -8]; return [{ P: [-1.9, 6.3, -.2], t: '오르간의 뒷면' }, { P: [BX[0], .78, -4.6], t: '풀무', y: 34 }, { P: m, t: '풀무꾼', y: -30, on: 1 }]; };
const chest = () => scene.Z.chest || [0, 1.9, -8];
// 금빛 실: 다섯 가닥이 사람에게 오고(e 0), 끝에는 한 가닥이 연지 실을 가로지르는 씨실로 남아요(e 1)
function gold() { const g = G.gg; if (g < .01) return; const L = H(), e = ez(G.ge), P = chest(), a = scene.at(port() ? 1.04 : 1.03, .03, 9), A1 = scene.at(1.03, .57, 8), B1 = scene.at(-.03, .60, 8); for (let j = -2; j <= 2; j++) { const v = (j ? .7 * (1 - e) : 1.5) * g; if (v < .01) continue; L.tie(mix3([a[0], a[1] + j * .10, a[2]], A1, e), mix3([P[0] + j * .02, P[1] + j * .03, P[2]], B1, e), GILT, v, j ? .012 : .020, 0, -.2 * (1 - e)); } }
const mix3 = (A, B, t) => A.map((v, i) => mix(v, B[i], t));
const CR = '풀무꾼은 옛 판화처럼 보이게 AI로 새로 그렸어요. 오르간 판화와 한자리에 둔 장면은 상상이에요.';
const END = [
  { id: 'turn', turn: true, aria: '오르간 돌려 보기', enter: (x) => { G.turn = 0; G.turnT = 0; x.b0 = G.home; camTo('front', 3); want({ org: 1, bel: 0, man: 0, bell: 0 }); text(T2('이 바람은<br>누가 보내 줄까요?', '손잡이를 당기면 오르간 뒤에서 작은 종이 울려요.', '오르간은 1724년쯤 독일에서 찍은 판화를 오렸어요.')); x.d = 3; man.begin(); after(1.6, () => { H().gone.fill(false); T.start(0, { loop: true }); }); after(x.d, () => { x.ok = true; }); },
    tick: (x) => { if (x.ok && !x.out) { G.tip = G.turnT < .1 ? '옆으로 당겨 뒤를 보세요' : ''; G.btn = '뒤쪽 보기'; } const t = G.turn; want({ bel: sm(.12, .5, t), man: sm(.3, .65, t), bell: sm(.12, .5, t) }); if (!G.cam) G.home = 'turn'; if (G.turnT >= .98 && t > .94 && !x.out) { x.out = true; next(); } },
    pink: () => G.home === 'turn' ? link(hand()) : link(hand()), knob: true },
  { id: 'end', btn: '이어서', aria: '이어서', enter: () => { text(T2('반대쪽 끝에는<br>바람을 넣는 사람이 있었어요.', '이런 사람을 풀무꾼이라고 해요. 막대를 밟아 커다란 바람 주머니인 풀무를 채우고 있어요.')); G.home = 'side'; G.turnT = G.turn = 1; want({ org: 1, bel: 1, man: 1, bell: 1 }); man.begin(); if (!T.go) T.start(0, { loop: true }); }, tick: () => { labels = endLabels(); }, pink: () => link(hand()), knob: true, click: () => next() },
  { id: 'gold', btn: '마치기', aria: '마치기', say: T2('금빛 실의 반대쪽 끝에는<br>품삯을 준 교회가 있어요.', '1705년 독일 베르벤의 교회는 풀무꾼에게 그때 돈으로 4탈러 3그로셴을 주었어요. 도시가 품삯을 준 곳도 있어요.', CR), enter: () => { G.gg = calm ? 1 : 0; G.ge = 0; camTo('near', 3.4); }, tick: (x, dt) => { G.gg += (1 - G.gg) * (1 - Math.exp(-dt * 2.2)); labels = [endLabels()[2]]; }, pink: () => link(hand()), knob: true, click: () => next() },
  { id: 'out', aria: '두 실이 남아요', enter: () => { text(''); G.oneT = 1; T.stop(); man.reset(); want({ org: 0, bel: 0, man: 0, bell: 0 }); after(calm ? 1.6 : 3.6, () => start(true)); }, tick: (x, dt) => { G.ge = calm ? 1 : Math.min(1, G.ge + dt / 1.8); }, pink: () => link(hand()) }];

// ---- 내가 연주자
const B = [
  { id: 'mute', pipes: 1, aria: '관 누르기', say: T2('관을 하나 눌러 보세요.'), enter: (x) => { G.oneT = 0; G.cam = null; G.home = 'close'; scene.E = EY('close'); want({ org: 1, bel: 0, man: 0, bell: 0 }); x.k = 2; G.kn = [0, 0]; }, tick: (x) => { G.tip = x.n ? '' : '여기를 누르세요'; G.btn = x.n ? '' : '관 누르기'; }, press: (x) => { N.thud(.5, 150); if (x.n) return; x.n = 1; text(T2('소리가 나지 않아요.', '오르간은 관에 바람이 들어와야 소리를 내요.')); after(4.4, next); }, target: (x) => x.n ? -1 : 2, pink: () => link(hand()), knob: true },
  { id: 'pull', knob: true, pull: true, aria: '손잡이 당기기', say: T2('손잡이를 당겨<br>작은 종을 울려 보세요.', '바람을 보내 달라고 부르는 종이에요.'), tick: (x) => { G.tip = x.n ? '' : '아래로 당기세요'; G.btn = x.n ? '' : '손잡이 당기기'; }, rang: (x) => { if (x.n) return; x.n = 1; text(T2('오르간 뒤에서<br>누군가 바람을 보내 줘요.')); after(.9, () => { W.auto[0] = 1; }); after(3.8, next); }, pink: () => link(hand()) },
  { id: 'play', pipes: 2, knob: true, aria: '빛나는 관을 차례로 누르기', say: T2('빛나는 관을<br>차례로 눌러 보세요.', '누르고 있는 동안 소리가 이어져요. 바흐의 〈푸가 사단조〉가 시작되는 열한 음이에요.'), enter: (x) => { x.i = 0; },
    target: (x) => x.out || x.i >= HEAD ? -1 : SCALE.indexOf(NOTES[x.i].m), press: (x, k) => { if (W.p < .3) { N.thud(.5, 150); return; } if (x.i < HEAD && SCALE[k] === NOTES[x.i].m) { H().gone[x.i] = true; x.i++; if (x.i === 6 && !x.two) W.v[0] = W.v[1] = 0, W.v[0] = .13; if (x.i >= HEAD) { G.tip = ''; G.btn = ''; x.fin = true; } } }, up: (x) => { if (x.fin && !x.gone) { x.gone = true; text(T2('바흐의 푸가가 시작되는<br>열한 음을 연주했어요.')); after(3.4, next); } },
    tick: (x) => { if (!x.fin && !x.out && W.p < .22) { x.out = true; text(T2('바람이 다하자<br>소리도 끊겼어요.', '종을 다시 울려 바람을 불러 보세요.')); } if (x.out && x.ok && W.p > .8) { x.out = false; x.ok = false; x.two = true; text(T2('바람이 다시 와요.', '남은 음을 이어서 눌러 보세요.')); } G.tip = x.fin ? '' : x.out ? (x.ok ? '' : '아래로 당기세요') : x.i < 1 ? '여기를 꾹 누르세요' : ''; G.btn = x.fin || x.ok ? '' : x.out ? '손잡이 당기기' : '빛나는 관 누르기'; }, get pull() { return !!G.x.out; }, rang: (x) => { if (!x.out || x.ok) return; x.ok = true; after(.8, () => man.begin()); }, pink: () => link(hand()) }];

function start(idle) { if (!scene) return;
  G.run++; stopAll(); G.kn = [0, 0]; G.drag = null; const L = H(), f = scene.fade; L.reset(); Object.assign(G, { cam: null, one: 1, oneT: 1, turn: 0, turnT: 0, pullA: 0, pullR: false }); if (!idle) G.gg = 0; KEY.clear(); body.classList.remove('pull'); scene.fade = idle ? 1 : f; steps = [...B, ...END]; G.home = 'close'; scene.E = EY(G.home);
  if (idle) { G.i = -1; G.x = {}; labels = []; text(T2('소리 없는 오르간', '바흐의 오르간 곡 〈푸가 사단조〉를 연주해 봐요.', '소리를 켜고 시작해 주세요.')); G.btn = '시작하기'; again.hidden = true; G.tip = ''; poke(4); return; } go(0);
}

// ---- 손
// 관: 누르는 동안 울려요. 미끄러지면 옆 관으로 옮겨 가요
const nearPipe = (x, y) => { let b = -1, d = 1e9; for (let k = 0; k < 7; k++) { const p = px([PIPES[k].x, PIPES[k].y + 1, PIPES[k].z]), e = Math.abs(p[0] - x); if (e < d) { d = e; b = k; } } const top = px([0, 5.6, 0])[1], low = px([0, .75, .3])[1]; return d < Math.max(30, gapX() * .62) && y > top - 20 && y < low + 26 ? b : -1; }, gapX = () => Math.abs(px([.57, 3, .26])[0] - px([0, 3, .26])[0]);
function keyDown(id, k) { const o = now(); if (!o.pipes || k < 0) return; const had = keys.get(id); if (had) { if (had.k === k && !had.off) return; O.close(had.n); } keys.set(id, { k, t: performance.now(), n: O.open(SCALE[k]) }); if (o.press) o.press(G.x, k); poke(3); }
function keyUp(id) { const K = keys.get(id); if (!K) return; const el = performance.now() - K.t; if (el < 240) { if (K.off) return; K.off = true; setTimeout(() => { if (keys.get(id) === K) { O.close(K.n); keys.delete(id); fin(); } }, 240 - el); return; } O.close(K.n); keys.delete(id); fin(); } const fin = () => { const o = now(); if (o.up) o.up(G.x); poke(3); };
// 손잡이 당기기와 오르간 돌리기
const isPull = () => { const o = now(); return !!o.pull; }, kpx = () => { const k = px([KNOB[0], KNOB[1] - .22, KNOB[2] + .25]); return k; }, unit = () => Math.abs(px([KNOB[0], KNOB[1] - 1, KNOB[2]])[1] - px(KNOB)[1]) || 60;
function ringIt() { if (G.x.lock) return; G.x.lock = true; H().ring = 1; N.bell(1); if (now().rang) now().rang(G.x); setTimeout(() => { G.x.lock = false; }, 700); poke(3); }
const autoPull = () => { G.pullA = performance.now(); poke(2); };
hit.addEventListener('pointerdown', (e) => { if (e.button || G.i < 0 || !scene) return; try { hit.setPointerCapture(e.pointerId); } catch (_) { /* */ } if (S.ctx && !S.on) S.unlock(); const o = now(), x = e.clientX, y = e.clientY; if (isPull()) { const k = kpx(); if (o.pipes && Math.hypot(k[0] - x, k[1] - y) > 90) { keyDown(e.pointerId, nearPipe(x, y)); return; } G.drag = { id: e.pointerId, k: 'pull', x, y, lx: x, ly: y, t: performance.now() }; body.classList.add('pull'); return; } if (o.pipes) { keyDown(e.pointerId, nearPipe(x, y)); return; } if (o.turn && G.x.ok) { G.drag = { id: e.pointerId, k: 'turn', x, y, lx: x, ly: y, t: performance.now(), v: G.turnT }; body.classList.add('pull'); poke(3); } });
hit.addEventListener('pointermove', (e) => { const x = e.clientX, y = e.clientY, D = G.drag; if (keys.has(e.pointerId)) { const k = keys.get(e.pointerId).off ? -1 : nearPipe(x, y); if (k >= 0) keyDown(e.pointerId, k); return; } if (D && D.id === e.pointerId) { D.lx = x; D.ly = y; if (D.k === 'pull') { const u = unit(), d = Math.hypot(x - D.x, y - D.y) / u, s = Math.min(1, .75 / Math.max(.01, d)); G.kn = [(x - D.x) / u * s, -(y - D.y) / u * s]; if (d > .42 && !D.r) { D.r = true; ringIt(); } } else { const d = (x - D.x) / Math.min(w * .5, 520); G.turnT = cl(D.v + Math.abs(d)); } poke(); } });
const pup = (e, cancel) => { keyUp(e.pointerId); const D = G.drag; if (D && D.id === e.pointerId) { G.drag = null; body.classList.remove('pull'); const tap = !cancel && performance.now() - D.t < 300 && Math.hypot(D.lx - D.x, D.ly - D.y) < 14; if (D.k === 'pull') { if (tap && !D.r) autoPull(); } else if (tap || G.turnT > .32) G.turnT = 1; else G.turnT = 0; poke(3); } };
hit.addEventListener('pointerup', (e) => pup(e)); hit.addEventListener('pointercancel', (e) => pup(e, true)); hit.addEventListener('contextmenu', (e) => e.preventDefault());
const fresh = () => performance.now() - G.t0 < 600; // 단계가 막 바뀌었을 때 두 번 눌린 것은 받지 않아요
const begin = async () => { if (G.wait || !scene) return; G.wait = true; act.textContent = '받는 중'; if (scene.Z.bad) scene.Z.load(scene.Z.url, 1); await Promise.race([Promise.all([wake(), scene.Z.got]), new Promise((r) => setTimeout(r, 9000))]); G.wait = false; G.quiet = !S.ready('o8'); start(); };
// 단추와 스페이스가 하는 일. 관은 누르고 있는 동안 울려야 해서 down과 up을 따로 받아요
function tapDown(id) { if (!scene) return; const o = now(); if (G.i < 0) { begin(); return; } if (S.ctx && !S.on) S.unlock(); if (o.click) { if (G.btn && !fresh()) o.click(G.x); return; } if (isPull()) { if (G.btn) autoPull(); return; } if (o.pipes) { const k = o.target ? o.target(G.x) : -1; if (k >= 0) keyDown(id, k); return; } if (o.turn && G.x.ok) { G.turnT = 1; poke(4); } }
let eat = 0; act.addEventListener('pointerdown', (e) => { eat = 0; if (e.button || G.i < 0 || !now().pipes || isPull()) return; eat = 1; tapDown('btn'); }); addEventListener('pointerup', () => keyUp('btn')); addEventListener('pointercancel', () => keyUp('btn')); act.addEventListener('contextmenu', (e) => e.preventDefault());
act.addEventListener('keydown', (e) => { if (e.repeat) e.preventDefault(); }); hit.addEventListener('click', (e) => { if (e.detail === 0) { tapDown('clk'); setTimeout(() => keyUp('clk'), 420); } });
act.addEventListener('click', (e) => { if (eat && e.detail > 0) { eat = 0; return; } tapDown('clk'); setTimeout(() => keyUp('clk'), 420); });
const KEY = new Set(); const onKey = (e, d) => { const k = e.key, o = now(), id = 'k' + k; if (!d) { if (KEY.delete(id)) { e.preventDefault(); keyUp(id); } return; } if (!scene) return; const f = e.target.closest && e.target.closest('button'); if (f && (k === ' ' || k === 'Enter') && !(f === act && o.pipes)) return; if (![' ', 'Enter', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(k) && !(o.pipes && k >= '1' && k <= '7')) return; e.preventDefault(); if (e.repeat || KEY.has(id)) return; KEY.add(id); if (o.pipes && k >= '1' && k <= '7') { keyDown(id, +k - 1); return; } tapDown(id); };
addEventListener('keydown', (e) => onKey(e, true)); addEventListener('keyup', (e) => onKey(e, false)); addEventListener('blur', () => { KEY.clear(); for (const id of [...keys.keys()]) keyUp(id); });
$('#snd').addEventListener('click', (e) => { muted = !muted; S.mute(muted); e.currentTarget.textContent = muted ? '소리 켜기' : '소리 끄기'; e.currentTarget.setAttribute('aria-pressed', muted); }); again.addEventListener('click', () => start());
addEventListener('resize', () => { if (!scene) return; const p = port(); size(); if (p !== port()) { G.cam = null; } scene.E = EY(G.home); });
document.addEventListener('visibilitychange', () => { if (!scene) return; if (document.hidden) { for (const id of [...keys.keys()]) keyUp(id); if (T.run) T.cancel(); S.ctx && S.ctx.suspend(); } else { S.ctx && S.ctx.resume(); cancelAnimationFrame(raf); raf = 0; last = performance.now(); poke(1); } });
function size() { w = innerWidth; h = innerHeight; cv.width = Math.round(w * q); cv.height = Math.round(h * q); poke(.4); }

// ---- 매 장
function frame(ts) { if (!scene) { raf = 0; return; }
  raf = 0; const gap = ts - last, dt = Math.min(.05, gap / 1000 || .016); last = ts; time += dt; scene.t = time; const L = H(), o0 = now(); L.t = calm ? 0 : time; L.free.length = 0; if (G.i >= 0) poke(1);
  G.turn += (G.turnT - G.turn) * (1 - Math.exp(-dt * (calm ? 30 : G.drag ? 9 : 2.4))); if (G.cam) { G.cam.t = Math.min(1, G.cam.t + dt / G.cam.d); scene.E = mixE(G.cam.a, EY(G.home), ez(G.cam.t)); if (G.cam.t >= 1) G.cam = null; } else if (G.i >= 0) scene.E = EY(G.home);
  scene.look(cv.width, cv.height, calm); G.one += (G.oneT - G.one) * (1 - Math.exp(-dt * (calm ? 20 : 2.4))); if (Math.abs(G.oneT - G.one) > .002) poke();
  if (G.pullA) { const t = (performance.now() - G.pullA) / 1000; G.kn = [0, -.6 * Math.sin(PI * cl(t / .7))]; if (t > .28 && !G.pullR) { G.pullR = true; ringIt(); } if (t > .7) { G.pullA = 0; G.pullR = false; G.kn = [0, 0]; } } else if (!G.drag || G.drag.k !== 'pull') G.kn = (G.kn || [0, 0]).map((v) => v * Math.exp(-dt * 9));
  const i0 = G.i, r0 = G.run; world(dt); if (o0.tick && G.i === i0 && G.run === r0) o0.tick(G.x, dt); if (G.i !== i0 && now().tick) { L.free.length = 0; now().tick(G.x, 0); }
  L.step(dt, calm); const o = now(), S0 = o.pink ? o.pink(G.x) : [[0, 0, 0], [0, 1, 0]]; strand(G.i < 0 ? [[0, 0, 0], [0, 1, 0]] : S0); L.pink = L.free.length; if (G.i < 0 && G.gg > 0) G.gg *= Math.exp(-dt * 1.6); gold(); G.ko = (G.ko || 0) + ((o.knob && (o.id !== 'turn' || true) ? 1 : 0) - (G.ko || 0)) * (1 - Math.exp(-dt * 5)); knob(G.ko * L.dim.org * (1 - G.one));
  scene.fade += (1 - scene.fade) * (1 - Math.exp(-dt * 4)); if (scene.fade < .99) poke(); const br = calm ? .5 : .5 + .5 * Math.sin(time * 3.2), kn = scene.knots = []; let tp = null; const f = 1 - G.one, dot = (P, r, a, c) => { const s = scene.spot(P); kn.push([s[0], s[1], r, a * f, c]); return [s[0] * w, s[1] * h]; };
  if (G.i >= 0 && isPull()) tp = dot(hand(), 46 + 7 * br, 1, [1, .74, .72]); else if (G.i >= 0 && o.pipes && o.target) { const k = o.target(G.x); if (k >= 0) { const P = PIPES[k]; tp = dot([P.x, P.y + .52, P.z + P.r], 40 + 7 * br, [...keys.values()].some((a) => a.k === k) ? .6 : 1, [1, .74, .72]); L.on[k] = Math.max(L.on[k], .16 + .14 * br); } } else if (G.i >= 0 && o.turn && G.x.ok) tp = dot(hand(), 46 + 7 * br, 1 - G.turn, [1, .74, .72]);
  scene.Z.pose(L, scene.C, dt, calm); L.fill(); scene.draw(cv.width, cv.height, q);
  if (tipEl.textContent !== G.tip && G.tip) tipEl.textContent = G.tip; tipEl.style.opacity = G.tip && tp ? 1 : 0; if (G.tip && tp) { const tw = tipEl.offsetWidth, th = tipEl.offsetHeight, side = !port() && (isPull() || o.turn), ty = side ? tp[1] - th / 2 : tp[1] + (isPull() || o.turn ? 30 : 34), tx = side ? tp[0] - tw - 34 : tp[0] - tw / 2; tipEl.style.transform = `translate(${cl(tx, 12, w - tw - 12).toFixed(1)}px,${cl(ty, 60, h - 40).toFixed(1)}px)`; } aria();
  lbs.forEach((el, i) => { const l = labels[i]; el.style.opacity = l ? (l.a == null ? 1 : l.a) * (1 - G.one) : 0; if (!l) return; if (el.textContent !== l.t) el.textContent = l.t; el.classList.toggle('on', !!l.on); const a = px(l.P); el.style.transform = `translate(${cl(a[0] + (l.x || 0) - el.offsetWidth / 2, 8, w - 8 - el.offsetWidth).toFixed(1)}px,${Math.max(58, a[1] + (l.y || 0) - el.offsetHeight / 2).toFixed(1)}px)`; });
  if (!G.wait) { if (!G.btn && !act.hidden && document.activeElement === act) hit.focus({ preventScroll: true }); act.hidden = !G.btn; if (G.btn && act.textContent !== G.btn) act.textContent = G.btn; }
  if (gap < 200 && ts < live) { slow.push(gap); if (slow.length > 26) { const m = slow.sort((a, b) => a - b)[13]; slow = []; if (m > 34) { if (q > 1) q = Math.max(1, q * .72); else if (L.lite < 2) { const s = new Scene(gl, L.lite + 1, NOTES, BASE, scene.Z); s.H.copy(L); s.E = scene.E; s.fade = scene.fade; s.t = scene.t; scene = s; scene.look(cv.width, cv.height, calm); } else if (q > .7) q *= .82; cv.width = Math.round(w * q); cv.height = Math.round(h * q); } } } else slow = [];
  if (G.log) G.log({ id: now().id, p: W.p, v: [...W.v], song, i: T.i }); if (ts < live && !raf) raf = requestAnimationFrame(frame);
}
const lost = () => { text(T2('이 기기에서는 장면을 그릴 수 없어요.', '다른 기기에서 열어 주세요.')); act.hidden = again.hidden = true; tipEl.style.opacity = 0; lbs.forEach((e) => { e.style.opacity = 0; }); };
function boot() { try { gl = cv.getContext('webgl', { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' }); if (!gl) throw 0; scene = new Scene(gl, weak, NOTES, BASE); scene.Z.ready = () => poke(2); } catch (e) { scene = null; lost(); return; } cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); G.run++; stopAll(); cancelAnimationFrame(raf); raf = 0; scene = null; lost(); }); cv.addEventListener('webglcontextrestored', () => location.reload()); size(); start(true); S.warm('o8', 'o4'); }
window.lab = { get steps() { return steps; }, G, S, W, T, O, N, man, keys, px, go, get H() { return H(); }, get scene() { return scene; }, get q() { return q; }, get n() { return H().W.n; }, get id() { return now().id || ''; }, get song() { return song; }, pipe: (k) => px([PIPES[k].x, PIPES[k].y + 1, PIPES[k].z]), knob: () => px(hand()) };
boot();
