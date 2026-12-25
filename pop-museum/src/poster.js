/* 연주되는 포스터: 그림 의뢰로 받은 색판(투명 바탕의 한 색 그림)을 잉크색으로 물들여 곱하기로 겹쳐 찍는다.
   층을 끄면 그 색판이 종이에서 사라지고 눌린 자국만 남는다. 소리가 칠 때마다 그 색판이 살짝 눌린다 */
import { h, clamp, calm, lite } from './util.js';
import { LAYERS, info } from './sound.js';
const pics = new Map();
/* 교실 와이파이가 잠깐 끊겨도 연주자가 빠지지 않게, 못 받으면 0.6초 뒤와 2초 뒤에 다시 받는다 */
const open = (src, n = 0) => new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = () => { if (n < 2 && !src.startsWith('data:')) return setTimeout(() => open(src, n + 1).then(ok, no), n ? 2000 : 600); pics.delete(src); no(new Error('그림 ' + src.slice(0, 80))); }; i.src = src; });
/* 학생이 지은 이름은 고칠 때마다 새 그림이라 쌓아 두지 않는다 */
export const plate = (src) => { if (src.startsWith('data:')) return open(src); if (!pics.has(src)) pics.set(src, open(src)); return pics.get(src); };
const tint = (img, ink, w, hh) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(hh)); const g = c.getContext('2d'); g.drawImage(img, 0, 0, c.width, c.height); g.globalCompositeOperation = 'source-in'; g.fillStyle = ink; g.fillRect(0, 0, c.width, c.height); return c; };
export class Poster {
  /* look: {stock, ink:{층:색}, put:{층:[가운데x, 바닥y, 키]} (포스터 폭·높이에 대한 비율), art:{층:그림}, title:{src,x,y,w,ink}(top이면 시대 포스터의 머리글: 폭 w와 키 top 안에 들게 놓고 연주자를 fit만큼 줄인다),
     prints:[{src,x,y,h,ink}] 층과 상관없이 늘 찍혀 있는 그림} */
  constructor(deck, { onpick } = {}) {
    this.deck = deck; this.cv = h('canvas.poster-cv', { 'aria-hidden': 'true' }); this.el = h('div.poster', {}, this.cv); this.g = this.cv.getContext('2d'); this.lv = {}; this.vis = {}; this.plates = {}; this.back = []; this.job = 0; this.dirty = true;
    this.ro = new ResizeObserver(() => this.fit()); this.ro.observe(this.el); this.off = deck.listen(() => { this.dirty = true; this.go(); });
    if (onpick) { this.el.classList.add('can'); this.cv.addEventListener('pointerup', (e) => { const k = this.hit(e); if (k) onpick(k); }); }
  }
  /* 새 그림이 다 온 뒤에야 this.set을 한꺼번에 바꾼다: 그 전에 크기가 바뀌어도 앞 그림을 제 자리에 다시 굽는다. 머리글과 장면 그림은 앞 시대의 이름표라 먼저 뗀다. 다 왔으면 true */
  async show(looks) { const id = ++this.job, old = this.looks; this.looks = looks; if (this.set && old !== looks) { this.set.flat = []; this.back = []; this.dirty = true; this.go(); } const ks = LAYERS.filter((k) => looks.art[k]); if (!old) this.el.style.background = looks.stock; const flat = [looks.title, ...(looks.prints || [])].filter(Boolean), got = await Promise.all([...ks.map((k) => looks.art[k]), ...flat.map((t) => t.src)].map((x) => plate(x).catch(() => null))); if (id !== this.job) return null; /* 뒤에 온 요청에 밀림: 못 받은 것과 다르다 */ this.el.style.background = looks.stock; this.set = { looks, imgs: Object.fromEntries(ks.map((k, i) => [k, got[i]])), flat: flat.map((t, i) => ({ ...t, img: got[ks.length + i] })).filter((t) => t.img) }; this.set.fit = this.set.flat.find((t) => t.fit)?.fit ?? 1; this.stale = true; /* 가려져 있어 못 구웠으면 다시 보일 때 굽는다 */ for (const k of LAYERS) this.vis[k] ??= 1; this.fit(true); return got.every(Boolean); }
  fit(force) { const r = this.cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5), w = Math.round(r.width * d), hh = Math.round(r.height * d); if (!w || !hh || !this.set || !force && !this.stale && w === this.cv.width && hh === this.cv.height) return; this.stale = false; this.cv.width = w; this.cv.height = hh; this.bake(); this.dirty = true; this.go(); }
  box(k) { const { looks, imgs } = this.set, W = this.cv.width, H = this.cv.height, put = looks.put[k], i = imgs[k]; if (!i || !put) return null; const wide = W / H > 1 && looks.wide, p = wide ? wide[k] || put : put, f = this.set.fit, th = p[2] * H * f, tw = th * i.width / i.height, out = tw * .06; /* 좁은 포스터에서도 옆으로 거의 잘리지 않게 */ return { x: clamp(p[0] * W - tw / 2, -out, Math.max(-out, W - tw + out)), y: (1 - (1 - p[1]) * f) * H - th, w: tw, h: th }; }
  bake() { const { looks, imgs, flat } = this.set; this.plates = {}; for (const k in imgs) { const b = this.box(k); if (b) this.plates[k] = { ...b, c: tint(imgs[k], looks.ink[k], b.w, b.h) }; } this.back = flat.map((t) => { const W = this.cv.width, H = this.cv.height, r = t.img.width / t.img.height, w = t.h ? Math.min(t.h * H * r, W * .96) : t.top ? Math.min(t.w * W, t.top * H * r) : t.w * W, hh = w / r; return { x: t.x * W - w / 2, y: t.y * H - (t.h ? hh : 0), w, h: hh, c: tint(t.img, t.ink, w, hh) }; }); }
  hit(e) { const r = this.cv.getBoundingClientRect(), s = this.cv.width / r.width, x = (e.clientX - r.left) * s, y = (e.clientY - r.top) * s; let best = null, near = 1e9, solid = false; for (const k of [...LAYERS].reverse()) { const p = this.plates[k]; if (!p) continue; if (x >= p.x && y >= p.y && x < p.x + p.w && y < p.y + p.h) { const a = p.c.getContext('2d').getImageData(clamp(x - p.x - 6, 0, p.w - 1) | 0, clamp(y - p.y - 6, 0, p.h - 1) | 0, 12, 12).data; let n = 0; for (let i = 3; i < a.length; i += 4) n += a[i]; const on = n > 900, q = Math.abs(x - p.x - p.w / 2) / p.w; if (on && !solid || on === solid && q < near) { near = q; best = k; solid = on; } } } return best; }
  go() { if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.tick(); }); }
  tick() {
    if (!this.cv.isConnected) return; const D = this.deck, live = D.playing && !calm(); let more = live;
    for (const k of LAYERS) { const to = this.still || !Object.keys(D.slot).length || D.on[k] && D.slot[k] ? 1 : 0, v = this.vis[k] ?? 1; if (Math.abs(to - v) > .01) { this.vis[k] = calm() ? to : v + (to - v) * .22; more = true; this.dirty = true; } else if (v !== to) { this.vis[k] = to; this.dirty = true; }
      let lv = 0; if (live && to && D.slot[k] && !this.hide?.().has(k)) { const s = D.slot[k], I = info(s.id, s.tag), e = I?.lay[s.key]?.e; if (e) lv = e[D.step % e.length] / 99; } const was = this.lv[k] || 0; this.lv[k] = lv > was ? lv : was * .86; if (Math.abs(this.lv[k] - was) > .012) this.dirty = true; }
    if (this.dirty) { this.dirty = false; this.draw(); } if (more && !(lite && (this.skip = !this.skip) && false)) { if (lite) setTimeout(() => this.go(), 40); else this.go(); }
  }
  draw(g = this.g, still = false) {
    if (!this.looks) return; const W = this.cv.width, H = this.cv.height; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = this.looks.stock; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'multiply';
    for (const t of this.back) g.drawImage(t.c, t.x, t.y, t.w, t.h);
    for (const k of (this.set?.looks || this.looks).order || LAYERS) { const p = this.plates[k]; if (!p) continue; const v = still ? 1 : this.vis[k] ?? 1, l = still ? 0 : this.lv[k] || 0; g.globalAlpha = .1 + .9 * v; const s = 1 + l * .022 * v, w = p.w * s, hh = p.h * (1 - l * .012 * v); g.drawImage(p.c, p.x - (w - p.w) / 2, p.y + (p.h - hh), w, hh); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  free() { this.off(); this.ro.disconnect(); cancelAnimationFrame(this.raf); }
}
/* 종이 위에 찍혔을 때의 색: 곱하기 */
export const onStock = (ink, stock) => { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), a = p(ink), b = p(stock); return '#' + a.map((v, i) => Math.round(v * b[i] / 255).toString(16).padStart(2, '0')).join(''); };
