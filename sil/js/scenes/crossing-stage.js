// '건너간 악보'의 모양: 바이올린 셋과 활, 함께 연주하던 다섯, 오르간 한 대, 그 사이를 잇는 다섯 줄 악보 띠, 끝에 서는 두 사람. 모두 곧은 실로만 지어요.
// 띠의 끝과 울리는 관이 매 장 달라져서, 실의 자리를 매 장 다시 적어요(weave). 적는 틀은 엔진의 것(실 하나에 수 열둘) 그대로예요. 움직이지 않는 뭉치는 자리를 한 번만 적고 밝기만 고쳐요.
import { F, GOLD, IVORY, PI, cl, mix, mixc, rnd, sm } from '../shape.js';
const AMB = [1, .56, .26], GAP = 280; // GAP: 한 가닥만 남을 때 보이는 실의 차례(shape.js의 line)
export const VC = [IVORY, [.42, .70, 1], [1, .40, .22]]; // 멜로디, 잔물결, 되풀이하는 음. 금빛은 끝에 나오는 '악보를 산 사람들'의 실에만 써요(2026-12-31 선생님: 잔물결이 금빛 실과 살짝 헷갈린다)
let held = null; export const hold = (v) => { held = v; }, tiny = () => held == null && port() && innerHeight < 620, port = () => (held == null ? innerWidth / innerHeight < .95 : held); // hold: 3D가 안 되는 기기에서는 받아 둔 그림의 쪽(가로, 세로)에 맞춰 붙들어요

// ---- 실의 수마다 뭉치를 줄이는 정도. 다 짜고 나면 그 수를 넘지 않아요(sil/test/s8_count.mjs가 세어요)
// v 바이올린 두 대, w 비올라, e 함께 연주하던 다섯: [촘촘함, 옆판 건너뛰기, 뒤판 건너뛰기]. O 큰 통의 관, S 작은 통, P 발건반 관: [몸, 발, 빛]. c 장식, k 건반, r 바닥, g 모두의 빛살
// er 다섯의 띠에 든 줄, note 띠 위의 음표, f2 모두가 울릴 때 한 번 더 펼치는 실, sec 음표가 띠를 건너는 시간(초)
const LESS = (N) => (N >= 2800 ? { v: [.74, 2, 2], w: [.60, 2, 2], e: [.24, 3, 9], O: [6, 3, 2], S: [4, 2, 2], P: [7, 3, 2], c: .74, k: .78, r: 18, g: 60, er: 5, note: 48, f2: 36, sec: 2.6 }
  : N >= 1700 ? { v: [.46, 3, 9], w: [.40, 3, 9], e: [.13, 4, 9], O: [4, 1, 1], S: [3, 1, 1], P: [5, 1, 1], c: .42, k: .5, r: 9, g: 34, er: 3, note: 36, f2: 18, sec: 2.2 }
  : { v: [.27, 4, 9], w: [.24, 4, 9], e: [.05, 9, 9], O: [2, 0, 1], S: [2, 0, 1], P: [3, 0, 1], c: .22, k: .28, r: 0, g: 18, er: 1, note: 22, f2: 0, sec: 1.4 });

// ---- 놓는 자리: p 자리, r [x, y, z축으로 돌린 각도], s 크기
const pose = (p, r = [0, 0, 0], s = 1) => ({ p, r, s });
const mat = ({ p, r, s }) => { const [cx, sx, cy, sy, cz, sz] = [Math.cos(r[0]), Math.sin(r[0]), Math.cos(r[1]), Math.sin(r[1]), Math.cos(r[2]), Math.sin(r[2])]; return [s * (cy * cz), s * (cz * sx * sy - cx * sz), s * (sx * sz + cx * cz * sy), s * (cy * sz), s * (cx * cz + sx * sy * sz), s * (cx * sy * sz - cz * sx), s * (-sy), s * (cy * sx), s * (cx * cy), ...p]; };
const put3 = (M, P) => [M[0] * P[0] + M[1] * P[1] + M[2] * P[2] + M[9], M[3] * P[0] + M[4] * P[1] + M[5] * P[2] + M[10], M[6] * P[0] + M[7] * P[1] + M[8] * P[2] + M[11]];
// 실 하나: P, Q 두 끝, b 밝기, c 색, g 빛 모임, w 굵기, k 울릴 때 밝아지는 이름, a 울릴 때 더할 밝기, m 떨림
const T = (L, P, Q, b, c, g = 0, w = .016, k = null, a = 0, m = 0) => L.push({ P, Q, b, c, g, w, k, a, m });

// ---- 바이올린: 몸통 길이를 1로 봐요. y는 아래에서 위로, z는 앞판 쪽
const EDGE = [[[0, 0], [.10, .004], [.20, .045], [.268, .125], [.292, .215], [.278, .30], [.240, .362], [.215, .388]], [[.232, .402], [.190, .418], [.163, .47], [.156, .53], [.163, .585], [.184, .628], [.208, .642]], [[.192, .660], [.212, .705], [.234, .78], [.228, .865], [.190, .935], [.125, .98], [.05, .998], [0, 1]]];
const spline = (p, n) => { const G = (i) => p[Math.max(0, Math.min(p.length - 1, i))], o = []; for (let i = 0; i < p.length - 1; i++) { const [a, b, c, d] = [G(i - 1), G(i), G(i + 1), G(i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } o.push(p[p.length - 1]); return o; };
const even = (c, n) => { const s = [0]; for (let i = 1; i < c.length; i++) s.push(s[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const o = []; let j = 0; for (let i = 0; i < n; i++) { const t = (i + .5) / n * s[s.length - 1]; while (s[j + 1] < t) j++; const f = (t - s[j]) / (s[j + 1] - s[j] || 1), a = c[j], b = c[j + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; o.push([mix(a[0], b[0], f), mix(a[1], b[1], f), (b[0] - a[0]) / l, (b[1] - a[1]) / l]); } return o; };
const HALF = EDGE.map((e) => spline(e, 10)), wide = (y) => { let m = 0; for (const c of HALF) for (let i = 1; i < c.length; i++) { const a = c[i - 1], b = c[i]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) m = Math.max(m, mix(a[0], b[0], (y - a[1]) / (b[1] - a[1]))); } return m || (y > .3 && y < .7 ? .20 : 0); };
// 앞판의 결 하나가 지나가는 구간들: 테두리 안쪽이고 에프홀이 아닌 곳
const spans = (x) => { const o = []; let on = null; for (let i = 0; i <= 160; i++) { const y = i / 160, ax = Math.abs(x), fx = .088 + (y - .475) * -.16 + .012 * Math.sin((y - .475) * 26), hole = y > .385 && y < .565 && Math.abs(ax - fx) < .0135 + .012 * (Math.abs(y - .475) > .066 ? 1 : 0), k = ax < wide(y) - .008 && !hole; if (k && on === null) on = y; if (!k && on !== null) { if (y - on > .02) o.push([on, y]); on = null; } } if (on !== null) o.push([on, 1]); return o; };
const SOUL = .55; // 활이 지나가는 높이
function violin(L, key, [d, rib, back], c = GOLD) {
  const n = (x, k = 3) => Math.max(k, Math.round(x * d)), few = d < .2, H = .062, arch = (x, y) => H + .055 * Math.cos(cl(x / .30, -1, 1) * PI / 2) * Math.sin(cl(y) * PI), fat = Math.min(2.2, Math.max(1, Math.sqrt(.62 / d)));
  const lit = (x) => .16 + .84 * Math.exp(-(((x + .10) / .11) ** 2)) + .30 * Math.exp(-(((x - .19) / .05) ** 2));
  for (const s of [-1, 1]) EDGE.forEach((_, e) => { const m = n([26, 17, 26][e], e === 1 ? 2 : 3), E = even(HALF[e], m); E.forEach(([x, y, tx, ty], i) => { const l = Math.min(.15, (e === 1 ? .062 : .074) / Math.sqrt(d)), up = s < 0 ? 1.25 : .8;
    T(L, [s * (x - tx * l), y - ty * l, H], [s * (x + tx * l), y + ty * l, H], up * .98, mixc(c, IVORY, .5), 3.4, .0090 * fat, key, .9);
    if (back < 9 && i % back === 0) T(L, [s * (x - tx * l), y - ty * l, -H], [s * (x + tx * l), y + ty * l, -H], up * .30, AMB, 3.2, .008, key, .2);
    if (rib < 9 && i % rib === 0) { const q = E[Math.min(m - 1, i + 1)]; T(L, [s * x, y, H], [s * q[0], q[1], -H], .26 * up * Math.sqrt(rib), AMB, -1.2, .015 * Math.sqrt(rib), key, .25); } }); });
  const g = n(24, few ? 4 : 5); for (let i = 0; i < g; i++) { const x = ((i + .5) / g * 2 - 1) * .286; for (const [a, b] of few ? [[.5 - .5 * Math.sqrt(1 - (x / .30) ** 2), .5 + .5 * Math.sqrt(1 - (x / .30) ** 2)]] : spans(x)) T(L, [x, a, arch(x, a) - .02], [x, b, arch(x, b) - .02], .17 * lit(x), mixc(AMB, c, .45), -.3, Math.min(.12, .046 / d), key, .26); }
  // 지판과 줄걸이판, 소용돌이, 줄감개, 줄받침
  const nk = n(7, few ? 1 : 2); for (let i = 0; i < nk; i++) { const u = nk > 1 ? i / (nk - 1) * 2 - 1 : 0; T(L, [u * .030, .60, .100], [u * .018, 1.36, .088], .30 + .3 * (1 - Math.abs(u)), AMB, 0, .010 * Math.min(4, 7 / nk) ** .7, key, .2); if (!few) T(L, [u * .022, .06, .085], [u * .034, .33, .115], .5, AMB, .4, .010 * Math.min(3, 7 / nk) ** .7, key, .2); }
  const sp = n(20, few ? 4 : 6); for (let i = 0; i < sp; i++) { const u = i / sp, h = u * 3.4 * PI, r = mix(.052, .014, u), l = .026 * (1.2 - u * .6), y = 1.565 + r * Math.sin(h), z = .052 - r * Math.cos(h); for (const s of [-1, 1]) if (d > .6 || s > 0) T(L, [s * .020, y - Math.cos(h) * l, z - Math.sin(h) * l], [s * .020, y + Math.cos(h) * l, z + Math.sin(h) * l], .85, mixc(c, IVORY, .4), 1.2, .0075 * fat, key, .4); }
  if (!few) for (let i = 0; i < n(12); i++) { const u = i / n(12) * .62, h = u * 3.4 * PI, r = mix(.052, .014, u), y = 1.565 + r * Math.sin(h), z = .052 - r * Math.cos(h); T(L, [-.021, y, z], [.021, y, z], .55, mixc(c, IVORY, .3), .3, .012, key, .4); }
  for (const s of few ? [1] : [-1, 1]) for (let i = 0; i < (d > .5 ? 2 : 1); i++) T(L, [s * .019, 1.36, .055 + .03 * i], [s * .019, 1.54, .075 + .02 * i], .6, c, 0, .009 * fat, key, .3);
  if (d > .4) for (let i = 0; i < 4; i++) { const s = i % 2 ? 1 : -1, y = 1.40 + i * .033; T(L, [-s * .02, y, .07], [s * .098, y + .004, .07], .6, AMB, -1.5, .013); }
  const br = few ? 1 : n(5, 2); for (let i = 0; i < br; i++) { const u = br > 1 ? i / (br - 1) * 2 - 1 : 0; T(L, [u * .058 - (br < 2 ? .05 : 0), .465, .09 + (br < 2 ? .06 : 0)], [u * .046 + (br < 2 ? .05 : 0), .465, .152], .7, IVORY, .5, .010, key, .5); }
}
// 네 줄의 두 끝(줄받침 → 줄감개집). 실이 나가는 곳
const string = (i) => { const u = (i - 1.5) / 1.5; return [[u * .034, .30, .128], [u * .040, .465, .152], [u * .015, 1.37, .096]]; };
const strings = (L, key, m = 4) => { for (let i = 0; i < m; i++) { const [a, b, c] = string(m < 4 ? i * 2 + .5 : i); if (m > 3) T(L, a, b, .8, IVORY, 0, .0062, key, .6); T(L, b, c, 1.0, IVORY, 0, .0062 * (m < 4 ? 1.7 : 1), key, 1.6, i === 2 || m < 4 ? .016 : .004); } };
const bow = (L, key, n) => { for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) - .5 : 0; T(L, [-.62, u * .010, 0], [.62, u * .010, 0], .42, IVORY, .3, .007 * Math.sqrt(6 / n), key, .5); } T(L, [-.66, 0, .058], [.66, 0, .034], .85, AMB, .4, .013, key, .5); T(L, [-.655, 0, .058], [-.62, 0, -.004], .9, AMB, 0, .014); T(L, [.66, 0, .034], [.62, 0, 0], .8, AMB, 0, .010); };

// ---- 오르간: 가운데 큰 통, 그 앞의 작은 통, 양옆의 발건반 관. 바닥이 0이에요. 어느 한 오르간을 옮긴 것이 아니라 새로 지은 모양이에요
const LOWS = [40, 45, 47, 48, 49, 50, 52, 53, 55, 57, 58, 60, 62, 64, 65, 67], HOOK = { r: [.80, 2.36, 1.25], l: [-.80, 1.46, 1.50], f: [0, .34, 1.70] };
function organ(L, D) {
  const feet = {}, few = D.c < .3, n = (x, k = 4) => Math.max(k, Math.round(x * D.c)), fat = Math.min(1.7, Math.sqrt(.74 / D.c));
  // 관 하나: 발은 뾰족하게 모이고, 입에서 빛나고, 몸은 실을 둘러 세워요. 뒤로 돌아간 실은 거의 안 보여서 앞쪽 반만 세워요
  const pipe = (key, x, y, z, r, hf, hb, c, [m, f, g], full) => { const lx = -.62, tw = .30, thick = .034 * r / .13 * (full / m) ** .85; for (let i = 0; i < m; i++) { const h = (-.03 + 1.06 * (i + .5) / m) * PI - tw / 2, ca = Math.cos(h), sa = Math.sin(h), cb = Math.cos(h + tw), sb = Math.sin(h + tw), v = Math.max(0, (ca + cb) / 2 * lx + (sa + sb) / 2 * .78), b = .07 + .62 * v ** 1.5 + 1.0 * v ** 9; T(L, [x + r * ca, y + (f ? hf + .10 * r / .16 : hf * .35), z + r * sa], [x + r * cb, y + hf + hb, z + r * sb], b * (m < full ? .9 : 1), mixc(c, IVORY, cl(v * .8)), -.45, thick, key, .9 + 3.4 * v); }
    T(L, [x, y - hf * 1.4, z - r], [x, y + hf + hb * 1.42, z - r], 0, mixc(c, AMB, .35), 3.4, r * 6.5, key, .55); if (g > 1) T(L, [x, y + hf * .2, z + r], [x, y + hf + hb * 1.05, z + r], 0, IVORY, .6, r * 1.3, key, .5);
    for (let i = 0; i < f; i++) { const h = (i + .5) / f * PI, v = Math.max(0, Math.cos(h) * lx + Math.sin(h) * .78); T(L, [x + r * .16 * Math.cos(h), y, z + r * .16 * Math.sin(h)], [x + r * Math.cos(h), y + hf, z + r * Math.sin(h)], .08 + .7 * v, c, .7, .020 * r / .13 * (3 / f) ** .8, key, .8 + 2 * v); }
    T(L, [x - r * .72, y + hf + .05 * r / .16, z + r * .78], [x + r * .72, y + hf + .05 * r / .16, z + r * .78], .55, IVORY, 1.2, .026 * r / .16, key, 4.5); feet[key] = [x, y, z]; };
  const crown = (f, x0, x1, z, m, b, l) => { for (let i = 0; i < m; i++) { const x = mix(x0, x1, (i + .5) / m), e = .01, dx = 2 * e, dy = f(x + e) - f(x - e), q = Math.hypot(dx, dy); l = Math.max(l, (x1 - x0) / m * .9); T(L, [x - dx / q * l, f(x) - dy / q * l, z], [x + dx / q * l, f(x) + dy / q * l, z], b * (.7 + .5 * rnd(i, 3)), GOLD, 1.5, .015 * fat, 'case', .35); } };
  const post = (x, y0, y1, z, r, b) => { const m = n(12, few ? 3 : 5); for (let i = 0; i < m; i++) { const h = i / m * 2 * PI + .4, h2 = h + 2.3, v = Math.max(0, -Math.cos(h + 1.15) * .6 + Math.sin(h + 1.15) * .8); T(L, [x + r * Math.cos(h), y0, z + r * Math.sin(h)], [x + r * Math.cos(h2), y1, z + r * Math.sin(h2)], (.10 + .9 * v * v) * b, GOLD, -.5, .018 * fat, 'case', .25); } };
  // 큰 통: 가온 다보다 조금 아래부터. 낮은 관이 가운데에, 높은 관이 밖으로
  for (let i = 0; i < 28; i++) { const s = i % 2 ? 1 : -1, k = Math.ceil(i / 2), r = .158 * 2 ** (-i / 34), x = s * (k === 0 ? 0 : .02 + .262 * k - .0032 * k * k), h = 2.75 * 2 ** (-i / 15); pipe('o' + (55 + i), x, 4.55 + .0050 * k * k, .10 - .003 * k * k, r, .36, h, GOLD, D.O, 6); }
  { const top = (x) => { const a = Math.abs(x); return 7.86 - 1.05 * a + .13 * a * a + .16 * Math.cos(a * 4.6); }; for (let k = 0; k < (few ? 1 : 3); k++) crown((x) => top(x) + .10 * k + .03 * k * k, -3.55 - .08 * k, 3.55 + .08 * k, .32 - .06 * k, n(40 - 8 * k, 8), [.85, .5, .3][k], .30); crown((x) => 4.42 + .05 * Math.cos(x * 2.1), -3.7, 3.7, .35, n(44), .72, .32); if (!few) crown((x) => 4.28 + .05 * Math.cos(x * 2.1), -3.7, 3.7, .40, n(30), .36, .34); }
  // 작은 통: 연주하는 사람 가까이
  for (let i = 0; i < 28; i++) { const s = i % 2 ? -1 : 1, k = Math.ceil(i / 2), r = .082 * 2 ** (-i / 40), x = s * .128 * k, h = .92 * 2 ** (-i / 20); pipe('s' + (55 + i), x, 2.98 + .004 * k * k, 1.05 - .010 * k * k * .3, r, .17, h, GOLD, D.S, 4); }
  { const top = (x) => 4.22 - .30 * Math.abs(x) + .07 * Math.cos(x * 6); for (let k = 0; k < (few ? 1 : 2); k++) crown((x) => top(x) + .07 * k, -1.95, 1.95, 1.15, n(26), [.7, .36][k], .17); crown(() => 2.90, -2.0, 2.0, 1.18, n(24), .62, .22); }
  // 발건반 관: 양옆에 크게
  LOWS.forEach((m, i) => { const s = i % 2 ? 1 : -1, k = i >> 1, w = [0, -1, 1, -2, 2, -3, 3, -4][k], r = .205 * 2 ** (-k / 11), h = 5.3 * 2 ** (-k / 9.5); pipe('p' + m, s * (4.75 + w * .30), 1.35 + .02 * w * w, .55 - .05 * Math.abs(w), r, .52, h, GOLD, D.P, 7); });
  for (const s of [-1, 1]) { const top = (x) => 7.62 - .42 * Math.abs(x - s * 4.75) ** 1.4 + .10 * Math.cos((x - s * 4.75) * 5); for (let k = 0; k < (few ? 1 : 2); k++) crown((x) => top(x) + .12 * k, s * 4.75 - 1.35, s * 4.75 + 1.35, .75, n(24), [.8, .4][k], .26); crown(() => 1.22, s * 4.75 - 1.45, s * 4.75 + 1.45, .8, n(22), .62, .28); post(s * 3.42, 0, 4.35, .45, .15, .8); if (!few) post(s * 6.05, 0, 6.6, .35, .15, .55); }
  // 건반 둘과 발건반
  for (const [y, z, k, hw] of [[2.26, .86, 'r', 1.42], [1.36, 1.14, 'l', 1.42], [.20, 1.2, 'f', 1.75]]) { const m = Math.max(k === 'f' ? 7 : 9, Math.round((k === 'f' ? 17 : 38) * D.k)); for (let i = 0; i < m; i++) { const x = ((i + .5) / m * 2 - 1) * hw; T(L, [x, y, z - .30], [x, y - .03, z + .34], .34 * (1 - .35 * Math.abs(x / hw)), k === 'f' ? AMB : IVORY, 1.0, (k === 'f' ? .036 : .020) * Math.min(2.4, (k === 'f' ? 17 : 38) / m) ** .8, 'key' + k, .5); } T(L, [-hw - .1, y - .06, z + .36], [hw + .1, y - .06, z + .36], .42, GOLD, .6, .022, 'key' + k, .8); }
  for (const s of [-1, 1]) if (!few) post(s * 1.72, 0, 2.86, .95, .09, .55);
  for (let i = 0; i < D.r; i++) { const x = ((i + .5) / D.r * 2 - 1) * 6.4; T(L, [x * .9, .0, 1.0], [x * 1.5, .0, 6.0], .13 * Math.exp(-((x / 4.2) ** 2)), AMB, -2.0, .07 * 26 / D.r, 'case', .25); }
  // 모두가 함께 울릴 때만 켜지는 빛살: 넓고 옅은 실이 오르간 뒤 한 점에서 겹쳐 퍼져요
  const G = D.g; for (let i = 0; i < G; i++) { const h = mix(-.36, PI + .36, (i + .5) / G) + .16 * (rnd(i, 9) - .5), a = 1.0 + rnd(i, 4) * .8, b = 8.4 + 3.6 * rnd(i, 6); T(L, [a * Math.cos(h) * 1.5, 4.5 + a * Math.sin(h) * .7, -1.4], [b * Math.cos(h) * 1.25, 4.5 + b * Math.sin(h) * .8, -1.6], 0, mixc(GOLD, AMB, rnd(i, 2)), 1.6, (.62 + .6 * rnd(i, 8)) * Math.min(1.5, 84 / G) ** .5, 'glory', (.10 + .13 * rnd(i, 7)) * .36 * (84 / G) ** .7); }
  return feet;
}
// ---- 사람: 비틀린 실 다발. '춤추는 길'과 같은 방법이에요
function person(c = IVORY) { const L = [], n = 46, tw = 2.35; for (let i = 0; i < n; i++) { const h = i / n * 2 * PI, nx = Math.cos(h) + Math.cos(h + tw), nz = Math.sin(h) + Math.sin(h + tw), l = Math.hypot(nx, nz) || 1, v = Math.max(0, (nx * -.62 + nz * .72) / l), b = .10 + .95 * v ** 1.6 + 1.1 * v ** 7; T(L, [.25 * Math.cos(h + tw), 1.50, .25 * Math.sin(h + tw)], [.42 * Math.cos(h), 0, .42 * Math.sin(h)], b, mixc(mixc(c, AMB, .35), mixc(c, IVORY, .5), cl(b)), -.55, .021); } for (let i = 0; i < 7; i++) { const h = i / 7 * 2 * PI; T(L, [.055 * Math.cos(h), 1.52, .055 * Math.sin(h)], [.10 * Math.cos(h + 2.2), 1.86, .10 * Math.sin(h + 2.2)], .75, mixc(c, IVORY, .4), .6, .026); } return L; }

// ---- 자리. 가로 화면에서는 왼쪽에 바이올린들, 오른쪽에 오르간. 세로 화면에서는 위와 아래
const VI = [[-9.0, 6.75, .6, -1.30, 2.6], [-9.0, 4.95, 1.6, -1.38, 2.6], [-9.1, 3.1, 1.0, -1.44, 2.85]], VP = [[-3.1, 12.3, .5, 3.28, 2.2], [0, 12.8, 1.0, 3.14, 2.2], [3.1, 12.4, .5, 3.0, 2.4]];
const TU = [[-6.9, 8.9, -4, -2.25], [-5.5, 9.4, -4.4, -2.35], [-4.0, 9.7, -4.6, -2.45], [-2.4, 9.8, -4.6, -2.6], [-.8, 9.7, -4.4, -2.75]], TP = [[-5.0, 13.6, -3, 3.4], [-1.9, 14.0, -4, 3.2], [.2, 14.3, -5, 3.1], [2.0, 14.0, -4, 3.0], [5.0, 13.5, -3, 2.9]];
const place = (P) => { const o = { org: P ? pose([0, 0, 0], [0, 0, 0], .80) : pose([4.55, 0, 0], [0, -.12, 0], .86) }; (P ? VP : VI).forEach((v, i) => { o['v' + i] = pose(v.slice(0, 3), [0, 0, v[3]], v[4]); }); (P ? TP : TU).forEach((v, i) => { o['e' + i] = pose(v.slice(0, 3), [0, 0, v[3]], P ? 1.7 : 1.9); }); for (const k in o) o[k].M = mat(o[k]); return o; };
const SPOT = [place(false), place(true)], here = () => SPOT[port() ? 1 : 0], from = (id, P) => put3(here()[id].M, P);
export const hook = (k) => from('org', HOOK[k]), heart = () => from('org', [0, 3.4, 1.9]); // 오른손·왼손·발의 자리, 모두의 실이 모이는 자리
export const nut = (i) => from('v' + i, string(2)[2]); // 줄이 악기를 떠나는 자리
export const rest = (i) => { const a = from('v' + i, [0, 1, .1]), b = nut(i), l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), k = (port() ? 1.5 : 1.7) / l; return b.map((v, j) => v + (v - a[j]) * k); }; // 풀린 실의 끝이 쉬는 자리
export const joint = () => (port() ? [0, 8.1, 2.2] : [-2.6, 5.3, 2.6]), knotAt = (u) => { const d = port() ? [0, -1.5, .3] : [2.0, 0, .3]; return joint().map((v, i) => v + d[i] * u); }, allAt = (u) => { const b = heart(); return joint().map((v, i) => mix(v, b[i], u)); };
const side = (id, k) => { const a = from(id, [0, 0, 0]), b = from(id, [k, 0, 0]); return [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; };
// 세 가닥: 어느 음을(v) 어느 악기가(i) 맡았는지. BACH는 바흐가 건 자리
export const LINE = [{ v: 'up', i: 1, n: '멜로디', s: '멜로디' }, { v: 'in', i: 0, n: '잔물결', s: '잔물결' }, { v: 'pd', i: 2, n: '되풀이하는 음', s: '되풀이' }], BACH = ['r', 'l', 'f'];
const FIVE = [IVORY, AMB, IVORY, AMB, IVORY], PRE = { r: 'o', l: 's', f: 'p' };
// 끝의 두 사람과 그 사이의 악보
export const PAIR = () => { const d = port() ? 1.62 : 2.9; return { viv: [-d, 0, 0], man: [d, 0, 0], mid: [0, 1.2, .1], buy: port() ? [2.2, -2.6, 1] : [2.0, -2.7, 1], A: [-d + .22, 1.2, .1], B: [d - .22, 1.2, .1] }; };

// ---- 지금 무대의 모습. want에 적은 것만 처음과 달라요
//   mode trio 세 가닥을 한 손에, hang 하나씩 옮겨 걸기, all 모두의 실까지
//   u 세 가닥을 당긴 만큼, e 모두의 실을 당긴 만큼, h 가닥마다 걸린 자리, p 가닥마다 지금 끝의 자리, un 걸린 자리에서 관까지 펼쳐진 만큼, ff 모두의 실이 관까지 펼쳐진 만큼
//   dim 뭉치마다의 밝기, aim 가려는 밝기, act 이름마다의 빛, trail 띠 위의 음표, live 악보가 울리는 중, t 시계
export const state = (want = {}) => { const o = { mode: 'trio', u: 0, e: 0, h: [null, null, null], un: [0, 0, 0], ff: 0, live: 0, lit: [], t: 0, ...want }; o.h = [...o.h]; o.un = [...o.un]; o.dim = { v0: .5, v1: .5, v2: .5, e: 0, org: .16, ...want.dim }; return { ...o, p: want.p || LINE.map((l, i) => (o.h[i] ? hook(o.h[i]) : rest(l.i))), aim: { ...o.dim }, act: null, trail: want.trail || [], bow: [0, 1, 2].map((i) => ({ x: [.3, -.2, .1][i], d: 1, k: '' })) }; };

const cache = {};
export const stageOf = (N) => cache[N] || (cache[N] = new Stage(N));
export class Stage {
  constructor(N) {
    this.N = N; const D = this.D = LESS(N); this.key = {}; this.names = 0; this.G = {}; this.r = []; const few = D.v[0] < .4, g = (id, f) => { const L = []; f(L); this.G[id] = { at: this.r.length, n: L.length, M: null }; for (const o of L) { o.k = o.k === null ? -1 : this.name(o.k); this.r.push(o); } };
    for (let i = 0; i < 3; i++) g('v' + i, (L) => { violin(L, 'v' + i, i < 2 ? D.v : D.w, i < 2 ? GOLD : mixc(GOLD, AMB, .6)); strings(L, 's' + i, few ? 2 : 4); }); for (let i = 0; i < 3; i++) g('b' + i, (L) => bow(L, 's' + i, few ? 2 : D.v[0] < .6 ? 3 : 5));
    for (let i = 0; i < 5; i++) g('e' + i, (L) => { violin(L, 'tu', D.e, AMB); strings(L, 'tu', D.e[0] < .2 ? 2 : 4); }); g('org', (L) => { this.feet = organ(L, D); });
    this.pipes = Object.keys(this.feet).map((k) => ({ k: k[0], i: this.name(k), P: this.feet[k] })); this.still = this.r.length;
    // 매 장 다시 놓는 실: 세 띠 15, 다섯의 띠, 음표, 펼친 실
    const Z = this.Z = {}; let z = this.still; for (const [k, n] of [['rib', 15], ['er', 5 * D.er], ['fan', this.pipes.length], ['f2', D.f2], ['note', D.note]]) { Z[k] = z; z += n; } this.size = z; this.over = z - N;
    // 차례: GAP마다의 자리는 한 가닥만 남을 때 보이는 실이에요. 거기에 멜로디의 띠를 두어, 처음 당긴 실이 악보가 되고 그 악보가 마지막 한 가닥이 돼요
    const id = this.id = new Uint16Array(z), M = this.M = Math.ceil(N / GAP), first = [2, 1, 3, 0, 4, 7, 6, 8, 5, 9].slice(0, M), mine = new Set(first.map((j) => Z.rib + j)); first.forEach((j, n) => { id[Z.rib + j] = n * GAP; }); let k = 0; for (let i = 0; i < z; i++) { if (mine.has(i)) continue; while (k % GAP === 0 && k / GAP < M) k++; id[i] = k++; } this.top = k;
    this.O = new Float32Array(N * F); this.E = new Float32Array(N * 2); for (let i = 0; i < N; i++) this.bare(this.O, this.E, i); this.end();
  }
  name(k) { return k in this.key ? this.key[k] : (this.key[k] = this.names++); }
  bare(O, E, k) { const e = k * F; O.fill(0, e, e + F); O[e + 1] = 4; O[e + 3] = 3; O[e + 5] = 1; O[e + 8] = 1; O[e + 9] = .93; O[e + 10] = .8; E[k * 2] = 0; E[k * 2 + 1] = .016; }
  put(k, P, Q, b, c, g = 0, w = .016, m = 0, O = this.O, E = this.E) { const e = k * F, x = (Q[0] - P[0]) / 2, y = (Q[1] - P[1]) / 2, z = (Q[2] - P[2]) / 2, h = Math.sqrt(x * x + y * y + z * z) || 1e-4; O[e] = P[0] + x; O[e + 1] = P[1] + y; O[e + 2] = P[2] + z; O[e + 3] = h; O[e + 4] = x / h; O[e + 5] = y / h; O[e + 6] = z / h; O[e + 7] = b < .006 ? 0 : b; O[e + 8] = c[0]; O[e + 9] = c[1]; O[e + 10] = c[2]; O[e + 11] = g; E[k * 2] = m; E[k * 2 + 1] = w; }
  // 뭉치 하나를 M의 자리에. 자리가 그대로면 밝기만 고쳐요
  bunch(name, M, s, dim, on, act) {
    const G = this.G[name], { r, id, O, E } = this; if (G.M !== M) { G.M = M; for (let i = G.at; i < G.at + G.n; i++) { const o = r[i]; this.put(id[i], put3(M, o.P), put3(M, o.Q), 1, o.c, o.g, o.w * s); } }
    for (let i = G.at; i < G.at + G.n; i++) { const o = r[i], k = id[i], A = o.k < 0 ? 0 : act[o.k], b = (o.b * dim + o.a * A) * on; O[k * F + 7] = b < .006 ? 0 : b; E[k * 2] = o.m * A * s; }
  }
  // 다섯 줄 악보 띠: A에서 B까지. ua, ub는 두 끝에서 줄을 벌리는 방향(다르면 띠가 비틀려요). n: 띠 위를 가는 음표 [[지난 몫, 줄 자리, 밝기]...]
  ribbon(z, lines, A, B, ua, ub, { b = .5, c = IVORY, w = .009, m = 0, s = 1, n = null } = {}, O, E) {
    const at = (f, j) => [0, 1, 2].map((i) => mix(A[i] + ua[i] * j, B[i] + ub[i] * j, f)); for (let l = 0; l < lines; l++) { const j = lines > 1 ? (l / (lines - 1) - .5) * 4 : 0; this.put(this.id[z + l], at(0, j), at(1, j), b, c, 0, w * Math.sqrt(5 / lines), m * (j === 0 ? 1 : .5), O, E); }
    if (n) for (const [f, j, v] of n) { if (f < 0 || f > 1 || this.pen >= this.D.note) continue; const l = .055 * s / Math.max(.4, Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2])), k = Math.sin(cl(Math.min(f, 1 - f) * 14) * 1.571); this.put(this.id[this.Z.note + this.pen++], at(f - l, j - .12), at(f + l, j + .12), 2.6 * v * k, mixc(c, IVORY, .45), .4, .085 * s, 0, O, E); }
  }
  spare(O, E) { for (let i = this.pen; i < this.D.note; i++) { const k = this.id[this.Z.note + i]; O[k * F + 7] = 0; E[k * 2] = 0; } }
  // 걸린 자리에서 관의 발까지 펼쳐지는 가는 실. 울리는 관으로 가는 실이 밝아져요
  fan(k, H, u, c, act, on = 1, z = this.Z.fan, step = 1) { const M = here().org.M, pre = PRE[k]; this.pipes.forEach((p, i) => { if (p.k !== pre || i % step) return; const Q = put3(M, p.P), a = act[p.i], o = this.id[z + (step > 1 ? i / step : i)]; this.put(o, H, H.map((v, j) => mix(v, Q[j], u)), (.20 + 2.2 * a) * on * Math.min(1, u * 8), mixc(c, IVORY, a * .3), -.25, .017 + .022 * a, .02 * a); }); }
  shut(z, n) { for (let i = 0; i < n; i++) { const k = this.id[z + i]; this.O[k * F + 7] = 0; this.E[k * 2] = 0; } }

  // ---- 무대 위의 실을 모두 적어요
  weave(s) {
    const { D, Z } = this, Pl = here(), P = port(), many = s.mode === 'all'; if (!s.act || s.act.length !== this.names) this.light(s); const { act, dim } = s; this.pen = 0;
    for (let i = 0; i < 3; i++) { const v = Pl['v' + i], d = dim['v' + i], x = s.bow[i].x, c = put3(v.M, [x * .42, SOUL - .03, .160]); this.bunch('v' + i, v.M, v.s, d, 1, act); this.bunch('b' + i, mat(pose(c, [v.r[0], v.r[1], v.r[2] + .06 * Math.sin(x * 2)], v.s)), v.s, mix(.25, 1, d), sm(.28, .5, d), act); }
    for (let i = 0; i < 5; i++) { const v = Pl['e' + i]; this.bunch('e' + i, v.M, v.s, dim.e, many ? 1 : 0, act); } this.bunch('org', Pl.org.M, Pl.org.s, dim.org, 1, act);
    const wide = P ? [.07, 0, 0] : [0, .07, 0], K = s.mode === 'trio' ? s.K || knotAt(s.u) : null; LINE.forEach((l, i) => {
      const A = nut(l.i), ua = side('v' + l.i, .017), z = Z.rib + i * 5, n = s.trail[i], c = VC[i]; if (K) return this.ribbon(z, 5, A, K, ua, P ? [.05, 0, 0] : [0, .05, 0], { c, b: .55, n, s: 1.5, m: s.live ? .02 : 0 });
      const at = many ? BACH[i] : s.h[i]; this.ribbon(z, 5, A, many ? hook(at) : s.p[i], ua, wide, { c, b: many ? .5 : at ? .62 : .5, n: at ? n : null, s: 1.5, m: at ? .012 : 0 }); });
    this.shut(Z.fan, this.pipes.length); if (!K) LINE.forEach((l, i) => { const at = many ? BACH[i] : s.h[i]; if (at && (many || s.un[i] > .02)) this.fan(at, hook(at), many ? 1 : s.un[i], VC[i], act); });
    if (many) { const J = s.K || allAt(s.e); for (let i = 0; i < 5; i++) this.ribbon(Z.er + i * D.er, D.er, from('e' + i, [0, 1.37, .09]), J, side('e' + i, .014), P ? [.03, 0, 0] : [0, .03, 0], { c: FIVE[i], b: .55 * cl(dim.e / .4), w: .012, m: s.live ? .02 : 0 }); if (D.f2) { if (s.ff > .01) for (const k of ['r', 'l', 'f']) this.fan(k, J, s.ff, AMB, act, .8, Z.f2, Math.round(this.pipes.length / D.f2)); else this.shut(Z.f2, D.f2); } } else { this.shut(Z.er, 5 * D.er); this.shut(Z.f2, D.f2); }
    this.spare(this.O, this.E);
  }
  // 이름마다의 빛: 울리는 동안 1, 멈추면 천천히 꺼져요. want { 이름: 빛 }
  light(s, want = null, dt = 0) { if (!s.act || s.act.length !== this.names) { s.act = new Float32Array(this.names); for (const k of s.lit) s.act[this.key[k]] = 1; } if (!want) return 0; const { act, key } = { act: s.act, key: this.key }, w = this.want || (this.want = new Float32Array(this.names)); w.fill(0); for (const k in want) if (k in key) w[key[k]] = want[k]; let mv = 0; for (let i = 0; i < act.length; i++) { const v = act[i], d = (w[i] - v) * (1 - Math.exp(-dt * (w[i] > v ? 26 : 5))); if (d) { act[i] = w[i] || v + d > .002 ? v + d : 0; mv = Math.max(mv, Math.abs(d)); } } return mv; }

  // ---- 끝: 바이올린들의 실은 비발디에게, 오르간의 실은 바흐에게 모이고, 멜로디의 띠가 두 사람 사이의 악보가 돼요. 남는 실은 두 사람에게 겹치며 어두워져요
  end() { const { N, id, G, Z } = this, body = person(), n = body.length; this.X = new Float32Array(N * F); this.XE = new Float32Array(N * 2); this.who = new Int16Array(N).fill(-1); this.lamp = new Uint8Array(N);
    const share = (a, b, who) => { const S = []; for (let i = a; i < b; i++) S.push(id[i]); S.sort((x, y) => x - y); S.forEach((k, i) => { this.who[k] = who * n + (i % n); }); for (let i = 0; i < n; i++) this.lamp[S[Math.floor((i + .5) * S.length / n)]] = 1, this.who[S[Math.floor((i + .5) * S.length / n)]] = who * n + i; };
    share(G.v0.at, G.org.at, 0); share(G.org.at, this.still, 1); this.body = body; }
  fin(s) {
    const { X, XE, N, Z, id } = this, p = PAIR(), n = this.body.length, V = [p.viv, p.man]; this.pen = 0; if (this.stood !== p.viv[0]) { this.stood = p.viv[0]; for (let k = 0; k < N; k++) { const w = this.who[k]; if (w < 0) { this.bare(X, XE, k); X[k * F + 1] = 1.2; X[k * F + 3] = 1; continue; } const o = this.body[w % n], a = V[Math.floor(w / n)]; this.put(k, o.P.map((v, i) => v + a[i]), o.Q.map((v, i) => v + a[i]), this.lamp[k] ? o.b : 0, o.c, o.g, o.w, 0, X, XE); } }
    const L = [0, 1, .5, 0, 2, 1.5, 1, -.5, 0], note = L.map((j, i) => [(s.t * .07 + i / 9) % 1, j, .8]), o = { b: .75, n: note, s: .55 }; this.ribbon(Z.rib, 5, p.A, p.B, [0, .05, 0], [0, .05, 0], o, X, XE); for (let i = 5; i < 15; i++) this.put(id[Z.rib + i], p.A, p.B, 0, IVORY, 0, .009, 0, X, XE); this.spare(X, XE);
  }
}
