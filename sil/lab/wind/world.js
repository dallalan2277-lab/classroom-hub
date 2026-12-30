// 실의 세계: 오르간의 관, 그 뒤의 풀무 둘, 풀무를 여는 막대 둘, 작은 종, 사람. 모두 곧은 실로만 지어요.
// 막대의 앞쪽을 누르면 뒤쪽이 올라가 풀무의 윗판이 열리고, 떼면 윗판이 제 무게로 내려오며 바람을 내요(아들룽, 1768).
// 바람이 없으면 관을 이룬 실이 풀려 주저앉고, 바람이 오면 팽팽하게 일어서요(팽팽함은 비유예요. 진짜 관은 움직이지 않아요).
// 소리가 난 음의 실은 관을 떠나 위로 올라가 처마가 돼요. 처마의 물결은 그 멜로디의 높낮이예요.
import { cl, mix, ez, N3, X3 } from './gl.js'; import { Loom } from './loom.js';
export const PINK = [.965, .647, .706], GILT = [1, .70, .26], IVORY = [1, .90, .74], GOLD = [1, .74, .40], AMB = [1, .56, .26], EMBER = [1, .42, .20];
const PI = Math.PI, TAU = PI * 2; export const rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }, mixc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const lerp3 = (A, B, t) => [mix(A[0], B[0], t), mix(A[1], B[1], t), mix(A[2], B[2], t)];

// ---- 오르간 앞면. 가운데 일곱 관이 멜로디를 부르고(긴 관이 낮은 음), 양쪽 탑은 함께 일어서기만 해요
export const SCALE = [62, 66, 67, 69, 70, 72, 74], FOOT = 1.62;
export const PIPES = [];
SCALE.forEach((m, i) => PIPES.push({ m, x: -1.71 + .57 * i, z: .26, r: .225 - .012 * i, h: 3.35 * 2 ** ((62 - m) / 12) + .15, y: FOOT, n: 42, k: i }));
const cap = (t) => 6.72 - .62 * (t / 1.5) ** 2 * 1.35;
for (const s of [-1, 1]) {
  for (let j = -2; j <= 2; j++) { const t = j * .62; PIPES.push({ x: s * 3.78 + .84 * Math.sin(t), z: .02 + .72 * Math.cos(t), r: .235 - .02 * Math.abs(j), h: 4.72 - .62 * Math.abs(j), y: FOOT + .06, n: 36, k: -1 }); }
  for (let j = 0; j < 3; j++) PIPES.push({ x: s * (2.18 + .235 * j), z: .16, r: .092, h: 2.3 + .3 * j, y: FOOT, n: 15, k: -1 });
}
export const top = (k) => [PIPES[k].x, PIPES[k].y + PIPES[k].h, PIPES[k].z], pipeAt = (k, f = .5) => [PIPES[k].x, PIPES[k].y + PIPES[k].h * f, PIPES[k].z];
// 앞면을 가로지르는 처마의 평면 물결: 탑에서 앞으로 나오고, 사이에서 들어가고, 가운데서 다시 살짝 나와요
const plan = (x) => { const a = Math.abs(x), t = (a - 3.78) / 1.12; return Math.abs(t) < 1 ? .1 + .92 * Math.sqrt(1 - t * t) : a < 2.66 ? .1 + .42 * Math.cos(a / 2.66 * PI / 2) : .1; };

// ---- 풀무 둘. 경첩은 오르간 쪽, 벌어지는 입은 뒤쪽. v가 0이면 닫히고 1이면 가득 차요
const HZ = -3.1, BY = .78, BL = 3.1, BW = 1.12, OPEN = .43; export const BX = [1.72, -1.72]; // 뒤에서 보면 0번이 왼쪽
const bot = (i, a, s) => [BX[i] + s * BW, BY, HZ - a * BL], lid = (i, a, s, v) => { const th = v * OPEN + .03; return [BX[i] + s * BW, BY + .07 + a * BL * Math.sin(th), HZ - a * BL * Math.cos(th)]; };
const fold = (i, a, s, v, side) => { const A = bot(i, a, s), B = lid(i, a, s, v), g = Math.hypot(B[1] - A[1], B[2] - A[2]), full = a * BL * Math.sin(OPEN + .06) * 1.02 + .06, ins = Math.sqrt(Math.max(0, full * full - g * g)) * .5 * .62, M = lerp3(A, B, .5); if (side) M[0] -= s * ins; else M[2] += ins; return M; };
// 막대: 먼 끝이 윗판의 입을 받치고, 가운데 받침을 축으로 가까운 끝이 반대로 움직여요. v가 0이면 가까운 끝이 높고, 1이면 바닥에 닿아요
export const PIV = (i) => [BX[i] * .80, 1.21, -7.45]; export const far = (i, v) => { const p = lid(i, 1, 0, v); return [p[0], p[1] - .04, p[2] - .06]; };
export const tread = (i, v) => { const p = PIV(i), f = far(i, v); return [2 * p[0] - f[0], 2 * p[1] - f[1], 2 * p[2] - f[2]]; };
export const RAIL = 2.52, RZ = -8.72, BELL = [0, 3.5, -3.6], KNOB = [2.02, 1.02, .72];

export class World {
  constructor(gl, lite = 0, notes = []) {
    this.lite = lite; const q = this.q = [1, .60, .37][lite]; this.wide = [1, 1.35, 1.75][lite]; this.W = new Loom(gl, [2800, 1700, 1000][lite]); this.free = []; this.t = 0; this.notes = notes; this.build(q); this.reset();
  }
  reset() { this.p = 0; this.v = [0, 0]; this.up = PIPES.map(() => 0); this.lit = PIPES.map(() => 0); this.on = PIPES.map(() => 0); this.go = this.notes.map(() => 0); this.gone = this.notes.map(() => false); this.flow = [0, 0]; this.dim = { org: 0, bel: 0, man: 0, bell: 0 }; this.want = { ...this.dim }; this.hold = [0, 0]; this.at = [...tread(0, 0), 0]; this.ring = 0; this.breath = 0; this.sway = 0; this.warm = 0; }
  copy(o) { for (const k of ['p', 'v', 'up', 'lit', 'on', 'go', 'gone', 'flow', 'dim', 'want', 'hold', 'at', 'ring', 'breath', 'sway', 'warm', 't']) this[k] = o[k]; }
  build(q) {
    const n = (x, lo = 3) => Math.max(lo, Math.round(x * q)), wd = this.wide;
    // 관: 몸통은 살짝 비틀린 실 다발, 발은 한 점으로 모이는 원뿔
    const B = this.body = [], F = this.foot = []; PIPES.forEach((p, i) => { const N = n(p.n, 5), f = .30 + .05 * p.h; for (let j = 0; j < N; j++) { const a = j / N * TAU, tw = .42, am = a + tw / 2, l = Math.max(0, Math.cos(am - .75)) , l2 = Math.max(0, Math.cos(am - PI - .4)), b = .035 + .95 * l ** 2 + .6 * l ** 9 + .40 * l2 ** 2.4, r = rnd(j, i), r2 = rnd(j, i + 40);
      B.push({ i, P: [p.x + p.r * Math.cos(a), p.y + f, p.z + p.r * Math.sin(a)], Q: [p.x + p.r * Math.cos(a + tw), p.y + p.h, p.z + p.r * Math.sin(a + tw)], S: [p.x + (r - .5) * (.34 + p.r), p.y + f - (.35 + 1.45 * r2 * r2 + .3 * r), p.z + .42 + p.r * Math.sin(a) + .2 * r], b, r, c: mixc(AMB, IVORY, cl(.25 + b * .7)), w: (p.r > .15 ? .018 : .013) * wd }); }
      const M = n(p.n * .34, 3); for (let j = 0; j < M; j++) { const a = j / M * TAU + .3, l = Math.max(0, Math.cos(a - .75)); F.push({ i, P: [p.x, p.y + .02, p.z], Q: [p.x + p.r * Math.cos(a), p.y + f - .03, p.z + p.r * Math.sin(a)], b: .10 + .42 * l + .16 * Math.max(0, -Math.cos(a - .75)), c: GOLD, w: .014 * wd }); } });
    // 처마와 아래 상자
    const C = this.hull = [], T = (P, Q, b, c, g = 0, w = .014) => C.push({ P, Q, b, c, g, w: w * (w < .04 ? wd : wd * 1.15) });
    for (let l = 0; l < 5; l++) { const N = n(46, 16); for (let j = 0; j < N; j++) { const x = mix(-4.95, 4.95, (j + .5 + (rnd(j, l) - .5) * .5) / N), e = .05, z = plan(x) + .05 * l, dz = (plan(x + e) - plan(x - e)) / (2 * e), k = Math.hypot(1, dz), L = (.42 + .30 * rnd(j, l + 9)) / k, y = 1.36 + .062 * l + .03 * Math.sin(x * 2.4 + l), dy = .072 * Math.cos(x * 2.4 + l); T([x - L, y - dy * L, z - dz * L], [x + L, y + dy * L, z + dz * L], [.30, .16, .5, .22, .8][l] * (.6 + .5 * rnd(j, l + 3)), mixc(AMB, IVORY, l / 4), .5, .013); } }
    for (const s of [-1, 1]) { for (let l = 0; l < 3; l++) { const N = n(15, 7); for (let j = 0; j < N; j++) { const t = mix(-1.5, 1.5, (j + .5) / N), R = 1.02 + .05 * l, y = cap(t) + .07 * l, x = s * 3.78 + R * Math.sin(t), z = .02 + .9 * R * Math.cos(t), L = .30, dy = -.62 * 1.35 * 2 * t / 2.25; T([x - L * Math.cos(t), y - L * dy, z + L * Math.sin(t)], [x + L * Math.cos(t), y + L * dy, z - L * Math.sin(t)], [.8, .3, .55][l], mixc(GOLD, IVORY, .4), .4, .013); } }
      const N = n(26, 10); for (let j = 0; j < N; j++) { const t = mix(-1.45, 1.45, (j + .5) / N); T([s * 3.78 + 1.0 * Math.sin(t), cap(t) + .02, .02 + .88 * Math.cos(t)], [s * 3.78 + .98 * Math.sin(t), cap(t) - .30 - .22 * Math.abs(Math.sin(j * 1.9)), .02 + .86 * Math.cos(t)], .5 * (.4 + .6 * Math.cos(t - .5)), mixc(AMB, GOLD, .6), -1.4, .02); } } // 탑의 지붕에서 내려온 술
    for (const s of [-1, 1]) { const N = n(30, 10); for (let j = 0; j < N; j++) { const t = mix(-1.5, 1.5, (j + .5) / N), k = Math.sin(j * 2.4) * .5; T([s * 3.78 + 1.05 * Math.sin(t), 1.36, .02 + .98 * Math.cos(t)], [s * 3.78 + .46 * Math.sin(t + .5 + k * .4), .30, .10 + .44 * Math.cos(t + .5 + k * .4)], .12 + .45 * Math.max(0, Math.cos(t - s * .1 - .55)) ** 2, mixc(EMBER, GOLD, .55), -.8, .015); } }
    { const N = n(74, 26); for (let j = 0; j < N; j++) { const x = mix(-4.5, 4.5, (j + .5) / N) + (rnd(j, 5) - .5) * .05, a = Math.abs(x); if (a < .62) { const y0 = .98 + .30 * Math.sqrt(1 - (a / .62) ** 2); T([x, y0, 0], [x, 1.34, 0], .16, AMB, 0, .07); continue; } const e = Math.exp(-(((a % 1.3) - .65) ** 2) * 9); T([x, .02, -.02], [x, 1.34, -.02], .045 + .11 * e * (.7 + .5 * rnd(j, 8)), mixc(EMBER, GOLD, .35), 1.2, .085); } }
    { const N = n(16, 6); for (let j = 0; j < N; j++) { const u = (j + .5) / N, L = mix(5.2, 7.6, u); T([-L, 0, .5 + 5.5 * u * u], [L, 0, .5 + 5.5 * u * u], .05 * (1 - u), EMBER, 2.4, .10); } } // 바닥에 가로로 번지는 옅은 빛
    // 풀무: 바닥 판과 윗판, 옆과 입의 접힌 주름. 자리는 v로 매 장 셈해요
    const G = this.bel = []; for (let i = 0; i < 2; i++) {
      const add = (k, a, s, b, c, o = {}) => G.push({ i, k, a, s, b, c, g: 0, w: .015 * wd, ...o }); let N = n(20, 8);
      for (let j = 0; j < N; j++) { const s = mix(-1, 1, (j + .5) / N), e = 1 - Math.abs(s) ** 6 * .3; add('len', 0, s, (.10 + .22 * rnd(j, i)) * e, mixc(EMBER, GOLD, .5), { w: .02 * wd }); if (!(j & 1)) add('bas', 0, s, .10, EMBER, { w: .02 * wd }); }
      N = n(9, 4); for (let j = 0; j < N; j++) add('cro', (j + 1) / N, 0, j === N - 1 ? 1.15 : .16 + .12 * j / N, mixc(GOLD, IVORY, j / N), { w: (j === N - 1 ? .026 : .015) * wd }); add('crb', 1, 0, .85, GOLD, { w: .02 * wd }); for (const s of [-1, 1]) { add('len', 0, s, .85, mixc(GOLD, IVORY, .4), { w: .02 * wd }); add('bas', 0, s, .45, GOLD); }
      N = n(23, 9); for (let j = 0; j < N; j++) { const s = mix(-1, 1, (j + .5) / N), d = .10; add('m1', 1, s, .16 + .46 * rnd(j, i + 5) ** 2, mixc(EMBER, GOLD, .55), { d, g: .6 }); add('m2', 1, s, .30 + .60 * rnd(j, i + 6) ** 2, mixc(GOLD, IVORY, .35), { d, g: .6 }); }
      N = n(15, 6); for (let j = 0; j < N; j++) { const a = .12 + .88 * (j + .5) / N; for (const s of [-1, 1]) { add('s1', a, s, .10 + .18 * a, EMBER, { d: .07 }); add('s2', a, s, .14 + .26 * a, mixc(AMB, GOLD, .5), { d: .07 }); } }
      N = n(9, 4); for (let j = 0; j < N; j++) add('air', .2 + .8 * (j + .5) / N, 0, .10, mixc(AMB, GOLD, .5), { w: .34, r: rnd(j, i) }); // 가득 찬 공기의 빛
      for (const s of [-.9, .9]) for (const a of [.06, .94]) add('leg', a, s, .28, EMBER, { w: .03 * wd });
    }
    // 바람길: 풀무의 목에서 관 아래 상자까지 나란히 가는 굵은 다발, 상자에서 관의 발까지 한 가닥씩
    const K = this.duct = []; for (let i = 0; i < 2; i++) for (let m = 0; m < n(15, 6); m++) { const r = rnd(m, i), h = rnd(m, i + 9) * TAU, R = .17 * Math.sqrt(r); K.push({ i, j: -1, P: [BX[i] + R * 1.5 * Math.cos(h), BY + R * .6 * Math.sin(h), HZ + .05], Q: [BX[i] * .92 + R * 1.5 * Math.cos(h), 1.02 + R * Math.sin(h), .10], r }); }
    for (let m = 0; m < n(12, 5); m++) K.push({ i: 2, j: -1, P: [-4.2 + rnd(m, 3) * .4, 1.02 + .2 * (rnd(m, 5) - .5), .1 + .1 * (rnd(m, 6) - .5)], Q: [4.2 - rnd(m, 4) * .4, 1.02 + .2 * (rnd(m, 7) - .5), .1 + .1 * (rnd(m, 8) - .5)], r: rnd(m, 2) });
    PIPES.forEach((p, j) => { for (let m = 0; m < (p.k >= 0 ? 2 : 1); m++) K.push({ i: 2, j, P: [p.x + (m - .5) * .05, 1.02, .1], Q: [p.x, p.y + .02, p.z], r: rnd(j, m) }); });
    // 막대: 긴 널 한 장씩, 가까운 끝에 발판, 가운데에 받침
    const V = this.lev = []; for (let i = 0; i < 2; i++) { const N = n(11, 5); for (let j = 0; j < N; j++) { const u = (j + .5) / N * 2 - 1; V.push({ i, k: 'bar', u, r: rnd(j, i), b: .20 + .7 * Math.max(0, .75 - Math.abs(u + .35)) ** 1.5, w: .024 * wd }); } const M = n(13, 6); for (let j = 0; j < M; j++) V.push({ i, k: 'pad', u: (j + .5) / M, r: rnd(j, i + 4), b: .42 + .5 * (j / M) ** 2, w: .022 * wd }); for (const s of [-1, 1]) for (let j = 0; j < n(3, 2); j++) V.push({ i, k: 'leg', u: s, r: j * .5, b: .26, w: .022 * wd }); }
    // 붙잡는 굵은 가로대와 기둥, 두 막대 사이의 낮은 디딤대(사람이 나올 때만)
    const E = this.frame = []; for (let j = 0; j < n(8, 4); j++) { const h = j / n(8, 4) * TAU; E.push({ P: [-2.7, RAIL + .045 * Math.cos(h), RZ + .045 * Math.sin(h)], Q: [2.7, RAIL + .045 * Math.cos(h + 2), RZ + .045 * Math.sin(h + 2)], b: .32 + .5 * Math.max(0, Math.cos(h - .5)), c: mixc(EMBER, GOLD, .6), w: .017 * wd }); } for (const s of [-1, 1]) for (let j = 0; j < n(7, 4); j++) { const a = j / n(7, 4) * TAU; E.push({ P: [s * 2.55 + .07 * Math.cos(a), 0, RZ + .07 * Math.sin(a)], Q: [s * 2.55 + .07 * Math.cos(a + 2.2), RAIL, RZ + .07 * Math.sin(a + 2.2)], b: .12 + .35 * Math.max(0, Math.cos(a)), c: mixc(EMBER, GOLD, .4), w: .017 * wd }); }
    for (let j = 0; j < n(9, 4); j++) { const u = (j + .5) / n(9, 4) * 2 - 1; E.push({ P: [-.42, .80, -8.5 + u * .2], Q: [.42, .80, -8.5 + u * .2], b: .22 + .2 * rnd(j, 3), c: mixc(EMBER, GOLD, .5), w: .02 * wd }); } for (const s of [-1, 1]) for (const z of [-8.3, -8.7]) E.push({ P: [s * .38, 0, z], Q: [s * .36, .8, z], b: .2, c: EMBER, w: .03 * wd });
    const L = this.bell = []; for (let j = 0; j < n(16, 8); j++) { const a = j / n(16, 8) * TAU; L.push({ a, b: .30 + .8 * Math.max(0, Math.cos(a - .8)) ** 2 + .3 * Math.max(0, -Math.cos(a - .4)) ** 2, w: .013 * wd }); }
    // 사람: 어깨에서 무릎까지 비스듬히 두른 겉옷, 두 다리, 둥근 머리(공의 겉을 스치는 실). part: 0 겉옷, 1 왼다리, 2 오른다리, 3 머리
    const M = this.man = [], mN = n(52, 20), tw = 1.5, lit = (x, z) => { const l = Math.hypot(x, z) || 1; return [Math.max(0, (x * .80 + z * -.45) / l), Math.max(0, (x * -.5 + z * .7) / l)]; };
    for (let j = 0; j < mN; j++) { const h = j / mN * TAU, [v, v2] = lit(Math.cos(h + tw / 2), Math.sin(h + tw / 2)), b = .10 + .85 * v ** 1.5 + .8 * v ** 7 + .30 * v2; M.push({ part: 0, P: [.27 * Math.cos(h + tw), 1.50 - .05 * Math.abs(Math.cos(h + tw)), .15 * Math.sin(h + tw)], Q: [.37 * Math.cos(h), .56 + .05 * Math.sin(j * 2.4), .29 * Math.sin(h)], b, c: mixc(AMB, IVORY, cl(.25 + b)), g: -.35, w: .021 * wd }); }
    for (const s of [-1, 1]) { const N = n(8, 4); for (let j = 0; j < N; j++) { const h = j / N * TAU, [v, v2] = lit(Math.cos(h), Math.sin(h)); M.push({ part: s < 0 ? 1 : 2, P: [s * .12 + .085 * Math.cos(h), .66, .085 * Math.sin(h)], Q: [s * .14 + .05 * Math.cos(h + 1), .02, .05 * Math.sin(h + 1)], b: .16 + .9 * v + .3 * v2, c: mixc(AMB, IVORY, .3 + .5 * v), g: 0, w: .020 * wd }); } M.push({ part: s < 0 ? 1 : 2, P: [s * .14, .02, -.05], Q: [s * .15, .02, .17], b: .8, c: GOLD, g: 0, w: .034 * wd }); }
    { const N = n(34, 14); for (let j = 0; j < N; j++) { const y = 1 - 2 * (j + .5) / N, r = Math.sqrt(1 - y * y), a = j * 2.39996, X = [r * Math.cos(a), y, r * Math.sin(a)], u = N3(X3(X, [Math.sin(j * 1.7), Math.cos(j * 1.1), .4])), [v, v2] = lit(X[0], X[2]), L = .10; M.push({ part: 3, P: [X[0] * .125 - u[0] * L, 1.76 + X[1] * .155 - u[1] * L, X[2] * .135 - u[2] * L], Q: [X[0] * .125 + u[0] * L, 1.76 + X[1] * .155 + u[1] * L, X[2] * .135 + u[2] * L], b: .16 + .9 * v + .3 * v2 + .2 * Math.max(0, y), c: mixc(GOLD, IVORY, .3 + .6 * v), g: .5, w: .020 * wd }); } }
    this.crown(n, wd);
  }
  // 소리가 짓는 처마: 왼쪽에서 오른쪽으로 시간이 흐르고, 음이 높으면 물결이 솟아요
  crown(n, wd) {
    const Z = this.notes, R = this.rise = []; if (!Z.length) return; const len = Z[Z.length - 1].b + Z[Z.length - 1].d, sm = (b) => { let s = 0, w = 0; for (const o of Z) { const c = o.b + o.d / 2, e = o.d * Math.exp(-((c - b) ** 2) / 1.7); s += e * o.m; w += e; } return w > 1e-6 ? s / w : Z[Z.length - 1].m; };
    const tab = [...Array(241)].map((_, i) => sm(i / 240 * len)), wave = (u) => { const x = cl(u) * 240, i = Math.min(239, x | 0); return mix(tab[i], tab[i + 1], x - i) - 68; };
    const pt = this.edge = (u, l) => [mix(-5.0, 5.0, u), 7.02 + .82 * Math.sin(PI * cl(u)) + .13 * wave(u) * (1 - .05 * l) + .13 * l, .15 + .55 * Math.sin(PI * cl(u)) + .26 * l + .16 * Math.sin(u * 9 + l * .5)];
    const note = (u) => { const b = u * len; let k = 0; while (k < Z.length - 1 && b >= Z[k + 1].b) k++; return k; };
    for (let l = 0; l < 6; l++) { const N = n([66, 44, 66, 44, 60, 44][l], 24); for (let j = 0; j < N; j++) { const u = (j + .5 + (rnd(j, l) - .5) * .35) / N, k = note(u), p = SCALE.indexOf(Z[k].m), A = pt(u - .012, l), B = pt(u + .012, l), C = pt(u, l), d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], h = Math.hypot(...d), L = .30 + .28 * rnd(j, l + 7); R.push({ k, p: p < 0 ? 2 : p, P: C.map((x, i) => x - d[i] / h * L), Q: C.map((x, i) => x + d[i] / h * L), b: [.95, .30, .62, .22, .85, .34][l] * (.55 + .6 * rnd(j, l + 2)), c: mixc(mixc(AMB, GOLD, .6), IVORY, [.9, .2, .6, .1, 1, .3][l]), w: (.014 + (l & 1 ? .004 : 0)) * wd, a: rnd(j, l + 20) * TAU, d: .35 * rnd(j, l + 30) }); } }
    for (let j = 0; j < n(170, 50); j++) { const u = (j + .5) / n(170, 50), k = note(u), p = SCALE.indexOf(Z[k].m), r = rnd(j, 51); R.push({ k, p: p < 0 ? 2 : p, P: pt(u, .1 + .6 * r), Q: pt(u, 4.6 - .8 * rnd(j, 52)), b: .10 + .20 * rnd(j, 53) ** 2, c: mixc(AMB, GOLD, .5), w: .026 * wd, a: rnd(j, 54) * TAU, d: .35 * r }); } // 처마의 속살
    for (let j = 0; j < n(84, 30); j++) { const u = (j + .5) / n(84, 30), k = note(u), p = SCALE.indexOf(Z[k].m), C = pt(u, 0); R.push({ k, p: p < 0 ? 2 : p, P: [C[0], C[1] - .02, C[2]], Q: [C[0], C[1] - .20 - .22 * Math.abs(Math.sin(j * .75)), C[2]], b: .30 + .35 * rnd(j, 41), c: mixc(AMB, GOLD, .6), w: .017 * wd, a: rnd(j, 42) * TAU, d: .35 * rnd(j, 43) }); } // 처마 아래로 드리운 술
  }
  // 바람과 소리에 실이 따라와요. 가운데에서 바깥으로 조금씩 늦게
  step(dt, calm) {
    let mv = 0; const near = (v, to, r) => { const n = v + (to - v) * (1 - Math.exp(-dt * r)); if (Math.abs(to - n) > .0015) mv = 1; return n; }, q = calm ? 4 : 1;
    PIPES.forEach((p, i) => { const late = p.k >= 0 ? .1 * Math.abs(p.k - 3) : .5 + .14 * (i % 5), to = cl(this.p * (1 + late * .3) - late * .12); this.up[i] = near(this.up[i], to, q * (to > this.up[i] ? 5.2 - late * 3 : 2.6 - late)); this.lit[i] = near(this.lit[i], this.on[i], this.on[i] ? 26 : 6); });
    this.gone.forEach((g, k) => { const t = g ? 1 : 0; if (this.go[k] !== t) { this.go[k] = g ? Math.min(1, this.go[k] + dt / (calm ? .15 : 1.15)) : Math.max(0, this.go[k] - dt / .5); mv = 1; } });
    for (const k in this.want) this.dim[k] = near(this.dim[k], this.want[k], calm ? 9 : 2.6); if (this.ring > .003) { this.ring *= Math.exp(-dt * 1.9); mv = 1; } return mv;
  }
  tie(P, Q, c, b, w = .016, m = 0, g = 0) { this.free.push({ P, Q, c, b, w, m, g }); }
  fill() {
    const { W, dim, up, lit, t } = this, cap = W.N, amp = [1, .8, .6][this.lite]; let n = 0; const put = (P, Q, b, c, g, m, w) => { if (n < cap && b > .004) W.put(n++, P[0], P[1], P[2], Q[0], Q[1], Q[2], b, c[0], c[1], c[2], g, m * amp, w); };
    for (const o of this.free) put(o.P, o.Q, o.b, o.c, o.g, o.m, o.w);
    const od = dim.org; if (od > .004) {
      for (const o of this.hull) put(o.P, o.Q, o.b * od * (Math.max(o.P[1], o.Q[1]) > 5.6 ? cl(this.p * 1.3 + .02) : 1) * (o.w > .04 ? .8 + .5 * this.p : .42 + .7 * this.p), o.c, o.g, 0, o.w);
      for (const o of this.foot) put(o.P, o.Q, o.b * od * (.5 + .6 * up[o.i] + lit[o.i]), o.c, .4, 0, o.w);
      for (const o of this.body) { const e = ez(cl(up[o.i] * 1.35 - .35 * o.r)), l = lit[o.i], X = lerp3(o.S, o.Q, e); put(o.P, X, od * mix(.075 + .11 * o.r, o.b * (.62 + .1 * this.breath), e) + l * (.35 + 1.5 * o.b) * od, mixc(mixc([1, .60, .36], o.c, e), IVORY, .6 * l), mix(-.6, .5 - .4 * l, e), .030 * l * e, o.w * (1 + .35 * l)); }
      if (this.p < .9) for (let k = 0; k < 7; k++) { const p = PIPES[k], v = (1 - cl(up[k] * 1.6)) * od * (.15 + .30 * lit[k]); if (v > .006) for (let m = 0; m < 12; m++) { const a = m / 12 * TAU + .2, x = p.x + p.r * Math.cos(a), z = p.z + p.r * Math.sin(a), e = Math.abs(Math.cos(a)) ** 3; put([x, p.y + .5, z], [x, p.y + p.h, z], v * (.35 + .9 * e), mixc(AMB, GOLD, .5), .7, 0, .016 * this.wide); } } // 바람이 없을 때: 관이 서 있던 자리의 옅은 테두리
      for (const o of this.rise) { const g = cl(this.go[o.k] * 1.35 - o.d), p = PIPES[o.p], e = ez(g), h = p.r * .72, u = up[o.p], bx = p.x + h * Math.cos(o.a), bz = p.z + h * Math.sin(o.a), hi = 1, A = [bx, p.y + .5, bz], B = [bx, p.y + .5 + (p.h - .5) * hi, bz]; if (g <= 0) { put(A, B, .10 * od * u + .5 * lit[o.p] * od * u, o.c, .6, 0, o.w); continue; } const y = 1.6 * Math.sin(PI * e) * (1 - e); put([mix(A[0], o.P[0], e), mix(A[1], o.P[1], e) + y, mix(A[2], o.P[2], e)], [mix(B[0], o.Q[0], e), mix(B[1], o.Q[1], e) + y, mix(B[2], o.Q[2], e)], od * mix(.9, o.b * (.75 + .35 * this.p + this.warm * .3), e), mixc(IVORY, o.c, e), .5, .02 * (1 - e) + .012 * this.p * Math.max(0, Math.sin(t * 5 + o.a)) * this.breath, o.w); }
    }
    const bd = dim.bel; if (bd > .004) {
      const fl = Math.max(this.flow[0], this.flow[1]); for (const o of this.duct) { const f = o.i < 2 ? this.flow[o.i] : fl; if (o.j >= 0) { const l = lit[o.j]; put(o.P, o.Q, bd * (.06 + f * .22 + f * l * 1.1), mixc(AMB, IVORY, .3 + .6 * l), .3, .03 * f * l, .015 * this.wide); } else put(o.P, o.Q, bd * (.07 + .10 * o.r + f * (.20 + .45 * o.r)), mixc(AMB, IVORY, .25 + .5 * f * o.r), .8 * Math.sin(t * 5 + o.r * 9) * f, .05 * f, .015 * this.wide); }
      for (const o of this.lev) { const A = far(o.i, this.v[o.i]), B = tread(o.i, this.v[o.i]), C = PIV(o.i), h = this.hold[o.i], hot = 1 + .5 * h; if (o.k === 'bar') { const x = o.u * .10, y = .03 * (o.r - .5); put([A[0] + x * .8, A[1] + y, A[2]], [B[0] + x, B[1] + y, B[2]], o.b * bd * hot, mixc(AMB, IVORY, .35 + .4 * o.r), -.25, 0, o.w); } else if (o.k === 'pad') { const T = lerp3(B, A, o.u * .085); put([T[0] - .34, T[1] + .05, T[2]], [T[0] + .34, T[1] + .05, T[2]], o.b * bd * hot, mixc(GOLD, IVORY, .3 + .5 * o.r + .2 * h), .4, 0, o.w); } else put([C[0] + o.u * (.16 + .20), 0, C[2] + (o.r - .5) * .5], [C[0] + o.u * .13, C[1], C[2]], o.b * bd, mixc(EMBER, GOLD, .4), 0, 0, o.w); }
      for (const o of this.bel) { const { i, a, s } = o, v = this.v[i], hot = .55 + .75 * v + .35 * this.flow[i], sd = o.d ? cl(s + o.d, -1, 1) : s; let P, Q, b = o.b * hot; switch (o.k) {
        case 'len': P = lid(i, 0, s, v); Q = lid(i, 1, s, v); break; case 'bas': P = bot(i, 0, s); Q = bot(i, 1, s); break; case 'cro': P = lid(i, a, -1, v); Q = lid(i, a, 1, v); break; case 'crb': P = bot(i, 1, -1); Q = bot(i, 1, 1); break;
        case 'm1': P = bot(i, 1, s); Q = fold(i, 1, sd, v, false); break; case 'm2': P = fold(i, 1, sd, v, false); Q = lid(i, 1, s, v); break; case 's1': P = bot(i, a, s); Q = fold(i, cl(a + o.d), s, v, true); break; case 's2': P = fold(i, cl(a + o.d), s, v, true); Q = lid(i, a, s, v); break;
        case 'air': { const A = bot(i, a, 0), L = lid(i, a, 0, v), y = mix(A[1], L[1], .2 + .6 * o.r), z = mix(A[2], L[2], .5); P = [BX[i] - BW * .92, y, z]; Q = [BX[i] + BW * .92, y, z]; b = o.b * v * (1 + this.flow[i]); break; }
        default: { const A = bot(i, a, s); P = [A[0], 0, A[2]]; Q = A; b = o.b; } } put(P, Q, b * bd, o.c, o.g, o.k[0] === 'm' ? .012 * this.flow[i] : 0, o.k === 'air' ? .05 + o.w * v : o.w); }
    }
    const ld = dim.bell; if (ld > .004) { const g = this.ring, sw = g * .5 * Math.sin(t * 21), [x, y, z] = BELL; for (const o of this.bell) { const c = Math.cos(o.a), s = Math.sin(o.a), a = [.09 * c, 0, .09 * s], d = [.33 * Math.cos(o.a + .5), -.56, .33 * Math.sin(o.a + .5)], R = (p) => [x + p[0] * Math.cos(sw) - p[1] * Math.sin(sw), y + p[0] * Math.sin(sw) + p[1] * Math.cos(sw), z + p[2]]; put(R(a), R(d), o.b * ld * (.6 + 2.2 * g), mixc(GOLD, IVORY, .4 + .6 * g), .3, 0, o.w); } }
    const md = dim.man; if (md > .004) { const M = this.at, sw = this.sway, q = .13 * M[3]; for (const o of this.frame) put(o.P, o.Q, o.b * md, o.c, .3, 0, o.w); // M: 발의 자리 x y z, 무릎을 굽힌 정도
      const step = M[4] || 0; for (const o of this.man) { const f = (P, foot) => { const k = P[1] / 1.9, up = o.part === 1 ? step : o.part === 2 ? -step : 0; return [M[0] + P[0] * (1 + q * (1 - k)) + sw * .18 * k + (foot ? up * .16 : 0), M[1] + P[1] * (1 - q) + (foot ? Math.max(0, up) * .22 : 0), M[2] + P[2] + .04 * k]; }; put(f(o.P), f(o.Q, o.part === 1 || o.part === 2), o.b * md, o.c, o.g, 0, o.w); }
      for (const s of [-1, 1]) { const S = [M[0] + s * .25 + sw * .15, M[1] + 1.46 * (1 - q), M[2] + .03], g = [M[0] + s * .34 + sw * .05, RAIL + .04, RZ], el = [mix(S[0], g[0], .5) + s * .14, mix(S[1], g[1], .5) - .10 - .1 * q, mix(S[2], g[2], .5) - .08]; for (let j = -1; j <= 1; j++) { const d = j * .034; put([S[0], S[1] + d, S[2]], [el[0], el[1] + d * .7, el[2]], .75 * md, IVORY, 0, 0, .022 * this.wide); put([el[0], el[1] + d * .7, el[2]], [g[0], g[1] + d * .3, g[2]], .75 * md, IVORY, 0, 0, .019 * this.wide); } } }
    W.n = n; return n;
  }
}
