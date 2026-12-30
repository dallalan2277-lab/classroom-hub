// 혼자 남은 반주자. 손짓은 하나예요: 꾹 잡고 있다가 놓으면 떠나요. 바이마르에서 배우고, 악기들을 떠나보내고, 마지막 실 하나는 놓아도 떠나지 않아요.
import { cl, mix, ez, sm } from './gl.js'; import { Scene, mixE } from './scene.js'; import { SIX, NAME, GREEN, GILT } from './world.js'; import { cem, IVORY, GOLD, AMB, EMBER, mixc } from './shapes.js'; import { Shell } from './shell.js'; import { Sound } from './sound.js'; import { Band, at, where, T143, T154, T219 } from './band.js';
const $ = (s) => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cv = $('#cv'), hit = $('#hit'), say = $('#say'), tipEl = $('#tip'), act = $('#act'), again = $('#again'), pic = $('#pic'), lbs = [...document.querySelectorAll('#lb span')], body = document.body, BASE = window.SIL_BASE || './', Q = new URLSearchParams(location.search);

// ---- 소리
const S = new Sound(BASE), band = new Band(S); S.from = { hf: window.SIL_BASE ? 'a/' : '../../a/' }; S.cents = 8; let muted = false;
const pluck = (m, v = .5, o = {}) => S.ready('hf') && S.play('hf', m, { v, bus: 'hf', ...o });
async function wake() { try { await S.unlock(); if (S.ctx) { S.bus('hf', { g: .8, wet: .5, pan: 0 }); await Promise.all([band.load(), S.bank('hf')]); } } catch (e) { /* 소리 없이도 가요 */ } }

// ---- 화면
let gl, scene, shell, q = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight, raf = 0, last = 0, live = 0, slow = [], time = 0, labels = [], was = 0; const H = () => scene.H, port = () => w / h < .95;
const weak = Q.has('lite') || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
const G = { i: -1, x: {}, held: null, tip: '', btn: '', run: 0, one: 1, oneT: 1, pull: 0, up: 0, tie: {}, slip: {}, n: 0, nT: 0, kd: [0, 0], home: 'wide' }; let steps = [];
// S14가 고른 작곡가와 장르 글을 끼우는 자리. (G, dt)를 받아 다 끝나면 true를 돌려주면 돼요. 비워 두면 지나가요
export const SLOT = { meet: null, part: null };
const poke = (sec = .3) => { live = Math.max(live, performance.now() + sec * 1000); if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };
function text(html) { if (say.dataset.t === (html || '')) return; say.dataset.t = html || ''; say.classList.add('off'); clearTimeout(text.t); text.t = setTimeout(() => { say.innerHTML = html || ''; say.classList.remove('off'); }, say.innerHTML && !calm ? 260 : 0); }
const T2 = (b, s, w2) => `<p class="b">${b}</p>` + (s ? `<p class="s">${s}</p>` : '') + (w2 ? `<p class="w">${w2}</p>` : '');
const px = (P) => { const s = scene.spot(P); return [s[0] * w, s[1] * h]; };
const E0 = { need: 1.6, pa: .5, bg: [.0056, .0038, .0028] }, EYES = { wide: { // 가로 화면. 글이 왼쪽 아래에 놓이니 무대를 위로 올려요
  wide: { ...E0, eye: [1.1, 3.2, 11.4], at: [1.1, 2.9, -1], sh: [.06, .28], pn: 1, psh: [0, 0] }, solo: { ...E0, eye: [.6, 3.4, 14.0], at: [.6, 4.0, -1], sh: [.12, .16], pn: 1, psh: [0, 0] },
  seat: { ...E0, eye: [-1.8, 2.3, 7.0], at: [-1.8, 1.9, -.4], sh: [.26, .20], pn: 1, psh: [0, 0] }, town: { ...E0, eye: [-10.7, 2.4, 8.8], at: [-10.7, 2.3, 0], sh: [0, .17], pn: 1, psh: [0, 0] } }, tall: { // 세로 화면
  wide: { ...E0, eye: [.1, 5.1, 12.2], at: [.1, 4.6, -1], sh: [0, 0], pn: .93, psh: [0, .33] }, solo: { ...E0, eye: [.3, 5.2, 14.4], at: [.3, 5.4, -1], sh: [0, 0], pn: .84, psh: [0, .31] },
  seat: { ...E0, eye: [-2.9, 2.8, 8.4], at: [-2.9, 2.3, -.4], sh: [0, 0], pn: .98, psh: [0, .28] }, town: { ...E0, eye: [-11.05, 2.6, 9.0], at: [-11.05, 2.2, 0], sh: [0, 0], pn: 1.26, psh: [0, .30] } } };
const low = () => innerHeight < 720 ? .545 : .60; // 작은 세로 화면에서는 글이 높이 올라와 매듭을 조금 올려요
const flat = () => !port() && h < 520, EY = (id) => { const E = EYES[port() ? 'tall' : 'wide'][id]; return flat() && id !== 'town' ? { ...E, sh: [E.sh[0] + .13, E.sh[1]] } : E; }; // 높이가 낮은 화면에서는 글이 위로 올라오니 무대를 오른쪽으로 더 비켜요
function camTo(id, sec) { G.home = id; const E = EY(id); G.cam = calm ? null : { a: scene.E, b: E, t: 0, d: sec }; if (calm) { scene.E = E; scene.fade = 0; } }
const now = () => steps[G.i] || {}, clicky = () => { const o = now(); return !!o.click && !!G.btn && (!o.when || o.when(G.x)); };
const aria = () => { const o = now(), t = (G.tip || o.aria || '실 당기기') + '. 스페이스를 눌러도 돼요'; if (hit.getAttribute('aria-label') !== t) hit.setAttribute('aria-label', t); };
function go(i) { G.i = i; G.t0 = performance.now(); G.x = {}; const o = now(); if (!o.keep) letgo(true); G.tip = ''; labels = []; G.btn = o.btn || ''; if (o.say) text(o.say); if (o.pic !== undefined) name(o.pic); if (o.enter) o.enter(G.x); aria(); again.hidden = i < 1; poke(12); }
const next = () => go(G.i + 1), after = (sec, f) => { const i = G.i, run = G.run; setTimeout(() => { if (G.i === i && G.run === run) f(); }, sec * 1000); };
// 판화의 이름. 판화를 불러오지 못했으면 적지 않아요
const name = (t) => { t = shell.ok ? t : ''; if (pic.dataset.t === t) return; pic.dataset.t = t; pic.innerHTML = t; };
const want = (o) => Object.assign(H().want, o), all = (v) => want({ fl: v, v1: v, v2: v, va: v, vc: v, vn: v });

// ---- 음악이 어디까지 왔는지로 누가 있고 없는지를 정해요. 플루트는 154마디 뒤로 돌아오지 않아요
const LOW = ['vc', 'vn'], MID = ['fl', 'v1', 'v2', 'va'], BACK = 1.25; // BACK: 실이 날아와 제자리에 서는 데 걸리는 시간. 219마디 첫 박에 맞춰 도착해요
function players(p) { const L = H(), a = p >= T143, b = p >= T154, c = p >= T219 - (calm ? .3 : BACK); for (const k of LOW) L.way[k] = G.mus && a && !c; for (const k of MID) L.way[k] = G.mus && b && (k === 'fl' || !c); L.opening = G.mus && b && !c; for (const k of SIX) if (G.mus && c && k !== 'fl') G.slip[k] = 0; else if (L.way[k]) G.slip[k] = 1; }
function lights(p) {
  const o = {}, put = (k, v) => { o[k] = Math.max(o[k] || 0, v); }, L = H(); if (band.run) band.each((i, m, s) => { const d = 1 - .45 * Math.min(1, s); if (i < 6) put(SIX[i], d); else { put('keys', d); put('case', .35 + .4 * L.open); } });
  if (band.run && p > was && p - was < .3) band.hits(was, p, (m) => { L.pluck(m, L.open > .3 ? .85 : .6); shell.hit(m); recent.unshift(m); recent.length = Math.min(5, recent.length); }); was = p; return o;
}

// ---- 손에 잡히는 매듭과, 거기서 악기마다 뻗는 실
const KB = () => { const o = now(); return o.kb ? o.kb() : port() ? [.5, low()] : [.60, .80]; }, KD = 8;
function knot() { const b = KB(), K = G.held, s = G.kd; return [b[0] + s[0], b[1] + s[1]]; }
function ties(dt) {
  const L = H(), k = knot(), K = scene.at(k[0], k[1], KD), asp = w / h, f = ez(1 - G.one), o1 = scene.at(.5 - .085 / asp, 1.0, KD), o2 = scene.at(.5 + .085 / asp, 0, KD), M = (A, B) => A.map((v, i) => mix(v, B[i], f)); G.K = K; let hum = 0; for (let i = 0; i < 72; i += 3) hum = Math.max(hum, L.bin[i]);
  for (const id of SIX) { const t = G.tie[id] = (G.tie[id] || 0) + ((G.slip[id] ? 1 : 0) - (G.tie[id] || 0)) * (1 - Math.exp(-dt * (calm ? 30 : 7))); if (t > .985 || L.dim[id] < .02 || f < .02) continue; const A = L.tail(id), B = K.map((v, i) => mix(v, A[i] + (i === 1 ? -.5 : 0), t)), a = L.act[id] || 0, s = id === 'vc' || id === 'vn' ? .10 : .055; for (let j = -1; j <= 1; j++) L.tie([A[0] + j * s, A[1], A[2]], [B[0] + j * .035, B[1], B[2]], mixc(GOLD, LOW.includes(id) ? EMBER : IVORY, .4), (.30 + .24 * G.pull + .55 * a) * L.dim[id] * (1 - t) * f, .012, .03 * a, -.3); }
  const A0 = now().from ? now().from(G.x) : cem(.62, .93, .04), A = G.A = G.A && f > .02 && !calm ? G.A.map((v, i) => mix(v, A0[i], now().tight ? 1 : 1 - Math.exp(-dt * 4))) : A0;  for (let j = -2; j <= 2; j++) { const e = Math.abs(j), P = M(o1, [A[0] + j * .05 * f, A[1], A[2]]), R = M(o2, [K[0] + j * .035 * f, K[1], K[2]]); if (e && f < .03) continue; L.tie(P, R, e ? mixc(GREEN, IVORY, .18) : GREEN, (e ? .55 * f : 1.35) * (.72 + .28 * G.pull) * G.tieB, e ? .010 : .017, .05 * hum * f, 0, true); }
}
const slack = () => { for (const k of SIX) { G.slip[k] = 0; G.tie[k] = 0; } };
// 연주자: 판화를 썼으면 종이가, 못 썼으면 실이 앉아요
const player = (v) => { shell.want.man = v > 0 ? 1 : 0; shell.to.man = v; want({ man: v * .85 }); }, lid = (v) => { shell.want.lid = v > 0 ? 1 : 0; shell.to.lid = v; };
// 종이를 매단 실
const hang = () => { for (const k of shell.pins()) for (let j = 0; j < k.n; j++) H().tie([k.P[0] + (j - .5) * .03, k.P[1], k.P[2]], [k.Q[0] + (j - .5) * .12, k.Q[1], k.Q[2]], IVORY, k.b, .010); };
// 이름표
const nameAll = () => { const L = H(), P = port(), t = (id, x = 0, y = 0, b = 1.62) => ({ P: L.at(id, [0, id === 'fl' ? .02 : b, 0]), t: NAME[id], s: 0, y: -18 + y, x, a: L.want[id] > .5 ? 1 : .8 }), v1 = L.at('v1', [0, 1.62, 0]), v2 = L.at('v2', [0, 1.62, 0]); return [t('fl', P ? 0 : -14, P ? 0 : -6), { P: P ? [(v1[0] + v2[0]) / 2, L.at('v1', [0, 0, 0])[1], v1[2]] : v2, t: '바이올린 둘', s: 0, y: P ? 14 : -20, x: P ? 0 : -6 }, P ? t('va', 0, 32, 0) : t('va'), t('vc'), t('vn'), { P: cem(P ? 4.6 : 3.4, 1, -.62), t: '하프시코드', s: 0, y: 14, on: 1, w: 1 }]; };

// ---- 끝: 반대쪽 끝에 있던 사람, 그리고 이 음악에 돈을 댄 사람의 금빛 실. 근거는 .project/facts/score.md와 living.md
// 뚜껑의 판화를 썼으면 그 그림 속 쾨텐 성에서, 못 썼으면 화면 밖에서 뻗어 와요
const gold = (x) => { const L = H(), S0 = side(), P = [S0[0] + .02, 2.0, S0[2]], a = scene.at(1.03, .05, 9.5); for (let j = -2; j <= 2; j++) { const A = shell.ok ? shell.court(j & 1, j) : [a[0], a[1] + j * .10, a[2]], Q = [P[0] + j * .02, P[1] + j * .05, P[2]]; L.tie(A, A.map((v, k) => mix(v, Q[k], ez(x.g))), GILT, (j ? .8 : 1.6) * Math.min(1, x.g * 3) * (1 - G.one), j ? .012 : .020, 0, -.2); } };
const side = () => port() ? [-5.0, 0, -1.8] : [-5.5, 0, -1.0]; // 끝에서 바흐가 서는 자리
const MY = { kb: () => port() ? [.62, 1.06] : [.70, 1.06], from: () => shell.ok ? shell.hand() : [-3.02, 1.24, .35], keep: true }; // 끝에서는 실이 내 손(화면 아래)에서 연주자의 손까지 뻗어요
const sitter = (up) => up && port() && h < 700 ? { P: [-3.4, 2.42, .45], t: '연주자', s: 0, a: .95 } : ({ P: [-3.5, -.26, .45], t: '하프시코드 연주자', s: 0, a: .95 });
const END = [
  { ...MY, id: 'end', btn: '이어서', say: T2('반대쪽 끝은 모두를 받쳐 주던<br>하프시코드 연주자가 잡고 있었어요.', '여럿이 함께 연주할 때 하프시코드는 주로 다른 악기를 받쳐 주었어요. 협주곡에서 이렇게 길게 혼자 나서는 일은 드물었어요.'), enter: () => { band.stop(1.2); for (const k of SIX) G.slip[k] = 1; all(.10); want({ cem: .85 }); player(1.35); lid(.45); H().sailB = .34; H().glow = .1; camTo('seat', 3); }, tick: () => { labels = [sitter()]; }, click: () => next() },
  { ...MY, id: 'gold', pic: '', btn: '마치기', say: T2('금빛 실의 끝은<br>쾨텐의 영주가 잡고 있어요.', '바흐는 1717년부터 쾨텐 궁정에서 일하며 한 해에 그때 독일 돈 400탈러를 받았어요.', '연주: 어드벤트 체임버 오케스트라 <span class="nb">(CC BY-SA 2.0)</span><br>판화: 노이마르크의 책 1668년, 메리안 1650년, 바이겔 1720년쯤'), enter: (x) => { x.g = calm ? 1 : 0; const L = H(); L.bach = side(); L.split = calm ? 0 : 1; want({ bach: 1 }); [62, 66, 69, 74, 78, 81].forEach((m, k) => pluck(m, .42 - k * .02, { t: S.now + .2 + k * .13, dur: 2.4 })); }, tick: (x, dt) => { const L = H(); L.split = Math.max(0, L.split - dt / 2.2); if (L.split < .25) x.g += (1 - x.g) * (1 - Math.exp(-dt * 2.2)); gold(x); const b = L.bach; labels = [sitter(true), { P: [b[0], 2.45, b[2]], t: '바흐', s: 0, on: 1, a: sm(.4, 0, L.split) }]; }, click: () => next() },
  { ...MY, id: 'part', tick: (x, dt) => { if (!SLOT.part || SLOT.part(G, dt)) next(); } },
  { ...MY, id: 'out', enter: (x) => { text(''); G.oneT = 1; all(0); want({ cem: 0, bach: 0 }); player(0); lid(0); name(''); H().sailB = 0; after(calm ? .6 : 2.4, () => start('end')); } }];
const MEET = { id: 'meet', tick: (x, dt) => { if (!SLOT.meet || SLOT.meet(G, dt)) next(); } };

// ---- 1717년 바이마르, 스물여섯 날. 날마다 성에서 온 실이 한 가닥씩 늘고, 12월 2일에 성 쪽에서 모두 풀려요. 근거는 .project/facts/living.md
const day = (d) => d < 25 ? `11월 ${6 + d}일` : `12월 ${d - 24}일`, GATE = [-7.9, 0, .5];
function town(x, dt) {
  const L = H(), m = L.bach; for (let i = 0; i < 26; i++) {
    const n = x.on[i] = cl((x.on[i] || 0) + (i <= x.day ? dt / (calm ? .05 : .28) : 0)), g = x.gone[i] = cl((x.gone[i] || 0) + (x.free && performance.now() - x.free > (calm ? 0 : 250 + i * 38) ? dt / (calm ? .1 : 1.0) : 0)); if (!n || g >= 1) continue;
    const r = (i * .618) % 1, A = shell.window(i), dy = shell.drop.castle, Y = [m[0] - .10, 1.02 + .5 * ((i * .382) % 1), m[2] + (r - .5) * .4], e = g * g, f = ez(g * 1.6 - .6), P = [mix(A[0], A[0] + 1.6 + r, e), mix(A[1] + dy, .04, e), mix(A[2], 1.2 + 1.4 * r, e)], R = [mix(Y[0], Y[0] - .5 - r, f), mix(Y[1], .04, f), mix(Y[2], .6 + 1.4 * r, f)]; // 성 쪽 끝이 먼저 미끄러져 내려와요
    L.tie(P.map((v, k) => mix(R[k], v, ez(n))), R, mixc(IVORY, EMBER, .25 + .4 * e), (.50 + .35 * x.lean) * (1 - e * .8) * (1 - sm(.8, 1, g)), .012, .03 * x.lean * (1 - e), 0); }
  if (!shell.ok) for (const [a, b, y0, y1] of [[-14.4, -13.9, 2.2, 4.4], [-14.0, -12.8, 1.9, 3.3], [-12.0, -9.6, 1.9, 3.3]]) for (let i = 0, k = Math.round((b - a) / .09); i <= k; i++) L.tie([mix(a, b, i / k), y0, 0], [mix(a, b, i / k), y1, 0], AMB, .34 * shell.p.castle, .02); // 판화를 못 쓰면 성도 실로 세워요
}

// ---- 떠나보내기
const SOLO = [at(155), at(160)], HOLD = [at(147), at(152)];
const drop = (ids) => { for (const k of ids) G.slip[k] = 1; pluck(LOW.includes(ids[0]) ? 38 : 57, .22, { dur: .5 }); };
const STEPS = [MEET,
  { id: 'town', tight: true, hold: true, aria: '꾹 잡고 버티기', side: true, can: (x) => !x.off, kb: () => port() ? [.78, .55] : [.87, .64], from: () => [H().bach[0] + .12, 1.42, H().bach[2] + .1], pic: '판화: 〈바이마르 영주의 성 빌헬름스부르크〉, 1668년 독일', say: T2('1717년 11월 6일,<br>바흐는 바이마르에서 갇혔어요.', '공작의 궁정에서 일하던 바흐가 그만두게 해 달라고 고집했기 때문이에요. 실을 꾹 잡고 함께 버텨 보세요.'),
    enter: (x) => { const L = H(); slack(); for (const k of SIX) { G.slip[k] = 1; G.tie[k] = 1; } Object.assign(x, { day: 0, f: 0, on: [], gone: [], lean: 0, w: 0 }); L.bach = GATE.slice(); L.split = 0; want({ bach: 1 }); all(0); shell.want.castle = 1; shell.to.castle = 1.35; G.oneT = 0; G.cam = null; scene.E = EY('town'); G.home = 'town'; },
    tick: (x, dt) => {
      const L = H(), t = performance.now(); x.lean += ((G.held && !x.free ? 1 : 0) - x.lean) * (1 - Math.exp(-dt * 6));
      if (!x.free && G.held && t - G.held.t > 250) { x.f += dt * 4.4; const d = Math.min(26, Math.floor(x.f)); if (d !== x.day) { x.day = d; pluck([50, 53, 57, 62, 65, 69][d % 6] + (d > 13 ? 12 : 0), .2 + d * .008, { dur: .5 }); } if (d >= 26) { x.free = t; shell.jolt.y += 1.4; text(T2('12월 2일, 스물여섯 날 만에<br>바흐는 풀려났어요.', '공작의 노여움을 사서 해임됐어요. 이제 실을 놓아 보세요.')); pluck(38, .6, { dur: 3 }); pluck(50, .45, { dur: 3 }); } }
      if (x.free && !G.held && !x.off) { x.off = Math.max(t, x.free + (calm ? 1200 : 2600)); pluck(62, .4, { dur: 2.4 }); }
      if (x.off && t > x.off) { if (!x.go) { x.go = true; name('판화: 〈쾨텐〉, 1650년 독일. 하프시코드 뚜껑에 붙여 보았어요.'); text(T2('바흐는 쾨텐으로 가서<br>궁정 악단을 맡았어요.', '그해 8월에 이미 쾨텐의 영주와 약속해 둔 자리였어요.')); camTo('wide', 5.4); want({ cem: .7 }); lid(.5); shell.to.castle = .4; } // 걸음은 처음부터 끝까지 한결같아요
        x.w = cl((t - x.off) / (calm ? 300 : 5200)); const e = x.w < .12 ? x.w * x.w / .24 : x.w > .88 ? 1 - (1 - x.w) ** 2 / .24 : (x.w - .06) / .88; L.bach = [mix(GATE[0], -4.3, e), calm ? 0 : .022 * Math.abs(Math.sin(e * 26)), mix(GATE[2], .2, e)]; if (x.w >= 1) { shell.want.castle = 0; all(.42); L.split = Math.min(1, L.split + dt / (calm ? .2 : 1.9)); if (L.split >= 1) { want({ bach: 0 }); L.dim.bach = 0; next(); return; } } }
      town(x, dt); labels = [{ P: [L.bach[0], 2.72, L.bach[2]], t: x.go ? '바흐' : day(x.day), s: 0, on: 1, a: x.go ? 1 - sm(.7, 1, x.w) : 1 }, x.off ? null : { P: G.K || [0, 0, 0], t: '새 일자리 쪽', s: 0, y: -46, a: 1 }, shell.ok || x.go ? null : { P: [-11.5, 4.1, 0], t: '바이마르 성', s: 0, a: 1 }]; G.tip = x.off ? '' : x.free ? '이제 놓아 보세요' : G.held ? '' : x.day ? '다시 꾹 잡아 보세요' : '꾹 잡고 버텨 보세요'; G.btn = x.off ? '' : G.held ? '놓기' : '꾹 잡기'; poke(); } },
  { id: 'all', hold: true, aria: '꾹 잡기', say: T2('여섯 악기와 하프시코드가<br>실 한 매듭에 묶여 있어요.', '바흐가 1721년에 브란덴부르크의 귀족에게 바친 협주곡 여섯 곡 가운데 다섯 번째예요. 매듭을 꾹 잡으면 함께 연주해요.'), pic: '판화: 〈오르간 연주자〉, 1720년쯤 독일. 바흐를 그린 그림은 아니에요.', enter: () => { slack(); want({ cem: .7, bach: 0 }); player(.8); lid(.5); shell.want.castle = 0; all(.42); G.oneT = 0; if (G.home !== 'wide') camTo('wide', 3); },
    grab: (x) => { if (x.on) return; x.on = performance.now(); G.mus = true; band.play([[at(139), at(143)]], { loop: true }); all(1); want({ cem: .8 }); text(T2('일곱 악기가 함께 연주해요.', '하프시코드는 벌써 빠른 음을 촘촘히 연주하고 있어요.')); },
    drop: (x) => { if (!x.on || x.off) return; x.off = true; text(T2('손을 놓으면<br>누가 먼저 멈출까요?')); setTimeout(() => { if (now().id !== 'all') return; drop(LOW); band.jump(143, 2, at(152), [HOLD], { loop: true }); next(); }, Math.max(0, 1700 - performance.now() + x.on)); },
    tick: (x) => { labels = nameAll(); const t = x.on ? (performance.now() - x.on) / 1000 : 0; G.tip = x.off ? '' : !G.held ? '꾹 잡고 있어 보세요' : t > 5 ? '이제 놓아 보세요' : ''; G.btn = G.held ? '놓기' : '꾹 잡기'; if (x.off) G.btn = ''; } },
  { id: 'low', hold: true, can: (x) => x.said && !x.off, aria: '다시 꾹 잡기',
    grab: () => { all(1); }, drop: (x) => { x.off = true; text(T2('이번에는<br>누가 멈출까요?')); setTimeout(() => { if (now().id !== 'low') return; drop(MID); band.jump(154, 2, at(160), [SOLO], { loop: true }); next(); }, Math.max(0, 900 - performance.now() + x.t1)); }, down1: (x) => { x.t1 = performance.now(); },
    tick: (x) => { if (!x.said && band.pos >= T143) { x.said = true; text(T2('첼로와 비올로네가<br>먼저 멈췄어요.', '둘 다 낮은 소리를 내는 현악기예요. 남은 실을 다시 잡았다가 놓아 보세요.')); } if (x.said) { labels = LOW.map((k) => ({ P: H().at(k, [0, 1.0, 0]), t: NAME[k], s: 0, a: Math.max(0, 1 - H().go[k] * 3) })); G.tip = x.off ? '' : G.held ? '놓아 보세요' : H().go.vc > .9 ? '다시 꾹 잡아 보세요' : ''; G.btn = x.off ? '' : G.held ? '놓기' : '꾹 잡기'; } } },
  { id: 'solo', hold: true, can: (x) => x.b && !x.back, aria: '끝까지 잡고 버티기', enter: (x) => { G.n = 0; x.f = 0; },
    grab: (x) => { if (!x.h) { x.h = true; text(T2('하프시코드는<br>아직 멈추지 않아요.', '끝까지 함께 버텨 보세요. 가운데 마디들은 빨리 지나가요.')); } }, drop: (x) => { x.slipd = true; },
    call: (x) => { x.back = true; G.tip = ''; G.btn = ''; G.nT = 63; band.jump(219, 3, 78.2, [], { fi: .28 }); text(T2('합주가 돌아와요.', '이제 실을 놓아도 돼요.')); },
    tick: (x, dt) => { const p = band.pos; if (!x.a && p >= T154 && p < T219 - 9) { x.a = true; text(T2('나머지 네 악기도<br>함께 멈췄어요.', '바이올린 둘과 비올라, 플루트예요.')); camTo('solo', 5); want({ cem: 1 }); player(1.25); lid(.17); H().glow = 1; after(6, () => { x.b = true; text(T2('손을 놓았는데도<br>실 하나는 팽팽해요.', '하프시코드 혼자 예순다섯 마디를 연주해요. 남은 실을 꾹 잡아 보세요.')); }); } if (x.b && !x.back && G.held) { x.f += dt / 6; G.nT = Math.max(G.nT, Math.min(60, Math.round(6 + 56 * x.f))); H().touch = { u: .02 + .96 * cl(x.f), v: 1 }; if (x.f >= 1 && p < T219 - 9) now().call(x); } H().sailB = 1 + .5 * cl(x.f || 0); shell.lean.to = G.held && x.b ? 1 : 0; count(x, dt, p); if (x.a) labels = [tally()]; if (x.b && !x.back) { G.tip = G.held ? '' : x.slipd ? '놓아도 떠나지 않아요. 다시 잡아 보세요' : '남은 실을 꾹 잡아 보세요'; G.btn = G.held ? '놓기' : '꾹 잡기'; } if (x.back && p >= T219 && p > 60) next(); } },
  { id: 'back', keep: true, say: T2('다섯 악기가 돌아왔는데<br>한 자리가 비어 있어요.', '플루트는 이 악장이 끝날 때까지 쉬어요. 하프시코드 혼자 연주한 예순다섯 마디는 앞과 끝만 들려주었어요.'), enter: () => { full(); shell.lean.to = 0; after(1.2, () => letgo(true)); after(4, () => { G.btn = '이어서'; }); }, tick: (x, dt) => { empty(x.e = Math.min(1, (x.e || 0) + dt / 1.6)); labels = [seatFl()]; poke(); }, click: () => next() },
  ...END];
const full = () => { camTo('wide', 3); all(1); want({ cem: .8 }); player(.9); lid(.5); H().glow = .2; H().sailB = .5; };
const empty = (e) => { const L = H(); for (const [u, k] of [[-1, 0], [1, 1]]) { const Q = L.at('fl', [u * .48, 0, 0]), s = calm ? 0 : .05 * Math.sin(time * 1.1 + k * 1.9); for (let j = 0; j < 2; j++) L.tie([Q[0] + (j - .5) * .03, Q[1] + 6, Q[2]], [Q[0] + s + (j - .5) * .05, mix(Q[1] + 6, Q[1] - .42, ez(e)), Q[2]], IVORY, .95, .013); } };
const seatFl = () => ({ P: H().at('fl', [0, 0, 0]), t: '플루트 자리', s: 0, a: .95 });
// 혼자 연주한 마디를 세요. 같은 데를 되풀이해 듣는 동안에도 마디는 흐르고, 건너뛰면 빠르게 넘어가요
function count(x, dt, p) { const b = where(p).b; if (p < T154) return; if (x.bar !== b) { if (b >= 217) G.nT = b - 153; else if (!x.back) G.nT = Math.min(60, G.nT + 1); x.bar = b; } if (G.n < G.nT) { G.n = Math.min(G.nT, G.n + dt * Math.max(1.2, (G.nT - G.n) * 3)); poke(); } }
const tally = () => ({ P: cem(port() || flat() ? 5.1 : 4.2, 1, -.75), t: `혼자 ${Math.max(1, Math.round(G.n))}마디째`, s: 0, on: 1, w: 1 });

function start(idle) {
  G.run++; band.stop(.2); band.hold = 0; band.q = []; S.hush(); const L = H(); L.reset(); shell.reset(); L.stage(port()); for (const k in L.way) L.way[k] = false; Object.assign(G, { cam: null, held: null, latch: false, mus: false, n: 0, nT: 0, one: 1, oneT: 1, pull: 0, tieB: 1 }); body.classList.remove('pull'); scene.fade = idle ? 1 : scene.fade; slack(); was = 0; steps = STEPS; name(''); scene.E = EY('wide'); G.home = 'wide';
  if (idle) { G.i = -1; labels = []; text(idle === 'end' ? T2('여기까지예요.', '다시 해 보려면 시작하기를 눌러 주세요.') : T2('혼자 남은 반주자', '브란덴부르크 협주곡 5번 이야기예요. 바흐가 이 곡을 바치기 네 해 전으로 먼저 가요.', '소리를 켜고 시작해 주세요.')); G.btn = '시작하기'; again.hidden = true; G.tip = ''; poke(4); return; } go(0);
}

// ---- 손: 꾹 잡고 있기. 짧게 톡 누르면 잡은 채로 있고, 한 번 더 누르면 놓아요. 단추와 자판도 똑같아요
function grab(x, y, src) { const o = now(); if (G.i < 0 || !o.hold || (o.can && !o.can(G.x))) return false; if (S.ctx && !S.on) S.unlock(); G.held = { x, y, lx: x, ly: y, t: performance.now(), src }; body.classList.add('pull'); if (o.down1) o.down1(G.x); if (o.grab) o.grab(G.x); poke(3); return true; }
function letgo(quiet) { if (!G.held) return; G.held = null; G.latch = false; body.classList.remove('pull'); const o = now(); if (!quiet && o.drop) o.drop(G.x); poke(3); }
function press(x, y, src) { if (G.held) { if (G.latch) { letgo(); return 'end'; } return ''; } return grab(x, y, src) ? 'on' : ''; }
function lift(src) { const K = G.held; if (!K || K.src !== src || G.latch) return; if (now().once) { letgo(true); return; } if (performance.now() - K.t < 600) { G.latch = true; poke(); return; } letgo(); }
function stroke(x, y) { const L = H(); if (now().id !== 'solo' || L.open < .3) return; let b = 1e9, u = .5; const P = [x, y]; for (let i = 0; i < L.F.length; i += 9) { const o = L.F[i]; if (L.go[o.id] < .8) continue; const a = px(o.S), c = px(o.E), dx = c[0] - a[0], dy = c[1] - a[1], t = cl(((P[0] - a[0]) * dx + (P[1] - a[1]) * dy) / (dx * dx + dy * dy)), d = Math.hypot(a[0] + dx * t - P[0], a[1] + dy * t - P[1]); if (d < b) { b = d; u = o.u; } } if (b < 60) { L.touch = { u, v: 1 }; echo(u); poke(1.5); } }
// 쓸면 방금 녹음에서 울린 음 가운데 그 자리에 가까운 것이 작게 따라 울려요. 그래서 음악과 어긋나지 않아요
let recent = [], eT = 0; function echo(u) { const t = performance.now(); if (t - eT < 105 || !recent.length || !band.run) return; const m = 40 + u * 48; let b = null; for (const r of recent) for (let k = r - 36; k <= 90; k += 12) if (k > 38 && (b === null || Math.abs(k - m) < Math.abs(b - m))) b = k; if (b === null || b === echo.m && t - eT < 260) return; eT = t; echo.m = b; pluck(b, .34, { dur: .9 }); }
let brush = false; const nearK = (e) => { const k = knot(); return Math.hypot(k[0] * w - e.clientX, k[1] * h - e.clientY) < Math.max(92, Math.min(w, h) * .16); };
hit.addEventListener('pointerdown', (e) => { if (e.button || !e.isPrimary) return; try { hit.setPointerCapture(e.pointerId); } catch (_) { /* */ } if (now().id === 'solo' && !nearK(e)) { brush = true; stroke(e.clientX, e.clientY); return; } press(e.clientX, e.clientY, 'touch'); });
hit.addEventListener('pointermove', (e) => { if (!e.isPrimary) return; if (brush || now().id === 'solo' && e.pointerType === 'mouse' && !G.held) stroke(e.clientX, e.clientY); const K = G.held; if (K && K.src === 'touch') { K.lx = e.clientX; K.ly = e.clientY; poke(); } });
const pup = () => { brush = false; lift('touch'); }; hit.addEventListener('pointerup', (e) => e.isPrimary && pup()); hit.addEventListener('pointercancel', () => { brush = false; if (G.held && G.held.src === 'touch' && !G.latch) letgo(); }); hit.addEventListener('contextmenu', (e) => e.preventDefault());
const fresh = () => performance.now() - G.t0 < 600; // 단계가 막 바뀌었을 때 두 번 눌린 것은 받지 않아요
const click = async () => { if (G.i < 0) { if (G.wait) return; G.wait = true; act.textContent = '불러오는 중'; await Promise.race([Promise.all([wake(), shell.ready]), new Promise((r) => setTimeout(r, 9000))]); G.wait = false; start(); return; } if (S.ctx && !S.on) S.unlock(); if (clicky() && !fresh()) { now().click(G.x); poke(); } };
let eat = false; act.addEventListener('pointerdown', (e) => { eat = false; if (e.button || G.i < 0 || clicky() || !now().hold) return; eat = true; press(0, 0, 'btn'); }); addEventListener('pointerup', () => lift('btn')); addEventListener('pointercancel', () => lift('btn')); act.addEventListener('contextmenu', (e) => e.preventDefault());
act.addEventListener('click', (e) => { if (eat) { eat = false; return; } if (now().hold && G.i >= 0 && !clicky()) { press(0, 0, 'tap'); if (G.held) G.latch = true; if (now().once) letgo(true); return; } click(); });
const key = (e, d) => { const f = e.target.closest && e.target.closest('button'); if (f && !(f === act && G.i >= 0 && now().hold && !clicky())) return; if (![' ', 'Enter', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return; e.preventDefault(); if (e.repeat) return; if (d) { if (G.i < 0 || clicky()) { click(); return; } press(0, 0, 'key'); } else lift('key'); }; addEventListener('keydown', (e) => key(e, true)); addEventListener('keyup', (e) => key(e, false));
$('#snd').addEventListener('click', (e) => { muted = !muted; S.mute(muted); e.currentTarget.textContent = muted ? '소리 켜기' : '소리 끄기'; e.currentTarget.setAttribute('aria-pressed', muted); }); again.addEventListener('click', () => start());
addEventListener('resize', () => { const p = port(); size(); if (p !== port()) { H().stage(port()); G.cam = null; scene.E = EY(G.home); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { letgo(true); S.ctx && S.ctx.suspend(); } else { S.ctx && S.ctx.resume(); cancelAnimationFrame(raf); raf = 0; last = performance.now(); poke(1); } });
function size() { w = innerWidth; h = innerHeight; cv.width = Math.round(w * q); cv.height = Math.round(h * q); poke(.4); }

// ---- 매 장
function frame(ts) {
  raf = 0; const gap = ts - last, dt = Math.min(.05, gap / 1000 || .016); last = ts; time += dt; scene.t = time; const L = H(), K = G.held; L.t = calm ? 0 : time; L.free.length = 0; if (G.i >= 0) poke(calm ? .3 : 1);
  if (G.cam) { G.cam.t = Math.min(1, G.cam.t + dt / G.cam.d); scene.E = mixE(G.cam.a, G.cam.b, ez(G.cam.t)); if (G.cam.t >= 1) G.cam = null; }
  scene.look(cv.width, cv.height, calm); G.one += (G.oneT - G.one) * (1 - Math.exp(-dt * (calm ? 20 : 2.6))); if (Math.abs(G.oneT - G.one) > .002) poke();
  G.pull += ((K ? 1 : 0) - G.pull) * (1 - Math.exp(-dt * 8)); G.up += ((K || band.run ? 1 : 0) - G.up) * (1 - Math.exp(-dt * 4)); const o = now(), dn = o.side ? [.05, 0] : [0, .035], tx = K && K.src === 'touch' ? [cl((K.lx - K.x) / w * .5, -.16, .16), cl((K.ly - K.y) / h * .5, -.12, .10)] : [0, 0]; for (let i = 0; i < 2; i++) { const t = K ? dn[i] + tx[i] : 0; G.kd[i] += (t - G.kd[i]) * (1 - Math.exp(-dt * 10)); }
  const at0 = G.i; if (o.tick) o.tick(G.x, dt); if (G.i !== at0 && now().tick) { L.free.length = 0; now().tick(G.x, 0); }
  const p = band.pos; players(p); for (const [i, k] of SIX.entries()) L.lift[k] = -.34 * (1 - G.up) * (1 + .3 * Math.sin(i * 2)); if (L.touch) { L.touch.v *= Math.exp(-dt * 1.8); if (L.touch.v < .02) L.touch = null; } L.light(lights(p), dt); L.step(dt, calm); shell.step(dt, time); L.paper = shell.ok ? 1 : 0; if (shell.ok) { L.lidA = shell.angle; shell.pose(); } scene.look(cv.width, cv.height, calm); hang(); ties(dt);
  scene.fade += (1 - scene.fade) * (1 - Math.exp(-dt * 4)); if (scene.fade < .99) poke(); const n = now(), show = G.i >= 0 && n.hold && (!n.can || n.can(G.x)) && !(n.id === 'all' && G.x.off); G.ga = (G.ga || 0) + ((show ? 1 : 0) - (G.ga || 0)) * (1 - Math.exp(-dt * 6)); const br = calm ? 0 : Math.sin(time * 2.1), k = knot(); scene.knots = G.ga > .01 ? [[k[0], k[1], K ? 62 : 48 + 5 * br, G.ga * (1 - G.one)]] : [];
  L.fill(); scene.draw(cv.width, cv.height, q);
  if (tipEl.textContent !== G.tip && G.tip) tipEl.textContent = G.tip; tipEl.style.opacity = G.tip ? 1 : 0; if (G.tip) { const tw = tipEl.offsetWidth, low = !port() && h <= 560; tipEl.style.transform = `translate(${cl(low ? k[0] * w + 24 : k[0] * w - tw / 2, 12, w - tw - 12).toFixed(1)}px,${cl(k[1] * h + (n.side ? 34 : low ? -40 : port() || !K ? 40 : -68), 60, Math.min(h - 40, port() ? (G.top = !G.top || !((G.fr = (G.fr | 0) + 1) & 15) ? say.getBoundingClientRect().top : G.top) - 30 : h)).toFixed(1)}px)`; } aria();
  lbs.forEach((el, i) => { const l = labels[i]; el.style.opacity = l ? (l.a == null ? 1 : l.a) * (1 - G.one) * (l.w && G.tip && (port() ? h < 760 : flat()) ? 0 : 1) : 0; if (!l) return; // w: 작은 세로 화면에서는 안내가 보이는 동안 비켜 줘요
    if (el.textContent !== l.t) el.textContent = l.t; el.classList.toggle('on', !!l.on); const a = px(l.P); el.style.transform = `translate(${cl(a[0] + (l.x || 0) - el.offsetWidth / 2, 8, w - 8 - el.offsetWidth).toFixed(1)}px,${Math.max(flat() ? 42 : port() ? 70 : 58, a[1] + (l.y || 0) - el.offsetHeight / 2).toFixed(1)}px)`; });
  if (!G.wait) { act.hidden = !G.btn; if (G.btn && act.textContent !== G.btn) act.textContent = G.btn; }
  if (gap < 200 && ts < live) { slow.push(gap); if (slow.length > 26) { const m = slow.sort((a, b) => a - b)[13]; slow = []; if (m > 34) { if (q > 1) q = Math.max(1, q * .72); else if (!L.lite) { const s = new Scene(gl, true, shell); s.H.copy(L); s.E = scene.E; s.fade = scene.fade; s.t = scene.t; scene = s; } else if (q > .7) q *= .82; cv.width = Math.round(w * q); cv.height = Math.round(h * q); } } } else slow = [];
  if (G.log) G.log({ p, heard: band.heard, now: band.now, go: { ...L.go }, mv: { ...L.mv }, act: { ...L.act }, slip: { ...G.slip } });
  if (ts < live && !raf) raf = requestAnimationFrame(frame);
}
function boot() { try { gl = cv.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) throw 0; shell = new Shell(gl, BASE, calm); scene = new Scene(gl, weak, shell); } catch (e) { text(T2('이 기기에서는 이 장면을 그릴 수 없어요.')); act.hidden = true; return; } size(); start(true); S.warm('hf'); S.fetchRec('bb5'); }
window.lab = { get steps() { return steps; }, G, get shell() { return shell; }, S, band, px, go, at, where, get H() { return H(); }, get scene() { return scene; }, get q() { return q; }, get n() { return H().W.n; }, get id() { return now().id || ''; }, knot: () => { const k = knot(); return [k[0] * w, k[1] * h]; } };
boot();
