// [S2] 뺀 것: 1분 뒤 나오는 '그냥 넘어가기', 소리를 못 불러왔을 때의 '다시 해 보기' 띠, 차례, 수업 메모, 칠판 모드. S3에서 원래 App과 합칠 때 되살려요
// 활동이 기대는 자리(baroque/src/main.js의 App에서 '붙들기'에 필요한 만큼만 베꼈어요).
// 캔버스(Loom)와 소리 장치(Sound)는 밖에서 받아요: 프롤로그와 같은 것을 써요
import { Cam, hex } from './b/loom.js'; import { $, $$, store, still, cl } from './b/ui.js';
const GUARD = 320;
export class Host {
  constructor(L, S, step) {
    Object.assign(this, { L, S, step, D: store.load(), T: false, still, store, off: [], marks: new Map(), ch: 0, st: 0, t: 0, hot: 0, cam: new Cam(), el: $('#say'), pl: $('#play'), wall: [0, 0, 0, 1], wallTo: [0, 0, 0, 1] });
    const hit = (q, fn) => { $(q).onclick = () => { if (performance.now() - (this[q] || 0) > GUARD) fn(); }; }; hit('#btDo', () => { S.unlock(); this.doFn && this.doFn(); }); hit('#btSkip', () => this.sk && this.sk[1]()); hit('#btPrev', () => this.prevFn && this.prevFn());
  }
  // 조각을 바꾸면 앞 조각이 쓰던 그림 기억을 돌려줘요
  get scene() { return this._sc || null; }
  set scene(x) { const o = this._sc; if (o && o !== x) for (const b of [...this.L.VA.keys()]) this.L.free(b); this._sc = x; }
  stir(ms = 1800) { this.hot = Math.max(this.hot, performance.now() + ms); }
  get port() { const r = innerWidth / innerHeight; return r <= 1 || (innerWidth <= 760 && r <= 1.25); }
  get short() { return !this.port && innerHeight <= 560; }
  free() { const W = innerWidth, t = $('#top').offsetHeight, on = this.el.childElementCount > 0, s = this.el.getBoundingClientRect(), p = this.pl.childElementCount ? this.pl.getBoundingClientRect() : null, h = $('#hud').getBoundingClientRect(), b = p && p.height ? p.top : h.top; if (this.short) return { l: on ? s.right + 16 : 0, r: W, t, b }; return { l: 0, r: W, t: on ? s.bottom + 4 : t, b }; }
  wide(W, { h = 4.6, y = 0, right = 1.5, yaw = .1, pitch = .05, snap } = {}) { this.wd = [W, { h, y, right, yaw, pitch }]; const F = this.free(), a = Math.max(.5, (F.r - F.l) / Math.max(80, F.b - F.t)), w = cl(h * a, 3.4, 26); if (W && !W.fix) W.span = (w - right + .5) / W.sx; const o = this.view({ at: [-(w / 2 - right), y, 0], w: w * .92, h, yaw, pitch, snap }); this.ww = w; return o; }
  view({ at = [0, 0, 0], w = 8, h = 4, yaw = 0, pitch = 0, fov = .82, snap = false } = {}) {
    this.vw = { at, w, h, yaw, pitch, fov }; const F = this.free(), W = innerWidth, H = innerHeight, fw = Math.max(80, F.r - F.l) / W, fh = Math.max(80, F.b - F.t) / H, f = Math.tan(fov / 2), asp = W / H, d = Math.max(h / 2 / (f * fh * .9), w / 2 / (f * asp * fw * .92));
    const o = { eye: [at[0] + d * Math.sin(yaw) * Math.cos(pitch), at[1] + d * Math.sin(pitch), at[2] + d * Math.cos(yaw) * Math.cos(pitch)], at: at.slice(), fov, off: [(F.l + F.r) / W - 1, 1 - (F.t + F.b) / H] }; if (snap || !this.seen0) { this.cam.set(o); this.seen0 = true; } else this.cam.go(o); return o;
  }
  paint(p, css) { if (!css) { this.pal2 = p; this.wallTo = hex(p.wall); this.wall = hex(p.wall); } const s = document.body.style; for (const [k, v] of [['--wall', p.wall], ['--ink', p.ink], ['--soft', p.soft], ['--a', p.a], ['--on', p.on]]) s.setProperty(k, v); $('meta[name=theme-color]').content = p.wall; }
  say(html) { const a = document.activeElement, had = a !== this.el && this.el.contains(a); this.el.className = ''; this.el.innerHTML = html.replace(/([가-힣])([♭♯])/g, '$1\u2060\u200A\u2060$2').replace(/([♭♯](?:<\/b>)?)(?=[가-힣])/g, '$1\u2060'); this.el.scrollTop = 0; this.show(); if (had) this.el.focus({ preventScroll: true }); this.relay(); return this.el; }
  show() { this.el.classList.remove('in'); void this.el.offsetWidth; this.el.classList.add('in'); }
  play(html = '') { const p = this.pl, had = p.contains(document.activeElement); p.innerHTML = html; if (had) this.el.focus({ preventScroll: true }); this.relay(); return p; }
  tell(t) { if (!t) return; (this.sq = this.sq || []).push(String(t)); const l = $('#live'); l.textContent = ''; clearTimeout(this.tm); this.tm = setTimeout(() => { l.textContent = this.sq.splice(0).join(' '); }, 60); }
  where(t = '', live = true) { const w = $('#where'), l = live ? 'polite' : 'off'; if (w.getAttribute('aria-live') !== l) w.setAttribute('aria-live', l); if (this.wt !== t) { w.textContent = this.wt = t; if (this.port && $('#hud').offsetHeight !== this.hh) this.relay(); } }
  btn(q, label, on = true) { const b = $(q); if (b._l === label && b._n === on) return; b._l = label; b._n = on; const had = document.activeElement === b; if (b.textContent !== (label || '')) this[q] = performance.now(); b.hidden = !label; b.textContent = label || ''; b.disabled = !on; if (had && (!label || !on)) this.el.focus({ preventScroll: true }); }
  main(label, fn, on = true) { this.btn('#btDo', label, on); this.doFn = fn; this.onmain && this.onmain(); }
  skip(label, fn) { this.sk = label ? [label, fn] : null; this.btn('#btSkip', label || ''); }
  prev(label, fn) { this.btn('#btPrev', label || ''); this.prevFn = fn; }
  mark(key, html, { cls = '', at, dx = 0, dy = 0 } = {}) { let m = this.marks.get(key); if (html == null) { if (m) { m.el.remove(); this.marks.delete(key); } return null; } if (!m) { m = { el: document.createElement('span') }; $('#marks').append(m.el); this.marks.set(key, m); this.stir(); } if (m.html !== html) m.el.innerHTML = m.html = html; m.el.className = 'mk ' + cls; if (at) m.at = at; m.dx = dx; m.dy = dy; return m; }
  unmark() { for (const k of [...this.marks.keys()]) this.mark(k, null); }
  later(ms, fn) { const t = setTimeout(() => { this.stir(); fn(); }, ms); this.off.push(() => clearTimeout(t)); return t; }
  on(t, e, f, o) { t.addEventListener(e, f, o); this.off.push(() => t.removeEventListener(e, f, o)); }
  leave() { this.gen = (this.gen || 0) + 1; this.oncut = null; this.keyUp = null; this.off.splice(0).forEach((f) => { try { f(); } catch (e) { console.warn(e); } }); this.tick = null; this.ptr = null; this.keyFn = null; this.S.hush(); this.S.stopTape(.2); this.seq && this.seq.stop(); this.seq = null; this.S.level1(); this.vw = null; this.wd = null; this.fit = null; this.unmark(); this.skip(); this.play(); }
  go() { this.leave(); this.stir(4000); this.where(''); this.main(''); this.step.run(this, this.S); this.onrun && this.onrun(); }
  next() { this.onnext && this.onnext(); }
  ear() { /* '붙들기'에는 채점이 없어요 */ }
  cut() { this.cuts = (this.cuts || 0) + 1; this.S.hush(); this.S.stopTape(.03); this.seq && this.seq.stop(); this.oncut && this.oncut(); }
  quiet() { /* 소리 끄기 단추가 늘 보여요 */ }
  pin() { for (const m of this.marks.values()) { if (!m.at) continue; const w = m.at(), p = w && (w.px ? { x: w.px[0], y: w.px[1] } : this.L.spot(w[0], w[1], w[2])), s = m.el.style; if (!p) { if (m.on !== 0) { s.visibility = 'hidden'; m.on = 0; } continue; } if (m.on !== 1) { s.visibility = ''; m.on = 1; } const t = `translate3d(${(p.x + m.dx).toFixed(1)}px,${(p.y + m.dy).toFixed(1)}px,0) ${w.px ? 'translate(0,-50%)' : 'translate(-50%,-50%)'}`; if (t !== m.tf) s.transform = m.tf = t; } }
  relay() { const s = document.body.style; this.hh = $('#hud').offsetHeight; s.setProperty('--hud', `${this.hh}px`); s.setProperty('--top', `${$('#top').offsetHeight}px`); if (this.wd) { this.wide(this.wd[0], this.wd[1]); this.fit && this.fit(); /* [S2] 돌리거나 창을 바꾸면 공개된 천도 새 너비에 맞춰요 */ } else if (this.vw) this.view(this.vw); this.el.classList.toggle('more', this.el.scrollHeight > this.el.clientHeight + 3); /* 글이 넘칠 때만 밀어 읽게 해요 */ }
}
export { $, $$ };
