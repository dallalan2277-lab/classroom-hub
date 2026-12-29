// 진짜 연주 녹음(a/bb5.mp3) 하나를 마디 단위로 이어 틀고, 지금 귀에 들리는 자리(마디와 음)를 알려 줘요. 소리가 없으면 같은 빠르기의 시계만 가요.
import { BAR, NOTE } from './score.js';
export const at = (b, k = 0) => { k = Math.max(0, k); while (k >= 4) { b++; k -= 4; } const B = BAR[b], i = Math.floor(k), n = i < 3 ? B[i + 1] : BAR[b + 1] ? BAR[b + 1][0] : B[3] + .6; return B[i] + (n - B[i]) * (k - i); };
const FLAT = Object.keys(BAR).flatMap((b) => BAR[b].map((t, k) => [t, +b, k])).sort((a, b) => a[0] - b[0]);
export const where = (t) => { let lo = 0, hi = FLAT.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (FLAT[m][0] <= t) lo = m; else hi = m - 1; } const [a, b, k] = FLAT[lo], n = FLAT[lo + 1]; return { b, k: k + Math.min(.999, Math.max(0, (t - a) / (n && n[0] - a < 3 ? n[0] - a : .6))) }; };
// 멈추고 돌아오는 때(파일 안의 초). 잰 방법은 .project/stages/S9.md
export const T143 = 10.62, T154 = 38.46, T219 = 67.66; const FADE = .035;
export class Band {
  constructor(S) { this.S = S; this.q = []; this.run = false; this.ix = NOTE.map(() => 0); this.hold = 0; this.buf = null; }
  async load() { this.buf = await this.S.rec('bb5'); }
  // 소리 시계가 돌면 그것을, 아니면 화면 시계를 써요
  get live() { return !!(this.buf && this.S.on); }
  get now() { return this.live ? this.S.now : performance.now() / 1000; }
  get heard() { return this.live ? this.S.heard : performance.now() / 1000; }
  // from~to(파일 안의 초)를 t에 시작해요
  piece(t, from, to, fi = FADE) {
    const p = { t, from, to, end: t + to - from, clock: this.live }; this.q.push(p); if (!this.live) return p; const C = this.S.ctx, s = C.createBufferSource(), g = C.createGain(), l = Math.min(fi, from), t0 = Math.max(C.currentTime + .005, t - l); s.buffer = this.buf; s.connect(g); g.connect(this.out || (this.out = this.bus())); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(1, t0 + Math.max(.01, l)); s.start(t0, from - (t - t0)); p.s = s; p.g = g; s.onended = () => { try { g.disconnect(); } catch (e) { /* */ } }; return p;
  }
  bus() { const g = this.S.ctx.createGain(); g.gain.value = 1; g.connect(this.S.out); return g; }
  cut(p, t, f = FADE) { p.cut = true; p.end = Math.min(p.end, t); p.to = Math.min(p.to, p.from + t - p.t); if (!p.g) return; const C = this.S.ctx, x = Math.max(C.currentTime + .002, t); p.g.gain.cancelScheduledValues(x); p.g.gain.setValueAtTime(1, x); p.g.gain.linearRampToValueAtTime(0, x + f); try { p.s.stop(x + f + .02); } catch (e) { /* */ } }
  // 조각들을 이어 틀어요: [[처음 초, 끝 초], ...]. loop면 마지막 조각을 되풀이해요
  play(list, { t = this.now + .08, loop = false, onend, fi } = {}) { this.list = list.slice(); this.loop = loop; this.onend = onend; this.run = true; this.next = t; this.fi = fi; clearInterval(this.tm); this.tm = setInterval(() => this.tick(), 60); this.tick(); }
  tick() { if (!this.run) return; const n = this.now; while (this.next < n + .35) { const l = this.list.shift(); if (!l) { if (n > this.next + .1) { this.run = false; clearInterval(this.tm); this.q = this.q.slice(-1); this.onend && this.onend(); } break; } if (this.loop && !this.list.length) this.list.push(l[2] || l); const pv = this.q[this.q.length - 1], p = this.piece(this.next, l[0], l[1], this.fi || FADE); if (pv && pv.end > p.t - .2 && !pv.cut) this.cut(pv, p.t, this.fi || FADE); this.fi = 0; this.next = p.end; } this.q = this.q.filter((p) => p.end > n - 1.5 || p === this.q[this.q.length - 1]); }
  // 지금 귀에 들리는 자리(파일 안의 초)
  get pos() { if (!this.run) return this.hold; const h = this.heard; let c = null; for (const p of this.q) if (p.t <= h) c = p; if (!c) return this.hold; return this.hold = Math.min(c.to, c.from + h - c.t); }
  // 다음 박에서 건너가 bar의 첫 박에 닿아요. rest: 그 앞에 적어도 남길 박. 같은 박 자리로 들어가서 박이 어긋나지 않아요
  jump(bar, rest, to, more = [], o = {}) {
    const n = this.now, p = this.q.filter((x) => x.t <= n).pop(); if (!p) return; const P = p.from + n - p.t, w = where(P); let k = Math.floor(w.k) + 1; if (at(w.b, k) - P < .10) k++; const T = n + at(w.b, k) - P, m = k % 4; for (const x of this.q) if (x.t > n) { this.cut(x, 0); x.dead = true; } this.q = this.q.filter((x) => !x.dead);
    this.cut(p, T, o.fi || FADE); this.play([[at(4 - m >= rest ? bar - 1 : bar - 2, m), to], ...more], { t: T, ...o }); return T;
  }
  stop(f = .25) { clearInterval(this.tm); const h = this.pos; this.run = false; this.hold = h; for (const p of this.q) this.cut(p, this.now, f); this.q = []; }
  // 지금 울리는 음: f(악기 차례, 음높이, 시작한 지)
  each(f) { const t = this.pos; if (!this.run) return; for (let q = 0; q < NOTE.length; q++) { const N = NOTE[q]; let i = this.ix[q]; if (i > 0 && N[i] > t - 3 || i >= N.length) i = 0; while (i < N.length && N[i] < t - 2.6) i += 3; this.ix[q] = i; for (; i < N.length && N[i] <= t; i += 3) if (N[i] + N[i + 2] > t) f(q, N[i + 1], t - N[i]); } }
  // a와 b 사이에 시작한 하프시코드의 음
  hits(a, b, f) { const N = NOTE[6]; for (let i = 0; i < N.length; i += 3) { if (N[i] > b) break; if (N[i] > a) f(N[i + 1]); } }
}
