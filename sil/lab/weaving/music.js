// 손이 실을 건넬 때 나는 소리와, 우리 반 카논. 멜로디를 잘게 나누는 법은 sil/lesson/3/mine.js의 lap과 같아요.
import { CELL, GROUND, WARP, WEFT } from './mine.js';
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), SC = [62, 64, 66, 67, 69, 71, 73, 74, 76, 78, 79, 81, 83, 85, 86], step = (m, k) => SC[cl(SC.indexOf(m) + k, 0, SC.length - 1)];
export function lap(D, k = 0, at = 0) {
  const r = []; D.forEach((d, i) => { const m = CELL[i][d], x = D[i + 1] ? CELL[i + 1][D[i + 1]] : CELL[0][D[0]], u = SC.indexOf(m), v = SC.indexOf(x), dir = v > u ? 1 : v < u ? -1 : 1; if (k === 0) r.push([at + i, 1, m]); else if (k === 1) r.push([at + i, .5, m], [at + i + .5, .5, Math.abs(v - u) === 1 || v === u ? step(m, -dir) : step(x, -dir)]); else if (Math.abs(v - u) === 1) r.push([at + i, .25, m], [at + i + .25, .25, step(m, -2 * dir)], [at + i + .5, .25, step(m, -dir)], [at + i + .75, .25, m]); else r.push([at + i, .25, m], [at + i + .25, .25, step(m, 1)], [at + i + .5, .25, m], [at + i + .75, .25, v === u ? step(m, -1) : step(x, -dir)]); }); return r;
}
export class Hand {
  constructor(S) { this.S = S; this.t = 0; this.gap = .36; }
  has(id) { return this.S.ready(id); }
  note(id, m, o) { const S = this.S; if (!S.on || !S.ready(id)) return; S.play(id, m, o); }
  // 실이 여덟 자리 가운데 c번째를 지나갔어요. k는 몇 번째 줄인지(줄마다 성부가 하나씩 늘어요)
  beat(c, k, D) {
    const S = this.S; if (!S.on) return; const now = S.now, g = this.t && now - this.t < 1.4 ? cl(now - this.t, .2, .75) : .36; this.gap += (g - this.gap) * .5; this.t = now; const q = this.gap, m = CELL[c][D[c]];
    this.note('hf', GROUND[c], { v: .62, dur: q * 2.2, bus: 'low' }); if (k > 1 || !S.ready('hf')) this.note('o8', GROUND[c], { v: .26, dur: q * 1.1, bus: 'low8' });
    if (k > 0) this.note('o8', m, { v: .34, dur: q * 1.05, bus: 'one' });
    if (k > 1) { const L = lap(D, 1).filter((n) => Math.floor(n[0]) === c); L.forEach((n, i) => this.note('hf', n[2] - 12, { t: now + i * q * .5, v: .30, dur: q * .8, bus: 'two' })); }
    if (k > 3) { const L = lap(D, 2).filter((n) => Math.floor(n[0]) === c); L.forEach((n, i) => this.note('hf', n[2], { t: now + i * q * .25, v: .34, dur: q * .5, bus: 'three' })); }
  }
  // 다 짠 천의 날실과 씨실 한 가닥
  warp(z, i, D, quiet) { const w = WARP[z], n = w.n || D.map((d, c) => CELL[c][d]); this.note(w.b, n[i], { v: (w.b === 'o8' ? .42 : .66) * (quiet ? .5 : 1), dur: w.b === 'o8' ? .42 : 1.1, bus: 'cloth' }); }
  weft(z, i) { const w = WEFT[z]; this.note(w.b, w.n[i], { v: w.b === 'o8' ? .42 : .66, dur: w.b === 'o8' ? .42 : 1.1, bus: 'cloth' }); }
  chord(L, v = .5, gap = .07) { L.forEach((m, i) => this.note('hf', m, { t: this.S.now + .02 + i * gap, v, dur: 3, bus: 'cloth' })); }
}
// 우리 반 카논: 번호 하나가 한 목소리. 여덟 박씩 늦게 들어오고 들어온 목소리는 4분음표, 8분음표, 16분음표로 잘게 불러요. 모둠이 넷보다 많으면 둘씩 함께 들어와요.
export const BPM = 92;
export class Canon {
  constructor(S) { this.S = S; this.run = false; }
  start(G) {
    this.stop(); const two = G.length > 4 ? 2 : 1, laps = 3, ent = Math.ceil(G.length / two); this.G = G; this.end = (ent - 1 + (ent > 3 ? 2 : laps)) * 8 + 1.5; const E = this.E = [], last = this.end - 1.5;
    for (let b = 0; b < last; b++) E.push({ b, d: 1, m: GROUND[b % 8], low: 1 }); E.push({ b: last, d: 1.5, m: 38, low: 1 });
    G.forEach((D, g) => { const e = Math.floor(g / two) * 8; for (let k = 0; e + k * 8 < last; k++) for (const [b, d, m] of lap(D, k % 3, e + k * 8)) E.push({ b, d, m, g }); E.push({ b: last, d: 1.5, m: CELL[0][g % 3 === 0 ? 8 : g % 3 === 1 ? 5 : 3], g }); });
    E.sort((a, b) => a.b - b.b); this.i = 0; this.two = two; this.ent = ent; this.at = (this.S.on ? this.S.now : performance.now() / 1000) + .15; this.clk = this.S.on ? 0 : 1; this.run = true; this.off = {}; this.deep = true;
  }
  get now() { return this.clk ? performance.now() / 1000 : this.S.now; }
  get beat() { return (this.now - this.at - (this.clk ? 0 : Math.max(0, this.S.now - this.S.heard))) * BPM / 60; }
  step() { if (!this.run) return; const S = this.S, sp = 60 / BPM; while (this.i < this.E.length && this.at + this.E[this.i].b * sp < this.now + .3) { const e = this.E[this.i++], t = this.at + e.b * sp; if (this.clk || !S.on) continue; if (e.low) { if (this.deep) { S.ready('hf') && S.play('hf', e.m, { t, v: .6, dur: e.d * sp * 1.5, bus: 'low' }); S.ready('o8') && S.play('o8', e.m, { t, v: .34, dur: e.d * sp * .95, bus: 'low8' }); } } else if (!this.off[e.g]) { const id = e.g % 2 ? 'hf' : 'o8'; S.ready(id) && S.play(id, e.m, { t, v: (id === 'o8' ? .34 : .5) / Math.sqrt(Math.max(1, this.G.length / 3)), dur: e.d * sp * .92, bus: 'g' + (e.g % 4) }); } } if (this.beat > this.end) { this.run = false; this.done = true; } }
  // 모둠 g가 지금 부르고 있는 자리(0~8). 아직이면 -1
  pos(g) { if (!this.run) return -1; const b = this.beat, e = Math.floor(g / this.two) * 8; return b < e || b > this.end - 1.5 || this.off[g] ? -1 : (b - e) % 8; }
  stop() { if (this.run) this.S.hush(); this.run = false; this.done = false; }
}
