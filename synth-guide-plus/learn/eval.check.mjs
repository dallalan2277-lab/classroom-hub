// Regression check of the learning-mode judge and the A/B loudness path.
//   node synth-guide-plus/learn/eval.check.mjs        exit 0: all as expected, 1: not
//   node synth-guide-plus/learn/eval.check.mjs -v     also prints every measurement
// Nothing here needs a browser: the voice, the room and the limiter are the
// modules the page runs.
import { EVAL, T, renderPatch, renderPatchAsync, extractFeatures, traitsOf, judge, loudness, abGain } from './audio-eval.js';
import { roomImpulse, roomMix } from '../audio/sounds.js';
import { MasterRenderer } from '../audio/render.js';

const verbose = process.argv.includes('-v') || process.argv.includes('--verbose');
const R = EVAL.rate;
let checks = 0, failed = 0;
function check(ok, label, detail = '') {
  checks++;
  if (!ok) failed++;
  if (!ok || verbose) console.log(`${ok ? '  ok  ' : '  FAIL'} ${label}${detail ? '  — ' + detail : ''}`);
}
const section = title => console.log(`\n## ${title}`);
const fix = (value, digits = 2) => value === null || value === undefined ? '–' : Number(value).toFixed(digits);
const dB = value => 20 * Math.log10(Math.max(value, 1e-9));
const peakOf = x => { let peak = 0; for (let i = 0; i < x.length; i++) { const a = Math.abs(x[i]); if (a > peak) peak = a; } return peak; };

// ------------------------------------------------- patches of the lessons
// Start sounds of the learning mode (about −16 LKFS). Kept here on purpose:
// this file checks the judge against fixed sounds, whatever the lesson data says.
const L0 = {
  oscillator_saw_amplitude: 1, oscillator_pulse_amplitude: 0, oscillator_noise_amplitude: 0,
  filter_frequency: 8000, filter_resonance: 0,
  amplitude_envelope_attack: 5, amplitude_envelope_decay: 200, amplitude_envelope_sustain: 1, amplitude_envelope_release: 60,
  amplitude: 0.417
};
const square = { oscillator_pulse_amplitude: 1, oscillator_saw_amplitude: 0, amplitude: 0.245 };
const saw = { oscillator_pulse_amplitude: 0, oscillator_saw_amplitude: 1, amplitude: 0.417 };
const noise = { oscillator_pulse_amplitude: 0, oscillator_saw_amplitude: 0, oscillator_noise_amplitude: 1, amplitude: 0.273 };
const L0_SQ = { ...L0, ...square };
const M1_TARGET = { ...L0_SQ, filter_frequency: 400 };
const M2_TARGET = { ...L0, ...noise, amplitude_envelope_attack: 900, amplitude_envelope_release: 2000 };
const M3_TARGET = { ...L0, filter_frequency: 600, oscillator_pitch_offset_lfo_amount: 1.5, lfo_frequency: 6, amplitude_envelope_release: 2500 };
const A04_STRIKE = { ...L0, amplitude_envelope_attack: 0, amplitude_envelope_decay: 400, amplitude_envelope_sustain: 0, amplitude_envelope_release: 300 };
const A04_BLOOM = { ...L0, amplitude_envelope_attack: 900, amplitude_envelope_sustain: 1, amplitude_envelope_release: 2500 };
const A05_START = { ...L0, filter_frequency: 1500, lfo_frequency: 2 };

// ------------------------------------------------------------ 1. loudness
section('1. K-가중 라우드니스 (BS.1770)');
{
  const sine = (rate, seconds, hz = 997) => Float32Array.from({ length: Math.round(rate * seconds) }, (_, i) => Math.sin(2 * Math.PI * hz * i / rate));
  const at48 = loudness(sine(48000, 5), 48000), at44 = loudness(sine(44100, 5), 44100);
  check(Math.abs(at48 + 3.01) <= 0.05, '997 Hz 0 dBFS @48 kHz = −3.01 LKFS ±0.05', fix(at48, 3));
  check(Math.abs(at44 + 3.01) <= 0.05, '997 Hz 0 dBFS @44.1 kHz = −3.01 LKFS ±0.05', fix(at44, 3));
  const half = sine(48000, 5).map(v => v * 0.5);
  check(Math.abs(loudness(half, 48000) - at48 + 6.0206) <= 0.01, '진폭 절반 = −6.02 LU', fix(loudness(half, 48000) - at48, 3));
  // The gate: silence after the tone must not pull the value down. Ungated,
  // 2 s of tone in 6 s would read 4.77 LU lower; gated, only the three blocks
  // that straddle the end of the tone are left to lower it a little.
  const padded = new Float32Array(48000 * 6);
  padded.set(sine(48000, 2));
  check(Math.abs(loudness(padded, 48000) - at48) <= 0.5, '뒤에 무음 4초가 붙어도 0.5 LU 안(게이트)', fix(loudness(padded, 48000), 3));
  check(loudness(new Float32Array(48000), 48000) === -Infinity, '무음 = −Infinity');
  check(Number.isFinite(loudness(sine(48000, 0.2), 48000)), '0.4초보다 짧은 신호도 값이 나옴', fix(loudness(sine(48000, 0.2), 48000), 2));
  const silent = abGain(new Float32Array(48000), 48000);
  check(silent.capped && !silent.peakLimited && Math.abs(dB(silent.gain) - 12) < 1e-9, '무음의 abGain = +12 dB 상한(capped)', fix(dB(silent.gain), 2));
}

// --------------------------------------------------------- 2. A02 sources
section('2. A02 세 재료 음량 (−16.4 LKFS ±0.3 LU)');
{
  const sources = { 'pulse 0.245': square, 'saw 0.417': saw, 'noise 0.273': noise };
  const values = [];
  for (const [name, part] of Object.entries(sources)) {
    const render = renderPatch({ ...L0, ...part, filter_frequency: 20000 });
    const held = loudness(render.x.subarray(0, Math.round(render.hold * R)), R);
    values.push(held);
    check(Math.abs(held + 16.4) <= 0.3, `${name}: 누르고 있는 2초`, `${fix(held)} LKFS`);
  }
  check(Math.max(...values) - Math.min(...values) <= 0.6, '세 재료 사이 차이 ≤ 0.6 LU', fix(Math.max(...values) - Math.min(...values)));
}

// -------------------------------------------------- 3. A/B gain & limiter
// The whole path after the voice: dry + room·wet, then the real limiter.
let roomSpectrum = null;
function fft(re, im, inverse = false) {
  const N = re.length;
  for (let i = 1, j = 0; i < N; i++) {
    let bit = N >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
  }
  for (let size = 2; size <= N; size <<= 1) {
    const angle = (inverse ? 2 : -2) * Math.PI / size, wr = Math.cos(angle), wi = Math.sin(angle);
    for (let from = 0; from < N; from += size) {
      let cr = 1, ci = 0;
      for (let k = 0; k < size / 2; k++) {
        const p = from + k, q = p + size / 2;
        const xr = re[q] * cr - im[q] * ci, xi = re[q] * ci + im[q] * cr;
        re[q] = re[p] - xr; im[q] = im[p] - xi; re[p] += xr; im[p] += xi;
        const next = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = next;
      }
    }
  }
  if (inverse) for (let i = 0; i < N; i++) { re[i] /= N; im[i] /= N; }
}
function throughMaster(x, gain = 1) {
  const impulse = roomImpulse(R), length = x.length + impulse.length;
  let N = 1;
  while (N < length) N *= 2;
  if (roomSpectrum?.N !== N) {
    const re = new Float64Array(N), im = new Float64Array(N);
    re.set(impulse);
    fft(re, im);
    roomSpectrum = { N, re, im };
  }
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let i = 0; i < x.length; i++) re[i] = x[i] * gain;
  fft(re, im);
  for (let i = 0; i < N; i++) {
    const r = re[i] * roomSpectrum.re[i] - im[i] * roomSpectrum.im[i];
    im[i] = re[i] * roomSpectrum.im[i] + im[i] * roomSpectrum.re[i];
    re[i] = r;
  }
  fft(re, im, true);
  const pre = new Float32Array(length);
  for (let i = 0; i < length; i++) pre[i] = (i < x.length ? x[i] * gain * roomMix.dry : 0) + re[i] * roomMix.wet;
  const master = new MasterRenderer(R, () => {}), out = new Float32Array(length);
  master.render(pre, out);
  // Untouched limiter = the input comes out as it went in, only later.
  const delay = master.limiter.look - 1;
  let change = 0;
  for (let i = delay; i < length; i++) change = Math.max(change, Math.abs(out[i] - pre[i - delay]));
  return { pre, out, change };
}

section('3. REV-05: A/B 음량 맞춤(목표 −16.5 LKFS)과 리미터');
const ceiling = 10 ** (-0.3 / 20);
{
  const allMax = { ...L0, oscillator_pulse_amplitude: 1, oscillator_saw_amplitude: 1, oscillator_noise_amplitude: 1, amplitude: 1 };
  const sounds = {
    'L0_v2 (톱니 0.417)': L0, 'L0_sq (사각 0.245)': L0_SQ, 'M1 목표': M1_TARGET, 'M2 목표': M2_TARGET, 'M3 목표': M3_TARGET,
    'A04 탁': A04_STRIKE, 'A04 피어남': A04_BLOOM, '3발진기 최대(amp 1)': allMax,
    '3발진기 최대 + 공명 1.0 (cut 400)': { ...allMax, filter_frequency: 400, filter_resonance: 1 },
    '공명 1.0 (cut 1000)': { ...L0, filter_frequency: 1000, filter_resonance: 1 },
    'A05 사이렌 12 st': { ...A05_START, oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.7 }
  };
  let highest = 0;
  for (const [name, patch] of Object.entries(sounds)) {
    const render = renderPatch(patch), fit = abGain(render.x, R);
    const { pre, out, change } = throughMaster(render.x, fit.gain);
    const peak = peakOf(pre);
    highest = Math.max(highest, peak);
    const after = loudness(out, R);
    check(change <= 1e-6 && peak <= ceiling, `${name}: 리미터 미개입`,
      `${fix(fit.lkfs)} LKFS → 게인 ${fix(dB(fit.gain))} dB${fit.capped ? ' (상한)' : ''}${fit.peakLimited ? ' (피크 제한)' : ''}, 방 뒤 피크 ${fix(dB(peak), 1)} dBFS, 결과 ${fix(after)} LKFS`);
    check(peak <= 10 ** (-1.5 / 20) + 1e-9, `${name}: 방 뒤 피크 ≤ −1.5 dBFS`, fix(dB(peak), 2));
    if (!fit.capped && !fit.peakLimited) check(Math.abs(fit.lkfs + dB(fit.gain) + 16.5) < 1e-6, `${name}: 맞춘 뒤 −16.5 LKFS`);
  }
  console.log(`  방 뒤 최대 피크 ${fix(dB(highest), 1)} dBFS`);
  for (const [name, patch] of [['L0_v2', L0], ['L0_sq', L0_SQ]]) {
    const render = renderPatch(patch), fit = abGain(render.x, R);
    const live = throughMaster(render.x, 1), heard = throughMaster(render.x, fit.gain);
    const a = loudness(live.out, R), b = loudness(heard.out, R);
    check(live.change <= 1e-6, `${name}: 살아 있는 소리도 리미터 미개입`, `피크 ${fix(dB(peakOf(live.pre)), 1)} dBFS`);
    check(Math.abs(a - b) <= 1.5, `${name}: 라이브 ↔ A/B 차이 ≤ 1.5 LU`, `라이브 ${fix(a)} / A/B ${fix(b)} LKFS, 차이 ${fix(Math.abs(a - b))} LU`);
  }
  // abGain's own flags.
  const tick = new Float32Array(R * 2);
  tick[100] = 1;
  const peaky = abGain(tick, R);
  check(peaky.peakLimited && !peaky.capped && Math.abs(peaky.gain - 10 ** (-1.5 / 20) / 1.3) < 1e-9, '뾰족한 소리는 피크 식으로 제한(peakLimited)', fix(dB(peaky.gain), 2));
  const faint = abGain(renderPatch({ ...L0, amplitude: 0.02 }).x, R);
  check(faint.capped && !faint.peakLimited && Math.abs(dB(faint.gain) - 12) < 1e-9, '아주 작은 소리는 +12 dB 상한(capped)', `${fix(faint.lkfs)} LKFS`);
  const other = abGain(renderPatch(L0).x, R, { target: -23 });
  check(Math.abs(other.lkfs + dB(other.gain) + 23) < 1e-6, 'target 옵션이 적용됨(−23)');
}

// ------------------------------------------------------- 4. LFO estimator
section('4. 느린 LFO 속도 추정 (0.3~10 Hz, 오차 ≤ 3 %)');
{
  const shapes = ['사인', '톱니', '사각', 'S&H'];
  const rates = [0.3, 0.5, 0.7, 1, 1.6, 2, 3, 4.5, 6, 8, 10];
  let worst = 0;
  for (let shape = 0; shape < 4; shape++) {
    for (const hz of rates) {
      // Sample & hold needs several jumps inside the held note.
      if (shape === 3 && hz < 1) continue;
      const hold = hz < 1 ? 8 : 4;
      const render = renderPatch({ ...L0, lfo_shape: shape, lfo_frequency: hz, oscillator_pitch_offset_lfo_amount: 12 }, { ...EVAL, hold, tail: 0.5 });
      const move = extractFeatures(render).move;
      const error = move.rate === null ? Infinity : Math.abs(move.rate - hz) / hz;
      worst = Math.max(worst, error);
      // Fast sample & hold spends too much of its time gliding between steps
      // to count as "stepped"; it is "random" then, with the same rate.
      const kinds = shape === 3 ? ['stepped', 'random'] : ['periodic'];
      check(error <= 0.03 && kinds.includes(move.kind), `${shapes[shape]} ${hz} Hz`, `추정 ${fix(move.rate, 3)} Hz (${fix(error * 100, 2)} %), ${move.kind}, 폭 ${fix(move.width, 1)} st`);
    }
  }
  console.log(`  최대 오차 ${fix(worst * 100, 2)} %`);
  // The judging renders themselves: 2 s hold from 3 Hz, 4 s hold from 0.3 Hz.
  for (const [hz, hold] of [[0.3, 4], [0.5, 4], [1, 4], [1.6, 4], [3, 2], [6, 2], [10, 2]]) {
    const move = extractFeatures(renderPatch({ ...L0, lfo_frequency: hz, oscillator_pitch_offset_lfo_amount: 6 }, { ...EVAL, hold })).move;
    const error = move.rate === null ? Infinity : Math.abs(move.rate - hz) / hz;
    check(error <= 0.03, `판정 렌더(${hold}초) 사인 ${hz} Hz`, `추정 ${fix(move.rate, 3)} Hz`);
  }
}

// ------------------------------------------------------------ 5. the judge
// [name, patch on top of the start sound, expected result]
//   expected: { pass, why?, near?, star?, extras?, traits? }; only what is named
//   is compared. pass: null = the design has no opinion (the measurement sits on
//   a limit); the case is only printed with -v. pin: true = the design has no
//   opinion either, but the result is far from any limit and is kept as it is.
const sus = { modulation_envelope_sustain: 1, modulation_envelope_attack: 0 };
const GROUPS = {
  C02: { start: L0, cases: [
    ['출발 L0 (8000 Hz)', {}, { pass: false, why: 'dark', near: [] }],
    ['필터 400 (A03 목표)', { filter_frequency: 400 }, { pass: true, extras: [] }],
    ['필터 1200', { filter_frequency: 1200 }, { pass: true }],
    ['필터 1500 (거의)', { filter_frequency: 1500 }, { pass: false, why: 'dark', near: ['dark'] }],
    ['필터 2500', { filter_frequency: 2500 }, { pass: false, why: 'dark', near: [] }],
    ['음량만 줄임 0.1', { amplitude: 0.1 }, { pass: false, why: 'dark' }],
    ['음량 0.005 + 필터 400', { amplitude: 0.005, filter_frequency: 400 }, { pass: false, why: 'quiet' }],
    ['꼼수: 음높이 −24', { oscillator_pitch_offset: -24 }, { pass: false, why: 'base' }],
    ['꼼수: 톱니 디튠 −12 + 필터 1200', { oscillator_saw_detune_coarse: -12, filter_frequency: 1200 }, { pass: false, why: 'home', traits: { dark: true, pitched: true, home: false } }],
    // 49 Hz is under what the pitch finder hears: no clear pitch, so the
    // feedback names what is audibly wrong instead of "the pitch moved".
    ['꼼수: 톱니 디튠 −24', { oscillator_saw_detune_coarse: -24 }, { pass: false, why: 'dark', traits: { home: false } }],
    ['잡음 + 필터 400', { ...noise, filter_frequency: 400 }, { pass: false, why: 'pitched', traits: { dark: true, pitched: false, home: false } }],
    ['필터 400 + 비브라토', { filter_frequency: 400, oscillator_pitch_offset_lfo_amount: 1.5, lfo_frequency: 6 }, { pass: true, extras: ['tremble'] }]
  ] },
  M1: { start: L0_SQ, cases: [
    ['출발 L0_sq', {}, { pass: false, why: 'dark', near: [] }],
    ['목표 사각 400', { filter_frequency: 400 }, { pass: true, extras: [], near: [] }],
    ['해법 사각 600', { filter_frequency: 600 }, { pass: true }],
    ['해법 사각 800', { filter_frequency: 800 }, { pass: true }],
    ['해법 톱니 400', { ...saw, filter_frequency: 400 }, { pass: true }],
    ['해법 톱니 600', { ...saw, filter_frequency: 600 }, { pass: true }],
    ['해법 사각 300 + 공명 0.9', { filter_frequency: 300, filter_resonance: 0.9 }, { pass: true }],
    ['해법 사각 400 + 릴리스 1500', { filter_frequency: 400, amplitude_envelope_release: 1500 }, { pass: true, extras: ['longTail'] }],
    ['해법 사각 400 + 비브라토 1.5@6', { filter_frequency: 400, oscillator_pitch_offset_lfo_amount: 1.5, lfo_frequency: 6 }, { pass: true, extras: ['tremble'] }],
    ['사각 400 + 사이렌 12@0.7 (막지 않고 extras)', { filter_frequency: 400, oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.7 }, { pass: true, extras: ['siren', 'slow'], pin: true }],
    ['거의: 사각 1200', { filter_frequency: 1200 }, { pass: false, why: 'near_dark', near: ['dark'] }],
    ['거의: 톱니 1000', { ...saw, filter_frequency: 1000 }, { pass: false, why: 'near_dark', near: ['dark'] }],
    ['오답: 사각 2000', { filter_frequency: 2000 }, { pass: false, why: 'dark', near: [] }],
    ['오답: 톱니 1500', { ...saw, filter_frequency: 1500 }, { pass: false, why: 'dark', near: [] }],
    ['오답: 음량 0.1', { amplitude: 0.1 }, { pass: false, why: 'dark' }],
    ['오답: 잡음 + 400', { ...noise, filter_frequency: 400 }, { pass: false, why: 'pitched', traits: { dark: true, pitched: false, home: false } }],
    ['오답: 사각에 잡음 1 섞음 + 400', { oscillator_noise_amplitude: 1, filter_frequency: 400 }, { pass: null }],
    ['오답: 펄스 폭 0.95', { oscillator_pulse_width: 0.95 }, { pass: false, why: 'dark' }],
    ['너무 작음: 음량 0.005 + 400', { amplitude: 0.005, filter_frequency: 400 }, { pass: false, why: 'quiet' }],
    ['꼼수: 음높이 −12', { oscillator_pitch_offset: -12 }, { pass: false, why: 'base' }],
    ['꼼수: 음높이 −24', { oscillator_pitch_offset: -24 }, { pass: false, why: 'base' }],
    ['꼼수: 음높이 −36', { oscillator_pitch_offset: -36 }, { pass: false, why: 'base' }],
    ['꼼수: 음높이 −3 + 800', { oscillator_pitch_offset: -3, filter_frequency: 800 }, { pass: false, why: 'base' }],
    ['꼼수: 톱니 디튠 −24', { ...saw, oscillator_saw_detune_coarse: -24 }, { pass: false, why: 'dark', traits: { home: false } }],
    ['꼼수: 톱니 디튠 −24 + 800', { ...saw, oscillator_saw_detune_coarse: -24, filter_frequency: 800 }, { pass: false, why: 'pitched', traits: { dark: true, pitched: false, home: false } }],
    ['꼼수: 톱니 디튠 −12 + 800', { ...saw, oscillator_saw_detune_coarse: -12, filter_frequency: 800 }, { pass: false, why: 'home', traits: { dark: true, pitched: true, home: false } }],
    ['꼼수: 톱니 디튠 −12 + 1500', { ...saw, oscillator_saw_detune_coarse: -12, filter_frequency: 1500 }, { pass: false, why: 'home', near: ['dark'] }],
    ['꼼수: 음높이 엔벨로프 −24 고정', { oscillator_pitch_offset_envelope_amount: -24, ...sus }, { pass: false, why: 'base' }],
    ['잡음 + 400 + 공명 1.0 (휘파람이 다른 음)', { ...noise, filter_frequency: 400, filter_resonance: 1 }, { pass: false, why: 'home' }],
    ['잡음 + 196 + 공명 1.0 (휘파람이 기준음)', { ...noise, filter_frequency: 196, filter_resonance: 1 }, { pass: null }],
    ['사각 400 + 공명 1.0', { filter_frequency: 400, filter_resonance: 1 }, { pass: true }],
    ['사각 800 + 필터 LFO 0.5@2', { filter_frequency: 800, filter_lfo_amount: 0.5, lfo_frequency: 2 }, { pass: false, why: 'dark', pin: true }],
    ['사각 2000 + 필터 엔벨로프 −0.2 (다른 길로 어둡게)', { filter_frequency: 2000, filter_envelope_amount: -0.2, ...sus }, { pass: true, pin: true }]
  ] },
  M2: { start: L0, cases: [
    ['출발 L0', {}, { pass: false, why: 'noisy', near: [] }],
    ['목표', M2_TARGET, { pass: true, extras: [], near: [] }],
    ['해법 톱니 0.3 섞음 a600 r1500', { ...M2_TARGET, oscillator_saw_amplitude: 0.3, amplitude_envelope_attack: 600, amplitude_envelope_release: 1500 }, { pass: true }],
    ['해법 어두운 바람 1200 a1500 r3000', { ...M2_TARGET, filter_frequency: 1200, amplitude_envelope_attack: 1500, amplitude_envelope_release: 3000 }, { pass: true }],
    ['해법 a5000 r5000', { ...M2_TARGET, amplitude_envelope_attack: 5000, amplitude_envelope_release: 5000 }, { pass: true }],
    ['해법 잡음만 켜고 음량은 0.417 그대로', { ...M2_TARGET, amplitude: 0.417 }, { pass: true }],
    ['차단: 톱니 0.5 섞음', { ...M2_TARGET, oscillator_saw_amplitude: 0.5 }, { pass: false, why: 'noisy', near: ['noisy'] }],
    ['차단: 톱니 1 + 잡음 0.5', { ...L0, oscillator_noise_amplitude: 0.5, amplitude_envelope_attack: 900, amplitude_envelope_release: 2000 }, { pass: false, why: 'noisy' }],
    ['차단: 톱니인 채 느리게', { amplitude_envelope_attack: 900, amplitude_envelope_release: 2000 }, { pass: false, why: 'noisy', near: [] }],
    ['차단: 잡음, 어택 5', { ...M2_TARGET, amplitude_envelope_attack: 5 }, { pass: false, why: 'slow', near: [] }],
    ['차단: 잡음, 릴리스 60', { ...M2_TARGET, amplitude_envelope_release: 60 }, { pass: false, why: 'longTail', near: [] }],
    ['거의: 어택 400, 릴리스 1200', { ...M2_TARGET, amplitude_envelope_attack: 400, amplitude_envelope_release: 1200 }, { pass: false, why: 'slow', near: ['slow'] }],
    ['차단: 서스테인 0 (d200 r3000)', { ...M2_TARGET, amplitude_envelope_sustain: 0, amplitude_envelope_release: 3000 }, { pass: false, why: 'held' }],
    ['차단: 톱니 음높이 −48 느리게', { oscillator_pitch_offset: -48, amplitude_envelope_attack: 900, amplitude_envelope_release: 2000 }, { pass: false, why: 'base' }],
    ['차단: 잡음 + 공명 1.0 (800)', { ...M2_TARGET, filter_frequency: 800, filter_resonance: 1 }, { pass: false, why: 'noisy', near: [] }],
    ['어두운 바람 600', { ...M2_TARGET, filter_frequency: 600 }, { pass: true, extras: ['dark'] }],
    ['차단: 잡음 + 공명 0.9 (800, 섞임)', { ...M2_TARGET, filter_frequency: 800, filter_resonance: 0.9 }, { pass: false, why: 'noisy', near: ['noisy'] }],
    ['서스테인 0 + 디케이 5000 (2초 뒤에도 남아 있음)', { ...M2_TARGET, amplitude_envelope_sustain: 0, amplitude_envelope_decay: 5000, amplitude_envelope_release: 3000 }, { pass: true, pin: true }],
    ['서스테인 0.05', { ...M2_TARGET, amplitude_envelope_sustain: 0.05, amplitude_envelope_release: 3000 }, { pass: false, why: 'held', pin: true }],
    ['어두운 바람 300', { ...M2_TARGET, filter_frequency: 300 }, { pass: true, extras: ['dark'], pin: true }],
    ['아주 어두운 바람 150 (−35 dB 경계)', { ...M2_TARGET, filter_frequency: 150 }, { pass: null }],
    ['톱니 0.4 섞음 (0.3 통과와 0.5 차단 사이)', { ...M2_TARGET, oscillator_saw_amplitude: 0.4 }, { pass: null }],
    ['음량 LFO 1 Hz로 가짜 어택', { ...L0, ...noise, amplitude_lfo_amount: 1, lfo_frequency: 1, amplitude_envelope_release: 2000 }, { pass: false, why: 'slow', pin: true }],
    ['톱니 + 1000 Hz LFO 48 st', { ...M2_TARGET, oscillator_saw_amplitude: 1, oscillator_noise_amplitude: 0, oscillator_pitch_offset_lfo_amount: 48, lfo_frequency: 1000 }, { pass: false, why: 'noisy', pin: true }]
  ] },
  M3: { start: L0, cases: [
    ['출발 L0', {}, { pass: false, why: 'tremble_none' }],
    ['목표 (6 Hz · 1.5 st, 필터 600)', M3_TARGET, { pass: true, star: true, extras: [] }],
    ['해법 8 Hz · 3 st (REV-10)', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 3, lfo_frequency: 8 }, { pass: true }],
    ['해법 사각 LFO 5 Hz · 1 st r1500 필터 500', { ...L0, filter_frequency: 500, oscillator_pitch_offset_lfo_amount: 1, lfo_shape: 2, lfo_frequency: 5, amplitude_envelope_release: 1500 }, { pass: true, star: true }],
    ['해법 사각파 8 Hz · 3 st r2000 필터 700', { ...L0_SQ, filter_frequency: 700, oscillator_pitch_offset_lfo_amount: 3, lfo_frequency: 8, amplitude_envelope_release: 2000 }, { pass: true }],
    ['해법 변조량 −1.5', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: -1.5 }, { pass: true, star: true }],
    ['해법 톱니 LFO 4 Hz · 2 st', { ...M3_TARGET, lfo_shape: 1, lfo_frequency: 4, oscillator_pitch_offset_lfo_amount: 2 }, { pass: true }],
    ['해법 5 Hz · 3.5 st (넓지만 빠름)', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 3.5, lfo_frequency: 5 }, { pass: true }],
    ['밝은 채 통과 (필터 8000): 별 없음', { ...M3_TARGET, filter_frequency: 8000 }, { pass: true, star: false }],
    ['통과 + 느린 시작 (어택 900)', { ...M3_TARGET, amplitude_envelope_attack: 900 }, { pass: true, extras: ['slow'] }],
    ['차단: 3 Hz · 3.5 st (REV-10)', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 3.5, lfo_frequency: 3 }, { pass: false, why: 'tremble_wide' }],
    ['차단: 4 Hz · 3 st (넓고 느림)', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 3, lfo_frequency: 4 }, { pass: false, why: 'tremble_wide' }],
    ['차단: 사이렌 0.7 Hz · 12 st', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.7 }, { pass: false, why: 'tremble_slow' }],
    ['차단: 2 Hz · 1.5 st', { ...M3_TARGET, lfo_frequency: 2 }, { pass: false, why: 'tremble_slow' }],
    ['차단: 30 Hz', { ...M3_TARGET, lfo_frequency: 30 }, { pass: false, why: 'tremble_fast' }],
    ['차단: 1000 Hz (소리 빠르기)', { ...M3_TARGET, lfo_frequency: 1000 }, { pass: false, why: 'tremble_fast' }],
    ['차단: 12 st @ 6 Hz', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 12 }, { pass: false, why: 'tremble_wide' }],
    ['차단: 0.1 st', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 0.1 }, { pass: false, why: 'tremble_narrow' }],
    ['차단: 여운 없음 (릴리스 60)', { ...M3_TARGET, amplitude_envelope_release: 60 }, { pass: false, why: 'longTail', near: [] }],
    ['거의: 릴리스 1000', { ...M3_TARGET, amplitude_envelope_release: 1000 }, { pass: false, why: 'longTail', near: ['longTail'] }],
    ['경계: 3 Hz · 1.5 st (손잡이 3 Hz는 3 Hz로)', { ...M3_TARGET, lfo_frequency: 3 }, { pass: true }],
    ['경계: 10 Hz · 1.5 st', { ...M3_TARGET, lfo_frequency: 10 }, { pass: true }],
    ['경계: 5 Hz · 3 st (넓지만 5 Hz)', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 3, lfo_frequency: 5 }, { pass: true }],
    ['경계: S&H 3 Hz · 1.5 st (2.994로 읽힘)', { ...M3_TARGET, lfo_shape: 3, lfo_frequency: 3 }, { pass: true }],
    ['경계 밖: 2.9 Hz', { ...M3_TARGET, lfo_frequency: 2.9 }, { pass: false, why: 'tremble_slow' }],
    ['경계 밖: 10.3 Hz', { ...M3_TARGET, lfo_frequency: 10.3 }, { pass: false, why: 'tremble_fast' }],
    ['경계 밖: 4.8 Hz · 3 st', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 3, lfo_frequency: 4.8 }, { pass: false, why: 'tremble_wide' }],
    ['차단: S&H 2 Hz · 2 st', { ...M3_TARGET, lfo_shape: 3, oscillator_pitch_offset_lfo_amount: 2, lfo_frequency: 2 }, { pass: false, why: 'tremble_slow' }],
    ['차단: 필터만 흔들림', { ...L0, filter_frequency: 600, filter_lfo_amount: 0.5, lfo_frequency: 6, amplitude_envelope_release: 2500 }, { pass: false, why: 'tremble_none' }],
    ['차단: 음량만 흔들림', { ...L0, filter_frequency: 600, amplitude_lfo_amount: 1, lfo_frequency: 6, amplitude_envelope_release: 2500 }, { pass: false, why: 'tremble_none' }],
    ['차단: 음높이 엔벨로프 3 고정 (LFO 없음)', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 0, oscillator_pitch_offset_envelope_amount: 3 }, { pass: false, why: 'base' }],
    ['차단: 음높이 엔벨로프 3 + LFO', { ...M3_TARGET, oscillator_pitch_offset_envelope_amount: 3 }, { pass: false, why: 'base' }],
    ['차단: 잡음 + 음높이 LFO', { ...M3_TARGET, ...noise }, { pass: false, why: 'pitched' }],
    ['차단: 음높이 −24 + LFO', { ...M3_TARGET, oscillator_pitch_offset: -24 }, { pass: false, why: 'base' }],
    ['차단: LFO 빠르기 엔벨로프 +1', { ...M3_TARGET, lfo_frequency_envelope_amount: 1 }, { pass: false, why: 'tremble_fast' }],
    ['차단: 서스테인 0', { ...M3_TARGET, amplitude_envelope_sustain: 0 }, { pass: false, why: 'held' }],
    ['해법 S&H 6 Hz · 2 st', { ...M3_TARGET, lfo_shape: 3, oscillator_pitch_offset_lfo_amount: 2 }, { pass: true }],
    ['S&H 0.7 Hz · 2 st (2초 안에 점프가 적음)', { ...M3_TARGET, lfo_shape: 3, oscillator_pitch_offset_lfo_amount: 2, lfo_frequency: 0.7 }, { pass: false }],
    ['공명 1.0 (필터 600): 별 없음', { ...M3_TARGET, filter_resonance: 1 }, { pass: true, star: false }],
    ['10 Hz · 3.5 st', { ...M3_TARGET, oscillator_pitch_offset_lfo_amount: 3.5, lfo_frequency: 10 }, { pass: true, pin: true }]
  ] },
  C03: { start: L0, cases: [
    ['A04 피어남 (a900 r2500)', A04_BLOOM, { pass: true, near: [] }],
    ['A04 탁 (a0 d400 s0 r300)', A04_STRIKE, { pass: false, why: 'held' }],
    ['출발 L0', {}, { pass: false, why: 'slow', near: [] }],
    ['a900 r60', { amplitude_envelope_attack: 900 }, { pass: false, why: 'longTail', near: [] }],
    ['a5 r2500', { amplitude_envelope_release: 2500 }, { pass: false, why: 'slow', near: [] }],
    ['a2000 r1000 (거의)', { amplitude_envelope_attack: 2000, amplitude_envelope_release: 1000 }, { pass: false, why: 'longTail', near: ['longTail'] }],
    ['a300 r1200', { amplitude_envelope_attack: 300, amplitude_envelope_release: 1200 }, { pass: false, why: 'slow', near: [] }],
    ['a400 r1200 (거의)', { amplitude_envelope_attack: 400, amplitude_envelope_release: 1200 }, { pass: false, why: 'slow', near: ['slow'] }],
    ['a600 r1200', { amplitude_envelope_attack: 600, amplitude_envelope_release: 1200 }, { pass: true }],
    ['a100 r800', { amplitude_envelope_attack: 100, amplitude_envelope_release: 800 }, { pass: false, why: 'slow', near: ['longTail'] }],
    ['a900 s0 d300 r3000', { amplitude_envelope_attack: 900, amplitude_envelope_sustain: 0, amplitude_envelope_decay: 300, amplitude_envelope_release: 3000 }, { pass: false, why: 'held' }],
    ['a250 r1000 (손잡이 숫자와 잰 값은 다름)', { amplitude_envelope_attack: 250, amplitude_envelope_release: 1000 }, { pass: false, why: 'slow', pin: true }]
  ] },
  C04: { start: A05_START, hold: 4, cases: [
    ['출발 (변조량 0, 2 Hz)', {}, { pass: false, why: 'siren_none' }],
    ['12 st 0.5 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.5 }, { pass: true }],
    ['12 st 1 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 1 }, { pass: true }],
    ['12 st 0.3 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.3 }, { pass: true }],
    ['−12 st 0.7 Hz', { oscillator_pitch_offset_lfo_amount: -12, lfo_frequency: 0.7 }, { pass: true }],
    ['사각 LFO 12 st 0.7 Hz (두 음)', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.7, lfo_shape: 2 }, { pass: true }],
    ['톱니 LFO 12 st 1 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 1, lfo_shape: 1 }, { pass: true }],
    ['5 st 0.7 Hz (폭 10 st)', { oscillator_pitch_offset_lfo_amount: 5, lfo_frequency: 0.7 }, { pass: true }],
    ['너무 빠름: 12 st 2 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 2 }, { pass: false, why: 'siren_fast' }],
    ['너무 빠름: 12 st 6 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 6 }, { pass: false, why: 'siren_fast' }],
    ['너무 좁음: 3 st 0.7 Hz', { oscillator_pitch_offset_lfo_amount: 3, lfo_frequency: 0.7 }, { pass: false, why: 'siren_narrow' }],
    ['너무 느림: 12 st 0.15 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.15 }, { pass: false, why: 'siren_slow' }],
    ['S&H 12 st 1 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 1, lfo_shape: 3 }, { pass: false, why: 'siren_random' }],
    ['음높이 엔벨로프 24 고정', { oscillator_pitch_offset_envelope_amount: 24 }, { pass: false, traits: { siren: false } }],
    ['경계: 12 st 1.6 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 1.6 }, { pass: true }],
    ['경계: 톱니 LFO 12 st 1.6 Hz (1.608로 읽힘)', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 1.6, lfo_shape: 1 }, { pass: true }],
    ['경계: 12 st 0.26 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.26 }, { pass: true }],
    // One swing of 0.25 Hz is as long as the 4 s the key is held: it never
    // comes round twice, so it reads as one sweep and counts as too slow.
    ['경계: 12 st 0.25 Hz (4초에 한 번을 못 채움)', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.25 }, { pass: false, why: 'siren_slow', pin: true }],
    ['경계 밖: 12 st 1.7 Hz', { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 1.7 }, { pass: false, why: 'siren_fast' }],
    ['경계: 4 st 0.7 Hz (폭 8 st 바로 아래)', { oscillator_pitch_offset_lfo_amount: 4, lfo_frequency: 0.7 }, { pass: null }],
    ['필터 LFO만', { filter_lfo_amount: 0.8, lfo_frequency: 0.7 }, { pass: false, why: 'siren_none' }],
    ['잡음 + 12 st 0.7 Hz', { ...noise, oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.7 }, { pass: false, why: 'pitched' }],
    ['너무 넓음: 48 st 0.7 Hz (음높이가 뭉개짐)', { oscillator_pitch_offset_lfo_amount: 48, lfo_frequency: 0.7 }, { pass: false, why: 'pitched' }]
  ] }
};

const same = (a, b) => a.length === b.length && a.every((value, i) => value === b[i]);
const report = {};
for (const [id, group] of Object.entries(GROUPS)) {
  section(`5. 판정 ${id}`);
  if (verbose) console.log('       이름 | 중심 Hz | 음높이 뚜렷함 | f0 st | 어택 s | 꼬리 s | 움직임 폭/속도/종류/중심 | 피크 dB → 결과');
  report[id] = [];
  for (const [name, patch, want] of group.cases) {
    const render = renderPatch({ ...group.start, ...patch }, { ...EVAL, hold: group.hold ?? EVAL.hold });
    const f = extractFeatures(render), got = judge(id, f);
    const wrong = [];
    if (want.pass !== null && got.pass !== want.pass) wrong.push(`pass ${got.pass}`);
    if ('why' in want && got.why !== want.why) wrong.push(`why ${got.why} (기대 ${want.why})`);
    if ('near' in want && !same(got.near, want.near)) wrong.push(`near [${got.near}] (기대 [${want.near}])`);
    if ('star' in want && got.star !== want.star) wrong.push(`star ${got.star}`);
    if ('extras' in want && !same(got.extras, want.extras)) wrong.push(`extras [${got.extras}] (기대 [${want.extras}])`);
    for (const [trait, value] of Object.entries(want.traits ?? {})) if (got.traits[trait] !== value) wrong.push(`traits.${trait} ${got.traits[trait]}`);
    // What every result has to satisfy, whatever the case.
    if (got.pass !== (got.why === null)) wrong.push('pass와 why가 어긋남');
    if (got.pass && got.near.length) wrong.push('통과인데 near가 있음');
    if (got.star && !got.pass) wrong.push('통과가 아닌데 별');
    const line = `${String(Math.round(f.centroid)).padStart(5)} ${fix(f.tonal).padStart(5)} ${fix(f.f0Dev, 1).padStart(6)} ${fix(f.attack).padStart(5)} ${(fix(f.tail) + (f.heldAtOff ? '' : '!')).padStart(6)} `
      + `${fix(f.move.width, 1)}/${fix(f.move.rate, 2)}/${f.move.kind}/${fix(f.move.center, 1)}`.padStart(26) + ` ${fix(f.peakDb, 0).padStart(4)} → `
      + `${got.pass ? 'PASS' : 'fail'}${got.star ? '+star' : ''}${got.why ? ' why=' + got.why : ''}${got.near.length ? ' near=' + got.near : ''}${got.extras.length ? ' extras=' + got.extras : ''}`;
    report[id].push({ name, f, got });
    check(!wrong.length, `${id} ${name}${want.pass === null ? ' (기록만)' : want.pin ? ' (현재 동작 고정)' : ''}`, wrong.length ? `${wrong.join('; ')} | ${line}` : line);
  }
}

// ------------------------------------------------- 6. what callers rely on
section('6. 인터페이스 계약');
{
  const json = value => JSON.stringify(value);
  check(json(EVAL) === json({ rate: 48000, note: 55, hold: 2, tail: 4 }), 'EVAL 값');
  check(json(T) === json({
    dark: 450, darkStrict: 350, nearDarkHi: 450, tonalHi: 0.8, tonalLo: 0.45, attack: 0.25, tail: 1.0, quiet: -35, home: 0.5, f0: 1.0,
    siren: { rate: [0.25, 1.6], width: 8 }, tremble: { rate: [3, 10], width: [0.4, 7], wideWidth: 5, wideMinRate: 5 }
  }), 'T 값');

  const patch = { ...M2_TARGET }, before = json(patch);
  const render = renderPatch(patch);
  check(json(Object.keys(render)) === json(['x', 'trace', 'tmin', 'tmax', 'hold', 'tail', 'rate', 'note']), 'renderPatch 결과 키');
  check(render.x instanceof Float32Array && render.x.length === 6 * R && render.trace.length === 6000 && render.tmin.length === 6000 && render.tmax.length === 6000,
    '기본 렌더 = 2초 누름 + 4초 꼬리, 음높이 기록 1 ms마다', `${render.x.length} 샘플, 기록 ${render.trace.length}`);
  check(json(patch) === before, 'renderPatch가 받은 패치를 바꾸지 않음');
  const again = renderPatch(patch);
  check(render.x.every((value, i) => value === again.x[i]), '같은 패치는 늘 같은 소리(잡음 포함) → 들려준 B = 판정한 소리');
  const longer = renderPatch(L0, { hold: 4 });
  check(longer.hold === 4 && longer.tail === 4 && longer.rate === R && longer.note === 55 && longer.x.length === 8 * R, '옵션 일부만 줘도 나머지는 EVAL 값');

  let asked = 0;
  const sliced = await renderPatchAsync(patch, EVAL, () => { asked++; return true; });
  check(sliced !== null && sliced.x.every((value, i) => value === render.x[i]) && sliced.trace.every((value, i) => value === render.trace[i]), 'renderPatchAsync 결과 = renderPatch 결과');
  check(asked >= 20, 'renderPatchAsync가 0.25초 조각마다 양보', `alive ${asked}번`);
  let calls = 0;
  const stopped = await renderPatchAsync(patch, EVAL, () => ++calls < 3);
  check(stopped === null && calls === 3, '취소하면 null, 그 뒤로는 계산하지 않음', `alive ${calls}번`);
  check(await renderPatchAsync(patch, EVAL, () => false) === null, '처음부터 취소면 바로 null');
  let moved = 0;
  const timer = setInterval(() => moved++, 1);
  await renderPatchAsync(L0, { ...EVAL, hold: 4 });
  clearInterval(timer);
  check(moved >= 1, '렌더 도중 다른 일이 끼어들 수 있음', `타이머 ${moved}번`);

  const f = extractFeatures(render);
  check(json(Object.keys(f)) === json(['peakDb', 'centroid', 'tonal', 'f0Dev', 'attack', 'tail', 'heldAtOff', 'move', 'outline']), 'extractFeatures 결과 키');
  let top = 0, low = 0;
  for (const value of f.outline) { top = Math.max(top, value); low = Math.min(low, value); }
  check(f.outline instanceof Float32Array && f.outline.length === 600 && Math.abs(top - 1) < 1e-6 && low >= 0, 'outline = 10 ms 프레임 600개, 0..1 (가장 큰 곳 1)', `최대 ${fix(top, 4)}`);
  check(json(Object.keys(traitsOf(f))) === json(['quiet', 'dark', 'darkStrict', 'pitched', 'noisy', 'slow', 'held', 'longTail', 'base', 'home', 'tremble', 'siren'])
    && Object.values(traitsOf(f)).every(value => typeof value === 'boolean'), 'traitsOf 결과 키(모두 참·거짓)');
  const needs = { C02: ['dark', 'pitched', 'home'], C03: ['slow', 'longTail'], C04: ['siren', 'pitched'], M1: ['dark', 'pitched', 'home'], M2: ['noisy', 'slow', 'longTail', 'base'], M3: ['tremble', 'longTail', 'pitched', 'home'] };
  for (const [id, traits] of Object.entries(needs)) {
    const got = judge(id, f);
    check(json(Object.keys(got)) === json(['pass', 'star', 'traits', 'extras', 'near', 'why']) && json(Object.keys(got.traits)) === json(traits), `judge('${id}') 결과 모양`, json(Object.keys(got.traits)));
  }
  let thrown = null;
  try { judge('M9', f); } catch (error) { thrown = error; }
  check(thrown instanceof RangeError, '모르는 확인 이름은 RangeError');
  try { thrown = null; judge('constructor', f); } catch (error) { thrown = error; }
  check(thrown instanceof RangeError, "'constructor' 같은 이름도 RangeError");

  const bright = extractFeatures(renderPatch(L0));
  check(!judge('C02', bright).pass && judge('C02', bright, { ...T, dark: 2000 }).pass, '문턱 t를 바꿔 넘기면 그 값으로 판정');
  const strict = extractFeatures(renderPatch({ ...L0_SQ, filter_frequency: 1200 }));
  check(judge('C02', strict).pass && !judge('M1', strict).pass, '같은 소리(358 Hz): C02는 통과, M1은 거의(REV-09)');

  const silent = extractFeatures(renderPatch({ ...L0, amplitude: 0 }));
  const numbers = [silent.peakDb, silent.centroid, silent.tonal, silent.attack, silent.tail];
  check(numbers.every(Number.isFinite) && silent.f0Dev === null && silent.outline.every(value => value === 0), '무음 패치도 숫자가 깨지지 않음', `피크 ${fix(silent.peakDb, 0)} dB`);
  check(Object.keys(needs).every(id => judge(id, silent).why === 'quiet' && !judge(id, silent).pass), '무음은 모든 확인에서 quiet');

  // Renders at the rate of a 44.1 kHz device give the same verdicts.
  for (const [id, target] of [['M1', M1_TARGET], ['M2', M2_TARGET], ['M3', M3_TARGET]]) {
    const other = extractFeatures(renderPatch(target, { rate: 44100 })), here = extractFeatures(renderPatch(target));
    check(judge(id, other).pass && Math.abs(other.centroid - here.centroid) <= 0.05 * here.centroid, `${id} 목표를 44.1 kHz로 렌더해도 통과`, `무게중심 ${fix(other.centroid, 0)} / 48 kHz ${fix(here.centroid, 0)} Hz`);
  }
  // The targets pass their own check, and no start sound passes anything.
  for (const [id, start] of [['C02', L0], ['M1', L0_SQ], ['M2', L0], ['M3', L0], ['C03', L0]]) {
    check(!judge(id, extractFeatures(renderPatch(start))).pass, `${id}: 출발 소리는 통과가 아님`);
  }
}

// --------------------------------------------------------------- 7. timing
{
  const times = [];
  for (let i = 0; i < 5; i++) {
    const t0 = performance.now(), render = renderPatch(M3_TARGET), t1 = performance.now();
    const f = extractFeatures(render), t2 = performance.now();
    judge('M3', f);
    abGain(render.x, R);
    times.push([t1 - t0, t2 - t1, performance.now() - t2]);
  }
  times.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]);
  const [render, features, rest] = times[2];
  console.log(`\n참고(이 PC, Node ${process.versions.node}): 6초 렌더 ${fix(render, 0)} ms + 특성 ${fix(features, 0)} ms + 판정·음량 ${fix(rest, 0)} ms`);
}

console.log(`\n${checks - failed}/${checks} 통과${failed ? `, ${failed}건 불일치` : ''}`);
process.exitCode = failed ? 1 : 0;
