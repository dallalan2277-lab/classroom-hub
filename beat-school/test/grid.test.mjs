// 칸 판: 무늬를 통째로 바꾼 뒤(set·clear)에도 소리와 북이 읽는 pattern이 화면의 칸과 같아야 한다
import assert from 'node:assert/strict';
import { P, hits } from '../src/inst.js';

const node = () => ({
  nodeType: 1, dataset: {}, className: '', children: [], style: { setProperty() {} }, tabIndex: -1,
  classList: { toggle() {}, add() {}, remove() {} }, addEventListener() {}, setAttribute() {},
  append(...n) { this.children.push(...n); }, replaceChildren(...n) { this.children = n; },
  querySelectorAll: () => [], querySelector: () => null,
});
globalThis.document = { createElement: node, createTextNode: t => ({ nodeType: 3, t }) };
const { createGrid } = await import('../src/grid.js');

const BASE = P({ kick: [0, 8], snare: [4, 12] });
const seen = [];
const g = createGrid({ audio: { playing: true }, lanes: ['snare', 'kick'], pattern: BASE,
  onChange: () => seen.push(hits(g.pattern, 'kick')) });
const shown = k => Array.from({ length: 16 }, (_, i) => i).filter(i => +g.cell(k, i).dataset.v);
const agree = () => { for (const k of ['snare', 'kick']) assert.deepEqual(hits(g.pattern, k), shown(k)); };

g.toggle('kick', 5); agree();
assert.deepEqual(hits(g.pattern, 'kick'), [0, 5, 8]);
g.set(BASE); agree();                                   // '처음 비트로'
assert.deepEqual(hits(g.pattern, 'kick'), [0, 8]);
g.toggle('kick', 0); g.toggle('snare', 6); agree();     // 되돌린 다음에 바꾼 칸
assert.deepEqual(seen.at(-1), [8]);
assert.deepEqual(hits(BASE, 'kick'), [0, 8]);           // 원본 비트는 그대로
g.clear(); agree();
g.toggle('kick', 3); agree();
g.set(P({ kick: [0] }, 8), 8); assert.equal(g.pattern.kick.length, 8);
g.mute('kick', true); assert.deepEqual(g.muted, { kick: true });
g.mute('kick', false); assert.deepEqual(g.muted, {});
console.log('grid: ok');
