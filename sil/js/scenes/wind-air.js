// 바람의 셈과 소리. 막대를 누르면 윗판이 올라가 공기가 차고, 떼야 비로소 제 무게로 내려오며 바람을 내요.
// 바람이 있을 때만 멜로디가 나아가고, 다하면 처지다 끊겨요. 내려오는 빠르기(초)는 옛 기록에서 찾지 못해 이 장면이 정한 값이에요.
import { cl, mix, sm } from '../gl.js';
export const SEC = 4.6, FILL = .50; // 풀무 하나가 소리를 낼 때 내려오는 시간, 막대를 끝까지 누르는 시간
export class Wind {
  constructor() { this.reset(); }
  reset() { this.v = [0, 0]; this.want = [null, null]; this.auto = [0, 0]; this.press = [false, false]; this.flow = [0, 0]; this.p = 0; this.ev = []; this.rest = 0; }
  tap(i) { this.auto[i] = 1; } // 톡 누르기: 끝까지 한 번 눌렀다가 저절로 떼요
  get next() { return this.v[0] + (this.auto[0] ? 9 : 0) <= this.v[1] + (this.auto[1] ? 9 : 0) ? 0 : 1; } // 더 비어 있는 쪽
  step(dt, use) {
    const v = this.v, E = this.ev = [];
    for (let i = 0; i < 2; i++) { let t = this.want[i]; if (this.auto[i]) t = 1; const was = this.press[i], hold = t !== null && t >= v[i] - .03; if (hold && t > v[i]) { const a = v[i]; v[i] = Math.min(t, v[i] + dt / FILL); if (a < .99 && v[i] >= .99) E.push(['full', i]); } if (this.auto[i] && v[i] >= .995) this.auto[i] = 0; this.press[i] = t !== null && hold; if (was && !this.press[i]) E.push(['free', i]); }
    const rel = [0, 1].filter((i) => !this.press[i] && v[i] > 0), sum = rel.reduce((a, i) => a + v[i], 0), to = rel.length ? sm(0, .11, sum) : 0; this.p += (to - this.p) * (1 - Math.exp(-dt * (to > this.p ? 10 : 6)));
    for (let i = 0; i < 2; i++) { const on = rel.includes(i) && use; this.flow[i] += ((on ? 1 / rel.length : 0) - this.flow[i]) * (1 - Math.exp(-dt * 9)); if (on) { const a = v[i]; v[i] = Math.max(0, v[i] - dt / SEC / rel.length); if (a > 0 && v[i] === 0) E.push(['land', i]); } }
    return E;
  }
}

// 오르간: 8피트와 4피트 관을 함께 울려요. 바람이 모자라면 울리던 음이 처지고 작아져요
export class Organ {
  constructor(S) { this.S = S; this.live = new Map(); this.p = 1; this.d = 0; }
  bus() { const S = this.S; if (!S.ctx) return; S.bus('wm', { g: .92, wet: .62, pan: 0 }); }
  open(m, { t = 0, dur = 0, v = 1 } = {}) { const S = this.S, L = []; if (S.on && S.ready('o8')) { const a = S.play('o8', m, { t, dur, v: .52 * v, bus: 'wm' }); a && L.push([a, m]); if (S.ready('o4')) { const b = S.play('o4', m + 12, { t, dur, v: .20 * v, bus: 'wm' }); b && L.push([b, m + 12]); } } const k = Symbol(); this.live.set(k, { L, z: dur ? (t || S.now) + dur + .3 : 0 }); if (this.live.size > 24) for (const [q, o] of this.live) if (o.z && o.z < S.now) this.live.delete(q); if (this.d < -2) this.bend(true); return k; }
  close(k, now) { const o = this.live.get(k); if (!o) return; for (const [n] of o.L) n.stop(0, now); this.live.delete(k); }
  hush() { for (const k of [...this.live.keys()]) this.close(k, true); }
  bend(force) { const S = this.S, d = -170 * (1 - this.p) ** 1.5; if (!force && Math.abs(d - this.d) < 2.5) return; this.d = d; for (const { L } of this.live.values()) for (const [n, m] of L) if (!n.dead || n.z > S.now) n.glide(m + d / 100, 0, .03); }
  step(p) { this.p = p; this.bend(); const g = p < .02 ? 0 : cl(p) ** .8; if (this.S.ctx && this.S.buses.wm && (Math.abs(g - (this.g ?? 9)) > .01 || g === 0 && this.g !== 0)) { this.g = g; this.S.buses.wm.set(g, .02); } }
}

// 멜로디: 바람이 있으면 나아가고, 끊기면 멈춘 음의 처음에서 기다려요
export class Tune {
  constructor(O, notes, bpm) { this.O = O; this.S = O.S; this.N = notes; this.spb = 60 / bpm; this.reset(); }
  reset() { this.cancel && this.cancel(); this.run = false; this.go = false; this.i = 0; this.j = 0; this.K = []; this.end = false; this.loop = false; }
  now() { return this.S.on ? this.S.now : performance.now() / 1000; }
  lag() { return this.S.on ? this.S.now - this.S.heard : 0; }
  start(i = 0, o = {}) { this.cancel(); this.go = true; this.end = false; this.i = this.j = i; this.loop = !!o.loop; this.bpm = o.slow || 1; }
  stop() { this.go = false; this.cancel(); }
  cancel() { for (const [, k] of this.K || []) this.O.close(k, true); this.K = []; this.run = false; }
  // p: 바람. 돌려주는 것: 지금 울리는 음의 차례 또는 -1
  step(p) {
    if (!this.go || this.end) return -1; const N = this.N, live = this.S.on; if (this.src !== live) { this.src = live; if (this.run) { this.cancel(); } }
    if (!this.run) { if (p < .55) return -1; this.run = true; this.j = this.i; this.t0 = this.now() + .05 - N[this.i].b * this.spb; }
    const t = this.now(), beat = (t - this.t0) / this.spb, hb = (t - this.lag() - this.t0) / this.spb;
    if (p < .16) { while (this.i < N.length - 1 && hb >= N[this.i + 1].b) this.i++; this.cancel(); this.cut = true; return -1; }
    while (this.j < N.length && N[this.j].b < beat + .16 / this.spb) { const n = N[this.j], at = this.t0 + n.b * this.spb, d = n.d * this.spb * (n.end ? 1 : .93); this.K.push([this.j, this.O.open(n.m, { t: live ? Math.max(at, t) : 0, dur: Math.max(.06, d - Math.max(0, t - at)) })]); if (this.K.length > 12) this.K.shift(); this.j++; }
    let c = -1; for (let k = this.i; k < N.length && N[k].b <= hb; k++) { this.i = k; if (hb < N[k].b + N[k].d) c = k; } if (hb >= N[N.length - 1].b + N[N.length - 1].d) { if (this.loop) { this.i = this.j = 0; this.t0 = t + 3; this.K = []; this.again = true; } else { this.end = true; this.run = false; } } return c;
  }
}

// 종, 바람, 나무: 짧은 효과음은 브라우저가 만들어요(악기 소리를 흉내 낸 것이 아니라 장치 소리예요)
export class Noises {
  constructor(S) { this.S = S; }
  get ok() { const { S } = this; return !!(S.on && !S.deaf && S.ctx); }
  out(g = 1, wet = .5) { const S = this.S; return S.bus('wf', { g, wet, pan: 0 }).i; }
  bell(far = 0, n = 5) { if (!this.ok) return; const C = this.S.ctx, t0 = C.currentTime + .02, lp = C.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = far ? 2600 : 6500; const g0 = C.createGain(); g0.gain.value = far ? .5 : .75; lp.connect(g0); g0.connect(this.out());
    for (let k = 0; k < n; k++) { const t = t0 + k * .135 + (k % 2 ? .012 : 0), v = [.9, .7, 1, .65, .8][k % 5]; for (const [r, a, d] of [[1, .10, .9], [2.01, .075, .55], [2.76, .06, .4], [4.1, .035, .22], [5.4, .02, .12]]) { const o = C.createOscillator(), g = C.createGain(); o.frequency.value = 1396 * r * (1 + (k % 2) * .004); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * v, t + .002); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(lp); o.start(t); o.stop(t + d + .02); } } }
  noise() { if (this.nb) return this.nb; const C = this.S.ctx, n = C.sampleRate * 2, b = C.createBuffer(1, n, C.sampleRate), d = b.getChannelData(0); let s = 3, l = 0; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; l += ((s / 1073741824 - 1) - l) * .5; d[i] = l; } for (let i = 0; i < 2000; i++) d[i] = mix(d[n - 2000 + i], d[i], i / 2000); return this.nb = b; }
  // 풀무가 숨을 들이쉬고 내쉬는 소리. x: 세기 0~1, up: 들이쉬는 중
  air(x, up = 0) { if (!this.ok) return; if (x < .02) x = 0; const C = this.S.ctx; if (!this.an) { const s = this.src = C.createBufferSource(), f = this.af = C.createBiquadFilter(), g = this.an = C.createGain(); s.buffer = this.noise(); s.loop = true; f.type = 'bandpass'; f.Q.value = .7; f.frequency.value = 420; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(this.out()); s.start(); } if (Math.abs(x - (this.ax ?? 9)) > .01 || (!x && this.ax) || up !== this.au) { this.ax = x; this.au = up; this.an.gain.setTargetAtTime(x * (up ? .20 : .085), C.currentTime, .06); this.af.frequency.setTargetAtTime(up ? 720 : 380, C.currentTime, .08); } }
  // 장면을 떠날 때: 돌고 있던 바람 소리까지 멎게
  rest() { const { an, src, S } = this; if (!an) return; an.gain.setTargetAtTime(0, S.ctx.currentTime, .05); try { src.stop(S.ctx.currentTime + .4); } catch (_) { /* 이미 멎음 */ } this.an = this.src = null; this.ax = this.au = undefined; }
  // 나무가 닿는 낮은 소리
  thud(v = 1, f = 78) { if (!this.ok) return; const C = this.S.ctx, t = C.currentTime + .004, o = C.createOscillator(), g = C.createGain(); o.frequency.setValueAtTime(f * 1.7, t); o.frequency.exponentialRampToValueAtTime(f, t + .05); g.gain.setValueAtTime(.34 * v, t); g.gain.exponentialRampToValueAtTime(.0001, t + .22); o.connect(g); const s = C.createBufferSource(), h = C.createGain(), q = C.createBiquadFilter(); s.buffer = this.noise(); q.type = 'lowpass'; q.frequency.value = 900; h.gain.setValueAtTime(.16 * v, t); h.gain.exponentialRampToValueAtTime(.0001, t + .07); s.connect(q); q.connect(h); h.connect(this.out()); g.connect(this.out()); o.start(t); o.stop(t + .25); s.start(t, .3, .1); }
}

// 풀무꾼: 막대 하나를 밟고 내려간 뒤 다른 막대로 건너가요
export class Treader {
  constructor(W) { this.W = W; this.reset(); }
  reset() { this.t = 0; this.side = 0; this.on = false; }
  begin() { if (this.on) return; this.on = true; this.t = 0; this.side = this.W.next; this.v0 = this.W.v[this.side]; }
  // 돌려주는 것: [어느 막대, 누르는 정도 0~1, 건너가는 정도 0~1]
  step(dt) { const W = this.W; if (!this.on) return [this.side, 0, 0]; this.t += dt; const P = 1.05, H = .35, X = 1.15, i = this.side; if (this.t < P) W.want[i] = mix(this.v0, 1, sm(0, P, this.t)); else if (this.t < P + H) W.want[i] = 1; else W.want[i] = null; const x = cl((this.t - P - H) / X); if (x >= 1) { this.side = 1 - i; this.t = 0; this.v0 = W.v[this.side]; } return [i, cl(this.t / P), x]; }
}
