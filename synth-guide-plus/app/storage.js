import { parameters, clamp } from '../audio/parameters.js';
import { padPosition, patterns, presets } from './library.js';

const keys = ['synth_plus_state', 'synth_plus_state_original'];
const firstSound = presets[0];
export const initial = () => ({
  base: firstSound.id, baseline: { ...firstSound.params }, values: { ...firstSound.params },
  xy: padPosition(firstSound.params), unmapped: [], changed: false, custom: null, showCustom: false,
  pattern: patterns[0].id, patternTouched: false, soundTouched: false,
  guideStep: 0, guideClosed: false, guess: false
});

const cleanUnmapped = list => Array.isArray(list)
  ? [...new Set(list.filter(id => Object.hasOwn(parameters, id)))] : [];

function get(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}
function cleanValues(values, base) {
  const patched = { ...base };
  for (const [id, param] of Object.entries(parameters)) {
    const value = values?.[id];
    if (!Number.isFinite(value) || id === 'global_slew_time') continue;      // 화면에 손잡이가 없는 값은 소리에 정해진 대로 둔다
    patched[id] = param.curve === 'steps' ? Math.round(clamp(value, param.min, param.max)) : clamp(value, param.min, param.max);
  }
  return patched;
}
const differ = (values, first) => Object.keys(values).some(id => values[id] !== first[id]);
function soundDefaults(id) {
  return presets.find(sound => sound.id === id)?.params
    ?? (typeof id === 'string' && id.startsWith('my-') ? firstSound.params : null);
}
function cleanXY(xy, values) {
  return Array.isArray(xy) && xy.length === 2 && xy.every(Number.isFinite)
    ? xy.map(value => clamp(value)) : padPosition(values);
}
export function restore() {
  const saved = get(keys[0]);
  const original = get(keys[1]);
  const state = initial();
  if (saved?.version !== 1) return state;

  const pattern = Number.isInteger(saved.pattern)
    ? patterns[saved.pattern] : patterns.find(item => item.id === saved.pattern);
  if (pattern) state.pattern = pattern.id;
  // Older saved boards only changed the pattern through the student's selection.
  state.patternTouched = typeof saved.patternTouched === 'boolean' ? saved.patternTouched : state.pattern !== patterns[0].id;
  state.guideStep = Number.isInteger(saved.guideStep) ? clamp(saved.guideStep, 0, 3) : 0;
  state.guideClosed = saved.guideClosed === true;
  state.guess = saved.guess === true;

  const base = saved.base ?? original?.base;
  const defaults = soundDefaults(base);
  if (!defaults) return state;
  const baseline = original?.version === 1 && original.base === base ? cleanValues(original.values, defaults) : { ...defaults };
  const values = cleanValues(saved.values, baseline);
  const unmapped = cleanUnmapped(saved.unmapped);
  const customDefaults = soundDefaults(saved.custom?.base);
  if (customDefaults) {
    const values = cleanValues(saved.custom.values, customDefaults);
    const unmapped = cleanUnmapped(saved.custom.unmapped);
    // 화면에 없는 값만 달랐던 예전 기록은 '내가 바꾼 소리'로 치지 않는다.
    if (unmapped.length || differ(values, customDefaults)) state.custom = {
      base: saved.custom.base, values, xy: cleanXY(saved.custom.xy, values), unmapped
    };
  }
  return {
    ...state, base, baseline, values, xy: cleanXY(saved.xy, values), unmapped,
    soundTouched: typeof saved.soundTouched === 'boolean' ? saved.soundTouched : (base !== firstSound.id || saved.changed === true
      || !!state.custom || unmapped.length > 0 || differ(values, baseline)),
    changed: saved.changed === true && (unmapped.length > 0 || differ(values, baseline)), showCustom: saved.showCustom === true && !!state.custom
  };
}
export function write(state) {
  try {
    const { baseline, ...saved } = state;
    localStorage.setItem(keys[1], JSON.stringify({ version: 1, base: saved.base, values: baseline }));
    localStorage.setItem(keys[0], JSON.stringify({ version: 1, ...saved }));
  } catch { /* The instrument can be played with storage disabled. */ }
}
export function clear() {
  for (const key of keys) {
    try { localStorage.removeItem(key); } catch { /* Storage is unavailable. */ }
  }
}
