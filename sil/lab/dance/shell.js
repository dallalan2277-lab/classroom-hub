// 껍질: 춤추던 자리를 둘러싸고 솟는 무도회장. 먼 쪽은 물이 계단처럼 흘러내려 높고 밝고, 가까운 쪽은 낮고 어두워요.
// 양옆의 아치가 그대로 옮겨 가요: 둥근 테두리는 조개껍데기로 펴지고, 두 기둥은 비틀린 촛대가 돼요. 단과 물은 걸은 길 둘레에서 피어나요.
// 실마다 [반듯할 때, 물결칠 때]의 두 끝을 적어요.
import { cl, mix, sm, N3 } from './gl.js';
const PI = Math.PI, IVORY = [1, .90, .74], GOLD = [1, .74, .40], WATER = [.90, .92, .88], rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }, mixc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
export const C = [0, .5], A0 = 4.4, B0 = 7.2, TIERS = 5;
const far = (h) => .5 + .5 * Math.cos(h), rise = (h) => mix(.14, .86, sm(.14, .62, far(h)));
// h: 둘레의 각(0이 먼 쪽), t: 몇째 단, k: 물결
export const rim = (h, t, k) => { const w = 1 + k * .05 * Math.cos(h * 9 + (t & 1 ? .0 : .5)) * sm(-.5, 1, t), r = t * .86; return [(A0 + r) * w * Math.sin(h), rise(h) * t, C[1] - (B0 + r * .8) * w * Math.cos(h)]; };
const glow = (h) => mix(.10, 1, sm(.04, .60, far(h))) * (.62 + .38 * cl(.5 - .8 * Math.sin(h) + .2 * Math.cos(h)));
export const NICHE = [.20, .52, .83, 1.12, 1.40, 1.66]; // 아치 여섯의 둥근 테두리가 옮겨 갈 각
const post = (j, side) => .10 + (j * 2 + (side ? 1 : 0)) * .245; // 기둥 열둘은 춤추는 자리를 빙 둘러 촛대로 서요
// 껍데기 한 장: 실은 뿌리에서 부챗살로 뻗어요
export function scallop(s, j, v, k) { const h = s * NICHE[j], R = mix(1.70, 1.25, j / 5), a = (v * 2 - 1) * 1.36, p = rim(h, 2.05, k), g = rim(h + .02, 2.05, 0), g0 = rim(h - .02, 2.05, 0), d = N3([g[0] - g0[0], 0, g[2] - g0[2]]), o = N3([p[0], 0, p[2] - C[1]]), r = R * (1 + .09 * Math.cos(a * 11) * k) * mix(.62, 1, Math.cos(a * .9)), y = p[1] + .06, lean = .34 * R; return [[p[0], y, p[2]], [p[0] + d[0] * Math.sin(a) * r + o[0] * lean * Math.cos(a), y + (.30 + Math.cos(a)) * r * .92, p[2] + d[2] * Math.sin(a) * r + o[2] * lean * Math.cos(a)]]; }
export function candle(s, j, side, v, k) { const h = s * post(j, side), a = v * 2 * PI, tw = 2.5 * s * mix(.3, 1, k), p = rim(h, .22, k), H = 1.15, r = .17; return [[p[0] + r * .8 * Math.cos(a + tw), p[1] + H, p[2] + r * .8 * Math.sin(a + tw)], [p[0] + r * Math.cos(a), p[1], p[2] + r * Math.sin(a)]]; }
export function flame(s, j, n, k) { if (n === 2) { const q = scallop(s, j, .5, k); return [q[0], [q[0][0], q[0][1] + .40, q[0][2]]]; } const p = rim(s * post(j, n === 1), .22, k); return [[p[0], p[1] + 1.20, p[2]], [p[0], p[1] + 1.62, p[2]]]; }
export const lightAt = glow;
export function tiers(q) {
  const o = [], n = (x) => Math.max(5, Math.round(x * q)), add = (h, t, f, b, c, g, w) => { const D = [0, 1].map(f), r = Math.hypot(D[0][0][0], (D[0][0][2] - C[1]) * .55), s = 2.9 / r, z = (P) => [P[0] * s, .05, C[1] + (P[2] - C[1]) * s]; o.push({ h, t, D, b, c, g, w, src: [z(D[0][0]), z(D[0][1])] }); };
  const tan = (h, t, k, l, dy = 0) => { const p = rim(h, t, k), a = rim(h - .012, t, k), c = rim(h + .012, t, k), d = N3([c[0] - a[0], c[1] - a[1], c[2] - a[2]]); return [[p[0] - d[0] * l, p[1] - d[1] * l + dy, p[2] - d[2] * l], [p[0] + d[0] * l, p[1] + d[1] * l + dy, p[2] + d[2] * l]]; };
  // 단의 모서리: 물결 둘레를 스치는 실. 가까운 쪽은 낮은 두 단만
  for (let t = 0; t <= TIERS; t++) { const lim = t < 2 ? PI : 2.25 - t * .05, m = n([120, 104, 84, 86, 88, 104][t]); for (let i = 0; i < m; i++) { const h = ((i + .5) / m * 2 - 1) * lim, e = lim > 3 ? 1 : sm(lim, lim - .45, Math.abs(h)); add(h, t, (k) => tan(h, t, k, .66 / Math.sqrt(q)), [1.5, .9, .8, .8, .85, 1.5][t] * glow(h) * e, mixc(GOLD, IVORY, t === 0 || t === TIERS ? .75 : .4), 1.6, .034 / Math.sqrt(q)); } }
  // 물: 넓고 옅은 실이 겹쳐 빛의 막이 돼요. 떨어지는 턱에서 가장 밝아요
  for (let t = 1; t <= TIERS; t++) { const m = n(72), L = 1.95; for (let i = 0; i < m; i++) { const h = ((i + .5 + .3 * (rnd(i, t) - .5)) / m * 2 - 1) * L, e = sm(L, L - .5, Math.abs(h)); add(h, t, (k) => { const a = rim(h, t, k), b = rim(h, t - .34, k); return [a, [b[0], rim(h, t - 1, k)[1], b[2]]]; }, (.30 + .16 * rnd(i, t + 9)) * glow(h) * e, mixc(WATER, IVORY, .4), -1.3, 1.05 / q); } }
  // 맨 위의 난간
  { const m = n(96); for (let i = 0; i < m; i++) { const h = ((i + .5) / m * 2 - 1) * 1.95; add(h, TIERS, (k) => { const p = rim(h, TIERS, k); return [[p[0], p[1] + .55, p[2]], p]; }, .55 * glow(h) * sm(1.95, 1.5, Math.abs(h)), GOLD, -1.0, .040); if (i % 2) add(h, TIERS, (k) => tan(h, TIERS, k, .95, .58), 1.1 * glow(h) * sm(1.95, 1.5, Math.abs(h)), IVORY, 1.6, .034); } }
  return o;
}
