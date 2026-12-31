// 작곡가가 나타나 말을 건네는 한 토막(S14 '가 초상이 모여요'). 들어갈 때 두 문장, 나올 때 한 문장이고 그 밖의 설명은 없어요.
// 활동 파일이 맨 아래 내보내는 것에 ...composer('곡')을 더하면 문(gate.js)이 불러요. 글, 초상, 근거는 people.js, 그리기는 meet.js, 모양은 talk.css에 있어요.
//   pull  문에서 당기는 동안: 당긴 만큼 실의 반대쪽 끝에 초상이 모여요. 놓치면 흩어져요
//   meet  실을 놓은 뒤: 두 문장을 읽고 단추를 누르거나 한 번 더 당기면 작곡가가 실을 놓고 물러나요.
//         실이 다시 늘어지면 문의 글(gates.js의 met)이 떠서 기다려요. 단추를 누르거나 실을 당겨야 활동이 열려요. 작곡가가 '반대쪽 끝은 누가 잡고 있을까'의 답으로 읽히지 않게 하려는 차례예요
//         활동을 하다 돌아와 다시 들어갈 때는 이미 읽은 글이라 두 문장이 한꺼번에 뜨고 물음은 되풀이하지 않아요
//   part  활동에서 나와 실 한 가닥이 된 뒤: 장르에서 들을 것 한 문장. 건너뛴 활동에서는 나오지 않아요
// 처음 듣는 곡(4차시 unheard.js)은 이름이 답의 실마리라 ...unnamed를 더해요. 답을 고른 곡마다 색이 빠지고 작곡가가 나타나, 두 문장과 한 문장을 그 자리에서 차례로 말하고 물러나요. 그러고 나면 다음 문제로 물들어요
import { state as G, app, lit, plain, rest } from './gate.js'; import { Meet, cl, mix, ez } from './meet.js'; import { PEOPLE, PIECES, GENRE_MEMO } from './people.js';

const IVORY = [1, .93, .80], $ = (s) => document.querySelector(s), body = document.body, ims = {}, known = new Set(); // known 이 학생이 이미 만난 곡(창이 열려 있는 동안만. 선생님 화면은 다음 반이 볼 수 있어서 늘 처음처럼)
document.addEventListener('classroom:switch', () => known.clear());
const T = { on: false, k: 0, M: null, world: null, up: null, heavy: 0 }; let el, tale, face, cord, bt;
function dom() {
  if (el) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./talk.css', import.meta.url).href; l.onload = () => { T.css = 1; document.fonts.load('800 20px Say').catch(() => {}); }; document.head.append(l);
  el = document.createElement('section'); el.id = 'tell'; el.setAttribute('aria-label', '작곡가'); el.innerHTML = '<div class="face" role="img"><img alt="" hidden></div><i class="cord"></i><div class="tale"></div><button type="button" hidden></button>'; [face, cord, tale, bt] = el.children; body.append(el);
  bt.onclick = () => go(); bt.onkeydown = (e) => { if (e.repeat) e.preventDefault(); }; el.oncontextmenu = (e) => e.preventDefault(); // 문의 단추를 누르고 있던 자판이 되풀이되며 이 단추까지 누르지 않게
}
const load = (src) => ims[src] || (ims[src] = new Promise((ok, no) => { const im = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => ok(im)); im.onerror = () => { delete ims[src]; no(new Error('초상을 못 불러왔어요')); }; im.src = new URL(src, import.meta.url).href; }));

function start(piece, side) {
  off(); dom(); const P = PIECES[piece], H = { ...PEOPLE[P.who], ...(side === 'out' && PEOPLE[P.who].out) }, k = ++T.k; Object.assign(T, { on: true, piece, side, turn: 0, P, H, im: null, ready: false, hush: true, p: 0, v: 0, to: 0, q: 0, t: 0, at: 0, said: 0, open: 0, ask: 0, label: '', away: false, beat: 0, then: null, done: false, moved: 0, again: side === 'in' && known.has(piece) && !(app() && app().T), drag: null, L: null, rang: false }); el.hidden = false; face.setAttribute('aria-label', H.alt);
  load(H.src).then((im) => { if (T.k !== k) return; T.im = im; T.ready = true; if (T.M && T.p > .31) { T.p = .31; T.v = 0; } /* 글이 먼저 떴으면 그때부터 모여요 */ }, () => { if (T.k === k) T.ready = true; }); // 그림이 안 와도 글로 이어 가요
}
// 그만두거나 다 끝났을 때. gate.js가 다른 자리로 떠날 때도 불러요
function off() { T.on = false; T.k++; Object.assign(G, { end: null, last: null, loose: false, face: null, ears: null, rest: 0 }); body.classList.remove('telling', 'faced'); if (el) { el.hidden = true; bt.hidden = true; tale.replaceChildren(); tale.className = 'tale'; face.style.opacity = cord.style.opacity = 0; } }
G.off = off;

// 초상과 매듭의 자리. 글은 왼쪽 아래, 초상은 오른쪽(세로 화면에서는 위)
function room(w, h) { // 세로 화면에서 아래의 글이 차지하는 높이. 매듭과 초상이 글 위로 내려오지 않게
  if (!T.css) return 0; const key = [w, h, T.P.title, document.documentElement.hasAttribute('data-board'), document.fonts.status].join(); if (T.key === key) return T.room;
  const g = document.createElement('div'); g.className = 'tale'; g.style.visibility = 'hidden'; el.append(g); T.room = Math.max(...[T.P.tell.in, [T.P.tell.out]].map((L) => { g.innerHTML = L.map((x) => `<p>${x}</p>`).join(''); return h - g.offsetTop; })); g.remove(); T.key = key; return T.room;
}
function lay({ w, h }) {
  const [iw, ih] = T.H.size, ar = iw / ih, L = T.L = {}, tall = w / h < .95; let pw, ph;
  if (T.H.paper) { // 옛 악보: 몸이 없으니 아래에 붙이지 않고 글과 나란히 띄워요
    const low = tall ? h * .903 - room(w, h) - 26 : h; pw = Math.min((tall ? 1.02 : .60) * w, (tall ? low - .11 * h : .94 * h) * ar); ph = pw / ar; const y = tall ? .06 * h + .40 * Math.max(0, low - .06 * h - ph) : .44 * (h - ph); L.pic = [w - pw * (tall ? .99 : .985), y, pw, ph]; L.hold = tall ? [.15 * w, Math.min(low + .03 * h, y + ph + .13 * h)] : [(h <= 560 ? .375 : .345) * w, .84 * h];
  } else if (tall) { ph = Math.max(.3 * h, Math.min(.60 * h, w * 1.02 / ar, h * .903 - room(w, h) - 26)); pw = ph * ar; L.pic = [w - pw + .02 * w, .052 * h, pw, ph]; L.hold = [.15 * w, L.pic[1] + ph + .045 * h]; }
  else { ph = Math.min(1.06 * h, .60 * w / ar); pw = ph * ar; L.pic = [Math.min(w - pw * .98, .70 * w - pw / 2), Math.max(-.02 * h, h - ph), pw, ph]; L.hold = [(h <= 560 ? .375 : .345) * w, .84 * h]; }
  L.hand = [L.pic[0] + pw * T.H.hand[0], L.pic[1] + ph * T.H.hand[1]]; return L;
}
// 실의 먼 끝은 작곡가의 손에
const tie = (e) => { const f = T.L.hand; G.end = { e, f, d: Math.max(1, Math.hypot(f[0] - e[0], f[1] - e[1])) }; };

// 그림 장치가 새로 만들어졌으면(가벼운 화면, 돌아온 장치) 그리는 도구도 새로 만들어요. WebGL2가 없으면 멈춘 초상으로
function tools(c) {
  const { world } = c, A = app(); if (T.world !== world) { if (T.M && !T.M.gl.isContextLost()) T.M.free(); T.M = T.up = null; T.world = world; if (world && world.gl.two) try { plain(world.gl); T.M = new Meet(world.gl, { lite: !!(A && A.lite) }); } catch (e) { console.warn(e); } }
  if (T.M && T.im && T.up !== T.im) { T.M.picture(T.im); T.up = T.im; } return T.M;
}
function step(c, dt) {
  lay(c); T.t += dt; if (T.p > 0 && T.p < 1 && T.heavy < 5) T.heavy = c.gap > 45 ? T.heavy + 1 : 0; /* [S12] 모이는 동안 다섯 장이 잇따라 느리면 그 뒤로는 반 크기로 그려요(meet.js의 fan). 멈추면 제 크기예요 */ const g = T.ready || T.t > 1.5 ? T.to : Math.min(T.to, .2);
  if (c.calm) { T.p = g; T.v = 0; } else { for (let k = 0; k < 2; k++) { T.v += ((g - T.p) * 38.4 - T.v * 10.85) * dt / 2; T.p = cl(T.p + T.v * dt / 2); } if (g === 1 && T.p > .992) T.p = 1; }
  if (T.away) T.q = c.calm ? 1 : Math.min(1, T.q + dt * 1.25);
  if (T.turn === 1 && (c.calm || T.t - T.at > .4)) { T.turn = 2; tale.replaceChildren(); tale.className = 'tale'; T.label = T.last; } // 처음 듣는 곡: 두 문장이 걷히고 한 문장
  const two = T.side !== 'out' && !T.turn, lines = two ? T.P.tell.in : [T.P.tell.out], at = T.side === 'out' ? [.72] : T.again ? [.40, .40] : [.40, .90];
  if (!T.hush && !T.away && T.turn !== 1 && T.said < lines.length && T.p >= at[T.said] && (!T.said || c.calm || T.again || T.t - T.at > .9)) { if (!T.said) app().tell(lines.join(' ')); put(lines[T.said]); if (two) c.note(bell(c)[3 + T.said * 2], .4, { dur: 2.4 }); T.said++; T.at = T.t; if (T.said === lines.length) ask(T.label); }
  body.classList.toggle('faced', T.p > .3 && T.q < .5); if (!tools(c)) still(c); else if (!face.firstChild.hidden) { face.firstChild.hidden = true; cord.style.opacity = 0; }
}
const bell = (c) => c.step.chord || c.step.bell; // 문의 화음. '지금까지 내 실'에서 이어 들어갈 때는 그 문의 화음을 따로 받아요(mine.js)
const put = (html) => { const p = document.createElement('p'); p.innerHTML = html; tale.append(p); };
// 3D나 WebGL2 없이: 멈춘 초상과 곧은 줄 하나
function still({ hand: H, step }) {
  const { pic: [x, y, w, h], hand: f } = T.L, o = T.away ? 0 : ez(T.p), im = face.firstChild; if (!T.im) im.hidden = true; /* 앞 사람의 얼굴이 남지 않게 */ else if (im.hidden || im.src !== T.im.src) { im.src = T.im.src; im.hidden = false; } Object.assign(face.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', opacity: o });
  const col = T.side === 'out' ? step.row.color : G.c0; Object.assign(cord.style, { background: col ? `rgb(${lit(col).map((v) => Math.round(v * 255))})` : '', width: Math.hypot(f[0] - H.x, f[1] - H.y) + 'px', transform: `translate(${H.x}px,${H.y}px) rotate(${Math.atan2(f[1] - H.y, f[0] - H.x)}rad)`, opacity: o });
}
// 초상은 실보다 먼저 그려요
function paint(c) {
  const { hand: H, world } = c, { M } = T, k = [H.x, H.y], out = 1 - ez(T.q), side = T.side === 'out'; if (!world || !T.on || !T.L) return; const A = app(), slow = c.calm || (A && A.lite);
  if (G.ears && (!T.away || T.then)) world.knot = [H.x / c.w, H.y / c.h, (T.drag ? 46 : 40 + (slow ? 0 : 5 * Math.sin(c.T * 2))) * c.q, T.drag ? .9 : .75]; if (!M || T.p <= .001 || out <= .003) return;
  const cv = M.gl.canvas, tint = side ? lit(c.step.row.color) : IVORY; M.lite = !!(A && A.lite) || world.N < 2800 || T.heavy > 4; M.begin(cv.width, cv.height, cv.width / c.w); if (T.im && T.up === T.im) M.fan({ knot: k, hand: T.L.hand, pic: T.L.pic, p: T.p * (1 - .9 * ez(T.q)), a: cl(T.p * 5) * out, tint, dye: side ? .5 : 0 }); if (side || T.turn) hints(c, k, side ? tint : lit(G.c0)); M.flush(); plain(M.gl);
}
// 나올 때 실이 들을 것을 보여 줘요: 빛이 작곡가의 손에서 내 손으로 걸어와요. 첫 바퀴만 소리가 나요
function hints(c, k, tint) {
  const B = T.P.hint, f = T.L.hand, m = Math.hypot(f[0] - k[0], f[1] - k[1]) || 1, wide = Math.max(6, c.h * .011) / m, row = (l) => [f[0] - (f[1] - k[1]) * wide * l, f[1] + (f[0] - k[0]) * wide * l]; if (!B || !T.said || T.away) return; const since = T.t - T.at, t = c.calm ? 1.6 : since % B.sec;
  if (!T.rang) { T.rang = true; const { S } = c; for (const [bank, m, at, dur, v] of B.sound || []) if (S.ready(bank)) S.play(bank, m, { t: S.now + at, v, bus: 'main', dur }); }
  for (const [s, len, l = 0] of B.beads) { const a = (t - s) / 1.25; if (a > 0 && a < 1) T.M.line(k, l ? row(l) : f, { col: l && B.two ? lit(B.two) : tint, b: .02, w: 1.4, bead: 1 - a, len: Math.max(.012, len * .8) }); }
  if (B.stay && (t > B.stay || c.calm)) { const u = c.calm ? 1 : ez(cl((t - B.stay) / 1.1)) * ez(cl((B.sec - t) / .8)); T.M.line(k, f, { col: tint.map((v) => v * u), b: .55, w: 2.2, bead: .5, len: mix(.02, .34, u), vib: c.calm ? 0 : 1.6 * u }); }
}

// ---- 읽는 동안의 손과 자판: 단추, 스페이스와 엔터, 실을 한 번 더 당기기. 작곡가가 물러나 실이 늘어진 뒤에도 똑같아요
const busy = () => !!$('#index:not([hidden]), .cr-veil, dialog[open]');
function listen(c, label) {
  T.hush = false; T.to = 1; T.label = label; body.classList.add('telling');
  G.ears = {
    down(e) { if (T.away && !T.then) return; T.drag = { x: e.clientX, y: e.clientY, dx: 0, dy: 0, tp: 0, n: 0 }; G.rest = 0; },
    move(e) { const d = T.drag; if (!d) return; d.dx = e.clientX - d.x; d.dy = e.clientY - d.y; d.tp = cl(Math.hypot(d.dx, d.dy) / (.30 * c.span())); const n = Math.round(d.tp * 6); if (n > d.n) c.note(bell(c)[n], .42, { dur: 2.6 }); d.n = n; },
    up(cut) { const d = T.drag; T.drag = null; T.moved = T.t; if (d && !cut && d.tp > .5) go(true); },
    key(e) { if ((e.key !== ' ' && e.key !== 'Enter') || e.ctrlKey || e.altKey || e.metaKey || (e.target.closest && e.target.closest('button, a, summary')) || busy()) return; e.preventDefault(); if (!e.repeat) go(); },
  };
}
// 글이 다 뜬 뒤에 단추를 내놓아요. 다른 것을 만지고 있지 않으면 초점도 옮겨요
function ask(label) { T.ask = T.open = performance.now(); bt.textContent = label; bt.hidden = false; const a = document.activeElement; if (!busy() && (!a || a === body || a.closest('#nav, #hud, #lsay, #hit') || a.offsetParent === null)) bt.focus({ preventScroll: true }); }
// 누르면 다음으로: 두 문장에서는 작곡가가 실을 놓고 물러나고, 물러난 뒤의 글에서는 활동이 열려요. 단추를 잇달아 두드리는 동안(길어도 2.5초)은 받지 않아서 글이 읽기 전에 지나가지 않아요
function go(pulled) {
  const now = performance.now(), fast = now - T.open < 450 && now - T.ask < 2500; T.open = now; if (!T.on || !G.ears || !T.ask || (fast && !pulled)) return; T.ask = 0; const f = document.activeElement === bt; bt.hidden = true; if (f && $('#hit')) $('#hit').focus({ preventScroll: true });
  if (T.away) T.done = true; else { tale.classList.add('off'); if (T.side === 'after' && !T.turn) Object.assign(T, { turn: 1, said: 0, at: T.t }); else T.away = true; }
}

// 읽는 동안의 한 장. 작곡가가 실을 놓고 나면(loose) beat가 흘러요. 그때 다시 당기면 문에서처럼 당긴 만큼 실이 펴지고 곡의 색이 스며요
function hold(c, dt) {
  step(c, dt); const d = T.drag, A = app(), o = G.loose ? rest(c).at : T.L.hold, e = [o[0] + (d ? d.dx : 0), o[1] + (d ? d.dy : 0)], { hand: H } = c; if (d) { H.x = e[0]; H.y = e[1]; H.vx = H.vy = 0; } if (d || !T.done) G.zt = d ? .16 * ez(d.tp) : 0;
  if (!G.loose) { tie(e); if (T.q > .5) { G.last = G.end; G.end = null; G.loose = {}; } }
  else { T.beat += dt; if (!d && G.mv < .05) G.last = null; if (!T.done) { G.loose = { e: d && e, tp: d ? d.tp : 0 }; if (T.then) G.tint += ((d && G.c1 ? cl((d.tp - .06) / .62) : 0) - G.tint) * (1 - Math.exp(-dt * 10)); } } G.face = paint;
  G.rest = T.p === 1 && T.said && !d && T.t - Math.max(T.at, T.moved) > 1.2 && (!T.away || (T.ask && G.mv < .02)) ? (c.calm ? 400 : T.side === 'out' || T.turn ? (A.lite ? 28 : 0) : A.lite ? 400 : 60) : 0;
}

// 실 한 가닥이 된 뒤 작곡가가 말하고 물러날 때까지의 한 장. 다 끝나면 true
function bye(c, dt, piece, side) {
  if (!T.on || T.side !== side) { start(piece, side); T.last = app().nth ? '다음 문제' : '다음'; app().paint(G.dark, true); listen(c, '다음'); G.last = null; }
  hold(c, dt); if (!G.loose || (G.mv > .05 && T.beat < 1.5)) return false; off(); return true;
}
export function composer(piece) {
  return {
    pull(c, dt) {
      if (!T.on || T.piece !== piece || T.side !== 'in') start(piece, 'in'); T.to = c.st.held ? cl(c.st.tp) : 0; step(c, dt); tie([c.hand.x, c.hand.y]); G.face = paint;
      const r = rest(c).at, [x, y] = T.L.hold, m = Math.hypot(x - r[0], y - r[1]) || 1; G.way = [(x - r[0]) / m, (y - r[1]) / m]; if (Math.abs(T.to - T.p) > .002 || Math.abs(T.v) > .004) c.poke();
    },
    meet(c, dt) {
      if (!T.on || T.piece !== piece || T.side !== 'in') start(piece, 'in'); if (T.hush) listen(c, '다음'); hold(c, dt); if (!G.loose) return false;
      // 작곡가는 물러났고 실은 늘어졌어요. 이제 문의 글이 떠서 기다려요. 글이 없거나 이미 만난 곡이면 바로 이어 가요
      if (T.then === null) { const [t, label] = T.again ? [] : [].concat(c.step.met || []); T.then = !!t; if (t) { tale.replaceChildren(); tale.className = 'tale then'; tale.insertAdjacentHTML('beforeend', t); app().tell(tale.innerText); T.label = label || `${T.P.title}${ro(T.P.title)} 들어가기`; T.at = T.t; } }
      if (T.then && T.label && T.beat > .6) { ask(T.label); T.label = ''; }
      if (T.then ? !T.done : T.beat < .5) return false; known.add(piece); off(); const o = PEOPLE[PIECES[piece].who].out; if (o) setTimeout(() => load(o.src).catch(() => {}), 6000); /* 나올 때의 악보는 활동하는 동안 받아만 둬요. 활동의 소리를 먼저 받게 조금 뒤에 */ return true;
    },
    part: (c, dt) => !app().D.done[c.step.row.id] || bye(c, dt, piece, 'out'),
  };
}
// 이름을 모르고 들은 곡: 방금 답을 고른 곡(App.heard, listen.js가 적어요)의 작곡가. between은 문제와 문제 사이, part는 마지막 문제 뒤
const heard = (c, dt) => { const A = app(); if (!A.heard) return true; if (!bye(c, dt, A.heard, 'after')) return false; A.heard = ''; if (A.D.found.meet) { delete A.D.found.meet; A.store.save(); } /* 다 만났어요(listen.js) */ return true; };
export const unnamed = { between: heard, part: heard };
// 답을 고른 뒤에야 그 곡의 초상을 받아 둬요(먼저 받으면 답의 실마리가 돼요)
export const ready = (piece) => { load(PEOPLE[PIECES[piece].who].src).catch(() => {}); };
// 활동의 수업 메모 뒤에 붙이는 것(submit.js의 NOTE 차례로 '작곡가', '장르'). 학생 화면과 칠판에는 나오지 않아요
export const memos = (piece, genre) => { const g = GENRE_MEMO[genre], one = (p) => PIECES[p].memo.join(' '); return ['', '', '', Array.isArray(piece) ? piece.map((p, i) => `${i + 1}번 ${PIECES[p].title}: ${one(p)}`).join(' ') : one(piece), g ? `${g.head} ${g.notes.map((x) => x.text).join(' ')}` : '']; };
// '으로'와 '로': 이름의 마지막 한글 받침에 맞춰요(ㄹ 받침과 받침 없는 글자는 '로')
export const ro = (t) => { const h = [...t].filter((x) => x >= '가' && x <= '힣').pop(), j = h ? (h.charCodeAt(0) - 0xac00) % 28 : 0; return j && j !== 8 ? '으로' : '로'; };
