// 코드표(위에서 본 지판). 줄은 왼쪽부터 4·3·2·1번
import { s } from './dom.js';
import { STRINGS } from '../data/music.js';
export function chordBox(c, { cls = '' } = {}) {
  const top = Math.max(...c.frets) > 4 ? Math.max(...c.frets) - 3 : 1, X = (i) => 14 + i * 20, Y = (f) => 18 + f * 21, rows = 4;
  const el = s('svg', { viewBox: '0 0 88 110', class: `cbox ${cls}`.trim(), role: 'img', 'aria-label': `${c.name} 코드표: ${c.frets.map((f, i) => `${STRINGS[i].ko} 줄 ${f ? `${f}프렛` : '안 누름'}`).join(', ')}` });
  for (let f = 0; f <= rows; f++) el.append(s('line', { x1: X(0), x2: X(3), y1: Y(f), y2: Y(f), class: f === 0 && top === 1 ? 'cb-nut' : 'cb-fret' }));
  STRINGS.forEach((st, i) => {
    el.append(s('line', { x1: X(i), x2: X(i), y1: Y(0), y2: Y(rows), class: 'cb-string' }));
    if (!c.frets[i]) el.append(s('circle', { cx: X(i), cy: 9, r: 4, class: 'cb-open' }));
  });
  if (top > 1) { const t = s('text', { x: 2, y: Y(0) + 15, class: 'cb-num' }); t.textContent = top; el.append(t); }
  const b = c.barre;
  if (b) el.append(s('line', { x1: X(b.from), x2: X(b.to), y1: Y(b.fret - top) + 10.5, y2: Y(b.fret - top) + 10.5, class: 'cb-barre' }));
  c.frets.forEach((f, i) => {
    if (!f) return;
    const y = Y(f - top) + 10.5, t = s('text', { x: X(i), y: y + 4.6, class: 'cb-finger' });
    t.textContent = c.fingers[i];
    el.append(s('circle', { cx: X(i), cy: y, r: 8.6, class: 'cb-dot' }), t);
  });
  return el;
}
