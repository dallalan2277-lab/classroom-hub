// 진주: 떨리던 실이 둥근 진주를 감싸고, 당기면 일그러져요.
import { Bag, L, WARM, IVORY, N3, X3, cl, dot, mixc, rnd, sm, x } from '../shape.js';

// 둥근 것에 스치듯 닿는 실들. k=0이면 매끈한 구슬, 1이면 고르지 않은 진주
const PR = 1.72, lump = (d, k) => PR * (1 + k * (-.10 + .24 * Math.exp((d[0] * .64 + d[1] * .70 + d[2] * .32 - 1) * 4.2) + .34 * Math.exp((-d[0] * .36 - d[1] * .90 + d[2] * .25 - 1) * 4.6) - .26 * Math.exp((d[0] * .84 - d[1] * .22 + d[2] * .50 - 1) * 5) - .14 * Math.exp((-d[0] * .90 + d[1] * .16 + d[2] * .40 - 1) * 6)));
function pearl(N, k) {
  const B = new Bag(), C = [0, .05, 0], S = (th, ph) => { const r = Math.cos(ph), d = [r * Math.cos(th), Math.sin(ph), r * Math.sin(th)], R = lump(d, k); return [d[0] * R, d[1] * R, d[2] * R]; }, V = [0, 0, 1], H = N3([L[0], L[1], L[2] + 1]), M = N - 90;
  for (let i = 0; i < M; i++) { const y = 1 - 2 * ((i + .5) / M), th = i * 2.399963, ph = Math.asin(y), e = .01, P = S(th, ph), a = S(th + e, ph), b = S(th, ph + e), t1 = N3([a[0] - P[0], a[1] - P[1], a[2] - P[2]]), t2 = [b[0] - P[0], b[1] - P[1], b[2] - P[2]]; let n = N3(X3(t2, t1)); if (dot(n, P) < 0) n = n.map((v) => -v); const u = N3(X3(n, N3([.34, .90, .28]))), w = X3(n, u), f = (i & 1 ? 1 : -1) * (.12 + .75 * rnd(i, 4)) + .25 * Math.sin(y * 2.6), t = u.map((v, c) => v * Math.cos(f) + w[c] * Math.sin(f));
    const nl = dot(n, L), nv = n[2], front = sm(-.22, .30, nv), hf = (.62 + .30 * rnd(i, 2)) * (.45 + .55 * cl(nv * 1.4)), dif = sm(-.38, 1, nl), sp = Math.max(0, dot(n, H)) ** 46, soft = Math.max(0, dot(n, H)) ** 7, rim = (1 - Math.max(0, nv)) ** 3, back = Math.max(0, -(n[0] * L[0] + n[1] * L[1]) - .25) ** 1.5;
    // 진주층: 보는 각도에 따라 장밋빛과 푸른빛이 얇게 돌아요
    const ir = nv * 3.1 + n[1] * .9 + n[0] * .5, nac = [1, .925 + .050 * Math.cos(ir * 2.1), .86 + .11 * Math.cos(ir * 2.1 + 2.2)]; let c = mixc(nac, [.70, .80, 1], .55 * back + .25 * rim); c = mixc(c, IVORY, soft * .7);
    const br = (sm(-.02, .9, nv) * (.030 + .26 * dif ** 1.7 + .34 * soft * dif + 3.4 * sp) + sm(0, .25, nv) * .16 * back * rim * 4) * 0 + .80 + .40 * rnd(i, 9); B.t(P.map((v, q) => C[q] + v - t[q] * hf), P.map((v, q) => C[q] + v + t[q] * hf), br, c, 3.2, 0); }
  for (let i = 0; i < 90; i++) { const y = 1 - 2 * (i + .5) / 90, th = i * 2.399963, r = Math.sqrt(1 - y * y), d = [r * Math.cos(th), y, r * Math.sin(th)], R = lump(d, k) + .02, u = N3(X3(d, [.3, .9, .3])), q = X3(d, u), f = .5 + i, t = u.map((v, c) => v * Math.cos(f) + q[c] * Math.sin(f)); B.t(d.map((v, c) => C[c] + v * R - t[c] * 11), d.map((v, c) => C[c] + v * R + t[c] * 11), i % 3 ? 0 : .10, WARM, 5, 1); }
  return B.fit(N);
}
const skin = { wide: .116 }; // 진주 살결이 되는 실의 굵기

export default {
  shapes: {
    round: { make: (N) => pearl(N, 0), still: 'a/f1.jpg', ...skin, pearl: 1, cam: { d: 7.6, a: .10, e: 0, at: [0, .05, 0], sh: [.24, .02], bg: [.020, .015, .013], fit: [1, 1.5] } },
    uneven: { make: (N) => pearl(N, 1), still: 'a/f2.jpg', ...skin, pearl: 2, cam: { d: 7.2, a: .20, e: .02, at: [0, .05, 0], sh: [.24, .02], bg: [.022, .015, .014], fit: [1, 1.5] } },
  },
  steps: [
    { id: 'wind', to: 'round', auto: 2.6, lag: (i) => (i * .618034) % 1, spread: 1.1, swirl: [0, 0, 0, .9], dim: .82 },
    { id: 'pearl', to: 'uneven', lag: (i, T) => .5 - .5 * x(T, i) / 1.8, spread: .35, any: true,
      tip: '진주를 당겨 보세요', rest: [.86, .74], port: [.80, .60], dir: [.6, .8], len: .34, chord: [48, 52, 55, 60, 64, 67, 72],
      now: '<p class="b">떨리던 실이<br>둥근 진주를 감쌌어요.</p>',
      then: '<p class="k">바로크</p><p class="b">일그러진 진주</p><p class="s">‘바로크’는 이렇게 고르지 않은 진주를 부르던 포르투갈어 barroco에서 왔다고 많이들 봐요. 확실한 것은 아니에요.</p>' },
  ],
};
