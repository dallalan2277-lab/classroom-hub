import assert from 'node:assert/strict';
import { ORDER, blank, P, hits } from '../src/inst.js';
import { starts, barOf, describeBeat, variation } from '../src/studio/patterns.js';
import { makeShare, readShare, sane } from '../src/share.js';

function report(p) {
  const before = structuredClone(p);
  const facts = describeBeat(p);
  assert.deepEqual(p, before);
  assert.deepEqual(describeBeat(p), facts);
  assert.ok(facts.length >= 2 && facts.length <= 4);
  for (const f of facts) {
    assert.ok(f.text.endsWith('요.') && f.cells.length > 0);
    for (const [k, i] of f.cells) assert.ok(ORDER.includes(k) && i >= 0 && i < 16 && Number.isInteger(i));
  }
  return facts;
}
const text = p => report(p).map(f => f.text).join(' ');
const [, rock, house, boom, funk, dnb] = starts.map(s => s.pattern);
assert.deepEqual(hits(rock, 'kick'), [0, 8]);
assert.deepEqual(hits(house, 'openHat'), [2, 6, 10, 14]);
assert.deepEqual(hits(boom, 'kick'), [0, 7, 10]);
assert.deepEqual(hits(funk, 'kick'), [0, 2, 6, 10, 13]);
assert.deepEqual(hits(funk, 'openHat'), [7, 13]);
assert.deepEqual(hits(funk, 'snare').filter(i => funk.snare[i] === 3), [7, 9, 11, 15]);
assert.deepEqual(hits(dnb, 'kick'), [0, 10]);
assert.match(text(blank()), /비어/);
const full = blank();
for (const k of ORDER) full[k].fill(1);
assert.match(text(full), /다섯 줄/);
assert.doesNotMatch(text(full), /백비트|쉬어요|당김음/);
assert.match(text(P({ clap: [3] })), /박수 한 줄/);
assert.match(text(rock), /백비트/);
assert.match(text(house), /네 박/);
assert.match(text(house), /엇박/);
assert.match(text(funk), /유령음/);
assert.match(text(funk), /네 칸/);
assert.match(text(dnb), /두 칸 늦/);
assert.match(text(boom), /당김음/);
assert.doesNotMatch(text(P({ kick: [0, 7, 8], snare: [4, 12] })), /당김음/);
assert.doesNotMatch(text(P({ snare: { 4: 3, 12: 3 } })), /백비트/);
assert.match(text(P({ kick: [0, 12] })), /세 칸을 쉬어요/);
assert.doesNotMatch(text(P({ kick: [0, 12], clap: [15] })), /세 칸을 쉬어요/);
const mixed = P({ clap: { 1: 1, 2: 3, 5: 2, 10: 3 } });
const dynamics = report(mixed).find(f => f.text.includes('세게'));
assert.match(dynamics.text, /세게 찍은 칸이 1개, 여리게 찍은 칸이 2개/);
assert.deepEqual(dynamics.cells.map(([, i]) => i).sort((a,b) => a-b), [2, 5, 10]);
const pair = Object.fromEntries(ORDER.map(k => [k, rock[k].concat(boom[k])]));
assert.deepEqual(barOf(pair, 1), boom);
const sync = report(pair).find(f => f.text.includes('당김음'));
assert.equal(sync.bar, 1);
assert.deepEqual(sync.cells, [['kick', 7], ['kick', 8]]);
assert.equal(report(blank(32)).length, 4);
for (const fixed of [[], ['kick'], ['closedHat', 'snare'], ORDER]) {
  for (const value of [0, .25, .5, .72, .99]) {
    const changed = variation(funk, new Set(fixed), () => value);
    for (const k of fixed) assert.deepEqual(changed[k], funk[k]);
    if (fixed.length !== 5) assert.notDeepEqual(changed, funk);
    assert.ok(hits(changed, 'closedHat').every(i => !changed.openHat[i]));
  }
}

globalThis.location = new URL('https://example.org/beat-school/?teacher&lab');
const old = '#beat=90_16_0000000000000000-1010101010101010-0000000000000000-0000100000001000-1000000010000000';
assert.deepEqual(readShare(old).pattern, rock);
assert.equal(new URL(makeShare(readShare(old))).hash, old);
for (const pattern of [pair, mixed, funk, blank(), full]) {
  for (const kit of ['studio', 'electro', 'body']) {
    const song = { bpm: 124, steps: pattern.kick.length, pattern, kit, swing: .48 };
    const url = new URL(makeShare({ ...song, line: 'not-in-url' }));
    assert.equal(url.search, '');
    assert.ok(!url.hash.includes('not-in-url'));
    assert.deepEqual(readShare(url.hash), song);
  }
}
for (const bad of ['#beat=100_16_----', old.slice(0, -5), old.replace('-1000100000', '-10x0100000').replace('0000100000001000', '00001000000010x0'), '#beat=90_32_' + old.split('_')[2], '#beat=%E0']) assert.equal(readShare(bad), null);
// 깨진 저장값
const base = { steps: 16, pattern: blank(), bpm: 100, kit: 'studio', swing: 0, words: [], line: '' };
for (const bad of [null, 3, 'x', [], {}, { pattern: null, words: 1, line: 2 }, { pattern: { kick: 'aa' }, steps: 'x', bpm: 'y', swing: 'z', kit: 7 }]) assert.deepEqual(sane(bad, base), { ...base });
assert.deepEqual(sane({ ...base, steps: 32, pattern: pair, bpm: 300, words: ['a', 1] }, base), { ...base, steps: 32, pattern: pair, bpm: 180, words: ['a'] });
console.log('작업실 시험 통과 · 설명과 근거, 장르, 잠금, 한두 마디, 옛 주소와 새 주소');
