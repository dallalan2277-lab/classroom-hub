// [S2] baroque/src/scenes.js에서 '휘장'(Weave)만 베꼈어요. [S2] 표시가 붙은 곳만 달라요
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
  frame(dt, T) { this.now = T; this.show += (this.showTo - this.show) * (1 - Math.exp(-dt * 3.2)); if (this.dye != null) { this.dye += dt * this.dv; if (this.dye > this.T - this.d0 + 1.2) this.dye = null; } if (this.fell) { this.fell += dt; if (this.fell > 1.3) this.clear(); } this.lr += ((this.lrTo != null ? this.lrTo /* [S2] */ : this.held ? .13 : .36) - this.lr) * (1 - Math.exp(-dt * 11)); }
  build() {
    const C = this.col, H = this.H, T = this.T + (this.off || 0), n = H.length, F = this.fell, V = this.veil; if (this.loose || !same(this, n, T, this.ppu, this.show.toFixed(3), F, this.sx, this.span, this.ky, this.dye, V, this.wave, this.y0, this.fade, this.pre, this.wall)) {
      const W = this.web.clear(), K = this.cloth.clear(), R = this.rail.clear(), Q = this.seam.clear(), up = loomGap(this.ds * this.sx * this.ppu), kn = this.flat ? 8 : 1, tw = Math.max(this.wW, 1.3 / this.ppu / Math.min(this.dpr || 1, 1.4)); let pb, pt, pm = [], pc = null;
      const dull = al(C.dull || mix(C.top, C.wall, .45), 1), gone = (h) => (F ? ez(cl((F - (T - h.t) * .07) / .85)) : 0);
      for (let i = 0; i < n; i++) {
        const h = H[i], x = (h.t - T) * this.sx, g = ez(cl((h.t - (T - this.span)) / this.fade)), f = F ? gone(h) : 0; if (g < .01) continue; const sh = this.dye == null ? this.show : ez(cl((this.dye - (h.t - this.d0)) / .8)), lv = V ? 0 : this.dye == null ? 1 : sh;
        const lo = h.lo == null || !lv ? null : [x, this.Y(this.fold && h.hi != null ? h.lo + (h.hi - h.lo) * this.fold : h.lo), this.zl(h.t, h.lo) * (1 - (this.fold || 0)) + this.zh(h.t) * (this.fold || 0)]; /* [S2] fold: 나갈 때 베이스가 내 실로 감겨 올라와요 */ let hi = h.hi == null ? null : [x * 1.02, this.Y(h.hi), this.zh(h.t)]; if (hi && f) { const y = (lo ? lo[1] : -1.2) - .12; hi = [hi[0], hi[1] + (y - hi[1]) * f, hi[2] + ((lo ? lo[2] : 0) + .25 - hi[2]) * f]; }
        if (!(lo && hi)) pc = null; else { const k = h.ten * sh, c = mix(mix(C.bass, C.top, .35), C.hot, h.ten), a1 = al(mix(dull, c, sh), Math.min(1, .5 + .6 * k) * g * lv), a2 = al(mix(dull, mix(C.top, C.hot, h.ten * .7), sh), Math.min(1, .56 + .4 * k) * g * lv); const pts = [hi]; if (h.mids && !f) h.mids.forEach((q, j) => { if (q != null) { const u = (j + 1) / (h.mids.length + 1); pts.push([x * (1.02 - .02 * u), this.Y(q), lo[2] * u + hi[2] * (1 - u) + .2 * Math.sin(h.t * 1.3 + j * 2.1)]); } }); pts.push(lo); const on = up(h.i), bg = (.2 + .52 * k) * (this.web0 || 1); for (let j = 0; j + 1 < pts.length; j++) { const u = j / (pts.length - 1), v = (j + 1) / (pts.length - 1), A = pts[j + 1], B = pts[j], p = mix(a2, a1, v), q = mix(a2, a1, u); if (pc && pc.length === pts.length && (h.i % kn === 0 || i === n - 1)) K.put(pc[j + 1], pc[j], A, B, al(p, bg * g * lv), al(q, bg * g * lv)); if (on > .02) W.add(A[0], A[1], A[2], B[0], B[1], B[2], tw * (1 + .5 * k), al(p, p[3] * on * (this.webA || 1)), al(q, q[3] * on * (this.webA || 1)), f * .22); } if (!pc || pc.length !== pts.length || h.i % kn === 0) pc = pts; }
        const q = h.mids || []; q.forEach((p, j) => { if (p == null) { pm[j] = null; return; } const u = (j + 1) / (q.length + 1), P = [x * (1.02 - .02 * u), this.Y(p), (lo ? lo[2] : 0) * u + (hi ? hi[2] : 0) * (1 - u) + .2 * Math.sin(h.t * 1.3 + j * 2.1)]; if (pm[j]) R.add(...pm[j], ...P, this.wT * .5, al(C.mid || C.top, .85 * g)); pm[j] = P; }); if (!q.length) pm = [];
        if (lo && pb) R.add(...pb, ...lo, this.wB, al(C.bass, g * lv)); if (hi && pt) R.add(...pt, ...hi, this.wT, al(C.top, g)); pb = lo; pt = hi;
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
  draw(L) { this.ppu = L.ppu; this.dpr = L.st.d; this.flat = !L.gl; this.build(); L.twist(this.sx * (this.T + (this.off || 0))); if (!this.noShade) /* [S2] 어두운 바탕에는 그림자를 드리울 벽이 없어요 */ shade(L, this.col.shade, [], [this.rail, this.ring], this.wall, 1, this.cloth, .95); L.draw(this.seam); L.matte(true); L.draw(this.cloth); L.matte(false); L.draw(this.web); L.draw(this.rail); L.draw(this.end); L.draw(this.ring); }
}
