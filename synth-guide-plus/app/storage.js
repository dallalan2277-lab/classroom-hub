import { defaults, parameters, clamp } from '../audio/parameters.js';
import { presets } from './library.js';

const keys = ['synth_plus_state','synth_plus_state_original'];
export const initial = () => ({
  base:'basic', baseline:{ ...defaults }, values:{ ...defaults }, xy:[.5,.5], unmapped:[], changed:false, custom:null,
  pattern:0
});
// Parameters the student took off the XY pad by moving their slider by hand.
const cleanUnmapped = list => Array.isArray(list)
  ? [...new Set(list.filter(id => Object.hasOwn(parameters, id)))] : [];

function get(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}
function cleanValues(values, base) {
  const patched = { ...base };
  for (const [id, param] of Object.entries(parameters)) {
    const value = values?.[id];
    if (!Number.isFinite(value)) continue;
    patched[id] = param.curve === 'steps' ? Math.round(clamp(value, param.min, param.max)) : clamp(value, param.min, param.max);
  }
  return patched;
}
export function restore() {
  const saved = get(keys[0]);
  const original = get(keys[1]);
  if (saved?.version !== 1) return initial();
  const savedBase = saved.base ?? original?.base;
  const base = presets.find(preset => preset.id === savedBase) ?? presets[0];
  const baseline = original?.version === 1 && original.base === base.id
    ? cleanValues(original.values, base.params) : { ...base.params };
  const restored = cleanState(saved, base, baseline);
  if (savedBase && savedBase !== base.id) {
    // A retired factory preset can still be played from its saved parameters.
    restored.changed = true;
    restored.custom ??= { base:base.id, values:{ ...restored.values }, xy:[...restored.xy], unmapped:[...restored.unmapped] };
  }
  return restored;
}
function cleanState(saved, base, baseline) {
  const xy = Array.isArray(saved.xy) && saved.xy.length === 2 && saved.xy.every(Number.isFinite)
    ? saved.xy.map(x => clamp(x)) : [.5,.5];
  const customBase = saved.custom && (presets.find(preset => preset.id === saved.custom.base) ?? presets[0]);
  return {
    base:base.id, baseline, values:cleanValues(saved.values, baseline), xy, unmapped:cleanUnmapped(saved.unmapped),
    changed:saved.changed === true,
    custom:customBase ? {
      base:customBase.id, values:cleanValues(saved.custom.values, customBase.params),
      xy:Array.isArray(saved.custom.xy) && saved.custom.xy.length === 2 && saved.custom.xy.every(Number.isFinite)
        ? saved.custom.xy.map(value => clamp(value)) : [.5,.5],
      unmapped:cleanUnmapped(saved.custom.unmapped)
    } : null,
    pattern:Number.isInteger(saved.pattern) ? clamp(saved.pattern,0,8) : 0
  };
}
export function write(state) {
  try {
    const { baseline, ...saved } = state;
    localStorage.setItem(keys[1], JSON.stringify({ version:1, base:saved.base, values:baseline }));
    localStorage.setItem(keys[0], JSON.stringify({ version:1, ...saved }));
  } catch { /* The instrument can be played with storage disabled. */ }
}
export function clear() {
  for (const key of keys) {
    try { localStorage.removeItem(key); } catch { /* Storage is unavailable. */ }
  }
}
