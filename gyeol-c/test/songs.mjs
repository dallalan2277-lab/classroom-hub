// 원본 두 프로그램의 규칙으로는 만들 수 없던 노래들. 손으로 그은 것처럼 결 자리로 바꿔 넣고, 그대로 나오는지 본다.
import * as M from '../src/music.js';
export const song = o => M.blank({ bars: o.h.length, ...o });
// notes: [칸, 틱] 목록 → 가락 조각 하나(그 자리의 화음에서 잰 결 자리). wob: 손떨림
export function lay(s, id, t0, v, notes, wob = 0, seed = 1) {
  const y = [], cut = [], G = new M.Ground(s); let k = 0, r = seed;
  const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647 - .5) * 2;
  for (const [st, d] of notes) { cut.push(k); for (let q = 0; q < d; q++) y.push(M.phiIn(G.at(t0 + k + q).p, st + rnd() * wob)); k += d; }
  s.motifs[id] = { n: k, y, cut }; s.parts.push({ m: id, v, t: t0 });
  return s;
}
export const ODE = [[2, 4], [2, 4], [3, 4], [4, 4], [4, 4], [3, 4], [2, 4], [1, 4], [0, 4], [0, 4], [1, 4], [2, 4], [2, 6], [1, 2], [1, 8]];
export const BELL = [[4, 4], [4, 4], [5, 4], [5, 4], [4, 4], [4, 4], [2, 8], [4, 4], [4, 4], [2, 4], [2, 4], [1, 12]];
export const JINGLE = [[2, 4], [2, 4], [2, 8], [2, 4], [2, 4], [2, 8], [2, 4], [4, 4], [0, 6], [1, 2], [2, 16]];
