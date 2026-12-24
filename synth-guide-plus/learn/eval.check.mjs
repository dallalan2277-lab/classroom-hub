// Regression check of the learning-mode judge and the A/B loudness path.
//   node synth-guide-plus/learn/eval.check.mjs        exit 0: all as expected, 1: not
//   node synth-guide-plus/learn/eval.check.mjs -v     also prints every measurement
// Run it after any change to the voice, the judge or the sounds of the lesson.
// Nothing here needs a browser: the voice, the room and the limiter are the
// modules the page runs.
import { EVAL, T, renderPatch, renderPatchAsync, extractFeatures, traitsOf, judge, loudness, abGain } from './audio-eval.js';
import { CHECKS, K, L0, LEVEL, SOUNDS, STAR, STEPS, feedbackFor, tone } from './curriculum.js';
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

// ------------------------------------------------- the three waves of step 2
const square = { oscillator_pulse_amplitude: 1, oscillator_saw_amplitude: 0, amplitude: LEVEL.pulse };
const saw = { oscillator_pulse_amplitude: 0, oscillator_saw_amplitude: 1, amplitude: LEVEL.saw };
const noise = { oscillator_pulse_amplitude: 0, oscillator_saw_amplitude: 0, oscillator_noise_amplitude: 1, amplitude: LEVEL.noise };
const L0_SQ = { ...L0, ...square };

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
    ...SOUNDS, 'L0 (톱니 0.417)': L0, 'L0 사각 (0.245)': L0_SQ, '3발진기 최대(amp 1)': allMax,
    '3발진기 최대 + 공명 1.0 (cut 400)': { ...allMax, filter_frequency: 400, filter_resonance: 1 },
    '공명 1.0 (cut 1000)': { ...L0, filter_frequency: 1000, filter_resonance: 1 }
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
// Every "make this sound" check of the lesson, against the sounds and the dials
// of the lesson itself:
//   · the goal sound passes and the sound the scene starts with does not
//   · each miss names the right thing
//   · the last hint ("500 Hz 근처로 맞추고…") gives a sound that passes
//   · whatever the dials say, the words on the screen exist (never the general
//     fallback), and a student who only does what they say gets there
const HOLD = Object.fromEntries(STEPS.map(step => [step.id, step.hold]));
const V = values => Object.fromEntries(Object.entries(values).map(([key, value]) => [K[key], value]));
const wave = (name, level) => V({ saw: +(name === 'saw'), pulse: +(name === 'pulse'), noise: +(name === 'noise'), level: level * LEVEL[name] / LEVEL.saw });
const to = (place, level) => V({ vib: 0, wah: 0, trem: 0, ...(place === 'vib' ? { vib: 3 } : place === 'wah' ? { wah: .2 } : place === 'trem' ? { trem: .9 * level } : {}) });
const grid = (...axes) => axes.reduce((rows, axis) => rows.flatMap(row => axis.map(value => ({ ...row, ...value }))), [{}]);
const each = (key, ...values) => values.map(value => V({ [key]: value }));
const turn = (key, by, add = 0) => p => ({ ...p, [K[key]]: p[K[key]] * by + add });
const set = values => p => ({ ...p, ...values });
const limit = { cut: [20, 20000], a: [0, 3000], d: [1, 5000], s: [0, 1], r: [1, 5000], vib: [0, 24], rate: [.1, 20] };
const inside = p => { const o = { ...p }; for (const [key, [low, high]] of Object.entries(limit)) o[K[key]] = Math.min(high, Math.max(low, o[K[key]])); return o; };

const MAKE = {
  F2: {
    step: 'a03', start: L0, goal: SOUNDS.behindDoor, hint: V({ cut: 500 }), dials: grid(each('cut', 20, 60, 150, 500, 1500, 6000, 20000)),
    cases: [['필터 활짝', {}, 'dark'], ['필터 1500', V({ cut: 1500 }), 'dark'], ['필터 1000 (힌트의 위쪽 끝)', V({ cut: 1000 }), null], ['필터 300', V({ cut: 300 }), null], ['필터 맨 아래', V({ cut: 20 }), 'quiet']],
    obey: { dark: turn('cut', .6), open: turn('cut', 1.3), quiet: turn('cut', 1.3, 20) }
  },
  E1: {
    step: 'a04', start: SOUNDS.plucked, goal: SOUNDS.bloom, hint: V({ s: 1, a: 1000, r: 2000 }), dials: grid(each('a', 0, 300, 3000), each('s', 0, .5, 1), each('r', 1, 5000)),
    cases: [['튕기는 소리 그대로', {}, 'held'], ['서스테인만', V({ s: 1 }), 'slow'], ['서스테인·어택', V({ s: 1, a: 1000 }), 'longTail'], ['서스테인·릴리스', V({ s: 1, r: 2000 }), 'slow'],
      ['서스테인 12%', V({ s: .12, a: 1000, r: 2000 }), 'keeps'], ['서스테인 50%', V({ s: .5, a: 1000, r: 2000 }), null], ['어택 3초', V({ s: 1, a: 3000, r: 2000 }), 'arrives'], ['릴리스 5초', V({ s: 1, a: 1000, r: 5000 }), 'ends'], ['어택 0.4초', V({ s: 1, a: 400, r: 1500 }), 'slow'], ['어택 0.6초', V({ s: 1, a: 600, r: 1500 }), null]],
    obey: { held: turn('s', 1, .35), keeps: turn('s', 1, .2), slow: turn('a', 1.5, 100), arrives: turn('a', .75), longTail: turn('r', 1.5, 150), ends: turn('r', .75) }
  },
  L1: {
    step: 'a05', start: tone({ cut: 3000, rate: 2.5, vib: 0 }), goal: SOUNDS.siren, hint: V({ rate: .8, vib: 7 }), dials: grid(each('rate', .1, .5, 2.5, 20), each('vib', 0, 2, 12, 24)),
    cases: [['폭 0', {}, 'siren_none'], ['넓지만 빠름', V({ vib: 7 }), 'siren_fast'], ['느리지만 좁음', V({ rate: .6, vib: 2 }), 'siren_narrow'], ['너무 느림', V({ rate: .15, vib: 7 }), 'siren_slow'],
      ['한 옥타브', V({ rate: .7, vib: 12 }), null], ['느린 사이렌', V({ rate: .3, vib: 12 }), null], ['두 옥타브', V({ rate: .7, vib: 24 }), null]],
    obey: { siren_none: turn('vib', 1, 2), siren_narrow: turn('vib', 1, 2), siren_fast: turn('rate', .7), siren_slow: turn('rate', 1.4) }
  },
  M1: {
    step: 'a06', start: SOUNDS.hatFrom, goal: SOUNDS.hat, hint: { ...wave('noise', .75), ...V({ s: 0, d: 100 }) },
    dials: grid([{}, wave('saw', .75), wave('pulse', .75), wave('noise', .75)], each('d', 1, 60, 5000), each('s', 0, 1)),
    cases: [['파형 그대로', {}, 'noisy'], ['사각파로', wave('pulse', .75), 'noisy'], ['잡음만', wave('noise', .75), 'short'], ['잡음, 서스테인 0, 디케이 1.5초', { ...wave('noise', .75), ...V({ s: 0, d: 1500 }) }, 'short'],
      ['톱니파를 짧게', V({ s: 0, d: 60 }), 'noisy']],
    obey: { noisy: set(wave('noise', .75)), short: p => p[K.s] > 0 ? { ...p, [K.s]: 0 } : { ...p, [K.d]: p[K.d] * .6 }, enough: turn('d', 2, 5), quiet: turn('d', 2, 5) }
  },
  M2: {
    step: 'a06', start: SOUNDS.wobbleFrom, goal: SOUNDS.wobble, hint: { ...to('wah', SOUNDS.wobbleFrom[K.level]), ...V({ rate: 4.5, cut: 500 }) },
    dials: grid(['', 'vib', 'wah', 'trem'].map(place => to(place, SOUNDS.wobbleFrom[K.level])), each('rate', .1, 1, 4.5, 20), each('cut', 20, 500, 20000)),
    cases: [['처음 소리', {}, 'wobble_none'], ...[[20, 'lit'], [100, 'lit'], [250, null], [500, null], [900, null]].map(([cut, why]) => [`필터에, 4.5번, 차단 주파수 ${cut} Hz`, { ...to('wah'), ...V({ rate: 4.5, cut }) }, why]), ['음높이에', to('vib', .31), 'steadyPitch'], ['음량에', to('trem', .31), 'steadyLevel'], ['필터에, 1초에 1번', to('wah'), 'wobble_slow'],
      ['필터에, 1초에 15번', { ...to('wah'), ...V({ rate: 15 }) }, 'wobble_fast'], ['필터를 활짝 열고 아주 느리게', { ...to('wah'), ...V({ rate: .1, cut: 20000 }) }, 'murky'], ['필터에, 4.5번, 아직 밝음', { ...to('wah'), ...V({ rate: 4.5 }) }, 'murky']],
    obey: { wobble_none: set(to('wah')), steadyPitch: set(to('wah')), steadyLevel: set(to('wah')), wobble_slow: turn('rate', 1.3), wobble_fast: turn('rate', .75), murky: turn('cut', .7), lit: turn('cut', 1.4, 20), quiet: turn('cut', 1.5) }
  },
  M3: {
    step: 'a06', start: SOUNDS.flyFrom, goal: SOUNDS.fly, hint: p => ({ ...p, ...wave('noise', 1), ...to('trem', LEVEL.noise), ...V({ rate: 11 }) }),
    dials: grid(['saw', 'pulse', 'noise'].flatMap(name => ['', 'vib', 'wah', 'trem'].map(place => { const w = wave(name, 1); return { ...w, ...to(place, w[K.level]) }; })), each('rate', .1, 11, 20)),
    cases: [['처음 소리', {}, 'noisy'], ['잡음만', wave('noise', 1), 'chop_none'], ['잡음, 필터에', { ...wave('noise', 1), ...to('wah') }, 'steadyCut'], ['잡음, 음높이에', { ...wave('noise', 1), ...to('vib') }, 'steadyPitch'],
      ['잡음, 음량에, 1초에 2번', { ...wave('noise', 1), ...to('trem', LEVEL.noise) }, 'chop_slow']],
    obey: { noisy: p => { const on = p[K.trem] > .02, w = wave('noise', 1); return { ...p, ...w, ...(on ? to('trem', w[K.level]) : {}) }; }, chop_none: set(to('trem', LEVEL.noise)), steadyPitch: set(to('trem', LEVEL.noise)), steadyCut: set(to('trem', LEVEL.noise)), chop_slow: turn('rate', 1.4), chop_fast: turn('rate', .8) }
  }
};
const heard = new Map();
function look(id, patch, hold) {
  const key = id + JSON.stringify(patch);
  if (!heard.has(key)) heard.set(key, judge(id, extractFeatures(renderPatch(patch, { ...EVAL, hold }))));
  return heard.get(key);
}
const FALLBACK = feedbackFor('F2', { pass: false, why: 'no such thing' });
for (const [id, m] of Object.entries(MAKE)) {
  section(`5. 만들기 ${id}`);
  const hold = HOLD[m.step];
  check(look(id, m.goal, hold).pass, `${id} 목표 소리는 통과`, String(look(id, m.goal, hold).why));
  check(!look(id, m.start, hold).pass, `${id} 처음 소리는 통과가 아님`);
  const hinted = typeof m.hint === 'function' ? m.hint(m.start) : { ...m.start, ...m.hint };
  check(look(id, hinted, hold).pass, `${id} 마지막 힌트대로 맞추면 통과`, String(look(id, hinted, hold).why));
  for (const [name, patch, why] of m.cases) {
    const got = look(id, { ...m.start, ...patch }, hold);
    check(got.why === why && got.pass === (why === null), `${id} ${name} → ${why ?? '통과'}`, String(got.why));
  }
  let most = 0, lost = [], silent = new Set();
  for (const dial of m.dials) {
    let p = inside({ ...m.start, ...dial }), got = look(id, p, hold), n = 0;
    const path = [];
    while (!got.pass && n < 24) {
      path.push(got.why);
      if (feedbackFor(id, got) === FALLBACK) silent.add(got.why);
      if (!m.obey[got.why]) break;
      p = inside(m.obey[got.why](p)); got = look(id, p, hold); n++;
    }
    if (!got.pass) lost.push(JSON.stringify(dial) + ' ' + path.slice(-6).join('>'));
    most = Math.max(most, n);
  }
  check(!lost.length, `${id} 손잡이 ${m.dials.length}가지 어디서든 안내대로만 하면 통과`, lost.length ? `${lost.length}곳에서 못 감: ${lost.slice(0, 3).join(' | ')}` : `가장 멀리서 ${most}번`);
  check(!silent.size, `${id} 틀린 까닭마다 정해 둔 말이 있음`, [...silent].join(', '));
}

// ------------------------------------------------- 6. what callers rely on
section('6. 인터페이스 계약');
{
  const json = value => JSON.stringify(value);
  check(json(EVAL) === json({ rate: 48000, note: 55, hold: 2, tail: 4 }), 'EVAL 값');
  const patch = { ...SOUNDS.wobble }, before = json(patch);
  const render = renderPatch(patch);
  check(json(Object.keys(render)) === json(['x', 'trace', 'tmin', 'tmax', 'cut', 'level', 'mix', 'hold', 'tail', 'rate', 'note']), 'renderPatch 결과 키', json(Object.keys(render)));
  check(render.x instanceof Float32Array && render.x.length === 6 * R && [render, render.cut, render.level].every(lane => lane.trace.length === 6000 && lane.tmin.length === 6000 && lane.tmax.length === 6000),
    '기본 렌더 = 2초 누름 + 4초 꼬리, 기록 셋은 1 ms마다', `${render.x.length} 샘플, 기록 ${render.trace.length}`);
  check(json(patch) === before, 'renderPatch가 받은 패치를 바꾸지 않음');
  const again = renderPatch(SOUNDS.fly), once = renderPatch(SOUNDS.fly);
  check(once.x.every((value, i) => value === again.x[i]), '같은 패치는 늘 같은 소리(잡음 포함) → 들려준 소리 = 판정한 소리');
  const longer = renderPatch(L0, { hold: 4 });
  check(longer.hold === 4 && longer.tail === 4 && longer.rate === R && longer.note === 55 && longer.x.length === 8 * R, '옵션 일부만 줘도 나머지는 EVAL 값');

  let asked = 0;
  const sliced = await renderPatchAsync(patch, EVAL, () => { asked++; return true; });
  check(sliced !== null && sliced.x.every((value, i) => value === render.x[i]) && sliced.cut.trace.every((value, i) => value === render.cut.trace[i]), 'renderPatchAsync 결과 = renderPatch 결과');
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
  let top = 0, low = 0;
  for (const value of f.outline) { top = Math.max(top, value); low = Math.min(low, value); }
  check(f.outline instanceof Float32Array && f.outline.length === 600 && Math.abs(top - 1) < 1e-6 && low >= 0, 'outline = 10 ms 프레임 600개, 0..1 (가장 큰 곳 1)', `최대 ${fix(top, 4)}`);
  check(Object.values(traitsOf(f)).every(value => typeof value === 'boolean'), 'traitsOf 결과는 모두 참·거짓');
  check(json([...CHECKS, STAR].filter(c => c.make).map(c => c.id)) === json(Object.keys(MAKE)), '수업의 만들기 문항이 모두 이 시험에 들어 있음');
  for (const id of Object.keys(MAKE)) {
    const got = judge(id, f);
    check(json(Object.keys(got)) === json(['pass', 'traits', 'why']) && Object.values(got.traits).every(value => typeof value === 'boolean'), `judge('${id}') 결과 모양`, json(Object.keys(got.traits)));
  }
  for (const name of ['M9', 'constructor']) {
    let thrown = null;
    try { judge(name, f); } catch (error) { thrown = error; }
    check(thrown instanceof RangeError, `모르는 확인 이름 '${name}'은 RangeError`);
  }
  check(!judge('F2', extractFeatures(renderPatch(L0))).pass && judge('F2', extractFeatures(renderPatch(L0)), { ...T, dark: 9000 }).pass, '문턱 t를 바꿔 넘기면 그 값으로 판정');

  const silent = extractFeatures(renderPatch({ ...L0, amplitude: 0 }));
  const numbers = [silent.peakDb, silent.centroid, silent.tonal, silent.attack, silent.tail, silent.length];
  check(numbers.every(Number.isFinite) && silent.f0Dev === null && silent.outline.every(value => value === 0), '무음 패치도 숫자가 깨지지 않음', `피크 ${fix(silent.peakDb, 0)} dB`);
  check(Object.keys(MAKE).every(id => judge(id, silent).why === 'quiet' && !judge(id, silent).pass), '무음은 모든 확인에서 quiet');
  // Renders at the rate of a 44.1 kHz device give the same verdicts.
  for (const [id, m] of Object.entries(MAKE)) {
    const other = judge(id, extractFeatures(renderPatch(m.goal, { rate: 44100, hold: HOLD[m.step] })));
    check(other.pass, `${id} 목표를 44.1 kHz로 렌더해도 통과`, String(other.why));
  }
}

// ------------------------------------------------- 7. sounds set side by side
// What the text says about two sounds has to be true of the sounds.
section('7. 견주어 듣는 소리');
{
  const loud = patch => { const r = renderPatch(patch); return loudness(r.x.subarray(0, 2 * R), R); };
  const seen = patch => extractFeatures(renderPatch(patch, { ...EVAL, hold: 4 }));
  const [full, softer, darker] = [SOUNDS.full, SOUNDS.softer, SOUNDS.darker].map(patch => ({ lkfs: loud(patch), f: extractFeatures(renderPatch(patch)) }));
  check(softer.lkfs <= full.lkfs - 5 && darker.lkfs <= full.lkfs - 5, '필터 단계: 소리 1과 2가 모두 처음 소리보다 5 LU 넘게 작음', `${fix(full.lkfs)} / ${fix(softer.lkfs)} / ${fix(darker.lkfs)} LKFS`);
  check(Math.abs(softer.f.centroid - full.f.centroid) <= .02 * full.f.centroid && darker.f.centroid < .4 * full.f.centroid, '크기만 줄인 소리는 음색이 처음과 같고, 어두워진 소리는 다름', `${fix(full.f.centroid, 0)} / ${fix(softer.f.centroid, 0)} / ${fix(darker.f.centroid, 0)} Hz`);
  for (const [name, patch, lane] of [['음높이', SOUNDS.shakePitch, 'move'], ['필터', SOUNDS.shakeFilter, 'cut'], ['음량', SOUNDS.shakeLevel, 'level'], ['가린 소리 음높이', SOUNDS.guessPitch, 'move'], ['가린 소리 필터', SOUNDS.guessFilter, 'cut'], ['가린 소리 음량', SOUNDS.guessLevel, 'level']]) {
    const f = seen(patch), moves = ['move', 'cut', 'level'].filter(key => f[key].width > { move: .1, cut: .1, level: .05 }[key]);
    check(moves.length === 1 && moves[0] === lane, `LFO → ${name}: 그곳만 흔들림`, moves.join(', '));
    check(Math.abs(f[lane].rate - patch[K.rate]) <= .05 * patch[K.rate], `LFO → ${name}: 빠르기`, `${fix(f[lane].rate)} / ${fix(patch[K.rate])} Hz`);
  }
  const [low, high] = [SOUNDS.lowLoud, SOUNDS.highSoft].map(patch => ({ lkfs: loud(patch), f: extractFeatures(renderPatch(patch)) }));
  check(low.f.f0Dev < -11.5 && Math.abs(high.f.f0Dev) < .5 && low.lkfs > high.lkfs + 6, '정리 1: 낮은 쪽이 한 옥타브 낮고 더 큼', `${fix(low.f.f0Dev, 1)} / ${fix(high.f.f0Dev, 1)} 반음, ${fix(low.lkfs)} / ${fix(high.lkfs)} LKFS`);
  const swell = seen(SOUNDS.swell);
  check(swell.mix.tone === 0 && swell.mix.noise > 0 && swell.cut.kind === 'periodic' && Math.abs(swell.cut.rate - .5) < .03 && swell.move.width < .1 && swell.level.width < .05, '정리 3: 음높이 없는 잡음이고 필터만 1초에 0.5번 되풀이해 흔들림', `${fix(swell.cut.rate)} Hz, ${fix(swell.cut.width, 1)} 옥타브`);
  // A fast tune: the key is down 0.1 s. The three-second attack is hardly there yet.
  const tap = patch => { const r = renderPatch(patch, { ...EVAL, hold: .1, tail: 1 }); return dB(peakOf(r.x)); };
  check(tap(SOUNDS.fixed) - tap(SOUNDS.broken) >= 15, '정리 4: 고친 소리가 짧은 음에서 15 dB 넘게 큼', `${fix(tap(SOUNDS.broken), 1)} → ${fix(tap(SOUNDS.fixed), 1)} dB`);
}

// --------------------------------------------------------------- 8. timing
{
  const times = [];
  for (let i = 0; i < 5; i++) {
    const t0 = performance.now(), render = renderPatch(SOUNDS.wobble), t1 = performance.now();
    const f = extractFeatures(render), t2 = performance.now();
    judge('M2', f);
    abGain(render.x, R);
    times.push([t1 - t0, t2 - t1, performance.now() - t2]);
  }
  times.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]);
  const [render, features, rest] = times[2];
  console.log(`\n참고(이 PC, Node ${process.versions.node}): 6초 렌더 ${fix(render, 0)} ms + 특성 ${fix(features, 0)} ms + 판정·음량 ${fix(rest, 0)} ms`);
}

console.log(`\n${checks - failed}/${checks} 통과${failed ? `, ${failed}건 불일치` : ''}`);
process.exitCode = failed ? 1 : 0;
