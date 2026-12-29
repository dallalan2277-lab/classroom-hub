import * as M from '../src/music.js';
import * as T from './songs.mjs';
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('✗', m); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
for (let h = -20; h <= 20; h++) {
  const r = M.rootOf(h), pcs = [0, 1, 2].map(j => M.mod(M.strand(h, j), 7)).sort(), want = [r, r + 2, r + 4].map(x => M.mod(x, 7)).sort();
  ok(same(pcs, want), `h=${h} 줄 ${pcs} ≠ 3화음 ${want}`);
  let moved = 0; for (let j = 0; j < 3; j++) { const d = M.strand(h + 1, j) - M.strand(h, j); ok(d === 0 || d === 1, '한 칸만'); moved += d; }
  ok(moved === 1, `h=${h}→${h + 1} 움직인 줄 ${moved}`);
  ok(M.strand(h, 3) === M.strand(h, 0) + 7 && M.strand(h + 7, 0) === M.strand(h, 1), '옥타브·사슬');
}
console.log('줄', [-3, -2, -1, 0, 1, 2, 3, 4].map(h => M.chordName({ h }, 0).rn + '(' + [0, 1, 2].map(j => M.strand(h, j)) + ')').join(' '));

// 당기기: I에서 한 줄을 한 칸 당기면 다른 다섯 화음이 모두 나온다
{ const got = new Set(); for (let j = 0; j < 3; j++) for (const d of [1, -1]) { const c = M.pull({ h: 0 }, j, M.strand(0, j) + d); got.add(M.chordName(c, 0).rn); ok(M.strandAt(c, j) === M.strand(0, j) + d, '당긴 줄은 손을 따라온다'); }
  ok(['ii', 'iii', 'IV', 'V', 'vi'].every(x => got.has(x)), '한 칸 당김 ' + [...got]); }
for (let h = -8; h <= 8; h++) for (let j = -3; j < 6; j++) for (let q = -4; q < 14; q++) {
  const y = q + .37; ok(Math.abs(M.yOf({ h }, M.phiOf({ h }, y)) - y) < 1e-9, '결 자리 왕복'); }
// 실제 노래
const line = (s, v = 0) => M.voiceNotes(s, v).map(n => [n.s, n.d]);
const songs = { 환희의송가: [T.ODE, [0, -2, 0, -2]], 학교종: [T.BELL, [0, 0, 0, -2]], 징글벨: [T.JINGLE, [0, 0, 0, 0]] };
for (const [k, [n, h]] of Object.entries(songs)) for (const wob of [0, .3]) for (const g of [0, .5]) {
  const s = T.lay(T.song({ h: h.map(x => [{ h: x }]), pull: g }), 'a', 0, 0, n, wob, 7);
  const got = line(s); ok(same(got, n), `${k} 떨림 ${wob} 끌림 ${g}: ${JSON.stringify(got)}`); }
console.log(bad ? `실패 ${bad}` : '통과');
process.exit(bad ? 1 : 0);
