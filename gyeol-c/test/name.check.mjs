// 한 줄 당기기의 이름이 실제로 나는 음과 맞는지 모든 경우를 확인한다: node test/name.check.mjs
import * as M from '../src/music.js'; import * as Say from '../src/say.js';
let n = 0, bad = 0; const ok = (v, w) => { n++; if (!v) { bad++; if (bad < 20) console.log('틀림', w); } }, IV = { '': [[4, 7], [3, 7], [3, 6]], '7': 0 };
const show = [];
for (const mode of [0, 1]) for (let h = M.H_MIN + 1; h < M.H_MAX; h++) for (const j of [0, 1, 2]) for (const v of [1, -1]) {
  const a = { h }, c = M.pullOne(a, j, M.strandAt(a, j) + v); if (!c) continue; const s = { tonic: 0, mode }, nm = M.chordName(c, mode), pcs = [...new Set([0, 1, 2].map(i => M.mod(M.midi(M.strandAt(c, i), c, s), 12)))], low = M.mod(M.midi(M.bassPc(c), c, s), 12), root = M.mod(M.midi(nm.root, c, s), 12), rel = [...new Set([low, ...pcs])].map(p => M.mod(p - root, 12)).sort((x, y) => x - y);
  ok(M.bassPc(c) === M.rootOf(h), '베이스가 그대로여야 함'); ok(M.strandAt(c, j) === M.strandAt(a, j) + v, '당긴 줄'); for (const i of [0, 1, 2]) if (i !== j) ok(M.strandAt(c, i) === M.strandAt(a, i), '나머지 줄은 그대로');
  const has = x => rel.includes(x), e = nm.extra;
  if (!e) ok(rel.length === 3 && (has(3) || has(4)) && (has(6) || has(7)), nm.rn + ' 3화음 ' + rel); else if (e === '7') ok((has(10) || has(11)) && (has(3) || has(4)), nm.rn + ' ' + rel); else if (e === 'sus4') ok(has(5) && !has(3) && !has(4), nm.rn + rel); else if (e === 'sus♯4') ok(has(6) && !has(3) && !has(4), nm.rn + rel); else if (e === 'sus2') ok(has(2) && !has(3) && !has(4), nm.rn + rel); else if (e === 'sus♭2') ok(has(1) && !has(3) && !has(4), nm.rn + rel); else if (e === 'add9') ok(has(2) && (has(3) || has(4)), nm.rn + rel); else if (e === 'add♭9') ok(has(1) && (has(3) || has(4)), nm.rn + rel); else if (e === 'add4') ok(has(5), nm.rn + rel); else if (e === 'add♯4') ok(has(6), nm.rn + rel); else ok(false, '모르는 이름 ' + e);
  if (!mode && h >= -3 && h < 4) show.push(Say.pulled(a, c, 0, mode));
}
if (process.argv[2]) console.log(show.join('\n')); console.log(bad ? `실패 ${bad}/${n}` : `통과: 한 줄 당기기 ${n}가지 확인`); process.exit(bad ? 1 : 0);
