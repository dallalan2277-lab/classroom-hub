// 빛의 연출: 지금 나는 소리(StageSound.state)와 할 일의 상태(view)를 받아 장막·가림·선의 자리와 밝기를 정한다.
// 읽기만 한다. 소리를 바꾸지 않고, 소리에 없는 움직임을 지어내지 않는다(소리가 없을 때는 바탕만 천천히 흐른다).
import { LINES } from './sky.js';
import { filterMagnitude } from '../../audio/synth-dsp.js';

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (a, b, dt, tau) => Number.isFinite(a) ? a + (b - a) * (1 - Math.exp(-dt / tau)) : b;

// 어두운 색 → 제 색 → 밝은 끝. moon = 답이 새면 안 될 때 쓰는 은백색.
export const PAL = {
  moon: ['#33406e', '#9fb2dc', '#ffffff'].map(hex), blue: ['#2b3df0', '#3fa0ff', '#dff2ff'].map(hex),
  amber: ['#d6370c', '#ff8f1f', '#fff0cc'].map(hex), mint: ['#0a8570', '#2fe0a0', '#e4fff3'].map(hex),
  coral: ['#b3246a', '#ff5678', '#ffe4de'].map(hex)
};
const COLD = { moon: hex('#0c1230'), amber: hex('#0b1730') };

const F0 = 196, OCT = 5.3219, GRIP = .43;       // 솔(G3)과 배음 40개가 차지하는 옥타브, 고리가 놓이는 가로 자리
export const ycut = hz => clamp(Math.log2(hz / F0) / OCT * 2 - 1, -1.06, 1.12);
export const yhz = y => F0 * 2 ** ((y + 1) / 2 * OCT);

// 배음 줄마다의 밝기 = 톱니파의 배음에 필터를 건 크기
function spectrum(out, cutoff) {
  for (let i = 0; i < LINES; i++) {
    const db = 20 * Math.log10(filterMagnitude(F0 * (i + 1), cutoff, 0) + 1e-6);
    out[i] = clamp((db + 30) / 30) ** 1.3 * (i + 1) ** -.06;
  }
}

// 값마다 목표까지 다가가는 시간(초)과 기본값
const TAU = { x: .40, y: .40, scale: .34, yaw: .55, tilt: .55, width: .42, foldY: .4, foldZ: .22, fadeL: .4, fadeR: .4, tall: .34, bright: .16, fill: .20, depth: .14, level: .08, share: .3, cold: .4 };
const REST = { foldY: .04, fadeL: .12, fadeR: .12, bright: 1, fill: 1, depth: 1, level: 1, share: 1, tilt: .2, cold: 0 };

// 장막 하나. aim()으로 목표를 주면 부드럽게 따라간다.
class Sheet {
  constructor() {
    this.v = null; this.flow = 0; this.age = 9; this.cut = 1.12; this.fresh = 0; this.ripple = null;
    this.amps = new Float32Array(LINES); this.gone = new Float32Array(LINES); this.aimed = new Float32Array(LINES);
    this.colors = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  }
  get shown() { return !!this.v && this.v.bright > .02; }
  aim(t, dt, quick) {
    if (!t) { if (this.v) this.v.bright = ease(this.v.bright, 0, dt, .15); return; }
    const born = !this.shown, v = this.v ??= {};
    t = { ...REST, ...t };
    for (const k in TAU) v[k] = born ? t[k] : ease(v[k], t[k], dt, TAU[k] * quick);
    if (born) v.bright = .021;
    spectrum(this.aimed, t.cutoff);
    // climb: 처음 나타날 때 배음이 아래(낮은 성분)부터 한 줄씩 켜진다.
    this.age = born ? t.climb ? -.12 : 9 : this.age + dt;
    if (this.age < 1.4) for (let i = 0; i < LINES; i++) this.aimed[i] *= clamp((this.age - (i < 12 ? i * .042 : .5 + (i - 12) * .014)) / .1);
    for (let i = 0; i < LINES; i++) {
      const was = this.amps[i], now = born ? this.aimed[i] : ease(was, this.aimed[i], dt, t.carve ? .05 : this.age < 1.4 ? .06 : .16);
      this.amps[i] = now;
      // 방금 깎인 줄은 잠깐 부서지는 빛으로 남는다.
      this.gone[i] = born || !t.carve ? 0 : clamp(this.gone[i] * Math.exp(-dt / .34) + (was - now) * (was > now ? 1.5 : .8), -1, 1.2);
    }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) this.colors[i][j] = born ? t.colors[i][j] : ease(this.colors[i][j], t.colors[i][j], dt, .28);
    this.cut = t.carve ? ycut(t.cutoff) : 1.5;
    this.fresh = t.fresh ?? 0; this.ripple = t.ripple; this.flow += dt * (t.flow ?? 0);
  }
  out() {
    const v = this.v;
    return {
      ...v, saw: 1, pulse: 0, noise: 0, foldZ: -v.foldZ, share: v.share * clamp((this.age + .1) / .9), fade: [v.fadeL, v.fadeR],
      amps: this.amps, gone: this.gone, colors: this.colors, cut: this.cut, fresh: this.fresh, flow: this.flow, ripple: this.ripple
    };
  }
}

export class Art {
  constructor(sky) {
    this.sky = sky; this.calm = false; this.rem = 16;
    this.sheets = [new Sheet(), new Sheet(), new Sheet()];      // 왼쪽(A·1), 오른쪽(B·2), 가운데의 큰 장막
    this.veils = [0, 1].map(() => ({ show: 0, cover: 1, on: 0, r: .3, x: 0, y: 0, progress: 0, colors: PAL.moon }));
    this.back = { x: .4, y: -.6, power: .5, colors: PAL.moon.map(c => [...c]), cold: [...COLD.moon] };
    this.at = {};                                               // 이름표·고리를 놓을 화면 자리(px)
    this.L = this.slow = this.kick = this.dust = 0; this.rest = 1; this.id = -1; this.rip = null; this.unit = 1; this.lastCut = null;
  }

  frame(dt, view, snd, box, W, H) {
    dt = clamp(dt, 0, .1);
    const live = snd.src !== 'idle', loud = Math.sqrt(clamp(snd.level, 0, 1.4));
    Object.assign(this, { dt, view, snd, at: {}, lines: [] });
    this.L = ease(this.L, live ? loud : 0, dt, live && loud > this.L ? .035 : .28);
    this.slow = ease(this.slow, live ? loud : 0, dt, live ? .3 : .8);
    this.rest = ease(this.rest, live ? 0 : 1, dt, live ? .12 : .6);
    // 소리가 시작되는 순간의 정점. 0.5초 안에 다시 눌러도 겹쳐 번쩍이지 않는다.
    if (live && snd.gate && this.id !== snd.id) {
      this.id = snd.id;
      if (this.kick < .06 && !this.calm) { this.kick = 1; this.rip = { k: view.touch ?? .5, d: 0, power: 1, w: 8 }; }
    }
    this.kick *= Math.exp(-dt / .17);
    if (this.rip) { this.rip.d += dt * .85; this.rip.power *= Math.exp(-dt / .38); if (this.rip.power < .02) this.rip = null; }
    this.g = { box, W, H, A: box.w / box.h, hh: box.h / H, hw: box.w / W, cx: (box.x + box.w / 2) / W * 2 - 1, cy: 1 - (box.y + box.h / 2) / H * 2 };

    const want = this.scene(view, snd), sheets = [], quick = live && snd.gate ? .4 : 1;
    this.sheets.forEach((s, i) => {
      s.aim(want.sheets?.[i], dt, quick);
      if (!s.shown) return;
      s.v.sway = this.calm ? 0 : 1;   // 고리·이름표도 같은 값으로 자리를 잡는다
      const b = s.out();
      if (this.calm) b.ripple = null;
      // 바닥에 비친 빛
      sheets.push({ ...b, tall: -b.tall * .42, y: b.y - b.tall * b.scale * 1.42, bright: b.bright * .2, foldY: -b.foldY * .5, fill: 0, share: b.share * .12, far: true, gone: null, ripple: null }, b);
    });
    this.after?.(); this.after = null;
    const veils = this.veils.map((v, i) => this.cover(v, want.veils?.[i], i, dt)).filter(v => v.show > .01 && v.cover > .01);
    const g = this.back, b = want.back;
    for (const k of ['x', 'y', 'power']) g[k] = ease(g[k], b[k], dt, .5);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.colors[i][j] = ease(g.colors[i][j], b.colors[i][j], dt, .4);
    for (let j = 0; j < 3; j++) g.cold[j] = ease(g.cold[j], b.cold[j], dt, .5);
    return { sheets, veils, lines: this.lines, back: g, bloom: .85 + .25 * this.kick };
  }
  // 가림(검은 원) 하나를 목표로 다가가게 한다.
  cover(v, t, i, dt) {
    if (!t) { v.show = ease(v.show, 0, dt, .14); return v; }
    const born = v.show < .01;
    for (const k of ['x', 'y', 'r']) v[k] = born ? t[k] : ease(v[k], t[k], dt, .4);
    v.show = ease(v.show, 1, dt, .22);
    v.cover = born ? t.cover : t.cover > v.cover ? ease(v.cover, t.cover, dt, .2) : Math.max(t.cover, v.cover - dt / .85);
    v.on = ease(v.on, t.on ? 1 : t.wait ? .35 : 0, dt, t.on || t.wait ? .06 : .3);
    v.progress = t.on ? t.progress : 0; v.colors = t.colors;
    this.at['v' + i] = [...this.px(v.x, v.y), v.r * this.g.H / 2, t.slot];
    return t.on && this.kick > .02 ? { ...v, on: v.on + .9 * this.kick, r: v.r * (1 + .06 * this.kick) } : v;
  }
  px(x, y) { return [(x * .5 + .5) * this.g.W, (.5 - y * .5) * this.g.H]; }
  // 무대 칸 안의 자리(-1..1) → 화면 자리
  P(u, v) { const g = this.g; return { x: g.cx + u * g.hw, y: g.cy + v * g.hh }; }
  onSheet(v, k, y) { return this.sky.clip(v, this.sky.on(v, k, y)); }

  // 장막 하나에 지금 소리를 싣는다. mine = 이 장막이 울리는 중인가.
  sing(base, mine, extra) {
    const L = mine ? this.L : 0, k = mine ? this.kick : 0, R = this.rest * (1 - Math.min(1, L)), s = mine ? .74 + .26 * Math.min(1.1, L) : .92;
    return {
      ...base, scale: base.scale * (s + .16 * k), level: .45 + .55 * L + .30 * R, depth: .60 + .40 * L + .25 * R,
      foldZ: base.foldZ * (.46 + .54 * L + .4 * k + .30 * R), bright: .74 + .26 * L + .7 * k + .16 * R, fill: .10 + .90 * L + .40 * R,
      flow: this.calm ? 0 : mine && this.snd.gate ? .30 : .025, ripple: mine ? this.rip : null, fresh: clamp(L * 6), ...extra
    };
  }
  // 손으로 깎는 큰 장막
  curtain(snd) {
    const g = this.g;
    return this.sing({
      ...this.P(.05, .15), scale: g.hh, yaw: -.58, tilt: .31, width: 2.14 * g.A, tall: .54, foldZ: .48, foldY: .04, fadeL: .2, fadeR: .05,
      cutoff: snd.cutoff, carve: true, cold: .13 + .22 * this.rest, colors: PAL.amber
    }, snd.src !== 'idle', { fresh: this.shavings(snd) });
  }
  // 칼날이 빨리 내려갈수록 부스러기가 많이 난다.
  shavings(snd) {
    const y = Math.log2(snd.cutoff), speed = (this.lastCut ?? y) - y;
    this.lastCut = y; this.dust = Math.max(this.dust * Math.exp(-this.dt / .3), clamp(speed / this.dt / 5) || 0);
    return snd.src === 'idle' ? this.dust * .4 : this.dust;
  }
  // 나란히 놓고 견주는 두 장막
  pair(i, hz, mine) {
    const g = this.g;
    return this.sing({
      ...this.P(i ? .52 : -.50, .20), scale: .84 * g.hh * Math.min(1, g.A / 1.2), yaw: -.36, tilt: .27, width: 1.12 * g.A, tall: .58,
      foldZ: .42, foldY: .05, fadeL: .14, fadeR: .14, cutoff: hz, cold: .13, climb: true, colors: PAL.amber, share: .6
    }, mine, mine ? {} : { fill: .6 });
  }
  // 가린 소리: n개 중 i번째 검은 원
  circle(n, i, { on, wait = false, open = false, colors, r }) {
    const g = this.g, u = n === 1 ? 0 : (i / (n - 1) * 2 - 1) * (1 - 1 / n), R = Math.min(r, g.A * (n === 1 ? .42 : .74 / n));
    return { ...this.P(u, .13), r: R * g.hh, on, wait, progress: on ? this.snd.t / this.snd.hold : 0, cover: open ? 0 : 1, colors, slot: g.box.w / n };
  }

  // view: { step, patch, lit(답한 뒤 제 소리와 함께 걷힌 원), hush(답이 새면 안 됨), goal(통과함), wait(준비 중인 소리), touch }
  scene(view, snd) {
    const two = view.step === 0 || view.step === 3, tone = view.hush ? 'moon' : 'amber', heard = snd.src === 'ref' ? snd.label : '';
    const glow = snd.veil ? .6 : clamp(Math.log2(snd.cutoff / 150) / 5);
    const back = { x: two ? 0 : .5, y: two ? -.75 : -.6, power: (view.hush ? .55 : .72) + .5 * this.slow * glow, colors: PAL[tone], cold: COLD[tone] };
    if (two) {
      const names = view.step === 0 ? ['A', 'B'] : ['1', '2'];
      this.after = () => [0, 1].forEach(i => { const s = this.sheets[i]; if (s.shown) this.at['s' + i] = this.px(...this.onSheet(s.v, .46, -1.02)); });
      return {
        back,
        sheets: names.map((k, i) => view.lit.has(k) ? this.pair(i, view.cutoffs[i], heard === k) : null),
        veils: names.map((k, i) => this.circle(2, i, { on: heard === k, wait: view.wait === k, open: view.lit.has(k), colors: PAL[tone], r: .78 }))
      };
    }
    // 목표 B는 통과하기 전까지 귀로만 듣는다. 울리는 동안 내 빛 대신 검은 원이 뜬다.
    if (snd.src === 'ref' && !view.goal) return { back, veils: [this.circle(1, 0, { on: true, colors: PAL.amber, r: .6 })] };
    this.after = () => this.blade(view);
    return { back, sheets: [null, null, this.curtain(snd)] };
  }
  // 고리와 흰 선은 늘 내가 정한 자리다. B를 다시 들어도 답 자리로 움직이지 않는다.
  blade(view) {
    const s = this.sheets[2]; if (!s.shown) return;
    const v = s.v, y = ycut(view.patch.filter_frequency);
    const row = (at, width, power, color, dash) => this.lines.push({
      pts: Array.from({ length: 41 }, (_, i) => this.onSheet(v, i / 40, at)), width, color, power,
      alpha: x => Math.min(1, x * 3.2) * Math.min(1, (1 - x) * 9) * (dash && Math.round(x * 40) % 4 > 1 ? 0 : 1)
    });
    this.at.hi = this.px(...this.onSheet(v, .03, .95)); this.at.lo = this.px(...this.onSheet(v, .03, -.95));
    row(y, 1.7, .95, [1, .97, .9], false);
    if (view.goal) { const b = ycut(view.goalCut); row(b, 1.6, .9, PAL.moon[1], true); this.at.goal = this.px(...this.onSheet(v, .74, b - .22)); }
    this.at.blade = this.px(...this.onSheet(v, GRIP, y));
    this.unit = Math.abs(this.px(...this.onSheet(v, GRIP, -1))[1] - this.px(...this.onSheet(v, GRIP, 1))[1]) / 2;
  }
}
