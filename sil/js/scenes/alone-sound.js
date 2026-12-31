// 혼자 남은 반주자의 소리: 진짜 연주 녹음(a/alone/bb5.mp3) 하나를 마디 단위로 이어 틀고, 지금 귀에 들리는 자리(마디와 음)를 알려 줘요. 소리가 없으면 같은 빠르기의 시계만 가요.
import { BAR, NOTE } from './alone-score.js';
export const REC = 'alone/bb5', PITCH = 8; // PITCH: 하프시코드 낱음을 녹음의 높이에 맞추는 만큼(1/100 반음)
export const at = (b, k = 0) => { k = Math.max(0, k); while (k >= 4) { b++; k -= 4; } const B = BAR[b], i = Math.floor(k), n = i < 3 ? B[i + 1] : BAR[b + 1] ? BAR[b + 1][0] : B[3] + .6; return B[i] + (n - B[i]) * (k - i); };
const FLAT = Object.keys(BAR).flatMap((b) => BAR[b].map((t, k) => [t, +b, k])).sort((a, b) => a[0] - b[0]);
export const where = (t) => { let lo = 0, hi = FLAT.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (FLAT[m][0] <= t) lo = m; else hi = m - 1; } const [a, b, k] = FLAT[lo], n = FLAT[lo + 1]; return { b, k: k + Math.min(.999, Math.max(0, (t - a) / (n && n[0] - a < 3 ? n[0] - a : .6))) }; };
// 멈추고 돌아오는 때(파일 안의 초). 잰 방법은 .project/stages/S9.md
export const T143 = 10.62, T154 = 38.46, T219 = 67.66; const FADE = .035, LONG = NOTE.map((N) => { let m = 0; for (let i = 2; i < N.length; i += 3) m = Math.max(m, N[i]); return m + .05; }); // 악기마다 가장 긴 음의 길이
export class Band {
  constructor(S) { this.S = S; this.q = []; this.run = false; this.use = false; this.ix = NOTE.map(() => 0); this.hold = 0; this.buf = null; this.wait = 0; this.off = 0; }
  // 소리가 켜진 뒤에 녹음을 풀어 둬요. 못 받으면 조금 있다가 다시 해 봐요. 그동안에도 화면은 가요
  tend() { const { S } = this, t = performance.now(); if (this.buf || !S.on || S.deaf || t < this.wait) return; this.wait = t + 6000; S.rec(REC).then((b) => { this.buf = b; }, () => {}); }
  // 다 쓴 녹음은 놓아줘요(풀어 놓은 소리는 한 번에 십몇 MB예요)
  free() { this.stop(.05); this.buf = null; this.wait = 0; delete this.S.recs[REC]; if (this.S.pre) delete this.S.pre[REC]; }
  get can() { return !!(this.buf && this.S.on && !this.S.deaf); }
  // 소리 시계가 돌면 그것을, 아니면 화면 시계를 써요
  get now() { return this.use ? this.S.now : performance.now() / 1000; }
  get heard() { return this.use ? this.S.heard : performance.now() / 1000; }
  // 소리 없이 가던 화면에 뒤늦게 소리가 준비되면 지금 자리부터 울려요. 소리 장치가 꺼지거나 멎어 있으면 다시 화면의 시계로 가요
  shift(d) { for (const p of this.q) { p.t += d; p.end += d; } this.next += d; }
  late() { this.shift(this.S.now - performance.now() / 1000); this.use = true; for (const p of this.q) if (p.end > this.S.now) { this.roll(p); if (p.cut) this.fade(p, p.end, FADE); } }
  mute() { this.shift(performance.now() / 1000 - this.S.now); this.use = false; for (const p of this.q) { if (p.s) try { p.s.stop(); } catch (e) { /* 이미 끝남 */ } p.s = p.g = null; } }
  // from~to(파일 안의 초)를 t에 시작해요
  piece(t, from, to, fi) { const p = { t, from, to, fi, end: t + to - from }; this.q.push(p); if (this.use) this.roll(p); return p; }
  roll(p) {
    const C = this.S.ctx, s = C.createBufferSource(), g = C.createGain(), l = Math.min(p.fi, p.from), t0 = Math.max(C.currentTime + .005, p.t - l); if (!this.out) { this.out = C.createGain(); this.out.connect(this.S.out); }
    s.buffer = this.buf; s.connect(g); g.connect(this.out); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(1, t0 + Math.max(.01, l)); s.start(t0, p.from - (p.t - t0)); p.s = s; p.g = g; s.onended = () => { try { g.disconnect(); } catch (e) { /* 이미 끊김 */ } };
  }
  fade(p, t, f) { if (!p.g) return; const x = Math.max(this.S.ctx.currentTime + .002, t); p.g.gain.cancelScheduledValues(x); p.g.gain.setValueAtTime(1, x); p.g.gain.linearRampToValueAtTime(0, x + f); try { p.s.stop(x + f + .02); } catch (e) { /* 이미 끝남 */ } }
  cut(p, t, f = FADE) { p.cut = true; p.end = Math.min(p.end, t); p.to = Math.min(p.to, p.from + t - p.t); this.fade(p, t, f); }
  // 조각들을 이어 틀어요: [[처음 초, 끝 초], ...]. loop면 마지막 조각을 되풀이해요
  play(list, { t, loop = false, fi } = {}) { this.tend(); if (!this.run) { this.use = this.can; this.q = []; } this.list = list.map((l) => l.slice()); this.tune = [this.list[0][1], loop ? list[list.length - 1] : null]; this.loop = loop; this.run = true; this.next = t == null ? this.now + .08 : t; this.fi = fi; clearInterval(this.tm); this.tm = setInterval(() => this.tick(), 60); this.tick(); }
  // 다른 창에 다녀와서 멎은 음악을 멎은 자리부터 이어요
  again() { if (this.run || !this.tune) return; const [z, l] = this.tune; if (!l && this.hold > z - .2) return; this.play([[Math.min(this.hold, z - .1), z], ...(l ? [l] : [])], { loop: !!l }); }
  tick() {
    if (!this.run) return; this.tend(); const wait = performance.now(); if (!this.use || this.S.on || document.hidden) this.off = wait; if (this.use && (this.S.deaf || wait - this.off > 1200)) this.mute(); else if (!this.use && this.can) this.late(); const n = this.now;
    while (this.next < n + .35) { const l = this.list.shift(); if (!l) { if (n > this.next + .1) { this.run = false; clearInterval(this.tm); this.q = this.q.slice(-1); } break; } if (this.loop && !this.list.length) this.list.push(l); const pv = this.q[this.q.length - 1], p = this.piece(this.next, l[0], l[1], this.fi || FADE); if (pv && pv.end > p.t - .2 && !pv.cut) this.cut(pv, p.t, this.fi || FADE); this.fi = 0; this.next = p.end; } this.q = this.q.filter((p) => p.end > n - 1.5 || p === this.q[this.q.length - 1]);
  }
  // 지금 귀에 들리는 자리(파일 안의 초)
  get pos() { if (!this.run) return this.hold; const h = this.heard; let c = null; for (const p of this.q) if (p.t <= h) c = p; if (!c) return this.hold; return this.hold = Math.min(c.to, c.from + h - c.t); }
  // 다음 박에서 건너가 bar의 첫 박에 닿아요. rest: 그 앞에 적어도 남길 박. 같은 박 자리로 들어가서 박이 어긋나지 않아요
  jump(bar, rest, to, more = [], o = {}) {
    if (!this.run) this.again(); const n = this.now, p = this.q.filter((x) => x.t <= n).pop() || this.q[0]; if (!p) { this.play([[at(bar - 1, 2), to], ...more], o); return; }
    const P = p.from + Math.max(0, n - p.t), w = where(P); let k = Math.floor(w.k) + 1; if (at(w.b, k) - P < .10) k++; const T = n + at(w.b, k) - P, m = k % 4; for (const x of this.q) if (x.t > n && x !== p) { this.cut(x, 0); x.dead = true; } this.q = this.q.filter((x) => !x.dead);
    this.cut(p, T, o.fi || FADE); this.play([[at(4 - m >= rest ? bar - 1 : bar - 2, m), to], ...more], { t: T, ...o });
  }
  stop(f = .25) { clearInterval(this.tm); const h = this.pos; this.run = false; this.hold = h; for (const p of this.q) this.cut(p, this.now, f); this.q = []; }
  rest(h = 0) { this.stop(.2); this.hold = h; this.tune = null; }
  // 지금 울리는 음: f(악기 차례, 음높이, 시작한 지)
  each(f) { const t = this.pos; if (!this.run) return; for (let q = 0; q < NOTE.length; q++) { const N = NOTE[q], b = t - LONG[q]; let i = Math.min(this.ix[q], N.length); while (i > 0 && N[i - 3] >= b) i -= 3; while (i < N.length && N[i] < b) i += 3; this.ix[q] = i; for (; i < N.length && N[i] <= t; i += 3) if (N[i] + N[i + 2] > t) f(q, N[i + 1], t - N[i]); } }
  // a와 b 사이에 시작한 하프시코드의 음. each 바로 다음에 불러요
  hits(a, b, f) { const N = NOTE[6]; for (let i = this.ix[6]; i < N.length; i += 3) { if (N[i] > b) break; if (N[i] > a) f(N[i + 1]); } }
}
