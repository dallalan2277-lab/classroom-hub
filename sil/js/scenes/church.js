// 성당: 진주에서 풀린 실이 반듯한 벽을 세우고, 비틀면 물결쳐요.
import { Bag, IVORY, L, N3, PI, cl, dot, mix, mixc, rnd, sm, x, y } from '../shape.js';

// 로마 산 카를로 성당 정면을 간추린 모양. k=0이면 반듯하고, 1이면 아래층은 오목·볼록·오목, 위층은 세 칸이 모두 오목해요
const LOW = (x) => .98 * Math.cos(x * PI / 3.85) * (1 - .15 * sm(4, 6, Math.abs(x))), UPP = (x) => .52 * -Math.cos(x * PI / 1.92) + .10;
function wall(N, k) {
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

export default {
  shapes: {
    flat: { make: (N) => wall(N, 0), match: [x, x, y, y], still: 'a/f3.jpg', cam: { d: 16.2, a: -.10, e: -.16, at: [0, .55, 0], sh: [.26, 0], bg: [.012, .012, .019], fit: [1, 1.78] } },
    bent: { make: (N) => wall(N, 1), still: 'a/f4.jpg', cam: { d: 16.2, a: -.40, e: -.20, at: [0, .55, 0], sh: [.30, 0], bg: [.017, .021, .042], fit: [1, 1.78] } },
  },
  steps: [
    { id: 'raise', to: 'flat', lag: (i, T) => cl((y(T, i) + 4.4) / 9.2) * .8 + .2 * rnd(i), spread: 1.3, swirl: [0, 0, 0, 1.1],
      tip: '아래로 당겨 풀어 보세요', rest: [.84, .34], port: [.80, .34], dir: [0, 1], len: .48, chord: [41, 48, 53, 57, 60, 65, 69],
      tipAt: (c) => [c.hand.x + 10, c.w < c.h ? c.h * .13 : c.hand.y - 52],
      then: '<p class="b">진주에서 풀린 실이<br>반듯한 벽을 세웠어요.</p>' },
    { id: 'bend', to: 'bent', lag: (i, T) => Math.abs(x(T, i)) / 6, spread: .7,
      tip: '벽을 비틀어 보세요', rest: [.635, .73], port: [.50, .535], dir: [1, 0], len: .42, chord: [45, 52, 57, 60, 64, 69, 72],
      then: '<p class="b">벽이 물결쳐요.</p><p class="s">로마의 산 카를로 성당을 실로 간추렸어요. 건축가 보로미니는 벽을 안으로 휘고 밖으로 부풀려, 돌이 움직이는 것처럼 보이게 했어요.</p>' },
  ],
};
