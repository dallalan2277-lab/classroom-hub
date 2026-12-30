// 바이올린 식구들, 플루트, 하프시코드, 사람. 모두 곧은 실로만 지어요. 바이올린과 사람은 sil/lab/score/shapes.js(S8)에서, 하프시코드는 sil/js/scenes/theater.js에서 옮겨 다듬었어요.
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


// ---- 플루트: 길이 1의 가는 관. 비틀린 실을 둘러 세우고, 이음매와 구멍에서만 실이 모여 빛나요
export function flute(L, key, d = 1, c = IVORY) {
  const n = Math.max(12, Math.round(30 * d)), R = .021, seg = [[-.5, -.17], [-.17, .16], [.16, .5]]; for (const [a, b] of seg) for (let i = 0; i < n / 1.6; i++) { const h = i / (n / 1.6) * 2 * PI, t = h + .9, v = Math.max(0, Math.sin(h + .45) * .8 - Math.cos(h + .45) * .35); T(L, [a, R * Math.sin(h), R * Math.cos(h)], [b, R * Math.sin(t), R * Math.cos(t)], .16 + .95 * v ** 1.5, mixc(c, GOLD, .35), -.2, .0085, key, .8); }
  for (const x of [-.5, -.17, -.155, .16, .175, .5]) for (let i = 0; i < Math.round(10 * d); i++) { const h = i / Math.round(10 * d) * 2 * PI, l = .016; T(L, [x, R * 1.25 * Math.sin(h) - Math.cos(h) * l, R * 1.25 * Math.cos(h) + Math.sin(h) * l], [x, R * 1.25 * Math.sin(h) + Math.cos(h) * l, R * 1.25 * Math.cos(h) - Math.sin(h) * l], .8, IVORY, 1, .006, key, .6); }
  for (const x of [-.36, -.06, 0, .06, .22, .28, .34]) T(L, [x - .009, 0, R * 1.2], [x + .009, 0, R * 1.2], 1.5, IVORY, 0, x < -.3 ? .024 : .015, key, 1.5);
}

// ---- 하프시코드. 왼쪽이 건반, 먼 쪽이 낮은 줄. 바닥이 0이에요
export const CEM = { y: 1.30, wd: 1.95, len: (u) => 1.62 * (1.05 + 2.75 * (1 - u) ** 1.9 + .28 * (1 - u)) };
export const cem = (l, u, y = 0) => [-3.0 + l, CEM.y + y, -1.0 + u * CEM.wd];
// 뚜껑 위의 한 점: l 건반 쪽에서 잰 길이, v 경첩(먼 쪽)에서 잰 높이 0~1, a 열린 각도(1.06이면 활짝, 2.95면 덮임)
export const OPEN = 1.06, lidAt = (l, v, a = OPEN, o = [0, 0, 0]) => { o[0] = -3 + l; o[1] = CEM.y + .10 + v * CEM.wd * Math.sin(a) * 1.06; o[2] = -1.05 - v * CEM.wd * Math.cos(a) * mix(.5, 1, cl((a - 1.5) / 1.3)); return o; };
export const pitch = (m) => cl((m - 36) / 52); // 낮은 음 0, 높은 음 1. 줄의 자리(u)와 같아요
export function harpsichord(L, d = 1) {
  const n = (x, k = 4) => Math.max(k, Math.round(x * d)), { y: Y, wd, len } = CEM, each = (m, f) => { for (let i = 0; i < m; i++) f((i + .5) / m, i); };
  each(n(104), (u) => { L.push({ P: cem(.62, u, .02), Q: cem(len(u), u, .02), b: .62, c: IVORY, g: 0, w: .0085, k: null, a: 0, m: 0, u }); }); // 줄. u로 음을 찾아 밝혀요
  each(n(60), (u) => T(L, cem(.55, u, -.01), cem(len(u) + .03, u, -.01), .16, mixc(AMB, GOLD, .4), 0, .05, 'case', .10)); // 울림판의 옅은 빛
  const lid = (p, q, b, c, g, w, a, leaf) => { T(L, lidAt(...p), lidAt(...q), b, c, g, w, 'case', a); Object.assign(L[L.length - 1], { lid: [p, q], leaf }); }; // lid: 뚜껑이 열리고 닫힐 때 자리를 다시 셈할 실, leaf: 판화를 붙이면 숨는 실
  each(n(112), (v) => { const s = .5 + .5 * Math.cos((v - .55) * 5); lid([.10, v], [len(v) + .10, v], .05 + .23 * s * s + .05 * v, mixc(GOLD, EMBER, .45 - .2 * v), -.35, .024, .16, true); }); // 열린 뚜껑
  each(n(40), (v) => { const l = len(v) + .10, e = .02, dl = (len(v + e) - len(v - e)) / (2 * e), k = .30 / Math.hypot(dl, wd); lid([l - dl * k, v - k], [l + dl * k, v + k], .62, IVORY, 2.6, .010, .3); }); // 뚜껑 테두리
  each(n(84), (v) => { const l = len(v) + .06, x = cem(l, v)[0], z = cem(l, v)[2], e = .02, dl = (len(v + e) - len(v - e)) / (2 * e), li = Math.max(0, (wd * .35 + -dl * .12) / Math.hypot(dl, wd)); T(L, [x, Y - .50, z], [x, Y + .05, z], .10 + 1.5 * li ** 1.4, GOLD, -.2, .017, 'case', .22); }); // 휘어진 옆판
  each(n(30), (v) => { const x = -3 + v * len(1), z = -1 + wd; T(L, [x, Y - .50, z], [x, Y + .05, z], .34 - .12 * v, GOLD, -.2, .017, 'case', .2); }); // 곧은 옆판
  each(n(44), (v) => { const l = len(v), e = .02, dl = (len(v + e) - len(v - e)) / (2 * e), k = Math.hypot(dl, wd), r = .32, p = cem(l + .06, v, .06), t = [dl / k * r, 0, wd / k * r]; T(L, p.map((x, i) => x - t[i]), p.map((x, i) => x + t[i]), .72, IVORY, 2.6, .010, 'case', .3); }); // 테두리
  T(L, cem(-.05, 1, .06), cem(len(1) + .1, 1, .06), .8, IVORY, .3, .012, 'case', .3); T(L, cem(-.05, 1, -.5), cem(len(1) + .05, 1, -.5), .4, GOLD, 0, .012); T(L, cem(-.05, 0, .10), cem(len(0) + .1, 0, .10), .5, GOLD, 0, .012);
  each(n(42), (v) => T(L, cem(-.10, v, -.13), cem(.42, v, -.11), .62, IVORY, .3, .022, 'keys', .9)); for (const x of [-.12, .44]) T(L, cem(x, -.02, -.10), cem(x, 1.02, -.10), .5, GOLD, .4, .014, 'keys', .5); // 건반
  [[.35, .06], [.35, .94], [2.1, .90], [5.7, .06]].forEach(([l, u]) => each(n(12, 7), (v) => { const h = v * 2 * PI, r = .085, p = cem(l, u), s = Math.max(0, Math.sin(h + 1.15) * .85 - Math.cos(h + 1.15) * .4); T(L, [p[0] + r * Math.cos(h), Y - .50, p[2] + r * Math.sin(h)], [p[0] + r * Math.cos(h + 2.3), 0, p[2] + r * Math.sin(h + 2.3)], .10 + .9 * s, GOLD, -.3, .015); })); // 비틀린 다리
}

// ---- 사람: 비틀린 실 다발
export function person(L, key, d = 1, c = IVORY) { const n = Math.round(46 * d), tw = 2.35; for (let i = 0; i < n; i++) { const h = i / n * 2 * PI, nx = Math.cos(h) + Math.cos(h + tw), nz = Math.sin(h) + Math.sin(h + tw), l = Math.hypot(nx, nz) || 1, v = Math.max(0, (nx * -.62 + nz * .72) / l), b = .10 + .95 * v ** 1.6 + 1.1 * v ** 7; T(L, [.25 * Math.cos(h + tw), 1.50, .25 * Math.sin(h + tw)], [.42 * Math.cos(h), 0, .42 * Math.sin(h)], b, mixc(mixc(c, AMB, .35), mixc(c, IVORY, .5), cl(b)), -.55, .021, key, .4); } for (let i = 0; i < 7; i++) { const h = i / 7 * 2 * PI; T(L, [.055 * Math.cos(h), 1.52, .055 * Math.sin(h)], [.10 * Math.cos(h + 2.2), 1.86, .10 * Math.sin(h + 2.2)], .75, mixc(c, IVORY, .4), .6, .026, key, .4); } }
