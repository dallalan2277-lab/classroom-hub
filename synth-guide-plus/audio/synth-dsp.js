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

// ---------------------------------------------------------------- oscillators
// Two-sample polynomial band-limited step. The voice runs these at twice the
// output rate, so the residual aliasing lands above the audible band and is
// removed by the half-band decimator.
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

// Bipolar pulse between −1 and +1. Its mean is 2·duty − 1; the voice removes it.
export function pulse(phase, step, duty) {
  const falling = phase - duty;
  return (phase < duty ? 1 : -1) + polyBlep(phase, step)
    - polyBlep(falling < 0 ? falling + 1 : falling, step);
}

// Rising ramp: climbs from −1 to +1 and drops back at the end of the cycle.
export const saw = (phase, step) => 2 * phase - 1 - polyBlep(phase, step);
export const pulseDuty = width => clamp(0.5 + width * 0.49245, 0.00755, 0.99245);

export function lfoValue(shape, phase, held) {
  switch (shape) {
    case 1: return 1 - phase * 2;
    case 2: return phase < 0.5 ? 1 : -1;
    case 3: return held;
    default: return Math.sin(phase * TAU);
  }
}

// ------------------------------------------------------------------ envelopes
const envelopeCurve = (progress, exponent) => Math.expm1(-progress * exponent) / Math.expm1(-exponent);
export class Envelope {
  // minAttack / minRelease (ms) keep an audio-rate gain from stepping: a zero
  // attack still rises over a couple of milliseconds and the shortest release
  // still leaves a short tail.
  constructor(sampleRate, minAttack = 0, minRelease = 0) {
    this.rate = sampleRate;
    this.minAttack = minAttack;
    this.minRelease = minRelease;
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
    const time = this.stage === 'attack' ? Math.max(attack, this.minAttack)
      : this.stage === 'decay' ? decay : Math.max(release, this.minRelease);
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

// --------------------------------------------------------------------- filter
// Four-pole transistor-ladder model: four zero-delay-feedback one-pole stages
// inside a global feedback loop of gain k. The feedback path saturates, which
// is what bounds self-oscillation; the forward path stays linear.
//
// Small-signal response:  H(x) = 1 / ((1 + j·x)^4 + k),  x = tan(π·f/R) / g.
// Passband gain is 1/(1 + k), the loop oscillates on its own from k = 4.
const cutoffTrim = 0.965;     // resonance and self-oscillation sit just under the dial value
const feedbackLevel = 0.92;   // level at which the feedback path saturates
const selfOscillation = 4;    // loop gain where the ladder sustains its own sine
const resonanceCurve = [[0, 0], [0.5, 2.1], [0.85, 3.3], [1, 4.1]];

export function ladderFeedback(resonance) {
  const r = clamp(resonance);
  for (let i = 1; i < resonanceCurve.length; i++) {
    const [x1, y1] = resonanceCurve[i];
    if (r <= x1) {
      const [x0, y0] = resonanceCurve[i - 1];
      return y0 + (y1 - y0) * (r - x0) / (x1 - x0);
    }
  }
  return resonanceCurve.at(-1)[1];
}
// Bilinear integrator gain for a cutoff at the given processing rate.
const ladderGain = (cutoff, rate) => Math.tan(Math.PI * Math.min(cutoff * cutoffTrim, rate * 0.45) / rate);

class Ladder {
  constructor() { this.reset(); }
  reset() { this.s1 = this.s2 = this.s3 = this.s4 = 0; }
  step(input, g, k) {
    const G = g / (1 + g), G2 = G * G, G4 = G2 * G2;
    // With the loop opened the fourth stage gives y = G4·u + S, u = input − feedback.
    const S = (G2 * G * this.s1 + G2 * this.s2 + G * this.s3 + this.s4) / (1 + g);
    const B = G4 * input + S;
    let feedback = 0;
    if (k) {
      // Solve y + G4·k·sat(y) = B with Newton's method, starting from the
      // linear estimate. sat(y) = L·z·(27 + z²)/(27 + 9z²), z = y/L, a tanh-like
      // curve that reaches ±L with zero slope at |z| = 3. Two passes settle
      // the answer; the third only reads the feedback at that point.
      const loop = G4 * k;
      let y = B / (1 + loop), shaped = 0;
      for (let pass = 0; pass < 3; pass++) {
        const z = y / feedbackLevel;
        if (z >= 3) shaped = 1;
        else if (z <= -3) shaped = -1;
        else {
          const z2 = z * z;
          shaped = z * (27 + z2) / (27 + 9 * z2);
          if (pass < 2) {
            const root = (9 - z2) / (3 * (3 + z2));
            y -= (y + loop * feedbackLevel * shaped - B) / (1 + loop * root * root);
            continue;
          }
        }
        if (pass < 2) y = B - loop * feedbackLevel * shaped;
      }
      feedback = k * feedbackLevel * shaped;
    }
    const u = input - feedback;
    let v = (u - this.s1) * G;
    let y = v + this.s1;
    this.s1 = y + v;
    v = (y - this.s2) * G; y = v + this.s2; this.s2 = y + v;
    v = (y - this.s3) * G; y = v + this.s3; this.s3 = y + v;
    v = (y - this.s4) * G; y = v + this.s4; this.s4 = y + v;
    return y;
  }
}

// Same filter as a plain single-rate object.
export class Lowpass {
  constructor(rate) {
    this.rate = rate;
    this.ladder = new Ladder();
    this.frequency = this.resonance = -1;
    this.g = this.k = 0;
  }
  reset() { this.ladder.reset(); }
  tune(cutoff, resonance) {
    if (cutoff === this.frequency && resonance === this.resonance) return;
    this.frequency = cutoff;
    this.resonance = resonance;
    this.g = ladderGain(cutoff, this.rate);
    this.k = ladderFeedback(resonance);
  }
  step(input) { return this.ladder.step(input, this.g, this.k); }
}

// Magnitude of the filter the voice runs (it works at twice the output rate).
// Drawn by the filter graph, so it follows the audible response exactly.
export function filterMagnitude(hz, cutoff, resonance, rate = 48000) {
  const run = rate * 2;
  const x = Math.tan(Math.PI * Math.min(hz, run * 0.499) / run) / ladderGain(cutoff, run);
  const x2 = x * x;
  const real = 1 - 6 * x2 + x2 * x2 + ladderFeedback(resonance);
  const imaginary = 4 * x * (1 - x2);
  return 1 / Math.hypot(real, imaginary);
}

// ------------------------------------------------------------- 2× decimation
// 63-tap Kaiser half-band low-pass (flat to about 20 kHz, 80 dB down from
// about 28 kHz at a 48 kHz output rate). Every other tap is zero.
const halfPairs = 16;
const halfTaps = (() => {
  const bessel = x => {
    let sum = 1, term = 1;
    for (let k = 1; k < 48; k++) {
      term *= (x / (2 * k)) ** 2;
      sum += term;
    }
    return sum;
  };
  const beta = 7.857, reach = 2 * halfPairs - 1;
  const taps = Float64Array.from({ length: halfPairs }, (_, k) => {
    const n = 2 * k + 1;
    return (k % 2 ? -1 : 1) / (Math.PI * n) * bessel(beta * Math.sqrt(1 - (n / reach) ** 2)) / bessel(beta);
  });
  const scale = 0.25 / taps.reduce((sum, tap) => sum + tap, 0);
  return taps.map(tap => tap * scale);
})();

class Decimator {
  constructor() {
    this.line = new Float64Array(128);
    this.at = 0;
  }
  reset() { this.line.fill(0); }
  step(first, second) {
    const line = this.line;
    let at = this.at;
    line[at] = line[at + 64] = first;
    at = at + 1 & 63;
    line[at] = line[at + 64] = second;
    at = at + 1 & 63;
    this.at = at;
    const center = at + 32;
    let sum = 0.5 * line[center];
    for (let k = 0; k < halfPairs; k++) {
      const offset = 2 * k + 1;
      sum += halfTaps[k] * (line[center - offset] + line[center + offset]);
    }
    return sum;
  }
}

// ---------------------------------------------------------------------- voice
const voiceGain = 0.666;      // one full-level oscillator peaks near −3.5 dBFS
const noiseGain = 2.25;       // noise as loud as the saw once it has passed the filter
const thermalLevel = 3e-6;    // about −110 dBFS: lets the resonant filter start to sing
const filterLfoDepth = 1.15;
const lfoEdgeSeconds = 0.0012;
const dcBlockHz = 12;
// Start phases of a note from silence. The ramp starts where its running
// integral has no offset, which keeps the low thump of a note-on small, and
// the pulse starts half a cycle later so the odd harmonics of the two
// oscillators add up instead of cancelling.
const sawStart = 0.2113, pulseStart = 0.7113;

function parameterValue(id, value) {
  const spec = Object.hasOwn(parameters,id) ? parameters[id] : null;
  if (!spec || !Number.isFinite(value)) return undefined;
  const bounded = clamp(value, spec.min, spec.max);
  return spec.curve === 'steps' ? Math.round(bounded) : bounded;
}
// These glide along the dial (in octaves), not in hertz.
const dialSlew = new Set(['filter_frequency', 'lfo_frequency']);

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
    this.amp = new Envelope(rate, 2, 6);
    this.mod = new Envelope(rate);
    this.ladder = new Ladder();
    this.decimator = new Decimator();
    this.noise = noiseGenerator(0x53ca5efa);
    this.thermal = noiseGenerator(0x2f6e2b17);
    this.randomHold = noiseGenerator(0x19c72b95);
    this.lfoPhase = this.pulsePhase = this.sawPhase = 0;
    this.held = this.randomHold();
    this.nextHold = this.randomHold();
    this.lfo = this.lfoSmooth = 0;
    this.displayPhase = 0;
    this.displayNextHold = this.nextHold;
    this.notes = [];
    this.pitch = this.goal = 60;
    this.width = this.p.oscillator_pulse_width;
    this.offset = this.p.oscillator_pitch_offset;
    this.cutoffHz = this.p.filter_frequency;
    this.cutoffDial = this.cutoff = normalize('filter_frequency', this.cutoffHz);
    this.speedHz = this.p.lfo_frequency;
    this.speedDial = this.speed = normalize('lfo_frequency', this.speedHz);
    this.volume = this.p.amplitude;
    this.tuned = -1;
    this.g = this.nextG = 0;
    this.pulseNote = this.sawNote = NaN;
    this.pulseStep = this.sawStep = 0;
    this.dcIn = this.dcOut = 0;
    this.dcKeep = 1 - TAU * dcBlockHz / rate;
    this.clean = true;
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
    } else if (dialSlew.has(id)) {
      const dial = normalize(id, this.p[id]);
      this.ramps.set(id, { dial, step: (normalize(id, bounded) - dial) / length, left: length });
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
  // under: a sequence note slides in below notes the player is holding, so a
  // held key or XY note keeps sounding; releasing it falls back to the sequence.
  on(id, note, under = false) {
    const wasHeld = this.notes.length > 0;
    this.notes = this.notes.filter(entry => entry.id !== id);
    const below = under ? this.notes.findIndex(entry => !entry.id.startsWith('seq:')) : -1;
    if (below >= 0) {
      this.notes.splice(below, 0, { id, note });
      return;
    }
    this.notes.push({ id, note });
    this.aim(note);
    if (!wasHeld) {
      this.pitch = note;
      // A note that starts from silence always begins the same way.
      if (this.amp.stage === 'idle') {
        this.sawPhase = sawStart;
        this.pulsePhase = pulseStart;
      }
      this.amp.gate(true);
      this.mod.gate(true);
      this.lfoPhase = 0;
      this.held = this.nextHold;
      this.nextHold = this.randomHold();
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
  clear() {
    this.ladder.reset();
    this.decimator.reset();
    this.dcIn = this.dcOut = 0;
    this.g = this.nextG;
    this.clean = true;
  }
  silence() {
    this.notes.length = 0;
    this.amp.reset();
    this.mod.reset();
    this.clear();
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
    if (this.ramps.size) {
      for (const [id, ramp] of this.ramps) {
        if (ramp.dial === undefined) p[id] += ramp.step;
        else p[id] = denormalize(id, ramp.dial += ramp.step);
        if (--ramp.left === 0) {
          p[id] = this.target[id];
          this.ramps.delete(id);
        }
      }
    }
    const amp = this.amp.step(p.amplitude_envelope_attack, p.amplitude_envelope_decay,
      p.amplitude_envelope_sustain, p.amplitude_envelope_release);
    const mod = this.mod.step(p.modulation_envelope_attack, p.modulation_envelope_decay,
      p.modulation_envelope_sustain, p.modulation_envelope_release);

    // The LFO runs all the time, also between notes.
    if (p.lfo_frequency !== this.speedHz) {
      this.speedHz = p.lfo_frequency;
      this.speedDial = normalize('lfo_frequency', this.speedHz);
    }
    this.speed = clamp(this.speedDial + mod * p.lfo_frequency_envelope_amount);
    const lfoHz = this.speed === this.speedDial ? this.speedHz : denormalize('lfo_frequency', this.speed);
    this.displayPhase = this.lfoPhase;
    this.displayNextHold = this.nextHold;
    const shape = p.lfo_shape;
    let lfo = this.lfo = lfoValue(shape, this.lfoPhase, this.held);
    if (shape) {
      // Round the jumps of the stepped shapes: about a millisecond at slow
      // rates, shrinking with the period so audio-rate modulation stays crisp.
      const frames = Math.min(lfoEdgeSeconds, 0.03 / lfoHz) * this.rate;
      this.lfoSmooth += (lfo - this.lfoSmooth) * (frames > 1 ? 1 / frames : 1);
      lfo = this.lfoSmooth;
    } else this.lfoSmooth = lfo;
    this.lfoPhase += lfoHz / this.rate;
    if (this.lfoPhase >= 1) {
      this.lfoPhase -= Math.floor(this.lfoPhase);
      this.held = this.nextHold;
      this.nextHold = this.randomHold();
    }

    this.width = clamp(p.oscillator_pulse_width + lfo * p.oscillator_pulse_width_lfo_amount
      + mod * p.oscillator_pulse_width_envelope_amount, -1, 1);
    this.offset = clamp(p.oscillator_pitch_offset + lfo * p.oscillator_pitch_offset_lfo_amount
      + mod * p.oscillator_pitch_offset_envelope_amount, -48, 48);
    if (p.filter_frequency !== this.cutoffHz) {
      this.cutoffHz = p.filter_frequency;
      this.cutoffDial = normalize('filter_frequency', this.cutoffHz);
    }
    this.cutoff = clamp(this.cutoffDial + lfo * p.filter_lfo_amount * filterLfoDepth + mod * p.filter_envelope_amount);
    this.volume = clamp(p.amplitude + lfo * p.amplitude_lfo_amount);

    const cutoff = this.cutoff === this.cutoffDial ? this.cutoffHz : denormalize('filter_frequency', this.cutoff);
    const run = this.rate * 2;
    if (cutoff !== this.tuned) {
      this.tuned = cutoff;
      this.nextG = ladderGain(cutoff, run);
    }
    const k = ladderFeedback(p.filter_resonance);
    const idle = !amp && this.amp.stage === 'idle';
    if (idle && k < selfOscillation) {
      // Nothing sounds and the filter cannot sing on its own: empty it, so
      // the next note starts from rest.
      if (!this.clean) this.clear();
      this.g = this.nextG;
      return 0;
    }
    this.clean = false;

    if (!p.glide_time) this.pitch = this.goal;
    else if (this.pitch !== this.goal) {
      this.glideProgress += 1000 / (this.rate * p.glide_time);
      // In semitones, the measured trajectory is nearly linear after its
      // short initial catch-up ramp. The join and both endpoints are continuous.
      const progress = 1.025 * this.glideProgress + Math.min(.05, this.glideProgress);
      this.pitch = lerp(this.glideFrom, this.goal, clamp(progress));
    }
    const note = this.pitch + this.offset;
    if (note !== this.pulseNote) {
      this.pulseNote = note;
      this.pulseStep = Math.min(0.25, midiHz(note) / run);
    }
    const sawNote = note + p.oscillator_saw_detune_coarse + p.oscillator_saw_detune_fine / 100;
    if (sawNote !== this.sawNote) {
      this.sawNote = sawNote;
      this.sawStep = Math.min(0.25, midiHz(sawNote) / run);
    }
    const pulseStep = this.pulseStep, sawStep = this.sawStep;
    const duty = pulseDuty(this.width), mean = 2 * duty - 1;
    const pulseLevel = p.oscillator_pulse_amplitude, sawLevel = p.oscillator_saw_amplitude;
    const noiseLevel = p.oscillator_noise_amplitude * noiseGain;

    // Oscillators and filter run twice per output sample.
    let g = 0.5 * (this.g + this.nextG);
    let first = 0, second = 0;
    for (let half = 0; half < 2; half++) {
      let signal = thermalLevel * this.thermal();
      if (pulseLevel) signal += pulseLevel * (pulse(this.pulsePhase, pulseStep, duty) - mean);
      if (sawLevel) signal += sawLevel * saw(this.sawPhase, sawStep);
      if (noiseLevel) signal += noiseLevel * this.noise();
      if ((this.pulsePhase += pulseStep) >= 1) this.pulsePhase -= 1;
      if ((this.sawPhase += sawStep) >= 1) this.sawPhase -= 1;
      const filtered = this.ladder.step(signal, g, k);
      if (half) second = filtered;
      else first = filtered;
      g = this.nextG;
    }
    this.g = this.nextG;
    const sample = this.decimator.step(first, second);
    const blocked = sample - this.dcIn + this.dcKeep * this.dcOut;
    this.dcIn = sample;
    this.dcOut = blocked;
    return idle ? 0 : blocked * this.volume * amp * voiceGain;
  }
}

// Static soft clipper kept for callers that want one. The live output is
// protected by the look-ahead limiter in render.js instead.
const ceiling = 10 ** (-1.02 / 20);
export function limitSample(sample) {
  const knee = 0.62;
  const driven = sample * 0.79;
  if (Math.abs(driven) <= knee) return driven;
  return Math.sign(driven) * (knee + (ceiling - knee) * Math.tanh((Math.abs(driven) - knee) / (ceiling - knee)));
}
