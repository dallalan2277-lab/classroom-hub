// 자유 연주의 빛줄: 손끝에서 악기까지 이어진 줄이 그 악기의 진짜 파형으로 떨리고, 빛이 악기로 흘러가요(2D 캔버스, 3D와 따로 그려요)
import { WAVE } from './sound.js';
import { INST, FAMILY, colorOf } from './data.js';
import { LOW, TOP } from './tune.js';
import { still } from './ui.js';

const SH = {}, TAU = Math.PI * 2;
export function shape(id) { if (SH[id]) return SH[id]; const w = WAVE[id] || { h: [1, .4], p: [0, 0] }, o = new Float32Array(256); let mx = 1e-6; for (let i = 0; i < 256; i++) { for (let k = 0; k < Math.min(6, w.h.length); k++) o[i] += w.h[k] * Math.sin(TAU * (k + 1) * i / 256 + (w.p[k] || 0)); mx = Math.max(mx, Math.abs(o[i])); } for (let i = 0; i < 256; i++) o[i] /= mx; return SH[id] = o; }
// 악기 빛깔을 어두운 바탕 위의 화면 색으로(밝기는 고르게, 색만 그 악기의 것)
const RGB = {}; export function rgb(id) { if (RGB[id]) return RGB[id]; const c = INST[id].f === 'perc' ? FAMILY.perc.c : colorOf(id), m = Math.max(...c); return RGB[id] = c.map((v) => Math.round(255 * Math.pow(Math.max(.03, v / m), 1 / 2.2))); }
const css = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`, lift = (c, k) => c.map((v) => Math.round(v + (255 - v) * k));

export class Lines {
  constructor(cv, tier) { this.cv = cv; this.g = cv.getContext('2d'); this.max = [1.25, 1.6, 2][tier]; this.tier = tier; this.rest = document.createElement('canvas'); this.R = []; this.t = 0; this.stale = true; }
  size(w, h) { const d = Math.min(devicePixelRatio || 1, this.max, Math.sqrt(3.4e6 / (w * h))); this.w = w; this.h = h; this.d = d; for (const c of [this.cv, this.rest]) { c.width = Math.round(w * d); c.height = Math.round(h * d); } this.stale = true; this.live = 2; }
  // 물결 고리(치는 순간)
  ring(x, y, c, s, r) { this.R.push({ x, y, c, s, r, t: this.t }); if (this.R.length > 14) this.R.shift(); this.live = 2; }
  curve(g, x, y, h) { const d = Math.max(20, y - h.y); g.moveTo(x, y); g.bezierCurveTo(x, y - d * .55, h.x, h.y + d * .5, h.x, h.y); }
  // 쉬는 줄은 한 번만 그려 두고 다시 써요
  still(F) {
    const g = this.rest.getContext('2d'); g.setTransform(this.d, 0, 0, this.d, 0, 0); g.clearRect(0, 0, this.w, this.h); const c = F.lead ? rgb(F.lead) : [147, 177, 255]; g.lineCap = 'round';
    for (const l of F.lanes) { const k = l.c ? 1 : l.half ? .34 : .58; g.strokeStyle = css(lift(c, l.c ? .55 : .3), .62 * k); g.lineWidth = l.c ? 2.2 : 1.4; g.beginPath(); g.moveTo(l.x, F.y1); g.lineTo(l.x, F.y0); g.stroke(); if (F.hub) { const G = g.createLinearGradient(0, F.y0, 0, F.hub.y); G.addColorStop(0, css(c, .34 * k)); G.addColorStop(1, css(c, .05)); g.strokeStyle = G; g.lineWidth = 1.1; g.beginPath(); this.curve(g, l.x, F.y0, F.hub); g.stroke(); } }
    for (const p of F.pads) { const pc = rgb(p.id), x = p.x + p.w / 2, y = p.y + p.h * .5, r = Math.min(p.w, p.h) * .5 - 6; for (const [q, a] of [[1, .4], [.66, .22], [.33, .14]]) { g.strokeStyle = css(lift(pc, .25), a); g.lineWidth = q === 1 ? 2 : 1.2; g.beginPath(); g.ellipse(x, y, Math.max(4, Math.min(p.w * .5 - 8, Math.max(r * 1.9, 74)) * q), Math.max(4, r * q), 0, 0, TAU); g.stroke(); } }
    this.stale = false; this.hk = F.hub ? F.hub.x + F.hub.y * 3 : 0;
  }
  // F: { y0, y1, lanes:[{x,m,c,half}], pads, hub, hubs(id), lead, voices:[{x,lv,id,pm,pad}], touch:[{x,y,s,id}], ghost }
  draw(F, dt) {
    this.t += dt; const g = this.g, t = this.t; if (F.hub && Math.abs(F.hub.x + F.hub.y * 3 - (this.hk || 0)) > .6) this.stale = true; const busy = F.voices.length || F.touch.length || this.R.length || F.ghost; if (busy) this.live = 2; if (!this.stale && !(this.live > 0)) return; if (!busy) this.live--; if (this.stale) this.still(F);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, this.cv.width, this.cv.height); g.drawImage(this.rest, 0, 0); g.setTransform(this.d, 0, 0, this.d, 0, 0); g.globalCompositeOperation = 'lighter'; g.lineCap = g.lineJoin = 'round';
    for (const q of F.touch) { const c = rgb(q.id), r = 34 + 46 * q.s, G = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, r); G.addColorStop(0, css(lift(c, .4), .5 * q.s)); G.addColorStop(.5, css(c, .22 * q.s)); G.addColorStop(1, css(c, 0)); g.fillStyle = G; g.fillRect(q.x - r, q.y - r, r * 2, r * 2); }
    const n = this.tier ? 104 : 64, H = F.y1 - F.y0; let k = 0;
    for (const v of F.voices) {
      const c = rgb(v.id), lv = Math.min(1, v.lv), hub = F.hubs(v.id); k++;
      if (v.pad) { const p = v.pad, x = p.x + p.w / 2, y = p.y + p.h / 2, r = Math.min(p.w, p.h) * .62, G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, css(c, .3 * lv)); G.addColorStop(1, css(c, 0)); g.fillStyle = G; g.fillRect(p.x, p.y, p.w, p.h); if (hub) this.flow(g, x, p.y + 4, hub, c, lv, k); continue; }
      if (v.x == null) continue; const S = shape(v.id), A = still ? 0 : Math.min(F.lw * .34, 24) * lv, cyc = 1.5 + (v.pm - LOW) / (TOP - LOW) * 8, ph = t * (1.1 + k * .07) + k * .13, P = new Path2D(), f = v.t; for (let j = 0; j <= n; j++) { const u = j / n, y = F.y1 - u * H, e = Math.pow(Math.sin(Math.PI * (.04 + .46 * u)), .8), i = ((u * cyc - ph) % 1 + 1) % 1 * 256 | 0; let x = v.x + S[i] * A * e * (1 - Math.pow(u, 6) * .8); if (f) x += (f.x - v.x) * Math.exp(-Math.pow((y - f.y) / 84, 2)) * .9; j ? P.lineTo(x, y) : P.moveTo(x, y); }
      g.strokeStyle = css(c, .15 * lv); g.lineWidth = 15; if (this.tier) g.stroke(P); g.strokeStyle = css(c, .42 * lv); g.lineWidth = 6; g.stroke(P); g.strokeStyle = css(lift(c, .5), Math.min(1, .35 + .75 * lv)); g.lineWidth = 2.2; g.stroke(P); if (hub) this.flow(g, v.x, F.y0, hub, c, lv, k);
    }
    if (F.ghost) { const q = F.ghost, c = rgb(q.id), a = q.a; g.strokeStyle = css(lift(c, .45), .8 * a); g.lineWidth = 2.4; const S = shape(q.id); g.beginPath(); for (let j = 0; j <= n; j++) { const u = j / n, y = F.y1 - u * H, i = ((u * 4 - t * 1.1) % 1 + 1) % 1 * 256 | 0, x = q.x + (still ? 0 : S[i] * 7 * a * Math.sin(Math.PI * Math.min(.5, u))); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); const G = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, 40); G.addColorStop(0, css(lift(c, .7), .75 * a)); G.addColorStop(.28, css(lift(c, .3), .4 * a)); G.addColorStop(1, css(c, 0)); g.fillStyle = G; g.fillRect(q.x - 40, q.y - 40, 80, 80); }
    this.R = this.R.filter((q) => t - q.t < .75); for (const q of this.R) { const u = (t - q.t) / .75, e = 1 - Math.pow(1 - u, 2.4); g.strokeStyle = css(lift(q.c, .35), (1 - u) * .85 * (.4 + .6 * q.s)); g.lineWidth = 1 + 5 * (1 - u) * q.s; g.beginPath(); g.arc(q.x, q.y, 12 + q.r * (still ? .5 : e), 0, TAU); g.stroke(); }
  }
  // 줄 끝에서 악기까지 흘러가는 빛
  flow(g, x, y, h, c, lv, k) { g.strokeStyle = css(c, .3 * lv); g.lineWidth = 5; g.beginPath(); this.curve(g, x, y, h); g.stroke(); g.strokeStyle = css(lift(c, .55), .75 * lv); g.lineWidth = 1.8; if (!still) { g.setLineDash([26, 34]); g.lineDashOffset = -(this.t * 260 + k * 17); } g.stroke(); g.setLineDash([]); }
}
