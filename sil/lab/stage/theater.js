// 무대: 양옆 그림판 열여섯 자리(자리마다 궁전 한 장과 항구 한 장), 바닥, 뒤쪽 풍경, 무대 밑의 굴대와 줄, 높이 매단 돌.
// 모두 곧은 실이에요. 그림판은 판째로 미끄러지고, 실은 저마다 조금씩 늦게 따라가요.
import { cl, mix, ez, sm, N3 } from './gl.js'; import { Loom } from './loom.js'; import { inner, outer, dark, pair, U0, U1, horse } from './shell.js';
const PI = Math.PI, rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], mixc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const L = N3([-.55, .60, .58]), IVORY = [1, .90, .74], GOLD = [1, .74, .40], AMB = [1, .56, .26], CANDLE = [1, .80, .50], RED = [.92, .085, .05], MOON = [.90, .95, 1], TIDE = [.22, .42, .66], SAIL = [1, .90, .74];
const gold = (b) => mixc(AMB, IVORY, cl(.12 + b * 1.1)), moon = (b) => mixc([.30, .44, .66], MOON, cl(.10 + b * 1.1)), sail = (b) => mixc([.62, .56, .54], SAIL, cl(.10 + b * 1.0));
export const AX = { y: -2.75, r: .46 }, ROPE = { x: 6.95, z: .55, top: 8.7 }, STONE = { x: 8.55, lo: .9, hi: 6.75 }, DEEP = 8;
// 그림판 자리 j(0~15): 짝수는 왼쪽, 홀수는 오른쪽. 뒤로 갈수록 작고 안쪽으로 모여요
export const slot = (j) => { const i = j >> 1, s = j & 1 ? 1 : -1, k = 1 - .078 * i; return { i, s, k, x: s * (4.35 * k + .28), z: -.75 - 1.32 * i, y: .085 * i, out: 2.55 * k + .35 }; };
const T = { WING: 1, MORPH: 2, ROPE: 3, AXLE: 4, STONE: 5, FIX: 6, LINE: 7, SEA: 8, BEAD: 9 };

// 말굽 위의 한 자리와 그 자리에서 나란한 쪽
const foot = (u) => { const a = u * 1.98, x = 7.9 * Math.cos(a), z = -8.2 * Math.sin(a), l = Math.hypot(x, z), p = horse(u); return [p[0], p[1], x / l, z / l]; };
export class Theater {
  constructor(gl, lite) {
    this.gl = gl; this.lite = lite; this.r = []; this.q = lite ? .62 : 1; this.build(); const N = this.N = this.r.length; this.X = 60; this.W = new Loom(gl, N + this.X); this.W.n = N; this.id = Uint16Array.from({ length: N }, (_, i) => i); this.ord = this.id; this.shell = null; this.skin = {}; this.sp = this.spT = this.bd = 0; this.arr = 0;
    // 실마다의 지금: 밀린 거리와 빠르기, 떨림
    this.o = new Float32Array(N); this.v = new Float32Array(N); this.a = new Float32Array(N); this.k = new Float32Array(N); for (let i = 0; i < N; i++) this.k[i] = 8.5 + 5 * ((i * .7548777) % 1);
    this.S = Array.from({ length: 16 }, (_, j) => slot(j));
    this.p = new Float32Array(16); this.pp = new Float32Array(16); this.pv = new Float32Array(16); this.ln = new Float32Array(16); this.lp = new Float32Array(16); this.lv = new Float32Array(16); // 자리마다: 손이 바라는 만큼, 지금 만큼, 빠르기 / 굴대에 걸린 정도
    this.h = 1; this.hs = 1; this.turn = 0; this.morph = 0; this.mm = 0; this.wind = 0; this.ww = 0; this.under = 1; this.off = .16; this.t = 0; this.run = 0; this.lamp = 1; this.rest = 1; this.mid = new Float32Array(16); this.ropeA = 0; this.house = 1; this.beads = 0; this.dim = this.dimT = 1; for (const [i, r] of this.r.entries()) { if (r.type === T.WING) this.o[i] = r.set ? 1 : 0; }
  }
  add(type, P, Q, b, col, g = 0, w = .0125, more) { this.r.push({ type, P, Q, b, c: col, g, w, ...more }); }
  // 넷에 하나씩 덜어 내는 대신, 뭉치마다 실의 수를 줄이고 그만큼 굵게 해요
  n(x, least = 3) { return Math.max(least, Math.round(x * this.q)); }
  build() {
    this.floor(); this.back(); for (let i = DEEP - 1; i >= 0; i--) for (const s of [0, 1]) { this.palace(i * 2 + s); this.harbour(i * 2 + s); }
    this.machine(); this.frame();
  }
  // 바닥: 궁전에서는 한 점으로 모이는 돌바닥, 항구에서는 물결
  floor() {
    const n = this.n(190); for (let i = 0; i < n; i++) { const u = (i + .5) / n, z = -.2 - 11.2 * u ** 1.15, k = 1 - .078 * (-z / 1.32), X = 5.0 * k + .4, y = .085 * (-z / 1.32); let P, Q, b, g = 0;
      if (i % 3) { const v = ((i * .618034) % 1) * 2 - 1, a = Math.round(v * 9) / 9; P = [a * 5.0, 0, -.2]; Q = [a * 1.9, .68, -10.6]; b = .22 + .15 * (1 - Math.abs(a)); g = -23; } else { P = [-X, y, z]; Q = [X, y, z]; b = .20; g = 1.2; }
      const r = (rnd(i, 3) * .9 + .5) * k, cx = (rnd(i, 4) * 2 - 1) * (4.6 * k), wz = z + rnd(i, 5) * .3; this.add(T.SEA, P, Q, b, gold(.4), g, .017, { P1: [cx - r, y - .05, wz], Q1: [cx + r, y - .05, wz], b1: (.30 + 1.5 * Math.exp(-((cx / k / 1.5) ** 2)) * (.4 + .6 * rnd(i, 6))), c1: mixc(TIDE, MOON, .25 + .6 * Math.exp(-((cx / k / 1.2) ** 2))), g1: 2.2, d: .5 + .5 * u, ph: i * 1.7, amp: .10 * k }); }
  }
  // 뒤쪽 풍경: 궁전의 먼 문 → 먼 바다와 돛을 편 배. 옆 그림판이 바뀐 다음에 바뀌어요
  back() {
    const Z = -11.6, A = [], B = [], y0 = .70, a = (P, Q, b, c, g = 0, w = .016) => A.push([P, Q, b, c, g, w]), h = (P, Q, b, c, g = 0, w = .014, P2 = P, Q2 = Q, b2 = b) => B.push([P, Q, b, c, g, w, P2, Q2, b2]);
    // 궁전 쪽: 겹겹이 물러나는 문 셋
    for (const [r, hh, z, b, m] of [[1.62, 2.1, Z, .75, 44], [1.22, 1.75, Z - 1.4, 1.0, 38], [.86, 1.4, Z - 2.8, 1.5, 32]]) { const n = this.n(m); for (let i = 0; i < n; i++) { const t = i / (n - 1) * PI, l = r * .34, px = r * Math.cos(t), py = y0 + hh + r * Math.sin(t); a([px + Math.sin(t) * l, py - Math.cos(t) * l, z], [px - Math.sin(t) * l, py + Math.cos(t) * l, z], b * .8, gold(b * .6), 2, .02); } for (const s of [-1, 1]) for (let i = 0; i < this.n(9); i++) { const v = i / 8 - .5; a([s * r + v * .22, y0, z], [s * r - v * .22, y0 + hh, z], b * .9, gold(b * .7), 0, .018); } }
    { const n = this.n(46); for (let i = 0; i < n; i++) { const t = (i + .5) / n * PI, R = .80; a([Math.cos(t) * .10, y0 + 1.35, Z - 3], [Math.cos(t) * R, y0 + 1.4 + Math.sin(t) * R, Z - 3], .9, IVORY, -1.6, .03); } }
    // 항구 쪽: 배 한 척. 돛은 위아래 활대 사이에 건 곧은 실이라, 바람을 받아 활대가 비껴 서면 저절로 부풀어 보여요
    const hull = [[-1.5, .62], [1.75, .80]], ship = (sx, sz, K) => { const X = (x, y, z = 0) => [sx + x * K, y0 - .02 + y * K, sz + z * K];
      { const n = this.n(48), f = (x) => .34 + .20 * x * x + .06 * x; for (const [dy, b] of [[0, 1.0], [-.14, .5], [-.28, .32]]) for (let i = 0; i < n / 3; i++) { const x = ((i + .5) / (n / 3) - .5) * 2.7, sl = .40 * x + .06, r = .42; h(X(x - r, f(x) + dy - sl * r), X(x + r, f(x) + dy + sl * r), b, sail(.5), 2.2, .02); } for (let i = 0; i < n / 2; i++) { const x = ((i + .5) / (n / 2) - .5) * 2.5; h(X(x, f(x) - .02), X(x * .80, .02), .42, sail(.25), -.8, .024); } }
      const masts = [[-.95, 2.35, .62], [.02, 2.95, .80], [.92, 2.25, .58]]; for (const [mx, mh, mw] of masts) { for (let i = 0; i < 3; i++) h(X(mx + (i - 1) * .02, .3), X(mx, mh + .25), .9, sail(.6), 0, .016); for (const s of [-1, 1]) for (let i = 0; i < this.n(6); i++) h(X(mx, mh), X(mx + s * (.10 + .07 * i), .42), .42, sail(.4), 0, .010);
        for (const [y1, y2, w1, w2, b] of [[.62, 1.45, 1, .84, 1.0], [1.50, 2.12, .80, .60, 1.25]]) { const g = mh / 2.95, n = this.n(mx === .02 ? 22 : 16); for (let i = 0; i < n; i++) { const v = i / (n - 1) * 2 - 1, br = b * (.35 + .65 * (.5 - .5 * v) ** 1.2) * (i % 2 ? 1 : .8), P = X(mx + v * mw * w1, y1 * g + .16), Q = X(mx + v * mw * w2, y2 * g + .16); h(P, Q, br * .28, sail(.3), 0, .030 * K, X(mx + v * mw * w1 + .12 * (1 - v * v), y1 * g + .16 + .05 * v, .55 + .3 * v), X(mx + v * mw * w2 * .78 + .16 * (1 - v * v), y2 * g + .16 - .04 * v, .15), br * 3.0); } for (const [yy, w] of [[y1, w1], [y2, w2]]) for (let i = 0; i < 2; i++) h(X(mx - mw * w, yy * g + .16 + i * .012), X(mx + mw * w, yy * g + .16 + i * .012), .75, sail(.6), .4, .014); } }
      for (let i = 0; i < this.n(6); i++) h(X(1.35 + .1 * i, .78 + .04 * i), X(.92, 2.2 - .22 * i), .4, sail(.4), 0, .010); for (let i = 0; i < 3; i++) h(X(1.2, .72 + .01 * i), X(2.15, 1.12), .8, sail(.6), 0, .016); };
    ship(.10, Z + 1.3, 1.34);
    { const n = this.n(26); for (let i = 0; i < n; i++) { const x = ((i + .5) / n - .5) * 5.2; h([x - .9, y0 + .02, Z], [x + .9, y0 + .02, Z], .35 + .5 * Math.exp(-x * x), mixc(TIDE, MOON, .6), 2, .014); } }
    const M = Math.max(A.length, B.length); for (let i = 0; i < M; i++) { const A1 = A[i % A.length], B1 = B[Math.floor(i * B.length / M)], w = i < A.length ? 1 : 0, w2 = B.length >= M || Math.floor(i * B.length / M) !== Math.floor((i - 1) * B.length / M) ? 1 : 0; this.add(T.MORPH, A1[0], A1[1], A1[2] * w, A1[3], A1[4], A1[5], { P1: B1[0], Q1: B1[1], b1: B1[2] * w2, c1: B1[3], g1: B1[4], w1: B1[5], P2: B1[6], Q2: B1[7], b2: B1[8] * w2, d: rnd(i, 8) }); }
  }
  // 그림판 한 장(궁전): 비틀린 실 다발 기둥 둘, 무거운 처마
  palace(j) {
    const { i, s, k, x, z, y } = slot(j), P = (u, v, w = 0) => [x + s * u * k, y + v * k, z + w * k], D = mix(1.05, .62, i / 7), lum = [.62, .80, .95, 1.05, 1.15, 1.25, 1.35, 1.45][i], a = (A, B, b, g = 0, w = .02) => this.add(T.WING, A, B, b * lum, gold(b * .75), g, w * mix(1, .85, i / 7), { j, set: 0, s });
    // 판 뒤의 어둠: 뒤에 선 판이 비치지 않게 해요
    for (let c = 0; c < 5; c++) { const u = -.62 + .42 * c; this.add(T.WING, P(u, .02, -.25), P(u, 5.5, -.25), -.55, [0, 0, 0], 0, .46 * k, { j, set: 0, s, veil: 1 }); }
    const col = (u0, r, m, b) => { const n = this.n(m * D), tw = 2.3 * -s; for (let c = 0; c < n; c++) { const h = c / n * 2 * PI, A = [Math.cos(h), Math.sin(h)], B = [Math.cos(h + tw), Math.sin(h + tw)], nn = N3([A[0] + B[0], 0, A[1] + B[1]]), v = Math.max(0, dot(nn, L)) ** 1.6, e = (.06 + 1.15 * v + 1.5 * v ** 7) * (.3 + .7 * sm(-.5, .35, nn[2])) * b; const AA = P(u0, .78, r * A[1]), BB = P(u0, 4.62, r * B[1]); AA[0] += r * A[0] * k; BB[0] += r * B[0] * k; a(BB, AA, e, -.6, .030 / this.q); } };
    col(-.34, .36, 38, 2.0); col(.62, .30, 22, 1.2);
    for (const [v, m, b] of [[.10, 3, .30], [.42, 2, .22], [.74, 3, .55]]) for (let c = 0; c < m; c++) a(P(-.86, v + c * .035, .4), P(1.25, v + c * .035, .4), b, 0, .018);
    // 처마: 안쪽 끝으로 뻗은 실들이 살짝 어긋나 겹쳐요
    for (const [v, m, b, l, w] of [[4.72, 5, .50, .74, .30], [4.98, 4, .28, .70, .2], [5.26, 7, .95, .84, .5]]) { const n = this.n(m * D, 3); for (let c = 0; c < n; c++) { const f = c / (n - 1) - .5; a(P(-l - .10 * rnd(c, j), v + f * .16, w), P(1.3, v - f * .10, w * .6), b * (.7 + .5 * rnd(c + 3, j)), -.7, .024); } }
    // 아치 반쪽: 짝과 만나 하나가 되고, 미끄러지면 가운데에서 갈라져요
    const xi = Math.abs(x) - .62 * k, yb = y + 5.0 * k, H = 1.75 * k; for (const [m, dr, b] of [[17, 0, 1.0], [10, .20, .45]]) { const n = this.n(m * mix(1, .75, i / 7), 5); for (let c = 0; c < n; c++) { const h = (c + .5) / n * PI / 2, A = xi + dr * k, B = H + dr * k, px = A * Math.cos(h), py = B * Math.sin(h), t = N3([-A * Math.sin(h), B * Math.cos(h), 0]), l = mix(.62, .30, i / 7); a([s * (px - t[0] * l), yb + py - t[1] * l, z], [s * Math.max(-.12, px + t[0] * l), yb + py + t[1] * l, z], b * (.55 + .6 * Math.cos(h)), 1.7, .020); } }
  }
  // 그림판 한 장(항구): 정박한 배의 돛대와 밧줄, 돛
  harbour(j) {
    const { i, s, k, x, z, y } = slot(j), P = (u, v, w = 0) => [x + s * u * k, y + v * k, z + w * k], D = mix(1.05, .62, i / 7), lum = [.62, .78, .92, 1.0, 1.05, 1.1, 1.15, 1.2][i], a = (A, B, b, g = 0, w = .014, A2 = A, B2 = B, b2 = b, c = sail) => this.add(T.WING, A, B, b * lum, c(b * .7), g, w * mix(1, .85, i / 7), { j, set: 1, s, P2: A2, Q2: B2, b2: b2 * lum, c2: c(b2 * .7) });
    for (let c = 0; c < 4; c++) { const u = -.42 + .46 * c; this.add(T.WING, P(u, .02, -.25), P(u, 5.0, -.25), -.42, [0, 0, 0], 0, .50 * k, { j, set: 1, s, veil: 1 }); }
    const V = [[6.35, 0], [5.55, 1], [6.05, 0], [5.35, 1], [6.2, 0], [5.6, 1], [6.0, 0], [5.4, 1]][i], mh = V[0], mu = V[1] ? .22 : .30, lean = .05;
    // 뱃전: 휜 곡선을 스치는 곧은 실
    const f = (u) => .92 + .42 * (u + .1) ** 2 - .10 * u; for (const [dy, b, m] of [[0, 1.3, 9], [-.17, .6, 7], [-.36, .36, 6]]) { const n = this.n(m * D); for (let c = 0; c < n; c++) { const u = -.95 + 2.2 * (c + .5) / n, sl = .84 * (u + .1) - .10, r = .34; a(P(u - r, f(u) + dy - sl * r, .3), P(u + r, f(u) + dy + sl * r, .3), b, 2, .020); } } { const n = this.n(9 * D); for (let c = 0; c < n; c++) { const u = -.95 + 2.2 * (c + .5) / n; a(P(u, f(u) - .04, .3), P(u * .8, .04, .1), .34, -.9, .030, undefined, undefined, undefined, moon); } }
    // 돛대와 밧줄 사다리
    for (let c = 0; c < 3; c++) a(P(mu + (c - 1) * .035, .9), P(mu + lean + (c - 1) * .012, mh), .62, -20.8, .018); { const n = this.n(9 * D, 4); for (let c = 0; c < n; c++) a(P(mu + lean, mh - .45 - .04 * c), P(mu + .16 + .82 * c / (n - 1), f(mu + .6) - .02, .2), .34, 0, .011); }
    // 돛: 활대에 건 곧은 실. 처음엔 활대에 접혀 있다가, 바람을 받으면 아래 끝이 밀려 나가 저절로 부풀어 보여요
    if (!V[1]) { const n = this.n(27 * D), Y0 = [-1.18, 2.15], Y1 = [.95, 6.0]; for (let c = 0; c < 3; c++) a(P(Y0[0] - .10, Y0[1] - .16 + c * .025, .1), P(Y1[0] + .06, Y1[1] + .10 + c * .02, .1), .9, .3, .017);
      for (let c = 0; c < n; c++) { const t = c / (n - 1), A = [mix(Y0[0], Y1[0], t), mix(Y0[1], Y1[1], t)], q = t ** .8, lee = [mix(-1.10, 1.02, q), mix(1.62, 1.98, q) + .25 * Math.sin(q * PI)], b = .30 + 1.05 * Math.exp(-(((t - .46) / .26) ** 2)); a(P(A[0], A[1], .1), P(A[0] + .05, A[1] - .34, .12), b * .5, -.8, .066 / this.q, P(A[0], A[1], .1), P(lee[0], lee[1], .9 * Math.sin(q * PI) + .2), b * 2.7); } }
    else { const n = this.n(26 * D), yT = mh - .55, yB = 2.05; for (const [v, w] of [[yT, .86], [yB, 1.06]]) for (let c = 0; c < 2; c++) a(P(mu - w, v - .10 + c * .02, .1), P(mu + w, v + .10 + c * .02, .1), .85, .3, .017);
      for (let c = 0; c < n; c++) { const t = c / (n - 1) * 2 - 1, b = .30 + 1.05 * Math.exp(-(((t + .30) / .42) ** 2)), A = [mu + t * .86, yT + t * .10], bow = Math.sin((t + 1) / 2 * PI); a(P(A[0], A[1], .1), P(A[0], A[1] - .34, .12), b * .5, -.8, .070 / this.q, P(A[0], A[1], .1), P(mu + t * .62 + .30 * bow - .10, yB + t * .10 + .12 * bow, .3 + .8 * bow), b * 2.7); } }
  }
  // 무대 밑: 굴대, 그림판을 실은 수레와 줄. 그리고 돌과 긴 줄
  machine() {
    for (let g = 0; g < 4; g++) { const n = this.n(24); for (let c = 0; c < n; c++) this.add(T.AXLE, [0, 0, .55 - g * 2.85], [0, 0, .55 - (g + 1) * 2.85 + .12], c % 6 ? .42 : 1.5, gold(c % 6 ? .4 : .9), 0, .030, { h: c / n * 2 * PI, tw: .9 }); } for (let g = 0; g <= 4; g++) for (let c = 0; c < this.n(18); c++) this.add(T.AXLE, [0, 0, .5 - g * 2.85], [0, 0, .5 - g * 2.85], .7, gold(.6), 1.2, .022, { h: c / this.n(18) * 2 * PI, ring: 1 });
    for (let j = 0; j < 16; j++) for (const set of [0, 1]) { const S = slot(j); for (let c = 0; c < 3; c++) this.add(T.ROPE, [0, 0, 0], [0, 0, 0], c === 1 ? .95 : .38, set ? moon(.7) : gold(.7), 0, .013, { j, set, s: S.s, ci: c, z: S.z + (c - 1) * .05 }); for (const e of [-.5, .5]) this.add(T.WING, [S.x + e * S.k, S.y, S.z], [S.x + e * S.k, -1.05, S.z], .34, gold(.4), -23, .020, { j, set, s: S.s, low: 1 }); this.add(T.WING, [S.x - .75 * S.k, -1.05, S.z], [S.x + .75 * S.k, -1.05, S.z], .5, gold(.5), .4, .024, { j, set, s: S.s, low: 1 }); }
    { const n = this.n(150), rad = (d) => .80 * (1 + .13 * Math.sin(d[0] * 2.6 + 1) + .12 * Math.cos(d[1] * 3.4 + d[2] * 2.2) - .16 * Math.max(0, d[1]) ** 3); for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, th = i * 2.399963, q = Math.sqrt(1 - y * y), d = [q * Math.cos(th), y, q * Math.sin(th)], R = rad(d), u = N3([d[2], .12, -d[0]]), w = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]], f = (i & 1 ? 1 : -1) * .75, t1 = u.map((v, c) => v * Math.cos(f) + w[c] * Math.sin(f)), l = .34 * (.5 + .5 * q); this.add(T.STONE, d.map((v, c) => v * R - t1[c] * l), d.map((v, c) => v * R + t1[c] * l), 1, IVORY, 1.5, .062 / this.q, { d }); } }
    for (let c = 0; c < 3; c++) { const o = (c - 1) * .022, B = c === 1 ? 1.5 : .6; for (let g = 0; g < 4; g++) this.add(T.LINE, [0, 0, 0], [0, 0, 0], B, IVORY, 0, .017, { g, o }); } for (let c = 0; c < 9; c++) this.add(T.BEAD, [0, 0, 0], [0, 0, 0], 2.4, IVORY, 3, .034, { ci: c });
    for (const [px, py] of [[ROPE.x, ROPE.top], [STONE.x, ROPE.top], [ROPE.x, AX.y]]) { const n = this.n(16); for (let c = 0; c < n; c++) { const h = c / n * 2 * PI; this.add(T.FIX, [px + .20 * Math.cos(h), py + .20 * Math.sin(h), ROPE.z], [px + .20 * Math.cos(h + 1.7), py + .20 * Math.sin(h + 1.7), ROPE.z], .6, gold(.6), 1, .016, { low: 2 }); } }
  }
  // 무대 틀: 비틀린 기둥, 묶인 붉은 막, 물결치는 윗틀, 발치의 촛불
  frame() {
    const Z = .35; for (const s of [-1, 1]) { const n = this.n(46); for (let i = 0; i < n; i++) { const h = i / n * 2 * PI, tw = 2.2 * s, a = [Math.cos(h), Math.sin(h)], b = [Math.cos(h + tw), Math.sin(h + tw)], m = N3([a[0] + b[0], 0, a[1] + b[1]]), v = Math.max(0, m[0] * -.45 + m[2] * .8) ** 2; this.add(T.FIX, [s * 5.95 + .42 * a[0], 0, Z + .42 * a[1]], [s * 5.95 + .42 * b[0], 7.0, Z + .42 * b[1]], .05 + .75 * v, mixc(GOLD, IVORY, .45), 0, .018); }
      const c = this.n(66); for (let i = 0; i < c; i++) { const e = (i + .5) / c, li = .5 + .5 * Math.sin(e * 23) * Math.sin(e * 9 + 1); this.add(T.FIX, [s * (5.50 - 1.75 * e), 7.05, Z - .3 + .12 * Math.sin(e * 23)], [s * (5.42 - .12 * e), 3.65 - .3 * e, Z - .1], .07 + .60 * li ** 1.6, RED, 0, .017); if (i % 2) this.add(T.FIX, [s * (5.43 - .11 * e), 3.35, Z - .1], [s * (5.60 - .55 * e), .06, Z - .1 + .1 * Math.sin(e * 23)], .10 + .60 * li ** 1.6, RED, 0, .017); } }
    for (const [y, h, b, m, c] of [[7.15, .42, .50, 58, IVORY], [7.55, .55, .28, 44, GOLD]]) { const n = this.n(m); for (let i = 0; i < n; i++) { const x = ((i + .5) / n - .5) * 13.0, f = (v) => y + h * Math.cos(v * PI / 6.6) * .5 + .14 * Math.cos(v * PI / 1.65), sl = (f(x + .05) - f(x - .05)) / .1; this.add(T.FIX, [x - .95, f(x) - sl * .95, Z + .2], [x + .95, f(x) + sl * .95, Z + .2], b, c, 2.4, .016); } }
    for (let i = 0; i < this.n(22); i++) { const x = ((i + .5) / this.n(22) - .5) * 11.2; this.add(T.FIX, [x - 1.2, -.03, Z + .5], [x + 1.2, -.03, Z + .5], .42, CANDLE, 2.4, .016); } for (let i = 0; i < 15; i++) { const x = (i / 14 - .5) * 10; this.add(T.FIX, [x, -.05, Z + .62], [x, .52, Z + .62], 2.0, CANDLE, 12, .026); }
  }

  // 처음 모습으로
  reset() { this.p.fill(0); this.pp.fill(0); this.pv.fill(0); this.lv.fill(0); this.a.fill(0); this.v.fill(0); Object.assign(this, { morph: 0, mm: 0, wind: 0, ww: 0, h: 0, hs: 0, ropeA: 0, dim: 1, dimT: 1, run: 0, lamp: 1, sp: 0, spT: 0, bd: 0, arr: 0, ord: this.id, turnNo: (this.turnNo || 0) + 1 }); for (const [i, r] of this.r.entries()) if (r.type === T.WING) this.o[i] = r.set ? 1 : 0; }
  // 실을 줄인 무대로 바꿀 때 지금 모습을 이어받아요
  take(t) { if (t.shell) this.wear(t.shell); for (const k of ['p', 'pp', 'ln', 'lp']) this[k].set(t[k]); for (const k of ['morph', 'mm', 'wind', 'ww', 'h', 'hs', 'under', 'off', 'house', 'beads', 'dim', 'dimT', 'run', 't', 'sp', 'spT', 'bd', 'arr']) this[k] = t[k]; if (this.sp > 0 && this.skin[this.shell]) this.ord = this.skin[this.shell].ord; for (const [i, r] of this.r.entries()) if (r.type === T.WING) this.o[i] = r.set ? 1 - this.pp[r.j] : this.pp[r.j]; }
  // ---- 한 걸음
  step(dt, calm) {
    const { r, o, v, a, k, S, p, pp, pv } = this, n = Math.max(1, Math.ceil(dt / .017)), h = dt / n, N = r.length; this.t += dt; let mv = 0; const z = calm ? 2 : 1.3;
    for (let j = 0; j < 16; j++) { for (let s = 0; s < n; s++) { pv[j] += ((p[j] - pp[j]) * 110 - pv[j] * 17) * h; pp[j] += pv[j] * h; this.lv[j] += ((this.ln[j] - this.lp[j]) * 190 - this.lv[j] * (calm ? 28 : 9)) * h; this.lp[j] += this.lv[j] * h; } mv = Math.max(mv, Math.abs(pv[j]), Math.abs(this.lv[j]) * .3); }
    for (let s = 0; s < n; s++) this.hs += (this.h - this.hs) * (1 - Math.exp(-h * 26)); this.mm += (this.morph - this.mm) * (1 - Math.exp(-dt * 1.9)); this.ww += (this.wind - this.ww) * (1 - Math.exp(-dt * 1.5)); this.dim += (this.dimT - this.dim) * (1 - Math.exp(-dt * 1.6)); mv = Math.max(mv, Math.abs(this.dimT - this.dim), Math.abs(this.morph - this.mm), Math.abs(this.wind - this.ww), Math.abs(this.h - this.hs));
    if (this.spT > this.sp) { if (!this.sp) this.ord = this.skin[this.shell].ord; this.sp = calm ? 1 : Math.min(this.spT, this.sp + dt / 5.2); mv = 1; } if (this.sp > .62) { const u = 1 - this.bd; this.bd += u * (1 - Math.exp(-dt * (calm ? 60 : 1.35))); mv = Math.max(mv, u); }
    this.still = calm; const fade = Math.exp(-dt * 2.3); let sum = 0; for (let j = 0; j < 16; j++) sum += pp[j] / 16; this.all = sum; this.turn = sum * 7.5;
    for (let i = 0; i < N; i++) { a[i] *= fade; if (r[i].type !== T.WING) continue; const u = r[i].set ? 1 - p[r[i].j] : p[r[i].j]; if (r[i].veil || r[i].low) { o[i] = r[i].set ? 1 - pp[r[i].j] : pp[r[i].j]; continue; } let x = o[i], y = v[i]; const kk = k[i]; for (let s = 0; s < n; s++) { y += ((u - x) * kk * kk - y * z * kk) * h; x += y * h; } o[i] = x; v[i] = y; if (!calm) { const q = Math.min(.05, Math.abs(y) * .012); if (a[i] < q) a[i] += (q - a[i]) * .3; } }
    this.rest = mv; return mv;
  }
  // 실마다 자리를 적어요
  weave() {
    const { r, W, o, a, S, pp, lp } = this, off = this.off, un = this.under, t = this.t, tn = this.turn, mm = this.mm, ww = this.ww, ho = this.house, dim = this.dim, ix = this.ord, full = this.sp >= .17;
    const sy = mix(STONE.lo, STONE.hi, this.hs), run = this.run; for (let i = 0; i < r.length; i++) {
      const e = r[i]; if (full && e.don) continue; const P = e.P, Q = e.Q, c = e.c; let b = e.type === T.LINE || e.b < 0 ? e.b : e.b * dim; switch (e.type) {
        case T.WING: { const s = S[e.j], x = e.s * s.out * o[i], d = cl(o[i]), lit = e.veil ? 1 - sm(.5, .95, d) : mix(1, off, ez(d * 1.25)); b *= e.low ? un * mix(1, .7, d) : e.veil ? lit : lit; if (e.P2 && ww > .001) { const w = cl(ww * 1.5 - .5 * ((i * .618) % 1)), q = w * w * (3 - 2 * w), sway = Math.sin(t * .9 + e.j * 1.3 + i * .02) * .05 * q; W.put(ix[i], mix(P[0], e.P2[0], q) + x, mix(P[1], e.P2[1], q), mix(P[2], e.P2[2], q), mix(Q[0], e.Q2[0], q) + x + sway, mix(Q[1], e.Q2[1], q), mix(Q[2], e.Q2[2], q) + sway, mix(b, e.b2 * lit * dim, q), mix(c[0], e.c2[0], q), mix(c[1], e.c2[1], q), mix(c[2], e.c2[2], q), e.g, a[i], e.w); } else W.put(ix[i], P[0] + x, P[1], P[2], Q[0] + x, Q[1], Q[2], b, c[0], c[1], c[2], e.g, a[i], e.w); break; }
        case T.SEA: case T.MORPH: { const m = cl(mm * 1.7 - .7 * e.d), q = m * m * (3 - 2 * m), sea = e.type === T.SEA, u = !sea && ww > .001 ? cl(ww * 1.4 - .4 * e.d) : 0, w = sea ? Math.sin(t * .9 + e.ph) * e.amp * q : 0, w2 = sea ? Math.sin(t * .9 + e.ph + 1.1) * e.amp * q : 0, f = (A, B, C, n) => { const y = u ? mix(B[n], C[n], u) : B[n]; return A[n] + (y - A[n]) * q; }, bob = sea ? 0 : Math.sin(t * .7) * .03 * q; W.put(ix[i], f(P, e.P1, e.P2, 0), f(P, e.P1, e.P2, 1) + w + bob, f(P, e.P1, e.P2, 2), f(Q, e.Q1, e.Q2, 0), f(Q, e.Q1, e.Q2, 1) + w2 + bob, f(Q, e.Q1, e.Q2, 2), mix(b, (u ? mix(e.b1, e.b2, u) : e.b1 * (sea ? .72 + .28 * Math.sin(t * 1.3 + e.ph * 2.1) : 1)) * dim, q), mix(c[0], e.c1[0], q), mix(c[1], e.c1[1], q), mix(c[2], e.c1[2], q), q < .5 ? e.g : e.g1, a[i], e.w); break; }
        case T.ROPE: { const s = S[e.j], u = e.set ? 1 - pp[e.j] : pp[e.j], x = s.x + e.s * s.out * u, l = lp[e.j], tx = e.s * AX.r * .55, ty = AX.y + (e.set ? 1 : -1) * AX.r * .84, sw = Math.sin(t * 1.1 + e.j + e.set) * .06 * (1 - cl(l)), y1 = -2.05 - .35 * ((e.j * .37 + e.set * .5) % 1); W.put(ix[i], x, -1.05, e.z, mix(x + sw + (e.ci - 1) * .05, tx, l), mix(y1, ty, l), e.z, b * un * mix(1.7, 1.25, cl(l)), c[0], c[1], c[2], 0, a[i], e.w); break; }
        case T.AXLE: { const h = e.h + tn, R = AX.r; if (e.ring) { W.put(ix[i], Math.cos(h) * R * 1.5, AX.y + Math.sin(h) * R * 1.5, P[2], Math.cos(h + .75) * R * 1.5, AX.y + Math.sin(h + .75) * R * 1.5, P[2], b * un, c[0], c[1], c[2], e.g, a[i], e.w); break; } const h2 = h + e.tw, li = .35 + .9 * Math.max(0, Math.cos(h + e.tw / 2) * L[0] + Math.sin(h + e.tw / 2) * L[1] + .3); W.put(ix[i], Math.cos(h) * R, AX.y + Math.sin(h) * R, P[2], Math.cos(h2) * R, AX.y + Math.sin(h2) * R, Q[2], b * li * un, c[0], c[1], c[2], 0, a[i], e.w); break; }
        case T.STONE: { const h = Math.sin(this.t * .5) * .25 + this.hs * 1.2, co = Math.cos(h), si = Math.sin(h), H = ho * dim; W.put(ix[i], STONE.x + P[0] * co + P[2] * si, sy + P[1], ROPE.z - P[0] * si + P[2] * co, STONE.x + Q[0] * co + Q[2] * si, sy + Q[1], ROPE.z - Q[0] * si + Q[2] * co, H * (e.d[2] * co - e.d[0] * si > -.15 ? .05 + .95 * Math.max(0, (e.d[0] * co + e.d[2] * si) * L[0] + e.d[1] * L[1] + (e.d[2] * co - e.d[0] * si) * L[2]) ** 1.5 : .02), c[0], c[1], c[2], e.g, a[i], e.w); break; }
        case T.LINE: { const O = e.o, z = ROPE.z + O, H = this.cord ? this.cord : null; const seg = [[STONE.x + O, sy + .62, STONE.x + O, ROPE.top + .1], [STONE.x, ROPE.top + .2 + O, ROPE.x, ROPE.top + .2 + O], [ROPE.x + O, ROPE.top, ROPE.x + O, AX.y], [ROPE.x, AX.y - .2 + O, 0, AX.y - AX.r + O]][e.g], g = e.g; let vis = g < 2 ? ho : g === 2 ? 1 : un; if (g === 2 && H) { W.put(ix[i], ROPE.x + O, ROPE.top, z, H[0] + O, H[1], H[2] + O, b, c[0], c[1], c[2], 0, this.ropeA, e.w); this.tail(e, H, z, b, c); break; } W.put(ix[i], seg[0], seg[1], z, seg[2], seg[3], z, b * vis * this.lamp * (1 - ez(this.sp * 3)), c[0], c[1], c[2], 0, this.ropeA * (g === 2 ? 1 : .5), e.w); break; }
        case T.BEAD: { const len = ROPE.top - AX.y, f = ((e.ci / 9 + run) % 1 + 1) % 1, y = ROPE.top - f * len; W.put(ix[i], ROPE.x, y + .16, ROPE.z + .02, ROPE.x, y - .16, ROPE.z + .02, b * Math.sin(PI * f) ** .5 * this.lamp * (this.beads || 0) * (1 - ez(this.sp * 3)), c[0], c[1], c[2], e.g, 0, e.w); break; }
        default: { const vis = e.low === 2 ? un : 1; W.put(ix[i], P[0], P[1], P[2], Q[0], Q[1], Q[2], b * vis, c[0], c[1], c[2], e.g, a[i], e.w); }
      }
    }
  }
  // 껍질 입기: 무대 옆으로 밀려난 궁전의 실과 기계의 실이 껍질의 자리를 얻어요. 실의 수는 그대로예요
  wear(kind) {
    this.shell = kind; if (!kind || this.skin[kind]) return; const { r } = this, D = [], K = [], V = []; for (const [i, e] of r.entries()) { if (e.veil) { if (e.set === 0) V.push(i); continue; } let c = null; if (e.type === T.WING && e.set === 0) c = [(e.P[0] + e.Q[0]) / 2 + e.s * slot(e.j).out, (e.P[1] + e.Q[1]) / 2 - (e.low ? 3 : 0), e.j]; else if (e.type === T.WING && e.low) c = [e.P[0], -3, e.j]; else if (e.type === T.ROPE) c = [slot(e.j).x, -2, e.j]; else if (e.type === T.AXLE) c = [(i % 2 ? 1 : -1) * .5, -2.7, 8]; else if (e.type === T.STONE) c = [STONE.x, 1, 0]; else if (e.low === 2) c = [e.P[0], e.P[1], 0]; if (c) { D.push(i); K.push(c); e.don = 1; } }
    const n = D.length, f = kind === 'in' ? inner : outer, A = f(n, 0, this.q), B = f(n, 1, this.q), mid = (e) => [(e.P[0] + e.Q[0]) / 2, (e.P[1] + e.Q[1]) / 2, (e.P[2] + e.Q[2]) / 2], M = pair(K, B.map((e) => mid(e))), S = []; for (let m = 0; m < n; m++) { const a = A[M[m]], b = B[M[m]], c = mid(b); const e = { i: D[m], a, b, sd: Math.sign(c[0]) || 1, lag: b.lag, u: b.u, o: b.o }; if (kind === 'in' && b.u !== null) { const f = foot(b.u); e.l = [a.P, a.Q].map((p) => { const x = p[0] - f[0], z = p[2] - f[1]; return [x * f[2] + z * f[3], p[1], -x * f[3] + z * f[2]]; }); } S.push(e); }
    // 그리는 차례: 무대, 겉면 뒤의 어둠, 멀리 있는 껍질부터
    const don = new Set([...D, ...V]), ord = new Uint16Array(r.length); let k = 0; for (let i = 0; i < r.length; i++) if (!don.has(i)) ord[i] = k++; for (const i of V) ord[i] = k++; for (const s of [...S].sort((x, y) => mid(x.b)[2] - mid(y.b)[2])) ord[s.i] = k++; const G = new Float32Array(S.length * 14); S.forEach(({ a, b }, n) => { const A = [...a.P, ...a.Q, a.b], B = [...b.P, ...b.Q, b.b]; for (let c = 0; c < 7; c++) { G[n * 14 + c] = A[c]; G[n * 14 + 7 + c] = B[c] - A[c]; } }); this.skin[kind] = { S, V, G, D: kind === 'out' ? dark(V.length) : null, ord };
  }
  // sp 0~.2: 어둠 속의 실이 무대 옆으로 모여요. 그다음 앞자락이 껍질을 따라 걸으며, 실이 저마다 제자리에 남아요
  cover() {
    const { W, a, bd, sp, dim, still } = this, { S, V, D, ord, G } = this.skin[this.shell], O = W.O, B = W.D, io = this.shell === 'in', half = io ? U0 - U1 : 5, m = ez(sp / .17), fly = .05 * Math.sin(PI * m) * dim, me = this.turnNo; let sum = 0;
    for (let n = 0; n < S.length; n++) {
      const s = S[n], g = n * 14, k = ord[s.i]; let w = cl((sp - .14) / .62 - s.lag * .62), z = 1; w *= 2 - w; let x0 = G[g] + G[g + 7] * bd, x1 = G[g + 1] + G[g + 8] * bd, x2 = G[g + 2] + G[g + 9] * bd, y0 = G[g + 3] + G[g + 10] * bd, y1 = G[g + 4] + G[g + 11] * bd, y2 = G[g + 5] + G[g + 12] * bd;
      if (w < 1) { if (s.u === null) { const c = s.o, e = w * w * (3 - 2 * w); z = w; x0 = mix(c[0], x0, e); x1 = mix(c[1], x1, e); x2 = mix(c[2], x2, e); y0 = mix(c[0], y0, e); y1 = mix(c[1], y1, e); y2 = mix(c[2], y2, e); }
        else { const au = Math.abs(s.u), s0 = io ? U0 : 5, left = Math.max(0, Math.abs(au - s0) - w * half); if (left > 0) { z = 1 - cl(left / (io ? .10 : .7)); if (io) { const f = foot(s.sd * (au + left)), [p, q] = s.l; x0 = f[0] + f[2] * p[0] - f[3] * p[2]; x1 = p[1]; x2 = f[1] + f[3] * p[0] + f[2] * p[2]; y0 = f[0] + f[2] * q[0] - f[3] * q[2]; y1 = q[1]; y2 = f[1] + f[3] * q[0] + f[2] * q[2]; } else { const d = s.sd * (au > s0 ? -left : left); x0 += d; y0 += d; } } } }
      const C = s.b, c = C.c, b1 = (G[g + 6] + G[g + 13] * bd) * dim * (z < 1 ? mix(.05, 1, z * z) : 1), sway = still ? 0 : (1 - z) * .02; if (z >= 1) { sum++; if (s.done !== me) { s.done = me; if (!still) a[s.i] = .035; } }
      if (m >= 1) { W.put(k, x0, x1, x2, y0, y1, y2, b1, c[0], c[1], c[2], C.g, a[s.i] + sway, C.w); continue; }
      const o = k * 12, h = O[o + 3]; let p0 = O[o] - O[o + 4] * h, p1 = O[o + 1] - O[o + 5] * h, p2 = O[o + 2] - O[o + 6] * h, q0 = O[o] + O[o + 4] * h, q1 = O[o + 1] + O[o + 5] * h, q2 = O[o + 2] + O[o + 6] * h; if ((y0 - x0) * O[o + 4] + (y1 - x1) * O[o + 5] + (y2 - x2) * O[o + 6] < 0) { let t = p0; p0 = q0; q0 = t; t = p1; p1 = q1; q1 = t; t = p2; p2 = q2; q2 = t; }
      W.put(k, mix(p0, x0, m), mix(p1, x1, m), mix(p2, x2, m), mix(q0, y0, m), mix(q1, y1, m), mix(q2, y2, m), mix(O[o + 7], b1, m) + fly, mix(O[o + 8], c[0], m), mix(O[o + 9], c[1], m), mix(O[o + 10], c[2], m), m < .5 ? 0 : C.g, sway, mix(B[k * 2 + 1], C.w, m)); }
    this.arr = sum / S.length; if (D) for (let v = 0; v < V.length; v++) { const e = D[v]; let w = cl((sp - .14) / .62 - (Math.abs(e.u) < 5 ? .062 : 0)); w *= 2 - w; const left = Math.max(0, Math.abs(Math.abs(e.u) - 5) - w * half), d = Math.sign(e.u) * (Math.abs(e.u) > 5 ? -left : left); W.put(ord[V[v]], e.P[0] + d, e.P[1], e.P[2], e.Q[0] + d, e.Q[1], e.Q[2], -.97 * (1 - cl(left / .5)), 0, 0, 0, 0, 0, e.w); }
  }
  tail(e, H, z, b, c) { const k = this.N + this.xn++; this.W.put(k, H[0] + e.o, H[1], H[2] + e.o, ROPE.x + e.o, AX.y, z, b, c[0], c[1], c[2], 0, this.ropeA, e.w); }
  extra(P, Q, b, c, g, w, amp = 0) { if (this.xn >= this.X) return; this.W.put(this.N + this.xn++, P[0], P[1], P[2], Q[0], Q[1], Q[2], b, c[0], c[1], c[2], g, amp, w); }
  begin() { this.xn = 0; this.weave(); if (this.sp > 0) this.cover(); }
  end(u) { this.W.n = this.N + this.xn; this.W.draw(u); }
}
export { T, IVORY, GOLD, MOON, RED, CANDLE, slot as slotOf };
