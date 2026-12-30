// 성당의 몸: 등뼈를 따라 아래층에서 위층으로 번지는 자세
import { cl, mix, rnd, sm } from '../js/shape.js'; import { Row, Sp } from './stage.js';
export const G = -4.35, TOP = 5.98, H = TOP - G; const NB = 9;
export function body() {
  const R = { s: new Row(NB, .62, { lag: .07, w: 4.6, z: .42 }), th: new Row(NB, 0, { lag: .07, w: 4, z: .5 }), nod: new Row(NB, 0, { lag: .05, w: 4, z: .55 }), k: new Row(NB, 0, { lag: .13, w: 3.2, z: .55 }), arm: new Row(2, 0, { lag: .2, w: 4.4, z: .38 }), gain: new Row(2, .7, { w: 3, z: 1 }), eye: new Row(2, 0, { lag: .12, w: 9, z: .8 }), dawn: new Row(2, 1, { w: 1.6, z: 1 }), duel: new Row(2, 0, { w: 2, z: 1 }), far: new Row(2, 1, { w: 1.5, z: 1 }), a: new Row(2, -.12, { w: 1.6, z: 1 }) };
  let k = 0, blink = 3, bt = 9, push = [0, 0, 0]; const py = new Sp(0, 13, .16), X = new Float32Array(NB + 1), Y = new Float32Array(NB + 1), Z = new Float32Array(NB + 1), A = new Float32Array(NB + 1), o = [0, 0, 0];
  const M = { R, o, tall: false, still: false, t: 0, get k() { return k; }, get py() { return py; } };
  const spine = (t) => { X[0] = 0; Y[0] = G; Z[0] = 0; const h = H / NB; for (let j = 0; j < NB; j++) { const u = (j + .5) / NB, br = M.still ? 0 : Math.sin(t * 1.15 - u * 1.2) * (k ? .009 : .022), s = R.s.at(u) * (1 + br), a = R.th.at(u) + (M.still ? 0 : Math.sin(t * .5 + u) * .008), n = R.nod.at(u); A[j] = a; X[j + 1] = X[j] + Math.sin(a) * s * h; Y[j + 1] = Y[j] + Math.cos(a) * s * h * Math.cos(n * .8); Z[j + 1] = Z[j] + Math.sin(n) * s * h; } A[NB] = A[NB - 1]; };
  // 점 하나를 지금 자세로 옮겨요. 결과는 o에
  M.bend = (x, y, z) => { const v = cl((y - G) / H) * NB, j = Math.min(NB - 1, Math.floor(v)), f = v - j, a = mix(A[j], A[j + 1], f), fat = 1 + .16 * (1 - R.s.at(v / NB)), lift = R.arm.s[0].v * Math.max(0, Math.abs(x) - 1.6) ** 1.7 * .042 * sm(2.6, 3.6, y), over = y > TOP ? y - TOP : y < G ? y - G : 0; x *= fat; o[0] = mix(X[j], X[j + 1], f) + x * Math.cos(a) + over * Math.sin(a); o[1] = mix(Y[j], Y[j + 1], f) - x * Math.sin(a) + over + lift; o[2] = mix(Z[j], Z[j + 1], f) + z;
    if (py.v) { const dx = o[0] - push[0], dy = o[1] - push[1], g = Math.exp(-(dx * dx + dy * dy) / 5) * py.v; o[2] -= g * 1.5; o[0] += dx * g * .16; o[1] += dy * g * .16; } return o; };
  M.eye = () => R.eye.v * (M.still ? 1 : 1 - Math.exp(-(((bt - .11) / .055) ** 2)) * (R.eye.v > .3 ? 1 : 0));
  M.say = (n) => { k = n; const p = (q) => { for (const m in q) R[m].to(q[m]); };
    if (n === 0) p({ s: (u) => mix(.86, .80, u), th: .008, nod: (u) => .16 * u, k: 0, arm: -.5, gain: 1.15, eye: 0, dawn: 0, duel: 0, far: 1, a: -.10 });
    if (n === 1) p({ s: [[0, (u) => mix(.70, .54, u)], [.42, M.tall ? 1.0 : 1.20], [1.9, M.tall ? 1.0 : 1.04]] /* 세로 화면에서는 제목에 닿지 않게 덜 뻗어요 */, th: [[0, .05], [.5, -.055], [2.0, 0]], nod: [[0, .3], [.5, -.16], [2.0, -.03]], k: 0, arm: [[0, -.9], [.7, 1.55], [2.4, .35]], gain: [[.5, 2.1]], eye: [[0, .0], [.9, 1.12], [2.2, .9]], dawn: .15, duel: 0, far: 1, a: -.10 });
    if (n === 2) p({ s: 1, th: 0, nod: 0, k: 1, arm: .2, gain: 1.1, eye: .85, dawn: 0, duel: 1, far: 1, a: -.36 });
    if (n === 3) p({ s: [[0, .9], [.8, .97]], th: 0, nod: [[0, (u) => .22 * u], [1.7, (u) => .04 * u]], k: .55, arm: 0, gain: 1.35, eye: .85, dawn: .3, duel: 0, far: 1.75, a: -.2 }); };
  // 건드리면 그 자리가 말랑하게 들어갔다 나오고, 눈을 깜빡여요. 잠들었을 때는 눈만 살짝 떴다 감아요
  M.poke = (P) => { push = P; py.y += 7; bt = 0; if (k === 0) R.eye.to([[0, .42], [1.1, 0]]); else R.arm.to([[0, R.arm.v + .5], [.35, k === 1 ? .35 : k === 2 ? .2 : 0]]); };
  M.step = (dt, t, still) => { M.still = still; M.t = t; for (const m in R) still ? R[m].end() : R[m].step(dt); py.step(dt); if (still) py.snap(0); blink -= dt; bt += dt; if (blink < 0) { bt = 0; blink = 2.6 + 3.6 * rnd(Math.floor(t * 10), 7); } spine(t); };
  M.spot = () => [X[5], Y[5], .8]; M.step(0, 0, true); return M;
}
