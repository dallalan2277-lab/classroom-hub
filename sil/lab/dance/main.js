// 손짓 시안 둘. 가: 상대 쪽으로 당겨 자리를 바꾸며 내려가요. 나: 두 사람 사이의 실을 당겼다 놓아 다음 쌍을 보내요.
import { cl, mix, ez, sm } from './gl.js'; import { Scene, mixE } from './scene.js'; import { X, Z, HAND, SUN } from './hall.js'; import { BARS, NOTES, LOOP, notes, ready, step } from './dance.js'; import { Sound, Seq } from './sound.js';
const $ = (s) => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cv = $('#cv'), hit = $('#hit'), say = $('#say'), tipEl = $('#tip'), act = $('#act'), again = $('#again'), body = document.body, BASE = window.SIL_BASE || '../../', Q = new URLSearchParams(location.search);

// ---- 소리: 책에 적힌 네 마디 멜로디. 빠르기와 받치는 낮은 소리는 이 시안에서 정했어요
const S = new Sound(BASE), SEC = 1.3, BPM = 6 * 60 / SEC; let muted = false, seq = null;
const note = (m, v = .5, o = {}) => S.ready('hf') && S.play('hf', m, { v, bus: 'main', ...o });
async function wake() { try { await S.unlock(); if (S.on && !S.ready('hf')) await S.bank('hf'); return S.ready('hf'); } catch (e) { return false; } }
const hush = () => { if (seq) seq.stop(false); seq = null; };
// 음악이 저 혼자 갈 때의 시계. 소리가 없으면 화면의 시계로 가요
function clock(dt) { if (S.on && S.ready('hf')) { if (!seq || !seq.run) { seq = new Seq(S, { bpm: BPM, events: notes }); seq.start(G.T * 6, .06); } G.T = Math.max(G.T, seq.raw / 6); } else G.T += dt / SEC; poke(); }

// ---- 화면
let gl, scene, q = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight, raf = 0, last = 0, live = 0, slow = [], time = 0, ga = 0; const H = () => scene.H, port = () => w / h < .95, span = () => Math.min(w, h * 1.1);
const weak = Q.has('lite') || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
const G = { way: 'a', i: -1, x: {}, held: null, tip: '', T: 0, run: 0 }; let steps = [];
const poke = (sec = .3) => { live = Math.max(live, performance.now() + sec * 1000); if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };
function text(html) { if (say.dataset.t === (html || '')) return; say.dataset.t = html || ''; say.classList.add('off'); clearTimeout(text.t); text.t = setTimeout(() => { say.innerHTML = html || ''; say.classList.remove('off'); }, say.innerHTML && !calm ? 260 : 0); }
const T2 = (b, s, w2) => `<p class="b">${b}</p>` + (s ? `<p class="s">${s}</p>` : '') + (w2 ? `<p class="w">${w2}</p>` : '');
const px = (P) => { const s = scene.spot(P); return [s[0] * w, s[1] * h]; };
const E0 = { need: 1.5, pn: .96, sh: [.12, .04], psh: [0, .22], bg: [.016, .012, .008] };
const EYES = { top: { ...E0, eye: [0, 17.2, 1.2], at: [0, 0, .4], sh: [.22, 0], psh: [0, .30], pn: .62 }, king: { ...E0, eye: [0, 3.5, -14.2], at: [0, 2.0, 0] }, gate: { ...E0, eye: [0, 4.6, -11.0], at: [0, 1.5, -1.2] }, high: { ...E0, eye: [0, 5.2, -13.4], at: [0, 2.7, -.6] }, far: { ...E0, eye: [0, 3.9, -13.2], at: [0, 3.5, 0], sh: [.10, .08], pn: 1.42 }, hall: { ...E0, eye: [0, 10.5, 17.5], at: [0, 1.3, -1.8], sh: [.16, -.04], psh: [0, .26], pn: 1.12 } };
const walkE = () => { const t = G.T / BARS, z = mix(-4.4, 5.0, mix(t, ez(t), .5)); return { ...E0, eye: [0, mix(4.2, 5.6, t), z + 8.6], at: [0, mix(1.3, 1.0, t), z - 1.0] }; };
function camTo(E, sec) { G.cam = calm ? { a: E, b: E, t: 1, d: 1 } : { a: scene.E, b: E, t: 0, d: sec }; if (calm) scene.fade = 0; }
const now = () => steps[G.i] || {};
function go(i) { G.i = i; G.x = {}; const o = now(); G.held = null; body.classList.remove('pull'); G.tip = o.tip || ''; if (o.say) text(o.say); if (o.enter) o.enter(G.x); act.hidden = !o.btn; if (o.btn) act.textContent = o.btn; hit.setAttribute('aria-label', (o.tip || '실 당기기') + '. 스페이스를 눌러도 돼요'); again.hidden = i < 1 && !o.long; poke(12); }
const next = () => go(G.i + 1), after = (sec, f) => { const at = G.i, run = G.run; setTimeout(() => { if (G.i === at && G.run === run) f(); }, sec * 1000); };
const lay = () => { const y = port() ? .30 : .40, g = port() ? .36 : .47; H().line = [scene.at(-.15, y, 11), scene.at(1.15, y, 11)]; H().gold = [scene.at(.5, -.1, 11), scene.at(1.12, g, 11)]; }; // 마지막 두 가닥은 글보다 위에

// 끝의 글. 근거는 .project/facts/dance.md와 .project/stages/S7.md
const END = [
  { btn: '이어서', enter: () => { lay(); H().gold = null; H().oneT = 1; H().ring[0] = calm ? 0 : 1; }, tick: (x, dt) => { lay(); H().gold = null; clock(dt); }, say: T2('반대쪽 끝은<br>자리를 바꾸는 상대가 잡고 있었어요.', '그 뒤에서는 다음 쌍이 앞 쌍이 있던 자리를 따라 밟고 있었어요.'), click: () => next() },
  { btn: '다시 해 보기', enter: () => { H().ring[0] = calm ? 0 : .6; hush(); [76, 74, 76, 72, 74, 76, 74].forEach((m, k) => note(m, .5, { t: S.now + .5 + [0, 1.5, 2, 3, 4.5, 5, 6][k] * .34, dur: .9 })); }, tick: lay, say: T2('금빛 실 한 가닥은<br>왕에게서 왔어요.', '루이 14세는 춤 아카데미를 세우고, 그 선생들에게 세금을 면제해 주었어요.', '다음에는 사람 대신 멜로디가 차례로 출발해요.'), click: () => start(G.way) }];

// 껍질: 춤추던 자리의 실을 밖으로 당기면 무도회장이 솟아요. 단이 하나 솟을 때마다 지금 울리는 낮은 소리 위에 한 음씩 쌓아요
const LOWS = NOTES.filter((e) => e.low && e.v > .4), pile = (k, v = .42, t = 0) => { const b = (G.T * 6) % LOOP; let m = 45; for (const e of LOWS) if (e.b <= b) m = e.m; if (m === 47) m = 43; m += [12, 19, 24, 31, 36][k]; note(m > 84 ? m - 12 : m, v, { dur: 1.6, ...(t ? { t: S.now + t } : {}) }); };
const SHELL = [
  { btn: '밖으로 당기기', tip: '밖으로 당겨 보세요', say: T2('춤추던 자리 둘레에<br>실이 남아 있어요.', '밖으로 당기면 무엇이 될까요?'), enter: (x) => { x.u = x.uT = 0; x.n = 0; x.E = scene.E; }, knot: () => port() ? [X(70), .1, Z(77)] : [X(94), .1, Z(86)], out: true,
    down: (x) => { x.w0 = x.uT; x.c = px([0, 0, .5]); }, drag: (x, dx, dy) => { const K = G.held, r = (a, b) => Math.hypot(a - x.c[0], b - x.c[1]); x.uT = cl(x.w0 + (r(K.x + dx, K.y + dy) - r(K.x, K.y)) / (span() * (port() ? .25 : .30))); }, press: (x, dt) => { x.uT = cl(x.uT + dt * .5); return x.uT >= 1; }, up: (x) => { x.uT = x.uT > .4 ? 1 : 0; },
    tick: (x, dt) => { clock(dt); x.u += (x.uT - x.u) * (1 - Math.exp(-dt * 3.2)); if (x.u < x.n / 5 - .25) x.n--; if (x.n < 5 && x.u > .10 + x.n * .19) pile(x.n++); G.cam = null; const L = H(); if (calm) { if (x.uT === 1) { scene.fade = 0; scene.E = EYES.hall; L.sk = 1; next(); } return; } L.sk = x.u; L.dimT = mix(.4, 1, x.u); scene.E = mixE(x.E, EYES.hall, ez(x.u)); if (x.u > .985 && x.uT === 1 && !G.held) next(); } },
  { btn: '이어서', say: T2('춤추던 자리가<br>무도회장이 됐어요.', '베르사유 궁전의 정원에 있던 무도회장을 떠올려 지은 모습이에요. 물이 조개껍데기로 꾸민 계단을 타고 흘러내리고, 그 앞에서 춤을 추었어요.'), enter: () => { const L = H(); L.sk = 1; L.wvT = 1; L.dimT = 1; L.sun = .6; scene.E = calm ? EYES.hall : scene.E; [0, 1, 2, 4].forEach((k) => pile(k, .5, .05 + k * .07)); }, tick: (x, dt) => clock(dt), click: () => next() }];

// ---- 시안 가: 한 번 당길 때마다 한쪽 끝에서 반대쪽 끝까지
const TURN = [0, 3, 7, 11, BARS], leg = (t) => { let n = 0; while (n < 3 && t >= TURN[n + 1] - .02) n++; return n; }, wide = () => Math.max(120, Math.min(w * .62, Math.abs(px([X(86), HAND, H().body(0, 0).z])[0] - px([X(17), HAND, H().body(0, 0).z])[0])));
const A = [
  { btn: '당기기', long: true, tip: '상대 쪽으로 당겨 보세요', say: T2('맞은편에 춤 상대가 있어요.', '둘 사이의 실을 상대 쪽으로 당기면 두 사람이 자리를 바꿔요.'),
    enter: (x) => { x.want = 0; x.v = 0; x.b = 0; x.said = 0; }, knot: () => H().hand(0, 0), side: (x) => leg(x.want) % 2 ? -1 : 1, lead: true,
    pull: (x, d) => { let k = d; const n = leg(x.want), s = n % 2 ? -1 : 1; if (d * s <= 0) return; x.want = Math.min(TURN[n + 1], G.T + 5.2, x.want + Math.abs(k) / wide() * (TURN[n + 1] - TURN[n]) * 1.08); },
    down: (x) => { x.n0 = leg(x.want); }, press: (x, dt) => { const z = TURN[x.n0 + 1]; x.want = Math.min(z, x.want + dt * 2.4); return x.want >= z; },
    up: (x) => { const n = leg(x.want), f = (x.want - TURN[n]) / (TURN[n + 1] - TURN[n]); if (f > .55) x.want = TURN[n + 1]; },
    tick: (x, dt) => { const gap = x.want - G.T, v = gap <= 0 ? 0 : Math.min(1.3, .25 + gap * 1.6) / SEC; x.v += (v - x.v) * (1 - Math.exp(-dt * 8)); const t = Math.min(x.want, G.T + x.v * dt); if (t > G.T) { for (const e of notes(G.T * 6, t * 6)) note(e.m, e.v, { dur: e.d * SEC / 6 }); G.T = t; poke(); }
      G.cam = null; scene.E = walkE(); const n = leg(G.T); if (n > x.b) { x.b = n; H().ring[0] = .8; poke(2); if (n === 1) { text(T2('자리가 바뀌었어요.', '음악은 내가 당긴 만큼 흘러가요.')); } }
      G.tip = G.held || x.want >= BARS || x.want - G.T > .4 ? '' : leg(x.want) % 2 ? '왼쪽으로 당겨 보세요' : x.want < .02 ? '상대 쪽으로 당겨 보세요' : '오른쪽으로 당겨 보세요';
      if (G.T > 8.4 && !x.said) { x.said = 1; H().ring[1] = 1; text(T2('둘째 쌍이 출발했어요.', '내가 조금 전에 걸은 길을 그대로 따라와요.')); } if (G.T >= BARS - .01) next(); } },
  { btn: '위로 당기기', tip: '위로 당겨 보세요', say: T2('맨 아랫자리까지 내려왔어요.', '내가 걸은 자리에는 무엇이 남았을까요?'), enter: (x) => { x.u = x.uT = 0; x.E = walkE(); }, knot: () => { const a = H().hand(0, 0), b = H().hand(0, 1); return [(a[0] + b[0]) / 2, a[1], (a[2] + b[2]) / 2]; }, up3: true,
    down: (x) => { x.w0 = x.uT; }, drag: (x, dx, dy) => { x.uT = cl(x.w0 - dy / (span() * .42)); }, press: (x, dt) => { x.uT = cl(x.uT + dt * .8); return x.uT >= 1; }, up: (x) => { x.uT = x.uT > .4 ? 1 : 0; },
    tick: (x, dt) => { x.u += (x.uT - x.u) * (1 - Math.exp(-dt * 4)); if (Math.abs(x.uT - x.u) > .002) poke(); G.cam = null; if (calm) { if (x.uT === 1) { scene.fade = 0; scene.E = EYES.top; next(); } return; } scene.E = mixE(x.E, EYES.top, ez(x.u)); if (x.u > .985 && x.uT === 1 && !G.held) next(); } },
  { btn: '이어서', say: T2('내가 걸은 길이<br>사슬 모양이 됐어요.', '첫째 쌍이 서로 엇갈리며 내려가기 시작하고 여덟 마디가 지나면, 둘째 쌍이 같은 길을 출발해요. 1706년 책에 그려진 춤 〈사슬〉이에요.'), enter: () => { H().dimT = .4; camTo(EYES.top, .4); }, tick: (x, dt) => clock(dt), click: () => next() },
  ...(Q.get('shell') === 'none' ? [] : SHELL), ...END];

// ---- 시안 나: 뒤로 당겼다 놓으면 다음 마디 첫 박에 출발해요
const ORD = ['첫째', '둘째', '셋째', '넷째'], mid = (c) => { const a = H().hand(c, 0), b = H().hand(c, 1); return [0, 1, 2].map((i) => (a[i] + b[i]) / 2); };
const sendable = (x) => x.c < 4 && (x.c === 0 || G.T >= ready(x.c, H().dep) - .4);
const B = [
  { btn: '당겼다 놓기', long: true, tip: '실을 아래로 당겼다 놓으세요', say: T2('두 사람이 실을 잡고 기다려요.', '가운데를 당겼다 놓으면 첫째 쌍이 출발해요.'),
    enter: (x) => { x.c = 0; x.p = 0; H().sunT = 0; camTo(EYES.gate, 3.2); }, can: sendable, knot: (x) => mid(Math.min(3, x.c)), bow: true,
    down: (x) => { x.p = 0; }, drag: (x, dx, dy) => { x.p = cl(Math.hypot(dx * .5, Math.max(0, dy)) / (span() * .20)); }, press: (x, dt) => { x.p = cl(x.p + dt * 1.5); return x.p >= 1; },
    up: (x) => { const c = x.c, p = x.p; x.p = 0; H().ring[c] = Math.max(.35, p); if (p < .3 || !sendable(x)) { note(60, .25, { dur: .4 }); return; } const d = c ? Math.max(Math.ceil(G.T + .08), Math.ceil(ready(c, H().dep) - .2)) : 0; H().dep[c] = d; H().sun = .5; x.on1 = true; x.c++; note(57 + [0, 3, 7, 12][c], .6, { dur: 1.4 }); G.tip = '';
      const gap = c ? d - H().dep[c - 1] : 0; text(c === 0 ? T2('첫째 쌍이 출발했어요.', '둘이 서로 엇갈리며 내려가요. 다음 쌍은 언제 보낼까요?') : c === 1 ? T2(`둘째 쌍은 ${gap}마디 뒤에 출발해요.`, '1706년 책에 그려진 춤 〈사슬〉에서는 여덟 마디마다 다음 쌍이 출발해요.') : c === 2 ? T2(`셋째 쌍은 ${gap}마디 뒤에 출발해요.`, '음악은 하나예요. 사람들이 차례로 출발해요.') : T2(`넷째 쌍은 ${gap}마디 뒤에 출발해요.`, '네 쌍이 모두 같은 길을 걸어요.')); },
    tick: (x, dt) => { if (x.on1) clock(dt); H().rise = .16; if (!G.cam) scene.E = mixE(EYES.gate, EYES.high, ez((G.T - 7) / 14)); const ok = sendable(x); act.hidden = !ok; if (!G.held) G.tip = ok ? (x.c ? `${ORD[x.c]} 쌍도 보내 보세요` : '실을 아래로 당겼다 놓으세요') : ''; if (x.c > 3 && G.T > H().dep[3] + 7) next(); } },
  { btn: '옆으로 펼치기', tip: '옆으로 쓸어 펼쳐 보세요', say: T2('걸은 자리마다<br>실이 쌓여 올라갔어요.', '쌍마다 따로 떼어 보면 어떤 모양일까요?'), enter: (x) => { x.u = x.uT = 0; x.E = scene.E; }, knot: () => [0, 3.2, -1.5], side: () => 1,
    down: (x) => { x.w0 = x.uT; }, drag: (x, dx) => { x.uT = cl(x.w0 + Math.abs(dx) / (span() * .42)); }, press: (x, dt) => { x.uT = cl(x.uT + dt * .8); return x.uT >= 1; }, up: (x) => { x.uT = x.uT > .4 ? 1 : 0; },
    tick: (x, dt) => { clock(dt); x.u += (x.uT - x.u) * (1 - Math.exp(-dt * (calm ? 30 : 4))); H().fan = ez(x.u); H().men = 1 - ez(x.u); H().dimT = mix(1, .4, x.u); G.cam = null; scene.E = mixE(x.E, EYES.far, ez(x.u)); if (x.u > .985 && x.uT === 1 && !G.held) next(); } },
  { btn: '이어서', say: T2('네 쌍이 남긴 모양이 똑같아요.', '출발한 때만 달라서, 높이가 차례로 어긋나 있어요.'), enter: () => { H().fan = 1; H().men = 0; }, tick: (x, dt) => clock(dt), click: () => next() },
  ...END];

function start(way, idle) {
  G.way = way; G.run++; hush(); S.hush(); const o = H(); o.reset(); o.calm = calm; o.way = way; G.T = 0; o.dep = way === 'a' ? [0, 8, 16, 24] : [Infinity, Infinity, Infinity, Infinity]; G.cam = null; G.held = null; scene.fade = 0; scene.E = way === 'a' ? walkE() : EYES.king; steps = way === 'a' ? A : B; for (const b of document.querySelectorAll('#ways button')) b.setAttribute('aria-pressed', b.dataset.way === way);
  if (idle) { G.i = -1; text(T2('춤추는 길', '1684년 가을, 왕은 당구를 일찍 그만두고 영국에서 온 새 춤을 보러 무도회에 왔어요.', '소리를 켜고 시작해 주세요.')); act.hidden = false; act.textContent = '시작하기'; again.hidden = true; G.tip = ''; poke(6); return; } go(0);
}

// ---- 손: 누르고 끌고 놓기, 단추와 자판
function down(x, y, key) { const o = now(), X1 = G.x; if (G.held || G.i < 0 || !(o.drag || o.pull) || (o.can && !o.can(X1))) return; G.held = { x, y, lx: x, ly: y, key, t: performance.now() }; body.classList.add('pull'); if (o.down) o.down(X1); poke(); }
function move(x, y) { const K = G.held, o = now(); if (!K || K.key) return; if (o.pull) o.pull(G.x, x - K.lx); if (o.drag) o.drag(G.x, x - K.x, y - K.y); K.lx = x; K.ly = y; poke(); }
function up() { if (!G.held) return; G.held = null; body.classList.remove('pull'); const o = now(); if (o.up) o.up(G.x); poke(3); }
hit.addEventListener('pointerdown', (e) => { if (e.button || !e.isPrimary) return; try { hit.setPointerCapture(e.pointerId); } catch (_) { /* */ } down(e.clientX, e.clientY); }); hit.addEventListener('pointermove', (e) => e.isPrimary && move(e.clientX, e.clientY)); hit.addEventListener('pointerup', (e) => e.isPrimary && up()); hit.addEventListener('pointercancel', up); hit.addEventListener('contextmenu', (e) => e.preventDefault());
const click = async () => { if (G.i < 0) { if (G.wait) return true; G.wait = true; act.textContent = '소리 받는 중'; await Promise.race([wake(), new Promise((r) => setTimeout(r, 4000))]); G.wait = false; start(G.way); return true; } const o = now(); if (o.click) { o.click(); return true; } return false; };
let pt = 0; act.addEventListener('pointerdown', (e) => { if (e.button || G.i < 0 || now().click) return; pt = performance.now(); down(0, 0, 'hold'); }); addEventListener('pointerup', () => { if (!pt) return; const d = performance.now() - pt; pt = 0; if (G.held && G.held.key === 'hold') { if (d < 260) G.held.key = 'full'; else up(); } });
act.addEventListener('click', async (e) => { if (await click()) return; if (e.detail === 0 && !G.held) down(0, 0, 'full'); });
const key = (e, d) => { if (e.target.closest && e.target.closest('button')) return; if (![' ', 'Enter', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return; e.preventDefault(); if (e.repeat) return; if (d) { if (G.i < 0 || now().click) { click(); return; } down(0, 0, 'hold'); } else if (G.held && G.held.key === 'hold') { if (performance.now() - G.held.t < 260) G.held.key = 'full'; else up(); } }; addEventListener('keydown', (e) => key(e, true)); addEventListener('keyup', (e) => key(e, false));
$('#snd').addEventListener('click', (e) => { muted = !muted; S.mute(muted); e.currentTarget.textContent = muted ? '소리 켜기' : '소리 끄기'; e.currentTarget.setAttribute('aria-pressed', muted); }); again.addEventListener('click', () => start(G.way)); for (const b of document.querySelectorAll('#ways button')) b.addEventListener('click', () => start(b.dataset.way, G.i < 0));
addEventListener('resize', size); document.addEventListener('visibilitychange', () => { if (document.hidden) { up(); hush(); S.ctx && S.ctx.suspend(); } else { S.ctx && G.i >= 0 && S.ctx.resume(); cancelAnimationFrame(raf); raf = 0; last = performance.now(); poke(1); } });
function size() { w = innerWidth; h = innerHeight; cv.width = Math.round(w * q); cv.height = Math.round(h * q); poke(.4); }

// ---- 매 장
function frame(ts) {
  raf = 0; const gap = ts - last, dt = Math.min(.05, gap / 1000 || .016); last = ts; time += dt; scene.t = time; const o = now();
  if (G.held && G.held.key && o.press) { if (o.press(G.x, dt) && G.held) up(); poke(); }
  if (G.cam) { G.cam.t = Math.min(1, G.cam.t + dt / G.cam.d); scene.E = mixE(G.cam.a, G.cam.b, ez(G.cam.t)); poke(); if (G.cam.t >= 1) G.cam = null; }
  scene.look(cv.width, cv.height, calm); if (o.tick) o.tick(G.x, dt); scene.fade += (1 - scene.fade) * (1 - Math.exp(-dt * 3)); if (scene.fade < .99) poke();
  const L = H(); L.T = G.way === 'b' ? Math.min(G.T, L.dep[3] + BARS + 1.5) : G.T; if (L.tick(dt) > .002) poke(); const cw = cv.width, ch = cv.height; scene.look(cw, ch, calm); scene.knots = [];
  const n = now(), x = G.x, K = G.held, show = n.knot && G.i >= 0 && (!n.can || n.can(x)) && !(n.pull && x.want >= BARS); ga += ((show ? 1 : 0) - ga) * (1 - Math.exp(-dt * 6)); let tp = null; L.lead = null; L.pullTo = null; L.pull.fill(0);
  if (show) { const P = n.knot(x), a = px(P), D = scene.depth(P), br = calm ? 0 : Math.sin(time * 2.1); let k = a; const s = n.side ? n.side(x) : 0, reach = Math.min(64, w * .07);
    if (n.lead) { const go1 = cl((x.want - G.T) / 2.2); k = K && !K.key ? [mix(a[0] + s * reach, K.lx, .55), mix(a[1], K.ly, .25)] : [a[0] + s * (reach * (.55 + go1) + 6 * br), a[1]]; L.lead = { to: scene.at(k[0] / w, k[1] / h, D), a: ga }; }
    else if (n.bow) { const p = K && K.key ? x.p : 0; k = K ? K.key ? [a[0], a[1] + p * span() * .18] : [a[0] + (K.lx - K.x) * .7, a[1] + Math.max(0, K.ly - K.y) * .8] : [a[0], a[1] + 9 + 7 * br]; L.pull[x.c] = Math.max(.08, x.p); L.pullTo = scene.at(k[0] / w, k[1] / h, D); }
    else if (n.out) { const p = K && K.key ? 0 : 1; k = K ? [a[0] + (K.lx - K.x) * .7 * p, a[1] + (K.ly - K.y) * .7 * p] : [a[0] + 9 + 8 * br, a[1]]; }
    else if (K && !K.key) k = [a[0] + (n.side ? K.lx - K.x : 0) * .6, a[1] + (n.up3 ? K.ly - K.y : 0) * .35]; else k = [a[0] + (n.side ? 8 * br : 0), a[1] - (n.up3 ? 8 * br : 0)];
    scene.knots.push([k[0] / w, k[1] / h, K ? 60 : 48 + 5 * br, ga]); tp = k; if (!calm) poke(); }
  L.fill(); scene.draw(cw, ch, q);
  if (tipEl.textContent !== G.tip && G.tip) tipEl.textContent = G.tip; const on = G.tip && tp; tipEl.style.opacity = on ? 1 : 0; if (on) { const tw = tipEl.offsetWidth, below = n.bow || n.lead ? tp[1] + 40 < h * .86 : false; tipEl.style.transform = `translate(${cl(tp[0] - tw / 2, 12, w - tw - 12).toFixed(1)}px,${cl(below ? tp[1] + 34 : tp[1] - 64, 60, h - 110).toFixed(1)}px)`; }
  if (gap < 200 && ts < live) { slow.push(gap); if (slow.length > 26) { const m = slow.sort((a, b) => a - b)[13]; slow = []; if (m > 34) { if (q > 1) q = Math.max(1, q * .72); else if (!L.lite) { const s = new Scene(gl, true); for (const f of ['dep', 'way', 'sunA', 'sunT', 'rise', 'fan', 'dim', 'dimT', 'one', 'oneT', 'men', 'cloth', 'calm', 'T', 'line', 'gold', 'd', 'sk', 'wv', 'wvT']) s.H[f] = L[f]; s.E = scene.E; s.fade = scene.fade; s.t = scene.t; scene = s; } else if (q > .7) q *= .82; cv.width = Math.round(w * q); cv.height = Math.round(h * q); } } } else slow = [];
  if (ts < live && !raf) raf = requestAnimationFrame(frame);
}
function boot() { try { gl = cv.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) throw 0; scene = new Scene(gl, weak); } catch (e) { text(T2('이 기기에서는 시안을 그릴 수 없어요.')); act.hidden = true; return; } size(); start(Q.get('way') === 'b' ? 'b' : 'a', true); S.warm('hf'); }
window.lab = { G, S, px, get H() { return H(); }, get scene() { return scene; }, get q() { return q; }, get seq() { return seq; }, knot: () => px(now().knot(G.x)), wide, EYES };
boot();
