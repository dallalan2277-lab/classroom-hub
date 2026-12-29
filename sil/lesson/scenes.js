// baroque/src/scenes.js을 옮겨 왔어요(커밋 4c05e02의 것). [S3] 표시가 붙은 곳만 달라요.
// 실 조각 다섯 가지: 휘장(두 끝이 흐르는 천)·겹(되돌아오는 폭으로 감은 천)·가닥(네 성부)·밧줄(혼자와 모두)·오선(실이 내려앉은 악보)
// 모든 모양은 음에서 계산해요. 색은 귀로 판단한 다음(show=1)에만 들어와요.
import { Batch, Cloth, FX, mix, al } from './loom.js';
import { cl, ez, still } from './ui.js';

// 저음에서 잰 간격이 얼마나 팽팽한가(0 편안 ~ 1 팽팽). 저음 위 4도는 이 시대에 불협화로 다뤘지만 여기서는 가볍게
const TENSE = [0, 1, .8, .05, 0, .34, .95, 0, .12, .06, .62, 1];
export const tense = (lo, hi) => TENSE[(((Math.round(hi) - Math.round(lo)) % 12) + 12) % 12];
// 두 멜로디가 같은 순간에 부딪히나: 2도·7도·증4도
const HIT = new Set([1, 2, 6, 10, 11]);
export const clash = (a, b) => a != null && b != null && HIT.has(Math.abs(Math.round(a) - Math.round(b)) % 12);

// 음 목록 [[시작, 길이, 높이]…] → 박마다의 높이. glide 박 동안 다음 음으로 미끄러지고, 머무는 동안은 실처럼 아주 조금 처져요(반음의 절반보다 작게, 16분음표처럼 짧은 음은 처지지 않게). raw면 계단 그대로
const SAG = .4;
export function line(N, glide = .28, hold = .02) {
  let i = 0; return (b, raw) => {
    if (!N.length || b < N[0][0] - 1e-6) return null; if (i >= N.length || N[i][0] > b) i = 0; while (i + 1 < N.length && N[i + 1][0] <= b + 1e-6) i++;
    const n = N[i], x = N[i + 1], e = n[0] + n[1]; if (raw) return b < e - 1e-6 ? n[2] : null; const on = x && x[0] - e < hold, g = on ? Math.min(glide, n[1] * .6) : 0, z = on ? x[0] - g : e, u = cl((b - n[0]) / Math.max(.01, z - n[0])), low = n[2] - SAG * cl((n[1] - .3) / .7) * 4 * u * (1 - u);
    if (on) { const t = b - z; return t <= 0 ? low : n[2] + (x[2] - n[2]) * ez(cl(t / g)); } return b <= e + .001 ? low : null;
  };
}
const shade = (L, c, web, rails, wall, k = 1, cloth = null, ka = 1) => { if (FX.bare) return; for (const [w, a] of L.lite ? [[5, .13]] : [[8, .085], [3.4, .1]]) for (const b of web) { L.shadow({ z: wall, w, c, a: a * k }); L.draw(b); } if (cloth) { L.shadow({ z: wall, w: 1, c, a: ka }); L.draw(cloth); } L.shadow({ z: wall, w: 2, c, a: .34 * k }); for (const b of rails) L.draw(b, 0); L.shadow(null); };
const buzz = (B, i, amp, hz, T) => { if (i < 0) return; const p = 6.2832 / hz; B.pluck(i, still ? amp * .33 : amp, hz, T - (T % p)); };
// 천 짜기: 세로 실은 화면에서 5픽셀 넘게 떨어뜨려 한 올씩 보이게 하고, 그 뒤에 고른 바탕을 깔아요(실이 화소와 맞물려 물결무늬가 생기지 않게).
// cell: 표본 하나의 화면 너비(CSS 픽셀). skip(i): i번째 표본에 세울 실의 진하기(0이면 안 세움)
const loomGap = (cell) => { const n = Math.max(0, Math.ceil(Math.log2(5 / Math.max(.02, cell)))), big = 2 ** n, half = n ? big / 2 : 1, f = n ? cl((half * cell - 4.3) / .7) : 1; return (i) => (i % big === 0 ? 1 : i % half === 0 ? f : 0); };
// 모양을 정하는 값이 그대로면 실을 다시 짜지 않아요(멈춰 있는 화면에서 기기를 쉬게)
const same = (o, ...k) => { const s = k.join('|'); if (o.key === s) return true; o.key = s; return false; };

// ---- 휘장: 지금은 오른쪽 끝, 지나간 것은 왼쪽으로 흘러가요
// veil: 베이스를 감춰요(귀로 먼저). reveal(): 들은 차례대로 물이 번지며 베이스가 드러나요. pre: 잡기 전에도 왼쪽 벽 끝에서 온 실이 걸려 있어요. loop: 손으로 잡는 고리
export class Weave {
  constructor(o) { Object.assign(this, { y0: 61, ky: .105, sx: 1.05, span: 8, ds: 1 / 56, wave: .7, z0: -.35, wT: .058, wB: .066, wW: .0085, wall: -2.4, show: 0, showTo: 0, soft: 11, fade: 2.2, T: 0, run: false, lo: null, hi: null, fog: [60, .02], hum: 0, loop: null, held: false, lr: .36 }, o); this.web = new Batch(2400, 6); this.cloth = new Cloth(5200); this.ppu = 100; this.n = 0; this.rail = new Batch(6400, 1, 1); this.end = new Batch(4, 24); this.ring = new Batch(80, 1, 1); this.seam = new Batch(16, 8); if (FX.lite && this.ds * this.sx < .03) this.ds *= 2; this.clear(); }
  clear() { this.H = []; this.cl0 = this.ch0 = null; this.fell = 0; this.acc = 0; this.key = ''; return this; }
  Y(p) { return (p - this.y0) * this.ky; }
  pitch(y) { return y / this.ky + this.y0; }
  zl(t, p) { return this.wave * Math.sin(t * .85 + .4) + (p - 52) * .045 * Math.min(1, this.wave * 3); }
  zh(t) { return this.z0 - .22 * Math.cos(t * .5); }
  put(t, lo, hi, mids, ten) { this.H.push({ i: this.n++, t, lo, hi, mids, ten: ten != null ? ten : lo != null && hi != null ? tense(lo, hi) : 0 }); while (this.H.length && this.H[0].t < t - this.span) this.H.shift(); }
  // 손으로 짜기: lo·hi를 목표로 부드럽게 따라가며 천을 뽑아요
  flow(dt) { if (this.lo != null) this.cl0 = this.cl0 == null ? this.lo : this.cl0 + (this.lo - this.cl0) * (1 - Math.exp(-dt * this.soft)); else this.cl0 = null; if (this.hi != null) this.ch0 = this.ch0 == null ? this.hi : this.ch0 + (this.hi - this.ch0) * (1 - Math.exp(-dt * this.soft)); else this.ch0 = null; if (!this.run) return; this.acc += dt; while (this.acc >= this.ds) { this.acc -= this.ds; this.T += this.ds; const k = this.lo != null && this.hi != null ? tense(this.lo, this.hi) : 0; this.tn = this.tn == null ? k : this.tn + (k - this.tn) * .16; this.put(this.T, this.cl0, this.ch0, null, this.tn); } }
  // 악보나 녹음을 따라가기: f(t)→[lo, hi, [가운데 성부], 팽팽함]
  to(t, f) { if (t < this.T - .05 || t > this.T + 3) { this.clear(); this.T = Math.max(0, t - this.span); } const s = this.ds; while (this.T + s <= t) { this.T += s; const v = f(this.T); this.put(this.T, v[0], v[1], v[2], v[3]); } this.off = t - this.T; }
  // 음과 시간(초)을 주면 그만큼 한 번에 짜요: [[베이스, 초]…]
  knit(L, hi = this.hi) { this.hi = hi; const r = this.run; this.run = true; for (const [lo, sec] of L) { this.lo = lo; for (let i = Math.round(sec / this.ds); i > 0; i--) this.flow(this.ds + 1e-9); } this.run = r; return this; }
  drop() { this.fell = .0001; }
  // 공개: sec초 동안 처음 들은 자리부터 지금까지 물이 번져요. at(t): 그 자리에 물이 닿는 때(초)
  reveal(sec = 2.8) { const a = this.H.find((h) => h.lo != null) || this.H[0]; this.d0 = a ? a.t : 0; this.dv = (this.T - this.d0 + .8) / sec; this.dye = 0; this.veil = false; this.show = this.showTo = 1; this.key = ''; return (t) => (t - this.d0 + .5) / this.dv; }
  frame(dt, T) { this.now = T; this.show += (this.showTo - this.show) * (1 - Math.exp(-dt * 3.2)); if (this.dye != null) { this.dye += dt * this.dv; if (this.dye > this.T - this.d0 + 1.2) this.dye = null; } if (this.fell) { this.fell += dt; if (this.fell > 1.3) this.clear(); } this.lr += ((this.lrTo != null ? this.lrTo /* [S3] 고리를 조여 숨길 때 */ : this.held ? .13 : .36) - this.lr) * (1 - Math.exp(-dt * 11)); }
  build() {
    const C = this.col, H = this.H, T = this.T + (this.off || 0), n = H.length, F = this.fell, V = this.veil; if (this.loose || !same(this, n, T, this.ppu, this.show.toFixed(3), F, this.sx, this.span, this.ky, this.dye, V, this.wave, this.y0, this.fade, this.pre, this.wall)) {
      const W = this.web.clear(), K = this.cloth.clear(), R = this.rail.clear(), Q = this.seam.clear(), up = loomGap(this.ds * this.sx * this.ppu), kn = this.flat ? 8 : 1, tw = Math.max(this.wW, 1.3 / this.ppu / Math.min(this.dpr || 1, 1.4)); let pb, pt, pm = [], pc = null;
      const dull = al(C.dull || mix(C.top, C.wall, .45), 1), gone = (h) => (F ? ez(cl((F - (T - h.t) * .07) / .85)) : 0);
      for (let i = 0; i < n; i++) {
        const h = H[i], x = (h.t - T) * this.sx, g = ez(cl((h.t - (T - this.span)) / this.fade)), f = F ? gone(h) : 0; if (g < .01) continue; const sh = this.dye == null ? this.show : ez(cl((this.dye - (h.t - this.d0)) / .8)), lv = V ? 0 : this.dye == null ? 1 : sh;
        const lo = h.lo == null || !lv ? null : [x, this.Y(this.fold && h.hi != null ? h.lo + (h.hi - h.lo) * this.fold : h.lo), this.zl(h.t, h.lo) * (1 - (this.fold || 0)) + this.zh(h.t) * (this.fold || 0)]; /* [S3] fold: 나갈 때 베이스가 내 실로 감겨 올라와요 */ let hi = h.hi == null ? null : [x * 1.02, this.Y(h.hi), this.zh(h.t)]; if (hi && f) { const y = (lo ? lo[1] : -1.2) - .12; hi = [hi[0], hi[1] + (y - hi[1]) * f, hi[2] + ((lo ? lo[2] : 0) + .25 - hi[2]) * f]; }
        if (!(lo && hi)) pc = null; else { const k = h.ten * sh, c = mix(mix(C.bass, C.top, .35), C.hot, h.ten), a1 = al(mix(dull, c, sh), Math.min(1, .5 + .6 * k) * g * lv), a2 = al(mix(dull, mix(C.top, C.hot, h.ten * .7), sh), Math.min(1, .56 + .4 * k) * g * lv); const pts = [hi]; if (h.mids && !f) h.mids.forEach((q, j) => { if (q != null) { const u = (j + 1) / (h.mids.length + 1); pts.push([x * (1.02 - .02 * u), this.Y(q), lo[2] * u + hi[2] * (1 - u) + .2 * Math.sin(h.t * 1.3 + j * 2.1)]); } }); pts.push(lo); const on = up(h.i), bg = (.2 + .52 * k) * (this.web0 || 1); for (let j = 0; j + 1 < pts.length; j++) { const u = j / (pts.length - 1), v = (j + 1) / (pts.length - 1), A = pts[j + 1], B = pts[j], p = mix(a2, a1, v), q = mix(a2, a1, u); if (pc && pc.length === pts.length && (h.i % kn === 0 || i === n - 1)) K.put(pc[j + 1], pc[j], A, B, al(p, bg * g * lv), al(q, bg * g * lv)); if (on > .02) W.add(A[0], A[1], A[2], B[0], B[1], B[2], tw * (1 + .5 * k), al(p, p[3] * on * (this.webA || 1)), al(q, q[3] * on * (this.webA || 1)), f * .22); } if (!pc || pc.length !== pts.length || h.i % kn === 0) pc = pts; }
        const q = h.mids || []; q.forEach((p, j) => { if (p == null) { pm[j] = null; return; } const u = (j + 1) / (q.length + 1), P = [x * (1.02 - .02 * u), this.Y(p), (lo ? lo[2] : 0) * u + (hi ? hi[2] : 0) * (1 - u) + .2 * Math.sin(h.t * 1.3 + j * 2.1)]; if (pm[j]) R.add(...pm[j], ...P, this.wT * .5, al(C.mid || C.top, .85 * g)); pm[j] = P; }); if (!q.length) pm = [];
        if (lo && pb) R.add(...pb, ...lo, this.wB, al(C.bass, g * lv)); if (hi && pt) { const on = this.grip && this.grip(h.t); /* [S3] 내가 붙든 자리는 도톰하게 */ R.add(...pt, ...hi, this.wT * (on ? 2 : 1), al(on ? C.bass : C.top, g)); } pb = lo; pt = hi;
      }
      // 왼쪽 벽 너머에서 온 실
      if (this.pre && !F && this.hi != null) { const a = H.find((h) => h.hi != null), x = a ? (a.t - T) * this.sx * 1.02 : 0; if (x > -20) R.add(-24, this.Y(this.hi), -.9, x, this.Y(a ? a.hi : this.ch0 == null ? this.hi : this.ch0), this.zh(a ? a.t : T), this.wT, al(C.top, 1)); }
      if (this.seams) for (const t of this.seams) { const x = (t - T) * this.sx; Q.add(x, 2.6, .5, x, -3.1, .5, .02, al(C.top, .75)); }
      this.pb = pb; this.pt = pt;
    }
    const E = this.end.clear(), O = this.ring.clear(); this.loP = this.pb || (this.cl0 != null && !V ? [0, this.Y(this.cl0), this.zl(T, this.cl0)] : null); this.hiP = this.pt || (this.ch0 != null ? [0, this.Y(this.ch0), this.zh(T)] : this.hi != null && this.pre ? [0, this.Y(this.hi), this.zh(T)] : null);
    if (V && this.hiP && !F) { const i = E.add(...this.hiP, .1, -9, .5, .05, al(C.top, 1), al(C.top, .9)); buzz(E, i, .006 + .22 * this.hum, 34, this.now); }
    else if (this.loP && this.hiP && !F && this.live !== false) { const k = n ? H[n - 1].ten : 0, c = al(mix(C.live || C.top, C.hot, k * this.show), 1), i = E.add(...this.loP, ...this.hiP, .06, c); buzz(E, i, (.012 + .17 * k * k) * this.show, 30 + 34 * k, this.now); }
    // 손으로 잡는 고리: 같은 실로 묶은 매듭. 잡으면 조여요
    const o = this.loop && !F ? (this.loop === 'lo' ? this.loP : this.hiP) : null; if (o && this.slack) { // 여는 화면: 벽 양쪽 끝에 묶인 실이 느슨하게 늘어져 생긴 고리
      const q = this.lr / .36, L = .52, r = .35 * q, D = this.slack * (.35 + .65 * q) * (1 + (this.held || still ? 0 : .03 * Math.sin(this.now * 2.1))), c = al(C.top, 1); let p = null; for (let i = 0; i <= 40; i++) { const u = i / 40, a = u * 6.2832, w = [o[0] + L * u + r * Math.sin(a), o[1] - D * (1 - Math.cos(a)) / 2, o[2] + .06 * Math.sin(a)]; if (p) O.add(...p, ...w, this.wT, c); p = w; } O.add(...p, 40, this.tieY, 0, this.wT, c); if (this.loP) O.add(...this.loP, 40, this.loP[1], 0, this.wB, al(C.bass, 1)); this.loC = [o[0] + L / 2, o[1] - D, o[2]];
    } else if (o) { const r = this.lr * (1 + (this.held || still ? 0 : .06 * Math.sin(this.now * 3.4))), c = al(this.loop === 'lo' ? C.bass : C.top, 1); let p = null; for (let i = 0; i <= 30; i++) { const a = Math.PI + i / 30 * 6.2832, q = [o[0] + r + r * Math.cos(a), o[1] + r * Math.sin(a), o[2] + .05 + .05 * Math.sin(a * 2)]; if (p) O.add(...p, ...q, .066, c); p = q; } this.loC = [o[0] + r, o[1], o[2]]; }
    return this;
  }
  draw(L) { this.ppu = L.ppu; this.dpr = L.st.d; this.flat = !L.gl; this.build(); L.twist(this.sx * (this.T + (this.off || 0))); shade(L, this.col.shade, [], [this.rail, this.ring], this.wall, 1, this.cloth, .95); L.draw(this.seam); L.matte(true); L.draw(this.cloth); L.matte(false); L.draw(this.web); L.draw(this.rail); L.draw(this.end); L.draw(this.ring); }
}
// ---- 뽑아 올리기: 베이스에서 실을 뽑아 올려 화음을 걸어요. 지나온 음마다 매듭이 하나씩 생겨서, 매듭의 수가 곧 '베이스부터 세어 몇 번째'예요.
// 오른쪽(x 0부터 end까지)은 지금 만지는 자리, 왼쪽은 노래와 함께 흘러간 천. 세는 활동이라 높이를 반음이 아니라 음이름 자리로 고르게 나눠요(올림·내림은 자리에서 조금만 비켜요)
const SOL = [0, .6, 1, 2, 2.2, 3, 3.6, 4, 4.92, 5.05, 5.95, 6.13], LET = [0, 0, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6], SCALE = [55, 57, 58, 60, 62, 63, 65], wrap = (x, n) => ((x % n) + n) % n;
export const slot = (m) => 7 * Math.floor((m - 55) / 12) + LET[wrap(m - 55, 12)]; // 음이름 차례(솔 0, 라 1, 시♭ 2 …)
export const seat = (m) => { const a = Math.floor(m), f = m - a, s = (x) => 7 * Math.floor((x - 55) / 12) + SOL[wrap(x - 55, 12)]; return f ? s(a) + (s(a + 1) - s(a)) * f : s(a); };
// 베이스 b부터 사단조의 음을 차례로 세어 n번째 음. up3: 3번째 음을 조금 높이는 ♯ 표시
export const nth = (b, n, up3) => { const s = slot(b) + n - 1; if ((n - 1) % 7 === 0) return b + 12 * ((n - 1) / 7); return 12 * Math.floor(s / 7) + SCALE[wrap(s, 7)] + (up3 && n === 3 ? 1 : 0); };
export class Reach {
  constructor(o) {
    Object.assign(this, { kh: .42, khTo: .42, sx: .5, sxTo: .5, span: 16, ds: 1 / 24, X: [.7, 2.15], end: 3.05, T: 0, H: [], b: 55, up3: false, wall: -2.4, fog: [60, .02], tau: 0, sing: false, lv: 0, top: 3.5, topY: null, sag: .4, hush: 0, pf: null, lines: null, hits: [], E: 0, thin: false, song: null, fade: 1.4 }, o);
    if (FX.lite) this.ds *= 2; this.s = [0, 1].map(() => ({ on: false, c: 1, f: 1, held: false, ok: false, m: null, y: null, r: .3, g: 0, lit: 0, at: -9, ghost: 0, pj: 0, pt: -9, wave: -9 })); this.guide = null; this.bt = -9;
    this.rail = new Batch(6000, 1, 1); this.web = new Batch(3600, 6); this.cloth = new Cloth(3600); this.now0 = new Batch(420, 1, 1); this.str = new Batch(8, 40); this.vert = new Batch(400, 18); this.tip = new Batch(400, 1, 1); this.dot = new Batch(60, 1, 1); this.ring = new Batch(160, 1, 1); this.air = new Batch(2, 72); this.hs = 0; this.ppu = 100; this.now = 0;
  }
  Y(p) { return seat(p) * this.kh; }
  // 베이스에서 n번째 음의 높이(n이 두 자리 사이면 그 사이)
  yn(n) { const a = Math.floor(n), f = n - a, y = (i) => (i <= 1 ? this.by : this.Y(nth(this.b, i, this.up3))); return f ? y(a) + (y(a + 1) - y(a)) * f : y(a); }
  count(k) { const s = this.s[k]; return s.m == null ? 1 : slot(s.m) - slot(this.b) + 1; }
  // 손에 끌려 올라오는 자리: 자리마다 살짝 걸리는 느낌
  pull(k, n, a = Math.round(n)) { const s = this.s[k], f = n - a; s.f = a + Math.sign(f) * 1.5 * f * f; s.c = a; }
  hook(k, n) { const s = this.s[k]; s.held = false; s.c = s.f = n; s.m = n > 1 ? nth(this.b, n, this.up3) : null; }
  hit(m, v = .6) { this.hits.push([this.T, m, this.now, this.b]); if (this.hits.length > 420) this.hits.shift(); this.E = Math.min(1.25, this.E + .42 * v / .6); if (this.lines) for (const l of this.lines) if (l.m === m) l.at = this.now; }
  // 연주할 때 걸리는 실: 이웃한 화음끼리 가장 가까운 자리로 미끄러져요
  set(L) { const o = this.lines || []; this.lines = L.map((m, i) => { const q = o[Math.min(i, o.length - 1)]; return { m, y: q ? q.y : this.Y(m), at: -9, a: o[i] ? o[i].a : 0 }; }); }
  start(t) { this.H = []; this.T = t; this.hits = []; this.key = ''; }
  // 흘러간 자리: 지금 걸린 높이 그대로 천에 남겨요
  sample() { const L = this.lines ? this.lines.map((l) => [l.y, l.a]) : this.s.filter((s) => s.m != null && s.ok).map((s) => [s.y, 1]).sort((a, b) => a[0] - b[0]); return { t: this.T, b: this.by, v: L, e: this.lines ? this.E : .55, so: this.song ? this.song(this.T) : null }; }
  // t박까지만 남기고 되돌아가요(이어서 연주하기)
  back(t) { this.H = this.H.filter((h) => h.t <= t); this.hits = this.hits.filter((h) => h[0] <= t); this.T = t; this.off = 0; this.key = ''; }
  to(t) { if (t < this.T - .05) this.start(t); while (this.T + this.ds <= t) { this.T += this.ds; this.H.push(this.sample()); } this.off = t - this.T; }
  frame(dt, T) {
    this.now = T; const q = (k) => 1 - Math.exp(-dt * k), y = this.Y(this.b); this.by = this.by == null || still ? y : this.by + (y - this.by) * q(7); this.kh += (this.khTo - this.kh) * q(3.4); if (Math.abs(this.khTo - this.kh) < 5e-4) this.kh = this.khTo; this.sx += (this.sxTo - this.sx) * q(3.4); if (Math.abs(this.sxTo - this.sx) < 5e-4) this.sx = this.sxTo;
    this.hs += (this.hush - this.hs) * q(4); this.tau += ((this.sing ? 1 : 0) - this.tau) * q(this.sing ? 7 : 2.2); this.E *= Math.exp(-dt * .85); const ty = this.by + this.top; this.topY = this.topY == null ? ty : this.topY + (ty - this.topY) * q(4);
    for (const s of this.s) { const w = s.held ? this.yn(s.f) : s.m != null ? this.Y(s.m) : this.by; s.y = s.y == null || still ? w : s.y + (w - s.y) * q(s.held ? 26 : 12); s.r += ((s.held ? .25 : s.ok ? .22 : .29) - s.r) * q(11); s.g += ((s.ok || (s.g > .02 && s.m != null) ? 1 : 0) - s.g) * q(4); }
    if (this.lines) for (const l of this.lines) { l.y += (this.Y(l.m) - l.y) * q(12); l.a += (1 - l.a) * q(5); }
  }
  z(x) { return .32 * Math.sin(x * .9) * cl(-x / 2); }
  // 흘러간 천: 음이 바뀌지 않으면 다시 짜지 않아요
  past() {
    const H = this.H, T = this.T + (this.off || 0), C = this.col; if (same(this, H.length, T, this.ppu, this.sx, this.kh, this.span, this.thin, this.bare)) return; const W = this.web.clear(), K = this.cloth.clear(), R = this.rail.clear(), up = loomGap(this.ds * this.sx * this.ppu), kn = this.flat ? 6 : 1, sk = FX.lite ? 2 ** cl(Math.ceil(Math.log2(5 / Math.max(.02, this.ds * this.sx * this.ppu))), 0, 2) : 1, tw = Math.max(.0085, 1.3 / this.ppu / Math.min(this.dpr || 1, 1.4)); let o = null, c0 = null;
    H.forEach((h, i) => { if (sk > 1 && i % sk && i < H.length - 1) return;
      const x = (h.t - T) * this.sx, g = ez(cl((h.t - (T - this.span)) / this.fade)); if (g < .01) { o = c0 = null; return; } const z = this.z(x), lo = [x, h.b, z], V = (this.bare ? [] : h.v).map(([y, a], j) => [x, y, z - .12 * (j + 1), a]), P = [lo, ...V], w = this.thin ? .7 : 1;
      if (V.length) { const e = cl(.16 + .5 * h.e, 0, .72), n = V.length; for (let j = 0; j < n; j++) { const A = P[j], B = P[j + 1], ca = mix(C.bass, C.top, .25 + .6 * j / n), cb = mix(C.bass, C.top, .25 + .6 * (j + 1) / n), a = V[j][3] * g; if (c0 && c0.length === P.length && (i % kn === 0 || i === H.length - 1)) K.put(c0[j], c0[j + 1], A, B, al(ca, e * a), al(cb, e * a)); const on = up(i); if (on > .02) W.add(A[0], A[1], A[2], B[0], B[1], B[2], tw, al(ca, on * a * cl(.3 + h.e)), al(cb, on * a * cl(.3 + h.e))); } if (!c0 || c0.length !== P.length || i % kn === 0) c0 = P; } else c0 = null;
      if (o) { R.add(...o.lo, ...lo, .07 * w, al(C.bass, g)); V.forEach((q, j) => { const p = o.V[j]; if (p && Math.abs(p[1] - q[1]) < 1.2 * this.kh) R.add(p[0], p[1], p[2], q[0], q[1], q[2], .05 * w, al(C.top, g * q[3] * (this.lines || this.thin ? .5 + .5 * cl(h.e) : 1))); }); if (h.so != null && o.so != null) R.add(o.x, o.so * this.kh, -.5, x, h.so * this.kh, -.5, .06 * w, al(C.live || C.top, g * (this.thin ? .62 : 1))); } o = { lo, V, x, so: h.so };
    });
  }
  draw(L) {
    this.ppu = L.ppu; this.dpr = L.st.d; this.flat = !L.gl; this.past(); const C = this.col, T = this.now, N = this.now0.clear(), S = this.str.clear(), D = this.dot.clear(), O = this.ring.clear(), Q = this.air.clear(), V = this.vert.clear(), I = this.tip.clear(), t0 = this.T + (this.off || 0);
    // 지금 울리는 베이스: 실을 당기면 그 자리가 조금 딸려 올라와요
    let p = null; const h0 = this.H[0], xh = h0 ? (h0.t - t0) * this.sx : 0; if (h0 && xh > -13) N.add(-14, h0.b, this.z(-14), xh, h0.b, this.z(xh), .075, al(C.bass, 1)); const x0 = h0 ? 0 : -14; for (let i = 0; i <= 44; i++) { const x = i ? this.end * (i - 1) / 43 : x0; let y = this.by; this.s.forEach((s, k) => { if (s.on && s.held && s.f > 1) y += .1 * Math.exp(-(((x - this.X[k]) / .24) ** 2)); }); if (p) N.add(...p, x, y, 0, .075, al(C.bass, 1)); p = [x, y, 0]; }
    // 베이스나 실이 새 자리로 옮겨 간 만큼 흘러간 천과 이어요
    const hz = this.H[this.H.length - 1]; if (hz && !this.lines) { if (Math.abs(hz.b - this.by) > .01) N.add(0, hz.b, 0, 0, this.by, 0, .07, al(C.bass, 1)); const up = this.s.filter((s) => s.on && s.m != null && s.g > .9).sort((a, b) => a.y - b.y); if (up.length === hz.v.length) up.forEach((s, j) => { if (Math.abs(s.y - hz.v[j][0]) > .01) N.add(0, hz.v[j][0], -.12 * (j + 1), 0, s.y, -.12, .05, al(C.top, 1)); }); }
    // 지나온 자리에서 다시 세어 보기
    if (this.pf) for (const f of this.pf) if (f.n) { const x = (f.t - t0) * this.sx, z = this.z(x) + .16; if (f.n > 1) S.add(x, this.Y(f.b), z, x, this.Y(nth(f.b, f.n)), z, .055, al(C.bass, 1), al(C.top, 1)); for (let j = 1; j <= f.n; j++) { const y = this.Y(nth(f.b, j)); D.add(x - .001, y, z + .02, x + .001, y, z + .02, .31, al(j > 1 ? C.top : C.bass, 1)); } }
    this.s.forEach((s, k) => {
      if (!s.on) return; const x = this.X[k], beat = this.hint === k && !still ? Math.max(0, Math.sin(T * 2.2)) ** 3 : 0, hop = s.m == null ? .46 * beat : 0, big = (j) => .33 * (1 + (s.pj === j ? .42 * Math.exp(-(T - s.pt) * 4.5) : 0) + (still ? 0 : .42 * Math.exp(-(((T - s.wave - .15 - j * .2) / .11) ** 2)))), y = s.y + hop, r = s.r * (1 + (s.ok || s.held || still ? 0 : .07 * Math.sin(T * 3.4)) + (s.m == null ? 0 : .3 * beat)), n = s.held ? s.c : this.count(k), lit = al(C.top, 1);
      if (y - this.by > .05) { const age = T - s.at, i = S.add(x, this.by, 0, x, y, -.1, .055, al(C.bass, 1), lit); buzz(S, i, .1 * Math.exp(-age * 2.4), 36, T); D.add(x - .001, this.by, .03, x + .001, this.by, .03, big(1), al(C.bass, 1)); }
      for (let j = 2; j <= n; j++) { const q = this.yn(j); if (q > y + this.kh * .7 || q < this.by + .08) continue; D.add(x - .001, q, .02, x + .001, q, .02, big(j) * (s.lit < j || (s.top && j < n) ? .8 : 1), lit); }
      if (s.g > .02 && s.m != null && this.H.length) N.add(x, y, -.1, x * (1 - s.g), y, -.12, .05, lit);
      if (s.ghost) { let g = null; const gy = this.yn(s.ghost), a = .8 + (still ? 0 : .2 * Math.sin(T * 3.4)), R = .27 * (1 + (still ? 0 : .06 * Math.sin(T * 3.4))); for (let i = 0; i <= 28; i++) { const u = i / 28 * 6.2832, w = [x + R * Math.cos(u), gy + R * Math.sin(u), .06]; if (g) O.add(...g, ...w, .07, al(C.bass, a)); g = w; } }
      let o = null; for (let i = 0; i <= 28; i++) { const u = i / 28 * 6.2832, w = [x + r * Math.cos(u), y + r * Math.sin(u), .05 + .05 * Math.sin(u * 2)]; if (o) O.add(...o, ...w, .066, n > 1 ? lit : al(C.top, 1)); o = w; }
    });
    // 연주: 쓸어 보라는 시범 고리, 베이스를 퉁긴 자리
    if (this.guide) { const [gx, gy, a] = this.guide; let g = null; for (let i = 0; i <= 24; i++) { const u = i / 24 * 6.2832, w = [gx + .2 * Math.cos(u), gy + .2 * Math.sin(u), .1]; if (g) O.add(...g, ...w, .06, al(C.top, a)); g = w; } }
    // 연주: 다음 베이스가 오른쪽에서 매듭으로 다가와요
    if (this.nb) { const [x, y] = this.nb, a = cl((this.end + .3 - x) / .5); if (a > 0) { if (x < this.end) N.add(x, y, -.04, this.end + .1, y, -.04, .05, al(C.bass, .42 * a)); D.add(x - .001, y, .05, x + .001, y, .05, .27, al(C.bass, a)); } }
    if (this.lines && this.lines.length && T - this.bt < 1.6) { const age = T - this.bt, i = S.add(0, this.by, .02, this.end, this.by, .02, .075, al(C.bass, 1)); buzz(S, i, .12 * Math.exp(-age * 2.8), 30, T); }
    // 연주: 걸린 실을 쓸면 베이스에서 그 음까지 한 가닥이 서고, 천이 촘촘해져요
    if (this.lines) for (const l of this.lines) { const age = T - l.at, i = S.add(0, l.y, -.12, this.end, l.y, -.1, .07, al(mix(C.top, C.hot, cl(1 - age * 1.8)), l.a)); buzz(S, i, .1 * Math.exp(-age * 2.8), 38, T); }
    if (!this.bare) for (const [t, m, at, b] of this.hits) { const x = (t - t0) * this.sx, g = cl((t - (t0 - this.span)) / this.fade); if (g <= 0) continue; const y = this.Y(m), age = T - at, z = this.z(x), mine = this.thin && C.hot, i = V.add(x, this.Y(b), z, x, y, z - .2, this.thin ? Math.max(.045, 2.6 / this.ppu) : .024, al(mine || C.bass, (mine ? 1 : .8) * g), al(mine || C.top, g)); buzz(V, i, .14 * Math.exp(-age * 2.4), 34, T); I.add(x - .001, y, z - .18, x + .001, y, z - .18, (this.thin ? .16 : .13) * (1 + .9 * Math.exp(-age * 5)), al(mine || C.top, g)); }
    // 노래: 부르는 동안 팽팽하고, 나를 기다리는 동안 늘어져요. 연주할 때는 악보의 높이대로
    if (this.song) { const v = this.song(t0); if (v != null) { const i = Q.add(0, v * this.kh, -.5, this.end + 1, v * this.kh, -.5, .06, al(C.live || C.top, 1), al(C.live || C.top, 0)); buzz(Q, i, .02 + .3 * this.lv, 30, T); } }
    else { const i = Q.add(-13, this.topY, -.5, 9, this.topY, -.5, .055, al(C.live || C.top, 1 - this.hs), undefined, this.sag * (1 - this.tau)); buzz(Q, i, .006 + .42 * this.lv * this.tau, 26, T); }
    L.twist(this.sx * t0); shade(L, C.shade, this.hs > .5 && !this.song ? [S, V] : [S, Q, V], [this.rail, N, O, D, I], this.wall, 1, this.cloth, .95); if (!this.song) L.draw(Q); L.matte(true); L.draw(this.cloth); L.matte(false); L.draw(this.web); L.draw(this.rail); if (this.song) L.draw(Q); L.draw(V); L.draw(I); L.twist(0); L.draw(N); L.draw(S); L.matte(true); L.draw(D); L.matte(false); L.draw(O);
  }
}

// ---- 겹: 긴 음악을 w박마다 접어 앞뒤로 포개요. 같은 순간에 울리는 앞의 나와 조금 전의 나를 실로 이어요.
// 베이스가 되돌아오는 폭과 같게 접으면 아래 실이 한 줄로 모여요. curl을 1로 올리면 한 바퀴가 둥글게 말려 베이스는 고리 하나로 닫히고 멜로디는 그 위로 감겨 올라가요
export class Stack {
  constructor(o) { Object.assign(this, { grow: 2.3, y0: 66, ky: .115, by: 12, sx: .92, dz: .62, dy: .16, bz: 0, w: 8, wTo: 8, upto: 0, step: .125, wT: .058, wB: .066, wW: .0095, wall: -5.5, show: 1, showTo: 1, mel: null, bass: null, tint: null, link: 2, keep: 3, dots: null, fog: [60, .02], shadow: 1, curl: 0, curlTo: 0, cs: 1.6, dh: .62, kh: .62, spin: 0, turn: 0, solo: 0, bassNow: false, front: 0 }, o); const m = this.max || 5200; this.web = new Batch(m, 4); this.rail = new Batch(m * 2, 1, 1); this.web2 = new Batch(m, 4); this.rail2 = new Batch(m * 2, 1, 1); this.dot = new Batch(400, 1, 1); this.lift = 0; this.kn = 1; }
  // 말리면 음높이의 폭도 함께 줄여요
  get kc() { return 1 - (1 - this.kh) * this.curl; }
  Y(p) { return (p - this.y0) * this.ky * this.kc; } pitch(y) { return y / this.ky / this.kc + this.y0; }
  Yb(p) { return (p + (this.by || 0) - this.y0) * this.ky * this.kc; } // 베이스는 화면에서만 by만큼 올려 그려요(멜로디와 한눈에)
  X(u) { return (u - this.w / 2) * this.sx; } u(x) { return x / this.sx + this.w / 2; }
  get r() { return this.w * this.sx / (6.2832 * Math.max(.002, this.curl)); }
  // 납작한 자리 → 둥글게 말린 자리. 네 번째 값은 뒤쪽이면 0, 앞쪽이면 1
  bend(q) { if (this.curl < .002) return [q[0], q[1], q[2], 1]; const r = this.r, a = q[0] / r + this.spin * this.curl, k = r + q[2]; return [Math.sin(a) * k, q[1], Math.cos(a) * k - r, 1 - this.curl * (1 - cl(.5 + Math.cos(a) * .8))]; }
  frame(dt, T) {
    if (still) dt = 1; this.now = T; this.w += (this.wTo - this.w) * (1 - Math.exp(-dt * 6)); if (Math.abs(this.wTo - this.w) < .002) this.w = this.wTo; this.show += (this.showTo - this.show) * (1 - Math.exp(-dt * 3)); const k = Math.max(0, (this.upto - 1e-6) / this.w); this.lift += (Math.floor(k) - this.lift) * (1 - Math.exp(-dt * 5));
    if (this.sxTo && this.sx !== this.sxTo) { this.sx += (this.sxTo - this.sx) * (1 - Math.exp(-dt * 3)); if (Math.abs(this.sxTo - this.sx) < .002) this.sx = this.sxTo; }
    if (this.curl !== this.curlTo) { const d = dt / this.cs; this.cu = cl((this.cu == null ? this.curl : this.cu) + (this.curlTo > this.curl ? d : -d)); this.curl = this.curlTo > .5 ? Math.min(this.curlTo, ez(this.cu) * this.curlTo) : ez(this.cu); if (Math.abs(this.curl - this.curlTo) < .0005) this.curl = this.curlTo; }
    if (this.turn && this.curl > .01) { if (this.turn === 2) this.spin += still ? 0 : dt * .22; else { const to = .45 - (this.upto / this.w - .5) * 6.2832; this.spin = Math.abs(to - this.spin) > 7 ? to : this.spin + (to - this.spin) * (1 - Math.exp(-dt * 7)); } }
  }
  // k번째 바퀴는 뒤로, 조금 위로 물러나요(말리면 뒤로 가지 않고 감겨 올라가요)
  P(k, u, p) { const a = Math.max(0, this.lift - k), c = this.curl, h = Math.max(0, this.lift - k - u / this.w + 1) * this.dh; return this.bend([this.X(u), this.Y(p) + a * this.dy * (1 - c) + h * c, -a * this.dz * (1 - c)]); }
  B(k, u, p) { const a = Math.max(0, this.lift - k) * this.bz * (1 - this.curl); return this.bend([this.X(u), this.Yb(p) + a * this.dy, -a * this.dz]); }
  build() {
    if (!this.live && same(this, this.w, this.upto, this.lift.toFixed(3), this.show.toFixed(3), this.curl, this.spin, this.ky, this.sx, this.dots, this.link, this.keep, this.solo, this.bassNow, this.dh, this.dy, this.dz, this.y0, this.kn)) return this;
    const W1 = this.web.clear(), R1 = this.rail.clear(), W2 = this.web2.clear(), R2 = this.rail2.clear(), D = this.dot.clear(), C = this.col, s = this.step, w = this.w, cu = this.curl, n = Math.max(0, Math.ceil((this.upto - 1e-6) / w)), dull = C.dull || mix(C.top, C.wall, .4), col = (k) => mix(dull, this.tint ? this.tint(k) : C.top, this.show), gl = (k) => cl(1 - (Math.max(0, this.lift - k) - this.keep) * .8, 0, 1); this.loP = this.hiP = null;
    // 뒤쪽 실은 벽 쪽으로 옅게, 먼저 그려요
    const far = (c, f) => (f > .995 ? c : mix(c, [...C.wall.slice(0, 3), c[3]], .62 * (1 - f))), rail = (p, q, t, c) => (cu > .02 && p[3] + q[3] < 1 ? R1 : R2).add(p[0], p[1], p[2], q[0], q[1], q[2], t, far(c, p[3]), far(c, q[3])), web = (p, q, t, c, d) => (cu > .02 && p[3] + q[3] < 1 ? W1 : W2).add(p[0], p[1], p[2], q[0], q[1], q[2], t, far(c, p[3]), far(d, q[3]));
    for (let k = Math.max(0, n - 1 - Math.ceil(this.keep + 1.3)); k < n; k++) {
      const g = gl(k); if (g <= .02) continue; const top = col(k), back = k ? col(k - 1) : null, end = Math.min(w, this.upto - k * w), front = k > n - 1 - this.link, ba = this.solo && k !== this.front ? 1 - .55 * this.solo : 1, bn = !this.bassNow || k === n - 1; let pb, pt; if (cu > .5 && !this.bz && this.bass && k < n - 1 && n > 1) this.skipB = true; else this.skipB = false;
      for (let u = 0; ; u += s) {
        const last = u >= end - 1e-6; if (last) u = end; const b = k * w + u, eb = last ? b - .004 : b, p = this.bass && bn && !(this.skipB && u < this.upto - (n - 1) * w) ? this.bass(eb) : null, m = this.mel && this.mel(eb, k), lo = p == null ? null : this.B(k, u, p), hi = m == null ? null : this.P(k, u, m);
        if (hi && back && this.link) { const m2 = this.mel(eb - w, k - 1); if (m2 != null) { const q = this.P(k - 1, u, m2), h = clash(m, m2) ? 1 : 0, c = mix(mix(top, back, .5), C.hot, h * this.show); const g2 = Math.min(g, gl(k - 1)) * (front ? .85 : .4) * ba; web(hi, q, this.wW * (1 + h * this.show), al(mix(top, c, h ? 1 : .3), g2), al(mix(back, c, h ? 1 : .3), g2)); } }
        else if (hi && lo && !this.link && !this.bassNow) { const h = tense(p, m); web(lo, hi, this.wW, al(mix(mix(C.bass, top, .3), C.hot, h * .5 * this.show), .6 * g), al(top, .66 * g)); }
        if (lo && pb) rail(pb, lo, this.wB, al(C.bass, g)); if (hi && pt) rail(pt, hi, this.wT * (k === n - 1 || (this.solo && k === this.front) ? 1.25 + .4 * this.solo : 1), al(top, g * ba)); pb = lo; pt = hi; if (last) break; }
      if (k === n - 1) { this.loP = pb; this.hiP = pt; } if (this.dots) for (const d of this.dots) if (d >= 0 && d < end) { const m = this.mel(k * w + d + .05, k); if (m != null) { const q = this.P(k, d + .3, m); D.add(q[0] - .001, q[1], q[2] + .05, q[0] + .001, q[1], q[2] + .05, .24 * (this.ds || 1), al(C.dot || C.bass, g)); } }
    } return this;
  }
  draw(L) { this.build(); if (this.shadow) shade(L, this.col.shade, [this.web, this.web2], [this.rail, this.rail2], this.wall, .7); L.draw(this.web); L.draw(this.rail); L.draw(this.web2); L.draw(this.rail2); L.draw(this.dot); }
}

// ---- 가닥: 여러 성부를 나란히. 이웃한 성부끼리 실을 걸고, 알아챈 주제만 물들여요
export class Strands {
  constructor(o) { Object.assign(this, { grow: 2.3, y0: 62, ky: .1, sx: .42, back: 14, ahead: 0, step: .0833, wR: .062, wW: .0085, wall: -2.2, t: 0, dye: [], fog: [60, .02], z: [.0, -.25, .1, .45] }, o); this.web = new Batch(4200, 1); this.cloth = new Cloth(4200); this.ppu = 100; this.rail = new Batch(9000, 1, 1); }
  Y(p) { return (p - this.y0) * this.ky; } frame(dt, T) { this.now = T; }
  P(j, b, p) { return [(b - this.t) * this.sx, this.Y(p), this.z[j] + .35 * Math.sin(b * .21 + j * 1.7)]; }
  build() {
    if (this.cols !== this.c0 || !same(this, this.t, this.back, this.sx, this.ky, this.y0, this.step, this.wR, this.wW, this.wall, this.z, this.dye.length, this.ppu, this.v2 || 0)) this.c0 = this.cols; else return this;
    const W = this.web.clear(), K = this.cloth.clear(), up2 = loomGap(this.step * this.sx * this.ppu), pc = [], tw = Math.max(this.wW, 1.2 / this.ppu / Math.min(this.dpr || 1, 1.4)), R = this.rail.clear(), C = this.col, s = this.step, n = this.v.length, a = Math.max(0, Math.floor((this.t - this.back) / s) * s), z = Math.min(this.len || 1e9, this.t + this.ahead), pv = []; const ink = (j, b) => { for (const d of this.dye) if (d[0] === j && b >= d[1] && b < d[2]) return d[3] || 1; return 0; };
    for (let b = a; ; b += s) { const last = b >= z; if (last) b = z; const g = cl((b - (this.t - this.back)) / 3), on = last ? 0 : up2(Math.round(b / s)), pts = []; for (let j = 0; j < n; j++) { const p = this.v[j](b), k = p == null ? 0 : ink(j, b); pts.push(p == null ? null : [this.P(j, b, p), k]); }
      let up = null; for (let j = 0; j < n; j++) { const q = pts[j]; if (!q) { pv[j] = pc[j] = null; continue; } const c = mix(this.cols ? this.cols[j] : C.top, C.sub, q[1]); if (pv[j]) R.add(...pv[j][0], ...q[0], this.wR * (1 + (this.cols ? 1.3 : .55) * q[1]), al(c, g)); if (up && this.wW) { const e = mix(C.top, C.sub, up[1]); if (pc[j]) K.put(pc[j][0], pc[j][1], q[0], up[0], al(c, .11 * g), al(e, .11 * g)); pc[j] = [q[0], up[0]]; if (on > .02) W.add(...q[0], ...up[0], tw, al(c, .5 * g * on), al(e, .5 * g * on)); } else pc[j] = null; up = q; pv[j] = q; } if (last) break; }
    this.tip = pv.map((q) => q && q[0]); return this;
  }
  draw(L) { this.ppu = L.ppu; this.dpr = L.st.d; this.build(); L.twist(this.sx * this.t); shade(L, this.col.shade, [], [this.rail], this.wall, .8, this.wW ? this.cloth : null, 1.4); if (this.wW) { L.matte(true); L.draw(this.cloth); L.matte(false); } L.draw(this.web); L.draw(this.rail); }
}

// ---- 밧줄: 혼자면 풀어져 한 가닥만 노래하고, 모두 모이면 꼬여요
export class Rope {
  constructor(o) { Object.assign(this, { sx: .3, y0: 76, ky: .075, n: 11, back: 26, step: .16, t: 0, u: () => 0, path: () => 76, wall: -2.4, fog: [60, .02], ahead: 0, tw: 1.7, r: .2, slack: 1, tint: null }, o); this.ease = .5; if (FX.lite) { const o0 = this.step; this.step = Math.max(o0, Math.min(.055 / this.sx, .7 / this.tw)); this.ease = 1 - .5 ** (this.step / o0); this.n = Math.max(7, this.n - 3); } this.rail = new Batch(9000, 1, 1); this.solo = new Batch(1200, 1, 1); this.sm = null; }
  frame(dt, T) { this.now = T; }
  build() {
    if (!this.loose && same(this, this.t, this.back, this.sx, this.ky, this.step, this.marks && this.marks.length, this.wall)) return this;
    const R = this.rail.clear(), S = this.solo.clear(), C = this.col, a = Math.max(-1, this.t - this.back), z = this.t + this.ahead, pv = []; let ps = null, y = this.sy == null ? null : this.sy;
    for (let b = Math.floor(a / this.step) * this.step; b <= z; b += this.step) { const u = cl(this.u(b)), g = cl((b - (this.t - this.back)) / 4), p = this.path(b), x = (b - this.t) * this.sx, Y0 = p == null ? null : (p - this.y0) * this.ky; y = y == null ? (Y0 || 0) : Y0 == null ? y : y + (Y0 - y) * this.ease; const e = ez(u), ti = this.tint && this.tint(b);
      for (let j = 0; j < this.n; j++) { const th = b * this.tw + j * 6.2832 / this.n, r = this.r, loose = (-.95 - .16 * j) * this.slack - .3 * Math.sin(b * .33 + j * 2.4), q = [x, (y + r * Math.cos(th)) * e + (loose + y * .12) * (1 - e), r * Math.sin(th) * e + (-.7 + .3 * Math.sin(j * 3.3 + b * .2)) * (1 - e)]; if (pv[j]) R.add(...pv[j], ...q, .036 + .034 * e, al(ti || mix(mix(C.top, C.wall, .42), j % 3 ? C.top : C.mid || C.top, e), g * (.55 + .45 * e))); pv[j] = q; }
      const q = [x, y, .22 * e]; if (ps && p != null) S.add(...ps, ...q, .075 * (1 - e * .5), al(C.live, g * (1 - e * .75))); ps = q; }
    if (this.marks) for (const [m0, m1] of this.marks) S.add((m0 - this.t) * this.sx, 1.4, .3, (m1 - this.t) * this.sx, 1.4, .3, .12, al(C.live, 1)); this.tip = ps; return this;
  }
  draw(L) { this.build(); L.twist(this.sx * this.t); shade(L, this.col.shade, [], [this.rail, this.solo], this.wall, .8); L.draw(this.rail); L.draw(this.solo); }
}

// ---- 오선: 실 다섯 줄 위에 음이 내려앉아요
const ST = { sharp: [[0, 0], [0, 1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]], flat: [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]] };
export const step7 = (m, k = 'sharp') => { const [s, a] = ST[k][((m % 12) + 12) % 12]; return { s: s + 7 * (Math.floor(m / 12) - 1), a }; };
export class Staff {
  // staves: [{ y, clef:'g'|'f' }], notes: [{ staff, x(0~1), m, d(박), c?, from:[x,y,z]?, w? }]
  constructor(o) { Object.assign(this, { w: 9, gap: .3, t: 0, key: 'sharp', fog: [60, .02], wall: -2.2, notes: [], staves: [{ y: .8, clef: 'g' }, { y: -1.2, clef: 'f' }], ledger: true }, o); this.rail = new Batch(1400, 14, 0); this.head = new Batch(1600, 1, 1); this.base = { g: 4 * 7 + 6, f: 2 * 7 + 6 + 2 - 0 }; }
  mid(st) { return st.clef === 'g' ? 4 * 7 + 6 : 3 * 7 + 1; } // 가운데 줄: 높은음자리표 시, 낮은음자리표 레
  ny(n) { const st = this.staves[n.staff]; return st.y + (step7(n.m, this.key).s - this.mid(st)) * this.gap / 2; }
  nx(n) { return -this.w / 2 + 1.75 + n.x * (this.w - 2.15); }
  // 8분음표를 한 박자씩 묶어요: 줄기 방향은 가운데 줄에서 더 먼 쪽을 따르고, 묶음 줄은 살짝 기울여요
  beam(k = 1) { const by = {}; this.notes.forEach((n) => { if (n.d < 1 && n.b != null) (by[n.staff + ':' + Math.floor(n.b / k + 1e-6)] = by[n.staff + ':' + Math.floor(n.b / k + 1e-6)] || []).push(n); }); Object.values(by).forEach((L) => { if (L.length < 2) return; const mid = this.mid(this.staves[L[0].staff]), far = L.map((n) => step7(n.m, this.key).s - mid).sort((a, b) => Math.abs(b) - Math.abs(a))[0], g = { n: L, up: far < 0 }; L.forEach((n) => { n.g = g; }); }); return this; }
  gy(g, x) { if (g.y0 == null) { const G = this.gap, Y = g.n.map((n) => this.ny(n)), X = g.n.map((n) => this.nx(n)), s = g.up ? 1 : -1, d = cl((Y[Y.length - 1] - Y[0]) * .35, -G * .8, G * .8); g.x0 = X[0]; g.k = d / (X[X.length - 1] - X[0] || 1); g.y0 = s * Math.max(...Y.map((y, i) => s * (y - g.k * (X[i] - X[0])))) + s * G * 3; } return g.y0 + g.k * (x - g.x0); }
  frame(dt, T) { this.now = T; this.t = still ? 9 : this.t + dt; }
  build() {
    if (this.set && this.t > 5) return this; this.set = this.t > 5;
    const R = this.rail.clear(), H = this.head.clear(), C = this.col, t = this.t, G = this.gap; this.staves.forEach((st, j) => { for (let i = -2; i <= 2; i++) { const e = cl((t - .12 * (i + 2) - j * .1) / 1.1), sag = (1 - ez(e)) * 1.5 * (1 - e) + .05 * Math.sin(t * 9 + i) * Math.exp(-t * 1.6) * e; if (e > 0) R.add(-this.w / 2, st.y + i * G, -.1, -this.w / 2 + this.w * Math.min(1, e * 1.6), st.y + i * G, -.1, .026, al(C.line || C.top, .95), undefined, sag); } });
    this.notes.forEach((n, i) => { const e = cl((t - .7 - n.x * .9) / .9), k = e >= 1 ? 1 : 1 - Math.pow(1 - e, 3) * Math.cos(e * 7), x = this.nx(n), y = this.ny(n), f = n.from || [x, y + 2.6, .6], X = f[0] + (x - f[0]) * ez(e), Y = f[1] + (y - f[1]) * k, Z = f[2] * (1 - ez(e)), c = al(n.c || C.top, cl(e * 3)); if (e <= 0) return; const s = step7(n.m, this.key).s, mid = this.mid(this.staves[n.staff]), up = n.g ? n.g.up : s < mid, L = G * .24, dx = G * .3, hw = G * .84; if (n.d >= 2) { const r = .55; for (let q = 0; q < 12; q++) { const a = q / 12 * 6.2832, b = (q + 1) / 12 * 6.2832, P = (v) => [X + Math.cos(v) * G * .56 - Math.sin(v) * G * .1, Y + Math.sin(v) * G * .3 * 1.05 + Math.cos(v) * G * .16]; H.add(...P(a), Z, ...P(b), Z, G * .2 * (r / .55), c); } } else H.add(X - dx, Y - L * .45, Z, X + dx, Y + L * .45, Z, hw, c); if (n.d < 4) { const sx = X + (up ? 1 : -1) * G * .52, y2 = n.g ? Y + (this.gy(n.g, x) - y) : Y + (up ? 1 : -1) * G * 3.3; H.add(sx, Y + (up ? .1 : -.1) * G, Z, sx, y2, Z, .036, c); if (n.g && n.g.n[0] === n && e >= .98) { const z = n.g.n[n.g.n.length - 1], x2 = this.nx(z) + (up ? 1 : -1) * G * .52, q = n.d < .5 ? 2 : 1; for (let w = 0; w < q; w++) { const o = (up ? -1 : 1) * w * G * .75; H.add(sx, this.gy(n.g, x) + o, 0, x2, this.gy(n.g, this.nx(z)) + o, 0, G * .42, c); } } if (n.d < 1 && !n.g) { H.add(sx, y2, Z, sx + G * .7, y2 - (up ? 1 : -1) * G * 1.1, Z, .07, c); if (n.d < .5) H.add(sx, y2 - (up ? .7 : -.7) * G, Z, sx + G * .7, y2 - (up ? 1.8 : -1.8) * G, Z, .07, c); } }
      if (e > .9) for (let q = mid + 6; q <= s; q += 2) H.add(x - G * .9, this.staves[n.staff].y + (q - mid) * G / 2, -.05, x + G * .9, this.staves[n.staff].y + (q - mid) * G / 2, -.05, .026, al(C.line || C.top, .9)); if (e > .9) for (let q = mid - 6; q >= s; q -= 2) H.add(x - G * .9, this.staves[n.staff].y + (q - mid) * G / 2, -.05, x + G * .9, this.staves[n.staff].y + (q - mid) * G / 2, -.05, .026, al(C.line || C.top, .9)); void i; });
    return this;
  }
  draw(L) { this.build(); shade(L, this.col.shade, [], [this.rail, this.head], this.wall, .6); L.draw(this.rail); L.draw(this.head); }
  // 음자리표·올림표는 악보 글꼴로 얹어요
  signs(A) { this.staves.forEach((st, j) => A.mark('clef' + j, st.clef === 'g' ? '𝄞' : '𝄢', { cls: 'mus clef ' + st.clef, fs: this.gap * 4, at: () => [-this.w / 2 + .5, st.y + (st.clef === 'g' ? -this.gap : this.gap), 0] })); this.notes.forEach((n, i) => { const a = step7(n.m, this.key).a; if (a) A.mark('acc' + i, a > 0 ? '♯' : '♭', { cls: 'mus acc', fs: this.gap * 3.4, at: () => (this.t > .7 + n.x * .9 + .8 ? [this.nx(n) - this.gap * 1.25, this.ny(n), 0] : null) }); }); }
}
