// 춤추는 길: 맞은편 상대와 실의 두 끝을 잡고 자리를 바꾸며 내려가요. 여덟 마디 뒤에 다음 쌍이 같은 길을 따라와요. 내려다보면 걸은 길 밑에 1706년 책의 쪽이 끌려 올라와 겹치고, 걸은 자리를 밖으로 당기면 무도회장이 솟아요.
// 사람과 무도회장이 저마다 움직이므로 실의 자리를 매 장 다시 적어요(dance-hall.js). 그리기는 걸음의 draw(paint)가 맡고, 실 한 가닥과 오갈 때는 엔진의 용수철이 옮겨 줘요.
import { cl, dyed, ez, F, mix, x as PX, y as PY, z as PZ } from '../shape.js'; import { up } from '../gl.js'; import { pull } from '../hands.js'; import { Seq } from '../sound.js';
import { BARS, LOOP, NOTES, notes } from './dance-path.js'; import { at, hand, HAND, stageOf, state, step, SUN, X, Z } from './dance-hall.js'; import { free, lines, load, ready, sheet } from './dance-page.js';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, SEC = 1.3; // SEC 한 마디의 길이(초). 빠르기는 이 장면에서 정했어요
let now = null, u = {}, tune = null, last = [], carry = null; // now 지금의 춤, u 이 걸음에서만 쓰는 것, tune 저 혼자 흐르는 음악, last 쌓이는 화음과 마지막에 울리는 멜로디(떠날 때 멎게), carry 손을 떼지 않고 다음 걸음으로 넘어온 손가락

// ---- 모양마다의 처음 모습
const TURN = [0, 3, 7, 11, BARS]; // 책의 길이 가장 넓어지는 마디. 여기서 당기는 쪽이 바뀌어요
const SET = { t0: {}, t1: { T: TURN[1] }, t2: { T: TURN[2] }, t3: { T: TURN[3] }, t4: { T: BARS }, top: { T: BARS + .01, dim: .4 }, hall: { T: BARS + 2, sk: 1, wv: 1 }, king: { T: BARS + 4, sk: 1, wv: 1 } };
const still = (k) => state({ ...SET[k], calm, pg: 0, pgT: 0 }); // pg 책의 쪽이 올라온 만큼, pgT 올라올 만큼

// ---- 눈. need 가로 화면에서 꼭 들어와야 하는 가로세로 비, pn 세로 화면에서의 비, tall 세로 화면에서 적어도 물러설 만큼, up 세로 화면에서 위로 올리는 만큼
const BG = [.016, .012, .008], fit = (need, pn, tall = 0) => { const r = innerWidth / innerHeight; return [Math.max(1, need / r) / Math.max(1, 1.5 / r), Math.max(tall, pn / r / Math.max(1, .52 / r))]; };
const turn = (E, A) => { const v = E.map((e, i) => e - A[i]), d = Math.hypot(...v); return { d, a: Math.atan2(v[0], v[2]), e: Math.asin(v[1] / d), at: A }; };
const eye = (E) => ({ lift: E.up, cam: { ...turn(E.eye, E.at), sh: E.sh, bg: BG, get fit() { return fit(1.5, E.pn, E.tall); } } });
const TOP = eye({ eye: [0, 22, .75], at: [0, 0, -.45], sh: [.22, -.05], up: .30, pn: .62, tall: 1.44 }), HALL = eye({ eye: [0, 10.5, 17.5], at: [0, 1.3, -1.8], sh: [.16, -.04], up: .26, pn: 1.12 });
// 춤추는 동안에는 눈이 내 사람을 따라 내려가요
const seen0 = { T: -1 }, along = () => { const T = now ? now.T : 0; if (seen0.T !== T) { const t = Math.min(1, T / BARS), z = mix(-4.4, 5.0, mix(t, ez(t), .5)); Object.assign(seen0, turn([0, mix(4.2, 5.6, t), z + 8.6], [0, mix(1.3, 1.0, t), z - 1.0]), { T }); } return seen0; };
const WALK = { lift: .22, cam: { get d() { return along().d; }, get a() { return along().a; }, get e() { return along().e; }, get at() { return along().at; }, sh: [.12, .04], bg: BG, get fit() { return fit(1.5, 1.06); } } };
const live = (k, E) => ({ ...E, live: true, still: `a/dance/${k}.jpg`, tall: `a/dance/${k}-p.jpg`, make: (N) => stageOf(N).weave(still(k)).O.slice() });

// ---- 그리기. 무대 쪽의 자리는 매 장 다시 적어 올려요. 두 모양이 다 무대면 같은 것을 둘 다에
const mem = { W: null, flip: null, a: -1, b: -1, va: -1, vb: -1 }; // va·vb 두 모양에 마지막으로 올린 춤(Stage의 ver). 달라진 것이 없거나 그 모양이 안 보이면 다시 올리지 않아요
function paint(c, w, h) {
  const { world } = c, { W, N, list } = world, { gl, D } = W, { O, B, ver } = stageOf(N).weave(now), a = !!list[world.a].live, b = !!list[world.b].live;
  if (mem.W !== W || mem.a !== world.a || mem.b !== world.b) { if (mem.W !== W) { mem.W = W; mem.flip = new Uint8Array(N); } mem.a = world.a; mem.b = world.b; mem.va = mem.vb = -1; mem.flip.fill(0); if (a !== b) { const by = a ? W.B : W.A; for (let o = 0, i = 0; i < N; i++, o += F) if (O[o + 4] * by[o + 4] + O[o + 5] * by[o + 5] + O[o + 6] * by[o + 6] < 0) mem.flip[i] = 1; } } // 실의 앞뒤를 옮겨 갈 모양에 맞춰요. 안 맞으면 가는 동안 실이 뒤집혀요
  let lo = 1, hi = 0; for (let i = 0; i < N; i++) {
    const e = i * 4, k = D[e], v = B[i * 2], t = B[i * 2 + 1]; if (k < lo) lo = k; if (k > hi) hi = k; if (D[e + 1] < v) D[e + 1] = v;
    const far = a && b || t < .022 ? 0 : cl((a ? k : 1 - k) * 2), wide = far ? mix(t, .022, far) : t; D[e + 2] = a ? wide : 0; D[e + 3] = b ? wide : 0; // 넓은 물의 실은 한 가닥으로 모이는 동안 가늘어져요. 안 그러면 두꺼운 띠가 돼요
  }
  const put = (to, buf) => { to.set(O); if (a !== b) for (let i = 0; i < N; i++) if (mem.flip[i]) { const o = i * F, g = to[o + 11]; to[o + 4] = -to[o + 4]; to[o + 5] = -to[o + 5]; to[o + 6] = -to[o + 6]; if (g < 0) to[o + 11] = g > -20 ? g - 20 : g + 20; } up(gl, buf, to); };
  if (a && mem.va !== ver && (lo < .999 || mem.va < 0)) { put(W.A, W.ab); mem.va = ver; } if (b && mem.vb !== ver && (hi > .001 || mem.vb < 0)) { put(W.B, W.bb); mem.vb = ver; }
  if (now.pg <= .002 || !ready()) return world.draw(w, h); const { bg } = world; world.bg = (o) => { bg(o); sheet(world, now.pg, mix(1, now.dim, .25), calm, now.d, h, c.q); }; try { world.draw(w, h); } finally { world.bg = bg; } // 책의 쪽은 바탕 위, 실 아래에 그려요
}
// 책의 쪽을 올리고 내려요. 쪽을 끄는 실은 엔진의 고삐 자리에 이어 적는데, 엔진은 고삐를 매듭과 함께 흐리게 하니 매듭의 실만 제 흐림을 미리 곱해 둬요
function haul(c, dt) {
  const to = ready() ? now.pgT : 0; if (now.pg === to && !to) return; const v = calm ? 3 : to > now.pg ? .5 : 1.1; if (now.pg !== to) { now.pg = to > now.pg ? Math.min(to, now.pg + dt * v) : Math.max(to, now.pg - dt * v); c.poke(); }
  const { world } = c; if (!world || !world.C) return; const { W } = world; for (let i = 0; i < W.ln; i++) W.L[i * F + 7] *= world.hand; world.hand = c.st.fade; lines(world, now.pg, [hand(now, 0, 0), hand(now, 0, 1)], calm);
}

// ---- 소리: 책에 적힌 네 마디 멜로디. 손으로 당기는 동안에는 당긴 만큼만(play), 그다음에는 저 혼자(clock) 흘러요
const go = (T) => at(now, T), play = (c, a, z) => { for (const e of notes(a * 6, z * 6)) c.note(e.m, e.v, { dur: e.d * SEC / 6 }); }, hush = () => { if (tune) tune.stop(false); tune = null; };
function clock(c, dt) { const { S } = c; if (S.on && !S.deaf && S.ready('hf')) { if (!tune || !tune.run) { tune = new Seq(S, { bpm: 360 / SEC, events: notes }); tune.start(now.T * 6, .06); } go(Math.max(now.T, tune.raw / 6)); } else go(now.T + dt / SEC); if (now.T < 42) c.poke(); } // 네 쌍이 모두 걷고 나면(40마디) 음악만 흘러요
// 껍질이 한 단 솟을 때마다 지금 울리는 낮은 소리 위에 한 음씩 쌓아요
const LOWS = NOTES.filter((e) => e.low && e.v > .4), pile = (c, k, v = .42, t = 0) => { const b = (now.T * 6) % LOOP; let m = 45; for (const e of LOWS) if (e.b <= b) m = e.m; if (m === 47) m = 43; m += [12, 19, 24, 31, 36][k]; last.push(c.note(m > 84 ? m - 12 : m, v, { dur: 1.6, ...(t ? { t: c.S.now + t } : {}) })); };

// ---- 매 장, 걸음에 들어설 때
const each = (f) => (c, dt) => { if (!now) return; if (f) f(c, dt); haul(c, dt); if (step(now, dt) > .002) c.poke(); };
// k 이전 장면으로 돌아왔거나 바로 왔을 때의 모습, f 그 밖에 할 일
const into = (k, f, anew) => (c, jump) => { u = {}; mem.a = -1; if (jump || anew || !now) { hush(); carry = null; now = still(k); } if (c.world) c.world.look(c.w * c.q, c.h * c.q); if (f) f(c, jump); };
const px = (c, P) => { const s = c.world.spot(P); return [s[0] * c.w, s[1] * c.h]; }, seen = (c) => !!(c.world && c.world.C && now), glow = (c, r) => { c.world.knot = [c.hand.x / c.w, c.hand.y / c.h, (c.st.held ? r + 10 : r + 5 * Math.sin(c.T * 2)) * c.q, c.hand.a]; };

// ---- 글
const FACE = '<p class="b">맞은편에 춤 상대가 있어요.</p><p class="s">밝은 크림색이 나예요. 둘 사이의 실을 상대 쪽으로 당기면 두 사람이 자리를 바꿔요.</p>', SWAP = '<p class="b">자리가 바뀌었어요.</p><p class="s">음악은 내가 당긴 만큼 흘러가요.</p>', AGAIN = '<p class="b">또 자리가 바뀌었어요.</p><p class="s">바꿀 때마다 조금씩 아래로 내려가요.</p>', NEXT = '<p class="b">둘째 쌍이 출발했어요.</p><p class="s">내가 조금 전에 걸은 길을 그대로 따라와요.</p>', tell = (T) => (T < 2.4 ? FACE : T < 5.4 ? SWAP : T < 8.4 ? AGAIN : NEXT);

// ---- 손짓 1. 상대 쪽으로 당기기. 당긴 만큼 가고 싶은 자리(u.want)가 앞서가고, 사람은 음악의 빠르기로 뒤따라요. 손을 떼지 않고 왼쪽 오른쪽을 이어서 당길 수 있어요
const side = (c) => (c.step.n % 2 ? -1 : 1), wide = (c) => { if (!seen(c)) return c.w * .4; const { z } = now.d[0]; return Math.max(120, Math.min(c.w * .62, Math.abs(px(c, [X(86), HAND, z])[0] - px(c, [X(17), HAND, z])[0]))); }, reach = (c) => Math.min(64, c.w * .07), mine = (c) => px(c, hand(now, 0, 0));
const cross = {
  ...pull, far: () => false, tie(c) { c.lead = []; },
  home(c) { if (!seen(c)) return pull.home(c); const [x, y] = mine(c); return [x + side(c) * reach(c) * (.55 + cl(((u.want || 0) - now.T) / 2.2)), y]; },
  down() { u.x = u.y = 0; },
  // 끝까지 당긴 뒤에 손을 떼지 않고 되돌아 당긴 것은 다음 걸음의 몫(u.more)이에요
  move(c, dx, dy) { const { n } = c.step, d = (dx - u.x) * side(c) / wide(c) * 1.08; u.x = dx; u.y = dy; if (d > 0) { u.want = Math.min(TURN[n + 1], u.want + d * (TURN[n + 1] - TURN[n])); u.more = 0; } else if (n < 3 && u.want >= TURN[n + 1]) u.more = Math.min(1, u.more - d); },
  press(c, dt) { u.want = Math.min(TURN[c.step.n + 1], u.want + dt * 2.4); },
  // 반을 넘겨 당겼으면 놓아도 끝까지 가요. 못 미쳤으면 거기서 기다려요
  up(c, cut) { const a = TURN[c.step.n], z = TURN[c.step.n + 1]; if (!cut && c.grab.key === 'hold' && u.want < z) return 'on'; if (!cut && (u.want - a) / (z - a) > .55) u.want = z; },
  run(c, dt) {
    const { n } = c.step, a = TURN[n], z = TURN[n + 1], gap = u.want - now.T, v = gap <= 0 ? 0 : Math.min(1.3, .25 + gap * 1.6) / SEC; u.v = (u.v || 0) + (v - (u.v || 0)) * (1 - Math.exp(-dt * 8)); const T = Math.min(u.want, now.T + u.v * dt); if (T > now.T) { play(c, now.T, T); go(T); c.poke(); }
    const t = tell(now.T); if (t !== u.text) { u.text = t; c.text(t); now.ring[t === NEXT ? 1 : 0] = calm ? 0 : .9; }
    if (c.still) c.st.p = cl((now.T - a) / (z - a)); c.step.tip = !c.st.held && gap < .4 ? c.step.say : '';
    if (c.st.held && !c.grab.key) { const [x, y] = mine(c), [hx, hy] = this.home(c); c.hand.fx = mix(x + side(c) * reach(c), c.grab.x + u.x, .55) - hx; c.hand.fy = mix(y, c.grab.y + u.y, .25) - hy; } else c.hand.fx = c.hand.fy = 0;
    if (now.T < z - (n > 2 || c.still ? .01 : 1.2)) return; if (n > 2) { c.done(); return; }
    carry = { want: z + u.more * (TURN[n + 2] - z), v: u.v, text: u.text, grab: c.st.held && !c.grab.key ? { x: c.grab.x + u.x, y: c.grab.y + u.y } : null, a: c.hand.a }; c.step.then = u.text; c.next();
  },
  knot(c) { const { world, hand: k } = c; if (k.a <= .01 || (c.step.n > 2 && u.want >= BARS)) return; const o = now.d[0], H = hand(now, 0, 0), K = world.at(k.x / c.w, k.y / c.h, world.depth(H)); for (let i = 0; i < 7; i++) { const e = i === 3 ? 1 : .25; world.W.lead(i, K, [mix(o.x, H[0], e), i === 3 ? H[1] : mix(.75, 1.75, i / 6), mix(o.z, H[2], e)], i === 3 ? 1.5 : .5, [1, .86, .60], -1.2, 0); } world.W.ln = 7; glow(c, 48); },
  tipAt: (c, b) => [c.hand.x + side(c) * (b / 2 + 6), c.hand.y + 30], // 안내 글은 내 사람을 가리지 않게 상대 쪽 빈 곳에
  path: (c) => ({ dx: side(c) * wide(c) * .98, dy: 0 }),
};
const leg = (n) => ({ // bar 지금 몇째 마디인지(시험이 읽어요)
  id: `d-${['right', 'left', 'right2', 'left2'][n]}`, n, to: `t${n + 1}`, hand: cross, draw: paint, say: `${n ? (n % 2 ? '왼쪽' : '오른쪽') : '상대 쪽'}으로 당겨 보세요`, tip: `${n % 2 ? '왼쪽' : '오른쪽'}으로 당겨 보세요`, label: `${n % 2 ? '왼쪽' : '오른쪽'}으로 당기기`, how: '스페이스를 누르고 있으면 당겨져요', rest: [n % 2 ? .75 : .45, .55], port: [n % 2 ? .75 : .25, .42], dir: [n % 2 ? -1 : 1, 0], len: .4,
  enter: into(`t${n}`, (c, jump) => { const k = carry; carry = null; u = { want: TURN[n], more: 0, x: 0, y: 0, text: tell(now.T) }; if (jump) { c.text(u.text); return; } if (!k) return; Object.assign(u, { want: Math.max(k.want, TURN[n]), v: k.v, text: k.text }); if (k.grab) { c.st.held = true; c.grab = k.grab; document.body.classList.add('pull'); } }),
  bar: () => now.T, frame: each(), then: n > 2 ? '<p class="b">맨 아랫자리까지 내려왔어요.</p><p class="s">내가 걸은 자리에는 무엇이 남았을까요?</p>' : n ? NEXT : SWAP,
});
// ---- 손짓 2. 위로 당겨 내려다보기: 엔진의 당기기 그대로, 매듭만 두 사람 사이에
const rest = (c, P) => { if (seen(c) && !c.st.held && c.st.p < .02) u.home = px(c, P); return u.home || pull.home(c); };
const rise = { ...pull, home: (c) => (now ? rest(c, [0, 1, 2].map((i) => (hand(now, 0, 0)[i] + hand(now, 0, 1)[i]) / 2)) : pull.home(c)) };
// ---- 손짓 3. 밖으로 당기기: 춤추던 자리의 가운데에서 멀어진 만큼
const open = {
  ...pull, home: (c) => rest(c, c.port() ? [X(70), .1, Z(77)] : [X(94), .1, Z(86)]),
  move(c, dx, dy) { const m = seen(c) ? px(c, [0, 0, .5]) : [c.w * .5, c.h * .5], { x, y } = c.grab, r = (a, b) => Math.hypot(a - m[0], b - m[1]); c.st.tp = cl((r(x + dx, y + dy) - r(x, y)) / (c.step.len * c.span()), 0, 1.06); c.hand.fx = dx * .8; c.hand.fy = dy * .8; },
};

// ---- 왕에게서 온 실(씨실). 윗자리의 해에서 춤추는 자리까지 건너오고, 장면이 끝날 때는 내 실을 가로질러 남아요
const COIN = [1, .78, .36], HAIR = Array.from({ length: 10 }, (_, j) => (((j * .7548) % 1) - .5) * .7); let seat = null; // seat 두 끝이 무도회장 화면에서 있던 자리(0~1). 눈이 옮겨 가도 거기서부터 움직여요
// k 건너온 만큼, x 내 실 곁으로 옮겨 온 만큼, b 밝기
function king(c, k, x, b) {
  const { world, w, h } = c; if (!seen(c)) return; if (!x || !seat) { const A = hand(now, 0, 0), B = hand(now, 0, 1); seat = [world.spot([SUN[0], SUN[1] + 2.3, SUN[2] - 1.15]), world.spot(A.map((v, i) => (v + B[i]) / 2))]; } const v = c.port() ? .29 : .33, to = [[-.04, v - .05], [1.04, v + .05]], [P, R] = seat.map((s, i) => [mix(s[0], to[i][0], x) * w, mix(s[1], to[i][1], x) * h]), Q = [mix(P[0], R[0], k), mix(P[1], R[1], k)], l = Math.hypot(R[0] - P[0], R[1] - P[1]) || 1, n = [-(R[1] - P[1]) / l, (R[0] - P[0]) / l], spot = (p, o) => world.at((p[0] + n[0] * o) / w, (p[1] + n[1] * o) / h, 9);
  HAIR.forEach((o, i) => world.W.lead(i, spot(P, o), spot(Q, o), .75, COIN, 0, 0)); world.W.ln = HAIR.length; world.hand = b;
}

// 책의 쪽을 말하는 글. 쪽을 못 받았으면 쪽의 어디에 무엇이 있는지는 말하지 않아요
const BOOK = (x) => `<p class="b">내가 걸은 길이<br>사슬 모양이 됐어요.</p><p class="s">이런 춤을 모은 책이 1706년에 나왔는데, 거기에도 이 길이 〈사슬〉이라는 이름으로 그려져 있어요. ${x}</p><p class="w">푀이예, 《콩트르당스 모음》 178쪽, 파리, 1706년</p>`;
const PAGE = BOOK('맨 위의 악보가 지금 들리는 춤곡이고, 그 아래에는 여덟 마디마다 다음 쌍이 출발한다고 적혀 있어요.'), BARE = BOOK('여덟 마디마다 다음 쌍이 출발한다고도 적혀 있어요.');

export default {
  shapes: { first: dyed('#6b1d44'), t0: live('t0', WALK), t1: live('t1', WALK), t2: live('t2', WALK), t3: live('t3', WALK), t4: live('t4', WALK), top: live('top', TOP), hall: live('hall', HALL), king: live('king', HALL), last: { ...dyed('#6b1d44'), still: 'a/dance/last.jpg' } },
  need: (c) => { if (c.world) { stageOf(c.world.N); load(); } },
  hush: (c) => { hush(); free(c.world); for (const n of last) if (n) n.stop(0, true); last = []; },
  steps: [
    // 첫 실이 둘 사이의 실이 되고, 사람과 방이 그 둘레에 모여요
    { id: 'd-floor', from: 'first', to: 't0', enter: into('t0', null, true), draw: paint, frame: each(), lag: (i, T) => (i % 280 ? .18 + .62 * cl(Math.hypot(PX(T, i), (PZ(T, i) + 5) * .7) / 7) + .2 * ((i * .618) % 1) : 0), spread: 1.3, along: true,
      tip: '오른쪽으로 당겨 보세요', label: '오른쪽으로 당기기', rest: [.60, .60], port: [.52, .42], dir: [1, 0], len: .34, chord: [45, 52, 57, 60, 64, 69, 72],
      tipAt: (c, b) => (c.port() && c.h < 620 ? [c.hand.x - 24 - b / 2, c.hand.y - 14] : null), // 아주 작은 화면에서는 오른쪽에 글이 있어요
      now: '<p class="b">실 한 가닥이<br>남았어요.</p><p class="s">1684년 가을, 프랑스의 왕 루이 14세는 당구를 일찍 그만두고 영국에서 온 새 춤을 보러 무도회에 왔어요.</p><p class="s">실의 반대쪽 끝은 누가 잡고 있을까요?</p>', then: FACE },
    leg(0), leg(1), leg(2), leg(3),
    { id: 'd-rise', to: 'top', hand: rise, enter: into('t4', () => { hush(); load(); }), draw: paint, frame: each((c) => { now.dimT = mix(1, .4, cl(c.st.p)); }),
      tip: '위로 당겨 보세요', label: '위로 당기기', how: '스페이스를 누르고 있으면 올라가요', rest: [.56, .60], port: [.50, .46], dir: [0, -1], len: .42, chord: [45, 52, 57, 60, 64, 69, 72] },
    { id: 'd-chain', auto: .4, stay: true, button: '이어서', enter: into('top', (c) => { u.t = 0; now.pg = now.pgT = 0; now.dimT = .4; load(); if (c.world && !ready()) c.text(BARE); }), draw: paint, frame: each((c, dt) => { clock(c, dt); u.t += dt; if (u.t > .9 && ready() && !now.pgT) { now.pgT = 1; c.text(PAGE); } if (now.pgT !== now.pg || (!now.pgT && u.t < 20)) c.poke(); if (!u.on && now.pg > .9) { u.on = 1; pile(c, 0); pile(c, 2, .36, .09); } }), now: PAGE },
    { id: 'd-shell', to: 'hall', hand: open, enter: into('top', (c, jump) => { u.k = 0; now.skT = now.wvT = 0; now.dimT = .4; now.pgT = 1; if (jump) now.pg = 1; load(); }), draw: paint,
      frame: each((c, dt) => { clock(c, dt); c.step.tip = now.pg > .5 ? '종이 밖으로 당겨 보세요' : '밖으로 당겨 보세요'; now.skT = cl(c.st.p); now.pgT = 1 - cl(c.st.p * 1.5); now.dimT = mix(.4, 1, now.skT); if (now.sk < u.k / 5 - .25) u.k--; if (u.k < 5 && now.sk > .10 + u.k * .19) pile(c, u.k++); }),
      tip: '밖으로 당겨 보세요', label: '밖으로 당기기', how: '스페이스를 누르고 있으면 솟아요', rest: [.74, .50], port: [.62, .40], dir: [1, 0], len: .28,
      now: '<p class="b">춤추던 자리 둘레에<br>실이 남아 있어요.</p><p class="s">밖으로 당기면 무엇이 될까요?</p>' },
    { id: 'd-hall', auto: .8, stay: true, button: '이어서', enter: into('hall', (c) => { now.skT = now.wvT = now.dimT = 1; now.pgT = 0; now.sun = calm ? 0 : .6; [0, 1, 2, 4].forEach((k) => pile(c, k, .5, .05 + k * .07)); }), draw: paint, frame: each(clock),
      now: '<p class="b">춤추던 자리가<br>무도회장이 됐어요.</p><p class="s">〈사슬〉을 어디에서 추었는지는 몰라요. 대신 베르사유 궁전의 정원에 있던 무도회장을 떠올려 지었어요. 물이 조개껍데기로 꾸민 계단을 타고 흘러내리고, 그 앞에서 춤을 추었어요.</p>' },
    { id: 'd-king', to: 'king', auto: 1.3, stay: true, button: '이어서', enter: into('king', (c) => { now.sun = calm ? 0 : .8; now.pg = now.pgT = 0; free(c.world); }), draw: paint,
      frame: each((c, dt) => { clock(c, dt); const k = u.k || 0; u.k = calm ? 1 : Math.min(1, k + dt / 1.1); if (u.k < 1) c.poke(); king(c, ez(u.k), 0, 1); if (k < .8 && u.k >= .8) now.ring[0] = calm ? 0 : .8; }),
      now: '<p class="b">금빛 실 한 가닥은<br>왕에게서 왔어요.</p><p class="s">루이 14세는 춤 아카데미를 세우고, 그 선생들에게 세금을 면제해 주었어요.</p>' },
    // 다시 실 한 가닥으로. 둘 사이의 실이 길어져 내 실이 되고, 왕의 실이 그 위를 가로질러요. 멜로디는 다음 활동(카논)의 첫 음인 레에서 멈춰요
    { id: 'd-thread', to: 'last', auto: 4.6, stay: true, button: '이어서', enter: into('king', (c) => { hush(); last = [76, 74, 76, 72, 74, 76, 74].map((m, k) => c.note(m, .5, { t: c.S.now + .5 + [0, 1.5, 2, 3, 4.5, 5, 6][k] * .34, dur: .9 })); }), draw: paint,
      frame: each((c) => { king(c, 1, ez((c.st.p - .10) / .42), 1); }), lag: (i, T, A) => (i % 280 ? 1 - Math.hypot(PX(A, i), PY(A, i) - 1, (PZ(A, i) + 1) * .6) / 13 : 0), spread: 1.4,
      now: '<p class="b">반대쪽 끝은<br>자리를 바꾸는 상대가<br>잡고 있었어요.</p><p class="s">그 뒤에서는 다음 쌍이 앞 쌍이 있던 자리를 따라 밟고 있었어요.</p><p class="s">다음에는 사람 대신 멜로디가 차례로 출발해요.</p>' },
    { id: 'd-out', auto: .7, enter: into('king'), draw: paint, frame: each((c) => { king(c, 1, 1, 1 - ez(c.st.auto)); }) },
  ],
};
