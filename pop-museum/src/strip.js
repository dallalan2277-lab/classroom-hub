/* 연주자 띠: 단추이면서 악보다. 왼쪽 이름을 누르면 그 연주자가 쉬고, 오른쪽 칸은 실제 소리 크기에서 계산한 한 마디 무늬.
   물음이 걸린 연주자의 무늬는 가려 두었다가(veil) 귀로 맞히면 그때 찍힌다 */
import { h, calm, lite } from './util.js';
import { LAYERS, info } from './sound.js';
export const NAME = { drum: '리듬', bass: '저음', chord: '반주', mel: '멜로디' };
export class Strip {
  constructor(deck, { names = NAME, tap } = {}) {
    this.deck = deck; this.names = names; this.row = {}; this.hid = new Set(); this.el = h('div.strip', { role: 'group', 'aria-label': '연주자 켜고 끄기' });
    for (const k of LAYERS) { const cv = h('canvas', { 'aria-hidden': 'true' }), b = h('button.lay', { type: 'button', 'data-k': k, 'aria-pressed': 'true', on: { click: () => (tap ? tap(k) : deck.toggle(k)) } }, h('span.lay-n', {}, h('i', { 'aria-hidden': 'true' }), h('span', {}, names[k])), h('span.lay-c', {}, cv)); this.row[k] = { b, cv, g: cv.getContext('2d') }; this.el.append(b); }
    this.off = deck.listen((w) => { this.face(); if (w === 'play') this.go(); }); this.ro = new ResizeObserver(() => { this.bar = -1; this.paint(); }); this.ro.observe(this.el); this.face();
  }
  /* 무늬 가리기: 가린 줄에는 '귀로 찾기'라고만 적는다. all이면 네 줄 모두 */
  veil(keys = []) { this.hid = new Set(keys); this.face(); }
  print(keys = [...this.hid]) { for (const k of keys) { this.hid.delete(k); const b = this.row[k].b; b.classList.remove('inked'); void b.offsetWidth; b.classList.add('inked'); } this.face(); }
  face() { const D = this.deck; for (const k of LAYERS) { const r = this.row[k], has = !!D.slot[k]; r.b.hidden = !has; r.b.classList.toggle('veil', this.hid.has(k)); r.b.setAttribute('aria-pressed', String(!!(has && D.on[k]))); } this.bar = -1; this.paint(); }
  go() { if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; if (!this.el.isConnected) return; this.paint(); if (this.deck.playing) { if (lite) setTimeout(() => this.go(), 45); else this.go(); } }); }
  /* 지금 마디의 칸만 그린다. 칸이 바뀔 때만 다시 그린다 */
  paint() {
    const D = this.deck, per = D.beats * 4, st = D.step, bar = Math.floor(st / per), at = D.playing ? st % per : -1; if (bar === this.bar && at === this.at) return; this.bar = bar; this.at = at;
    for (const k of LAYERS) { const s = D.slot[k], r = this.row[k]; if (r.b.hidden) continue; const w = r.cv.clientWidth, hh = r.cv.clientHeight, d = Math.min(2, window.devicePixelRatio || 1); if (!w) continue; if (r.cv.width !== Math.round(w * d)) { r.cv.width = Math.round(w * d); r.cv.height = Math.round(hh * d); } const g = r.g, L = s && info(s.id, s.tag)?.lay[s.key]; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, hh); if (!L || this.hid.has(k)) continue;
      const col = getComputedStyle(r.b).getPropertyValue('--c').trim() || '#222', gap = 2, cw = (w - gap * (per - 1) - (D.beats - 1) * 4) / per; g.fillStyle = col;
      for (let i = 0; i < per; i++) { const v = L.e[(bar * per + i) % L.e.length] / 99, x = i * (cw + gap) + Math.floor(i / 4) * 4, q = Math.max(2, v * hh), hot = i === at && D.on[k]; g.globalAlpha = !D.on[k] ? .16 : hot ? 1 : .34 + .3 * v; g.fillRect(x, hh - q, cw, q); if (hot && !calm()) { g.globalAlpha = .18; g.fillRect(x, 0, cw, hh); } } g.globalAlpha = 1; }
  }
  free() { this.off(); this.ro.disconnect(); cancelAnimationFrame(this.raf); }
}
