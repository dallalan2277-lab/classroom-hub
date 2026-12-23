// 하늘의 연출: 지금 나는 소리(sound.state)와 할 일의 상태(view)를 받아 장막·가림·선의 자리와 밝기를 정한다.
// 빛은 읽기만 한다. 소리를 바꾸지 않고, 소리에 없는 움직임을 지어내지 않는다(소리가 없을 때는 바탕만 천천히 흐른다).
import { LINES, lift } from './sky.js';
import { filterMagnitude } from '../../../synth-guide/audio/synth-dsp.js';
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (a, b, dt, tau) => Number.isFinite(a) ? a + (b - a) * (1 - Math.exp(-dt / tau)) : b;
export const PAL = Object.fromEntries(Object.entries({ moon: ['#33406e', '#9fb2dc', '#ffffff'], blue: ['#2b3df0', '#3fa0ff', '#dff2ff'], amber: ['#d6370c', '#ff8f1f', '#fff0cc'], mint: ['#0a8570', '#2fe0a0', '#e4fff3'], coral: ['#b3246a', '#ff5678', '#ffe4de'] }).map(([k, v]) => [k, v.map(hex)]));
const COLD = Object.fromEntries(Object.entries({ moon: '#0c1230', blue: '#0b1034', amber: '#0b1730', mint: '#0d1236', coral: '#0c1236' }).map(([k, v]) => [k, hex(v)]));
const DUSK = hex('#7c2be6');   // 시작 화면 바탕의 보라
export const F0 = 196, OCT = 5.3219, SWEEP = 4, GRIP = .43;
// 모양 활동의 가로 눈금(초). 시작을 배우는 단계는 시작이 크게 보이게 짧게, 여운을 배우는 단계부터는 길게.
export const SPANS = [5, 3.2, 7, 7, 7];
export const ycut = hz => clamp(Math.log2(hz / F0) / OCT * 2 - 1, -1.06, 1.12), yhz = y => F0 * 2 ** ((y + 1) / 2 * OCT);
export const ypitch = st => .84 * Math.tanh(st / 15), stpitch = y => 15 * Math.atanh(clamp(y / .84, -.985, .985));
const curve = (p, k) => Math.expm1(-clamp(p) * k) / Math.expm1(-k);
// 실제 엔벨로프와 같은 식으로 본 크기의 길(t초). 손을 떼는 때는 2초.
export const shapeOf = (p, t, hold = 2) => { const a = Math.max(1, p.amplitude_envelope_attack) / 1000, d = p.amplitude_envelope_decay / 1000, s = p.amplitude_envelope_sustain, r = Math.max(1, p.amplitude_envelope_release) / 1000, on = x => x < a ? curve(x / a, 2.4) : 1 + (s - 1) * curve((x - a) / d, 4); return t < hold ? on(t) : on(hold) * (1 - curve((t - hold) / r, 3.1)); };
const tallness = v => Math.max(0, v) ** .6;
function spectrum(out, { saw, pulse, cutoff, res }) {
  const s = saw ** .6, p = pulse ** .6;
  for (let i = 0; i < LINES; i++) { const n = i + 1; out[i] = Math.max(s, n % 2 ? p : 0) * clamp((20 * Math.log10(filterMagnitude(F0 * n, cutoff, res) + 1e-6) + 30) / 30) ** 1.3 * n ** -.06; }
  return out;
}
const TAU = { x: .40, y: .40, scale: .34, yaw: .55, tilt: .55, persp: .5, width: .42, foldY: .4, foldZ: .22, fadeL: .4, fadeR: .4, tall: .34, bright: .16, fill: .20, depth: .14, level: .08, saw: .14, pulse: .14, noise: .20, share: .3, old: .3, lap: .25, sway: .5, thin: .3, cold: .4 };
const REST = { kind: 0, persp: 1, foldY: .04, fadeL: .12, fadeR: .12, bright: 1, fill: 1, depth: 1, level: 1, saw: 1, pulse: 0, noise: 0, share: 1, old: 1, lap: 0, sway: 1, tilt: .2, thin: 0, cold: 0 };
class Sheet {
  constructor() { this.v = null; this.flow = 0; this.amps = new Float32Array(LINES); this.gone = new Float32Array(LINES); this.aimed = new Float32Array(LINES); this.colors = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; this.cut = 1.12; this.fresh = 0; this.head = 1; this.hist = null; this.ripple = null; this.age = 9; }
  aim(t, dt, q = 1) {
    const turn = t && this.v && this.v.kind !== (t.kind ?? 0);
    if (!t || turn && this.v.bright > .02) { if (this.v) this.v.bright = ease(this.v.bright, 0, dt, t ? .07 : .15); return; }
    const born = !this.v || turn || this.v.bright < .02, v = this.v ??= {}; t = { ...REST, ...t };
    for (const k in TAU) v[k] = born ? t[k] : ease(v[k], t[k], dt, TAU[k] * q); this.wave = t.wave; if (born) v.bright = .021;
    v.kind = t.kind; this.fine = t.fine; this.weave = t.weave; spectrum(this.aimed, t); this.age = born ? t.climb ? -.12 : 9 : this.age + dt; if (this.age < 1.4) for (let i = 0; i < LINES; i++) this.aimed[i] *= clamp((this.age - (i < 12 ? i * .042 : .5 + (i - 12) * .014)) / .1);
    for (let i = 0; i < LINES; i++) {
      const was = this.amps[i], now = born ? this.aimed[i] : ease(was, this.aimed[i], dt, t.carve ? .05 : this.age < 1.4 ? .06 : .16); this.amps[i] = now;
      this.gone[i] = born || !t.carve ? 0 : clamp(this.gone[i] * Math.exp(-dt / .34) + (was - now) * (was > now ? 1.5 : .8), -1, 1.2);
    }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) this.colors[i][j] = born ? t.colors[i][j] : ease(this.colors[i][j], t.colors[i][j], dt, .28);
    this.cut = t.carve ? ycut(t.cutoff) : 1.5; this.fresh = t.fresh ?? 0; this.head = t.head ?? 1; this.hist = t.hist; this.ripple = t.ripple; this.flow += dt * (t.flow ?? 0);
  }
  get shown() { return !!this.v && this.v.bright > .02; }
  out() { const v = this.v; return { ...v, waves: this.wave ? clamp(v.width * v.scale * this.wave, .6, 5) : undefined, foldZ: this.weave === 2 ? v.foldZ : -v.foldZ, share: v.share * clamp((this.age + .1) / .9), fade: [v.fadeL, v.fadeR], amps: this.amps, gone: this.gone, colors: this.colors, cut: this.cut, fresh: this.fresh, head: this.head, hist: this.hist, fine: this.fine, weave: this.weave, flow: this.flow, ripple: this.ripple }; }
}
const trace = () => ({ id: -1, hist: new Float32Array(256), last: 0, head: 0, t: 0, off: null, full: false });

export class Director {
  constructor(sky) { this.sky = sky; this.sheets = Array.from({ length: 4 }, () => new Sheet()); this.veils = Array.from({ length: 3 }, () => ({ show: 0, cover: 1, on: 0, r: .3, x: 0, y: 0, progress: 0, colors: PAL.blue })); this.tr = { A: trace(), B: trace(), mine: trace(), pitch: trace() }; this.prev = null; this.at = {}; this.L = this.slow = this.gate = this.kick = 0; this.back = { x: .4, y: -.6, power: .5, colors: PAL.blue.map(c => [...c]), cold: [...COLD.blue], sx: 1 }; this.phase = 0; this.calm = false; this.rest = 1; this.id = -1; this.rush = 0; this.body = new Float32Array(256); this.sung = this.path = ''; }
  // 처음부터 다시 할 때: 지난 자국을 모두 지운다.
  forget() { this.tr = { A: trace(), B: trace(), mine: trace(), pitch: trace() }; this.prev = null; this.sung = this.path = ''; }
  // 통과한 순간: 지금 자리에서 양끝으로 빛이 퍼진다.
  burst() { if (this.calm) return; this.kick = 1; this.rip = { k: clamp(this.hk ?? .5), d: 0, power: 1.4, w: 5, tau: .9, burst: true }; }
  // 지나간 크기를 자국에 적는다.
  write(tr, snd, value, span, exact) {
    if (tr.id !== snd.id) { Object.assign(tr, { id: snd.id, last: 0, v: 0, off: null, full: false, many: false, stamp: snd.stamp }); tr.hist.fill(0); }
    if (snd.riff) tr.many = true;   // 통과 가락: 세 음이 한 자국에 이어진다
    // 엔진이 크기를 알려 준 때끼리만 곧게 잇는다(그사이 프레임은 임시로 채워 두었다가 새 값이 오면 다시 잇는다).
    const i = Math.min(255, snd.t / span * 255 | 0), v1 = value(snd.t), told = exact || snd.stamp !== tr.stamp, step = i - tr.last; for (let j = tr.last; j <= i; j++) tr.hist[j] = exact ? value(j / 255 * span) : told ? step ? tr.v + (v1 - tr.v) * (j - tr.last) / step : v1 : tr.v; if (told && (step || exact)) { tr.last = i; tr.v = v1; tr.stamp = snd.stamp; } tr.t = snd.t; tr.head = Math.min(1, snd.t / span); if (!snd.gate && tr.off === null) tr.off = snd.hold || snd.t;
  }
  frame(dt, view, snd, box, W, H) {
    dt = clamp(dt, 0, .1); const live = snd.src !== 'idle', lv = Math.sqrt(clamp(snd.level, 0, 1.4)); this.dt = dt; this.view = view; this.snd = snd; this.at = {}; this.lines = []; this.sparks = [];
    this.L = ease(this.L, live ? lv : 0, dt, live && lv > this.L ? .035 : .28); this.gate = ease(this.gate, live && snd.gate ? 1 : 0, dt, live && snd.gate ? .07 : .3); this.slow = ease(this.slow, live ? lv : 0, dt, live ? .3 : .8);
    this.rest = ease(this.rest, live ? 0 : 1, dt, live ? .12 : .6);
    // 누르는 순간의 정점. 0.5초 안에 다시 눌러도 겹쳐 번쩍이지 않고, 천천히 시작하는 소리는 번쩍이지 않는다.
    if (live && snd.gate && this.id !== snd.id) { this.id = snd.id; if (this.kick < .06 && !this.calm) { const hit = Math.min(1, 40 / Math.max(40, snd.patch?.amplitude_envelope_attack ?? 0)); this.kick = hit; this.rip = { k: view.touch ?? .5, d: 0, power: hit, w: 8 }; } }
    this.kick *= Math.exp(-dt / .17); if (this.rip) { this.rip.d += dt * .85; this.rip.power *= Math.exp(-dt / (this.rip.tau ?? .38)); if (this.rip.power < .02) this.rip = null; } this.rush *= Math.exp(-dt / .6);
    this.g = { box, W, H, A: box.w / box.h, hh: box.h / H, hw: box.w / W, cx: (box.x + box.w / 2) / W * 2 - 1, cy: 1 - (box.y + box.h / 2) / H * 2 };
    this.fresh = this.was !== view.act; this.was = view.act; const want = this[view.act](view, snd), out = [], quick = live && snd.gate ? .4 : 1;
    this.sheets.forEach((s, i) => { s.aim(want.sheets?.[i], dt, quick); if (!s.shown) return; const b = s.out(); if (this.calm) { b.sway = 0; b.ripple = null; } if (b.kind < 2) out.push({ ...b, tall: -b.tall * .42, y: b.y - b.tall * b.scale * 1.42, bright: b.bright * .2, foldY: -b.foldY * .5, fill: 0, share: b.share * .12, far: true, gone: null, ripple: null }); out.push(b); });
    this.after?.(); this.after = null;
    const veils = this.veils.map((v, i) => { const t = want.veils?.[i]; if (!t) v.show = ease(v.show, 0, dt, .14); else { const born = v.show < .01; for (const k of ['x', 'y', 'r']) v[k] = born ? t[k] : ease(v[k], t[k], dt, .4); v.show = ease(v.show, 1, dt, .22); v.cover = born ? t.cover : t.cover > v.cover ? ease(v.cover, t.cover, dt, .2) : Math.max(t.cover, v.cover - dt / .85); v.on = ease(v.on, t.on ? 1 : t.wait ? .35 : 0, dt, t.on || t.wait ? .06 : .3); v.progress = t.on ? t.progress : 0; v.colors = t.colors; this.at['v' + i] = [...this.px(v.x, v.y), v.r * H / 2, t.slot]; } return t?.on && this.kick > .02 ? { ...v, on: v.on + .9 * this.kick, r: v.r * (1 + .06 * this.kick) } : v; }).filter(v => v.show > .01 && v.cover > .01);
    const g = this.back, b = want.back; for (const k of ['x', 'y', 'power', 'sx']) g[k] = ease(g[k], b[k] ?? 1, dt, .5); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.colors[i][j] = ease(g.colors[i][j], b.colors[i][j], dt, .4); for (let j = 0; j < 3; j++) g.cold[j] = ease(g.cold[j], b.cold[j], dt, .5);
    return { sheets: out, veils, lines: this.lines, sparks: this.sparks, back: g, bloom: .85 + .25 * this.kick };
  }
  px(x, y) { return [(x * .5 + .5) * this.g.W, (.5 - y * .5) * this.g.H]; }
  P(u, v) { const g = this.g; return { x: g.cx + u * g.hw, y: g.cy + v * g.hh }; }
  sky3(b, p) { return this.sky.clip(b, p); }
  // 장막 하나에 지금 소리를 싣는다. mine = 이 장막이 울리는 중인가.
  sing(base, mine, extra) { const L = mine ? this.L : 0, k = mine ? this.kick : 0, R = this.rest * (1 - Math.min(1, L)), s = mine ? .74 + .26 * Math.min(1.1, L) : .92; return { ...base, scale: base.scale * (s + .16 * k), level: .45 + .55 * L + .30 * R, depth: (base.depth ?? 1) * (.60 + .40 * L + .25 * R), foldZ: base.foldZ * (.46 + .54 * L + .4 * k + .30 * R), bright: (base.bright ?? 1) * (.74 + .26 * L + .7 * k + .16 * R), fill: (base.fill ?? 1) * (.10 + .90 * L + .40 * R), flow: this.calm ? 0 : mine && this.snd.gate ? .30 : .025, ripple: mine ? this.rip : null, fresh: clamp(L * 6), ...extra }; }
  sky0(c, x, y, power, sx = 1) { return { x, y, power, sx, colors: PAL[c], cold: COLD[c] }; }
  rowVeil(n, i, on, open, colors, r = .74, k = '') { const g = this.g, u = n === 1 ? 0 : (i / (n - 1) * 2 - 1) * (1 - 1 / n), R = Math.min(r, g.A * (n === 1 ? .42 : .74 / n)); return { ...this.P(u, .13), r: R * g.hh, on, wait: !!k && this.view.wait === k, progress: on ? this.snd.t / this.snd.hold : 0, cover: open ? 0 : 1, colors, slot: g.box.w / n }; }
  // ── 시작 화면: 네 칸이 이어진 하늘
  cover(view) {
    const g = this.g, R = g.W / g.H, wide = R > 1, done = view.lit, open = view.rise;
    const sheets = ['blue', 'amber', 'mint', 'coral'].map((c, i) => { const u = i / 3 * 2 - 1, on = !done || done.has(i); return { kind: 0, x: wide ? .08 + u * .67 : u * .62, y: (wide ? -.38 : -.34) + Math.sin(i * 1.7 + .4) * .03, scale: wide ? .74 - .08 * clamp((R - 1.95) / .55) : .52, yaw: -.62 + i * .14, tilt: .27, width: wide ? 1.05 * R : 1.5 * R + .4, tall: .60 + .06 * Math.sin(i * 2.1 - .7), foldZ: .5 + .1 * this.L, foldY: .05, fadeL: .38, fadeR: .38, flow: this.calm ? 0 : .06 + .3 * this.L, saw: i ? 1 : 0, pulse: i ? 0 : 1, cutoff: open === null ? [6500, 2600, 9000, 7000][i] : open, res: 0, level: 1, bright: (on ? open === null ? .86 : .3 + .6 * this.L : .3) + .3 * this.L + .4 * this.kick, fill: on ? .9 : .2, colors: PAL[c], share: .5, ripple: this.rip }; });
    this.after = () => { const at = this.sheets.map(s => s.shown && this.px(...this.sky3(s.v, this.sky.on(s.v, .5, -1)))), y = Math.max(...at.map(p => p ? p[1] : 0)); at.forEach((p, i) => { if (p) this.at['s' + i] = [p[0], y]; }); };
    return { sheets, back: { ...this.sky0('blue', .3, -.8, .95), colors: [PAL.blue[0], DUSK, PAL.blue[2]] } };
  }
  // ── 재료: 어떤 줄이 있는가
  // 울리는 재료가 넓어지며 무대를 차지하고, 나머지는 비켜선다.
  slot(i, hot) { const w = [0, 1, 2].map(n => hot < 0 ? 1 : n === hot ? 1.5 : .75); return { u: (w.slice(0, i).reduce((a, b) => a + b, 0) + w[i] / 2) / 1.5 - 1, w: w[i] }; }
  // 물결 하나의 길이는 어느 재료든, 넓어져도 좁아져도 같다. 세 소리의 음높이가 같기 때문이다.
  get pace() { return 5.15 / (this.g.A * this.g.hh); }
  get gutter() { return this.g.W < 700 ? 0 : .06; }   // 왼쪽에 '높은 성분·낮은 성분'을 적을 자리
  trio(i, k, mine, hot = -1) { const g = this.g, q = Math.min(1, g.A / 1.2), s = this.slot(i, hot), big = hot < 0 ? 1 : mine ? 1.16 : .82, dust = k === 'noise', side = dust ? .22 : .05; return this.sing({ ...this.P(s.u * (1 - this.gutter) + this.gutter, .08), scale: .96 * q * g.hh * big, yaw: -.10, tilt: .16, width: .66 * g.A / q * s.w / big * (1 - this.gutter) * (dust ? .88 : 1), tall: .56, foldZ: .16, foldY: .22, fadeL: side, fadeR: side, weave: 2, wave: this.pace, climb: true, cutoff: 9000, res: 0, saw: +(k === 'saw'), pulse: +(k === 'pulse'), noise: +(k === 'noise'), colors: PAL.blue, share: k === 'noise' ? 1 : .6, bright: .95 }, mine, mine ? {} : { fill: .45 }); }
  close(snd, o = {}) { const g = this.g; return this.sing({ ...this.P(0, .06), scale: .98 * g.hh, yaw: -.16, tilt: .18, width: 1.98 * g.A, tall: .58, foldZ: .20, foldY: .22, fadeL: .06, fadeR: .06, weave: 0, bright: .95, cutoff: Math.min(9000, snd.cutoff), res: 0, saw: snd.saw, pulse: snd.pulse, noise: snd.noise / Math.max(.001, snd.saw + snd.pulse + snd.noise), colors: PAL.blue, ...o }, snd.src !== 'idle'); }
  material(view, snd) {
    const g = this.g, back = this.sky0('blue', .35, -.7, .75 + .5 * this.slow), order = view.order, heard = snd.src === 'ref' ? snd.label : '';
    const labels = () => this.sheets.forEach((s, i) => { if (s.shown && i < 3) this.at['s' + i] = [this.px(...this.sky3(s.v, this.sky.on(s.v, .5, 0)))[0], g.box.y + g.box.h - .5 * this.rem]; });
    // seen이 있으면 이미 들은 것만 빛으로 보인다. 모두 열린 뒤부터 울리는 것이 넓어진다.
    const line = (list, seen) => { const all = !seen || list.every(k => seen.has(k)) && this.veils.every(v => v.cover < .02 || v.show < .02), hot = all ? list.indexOf(heard) : -1; this.wide = [0, 1, 2].map(i => this.slot(i, hot).w * g.box.w / 3); this.after = () => { labels(); this.at.wide = this.wide; if (this.gutter) this.ends(this.sheets[0]); }; return list.map((k, i) => !seen || seen.has(k) ? this.trio(i, k, heard === k, hot) : null); };
    const mixed = () => { this.after = () => { const s = this.sheets[3]; this.ends(s); if (s.shown) this.at.mix = [g.box.x + g.box.w / 2, g.box.y + g.box.h - .5 * this.rem]; }; return { sheets: [null, null, null, this.close(snd.src === 'idle' ? view.mix : snd)], back }; };
    if (view.step === 0) return { veils: 'XYZ'.split('').map((k, i) => this.rowVeil(3, i, heard === k, false, PAL.blue, .74, k)), back };
    if (view.step === 1) { if (view.solo) return mixed(); return { sheets: line(order, view.tried), veils: order.map((k, i) => this.rowVeil(3, i, heard === k, view.tried.has(k), PAL.blue, .74, k)), back }; }
    if (view.step === 2) {
      const q = view.quiz, side = (k, i) => { const u = i ? .74 : -.74; return this.sing({ ...this.P(u, .10), scale: .60 * g.hh, yaw: i ? .22 : -.22, tilt: .16, width: .74 * g.A, tall: .56, foldZ: .16, foldY: .22, fadeL: .06, fadeR: .06, weave: 2, wave: this.pace, cutoff: 9000, res: 0, saw: +(k === 'saw'), pulse: +(k === 'pulse'), noise: 0, colors: PAL.blue, share: .4, bright: .8 }, heard === 'ref-' + k); };
      const ans = q.item, seen = q.open && { ...this.sing({ ...this.P(0, .10), scale: 1.0 * g.hh, yaw: -.10, tilt: .16, width: .90 * g.A, tall: .60, foldZ: .16, foldY: .24, fadeL: ans === 'noise' ? .2 : .06, fadeR: ans === 'noise' ? .2 : .06, weave: 2, wave: this.pace, climb: true, cutoff: 9000, res: 0, saw: +(ans === 'saw'), pulse: +(ans === 'pulse'), noise: +(ans === 'noise'), colors: PAL.blue }, heard === 'X') };
      this.after = () => labels(); const v = this.rowVeil(1, 0, heard === 'X', q.open, PAL.blue, .78, 'X'); return { sheets: [side('pulse', 0), side('saw', 1), seen || null], veils: [v], back };
    }
    return view.solo ? mixed() : { sheets: line(['pulse', 'saw', 'noise']), back };
  }
  ends(s) { if (!s.shown) return; this.at.hi = this.px(...this.sky3(s.v, this.sky.on(s.v, .03, .95))); this.at.lo = this.px(...this.sky3(s.v, this.sky.on(s.v, .03, -.95))); }
  // ── 깎기: 칼날 위의 줄이 사라진다
  curtain(snd, o = {}) { const g = this.g; return this.sing({ ...this.P(.05, .15), scale: 1.0 * g.hh, yaw: -.58, tilt: .31, width: 2.14 * g.A, tall: .54, foldZ: .48, foldY: .04, fadeL: .2, fadeR: .05, cutoff: snd.cutoff, res: 0, saw: 1, pulse: 0, noise: 0, carve: true, cold: .13 + .22 * this.rest, colors: PAL.amber, ...o }, snd.src !== 'idle', { fresh: this.dusty(snd) }); }
  dusty(snd) { const y = Math.log2(snd.cutoff), v = (this.lastCut ?? y) - y; this.lastCut = y; this.dust = Math.max((this.dust ?? 0) * Math.exp(-this.dt / .3), clamp(v / this.dt / 5)); return snd.src === 'idle' ? this.dust * .4 : this.dust; }
  pair(i, hz, mine, c = 'amber') { const g = this.g; return this.sing({ ...this.P(i ? .52 : -.50, .20), scale: .84 * g.hh * Math.min(1, g.A / 1.2), yaw: -.36, tilt: .27, width: 1.12 * g.A, tall: .58, foldZ: .42, foldY: .05, fadeL: .14, fadeR: .14, cutoff: hz, res: 0, saw: 1, cold: .13, climb: true, colors: PAL[c], share: .6 }, mine, mine ? {} : { fill: .6 }); }
  cut(view, snd) {
    const heard = snd.src === 'ref' ? snd.label : '', tone = view.step === 0 && !view.told ? 'moon' : 'amber', two = view.step === 0 || view.step === 3, back = this.sky0(tone, two ? 0 : .5, two ? -.75 : -.6, (tone === 'moon' ? .55 : .72) + .5 * this.slow * (snd.veil ? .6 : clamp(Math.log2(snd.cutoff / 150) / 5)));
    const names = view.step === 0 ? ['A', 'B'] : ['1', '2'], lit = k => view.lit.has(k);   // lit = 답한 뒤 제 소리와 함께 걷힌 원
    if (two) {
      this.after = () => [0, 1].forEach(i => { const s = this.sheets[i]; if (s.shown) this.at['s' + i] = this.px(...this.sky3(s.v, this.sky.on(s.v, .46, -1.02))); });
      return { sheets: names.map((k, i) => lit(k) ? this.pair(i, i ? 400 : 8000, heard === k) : null), veils: names.map((k, i) => this.rowVeil(2, i, heard === k, lit(k), PAL[tone], .78, k)), back };
    }
    // 고리와 흰 선은 늘 내가 정한 자리다. B를 다시 들어도 답 자리로 움직이지 않는다.
    this.after = () => {
      const s = this.sheets[3]; if (!s.shown) return; this.ends(s); const v = s.v, y = ycut(view.patch.filter_frequency), row = (yy, width, power, color = [1, .97, .9], dash = false) => this.lines.push({ pts: Array.from({ length: 41 }, (_, i) => this.sky3(v, this.sky.on(v, i / 40, yy))), width, color, power, alpha: x => Math.min(1, x * 3.2) * Math.min(1, (1 - x) * 9) * (dash && Math.round(x * 40) % 4 > 1 ? 0 : 1) });
      row(y, 1.7, .95); if (view.goal) { row(ycut(400), 1.6, .9, PAL.moon[1], true); this.at.goal = this.px(...this.sky3(v, this.sky.on(v, .74, ycut(400) - .22))); }
      const c = this.sky3(v, this.sky.on(v, GRIP, y)), a = this.px(...this.sky3(v, this.sky.on(v, GRIP, -1))), b = this.px(...this.sky3(v, this.sky.on(v, GRIP, 1))); this.at.blade = this.px(...c); this.unit = Math.abs(a[1] - b[1]) / 2;
    };
    if (snd.src === 'ref' && !view.goal) { this.after = null; return { veils: [this.rowVeil(1, 0, true, false, PAL.amber, .6)], back }; }   // 목표 B를 다시 듣는 동안
    return { sheets: [null, null, null, this.curtain(snd)], back };
  }
  // ── 모양: 왼쪽에서 오른쪽으로 흐르는 시간(단계마다 5초·3.2초·7초). 언덕의 밝기도 지금 들리는 크기를 따른다.
  dune(place, tr, o = {}) { const g = this.g, live = tr.live ? 1 : 0, L = live * Math.min(1, this.L); return { kind: 1, fine: true, ...place, yaw: 0, sway: 0, tilt: .14, width: 1.96 * g.A / (place.scale / g.hh), foldZ: .15, foldY: 0, fadeL: .004, fadeR: .02, cutoff: 8000, res: 0, saw: 1, depth: 1, level: .72 + .28 * L, bright: .78 + .26 * L + .25 * live * this.kick, fill: .85, hist: tr.hist, head: tr.id < 0 ? 0 : tr.head, fresh: live ? 1 : 0, old: .82, colors: PAL.mint, flow: 0, ...o }; }
  ridge(v, f, width, power, color, to = 1, from = 0) { this.lines.push({ pts: Array.from({ length: 141 }, (_, i) => { const k = from + (to - from) * i / 140; return this.sky3(v, this.sky.on(v, k, -1 + 2 * f(k))); }), width, color, power }); }
  shape(view, snd) {
    // 시간 눈금은 단계가 바뀔 때 부드럽게 늘거나 줄고, 눈금이 달라지면 앞 단계에서 남긴 자국은 지운다.
    const g = this.g, dt = this.dt, goal = SPANS[view.step], span = this.span = this.fresh || !this.span || snd.src !== 'idle' || Math.abs(this.span - goal) < .01 ? goal : ease(this.span, goal, dt, .2); if (this.ruled !== goal) { this.ruled = goal; this.tr.mine = trace(); this.prev = null; this.sung = ''; }
    const back = this.sky0('mint', view.step === 0 ? .1 : -.2, -.7, .72 + .45 * this.slow, view.step === 0 ? 1 : .6), T = this.tr, ref = snd.src === 'ref' ? snd.label : '';
    if (view.step === 0) for (const k of ['A', 'B']) { T[k].live = ref === k && snd.t < span; if (ref === k) this.write(T[k], snd, t => tallness((snd.outline[Math.min(snd.outline.length - 1, Math.round(t * 100))] || 0) * snd.loud), span, true); }
    T.mine.live = snd.src === 'live'; if (T.mine.live) { if (T.mine.id !== snd.id && T.mine.id >= 0 && T.mine.t > .3 && !T.mine.many) this.prev = T.mine.hist.slice(); this.write(T.mine, snd, () => tallness(snd.level), span); }
    const base = (v, y = -1) => this.lines.push({ pts: [0, .25, .5, .75, 1].map(k => this.sky3(v, this.sky.on(v, k, y))), width: 1, color: [.75, .85, .85], power: .5, glow: 0 });
    const tail = (v, tr) => { if (tr.id < 0) return; const f = k => { const x = k * 255, a = Math.min(254, x | 0); return tr.hist[a] + (tr.hist[a + 1] - tr.hist[a]) * Math.min(1, x - a) * (a + 1 <= tr.last ? 1 : 0); }; this.ridge(v, f, 1.9, .95, PAL.mint[2], Math.max(.004, tr.head)); if (tr.live) { const h = this.sky3(v, this.sky.on(v, tr.head, -1 + 2 * f(tr.head))); this.sparks.push({ at: h, size: 5, color: [1, 1, 1], power: .4 + .6 * Math.min(1, snd.level * 3) }); } };
    const many = T.mine.many, secs = (v, song) => { for (const s of [0, 1, 2, 3, 4, 6]) if (s < span + .05 && !(song && s === 2)) this.at['sec' + s] = this.px(...this.sky3(v, this.sky.on(v, s / span, -1))); };
    if (view.step === 0) {
      const rows = (g.W < 1600 ? [.50, -.46] : [.53, -.41]).map(v => ({ ...this.P(0, v), scale: 1 * g.hh, tall: .34 })), ks = ['A', 'B'], R = clamp(Math.min(g.box.h * .135, g.box.w * .13), 26, 110), veils = ks.map((k, i) => ({ x: (g.box.x + R * 1.35) / g.W * 2 - 1, y: rows[i].y, r: R * 2 / g.H, on: ref === k, wait: view.wait === k, progress: ref === k ? snd.t / snd.hold : 0, cover: T[k].id < 0 ? 1 : 0, colors: PAL.mint }));
      this.after = () => ks.forEach((k, i) => { const s = this.sheets[i]; if (!s.shown) return; const v = s.v; base(v); tail(v, T[k]); this.at['s' + i] = this.px(...this.sky3(v, this.sky.on(v, 0, 1))); this.at['e' + i] = this.px(...this.sky3(v, this.sky.on(v, 1, -1))); if (i) secs(v); this.offLine(v, 2, T[k]); });
      return { sheets: rows.map((r, i) => this.dune(r, T[ks[i]])), veils, back };
    }
    // 쉬는 동안에는 손잡이가 정한 모양을 옅은 빛의 언덕으로 보여 준다. 손잡이를 끌면 언덕이 바로 따라 빚어지고, 소리가 나면 그 위로 실제 크기가 밝게 덮인다.
    const p = view.patch, plan = k => tallness(shapeOf(p, k * span)), key = p.amplitude_envelope_attack + '|' + p.amplitude_envelope_release, sung = T.mine.live || T.mine.id >= 0 && this.sung === key && T.mine.v < .18; if (T.mine.live) this.sung = T.mine.many ? '' : key;
    for (let i = 0; i < 256; i++) this.body[i] = ease(this.body[i], plan(i / 255), dt, .05);
    if (ref && !view.goal) return { veils: [this.rowVeil(1, 0, true, false, PAL.mint, .6)], back };   // 목표 B를 다시 듣는 동안
    const a = clamp(p.amplitude_envelope_attack / 1000 / span), r = clamp((2 + p.amplitude_envelope_release / 1000) / span);
    this.after = () => {
      const s = this.sheets[sung ? 3 : 2].shown ? this.sheets[sung ? 3 : 2] : this.sheets[sung ? 2 : 3]; if (!s.shown) return; const v = s.v; base(v); secs(v, many && sung);
      if (this.prev) this.ridge(v, k => this.prev[k * 255 | 0], 1.1, .34, PAL.mint[1]);
      if (view.goal && !(many && sung)) { this.ridge(v, k => tallness(shapeOf(view.goal, k * span)), 1.4, .7, PAL.moon[1]); const kb = clamp((2 + view.goal.amplitude_envelope_release * .0004) / span); this.at.goal = this.px(...this.sky3(v, this.sky.on(v, kb, -1 + 2 * tallness(shapeOf(view.goal, kb * span))))); }
      // 통과 가락일 때는 내 소리의 언덕 셋만 보인다(한 번 누르고 떼는 것과 시간이 다르므로 손 뗀 때 표시는 쉰다).
      if (many && sung) tail(v, T.mine); else { if (T.mine.live || !sung) this.ridge(v, plan, 1.5, T.mine.live ? .22 : .8, [.86, 1, .95]); if (sung) tail(v, T.mine); this.offLine(v, T.mine.live && T.mine.off !== null ? T.mine.off : T.mine.live && !snd.gate ? T.mine.off ?? 2 : 2, T.mine); }
      this.at.peak = this.px(...this.sky3(v, this.sky.on(v, a, 1))); this.at.tail = this.px(...this.sky3(v, this.sky.on(v, r, -1))); const x0 = this.px(...this.sky3(v, this.sky.on(v, 0, 0))), x1 = this.px(...this.sky3(v, this.sky.on(v, 1, 0))); this.unit = Math.abs(x1[0] - x0[0]) / span;
    };
    const place = { ...this.P(0, .06), scale: 1 * g.hh, tall: .74 };
    return { sheets: [null, null, T.mine.live || !sung ? this.dune(place, { hist: this.body, id: 0, head: 1 }, { bright: T.mine.live ? .20 : .66, fill: .8, share: .55, old: 1 }) : null, sung ? this.dune(place, T.mine) : null], back };
  }
  // 누르는 동안(0초~손 뗌) 막대와 손을 뗀 때
  offLine(v, t, tr) { const k = clamp(t / this.span), p = (kk, y) => this.sky3(v, this.sky.on(v, kk, y)), now = tr.live ? Math.min(k, tr.head) : k; this.lines.push({ pts: [p(0, -1.0), p(now / 2, -1.0), p(now, -1.0)], width: 4, color: [1, 1, 1], power: tr.live ? .95 : .4, glow: 0 }); if (!tr.live || tr.head >= k) for (let i = 0; i < 9; i++) this.lines.push({ pts: [p(k, -1 + i * .23), p(k, -1 + i * .23 + .11)], width: 1.2, color: [1, 1, 1], power: .5, glow: 0 }); this.at.off = this.px(...p(k, -1)); }
  // ── 움직임: 음높이가 지나간 길. 제자리에 적으며 덮어쓴다(흐르게 하면 빠른 떨림에서 화면이 깜빡인다).
  motion(view, snd) {
    const g = this.g, tr = this.tr.pitch, live = snd.src !== 'idle', deep = snd.deep;
    if (live) {
      if (tr.id !== snd.id) { tr.id = snd.id; tr.t = 0; this.phase = 0; tr.at = 0; tr.lap = (tr.laps = (tr.laps ?? 0) + 1) > 1 ? 1 : 0; }
      const bin = SWEEP / 255; for (let b = Math.floor(tr.t / bin) + 1; b * bin <= snd.t; b++) tr.hist[b % 255] = ypitch(deep * Math.sin((this.phase + (b * bin - tr.t) * snd.rate) * 2 * Math.PI));
      if (snd.t > tr.t) { this.phase += (snd.t - tr.t) * snd.rate; tr.t = snd.t; } if (tr.t >= SWEEP) tr.lap = 1; tr.hist[255] = tr.hist[254]; this.path = snd.rate + '|' + deep; tr.head = tr.t % SWEEP / SWEEP;
    }
    if (!live) { const tau = this.path === snd.rate + '|' + deep ? .16 : .07; for (let i = 0; i < 256; i++) tr.hist[i] = ease(tr.hist[i], ypitch(deep * Math.sin(i / 255 * SWEEP * snd.rate * 2 * Math.PI)), this.dt, tau); tr.head = 1; tr.lap = 0; }
    if (live) this.swing = Math.sin(this.phase * 2 * Math.PI); const lfo = this.swing ?? 0, reach = Math.max(.17, Math.abs(ypitch(deep))), head = tr.id < 0 && !live ? 1 : tr.head;
    // '자동 손'은 쉬는 자리와 지금 자리 사이를 순간이동하지 않고 미끄러져 옮겨 간다.
    if (live) this.hx = head; this.join = this.fresh ? 0 : ease(this.join ?? 0, live ? 1 : 0, this.dt, live ? .10 : .22);
    const rest = g.box.w < 600 ? .68 : .80, k = this.hk = clamp(rest + ((this.hx ?? rest) - rest) * this.join, .03, .97), wide = g.box.w > 560, side = g.box.x > g.W * .2;
    this.after = () => {
      const s = this.sheets[3]; if (!s.shown) return; const v = s.v, at = (k, yy) => { const q = this.sky.on(v, k, 0); return this.sky3(v, [q[0], yy, q[2]]); };
      this.lines.push({ pts: [0, .25, .5, .75, 1].map(k => at(k, 0)), width: 1, color: [.9, .8, .9], power: .42, glow: 0 }); this.at.base = this.px(...at(wide ? 0 : .02, 0)); if (wide) this.at.base[0] = g.box.x + (side ? .2 : .1) * this.rem;
      const path = (a, b, power) => { const n = Math.round((b - a) * 255); if (n > 2) this.lines.push({ pts: Array.from({ length: n + 1 }, (_, i) => at(a + i / 255, tr.hist[Math.min(255, Math.round(a * 255) + i)])), width: 1.7, color: [1, .84, .88], power }); };
      path(0, Math.max(0, Math.min(1, head) - .004), live ? .9 : .62); if (tr.lap && head < .9) path(head + .06, 1, .28);
      const hy = lfo * reach * this.join, c = at(k, hy), mx = at(.93, 0)[0], up = y => { const q = at(.93, y); return [mx, q[1]]; }, top = up(reach), bot = up(-reach), tie = Math.abs(deep) >= .3;
      // 움직이는 폭의 눈금: 폭을 배우는 단계부터 곧은 자로 보인다.
      if (view.step > 0) { this.lines.push({ pts: [bot, up(0), top], width: 1.4, color: [1, .9, .9], power: .75, glow: 0 }); if (tie) this.lines.push({ pts: [c, up(hy)], width: 1, color: [1, .9, .9], power: .3, glow: 0 }); for (const q of [top, bot]) this.lines.push({ pts: [[mx - 12 / g.W, q[1]], [mx + 12 / g.W, q[1]]], width: 1.6, color: [1, .9, .9], power: .8, glow: 0 }); }
      const ring = r => Array.from({ length: 29 }, (_, i) => { const a = i / 28 * 2 * Math.PI; return [c[0] + Math.cos(a) * r * 2 / g.W, c[1] + Math.sin(a) * r * 2 / g.H]; });
      this.lines.push({ pts: ring(13), width: 2, color: [1, 1, 1], power: .95 }); const low = [c[0], 1 - 2 * Math.min(this.px(...at(k, -reach))[1] + 10, g.box.y + g.box.h - 26) / g.H], foot = c[1] - 15 * 2 / g.H; if (foot - low[1] > .02) this.lines.push({ pts: [[c[0], foot], low], width: 1, color: [1, .9, .9], power: .42, glow: 0 }); this.sparks.push({ at: c, size: tie ? 6 : 3.4, color: [1, 1, 1], power: tie && live ? 1 : .7 });
      this.at.hand = this.px(...at(k, -reach)); this.at.hand[1] = Math.min(this.at.hand[1], g.box.y + g.box.h - (g.W < 1600 ? 2.6 : 3.4) * this.rem); this.at.top = this.px(...top); this.at.mid = this.px(...at(.93, 0)); this.unit = Math.abs(this.px(...at(k, 1))[1] - this.px(...at(k, 0))[1]);
    };
    const L = live ? this.L : 0; if (!live && tr.id < 0) tr.hist.fill(0);
    return { sheets: [null, null, null, { kind: 2, ...this.P(!wide ? 0 : side ? .16 : .11, -.14), scale: g.hh, yaw: 0, sway: 0, tilt: .06, width: (!wide ? 1.97 : side ? 1.64 : 1.74) * g.A, ripple: this.rip?.burst ? this.rip : null, tall: .30, depth: .4, foldZ: .12, foldY: .012, thin: .62, fadeL: .015, fadeR: .015, cutoff: 3600, res: 0, saw: 1, level: .5 + .5 * L, bright: live ? .80 + .34 * L : .66, fill: live ? .9 + .9 * L : .8, hist: tr.hist, head, fresh: live && snd.gate ? 1 : 0, old: .72, lap: live ? tr.lap ?? 0 : 1, colors: PAL.coral, flow: 0 }], back: this.sky0('coral', .5, -.6, .72 + .45 * this.slow) };
  }
}
