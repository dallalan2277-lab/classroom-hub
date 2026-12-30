// '무대를 바꾸는 줄'의 실을 세요. 실의 수(2800, 1700, 1000)마다 뭉치별 가닥 수와, 이상한 수(NaN)가 없는지.  node sil/test/s6_count.mjs
import { Stage, state } from '../js/scenes/ropes-stage.js';
const NAME = { 1: '그림판', 2: '뒤 풍경', 3: '무대 밑 줄', 4: '굴대', 5: '돌', 6: '틀과 도르래', 7: '긴 줄', 8: '바닥' }; let bad = 0;
for (const N of [2800, 1700, 1000]) {
  const s = new Stage(N), n = {}; for (const e of s.r) n[NAME[e.type]] = (n[NAME[e.type]] || 0) + 1; const O = new Float32Array(N * 12), B = new Float32Array(N * 2), low = [];
  for (const w of [{}, { p: 1, ln: 1, h: 1, under: 1, house: 1 }, { p: 1, morph: 1, wind: 1 }, { p: 1, morph: 1, wind: 1, sp: .1 }, { p: 1, morph: 1, wind: 1, sp: .5 }, { p: 1, morph: 1, wind: 1, sp: 1, bd: 1 }]) { const t = state(w); for (let i = 0; i < 40; i++) s.step(t, .05, false); O.fill(NaN); s.weave(t, O, B); const nan = O.findIndex(Number.isNaN), lit = Array.from({ length: N }, (_, i) => O[i * 12 + 7]).filter((b) => b > .03).length; if (nan >= 0) bad++; low.push(`${lit}${nan >= 0 ? ` (이상한 수: 실 ${Math.floor(nan / 12)} 칸 ${nan % 12})` : ''}`); }
  const donor = s.wear(); console.log(N, '쓰는 실', s.r.length, JSON.stringify(n), '객석', donor.S.length, '| 빛나는 실', low.join(' ')); if (s.over > 0) { bad++; console.log("넘침", s.over); }
}
process.exit(bad ? 1 : 0);
