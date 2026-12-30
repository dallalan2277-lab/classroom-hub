// 시안의 차례: 실 한 가닥 → 작곡가가 나타나 두 문장 → 색이 번져 활동(대역) → 색이 빠지며 작곡가가 한 문장 → 다음 곡.
// 본 화면에서 바뀌지 않을 것은 meet.js(그리기), talk.js(토막), people.js(글과 근거)이고, 이 파일은 그 셋을 보여 드리려고 만든 문과 대역이에요.
import { Meet, cl, mix, ez } from './meet.js'; import { Talk } from './talk.js'; import { PIECES } from './people.js';
import { Dye } from '../seam/dye.js'; import { PAL } from '../seam/b/pal.js'; import { Sound } from '../seam/b/sound.js';
const Q = new URLSearchParams(location.search), $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)], body = document.body, cv = $('#gl'), tip = $('#tip'), bt = $('#btDo');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, lite = Q.has('lite') ? Q.get('lite') !== '0' : (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
const IVORY = [1, .93, .80], BARE = { air: [.38, .93, .80], dido: [1, .55, .72] }; // 물들지 않은 실, 곡에서 물들어 나온 실
const ACT = { air: { hi: 78, low: [50, 49, 47, 45, 43], beat: 1.15 }, dido: { hi: 74, low: [55, 54, 53, 52, 51, 50], beat: 1.05 } }, CHORD = { air: [50, 57, 62, 66, 69, 74, 78], dido: [43, 50, 55, 58, 62, 67, 74] }, NEXT = { air: 'dido', dido: 'air' };

const S = new Sound(body.dataset.sound || '../../../baroque/'); S.lite = lite; const note = (m, v = .5, o = {}) => { if (S.ready('hf') && S.on) S.play('hf', m, { v, bus: 'main', ...o }); };
const wake = async () => { try { await S.unlock(); if (S.on) await Promise.all(['hf', 'o8'].map((k) => S.ready(k) || S.bank(k))); } catch (e) { /* 소리 없이도 이어 가요 */ } };

let gl = Q.has('flat') ? null : cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }), M, D, lost = false, q = 1;
const make = () => { M = new Meet(gl, { lite }); D = new Dye(gl); }; if (gl) try { make(); } catch (e) { console.warn(e); gl = null; M = D = null; }
const flat = !gl; body.classList.toggle('flat', flat); $('#still').hidden = $('#cord').hidden = !flat;
const talk = new Talk(M, { tale: $('#tale'), voice: $('#voice'), live: $('#live'), still: $('#still'), calm, note: (i) => { if (talk.side === 'in') note(CHORD[G.song][3 + i * 2], .4, { dur: 2.4 }); } });

// ---- 지금
const G = { ph: 'gate', t: 0, song: 'air', way: 'fan', z: 0, tp: 0, held: null, two: false, vib: 0, out0: 0, log: [] }, K = { x: 0, y: 0, vx: 0, vy: 0 };
let w = innerWidth, h = innerHeight, T = 0, last = performance.now(), hot = last + 3000, slow = [], auto = 0, t0 = last;
const stir = (ms = 1500) => { hot = Math.max(hot, performance.now() + ms); }, span = () => Math.min(w, h * 1.1), log = (k) => { G.log.push([k, Math.round(performance.now() - t0)]); };
const LABEL = { gate: () => '실 당기기', met: () => `${PIECES[G.song].title}${G.song === 'air' ? '로' : '으로'} 들어가기`, act: () => '곡에서 나오기', out: () => (NEXT[G.song] === 'dido' ? '퍼셀 만나기' : '바흐 만나기') };
function phase(p) { G.ph = p; G.t = 0; log(p); const L = LABEL[p]; if (L) bt.textContent = L(); body.classList.toggle('wait', !L); body.classList.toggle('busy', p !== 'gate' && p !== 'met'); body.classList.toggle('dark', p !== 'act' && p !== 'enter'); $('#act').hidden = p !== 'act'; cv.setAttribute('role', p === 'gate' || p === 'met' ? 'button' : 'img'); cv.setAttribute('aria-label', p === 'gate' ? '실 당기기. 스페이스를 누르고 있으면 당겨져요' : p === 'met' ? '실을 한 번 더 당겨 곡으로 들어가기' : '실로 만든 그림'); const s = body.style, P = PAL[G.song]; for (const [k, v] of p === 'act' || p === 'enter' ? [['--ink', P.ink], ['--a', P.a], ['--on', P.on]] : [['--ink', ''], ['--a', ''], ['--on', '']]) v ? s.setProperty(k, v) : s.removeProperty(k); stir(4000); if (L && (document.activeElement === body || !document.activeElement)) bt.focus({ preventScroll: true }); }
function gate(song = G.song) { G.song = song; G.tp = 0; G.held = null; G.z = 0; S.hush(); body.classList.remove('held'); talk.start(song, 'in', G.way); talk.lay(w, h); [K.x, K.y] = talk.L.knot; K.vx = K.vy = 0; $$('#songs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.song === song)); $$('#ways button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.way === G.way)); phase('gate'); }
function met() { talk.finish(); phase('met'); }
function enter() { talk.go(); phase('enter'); CHORD[G.song].forEach((m, k) => note(m, .5, { t: S.now + k * .05, dur: 2.6 })); }
function leave() { if (G.ph !== 'act') return; S.hush(); phase('leave'); [...CHORD[G.song]].reverse().forEach((m, k) => note(m, .32, { t: S.now + .1 + k * .16, dur: 2.4 })); }
function out() { talk.start(G.song, 'out', G.way, { tint: BARE[G.song] }); talk.finish(); G.out0 = 0; G.rang = false; phase('out'); }
const main = () => { if (G.ph === 'act') leave(); else if (G.ph === 'out') { talk.go(); phase('bye'); } };

// ---- 당기기
function grab(x, y, key) { if (G.held || (G.ph !== 'gate' && G.ph !== 'met')) return false; wake(); G.held = { x, y, key, dx: 0, dy: 0, ks: 0 }; G.tp = 0; body.classList.add('held'); stir(3000); return true; }
function drop(cut) { const g = G.held; if (!g) return; G.held = null; body.classList.remove('held'); stir(3000); G.vib = calm ? 0 : 2.5; const ok = !cut && G.tp > .5; if (G.ph === 'gate') { if (ok) met(); else talk.back(); } else if (G.ph === 'met' && ok) enter(); G.tp = 0; }
function frame(now) {
  requestAnimationFrame(frame); if (document.hidden || lost) { last = now; return; } const idle = now > hot && !G.held && !talk.busy && (G.ph === 'gate' || G.ph === 'met'); if (now - last < (idle ? (lite || calm ? 400 : 60) : 0)) return; const gap = now - last, dt = Math.min(.05, gap / 1000); last = now; T += dt; G.t += dt; w = innerWidth; h = innerHeight; const g = G.held, ph = G.ph;
  if (g) { if (g.key) { G.tp = Math.min(1, G.tp + dt * (g.key === 'full' ? .95 : .7)); g.dx = -.26 * span() * G.tp; g.dy = .05 * span() * G.tp; if (g.key === 'full' && G.tp >= 1) drop(); } if (G.held) { if (ph === 'gate') talk.pull(G.tp); const k = Math.round(G.tp * 6); if (k > g.ks) { note(CHORD[G.song][k], .46, { dur: 3 }); G.vib = calm ? 0 : 1.6; } g.ks = k; } }
  // 색: 말이 끝나고 작곡가가 물러난 뒤에 번져요
  if (ph === 'enter' && talk.q > .62) G.z = calm ? 1 : Math.min(1, G.z + dt * .62); if (ph === 'leave') G.z = calm ? 0 : Math.max(0, G.z - dt * .72); if (ph === 'met' && g) G.z = .16 * ez(G.tp); else if (ph === 'met') G.z = Math.max(0, G.z - dt);
  talk.step(dt, w, h); if (!talk.L) return; const actE = [w * (talk.L.port ? .82 : .80), h * .46], hold = ph === 'gate' ? talk.L.knot : ph === 'enter' ? mix3(talk.L.hold, actE, ez(cl((talk.q - .55) / .45))) : ph === 'act' ? actE : ph === 'leave' ? mix3(actE, talk.L.hold, ez(cl(G.t / 1.1))) : talk.L.hold, tx = hold[0] + (g ? g.dx : 0), ty = hold[1] + (g ? g.dy : 0);
  if (g || calm || ph === 'enter' || ph === 'leave' || ph === 'act') { const f = calm ? 1 : 1 - Math.exp(-dt * (g ? 40 : 14)); K.x += (tx - K.x) * f; K.y += (ty - K.y) * f; K.vx = K.vy = 0; } else for (const [a, b, c] of [['x', 'vx', tx], ['y', 'vy', ty]]) for (let k = 0; k < 2; k++) { K[b] += ((c - K[a]) * 95 - K[b] * 15) * dt / 2; K[a] += K[b] * dt / 2; } G.vib *= Math.exp(-dt * 2.4);
  if (gl) paint(dt); else still();
  if (ph === 'enter' && talk.gone && G.z >= 1) { talk.stop(); phase('act'); $('#act').focus({ preventScroll: true }); play(); } if (ph === 'leave' && G.z <= 0 && G.t > (calm ? 0 : 1.15)) out(); if (ph === 'bye' && talk.gone) gate(NEXT[G.song]); if (talk.settled && !talk.lg) { talk.lg = true; log('read-' + talk.side); } if (!talk.settled) talk.lg = false;
  hint(!g && ph === 'gate' && talk.p < .04 ? '실을 잡고 옆으로 당겨 보세요' : ''); pace(gap, idle);
}
const mix3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
function paint(dt) {
  const d = Math.min(devicePixelRatio || 1, lite ? 1.25 : 2) * q, W = Math.round(w * d), H = Math.round(h * d); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const ph = G.ph, P = PAL[G.song].col, k = [K.x, K.y], dyed = ph === 'out' || ph === 'bye' || ph === 'leave', col = dyed ? BARE[G.song] : IVORY;
  const gate1 = ph === 'gate' || ph === 'met' || ph === 'out' || ph === 'bye', toAct = ph === 'enter' ? ez(cl((talk.q - .55) / .45)) : ph === 'act' ? 1 : ph === 'leave' ? 1 - ez(cl(G.t / 1.1)) : 0;
  // 실의 먼 끝: 작곡가의 손, 활동에서는 왼쪽 벽 너머, 아무도 없을 때는 어둠 속
  const L = talk.L, dark = L.port ? [w * .78, h * .16] : [w * .78, h * .46], hand = talk.on ? talk.hand : dark, far = gate1 || ph === 'enter' ? mix3(mix3(dark, hand, G.way === 'fan' ? ez(cl(talk.p * 2.4)) : 1), [-40, actY()], toAct) : mix3(dark, [-40, actY()], toAct), dx = far[0] - k[0], dy = far[1] - k[1], m = Math.hypot(dx, dy) || 1;
  D.draw(W, H, { e: k, d: [dx / m, dy / m], R: calm ? 0 : 3 * h * Math.pow(G.z, 1.6), S: w * 9 * cl(G.z * 3), w: P.wall, q: d, o: [.70, .45], flat: calm ? G.z : 0 });
  M.begin(W, H, d); if (talk.on && G.z < .98) talk.draw(k, T); const idleV = calm || lite ? 0 : .5 + .5 * Math.sin(T * 1.7), wet = cl(G.z * 4), b = G.way === 'near' || talk.p > .3 || toAct > 0 ? .85 : .75;
  if (!(ph === 'act')) { const c2 = mix3(col, [1, 1, 1], wet * .8); if (talk.on && talk.p < .3 && toAct === 0 && gate1) { /* 끝이 어둠에 잠긴 실 */ for (let i = 0; i < 6; i++) M.line(mix3(k, far, i / 6), mix3(k, far, (i + 1) / 6), { col: c2, b: b * mix(1 - i / 6.5, 1, cl(talk.p / .3)), w: 1.5 }); } else M.line(k, far, { col: c2, b, w: 1.6 + toAct * 3, vib: G.vib + idleV * .25 }); if (toAct < 1) { M.line(k, [k[0] + 1, k[1]], { col: c2, b: .9, w: 3, bead: .5, len: 40 }); knot(k, c2, 1 - toAct); } }
  if (ph === 'act') bass(); if (ph === 'out') { G.out0 += talk.said ? dt : 0; const t = talk.hints(k, G.out0); if (t != null) ring(); } M.flush(); stirAct();
}
const actY = () => h * .46;
// 내 손에 잡히는 매듭: 짧고 곧은 실 여섯이 엇갈려 묶여요
function knot(k, col, a) { const R = Math.max(8, h * .0125); for (let i = 0; i < 7; i++) { const u = i * 2.4 + .5, v = u + 2.75; M.line([k[0] + R * Math.cos(u), k[1] + R * Math.sin(u) * .8], [k[0] + R * Math.cos(v), k[1] + R * Math.sin(v) * .8], { col, b: .95 * a, w: 1.25 }); } }
// ---- 가운데 활동의 대역: 내 음은 그대로인데 아래 실이 한 걸음씩 내려가요
function bass() { const A = ACT[G.song], P = PAL[G.song].col, E = [K.x, K.y], v = w * (talk.L && talk.L.port ? .12 : .105), t = Math.min(G.t, A.low.length * A.beat + .2), Y = (m) => E[1] + h * .035 * (3.2 + A.low[0] - m + 1); M.line([-40, E[1]], E, { col: P.top, b: 1, w: 5 }); for (let i = 0; i < A.low.length; i++) { const s = i * A.beat; if (t < s) break; const e = Math.min(t, s + A.beat), x0 = E[0] - v * (t - s), x1 = E[0] - v * (t - e); M.line([x0, Y(A.low[i])], [x1, Y(A.low[i])], { col: P.bass, b: 1, w: 7 }); M.line([x0, E[1]], [x0, Y(A.low[i])], { col: P.top, b: .5, w: 1.5 }); } }
function play() { const A = ACT[G.song]; if (!S.on || !S.ready('o8')) return; const t = S.now + .05, n = A.low.length * A.beat; S.play('o8', A.hi, { t, v: .4, bus: 'up', soft: .15, dur: n + 1 }); A.low.forEach((m, i) => { S.play('hf', m, { t: t + i * A.beat, v: .6, bus: 'low', dur: A.beat * 1.1 }); S.play('o8', m, { t: t + i * A.beat, v: .4, bus: 'low', dur: A.beat }); }); }
// 나올 때 첫 바퀴만 소리로: 에어의 고른 걸음, 오래 머무는 한 음
function ring() { if (G.rang || !S.on || !S.ready('o8')) return; G.rang = true; const t = S.now; if (G.song === 'air') [50, 62, 61, 49, 47, 59].forEach((m, i) => S.play('hf', m, { t: t + 1.2 + i * .46, v: .55, bus: 'low', dur: .5 })); else S.play('o8', 74, { t: t + 3.2, v: .34, bus: 'up', soft: .4, dur: 3.2 }); }
const stirAct = () => { if (G.ph === 'act' || G.ph === 'out') stir(200); };
// ---- 3D 없이: 멈춘 초상과 줄 하나
function still() { const L = talk.L, im = $('#still'), s = im.style, [x, y, a, b] = L.pic, c = $('#cord').style, hd = [x + a * talk.H.hand[0], y + b * talk.H.hand[1]], on = talk.on && !talk.leaving && G.z < .1; s.left = x + 'px'; s.top = y + 'px'; s.width = a + 'px'; s.height = b + 'px'; s.opacity = on ? ez(talk.p) : 0; body.style.background = G.z > .5 ? PAL[G.song].wall : ''; const e = G.ph === 'act' ? [-40, K.y] : hd; c.width = Math.hypot(e[0] - K.x, e[1] - K.y) + 'px'; c.transform = `translate(${K.x}px,${K.y}px) rotate(${Math.atan2(e[1] - K.y, e[0] - K.x)}rad)`; }
function hint(t) { if (t && tip.textContent !== t) tip.textContent = t; tip.style.opacity = t ? 1 : 0; if (!t) return; const a = tip.offsetWidth; tip.style.transform = `translate(${cl(K.x - a * .5, 14, w - a - 14).toFixed(1)}px,${cl(K.y + 26, 56, h - 120).toFixed(1)}px)`; }
function pace(gap, idle) { if (idle || gap >= 200) return; slow.push(gap); if (slow.length <= 40) return; const m = slow.sort((a, b) => a - b)[20]; slow = []; if (m <= 34) { auto = 0; return; } if (++auto > 1 && q > .5) { q = Math.max(.5, q * .75); auto = 0; } }

// ---- 손, 단추, 자판
let id = null, pt = 0; const press = () => { if (!grab(0, 0, 'hold')) return false; pt = performance.now(); return true; }, let1 = () => { if (!pt) return; const t = performance.now() - pt; pt = 0; if (G.held && G.held.key === 'hold') { if (t < 280) G.held.key = 'full'; else drop(); } };
cv.addEventListener('pointerdown', (e) => { if (id != null || (e.button && e.pointerType === 'mouse')) return; if (!grab(e.clientX, e.clientY)) return; id = e.pointerId; try { cv.setPointerCapture(id); } catch (x) { /* */ } });
cv.addEventListener('pointermove', (e) => { const g = G.held; if (e.pointerId !== id || !g || g.key) return; g.dx = e.clientX - g.x; g.dy = e.clientY - g.y; G.tp = cl(Math.hypot(g.dx, g.dy) / (.30 * span())); stir(); });
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => { if (e.pointerId === id) { id = null; if (G.held && !G.held.key) drop(t === 'pointercancel'); } let1(); }); cv.addEventListener('contextmenu', (e) => e.preventDefault()); bt.addEventListener('contextmenu', (e) => e.preventDefault());
bt.addEventListener('pointerdown', (e) => { if (!e.button) press(); }); bt.addEventListener('click', (e) => { wake(); if (G.ph === 'act' || G.ph === 'out') { if (G.t > .35) main(); } else if (!e.detail && !G.held && (G.ph === 'gate' || G.ph === 'met')) grab(0, 0, 'full'); }); cv.addEventListener('click', (e) => { if (!e.detail) grab(0, 0, 'full'); });
addEventListener('keydown', (e) => { if (e.ctrlKey || e.metaKey || e.altKey || (e.key !== ' ' && e.key !== 'Enter')) return; const a = document.activeElement; if (a && a.tagName === 'BUTTON' && a !== bt) return; e.preventDefault(); if (e.repeat) return; wake(); if (G.ph === 'gate' || G.ph === 'met') press(); else if (G.t > .35) main(); }); addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') { if (document.activeElement === bt) e.preventDefault(); let1(); } });
$$('#ways button').forEach((b) => { b.onclick = () => { G.way = b.dataset.way; url(); gate(); }; }); $$('#songs button').forEach((b) => { b.onclick = () => { gate(b.dataset.song); url(); }; }); const url = () => { try { history.replaceState(null, '', `?${G.way === 'near' ? '나' : '가'}${G.song === 'dido' ? '&퍼셀' : ''}`); } catch (e) { /* */ } };
$('#btMute').onclick = (e) => { S.unlock(); S.mute(!S.muted); e.currentTarget.textContent = S.muted ? '소리 켜기' : '소리 끄기'; e.currentTarget.setAttribute('aria-pressed', S.muted); };
addEventListener('resize', () => { stir(); talk.lay(innerWidth, innerHeight); talk.fit(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { drop(true); S.hush(); S.ctx && S.ctx.suspend(); } else if (S.ctx) S.ctx.resume(); });
cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; }); cv.addEventListener('webglcontextrestored', () => { make(); talk.M = M; lost = false; gate(); });
window.lab = { G, K, S, talk, gate, enter, leave, get M() { return M; } };
G.way = Q.has('나') || Q.get('way') === 'near' ? 'near' : 'fan'; talk.load('bach').catch(() => {}); talk.load('purcell').catch(() => {}); S.warm('hf', 'o8'); gate(Q.has('퍼셀') || Q.get('song') === 'dido' ? 'dido' : 'air'); requestAnimationFrame(frame);
