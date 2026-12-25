// 소리 분석(화면·브라우저와 무관한 순수 계산). node로 시험할 수 있다: node test/sound.check.mjs
// 음높이: 정규화 자기상관(McLeod). 코드: 네 줄의 실제 음과 배음 자리를 견주는 방식.

export const hzToMidi = (f) => 69 + 12 * Math.log2(f / 440);
export const midiToHz = (m) => 440 * 2 ** ((m - 69) / 12);

export function rms(x, a = 0, n = x.length) {
  let e = 0; for (let i = a; i < a + n; i++) e += x[i] * x[i];
  return Math.sqrt(e / n);
}

const half = new Float32Array(4096);
const curve = new Float32Array(1200);
// x의 앞에서부터 n개로 음높이를 잰다. 반으로 줄인 소리에서 자리를 찾고, 원래 소리로 정밀하게 다듬는다.
// 돌려주는 값: { hz, clarity(0~1, 또렷한 정도), rms }
export function detectPitch(x, sr, n = 2048, fmin = 185, fmax = 1150) {
  const level = rms(x, 0, n), out = { hz: 0, clarity: 0, rms: level };
  if (level < 1e-5) return out;
  const D = n > 2048 ? 4 : 2, m = n / D | 0, hr = sr / D;    // 긴 창은 더 성기게 훑고, 정밀한 자리는 아래에서 원래 소리로 찾는다
  if (D === 2) for (let i = 0; i < m; i++) half[i] = (x[2 * i] + x[2 * i + 1]) * 0.5;
  else for (let i = 0; i < m; i++) half[i] = (x[4 * i] + x[4 * i + 1] + x[4 * i + 2] + x[4 * i + 3]) * 0.25;
  const lo = Math.max(2, Math.floor(hr / fmax) - 1), hi = Math.min(m >> 1, Math.ceil(hr / fmin) + 1);
  const nsdf = (buf, len, lag) => {
    let r = 0, e = 0; const w = len - lag;
    for (let i = 0; i < w; i++) { const a = buf[i], b = buf[i + lag]; r += a * b; e += a * a + b * b; }
    return e > 0 ? 2 * r / e : 0;
  };
  for (let l = lo; l <= hi; l++) curve[l] = nsdf(half, m, l);
  // 봉우리들 중 가장 높은 값의 90%를 넘는 첫 봉우리 = 기본음(한 옥타브 낮게 듣는 실수를 막는다)
  let top = 0;
  for (let l = lo + 1; l < hi; l++) if (curve[l] > curve[l - 1] && curve[l] >= curve[l + 1] && curve[l] > top) top = curve[l];
  if (top < 0.3) return out;
  let pick = 0;
  for (let l = lo + 1; l < hi; l++) if (curve[l] > curve[l - 1] && curve[l] >= curve[l + 1] && curve[l] >= top * 0.9) { pick = l; break; }
  let best = pick * D, bv = -1;
  for (let l = pick * D - D - 1; l <= pick * D + D + 1; l++) { const v = nsdf(x, n, l); if (v > bv) { bv = v; best = l; } }
  // 성기게 훑으면 높고 밝은 소리의 짧은 주기를 놓쳐 한 옥타브(또는 그 위 배음) 낮게 듣는 일이 있다. 원래 소리에서 더 짧은 자리를 짧은 것부터 한 번 더 본다
  for (const q of [4, 3, 2, 1.5]) {
    const at = best / q; if (at < sr / fmax) continue;
    let hv = -1, hb = 0; for (let l = Math.max(2, Math.floor(at) - 1); l <= at + 2; l++) { const v = nsdf(x, n, l); if (v > hv) { hv = v; hb = l; } }
    if (hv >= bv * 0.93) { best = hb; bv = hv; break; }
  }
  const a = nsdf(x, n, best - 1), b = bv, c = nsdf(x, n, best + 1), d = a - 2 * b + c;
  const shift = d < 0 ? Math.max(-0.5, Math.min(0.5, (a - c) / (2 * d))) : 0;
  out.hz = sr / (best + shift);
  out.clarity = Math.max(0, Math.min(1, b - (a - c) * shift / 4));
  return out;
}

// 한 주파수의 세기(양 끝을 줄인 창으로). 삼각함수를 표본마다 셈하지 않아 느린 휴대폰에서도 가볍다
let taper = null;
function strength(x, n, sr, hz) {
  if (taper?.length !== n) { taper = new Float32Array(n); for (let i = 0; i < n; i++) taper[i] = 1 - Math.cos(2 * Math.PI * i / n); }
  const k = 2 * Math.cos(2 * Math.PI * hz / sr); let a = 0, b = 0;
  for (let i = 0; i < n; i++) { const c = x[i] * taper[i] + k * a - b; b = a; a = c; }
  return Math.sqrt(Math.max(0, a * a + b * b - k * a * b)) / n;
}
// 두 줄을 함께 튕기면(솔·도는 3:2, 미·라는 4:3) 둘이 함께 되풀이되는 낮은 음 하나로 재어진다.
// 정말 그 음을 내는 줄이라면 있어야 할 배음(1·5·7번째)이 모두 비어 있으면 두 줄이 울린 것이다.
export function hollow(x, sr, n, hz) {
  const a = [0]; for (let k = 1; k <= 7; k++) a.push(strength(x, n, sr, k * hz));
  return Math.max(a[1], a[5], a[7]) < Math.max(...a) * 0.1;
}
// 조율할 때 재는 법: 두 배 긴 창으로 더 곱게, 많이 풀린 줄까지
export const TUNE_N = 4096;
export function tunePitch(x, sr) {
  const p = detectPitch(x, sr, TUNE_N, 98, 760);
  return { midi: p.hz ? hzToMidi(p.hz) : 0, clarity: p.clarity, rms: p.rms, mixed: p.hz > 0 && p.hz < 205 && p.clarity > 0.9 && hollow(x, sr, TUNE_N, p.hz) };
}

// ── 친 순간 찾기 ──
// 256개(약 5ms)씩 넣으면, 줄을 친 순간에 { at(초), level }을 돌려준다(약 70ms 뒤에 알려 주고, 시각은 친 때로 되돌려 적는다).
// 울리는 소리 위에 약하게 올려쳐도 알아채도록, 앞 40ms와 뒤 40ms의 평균 크기를 낮은 소리·높은 소리에서 따로 견준다.
const AHEAD = 8, SPAN = 6;
export function createOnset({ sr, gate = 0.0035, hold = 0.07 } = {}) {
  const M = 40, band = (from, to, min) => ({ k: Math.exp(-2 * Math.PI * from / sr), c: 1 - Math.exp(-2 * Math.PI * to / sr), min, h1: 0, p1: 0, h2: 0, p2: 0, l1: 0, l2: 0, floor: min, v: new Float32Array(M) });
  const low = band(190, 1400, 0.002), high = band(2000, 6000, 0.0004);
  const nov = new Float32Array(M), lev = new Float32Array(M), times = new Float64Array(M);
  let n = 0, lastAt = -1, peak = 0;
  const feed = (b, x) => {
    let e = 0;
    for (let i = 0; i < x.length; i++) {
      b.h1 = b.k * (b.h1 + x[i] - b.p1); b.p1 = x[i];
      b.h2 = b.k * (b.h2 + b.h1 - b.p2); b.p2 = b.h1;
      b.l1 += b.c * (b.h2 - b.l1); b.l2 += b.c * (b.l1 - b.l2);
      e += b.l2 * b.l2;
    }
    const v = Math.sqrt(e / x.length);
    b.v[n % M] = v;
    // 교실 소음 크기: 처음 0.2초로 잡고, 조용해지면 빨리, 시끄러워지면 아주 천천히 따라간다(울리는 줄을 소음으로 세지 않게)
    b.floor = n < 40 ? (n ? b.floor + (v - b.floor) / (n + 1) : v) : b.floor + (v - b.floor) * (v < b.floor ? 0.03 : 0.0001);
    b.floor = Math.max(b.min * 0.2, b.floor);
  };
  const mean = (b, from, len) => { let s = 0; for (let i = 0; i < len; i++) s += b.v[(from + i) % M]; return s / len; };
  return {
    get floor() { return low.floor; },
    get level() { return low.v[(n + M - 1) % M]; },
    reset() { n = 0; lastAt = -1; },
    push(x, at) {
      feed(low, x); feed(high, x); times[n % M] = at;
      const c = n - AHEAD + 1;   // 이 자리를 '친 순간'으로 가정하고 앞뒤를 견준다
      let v = 0;
      if (c >= 10) {
        // 두 대역이 함께 커진 정도(로그)를 더한다. 소음만큼은 미리 뺀다
        for (const b of [low, high]) {
          const net = (q) => Math.sqrt(Math.max(0, q * q - b.floor * b.floor)) + b.floor * 0.35;
          v += Math.max(-0.12, Math.min(4, Math.log(net(mean(b, c, AHEAD)) / net(mean(b, c - 9, 8)))));
        }
        const raw = mean(low, c, AHEAD) / (mean(low, c - 9, 8) + 1e-9), rawHigh = mean(high, c, AHEAD) / (mean(high, c - 9, 8) + 1e-9);
        v = raw * rawHigh > 1.35 ? v / 0.31 : 0;   // 울림이 줄어드는 동안의 작은 출렁임은 뺀다
        lev[c % M] = mean(low, c, AHEAD);
      }
      nov[((c % M) + M) % M] = v;
      n++;
      peak *= 0.9994;            // 가장 크게 친 소리를 3~4초쯤 기억한다
      const m = c - SPAN;       // 앞뒤 30ms에서 가장 크게 뛴 자리만 고른다
      if (m < 10) return null;
      const top = nov[m % M];
      if (top < 1 || times[m % M] - lastAt < hold) return null;
      for (let i = 1; i <= SPAN; i++) if (nov[(m + i) % M] > top || nov[(m - i) % M] >= top) return null;
      if (lev[m % M] < Math.max(gate, low.floor * 2, peak * 0.14)) return null;
      // 커지기 시작한 자리로 시각을 다듬는다
      const before = mean(low, m - 7, 6), after = lev[m % M]; let k = m - 3;
      while (k < m + 5 && low.v[k % M] < before + (after - before) * 0.4) k++;
      lastAt = times[k % M];
      peak = Math.max(peak, after);
      return { at: lastAt, level: after };
    },
  };
}

// ── 코드 알아보기 ──
export const FFT_N = 8192;
let tw = null, win = null;
const re = new Float32Array(FFT_N), im = new Float32Array(FFT_N);
export const mag = new Float32Array(FFT_N / 2);
export function spectrum(x) {
  const N = FFT_N;
  if (!tw) {
    tw = new Float32Array(N);
    for (let i = 0; i < N / 2; i++) { tw[2 * i] = Math.cos(2 * Math.PI * i / N); tw[2 * i + 1] = -Math.sin(2 * Math.PI * i / N); }
    win = new Float32Array(N); for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (N - 1));
  }
  for (let i = 0; i < N; i++) { re[i] = (x[i] || 0) * win[i]; im[i] = 0; }
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const t = re[i]; re[i] = re[j]; re[j] = t; } }
  for (let s = 2; s <= N; s <<= 1) {
    const h = s >> 1, step = N / s;
    for (let i = 0; i < N; i += s) for (let k = 0; k < h; k++) {
      const c = tw[2 * k * step], d = tw[2 * k * step + 1], a = i + k, b = a + h;
      const tr = re[b] * c - im[b] * d, ti = re[b] * d + im[b] * c;
      re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
    }
  }
  for (let i = 0; i < N / 2; i++) mag[i] = Math.hypot(re[i], im[i]);
  return mag;
}

const LOW = 54, BINS = 38;               // 반음 칸: F♯3 ~ 약 G6
const vec = new Float32Array(BINS);
const HARM = [[0, 1], [12, 0.62], [19, 0.4], [24, 0.26], [28, 0.16]];   // 배음까지의 반음 거리와 세기
function folded(sr, cents) {
  vec.fill(0);
  for (let s = 0; s < BINS; s++) {
    const f = midiToHz(LOW + s + cents / 100), a = Math.max(1, Math.round(f * 2 ** (-0.38 / 12) * FFT_N / sr)), b = Math.round(f * 2 ** (0.38 / 12) * FFT_N / sr);
    let v = 0; for (let i = a; i <= b; i++) if (mag[i] > v) v = mag[i];
    vec[s] = Math.sqrt(v);               // 큰 줄 하나가 나머지를 가리지 않게 눌러 준다
  }
  let sum = 0; for (let s = 0; s < BINS; s++) sum += vec[s];
  const base = sum / BINS * 0.55; let e = 0;
  for (let s = 0; s < BINS; s++) { vec[s] = Math.max(0, vec[s] - base); e += vec[s] * vec[s]; }
  e = Math.sqrt(e) || 1; for (let s = 0; s < BINS; s++) vec[s] /= e;
}
export function chordTemplate(midis) {
  const t = new Float32Array(BINS);
  for (const m of midis) for (const [d, g] of HARM) { const s = m - LOW + d; if (s >= 0 && s < BINS) t[s] = Math.max(t[s], g) + Math.min(t[s], g) * 0.35; }
  let e = 0; for (const v of t) e += v * v; e = Math.sqrt(e) || 1;
  for (let s = 0; s < BINS; s++) t[s] /= e;
  return t;
}
// 후보 코드들 중 어느 것에 가장 가까운지. cents = 악기 전체가 어긋난 정도
export function scoreChords(x, sr, templates, cents = 0) {
  spectrum(x); folded(sr, cents);
  return templates.map((t) => { let d = 0; for (let s = 0; s < BINS; s++) d += t[s] * vec[s]; return d; });
}
