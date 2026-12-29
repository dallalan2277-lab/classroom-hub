import * as M from '../src/music.js'; import * as T from './songs.mjs';
const show = N => N.map(n => M.solName(n.s, { h: 0 }, 0) + (n.s >= 7 ? "'" : n.s < 0 ? ',' : '') + (n.ct ? '' : '*') + ':' + n.d).join(' ');
// 한 선에 여덟 리듬
for (let r = 0; r < 8; r++) { const s = T.song({ h: [[{ h: 0 }], [{ h: 2 }], [{ h: -2 }], [{ h: 0 }]] }); const y = Array.from({ length: 64 }, (_, k) => 2 + 3 * Math.sin(k / 9)); const G = new M.Ground(s);
  s.motifs.a = { n: 64, y: y.map((v, k) => M.phiIn(G.at(k).p, v)), cut: [0], r }; s.parts.push({ m: 'a', v: 0, t: 0 }); console.log(M.RHY[r].name.padEnd(6), show(M.voiceNotes(s, 0))); }
// 끌림 0 · .5 · 1
for (const g of [0, .15, .25, .35, .5, 1]) { const s = T.song({ h: [[{ h: 0 }], [{ h: -2 }]], pull: g }); const G = new M.Ground(s); s.motifs.a = { n: 32, y: Array.from({ length: 32 }, (_, k) => M.phiIn(G.at(k).p, k / 4)), cut: [0] }; s.parts.push({ m: 'a', v: 0, t: 0 }); console.log('끌림', g, show(M.voiceNotes(s, 0))); }
// 늦게 오는 줄: V→I 에서 파? 여기서는 IV→I 의 파→미(4-3 걸림)
{ const s = T.song({ h: [[{ h: 2 }], [{ h: 0, late: [0, 8, 0] }]] }); const c = M.compile(s); console.log('줄', c.pad.map(L => L.map(n => n.m + 'x' + n.d).join(',')).join(' | '), 'bass', c.bass.map(n => n.m + 'x' + n.d).join(','), M.lateOk({ h: 2 }, s.h[1][0])); }
// 소리 목록이 어디서도 비거나 넘치지 않는지: 무작위 곡 400개
let r = 11; const R = n => (r = (r * 16807) % 2147483647) % n; let nb = 0, t0 = performance.now(), notes = 0;
for (let q = 0; q < 400; q++) { const beats = 3 + R(2), bars = 4 + R(9), s = M.blank({ beats, bars, mode: R(2), feel: R(4), drum: R(3), pull: R(3) / 2, h: Array.from({ length: bars }, () => { const f = () => ({ h: R(19) - 9, late: R(4) ? undefined : [R(9) - 4, 0, 0] }); return R(3) ? [f()] : [f(), f()]; }) });
  for (let k = 0; k < 4; k++) { const n = 1 + R(40), G = new M.Ground(s); s.motifs[k] = { n, y: Array.from({ length: n }, () => (R(120) - 30) / 10), cut: [0, R(n)], r: R(8), dot: !R(3) }; s.parts.push({ m: k, v: R(2), t: R(M.total(s)), dy: R(9) - 4, flip: !R(3), rev: !R(3) }); }
  const c = M.compile(s); for (const L of [...c.lead, ...c.pad, c.bass]) { let e = -1; for (const n of L) { notes++; if (!(n.d > 0) || n.t < e || n.t + n.d > c.end || !Number.isInteger(n.m) || n.m < 28 || n.m > 100) { nb++; if (nb < 5) console.log('✗', n, e, c.end); } e = n.t + n.d; } } }
console.log('무작위 곡 400개, 음', notes, '이상', nb, ((performance.now() - t0) / 400).toFixed(2) + 'ms/곡');
// 쉼이 든 조각: 두드려 만든 음 셋, 사이는 비어 있다
{ const s = T.song({ h: [[{ h: 0 }], [{ h: 0 }]] }); const G = new M.Ground(s); const y = new Array(24).fill(null); for (const [k, d, st] of [[0, 4, 4], [8, 2, 4], [12, 4, 5]]) for (let q = 0; q < d; q++) y[k + q] = M.phiIn(G.at(k + q).p, st);
  for (const r of [0, 3, 5]) { s.motifs.a = { n: 24, y, cut: [0, 8, 12], dot: 1, r }; s.parts = [{ m: 'a', v: 0, t: 0 }]; console.log('쉼', M.RHY[r].name, M.voiceNotes(s, 0).map(n => n.t + '/' + M.solName(n.s, { h: 0 }, 0) + n.d).join(' ')); } }
