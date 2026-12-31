// 무대를 바꾸는 줄: 그림판을 한 장씩 밀어 보고, 무대 밑의 굴대에 줄을 모두 걸고, 돌을 매단 긴 줄을 신호에 맞춰 놓으면 궁전이 한꺼번에 항구가 돼요. 끝에는 무대 앞의 객석이 보여요.
// 사실의 근거는 .project/stages/S6.md에 있어요. 무대와 객석의 모양은 ropes-stage.js, 판화 그림판은 ropes-paper.js, 소리는 ropes-sound.js
import { F, cl, dyed, ez, mix, rnd, x as X, y as Y, z as Z } from '../shape.js'; import { at, buf, program, set, up } from '../gl.js'; import { pull } from '../hands.js';
import { GAP, ROPE, slot, stageOf, state } from './ropes-stage.js'; import { Flats } from './ropes-paper.js'; import { Works } from './ropes-sound.js';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---- 이 장면의 기억. now 지금 무대, u 이 걸음에서만 쓰는 것, fall 돌을 놓은 뒤의 시계, works 소리
let now = null, u = {}, fall = null, works = null, last = []; const flats = new Flats();
// 걸음마다 시작하는 무대의 모습(이전 장면으로 돌아왔을 때와 멈춘 그림에도 써요)
const GLOW = .26, one = [0, 1], two = [1, 1], full = { p: 1, ln: 1 }, SET = {
  palace: {}, one: { p: [...one, ...Array(14).fill(0)] }, two: { p: [...two, ...Array(14).fill(0)] }, whole: { under: 1, house: 1 }, hooked: { ln: 1, under: 1, house: 1 }, dropped: { ...full, under: 1, house: 1 },
  harbour: { ...full, morph: 1, wind: 1, off: 0 }, hall: { ...full, morph: 1, wind: 1, off: 0, under: GLOW, sp: 1, bd: 1 },
}; SET.guest = SET.hall;
const still = (k) => { const w = SET[k]; return { ...w, p: w.p || 0, ln: w.ln || 0 }; };

// ---- 눈. need 가로 화면에서 꼭 들어와야 하는 가로세로 비, pn 세로 화면에서의 비, up 세로 화면에서 위로 올리는 만큼
const eye = (E) => { const v = [0, 1, 2].map((i) => E.eye[i] - E.at[i]), d = Math.hypot(...v); return { lift: E.up, cam: { d, a: Math.atan2(v[0], v[2]), e: Math.asin(v[1] / d), at: E.at, sh: E.sh, bg: E.bg, get fit() { const r = innerWidth / innerHeight; return [Math.max(1, E.need / r) / Math.max(1, 1.5 / r), E.pn / r / Math.max(1, .52 / r)]; } } }; };
const FRONT = eye({ eye: [0, 3.4, 13.9], at: [0, 3.2, -3], sh: [.17, 0], need: 1.62, pn: 1.36, up: .24, bg: [.015, .011, .008] }), WHOLE = eye({ eye: [-3.2, 4.4, 18.9], at: [1.5, 2.55, -2], sh: [.14, .02], need: 1.62, pn: 1.32, up: .20, bg: [.012, .010, .009] });
const SEA = eye({ eye: [.3, 3.1, 12.6], at: [0, 3.05, -3], sh: [.18, 0], need: 1.74, pn: 1.16, up: .24, bg: [.008, .015, .030] }), HALL = eye({ eye: [0, 5.4, 23.35], at: [0, 4.25, 0], sh: [.17, 0], need: 1.55, pn: 1.0, up: .22, bg: [.013, .006, .005] });
const live = (k, E) => ({ ...E, live: true, still: `a/ropes/${k}.jpg`, make: (N) => { const o = new Float32Array(N * F); stageOf(N).weave(state(still(k)), o, new Float32Array(N * 2)); return o; } });

// ---- 그리기. 무대가 물린 쪽의 자리는 달라졌을 때만 다시 적어 올려요. 무대끼리는 모습이 하나라 한쪽만 올리고(ONLY), 실 한 가닥과 오갈 때는 엔진의 용수철이 둘 사이를 옮겨 줘요
const mem = { world: null, P: null, flip: null, a: -1, b: -1 };
function loom(world) { const { gl } = world.W; if (mem.world === world) return; mem.world = world; if (!mem.P || mem.gl !== gl || !gl.isProgram(mem.P.p)) { mem.gl = gl; mem.P = program(gl, VS, FS, ['c', 'D', 'A0', 'A1', 'A2', 'B0', 'B1', 'B2']); const [A, B, D] = [F, F, 4].map((n) => new Float32Array(12 * n)), [a, b, d] = [A, B, D].map((q) => buf(gl, q, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW)); mem.cord = { A, B, D, a, b, d }; } mem.flip = new Uint8Array(world.N); mem.a = -1; }
function paint(c, w, h) {
  const { world } = c, { W, N, list } = world, { gl, D } = W; loom(world); if (!now) now = state(still('palace')); const { flip, P } = mem, S = stageOf(N), a = !!list[world.a].live, b = !!list[world.b].live, to = a ? W.A : W.B, by = a ? W.B : W.A, anew = mem.a !== world.a || mem.b !== world.b || !D[a ? 2 : 3];
  if (S.flow(now) || anew) {
    const { E } = S; to.set(S.O);
    // 실의 앞뒤를 옮겨 갈 모양에 맞춰요. 안 맞으면 가는 동안 실이 뒤집혀요
    if (anew) { mem.a = world.a; mem.b = world.b; for (let i = 0; i < N; i++) { const o = i * F; flip[i] = a !== b && to[o + 4] * by[o + 4] + to[o + 5] * by[o + 5] + to[o + 6] * by[o + 6] < 0 ? 1 : 0; } }
    for (let i = 0; i < N; i++) { const o = i * F, e = i * 4, v = E[i * 2], t = E[i * 2 + 1]; if (flip[i]) { to[o + 4] = -to[o + 4]; to[o + 5] = -to[o + 5]; to[o + 6] = -to[o + 6]; const g = to[o + 11]; if (g < 0) to[o + 11] = g > -20 ? g - 20 : g + 20; } if (D[e + 1] < v) D[e + 1] = v; D[e + 2] = a ? t : 0; D[e + 3] = b ? t : 0; }
    if (a && b) W.B.set(W.A); up(gl, a ? W.ab : W.bb, to);
  }
  gl.useProgram(P.p); gl.uniform1f(P.u.ONLY.l, a && b ? 1 : 0); const was = W.P, leaf = now.paper > 0 && now.sink < 1 && flats.take(gl, world); W.P = P; if (leaf) W.draw = (o) => layers(world, o); try { world.draw(w, h); } finally { W.P = was; if (leaf) delete W.draw; }
}
// 종이 그림판이 있을 때: 그 뒤의 실, 종이, 그 앞의 실(긴 줄, 기계, 기둥과 막) 차례로 나눠 그려요. 손에 잡힌 실은 엔진이 맨 끝에 그려요
// aim 실을 k번째부터 물려요. 그림 장치에 거는 말을 줄이려고 한 묶음에 한 번만 해요
function aim({ gl, ia, cb }, ab, bb, db, k = 0) { at(gl, 0, cb, 2); ia.vertexAttribDivisorANGLE(0, 0); at(gl, 1, db, 4, 16, k * 16); for (let i = 0; i < 3; i++) { at(gl, 2 + i, ab, 4, F * 4, k * F * 4 + i * 16); at(gl, 5 + i, bb, 4, F * 4, k * F * 4 + i * 16); } for (let i = 1; i < 8; i++) ia.vertexAttribDivisorANGLE(i, 1); }
// 긴 줄은 종이 뒤의 실 사이에 GAP마다 섞여 있어서, 따로 모아(cord) 종이 앞에 그리고 처음 그릴 때는 숨겨요(D.z = -1)
function layers({ W, C, N }, o) {
  if (o.FADE > .003) {
    const { gl, ia, D } = W, k = stageOf(N).split(now), n = now.house > .003 ? Math.ceil(k / GAP) : 0, { cord } = mem, go = (n) => ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 26, n);
    for (let i = 0; i < n; i++) { const e = i * GAP, f = e * F; cord.A.set(W.A.subarray(f, f + F), i * F); cord.B.set(W.B.subarray(f, f + F), i * F); cord.D.set(D.subarray(e * 4, e * 4 + 4), i * 4); D[e * 4 + 2] = -1; }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); up(gl, W.db, D); for (let i = 0; i < n; i++) D[i * GAP * 4 + 2] = cord.D[i * 4 + 2];
    gl.useProgram(W.P.p); set(gl, W.P, { SW: W.swirl, ...o }); aim(W, W.ab, W.bb, W.db); go(k); ia.vertexAttribDivisorANGLE(1, 0); ia.vertexAttribDivisorANGLE(2, 0);
    flats.draw(now, C.VP, o.FADE, !gl.rough); gl.useProgram(W.P.p);
    if (n) { up(gl, cord.a, cord.A); up(gl, cord.b, cord.B); up(gl, cord.d, cord.D); aim(W, cord.a, cord.b, cord.d); go(n); }
    aim(W, W.ab, W.bb, W.db, k); go(N - k); for (let i = 0; i < 8; i++) { ia.vertexAttribDivisorANGLE(i, 0); gl.disableVertexAttribArray(i); }
  }
  if (W.ln) Object.getPrototypeOf(W).draw.call(W, { ...o, FADE: 0 });
}

// ---- 매 장
const near = (a, b, k) => a + (b - a) * Math.min(1, k);
function tick(c, dt) { if (!now) return; if (now.paper < 1 && c.world && flats.im) { now.paper = Math.min(1, now.paper + (calm ? 1 : dt * 1.6)); c.poke(); } if (c.world) { if (stageOf(c.world.N).step(now, dt, calm) > .002) c.poke(); } else { now.pp.set(now.p); now.hs = now.h; } works.tend(); }
// 돌을 놓은 뒤. 돌이 떨어지고 → 그림판이 한꺼번에 미끄러지고 → 무대 밑이 어두워진 다음에야 바닥과 뒤쪽 풍경이 바뀌어요(이 둘은 굴대가 움직인 것이 아니에요)
function falling(c, dt) {
  if (!fall) return; const t = fall.t += dt, f = cl(t / .62), k = ez((t - .75) / .85); if (t > 5) { fall = null; return; } now.h = 1 - f * f; if (!fall.hit && f >= 1) { fall.hit = true; works.thud(1); } for (let j = 0; j < 16; j++) now.p[j] = ez((t - .06 - .012 * (j >> 1)) / .62); works.roll(t < 1 ? 1 - .5 * t : 0);
  now.under = now.house = 1 - k; now.off = mix(.34, 0, k); if (t > 1.45) now.morph = 1; if (t > 2.7) now.wind = 1; c.poke();
}
const each = (f) => (c, dt) => { if (f) f(c, dt); tick(c, dt); };
// 걸음에 들어설 때. k 이전 장면으로 돌아왔거나 바로 왔을 때의 무대, f 그 밖에 할 일
const into = (k, f, anew) => (c, jump) => { works = works || new Works(c.S); u = {}; mem.a = -1; if (jump || anew || !now) { now = state({ ...still(k), paper: flats.im && c.world ? 1 : 0 }); fall = null; } if (c.world) c.world.look(c.w * c.q, c.h * c.q); if (f) f(c, jump); };
const px = (c, P) => { const s = c.world.spot(P); return [s[0] * c.w, s[1] * c.h]; }, seen = (c) => !!(c.world && c.world.C), glow = (c, x, y, r = 48) => { c.world.knot = [x / c.w, y / c.h, (c.st.held ? r + 10 : r + 5 * Math.sin(c.T * 2)) * c.q, c.hand.a]; };

// ---- 손짓 1. 그림판 밀기: 무거워서 손보다 늦게 따라오고, 놓은 자리에 그대로 서 있어요
const edge = (j, p) => { const s = slot(j); return [s.x + s.s * s.out * (1 - p) - s.s * .95 * s.k, s.y + 1.3 * s.k, s.z + .3]; }, span = (c, j) => (seen(c) ? Math.abs(px(c, edge(j, 0))[0] - px(c, edge(j, 1))[0]) * 1.05 : c.w * .22);
const push = {
  ...pull, far: () => false, tie(c) { c.lead = []; },
  home(c) { const { j } = c.step; if (!seen(c)) return pull.home(c); const P = px(c, edge(j, now.pp[j])); return [P[0] - slot(j).s * 20, P[1]]; },
  down(c) { works.rest(); u.from = u.want || 0; u.x0 = this.home(c)[0]; u.dx = u.dy = 0; },
  move(c, dx, dy) { const { j } = c.step; u.want = cl(u.from - slot(j).s * dx / span(c, j)); u.dx = dx; u.dy = dy; },
  press(c, dt) { u.want = cl((u.want || 0) + dt * .9); },
  up(c, cut) { if (!cut && c.grab.key === 'hold' && u.want < 1) return 'on'; u.dx = u.dy = 0; },
  run(c, dt) {
    const { j } = c.step, v = cl((u.want || 0) - now.p[j], -.62 * dt, .62 * dt); now.p[j] += v; c.st.p = now.p[j]; works.roll(Math.abs(v) / (dt || 1) * .75); if (Math.abs(v) > 1e-5) c.poke();
    if (c.st.held && !c.grab.key) { c.hand.fx = cl((u.dx - (this.home(c)[0] - u.x0)) * .25, -46, 46); c.hand.fy = cl(u.dy * .35, -40, 40); } else c.hand.fx = c.hand.fy = 0;
    if (now.p[j] > .97) { now.p[j] = 1; works.thud(.5); works.roll(0); c.done(); }
  },
  // 안내는 무대 바로 밑의 어두운 곳에
  tipAt: (c, w) => { if (!seen(c)) return pull.tipAt(c, w); const x = c.home()[0], y = px(c, [0, 0, 1.2])[1]; return [cl(x, w / 2 + (c.w > c.h * 1.6 ? c.w * .41 : 14), c.w - w / 2 - 14), y + 16]; }, // 옆으로 긴 화면에서는 글의 첫 줄과 나란해져서 글의 오른쪽으로
  // 손에서 그림판의 가장자리로 실 여덟 가닥
  knot(c) { const { world, hand } = c, { j } = c.step, s = slot(j); if (hand.a <= .01) return; const P = edge(j, now.pp[j]), K = world.at(hand.x / c.w, hand.y / c.h, world.depth(P)); [-.5, .1, .7, 1.2, 1.7, 2.3, 2.9, 3.5].forEach((d, i) => world.W.lead(i, K, [P[0] + s.s * (.15 + .1 * (i % 3)), P[1] + d * s.k, P[2]], .35 + .4 * ((i * .618) % 1), [1, .84, .58], -1, 0)); world.W.ln = 8; glow(c, hand.x, hand.y); },
  path(c) { const { j } = c.step; return { dx: -slot(j).s * span(c, j) * 1.02, dy: 0 }; },
};
// ---- 손짓 2. 무대 들어 올리기: 엔진의 당기기 그대로, 매듭만 무대의 발치에
const lift = { ...pull, home(c) { if (seen(c) && !c.st.held && c.st.p < .02) u.home = px(c, [0, .02, .9]); return u.home || pull.home(c); } };
// ---- 손짓 3. 늘어진 줄을 쓸어 굴대에 걸기. 아홉 자리를 넘기고 손을 떼면 나머지는 저절로 걸려요
const NOTES = [41, 45, 48, 53, 57, 60, 65, 69, 41, 43, 46, 50, 55, 58, 62, 67], from = [-6.8, -1.62, -2.8], to = [6.8, -1.62, -2.8]; // 앞줄과 뒷줄의 가운데 높이로 쓸어야 열여섯 자리에 모두 닿아요
function hook(c, j) { if (now.ln[j]) return; now.ln[j] = 1; if (c.world && !calm) stageOf(c.world.N).buzz(now, .10, j); c.note(NOTES[u.n], .5, { dur: 2 }); u.n++; c.poke(3); }
const free = () => { let j = 0; while (now.ln[j]) j++; return j; };
const sweep = {
  ...pull, far: () => false, tie(c) { c.lead = []; },
  home: (c) => (seen(c) ? px(c, from) : pull.home(c)),
  down(c, x, y) { u.auto = false; u.k = 0; u.at = c.grab.key ? null : [x, y]; if (u.at && c.world) this.touch(c, u.at, u.at); },
  move(c, dx, dy) { const b = [c.grab.x + dx, c.grab.y + dy], a = u.at || b; u.at = b; c.hand.fx = b[0] - c.home()[0]; c.hand.fy = b[1] - c.home()[1]; if (c.world) this.touch(c, a, b); else while (u.n < Math.min(16, Math.abs(dx) / (c.w * .5) * 16)) hook(c, free()); },
  // 손가락이 지나간 길 가까이 늘어진 줄을 모두 걸어요. 자리마다 줄이 둘(서 있는 그림판, 기다리는 그림판)
  touch(c, a, b) {
    const r = Math.max(44, c.span() * .062), hit = (P, Q) => { const d = [Q[0] - P[0], Q[1] - P[1]], l = d[0] * d[0] + d[1] * d[1] || 1; for (const t of [0, .5, 1]) { const m = [mix(a[0], b[0], t), mix(a[1], b[1], t)], v = cl(((m[0] - P[0]) * d[0] + (m[1] - P[1]) * d[1]) / l); if (Math.hypot(m[0] - P[0] - d[0] * v, m[1] - P[1] - d[1] * v) < r) return true; } return false; };
    for (let j = 0; j < 16; j++) if (!now.ln[j]) { const s = slot(j); for (const x of [s.x, s.x + s.s * s.out]) if (!now.ln[j] && hit(px(c, [x, -1.05, s.z]), px(c, [x, -2.6, s.z]))) hook(c, j); }
  },
  press(c, dt) { u.k += dt; while (u.k > .11 && u.n < 16) { u.k -= .11; hook(c, free()); } },
  up(c, cut) { u.at = null; c.hand.fx = c.hand.fy = 0; if (cut) return; if (c.grab.key === 'hold' && u.n < 16) return 'on'; if (u.n >= 9) { u.auto = true; u.k = 0; } },
  run(c, dt) {
    const { st, step } = c; if (u.auto && u.n < 16) { u.k += dt; if (u.k > .12) { u.k = 0; hook(c, free()); } c.poke(); } const rest = !st.held && !u.auto && u.n < 16; st.p = rest && c.world ? 0 : u.n / 16; if (rest && u.n !== u.told) { u.told = u.n; step.tip = u.n ? `${16 - u.n}자리가 남았어요. 마저 쓸어 보세요` : TIP; }
    if (u.n > 15) { u.end = (u.end || 0) + dt; c.poke(); if (u.end > .7) c.done(); }
  },
  // 쉬는 동안에는 매듭이 왼쪽 끝에서 밝게 기다렸다가 쓸 길을 따라 미끄러지며 어두워져요. 멈춘 화면으로 봐도 어디서 시작할지 보이게
  knot(c) { const { world, st, hand } = c; if (hand.a <= .01 || u.n > 15 || u.auto) return; if (st.held) { if (u.at) glow(c, u.at[0], u.at[1], 38); return; } const t = calm ? 0 : (c.T * .32) % 1.6, a = px(c, from), b = px(c, to), m = cl(t - .45), v = ez(m); world.knot = [mix(a[0], b[0], v) / c.w, mix(a[1], b[1], v) / c.h, 46 * c.q, hand.a * (1 - ez(m * 1.05)) * (t > .45 ? 1 : cl(t * 8))]; if (!calm) c.poke(); },
  tipAt: (c, w) => { if (!seen(c)) return pull.tipAt(c, w); const [x, y] = px(c, c.port() ? [0, -4.6, .5] : [0, -3.75, .5]); return [c.h < 520 && !c.port() ? c.w - w / 2 - 12 : x, y + 6]; },
  path: (c) => { const a = c.home(), b = seen(c) ? px(c, to) : [c.w * .9, a[1]]; return { dx: b[0] - a[0], dy: b[1] - a[1] }; },
}, TIP = '왼쪽 끝에서 오른쪽으로 줄을 쓸어 보세요';
// ---- 손짓 4. 긴 줄을 당겨 돌을 올리고, 잡고 있다가 신호에 놓기. 놓는 것에 뜻이 있어서, 놓은 것(up)과 끊긴 것(cut)을 갈라요
const PULL = '꾹 눌러 당기기', WAIT = '<p class="b">꼭 잡고<br>신호를 기다리세요.</p><p class="s">그때 이 줄을 잡고 있던 사람은<br>누구였을까요?</p>', NOW = '<p class="b">신호가 났어요.<br>지금 손을 놓으세요!</p>';
const haul = {
  ...pull, far: () => false, tie(c) { c.lead = []; }, home: (c) => (seen(c) ? px(c, [ROPE.x, ROPE.y, ROPE.z]) : pull.home(c)),
  down(c) { u.w = u.wait = 0; u.rung = false; works.play(); },
  move(c, dx, dy) { u.w = cl(Math.hypot(Math.max(0, dy), dx * .4) / (c.span() * .34)); c.hand.fx = dx * .9; c.hand.fy = Math.max(0, dy) * .9; },
  press(c, dt) { u.w = cl(u.w + dt * .8); c.hand.fx = 0; c.hand.fy = u.w * c.span() * .3; if (c.grab.key === 'full' && u.rung && u.wait > 2.8) c.up(); },
  up(c, cut) {
    const high = now.hs > .55; c.hand.fx = c.hand.fy = 0; if (!cut && high) { fall = { t: 0, hit: false, early: !u.rung }; now.cord = null; c.next(); return; }
    if (!cut && c.grab.key === 'hold') return 'on';
    u.w = 0; u.wait = 0; u.rung = false; if (now.hs > .08) u.land = now.hs / 3 + .05; c.text(LONG); c.label(PULL);
  },
  run(c, dt) {
    const { st } = c, h = now.h; now.h += cl((u.w || 0) - h, -3 * dt, .95 * dt); if (Math.abs(now.h - h) > 1e-5) c.poke(); if (u.land && (u.land -= dt) <= 0) { u.land = 0; works.thud(.5); if (!calm) now.ropeA = .08; }
    if (!st.held || now.hs < .93) return; c.poke(); if (!u.wait) { c.text(WAIT); c.label('잡고 기다리기'); } u.wait += dt; if (u.wait > 2.2 && !u.rung) { u.rung = true; works.whistle(); now.lamp = 2.6; if (!calm) now.ropeA = .09; c.text(NOW); c.label('손 놓기'); }
  },
  beat: () => Math.floor(now.h * 6.99),
  knot(c) { const { world, hand, st } = c; now.cord = null; if (hand.a <= .01) return; if (st.held) now.cord = world.at(hand.x / c.w, hand.y / c.h, world.depth([ROPE.x, ROPE.y, ROPE.z])); glow(c, hand.x, hand.y); },
  // 안내는 줄이 끝나는 도르래 밑, 어두운 곳에
  tipAt: (c, w) => { if (!seen(c)) return pull.tipAt(c, w); const [x, y] = px(c, [ROPE.x, -2.75, ROPE.z]); return [x + w * .35, y + 14]; },
  path: (c) => ({ dx: 0, dy: c.span() * .36 }),
};

// ---- 글
const LONG = '<p class="b">그림판의 줄이 모두<br>굴대에 걸렸어요.</p><p class="s">이제 긴 줄을 당겨 보세요. 무거운 돌이 올라가요.</p>';
const DONE = '<p class="b">손을 놓자<br>궁전이 항구가 됐어요.</p><p class="s">그림판 열여섯 장이 한꺼번에 미끄러졌고, 음악은 멈추지 않았어요.</p>', EARLY = '<p class="b">신호보다 먼저 놓았어요.</p><p class="s">그래도 그림판 열여섯 장이 한꺼번에 미끄러져, 궁전이 항구가 됐어요.</p>';
// 첫 그림판을 민 뒤의 글. 판화를 못 받아 실로 짠 그림판이 서 있으면 판화 이야기를 하지 않아요
const CUT = '<p class="b">그림판 한 장이 바뀌었어요.</p><p class="s">토렐리가 네 해 뒤 파리에서 꾸민 무대의 옛 판화예요.</p>', WOVEN = '<p class="b">그림판 한 장이 바뀌었어요.</p><p class="s">음악은 멈춰서 기다려요.</p>', told = (c) => (!c.world || flats.im ? CUT : WOVEN);
const drop = (c) => { works.play(true); if (!fall) fall = { t: 0, hit: false, early: false }; if (c.world && !calm) stageOf(c.world.N).buzz(now, .10); };

// ---- 표를 산 관객의 실(씨실). 객석의 한 칸에서 신호를 기다리던 자리까지 건너가고, 장면이 끝날 때는 내 실을 가로질러 남아요
const COIN = [1, .78, .36], HAIR = Array.from({ length: 10 }, (_, j) => (((j * .7548) % 1) - .5) * .7), BOX = [-7.2, 6.3, 5.4]; let seat = null; // seat 두 끝이 객석 화면에서 있던 자리(0~1). 눈이 옮겨 가도 거기서부터 움직여요
// k 건너간 만큼, x 내 실 곁으로 옮겨 온 만큼, b 밝기
function guest(c, k, x, b) {
  const { world, w, h } = c; if (!seen(c)) return; if (!x || !seat) seat = [world.spot(BOX), world.spot([ROPE.x, ROPE.y, ROPE.z])]; const v = c.port() ? .29 : .33, to = [[-.04, v + .05], [1.04, v - .05]], [P, R] = seat.map((s, i) => [mix(s[0], to[i][0], x) * w, mix(s[1], to[i][1], x) * h]), Q = [mix(P[0], R[0], k), mix(P[1], R[1], k)], l = Math.hypot(R[0] - P[0], R[1] - P[1]) || 1, n = [-(R[1] - P[1]) / l, (R[0] - P[0]) / l], at = (p, o) => world.at((p[0] + n[0] * o) / w, (p[1] + n[1] * o) / h, 9);
  HAIR.forEach((o, i) => world.W.lead(i, at(P, o), at(Q, o), .75, COIN, 0, 0)); world.W.ln = HAIR.length; world.hand = b;
}

export default {
  shapes: {
    first: dyed('#086b63'), palace: live('palace', FRONT), one: live('one', FRONT), two: live('two', FRONT), whole: live('whole', WHOLE), hooked: live('hooked', WHOLE), dropped: live('dropped', WHOLE), harbour: live('harbour', SEA), hall: live('hall', HALL), guest: live('guest', HALL), last: { ...dyed('#086b63'), still: 'a/ropes/last.jpg' },
  },
  need: (c) => { if (c.world) { stageOf(c.world.N); loom(c.world); } flats.need(() => c.poke()); },
  hush: () => { flats.drop(); if (works) works.hush(); for (const n of last) if (n) n.stop(0, true); last = []; },
  steps: [
    { id: 'r-stage', from: 'first', to: 'palace', enter: into('palace', null, true), draw: paint, frame: each((c) => { now.dark = ez((c.st.p - .55) / .4); }), lag: (i, T) => .75 * cl((.6 - Z(T, i)) / 12) + .25 * rnd(i, 41), spread: 1.1, swirl: [0, 0, 0, .7], along: true,
      tip: '실을 오른쪽으로 당겨 보세요', label: '실 당기기', rest: [.60, .60], port: [.52, .42], dir: [1, 0], len: .34, chord: [41, 48, 53, 57, 60, 65, 69], done: () => works.play(false),
      now: '<p class="b">아래에서 받치는 것은<br>음악에만 있지 않았어요.</p><p class="s">이 실을 당겨 1641년 베네치아의 극장으로 가 볼까요?</p>',
      then: '<p class="b">무대에 궁전이 섰어요.</p><p class="s">무대와 기계는 토렐리라는 사람이 맡았어요. 양옆에 그림판이 여덟 장씩 서 있으니, 한 장씩 밀어서 바꿔 볼까요?</p>' },
    { id: 'r-push', to: 'one', j: 1, hand: push, enter: into('palace', (c, jump) => { now.dark = 1; now.mark = 1; if (jump) works.play(false); }), draw: paint, frame: each(),
      tip: '옆에 선 그림판을 안으로 밀어 보세요', label: '그림판 밀기', how: '스페이스를 누르고 있으면 밀려요', rest: [.90, .42], port: [.86, .36], dir: [-1, 0], done: (c) => { c.step.then = told(c); }, then: CUT },
    { id: 'r-push2', to: 'two', j: 0, hand: push, enter: into('one', (c) => { now.mark = 0; now.mk = 0; c.text(u.said = told(c)); }), draw: paint, frame: each((c) => { const t = told(c); if (t !== u.said && c.st.mode === 'pull') c.text(u.said = t); }), // 판화가 늦게 오면 글도 그때 바꿔요
      tip: '반대쪽도 밀어 보세요', label: '그림판 밀기', how: '스페이스를 누르고 있으면 밀려요', rest: [.30, .42], port: [.14, .36], dir: [1, 0],
      then: '<p class="b">두 장을 바꾸는 동안<br>음악이 멈춰 있었어요.</p><p class="s">그림판은 아직 열네 장이나 남았어요. 두 장은 제자리로 돌려놓고, 무대 밑을 들여다볼까요?</p>' },
    { id: 'r-lift', to: 'whole', hand: lift, enter: into('two', () => { now.mark = -1; works.roll(0); }), draw: paint,
      frame: each((c, dt) => { const { p } = c.st; now.under = near(now.under, ez(p * 1.3), dt * 9); now.house = near(now.house, ez(p), dt * 9); if (p > .35 && !u.back) { u.back = .8; now.p[0] = now.p[1] = 0; works.roll(.35); } if (u.back > 0 && (u.back -= dt) <= 0) { u.back = -1; works.roll(0); } }),
      tip: '무대를 위로 끌어 올려 보세요', label: '무대 들어 올리기', how: '스페이스를 누르고 있으면 올라가요', rest: [.585, .66], port: [.50, .48], dir: [0, -1], len: .38, chord: [57, 53, 50, 48, 45, 43, 41],
      then: '<p class="b">그림판마다 줄이 달려 있어요.<br>모두 굴대 하나에 걸어 보세요.</p><p class="s">굴대는 돌아가는 굵은 나무예요.</p>' },
    { id: 'r-hook', to: 'hooked', hand: sweep, enter: into('whole', (c) => { u.n = 0; u.told = 0; u.k = 0; c.step.tip = TIP; works.roll(0); now.under = now.house = 1; now.p.fill(0); }), draw: paint, frame: each(),
      tip: TIP, label: '줄 걸기', how: '스페이스를 누르고 있으면 하나씩 걸려요', rest: [.30, .70], port: [.12, .56], dir: [1, 0], then: LONG },
    { id: 'r-rope', hand: haul, enter: into('hooked', () => { now.ln.fill(1); works.play(false); }), draw: paint, frame: each(),
      tip: '긴 줄을 아래로 당겨 보세요', label: PULL, how: '스페이스를 꾹 누르고 있으면 돌이 올라가고, 떼면 놓아요', rest: [.86, .38], port: [.84, .34], dir: [0, 1], len: .34, chord: [41, 45, 48, 53, 57, 60, 65], now: LONG },
    // 손을 놓은 뒤: 돌이 떨어지고(drop), 눈이 무대 앞으로 가고(sail), 항구를 보고(look), 객석이 둘러서요(shell)
    { id: 'r-drop', to: 'dropped', auto: .95, enter: into('hooked', (c, jump) => { if (jump) now.h = now.hs = 1; drop(c); }), draw: paint, frame: each(falling) },
    { id: 'r-sail', to: 'harbour', auto: 2.8, enter: into('dropped', (c, jump) => { if (jump) fall = { t: .95, hit: true }; c.text(c.step.then = fall && fall.early ? EARLY : DONE); }), draw: paint, frame: each(falling) },
    { id: 'r-look', auto: 3.4, stay: calm, button: '이어서', enter: into('harbour'), draw: paint, frame: each(falling) },
    { id: 'r-shell', to: 'hall', auto: 5.4, enter: into('harbour', () => { works.roll(0); works.play(true); u.k = 0; }), draw: paint,
      frame: each((c, dt) => { now.sp = calm ? 1 : Math.min(1, now.sp + dt / 5.2); now.under = ez(now.sp / .22) * mix(.36, GLOW, ez((now.sp - .1) / .5)); c.poke(); if (u.k < 6 && now.sp >= [.16, .28, .40, .52, .64, .80][u.k]) { const h = works.chord(); c.note([h[0], h[1], h[2], h[3], h[1] + 12, h[2] + 12][u.k], .55, { dur: 2.4 }); if (++u.k > 5) c.note(h[0], .6, { dur: 3 }); } }) },
    { id: 'r-seats', auto: .3, stay: true, button: '이어서', enter: into('hall'), draw: paint, frame: each(() => { now.sp = 1; now.under = GLOW; }),
      now: '<p class="b">무대 앞에는 처음부터<br>객석이 있었어요.</p><p class="s">그 무렵 베네치아의 극장에는 작은 칸막이 자리가 층층이 쌓여 있었고, 귀족과 상인이 돈을 내고 빌려 앉았어요. 장면은 그 눈앞에서 한꺼번에 바뀌었어요.</p><p class="w">극장의 장식은 상상으로 그렸어요.</p>' },
    { id: 'r-who', to: 'guest', auto: 1.3, stay: true, button: '이어서', enter: into('hall'), draw: paint,
      frame: each((c, dt) => { const k = u.k || 0; u.k = calm ? 1 : Math.min(1, k + dt / 1.1); if (u.k < 1) c.poke(); guest(c, ez(u.k), 0, 1); if (k < .8 && u.k >= .8) c.note(72, .5, { dur: 2.4 }); }),
      now: '<p class="b">객석의 반대쪽 끝에는 신호를<br>기다리던 사람이 있었어요.</p><p class="s">방금 내가 한 일을 맡은 사람이에요. 1664년에 베네치아의 다른 극장을 찾은 여행자는, 신호가 나자 한 사람이 매달린 돌을 떨어뜨렸다고 적었어요.</p>' },
    // 다시 실 한 가닥으로. 디도의 탄식을 받치는 베이스처럼 낮은 음이 한 칸씩 내려가요
    { id: 'r-thread', to: 'last', auto: 5, stay: true, button: '이어서', now: '<p class="b">표를 산 관객이 있어서<br>이런 극장이 열렸어요.</p><p class="s">그래서 금빛 실 한 가닥을 내 실에 엮어 두어요.</p><p class="s">이제 런던의 무대로 가요. 방금 본 항구처럼 거기에도 배가 나와요.</p>', enter: into('hall', (c) => { works.rest(); works.roll(0); last = [43, 42, 41, 40, 39, 38].map((m, k) => c.note(m, .62, { t: c.S.now + .5 + k * .8, dur: 1.4 })); }), draw: paint, frame: each((c) => { const { p } = c.st; now.dark = 1 - ez(p / .12); if (!calm && now.sink < 1 && (now.sink = ez(p / .34)) >= 1) flats.drop(); guest(c, 1, ez((p - .10) / .42), 1); }), lag: (i, T, A) => 1 - Math.hypot(X(A, i), Y(A, i) - 4, (Z(A, i) - 4) * .5) / 14, spread: 1.4 },
    { id: 'r-out', auto: .7, enter: into('hall', () => { now.dark = 0; now.sink = 1; }), draw: paint, frame: each((c) => { guest(c, 1, 1, 1 - ez(c.st.auto)); }) },
  ],
};

// weave.js의 그리기에서 진주와 그림을 빼고 둘을 더했어요: 밝기가 음수면 뒤를 가리는 어둠(그림판 뒤, 객석의 바닥), ONLY면 두 모양을 섞지 않고 첫째 것만
const VS = `precision highp float; attribute vec2 c; attribute vec4 D,A0,A1,A2,B0,B1,B2; uniform mat4 VP; uniform vec2 RES; uniform float PX,T0,ONLY; uniform vec2 WD; uniform vec3 GV; uniform vec4 SW; varying vec4 vc,vs; varying float vf,vd; varying vec3 vx; uniform float DM;
void main(){ float x=D.x*(1.-ONLY), xc=clamp(x,0.,1.), li=mix(A1.w,B1.w,xc); if(abs(li)<1e-4||D.z<-.5){ gl_Position=vec4(2.,2.,2.,1.); return; }
  vec3 m=mix(A0.xyz,B0.xyz,x), d=normalize(mix(A1.xyz,B1.xyz,x)+vec3(1e-6)); float h=max(0.,mix(A0.w,B0.w,x));
  if(SW.w!=0.){ float r=SW.w*sin(3.14159*xc),co=cos(r),si=sin(r); m.xz-=SW.xz; m.xz=vec2(m.x*co+m.z*si,-m.x*si+m.z*co)+SW.xz; d.xz=vec2(d.x*co+d.z*si,-d.x*si+d.z*co); }
  float t=c.x<.5?c.x*2.*T0:T0+(c.x-.5)*2.*(1.-T0); vec3 P=m+d*h*(2.*t-1.), dw=d*2.*h; float g=(1.-xc)*(1.-ONLY); float tri=t<T0?t/T0:(1.-t)/(1.-T0); P+=GV*tri*g; dw+=GV*g*(c.x<.5?1./T0:c.x>.5?-1./(1.-T0):0.);
  vec4 q=VP*vec4(P,1.), dq=VP*vec4(dw,0.); vec2 s=(dq.xy*q.w-q.xy*dq.w)*RES; float l=length(s); s=l>1e-6?s/l:vec2(0.,1.); s*=sign(q.w);
  float w=max(q.w,.05), wd=mix(D.z>0.?D.z:A0.w>2.?.0112:WD.x,D.w>0.?D.w:B0.w>2.?.0112:WD.y,xc), px=wd*PX/w, amp=D.y*sin(3.14159*t)*PX/w; float vis=max(px,.95); vs=vec4(t*2.-1.,c.y,amp/vis,px/vis*vis/(vis+amp)); float hw=vis*.5+amp+.5; q.xy+=vec2(-s.y,s.x)*c.y*hw/RES*2.*q.w; vc=vec4(mix(A2.rgb,B2.rgb,xc),li); vx=vec3(A2.w,B2.w,xc); vd=1.-DM*pow(sin(3.14159*xc),.6); vf=smoothstep(.016,.034,wd); gl_Position=q; }`;
const FS = `precision highp float; varying vec4 vc,vs; varying float vf,vd; varying vec3 vx; uniform float FADE;
float pf(float v,float u){ return v>=0.?exp(-v*u*u):v>-20.?exp(v*(u*.5+.5)):exp((v+20.)*(.5-u*.5)); }
void main(){ float u=vs.x,a=abs(vs.y); if(vc.a<0.){ gl_FragColor=vec4(0.,0.,0.,min(1.,-vc.a)*(1.-smoothstep(.55,1.,a))*smoothstep(1.,.72,abs(u))*FADE); return; }
  float e=mix(1.-smoothstep(.35,1.,a),exp(-a*a*3.6)*(1.-smoothstep(.8,1.,a)),vf), k=smoothstep(.0,.8,vs.z), f=.42/(sqrt(max(0.,1.-a*a*.985))+.16)*(1.-smoothstep(.92,1.,a)); float body=mix(e,f,k)*vs.w;
  float g=mix(pf(vx.x,u),pf(vx.y,u),vx.z); vec3 o=vc.rgb*(1.-exp(-vc.a*g*vd))*body; gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)))*FADE; }`;
