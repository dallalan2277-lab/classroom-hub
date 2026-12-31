// 손이 실을 건넬 때 나는 소리와, 우리 반 카논. 멜로디를 잘게 나누는 법은 3차시의 '내가 짓는 카논'(lesson/3/mine.js의 lap)과 같아요.
import { cl } from '../gl.js'; import { CELL, GROUND, WARP, WEFT } from './weaving-parts.js';
const SC = [62, 64, 66, 67, 69, 71, 73, 74, 76, 78, 79, 81, 83, 85, 86], step = (m, k) => SC[cl(SC.indexOf(m) + k, 0, SC.length - 1)];
// 번호 여덟 개를 여덟 박의 멜로디로. k는 0 4분음표, 1 8분음표, 2 16분음표. 돌려주는 것은 [언제, 길이, 음]
export function lap(D, k = 0, at = 0) {
  const r = []; D.forEach((d, i) => {
    const m = CELL[i][d], x = D[i + 1] ? CELL[i + 1][D[i + 1]] : CELL[0][D[0]], u = SC.indexOf(m), v = SC.indexOf(x), dir = v > u ? 1 : v < u ? -1 : 1, near = Math.abs(v - u) === 1;
    if (k === 0) r.push([at + i, 1, m]); else if (k === 1) r.push([at + i, .5, m], [at + i + .5, .5, near || v === u ? step(m, -dir) : step(x, -dir)]);
    else (near ? [m, step(m, -2 * dir), step(m, -dir), m] : [m, step(m, 1), m, v === u ? step(m, -1) : step(x, -dir)]).forEach((n, j) => r.push([at + i + j * .25, .25, n]));
  }); return r;
}
// 이 장면의 통로. 낮은 음은 활동과 같은 통로(low)를 써요
const BUS = { wv8: { pan: 0, wet: .3 }, wv1: { pan: -.25, wet: .4 }, wv2: { pan: .3, wet: .35 }, wv3: { pan: .1, wet: .35 }, wvc: { wet: .4 }, wvg0: { pan: -.4, wet: .35 }, wvg1: { pan: .4, wet: .35 }, wvg2: { wet: .35 }, wvg3: { pan: .2, wet: .35 } };
export class Hand {
  constructor(S) { this.S = S; this.t = 0; this.gap = .36; }
  bus() { if (this.S.ctx) for (const k in BUS) this.S.bus(k, BUS[k]); }
  note(id, m, o) { const { S } = this; if (S.on && S.ready(id)) S.play(id, m, o); }
  // 실이 여덟 자리 가운데 c번째를 지나갔어요. k는 몇 번째 줄인지(줄마다 성부가 하나씩 늘어요). 음의 길이는 손의 빠르기를 따라요
  beat(c, k, D) {
    const { S } = this; if (!S.on) return; const now = S.now, g = this.t && now - this.t < 1.4 ? cl(now - this.t, .2, .75) : .36; this.gap += (g - this.gap) * .5; this.t = now; const q = this.gap, m = CELL[c][D[c]], part = (n) => lap(D, n).filter((x) => Math.floor(x[0]) === c);
    this.note('hf', GROUND[c], { v: .62, dur: q * 2.2, bus: 'low' }); if (k > 1 || !S.ready('hf')) this.note('o8', GROUND[c], { v: .26, dur: q * 1.1, bus: 'wv8' });
    if (k > 0) this.note('o8', m, { v: .34, dur: q * 1.05, bus: 'wv1' });
    if (k > 1) part(1).forEach((n, i) => this.note('hf', n[2] - 12, { t: now + i * q * .5, v: .30, dur: q * .8, bus: 'wv2' }));
    if (k > 3) part(2).forEach((n, i) => this.note('hf', n[2], { t: now + i * q * .25, v: .34, dur: q * .5, bus: 'wv3' }));
  }
  // 다 짠 천의 날실과 씨실 한 가닥. late: 몇 초 뒤에
  one(w, m, late, soft) { this.note(w.b, m, { t: this.S.now + late, v: (w.b === 'o8' ? .42 : .66) * soft, dur: w.b === 'o8' ? .42 : 1.1, bus: 'wvc' }); }
  warp(z, i, D, late = 0, soft = 1) { const w = WARP[z]; this.one(w, w.n ? w.n[i] : CELL[i][D[i]], late, soft); }
  weft(z, i, late = 0) { const w = WEFT[z]; this.one(w, w.n[i], late, 1); }
  chord(L, v = .5, gap = .07) { L.forEach((m, i) => this.note('hf', m, { t: this.S.now + .02 + i * gap, v, dur: 3, bus: 'wvc' })); }
}
// 우리 반 카논: 번호 하나가 한 목소리. 여덟 박씩 늦게 들어오고, 들어온 목소리는 4분음표, 8분음표, 16분음표로 잘게 불러요. 모둠이 넷보다 많으면 둘씩 함께 들어와서 더 길어지지 않아요
const BPM = 92, SP = 60 / BPM;
export class Canon {
  constructor(S) { this.S = S; this.run = this.over = false; this.off = {}; this.deep = true; } // over: 끊기지 않고 끝까지 울렸는지
  start(G) {
    this.stop(); const { S } = this, two = this.two = G.length > 4 ? 2 : 1, ent = Math.ceil(G.length / two), last = (ent - 1 + (ent > 3 ? 2 : 3)) * 8; this.G = G; this.end = last + 1.5; const E = this.E = [];
    for (let b = 0; b < last; b++) E.push({ b, d: 1, m: GROUND[b % 8], low: 1 }); E.push({ b: last, d: 1.5, m: 38, low: 1 });
    G.forEach((D, g) => { const e = Math.floor(g / two) * 8; for (let k = 0; e + k * 8 < last; k++) for (const [b, d, m] of lap(D, k % 3, e + k * 8)) E.push({ b, d, m, g }); E.push({ b: last, d: 1.5, m: CELL[0][[8, 5, 3][g % 3]], g }); });
    E.sort((a, b) => a.b - b.b); this.i = 0; this.raw = 0; this.over = false; this.kind = this.sort(); this.clk = !S.on; this.at = this.now + .15; this.run = true; this.off = {}; this.deep = true; // clk: 소리 장치가 꺼져 있으면 시계로만 흘러요
  }
  get now() { return this.clk ? performance.now() / 1000 : this.S.now; }
  get beat() { return (this.now - this.at - (this.clk ? 0 : Math.max(0, this.S.now - this.S.heard))) / SP; }
  sort() { return this.S.deaf ? 2 : this.S.on ? 1 : 0; }
  step() {
    if (!this.run) return; const { S } = this;
    if (this.kind !== this.sort()) { this.kind = this.sort(); this.clk = !S.on; this.at = this.now - this.raw * SP; } else if (this.kind !== 1 && (this.now - this.at) / SP - this.raw > 1) this.at = this.now - this.raw * SP; /* 소리 없이 흐르는 동안 화면을 떠났다 돌아온 것 */ this.raw = (this.now - this.at) / SP; // 울리는 도중에 소리를 켜거나 끄면 시계가 바뀌어요. 부르던 박에서 이어 가요
    while (this.i < this.E.length && this.at + this.E[this.i].b * SP < this.now + .3) {
      const e = this.E[this.i++], t = this.at + e.b * SP, say = (id, v, k, bus) => S.ready(id) && S.play(id, e.m, { t, v, dur: e.d * SP * k, bus }); if (this.clk || !S.on || t < this.now - .1) continue; // 화면이 멈춘 동안 지나간 음은 몰아서 울리지 않아요
      if (e.low) { if (this.deep) { say('hf', .6, 1.5, 'low'); say('o8', .34, .95, 'wv8'); } } else if (!this.off[e.g]) say(e.g % 2 ? 'hf' : 'o8', (e.g % 2 ? .5 : .34) / Math.sqrt(Math.max(1, this.G.length / 3)), .92, 'wvg' + e.g % 4);
    }
    if (this.beat > this.end) { this.run = false; this.over = true; }
  }
  // 모둠 g가 지금 부르고 있는 자리(0~8). 아직이거나 쉬면 -1
  pos(g) { if (!this.run) return -1; const b = this.beat, e = Math.floor(g / this.two) * 8; return b < e || b > this.end - 1.5 || this.off[g] ? -1 : (b - e) % 8; }
  stop() { if (this.run) this.S.hush(); this.run = false; }
}
