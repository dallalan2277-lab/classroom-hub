// 편집을 아무렇게나 이어 해도 곡이 망가지지 않는지: node test/edit.check.mjs [곡 수]
import * as M from '../src/music.js'; import * as E from '../src/edit.js'; import * as Say from '../src/say.js'; import { clean, pack, unpack } from '../src/store.js'; import { ideas } from '../src/ideas.js';
let r = 11; const R = () => (r = (r * 16807) % 2147483647) / 2147483647, I = n => Math.floor(R() * n), pick = L => L[I(L.length)];
let n = 0, bad = 0, did = {}; const ok = (v, w) => { n++; if (!v) { bad++; if (bad < 25) console.log('틀림', w); } };
const OPS = {
  pull(s) { const k = I(M.spans(s).length), c = E.getCell(s, k), j = I(6) - 3, d = pick([1, -1, 2, -2]), q = pick([M.pull, M.pullOne])(c, j, M.strandAt(c, j) + d); if (!q) return false; E.setCell(s, k, q); },
  late(s) { return E.setLate(s, I(M.spans(s).length), I(3), pick([-4, -2, 0, 2, 4, 6]), R() < .3); },
  split(s) { const b = I(s.bars); if (s.h[b].length === 2) E.merge(s, b); else E.split(s, b); },
  draw(s) { const a = I(M.total(s) - 4), len = 2 + I(30), G = new M.Ground(s), y = []; let h = I(16) - 5; for (let k = 0; k < len; k++) { h = M.clamp(h + (R() - .5) * 2.4, M.LO, M.HI); y.push(M.phiIn(G.at(a + k).p, h)); } return !!E.add(s, { n: len, y, cut: [0], r: 0 }, I(2), a); },
  dot(s) { return !!E.dot(s, I(2), I(M.total(s) / 2) * 2, pick([2, 4, 6, 8]), I(19) - 6); },
  rub(s) { const t = I(M.total(s)); return E.rub(s, I(2), t, t + 1 + I(12)); },
  bow(s, p) { return E.bow(s, p, p.t + I(s.motifs[p.m].n), (R() - .5) * 4); }, echo(s, p) { return !!E.echo(s, p, 1 + I(3), I(5) - 2).length; }, move(s, p) { E.move(s, p, I(M.total(s)), I(9) - 4); }, cut(s, p) { return E.cutAt(s, p, p.t + I(s.motifs[p.m].n)); },
  flag(s, p) { E.flag(s, p, pick(['flip', 'rev'])); }, voice(s, p) { E.voice(s, p); }, unlink(s, p) { return E.unlink(s, p); }, remove(s, p) { E.remove(s, p); }, rhythm(s, p) { s.motifs[p.m].r = I(M.RHY.length); }, tapped(s, p) { const t = []; let x = 0; for (let k = 0; k < 3 + I(4); k++) { t.push(x); x += pick([150, 300, 450, 600]); } const g = E.readTaps(t, 60000 / s.tempo); return g ? E.tapped(s, p, g.d) : false; },
  size(s) { return E.resize(s, M.clamp(s.bars + pick([-4, 4]), 4, 32), pick(['same', 'blank'])); }, meter(s) { return E.meter(s, 7 - s.beats); }, mode(s) { s.mode = 1 - s.mode; }, key(s) { s.tonic = I(12) - 5; },
};
const N = +process.argv[2] || 60;
for (let q = 0; q < N; q++) {
  let s = M.blank({ beats: pick([3, 4]), bars: pick([4, 8, 12]), mode: I(2), feel: I(4), drum: I(4) });
  for (let step = 0; step < 45; step++) {
    const k = pick(Object.keys(OPS)), p = pick(s.parts); if (!p && OPS[k].length > 1) continue; const c = E.copy(s), before = JSON.stringify(s); let res;
    try { res = OPS[k](c, p && c.parts[s.parts.indexOf(p)]); } catch (e) { ok(false, k + ' 예외 ' + e.stack.split('\n').slice(0, 3).join(' ')); continue; }
    ok(JSON.stringify(s) === before, k + ': 원래 곡을 건드림'); if (res === false) continue; did[k] = (did[k] || 0) + 1; s = c;
    const end = M.total(s), z = M.compile(s);
    ok(JSON.stringify(clean(JSON.parse(JSON.stringify(s)))) === JSON.stringify(clean(clean(JSON.parse(JSON.stringify(s))))), k + ': 다듬기가 안정되지 않음');
    ok(s.h.length === s.bars && s.dyn.length === s.bars * s.beats, `${k}: 칸 수 ${s.h.length}/${s.bars} 셈여림 ${s.dyn.length}`); ok(s.parts.every(p => s.motifs[p.m] && p.t >= 0 && p.t < end), k + ': 조각 자리 ' + JSON.stringify(s.parts.filter(p => !(s.motifs[p.m] && p.t >= 0 && p.t < end))) + end); ok(Object.keys(s.motifs).every(m => s.parts.some(p => p.m === m)), k + ': 버려진 조각');
    for (const L of [...z.lead, ...z.pad, z.bass]) L.forEach((x, i) => { ok(x.d > 0 && x.t >= 0 && x.t + x.d <= end && Number.isFinite(x.m), `${k}: 음 ${x.t}+${x.d}/${end} ${x.m}`); if (i) ok(L[i - 1].t + L[i - 1].d <= x.t, k + ': 음 겹침'); });
    ok(z.lead.flat().every(x => x.s >= M.LO && x.s <= M.HI), k + ': 음역'); const words = [Say.line(z.lead[0], s.mode, z.G), Say.cell(z.G.sp[0].c, s.mode), ...z.lead[0].slice(0, 5).map(x => Say.note(x, z.lead[0], z.G, s.mode))].join(); ok(!/undefined|NaN|null/.test(words), k + ': 말 ' + words.slice(0, 120));
  }
  const u = unpack(pack(clean(s))); ok(u && JSON.stringify(M.compile(u).lead.map(L => L.map(x => [x.t, x.d, x.m]))) === JSON.stringify(M.compile(clean(s)).lead.map(L => L.map(x => [x.t, x.d, x.m]))), '주소로 옮긴 곡이 다름');
  for (const d of ideas(s, s.parts.length ? 0 : null)) { ok(d.ask && d.song && !/undefined|NaN/.test(d.ask), '만약에 ' + d.ask); const a = M.compile(d.song), b = M.compile(s); ok(JSON.stringify([a.lead, a.pad, a.bass, a.low, a.pluck, a.drum].map(L => L.flat().map(x => [x.t, x.d, x.m, x.k]))) !== JSON.stringify([b.lead, b.pad, b.bass, b.low, b.pluck, b.drum].map(L => L.flat().map(x => [x.t, x.d, x.m, x.k]))) || JSON.stringify(d.song.dyn) !== JSON.stringify(s.dyn) || d.song.tempo !== s.tempo || d.song.band !== s.band, '들리는 차이가 없는 제안: ' + d.ask); }
}
// 단조에서 V의 시가 늦게 남으면 끝까지 반음 올린 시여야 한다
{ const s = M.blank({ mode: 1, bars: 4, h: [[{ h: -2 }], [{ h: 0, late: [2, 2, 2] }], [{ h: 0 }], [{ h: 0 }]] }), P = M.compile(s).pad.flat().filter(x => M.mod(x.m, 12) === 10); ok(!P.length, '늦은 이끎음이 반음 내려감'); ok(M.solAt(-1, new M.Ground(s).at(17), 1) === '솔♯', '늦은 이끎음 이름'); }
console.log(Object.entries(did).map(([k, v]) => k + ' ' + v).join(' · ')); console.log(bad ? `실패 ${bad}/${n}` : `통과: 확인 ${n}번`); process.exit(bad ? 1 : 0);
