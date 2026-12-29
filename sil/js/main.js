// 손짓, 글, 소리를 실의 세계에 이어요.
import { World } from './world.js'; import { Sound } from './sound.js'; import { F } from './weave.js'; import { SEAT, CEM } from './forms.js';
const $ = (s) => document.querySelector(s), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv = $('#cv'), hit = $('#hit'), say = $('#say'), tip = $('#tip'), act = $('#act'), back = $('#back'), body = document.body;
// 장면: k는 물려 있는 두 모양(k→k+1). rest·port: 매듭이 쉬는 자리, dir: 당기는 쪽, len: 끝까지 당기는 거리(화면의 짧은 변 기준), chord: 당기는 동안 한 음씩 울리는 하프시코드
const U = [
  { id: 'open', k: 0, tip: '실을 잡아당겼다 놓아 보세요', chord: [48, 55, 60, 64, 67, 72, 76], now: '<p class="b">실에는 끝이 두 개 있어요.<br>한쪽은 내가 잡아요.<br>반대쪽은 누가 잡고 있을까요?</p>' },
  { id: 'wind', k: 0, auto: 2.6 },
  { id: 'pearl', k: 1, tip: '진주를 당겨 보세요', rest: [.86, .74], port: [.80, .60], dir: [.6, .8], len: .34, chord: [48, 52, 55, 60, 64, 67, 72], now: '<p class="b">떨리던 실이<br>둥근 진주를 감쌌어요.</p>', then: '<p class="k">바로크</p><p class="b">일그러진 진주</p><p class="s">‘바로크’는 이렇게 고르지 않은 진주를 부르던 포르투갈어 barroco에서 왔다고 많이들 봐요. 확실한 것은 아니에요.</p>' },
  { id: 'raise', k: 2, tip: '아래로 당겨 풀어 보세요', rest: [.84, .34], port: [.80, .34], dir: [0, 1], len: .48, chord: [41, 48, 53, 57, 60, 65, 69], then: '<p class="b">진주에서 풀린 실이<br>반듯한 벽을 세웠어요.</p>' },
  { id: 'bend', k: 3, tip: '벽을 비틀어 보세요', rest: [.635, .73], port: [.50, .535], dir: [1, 0], len: .42, chord: [45, 52, 57, 60, 64, 69, 72], then: '<p class="b">벽이 물결쳐요.</p><p class="s">로마의 산 카를로 성당을 실로 간추렸어요. 건축가 보로미니는 벽을 안으로 휘고 밖으로 부풀려, 돌이 움직이는 것처럼 보이게 했어요.</p>' },
  { id: 'enter', k: 4, tip: '벽을 풀어 보세요', rest: [.655, .41], port: [.53, .375], dir: [.9, -.44], len: .42, chord: [38, 45, 50, 53, 57, 62, 65], then: '<p class="b">벽이 흩어지고<br>빛 한 줄기만 남았어요.</p>' },
  { id: 'light', k: 5, tip: '빛을 아래로 넓혀 보세요', rest: [.62, .27], port: [.42, .275], dir: [-.1, 1], len: .52, chord: [43, 50, 55, 59, 62, 67, 71], then: '<p class="b">빛이 닿은 곳만 보여요.</p><p class="s">얼굴과 손이 먼저 보이지요. 화가 카라바조는 어둠 속 한 줄기 빛으로 가장 중요한 순간을 붙잡았어요.</p><p class="w">〈성 마태오의 소명〉, 1599~1600년</p>' },
  { id: 'house', k: 6, tip: '그림을 옆으로 펼쳐 보세요', rest: [.86, .50], port: [.80, .42], dir: [1, 0], back: 1, len: .30, chord: [36, 48, 55, 60, 64, 67, 72], then: '<p class="b">그림이 극장이 됐어요.</p><p class="s">1637년 베네치아에서 표를 산 사람이면 누구나 들어갈 수 있는 오페라 극장이 문을 열었어요.</p>' },
  { id: 'curtain', k: 7, tip: '막을 걷어 보세요', rest: [.58, .60], port: [.50, .50], dir: [0, -1], len: .34, chord: null, then: '<p class="b">막을 이루던 실이<br>악기의 줄이 됐어요.</p><p class="s">쳄발로는 줄을 뜯어서 소리를 내요. 무대 위의 줄을 건드려 보세요.</p><p class="w">나팔 소리는 몬테베르디의 오페라 〈오르페오〉의 첫머리예요. 1615년 악보에 ‘막을 올리기 전에 세 번 연주한다’고 적혀 있어요.</p>' },
  { id: 'show', k: 7, auto: .6, full: true, tip: '빈자리에 앉아 보세요' },
  { id: 'sit', k: 8, auto: 5 },
  { id: 'end', k: 0, auto: 2.4, tip: '실을 다시 뜯어 보세요', chord: [38], now: '<p class="b">객석의 불이 꺼지고<br>실 한 가닥이 남았어요.</p><p class="b">반대쪽 끝은<br>누가 잡고 있을까요?</p><p class="w">여기서 1차시가 이어져요. 프롤로그 시제품은 여기까지예요.</p>' }];
const IDX = Object.fromEntries(U.map((s, i) => [s.id, i]));

const S = new Sound(''); let muted = false, fans = 0, fanOn = false;
const note = (m, v = .6, o = {}) => S.ready('hf') && S.play('hf', m, { v, bus: 'main', ...o });
async function wake() { try { await S.unlock(); if (S.on && !S.ready('hf')) await S.bank('hf'); } catch (e) { /* 소리 없이도 이어 가요 */ } }
// 팡파르: 악보에 적힌 대로 모두 세 번. 앞의 것이 끝나야 다음 것이 울려요
async function fanfare(want) { fans = Math.max(fans, want); if (fanOn) return; while (fanfare.n < fans) { fanOn = true; fanfare.n++; let h; try { h = await S.tape('corte', { g: .42, fade: .01 }); } catch (e) { h = null; } if (!h) break; await new Promise((r) => { const t = setInterval(() => { if (h.dead || h.pos > 8.15) { clearInterval(t); r(); } }, 60); }); if (fanfare.cut) break; } fanOn = false; }
fanfare.n = 0;

let gl = null, world = null, still = false, q = Math.min(2, devicePixelRatio || 1), grab = null, last = 0, live = 0, raf = 0, ks = 0, w = innerWidth, h = innerHeight, slow = [], T = 0, pic = null, lead = [], cross = null, lastNote = 0, seed = 0;
const st = { i: 0, p: 0, v: 0, tp: 0, held: false, mode: 'pull', auto: 0, wait: 0, fade: 1, breath: 0 }, hand = { x: 0, y: 0, vx: 0, vy: 0, a: 0, fx: 0, fy: 0 };
const u = () => U[st.i], id = () => U[st.i].id, port = () => w / h < .95, span = () => Math.min(w, h * 1.1), one = () => u().k === 0 && !(u().id === 'wind');
const poke = (sec = .2) => { live = Math.max(live, performance.now() + sec * 1000); if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };
function text(html) { if (say.dataset.t === (html || '')) return; say.dataset.t = html || ''; say.classList.add('off'); clearTimeout(text.t); text.t = setTimeout(() => { say.innerHTML = html || ''; say.classList.remove('off'); }, say.innerHTML ? (calm ? 0 : 260) : 0); }

const weak = () => (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
function make(lite) { world = new World(gl, lite); if (pic) world.picture(pic); let k = 2; const n = () => { if (k > 8 || !world) return; if (st.held || st.mode === 'auto') return setTimeout(n, 300); const me = world; me.forms.get(k++); setTimeout(n, 120); }; setTimeout(n, 700); }
function boot() {
  try { gl = cv.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) throw 0; make(weak()); } catch (e) { world = null; still = true; cv.style.display = 'none'; $('#still').style.display = 'block'; }
  if (world) { cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); world = null; }); cv.addEventListener('webglcontextrestored', () => { make(weak()); size(); go(st.i, true); }); }
  size(); go(IDX[location.hash.slice(1)] || 0, true); const im = new Image(); im.onload = () => { pic = im; if (world) world.picture(im); poke(); }; im.src = 'a/calling.jpg'; S.warm('hf'); S.fetchRec('corte');
}
function size() { w = innerWidth; h = innerHeight; if (world) { cv.width = Math.round(w * q); cv.height = Math.round(h * q); } if (!st.held) place(); poke(.3); }
// 첫 실이 지나는 자리: 화면 높이 v에서의 가로 자리
const onLine = (v) => { if (!world || !world.C) return [w * (.5 + (.5 - v) * .1), v * h]; const a = world.spot([.17 * -4, -4, 0]), b = world.spot([.17 * 4, 4, 0]), t = (v - a[1]) / (b[1] - a[1]); return [(a[0] + (b[0] - a[0]) * t) * w, v * h]; };
const home = () => { if (one()) return onLine(port() ? .40 : .46); const r = (port() ? u().port : u().rest) || [.7, .6]; return [r[0] * w, r[1] * h]; };
function place() { const [x, y] = home(); hand.x = x; hand.y = y; hand.vx = hand.vy = hand.fx = hand.fy = 0; }
// 매듭에 모이는 실: 지금 모양에서 매듭 가까이 있는 실 몇 가닥의 끝
function tie() {
  lead = []; if (!world || u().auto || one()) return; world.look(cv.width, cv.height); const [hx, hy] = home(), A = [0, 0, 0], B = [0, 0, 0], c = [], N = world.N; for (let j = 0; j < 420; j++) { const i = Math.floor(((j * .618034 + st.i * .37) % 1) * N), o = i * F; if (world.W.A[o + 3] > 3 && u().k !== 5 && u().k !== 6) continue; if (world.W.A[o + 7] < .03) continue; world.W.ends(i, A, B); for (let e of u().k === 5 || u().k === 6 ? [.45, .55, .65, .75, .85] : [0, 1]) { if (u().k === 5 || u().k === 6) e += .1 * ((j * .77) % 1); const s = world.spot(A.map((a, m) => a + (B[m] - a) * e)), d = Math.hypot((s[0] * w - hx), (s[1] * h - hy)); if (s[0] > 0 && s[0] < 1 && s[1] > 0 && s[1] < 1) c.push([d + 60 * ((j * .37) % 1), i, e]); } }
  c.sort((a, b) => a[0] - b[0]); lead = c.slice(0, 26).map((x, j) => ({ i: x[1], e: x[2], v: 0, s: ((j * .618) % 1) }));
}
function go(i, jump) {
  st.i = i; st.p = st.v = st.tp = 0; st.held = false; st.wait = 0; st.auto = 0; grab = null; ks = 0; const o = u(); st.mode = o.auto ? 'auto' : 'pull'; body.classList.toggle('rest', !!o.auto); body.classList.remove('pull');
  if (world) { if (o.full) { if (jump) { world.set(o.k); for (let n = 0; n < 160; n++) world.step(1, 1 / 60, true); } st.p = 1; } else if (o.id !== 'wind' || jump) world.set(o.k, o.id === 'wind'); world.grab = [0, 0, 0]; if (jump) { st.fade = 0; world.c = o.full ? 1 : 0; } }
  const prev = U[i - 1]; if (o.id === 'end') text(o.now); else if (o.now) text(o.now); else if (prev && prev.then) text(prev.then); else if (o.id === 'wind' || o.id === 'sit') text(''); else if (o.id === 'show') text(U[IDX.curtain].then);
  back.hidden = i < 2; act.hidden = !!o.auto; act.textContent = '실 당기기'; hit.setAttribute('aria-label', (o.tip || '실 당기기') + '. 스페이스를 누르고 있으면 당겨져요'); if (i < IDX.house) fanfare.n = fans = 0; hand.a = 0; place(); tie(); poke(12);
}
// 끝까지 당겼을 때: 소리와 글이 먼저 오고, 실이 다 자리 잡으면 다음 장면을 물려요
function done() { const o = u(); if (o.chord) o.chord.slice(0, 5).forEach((m, k) => note(m, .55, { t: S.now + k * .045, dur: 2.8 })); if (o.id === 'house') fanfare(1); if (o.id === 'curtain') fanfare(3); st.p = 1; st.mode = 'settle'; st.wait = 0; if (o.then) text(o.then); act.hidden = true; if (still) go(st.i + 1); }
function autoEnd() { const n = id(); if (n === 'wind' || n === 'sit') { st.mode = 'settle'; st.wait = 0; if (still) go(st.i + 1); return; } st.mode = 'wait'; body.classList.remove('rest'); act.hidden = false; act.textContent = n === 'show' ? '자리에 앉기' : '처음부터'; if (n === 'show') act.focus({ preventScroll: true }); poke(8); }
const sit = () => { fanfare.cut = true; S.stopTape(2.2); setTimeout(() => { fanfare.cut = false; }, 2500); [62, 57, 53, 50, 45, 38].forEach((m, k) => note(m, .4 - k * .03, { t: S.now + .3 + k * .34, dur: 3 })); go(IDX.sit); };

// ---- 손짓
function down(x, y, key) {
  wake(); if (st.held) return; if (st.mode === 'wait' && id() === 'show' && !key) { const s = world ? world.spot([SEAT[0], SEAT[1] + .6, SEAT[2]]) : [.55, .85]; if (Math.hypot(s[0] * w - x, s[1] * h - y) < Math.max(56, h * .10)) return sit(); cross = [x, y]; strum(x, y, x, y, true); return; }
  if (st.mode === 'pull' || (st.mode === 'wait' && id() === 'end')) { st.held = true; grab = { x, y, key, t: performance.now() }; hand.fx = hand.fy = 0; body.classList.add('pull'); if (id() === 'curtain') fanfare(2); if (one()) { const v = key ? .46 : cl(y / h, .08, .92); grab.v = v; } } else { cross = [x, y]; } poke();
}
function move(x, y) {
  if (cross && !st.held) { strum(cross[0], cross[1], x, y); cross = [x, y]; return; } if (!st.held || !grab || grab.key) return; const dx = x - grab.x, dy = y - grab.y; poke(); if (one()) { hand.fx = dx; hand.fy = dy; return; }
  const L = u().len * span(), d = u().dir, r0 = Math.hypot(dx, dy) || 1, lim = L * 1.05, r1 = r0 < lim ? r0 : lim + (r0 - lim) * .2; hand.fx = dx / r0 * r1; hand.fy = dy / r0 * r1; const s = (dx * d[0] + dy * d[1]) / L; st.tp = cl(u().id === 'pearl' ? r0 / L : u().back ? Math.max(s, -s) : s, 0, 1.06);
}
function up(cut) {
  cross = null; if (!st.held) return; st.held = false; body.classList.remove('pull'); poke(3);
  if (one()) { const g = Math.hypot(hand.fx, hand.fy) / h, big = g > .07; ring(.05 + .9 * Math.min(.3, g)); if (id() === 'end') { if (!cut) answer(g); } else if (!cut && (big || (grab && grab.key))) { [48, 55, 60, 64, 67].forEach((m, k) => note(m, .6, { t: S.now + k * .05, dur: 2.8 })); st.mode = 'hold'; setTimeout(() => { if (id() === 'open' && st.mode === 'hold') go(1); }, calm ? 60 : 640); } else note(48, .35, { dur: 1.6 }); hand.fx = hand.fy = 0; return; }
  if (st.p > .05) { lead.forEach((l) => { l.v = .05 * cl(st.p + .3); }); if (st.p < .6 && u().chord) note(u().chord[0], .22, { dur: 1.2 }); } if (!cut && st.p > .68) done(); else st.tp = 0; }
// 마지막 실: 뜯으면, 잠시 뒤 반대쪽 끝에서 대답이 와요
let ans = 0; function answer(g) { note(38, .7, { dur: 5 }); note(50, .4, { t: S.now + .02, dur: 4 }); const me = ++ans; setTimeout(() => { if (me !== ans || id() !== 'end' || st.held) return; ring(.075); [[57, 0], [62, .26], [65, .52], [64, .78], [62, 1.04]].forEach(([m, t]) => note(m, .42, { t: S.now + t, dur: 2.6 })); poke(4); }, 1500); }
function ring(a) { if (!world || calm) return; for (let i = 0; i < world.N; i += 40) world.W.pluck(i, a * (.45 + .55 * ((i * .0137) % 1))); }
// 손가락이 가로지른 실을 뜯어요. 짧은 줄은 높게, 긴 줄은 낮게 울려요
function strum(x0, y0, x1, y1, tap) {
  if (!world || !world.C) return; const { W, N, C } = world, A = [0, 0, 0], B = [0, 0, 0], out = [], a0 = [x0, y0], a1 = [x1, y1], side = (p, q2, r) => (q2[0] - p[0]) * (r[1] - p[1]) - (q2[1] - p[1]) * (r[0] - p[0]);
  for (let i = 0; i < N; i++) { if (W.lit(i) < .03) continue; W.ends(i, A, B); if (world.depth(A) < .3 || world.depth(B) < .3) continue; const p = world.spot(A), r = world.spot(B); p[0] *= w; p[1] *= h; r[0] *= w; r[1] *= h; const l = Math.hypot(r[0] - p[0], r[1] - p[1]) + 1e-6, d1 = side(p, r, a1) / l, d0 = side(p, r, a0) / l, t = ((x1 - p[0]) * (r[0] - p[0]) + (y1 - p[1]) * (r[1] - p[1])) / l / l; if (t < .01 || t > .99) continue; if (!(d0 * d1 < 0 || (tap && Math.abs(d1) < 7))) continue; W.pluck(i, 6 * q * world.depth(A) / C.px); out.push([i, l]); if (out.length > 60) break; }
  if (!out.length) return; poke(2.5); const now = performance.now(); if (now - lastNote < 55) return; lastNote = now; const SC = [50, 53, 57, 60, 62, 65, 69, 72, 74, 77, 81]; const [i, l] = out[out.length >> 1], k = cl(1 - Math.log(l / h * 3 + .12) / 2.2 - .75) , m = SC[Math.round(cl(k * .7 + ((i * .618) % 1) * .3) * (SC.length - 1))]; note(m, .42, { dur: 1.8 }); }

hit.addEventListener('pointerdown', (e) => { if (e.button) return; try { hit.setPointerCapture(e.pointerId); } catch (_) { /* */ } down(e.clientX, e.clientY); });
hit.addEventListener('pointermove', (e) => move(e.clientX, e.clientY)); hit.addEventListener('pointerup', () => up()); hit.addEventListener('pointercancel', () => up(true)); hit.addEventListener('contextmenu', (e) => e.preventDefault());
// 큰 단추: 누르고 있으면 그만큼 당기고, 톡 누르면 끝까지 당겨요
let pt = 0; act.addEventListener('pointerdown', (e) => { if (e.button || st.mode !== 'pull') return; pt = performance.now(); down(0, 0, 'hold'); }); addEventListener('pointerup', () => { if (!pt) return; const d = performance.now() - pt; pt = 0; if (grab && grab.key === 'hold') { if (d < 260) grab.key = 'full'; else up(); } });
act.addEventListener('click', () => { if (st.mode === 'wait') return id() === 'show' ? sit() : go(0, true); if (st.mode === 'pull' && !st.held) down(0, 0, 'full'); });
const key = (e, d) => { if (e.target.closest && e.target.closest('dialog,header,#back,#act')) return; if (![' ', 'Enter', 'ArrowDown', 'ArrowRight'].includes(e.key)) return; e.preventDefault(); if (e.repeat) return; if (d) { if (id() === 'show' && st.mode === 'wait') return sit(); down(0, 0, 'hold'); } else if (grab && grab.key === 'hold') { if (performance.now() - grab.t < 260) grab.key = 'full'; else up(); } }; addEventListener('keydown', (e) => key(e, true)); addEventListener('keyup', (e) => key(e, false));
back.addEventListener('click', () => { let i = st.i - 1; while (i > 0 && U[i].auto) i--; S.stopTape(.3); fanfare.cut = true; setTimeout(() => { fanfare.cut = false; }, 200); go(i, true); if (id() === 'curtain') fanfare.n = fans = 1; });
$('#snd').addEventListener('click', (e) => { muted = !muted; S.mute(muted); e.currentTarget.textContent = muted ? '소리 켜기' : '소리 끄기'; e.currentTarget.setAttribute('aria-pressed', muted); if (!muted) wake(); });
$('#src').addEventListener('click', () => $('#credit').showModal()); $('#close').addEventListener('click', () => $('#credit').close());
addEventListener('resize', () => { size(); tie(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { up(true); S.ctx && S.ctx.suspend(); } else { S.ctx && S.ctx.resume(); cancelAnimationFrame(raf); raf = 0; poke(1); } }); addEventListener('hashchange', () => { const n = IDX[location.hash.slice(1)]; if (n != null) go(n, true); });

// ---- 매 장
function frame(now) {
  raf = 0; const gap = now - last, dt = Math.min(.05, gap / 1000 || .016); last = now; T += dt; const o = u(), n = id(), L = (o.len || .3) * span(), k1 = 1 - Math.exp(-dt * 14);
  if (st.held && grab && grab.key) { if (one()) { hand.fx = Math.min(h * .2, hand.fx + h * .34 * dt); if (grab.key === 'full' && hand.fx >= h * .15) up(); } else { st.tp = Math.min(1.02, st.tp + dt * (grab.key === 'full' ? .85 : .6)); hand.fx = o.dir[0] * st.tp * L; hand.fy = o.dir[1] * st.tp * L; if (grab.key === 'full' && st.tp >= 1) up(); } poke(); }
  if (st.mode === 'auto') { const a = u(); st.auto += dt / (calm ? .4 : a.auto); st.p = a.full ? 1 : a.id === 'end' ? 0 : cl(st.auto); poke(); if (st.auto >= 1) autoEnd(); }
  else if (st.mode === 'pull' && !one()) { st.p += ((st.held ? cl(st.tp) : 0) - st.p) * (1 - Math.exp(-dt * (st.held ? 9 : 5))); if (Math.abs(st.p - st.tp) > .002) poke(); }
  else if (st.mode === 'settle') { st.wait += dt; poke(); if ((world && world.W.rest < .012 && st.wait > .15) || st.wait > 2.4) go(st.i + 1); }
  // 당기는 만큼 한 음씩
  if (st.held && o.chord && n !== 'end') { const k = Math.round(one() ? Math.hypot(hand.fx, hand.fy) / (h * .06) : st.p * 6); if (k !== ks) { ks = k; if (!calm) lead.forEach((l) => { l.v = Math.max(l.v, .02); }); note(o.chord[cl(k, 0, 6)], .5); } }
  if (st.held && st.mode === 'pull' && (st.p > .16 || (one() && Math.hypot(hand.fx, hand.fy) > 40))) say.classList.add('off'); else if (!st.held && (st.mode === 'pull' || st.mode === 'settle') && !text.busy) { if (st.mode === 'pull' && st.p < .1 && say.innerHTML) say.classList.remove('off'); }
  // 매듭: 잡으면 손가락에 붙고, 놓으면 제 무게로 돌아가요
  const [hx, hy] = home(), idle = st.mode === 'pull' && !st.held && !calm ? 6 * Math.max(0, Math.sin(T * 1.9)) ** 3 : 0, d = o.dir || [.8, .1], X = hx + (st.held ? hand.fx : d[0] * idle), Y = hy + (st.held ? hand.fy : d[1] * idle); if (st.held) { const f = 1 - Math.exp(-dt * 40); hand.x += (X - hand.x) * f; hand.y += (Y - hand.y) * f; hand.vx = hand.vy = 0; } else for (const [a, b, c] of [['x', 'vx', X], ['y', 'vy', Y]]) { hand[b] += ((c - hand[a]) * 170 - hand[b] * (calm ? 26 : 9)) * dt; hand[a] += hand[b] * dt; } if (Math.abs(hand.vx) + Math.abs(hand.vy) > 4) poke();
  const show = (st.mode === 'pull' || (n === 'end' && st.mode === 'wait')) ? 1 : 0; hand.a += (show - hand.a) * (1 - Math.exp(-dt * (show ? 3.5 : 7))); if (Math.abs(show - hand.a) > .01) poke(); st.fade += (1 - st.fade) * (1 - Math.exp(-dt * 3.2)); if (st.fade < .99) poke();
  // 첫 실은 가만히 두어도 이따금 숨을 쉬어요
  if (one() && show && !st.held && !calm) { st.breath -= dt; if (st.breath < 0) { st.breath = 3.4; ring(.018); } }
  if (world) {
    const mv = world.step(st.p, dt, calm); if (mv > .002) poke(); const W = cv.width, H = cv.height; world.look(W, H); world.fade = st.fade; world.hand = hand.a * st.fade; world.knot = null; world.W.ln = 0; world.grab = [0, 0, 0]; world.t0 = .5;
    if (one()) { if (show) { let v = grab && st.held ? grab.v : hy / h; const p = onLine(v), t = [p[0] / w, p[1] / h]; if (st.held) { const D = world.depth([0, 0, 0]), P = world.at(t[0], t[1], D), Q = world.at(t[0] + hand.fx / w, t[1] + hand.fy / h, D); world.grab = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]]; const y = P[1] / .986; world.t0 = cl((y + 5.4) / 10.8, .02, .98); world.knot = [t[0] + hand.fx / w, t[1] + hand.fy / h, 46 * q, .9 * hand.a]; } else world.knot = [t[0], t[1], (40 + 5 * Math.sin(T * 2)) * q, .75 * hand.a]; } }
    else if (lead.length && hand.a > .01) { const A = [0, 0, 0], B = [0, 0, 0]; let z = 0; for (const l of lead) { world.W.ends(l.i, A, B); l.P = A.map((a, m) => a + (B[m] - a) * l.e); z += world.depth(l.P) / lead.length; } const K = world.at(hand.x / w, hand.y / h, Math.max(2, z)); lead.forEach((l, j) => { l.v *= Math.exp(-dt * 3); world.W.lead(j, K, l.P, .30 + .5 * l.s ** 3, [1, .84, .58], -1.2, l.v); }); world.W.ln = lead.length; world.knot = [hand.x / w, hand.y / h, (st.held ? 58 : 48 + 5 * Math.sin(T * 2)) * q, hand.a]; }
    world.draw(W, H);
  } else if (still) flat();
  const tp = (st.mode === 'pull' && !st.held && st.p < .03) || (n === 'show' && st.mode === 'wait') || (n === 'end' && st.mode === 'wait' && !st.held) ? o.tip : ''; if (tp && tip.textContent !== tp) tip.textContent = tp; tip.style.opacity = tp ? 1 : 0;
  if (tp) { let x = hand.x, y = hand.y + 34; if (n === 'show') { const c = world ? world.spot([SEAT[0], SEAT[1] + 1.5, SEAT[2]]) : [.55, .75]; x = c[0] * w; y = c[1] * h - 40; } else if (n === 'raise') { x = hand.x + 10; y = w < h ? h * .13 : hand.y - 52; } else if (n === 'house' && w < h) y = h * .635; else if (one() && hand.x + tip.offsetWidth + 42 < w) { x = hand.x + tip.offsetWidth / 2 + 30; y = hand.y - 14; } const tw = tip.offsetWidth; tip.style.transform = `translate(${cl(x - tw / 2, 12, w - tw - 12).toFixed(1)}px,${cl(y, 50, h - 130).toFixed(1)}px)`; }
  // 가만히 두면 눈이 아주 천천히 움직이다가, 한참 손대지 않으면 멈춰 쉬어요
  if (!calm && now < live + 16000 && st.mode !== 'auto') { if (!raf) raf = requestAnimationFrame(frame); }
  if (gap < 200 && now < live) { slow.push(gap); if (slow.length > 26) { const m = slow.sort((a, b) => a - b)[13]; slow = []; if (m > 34 && world) { if (q > 1) q = Math.max(1, q * .72); else if (!world.lite) { const D = st.p, c = world.c; make(true); world.set(u().k); for (let i = 0; i < 90; i++) world.step(D, 1 / 60, true); world.c = c; tie(); } else if (q > .7) q *= .82; cv.width = Math.round(w * q); cv.height = Math.round(h * q); } } } else slow = [];
  if (now < live && !raf) raf = requestAnimationFrame(frame);
}
// 3D를 못 쓰는 기기: 미리 그려 둔 그림을 당긴 만큼 겹쳐 넘겨요
function flat() { const el = $('#still'); if (!el.firstChild) el.innerHTML = '<img alt=""><img alt="">'; const P = one() ? 0 : cl(st.p), A = el.children[0], B = el.children[1], a = `a/f${u().k + (u().full ? 1 : 0)}.jpg`, b = `a/f${(u().k + 1) % 9}.jpg`; if (!A.src.endsWith(a)) A.src = a; if (!B.src.endsWith(b)) B.src = b; B.style.opacity = u().full ? 0 : P; }
window.sil = { st, hand, go, IDX, U, get q() { return q; }, get world() { return world; } };
boot();
