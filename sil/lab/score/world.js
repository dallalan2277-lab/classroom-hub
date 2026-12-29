// 실의 세계: 모양들을 제자리에 놓고, 울리는 음에 따라 밝히고, 옮겨 걸린 실을 관까지 펼쳐요
import { cl, mix, ez } from './gl.js'; import { Loom } from './loom.js'; import { violin, strings, string, bow, organ, page, person, HOOK, SOUL, LOWS, IVORY, GOLD, AMB, EMBER, mixc } from './shapes.js';
export const VC = [IVORY, [1, .72, .34], [1, .40, .22]]; // 멜로디, 잔물결, 두근거림
// 놓는 자리: p 자리, r [x, y, z축으로 돌린 각도], s 크기
export const pose = (p, r = [0, 0, 0], s = 1) => ({ p, r, s });
const mat = ({ p, r, s }) => { const [cx, sx, cy, sy, cz, sz] = [Math.cos(r[0]), Math.sin(r[0]), Math.cos(r[1]), Math.sin(r[1]), Math.cos(r[2]), Math.sin(r[2])]; return [s * (cy * cz), s * (cz * sx * sy - cx * sz), s * (sx * sz + cx * cz * sy), s * (cy * sz), s * (cx * cz + sx * sy * sz), s * (cx * sy * sz - cz * sx), s * (-sy), s * (cy * sx), s * (cx * cy), ...p]; };
export const put3 = (M, P) => [M[0] * P[0] + M[1] * P[1] + M[2] * P[2] + M[9], M[3] * P[0] + M[4] * P[1] + M[5] * P[2] + M[10], M[6] * P[0] + M[7] * P[1] + M[8] * P[2] + M[11]];
export const lerpPose = (a, b, t) => ({ p: a.p.map((v, i) => mix(v, b.p[i], t)), r: a.r.map((v, i) => mix(v, b.r[i], t)), s: mix(a.s, b.s, t) });
export class World {
  constructor(gl, lite) {
    this.lite = lite; const q = this.q = lite ? .62 : 1; this.act = {}; this.G = {}; this.amp = lite ? .8 : 1;
    const g = (id, f, o = {}) => { const L = []; f(L); this.G[id] = { id, L, on: 1, dim: 1, pose: pose([0, 0, 0]), ...o }; };
    for (let i = 0; i < 3; i++) g('v' + i, (L) => { violin(L, 'v' + i, i < 2 ? q : q * .8, i < 2 ? GOLD : mixc(GOLD, AMB, .6)); strings(L, 's' + i); }); for (let i = 0; i < 3; i++) g('b' + i, (L) => bow(L, 's' + i, q));
    for (let i = 0; i < 5; i++) g('e' + i, (L) => { violin(L, 'tu', q * .34, AMB); strings(L, 'tu'); });
    g('org', (L) => { this.feet = organ(L, q); }); for (let i = 0; i < 8; i++) g('p' + i, (L) => page(L, q)); g('man', (L) => person(L, 'man', q)); g('viv', (L) => person(L, 'viv', q));
    this.cap = 6000; this.W = new Loom(gl, this.cap); this.free = []; this.t = 0; this.reset();
  }
  reset() { this.act = {}; for (const k in this.G) { this.G[k].on = 1; this.G[k].dim = 1; } this.free = []; this.fans = []; this.one = 0; }
  // 이름마다의 빛: 울리는 동안 1, 멈추면 천천히 꺼져요
  light(want, dt, calm) { const A = this.act; let mv = 0; for (const k in want) if (A[k] === undefined) A[k] = 0; for (const k in A) { const w = want[k] || 0, v = A[k]; A[k] = v + (w - v) * (1 - Math.exp(-dt * (w > v ? 26 : 5))); mv = Math.max(mv, Math.abs(A[k] - v)); if (!w && A[k] < .002) delete A[k]; } return mv; }
  M(id) { return mat(this.G[id].pose); }
  at(id, P) { return put3(this.M(id), P); }
  foot(key) { const f = this.feet[key]; return f && this.at('org', f); }
  hook(k) { return this.at('org', HOOK[k]); }
  end(id, i = 2) { return this.at(id, string(i)[2]); } // 줄이 악기를 떠나는 자리
  // 활: 줄을 가로질러 놓이고, 음이 바뀔 때마다 방향을 바꿔요
  bowAt(i, x, off = 0) { const v = this.G['v' + i].pose, M = mat(v), c = put3(M, [x * .42, SOUL - .03 + off * .1, .160 + off * .25]); this.G['b' + i].pose = { p: c, r: [v.r[0], v.r[1], v.r[2] + .06 * Math.sin(x * 2)], s: v.s }; }
  // 다섯 줄 악보 띠: A에서 B까지. ua, ub는 두 끝에서 줄을 벌리는 방향(다르면 띠가 비틀려요). o.n: 띠 위를 가는 음표 [[지난 몫, 줄 자리, 밝기]...]
  ribbon(A, B, ua, ub, { b = .5, c = IVORY, w = .009, sag = 0, n = null, to = 1, m = 0, s = 1 } = {}) {
    const E = (f, j) => [0, 1, 2].map((i) => mix(A[i] + ua[i] * j, B[i] + ub[i] * j, f)); for (let j = -2; j <= 2; j++) this.free.push({ P: E(0, j), Q: E(to, j), b, c, g: 0, w, m: j === 0 ? m : m * .5 });
    if (n) for (const [f, j, v] of n) { if (f < 0 || f > to) continue; const l = .055 * s / Math.max(.4, Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2])), k = Math.sin(cl(Math.min(f, 1 - f) * 14) * 1.571); this.free.push({ P: E(f - l, j - .12), Q: E(f + l, j + .12), b: 2.6 * v * k, c: mixc(c, IVORY, .45), g: .4, w: .085 * s }); } }
  // 걸린 자리에서 관의 발까지 펼쳐지는 가는 실. 울리는 관으로 가는 실이 밝아져요
  fan(k, H, u, c, act, on = 1) { const pre = { r: 'o', l: 's', f: 'p' }[k]; for (const key in this.feet) { if (key[0] !== pre) continue; const F = this.foot(key), a = act[key] || 0; this.free.push({ P: H, Q: H.map((v, i) => mix(v, F[i], u)), b: (.20 + 2.2 * a) * on, c: mixc(c, IVORY, a * .3), g: -.25, w: .017 + .022 * a, m: .02 * a }); } }
  fill() {
    const { W, act, cap } = this; let i = 0; const one = 1 - this.one;
    for (const id in this.G) { const g = this.G[id], on = g.on * (id === 'man' || id === 'viv' ? 1 : one); if (on < .004) continue; const M = mat(g.pose), s = g.pose.s, z = g.near; // near: 눈 뒤로 지나간 것은 그리지 않아요
      if (z !== undefined && g.pose.p[2] > z) continue; const [a, b, c, d, e, f, h, k, l, x, y, w] = M;
      for (const o of g.L) { if (i >= cap) break; const A = o.k ? act[o.k] || 0 : 0, br = (o.b * g.dim + o.a * A) * on; if (br < .006) continue; const P = o.P, Q = o.Q; W.put(i++, a * P[0] + b * P[1] + c * P[2] + x, d * P[0] + e * P[1] + f * P[2] + y, h * P[0] + k * P[1] + l * P[2] + w, a * Q[0] + b * Q[1] + c * Q[2] + x, d * Q[0] + e * Q[1] + f * Q[2] + y, h * Q[0] + k * Q[1] + l * Q[2] + w, br, o.c[0], o.c[1], o.c[2], o.g, o.m * A * s * this.amp, o.w * s); } }
    for (const o of this.free) { if (i >= cap) break; W.put(i++, ...o.P, ...o.Q, o.b, ...o.c, o.g || 0, (o.m || 0), o.w || .016); }
    W.n = i; return i;
  }
}
