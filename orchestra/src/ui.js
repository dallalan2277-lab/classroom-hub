// 화면 도구: 기록 저장, 3D 위 이름표, 유튜브, 파형 그림
import { INST, FAMILY } from './data.js';
import { WAVE, THEME } from './sound.js';

export const $ = (q, r = document) => r.querySelector(q);
export const $$ = (q, r = document) => [...r.querySelectorAll(q)];
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const ko = (id) => INST[id].ko;
export const fam = (id) => INST[id].f;
export const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
// 받침에 맞는 조사: josa('오보에','이/가')
export function josa(w, p) { const [a, b] = p.split('/'), t = w.replace(/\(.*?\)/g, ''), c = t.charCodeAt(t.length - 1), j = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0; return w + (p === '으로/로' ? (j && j !== 8 ? a : b) : j ? a : b); }
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

// ---- 기기에 저장하는 기록
const KEY = 'orchestra-v1';
const blank = () => ({ awake: {}, ear: {}, met: {}, heard: {}, seen: {}, ans: {}, found: {}, first: {}, last: {}, prac: { n: 0, ok: 0, per: {}, mix: {}, lv5: {} }, note: { pick: '', words: [], why: '' }, at: [0, 0], sent: null, sent1: null });
// 망가졌거나 옛 모양인 기록도 열리게: 기본 모양에서 시작해 같은 종류의 값만 옮겨 담아요
const obj = (v, like = {}) => !!v && typeof v === 'object' && Array.isArray(v) === Array.isArray(like), num = (v) => (Number.isFinite(+v) ? +v : 0), known = (o, f = (v) => v) => { const r = {}; for (const k in o) if (INST[k] && o[k] != null) { const v = f(o[k]); if (v != null) r[k] = v; } return r; };
function clean(j) {
  const b = blank(); if (!obj(j)) return b;
  for (const k in j) { const v = j[k], d = b[k]; if (v == null) continue; if (!(k in b) || d === null) { if (!(k in b) || obj(v)) b[k] = v; continue; } if (typeof d !== 'object') { if (typeof v === typeof d) b[k] = v; continue; } if (!obj(v, d)) continue; if (Array.isArray(d)) { b[k] = v; continue; } for (const q in v) if (v[q] != null && (d[q] == null || (typeof d[q] === 'object' ? obj(v[q], d[q]) : typeof v[q] === typeof d[q]))) d[q] = v[q]; }
  for (const k of ['awake', 'met', 'heard']) b[k] = known(b[k]); b.ear = known(b.ear, (e) => (obj(e) ? { ok: num(e.ok), miss: num(e.miss), with: known(obj(e.with) ? e.with : {}, num) } : null));
  const P = b.prac, N = b.note; P.solo = known(obj(P.solo) ? P.solo : {}); P.per = known(P.per, (e) => (obj(e, []) ? [num(e[0]), num(e[1])] : null)); for (const k in P.mix) if (!k.split('>').every((i) => INST[i]) || !/>/.test(k) || !num(P.mix[k])) delete P.mix[k];
  P.lv = Math.max(0, Math.min(9, Math.floor(num(P.lv)))); if (typeof b.ans.color !== 'string') delete b.ans.color; if (!INST[N.pick]) N.pick = ''; N.words = N.words.filter((x) => typeof x === 'string'); b.at = [num(b.at[0]), num(b.at[1])]; return b;
}
export const store = { d: blank(), load() { try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j) this.d = clean(j); } catch (e) { /* 저장을 막은 기기 */ } return this.d; }, save() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) { /* */ } this.on && this.on(); }, wipe() { this.d = blank(); try { localStorage.removeItem(KEY); } catch (e) { /* */ } } };

// ---- 3D 자리를 따라다니는 이름표(버튼)
const PT = /\bpt\b/, sgn = (v) => (v < 0 ? -1 : 1);
export class Labels {
  constructor(root, world) { this.root = root; this.w = world; this.list = []; world.addEventListener('drawn', () => this.sync()); }
  // 다시 그려도 키보드 자리는 같은 이름에 남아요. 그 이름이 사라졌으면 본문으로
  set(list) {
    const a = document.activeElement, k = this.root.contains(a) ? a.dataset.k || '' : null; this.root.textContent = ''; this.n = 0; this.up = false; this.tall = null; this.F = null; this.t0 = performance.now(); clearTimeout(this.tm);
    this.list = list.map((o) => { const b = document.createElement(o.click ? 'button' : 'span'); if (o.click) { b.type = 'button'; b.addEventListener('click', o.click); } b.className = 'lb ' + (o.cls || ''); if (o.f) b.dataset.f = o.f; b.innerHTML = o.html; if (o.key) b.dataset.k = o.key; if (PT.test(o.cls || '')) b.style.visibility = 'hidden'; this.root.append(b); return { ...o, el: b }; });
    this.onset && this.onset(); this.w.dirty = 3; this.sync(); if (this.list.some((o) => PT.test(o.cls || ''))) this.tm = setTimeout(() => { this.w.dirty = 3; }, 2700);
    if (k != null) { const o = k && this.get(k); if (o && o.click) o.el.focus({ preventScroll: true }); if (!o || document.activeElement !== o.el) $('#sheet').focus({ preventScroll: true }); }
  }
  get(k) { return this.list.find((x) => x.key === k); }
  // 글자 크기나 화면이 바뀌면 너비를 다시 재요
  fresh() { this.F = null; this.tall = null; this.list.forEach((o) => { o.bw = o.bh = 0; }); }
  sync() {
    if (!this.list.length) return; this.n++; const pts = [], N = [], W = this.w.w, R = $('#sheet').getBoundingClientRect(), low = R.width > W * .7 && R.top > this.w.h * .28 && $('#sheet').childElementCount ? R.top : 1e6; /* 폰: 글판 위로만 */ for (const o of this.list) { const p = o.at(); if (!p || p.z > 1) { o.el.style.visibility = 'hidden'; continue; } if (PT.test(o.cls || '')) pts.push([o, p]); else N.push({ o, p, hw: (o.bw || (o.bw = o.el.offsetWidth || 80)) / 2, h: o.bh || (o.bh = o.el.offsetHeight || 40), x: p.x, y: p.y }); }
    if (low < 1e6) N.forEach((q) => { if (q.o.dy == null) q.y = Math.min(q.y, low - 12 - q.h); });
    // 나란한 이름끼리 겹치면 서로 조금씩 비켜서요
    N.sort((a, b) => a.x - b.x); for (let k = 0, hit = N.length > 1; k < 24 && hit; k++) { hit = false; for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const a = N[i], b = N[j], d = a.hw + b.hw + 4 - (b.x - a.x); if (d > .5 && Math.abs(a.y - b.y) < (a.h + b.h) * .42) { a.x -= d / 2; b.x += d / 2; hit = true; } } N.forEach((q) => { q.x = Math.max(4 + q.hw, Math.min(W - 4 - q.hw, q.x)); }); }
    for (const { o, p, x, y, hw } of N) { o.el.style.visibility = ''; o.el.style.transform = `translate3d(${Math.max(4 + hw, Math.min(W - 4 - hw, x)).toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,${o.dy == null ? '6px' : o.dy})`; if (o.after) o.after(p); }
    if (pts.length) this.place(pts);
  }
  // 글·위아래 막대가 덮지 않는 칸
  free() { const r = $('#sheet').getBoundingClientRect(), h = $('#hud').getBoundingClientRect(), W = this.w.w, H = this.w.h, top = ($('#top').offsetHeight || 60) + 2, on = r.width > 10 && $('#sheet').childElementCount; return on && r.width > W * .7 ? { l: 6, r: W - 6, t: top, b: r.top - 5 } : { l: on ? r.right + 10 : 6, r: W - 6, t: top, b: Math.min(H, h.top) - 2 }; }
  // 카메라가 다 왔나(3D가 알려 주지 않으면 거리로 어림)
  there() { const w = this.w; if (w.arrived != null) return w.arrived; const v = w.view, g = w.goal; return !v || !g || (Math.abs(v.dist / (g.dist * ((w.drag && w.drag.z) || 1)) - 1) < .04 && v.tgt.distanceTo(g.tgt) < v.dist * .03); }
  // 열어 둔 악기의 화면 테두리
  box() { const w = this.w, c = w.close; if (w.closeBox) return w.closeBox(); if (!c || !c.ready || !c.mn) return null; const X = [], Y = []; for (const x of [c.mn.x, c.mx.x]) for (const y of [c.mn.y, c.mx.y]) for (const z of [c.mn.z, c.mx.z]) { const p = w.hot([x, y, z]); X.push(p.x); Y.push(p.y); } return { l: Math.min(...X), r: Math.max(...X), t: Math.min(...Y), b: Math.max(...Y) }; }
  // 부위 이름: 악기 테두리 바깥에 줄 맞춰 서고, 가는 선이 그 부위의 점까지 가요. 카메라가 다 온 뒤 위에서부터 하나씩 나타나요
  place(pts) {
    const w = this.w, hide = () => pts.forEach(([o]) => { o.el.style.visibility = 'hidden'; }); if (!this.up) { if (this.n < 3 || (!this.there() && performance.now() - this.t0 < 2600)) { hide(); if (this.n < 3) w.dirty = Math.max(w.dirty, 2); return; } }
    if (!this.F || this.n % 20 === 0) this.F = this.free(); const F = this.F, HH = 22, TH = 13, G = 16, xs = pts.map((q) => q[1].x), ys = pts.map((q) => q[1].y), B = this.box() || { l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys) };
    pts.forEach(([o]) => { if (!o.bw) o.bw = o.el.offsetWidth || 80; }); const q0 = (B.b - B.t) / Math.max(1, B.r - B.l), wide = Math.max(...pts.map(([o]) => o.bw)), room = { [-1]: B.l - F.l - G, 1: F.r - B.r - G }, was = this.tall;
    if (was == null || (was && q0 < .8) || (!was && q0 > 1.5)) { this.tall = q0 > 1.15; if (this.tall && Math.max(room[-1], room[1]) < wide && B.t - F.t + F.b - B.b > 96) this.tall = false; else if (!this.tall && B.t - F.t < 44 && F.b - B.b < 44 && Math.min(room[-1], room[1]) > wide) this.tall = true; }
    const T = this.tall, c = T ? (B.l + B.r) / 2 : (B.t + B.b) / 2, span = T ? B.r - B.l : B.b - B.t, of = (p) => (T ? p.x : p.y) - c;
    // 어느 쪽에 설지: 가까운 쪽으로, 한쪽에 몰리면 가운데에 가까운 것부터 옮겨요. 돌려 봐도 반대편으로 확실히 넘어가기 전에는 그대로
    if (was !== T || pts.some(([o]) => !o.sd)) {
      pts.forEach(([o, p]) => { o.sd = sgn(of(p)); }); const can = (s) => (T ? room[s] > 44 : (s < 0 ? B.t - F.t : F.b - B.b) > 10), len = (s) => (T ? 0 : pts.filter((q) => q[0].sd === s).reduce((a, [o]) => a + o.bw + 14, 0));
      for (const s of [-1, 1]) if (!can(s) && can(-s)) pts.forEach(([o]) => { o.sd = -s; });
      if (can(-1) && can(1)) for (let k = 0; k < pts.length; k++) { const L = pts.filter((q) => q[0].sd < 0), R = pts.filter((q) => q[0].sd > 0), h = L.length > R.length ? L : R; if (Math.abs(L.length - R.length) < 2 && len(-1) < F.r - F.l && len(1) < F.r - F.l) break; if (h.length < 2) break; h.sort((a, b) => Math.abs(of(a[1])) - Math.abs(of(b[1])))[0][0].sd *= -1; }
    } else pts.forEach(([o, p]) => { const d = of(p); if (d * o.sd < -span * .3 && (T ? room[-o.sd] > o.bw : true)) o.sd = -o.sd; });
    const ease = w.still || !this.up ? 1 : .2, c0 = (B.l + B.r) / 2; let mv = false; pts.sort((a, b) => a[1].y - b[1].y);
    for (const s of [-1, 1]) {
      const row = s < 0 ? Math.max(F.t + TH, B.t - 12 - TH) : Math.min(F.b - TH, B.b + 12 + TH), by = (p, hw) => (Math.abs(p.y - row) < 28 ? p.x + sgn(c0 - p.x) * (hw + 8) : p.x), R = pts.filter(([o]) => o.sd === s).map(([o, p]) => ({ o, p, hw: o.bw / 2, v: T ? p.y : by(p, o.bw / 2) })).sort((a, b) => (T ? a.v - b.v : a.p.x - b.p.x)); if (!R.length) continue; const lo = (r) => (T ? F.t + TH : F.l + r.hw), hi = (r) => (T ? F.b - TH : F.r - r.hw), gap = (a, b) => (T ? 40 : a.hw + b.hw + 12), two = !T && R.reduce((a, r) => a + r.hw * 2 + 12, 0) > F.r - F.l; if (two) R.forEach((r, i) => { r.t2 = i % 2; });
      for (const g of two ? [0, 1] : [0]) { const Q = two ? R.filter((r) => r.t2 === g) : R; Q.forEach((r) => { r.v = Math.max(lo(r), Math.min(hi(r), r.v)); }); for (let i = 1; i < Q.length; i++) Q[i].v = Math.max(Q[i].v, Q[i - 1].v + gap(Q[i - 1], Q[i])); for (let i = Q.length - 1; i >= 0; i--) { Q[i].v = Math.min(Q[i].v, i < Q.length - 1 ? Q[i + 1].v - gap(Q[i], Q[i + 1]) : hi(Q[i])); } }
      for (const r of R) {
        const { o, p, hw } = r, x1 = T ? (s < 0 ? Math.max(F.l + hw, B.l - G - hw) : Math.min(F.r - hw, B.r + G + hw)) : r.v, y1 = T ? r.v : row + (r.t2 ? s * 34 : 0); if (o.px == null || !this.up) { o.px = x1; o.py = y1; } else { o.px += (x1 - o.px) * ease; o.py += (y1 - o.py) * ease; if (Math.abs(x1 - o.px) + Math.abs(y1 - o.py) > .6) mv = true; }
        const x = o.px, y = o.py, side = !T && Math.abs(p.y - y) < 16, sx = T ? -s * (hw + 2) : side ? sgn(p.x - x) * (hw + 2) : Math.max(-hw + 8, Math.min(hw - 8, p.x - x)), sy = T || side ? 0 : -s * 12, dx = p.x - x - sx, dy = p.y - y - sy, st = o.el.style; st.visibility = ''; st.setProperty('--ox', `${(hw + sx).toFixed(1)}px`); st.setProperty('--oy', `${(HH + sy).toFixed(1)}px`); st.setProperty('--ld', `${Math.hypot(dx, dy).toFixed(1)}px`); st.setProperty('--la', `${Math.atan2(dy, dx).toFixed(4)}rad`); st.setProperty('--ex', `${(hw + sx + dx).toFixed(1)}px`); st.setProperty('--ey', `${(HH + sy + dy).toFixed(1)}px`); st.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`;
      }
    }
    if (mv) w.dirty = Math.max(w.dirty, 1); if (!this.up) { this.up = true; void this.root.offsetWidth; pts.sort((a, b) => a[0].py - b[0].py).forEach(([o], i) => { o.el.style.setProperty('--i', i); o.el.classList.add('in'); }); }
  }
}

// ---- 실제 녹음에서 잰 파형 한 주기 → 선 그림
export function wavePath(id, w, h, n = 2) { const W = WAVE[id] || { h: [1], p: [0] }; let mx = 0; const N = 160, v = []; for (let i = 0; i <= N; i++) { const t = i / N * n; let s = 0; for (let k = 0; k < W.h.length; k++) s += W.h[k] * Math.sin(2 * Math.PI * (k + 1) * t + (W.p[k] || 0)); v.push(s); mx = Math.max(mx, Math.abs(s)); } return v.map((s, i) => `${i ? 'L' : 'M'}${(i / N * w).toFixed(1)} ${(h / 2 - s / mx * h * .46).toFixed(1)}`).join(''); }
export const waveSVG = (id, w = 84, h = 26, n = 2) => `<svg class="wv" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${wavePath(id, w, h, n)}"/></svg>`;
// ---- 멜로디 선: 퍼셀 주제가 오르내리는 모양 + 지금 자리. 누가 어디를 연주했는지 색으로 남아요
export class Contour {
  constructor(cv, sound) { this.cv = cv; this.s = sound; const m = THEME.map((n) => n[2]); this.lo = Math.min(...m); this.hi = Math.max(...m); this.T = THEME[THEME.length - 1][0] + THEME[THEME.length - 1][1]; this.trail = []; this.on = true; const f = () => { if (!this.on || !cv.isConnected) return; requestAnimationFrame(f); this.draw(); }; requestAnimationFrame(f); }
  draw() {
    const cv = this.cv, r = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (!w) return; if (cv.width !== Math.round(w * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); } const g = cv.getContext('2d'), b = this.s.on && this.who ? this.s.beat : -1; const key = b.toFixed(2) + this.who + getComputedStyle(cv).color + w; if (key === this.key) return; this.key = key; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); const ink = getComputedStyle(cv).color; const X = (t) => t / this.T * w, Y = (m) => h - 5 - (m - this.lo) / (this.hi - this.lo) * (h - 10);
    if (b >= 0) { const l = this.trail[this.trail.length - 1]; if (!l || l.who !== this.who || b < l.b) { if (l && b < l.b) this.trail = []; this.trail.push({ who: this.who, a: b, b }); } else l.b = b; }
    g.lineWidth = 3.2; g.lineCap = 'round'; for (const [t, L, m] of THEME) { g.globalAlpha = .26; g.strokeStyle = ink; g.beginPath(); g.moveTo(X(t) + 1.6, Y(m)); g.lineTo(X(t + L) - 2.4, Y(m)); g.stroke(); g.globalAlpha = 1; for (const s of this.trail) { const a = Math.max(t, s.a), e = Math.min(t + L, s.b); if (e > a) { g.strokeStyle = this.color(s.who); g.beginPath(); g.moveTo(X(a) + 1.6, Y(m)); g.lineTo(Math.max(X(a) + 1.7, X(e) - 2.4), Y(m)); g.stroke(); } } }
    if (b >= 0) { const n = THEME.find((q) => b >= q[0] && b < q[0] + q[1]); if (n) { g.fillStyle = this.color(this.who); g.beginPath(); g.arc(X(b), Y(n[2]), 5.5, 0, 7); g.fill(); } }
  }
  color(id) { return getComputedStyle(document.documentElement).getPropertyValue(`--${fam(id)}-${document.body.dataset.house === 'dark' ? 'd' : 'l'}`).trim() || '#888'; }
}

// ---- 유튜브: 보이는 플레이어, 정한 끝에서 멈춤, 지금 시간을 알려 줌
export class Tube {
  // cover: 켜기 전에 보여 줄 무대 사진. 아이폰·아이패드는 바깥 단추로 소리를 켤 수 없어서 처음부터 유튜브 화면을 둬요(한 번만 눌러도 켜지게)
  constructor(box, o, onTime, onState) {
    this.o = o; this.box = box; this.end = o.end || 0; this.onTime = onTime; this.onState = onState; this.t = o.start || 0; const ios = /iP(ad|hone|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1);
    if (o.cover && !ios) { box.innerHTML = `<button type="button" class="cov" style="background-image:url(${o.cover})"><span>연주 켜기</span></button>`; $('.cov', box).onclick = () => { this.open(this.t, true); this.f.focus({ preventScroll: true }); }; } else this.open(this.t);
  }
  open(start, play) {
    this.hold = 0;
    const { id, title = '연주 영상' } = this.o, end = this.end, onState = this.onState, box = this.box, o = encodeURIComponent(location.origin); box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?enablejsapi=1${play ? '&autoplay=1' : ''}&playsinline=1&rel=0&cc_load_policy=0&start=${Math.floor(start)}${end ? `&end=${Math.ceil(end) + 1}` : ''}&origin=${o}" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; this.f = $('iframe', box);
    this.h = (e) => { if (!this.f || e.source !== this.f.contentWindow) return; let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; } if (!d || typeof d !== 'object') return; const i = d.info; if (d.event === 'onReady') { this.ready = true; if (this.m) this.mute(true); } if (i && typeof i === 'object') { if (typeof i.playerState === 'number' && i.playerState !== this.st) { this.st = i.playerState; if (this.st === 1 && performance.now() < (this.hold || 0)) { this.hold = 0; this.cmd('pauseVideo'); } onState && onState(this.st); } if (typeof i.currentTime === 'number') { this.t = i.currentTime; this.at = performance.now(); if (this.end && this.t >= this.end && this.t < this.end + 2 && this.st === 1) this.cmd('pauseVideo'); /* 되감아 다시 봐도 또 멈춰요. 일부러 2초 넘게 지나간 뒤는 그대로 둬요 */ this.onTime && this.onTime(this.t, this.st); } } };
    addEventListener('message', this.h); this.f.addEventListener('load', () => { let n = 0; clearInterval(this.k); this.k = setInterval(() => { this.post({ event: 'listening', id: 1, channel: 'widget' }); if (++n > 8 || this.ready) clearInterval(this.k); }, 300); });
  }
  post(o) { try { this.f.contentWindow.postMessage(JSON.stringify(o), '*'); } catch (e) { /* */ } }
  cmd(f, ...a) { this.post({ event: 'command', func: f, args: a }); }
  seek(t, end) { this.end = end || 0; this.hold = 0; if (!this.f) { this.t = t; if (this.box) this.open(t, true); return; } this.cmd('seekTo', t, true); this.cmd('playVideo'); }
  pause() { if (this.f && !this.ready) this.hold = performance.now() + 8000; this.cmd('pauseVideo'); } // 아직 준비 전이면 늦게 켜질 때 멈춰요
  mute(m) { this.m = !!m; this.cmd(m ? 'mute' : 'unMute'); }
  kill() { clearInterval(this.k); if (this.h) removeEventListener('message', this.h); if (this.f) this.f.remove(); this.f = this.box = null; }
}
export const famName = (f) => FAMILY[f].name;
