// Offline render, sound features and trait checks for the learning mode.
// Nothing here touches the DOM or the audio context: the same file runs in the
// page and in Node (see eval.check.mjs). The render uses the voice of the live
// synth, so a patch that is judged here is the sound the student hears, before
// the room and the limiter.
import { SynthDSP } from '../audio/synth-dsp.js';
import { defaults } from '../audio/parameters.js';

// Render used for judging: key 55 held for `hold` seconds, then `tail` seconds
// of release. Checks that look at slow movement pass { hold: 4 }.
export const EVAL = { rate: 48000, note: 55, hold: 2, tail: 4 };

// Thresholds of the traits. Times in seconds, pitch in semitones, levels in dB,
// cutoff movement in octaves, level movement as a share of the level (1 = all of it).
export const T = {
  dark: 400,          // spectral centroid, Hz: at or below, the high part is gone
  tonalHi: 0.8,       // at or above: a clear pitch
  tonalLo: 0.45,      // at or below: hardly any pitch
  quiet: -35,         // peak level below this cannot be judged
  open: -30,          // a door that lets this much through can still be heard behind
  home: 0.5,          // allowed distance of the pitch centre from the played key
  f0: 1.0,            // allowed distance of the measured pitch from the played key
  attack: [0.25, 0.8],   // a slow start that still gets there well before the key is let go
  tail: [1.0, 3.3],      // rings on after the key is let go, but not for ever
  noise: 0.12,           // so much of a clear wave (against the noise) still counts as noise
  length: [0.02, 0.3],   // a short hit
  siren: { rate: [0.25, 1.6], width: 8 },
  wobble: { rate: [2.8, 7], width: 1.2, floor: 1100, dim: 230 },   // brightness between dim and floor
  keep: -10,                                                       // dB under the peak at key-up: still a held sound
  chop: { rate: [6, 18], width: 0.5 },
  still: { pitch: 0.4, cut: 0.3, level: 0.12 }   // movement up to here counts as none
};

const db = value => 20 * Math.log10(Math.max(value, 1e-9));

// ------------------------------------------------------------------- render
// How much noise and how much of the waves with a pitch go into the filter.
// (A short or darkened noise is still noise: its spectrum cannot always tell.)
// wah: how far the LFO moves the filter dial (the filter itself may be up against its limit and not move).
const mixOf = p => ({ noise: p.oscillator_noise_amplitude, tone: Math.max(p.oscillator_saw_amplitude, p.oscillator_pulse_amplitude), wah: Math.abs(p.filter_lfo_amount) });
function startRender(patch, opts) {
  const rate = opts?.rate ?? EVAL.rate, note = opts?.note ?? EVAL.note;
  const hold = opts?.hold ?? EVAL.hold, tail = opts?.tail ?? EVAL.tail;
  const voice = new SynthDSP(rate, { ...defaults, ...patch });
  const total = Math.round((hold + tail) * rate), off = Math.round(hold * rate);
  // What the voice really used, once per millisecond: the pitch offset (semitones),
  // the filter cutoff and the level (both measured from their dials: octaves and a
  // share of the level). Each lane also keeps the lowest and highest value inside
  // the millisecond (an audio-rate LFO hides between the samples of the trace).
  const every = Math.round(rate / 1000), points = Math.ceil(total / every);
  const x = new Float32Array(total), dial = Math.max(1e-6, voice.volume);
  const lane = () => ({ trace: new Float32Array(points), tmin: new Float32Array(points).fill(99), tmax: new Float32Array(points).fill(-99) });
  const pitch = lane(), cut = lane(), level = lane(), lanes = [pitch, cut, level];
  let i = 0, point = -1, left = 0;
  voice.on('eval', note);
  return {
    total,
    result: { x, ...pitch, cut, level, mix: mixOf({ ...defaults, ...patch }), hold, tail, rate, note },
    run(until) {
      const end = Math.min(total, until);
      for (; i < end; i++) {
        if (i === off) voice.off('eval');
        x[i] = voice.step();
        const fresh = left === 0;
        if (fresh) { point++; left = every; }
        left--;
        for (let l = 0; l < 3; l++) {
          const to = lanes[l], v = l === 0 ? voice.offset : l === 1 ? (voice.cutoff - voice.cutoffDial) * 10 : voice.volume / dial;
          if (fresh) to.trace[point] = v;
          if (v < to.tmin[point]) to.tmin[point] = v;
          if (v > to.tmax[point]) to.tmax[point] = v;
        }
      }
      return i;
    }
  };
}

// → { x, trace, tmin, tmax, cut, level, hold, tail, rate, note }
export function renderPatch(patch, opts = EVAL) {
  const job = startRender(patch, opts);
  job.run(job.total);
  return job.result;
}

// Hands the thread back between slices, so a render never blocks input.
let channel = null;
const waiting = [];
export function nextTask() {
  if (typeof globalThis.scheduler?.yield === 'function') return globalThis.scheduler.yield();
  if (typeof setImmediate === 'function') return new Promise(resolve => setImmediate(resolve));
  if (typeof MessageChannel !== 'function') return new Promise(resolve => setTimeout(resolve, 0));
  if (!channel) {
    channel = new MessageChannel();
    channel.port1.onmessage = () => waiting.shift()?.();
  }
  return new Promise(resolve => { waiting.push(resolve); channel.port2.postMessage(0); });
}

// The same render in slices of a quarter second of sound. `alive` is asked
// after every slice; when it answers false the render stops and gives null.
export async function renderPatchAsync(patch, opts = EVAL, alive = () => true) {
  if (!alive()) return null;
  const job = startRender(patch, opts);
  const slice = Math.max(1, job.result.rate >> 2);
  for (let done = 0; done < job.total;) {
    done = job.run(done + slice);
    if (done >= job.total) break;
    await nextTask();
    if (!alive()) return null;
  }
  return job.result;
}

// ----------------------------------------------------------------- features
const median = list => {
  if (!list.length) return null;
  const sorted = Float64Array.from(list).sort();
  const half = sorted.length >> 1;
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
};
const quantile = (sorted, p) => sorted[Math.round(p * (sorted.length - 1))];

const fftSize = 4096;
let fft = null;
function fftTables() {
  const N = fftSize, cos = new Float64Array(N / 2), sin = new Float64Array(N / 2);
  for (let k = 0; k < N / 2; k++) {
    cos[k] = Math.cos(2 * Math.PI * k / N);
    sin[k] = Math.sin(2 * Math.PI * k / N);
  }
  const swap = new Uint16Array(N);
  for (let i = 1, j = 0; i < N; i++) {
    let bit = N >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    swap[i] = j ^= bit;
  }
  const hann = new Float64Array(N);
  for (let i = 0; i < N; i++) hann[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (N - 1));
  return { cos, sin, swap, hann, re: new Float64Array(N), im: new Float64Array(N) };
}
// Spectral centroid (Hz) of 4096 Hann-windowed samples from `start`.
function centroidAt(x, start, rate) {
  const N = fftSize, { cos, sin, swap, hann, re, im } = fft ??= fftTables();
  for (let i = 0; i < N; i++) {
    re[swap[i]] = (x[start + i] ?? 0) * hann[i];
    im[i] = 0;
  }
  for (let size = 2; size <= N; size <<= 1) {
    const half = size >> 1, stride = N / size;
    for (let from = 0; from < N; from += size) {
      for (let k = 0; k < half; k++) {
        const wr = cos[k * stride], wi = -sin[k * stride];
        const p = from + k, q = p + half;
        const xr = re[q] * wr - im[q] * wi, xi = re[q] * wi + im[q] * wr;
        re[q] = re[p] - xr; im[q] = im[p] - xi;
        re[p] += xr; im[p] += xi;
      }
    }
  }
  let weighted = 0, sum = 0;
  for (let k = 1; k < N / 2; k++) {
    const magnitude = Math.hypot(re[k], im[k]);
    weighted += magnitude * k;
    sum += magnitude;
  }
  return sum ? weighted / sum * rate / N : 0;
}

// Normalised autocorrelation of 1024 samples for lags down to 60 Hz.
// r: how strongly the sound repeats (1 = a perfectly steady pitch). The first
// lobe, from lag 0 to the first dip, is skipped: low-passed noise has a wide
// first lobe and nothing after it, and must not read as a pitched sound.
// f0: the pitch in Hz, from the first peak that reaches 90 % of the best one.
function pitchAt(x, start, rate, size = 1024) {
  const top = Math.ceil(rate / 60);
  if (start + size + top + 2 > x.length) return { r: 0, f0: null };
  const r = new Float64Array(top + 2);
  r[0] = 1;
  let own = 0;
  for (let i = 0; i < size; i++) own += x[start + i] * x[start + i];
  let other = own;
  for (let lag = 1; lag <= top + 1; lag++) {
    const gone = x[start + lag - 1], come = x[start + lag - 1 + size];
    other += come * come - gone * gone;
    let dot = 0;
    for (let i = 0, j = start + lag; i < size; i++, j++) dot += x[start + i] * x[j];
    r[lag] = dot / Math.sqrt(own * Math.max(other, 0) + 1e-20);
  }
  let dip = 1;
  while (dip < top && !(r[dip] <= r[dip - 1] && r[dip] < r[dip + 1])) dip++;
  let best = 0;
  for (let lag = dip; lag <= top; lag++) if (r[lag] > best) best = r[lag];
  let f0 = null;
  if (best > 0.5) {
    for (let lag = dip + 1; lag <= top; lag++) {
      if (r[lag] >= 0.9 * best && r[lag] > r[lag - 1] && r[lag] >= r[lag + 1]) {
        const curve = r[lag - 1] - 2 * r[lag] + r[lag + 1];
        f0 = rate / (lag + (curve ? 0.5 * (r[lag - 1] - r[lag + 1]) / curve : 0));
        break;
      }
    }
  }
  return { r: best, f0 };
}

// What one lane (pitch, cutoff or level) does between `from` and `to` seconds.
//   width   size of the movement in the unit of the lane (5th to 95th percentile)
//   center  middle of the movement, relative to the played key
//   kind    none · periodic · stepped (sample & hold) · random · oneshot (one
//           sweep, as an envelope makes) · audio-rate (too fast to be a wobble)
//   rate    repeats per second, null when it cannot be measured
function movement({ trace, tmin, tmax }, sampleRate, from, to) {
  const perSecond = sampleRate / Math.round(sampleRate / 1000);
  const a = Math.round(from * perSecond), b = Math.min(trace.length, Math.round(to * perSecond));
  const o = trace.subarray(a, b), count = o.length;
  if (count < 50) return { width: 0, rate: null, kind: 'none', center: 0 };
  const sorted = Float32Array.from(o).sort();
  const low = quantile(sorted, 0.05), high = quantile(sorted, 0.95), width = high - low;
  const mid = (quantile(sorted, 0.02) + quantile(sorted, 0.98)) / 2, center = mid;
  {
    const floor = Float32Array.from(tmin.subarray(a, b)).sort(), roof = Float32Array.from(tmax.subarray(a, b)).sort();
    const full = quantile(roof, 0.95) - quantile(floor, 0.05);
    const within = new Float32Array(count);
    for (let i = 0; i < count; i++) within[i] = tmax[a + i] - tmin[a + i];
    if (full >= 0.05 && median(within) > 0.5 * full) return { width: full, rate: null, kind: 'audio-rate', center };
  }
  if (width < 0.05) return { width, rate: null, kind: 'none', center };

  // Sample & hold: flat nearly all the time, with jumps in between. A square
  // LFO is flat too, but only ever visits two values, and counts as periodic.
  {
    let flat = 0, last = -99, level = 0;
    const jumps = [0];
    for (let i = 1; i < count; i++) {
      const d = Math.abs(o[i] - o[i - 1]);
      if (d < 1e-4) flat++;
      else if (d > 0.02 * width) {
        if (i - last > 10) jumps.push(i);
        last = i;
      }
    }
    for (let i = 0; i < count; i++) if (Math.abs(o[i] - low) < 0.03 * width || Math.abs(o[i] - high) < 0.03 * width) level++;
    if (flat > 0.9 * count && jumps.length >= 2 && level <= 0.93 * count) {
      // The LFO restarts with the note, so the start counts as a jump.
      const gaps = [];
      for (let i = 2; i < jumps.length; i++) gaps.push(jumps[i] - jumps[i - 1]);
      return { width, rate: gaps.length ? perSecond / median(gaps) : null, kind: 'stepped', center };
    }
  }

  // Times at which the pitch passes its middle line, with a dead band of 15 %
  // of the width. The rate comes from the median gap between them, which a
  // cut-off cycle at either end cannot pull down.
  const band = 0.15 * width / 2, cross = [];
  const passing = i => {
    const before = o[i - 1] - mid, after = o[i] - mid;
    return i - 1 + (before === after ? 0 : before / (before - after));
  };
  for (let i = 1, side = 0; i < count; i++) {
    const d = o[i] - mid;
    if (side <= 0 && d > band) { if (side) cross.push(passing(i)); side = 1; }
    else if (side >= 0 && d < -band) { if (side) cross.push(passing(i)); side = -1; }
  }
  const gaps = [];
  for (let i = 1; i < cross.length; i++) gaps.push(cross[i] - cross[i - 1]);
  let rate = null, kind = 'oneshot';
  if (gaps.length) {
    rate = perSecond / (2 * median(gaps));
    const mean = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
    const spread = Math.sqrt(gaps.reduce((sum, gap) => sum + (gap - mean) ** 2, 0) / gaps.length) / mean;
    kind = gaps.length >= 2 && spread > 0.35 ? 'random' : 'periodic';
  }
  if (kind === 'random') {
    const steps = [], between = [];
    for (let i = 1; i < count; i++) if (Math.abs(o[i] - o[i - 1]) > 0.12 * width) steps.push(i);
    for (let i = 1; i < steps.length; i++) if (steps[i] - steps[i - 1] > 2) between.push(steps[i] - steps[i - 1]);
    if (between.length >= 2) rate = perSecond / median(between);
  }
  // A movement that is over in the first half was one sweep, not a wobble.
  const second = Float32Array.from(o.subarray(count >> 1)).sort();
  if (quantile(second, 0.95) - quantile(second, 0.05) < 0.4 * width) kind = 'oneshot';
  return { width, rate, kind, center };
}

// → { peakDb, centroid, tonal, f0Dev, attack, length, tail, heldAtOff, offDb, move, cut, level, outline }
//   peakDb     loudest 10 ms of the render, dBFS (RMS)
//   centroid   brightness: median spectral centroid while the key is down, Hz
//   tonal      0..1, how clear the pitch is (median over the held part)
//   f0Dev      measured pitch minus the played key, semitones; null = none found
//   attack     seconds until the level first comes within 3 dB of its peak
//   length     seconds until the level stays 20 dB under the peak
//   tail       seconds after key-up until the level stays 40 dB under the peak
//   heldAtOff  the sound was still there (within 20 dB of the peak) at key-up
//   offDb      level at key-up, dB under the peak
//   move, cut, level   movement of pitch, cutoff and level while the key is down, see movement()
//   outline    level of every 10 ms, 0..1 of the peak (Float32Array)
export function extractFeatures(render) {
  const { x, hold, rate, note } = render;
  const size = Math.round(rate / 100), count = Math.floor(x.length / size);
  const outline = new Float32Array(count);
  let peak = 0;
  for (let f = 0, at = 0; f < count; f++) {
    let energy = 0;
    for (const end = at + size; at < end; at++) energy += x[at] * x[at];
    const level = outline[f] = Math.sqrt(energy / size);
    if (level > peak) peak = level;
  }
  const [move, cut, level] = [render, render.cut, render.level].map(lane => movement(lane, rate, 0.1, hold));
  if (!(peak > 0)) {
    return { peakDb: db(0), centroid: 0, tonal: 0, f0Dev: null, attack: 0, length: 0, tail: 0, heldAtOff: false, offDb: db(0), move, cut, level, mix: render.mix, outline };
  }
  const off = Math.round(hold * 100);
  const near = peak * 10 ** (-3 / 20), audible = peak * 0.1, gone = peak * 0.01;
  let attack = 0;
  for (let f = 0; f < count; f++) if (outline[f] >= near) { attack = f * 0.01; break; }
  const atOff = Math.max(outline[off - 1] || 0, outline[off - 2] || 0), heldAtOff = atOff >= audible, offDb = db(atOff / peak);
  let last = off - 1, end = 0;
  for (let f = off; f < count; f++) if (outline[f] >= gone) last = f;
  for (let f = 0; f < count; f++) if (outline[f] >= audible) end = f + 1;
  const tail = (last - off + 1) * 0.01;

  // Brightness every 100 ms of the held part, pitch on every other of those.
  // Frames more than 20 dB under the peak are left out.
  const centroids = [], tones = [], pitches = [];
  for (let s = 0.05, frame = 0; s < hold - 0.1; s += 0.1, frame++) {
    const start = Math.round(s * rate);
    let energy = 0;
    for (let i = start; i < start + fftSize; i++) energy += (x[i] ?? 0) ** 2;
    if (Math.sqrt(energy / fftSize) < audible) continue;
    centroids.push(centroidAt(x, start, rate));
    if (frame % 2 === 0) {
      const pitch = pitchAt(x, start + 1024, rate);
      tones.push(pitch.r);
      if (pitch.f0) pitches.push(pitch.f0);
    }
  }
  const f0 = median(pitches), played = 440 * 2 ** ((note - 69) / 12);
  for (let f = 0; f < count; f++) outline[f] /= peak;
  return {
    peakDb: db(peak), centroid: median(centroids) ?? 0, tonal: median(tones) ?? 0,
    f0Dev: f0 ? 12 * Math.log2(f0 / played) : null,
    attack, length: end * 0.01, tail, heldAtOff, offDb, move, cut, level, mix: render.mix, outline
  };
}

// ------------------------------------------------------------------- traits
// An LFO set exactly to a limit is measured a little off it: 3 Hz reads 2.9998
// as a sine and 2.994 as sample & hold. One percent of slack makes a limit mean
// the number on the dial for every LFO shape.
const slack = 0.01;
const slower = (rate, limit) => rate < limit * (1 - slack);
const faster = (rate, limit) => rate > limit * (1 + slack);
const rateWithin = (rate, [low, high]) => rate !== null && !slower(rate, low) && !faster(rate, high);
const swings = m => m.kind === 'periodic' || m.kind === 'stepped';

export function traitsOf(features, t = T) {
  const f = features, m = f.move;
  const atKey = f.f0Dev !== null && Math.abs(f.f0Dev) <= t.f0;
  const steadyPitch = m.kind !== 'audio-rate' && m.width < t.still.pitch;
  const steadyCut = f.cut.kind !== 'audio-rate' && f.cut.width < t.still.cut;
  const steadyLevel = f.level.kind !== 'audio-rate' && f.level.width < t.still.level;
  return {
    quiet: f.peakDb < t.quiet,
    dark: f.centroid <= t.dark, open: f.peakDb >= t.open,
    pitched: f.tonal >= t.tonalHi,
    noisy: f.mix ? f.mix.noise > 0.05 && f.mix.tone <= t.noise * f.mix.noise : f.tonal <= t.tonalLo && !atKey,
    home: Math.abs(m.center) <= t.home + 0.25 * m.width && m.kind !== 'oneshot',
    slow: f.attack >= t.attack[0], arrives: f.attack <= t.attack[1],
    held: f.heldAtOff, keeps: f.offDb >= t.keep,
    longTail: f.heldAtOff && f.tail >= t.tail[0], ends: f.tail <= t.tail[1],
    short: f.length <= t.length[1], enough: f.length >= t.length[0],
    steadyPitch, steadyCut, steadyLevel,
    siren: m.kind === 'periodic' && rateWithin(m.rate, t.siren.rate) && m.width >= t.siren.width,
    wobble: swings(f.cut) && rateWithin(f.cut.rate, t.wobble.rate) && f.cut.width >= t.wobble.width,
    murky: f.centroid <= t.wobble.floor, lit: f.centroid >= t.wobble.dim,
    chop: swings(f.level) && rateWithin(f.level.rate, t.chop.rate) && f.level.width >= t.chop.width
  };
}

// The traits each check needs, in the order feedback is given.
const rules = {
  F2: ['home', 'pitched', 'dark', 'open'],                                             // a sound from behind a closed door
  E1: ['held', 'keeps', 'slow', 'arrives', 'longTail', 'ends'],                // swells in, rings on
  L1: ['siren', 'pitched', 'steadyCut', 'steadyLevel'],                        // a siren
  M1: ['noisy', 'short', 'enough'],                                            // the "chit" of an electronic hi-hat
  M2: ['steadyPitch', 'steadyLevel', 'wobble', 'murky', 'lit'],                // wobble bass
  M3: ['noisy', 'steadyPitch', 'steadyCut', 'chop']                            // helicopter
};

// Why a movement misses: none, fast, slow, random or narrow.
function moveReason(m, { rate, width }) {
  if (m.kind === 'none') return 'none';
  if (m.kind === 'audio-rate') return 'fast';
  if (m.kind === 'oneshot') return 'slow';             // less than one swing fits into the held note
  if (m.rate === null || m.kind === 'random') return 'random';
  if (faster(m.rate, rate[1])) return 'fast';
  if (slower(m.rate, rate[0])) return 'slow';
  return m.width < width ? 'narrow' : 'random';
}

// checkId: 'F2' | 'E1' | 'L1' | 'M1' | 'M2' | 'M3'
// → { pass, traits, why }
//   traits  each needed trait, true or false
//   why     null on a pass, else the one thing to say first: 'quiet', the name of
//           the first missed trait, or for a movement its name and the reason ('siren_fast')
export function judge(checkId, features, t = T) {
  const rule = Object.hasOwn(rules, checkId) ? rules[checkId] : null;
  if (!rule) throw new RangeError('unknown check: ' + checkId);
  const all = traitsOf(features, t), traits = Object.fromEntries(rule.map(name => [name, all[name]]));
  const missed = rule.find(name => !traits[name]) ?? null;
  const lane = { siren: features.move, wobble: features.cut, chop: features.level }[missed];
  let why = all.quiet ? 'quiet' : lane ? missed + '_' + moveReason(lane, t[missed]) : missed;
  // The LFO is on the filter, but nothing moves: the filter is wide open, or the swing is too slow to notice.
  if (why === 'wobble_none' && features.mix?.wah > 0.02) why = all.murky ? 'wobble_slow' : 'murky';
  return { pass: why === null, traits, why };
}

// ----------------------------------------------------------------- loudness
// K-weighting of ITU-R BS.1770 for any sample rate: a high shelf, then the
// RLB high-pass. At 48 kHz these are the coefficients printed in the standard.
function kCoefficients(rate) {
  const shelfHz = 1681.974450955533, shelfDb = 3.999843853973347, shelfQ = 0.7071752369554196;
  let k = Math.tan(Math.PI * shelfHz / rate);
  const vh = 10 ** (shelfDb / 20), vb = vh ** 0.4996667741545416;
  let a0 = 1 + k / shelfQ + k * k;
  const shelf = {
    b0: (vh + vb * k / shelfQ + k * k) / a0, b1: 2 * (k * k - vh) / a0, b2: (vh - vb * k / shelfQ + k * k) / a0,
    a1: 2 * (k * k - 1) / a0, a2: (1 - k / shelfQ + k * k) / a0
  };
  const passHz = 38.13547087602444, passQ = 0.5003270373238773;
  k = Math.tan(Math.PI * passHz / rate);
  a0 = 1 + k / passQ + k * k;
  return [shelf, { b0: 1, b1: -2, b2: 1, a1: 2 * (k * k - 1) / a0, a2: (1 - k / passQ + k * k) / a0 }];
}

// Gated loudness in LKFS: 400 ms blocks every 100 ms, blocks under −70 LKFS
// dropped, then blocks more than 10 LU under the mean of the rest. The gate
// keeps the silent tail of a render from pulling the value down. A signal
// shorter than one block is measured whole. −Infinity when nothing is left.
export function loudness(x, rate) {
  const [s, h] = kCoefficients(rate);
  const hop = Math.round(0.1 * rate), parts = Math.floor(x.length / hop);
  const energy = new Float64Array(parts);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0, z1 = 0, z2 = 0, total = 0;
  for (let i = 0, part = 0, left = hop; i < x.length; i++) {
    const xi = x[i];
    const yi = s.b0 * xi + s.b1 * x1 + s.b2 * x2 - s.a1 * y1 - s.a2 * y2;
    x2 = x1; x1 = xi;
    const zi = yi - 2 * y1 + y2 - h.a1 * z1 - h.a2 * z2;
    y2 = y1; y1 = yi;
    z2 = z1; z1 = zi;
    const e = zi * zi;
    total += e;
    if (part < parts) {
      energy[part] += e;
      if (--left === 0) { part++; left = hop; }
    }
  }
  const lkfs = meanSquare => -0.691 + 10 * Math.log10(meanSquare);
  if (parts < 4) return x.length && total ? lkfs(total / x.length) : -Infinity;
  const blocks = [];
  for (let b = 0; b + 4 <= parts; b++) blocks.push((energy[b] + energy[b + 1] + energy[b + 2] + energy[b + 3]) / (4 * hop));
  const mean = list => list.reduce((sum, value) => sum + value, 0) / list.length;
  const loud = blocks.filter(block => lkfs(block) > -70);
  if (!loud.length) return -Infinity;
  const floor = lkfs(mean(loud)) - 10;
  return lkfs(mean(loud.filter(block => lkfs(block) > floor)));
}

// The room adds at most 27 % to the peak of a rendered voice (measured);
// 1.3 keeps a matched buffer under the limiter with room to spare.
const roomPeak = 1.3;

// Gain that brings a render to `target` LKFS for A/B listening.
//   g = min( 10^((target − L)/20), 10^(capDb/20), 10^(peakDb/20) / (1.3 · peak) )
// The last term keeps the peak after the room under peakDb, so the limiter
// stays out of it and cannot change the balance between A and B.
// → { gain, capped, peakLimited, lkfs }
//   capped       too quiet to be brought up all the way (the +capDb limit)
//   peakLimited  too peaky to be brought up all the way
//   lkfs         loudness of x before the gain
export function abGain(x, rate, { target = -16.5, capDb = 12, peakDb = -1.5 } = {}) {
  const lkfs = loudness(x, rate);
  let peak = 0;
  for (let i = 0; i < x.length; i++) {
    const level = Math.abs(x[i]);
    if (level > peak) peak = level;
  }
  const match = 10 ** ((target - lkfs) / 20);
  const cap = 10 ** (capDb / 20);
  const ceiling = peak > 0 ? 10 ** (peakDb / 20) / (roomPeak * peak) : Infinity;
  const gain = Math.min(match, cap, ceiling);
  return { gain, capped: gain < match && cap <= ceiling, peakLimited: gain < match && ceiling < cap, lkfs };
}
