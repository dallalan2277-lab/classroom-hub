// 바이올린, 오르간, 악보, 사람. 모두 곧은 실로만 지어요. 휜 테두리는 곧은 실이 스치며 만들고, 둥근 관은 곧은 실을 둘러 세워 만들어요.
import { mix, cl } from './gl.js';
const PI = Math.PI, rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }; export const mixc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
export const IVORY = [1, .90, .74], GOLD = [1, .74, .40], AMB = [1, .56, .26], EMBER = [1, .42, .20], PALE = [.96, .94, .90];
// 실 하나: P, Q 두 끝, b 밝기, c 색, g 빛 모임, w 굵기, k 울릴 때 밝아지는 이름, a 울릴 때 더할 밝기, m 떨림
const T = (L, P, Q, b, c, g = 0, w = .016, k = null, a = 0, m = 0) => L.push({ P, Q, b, c, g, w, k, a, m });

// ---- 바이올린: 몸통 길이를 1로 봐요. y는 아래에서 위로, z는 앞판 쪽
const EDGE = [[[0, 0], [.10, .004], [.20, .045], [.268, .125], [.292, .215], [.278, .30], [.240, .362], [.215, .388]], [[.232, .402], [.190, .418], [.163, .47], [.156, .53], [.163, .585], [.184, .628], [.208, .642]], [[.192, .660], [.212, .705], [.234, .78], [.228, .865], [.190, .935], [.125, .98], [.05, .998], [0, 1]]];
const spline = (p, n) => { const G = (i) => p[Math.max(0, Math.min(p.length - 1, i))], o = []; for (let i = 0; i < p.length - 1; i++) { const [a, b, c, d] = [G(i - 1), G(i), G(i + 1), G(i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } o.push(p[p.length - 1]); return o; };
const even = (c, n) => { const s = [0]; for (let i = 1; i < c.length; i++) s.push(s[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const o = []; let j = 0; for (let i = 0; i < n; i++) { const t = (i + .5) / n * s[s.length - 1]; while (s[j + 1] < t) j++; const f = (t - s[j]) / (s[j + 1] - s[j] || 1), a = c[j], b = c[j + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; o.push([mix(a[0], b[0], f), mix(a[1], b[1], f), (b[0] - a[0]) / l, (b[1] - a[1]) / l]); } return o; };
const HALF = EDGE.map((e) => spline(e, 10)), wide = (y) => { let m = 0; for (const c of HALF) for (let i = 1; i < c.length; i++) { const a = c[i - 1], b = c[i]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) m = Math.max(m, mix(a[0], b[0], (y - a[1]) / (b[1] - a[1]))); } return m || (y > .3 && y < .7 ? .20 : 0); };
// 앞판의 결 하나가 지나가는 구간들: 테두리 안쪽이고 에프홀이 아닌 곳
const spans = (x) => { const o = []; let on = null; for (let i = 0; i <= 160; i++) { const y = i / 160, ax = Math.abs(x), fx = .088 + (y - .475) * -.16 + .012 * Math.sin((y - .475) * 26), hole = y > .385 && y < .565 && Math.abs(ax - fx) < .0135 + .012 * (Math.abs(y - .475) > .066 ? 1 : 0), k = ax < wide(y) - .008 && !hole; if (k && on === null) on = y; if (!k && on !== null) { if (y - on > .02) o.push([on, y]); on = null; } } if (on !== null) o.push([on, 1]); return o; };
export const SOUL = .55; // 활이 지나가는 높이
// d 1이면 자세히, .4면 성기게. key는 줄이 울릴 때의 이름
export function violin(L, key, d = 1, c = GOLD) {
  const n = (x) => Math.max(3, Math.round(x * d)), H = .062, arch = (x, y) => H + .055 * Math.cos(cl(x / .30, -1, 1) * PI / 2) * Math.sin(cl(y) * PI);
  const lit = (x) => .16 + .84 * Math.exp(-(((x + .10) / .11) ** 2)) + .30 * Math.exp(-(((x - .19) / .05) ** 2));
  for (const s of [-1, 1]) EDGE.forEach((_, e) => { const m = n([26, 17, 26][e]), E = even(HALF[e], m); E.forEach(([x, y, tx, ty], i) => { const l = (e === 1 ? .062 : .074) / Math.sqrt(d), up = s < 0 ? 1.25 : .8;
    T(L, [s * (x - tx * l), y - ty * l, H], [s * (x + tx * l), y + ty * l, H], up * .98, mixc(c, IVORY, .5), 3.4, .0090, key, .9);
    if (i % 2 === 0) T(L, [s * (x - tx * l), y - ty * l, -H], [s * (x + tx * l), y + ty * l, -H], up * .30, AMB, 3.2, .008, key, .2);
    const j = Math.min(m - 1, i + 1), q = E[j]; T(L, [s * x, y, H], [s * q[0], q[1], -H], .26 * up, AMB, -1.2, .015, key, .25); }); });
  const g = n(24); for (let i = 0; i < g; i++) { const x = ((i + .5) / g * 2 - 1) * .286; for (const [a, b] of spans(x)) T(L, [x, a, arch(x, a) - .02], [x, b, arch(x, b) - .02], .17 * lit(x), mixc(AMB, c, .45), -.3, .046 / d, key, .26); }
  // 줄감개집과 소용돌이, 지판, 줄걸이판, 줄받침
  for (let i = 0; i < n(7); i++) { const u = (i / Math.max(1, n(7) - 1) * 2 - 1); T(L, [u * .030, .60, .100], [u * .018, 1.36, .088], .30 + .3 * (1 - Math.abs(u)), AMB, 0, .010, key, .2); T(L, [u * .022, .06, .085], [u * .034, .33, .115], .5, AMB, .4, .010, key, .2); }
  const sp = n(20); for (let i = 0; i < sp; i++) { const u = i / sp, h = u * 3.4 * PI, r = mix(.052, .014, u), l = .026 * (1.2 - u * .6), y = 1.565 + r * Math.sin(h), z = .052 - r * Math.cos(h); for (const s of [-1, 1]) if (d > .6 || s > 0) T(L, [s * .020, y - Math.cos(h) * l, z - Math.sin(h) * l], [s * .020, y + Math.cos(h) * l, z + Math.sin(h) * l], .85, mixc(c, IVORY, .4), 1.2, .0075, key, .4); }
  for (let i = 0; i < n(12); i++) { const u = i / n(12) * .62, h = u * 3.4 * PI, r = mix(.052, .014, u), y = 1.565 + r * Math.sin(h), z = .052 - r * Math.cos(h); T(L, [-.021, y, z], [.021, y, z], .55, mixc(c, IVORY, .3), .3, .012, key, .4); }
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) T(L, [s * .019, 1.36, .055 + .03 * i], [s * .019, 1.54, .075 + .02 * i], .6, c, 0, .009, key, .3);
  if (d > .6) for (let i = 0; i < 4; i++) { const s = i % 2 ? 1 : -1, y = 1.40 + i * .033; T(L, [-s * .02, y, .07], [s * .098, y + .004, .07], .6, AMB, -1.5, .013); }
  for (let i = 0; i < n(5); i++) { const u = i / Math.max(1, n(5) - 1) * 2 - 1; T(L, [u * .058, .465, .09], [u * .046, .465, .152], .7, IVORY, .5, .010, key, .5); }
}
// 네 줄의 두 끝(줄받침 → 줄감개집). 실이 나가는 곳
export const string = (i) => { const u = (i - 1.5) / 1.5; return [[u * .034, .30, .128], [u * .040, .465, .152], [u * .015, 1.37, .096]]; };
export function strings(L, key) { for (let i = 0; i < 4; i++) { const [a, b, c] = string(i); T(L, a, b, .8, IVORY, 0, .0062, key, .6); T(L, b, c, 1.0, IVORY, 0, .0062, key, 1.6, i === 2 ? .016 : .004); } }
export function bow(L, key, d = 1) { const n = Math.max(3, Math.round(6 * d)); for (let i = 0; i < n; i++) { const u = i / (n - 1) - .5; T(L, [-.62, u * .010, 0], [.62, u * .010, 0], .42, IVORY, .3, .007, key, .5); } T(L, [-.66, 0, .058], [.66, 0, .034], .85, AMB, .4, .013, key, .5); T(L, [-.655, 0, .058], [-.62, 0, -.004], .9, AMB, 0, .014); T(L, [.66, 0, .034], [.62, 0, 0], .8, AMB, 0, .010); }

// ---- 오르간: 가운데 큰 통, 그 앞의 작은 통, 양옆의 발건반 관. 바닥이 0이에요
export const LOWS = [40, 45, 47, 48, 49, 50, 52, 53, 55, 57, 58, 60, 62, 64, 65, 67], HOOK = { r: [.80, 2.36, 1.25], l: [-.80, 1.46, 1.50], f: [0, .34, 1.70] };
export function organ(L, d = 1) {
  const n = (x, k = 4) => Math.max(k, Math.round(x * d)), feet = {};
  // 관 하나: 발은 뾰족하게 모이고, 입에서 빛나고, 몸은 실을 둘러 세워요
  const pipe = (key, x, y, z, r, hf, hb, c, m) => { const lx = -.62, tw = .30; for (let i = 0; i < m; i++) { const h = (i + .5) / m * 2 * PI, ca = Math.cos(h), sa = Math.sin(h), cb = Math.cos(h + tw), sb = Math.sin(h + tw), v = Math.max(0, (ca + cb) / 2 * lx + (sa + sb) / 2 * .78), b = (.07 + .62 * v ** 1.5 + 1.0 * v ** 9) * (sa < -.2 ? .35 : 1); T(L, [x + r * ca, y + hf + .10 * r / .16, z + r * sa], [x + r * cb, y + hf + hb, z + r * sb], b, mixc(c, IVORY, cl(v * .8)), -.45, .034 * r / .13 / Math.sqrt(d), key, .9 + 3.4 * v, 0); }
    T(L, [x, y - hf * 1.4, z - r], [x, y + hf + hb * 1.42, z - r], 0, mixc(c, AMB, .35), 3.4, r * 6.5, key, .55); T(L, [x, y + hf * .2, z + r], [x, y + hf + hb * 1.05, z + r], 0, IVORY, .6, r * 1.3, key, .5);
    const f = Math.max(3, Math.round(m * .5)); for (let i = 0; i < f; i++) { const h = (i + .5) / f * 2 * PI, v = Math.max(0, Math.cos(h) * lx + Math.sin(h) * .78); T(L, [x + r * .16 * Math.cos(h), y, z + r * .16 * Math.sin(h)], [x + r * Math.cos(h), y + hf, z + r * Math.sin(h)], .08 + .7 * v, c, .7, .020 * r / .13, key, .8 + 2 * v); }
    T(L, [x - r * .72, y + hf + .05 * r / .16, z + r * .78], [x + r * .72, y + hf + .05 * r / .16, z + r * .78], .55, IVORY, 1.2, .026 * r / .16, key, 4.5); feet[key] = [x, y, z]; };
  const crown = (f, x0, x1, z, m, b, l) => { for (let i = 0; i < m; i++) { const x = mix(x0, x1, (i + .5) / m), e = .01, dx = 2 * e, dy = f(x + e) - f(x - e), q = Math.hypot(dx, dy); T(L, [x - dx / q * l, f(x) - dy / q * l, z], [x + dx / q * l, f(x) + dy / q * l, z], b * (.7 + .5 * rnd(i, 3)), GOLD, 1.5, .015, 'case', .35); } };
  const post = (x, y0, y1, z, r, b) => { const m = n(12, 6); for (let i = 0; i < m; i++) { const h = i / m * 2 * PI, h2 = h + 2.3, v = Math.max(0, -Math.cos(h + 1.15) * .6 + Math.sin(h + 1.15) * .8); T(L, [x + r * Math.cos(h), y0, z + r * Math.sin(h)], [x + r * Math.cos(h2), y1, z + r * Math.sin(h2)], (.10 + .9 * v * v) * b, GOLD, -.5, .018, 'case', .25); } };
  // 큰 통: 가온 다보다 조금 아래부터. 낮은 관이 가운데에, 높은 관이 밖으로
  { const lo = 55, N = 28; for (let i = 0; i < N; i++) { const m = lo + i, s = i % 2 ? 1 : -1, k = Math.ceil(i / 2), r = .158 * 2 ** (-i / 34), x = s * (k === 0 ? 0 : .02 + .262 * k - .0032 * k * k), h = 2.75 * 2 ** (-i / 15); pipe('o' + m, x, 4.55 + .0050 * k * k, .10 - .003 * k * k, r, .36, h, GOLD, n(11, 6)); } }
  { const top = (x) => { const a = Math.abs(x); return 7.86 - 1.05 * a + .13 * a * a + .16 * Math.cos(a * 4.6); }; for (let k = 0; k < 3; k++) crown((x) => top(x) + .10 * k + .03 * k * k, -3.55 - .08 * k, 3.55 + .08 * k, .32 - .06 * k, n(40 - 8 * k), [.85, .5, .3][k], .30); crown((x) => 4.42 + .05 * Math.cos(x * 2.1), -3.7, 3.7, .35, n(44), .72, .32); crown((x) => 4.28 + .05 * Math.cos(x * 2.1), -3.7, 3.7, .40, n(30), .36, .34); }
  // 작은 통: 연주하는 사람 가까이
  { const lo = 55, N = 28; for (let i = 0; i < N; i++) { const m = lo + i, s = i % 2 ? -1 : 1, k = Math.ceil(i / 2), r = .082 * 2 ** (-i / 40), x = s * .128 * k, h = .92 * 2 ** (-i / 20); pipe('s' + m, x, 2.98 + .004 * k * k, 1.05 - .010 * k * k * .3, r, .17, h, GOLD, n(7, 5)); } const top = (x) => 4.22 - .30 * Math.abs(x) + .07 * Math.cos(x * 6); for (let k = 0; k < 2; k++) crown((x) => top(x) + .07 * k, -1.95, 1.95, 1.15, n(26), [.7, .36][k], .17); crown(() => 2.90, -2.0, 2.0, 1.18, n(24), .62, .22); }
  // 발건반 관: 양옆에 크게
  LOWS.forEach((m, i) => { const s = i % 2 ? 1 : -1, k = i >> 1, w = [0, -1, 1, -2, 2, -3, 3, -4][k], r = .205 * 2 ** (-k / 11), h = 5.3 * 2 ** (-k / 9.5); pipe('p' + m, s * (4.75 + w * .30), 1.35 + .02 * w * w, .55 - .05 * Math.abs(w), r, .52, h, GOLD, n(12, 7)); });
  for (const s of [-1, 1]) { const top = (x) => 7.62 - .42 * Math.abs(x - s * 4.75) ** 1.4 + .10 * Math.cos((x - s * 4.75) * 5); for (let k = 0; k < 2; k++) crown((x) => top(x) + .12 * k, s * 4.75 - 1.35, s * 4.75 + 1.35, .75, n(24), [.8, .4][k], .26); crown(() => 1.22, s * 4.75 - 1.45, s * 4.75 + 1.45, .8, n(22), .62, .28); post(s * 3.42, 0, 4.35, .45, .15, .8); post(s * 6.05, 0, 6.6, .35, .15, .55); }
  // 건반 둘과 발건반
  for (const [y, z, k, hw] of [[2.26, .86, 'r', 1.42], [1.36, 1.14, 'l', 1.42], [.20, 1.2, 'f', 1.75]]) { const m = n(k === 'f' ? 17 : 38, 9); for (let i = 0; i < m; i++) { const x = ((i + .5) / m * 2 - 1) * hw; T(L, [x, y, z - .30], [x, y - .03, z + .34], .34 * (1 - .35 * Math.abs(x / hw)), k === 'f' ? AMB : IVORY, 1.0, k === 'f' ? .036 : .020, 'key' + k, .5); } T(L, [-hw - .1, y - .06, z + .36], [hw + .1, y - .06, z + .36], .42, GOLD, .6, .022, 'key' + k, .8); }
  for (const s of [-1, 1]) post(s * 1.72, 0, 2.86, .95, .09, .55);
  for (let i = 0; i < n(26); i++) { const x = ((i + .5) / n(26) * 2 - 1) * 6.4; T(L, [x * .9, .0, 1.0], [x * 1.5, .0, 6.0], .13 * Math.exp(-((x / 4.2) ** 2)), AMB, -2.0, .07, 'case', .25); }
  // 모두가 함께 울릴 때만 켜지는 빛살: 넓고 옅은 실이 오르간 뒤 한 점에서 겹쳐 퍼져요
  const G = n(84, 40); for (let i = 0; i < G; i++) { const h = mix(-.36, PI + .36, (i + .5) / G) + .16 * (rnd(i, 9) - .5), a = 1.0 + rnd(i, 4) * .8, b = 8.4 + 3.6 * rnd(i, 6); T(L, [a * Math.cos(h) * 1.5, 4.5 + a * Math.sin(h) * .7, -1.4], [b * Math.cos(h) * 1.25, 4.5 + b * Math.sin(h) * .8, -1.6], 0, mixc(GOLD, AMB, rnd(i, 2)), 1.6, .62 + .6 * rnd(i, 8), 'glory', (.10 + .13 * rnd(i, 7)) * .36 * 84 / G); }
  return feet;
}
// ---- 악보 한 쪽(가로 1, 세로 1.3): 옅은 종이와 다섯 줄 여섯 단
export function page(L, d = 1) { const n = Math.max(5, Math.round(9 * d)); for (let i = 0; i < n; i++) { const x = (i + .5) / n - .5; T(L, [x, -.65, 0], [x, .65, 0], .085, PALE, 0, .34 * 9 / n); } for (const s of [-1, 1]) { T(L, [s * .5, -.67, 0], [s * .5, .67, 0], .5, IVORY, 0, .008); T(L, [-.52, s * .65, 0], [.52, s * .65, 0], .5, IVORY, 0, .008); } for (let r = 0; r < 6; r++) for (let j = 0; j < 5; j++) { const y = .50 - r * .20 - j * .024; T(L, [-.43, y, .01], [.43, y, .01], .55, IVORY, 0, .0055); } for (let r = 0; r < 6; r++) for (let i = 0; i < Math.round(9 * d); i++) { const x = -.36 + i * .74 / Math.round(9 * d), y = .50 - r * .20 - .024 * Math.floor(rnd(r * 13 + i, 5) * 5); T(L, [x, y, .012], [x, y + .062 * (rnd(i, r) > .5 ? 1 : -1), .012], .6, IVORY, -2, .007); T(L, [x - .009, y - .003, .013], [x + .009, y + .003, .013], 1.4, IVORY, 0, .017); } }
// ---- 사람: 비틀린 실 다발. 앞 장면 '춤추는 길'과 같은 방법이에요
export function person(L, key, d = 1, c = IVORY) { const n = Math.round(46 * d), tw = 2.35; for (let i = 0; i < n; i++) { const h = i / n * 2 * PI, nx = Math.cos(h) + Math.cos(h + tw), nz = Math.sin(h) + Math.sin(h + tw), l = Math.hypot(nx, nz) || 1, v = Math.max(0, (nx * -.62 + nz * .72) / l), b = .10 + .95 * v ** 1.6 + 1.1 * v ** 7; T(L, [.25 * Math.cos(h + tw), 1.50, .25 * Math.sin(h + tw)], [.42 * Math.cos(h), 0, .42 * Math.sin(h)], b, mixc(mixc(c, AMB, .35), mixc(c, IVORY, .5), cl(b)), -.55, .021, key, .4); } for (let i = 0; i < 7; i++) { const h = i / 7 * 2 * PI; T(L, [.055 * Math.cos(h), 1.52, .055 * Math.sin(h)], [.10 * Math.cos(h + 2.2), 1.86, .10 * Math.sin(h + 2.2)], .75, mixc(c, IVORY, .4), .6, .026, key, .4); } }
