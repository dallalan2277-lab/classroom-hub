// 악단: 진짜 바이올린 녹음과 오르간 낱음을 같은 박자표 위에서 울려요. 녹음의 박마다 때를 재어 두어서 마디 가운데에서도 서로 이어받을 수 있어요.
import { cl, mix } from '../gl.js'; import { read } from './crossing-score.js';
// 원래 녹음에서 박(4분음표)마다의 때(초). 잰 방법은 .project/stages/S8.md
const A = [35.77, 36.293, 36.827, 37.338, 37.86, 38.383, 38.917, 39.451, 39.938, 40.472, 40.995, 41.575, 42.109, 42.655, 43.178, 43.723, 44.257, 44.791, 45.349, 45.859, 46.417, 46.928, 47.485, 47.996, 48.553, 49.11, 49.679, 50.19, 50.805, 51.351, 51.839, 52.361, 52.872, 53.429, 53.928, 54.42];
const B = [115.763, 116.274, 116.796, 117.319, 117.83, 118.364, 118.909, 119.443, 119.978, 120.512, 121.046, 121.556, 122.091, 122.613, 123.159, 123.693, 124.192, 124.726, 125.237, 125.759, 126.27, 126.816, 127.338, 127.872, 128.383, 128.894, 129.428, 129.95, 130.45, 130.984, 131.553, 132.087, 132.62];
const EARLY = .045; // 녹음의 활은 박자표보다 이만큼 먼저 소리가 나요(재어 본 값). 오르간과 함께 울리게 표를 앞당겨요
export const PART = { A: { id: 'crossing/va', cut: 35.60, t: A.map((x) => x - EARLY), N: read(17, 25), bar: 17 }, B: { id: 'crossing/vb', cut: 115.60, t: B.map((x) => x - EARLY), N: read(55, 62), bar: 55 } };
const tm = (P, b) => { const i = Math.max(0, Math.min(P.t.length - 2, Math.floor(b))); return mix(P.t[i], P.t[i + 1], b - i); };
// 자리마다 쓰는 관의 묶음(모두인 대목이 또렷이 더 크게 들리도록 세 가닥 쪽을 낮췄어요): 오른손, 왼손, 발 / 혼자인 대목의 손(S), 모두인 대목의 손(O)과 발(F)
const REG = { r: [['o8', .46], ['o4', .19]], l: [['o8', .33]], f: [['of', .39], ['o8', .22]], S: [['o8', .50], ['o4', .12]], O: [['of', .42], ['o8', .34], ['o4', .30]], F: [['of', .66], ['o8', .40]] };
const LOUD = 1.38; // 녹음과 오르간의 평균 크기를 재어 맞춘 값
const PIPES = ['o8', 'of', 'o4'], TAPES = ['crossing/va', 'crossing/vb'], PITCH = 8; // PITCH: 오르간을 녹음의 높이(라 442)에 맞추는 만큼. 1/100 반음
export const low = (m) => { while (m > 62) m -= 12; return m; }; // 발건반은 가온 다 위의 레까지예요
export class Band {
  constructor(S) { this.S = S; this.q = []; this.loop = null; this.seat = () => null; this.tape = false; this.buf = {}; this.vio = 1; this.run = false; this.use = false; this.wait = 0; }
  // 소리가 켜진 뒤에 관의 소리와 두 녹음을 풀어 둬요. 못 받으면 조금 있다가 다시 해 봐요. 그동안에도 화면은 가요
  tend() { const { S } = this, t = performance.now(); if (!S.on || S.deaf || t < this.wait) return; const L = PIPES.filter((k) => !S.ready(k)), R = TAPES.filter((k) => !this.buf[k]); if (!L.length && !R.length) return; this.wait = t + 6000; for (const k of L) S.bank(k).catch(() => {}); for (const k of R) S.rec(k).then((b) => { this.buf[k] = b; }, () => {}); }
  // 다 쓴 녹음은 놓아줘요(풀어 놓은 소리는 한 자리에 7MB쯤이에요)
  free() { this.stop(); this.buf = {}; for (const k of TAPES) { delete this.S.recs[k]; if (this.S.pre) delete this.S.pre[k]; } }
  can(tape, ks) { return this.S.on && !this.S.deaf && this.S.ready('o8') && (!tape || ks.every((k) => this.buf[PART[k].id])); }
  now(ear) { return this.use ? (ear ? this.S.heard : this.S.now) : performance.now() / 1000; }
  // segs: [부분, 첫 박, 끝 박] 여럿. loop: 다 끝나면 되풀이할 자리
  play(segs, { loop = null, tape = false, onend = null, lead = .14 } = {}) { this.stop(); this.tend(); this.S.cents = PITCH; Object.assign(this, { loop, tape, onend, use: this.can(tape, segs.map((s) => s[0])) }); this.nodes(); let t = this.now() + lead; for (const s of segs) t = this.push(s, t); this.run = true; this.tm = setInterval(() => this.tick(), 40); this.tick(); }
  nodes() { if (this.g || !this.S.ctx) return; const C = this.S.ctx; this.S.bus('org', { g: 1, wet: .42, pan: 0 }); this.g = C.createGain(); this.g.gain.value = this.vio * LOUD; this.g.connect(this.S.out); }
  push([k, a, z], t) { const P = PART[k], s = { k, P, a, z, t0: t, i: P.N.findIndex((e) => e.b >= a - 1e-6), notes: [], at: (b) => s.t0 + tm(P, b) - tm(P, a) }; s.t1 = s.at(z); this.q.push(s); if (this.tape && this.use) this.roll(s); return s.t1; }
  roll(s) { const C = this.S.ctx, b = this.buf[s.P.id]; if (!b) return; const n = C.createBufferSource(), g = C.createGain(), t = Math.max(s.t0, C.currentTime + .005); n.buffer = b; n.connect(g); g.connect(this.g); g.gain.setValueAtTime(0, 0); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .02); n.start(t, tm(s.P, s.a) - s.P.cut + t - s.t0); s.src = { n, g }; this.trim(s); }
  trim(s) { if (!s.src) return; const { n, g } = s.src, z = s.t1; try { g.gain.setTargetAtTime(0, z - .01, .03); n.stop(z + .25); } catch (e) { /* 이미 끝남 */ } }
  // 소리 없이 가던 화면에 뒤늦게 소리가 준비되면 지금 자리부터 울려요. 소리 장치가 꺼지면 다시 화면의 시계로 가요
  mute() { const d = performance.now() / 1000 - this.S.now; this.use = false; for (const s of this.q) { s.t0 += d; s.t1 += d; s.src = null; } }
  late() { const d = this.S.now - performance.now() / 1000; this.use = true; this.nodes(); for (const s of this.q) { s.t0 += d; s.t1 += d; const n = this.S.now; while (s.i < s.P.N.length && s.at(s.P.N[s.i].b) < n) s.i++; if (this.tape && s.t1 > n) this.roll(s); } }
  // 다음 마디 첫 박에서 다른 자리로 옮겨 가요
  jump(segs, { loop = null, onend = null } = {}) { const n = this.now(), c = this.q.find((s) => s.t1 > n + .28) || this.q[this.q.length - 1]; let z = c.a; while (z < c.z && c.at(z) < n + .28) z = (Math.floor(z / 4) + 1) * 4; z = Math.min(z, c.z); c.z = z; c.t1 = c.at(z); this.trim(c); for (const s of this.q.splice(this.q.indexOf(c) + 1)) this.kill(s); this.loop = loop; this.onend = onend; let t = c.t1; for (const s of segs) t = this.push(s, t); this.tick(); return c.t1; }
  tick() {
    if (!this.run) return; this.tend(); if (this.use && this.S.deaf) this.mute(); if (!this.use && this.can(this.tape, this.q.map((s) => s.k))) this.late(); const n = this.now(), lim = n + .24;
    for (const s of this.q) { if (s.t0 > lim) break; const N = s.P.N; while (s.i < N.length && N[s.i].b < s.z - 1e-6 && s.at(N[s.i].b) <= lim) this.sing(N[s.i++], s); }
    const l = this.q[this.q.length - 1]; if (this.loop && l.t1 < n + 3) this.push(this.loop, l.t1); else if (!this.loop && l.t1 < n - .05) { this.stop(false); const f = this.onend; this.onend = null; if (f) f(); return; } while (this.q.length > 1 && this.q[0].t1 < n - 1.5) this.q.shift();
  }
  // 관 하나는 한 번에 한 음만 내요. 같은 관을 다른 성부가 다시 치면 앞의 음은 거기서 끊고, 더 길게 누르던 쪽의 끝까지 이어요
  sing(e, s) { const pipe = (x) => { const k = this.seat(x, s); return k && [k, k === 'f' || k === 'F' ? low(x.m) : x.m]; }, me = pipe(e); if (!me || !this.use) return; const t = s.at(e.b), end = (x) => x.b + x.d, same = s.P.N.filter((x) => x !== e && x.b < end(e) - 1e-6 && end(x) > e.b + 1e-6).map((x) => [x, pipe(x)]).filter(([, p]) => p && p[1] === me[1]);
    for (const [id, v] of REG[me[0]]) { let z = end(e), cut = 1e9, skip = false; for (const [x, p] of same) { if (!REG[p[0]].some((r) => r[0] === id)) continue; if (x.b > e.b + 1e-6) cut = Math.min(cut, x.b); else { z = Math.max(z, end(x)); if (x.b > e.b - 1e-6 && s.P.N.indexOf(x) < s.P.N.indexOf(e)) skip = true; } } if (skip) continue; const len = (s.at(Math.min(z, cut, s.z)) - t) * (cut < z ? .97 : e.d <= .25 ? .96 : .9), n = this.S.play(id, me[1], { t, dur: len, v: v * .82, bus: 'org' }); if (n) s.notes.push(n); } }
  kill(s, t = .06) { for (const n of s.notes) n.stop(0, true); if (s.src) { try { s.src.g.gain.cancelScheduledValues(0); s.src.g.gain.setTargetAtTime(0, this.S.now, t); s.src.n.stop(this.S.now + t * 6); } catch (e) { /* 이미 끝남 */ } } }
  stop(cut = true) { clearInterval(this.tm); if (cut) for (const s of this.q) this.kill(s); this.q = []; this.run = false; this.loop = null; if (cut) { this.S.cents = 0; this.onend = null; } }
  // 지금 울리는 음마다 f(음, 조각, 지난 몫 0~1)
  each(f) { const n = this.now(true); for (const s of this.q) { if (n < s.t0 - .02 || n > s.t1 + .02) continue; for (const e of s.P.N) { const a = s.at(e.b); if (e.b < s.a - 1e-6 || e.b >= s.z - 1e-6 || a > n) continue; const z = s.at(Math.min(e.b + e.d, s.z)); if (n < z) f(e, s, (n - a) / (z - a)); } } }
  // 지금부터 lo초~hi초 사이에 시작하는 음마다 f(음, 몇 초 뒤, 조각). lo가 음수면 조금 전에 울린 음도 줘요
  span(lo, hi, f) { const n = this.now(true); for (const s of this.q) { if (s.t0 > n + hi || s.t1 < n + lo) continue; for (const e of s.P.N) { if (e.b < s.a - 1e-6 || e.b >= s.z - 1e-6) continue; const d = s.at(e.b) - n; if (d >= lo && d < hi) f(e, d, s); } } }
}
