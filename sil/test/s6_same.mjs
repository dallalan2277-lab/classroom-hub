// '무대를 바꾸는 줄'의 셈을 줄인 뒤에도 실이 같은 자리에 있는지: 모든 실을 매 장 다시 적은 것(weave)과 달라진 묶음만 적은 것(flow)을 장면 하나를 통째로 지나가며 견줘요.
//   node sil/test/s6_same.mjs [고치기 전 ropes-stage.js의 주소]   주소를 주면 고치기 전 파일로 만든 것과 견줘요
import { pathToFileURL } from 'node:url'; import * as NEW from '../js/scenes/ropes-stage.js';
const OLD = process.argv[2] ? await import(pathToFileURL(process.argv[2]).href) : NEW, F = 12, ez = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, cl = (x) => Math.max(0, Math.min(1, x)); let bad = 0;
// 장면을 흉내 낸 차례: [이름, 초, 그동안 매 장 할 일(s 무대, t 초, S 짜는 것)]
const PLAY = [
  ['서 있음', 3, (s, t) => { s.dark = 1; s.mark = 1; s.paper = cl(t * 1.6); }], ['한 장 밀기', 2.5, (s, t) => { s.p[1] = cl(t * .62); }], ['서 있음', 6, (s) => { s.p[1] = 1; }],
  ['반대쪽 밀기', 2.5, (s, t) => { s.mark = 0; s.p[0] = cl(t * .62); }], ['서 있음', 6, (s) => { s.p[0] = 1; }], ['들어 올리기', 3, (s, t) => { s.mark = -1; s.under = s.house = ez(t / 1.5); if (t > .8) s.p[0] = s.p[1] = 0; }],
  ['줄 걸기', 4, (s, t, S) => { const j = Math.floor(t * 5); if (j < 16 && !s.ln[j]) { s.ln[j] = 1; S.buzz(s, .10, j); } }], ['서 있음', 5, (s) => { s.ln.fill(1); }], ['돌 올리기', 3, (s, t) => { s.h = cl(t / 1.5); s.cord = t < 2.5 ? [6.9, 5.4 - t * .4, .6] : null; if (t > 2 && t < 2.03) { s.lamp = 2.6; s.ropeA = .09; } }],
  ['돌 놓기', 5, (s, t, S) => { if (t < .02) S.buzz(s, .10); s.cord = null; s.h = 1 - cl(t / .62) ** 2; for (let j = 0; j < 16; j++) s.p[j] = ez((t - .06 - .012 * (j >> 1)) / .62); s.under = s.house = 1 - ez((t - .75) / .85); s.off = .34 * (1 - ez((t - .75) / .85)); if (t > 1.45) s.morph = 1; if (t > 2.7) s.wind = 1; }],
  ['항구', 4, () => {}], ['객석', 7, (s, t) => { s.sp = cl(t / 5.2); s.under = ez(s.sp / .22) * .3; }], ['객석에 앉음', 5, (s) => { s.sp = 1; s.under = .26; }], ['실 한 가닥으로', 2, (s, t) => { s.dark = 1 - ez(t / .6); s.sink = cl(t / .8); }],
];
for (const N of [2800, 1700, 1000]) for (const calm of [false, true]) {
  const A = new OLD.Stage(N), B = new NEW.Stage(N), a = OLD.state({}), b = NEW.state({}), O = new Float32Array(N * F), E = new Float32Array(N * 2), far = [0, 0, 0, 0]; let where = '', n = 0, skip = 0, frames = 0, k = 0;
  for (const [name, sec, f] of PLAY) for (let t = 0; t < sec; frames++) {
    const dt = [1 / 60, 1 / 60, .031, .05][k++ % 4 && frames % 97 > 80 ? k % 4 : 0]; t += dt; f(a, t, A); f(b, t, B); A.step(a, dt, calm); B.step(b, dt, calm); A.weave(a, O, E); if (!B.flow(b)) skip++;
    for (let i = 0; i < N; i++) { const o = i * F, li = Math.max(Math.abs(O[o + 7]), Math.abs(B.O[o + 7])); if (li < 1e-4) continue; n++;
      const P = (Q) => [-1, 1].flatMap((d) => [0, 1, 2].map((c) => Q[o + c] + d * Q[o + 3] * Q[o + 4 + c])), p = P(O), q = P(B.O), d = [Math.max(...p.map((v, c) => Math.abs(v - q[c]))), Math.abs(O[o + 7] - B.O[o + 7]), Math.max(...[8, 9, 10, 11].map((c) => Math.abs(O[o + c] - B.O[o + c]))), Math.max(Math.abs(E[i * 2] - B.E[i * 2]), Math.abs(E[i * 2 + 1] - B.E[i * 2 + 1]))]; d.forEach((v, c) => { if (!(v <= far[c])) { far[c] = v; if (!c) where = `${name} ${t.toFixed(2)}초 실 ${i}`; } }); }
  }
  const ok = far[0] < 2e-3 && far[1] < 2e-3 && far[2] < 1e-3 && far[3] < 2e-4; if (!ok) bad++; console.log(ok ? '통과' : '실패', N, calm ? '움직임 줄이기' : '보통', `${frames}장, 견준 실 ${n}`, '| 가장 큰 차이: 자리', far[0].toExponential(1), `(${where})`, '밝기', far[1].toExponential(1), '색', far[2].toExponential(1), '떨림과 굵기', far[3].toExponential(1), `| 다시 적지 않은 장 ${skip}`);
}
process.exit(bad ? 1 : 0);
