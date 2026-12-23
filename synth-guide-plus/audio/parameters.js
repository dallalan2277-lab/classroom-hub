const parameter = (min, max, initial, unit = '%', curve = 1) => ({ min, max, initial, unit, curve });

export const parameters = {
  global_slew_time: parameter(0, 5000, 50, 'ms'),
  oscillator_pulse_amplitude: parameter(0, 1, 1, '%', 0.8),
  oscillator_pulse_width: parameter(-1, 1, 0),
  oscillator_pulse_width_lfo_amount: parameter(-1, 1, 0),
  oscillator_pulse_width_envelope_amount: parameter(-1, 1, 0),
  oscillator_saw_amplitude: parameter(0, 1, 0, '%', 0.8),
  oscillator_saw_detune_fine: parameter(-100, 100, 0, 'ct'),
  oscillator_saw_detune_coarse: parameter(-48, 48, 0, 'st'),
  oscillator_pitch_offset: parameter(-48, 48, 0, 'st'),
  oscillator_pitch_offset_lfo_amount: parameter(-48, 48, 0, 'st'),
  oscillator_pitch_offset_envelope_amount: parameter(-48, 48, 0, 'st'),
  glide_time: parameter(0, 5000, 0, 'ms', 3),
  oscillator_noise_amplitude: parameter(0, 1, 0, '%', 0.8),
  amplitude_envelope_attack: parameter(0, 5000, 30, 'ms', 3),
  amplitude_envelope_decay: parameter(1, 5000, 200, 'ms', 3),
  amplitude_envelope_sustain: parameter(0, 1, 0.5, '%', 0.8),
  amplitude_envelope_release: parameter(1, 20000, 300, 'ms', 'release'),
  amplitude: parameter(0, 1, 1),
  amplitude_lfo_amount: parameter(-1, 1, 0),
  filter_frequency: parameter(20, 20000, 3000, 'Hz', 'cutoff'),
  filter_resonance: parameter(0, 1, 0.2),
  filter_lfo_amount: parameter(-1, 1, 0),
  filter_envelope_amount: parameter(-1, 1, 0),
  lfo_shape: parameter(0, 3, 0, '', 'steps'),
  lfo_frequency: parameter(0.1, 1000, 1, 'Hz', 8),
  lfo_frequency_envelope_amount: parameter(-1, 1, 0),
  modulation_envelope_attack: parameter(0, 5000, 100, 'ms', 3),
  modulation_envelope_decay: parameter(1, 5000, 500, 'ms', 3),
  modulation_envelope_sustain: parameter(0, 1, 0.5, '%', 0.8),
  modulation_envelope_release: parameter(1, 20000, 150, 'ms', 'release')
};
export const defaults = Object.fromEntries(Object.entries(parameters).map(([id, p]) => [id, p.initial]));
export const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));

// 'cutoff': ten octaves above 20 Hz, capped at the top of the range. The XY pad
// uses the same law, so the slider and the pad agree on every position.
// 'release': a long-throw time control. The time grows geometrically along
// y = (1 − (1 − x)^Q)^P, which gives about 89 ms at a quarter turn, 2.7 s at
// half and the full 20 s only at the end, and inverts in closed form.
const releaseQ = 2.58, releaseP = 1.224;

export function normalize(id, value) {
  const { min, max, curve } = parameters[id];
  if (curve === 'cutoff') return clamp(Math.log2(Math.max(min, value) / min) / 10);
  if (curve === 'release') {
    const y = clamp(Math.log(Math.max(min, value) / min) / Math.log(max / min));
    return clamp(-Math.expm1(Math.log1p(-(y ** (1 / releaseP))) / releaseQ));
  }
  const ratio = clamp((value - min) / (max - min));
  return curve === 'steps' ? ratio : ratio ** (1 / curve);
}
export function denormalize(id, position) {
  const { min, max, curve } = parameters[id];
  const x = clamp(position);
  if (curve === 'cutoff') return Math.min(max, min * 2 ** (10 * x));
  if (curve === 'release') return min * (max / min) ** ((-Math.expm1(releaseQ * Math.log1p(-x))) ** releaseP);
  if (curve === 'steps') return Math.round(x * max);
  return min + (max - min) * x ** curve;
}
export function formatValue(id, value) {
  const { unit } = parameters[id];
  if (unit === '%') return (value * 100).toFixed(1) + '%';
  if (unit === 'ms' && value >= 1000) return (value / 1000).toFixed(2) + ' s';
  if (unit === 'Hz' && value >= 1000) return (value / 1000).toFixed(2) + ' kHz';
  return value.toFixed(2) + ' ' + unit;
}
