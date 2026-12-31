// 극장: 그림이 오페라 극장이 되고, 막을 걷으면 막의 실이 쳄발로의 줄이 돼요. 빈자리에 앉으면 다음으로 가요.
import { Bag, CANDLE, GOLD, IVORY, N3, PI, RED, cl, dot, mix, mixc, rnd, tag, x, y, z } from '../shape.js';

// 말굽꼴 객석, 천장, 무대. open=1이면 막이 걷히고, 막을 이루던 실이 쳄발로의 줄이 돼요
const SEAT = [1.35, -4.0, -5.4], CEM = [-.2, -2.25, -15.2];
function house(N, open) {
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

// ---- 팡파르: 악보에 적힌 대로 모두 세 번. 앞의 것이 끝나야 다음 것이 울려요
let played = 0, want = 0, busy = false, cut = false;
async function fanfare(c, n) {
  want = Math.max(want, n); if (busy) return;
  while (played < want) {
    busy = true; played++; let h; try { h = await c.S.tape('corte', { g: .42, fade: .01 }); } catch (e) { h = null; } if (!h) break;
    await new Promise((r) => { const t = setInterval(() => { if (h.dead || h.pos > 8.15) { clearInterval(t); r(); } }, 60); }); if (cut) break;
  }
  busy = false;
}
const hush = (sec) => { cut = true; setTimeout(() => { cut = false; }, sec * 1000); };

// ---- 빈자리에 앉기: 그 자리를 누르면 앉고, 다른 곳을 누르면 무대 위의 줄을 뜯어요
const seat = (c, up) => { const s = c.world ? c.world.spot([SEAT[0], SEAT[1] + up, SEAT[2]]) : [.55, up > 1 ? .75 : .85]; return [s[0] * c.w, s[1] * c.h]; };
const sit = (c) => { hush(2.5); c.S.stopTape(2.2); [62, 57, 53, 50, 45, 38].forEach((m, k) => c.note(m, .4 - k * .03, { t: c.S.now + .3 + k * .34, dur: 3 })); c.next(); };

export default {
  shapes: {
    closed: { make: (N) => house(N, 0), match: [y, (S, i) => y(S, i) / (8 - z(S, i))], still: 'a/f7.jpg', cam: { d: 23, a: 0, e: .05, at: [0, .75, -13.2], sh: [.16, 0], bg: [.016, .006, .005], fit: [1, 1.25] } },
    open: { make: (N) => house(N, 1), still: 'a/f8.jpg', cam: { d: 20.2, a: 0, e: .06, at: [0, -.30, -13.2], sh: [.27, 0], bg: [.013, .006, .005], fit: [1, 1.25] } },
  },
  need: (c) => c.S.fetchRec('corte'),
  hush: () => hush(.2),
  steps: [
    { id: 'house', to: 'closed', lag: (i, T) => tag(T, i) === 8 ? .15 : cl((z(T, i) + 14) / 16) * .8 + .2 * rnd(i), spread: 1.1, along: true, both: true,
      tip: '그림을 옆으로 펼쳐 보세요', rest: [.86, .50], port: [.80, .42], dir: [1, 0], len: .17, chord: [36, 48, 55, 60, 64, 67, 72],
      tipAt: (c) => c.w < c.h ? [c.hand.x, c.h * .635] : null,
      enter: () => { played = want = 0; }, done: (c) => fanfare(c, 1),
      then: '<p class="b">그림이 극장이 됐어요.</p><p class="s">1637년 베네치아에서 표를 산 사람이면 누구나 들어갈 수 있는 오페라 극장이 문을 열었어요.</p>' },
    { id: 'curtain', to: 'open', lag: (i, T) => tag(T, i) === 9 ? .45 + .4 * rnd(i) : cl(1 - Math.abs(x(T, i)) / 5.4) * .5, spread: .9,
      tip: '막을 걷어 보세요', rest: [.58, .60], port: [.50, .50], dir: [0, -1], len: .34,
      enter: () => { played = want = Math.min(played, 1); }, grab: (c) => fanfare(c, 2), done: (c) => fanfare(c, 3),
      then: '<p class="b">막을 이루던 실이<br>악기의 줄이 됐어요.</p><p class="s">하프시코드(쳄발로)는 줄을 뜯어서 소리를 내요. 무대 위의 줄을 건드려 보세요.</p><p class="w">나팔 소리는 몬테베르디의 오페라 〈오르페오〉의 첫머리예요. 1615년 악보에 ‘막을 올리기 전에 세 번 연주한다’고 적혀 있어요.</p>' },
    { id: 'show', auto: .6, stay: true, tip: '빈자리에 앉아 보세요', button: '자리에 앉기', press: sit,
      tipAt: (c) => { const [a, b] = seat(c, 1.5); return [a, b - 40]; }, goal: (c) => seat(c, .6) },
  ],
};
