// '무대를 바꾸는 줄'의 소리: 궁전의 음악과 항구의 음악(이 수업을 위해 고른 화음), 나무 바퀴와 돌과 신호 휘파람(녹음이 아니라 만든 소리)
import { Seq } from '../sound.js';
const PALACE = [[41, 57, 60, 65], [40, 55, 60, 64], [38, 57, 62, 65], [36, 57, 60, 64], [34, 58, 62, 65], [33, 57, 60, 65], [31, 58, 62, 67], [36, 55, 60, 64]], HARBOUR = [[43, 58, 62, 67], [39, 60, 63, 67], [41, 57, 60, 65], [38, 58, 62, 65], [39, 58, 63, 67], [36, 60, 63, 67], [38, 57, 62, 66], [38, 57, 60, 66]];
export class Works {
  constructor(S) { this.S = S; this.sea = false; this.due = false; this.tune = null; this.loop = null; }
  // ---- 음악. 하프시코드를 아직 못 받았으면 받는 대로 시작해요(tend). 세 박씩 여덟 마디를 되풀이해요
  play(sea = this.sea) { this.sea = sea; if (this.tune && this.tune.run) this.tune.tempo(sea ? 92 : 104); else { this.due = true; this.tend(); } }
  tend() { const { S } = this; if (!this.due || !S.on || !S.ready('hf')) return; this.due = false; this.tune = new Seq(S, { bpm: this.sea ? 92 : 104, events: (a, b) => this.bars(a, b), loop: [0, 24] }); this.tune.start(0, .1); }
  bars(a, b) { const out = []; for (let n = Math.floor(a / 3); n * 3 < b; n++) { const c = this.chord(n), add = (o, m, d, v) => { const t = n * 3 + o; if (t >= a && t < b) out.push({ b: t, m, d, v, id: 'hf' }); }; add(0, c[0], 2.8, .62); add(0, c[3] + (n & 1 ? 0 : 12), 1.2, .34); [1, 2, 3, 2, 1].forEach((k, i) => add(.5 + i * .5, c[k], .9, .30 + .05 * (i & 1))); } return out; }
  chord(n = Math.floor((this.tune && this.tune.run ? this.tune.beat : 0) / 3)) { return (this.sea ? HARBOUR : PALACE)[((n % 8) + 8) % 8]; }
  rest(cut = false) { this.due = false; if (this.tune) this.tune.stop(cut); }
  // ---- 나무 바퀴 구르는 소리. v 빠르기(0이면 멈춤)
  noise() { const C = this.S.ctx; if (this.b || !C) return this.b; const n = C.sampleRate * 2, b = C.createBuffer(1, n, C.sampleRate), d = b.getChannelData(0); let l = 0, x = 5; for (let i = 0; i < n; i++) { x = (x * 16807) % 2147483647; const r = x / 1073741824 - 1; l += (r - l) * .16; const tick = Math.max(0, Math.sin(i / C.sampleRate * 2 * Math.PI * 13)) ** 8; d[i] = l * (.55 + .9 * tick); } return this.b = b; }
  roll(v) {
    const { S } = this, C = S.ctx, k = Math.min(1, v); if (!C || S.deaf) return; let L = this.loop; if (k < .01) { if (!L) return; this.loop = null; L.g.gain.setTargetAtTime(0, C.currentTime, .05); L.s.stop(C.currentTime + .4); return; }
    if (!L) { const s = C.createBufferSource(), f = C.createBiquadFilter(), g = C.createGain(), w = C.createGain(); s.buffer = this.noise(); s.loop = true; f.type = 'lowpass'; f.frequency.value = 200; g.gain.value = 0; w.gain.value = .25; s.connect(f); f.connect(g); g.connect(S.out); g.connect(w); w.connect(S.wet); s.onended = () => { g.disconnect(); w.disconnect(); }; s.start(); L = this.loop = { s, f, g }; }
    L.g.gain.setTargetAtTime(k * .85, C.currentTime, .05); L.f.frequency.setTargetAtTime(170 + 620 * k, C.currentTime, .06);
  }
  // ---- 그림판과 돌이 멈추는 소리
  thud(v = 1) { const { S } = this, C = S.ctx; if (!C || !S.on || S.deaf) return; const t = C.currentTime, o = C.createOscillator(), g = C.createGain(); o.frequency.setValueAtTime(96, t); o.frequency.exponentialRampToValueAtTime(38, t + .16); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.55 * v, t + .006); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(g); g.connect(S.out); g.connect(S.wet); o.start(t); o.stop(t + .55); const s = C.createBufferSource(), k = C.createGain(); s.buffer = this.noise(); k.gain.setValueAtTime(.7 * v, t); k.gain.exponentialRampToValueAtTime(.001, t + .14); s.connect(k); k.connect(S.out); s.start(t, .3, .2); o.onended = () => { g.disconnect(); k.disconnect(); }; }
  // ---- 신호. 한 번 짧게, 한 번 길게 부는 휘파람
  whistle() { const { S } = this, C = S.ctx; if (!C || !S.on || S.deaf) return; const t0 = C.currentTime + .02; for (const [a, d, f0, f1] of [[0, .16, 1500, 1980], [.20, .42, 1760, 2060]]) { const o = C.createOscillator(), g = C.createGain(), m = C.createOscillator(), mg = C.createGain(), t = t0 + a; o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f1, t + d * .4); m.frequency.value = 22; mg.gain.value = 26; m.connect(mg); mg.connect(o.frequency); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .03); g.gain.setValueAtTime(.12, t + d - .05); g.gain.linearRampToValueAtTime(0, t + d); o.connect(g); g.connect(S.out); g.connect(S.wet); o.start(t); m.start(t); o.stop(t + d + .02); m.stop(t + d + .02); o.onended = () => g.disconnect(); } }
  hush() { this.rest(true); this.roll(0); }
}
