// 모양들: 실 한 가닥 = 두 끝점 + 밝기 + 색 + 빛 모임. 휜 것은 하나도 없고, 곧은 실이 모인 자리만 휘어 보여요.
import { cl, mix, ez, sm, N3, X3 } from './gl.js'; import { F } from './weave.js';
const rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }, PI = Math.PI, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const L = N3([-.55, .60, .58]), WARM = [1, .80, .56], IVORY = [1, .90, .74], GOLD = [1, .74, .40], CANDLE = [1, .80, .50], RED = [.92, .085, .05], COOL = [.62, .74, 1];
const mixc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
class Bag { constructor() { this.a = []; this.tag = []; this.w = []; } get n() { return this.a.length / F; } // 두 끝, 밝기, 색, 빛 모임(+: 가운데로 모임, -: 첫 끝에 모임)
  t(P, Q, b, col = WARM, g = 0, tag = 0, w = 0) { const x = (Q[0] - P[0]) / 2, y = (Q[1] - P[1]) / 2, z = (Q[2] - P[2]) / 2, h = Math.hypot(x, y, z) || 1e-4; this.a.push(P[0] + x, P[1] + y, P[2] + z, h, x / h, y / h, z / h, b, col[0], col[1], col[2], g); this.tag.push(tag); this.w.push(w); }
  // 꼭 N가닥으로: 모자라면 있는 실에 살짝 겹쳐 두고, 남으면 고르게 덜어요
  fit(N) { const n = this.n, o = new Float32Array(N * F), tag = new Uint8Array(N), wd = new Float32Array(N); for (let i = 0; i < N; i++) { const s = n >= N ? Math.floor((i + .5) * n / N) : i < n ? i : Math.floor(rnd(i, 3) * n), k = s * F; for (let c = 0; c < F; c++) o[i * F + c] = this.a[k + c]; if (n > N) o[i * F + 7] *= Math.min(1.6, n / N); else if (i >= n) o[i * F + 7] *= .35; tag[i] = this.tag[s]; wd[i] = this.w[s]; } o.tag = tag; o.w = wd; return o; } }
export const MID = (f, i) => [f[i * F], f[i * F + 1], f[i * F + 2]];

// 0. 한 가닥: 모든 실이 한 줄에 겹쳐 있어요. 보이는 것은 그 가운데 몇 가닥뿐
export function line(N) { const o = new Float32Array(N * F), d = N3([.17, 1, 0]); for (let i = 0; i < N; i++) { const k = i * F, on = i % 280 === 0; o[k] = on ? .006 * (rnd(i, 5) - .5) : 0; o[k + 1] = 0; o[k + 2] = .006 * (rnd(i, 6) - .5); o[k + 3] = 5.4; o[k + 4] = d[0]; o[k + 5] = d[1]; o[k + 6] = d[2]; o[k + 7] = on ? .75 : 0; o[k + 8] = 1; o[k + 9] = .93; o[k + 10] = .80; o[k + 11] = 0; } return o; }

// 1·2. 진주: 둥근 것에 스치듯 닿는 실들. k=0이면 매끈한 구슬, 1이면 고르지 않은 진주
const PR = 1.72, lump = (d, k) => PR * (1 + k * (-.10 + .24 * Math.exp((d[0] * .64 + d[1] * .70 + d[2] * .32 - 1) * 4.2) + .34 * Math.exp((-d[0] * .36 - d[1] * .90 + d[2] * .25 - 1) * 4.6) - .26 * Math.exp((d[0] * .84 - d[1] * .22 + d[2] * .50 - 1) * 5) - .14 * Math.exp((-d[0] * .90 + d[1] * .16 + d[2] * .40 - 1) * 6)));
export function pearl(N, k) {
  const B = new Bag(), C = [0, .05, 0], S = (th, ph) => { const r = Math.cos(ph), d = [r * Math.cos(th), Math.sin(ph), r * Math.sin(th)], R = lump(d, k); return [d[0] * R, d[1] * R, d[2] * R]; }, V = [0, 0, 1], H = N3([L[0], L[1], L[2] + 1]), M = N - 90;
  for (let i = 0; i < M; i++) { const y = 1 - 2 * ((i + .5) / M), th = i * 2.399963, ph = Math.asin(y), e = .01, P = S(th, ph), a = S(th + e, ph), b = S(th, ph + e), t1 = N3([a[0] - P[0], a[1] - P[1], a[2] - P[2]]), t2 = [b[0] - P[0], b[1] - P[1], b[2] - P[2]]; let n = N3(X3(t2, t1)); if (dot(n, P) < 0) n = n.map((v) => -v); const u = N3(X3(n, N3([.34, .90, .28]))), w = X3(n, u), f = (i & 1 ? 1 : -1) * (.12 + .75 * rnd(i, 4)) + .25 * Math.sin(y * 2.6), t = u.map((v, c) => v * Math.cos(f) + w[c] * Math.sin(f));
    const nl = dot(n, L), nv = n[2], front = sm(-.22, .30, nv), hf = (.62 + .30 * rnd(i, 2)) * (.45 + .55 * cl(nv * 1.4)), dif = sm(-.38, 1, nl), sp = Math.max(0, dot(n, H)) ** 46, soft = Math.max(0, dot(n, H)) ** 7, rim = (1 - Math.max(0, nv)) ** 3, back = Math.max(0, -(n[0] * L[0] + n[1] * L[1]) - .25) ** 1.5;
    // 진주층: 보는 각도에 따라 장밋빛과 푸른빛이 얇게 돌아요
    const ir = nv * 3.1 + n[1] * .9 + n[0] * .5, nac = [1, .925 + .050 * Math.cos(ir * 2.1), .86 + .11 * Math.cos(ir * 2.1 + 2.2)]; let c = mixc(nac, [.70, .80, 1], .55 * back + .25 * rim); c = mixc(c, IVORY, soft * .7);
    const br = (sm(-.02, .9, nv) * (.030 + .26 * dif ** 1.7 + .34 * soft * dif + 3.4 * sp) + sm(0, .25, nv) * .16 * back * rim * 4) * 0 + .80 + .40 * rnd(i, 9); B.t(P.map((v, q) => C[q] + v - t[q] * hf), P.map((v, q) => C[q] + v + t[q] * hf), br, c, 3.2, 0); }
  for (let i = 0; i < 90; i++) { const y = 1 - 2 * (i + .5) / 90, th = i * 2.399963, r = Math.sqrt(1 - y * y), d = [r * Math.cos(th), y, r * Math.sin(th)], R = lump(d, k) + .02, u = N3(X3(d, [.3, .9, .3])), q = X3(d, u), f = .5 + i, t = u.map((v, c) => v * Math.cos(f) + q[c] * Math.sin(f)); B.t(d.map((v, c) => C[c] + v * R - t[c] * 11), d.map((v, c) => C[c] + v * R + t[c] * 11), i % 3 ? 0 : .10, WARM, 5, 1); }
  return B.fit(N);
}

// 3·4. 벽: 로마 산 카를로 성당 정면을 간추린 모양. k=0이면 반듯하고, 1이면 아래층은 오목·볼록·오목, 위층은 세 칸이 모두 오목해요
const LOW = (x) => .98 * Math.cos(x * PI / 3.85) * (1 - .15 * sm(4, 6, Math.abs(x))), UPP = (x) => .52 * -Math.cos(x * PI / 1.92) + .10;
export function wall(N, k) {
  const B = new Bag(), q = N / 2800, G = -4.35, C1 = -.55, C2 = 3.0, low = (x) => LOW(x) * k, upp = (x) => UPP(x) * k, X = 5.9;
  const lit = (n, pw = 2.2) => Math.max(0, dot(n, L)) ** pw, nr = (f, x) => N3([-(f(x + .04) - f(x - .04)) / .08, .10, 1]);
  // 빛: 왼쪽 위에서 들어와 처마 아래에 고여요. 어두운 실은 호박빛, 밝은 실은 상앗빛
  const AMB = [1, .56, .26], tone = (b) => mixc(AMB, IVORY, cl(.12 + b * 1.25)), pool = (x) => mix(.42 + .58 * Math.exp(-(((x + 2.2) / 4.6) ** 2)), .30 + .85 * Math.exp(-(((x + 1.6) / 4.4) ** 2)), k), gain = mix(.52, 1.35, k);
  const arch = (u, w, y0, h) => { const v = Math.abs(u) / w; return v >= 1 ? null : y0 + h + w * Math.sqrt(1 - v * v); };
  // 벽: 넓고 옅은 실이 겹쳐 고운 빛의 막이 되고, 가닥마다 밝기가 조금씩 달라 실의 결이 남아요. 처마 쪽 끝이 가장 밝아요
  const sheet = (n, y0, y1, f0, f1, ar, b, top) => { for (let i = 0; i < n; i++) { const x = ((i + .5) / n - .5) * 2 * X, W = .062 / q, a = (.78 + .36 * rnd(i, 23)) * b * gain * pool(x); let ya = y0; const T = (P, Q, v, g) => { const c = tone(v * 1.4); if (top) B.t(Q, P, v, c, g, 0, W); else B.t(P, Q, v, c, g, 0, W); };
    for (const [cx, w, h, yb] of ar) { const t = arch(x - cx, w, yb, h); if (t === null) continue; ya = t; if (yb > y0 + .01) { const s = (yb - y0) / (y1 - y0); T([x, y0, f0(x)], [x, yb, mix(f0(x), f1(x), s)], a * (.03 + 1.5 * lit(nr(f0, x), 2.6)) * (top ? .32 : 1), -.5); } }
    const s = (ya - y0) / (y1 - y0), n1 = nr((v) => mix(f0(v), f1(v), .5), x); T([x, ya, mix(f0(x), f1(x), s)], [x, y1, f1(x)], a * (.03 + 1.5 * lit(n1, 2.6)), top ? -1.25 : -.95); } };
  sheet(Math.round(500 * q), G, C1 - .30, low, low, [[0, .92, 1.75, G], [-3.82, .50, 1.05, G + .75], [3.82, .50, 1.05, G + .75]], 1.25, true); sheet(Math.round(440 * q), C1 + .42, C2, low, upp, [[0, .74, 1.05, C1 + .85], [-3.82, .46, .95, C1 + .95], [3.82, .46, .95, C1 + .95]], 1.35, false);
  // 기둥: 곧게 선 실 다발. 벽이 물결칠 때 함께 비틀려 허리가 잘록해지고, 모인 허리에서 빛이 나요
  const col = (cx, y0, y1, r, f, n, top) => { const z = f(cx) + .60, tw = mix(.0, 2.42 * Math.sign(cx), k), r1 = r * mix(.74, 1.08, k), g = mix(.6, 1, k) * (.45 + .55 * pool(cx)); for (let i = 0; i < n; i++) { const h = i / n * 2 * PI, a = [Math.cos(h), Math.sin(h)], b = [Math.cos(h + tw), Math.sin(h + tw)], m = N3([a[0] + b[0], 0, a[1] + b[1]]), v = lit(m, 1.7), e = (.05 + 1.25 * v + 1.9 * v ** 7) * (.30 + .70 * sm(-.5, .35, m[2])) * g * mix(1.55, 2.5, k), P = [cx + r1 * a[0], y0, z + r1 * a[1]], Q = [cx + r1 * b[0], y1, z + r1 * b[1]]; if (top) B.t(Q, P, e, tone(e), -.8, 2, .030 / q); else B.t(P, Q, e, tone(e), -.5, 2, .028 / q); } };
  for (const x of [-5.55, -1.98, 1.98, 5.55]) { col(x, G + .08, C1 - .42, .54, low, Math.round(92 * q), true); col(x, C1 + .55, C2 - .12, .46, upp, Math.round(80 * q), false); }
  // 처마: 물결의 둘레를 스치는 긴 실. 휠 때 곧은 실의 끝이 물결 밖으로 뻗어 나가요
  for (const [y, f] of [[C1, low], [C2 + .28, upp]]) for (const [dy, dz, w, m] of [[-.36, .66, .40, 56], [-.10, .86, .24, 56], [.16, 1.06, .62, 72], [.38, 1.26, .95, 84]]) { const n = Math.round(m * q); for (let i = 0; i < n; i++) { const c = ((i + .5) / n - .5) * 2 * (X + .15), r = Math.min(f === upp ? mix(1.2, 1.12, k) : mix(1.5, 1.75, k), .30 + .45 * k + (X + .5 - Math.abs(c))), sl = (f(c + .05) - f(c - .05)) / .1, z = f(c) + dz, e = (rnd(i, 7 + dy) - .5) * (.08 + .05 * k), v = w * 2.1 * (.10 + 1.05 * lit(N3([-sl, .4 + dy, 1]), 1.5)) * (.4 + .6 * pool(c)) * mix(.75, 1.6, k); B.t([c - r, y + dy + e, z - sl * r], [c + r, y + dy - e, z + sl * r], v, tone(v), 1.8, 3, mix(.020, .030, k)); } }
  // 꼭대기: 난간과 타원 메달리온
  { const n = Math.round(110 * q); for (let i = 0; i < n; i++) { const x = ((i + .5) / n - .5) * 2 * (X - .1); if (Math.abs(x) < 1.35) continue; const v = (.10 + .5 * lit(nr(upp, x))) * pool(x); B.t([x, C2 + .72, upp(x) + .9], [x, C2 + 1.22, upp(x) + .9], v, tone(v), -2.2, 4, .02); } const cy = C2 + 1.62; for (const [rx, ry, b, m] of [[1.02, 1.36, .75, 86], [.80, 1.12, .42, 60]]) { const c = Math.round(m * q); for (let i = 0; i < c; i++) { const a = i / c * 2 * PI, x = rx * Math.cos(a), y = ry * Math.sin(a), t = N3([-rx * Math.sin(a), ry * Math.cos(a), 0]), l = .46 + .16 * k, v = b * mix(.7, 1.1, k) * (.22 + 1.1 * Math.max(0, Math.cos(a) * L[0] + Math.sin(a) * L[1] + .35)); B.t([x - t[0] * l, cy + y - t[1] * l, 1.0 + .35 * k], [x + t[0] * l, cy + y + t[1] * l, 1.0 + .35 * k], v, tone(v), 1.6, 4, .020); } } }
  { const n = Math.round(40 * q); for (let i = 0; i < n; i++) { const c = ((i + .5) / n - .5) * 12.6; B.t([c - 1.5, G - .06, low(c) * .8 + 1.2], [c + 1.5, G - .06, low(c) * .8 + 1.2], .07 * pool(c), AMB, 2, 5, .03); } }
  return B.fit(N);
}

// 5·6. 빛줄기와 그림: 그림 속 빛이 들어오는 기울기 그대로 놓인 실들. 그림은 이 실 위에만 맺혀요
export const PIC = [0, 0, 8.2, 8.2], RAY = N3([-.968, -.258, 0]), PER = [.258, -.968, 0];
// k=0: 높은 창으로 들어온 빛 한 줄기. 아홉에 하나는 남아서 창틀이 돼요. k=1: 그림이 맺히는 빛살
export function rays(N, k) {
  const o = new Float32Array(N * F), wd = o.w = new Float32Array(N), cx = 3.15, cy = 3.05; for (let i = 0; i < N; i++) {
    const r = (i + .5) / N, s1 = (r - .5) * 10.4, s0 = PER[0] * cx + PER[1] * cy + (r - .5) * 2.1 + (rnd(i, 1) - .5) * .12, s = mix(s0, s1, k), z = (rnd(i, 2) - .5) * .10, x0 = PIC[0] - PIC[2] / 2, t1 = (x0 - PER[0] * s) / RAY[0], a = mix((cx + .40 - .8 * rnd(i, 4) - PER[0] * s) / RAY[0], -15, k), b = t1 + .02 - (1 - k) * 4.2 * rnd(i, 3) ** 1.3, big = rnd(i, 8), m = (a + b) / 2, q = i * F;
    o[q] = PER[0] * s + RAY[0] * m; o[q + 1] = PER[1] * s + RAY[1] * m; o[q + 2] = z; o[q + 3] = (b - a) / 2; o[q + 4] = RAY[0]; o[q + 5] = RAY[1]; o[q + 6] = 0; o[q + 7] = mix(.080 * Math.exp(-(((r - .5) * 3.0) ** 2)), .055 + .55 * big ** 4, k) * 2800 / N; o[q + 8] = 1; o[q + 9] = .82; o[q + 10] = .56; o[q + 11] = (k - 1) * 1.9;
    if (k < .5 && i % 9 === 4) { const j = Math.floor(i / 9), M = Math.floor(N / 9), v = j / M, S = (u, y) => [cx + .06 + u * .44, cy + y + u * .16, u * .5]; let P, Q, e = .5; const H = .55, W2 = 1; if (v < .5) { const a2 = v / .5 * PI, c = Math.cos(a2), n = Math.sin(a2); P = S(c + n * .30, H + n * .62 - c * .19); Q = S(c - n * .30, H + n * .62 + c * .19); e = .55; } else if (v < .74) { const u = [-1, 0, 1][j % 3]; P = S(u, u ? H + .05 : H + .62); Q = S(u, -1.0); e = .5; } else { const y = [-1.0, -.42, .16, .62][j % 4]; P = S(-1.05, y); Q = S(1.05, y); e = j % 4 ? .35 : .6; }
      const d = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]], l = Math.hypot(...d); for (let c = 0; c < 3; c++) { o[q + c] = (P[c] + Q[c]) / 2; o[q + 4 + c] = d[c] / l; } o[q + 3] = l / 2; o[q + 7] = e * .30 * 2800 / N; o[q + 9] = .90; o[q + 10] = .74; o[q + 11] = .6; wd[i] = .018; }
  } return o; }

// 7·8. 극장: 말굽꼴 객석, 천장, 무대. open=1이면 막이 걷히고, 막을 이루던 실이 쳄발로의 줄이 돼요
export const SEAT = [1.35, -4.0, -5.4], CEM = [-.2, -2.25, -15.2];
export function house(N, open) {
  const B = new Bag(), q = N / 2800, Zs = -13.2, U = (u) => { const a = u * 1.98; return [7.9 * Math.sin(a), -5.2 + 8.2 * Math.cos(a)]; }, Y = [-2.55, -.35, 1.85, 4.05, 6.25];
  const side = (n, f) => { for (let i = 0; i < n; i++) { const s = i & 1 ? 1 : -1, v = (Math.floor(i / 2) + .5) / Math.ceil(n / 2); f(s, mix(.36, 1, v), i, v); } };
  // 층마다의 난간: 말굽 곡선을 스치는 실
  Y.forEach((y, l) => { for (const [dy, b, m] of [[0, .42, 74], [.30, .17, 44], [.62, .30, 56]]) side(Math.round(m * q), (s, u, i, v) => { const p = U(s * u), a = U(s * (u + .012)), t = N3([a[0] - p[0], 0, a[1] - p[1]]), r = mix(1.9, .9, v); B.t([p[0] - t[0] * r, y + dy, p[1] - t[2] * r], [p[0] + t[0] * r, y + dy, p[1] + t[2] * r], b * 1.75 * (.42 + .58 * v), dy === .30 ? mixc(RED, GOLD, .25) : GOLD, 2.2, 1, .020); }); });
  // 칸막이 기둥과 촛불
  Y.forEach((y, l) => { const K = 13; for (let k = 0; k < K; k++) for (const s of [-1, 1]) { const u = mix(.40, .985, (k + .5) / K), p = U(s * u), y1 = l < 4 ? Y[l + 1] : 8.1; for (let j = 0; j < Math.max(2, Math.round(5 * q)); j++) { const e = (j - 2) * .055, c = U(s * (u + e * .10)); B.t([c[0], y + .62, c[1]], [c[0], y1, c[1]], .27, GOLD, -.9, 2, .018); } const m = U(s * (u + .022)), i0 = .93; B.t([m[0] * i0, y + .55, m[1] * i0 - .3], [m[0] * i0, y + 1.35, m[1] * i0 - .3], 5, CANDLE, 7, 2, .034); } });
  // 천장: 가운데로 모이는 빛살과 타원 둘레
  { const n = Math.round(150 * q); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, p = [7.8 * Math.cos(a), -4.6 + 8.6 * Math.sin(a)], c = [1.5 * Math.cos(a + .55), -5 + 1.5 * Math.sin(a + .55)]; B.t([c[0], 9.3, c[1]], [p[0], 8.35, p[1]], .16, GOLD, -2.2, 3); } for (const [r, m, b] of [[1.02, 80, .22], [.62, 56, .14]]) for (let i = 0; i < m * q; i++) { const a = i / (m * q) * 2 * PI, p = [7.8 * r * Math.cos(a), -4.6 + 8.6 * r * Math.sin(a)], t = N3([-7.8 * Math.sin(a), 0, 8.6 * Math.cos(a)]), l = 1.9 * r; B.t([p[0] - t[0] * l, 8.35 + (1 - r) * .9, p[1] - t[2] * l], [p[0] + t[0] * l, 8.35 + (1 - r) * .9, p[1] + t[2] * l], b, GOLD, 2.4, 3); } }
  // 무대 틀: 비틀린 기둥 둘, 물결치는 윗틀
  for (const s of [-1, 1]) for (const [dx, r, n] of [[5.75, .46, 64], [6.75, .30, 40]]) for (let i = 0; i < n * q; i++) { const h = i / (n * q) * 2 * PI, tw = 2.2 * s, a = [Math.cos(h), Math.sin(h)], b = [Math.cos(h + tw), Math.sin(h + tw)], m = N3([a[0] + b[0], 0, a[1] + b[1]]), v = Math.max(0, m[0] * -s * .55 + m[2] * .8) ** 2; B.t([s * dx + r * a[0], -3.5, Zs + .5 + r * a[1]], [s * dx + r * b[0], 5.15, Zs + .5 + r * b[1]], .05 + .85 * v, mixc(GOLD, IVORY, .45), 0, 4); }
  for (const [y, h, b, m, c] of [[5.25, .50, .46, 76, IVORY], [5.65, .62, .30, 60, GOLD], [6.35, .72, .40, 60, GOLD]]) for (let i = 0; i < m * q; i++) { const x = ((i + .5) / (m * q) - .5) * 14.4, f = (v) => y + h * Math.cos(v * PI / 7.2) * .5 + .16 * Math.cos(v * PI / 1.8), sl = (f(x + .05) - f(x - .05)) / .1, r = 1.0; B.t([x - r, f(x) - sl * r, Zs + .7], [x + r, f(x) + sl * r, Zs + .7], b, c, 2.4, 4); }
  for (let i = 0; i < 30 * q; i++) { const x = ((i + .5) / (30 * q) - .5) * 11.4; B.t([x - 1.4, -3.5, Zs + 1.1], [x + 1.4, -3.5, Zs + 1.1], .30, CANDLE, 2.4, 4); } for (let i = 0; i < 17; i++) { const x = (i / 16 - .5) * 10; B.t([x, -3.55, Zs + 1.3], [x, -2.75, Zs + 1.3], 1.9, CANDLE, 14, 4); }
  // 객석 의자: 등받이가 악기처럼 살이 선 의자들
  const chair = (cx, z, b, col, w = .92, n = 9) => { for (let i = 0; i < n; i++) { const v = i / (n - 1) * 2 - 1, x = cx + v * w / 2, top = SEAT[1] + 1.22 + .20 * Math.cos(v * PI / 2); B.t([cx + v * w * .42, SEAT[1] - .5, z + .04], [x, top, z], b * (i === 0 || i === n - 1 ? 1.5 : 1), col, 0, 6); } for (const o of [0, -.16]) for (let i = 0; i < 7; i++) { const v = i / 6 * 1.7 - .85, x = cx + v * w / 2, y = SEAT[1] + 1.22 + o + .20 * Math.cos(v * PI / 2), sl = -.20 * PI / w * Math.sin(v * PI / 2), r = .15; B.t([x - r, y - sl * r, z], [x + r, y + sl * r, z], b * (o ? .7 : 1.3), col, 1.6, 6); } for (let i = 0; i < 7; i++) { const v = i / 6 * 2 - 1; B.t([cx + v * w * .43, SEAT[1] + .12, z + .06], [cx + v * w * .52, SEAT[1] + .06, z + .95], b * .8, mixc(col, RED, .5), 0, 6); } };
  for (let r = 0; r < 3; r++) { const z = SEAT[2] - r * 2.3, m = 5; for (let i = -m; i <= m; i++) { const cx = SEAT[0] + i * 1.32 + (r & 1 ? .66 : 0); if (Math.abs(cx) > 6.2 || (!r && !i)) continue; chair(cx, z, .17 - .03 * r, mixc(GOLD, RED, .35)); } } chair(SEAT[0], SEAT[2], 1.1, CANDLE, .92, 13);
  // 막: 붉은 실 760가닥. 걷히면 절반은 양옆으로 묶이고, 절반은 무대로 내려가 쳄발로가 돼요
  const M = Math.round(760 * q), cem = harpsichord(Math.floor(M / 2)); for (let i = 0; i < M; i++) { const v = (i + .5) / M, x = (v - .5) * 10.7, fold = Math.cos(x * 5.2) * .16 + Math.cos(x * 2.3 + 1) * .10, nx = Math.sin(x * 5.2) * .83 + Math.sin(x * 2.3 + 1) * .23, li = Math.max(0, dot(N3([nx, .1, 1]), N3([-.6, .1, .8]))), z = Zs - .2 + fold;
    if (!open) { B.t([x, 5.45, z], [x * 1.005, -3.45, z + .05], .05 + .62 * li ** 2, RED, -.35, 8); continue; }
    if (i & 1) { const c = cem[Math.min(cem.length - 1, i >> 1)]; B.t(c[0], c[1], c[2], c[3], c[4], 9); continue; }
    const s = x < 0 ? -1 : 1, e = Math.abs(x) / 5.35, a = i % 4 === 0; if (a) { B.t([x, 5.45, z], [s * (4.75 + .28 * e), .1 - .5 * (1 - e), Zs + .15 + fold * .3], .10 + .75 * li ** 1.6, RED, 0, 8); } else B.t([s * (4.78 + .22 * e), -.2, Zs + .15], [s * (3.95 + 1.35 * e), -3.45, Zs + .1 + fold * .6], .12 + .75 * li ** 1.6, RED, 0, 8); }
  return B.fit(N);
}
// 쳄발로: 뚜껑, 옆판, 울림판, 건반까지 모두 곧은 실. 가장 밝은 것은 진짜 줄이에요
function harpsichord(n) {
  const T = [], [X0, Y0, Z0] = [CEM[0] - 3.0, CEM[1], CEM[2]], S = 1.62, wd = 1.15 * S, len = (u) => S * (1.05 + 2.75 * (1 - u) ** 1.9 + .28 * (1 - u)), P = (l, u, y = 0) => [X0 + l, Y0 + y, Z0 + u * wd], add = (a, b, br, c = GOLD, g = 0) => T.push([a, b, br, c, g]);
  const W = [[.24, (v) => add(P(.62, v, .02), P(len(v), v, .02), .95, IVORY, .3)], // 줄
    [.25, (v) => { const a = 1.02, l = len(v), y = (1 - v) * 0 + v * wd * Math.sin(a) * 1.05, z = -v * wd * Math.cos(a) * .55; add([X0 + .1, Y0 + .1 + y, Z0 - .05 + z], [X0 + l + .1, Y0 + .1 + y, Z0 - .05 + z], .16 + .26 * v, mixc(GOLD, RED, .30), 0); }], // 열린 뚜껑
    [.20, (v) => { const p = P(len(v) + .06, v); add([p[0], Y0 - .46, p[2]], [p[0], Y0 + .05, p[2]], .55, GOLD, 0); }], // 휘어진 옆판
    [.08, (v) => add([X0 + v * len(1), Y0 - .46, Z0 + wd], [X0 + v * len(1), Y0 + .05, Z0 + wd], .42, GOLD, 0)], // 곧은 옆판
    [.09, (v) => { const z = Z0 + v * wd; add([X0 - .02, Y0 - .12, z], [X0 + .46, Y0 - .10, z], .8, IVORY, 0); }], // 건반
    [.08, (v) => { const u = v, a = len(u), e = .02, dl = (len(u + e) - len(u - e)) / (2 * e), t = N3([dl, 0, wd]), r = .34; const p = P(a + .06, u, .06); add([p[0] - t[0] * r, p[1], p[2] - t[2] * r], [p[0] + t[0] * r, p[1], p[2] + t[2] * r], .8, IVORY, 2.4); }], // 테두리
    [.06, (v, i) => { const L4 = [[.25, .1], [.25, .95], [2.2, .85], [4.4, .12]], g = L4[i % 4], h = Math.floor(i / 4) / 6 * 2 * PI, c = P(g[0] * S * .72, g[1]), r = .10; add([c[0] + r * Math.cos(h), Y0 - .46, c[2] + r * Math.sin(h)], [c[0] + r * Math.cos(h + 2.3), -3.5, c[2] + r * Math.sin(h + 2.3)], .7, GOLD, 0); }]]; // 비틀린 다리
  for (const [f, fn] of W) { const m = Math.max(4, Math.round(n * f)); for (let i = 0; i < m; i++) fn((i + .5) / m, i); } add([X0 + 1.5, Y0 + .1, Z0 + wd * .8], [X0 + 1.75, Y0 + 1.4, Z0 - .4], .6, GOLD); return T;
}

// 앞 모양의 실과 다음 모양의 실을 짝지어요. 이웃한 실이 이웃한 자리로 가야 가는 길도 곡면이에요
export function match(A, B, key) { const N = A.length / F, ia = [...Array(N).keys()], ib = [...Array(N).keys()], C = Math.round(Math.sqrt(N) * .8); const [ka, kb, ka2, kb2] = key; const sort = (I, S, k, k2) => { I.sort((a, b) => k(S, a) - k(S, b)); if (k2) for (let c = 0; c < C; c++) { const s = Math.floor(c * N / C), e = Math.floor((c + 1) * N / C), p = I.slice(s, e).sort((a, b) => k2(S, a) - k2(S, b)); for (let j = s; j < e; j++) I[j] = p[j - s]; } }; sort(ia, A, ka, ka2); sort(ib, B, kb, kb2); const m = new Uint16Array(N); for (let i = 0; i < N; i++) m[ia[i]] = ib[i]; return m; }
export function perm(S, m) { const o = new Float32Array(S.length); for (let i = 0; i < m.length; i++) o.set(S.subarray(m[i] * F, m[i] * F + F), i * F); if (S.tag) { o.tag = new Uint8Array(m.length); for (let i = 0; i < m.length; i++) o.tag[i] = S.tag[m[i]]; } if (S.w) { o.w = new Float32Array(m.length); for (let i = 0; i < m.length; i++) o.w[i] = S.w[m[i]]; } return o; }

// 모든 모양을 차례로 이어 놓은 것
export class Forms {
  constructor(N) { this.N = N; this.f = []; }
  get(k) { const { f, N } = this; if (f[k]) return f[k]; const x = (S, i) => S[i * F], y = (S, i) => S[i * F + 1], pr = (S, i) => S[i * F] * PER[0] + S[i * F + 1] * PER[1];
    if (k === 0 || k === 9) return f[0] = f[9] = line(N); if (k < 3) { f[1] = pearl(N, 0); f[2] = pearl(N, 1); return f[k]; }
    if (k < 5) { const p = this.get(2), a = wall(N, 0), b = wall(N, 1), m = match(p, a, [x, x, y, y]); f[3] = perm(a, m); f[4] = perm(b, m); return f[k]; }
    if (k < 7) { const w = this.get(4), a = rays(N, 0), b = rays(N, 1), m = match(w, a, [pr, (S, i) => i]); f[5] = perm(a, m); f[6] = perm(b, m); return f[k]; }
    const p = this.get(6), a = house(N, 0), b = house(N, 1), m = match(p, a, [y, (S, i) => S[i * F + 1] / (8 - S[i * F + 2])]); f[7] = perm(a, m); f[8] = perm(b, m); return f[k]; }
  // k에서 k+1로 갈 때 실마다 늦는 정도와 벌어지는 폭
  delay(k) { const { N } = this, d = new Float32Array(N), T = this.get(k + 1), A = this.get(k); let sp = .8, g; switch (k) { case 0: g = (i) => ((i * .618034) % 1); sp = 1.1; break; case 1: g = (i) => .5 - .5 * T[i * F] / 1.8; sp = .35; break; case 2: g = (i) => cl((T[i * F + 1] + 4.4) / 9.2) * .8 + .2 * rnd(i); sp = 1.3; break; case 3: g = (i) => Math.abs(T[i * F]) / 6; sp = .7; break; case 4: g = (i) => cl(.5 + (A[i * F] * PER[0] + A[i * F + 1] * PER[1]) / 10); sp = .7; break; case 5: g = () => 0; sp = 0; break; case 6: g = (i) => T.tag[i] === 8 ? .15 : cl((T[i * F + 2] + 14) / 16) * .8 + .2 * rnd(i); sp = 1.1; break; case 7: g = (i) => T.tag[i] === 9 ? .45 + .4 * rnd(i) : cl(1 - Math.abs(T[i * F]) / 5.4) * .5; sp = .9; break; default: g = (i) => cl(1 - Math.hypot(A[i * F], A[i * F + 1] + 2, (A[i * F + 2] + 14) * .5) / 14); sp = 1.4; } for (let i = 0; i < N; i++) d[i] = cl(g(i)); return [d, sp]; }
}
