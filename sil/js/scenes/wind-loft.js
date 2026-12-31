// 실의 세계: 멜로디를 부르는 관 일곱, 그 뒤 풀무의 주름과 바람길, 작은 종. 소리와 바람은 모두 곧은 실로만 지어요.
// 오르간의 겉모습, 풀무의 나무판과 막대는 옛 판화를 오린 종이, 풀무꾼은 판화처럼 새로 그린 종이(wind-print.js)예요. 자리는 이 파일의 자를 같이 써요.
// 막대의 앞쪽을 누르면 뒤쪽이 올라가 풀무의 윗판이 열리고, 떼면 윗판이 제 무게로 내려오며 바람을 내요(아들룽, 1768).
// 바람이 없으면 관을 이룬 실이 풀려 주저앉고, 바람이 오면 팽팽하게 일어서요(팽팽함은 비유예요. 진짜 관은 움직이지 않아요).
// 소리가 난 음의 실은 관을 떠나 위로 올라가 오르간을 두르는 둥근 천장이 돼요. 천장의 물결은 그 멜로디의 높낮이예요.
// 그림 장치가 없어도 이 셈은 돌아요. 그래서 멈춘 그림 위에서도 누를 자리와 이름표가 제자리에 놓여요.
import { cl, mix, ez } from '../gl.js';
export const PINK = [.965, .647, .706], GILT = [1, .70, .26], IVORY = [1, .90, .74], GOLD = [1, .74, .40], AMB = [1, .56, .26], EMBER = [1, .42, .20];
const PI = Math.PI, TAU = PI * 2; export const rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }, mixc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const lerp3 = (A, B, t) => [mix(A[0], B[0], t), mix(A[1], B[1], t), mix(A[2], B[2], t)];

// ---- 오르간 앞면. 가운데 일곱 관이 멜로디를 불러요(긴 관이 낮은 음)
export const SCALE = [62, 66, 67, 69, 70, 72, 74], FOOT = 2.0;
export const X = (u) => (u - 496) * .0094, Y = (v) => (1190 - v) * .0094; // 오르간 판화의 자리(너비 1000)를 세계의 자리로
export const PIPES = [];
SCALE.forEach((m, i) => PIPES.push({ m, x: -1.71 + .57 * i, z: .26, r: .225 - .012 * i, h: 3.35 * 2 ** ((62 - m) / 12) + .15, y: FOOT, n: 64, k: i }));
export const top = (k) => [PIPES[k].x, PIPES[k].y + PIPES[k].h, PIPES[k].z], pipeAt = (k, f = .5) => [PIPES[k].x, PIPES[k].y + PIPES[k].h * f, PIPES[k].z];
// ---- 풀무 둘. 경첩은 오르간 쪽, 벌어지는 입은 뒤쪽. v가 0이면 닫히고 1이면 가득 차요
const HZ = -3.1, BY = .78, BL = 3.1, BW = 1.12, OPEN = .43; export const BX = [1.72, -1.72]; // 뒤에서 보면 0번이 왼쪽
let now = NaN, sn = 0, cs = 1; // 윗판이 열린 각의 사인과 코사인. 한 장에 같은 각을 수백 번 물어서 적어 둬요
const bot = (i, a, s) => [BX[i] + s * BW, BY, HZ - a * BL]; export const lid = (i, a, s, v) => { if (v !== now) { const th = v * OPEN + .03; now = v; sn = Math.sin(th); cs = Math.cos(th); } return [BX[i] + s * BW, BY + .07 + a * BL * sn, HZ - a * BL * cs]; }, WIDE = Math.sin(OPEN + .06);
const fold = (i, a, s, v, side) => { const A = bot(i, a, s), B = lid(i, a, s, v), y = B[1] - A[1], z = B[2] - A[2], g = Math.sqrt(y * y + z * z), full = a * BL * WIDE * 1.02 + .06, ins = Math.sqrt(Math.max(0, full * full - g * g)) * .5 * .62, M = lerp3(A, B, .5); if (side) M[0] -= s * ins; else M[2] += ins; return M; };
// 막대: 먼 끝이 윗판의 입을 받치고, 가운데 받침을 축으로 가까운 끝이 반대로 움직여요. v가 0이면 가까운 끝이 높고, 1이면 바닥에 닿아요
export const PIV = (i) => [BX[i] * .52, .92, -7.35]; export const far = (i, v) => { const p = lid(i, 1, 0, v); return [p[0], p[1] - .04, p[2] - .06]; };
export const tread = (i, v) => { const p = PIV(i), f = far(i, v); return [p[0] - .45 * (f[0] - p[0]), p[1] - .45 * (f[1] - p[1]), p[2] - .60 * (f[2] - p[2])]; };
export const RAIL = 2.12, RZ = -7.62, BELL = [0, 3.9, -3.6], KNOB = [2.12, 1.30, 1.05];

const ROOM = 72; // 매 장 새로 묶는 실(연지 실, 금빛 실, 매단 실)의 자리
export class Loft {
  constructor(notes = []) { this.free = []; this.t = 0; this.notes = notes; this.density(0); this.reset(); }
  // 실의 촘촘함: 0 보통, 1 가벼운 화면, 2 가장 가벼운 화면. 모습과 몸짓은 그대로 이어져요
  density(lite) { if (lite === this.lite) return; this.lite = lite; this.wide = [1, 1.35, 1.75][lite]; this.build([1, .60, .37][lite]); }
  reset() { this.p = 0; this.v = [0, 0]; this.up = PIPES.map(() => 0); this.lit = PIPES.map(() => 0); this.on = PIPES.map(() => 0); this.go = this.notes.map(() => 0); this.gone = this.notes.map(() => false); this.flow = [0, 0]; this.dim = { org: 0, bel: 0, man: 0, bell: 0 }; this.want = { ...this.dim }; this.hold = [0, 0]; this.at = [...tread(0, 0), 0, 0, 0]; this.ring = 0; this.breath = 0; this.sway = 0; this.warm = 0; }
  build(q) {
    const n = (x, lo = 3) => Math.max(lo, Math.round(x * q)), wd = this.wide;
    // 관: 몸통은 살짝 비틀린 실 다발, 발은 한 점으로 모이는 원뿔
    const B = this.body = [], F = this.foot = []; PIPES.forEach((p, i) => { const N = n(p.n, 5), f = .30 + .05 * p.h; for (let j = 0; j < N; j++) { const a = j / N * TAU, tw = .42, am = a + tw / 2, l = Math.max(0, Math.cos(am - .75)) , l2 = Math.max(0, Math.cos(am - PI - .4)), b = .035 + .95 * l ** 2 + .6 * l ** 9 + .40 * l2 ** 2.4, r = rnd(j, i), r2 = rnd(j, i + 40);
      B.push({ i, P: [p.x + p.r * Math.cos(a), p.y + f, p.z + p.r * Math.sin(a)], Q: [p.x + p.r * Math.cos(a + tw), p.y + p.h, p.z + p.r * Math.sin(a + tw)], S: [p.x + (r - .5) * (.34 + p.r), p.y + f - (.35 + 1.45 * r2 * r2 + .3 * r), p.z + .42 + p.r * Math.sin(a) + .2 * r], b, r, c: mixc(AMB, IVORY, cl(.25 + b * .7)), w: (p.r > .15 ? .018 : .013) * wd }); }
      const M = n(p.n * .34, 3); for (let j = 0; j < M; j++) { const a = j / M * TAU + .3, l = Math.max(0, Math.cos(a - .75)); F.push({ i, P: [p.x, p.y + .02, p.z], Q: [p.x + p.r * Math.cos(a), p.y + f - .03, p.z + p.r * Math.sin(a)], b: .10 + .42 * l + .16 * Math.max(0, -Math.cos(a - .75)), c: GOLD, w: .014 * wd }); } });
    const C = this.hull = [], T = (P, Q, b, c, g = 0, w = .014) => C.push({ P, Q, b, c, g, w: w * (w < .04 ? wd : wd * 1.15) });
    { const N = n(16, 6); for (let j = 0; j < N; j++) { const u = (j + .5) / N, L = mix(5.2, 7.6, u); T([-L, 0, .5 + 5.5 * u * u], [L, 0, .5 + 5.5 * u * u], .05 * (1 - u), EMBER, 2.4, .10); } } // 바닥에 가로로 번지는 옅은 빛
    // 풀무: 바닥 판과 윗판, 옆과 입의 접힌 주름. 자리는 v로 매 장 셈해요
    const G = this.bel = []; for (let i = 0; i < 2; i++) {
      const add = (k, a, s, b, c, o = {}) => G.push({ i, k, a, s, b, c, g: 0, w: .015 * wd, ...o }); let N = n(20, 8);
      for (let j = 0; j < N; j++) { const s = mix(-1, 1, (j + .5) / N), e = 1 - Math.abs(s) ** 6 * .3; if (!(j & 1)) add('bas', 0, s, .10, EMBER, { w: .02 * wd }); }
      add('crb', 1, 0, .85, GOLD, { w: .02 * wd }); for (const s of [-1, 1]) add('bas', 0, s, .45, GOLD);
      N = n(23, 9); for (let j = 0; j < N; j++) { const s = mix(-1, 1, (j + .5) / N), d = .10; add('m1', 1, s, .16 + .46 * rnd(j, i + 5) ** 2, mixc(EMBER, GOLD, .55), { d, g: .6 }); add('m2', 1, s, .30 + .60 * rnd(j, i + 6) ** 2, mixc(GOLD, IVORY, .35), { d, g: .6 }); }
      N = n(15, 6); for (let j = 0; j < N; j++) { const a = .12 + .88 * (j + .5) / N; for (const s of [-1, 1]) { add('s1', a, s, .10 + .18 * a, EMBER, { d: .07 }); add('s2', a, s, .14 + .26 * a, mixc(AMB, GOLD, .5), { d: .07 }); } }
      N = n(9, 4); for (let j = 0; j < N; j++) add('air', .2 + .8 * (j + .5) / N, 0, .10, mixc(AMB, GOLD, .5), { w: .34, r: rnd(j, i) }); // 가득 찬 공기의 빛
      for (const s of [-.9, .9]) for (const a of [.06, .94]) add('leg', a, s, .28, EMBER, { w: .03 * wd });
    }
    // 바람길: 풀무의 목에서 관 아래 상자까지 나란히 가는 굵은 다발, 상자에서 관의 발까지 한 가닥씩
    const K = this.duct = []; for (let i = 0; i < 2; i++) for (let m = 0; m < n(15, 6); m++) { const r = rnd(m, i), h = rnd(m, i + 9) * TAU, R = .17 * Math.sqrt(r); K.push({ i, j: -1, P: [BX[i] + R * 1.5 * Math.cos(h), BY + R * .6 * Math.sin(h), HZ + .05], Q: [BX[i] * .92 + R * 1.5 * Math.cos(h), 1.02 + R * Math.sin(h), .10], r }); }
    for (let m = 0; m < n(12, 5); m++) K.push({ i: 2, j: -1, P: [-2.0 + rnd(m, 3) * .2, 1.02 + .2 * (rnd(m, 5) - .5), .1 + .1 * (rnd(m, 6) - .5)], Q: [2.0 - rnd(m, 4) * .2, 1.02 + .2 * (rnd(m, 7) - .5), .1 + .1 * (rnd(m, 8) - .5)], r: rnd(m, 2) });
    PIPES.forEach((p, j) => { for (let m = 0; m < (p.k >= 0 ? 2 : 1); m++) K.push({ i: 2, j, P: [p.x + (m - .5) * .05, 1.02, .1], Q: [p.x, p.y + .02, p.z], r: rnd(j, m) }); });
    const V = this.lev = []; for (let i = 0; i < 2; i++) for (const s of [-1, 1]) for (let j = 0; j < n(3, 2); j++) V.push({ i, u: s, r: j * .5, b: .26, w: .022 * wd }); // 막대의 받침
    const E = this.frame = []; for (const s of [-1, 1]) for (let j = 0; j < n(8, 4); j++) { const a = j / n(8, 4) * TAU; E.push({ P: [s * 1.86 + .06 * Math.cos(a), 0, RZ + .06 * Math.sin(a)], Q: [s * 1.86 + .06 * Math.cos(a + 2.2), RAIL, RZ + .06 * Math.sin(a + 2.2)], b: .12 + .35 * Math.max(0, Math.cos(a)), c: mixc(EMBER, GOLD, .4), w: .017 * wd }); } // 붙잡는 가로대의 기둥
    const L = this.bell = []; for (let j = 0; j < n(16, 8); j++) { const a = j / n(16, 8) * TAU; L.push({ a, b: .30 + .8 * Math.max(0, Math.cos(a - .8)) ** 2 + .3 * Math.max(0, -Math.cos(a - .4)) ** 2, w: .013 * wd }); }
    this.feet = PIPES.map((_, i) => F.filter((o) => o.i === i)); this.bodies = PIPES.map((_, i) => B.filter((o) => o.i === i)); this.bels = [0, 1].map((i) => G.filter((o) => o.i === i)); this.at0 = null; this.turnover = 0; this.crown(n, wd); this.phase = new Float64Array(this.rise.length * 2); this.rise.forEach((o, i) => { this.phase[i * 2] = o.ca = Math.cos(o.a); this.phase[i * 2 + 1] = o.sa = Math.sin(o.a); });
  }
  // 소리가 짓는 둥근 천장: 왼쪽에서 오른쪽으로 시간이 흐르고, 음이 높으면 물결이 솟아요
  crown(n, wd) {
    const Z = this.notes, R = this.rise = []; if (!Z.length) return; const len = Z[Z.length - 1].b + Z[Z.length - 1].d, sm = (b) => { let s = 0, w = 0; for (const o of Z) { const c = o.b + o.d / 2, e = o.d * Math.exp(-((c - b) ** 2) / 1.7); s += e * o.m; w += e; } return w > 1e-6 ? s / w : Z[Z.length - 1].m; };
    const tab = [...Array(241)].map((_, i) => sm(i / 240 * len)), wave = (u) => { const x = cl(u) * 240, i = Math.min(239, x | 0); return mix(tab[i], tab[i + 1], x - i) - 68; };
    const pt = this.edge = (u, l) => { const e = cl(u), a = PI * (1 - e); return [4.35 * Math.cos(a) * (1 + .012 * l), 6.8 + 4.1 * Math.sin(a) ** .8 + .085 * wave(u) * Math.min(1, 6 * Math.min(e, 1 - e) + .35) + .13 * l, -.30 - .10 * l]; };
    const note = (u) => { const b = u * len; let k = 0; while (k < Z.length - 1 && b >= Z[k + 1].b) k++; return k; };
    for (let l = 0; l < 6; l++) { const N = n([66, 44, 66, 44, 60, 44][l], 24); for (let j = 0; j < N; j++) { const u = (j + .5 + (rnd(j, l) - .5) * .35) / N, k = note(u), p = SCALE.indexOf(Z[k].m), A = pt(u - .012, l), B = pt(u + .012, l), C = pt(u, l), d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], h = Math.hypot(...d), L = .30 + .28 * rnd(j, l + 7); R.push({ k, p: p < 0 ? 2 : p, P: C.map((x, i) => x - d[i] / h * L), Q: C.map((x, i) => x + d[i] / h * L), b: [.95, .30, .62, .22, .85, .34][l] * (.55 + .6 * rnd(j, l + 2)), c: mixc(mixc(AMB, GOLD, .6), IVORY, [.9, .2, .6, .1, 1, .3][l]), w: (.014 + (l & 1 ? .004 : 0)) * wd, a: rnd(j, l + 20) * TAU, d: .35 * rnd(j, l + 30) }); } }
    for (let j = 0; j < n(170, 50); j++) { const u = (j + .5) / n(170, 50), k = note(u), p = SCALE.indexOf(Z[k].m), r = rnd(j, 51); R.push({ k, p: p < 0 ? 2 : p, P: pt(u, .1 + .6 * r), Q: pt(u, 5.2 - 1.4 * rnd(j, 52)), b: .10 + .20 * rnd(j, 53) ** 2, c: mixc(AMB, GOLD, .5), w: .026 * wd, a: rnd(j, 54) * TAU, d: .35 * r }); } // 처마의 속살
    for (let j = 0; j < n(84, 30); j++) { const u = (j + .5) / n(84, 30), k = note(u), p = SCALE.indexOf(Z[k].m), C = pt(u, 0); R.push({ k, p: p < 0 ? 2 : p, P: [C[0], C[1] - .02, C[2]], Q: [C[0], C[1] - .20 - .22 * Math.abs(Math.sin(j * .75)), C[2]], b: .30 + .35 * rnd(j, 41), c: mixc(AMB, GOLD, .6), w: .017 * wd, a: rnd(j, 42) * TAU, d: .35 * rnd(j, 43) }); } // 처마 아래로 드리운 술
  }
  // 바람과 소리에 실이 따라와요. 가운데에서 바깥으로 조금씩 늦게
  step(dt, calm) {
    let mv = 0; const near = (v, to, r) => { const n = v + (to - v) * (1 - Math.exp(-dt * r)); if (Math.abs(to - n) > .0015) mv = 1; return n; }, q = calm ? 4 : 1;
    PIPES.forEach((p, i) => { const late = .1 * Math.abs(p.k - 3), to = cl(this.p * (1 + late * .3) - late * .12); this.up[i] = near(this.up[i], to, q * (to > this.up[i] ? 5.2 - late * 3 : 2.6 - late)); this.lit[i] = near(this.lit[i], this.on[i], this.on[i] ? 26 : 6); });
    this.gone.forEach((g, k) => { const t = g ? 1 : 0; if (this.go[k] !== t) { this.go[k] = g ? Math.min(1, this.go[k] + dt / (calm ? .15 : 1.15)) : Math.max(0, this.go[k] - dt / .5); mv = 1; } });
    for (const k in this.want) this.dim[k] = near(this.dim[k], this.want[k], calm ? 9 : 2.6); if (this.ring > .003) { this.ring *= Math.exp(-dt * 1.9); mv = 1; } return mv;
  }
  tie(P, Q, c, b, w = .016, m = 0, g = 0) { this.free.push({ P, Q, c, b, w, m, g }); }
  // 실마다의 자리를 W(Loom)에 적어요. 무리마다 자리를 정해 두고, 달라진 무리만 다시 적어요. 느린 태블릿에서 이 셈이 가장 무거웠어요
  fill(W) {
    const { dim, up, lit, t } = this, cap = W.N, amp = [1, .8, .6][this.lite], r = (v, k = 256) => Math.round(v * k), od = dim.org, bd = dim.bel, ld = dim.bell, md = dim.man; let n = 0, end = 0, base = 0, last = 0;
    if (this.at0 !== W) { this.at0 = W; this.sig = {}; } const put = (P, Q, b, c, g, m, w) => { if (n < end && b > .004) W.put(n++, P[0], P[1], P[2], Q[0], Q[1], Q[2], b, c[0], c[1], c[2], g, m * amp, w); };
    // id 무리, size 가닥 수, on 보이는지, sig 이것이 그대로면 다시 적지 않아요, write 적는 법
    const part = (id, size, on, sig, write) => { const a = n = base; base = end = Math.min(cap, a + size); if (on) last = base; const k = on ? a + '|' + sig : 'off' + a; if (this.sig[id] === k) return a; this.sig[id] = k; if (on) write(); while (n < end) W.none(n++); W.mark(a, end); return a; };
    part('free', ROOM, this.free.length > 0, t + '|' + (this.turnover = (this.turnover + 1) % 1e6 || 1), () => { for (const o of this.free) put(o.P, o.Q, o.b, o.c, o.g, o.m, o.w); });
    const oo = od > .004, D = r(od); part('hull', this.hull.length, oo, D + ',' + r(this.p), () => { for (const o of this.hull) put(o.P, o.Q, o.b * od * (.8 + .5 * this.p), o.c, o.g, 0, o.w); });
    // 관 하나씩: 발, 몸통, 그리고 바람이 없을 때 관이 서 있던 자리의 옅은 테두리
    PIPES.forEach((p, k) => { const F = this.feet[k], B = this.bodies[k], l = lit[k], v = this.p < .9 ? (1 - cl(up[k] * 1.6)) * od * (.15 + .30 * l) : 0; part('p' + k, F.length + B.length + 12, oo, `${D},${r(up[k], 512)},${r(l)},${this.breath},${r(v, 512)}`, () => {
      for (const o of F) put(o.P, o.Q, o.b * od * (.5 + .6 * up[k] + l), o.c, .4, 0, o.w);
      for (const o of B) { const e = ez(cl(up[k] * 1.35 - .35 * o.r)), X = lerp3(o.S, o.Q, e); put(o.P, X, od * mix(.075 + .11 * o.r, o.b * (.62 + .1 * this.breath), e) + l * (.35 + 1.5 * o.b) * od, mixc(mixc([1, .60, .36], o.c, e), IVORY, .6 * l), mix(-.6, .5 - .4 * l, e), .030 * l * e, o.w * (1 + .35 * l)); }
      if (v > .006) for (let m = 0; m < 12; m++) { const a = m / 12 * TAU + .2, x = p.x + p.r * Math.cos(a), z = p.z + p.r * Math.sin(a), e = Math.abs(Math.cos(a)) ** 3; put([x, p.y + .5, z], [x, p.y + p.h, z], v * (.35 + .9 * e), mixc(AMB, GOLD, .5), .7, 0, .016 * this.wide); }
    }); });
    // 천장이 되는 실. 다 올라간 뒤에는 떨림만 매 장 바꿔요
    const up1 = this.go.every((g) => g === 1), R = this.rise, s5 = Math.sin(t * 5), c5 = Math.cos(t * 5), shake = (o) => .012 * this.p * Math.max(0, s5 * o.ca + c5 * o.sa) * this.breath, a0 = part('rise', R.length, oo, `${D},${r(this.p, 128)},${r(this.warm)},${this.breath},${up1 ? 'all' : this.go.map((g) => r(g, 512)) + ';' + up.map((v) => r(v)) + ';' + lit.map((v) => r(v))}`, () => { for (const o of R) {
      const g = cl(this.go[o.k] * 1.35 - o.d), p = PIPES[o.p], e = ez(g), h = p.r * .72, u = up[o.p], bx = p.x + h * Math.cos(o.a), bz = p.z + h * Math.sin(o.a), A = [bx, p.y + .5, bz], B = [bx, p.y + p.h, bz], b = g <= 0 ? .10 * od * u + .5 * lit[o.p] * od * u : od * mix(.9, o.b * (.75 + .35 * this.p + this.warm * .3), e); if (b <= .004) { W.none(n++); continue; }
      if (g <= 0) { put(A, B, b, o.c, .6, 0, o.w); continue; } const y = 1.6 * Math.sin(PI * e) * (1 - e); put([mix(A[0], o.P[0], e), mix(A[1], o.P[1], e) + y, mix(A[2], o.P[2], e)], [mix(B[0], o.Q[0], e), mix(B[1], o.Q[1], e) + y, mix(B[2], o.Q[2], e)], b, mixc(IVORY, o.c, e), .5, .02 * (1 - e) + shake(o), o.w); } });
    if (oo && this.breath && this.p > .01) { const e = Math.min(R.length, end - a0), q = this.phase, D = W.D, f = .012 * this.p * this.breath * amp; for (let j = 0; j < e; j++) { const v = f * Math.max(0, s5 * q[j * 2] + c5 * q[j * 2 + 1]); if (up1) { D[(a0 + j) * 2] = v; continue; } const g = cl(this.go[R[j].k] * 1.35 - R[j].d); if (g > 0) D[(a0 + j) * 2] = .02 * (1 - ez(g)) * amp + v; } W.mark(a0, a0 + e, true); }
    const bb = bd > .004, E = r(bd), fl = Math.max(this.flow[0], this.flow[1]);
    part('duct', this.duct.length, bb, `${E},${r(this.flow[0])},${r(this.flow[1])},${lit.map((v) => r(v))},${fl > .004 ? t : 0}`, () => { for (const o of this.duct) { const f = o.i < 2 ? this.flow[o.i] : fl; if (o.j >= 0) { const l = lit[o.j]; put(o.P, o.Q, bd * (.06 + f * .22 + f * l * 1.1), mixc(AMB, IVORY, .3 + .6 * l), .3, .03 * f * l, .015 * this.wide); } else put(o.P, o.Q, bd * (.07 + .10 * o.r + f * (.20 + .45 * o.r)), mixc(AMB, IVORY, .25 + .5 * f * o.r), .8 * Math.sin(t * 5 + o.r * 9) * f, .05 * f, .015 * this.wide); } });
    part('lev', this.lev.length, bb, E, () => { for (const o of this.lev) { const C = PIV(o.i); put([C[0] + o.u * .30, 0, C[2] + (o.r - .5) * .5], [C[0] + o.u * .11, C[1], C[2]], o.b * bd, mixc(EMBER, GOLD, .4), 0, 0, o.w); } });
    for (const i of [0, 1]) part('bel' + i, this.bels[i].length, bb, `${E},${r(this.v[i], 2048)},${r(this.flow[i], 128)}`, () => { let M = null; const v = this.v[i], hot = .55 + .75 * v + .35 * this.flow[i]; for (const o of this.bels[i]) { const { a, s } = o, sd = o.d ? cl(s + o.d, -1, 1) : s; let P, Q, b = o.b * hot; switch (o.k) {
      case 'bas': P = bot(i, 0, s); Q = bot(i, 1, s); break; case 'crb': P = bot(i, 1, -1); Q = bot(i, 1, 1); break;
      case 'm1': P = bot(i, 1, s); Q = M = fold(i, 1, sd, v, false); break; case 'm2': P = M; Q = lid(i, 1, s, v); break; case 's1': P = bot(i, a, s); Q = M = fold(i, cl(a + o.d), s, v, true); break; case 's2': P = M; Q = lid(i, a, s, v); break; // 접힌 자리 M은 바로 앞 실과 같아요(build에서 늘 짝으로 넣어요)
      case 'air': { const A = bot(i, a, 0), L = lid(i, a, 0, v), y = mix(A[1], L[1], .2 + .6 * o.r), z = mix(A[2], L[2], .5); P = [BX[i] - BW * .92, y, z]; Q = [BX[i] + BW * .92, y, z]; b = o.b * v * (1 + this.flow[i]); break; }
      default: { const A = bot(i, a, s); P = [A[0], 0, A[2]]; Q = A; b = o.b; } } put(P, Q, b * bd, o.c, o.g, o.k[0] === 'm' ? .012 * this.flow[i] : 0, o.k === 'air' ? .05 + o.w * v : o.w); } });
    const g = this.ring; part('bell', this.bell.length, ld > .004, `${r(ld)},${r(g)},${g > .003 ? t : 0}`, () => { const sw = g * .5 * Math.sin(t * 21), [x, y, z] = BELL; for (const o of this.bell) { const c = Math.cos(o.a), s = Math.sin(o.a), a = [.09 * c, 0, .09 * s], d = [.33 * Math.cos(o.a + .5), -.56, .33 * Math.sin(o.a + .5)], R = (p) => [x + p[0] * Math.cos(sw) - p[1] * Math.sin(sw), y + p[0] * Math.sin(sw) + p[1] * Math.cos(sw), z + p[2]]; put(R(a), R(d), o.b * ld * (.6 + 2.2 * g), mixc(GOLD, IVORY, .4 + .6 * g), .3, 0, o.w); } });
    part('frame', this.frame.length, md > .004, r(md), () => { for (const o of this.frame) put(o.P, o.Q, o.b * md, o.c, .3, 0, o.w); });
    W.n = last; return last;
  }
}
