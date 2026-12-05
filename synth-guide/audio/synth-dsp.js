import { clamp, defaults, denormalize, normalize, parameters } from './parameters.js';

const TAU = 2 * Math.PI;
const lerp = (a, b, t) => a + (b - a) * t;
export const midiHz = midi => 440 * 2 ** ((midi - 69) / 12);

export function noiseGenerator(seed) {
  return () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 2147483648 - 1;
  };
}

function polyBlep(phase, step) {
  if (phase < step) {
    const t = phase / step;
    return 2 * t - t * t - 1;
  }
  if (phase > 1 - step) {
    const t = (phase - 1) / step;
    return t * t + 2 * t + 1;
  }
  return 0;
}

export function pulse(phase, step, duty) {
  const falling = phase - duty;
  return (phase < duty ? 1 : -1) + polyBlep(phase, step)
    - polyBlep(falling < 0 ? falling + 1 : falling, step);
}

export const saw = (phase, step) => 1 - 2 * phase + polyBlep(phase, step);
export const pulseDuty = width => clamp(0.5 + width * 0.49245, 0.00755, 0.99245);

// Low harmonics of the pulse edge correction at −50%, 0%, +50%.
// The measured 3 kHz patch needs an asymmetric correction after removing the
// four-pole response. The 18 kHz patch uses the two PolyBLEP edges alone.
const pulseCorrectionSize = 256;
const pulseCorrection = [
  [[.48728,0],[0,0],[-.04938,-.08463],[-.17929,.01031],[-.04696,.14916],
    [-.01199,.01235],[-.05041,.1058],[.04534,.06985],[.00109,.02077],
    [-.00021,.07981],[.08259,.04309],[.01552,-.0334],[-.01623,.05885]],
  [[-.01722,0],[0,0],[-.05416,.02809],[-.07294,-.052],[.00986,.08608],
    [-.1391,.10997],[.02239,-.00579],[.00208,.12882],[.00062,-.01132],
    [.06899,.08728],[-.01802,.00101],[.08235,.02004],[-.00888,.00904]],
  [[-.47255,0],[0,0],[-.01791,-.06115],[.04188,-.10176],[.09764,-.01642],
    [.05006,.12813],[-.05263,.15249],[-.08183,.0519],[-.0022,-.01787],
    [.0712,.01575],[.05256,.06367],[.00037,.03541],[.0051,-.02966]]
].map(harmonics => Float64Array.from({ length:pulseCorrectionSize + 1 }, (_, index) =>
  harmonics.reduce((sum, [real, imaginary], harmonic) => {
    const phase = TAU * index * harmonic / pulseCorrectionSize;
    return sum + real * Math.cos(phase) - imaginary * Math.sin(phase);
  }, 0)));

function pulseContour(phase, width, cutoffRatio, resonance) {
  const strength = clamp(1 - Math.abs(cutoffRatio - 3000/440) / 5) * clamp((.55 - resonance) / .35);
  if (!strength) return 0;
  const position = phase * pulseCorrectionSize;
  const index = Math.floor(position);
  const center = pulseCorrection[1];
  const side = pulseCorrection[width < 0 ? 0 : 2];
  const amount = Math.abs(width) * 2;
  const a = lerp(center[index], side[index], Math.min(1, amount));
  const b = lerp(center[index + 1], side[index + 1], Math.min(1, amount));
  return strength * Math.min(1, 2 - amount) * lerp(a,b,position - index);
}

export function lfoValue(shape, phase, held) {
  switch (shape) {
    case 1: return 1 - phase * 2;
    case 2: return phase < 0.5 ? 1 : -1;
    case 3: return held;
    default: return Math.sin(phase * TAU);
  }
}

const envelopeCurve = (progress, exponent) => Math.expm1(-progress * exponent) / Math.expm1(-exponent);
export class Envelope {
  constructor(sampleRate) {
    this.rate = sampleRate;
    this.reset();
  }
  reset() {
    this.stage = 'idle';
    this.level = this.start = this.progress = 0;
  }
  gate(on) {
    this.start = this.level;
    this.stage = on ? 'attack' : 'release';
    this.progress = 0;
  }
  step(attack, decay, sustain, release) {
    if (this.stage === 'idle') return 0;
    if (this.stage === 'sustain') return this.level = sustain;
    const time = this.stage === 'attack' ? attack : this.stage === 'decay' ? decay : release;
    this.progress = Math.min(1, this.progress + 1000 / Math.max(1000, time * this.rate));
    if (this.stage === 'attack') {
      this.level = lerp(this.start, 1, envelopeCurve(this.progress, 2.4));
      if (this.progress === 1) {
        this.stage = 'decay';
        this.progress = 0;
      }
    } else if (this.stage === 'decay') {
      this.level = lerp(1, sustain, envelopeCurve(this.progress, 4));
      if (this.progress === 1) this.stage = 'sustain';
    } else {
      this.level = this.start * (1 - envelopeCurve(this.progress, 3.1));
      if (this.progress === 1) this.reset();
    }
    return this.level;
  }
  position() {
    return { stage: this.stage, level: this.level, progress: this.progress };
  }
}

// Two topology-preserving second-order low-pass sections form four poles.
// The damping of the second section tracks the measured resonance control.
export function resonanceShape(resonance, frequency) {
  const t = clamp((resonance - 0.48) / 0.22);
  const high = clamp((resonance - 0.7) / 0.3);
  const brightness = clamp(Math.log2(frequency / 1000) / 2, -1, 1);
  return {
    ratio: 1 - 0.054 * t + 0.019 * high + 0.024 * brightness * t,
    q: lerp(0.5, 1.9, clamp(resonance / .2))
      + (3.8 + Math.max(0, brightness) * 1.8 - 1.9) * clamp((resonance - .2) / .5)
      + (3.8 + Math.max(0, brightness) * 1.8) * ((16.8 / 3.8) ** high - 1)
  };
}

// A short symmetric feed-forward contour matches the low-resonance shoulder
// while leaving the four feedback poles and high-resonance peaks intact.
const contourInner = .1925;
const contourOuter = .1188;
const contourMix = (cutoff, resonance) => clamp((2000 - cutoff) / 1000) * clamp(1 - resonance / .2);
const contourDelay = (cutoff, rate) => rate / (16 * cutoff);

class FilterSection {
  constructor() { this.reset(); }
  reset() { this.ic1 = this.ic2 = 0; }
  tune(g, q) {
    this.a1 = 1 / (1 + g * (g + 1 / q));
    this.a2 = g * this.a1;
    this.a3 = g * this.a2;
  }
  step(input) {
    const error = input - this.ic2;
    const v1 = this.a1 * this.ic1 + this.a2 * error;
    const v2 = this.ic2 + this.a2 * this.ic1 + this.a3 * error;
    this.ic1 = 2 * v1 - this.ic1;
    this.ic2 = 2 * v2 - this.ic2;
    return v2;
  }
}

export class Lowpass {
  constructor(rate) {
    this.rate = rate;
    this.sections = [new FilterSection(), new FilterSection()];
    this.history = new Float64Array(Math.ceil(rate / 80) + 2);
    this.cursor = 0;
    this.frequency = this.resonance = -1;
  }
  reset() { this.sections.forEach(section => section.reset()); this.history.fill(0); }
  tune(cutoff, resonance) {
    if (cutoff === this.frequency && resonance === this.resonance) return;
    this.frequency = cutoff;
    this.resonance = resonance;
    const { ratio, q } = resonanceShape(resonance, cutoff);
    this.sections[0].tune(Math.tan(Math.PI * Math.min(cutoff, this.rate * 0.45) / this.rate), 0.5);
    this.sections[1].tune(Math.tan(Math.PI * Math.min(cutoff * ratio, this.rate * 0.45) / this.rate), q);
    this.contour = contourMix(cutoff, resonance);
    this.delay = contourDelay(cutoff, this.rate);
  }
  step(input) {
    const value = this.sections[1].step(this.sections[0].step(input));
    this.history[this.cursor] = value;
    let sample = value;
    if (this.contour) {
      const d = this.delay;
      const center = this.delayed(2 * d);
      const inner = contourInner * (this.delayed(d) + this.delayed(3 * d) - 2 * center);
      const outer = contourOuter * (value + this.delayed(4 * d) - 2 * center);
      sample = lerp(value, center + inner + outer, this.contour);
    }
    if (++this.cursor === this.history.length) this.cursor = 0;
    return sample;
  }
  delayed(delay) {
    const frames = Math.floor(delay);
    const size = this.history.length;
    const i = (this.cursor - frames + size) % size;
    return lerp(this.history[i], this.history[(i + size - 1) % size], delay - frames);
  }
}

export function filterMagnitude(hz, cutoff, resonance, rate = 48000) {
  const response = (frequency, q) => {
    const ratio = Math.tan(Math.PI * Math.min(hz, rate * 0.499) / rate)
      / Math.tan(Math.PI * Math.min(frequency, rate * 0.45) / rate);
    return 1 / Math.hypot(1 - ratio * ratio, ratio / q);
  };
  const shape = resonanceShape(resonance, cutoff);
  const base = response(cutoff, 0.5) * response(cutoff * shape.ratio, shape.q);
  const mix = contourMix(cutoff, resonance);
  if (!mix) return base;
  const weights = [contourOuter, contourInner, 1 - 2*(contourInner + contourOuter), contourInner, contourOuter];
  const omega = TAU * hz / rate;
  let real = 1 - mix, imaginary = 0;
  weights.forEach((weight, i) => {
    const delay = i * contourDelay(cutoff, rate);
    const frame = Math.floor(delay);
    real += mix * weight * lerp(Math.cos(omega * frame), Math.cos(omega * (frame + 1)), delay - frame);
    imaginary += mix * weight * lerp(Math.sin(omega * frame), Math.sin(omega * (frame + 1)), delay - frame);
  });
  return base * Math.hypot(real, imaginary);
}

function parameterValue(id, value) {
  const spec = Object.hasOwn(parameters,id) ? parameters[id] : null;
  if (!spec || !Number.isFinite(value)) return undefined;
  const bounded = clamp(value, spec.min, spec.max);
  return spec.curve === 'steps' ? Math.round(bounded) : bounded;
}

export class SynthDSP {
  constructor(rate, initial = {}) {
    this.rate = rate;
    this.p = { ...defaults };
    for (const [id, value] of Object.entries(initial)) {
      const bounded = parameterValue(id, value);
      if (bounded !== undefined) this.p[id] = bounded;
    }
    this.target = { ...this.p };
    this.ramps = new Map();
    this.amp = new Envelope(rate);
    this.mod = new Envelope(rate);
    this.filter = new Lowpass(rate);
    this.noise = noiseGenerator(0x53ca5efa);
    this.randomHold = noiseGenerator(0x19c72b95);
    this.lfoPhase = this.pulsePhase = this.sawPhase = 0;
    this.held = this.randomHold();
    this.nextHold = this.randomHold();
    this.notes = [];
    this.pitch = this.goal = 60;
    this.width = this.p.oscillator_pulse_width;
    this.offset = this.p.oscillator_pitch_offset;
    this.cutoff = normalize('filter_frequency', this.p.filter_frequency);
    this.volume = this.p.amplitude;
    this.speed = normalize('lfo_frequency', this.p.lfo_frequency);
  }
  setParams(values) {
    if (Object.hasOwn(values,'global_slew_time')) this.setParameter('global_slew_time',values.global_slew_time);
    for (const [id,value] of Object.entries(values)) {
      if (id !== 'global_slew_time') this.setParameter(id,value);
    }
  }
  setParameter(id, value) {
    const bounded = parameterValue(id, value);
    const length = Math.round(this.target.global_slew_time * this.rate / 1000);
    if (bounded === undefined || bounded === this.target[id] && (length || !this.ramps.has(id))) return;
    this.target[id] = bounded;
    if (!length || id === 'global_slew_time' || id === 'lfo_shape') {
      this.p[id] = bounded;
      this.ramps.delete(id);
    } else {
      this.ramps.set(id, { step: (bounded - this.p[id]) / length, left: length });
    }
  }
  aim(note) {
    if (note === this.goal) return;
    this.glideFrom = this.pitch;
    this.glideProgress = 0;
    this.goal = note;
  }
  on(id, note) {
    const wasHeld = this.notes.length > 0;
    this.notes = this.notes.filter(entry => entry.id !== id);
    this.notes.push({ id, note });
    this.aim(note);
    if (!wasHeld) {
      this.pitch = note;
      this.amp.gate(true);
      this.mod.gate(true);
    }
  }
  off(id) {
    if (!this.notes.some(entry => entry.id === id)) return;
    this.notes = this.notes.filter(entry => entry.id !== id);
    const next = this.notes.at(-1);
    if (next) this.aim(next.note);
    else {
      this.amp.gate(false);
      this.mod.gate(false);
    }
  }
  silence() {
    this.notes.length = 0;
    this.amp.reset();
    this.mod.reset();
    this.filter.reset();
  }
  snapshot() {
    return {
      pulse_width: (this.width + 1) / 2,
      pitch_offset: (this.offset + 48) / 96,
      filter_frequency: this.cutoff,
      filter_resonance: this.p.filter_resonance,
      sample_rate: this.rate,
      amplitude: this.volume,
      lfo_frequency: this.speed,
      lfo_phase: this.displayPhase,
      lfo_value: this.lfo,
      lfo_shape: this.p.lfo_shape,
      lfo_next: this.displayNextHold,
      amp: this.amp.position(),
      mod: this.mod.position()
    };
  }
  step() {
    const p = this.p;
    for (const [id, ramp] of this.ramps) {
      p[id] += ramp.step;
      if (--ramp.left === 0) {
        p[id] = this.target[id];
        this.ramps.delete(id);
      }
    }
    const amp = this.amp.step(p.amplitude_envelope_attack, p.amplitude_envelope_decay,
      p.amplitude_envelope_sustain, p.amplitude_envelope_release);
    const mod = this.mod.step(p.modulation_envelope_attack, p.modulation_envelope_decay,
      p.modulation_envelope_sustain, p.modulation_envelope_release);
    const baseSpeed = normalize('lfo_frequency', p.lfo_frequency);
    this.speed = clamp(baseSpeed + mod * p.lfo_frequency_envelope_amount);
    this.displayPhase = this.lfoPhase;
    this.displayNextHold = this.nextHold;
    this.lfo = lfoValue(p.lfo_shape, this.lfoPhase, this.held);
    this.lfoPhase += denormalize('lfo_frequency', this.speed) / this.rate;
    if (this.lfoPhase >= 1) {
      this.lfoPhase -= 1;
      this.held = this.nextHold;
      this.nextHold = this.randomHold();
    }
    const lfo = this.lfo;
    this.width = clamp(p.oscillator_pulse_width + lfo * p.oscillator_pulse_width_lfo_amount
      + mod * p.oscillator_pulse_width_envelope_amount, -1, 1);
    this.offset = clamp(p.oscillator_pitch_offset + lfo * p.oscillator_pitch_offset_lfo_amount
      + mod * p.oscillator_pitch_offset_envelope_amount, -48, 48);
    const baseCutoff = normalize('filter_frequency', p.filter_frequency);
    this.cutoff = clamp(baseCutoff + lfo * p.filter_lfo_amount + mod * p.filter_envelope_amount);
    this.volume = clamp(p.amplitude + lfo * p.amplitude_lfo_amount);
    if (!amp && this.amp.stage === 'idle') return 0;

    if (!p.glide_time) this.pitch = this.goal;
    else if (this.pitch !== this.goal) {
      this.glideProgress += 1000 / (this.rate * p.glide_time);
      // In semitones, the measured trajectory is nearly linear after its
      // short initial catch-up ramp. The join and both endpoints are continuous.
      const progress = 1.025 * this.glideProgress + Math.min(.05, this.glideProgress);
      this.pitch = lerp(this.glideFrom, this.goal, clamp(progress));
    }
    const note = this.pitch + this.offset;
    const pulseHz = midiHz(note);
    const pulseStep = Math.min(0.45, pulseHz / this.rate);
    const sawStep = Math.min(0.45, midiHz(note + p.oscillator_saw_detune_coarse + p.oscillator_saw_detune_fine / 100) / this.rate);
    const cutoff = this.cutoff === baseCutoff
      ? p.filter_frequency : denormalize('filter_frequency', this.cutoff);
    const square = pulse(this.pulsePhase, pulseStep, pulseDuty(this.width))
      + clamp(2 - 48 * pulseStep) * pulseContour(this.pulsePhase, this.width, cutoff / pulseHz, p.filter_resonance);
    const signal = square * p.oscillator_pulse_amplitude
      + saw(this.sawPhase, sawStep) * p.oscillator_saw_amplitude + this.noise() * p.oscillator_noise_amplitude;
    this.pulsePhase = (this.pulsePhase + pulseStep) % 1;
    this.sawPhase = (this.sawPhase + sawStep) % 1;
    this.filter.tune(cutoff, p.filter_resonance);
    const sample = this.filter.step(signal);
    return (Math.abs(sample) <= 2 ? sample : Math.sign(sample) * (2 + 0.75 * Math.tanh((Math.abs(sample) - 2) / 0.75)))
      * this.volume * amp * 0.795;
  }
}

const ceiling = 10 ** (-1.02 / 20);
export function limitSample(sample) {
  const knee = 0.62;
  const driven = sample * 0.79;
  if (Math.abs(driven) <= knee) return driven;
  return Math.sign(driven) * (knee + (ceiling - knee) * Math.tanh((Math.abs(driven) - knee) / (ceiling - knee)));
}
