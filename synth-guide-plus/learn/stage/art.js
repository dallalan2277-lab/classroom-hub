// 빛의 연출(네 단계 공통): 지금 나는 소리(StageSound.state)와 할 일의 상태(view)를 받아 장막·가림·선의 자리와 밝기를 정한다.
// 무엇을 어디에 둘지는 단계 파일의 light(art)가 정하고, 여기서는 그 목표로 부드럽게 옮겨 그린다.
// 읽기만 한다. 소리를 바꾸지 않고, 소리에 없는 움직임을 지어내지 않는다(소리가 없을 때는 바탕만 천천히 흐른다).
import { LINES } from './sky.js';
import { filterMagnitude } from '../../audio/synth-dsp.js';

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (a, b, dt, tau) => Number.isFinite(a) ? a + (b - a) * (1 - Math.exp(-dt / tau)) : b;

// 어두운 색 → 제 색 → 밝은 끝. moon = 답이 새면 안 될 때 쓰는 은백색.
export const PAL = {
  moon: ['#33406e', '#9fb2dc', '#ffffff'].map(hex), blue: ['#2b3df0', '#3fa0ff', '#dff2ff'].map(hex),
  amber: ['#d6370c', '#ff8f1f', '#fff0cc'].map(hex), mint: ['#0a8570', '#2fe0a0', '#e4fff3'].map(hex),
  coral: ['#b3246a', '#ff5678', '#ffe4de'].map(hex)
};
const COLD = { moon: hex('#0c1230'), blue: hex('#0b1034'), amber: hex('#0b1730'), mint: hex('#0d1236'), coral: hex('#0c1236') };

const F0 = 196, OCT = 5.3219;                   // 솔(G3)과 배음 40개가 차지하는 옥타브
export const ycut = hz => clamp(Math.log2(hz / F0) / OCT * 2 - 1, -1.06, 1.12);
export const yhz = y => F0 * 2 ** ((y + 1) / 2 * OCT);

// 배음 줄마다의 밝기 = 재료(톱니파는 모든 배음, 사각파는 홀수 배음)에 필터를 건 크기
function spectrum(out, { saw, pulse, cutoff, res }) {
  const s = saw ** .6, p = pulse ** .6;
  for (let i = 0; i < LINES; i++) {
    const n = i + 1, db = 20 * Math.log10(filterMagnitude(F0 * n, cutoff, res) + 1e-6);
    out[i] = Math.max(s, n % 2 ? p : 0) * clamp((db + 30) / 30) ** 1.3 * n ** -.06;
  }
}

// 값마다 목표까지 다가가는 시간(초)과 기본값
const TAU = {
  x: .40, y: .40, scale: .34, yaw: .55, tilt: .55, persp: .5, width: .42, foldY: .4, foldZ: .22, fadeL: .4, fadeR: .4, tall: .34, bright: .16, fill: .20, depth: .14, level: .08,
  saw: .14, pulse: .14, noise: .20, share: .3, old: .3, lap: .25, sway: .5, thin: .3, cold: .4
};
const REST = {
  kind: 0, persp: 1, foldY: .04, fadeL: .12, fadeR: .12, bright: 1, fill: 1, depth: 1, level: 1, res: 0, saw: 1, pulse: 0, noise: 0, share: 1, old: 1, lap: 0, sway: 1, tilt: .2, thin: 0, cold: 0
};

// 장막 하나. aim()으로 목표를 주면 부드럽게 따라간다.
// kind 0 = 배음 장막, 1 = 크기의 길(hist), 2 = 음높이의 길(hist). hist = 지나간 값 256칸, head = 지금 자리(0..1).
class Sheet {
  constructor() {
    this.v = null; this.flow = 0; this.age = 9; this.cut = 1.12; this.fresh = 0; this.ripple = null; this.head = 1; this.hist = null;
    this.amps = new Float32Array(LINES); this.gone = new Float32Array(LINES); this.aimed = new Float32Array(LINES);
    this.colors = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  }
  get shown() { return !!this.v && this.v.bright > .02; }
  aim(t, dt, quick) {
    const turn = t && this.shown && this.v.kind !== (t.kind ?? 0);      // 다른 종류로 바뀔 때는 앞의 것이 먼저 사라진다
    if (!t || turn) { if (this.v) this.v.bright = ease(this.v.bright, 0, dt, turn ? .07 : .15); return; }
    const born = !this.shown, v = this.v ??= {};
    t = { ...REST, ...t };
    for (const k in TAU) v[k] = born ? t[k] : ease(v[k], t[k], dt, TAU[k] * quick);
    if (born) v.bright = .021;
    v.kind = t.kind; v.res = t.res; this.wave = t.wave; this.weave = t.weave; this.fine = t.fine;
    spectrum(this.aimed, t);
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
    this.fresh = t.fresh ?? 0; this.head = t.head ?? 1; this.hist = t.hist; this.ripple = t.ripple; this.flow += dt * (t.flow ?? 0);
  }
  out() {
    const v = this.v;
    return {
      ...v, waves: this.wave ? clamp(v.width * v.scale * this.wave, .6, 5) : undefined, foldZ: this.weave === 2 ? v.foldZ : -v.foldZ,
      share: v.share * clamp((this.age + .1) / .9), fade: [v.fadeL, v.fadeR], amps: this.amps, gone: this.gone, colors: this.colors,
      cut: this.cut, fresh: this.fresh, head: this.head, hist: this.hist, fine: this.fine, weave: this.weave, flow: this.flow, ripple: this.ripple
    };
  }
}

export class Art {
  constructor(sky) {
    this.sky = sky; this.calm = false; this.rem = 16; this.light = null;   // light = 지금 단계의 연출(view, snd) → { back, sheets, veils }
    this.sheets = Array.from({ length: 4 }, () => new Sheet());
    this.veils = Array.from({ length: 3 }, () => ({ show: 0, cover: 1, on: 0, r: .3, x: 0, y: 0, progress: 0, colors: PAL.moon }));
    this.back = { x: .4, y: -.6, sx: 1, power: .5, colors: PAL.moon.map(c => [...c]), cold: [...COLD.moon] };
    this.at = {};                                               // 이름표·고리를 놓을 화면 자리(px)
    this.L = this.slow = this.kick = 0; this.rest = 1; this.id = -1; this.rip = null;
    this.since = 9; this.rush = false;                          // 마지막 소리가 시작된 뒤 지난 초, 연달아 누르는 중인가
    this.unit = 1;                                              // 고리를 1만큼 움직이는 데 드는 px(단계가 정한다)
  }

  frame(dt, view, snd, box, W, H) {
    dt = clamp(dt, 0, .1);
    const live = snd.src !== 'idle', loud = Math.sqrt(clamp(snd.level, 0, 1.4));
    Object.assign(this, { dt, view, snd, at: {}, lines: [], sparks: [] });
    this.L = ease(this.L, live ? loud : 0, dt, live && loud > this.L ? .035 : .28);
    this.slow = ease(this.slow, live ? loud : 0, dt, live ? .3 : .8);
    this.rest = ease(this.rest, live ? 0 : 1, dt, live ? .12 : .6);
    this.since += dt;
    // 소리가 시작되는 순간의 정점. 0.5초 안에 다시 눌러도 겹쳐 번쩍이지 않는다.
    if (live && snd.gate && this.id !== snd.id) {
      this.id = snd.id; this.rush = this.since < .5; this.since = 0;
      // 천천히 시작하는 소리는 번쩍이지 않는다.
      if (this.kick < .06 && !this.calm && !this.rush) { const hit = Math.min(1, 40 / Math.max(40, snd.patch?.amplitude_envelope_attack ?? 0)); this.kick = hit; this.rip = { k: view.touch ?? .5, d: 0, power: hit, w: 8 }; }
    }
    this.kick *= Math.exp(-dt / .17);
    if (this.rip) { this.rip.d += dt * .85; this.rip.power *= Math.exp(-dt / (this.rip.tau ?? .38)); if (this.rip.power < .02) this.rip = null; }
    this.g = { box, W, H, A: box.w / box.h, hh: box.h / H, hw: box.w / W, cx: (box.x + box.w / 2) / W * 2 - 1, cy: 1 - (box.y + box.h / 2) / H * 2 };

    const want = this.light(view, snd), sheets = [];
    // 0.5초 안에 잇달아 누르는 동안에는 장막이 느리게 따라가 1초에 세 번 넘게 번쩍이지 않는다.
    const quick = this.rush && this.since < .6 ? 5 : live && snd.gate ? .4 : 1;
    this.sheets.forEach((s, i) => {
      s.aim(want.sheets?.[i], dt, quick);
      if (!s.shown) return;
      if (this.calm) s.v.sway = 0;    // 고리·이름표도 같은 값으로 자리를 잡는다
      const b = s.out();
      if (this.calm) b.ripple = null;
      // 바닥에 비친 빛
      if (b.kind < 2) sheets.push({ ...b, tall: -b.tall * .42, y: b.y - b.tall * b.scale * 1.42, bright: b.bright * .2, foldY: -b.foldY * .5, fill: 0, share: b.share * .12, far: true, gone: null, ripple: null });
      sheets.push(b);
    });
    this.after?.(); this.after = null;
    const veils = this.veils.map((v, i) => this.cover(v, want.veils?.[i], i, dt)).filter(v => v.show > .01 && v.cover > .01);
    const g = this.back, b = want.back;
    for (const k of ['x', 'y', 'sx', 'power']) g[k] = ease(g[k], b[k] ?? 1, dt, .5);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.colors[i][j] = ease(g.colors[i][j], b.colors[i][j], dt, .4);
    for (let j = 0; j < 3; j++) g.cold[j] = ease(g.cold[j], b.cold[j], dt, .5);
    return { sheets, veils, lines: this.lines, sparks: this.sparks, back: g, bloom: .85 + .25 * this.kick };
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
      ...base, scale: base.scale * (s + .16 * k), level: .45 + .55 * L + .30 * R, depth: (base.depth ?? 1) * (.60 + .40 * L + .25 * R),
      foldZ: base.foldZ * (.46 + .54 * L + .4 * k + .30 * R), bright: (base.bright ?? 1) * (.74 + .26 * L + .7 * k + .16 * R), fill: (base.fill ?? 1) * (.10 + .90 * L + .40 * R),
      flow: this.calm ? 0 : mine && this.snd.gate ? .30 : .025, ripple: mine ? this.rip : null, fresh: clamp(L * 6), ...extra
    };
  }
  // 바탕의 빛
  sky0(tone, x, y, power, sx = 1) { return { x, y, power, sx, colors: PAL[tone], cold: COLD[tone] }; }
  // 장막 위의 자리를 잇는 선. pts = 화면 자리들, alpha(0..1) = 자리마다의 진하기
  line(pts, width, power, color, extra) { this.lines.push({ pts, width, power, color, ...extra }); }
  // 떨림 선(오실로스코프). 지금 나는 소리의 파형을 seconds초만큼 잘라, 늘 '0을 지나 올라가는 곳'에서 시작해 그린다.
  // 소리가 쉬는 동안에는 마지막 모습(또는 미리 만든 still)을 흐리게 남긴다. 화면을 흔들지 않으려고 자리는 움직이지 않는다.
  // box = { x, y, w, h }(화면 -1..1, h는 절반 높이), 돌려주는 값은 지금 보이는 파형이 살아 있는지
  trace(box, { seconds = .02, color = PAL.moon[1], width = 2, power = 1, still = null, key = 'main', gain = 3.2, axis = true, hear = true } = {}) {
    const slot = (this.traces ??= {})[key] ??= { y: null }, raw = this.probe?.(), live = hear && !!raw && this.snd.src !== 'idle' && !this.snd.veil;
    const N = clamp(Math.round(box.w * this.g.W / 4), 360, 520) | 0;
    if (slot.y?.length !== N || slot.still !== still) { slot.y = null; slot.still = still; }
    const cut = (x, rate, from) => {
      const step = seconds * rate / (N - 1), y = new Float32Array(N);
      for (let i = 0; i < N; i++) { const p = from + i * step, k = p | 0; y[i] = (x[k] ?? 0) + ((x[k + 1] ?? 0) - (x[k] ?? 0)) * (p - k); }
      return y;
    };
    // 시작 자리 찾기: 앞쪽에서 0을 지나 올라가고, 그 뒤 가장 높이 오르는 곳(배음이 많아도 같은 자리를 잡는다)
    const start = (x, rate) => {
      const end = Math.max(2, x.length - Math.ceil(seconds * rate) - 3), reach = Math.round(rate / 700); let best = 1, top = -1;
      for (let i = 1; i < end; i++) if (x[i - 1] <= 0 && x[i] > 0) {
        let m = 0; for (let k = 0; k < reach; k++) m = Math.max(m, x[i + k] || 0);
        if (m > top * 1.04) { top = m; best = i - 1 + x[i - 1] / (x[i - 1] - x[i] || 1); }
      }
      return best;
    };
    slot.age = (slot.age ?? 9) + this.dt;
    // 누르고 있는 동안만 새로 그린다. 손을 떼면 마지막 모습이 남는다(사라지는 소리까지 그리면 선이 납작해진다).
    if (live && this.snd.gate) {
      // 모양이 크게 달라지는 일은 1초에 두 번쯤까지만: 잡음은 순간마다 모양이 달라 그대로 그리면 번쩍인다. 이어지는 음은 늘 바로 그린다.
      // 막 누른 순간에는 아직 소리가 나오지 않아 납작하다. 떨림이 나타날 때까지 앞의 모습을 둔다.
      const y = cut(raw.x, raw.rate, start(raw.x, raw.rate)), old = slot.y; let gap = 0, sum = 1e-4, top = 0;
      for (let i = 0; i < N; i++) { top = Math.max(top, Math.abs(y[i])); if (old) { gap += Math.abs(y[i] - old[i]); sum += Math.abs(y[i]) + Math.abs(old[i]); } }
      if (top < .004) { /* 조용함 */ } else if (gap / sum < .35) slot.y = y; else if (slot.age > .55) { slot.y = y; slot.age = 0; }
    }
    else if (!slot.y && still) { const x = still.x.subarray(still.at, still.at + Math.ceil((seconds + .02) * still.rate)); slot.y = cut(x, still.rate, start(x, still.rate)); }
    slot.on = ease(slot.on ?? 0, live ? 1 : 0, this.dt, live ? .15 : .5);
    if (axis) this.line([[box.x - box.w / 2, box.y], [box.x + box.w / 2, box.y]], 1, .3, [.7, .74, .85], { glow: 0 });
    if (!slot.y) return false;
    const pts = Array.from(slot.y, (v, i) => [box.x + (i / (N - 1) - .5) * box.w, box.y + clamp(v * gain, -1, 1) * box.h]);
    this.line(pts, width, power * (.5 + .5 * slot.on), color);
    return live;
  }
  // 장막 왼쪽 끝의 '높은 성분·낮은 성분' 자리
  ends(s) { if (s.shown) { this.at.hi = this.px(...this.onSheet(s.v, .03, .95)); this.at.lo = this.px(...this.onSheet(s.v, .03, -.95)); } }
  // 통과한 순간: k(0..1) 자리에서 양끝으로 빛이 퍼진다.
  burst(k = .5) { if (!this.calm) { this.kick = 1; this.rip = { k: clamp(k), d: 0, power: 1.4, w: 5, tau: .9, burst: true }; } }
  // 가린 소리: n개 중 i번째 검은 원
  circle(n, i, { on, wait = false, open = false, colors, r }) {
    const g = this.g, u = n === 1 ? 0 : (i / (n - 1) * 2 - 1) * (1 - 1 / n), R = Math.min(r, g.A * (n === 1 ? .42 : .74 / n));
    return { ...this.P(u, .13), r: R * g.hh, on, wait, progress: on ? this.snd.t / this.snd.hold : 0, cover: open ? 0 : 1, colors, slot: g.box.w / n };
  }
}
