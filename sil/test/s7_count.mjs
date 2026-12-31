// '춤추는 길'의 실을 세요. 실의 수(2800, 1700, 1000)마다 뭉치별 가닥 수와, 이상한 수(NaN)가 없는지. 걸음 자리가 책과 맞는지도 봐요.  node sil/test/s7_count.mjs
import { Stage, state, step, at } from '../js/scenes/dance-hall.js'; import { MARKS, step as foot, stand } from '../js/scenes/dance-path.js';
let bad = 0; const far = Math.max(...MARKS.flatMap((M, w) => M.map((p, i) => { const q = foot(w, i + 1); return Math.hypot(p[0] - q[0], p[1] - q[1]); }))); console.log('마디가 끝나는 자리와 책의 차이(쪽 너비 100)', far.toFixed(3), far <= 2 ? '통과' : '실패'); if (far > 2) bad++;
{ const D = [0, 8, 16, 24], go = [0, 1, 2, 3].map((c) => { for (let T = 0; T < 40; T += .05) { const a = stand(c, 0, T, D), b = foot(0, T - D[c]); if (T > D[c] + .2 && Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6) return Math.round(T); } }); console.log('쌍마다 출발한 마디', go.join(' ')); if (go.join() !== '0,8,16,24') bad++; }
for (const N of [2800, 1700, 1000]) {
  const s = new Stage(N), low = []; for (const w of [{}, { T: 3 }, { T: 9 }, { T: 16 }, { T: 16, dim: .4 }, { T: 17, sk: .4 }, { T: 18, sk: 1, wv: 1 }, { T: 30, sk: 1, wv: 1 }, { T: 60, sk: 1, wv: 1 }]) { const t = state(w); for (let i = 0; i < 20; i++) { at(t, t.T + .01); step(t, .02); } const { O } = s.weave(t), nan = O.findIndex(Number.isNaN), lit = Array.from({ length: N }, (_, i) => O[i * 12 + 7]).filter((b) => b > .03).length; if (nan >= 0) bad++; low.push(lit + (nan >= 0 ? ` (이상한 수: 실 ${Math.floor(nan / 12)} 칸 ${nan % 12})` : '')); }
  console.log(N, '쓰는 실', s.used, '해', s.sun.length, '방과 껍질', s.skin.length, '남은 실', s.iPath.length, '사람', s.iMen.length, '| 빛나는 실', low.join(' ')); if (s.used > N - 10) { bad++; console.log('넘침'); }
}
process.exit(bad ? 1 : 0);
