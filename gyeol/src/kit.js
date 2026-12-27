// 드럼 세트 소리: 녹음 없이 계산으로 만든다(beat-school의 만드는 방법을 옮겨 줄인 것).
const tau = Math.PI * 2;
export function kit(C) {
  const sr = C.sampleRate; let r = 77; const rnd = () => (r = (r * 16807) % 2147483647) / 1073741823.5 - 1;
  const mode = (d, hz, amp, dec, bend = 0, fall = .018) => { let ph = 0, a = amp, b = bend; const st = tau * hz / sr, dn = Math.exp(-1 / (sr * fall)), dp = Math.exp(-1 / (sr * dec)), e = Math.min(d.length, 7 * dec * sr); for (let i = 0; i < e; i++) { d[i] += a * Math.sin(ph); ph += st * (1 + b); a *= dp; b *= dn; } };
  const hiss = (d, lo, hi, amp, dec, at = 0) => { const a = 1 - Math.exp(-tau * lo / sr), b = 1 - Math.exp(-tau * hi / sr), dp = Math.exp(-1 / (sr * dec)), s = Math.round(at * sr), e = Math.min(d.length, s + 7 * dec * sr); let l = 0, h = 0, m = amp; for (let i = s; i < e; i++) { const x = rnd(); l += a * (x - l); h += b * (x - h); d[i] += (h - l) * m; m *= dp; } };
  const make = (len, peak, f) => { const b = C.createBuffer(1, Math.ceil(sr * len), sr), d = b.getChannelData(0); f(d); let pk = .001; for (let i = 0; i < d.length; i++) { d[i] *= Math.min(1, i / (sr * .0005), (d.length - 1 - i) / (sr * .015)); pk = Math.max(pk, Math.abs(d[i])); } for (let i = 0; i < d.length; i++) d[i] *= peak / pk; return b; };
  return {
    low: make(.7, .95, d => { mode(d, 56, 1, .107, 1.65, .016); mode(d, 91, .42, .069, .65); mode(d, 143, .26, .048, .53); mode(d, 217, .16, .038, .22); hiss(d, 140, 620, .9, .038); hiss(d, 1150, 5400, .7, .007); }),
    high: make(.5, .72, d => { mode(d, 197, .88, .063, .17); mode(d, 322, .55, .044, .11); mode(d, 448, .2, .034, .06); hiss(d, 320, 2450, 1.05, .064); hiss(d, 1800, 11200, 1.1, .077, .002); hiss(d, 1300, 7100, 1, .012); }),
    tick: make(.16, .34, d => { for (const f of [2711, 3889, 5209, 5663, 6491, 7207, 8179, 9137, 10211]) if (f < sr * .48) mode(d, f, .063, .02 * (.6 + .4 * Math.abs(rnd()))); hiss(d, 4690, 18900, 1.55, .022); hiss(d, 3160, 16500, .8, .012); }),
  };
}
