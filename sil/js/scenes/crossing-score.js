// 비발디 RV 522를 바흐가 오르간에 옮긴 BWV 593 1악장의 두 자리. 음은 .project/facts/score.md 2항에서 한 글자씩 옮겼어요(원본: 바흐 전집 38권, 1891년).
// 음이름옥타브/길이, r은 쉼표, +는 함께 누르는 음. {R}은 둘째 건반(뤽포지티프), {O}는 첫째 건반(오버베르크)이나 모두의 소리로 바뀌는 곳이에요.
const A17 = { up: 'E5/8 A4/8 A4/8 E5/8 F5/8 F5/8 F5/8 E5/16 D5/16', in: 'C5/4. C5/8 D5/8 D5/8 D5/8 C5/16 B4/16', lh: 'A4/4 r/8 A4/8 D4/4 r/8 D4/8', pd: 'r/1' };
const RUN = 'C5/16 B4/16 A4/16 B4/16 C5/16 D5/16 E5/16 D5/16';
export const RAW = {
  17: A17, 18: A17,
  19: { up: 'E5/8 A4/8 r/8 E5/8 F5/16 E5/16 F5/8 r/16 D5/16 G5/16 F5/16', in: 'C5/4 r/8 C5/8 A4/4 r/16 D5/8.', lh: 'A4/8 A3/16 B3/16 C4/8 A3/8 D4/8. C4/16 B3/16 A3/16 B3/8', pd: 'r/1' },
  20: { up: 'E5/16 D5/16 E5/8 r/16 C5/16 F5/16 E5/16 D5/16 C5/16 D5/8 r/16 B4/16 E5/16 D5/16', in: 'G4/4 r/16 C5/8. F4/4 r/16 B4/8.', lh: 'C4/8. B3/16 A3/16 G#3/16 A3/8 B3/8. A3/16 G#3/16 F#3/16 G#3/8', pd: 'r/1' },
  21: { up: RUN + ' ' + RUN, in: 'E4/4 r/8 B3/8 E4/4 r/8 B3/8', lh: 'A3/4 r/8 G#3/8 A3/4 r/8 G#3/8', pd: 'r/1' },
  22: { up: RUN + ' C5/8 A4/8 r/8 {O} E5/8', in: 'E4/4 r/8 B3/8 E4/4 r/8 {O} E4/8', lh: 'A3/4 r/8 G#3/8 A3/4 r/8 {O} A3+C4/8', pd: 'r/2 A2/8 B2/8 C3/8 A2/8' },
  23: { up: 'F5/8 Bb4/8 F5/8 Bb4/8 E5/8 Bb4/8 E5/8 Bb4/8', in: 'D4/2 E4/2', lh: 'F3+Bb3/2 G3+Bb3/2', pd: 'D3/2 C#3/2' },
  24: { up: 'E5/8 A4/8 E5/8 A4/8 G#4/8 E4/8 A4/8 E4/8', in: 'E4/4. F4/8 E4/4 r/8 C4/8', lh: 'A3/4. C4/8 B3/4 r/8 A3/8', lo: 'E3/4. A3/8 E3/4 r/8 A3/8', pd: 'C3/4. D3/8 E3/8 D3/8 C3/8 A2/8' },
  25: { up: 'F4/8 A4/8 E4/8 G#4/8 A4/4', in: 'D4/4 D4/4 C4+E4/4', lh: 'B3/4 B3/4 A3/4', lo: 'F3/8 D3/8 E3/4 r/4', pd: 'D3/8 B2/8 E3/8 E2/8 A2/4' },
  55: { up: 'A4/16 r/16 r/8 r/4 r/2', in: 'A3/16 A5/16 E5/16 A5/16 (C#5 A5 E5 A5)x3', pd: 'r/8 A3/8 A3/8 A3/8 A3/8 A3/8 A3/8 A3/8' },
  56: { up: 'r/8 A5/8 A5/16 Bb5/16 A5/8 r/8 F5/8 F5/16 G5/16 F5/8', in: '(D5 A5 F5 A5)x4', pd: '(D4)x8' },
  57: { up: 'r/8 D5/8 D5/16 E5/16 D5/8 r/8 Bb4/8 Bb4/16 C5/16 Bb4/8', in: '(D5 Bb5 F5 Bb5)x4', pd: '(Bb3)x8' },
  58: { up: 'r/8 G5/8 G5/16 A5/16 G5/8 r/8 E5/8 E5/16 F5/16 E5/8', in: '(C5 Bb5 E5 Bb5)x4', pd: '(C4)x8' },
  59: { up: 'r/8 C5/8 C5/16 D5/16 C5/8 r/8 A4/8 A4/16 Bb4/16 A4/8', in: '(C5 A5 F5 A5)x4', pd: '(F3)x8' },
  60: { up: 'r/8 A5/8 A5/16 Bb5/16 A5/8 r/8 F5/8 F5/16 G5/16 F5/8', in: '(Bb4 A5 F5 A5)x4', pd: '(D4)x8' },
  61: { up: 'r/8 D5/8 D5/16 E5/16 D5/8 r/8 Bb4/8 Bb4/16 C5/16 Bb4/8', in: '(Bb4 G5 D5 G5)x4', pd: '(G3)x8' },
  62: { up: 'A4/4 r/8 {O} E5/8 E5/8 D5/8 G#5/8 D5/8', in: 'C#5/8 A4/8 r/8 {O} E4+A4/8 E4+B4/2', lh: 'r/4 r/8 {O} A3+C#4/8 G#3+D4/2', pd: 'A3/8 A2/8 C#3/8 {O} A2/8 E3/2' },
};
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }; export const midi = (s) => { const m = /^([A-G])(#|b)?(-?\d)$/.exec(s); if (!m) throw new Error('음 ' + s); return PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1); };
const dur = (s) => { const d = s.endsWith('.'), n = 4 / +s.replace('.', ''); return d ? n * 1.5 : n; };
// 마디 a부터 z까지(z 포함). b는 첫 마디를 0으로 본 박(4분음표), n은 마디. big은 {O} 뒤
export function read(a, z) {
  const out = []; const big = {};
  for (let n = a; n <= z; n++) for (const v in RAW[n]) { const src = RAW[n][v].replace(/\(([^)]+)\)x(\d+)/g, (_, g, k) => { const t = g.split(' '); return Array(+k).fill(t.map((x) => x + (t.length > 1 ? '/16' : '/8')).join(' ')).join(' '); }).split(/\s+/); let b = (n - a) * 4; for (const w of src) { if (w === '{O}') { big[v] = true; continue; } const [p, d] = w.split('/'), L = dur(d); if (p !== 'r') for (const q of p.split('+')) out.push({ b, d: L, m: midi(q), v, n, big: !!big[v] || (v === 'lo') || (n > 22 && n < 26) }); b += L; } const len = b - (n - a) * 4; if (Math.abs(len - (n === 25 ? 3 : 4)) > 1e-6) throw new Error(`마디 ${n} ${v}: ${len}박`); }
  return out.sort((x, y) => x.b - y.b || x.m - y.m);
}
