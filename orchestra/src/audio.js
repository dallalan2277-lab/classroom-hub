// 소리 엔진: 같은 박자 시계 위에서 악기 소리를 이어 주고, 쌓고, 크기를 재서 3D 빛·물결로 넘겨요.
import { LOOP, PAD, EIGHTH, CODE, THEME, WAVE } from './sound.js';

// 음높이가 뚜렷한 악기가 낼 수 있는 진동수(Hz)와, 주제를 몇 옥타브 옮겨 부는지. 여기 없는 타악기는 한 주기가 없어서 잰 토막을 그대로 써요.
const HZ = { piccolo: [500, 2700, 2], flute: [240, 2200, 0], oboe: [220, 1500, 0], clarinet: [135, 1500, 0], bassoon: [55, 520, -1], violin: [185, 1900, 0], viola: [120, 1050, -1], cello: [60, 620, -2], bass: [38, 280, -2], harp: [60, 1900, 0], horn: [80, 720, -1], trumpet: [155, 1150, 0], trombone: [75, 540, -1], tuba: [40, 320, -2], timpani: [60, 260], xylophone: [340, 2700, 1] };

const HIGH = new Set(['triangle', 'tambourine', 'cymbals', 'whip', 'castanets']); // 높은 소리가 생명이라 저사양에서도 그대로 풀어요
export class Sound extends EventTarget {
  constructor(base) { super(); this.base = base; this.v = new Map(); this.buf = new Map(); this.order = []; this.muted = false; this.vol = 1; this.max = 14; this.t0 = 0; this.ep = 0; }
  // 첫 손짓에서 한 번: 아이폰·아이패드 무음 스위치에서도 들리게
  async unlock() {
    if (!this.ctx) {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* 옛 기기 */ }
      const C = this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      C.onstatechange = () => { if (C.state !== 'running') this.dispatchEvent(new Event('halt')); }; const lim = C.createDynamicsCompressor(); lim.threshold.value = -5; lim.ratio.value = 14; lim.attack.value = .003; lim.release.value = .18; lim.knee.value = 4;
      this.out = C.createGain(); this.out.gain.value = this.muted ? 0 : 1.15; this.out.connect(lim); lim.connect(C.destination); this.up = C.createGain(); this.up.connect(this.out);
      this.dry = C.createGain(); this.dry.connect(this.up); this.wet = C.createGain(); this.wet.gain.value = .34; const cv = C.createConvolver(); cv.buffer = room(C, this.lite ? 1.1 : 1.9); this.wet.connect(cv); cv.connect(this.up);
      if (!navigator.audioSession && /iP(ad|hone|od)|Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1) { const a = this.keep = new Audio(silent()); a.loop = true; a.play().catch(() => {}); }
    }
    // 전화·시리로 끊긴 뒤에는 resume이 끝내 안 돌아오는 기기가 있어서 오래 기다리지 않아요
    if (this.ctx.state !== 'running') { try { if (this.keep) this.keep.play().catch(() => {}); await Promise.race([this.ctx.resume(), new Promise((r) => setTimeout(r, 900))]); } catch (e) { /* 다시 누르면 켜져요 */ } }
    return this.ctx.state === 'running';
  }
  get on() { return !!this.ctx && this.ctx.state === 'running'; }
  mute(m) { this.muted = m; if (this.out) this.out.gain.setTargetAtTime(m ? 0 : 1.15, this.ctx.currentTime, .03); }
  url(kind, id, n = '') { return `${this.base}a/${kind}${CODE[id]}${n}.m4a?v=5`; } // 소리 파일을 바꾸면 숫자를 올려요(예전에 받아 둔 소리와 섞이지 않게)
  // 자유 연주에 들어갈 때: 풀어 둔 소리를 비워 자리를 내주고(shut), 그동안 학습 쪽 소리는 켜지지 않아요
  flush() { this.buf.clear(); this.order = []; }
  async load(kind, id, n = '') {
    if (!this.ctx) await this.unlock(); const k = kind + id + n; let b = this.buf.get(k); if (b) { this.order = this.order.filter((x) => x !== k); this.order.push(k); return b; }
    b = (async () => { const r = await fetch(this.url(kind, id, n)); if (!r.ok) throw new Error('소리 파일 ' + r.status); const a = await r.arrayBuffer(), D = this.low && kind === 'b' && !HIGH.has(id) ? (this.oc = this.oc || new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 24000)) : this.ctx; return await new Promise((ok, no) => { const p = D.decodeAudioData(a, ok, no); if (p && p.catch) p.catch(no); }); })();
    this.buf.set(k, b); this.order.push(k); while (this.order.length > this.max) { const o = this.order.find((x) => ![...this.v.values()].some((v) => v.key === x) && x !== k); if (!o) break; this.order = this.order.filter((x) => x !== o); this.buf.delete(o); }
    try { return await b; } catch (e) { this.buf.delete(k); this.order = this.order.filter((x) => x !== k); this.dispatchEvent(new CustomEvent('fail', { detail: { id, error: e } })); throw e; }
  }
  // ---- 반복 소리(주제 t, 합주 파트 b): 모두 같은 시계를 따라가요
  start() { this.t0 = this.ctx.currentTime + .08; }
  get pos() { if (!this.on || !this.t0) return 0; return (((this.ctx.currentTime - this.t0) % LOOP) + LOOP) % LOOP; }
  get beat() { return this.pos / EIGHTH; }
  node(id, key) { const C = this.ctx, g = C.createGain(), a = C.createAnalyser(), p = C.createStereoPanner ? C.createStereoPanner() : null; a.fftSize = HZ[id] && HZ[id][0] < 110 ? 2048 : 1024; a.smoothingTimeConstant = 0; g.gain.value = 0; g.connect(a); if (p) { g.connect(p); p.connect(this.dry); } else g.connect(this.dry); const w = C.createGain(); w.gain.value = 1; g.connect(w); w.connect(this.wet); return { id, key, g, a, p, w, lv: 0, st: 1, d: new Float32Array(a.fftSize) }; }
  // 두 채널 파일은 채널마다 3dB 작게 담겨 있어서, 울림으로 보내는 몫과 빛의 크기를 그만큼 되돌려요
  feed(v, b) { v.st = b.numberOfChannels > 1 ? Math.SQRT2 : 1; v.w.gain.value = v.st; }
  async loop(kind, id, { g = 1, fade = .07, only = false } = {}) {
    if (this.shut) return null;
    const ep = this.ep; await this.unlock(); const k = kind + id; const tok = this.tok = (this.tok || 0) + 1; const cur = this.v.get(k); if (cur && !cur.dead) { if (only) this.hush(k, fade); this.ramp(cur, g, fade); return cur; }
    const b = await this.load(kind, id); if (this.ep !== ep || (only && this.tok !== tok)) return null; const again = this.v.get(k); if (again && !again.dead) { this.ramp(again, g, fade); return again; }
    const first = ![...this.v.values()].some((v) => v.loop && !v.dead) ? .05 : 0; if (first) this.start(); const C = this.ctx, v = this.node(id, k), s = C.createBufferSource(); s.buffer = b; this.feed(v, b); s.loop = true; s.loopStart = PAD; s.loopEnd = PAD + LOOP; s.connect(v.g); const at = Math.max(C.currentTime + .012, this.t0), off = (((at - this.t0) % LOOP) + LOOP) % LOOP; s.start(at - first, PAD + off - first); /* 조용하다가 시작할 때는 조금 먼저 틀어서, 켜지는 동안 첫 타격이 묻히지 않게 */ v.s = s; v.loop = true; v.kind = kind; this.v.set(k, v); if (only) this.hush(k, fade); this.ramp(v, g, first ? .035 : fade, at - first); this.dispatchEvent(new CustomEvent('change')); return v;
  }
  ramp(v, g, fade = .07, at) { const t = at || this.ctx.currentTime; v.gain = g; v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(g, t, fade / 2.4); }
  // 켜 둔 소리를 k배로(비춘 악기만 크게)
  swell(kind, id, k, fade = .5) { const v = this.v.get(kind + id); if (!v || v.dead || !this.on) return; if (v.g0 == null) v.g0 = v.gain; this.ramp(v, v.g0 * k, fade); }
  // 몇 악기만 울릴 때 전체를 k배로(합주)
  lift(k, t = .3) { if (this.up) this.up.gain.setTargetAtTime(k, this.ctx.currentTime, t / 2.4); }
  hush(but, fade = .07) { for (const [k, v] of this.v) if (k !== but && !v.dead) this.kill(k, fade); }
  kill(k, fade = .12) { const v = this.v.get(k); if (!v || v.dead) return; v.dead = true; this.v.delete(k); this.v.set(k + ':' + Math.random(), v); if (!this.on) v.g.disconnect(); /* 끊긴 채 멈추면 돌아왔을 때 꼬리가 새지 않게 */ this.ramp(v, 0, fade); try { v.s.stop(this.ctx.currentTime + fade * 3 + .05); } catch (e) { /* 이미 멈춤 */ } /* 끝나기를 기다리는 쪽(clip의 done)도 꼭 깨워요 */ const end = v.s.onended, bye = () => { v.s.onended = null; for (const [q, x] of this.v) if (x === v) this.v.delete(q); try { v.g.disconnect(); v.w.disconnect(); v.p && v.p.disconnect(); } catch (e) { /* */ } end && end(); }; if (this.on) v.s.onended = bye; else bye(); this.dispatchEvent(new CustomEvent('change')); }
  stop(kind, id, fade = .16) { this.kill(kind + id, fade); }
  stopAll(fade = .18) { this.ep++; this.tok = (this.tok || 0) + 1; if (!this.ctx) return; for (const k of [...this.v.keys()]) this.kill(k, fade); }
  has(kind, id) { const v = this.v.get(kind + id); return !!v && !v.dead; }
  // ---- 한 번만 울리는 소리(귀 연습 구절)
  async clip(id, n, { g = 1, key, stop = true, kind = 'p', at } = {}) {
    if (this.shut) return null; const ep = this.ep; await this.unlock(); const tok = this.tok = (this.tok || 0) + 1; const b = await this.load(kind, id, n); if (this.ep !== ep || (stop && this.tok !== tok)) return null; if (stop) for (const k of [...this.v.keys()]) this.kill(k, .06);
    const C = this.ctx, v = this.node(id, kind + id + n), s = C.createBufferSource(); s.buffer = b; this.feed(v, b); s.connect(v.g); v.g.gain.value = g; v.s = s; v.as = key; const k = kind + id + n; this.v.set(k, v); v.t0 = Math.max(at || 0, C.currentTime + .02); s.start(v.t0); /* at: 여럿을 같은 순간에 켤 때 */ this.dispatchEvent(new CustomEvent('change'));
    v.done = new Promise((ok) => { s.onended = () => { for (const [q, x] of this.v) if (x === v) this.v.delete(q); try { v.g.disconnect(); v.w.disconnect(); v.p && v.p.disconnect(); } catch (e) { /* */ } this.dispatchEvent(new CustomEvent('change')); ok(!v.dead); }; }); return v;
  }
  // 한 번만 울리는 소리가 몇 초째인지(없으면 -1)
  now(kind, id) { const v = this.v.get(kind + id); return v && !v.dead && this.on && v.t0 ? this.ctx.currentTime - v.t0 : -1; }
  // ---- 문 열기: 네 악기군 파일을 한꺼번에(각각의 크기를 따로 재요)
  file(j) { return fetch(`${this.base}a/i${j}.m4a`).then((r) => { if (!r.ok) throw new Error('소리 파일'); return r.arrayBuffer(); }); }
  // 첫 화면에서는 누르기 전에 이 네 파일부터 받아 둬요(악기 모형은 그다음). 다 왔거나 12초가 지나면 풀려요
  preload() { this.pre = [0, 1, 2, 3].map((j) => this.file(j).catch(() => null)); return Promise.race([Promise.all(this.pre), new Promise((r) => setTimeout(r, 12000))]); }
  async intro() {
    if (this.shut) return null;
    const ep = this.ep; await this.unlock(); const C = this.ctx, B = await Promise.all([0, 1, 2, 3].map(async (j) => { const p0 = this.pre && await this.pre[j], a = p0 ? p0.slice(0) : await this.file(j); return await new Promise((ok, no) => { const p = C.decodeAudioData(a, ok, no); if (p && p.catch) p.catch(no); }); })); if (this.ep !== ep) return null; const at = C.currentTime + .1; let last;
    B.forEach((b, j) => { const v = this.node('F' + j, 'i' + j), s = C.createBufferSource(); s.buffer = b; s.connect(v.g); v.g.gain.value = 1; v.s = s; this.v.set('i' + j, v); s.start(at); s.onended = () => { this.v.delete('i' + j); }; last = v; }); this.dispatchEvent(new CustomEvent('change')); return { time: () => C.currentTime - at, dur: last.s.buffer.duration };
  }
  // 화면에서 악기가 선 자리에 맞춰 왼쪽·오른쪽, 가깝고 먼 느낌
  place(id, pan, near = 1) { if (!this.on) return; for (const v of this.v.values()) if (v.id === id && v.p) { const t = this.ctx.currentTime; v.p.pan.setTargetAtTime(Math.max(-.85, Math.min(.85, pan)), t, .12); v.w.gain.setTargetAtTime((1.5 - near * .8) * v.st, t, .2); } }
  // 지금 울리는 크기 0~1 (3D 빛과 물결로)
  levels(out = {}) {
    for (const k in out) out[k] = 0; if (!this.on) return out;
    for (const v of this.v.values()) { v.a.getFloatTimeDomainData ? v.a.getFloatTimeDomainData(v.d) : 0; let s = 0; for (let n = v.d.length, i = n - 1024; i < n; i += 2) s += v.d[i] * v.d[i]; const r = Math.sqrt(s / 512) * v.st, l = Math.min(1, Math.pow(r * 6.2, .72)); v.lv = l > v.lv ? l : v.lv * .93 + l * .07; const key = v.as || v.id; out[key] = Math.max(out[key] || 0, v.lv < .02 ? 0 : v.lv); }
    return out;
  }
  // 지금 크게 울리는, 음높이가 뚜렷한 악기 n개
  loud(n = 3) { return [...new Set([...this.v.values()].filter((v) => !v.dead && v.lv > .04 && HZ[v.id]).sort((a, b) => b.lv - a.lv).map((v) => v.id))].slice(0, n); }
  // 지금 울리는 소리에서 한 주기만 잘라 256점(-1~1)으로. 음높이가 뚜렷하지 않은 타악기는 null
  wave(id) {
    if (!this.on || !HZ[id]) return null; let v = null; for (const q of this.v.values()) if (!q.dead && q.id === id && (!v || q.lv > v.lv)) v = q; if (!v || v.lv < .03 || !v.a.getFloatTimeDomainData) return null;
    const x = v.d, n = x.length, R = this.ctx.sampleRate; v.a.getFloatTimeDomainData(x); const P = period(x, R, HZ[id], v.kind === 't' ? this.note() * Math.pow(2, HZ[id][2]) : 0); if (!P) return v.wv || null; v.hz = R / P;
    // 오르며 0을 지나는 곳 가운데 앞 그림(처음엔 잰 평균 모양)과 가장 닮은 데서 시작해요 → 모양이 옆으로 튀지 않아요
    let m = 0; const L = Math.floor(P); for (let i = 0; i < L; i++) m += x[i]; m /= L; const at = (t) => { const i = Math.max(1, Math.min(n - 3, Math.floor(t))), f = t - i, a = x[i - 1], b = x[i], c = x[i + 1], d = x[i + 2]; return b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))) - m; };
    const ref = v.wv || shape(id); let best = -1e9, s0 = 1; for (let i = 1, e = Math.min(1 + L, n - 3 - L); i <= e; i++) if (x[i - 1] < m && x[i] >= m) { const z = i - (x[i] - m) / (x[i] - x[i - 1] || 1); let c = 0; for (let j = 0; j < 256; j += 8) c += ref[j] * at(z + j / 256 * P); if (c > best) { best = c; s0 = z; } }
    const K = Math.max(1, Math.min(4, Math.floor((n - 3 - s0) / P))), o = new Float32Array(256); let mx = 1e-6; for (let j = 0; j < 256; j++) { let s = 0; for (let k = 0; k < K; k++) s += at(s0 + (k + j / 256) * P); o[j] = s; mx = Math.max(mx, Math.abs(s)); }
    let m2 = 1e-6; for (let j = 0; j < 256; j++) { o[j] = o[j] / mx * .6 + (v.wv ? v.wv[j] : o[j] / mx) * .4; m2 = Math.max(m2, Math.abs(o[j])); } for (let j = 0; j < 256; j++) o[j] /= m2; return v.wv = o;
  }
  // 주제가 흐르는 지금 박자의 음(Hz)
  note() { const b = this.beat, q = THEME.find((t) => b >= t[0] && b < t[0] + t[1]); return q ? 440 * Math.pow(2, (q[2] - 69) / 12) : 0; }
}
// 자기상관으로 한 주기 길이(표본 수) 찾기. 악보의 음(hint)을 알면 그 ±20%에서 먼저, 뚜렷하지 않으면 옥타브 자리에서도 봐요
function period(x, R, [lo, hi], hint) {
  const n = x.length, a = Math.max(8, R / hi), z = Math.min(n * .66, R / lo), W = Math.min(720, Math.floor(n - z - 2)), oct = (L) => (hint ? [0, -1, 1, -2, 2].find((k) => Math.abs(R / L / (hint * Math.pow(2, k)) - 1) < .2) : 9);
  const nc = (L) => { let c = 0, p = 1e-9, q = 1e-9; for (let i = 0; i < W; i += 2) { const u = x[i], w = x[i + L]; c += u * w; p += u * u; q += w * w; } return c / Math.sqrt(p * q); };
  const V = []; let top = 0, me = null; for (let L = Math.floor(a); L <= z; L += L < 48 ? 1 : Math.ceil(L / 60)) { const k = oct(L); if (k == null) continue; const c = nc(L); V.push([L, c]); if (c > top) top = c; if (!k && (!me || c > me[1])) me = [L, c]; } if (top < .5) return 0;
  const V0 = me && me[1] > top * .82 ? me : V.find((q, j) => q[1] >= top * .93 && (!V[j + 1] || V[j + 1][1] <= q[1])); if (!V0) return 0; let [L, c] = V0; for (const d of [-1, 1]) for (let k = L + d, m = 0; m < 9 && k > 6 && k < z + 8; k += d, m++) { const e = nc(k); if (e > c) { c = e; L = k; } else break; }
  const l = nc(L - 1), r = nc(L + 1), D = l - 2 * c + r; return L + (D ? Math.max(-.5, Math.min(.5, .5 * (l - r) / D)) : 0);
}
// 미리 재 둔 평균 파형(256점)
const SH = {}; function shape(id) { if (SH[id]) return SH[id]; const w = WAVE[id] || { h: [1], p: [0] }, o = new Float32Array(256); for (let i = 0; i < 256; i++) for (let k = 0; k < w.h.length; k++) o[i] += w.h[k] * Math.sin(2 * Math.PI * (k + 1) * i / 256 + (w.p[k] || 0)); return SH[id] = o; }
// 연주 공간의 울림(직접 계산한 잔향)
function room(C, sec) { const n = Math.floor(C.sampleRate * sec), b = C.createBuffer(2, n, C.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { const t = i / C.sampleRate, a = Math.exp(-t * 6.2 / sec) * (t < .012 ? 0 : 1), k = .5 - .34 * Math.min(1, t / sec); lp += ((Math.random() * 2 - 1) - lp) * k; d[i] = lp * a * .34; } for (const [t, g] of [[.013, .5], [.021, .36], [.029, .3], [.041, .22], [.057, .16]]) d[Math.floor((t + c * .0017) * C.sampleRate)] += g * .5; } return b; }
function silent() { const n = 800, b = new Uint8Array(44 + n), w = (o, s) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); }, v = new DataView(b.buffer); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); let s = ''; b.forEach((x) => { s += String.fromCharCode(x); }); return 'data:audio/wav;base64,' + btoa(s); }
