// 공유 주소: #beat=빠르기_칸수_열린햇-닫힌햇-박수-스네어-킥 (예전 주소와 같은 형식). 세기·흔들기·음색은 뒤에 덧붙여 옛 화면에서도 열린다
import { ORDER, blank } from './inst.js';
import { clamp } from './util.js';
export function readShare(hash = location.hash) {
  let s; try { s = decodeURIComponent(hash.replace(/^#/, '')).split('?')[0]; } catch { return null; } // 주소가 잘려서 깨진 글자가 와도 멈추지 않는다
  if (!s.startsWith('beat=')) return null; const [b, n, rows, ...ext] = s.slice(5).split('_'), steps = +n === 32 ? 32 : 16, r = (rows || '').split('-'); if (r.length !== 5 || r.some((x) => x.length !== steps || /[^01]/.test(x))) return null; // 중간이 잘린 주소로 빈 비트를 열지 않는다
  const p = blank(steps); ORDER.forEach((k, j) => { for (let i = 0; i < steps; i++) p[k][i] = r[j][i] === '1' ? 1 : 0; }); const out = { bpm: clamp(parseInt(b, 10) || 100, 60, 180), steps, pattern: p, swing: 0, kit: 'studio' };
  for (const x of ext) { const v = x.slice(1); if (x[0] === 's') out.swing = clamp(parseInt(v, 10) || 0, 0, 100) / 100; if (x[0] === 'k') out.kit = ['studio', 'electro', 'body'][+v] || 'studio'; if (x[0] === 'a') { const a = v.split('-'); ORDER.forEach((k, j) => { for (let i = 0; i < steps; i++) if (p[k][i] && (a[j]?.[i] === '2' || a[j]?.[i] === '3')) p[k][i] = +a[j][i]; }); } }
  return out;
}
export function makeShare({ bpm, steps, pattern, swing = 0, kit = 'studio' }) {
  const row = (f) => ORDER.map((k) => Array.from({ length: steps }, (_, i) => f(pattern[k]?.[i] || 0)).join('')).join('-'); let s = `#beat=${Math.round(bpm)}_${steps}_${row((v) => (v ? 1 : 0))}`; if (ORDER.some((k) => pattern[k]?.some((v) => v > 1))) s += `_a${row((v) => v)}`; if (swing > .005) s += `_s${Math.round(swing * 100)}`; const i = ['studio', 'electro', 'body'].indexOf(kit); if (i > 0) s += `_k${i}`; return location.href.split(/[?#]/)[0] + s;
}
// 기기에 저장해 둔 비트를 쓸 수 있는 꼴로 다듬는다. 깨진 값은 빈칸이나 기본값으로 둔다
export function sane(b, base) {
  if (!b || typeof b !== 'object') return { ...base }; const steps = b.steps === 32 ? 32 : 16, p = blank(steps);
  for (const k of ORDER) for (let i = 0; i < steps; i++) p[k][i] = [1, 2, 3].includes(b.pattern?.[k]?.[i]) ? b.pattern[k][i] : 0;
  return { ...base, ...b, steps, pattern: p, bpm: clamp(Math.round(b.bpm) || 100, 60, 180), swing: clamp(+b.swing || 0, 0, 1), kit: ['studio', 'electro', 'body'].includes(b.kit) ? b.kit : 'studio', words: Array.isArray(b.words) ? b.words.filter((w) => typeof w === 'string') : [], line: typeof b.line === 'string' ? b.line : '' };
}
