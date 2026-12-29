// 빛: 벽이 흩어져 빛 한 줄기만 남고, 빛을 넓히면 그림이 실에 맺혀요.
import { F, N3, PI, mix, rnd, x, y } from '../shape.js';

// 빛줄기와 그림: 그림 속 빛이 들어오는 기울기 그대로 놓인 실들. 그림은 이 실 위에만 맺혀요
const PIC = [0, 0, 8.2, 8.2], RAY = N3([-.968, -.258, 0]), PER = [.258, -.968, 0];
// k=0: 높은 창으로 들어온 빛 한 줄기. 아홉에 하나는 남아서 창틀이 돼요. k=1: 그림이 맺히는 빛살
function rays(N, k) {
  const o = new Float32Array(N * F), wd = o.w = new Float32Array(N), cx = 3.15, cy = 3.05; for (let i = 0; i < N; i++) {
    const r = (i + .5) / N, s1 = (r - .5) * 10.4, s0 = PER[0] * cx + PER[1] * cy + (r - .5) * 2.1 + (rnd(i, 1) - .5) * .12, s = mix(s0, s1, k), z = (rnd(i, 2) - .5) * .10, x0 = PIC[0] - PIC[2] / 2, t1 = (x0 - PER[0] * s) / RAY[0], a = mix((cx + .40 - .8 * rnd(i, 4) - PER[0] * s) / RAY[0], -15, k), b = t1 + .02 - (1 - k) * 4.2 * rnd(i, 3) ** 1.3, big = rnd(i, 8), m = (a + b) / 2, q = i * F;
    o[q] = PER[0] * s + RAY[0] * m; o[q + 1] = PER[1] * s + RAY[1] * m; o[q + 2] = z; o[q + 3] = (b - a) / 2; o[q + 4] = RAY[0]; o[q + 5] = RAY[1]; o[q + 6] = 0; o[q + 7] = mix(.080 * Math.exp(-(((r - .5) * 3.0) ** 2)), .055 + .55 * big ** 4, k) * 2800 / N; o[q + 8] = 1; o[q + 9] = .82; o[q + 10] = .56; o[q + 11] = (k - 1) * 1.9;
    if (k < .5 && i % 9 === 4) { const j = Math.floor(i / 9), M = Math.floor(N / 9), v = j / M, S = (u, y) => [cx + .06 + u * .44, cy + y + u * .16, u * .5]; let P, Q, e = .5; const H = .55, W2 = 1; if (v < .5) { const a2 = v / .5 * PI, c = Math.cos(a2), n = Math.sin(a2); P = S(c + n * .30, H + n * .62 - c * .19); Q = S(c - n * .30, H + n * .62 + c * .19); e = .55; } else if (v < .74) { const u = [-1, 0, 1][j % 3]; P = S(u, u ? H + .05 : H + .62); Q = S(u, -1.0); e = .5; } else { const y = [-1.0, -.42, .16, .62][j % 4]; P = S(-1.05, y); Q = S(1.05, y); e = j % 4 ? .35 : .6; }
      const d = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]], l = Math.hypot(...d); for (let c = 0; c < 3; c++) { o[q + c] = (P[c] + Q[c]) / 2; o[q + 4 + c] = d[c] / l; } o[q + 3] = l / 2; o[q + 7] = e * .30 * 2800 / N; o[q + 9] = .90; o[q + 10] = .74; o[q + 11] = .6; wd[i] = .018; }
  } return o; }
const across = (S, i) => x(S, i) * PER[0] + y(S, i) * PER[1]; // 빛줄기를 가로지르는 쪽의 자리

export default {
  shapes: {
    beam: { make: (N) => rays(N, 0), match: [across, (S, i) => i], still: 'a/f5.jpg', cam: { d: 12.4, a: 0, e: 0, at: [0, 0, 0], sh: [.26, 0], bg: [.007, .005, .004], fit: [1, 1.7] } },
    painting: { make: (N) => rays(N, 1), still: 'a/f6.jpg', pic: { src: 'a/calling.jpg', at: PIC, gain: 1.25 }, cam: { d: 12.4, a: 0, e: 0, at: [0, 0, 0], sh: [.26, 0], bg: [.007, .005, .004], fit: [1, 1.7] } },
  },
  steps: [
    { id: 'enter', to: 'beam', lag: (i, T, A) => .5 + across(A, i) / 10, spread: .7,
      tip: '벽을 풀어 보세요', rest: [.655, .41], port: [.53, .375], dir: [.9, -.44], len: .42, chord: [38, 45, 50, 53, 57, 62, 65],
      then: '<p class="b">벽이 흩어지고<br>빛 한 줄기만 남았어요.</p>' },
    { id: 'light', to: 'painting', lag: () => 0, spread: 0, along: true,
      tip: '빛을 아래로 넓혀 보세요', rest: [.62, .27], port: [.42, .275], dir: [-.1, 1], len: .52, chord: [43, 50, 55, 59, 62, 67, 71],
      then: '<p class="b">빛이 닿은 곳만 보여요.</p><p class="s">얼굴과 손이 먼저 보이지요. 화가 카라바조는 어둠 속 한 줄기 빛으로 가장 중요한 순간을 붙잡았어요.</p><p class="w">〈성 마태오의 소명〉, 1599~1600년</p>' },
  ],
};
