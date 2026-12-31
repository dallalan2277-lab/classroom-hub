// 바람을 넣는 사람. 내가 연주자예요: 관을 눌러도 소리가 없고, 종을 울려 바람을 부르고, 열한 음을 누르다 바람이 다하고, 오르간을 돌려 보면 반대쪽 끝에 풀무꾼이 있어요.
//
// 바람과 멜로디에 따라 실 뭉치가 저마다 움직여서, 엔진의 두 모양 사이를 옮기는 방식으로는 그릴 수 없어요. 그래서 걸음의 draw에서 제 무대를 그려요.
//   wind-loft.js   실로 짓는 것(관, 풀무 주름, 바람길, 종, 둥근 천장)의 셈      wind-stage.js  보는 눈(Eye)과 그리기(Brush)
//   wind-print.js  판화 껍질(오르간, 나무판, 풀무꾼)                            wind-air.js    바람의 셈과 소리. 악보는 wind-score.js
// 엔진의 실은 첫 실과 마지막 실에만 보이고, 가운데 모양에서는 빛이 0이에요. 앞뒤 자리와는 엔진의 실로 이어져요.
// 3D가 안 되는 기기에서는 같은 셈이 그대로 돌고, 멈춘 그림 위에 누를 자리와 이름표만 얹어요(그림은 test/s10_still.py가 만들어요).
import { cl, ez, mix, sm } from '../gl.js'; import { dyed } from '../shape.js'; import { pull } from '../hands.js';
import { BELL, BX, GILT, GOLD, IVORY, KNOB, Loft, PINK, PIPES, SCALE, mixc } from './wind-loft.js'; import { Brush, EYES, Eye, mixE } from './wind-stage.js'; import { Print, drop as dropPrint, load } from './wind-print.js';
import { Noises, Organ, Treader, Tune, Wind } from './wind-air.js'; import { BPM, HEAD, NOTES } from './wind-score.js';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, DYE = '#f6a5b4', F = 12, PI = Math.PI, clock = () => performance.now();
const T2 = (b, s = '', w = '') => `<p class="b">${b}</p>` + (s && `<p class="s">${s}</p>`) + (w && `<p class="w">${w}</p>`), mix3 = (A, B, t) => A.map((v, i) => mix(v, B[i], t));

// ---- 무대에서 일어나는 일. G는 장면 내내, u는 걸음마다 새로
const loft = new Loft(NOTES), print = new Print(), eye = new Eye(), W = new Wind(), man = new Treader(W); let O = null, T = null, N = null, brush = null, u = {}, me = '', cc = null, time = 0, song = -1, L = [], dot = null, key = null, heard = 0;
// one: 1이면 앞뒤 장면의 실 한 가닥 그대로, 0이면 손잡이와 종을 잇는 줄(to: 가려는 쪽). sky: 1이면 앞뒤 장면의 바탕. tieB 내 실의 밝기. turn 오르간을 돌린 정도. gg 금빛 실이 온 정도, ge 씨실이 된 정도. i 누른 음의 수
const FRESH = { cam: null, home: 'close', one: 0, to: 0, sky: 0, tieB: 1, turn: 0, turnT: 0, gg: 0, ge: 0, gb: 1, kn: [0, 0], tug: 0, rung: 0, i: 0, drain: false, ko: 0, ga: 0, song: 0 };
const G = { ...FRESH, look: '', warm: false, away: false, touch: 0, shot: false }; // away: 자리를 비웠거나 한참 손대지 않아 쉬는 중, touch: 마지막으로 만진 때, shot: 멈춘 그림을 찍는 중(test/s10_still.py)
const want = (o) => Object.assign(loft.want, o), ORGAN = { org: 1, bel: 0, man: 0, bell: 0 }, ALL = { org: 1, bel: 1, man: 1, bell: 1 };

// ---- 화면. 3D가 안 되면 그림을 만든 눈으로 셈해서 이름표와 누를 자리를 그림에 맞춰요. 그림은 가로와 세로 두 벌이고, 처음 열었을 때의 쪽으로 받아요
const asPic = () => box.still || G.shot, TALL = innerWidth / innerHeight < .95, pic = (k) => `a/wind/${k}${TALL ? '-p' : ''}.jpg`;
let box = { x: 0, y: 0, w: 1, h: 1, still: false }; const port = () => (box.still ? TALL : box.w / box.h < .95), low = () => !port() && !asPic() && box.h < 520;
function lens(c) { if (c.world) { box = { x: 0, y: 0, w: c.w, h: c.h, still: false }; return; } const r = TALL ? 9 / 16 : 16 / 9, w = Math.max(c.w, c.h * r), h = w / r; box = { x: (c.w - w) / 2, y: (c.h - h) / 2, w, h, still: true }; }
const px = (P) => { const s = eye.spot(P); return [box.x + s[0] * box.w, box.y + s[1] * box.h]; }, look = (w, h) => eye.look(w, h, calm || asPic());
const FAR = 1.14; // 세로의 멈춘 그림은 휴대폰에서 양옆이, 태블릿에서 위아래가 잘리니 조금 물러서요
const EY = (id) => { const E = EYES[port() ? 'tall' : low() ? 'low' : 'wide']; const o = id === 'turn' ? mixE(E.front, E.side, ez(G.turn)) : E[id]; return asPic() && port() ? { ...o, ht: o.ht * FAR, wd: o.wd * FAR } : o; };
function camTo(c, id, sec) { G.home = id; G.cam = calm || !eye.E ? null : { a: eye.E, t: 0, d: sec }; if (calm) c.st.fade = 0; }
function view(c, dt) { const k = `${port()}${low()}${box.still}`; if (G.look !== k) { G.look = k; G.cam = null; } if (G.cam) { G.cam.t = Math.min(1, G.cam.t + dt / G.cam.d); eye.E = mixE(G.cam.a, EY(G.home), ez(G.cam.t)); if (G.cam.t >= 1) G.cam = null; c.poke(); } else eye.E = EY(G.home); look(box.w, box.h); }

// ---- 이름표와 그늘. 맨 위와 오른쪽 아래의 작은 단추 뒤는 종이를 어둡게 해서 글자가 읽혀요. [{ P 무대의 자리, t 글, y 비켜 놓는 만큼, on 고른 자리 }]. 그림만 보이는 기기에서는 누를 자리의 빛도 여기에 얹어요
const dots = (v) => { const d = Math.max(1, window.devicePixelRatio || 1); return +(Math.round(v * d) / d).toFixed(2); }; // 화면의 점에 맞춰요. 점보다 잘게 옮기면 보이지도 않는데 화면을 매 장 다시 짜요
let layer = null; const act = document.querySelector('#act'), hit = document.querySelector('#hit');
function tags(c) {
  const mark = box.still && dot; if (!layer) { if (G.sky > .99) return; layer = document.createElement('div'); layer.id = 'wl'; layer.setAttribute('aria-hidden', 'true'); layer.innerHTML = '<style>#wl{position:fixed;inset:0;pointer-events:none}#wl>*{position:absolute;left:0;top:0;opacity:0;white-space:nowrap;transition:opacity .25s}#wl span{font-weight:800;font-size:clamp(16px,1.25vw,23px);text-shadow:0 0 3px #000,0 0 8px #000,0 0 16px #000,0 0 16px #000}#wl .on{color:var(--a)}#wl.turn~#tip::before{content:"";position:absolute;inset:-16px -30px;z-index:-1;background:radial-gradient(closest-side,rgba(6,5,5,.62),rgba(6,5,5,.45) 55%,transparent)}#wl b{opacity:1;transition:none;left:auto;right:0}#wl b:nth-of-type(1){left:0;height:96px;background:linear-gradient(180deg,rgba(6,5,5,.90),rgba(6,5,5,.74) 48%,transparent)}#wl b:nth-of-type(2){top:auto;bottom:0;width:min(46vw,620px);height:210px;background:radial-gradient(ellipse 100% 100% at 72% 100%,rgba(6,5,5,.90),rgba(6,5,5,.76) 46%,transparent 78%)}#wl i{width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:radial-gradient(circle,#ffe2dd 0 14%,rgba(255,189,184,.55) 18%,rgba(255,189,184,.16) 46%,transparent 70%)}@media(max-height:519px){#wl b:nth-of-type(1){height:66px}#wl b:nth-of-type(2){height:104px}}@media(prefers-reduced-motion:reduce){#wl>*{transition:none}}</style><b></b><b></b><i></i><span></span><span></span><span></span><span></span>'; document.body.insertBefore(layer, document.querySelector('#top')); layer.all = [...layer.querySelectorAll('span')]; layer.dot = layer.querySelector('i'); layer.dim = [...layer.querySelectorAll('b')]; }
  const { w } = c, up = low() ? 48 : port() ? 70 : 58, put = (el, o, k) => { if (el.o !== o) el.style.opacity = el.o = o; if (k && el.k !== k) el.style.transform = el.k = k; }; if (layer.w !== w) { layer.w = w; for (const el of layer.all) el.t = ''; }
  const on = me === 'w-turn'; if (layer.turn !== on) layer.classList.toggle('turn', layer.turn = on); // 오르간 받침의 밝은 종이 위에 놓이는 안내 글 뒤만 살짝 어둡게
  for (const el of layer.dim) put(el, +(1 - G.sky).toFixed(2));
  layer.all.forEach((el, i) => { const l = L[i]; if (!l) return put(el, 0); if (el.on !== !!l.on) el.classList.toggle('on', el.on = !!l.on); if (el.t !== l.t) { el.textContent = el.t = l.t; el.w = el.offsetWidth; el.h = el.offsetHeight; } const [x, y] = px(l.P); put(el, +(1 - G.one).toFixed(2), `translate(${dots(cl(x - el.w / 2, 8, w - 8 - el.w))}px,${dots(Math.max(up, y + (l.y || 0) - el.h / 2))}px)`); });
  if (mark) { const [x, y] = px(dot); put(layer.dot, 1, `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`); } else put(layer.dot, 0);
}

// ---- 소리. 진짜 오르간을 음 하나씩 녹음한 소리는 바로크 활동의 것을 함께 써요
function voice(c) {
  const { S } = c; if (!O) { O = new Organ(S); T = new Tune(O, NOTES, BPM); N = new Noises(S); } if (!S.ctx || S.deaf) return; O.bus();
  for (const id of ['o8', 'o4']) if (!S.banks[id] && clock() > heard) { heard = clock() + 4000; S.bank(id).then(() => { heard = 0; if (id === 'o8') lost = 0; c.poke(); }).catch(() => { if (id === 'o8') lost++; c.poke(); setTimeout(() => c.poke(), 4100); }); return; }
}
// 오르간 소리가 아직 안 왔으면 알려 줘요. 소리가 왜 안 나는지가 이 장면의 이야기라서, 바람 때문이 아닐 때는 그렇다고 말해야 해요. 기다리지 않고 눌러도 이어지고, 다 받으면 저절로 원래 글로 돌아와요
let lost = 0; const none = (S) => S.on && !S.muted && !S.ready('o8');
const LATE = T2('오르간 소리를<br>받고 있어요.', '다 받으면 관에서 소리가 나요. 조금 기다렸다가 눌러 보세요.'), LOST = T2('오르간 소리를<br>받지 못했어요.', '인터넷을 확인해 주세요. 기다리지 않고 빛나는 관을 눌러 이어 가도 돼요.');
function wait(c, dt) { const out = none(c.S); u.w = out ? (u.w || 0) + dt : 0; if (out && u.w < 1) c.poke(); const say = !out || u.w < .8 ? '' : lost ? LOST : LATE; if (say !== (u.say || '')) { u.say = say; c.text(say || c.step.now); } }
function mum() { if (!T) return; T.stop(); O.hush(); N.rest(); key = null; song = -1; loft.breath = 0; }

// ---- 바람과 멜로디를 무대에 옮겨요
function blow(c, dt) {
  for (const [e] of W.step(dt, song >= 0 || !!key || G.drain)) { if (e === 'land') N.thud(.55, 62); if (e === 'full') N.thud(.75, 88); }
  const up = W.press.some((p, i) => p && W.v[i] < .98 && W.want[i] !== null || W.auto[i]); if (G.away) N.air(0); else N.air(up ? .9 : Math.max(W.flow[0], W.flow[1]) * W.p, up ? 1 : 0); O.step(W.p);
  song = T.step(W.p); if (song >= 0) loft.gone[song] = true; if (key && key.off && clock() >= key.off) letGo();
  loft.p = W.p; loft.v[0] = W.v[0]; loft.v[1] = W.v[1]; loft.flow[0] = W.flow[0]; loft.flow[1] = W.flow[1]; loft.on.fill(0); const lit = (m, v) => { const k = SCALE.indexOf(m); if (k >= 0) loft.on[k] = Math.max(loft.on[k], v); }; if (song >= 0) lit(NOTES[song].m, 1); if (key) lit(SCALE[key.k], W.p > .2 ? 1 : .12); loft.breath = song >= 0 || key && W.p > .2 ? 1 : 0;
  // 풀무꾼: 두 발은 늘 두 막대 위에 있고, 한 발씩 번갈아 밟아요. at[3]은 무릎을 굽힌 정도, at[5]는 몸이 실린 쪽
  const [i, , x] = man.step(G.away ? 0 : dt), e = ez(x), A = loft.at, sd = i ? -1 : 1, k = 1 - Math.exp(-dt * 9); A[3] += (mix(1 - W.v[i], 1 - W.v[1 - i], e) - A[3]) * k; A[5] += (sd * (1 - 2 * e) - A[5]) * k;
  if (key || !G.away && (T.go || man.on) || up || W.auto[0] || G.drain) c.poke();
}
// 오르간 뒤에서 풀무꾼이 바람을 대는 동안 푸가의 첫 주제가 되풀이해 울려요
function hum(dt) { G.song += dt; if (G.song < 1.6 || T.go || G.away) return; if (!u.sung && me === 'w-see' || G.song - dt < 1.6) loft.gone.fill(false); u.sung = true; T.start(T.i || 0, { loop: true }); }

// ---- 앞 장면에서 받은 연지 실 한 가닥. 언제나 한쪽 끝은 내 손, 반대쪽 끝은 누군가의 손에 있어요
const hand = () => [KNOB[0] + G.kn[0], KNOB[1] - .22 + G.kn[1], KNOB[2] + .25];
function strand(b) {
  const f = ez(1 - G.one), asp = box.w / box.h, lo = eye.at(.5 - .085 / asp, 1, 8), hi = eye.at(.5 + .085 / asp, 0, 8), P = [hand(), KNOB, [BELL[0], BELL[1] + .02, BELL[2]]], w0 = mix(.017 * loft.wide, .020 * loft.wide ** .5, f), M = (A, B) => mix3(A, B, f); // 손잡이에서 오르간 뒤의 작은 종까지
  const line = (A, B, k) => { loft.tie(A, B, PINK, k * mix(1.35, 1.5, f) * b, w0, loft.breath * .02 * f, 0); if (f > .3) for (const d of [-1, 1]) loft.tie(A.map((v, i) => v + (i === 1 ? .022 * d : 0)), B.map((v, i) => v + (i === 1 ? .022 * d : 0)), mixc(PINK, IVORY, .3), .4 * b * f * k, w0 * .6, 0, 0); };
  line(M(lo, P[0]), M(hi, P[1]), 1); if (f > .5) for (let k = 0; k < 6; k++) line(mix3(P[1], P[2], k / 6), mix3(P[1], P[2], (k + 1) / 6), (f - .5) * 2 * mix((1 - (k + .5) / 6) ** 1.3 * .6, .95, G.turn)); loft.pink = loft.free.length;
}
// 손잡이: 실로 감은 작은 매듭
function knob(v) { if (v < .01) return; const K = hand(), w = loft.wide ** .5; for (let i = 0; i < 9; i++) { const t = i / 8 * 2 - 1, r = .12 * Math.sqrt(1 - t * t * .75); loft.tie([K[0] - r, K[1] + t * .11, K[2]], [K[0] + r, K[1] + t * .11, K[2]], mixc(GOLD, IVORY, .5 - t * .5), .8 * v, .024 * w, 0, .8); } for (let i = 0; i < 6; i++) { const y = KNOB[1] + .05 * (i - 2.5); loft.tie([KNOB[0] - .16, y, KNOB[2] - .02], [KNOB[0] + .16, y, KNOB[2] - .02], GOLD, .35 * v, .015, 0, .6); } }

// ---- 품삯을 준 이들의 금빛 실. 풀무꾼에게 와 닿고(ge 0), 장면이 끝날 때는 내 실을 가로질러 씨실로 남아요(ge 1)
function gold() {
  if (G.gg < .01) return; const e = ez(G.ge), P = print.chest || [0, 1.9, -8], a = eye.at(port() ? 1.04 : 1.03, .03, 9), v = port() ? .29 : .33;
  for (let j = 0; j < 10; j++) { const k = j % 5 - 2, o = (((j * .7548) % 1) - .5) * .7 / box.h, b = (j < 5 ? (k ? .7 : 1.5) : 0) * (1 - e) + .75 * e; if (b * G.gg * G.gb < .01) continue; loft.tie(mix3([a[0], a[1] + k * .10, a[2]], eye.at(1.04, v - .05 + o, 9), e), mix3([P[0] + k * .02, P[1] + k * .03, P[2]], eye.at(-.04, v + .05 + o, 9), e), GILT, b * G.gg * G.gb, mix(k ? .012 : .020, .0112 * loft.wide ** .5, e), 0, -.2 * (1 - e)); }
}
const names = () => [{ P: print.head || [0, 2.6, -8], t: '풀무꾼', y: -30, on: 1 }, { P: [-1.9, 6.3, -.2], t: '오르간의 뒷면' }, { P: [BX[0], .78, -4.6], t: '풀무', y: 34 }, { P: [BELL[0], BELL[1] - .5, BELL[2]], t: '작은 종', y: 26 }];

// ---- 매 장
const up1 = (c) => W.auto[0] || W.auto[1] || W.press.some(Boolean) || me === 'w-first' || me === 'w-thread' || Math.abs(G.turnT - G.turn) > .002 || loft.ring > .003;
const held = (c) => c.st.held && me !== 'w-first';
function each(c, dt) {
  const { st } = c, o0 = c.step; cc = c; time += dt;
  if (!G.away && idle() > (T && T.go ? 60 : 20) && st.mode !== 'auto') { G.away = true; mum(); } // 한참 손대지 않으면 소리도 풀무꾼도 쉬어요. 만지면 이어져요
  u.t = (u.t || 0) + dt; lens(c); voice(c); if (me !== 'w-thread' || st.p < .985) print.bind(c.world ? c.world.gl : null, c.world); loft.t = eye.t = calm ? 0 : time; loft.free.length = 0; L = []; dot = null;
  if (key && key.mute && !key.off && c.S.on && c.S.ready('o8')) { O.close(key.n); key.n = O.open(SCALE[key.k]); key.mute = false; key.t = clock(); }
  if (me !== 'w-thread' && G.one !== G.to) { G.one = calm ? G.to : G.to ? Math.min(1, G.one + dt / .5) : Math.max(0, G.one - dt / .9); c.poke(); }
  G.turn += (G.turnT - G.turn) * (1 - Math.exp(-dt * (calm ? 30 : held(c) ? 9 : 2.4))); if (Math.abs(G.turnT - G.turn) > .002) c.poke(); view(c, dt); tugged(c, dt); blow(c, dt);
  o0.tick(c, dt); const o = c.step; if (o !== o0) { loft.free.length = 0; L = []; dot = null; if (!o.tick) return; o.tick(c, 0); }
  if (st.mode === 'pull' && o.aim) dot = o.aim(); if (dot && o.hand === keys && !G.shot) { const k = o.goalKey(); loft.on[k] = Math.max(loft.on[k], .16 + .14 * beam()); } G.ga += ((dot ? 1 : 0) - G.ga) * (1 - Math.exp(-dt * 6)); if (Math.abs(G.ga - (dot ? 1 : 0)) > .01) c.poke(); if (dot) G.dot = dot;
  const mv = loft.step(dt, calm) || print.show < 1; if (mv) c.poke(); G.lull = !mv && !key && !up1(c) && song < 0 && !man.on && !G.drain && st.mode === 'pull' && !st.held && st.fade > .98 && G.ga > .98 && G.one === G.to; strand(G.tieB); gold(); G.ko += ((me === 'w-gold' || me === 'w-thread' ? .6 : 1) - G.ko) * (1 - Math.exp(-dt * 5)); knob(G.ko * loft.dim.org * (1 - G.one)); print.pose(loft, eye.C, dt, calm); tags(c);
}
const idle = () => (clock() - G.touch) / 1000, beam = () => (calm ? .5 : .5 + .5 * Math.sin(time * 3.2) * (1 - sm(9, 13, idle()))); // 누를 자리의 숨쉬는 빛은 한참 두면 가만히 있어요
// 다 쓴 것을 그림 장치에서 치워요. 다시 필요하면 저절로 다시 만들어요
function clear() { if (brush) brush.free(); brush = null; print.free(); G.warm = false; }
function paint(c, w, h) {
  const { world, st } = c, first = me === 'w-first', last = me === 'w-thread', bare = first && st.p < .003 && G.tieB < .003; if (last && st.p > .985) { if (brush) clear(); dropPrint(); return world.draw(w, h); } if (bare && (G.warm || !print.ok)) return world.draw(w, h);
  if (G.lull && brush && brush.world === world && brush.at === w + h * 1e5 && !G.shot && (G.odd = !G.odd)) return; // 손을 기다리는 동안에는 누를 자리의 빛만 숨 쉬니 두 장에 한 번만 그려요
  if (!brush || brush.world !== world || brush.gl !== world.gl) { if (brush) brush.free(); brush = new Brush(world); loft.density(world.N > 2000 ? 0 : world.N > 1200 ? 1 : 2); }
  look(w, h); const m = eye.spot(eye.E.at), g = G.one, e = world.spot([0, .05, 0]), y = G.sky, s = G.dot ? eye.spot(G.dot) : [0, 0];
  brush.at = w + h * 1e5; brush.draw(loft, eye, print, { w, h, q: c.q, fade: bare ? 0 : st.fade, bg: { C: eye.E.bg.map((v, i) => mix(v, [.010, .008, .007][i], y)), O: [mix(m[0], e[0], y), mix(1 - m[1], 1 - e[1], y)] }, knots: G.ga > .01 && !G.shot ? [[s[0], s[1], (c.step.hand === keys ? 40 : 46) + 7 * beam(), G.ga * (held(c) ? .6 : 1) * (1 - g)]] : [] });
  if (bare) { G.warm = true; return world.draw(w, h); } if (first || last) world.threads(w, h); // 첫 화면에서 쉬는 동안 한 번 그려 두어서, 당기기 시작할 때 화면이 끊기지 않아요
}

// ---- 걸음에 들어설 때. 이전 장면으로 돌아왔거나 바로 왔으면(jump) 그 걸음까지 온 것처럼 무대를 차려요
function fresh() { mum(); loft.reset(); W.reset(); man.reset(); T.reset(); Object.assign(G, FRESH, { kn: [0, 0] }); }
// 옮겨 가던 것을 모두 끝난 자리로
function snap(c) { G.turn = G.turnT; if (me !== 'w-thread') G.one = G.to; blow(c, 0); for (let i = 0; i < 70; i++) loft.step(.05, true); G.cam = null; G.ko = 1; view(c, 0); }
const into = (f, pre) => (c, jump) => {
  const was = me, mid = jump && was === c.step.id ? G.i : 0; me = c.step.id; u = {}; G.away = false; G.touch = clock(); lens(c); voice(c); O.g = null; const anew = jump || me === 'w-first' || !was; G.look = `${port()}${low()}${box.still}`; if (key) letGo();
  if (anew) { fresh(); want(ORGAN); if (pre) pre(c); } f(c, anew); if (mid && me === 'w-play') sung(Math.min(5, mid)); if (mid && me === 'w-rest') { sung(Math.min(HEAD - 1, mid)); u.i0 = Math.min(6, mid); } if (anew) snap(c); else view(c, 0); hit.setAttribute('aria-label', `${c.step.aria || c.step.tip || c.step.label}. ${c.step.how || '스페이스를 눌러도 돼요'}`);
};
const hide = (c) => { c.st.mode = 'hold'; document.body.classList.add('rest'); act.hidden = true; }; // 다음 걸음까지는 누를 것이 없어요. 단추는 자리만 지켜요
const air = (a, b) => { W.v = [a, b]; W.p = sm(0, .11, a + b); }, sung = (n) => { G.i = n; for (let k = 0; k < NOTES.length; k++) loft.gone[k] = k < n; };

// ---- 손 하나: 관 누르기. 누르고 있는 동안 울리고, 미끄러지면 옆 관으로 옮겨 가요. 짧게 눌러도 귀에 들릴 만큼은 이어져요
const LEAST = 240, TAP = 420, gap = () => Math.abs(px([.57, 3, .26])[0] - px([0, 3, .26])[0]), foot = (k) => [PIPES[k].x, PIPES[k].y + .52, PIPES[k].z + PIPES[k].r];
function pipeUnder(x, y) { let b = -1, d = 1e9; for (let k = 0; k < 7; k++) { const e = Math.abs(px([PIPES[k].x, PIPES[k].y + 1, PIPES[k].z])[0] - x); if (e < d) { d = e; b = k; } } return d < Math.max(30, gap() * .62) && y > px([0, 5.6, 0])[1] - 20 && y < px([0, .75, .3])[1] + 26 ? b : -1; }
function press(c, k) { if (k < 0 || (key && key.k === k && !key.off)) return; if (key) letGo(); key = { k, t: clock(), n: O.open(SCALE[k]), off: 0, mute: !(c.S.on && c.S.ready('o8')) }; if (c.step.hitKey) c.step.hitKey(c, k); c.poke(3); }
function letGo() { if (!key) return; O.close(key.n); key = null; }
const keys = {
  ...pull, home: (c) => { const k = c.step.goalKey ? c.step.goalKey() : -1; return px(foot(k < 0 ? 2 : k)); }, tie(c) { c.lead = []; }, far: () => false, knot() {}, run() {}, beat: () => 0, tipAt: (c) => { const [x, y] = keys.home(c); return [x, y + 34]; },
  down(c, x, y) { u.d = clock(); press(c, c.grab.key ? c.step.goalKey() : pipeUnder(x, y)); },
  move(c, dx, dy) { press(c, pipeUnder(c.grab.x + dx, c.grab.y + dy)); },
  press(c) { if (c.grab.key === 'full' && clock() - u.d > TAP) c.up(); },
  up(c) { if (key && !key.off) key.off = Math.max(clock(), key.t + LEAST); if (c.step.offKey) c.step.offKey(c); return ''; },
  path: () => ({ hold: .45 }),
};
// ---- 손 둘: 손잡이 당기기. 어느 쪽으로든 조금 당기면 종이 울려요. 톡 누르면 저절로 한 번 당겨져요
const unit = () => Math.abs(px([KNOB[0], KNOB[1] - 1, KNOB[2]])[1] - px(KNOB)[1]) || 60;
function ringIt(c) { loft.ring = 1; N.bell(1); if (c.step.rang) c.step.rang(c); c.poke(3); }
function tugged(c, dt) {
  if (G.tug) { const t = (clock() - G.tug) / 1000; G.kn = [0, -.6 * Math.sin(PI * cl(t / .7))]; c.poke(); if (t > .28 && !G.rung) { G.rung = 1; ringIt(c); } if (t > .7) { G.tug = G.rung = 0; G.kn = [0, 0]; } return; }
  if (!(held(c) && c.step.hand === tug)) { G.kn = G.kn.map((v) => v * Math.exp(-dt * 9)); if (Math.hypot(...G.kn) > .004) c.poke(); }
}
const blank = (c, k) => { const was = key; press(c, k); if (key && key !== was) N.thud(.5, 150); };
const side = (c, w, x, y, d) => (port() ? [x, y + (c.h < 640 ? -44 : d)] : [x - 34 - w / 2, y - 14]); // 작은 휴대폰에서는 글에 닿지 않게 위에
const tug = {
  ...pull, home: () => px([KNOB[0], KNOB[1] - .22, KNOB[2] + .25]), tie(c) { c.lead = []; }, far: () => false, knot() {}, run() {}, beat: () => 0, tipAt: (c, w) => side(c, w, ...tug.home(c), 30),
  // 관을 누르면 바람이 없어 소리 없이 흔들리기만 해요. 관을 눌러서 바람이 온 것처럼 보이면 안 되니까요. 톡 눌러 종을 울리는 것은 손잡이 둘레에서만
  down(c, x, y) { const [a, b] = tug.home(), d = c.grab.key ? 0 : Math.hypot(x - a, y - b); u.r = false; u.d = clock(); u.m = 0; u.far = d > Math.max(56, unit()); u.pipe = u.far && pipeUnder(x, y) >= 0; if (u.pipe) blank(c, pipeUnder(x, y)); else if (c.grab.key) { G.tug = clock(); G.rung = 0; } },
  move(c, dx, dy) { if (u.pipe) return blank(c, pipeUnder(c.grab.x + dx, c.grab.y + dy)); const n = unit(), d = Math.hypot(dx, dy) / n, s = Math.min(1, .75 / Math.max(.01, d)); u.m = Math.max(u.m, Math.hypot(dx, dy)); G.tug = 0; G.kn = [dx / n * s, -dy / n * s]; if (d > .42 && !u.r) { u.r = true; ringIt(c); } },
  press(c) { if (c.grab.key === 'full' && !G.tug) c.up(); },
  up(c, cut) { if (u.pipe) { u.pipe = false; return keys.up(c); } if (!cut && !c.grab.key && !u.far && !u.r && u.m < 14 && clock() - u.d < 300) { G.tug = clock(); G.rung = 0; } return ''; },
  path: () => ({ dx: 0, dy: unit() * .8 }),
};
// ---- 손 셋: 오르간 돌리기. 어느 쪽으로 당겨도 뒤가 보여요
const BASE = [0, 1.2, 1.08], spin = { // 잡는 곳: 오르간 받침의 한가운데. 손잡이는 눕힌 화면에서 단추 쪽 그늘에 가려 잘 안 보여요
  ...tug, home: () => px(BASE), tipAt: (c) => { const [x, y] = px(BASE); return [x, y + (port() && c.h >= 640 ? 30 : -46)]; },
  down(c) { u.v = G.turnT; u.d = clock(); u.m = 0; if (c.grab.key) u.k = true; },
  move(c, dx) { u.m = Math.max(u.m, Math.abs(dx)); G.turnT = cl(u.v + Math.abs(dx) / Math.min(c.w * .5, 520)); },
  press(c, dt) { G.turnT = Math.min(1, G.turnT + dt * (c.grab.key === 'full' ? .85 : .6)); if (c.grab.key === 'full' && G.turnT >= 1) c.up(); },
  up(c, cut) { if (!cut && c.grab.key === 'hold' && G.turnT <= .32) return 'on'; G.turnT = !cut && (G.turnT > .32 || (u.m < 14 && clock() - u.d < 300)) ? 1 : 0; return ''; },
  path: (c) => ({ dx: Math.min(c.w * .5, 520) * .8, dy: 0 }),
};
// 자리를 비우거나 한참 두어 멎은 소리는 돌아와서 무엇이든 만지면 이어져요
for (const k of ['pointerdown', 'keydown']) addEventListener(k, () => { G.touch = clock(); if (G.away && cc && cc.step.draw === paint) cc.poke(); G.away = false; }, true);

const WHO = T2('이 바람은<br>누가 보내 줄까요?', '아까 울린 작은 종은 오르간 뒤에 있어요.', '오르간은 1724년쯤 독일에서 찍은 판화를 오렸어요.');
// 다음에 누를 관. 멜로디의 첫머리 열한 음을 차례로 알려 줘요
const nextKey = () => (G.i < HEAD && !G.drain ? SCALE.indexOf(NOTES[G.i].m) : -1);
const play = (c, k) => { if (W.p < .3) { N.thud(.5, 150); return; } if (G.i < HEAD && !G.drain && SCALE[k] === NOTES[G.i].m) { loft.gone[G.i] = true; G.i++; if (c.step.got) c.step.got(c); } };
const STEPS = [
  { id: 'w-first', from: 'first', to: 'mute', lag: () => .5, along: true, tip: '오른쪽으로 당겨 보세요', label: '오른쪽으로 당기기', rest: [.60, .60], port: [.52, .42], dir: [1, 0], len: .34, chord: [43, 50, 55, 58, 62, 67, 70],
    now: T2('이 실의 반대쪽 끝에는<br>누가 있을까요?', '실을 오른쪽으로 당겨서, 바흐가 살던 시대에 그려진 오르간 앞으로 가 봐요.'),
    enter: into(() => { document.body.classList.add('door'); G.to = G.sky = 1; G.tieB = 0; }),
    // 당긴 만큼 오르간이 드러나요. 내 실은 앞 장면의 실과 같은 자리에서 밝기만 넘겨받은 뒤에, 손잡이의 줄이 되러 가요(실이 두 가닥으로 보이지 않게)
    tick(c) { const { p } = c.st, w = c.world; G.sky = 1 - ez(p); loft.dim.org = loft.want.org = sm(.04, 1, p); let d = 0; if (w) for (let i = 0; i < w.N; i += 280) d += w.W.D[i * 4] / Math.ceil(w.N / 280); G.tieB = w ? cl(d) : 1; G.to = (w ? d : p) > .93 ? 0 : 1; if (w) w.W.ln *= G.one; } },
  { id: 'w-mute', hand: keys, tip: '여기를 누르세요', label: '관 누르기', how: '스페이스를 누르면 관이 눌려요', now: T2('관을 하나 눌러 보세요.', '진짜 오르간은 건반을 누르지만, 여기서는 관을 바로 눌러요.'),
    enter: into(() => { G.to = G.sky = 0; G.tieB = 1; want(ORGAN); }), goalKey: () => 2, aim: () => foot(2),
    hitKey(c) { N.thud(.5, 150); if (u.n) return; u.n = u.t || .001; c.text(T2('소리가 나지 않아요.', '오르간은 관에 바람이 들어와야 소리를 내요.')); }, offKey(c) { if (u.n) hide(c); },
    tick(c) { if (u.n) { c.poke(); if (u.t - u.n > 4.4 && !c.st.held) c.next(); } } },
  { id: 'w-pull', to: 'wind', hand: tug, tip: '아래로 당기세요', label: '손잡이 당기기', how: '스페이스를 누르면 손잡이가 당겨져요', now: T2('손잡이를 당겨<br>작은 종을 울려 보세요.', '종소리는 바람을 보내 달라는 신호예요.'), aim: hand,
    enter: into(() => {}), rang(c) { if (u.n) return; u.n = u.t || .001; c.text(T2('오르간 뒤에서<br>누군가 바람을 보내 줘요.')); hide(c); },
    tick(c) { c.st.p = Math.max(c.st.p, W.p * .995); if (!u.n) return; c.poke(); const t = u.t - u.n; if (t > .9 && !u.a) { u.a = true; W.auto[0] = 1; } if (t > 3.8) c.next(); } },
  // 여섯째 음을 누르는 동안 바람이 다해요. 천천히 누르면 그보다 먼저 다하기도 해요
  { id: 'w-play', to: 'spent', hand: keys, tip: '여기를 꾹 누르세요', label: '빛나는 관 누르기', how: '스페이스를 누르고 있으면 다음 음이 울려요', now: T2('빛나는 관을<br>차례로 눌러 보세요.', '누르고 있는 동안 소리가 이어져요. 관 여섯 개로 바흐의 〈푸가 사단조〉가 시작되는 열한 음을 연주해요.'),
    enter: into(() => { G.i = 0; G.drain = false; }, () => air(1, 0)), goalKey: nextKey, aim: () => (nextKey() < 0 ? null : foot(nextKey())), hitKey: play,
    got() { if (G.i === 6) { air(.13, 0); G.drain = true; } },
    tick(c, dt) { wait(c, dt); c.st.p = G.drain ? .5 + .5 * (1 - W.p) : G.i / 12; if (u.t > .3 && W.p < .22) { G.drain = false; c.next(); } } },
  { id: 'w-again', to: 'back', hand: tug, tip: '아래로 당기세요', label: '손잡이 당기기', how: '스페이스를 누르면 손잡이가 당겨져요', now: T2('바람이 다하자<br>소리도 끊겼어요.', '모아 둔 바람을 다 썼어요. 종을 다시 울려 바람을 불러 보세요.'), aim: hand,
    enter: into(() => {}, () => { sung(6); }), rang(c) { if (u.n) return; u.n = u.t || .001; hide(c); },
    tick(c) { c.st.p = Math.max(c.st.p, u.n ? W.p * .995 : 0); if (!u.n) return; c.poke(); if (u.t - u.n > .8) man.begin(); if (W.p > .8) c.next(); } },
  { id: 'w-rest', to: 'half', hand: keys, tip: '여기를 꾹 누르세요', label: '빛나는 관 누르기', how: '스페이스를 누르고 있으면 다음 음이 울려요', now: T2('바람이 다시 와요.', '남은 음을 이어서 눌러 보세요.'),
    enter: into(() => { man.begin(); u.i0 = G.i; }, () => { sung(6); air(1, .5); }), goalKey: nextKey, aim: () => (nextKey() < 0 ? null : foot(nextKey())), hitKey: play,
    offKey(c) { if (G.i < HEAD || u.n) return; u.n = u.t || .001; c.text(T2('바흐의 푸가가 시작되는<br>열한 음을 연주했어요.')); hide(c); },
    tick(c, dt) { if (!u.n) wait(c, dt); c.st.p = (G.i - u.i0) / (HEAD - u.i0) * .995; if (u.n) { c.poke(); if (u.t - u.n > 3.4) c.next(); } } },
  { id: 'w-see', to: 'front', auto: 3, now: WHO, enter: into((c) => { camTo(c, 'front', 3); G.song = 0; man.begin(); }, () => { sung(HEAD); air(1, .5); }), tick(c, dt) { hum(dt); } },
  { id: 'w-turn', to: 'behind', hand: spin, tip: '옆으로 당겨 뒤를 보세요', label: '뒤쪽 보기', how: '스페이스를 누르고 있으면 오르간이 돌아가요', now: WHO, aim: () => (G.turnT < .1 || G.turn < .5 ? BASE : null),
    enter: into(() => { G.turnT = 0; man.begin(); if (!G.cam) G.home = 'turn'; }, () => { G.home = 'turn'; G.song = 1.7; sung(G.shot ? 99 : 0); air(1, .5); }),
    tick(c, dt) { hum(dt); if (!G.cam) G.home = 'turn'; const t = G.turn; want({ bel: sm(.12, .5, t), man: sm(.3, .65, t), bell: sm(.12, .5, t) }); c.st.p = t * .995; if (G.turnT >= .98 && t > .94) c.next(); } },
  { id: 'w-end', to: 'end', auto: .6, stay: true, button: '이어서', now: T2('반대쪽 끝에는<br>바람을 넣는 사람이 있었어요.', '이런 사람을 풀무꾼이라고 해요. 막대를 밟아 커다란 바람 주머니인 풀무를 채우고 있어요.<br>풀무꾼은 옛 판화처럼 보이게 AI로 새로 그렸어요.'),
    enter: into(() => { G.home = 'side'; G.turnT = 1; want(ALL); man.begin(); }, () => { G.song = 1.7; sung(99); air(1, .5); }), tick(c, dt) { hum(dt); L = names(); } },
  { id: 'w-gold', to: 'gold', auto: 3.4, stay: true, button: '이어서', now: T2('새로 온 금빛 실의 끝에는<br>품삯을 준 교회가 있어요.', '1705년 독일 베르벤의 교회는 그때 독일 돈으로 오르간 연주자에게 13탈러 12그로셴, 풀무꾼에게 4탈러 3그로셴을 주었어요. 도시가 품삯을 준 곳도 있어요.', '바흐가 일하던 교회의 기록은 아니에요. 새로 그린 풀무꾼과 오르간 판화를 한자리에 둔 장면은 상상이에요.'),
    enter: into((c) => { G.turnT = 1; want(ALL); man.begin(); camTo(c, 'near', 3.4); [55, 58, 62, 67, 70, 74].forEach((m, k) => c.note(m, .42 - k * .02, { t: c.S.now + .2 + k * .13, dur: 2.4 })); }, () => { G.song = 1.7; sung(99); air(1, .5); G.home = 'near'; }),
    tick(c, dt) { hum(dt); G.gg += (1 - G.gg) * (1 - Math.exp(-dt * (calm ? 30 : 2.2))); L = names().slice(0, 1); } },
  // 다시 실 한 가닥으로. 내 실은 그대로 남고, 품삯을 준 이들의 금빛 실이 그 실을 가로질러요
  { id: 'w-thread', to: 'last', auto: 5, stay: calm, button: '이어서', lag: () => 1, now: T2('품삯을 준 교회와 도시의 실도<br>한 가닥 남았어요.'),
    enter: into((c) => { mum(); man.on = false; W.want = [null, null]; G.keep = { ...loft.dim }; [55, 62, 67, 70, 74].forEach((m, k) => c.note(m, .5, { t: c.S.now + .4 + k * .7, dur: 2 })); }, () => { sung(99); air(1, .5); G.turnT = 1; G.home = 'near'; G.gg = 1; want(ALL); }),
    tick(c) { const { p } = c.st, w = c.world, k = 1 - ez(p / .42); if (u.t < .02 && !u.k) { u.k = true; G.keep = { ...loft.want }; } for (const id in loft.dim) loft.dim[id] = loft.want[id] = G.keep[id] * k; G.one = G.sky = ez((p - .04) / .46); G.ge = calm ? 1 : ez((p - .08) / .50); G.gb = calm ? 1 : 1 - ez((p - .90) / .08); let d = 0; if (w) for (let i = 0; i < w.N; i += 280) d += w.W.D[i * 4] / Math.ceil(w.N / 280); G.tieB = w ? 1 - cl(d) : 1; } },
];

// 가운데 모양에서는 엔진의 실이 어두워요. 자리는 한 가닥 그대로라서, 앞뒤에서 저절로 스며 나오고 스며들어요
const line = dyed(DYE), dark = (k) => ({ ...line, still: pic(k), make: (n) => { const o = line.make(n); for (let i = 0; i < n; i++) o[i * F + 7] = 0; return o; } });
// dir: 관과 손잡이에는 엔진의 흔들리는 매듭이 없으니, 매듭이 흔들리느라 화면을 계속 그리지 않게 해요
export default {
  shapes: { first: { ...line, still: pic('first') }, ...Object.fromEntries(['mute', 'wind', 'spent', 'back', 'half', 'front', 'behind', 'end', 'gold'].map((k) => [k, dark(k === 'behind' ? 'end' : k)])), last: { ...line, still: pic('last') } },
  steps: STEPS.map((o) => ({ ...(o.hand && { dir: [0, 0] }), ...o, frame: (c, dt) => { print.ready = () => c.poke(2); each(c, dt); }, draw: paint })),
  need: (c) => { load().catch(() => {}); c.S.warm('o8', 'o4'); },
  hush: () => { G.away = true; mum(); L = []; dot = null; if (layer) layer.classList.toggle('turn', layer.turn = false); if (layer) for (const el of [...layer.all, layer.dot, ...layer.dim]) el.style.opacity = el.o = 0; clear(); },
};
// 시험이 들여다보는 자리(test/s10*.py)
export const peek = () => ({ id: me, p: W.p, v: [...W.v], i: G.i, song, one: G.one, tieB: G.tieB, turn: G.turn, dim: { ...loft.dim }, ok: print.ok, n: brush ? brush.W.n : 0, cap: brush ? brush.W.N : 0, lite: loft.lite, live: O ? O.live.size : 0, knob: tug.home(), pipes: PIPES.map((_, k) => px(foot(k))), go: loft.go.reduce((a, b) => a + b, 0), away: G.away });
export { G, W, loft, print, eye, NOTES };
