// 들은 소리를 우쿨렐레의 줄과 프렛으로 풀이한다(순수 계산).
export const OPEN = [67, 60, 64, 69];           // 4번 줄 솔, 3번 줄 도, 2번 줄 미, 1번 줄 라
const SOL = ['도', '도♯', '레', '미♭', '미', '파', '파♯', '솔', '솔♯', '라', '시♭', '시'];
export const solName = (midi) => SOL[((Math.round(midi) % 12) + 12) % 12];

// 조율: 가장 가까운 줄과 어긋난 정도(센트). 줄이 많이 풀려 있어도 안내할 수 있게 넓게 본다.
export function nearestString(midi, lowG = false) {
  let best = 0, bd = 1e9;
  OPEN.forEach((o, i) => { const t = lowG && i === 0 ? o - 12 : o, d = Math.abs(midi - t); if (d < bd) { bd = d; best = i; } });
  const t = OPEN[best] - (lowG && best === 0 ? 12 : 0);
  return { si: best, cents: (midi - t) * 100 };
}

// 코드 확인: si번째 줄을 튕겼을 때 나야 할 음과 견준다.
//  ok 맞음 | open 안 눌림 | fret 다른 프렛 | other 다른 줄 | off 음이 애매함
export function readString(midi, si, frets) {
  const want = OPEN[si] + frets[si], diff = midi - want;
  if (Math.abs(diff) <= 0.45) return { kind: 'ok', cents: diff * 100 };
  const near = Math.round(midi);
  // 다른 줄에서 나야 할 음과 꼭 같으면 줄을 잘못 튕겼을 가능성이 크다
  const other = OPEN.findIndex((o, i) => i !== si && Math.abs(midi - (o + frets[i])) <= 0.4);
  const fret = near - OPEN[si];
  if (fret === 0 && frets[si] > 0) return { kind: 'open', fret: 0, other };
  if (fret >= 0 && fret <= 5 && Math.abs(fret - frets[si]) <= 2) return { kind: 'fret', fret, move: frets[si] - fret, other };
  if (other >= 0) return { kind: 'other', other };
  if (fret > 0 && fret <= 12) return { kind: 'fret', fret, move: frets[si] - fret, other };
  return { kind: 'off', heard: near };
}

// 두 코드 사이에서 손가락마다 할 일
//  stay 그대로 | slide 같은 줄에서 밀기 | move 다른 자리로 | lift 떼기 | press 새로 누르기
export function moves(a, b) {
  const at = (c) => { const m = {}; c.fingers.forEach((f, i) => { if (f) (m[f] ||= []).push({ si: i, fret: c.frets[i] }); }); return m; };
  const A = at(a), B = at(b), out = [];
  const same = (p, q) => p.length === q.length && p.every((x, i) => x.si === q[i].si && x.fret === q[i].fret);
  for (const f of [1, 2, 3, 4]) {
    if (!A[f] && !B[f]) continue;
    if (A[f] && B[f]) {
      const kind = same(A[f], B[f]) ? 'stay' : A[f].length === 1 && B[f].length === 1 && A[f][0].si === B[f][0].si ? 'slide' : 'move';
      out.push({ f, kind, from: A[f], to: B[f] });
    } else out.push(A[f] ? { f, kind: 'lift', from: A[f] } : { f, kind: 'press', to: B[f] });
  }
  return out;
}

const median = (v) => { const s = [...v].sort((a, b) => a - b), n = s.length; return n ? (n % 2 ? s[n >> 1] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0; };
export { median };

// 박자: 친 시각들과 쳐야 할 시각들을 짝짓는다. 기기마다 다른 소리 지연은 가운데값으로 빼고 고른 정도만 본다.
//  slots [{ t, hit }], taps [t], span = 한 칸 길이(초)
export function readTiming(slots, taps, span, lag = null) {
  const win = Math.min(0.24, span * 0.5), want = slots.filter((s) => s.hit), near = [];
  const pair = (shift) => {
    const used = new Set(), res = [];
    for (const s of want) {
      let best = -1, bd = win;
      taps.forEach((t, i) => { const d = Math.abs(t - shift - s.t); if (!used.has(i) && d < bd) { bd = d; best = i; } });
      if (best >= 0) { used.add(best); res.push({ slot: s, off: taps[best] - s.t }); } else res.push({ slot: s, off: null });
    }
    return { res, extra: taps.length - used.size };
  };
  let shift = lag;
  if (shift == null) {
    // 지연 후보를 5ms씩 훑어 가장 많이, 가장 고르게 맞는 값을 고른다
    let bestScore = -1; shift = 0;
    for (let s = -0.06; s <= Math.min(0.26, span * 0.9); s += 0.005) {
      let score = 0;
      for (const w of want) { let bd = 9; for (const t of taps) bd = Math.min(bd, Math.abs(t - s - w.t)); score += Math.max(0, 1 - bd / 0.07); }
      if (score > bestScore + 1e-6) { bestScore = score; shift = s; }
    }
    pair(shift).res.forEach((r) => { if (r.off != null) near.push(r.off); });
    if (near.length) shift = median(near);
  }
  const { res, extra } = pair(shift);
  const got = res.filter((r) => r.off != null).map((r) => ({ t: r.slot.t, d: r.off - shift }));
  const spread = got.length ? Math.sqrt(got.reduce((s, g) => s + g.d * g.d, 0) / got.length) : 0;
  // 갈수록 빨라지는지(음수) 느려지는지(양수): 한 마디쯤(2초)마다 밀리는 정도
  let drift = 0;
  if (got.length >= 6) {
    const mt = got.reduce((s, g) => s + g.t, 0) / got.length, md = got.reduce((s, g) => s + g.d, 0) / got.length;
    let a = 0, b = 0; for (const g of got) { a += (g.t - mt) * (g.d - md); b += (g.t - mt) ** 2; }
    // 손 흔들림만으로도 기울기는 생긴다. 흔들림에 견주어 뚜렷할 때(표준오차의 3.3배)만 말한다
    const k = b ? a / b : 0, rest = got.reduce((s, g) => s + (g.d - md - k * (g.t - mt)) ** 2, 0), se = Math.sqrt(rest / Math.max(1, got.length - 2) / (b || 1));
    drift = Math.abs(k) > se * 3.3 ? k * 2 : 0;
  }
  return { lag: shift, hits: res.map((r) => ({ t: r.slot.t, i: r.slot.i, d: r.off == null ? null : r.off - shift })), missed: res.filter((r) => r.off == null).length, extra, spread, drift, total: want.length };
}
