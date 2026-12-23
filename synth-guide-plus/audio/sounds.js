import { noiseGenerator } from './synth-dsp.js';

const TAU = 2 * Math.PI;

// Second-order filter section (bilinear transform), tuned for the given rate
// so every sound keeps its colour at 44.1, 48 and 96 kHz.
function section(kind, hz, q, rate) {
  const w = TAU * Math.min(hz, rate * 0.45) / rate;
  const cos = Math.cos(w), alpha = Math.sin(w) / (2 * q);
  let b0, b1, b2;
  if (kind === 'low') { b1 = 1 - cos; b0 = b2 = b1 / 2; }
  else if (kind === 'high') { b1 = -(1 + cos); b0 = b2 = (1 + cos) / 2; }
  else { b0 = alpha; b1 = 0; b2 = -alpha; }
  const a0 = 1 + alpha, a1 = -2 * cos / a0, a2 = (1 - alpha) / a0;
  b0 /= a0; b1 /= a0; b2 /= a0;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return x => {
    const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1; x1 = x; y2 = y1; y1 = y;
    return y;
  };
}

function shape(data, rate, peak, fadeIn, fadeOut) {
  let top = 0;
  for (let i = 0; i < data.length; i++) {
    data[i] *= Math.min(1, (i + 1) / (rate * fadeIn), (data.length - i) / (rate * fadeOut));
    top = Math.max(top, Math.abs(data[i]));
  }
  const gain = peak / (top || 1);
  for (let i = 0; i < data.length; i++) data[i] *= gain;
  return data;
}

// Kick: a sine that drops from about 200 Hz to 52 Hz, with a soft felt thump.
function kick(rate) {
  const data = new Float32Array(Math.round(rate * 0.5));
  const noise = noiseGenerator(0x55ab82cf);
  const thump = section('low', 1400, 0.7, rate);
  const level = Math.sqrt(rate / 48000);
  let phase = 0;
  for (let i = 0; i < data.length; i++) {
    const t = i / rate;
    phase += TAU * (52 + 150 * Math.exp(-t / 0.034)) / rate;
    data[i] = Math.sin(phase) * Math.exp(-t / 0.072)
      + 0.1 * level * thump(noise()) * Math.exp(-t / 0.006);
  }
  return shape(data, rate, 0.66, 0.0005, 0.02);
}

// Snare: two drum-head tones under a band of wire noise. Kept mellow.
function snare(rate) {
  const data = new Float32Array(Math.round(rate * 0.36));
  const noise = noiseGenerator(0x3d91c7a5);
  const high = section('high', 1200, 0.7, rate);
  const low = section('low', 5200, 0.7, rate);
  const level = Math.sqrt(rate / 48000);
  for (let i = 0; i < data.length; i++) {
    const t = i / rate;
    const head = Math.sin(TAU * (186 * t + 0.4 * (1 - Math.exp(-t * 40))))
      + 0.5 * Math.sin(TAU * 331 * t);
    data[i] = 0.55 * head * Math.exp(-t / 0.05)
      + 1.6 * level * low(high(noise())) * Math.exp(-t / 0.06);
  }
  return shape(data, rate, 0.46, 0.0012, 0.02);
}

// Hi-hat: a narrow band of noise around 6 kHz with a few ringing partials.
function hat(rate) {
  const data = new Float32Array(Math.round(rate * 0.14));
  const noise = noiseGenerator(0x6b43f0d9);
  const band = section('band', 6500, 1.1, rate);
  const high = section('high', 4600, 0.7, rate);
  const low = section('low', 8900, 0.7, rate);
  const level = Math.sqrt(rate / 48000);
  const partials = [4680, 5610, 6390, 7300, 8070, 8780];
  for (let i = 0; i < data.length; i++) {
    const t = i / rate;
    let metal = 0;
    for (let k = 0; k < partials.length; k++) metal += Math.sin(TAU * partials[k] * t + k * 1.3);
    data[i] = (level * low(high(band(noise()))) + 0.05 * metal) * Math.exp(-t / 0.0165);
  }
  return shape(data, rate, 0.316, 0.0008, 0.01);
}

export const drumSamples = rate => [kick(rate), snare(rate), hat(rate)];

// Room: the dry voice at full level plus this response through `wet`.
// The response always carries unit energy, so `wet` alone sets how loud the
// room is, at every sample rate.
export const roomMix = { dry: 1, wet: 0.155 };

const roomSeconds = 0.85;
const lowDecay = 0.53, highDecay = 0.4;     // seconds to fall 60 dB below / above the split
const earlyShare = 0.2;                      // part of the energy in the first reflections
const reflections = [
  [0.0073, 0.86], [0.0119, -0.74], [0.0167, 0.69], [0.0211, 0.58], [0.0263, -0.55], [0.0319, 0.47],
  [0.0377, -0.43], [0.0433, 0.36], [0.0499, 0.33], [0.0563, -0.27], [0.0631, 0.24], [0.0709, -0.2]
];

export function roomImpulse(rate) {
  const data = new Float32Array(Math.round(rate * roomSeconds));
  const noise = noiseGenerator(0x7c7684ef);
  const top = 1 - Math.exp(-TAU * 9000 / rate);
  const split = 1 - Math.exp(-TAU * 2200 / rate);
  const fade = rate * 0.08;
  let band = 0, low = 0, energy = 0;
  for (let i = 0; i < data.length; i++) {
    const t = i / rate;
    band += (noise() - band) * top;
    low += (band - low) * split;
    const build = t < 0.004 ? 0 : 1 - Math.exp(-(t - 0.004) / 0.012);
    const value = (low * Math.exp(-6.908 * t / lowDecay) + (band - low) * Math.exp(-6.908 * t / highDecay))
      * build * Math.min(1, (data.length - i) / fade);
    data[i] = value;
    energy += value * value;
  }
  const tail = Math.sqrt((1 - earlyShare) / energy);
  for (let i = 0; i < data.length; i++) data[i] *= tail;
  const early = Math.sqrt(earlyShare / reflections.reduce((sum, [, gain]) => sum + gain * gain, 0));
  for (const [time, gain] of reflections) data[Math.round(rate * time)] += gain * early;
  return data;
}
