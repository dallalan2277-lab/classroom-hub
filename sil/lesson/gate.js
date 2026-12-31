// 문: 실 한 가닥(어두운 화면)에서 활동(물든 화면)으로 들어가고 나와요. 선생님이 고르신 '가'예요(S2 시안 sil/lab/seam/main.js에서 옮김).
// 당긴 실에서 곡의 색이 번져 화면이 물들고, 나올 때 색이 빠져 실에만 남아요. 순서 파일의 활동 줄(kind act, send)마다 이 문이 하나씩 서요.
//   gate(row)   엔진(js/main.js)이 받아 가는 장면. 걸음 하나이고 손짓은 아래의 tug예요
//   frame(c,dt) st.mode가 'act'인 동안(들어가기, 활동, 나오기) 엔진이 매 장 불러요
//   direct(c,k) 당기지 않고 바로 활동의 k번째 단계로(차례, 주소)
import { cl, ez } from '../js/gl.js'; import { thread, dyed } from '../js/shape.js'; import { ORDER } from '../js/order.js'; import { Dye } from './dye.js'; import { did, unsent, flying } from './submit.js';

export const FIRST = '<p class="b">실 한 가닥이<br>남았어요.</p><p class="b">반대쪽 끝은<br>누가 잡고 있을까요?</p>';
const BACK = '<p class="b">실 한 가닥으로<br>돌아왔어요.</p>', LOAD = '<p class="b">활동을 받고 있어요.</p>', LOST = '<p class="b">활동을 받지 못했어요.</p><p class="s">인터넷을 확인하고 실을 다시 당겨 보세요.</p>';
const NS = 10, REACH = 3, THIN = .012, IVORY = [1, .93, .80], NIGHT = [.043, .039, .039, 1]; // REACH 색이 번지는 길이(화면 높이의 몇 배)
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t);
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
// 벽의 색은 어둠 속에서 거의 안 보여요. 같은 색을 실이 빛날 만큼 밝혀요
export const lit = (h) => { if (!h) return IVORY; const c = rgb(h), m = Math.max(...c, .01); return c.map((v) => .93 * lerp(v / m, 1, .34)); };
// 이 자리에 오기까지 마지막으로 물든 색(앞 자리를 아직 안 만들었어도 순서 파일을 따라요)
export const before = (row) => { let c = null; for (const r of ORDER) { if (r.id === row.id) break; if (r.color) c = r.color; } return c; };

const G = { ph: 'gate', t: 0, z: 0, zt: 0, main: 1, hand: 0, tint: 0, mv: 0, hv: 0, vis: false, out: null, hold: null, how: '', keep: false, at: null, cut: null, knot: null, idle: 3, k: 0, wall: null };
const X = Array.from({ length: NS }, (_, j) => ({ x: 0, v: 0, w: 8 + 5 * ((j * .618) % 1), vib: 0, ox: (((j * .7548) % 1) - .5) * .7, d: .75 + .5 * ((j * .4142) % 1) }));
let A = null, dye = null, dyeOn = null, mods = {}, up = null, host = null;
export const state = G, app = () => A;
// 엔진이 처음 한 번 건네는 것 { gl(), cv(), flat() 활동용 평면 캔버스, open(id, k), next() }
export const wire = (x) => { up = x; };
export const onward = () => up.next(); // [S15] 다음 자리로. 맨 끝이면 '지금까지 내 실'로

// 들어갈 때와 나올 때 끼울 자리(작곡가와 장르를 알리는 짧은 글, talk.js). 활동 파일에 ...composer('곡')을 더하면 그 활동에서만 불러요
//   pull(c, dt, G)  문에서 매 장(당기지 않을 때도). 이것이 있으면 당기는 동안 색이 번지지 않아요. 색은 작곡가가 물러난 뒤에 번져요
//   meet(c, dt, G)  실을 놓은 뒤, 활동을 열기 전에 매 장. false를 돌려주면 활동을 열지 않고 기다려요
//   part(c, dt, G)  색이 다 빠져 실 한 가닥이 된 뒤에 매 장. false를 돌려주면 다음 자리로 넘어가지 않고 기다려요
//   between(c, dt, G)  활동 도중에 실로 나왔다가(App.up.finish('between')) 같은 활동으로 다시 들어가기 전에 매 장. 처음 듣는 곡에서 써요
// 끼운 쪽이 G에 적는 것: end { e 매듭의 자리, f 실의 먼 끝, d 그 사이 } 누가 먼 끝을 잡고 있을 때, last 방금까지의 end, loose 먼 끝을 놓아 실이 제자리로 돌아간 동안({ e 다시 잡아당긴 자리, tp 당긴 만큼 })
//   face(c) 실보다 먼저 그릴 것, ears { down, move, up, key } 그동안의 손과 자판, rest 다시 그리기까지 쉬는 시간(ms), way 단추로 당길 때의 방향, off() 그만두고 떠날 때
const slot = (k, c, dt) => { const f = G.mod && G.mod[k]; return !f || f(c, dt, G) !== false; };

// ---- 활동 받기: 앞 장면에서 미리 받아 둬요
const get = (row) => mods[row.id] || (mods[row.id] = import(`./${row.lesson}/${row.file}.js`).catch(() => import(`./${row.lesson}/${row.file}.js?2`)).then((m) => m.default, (e) => { delete mods[row.id]; throw e; }));
const ready = (c) => host || (host = import('./host.js').then((m) => { A = new m.App(c.S, { open: (id, k) => up.open(id, k), finish: (how) => leave(c, how) }); G.dark = m.DARK; A.paint(m.DARK, true); const gl = up.gl(); A.know(gl && gl.two ? gl : null); return A; }, (e) => { host = null; throw e; }));
export const need = async (c, row) => { const [, m] = await Promise.all([ready(c), get(row)]); return m; };
export const modules = (rows) => Promise.all(rows.map((r) => get(r).then((m) => [r.id, m], () => [r.id, null]))).then(Object.fromEntries);

// ---- 첫 실이 지나는 자리
export const rest = (c) => { const { world, w, h } = c; if (!world || !world.C) { const x = (y) => w / 2 + .1687 * (h / 2 - y), y = h * (c.port() ? .40 : .46); return { lo: [x(h), h], hi: [x(0), 0], at: [x(y), y] }; } /* 3D가 없으면 미리 그려 둔 그림(a/f0.jpg) 속 실의 자리 */ const q = 5.4 / 1.0143, a = world.spot([.17 * -q, -q, 0]), b = world.spot([.17 * q, q, 0]), v = c.port() ? .40 : .46, t = (v - a[1]) / (b[1] - a[1]); return { lo: [a[0] * w, a[1] * h], hi: [b[0] * w, b[1] * h], at: [lerp(a[0], b[0], t) * w, v * h] }; };
// 활동에서 내 실이 걸리는 자리: 잡는 끝(e)과 왼쪽 벽 너머(f)
const hung = (c) => {
  const W = A && A.scene, L = A && A.L; if (!W || !L.cv) return null; L.VPm = A.cam.mat(c.w / c.h, c.h).VP; let P = [0, 0, 0], Q = [-9, 0, 0]; const hi = W.hi != null ? W.hi : A.cur.hi;
  if (W.zh && W.Y && hi != null) { const y = W.Y(hi), z = W.zh(W.T || 0); P = [0, y, z]; Q = [-9, y, z]; } else if (typeof W.y === 'number') { P = [0, W.y, 0]; Q = [-9, W.y, 0]; }
  const e = L.spot(...P), f = L.spot(...Q); if (!e || !f) return { e: [c.w * .8, c.h * .5], f: [-c.w, c.h * .5] }; const o = { e: [e.x, e.y], f: [f.x, f.y] }; if (!W.zh) o.e = [c.w + 30, e.y]; return o;
};

// 매듭 하나: 짧고 곧은 실 일곱이 엇갈려 묶여요
export const wrap = (W, n, at, q, R, col, b = 1.3) => { for (let k = 0; k < 7; k++) { const a = k * 2.4 + .5, e = a + 2.2; W.lead(n++, at([q[0] + R * Math.cos(a), q[1] + R * Math.sin(a) * .8]), at([q[0] + R * Math.cos(e), q[1] + R * Math.sin(e) * .8]), b, col, 0, 0); } return n; };
// ---- 실 열 가닥이 한 가닥처럼 겹쳐 있어요. 당기면 저마다 조금씩 늦게 따라와서 부채처럼 벌어졌다가 다시 한 줄이 돼요
function strands(c, dt, E, HA, tp) {
  const { world, hand: H, w, h, calm } = c, r = rest(c), c0 = lit(G.c0), c1 = G.c1 ? lit(G.c1) : c0; if (!world) { G.mv = 0; return [-1, 0]; }
  const D = world.depth([0, 0, 0]), W = world.W, long = 1.5 * Math.max(w, h), at = (p) => world.at(p[0] / w, p[1] / h, D), upw = Math.atan2(r.hi[1] - H.y, r.hi[0] - H.x), to = E ? (E.d ? Math.atan2(E.f[1] - H.y, E.f[0] - H.x) : Math.atan2(E.f[1] - E.e[1], E.f[0] - E.e[0])) : -Math.PI; let a1 = to; while (a1 > upw) a1 -= 2 * Math.PI; if (upw - a1 > Math.PI * 1.2) a1 += 2 * Math.PI; let n = 0, mv = 0, sx = 0, sy = 0, kn = null;
  for (const s of X) {
    const tg = Math.min(1, tp), f = s.w * (G.ph === 'leave' ? .62 : 1); for (let k = 0; k < 2; k++) { s.v += ((tg - s.x) * f * f - s.v * 1.5 * f) * dt / 2; s.x += s.v * dt / 2; } if (calm) { s.x = tg; s.v = 0; } mv = Math.max(mv, Math.abs(tg - s.x) + Math.abs(s.v) * .05); s.vib *= Math.exp(-dt * 2.1);
    const x = cl(s.x, 0, 1.03), far = E && E.d ? lerp(long, Math.hypot(E.f[0] - H.x, E.f[1] - H.y), ez(cl((x - .1) / .5))) : long, a = lerp(upw, a1, ez(cl((x - .12) / .88))), dx = Math.cos(a), dy = Math.sin(a), N = [H.x - dy * s.ox, H.y + dx * s.ox], P = [N[0] + dx * far, N[1] + dy * far]; sx += dx; sy += dy; if (s === X[4]) kn = [dx, dy, N];
    // 벽이 물들수록 실은 활동에서 쓰는 실의 색으로
    const vib = s.vib + (calm ? 0 : Math.min(.02, Math.abs(s.v) * .004)), ti = cl(G.tint * s.d * 1.35), M = [lerp(N[0], P[0], ti), lerp(N[1], P[1], ti)], col = lerp3(c1, G.top || c1, cl(G.z * 5 - .6)), b = .75;
    if (ti > .001) W.lead(n++, at(N), at(M), b, col, 0, vib); if (ti < .999) W.lead(n++, at(M), at(P), b, c0, 0, vib);
    const low = 1 - ez(cl((x - .1) / .62)); if (low > .002) W.lead(n++, at(N), at([lerp(N[0], r.lo[0] + s.ox, low), lerp(N[1], r.lo[1], low)]), b, G.old ? c1 : c0, 0, vib * low);
  }
  // 매듭: 활동에서 손을 놓은 자리. 짧고 곧은 실 여섯이 엇갈려 묶여요
  if (G.cut && HA > .02) { const q = [kn[2][0] + kn[0] * G.cut.d * h, kn[2][1] + kn[1] * G.cut.d * h], R = Math.max(7, h * .0105); G.knot = q; n = wrap(W, n, at, q, R, [1, .86, .52]); } else G.knot = null;
  W.ln = n; world.hand = HA; G.mv = mv; const m = Math.hypot(sx, sy) || 1; return [sx / m, sy / m];
}
// 3D 장치가 아예 없는 기기: 미리 그려 둔 그림 속 하얀 실 위에 물든 실과 매듭을 한 번 겹쳐 그려요. 자리나 색이 바뀔 때만 다시 그려요
let drawn = '';
export const hide = () => { if (drawn) { drawn = ''; up.flat(false); } };
export function still(c, c0 = G.c0, cut = G.cut) { // [S12] 배우는 글의 문(read.js)은 제 색과 매듭을 넘겨요
  const r = rest(c), k = [c.w, c.h, c0, cut ? cut.t : ''].join(); if (!c0) return hide(); const cv = up.flat(true); if (k === drawn) return; drawn = k;
  const q = Math.min(2, devicePixelRatio || 1), g = cv.getContext('2d'); cv.width = Math.round(c.w * q); cv.height = Math.round(c.h * q); cv.style.opacity = 1; g.setTransform(q, 0, 0, q, 0, 0); g.lineCap = 'round';
  const lead = (n, a, b, w, col) => { g.strokeStyle = `rgb(${col.map((v) => Math.round(v * 255))})`; g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }; lead(0, r.lo, r.hi, 3, lit(c0)); G.knot = null; if (!cut) return;
  const dx = r.hi[0] - r.at[0], dy = r.hi[1] - r.at[1], m = Math.hypot(dx, dy); G.knot = [r.at[0] + dx / m * cut.d * c.h, r.at[1] + dy / m * cut.d * c.h]; wrap({ lead }, 0, (p) => p, G.knot, Math.max(7, c.h * .0105), [1, .86, .52], 1.6);
}
// 바탕: 어둠과 번지는 색. from 잡은 끝, dir 반대쪽으로 가는 방향, along 실을 따라 간 길이
export function ground(c, from, dir, along) {
  const gl = up.gl(), { world, calm, h } = c; if (!gl || !world) return; if (!dye || dyeOn !== world) { if (dye) dye.free(); dye = new Dye(gl); dyeOn = world; } const cv = up.cv(), q = cv.width / c.w;
  dye.draw(cv.width, cv.height, { e: from, d: dir, R: calm ? 0 : REACH * h * Math.pow(cl(G.z), 1.6), S: along, w: G.wall || NIGHT, q, o: world.spot([0, .05, 0]), flat: calm ? G.z : 0, keep: (A && A.lite) || world.N < 2800 });
}
export const plain = (gl = up.gl()) => { if (gl && gl.bindVertexArray) gl.bindVertexArray(null); };

// ---- 당기기. 실의 아무 데나 잡고 어느 쪽으로든 당겨요. 들어가는 것은 손을 놓을 때뿐이에요(끝까지 당긴 채 있어도 저절로 넘어가지 않아요)
const reach = (c) => .34 * c.span(), way = () => (G.wall && G.pull && G.way) || [.95, .31];
export const tug = {
  home: (c) => (c.st.held && G.at) || rest(c).at,
  tie(c) { c.lead = []; },
  down(c, x, y) { const r = rest(c); G.at = r.at; if (!c.grab.key) { const v = cl(y, c.h * .1, c.h * .9), t = (v - r.lo[1]) / (r.hi[1] - r.lo[1]); G.at = [lerp(r.lo[0], r.hi[0], t), v]; } c.hand.x = G.at[0]; c.hand.y = G.at[1]; G.ks = 0; c.note(50, .4, { dur: 2 }); },
  move(c, dx, dy) { c.hand.fx = dx; c.hand.fy = dy; c.st.tp = cl(Math.hypot(dx, dy) / reach(c), 0, 1.05); },
  press(c, dt) { const { st, hand, grab } = c, all = grab.key === 'full'; st.tp = Math.min(1.02, st.tp + dt * (all ? .95 : .7)); const [a, b] = way(); hand.fx = a * .316 * c.span() * st.tp; hand.fy = b * .316 * c.span() * st.tp; if (all && st.tp >= 1) c.up(); },
  up(c, cut) { const { st } = c; if (!cut && cl(st.tp) <= .62 && c.grab.key === 'hold') return 'on'; c.hand.fx = c.hand.fy = 0; if (!cut && cl(st.tp) > .62) return enter(c); if (!c.calm) for (const s of X) s.vib = .03 + .05 * st.p; st.tp = 0; c.note(50, .35, { dur: 1.6 }); },
  run(c, dt) { const { st } = c; st.p += ((st.held ? cl(st.tp) : 0) - st.p) * (1 - Math.exp(-dt * (st.held ? 10 : 6))); if (Math.abs(st.p - (st.held ? st.tp : 0)) > .002 || G.mv > .002) c.poke(); },
  beat: (c) => { const k = Math.round(c.st.p * 6); if (k !== G.ks) { G.ks = k; if (!c.calm) for (const s of X) s.vib = Math.max(s.vib, .012); } return k; },
  far: (c) => c.st.p > .16,
  knot(c, x, y, on) { const { world, st, hand } = c; world.knot = [hand.x / c.w, hand.y / c.h, (st.held ? 46 : 40 + 5 * Math.sin(c.T * 2)) * (up.cv().width / c.w), (st.held ? .9 : .75) * G.hand * on]; },
  tipAt: (c, w) => (c.hand.x + 24 + w < c.w - 10 ? [c.hand.x + (c.port() ? 24 : 34) + w / 2, c.hand.y - 14] : [c.hand.x, c.hand.y + 34]),
  path: (c) => ({ dx: reach(c) * 1.02 * way()[0], dy: reach(c) * 1.02 * way()[1] }),
};

// ---- 문이 서는 자리
// 활동에서 들고 나온 것(어디서 왔는지, 이어 쥔 실, 매듭)은 바로 다음 자리만 받아요. 사이에 장면이나 글이 끼면 거기서 끝나서, 그 뒤의 문은 제 글로 시작해요. 엔진이 걸음에 들어선 뒤마다 불러요
export const handed = (c) => { if (G.off) G.off(); G.keep = false; if (!c.step.act) { G.from = G.cut = null; hide(); if (A) A.paint(G.dark, true); /* [S14] 이야기 장면은 어두워요. 앞 활동의 짙은 글자색이 남지 않게 */ } };
const said = {}; // 활동을 마치고 나왔을 때의 글
// [S4] 제출에서 나왔을 때는 정말 보냈는지에 따라 말하고, 보내는 중이면 답이 온 뒤에 고쳐 말해요
export const tellSaid = (c, id, at, t = said[id], ok = '') => { /* [S15] t 다음 자리가 배우는 글이면 그 자리의 글, ok 정말 보냈을 때 앞에 붙일 말 */ const r = ORDER.find((x) => x.id === id), w = A && r ? unsent(A.D, r) : '', f = w && flying(r.lesson); c.text(w ? t.replace(/<p class="s">.*$/, '') + `<p class="s">${w}</p>` : ok && A && r && did(A.D, r) ? t.replace('<p class="s">', `$&${ok}`) : t); if (f) { const re = () => setTimeout(() => { if (c.step.id === at && G.ph === 'gate' && c.st.mode === 'pull' && !c.st.held) tellSaid(c, id, at, t, ok); }); f.then(re, re); } };
const TIP = '실을 잡고 옆으로 당겨 보세요';
export function gate(row, words = {}) {
  const c0 = before(row), t = words[row.id] || {}; said[row.id] = t.after;
  return { shapes: { in: c0 ? dyed(c0) : thread }, need: (c) => { need(c, row).catch(() => {}); }, steps: [{ id: row.id, met: t.met, act: true, from: 'in', hand: tug, stay: true, tip: t.tip || TIP, label: '실 당기기', chord: t.chord || [50, 57, 62, 66, 69, 74, 78], now: t.now, then: t.then,
    enter(c, jump) {
      const on = !jump && G.keep; Object.assign(G, { ph: 'gate', t: 0, z: 0, zt: 0, tint: 0, old: false, vis: false, out: null, hold: null, at: null, c0, c1: row.color || null, top: null, wall: null, k: 0, main: on ? 0 : 1, hand: on ? 1 : 0 }); if (!on) { G.cut = null; for (const s of X) s.x = s.v = s.vib = 0; } G.keep = false; if (!jump && G.how === 'back') c.text(BACK); else if (on && said[G.from] && (!A || A.D.done[G.from])) tellSaid(c, G.from, row.id); /* 건너뛴 활동 뒤에는 '물들었어요'라고 하지 않아요 */ if (c.step.id === row.id) c.step.tip = on && G.from !== row.id /* 제출에서 '실로 돌아가기'로 온 제 문은 빼고 */ && (ORDER.find((r) => r.id === G.from) || {}).kind === 'send' ? '' : t.tip || TIP; /* [S12] 제출하고 나온 자리에서는 멈춰도 되니 당기라고 부추기지 않아요 */ G.how = '';
      if (A) { A.paint(G.dark, true); if (G.cut) { const m = A.mark('my', G.cut.t, { cls: 'my', at: () => { const k = G.knot, w = k ? Math.floor(c.w - k[0] - 14) : 0; if (w !== m.w) m.el.style.maxWidth = `${m.w = w}px`; return k && { px: k }; } }); /* 휴대폰에서는 화면 끝에 닿기 전에 줄을 바꿔요 */ } }
    },
    // 매 장: 당긴 만큼 곡의 색이 실에 물들고, 벽에 조금 스며요
    frame(c, dt) { const { st, world } = c; G.main = Math.max(0, G.main - dt * 2.2); G.hand = Math.min(1, G.hand + dt * 3); const m = mods[row.id], P = G.wall && G.pull; if (m && !G.wall) m.then((x) => { if (!G.wall && c.step.row === row) { G.wall = x.pal.col.wall; G.top = x.pal.col.top.slice(0, 3); G.pull = x.pull; } }, () => {}); G.tint = G.c1 && !P ? cl((st.p - .06) / .62) : 0; G.z = G.wall && !P ? .175 * ez(cl((st.p - .30) / .70)) : 0; if (P) P(c, dt, G); if (!world) { if (c.still) { still(c); if (A && G.cut) { if (st.held) A.unmark(/my/); A.pin(); } } return; } G.idle -= dt; if (!st.held && !c.calm && G.idle < 0) { G.idle = 3.4; for (const s of X) s.vib = Math.max(s.vib, .012); c.poke(1); } G.dir = strands(c, dt, G.end, G.hand, st.held ? st.tp * (G.end ? 1.6 : 1) : 0); if (A && G.cut) { if (st.held) A.unmark(/my/); A.pin(); } },
    draw(c, W, Z) { const { world, st, hand } = c, gl = up.gl(); plain(gl); ground(c, [hand.x, hand.y], G.dir || [-1, 0], c.w * (.05 + .75 * st.p)); if (G.face) G.face(c); world.fade = G.main * st.fade; world.hand = G.hand * st.fade; world.threads(W, Z); } }] };
}

// ---- 들어가기: 끝까지 당긴 실이 활동의 자리에 걸리고, 색이 번져요
const look = (p) => { const b = document.body.classList; b.remove('load'); b.toggle('act', p === 'enter' || p === 'act'); b.toggle('wait', p === 'enter' || p === 'leave'); b.toggle('busy', p !== 'gate'); };
const phase = (p) => { G.ph = p; G.t = 0; look(p); };
export async function enter(c, fast) {
  const row = c.step.row, my = G.my = (G.my || 0) + 1; c.st.mode = 'act'; c.st.held = false; phase('enter'); c.quietly(); G.vis = false; G.hv = 0; G.fast = !!fast; G.mod = null; if (A) A.unmark(); const slow = setTimeout(() => { if (G.my === my && !G.mod) { document.body.classList.add('load'); c.text(LOAD); } }, 700); c.text('');
  let m; try { m = await need(c, row); } catch (e) { clearTimeout(slow); if (G.my !== my) return; console.error('활동을 받지 못했어요', e); phase('gate'); c.go(c.st.i, true); c.text(LOST); return; } clearTimeout(slow); if (G.my !== my) return; c.text(''); document.body.classList.remove('load'); G.wall = m.pal.col.wall; G.top = m.pal.col.top.slice(0, 3); if (m.meet && !fast && !G.k) { await new Promise((ok) => { G.wait = { m, ok }; }); if (G.my !== my) return; } else if (G.off) G.off(); seat(c); A.open(row, m, G.k); G.mod = m; G.zt = 1; G.t = 0; const W = A.scene; if (W && W.loop === 'hi') { W.lrTo = 0; W.lr = 0; }
  if (fast) { G.z = 1; G.tint = 1; for (const s of X) s.x = 1; } (c.step.chord || []).slice(1).forEach((n, k) => c.note(n, .5, { t: c.S.now + k * .045, dur: 2.6 }));
}
// 활동이 그려질 캔버스와 그림 장치. WebGL2가 없으면 따로 얹은 평면 캔버스에
export function seat() { if (!A) return; const gl = up.gl(), two = !(gl && gl.two); G.two = two; drawn = ''; const cv = two ? up.flat(true) : up.cv(); if (!two) up.flat(false); A.take(cv, two ? null : gl); }
export const direct = (c, k = 0) => { G.k = k; return enter(c, true); };
export const cut = () => { if (A) A.cut(); };
export const idle = (now) => { if (!A || G.ph !== 'act') return G.rest || 0; A.beat(now); return A.gap(now); };
export const input = { down: (e) => { if (G.ears) G.ears.down(e); else if (G.ph === 'enter') G.finger = e; else if (G.ph === 'act') { A.quiet(); A.ev('down', e); } }, move: (e, on, free) => { if (G.ears) { if (on) G.ears.move(e); } else if (G.ph === 'enter') { if (on) G.finger = e; } else if (G.ph === 'act' && (on || free)) A.ev(on ? 'move' : 'hover', e); }, up: (e, x) => { G.finger = null; if (G.ears) G.ears.up(x); if (A && G.ph === 'act') A.ev(x && A.ptr && A.ptr.cancel ? 'cancel' : 'up', e); }, key: (e) => (G.ears ? G.ears.key(e) : A && G.ph === 'act' && A.key(e)), keyUp: (k, t) => A && A.keyUp && A.keyUp(k, t) };

// 하던 것을 그만두고 다른 자리로 갈 때
export function stop() { if (A) { A.ret = A.to; A.to = null; } /* 제출에서 '아직 안 한 것'을 눌러 간 자리(send.js). 다른 데로 가면 잊어요 */ G.my = (G.my || 0) + 1; G.wait = null; if (G.off) G.off(); if (A && A.live) A.close(); if (A) A.unmark(); Object.assign(G, { vis: false, mod: null, out: null, hold: null, keep: false, how: '', finger: null, cut: null }); if (G.two || drawn) up.flat(false); drawn = ''; phase('gate'); }
function begin() { const W = A.scene; phase('act'); if (W) { W.lrTo = null; } A.L.fade = 1; A.show(); A.relay(); A.stir(4000); if (up.shown) up.shown(); if (!document.querySelector('#index:not([hidden]), .cr-veil, dialog[open]')) A.el.focus({ preventScroll: true }); /* 들어오는 사이에 차례나 경고가 열렸으면 초점을 빼앗지 않아요 */ if (G.finger) { const e = G.finger; G.finger = null; A.quiet(); A.ev('down', e); } } // 들어오는 동안 이미 짚은 손은 잡은 것으로 쳐요
// ---- 나오기: 조각이 내 실로 감겨 올라가고, 색이 빠져 실에만 남고, 실이 다시 서요
function leave(c, how) {
  if (G.ph !== 'act') return; const W = A.scene; G.how = how; G.from = A.row.id; const k = A.cur.knot && how === 'done' ? A.cur.knot(A) : null; G.cut = k ? { d: k.d, t: k.t } : null; const sc = W, keepT = W && W.show; A.leave(); A.main(''); A.btn('#btPrev', ''); if (sc && sc.zh) Object.assign(sc, { held: false, run: false, live: false, lrTo: 0, showTo: keepT }); G.zt = 0; G.out = null; G.hold = null; G.old = how === 'done'; if (how !== 'done') G.c1 = G.c0; phase('leave'); (c.step.chord || []).slice().reverse().forEach((n, j) => c.note(n, .34 - j * .02, { t: c.S.now + .1 + j * .2, dur: 2.6 }));
}

// ---- 들어가기, 활동, 나오기의 한 장
// 나온 뒤 작곡가가 말하는 동안(ears)에는 실을 끌어 색이 조금 번져도(z) part를 매 장 불러요. 안 그러면 그 자리에서 멈춰요
export function frame(c, dt) {
  const { world, calm, hand: H, w, h } = c, gl = up.gl(), ph = G.ph; G.t += dt; if (!A) return; if (gl && gl.isContextLost && gl.isContextLost() && !G.two) return; const L = A.L, sc = A.scene; if (L.cv && G.mod) { L.size(); A.step(dt); }
  if (world) { world.t += dt; world.look(up.cv().width, up.cv().height); world.knot = null; world.W.ln = 0; }
  const E = G.mod || ph === 'leave' ? hung(c) : null, r = rest(c), to = G.end || (G.loose ? { e: G.loose.e || r.at } : null) || (ph === 'enter' ? E : ph === 'leave' && G.out != null && G.out < .3 ? G.hold : null), tx = to ? to.e[0] : ph === 'enter' ? H.x : r.at[0], ty = to ? to.e[1] : ph === 'enter' ? H.y : r.at[1];
  if (calm || G.fast) { H.x = tx; H.y = ty; H.vx = H.vy = 0; } else for (const [a, b, q] of [['x', 'vx', tx], ['y', 'vy', ty]]) for (let k = 0; k < 2; k++) { H[b] += ((q - H[a]) * 95 - H[b] * 16) * dt / 2; H[a] += H[b] * dt / 2; }
  // 번진 정도: 들어갈 때는 스미듯 시작해 빨라지고, 나올 때는 끝에서 천천히 실로 빨려 들어가요
  { const v = calm ? 4 : ph === 'leave' ? .62 : .52; if (ph !== 'leave' || G.t > .25) G.z += cl(G.zt - G.z, -v * dt, v * dt); }
  if (ph === 'enter' && !G.wait) G.tint = Math.min(1, G.tint + dt * 3);
  if (ph === 'enter' && G.mod && !G.vis && ((G.t > .6 && G.mv < .03 && E && Math.hypot(H.x - E.e[0], H.y - E.e[1]) < 2.5) || G.t > 1.6 || calm || G.fast || !world)) { G.vis = true; G.hv = 0; G.wT = sc && sc.wT; if (sc && sc.zh) sc.wT = THIN; }
  const weave = !!(sc && sc.zh), HA = ph === 'enter' ? (G.vis ? 1 - cl(G.hv / .35) : 1) : ph === 'leave' ? cl(G.out == null ? 0 : G.out / .25) : 0; let dir = [-1, 0], from = [H.x, H.y];
  if (ph === 'act' || (ph === 'leave' && G.out == null)) { if (E) { const m = Math.hypot(E.f[0] - E.e[0], E.f[1] - E.e[1]) || 1; dir = [(E.f[0] - E.e[0]) / m, (E.f[1] - E.e[1]) / m]; from = E.e; H.x = E.e[0]; H.y = E.e[1]; H.vx = H.vy = 0; } } else dir = strands(c, dt, G.end || G.last || (ph === 'enter' ? E : G.hold), HA, G.loose ? G.loose.tp || 0 : ph === 'enter' || G.end ? 1 : G.out != null && G.out > .3 ? 0 : 1);
  plain(gl); const dark = G.z < 1 || (calm && ph !== 'act') || !G.vis; /* 활동 안에서는 움직임을 줄여도 활동이 벽을 칠해요. 안에서 벽 색을 바꾸는 활동(four)이 있어요 */ if (dark || G.two) ground(c, from, dir, ph === 'enter' ? w * (.05 + .75 + 8 * cl((G.z - .17) * 4)) : w * 9);
  G.ends = { near: from, far: dir };
  // 활동의 조각
  let fade = 1; if (ph === 'enter' && G.vis) { G.hv += dt; const u = ez(cl((G.hv - .1) / .6)); if (weave) { sc.wT = lerp(THIN, G.wT, u); sc.key = ''; if (G.hv > .3 && sc.loop === 'hi') sc.lrTo = .36; } if (!weave || sc.loop !== 'hi') fade = ez(cl(G.hv / .6)); if (G.fast ? G.hv > .05 : G.hv > .75 && (G.z >= .72 || calm)) { if (weave) sc.wT = G.wT; begin(); } }
  if (ph === 'leave') { const u = ez(cl(G.t / .95)), v = ez(cl((G.t - .7) / .55)); if (weave && !sc.veil) { sc.fold = u; sc.key = ''; if (sc.webA != null) { sc.webA *= 1 - u * .2; sc.web0 = Math.max(.001, sc.web0 * (1 - u * .2)); } } fade = 1 - v; if (E && G.out == null && G.t > (calm ? .1 : .7)) { G.out = 0; G.hold = E; G.tint = 1; for (const s of X) { s.x = 1; s.v = 0; s.vib = 0; } } if (calm && G.t > .15) fade = 0; }
  if (G.mod && (G.vis || ph === 'leave') && A.scene) { if (G.two) L.cv.style.opacity = ph === 'act' ? 1 : (fade * cl(G.z * 1.6)).toFixed(3); A.draw(dt, { keep: !G.two && dark, bg: G.z >= 1 || G.two ? A.wall : NIGHT.map((x, i) => (i < 3 ? lerp(x, G.wall[i], cl(G.z)) : 1)), fade: G.two ? 1 : fade, run: ph === 'act' }); if (ph === 'act') { A.pin(); A.gauge(); } }
  if (ph === 'leave' && G.out != null) { G.out += dt; if (G.out > .6 && A.scene) { A.scene = null; if (!calm) for (const s of X) s.vib = .02; } }
  if (G.face) G.face(c);
  if (world && HA > .002) { plain(gl); world.fade = 0; world.hand = HA; world.threads(up.cv().width, up.cv().height); }
  if (G.wait && G.wait.m.meet(c, dt, G) !== false) { const { ok } = G.wait; G.wait = null; ok(); }
  if (ph === 'leave' && !A.scene && (G.ears || (G.z <= 0 && (G.mv < .05 || G.t > 5))) && (G.how === 'back' || slot(G.how === 'done' ? 'part' : G.how, c, dt))) { if (G.how === 'between') { if (G.two) up.flat(false); G.k = A.st; G.c1 = c.step.row.color || null; enter(c); return; } A.close(); G.vis = false; G.mod = null; phase('gate'); if (G.two) up.flat(false); G.keep = true; if (G.how !== 'done') up.again(); else if (A.ret && A.ret[0] === c.step.row.id) up.open(A.ret[1]); else up.next(); }
}
// 그림 장치가 끊겼다 돌아왔을 때: 활동의 글과 고르기는 그대로 두고 그림만 다시 이어요
// 활동 밖에서 끊겼어도 활동의 그림 도구는 비워 둬요. 안 그러면 다음 활동의 실이 안 보여요
export const mend = (c) => { dye = null; if (!A) return; A.L.P = null; A.L.cv = null; if (G.mod) { seat(c); A.stir(); } };
