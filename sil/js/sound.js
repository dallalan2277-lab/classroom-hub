// 소리 엔진: 진짜 하프시코드·오르간을 음 하나씩 녹음한 소리 은행을 치고, 진짜 연주 녹음을 같은 시계로 틀어요.
const V = 2; // 소리 파일을 바꾸면 숫자를 올려요(예전에 받아 둔 소리와 섞이지 않게)
// 프롤로그의 소리는 여기(a/*.mp3)에, 활동의 소리는 baroque/a의 것을 그대로 받아 써요. 두 번 넣지 않아요
const OWN = { hf: 1, corte: 1, 'crossing/va': 1, 'crossing/vb': 1 }, file = (id, ext) => (OWN[id] ? `a/${id}.${ext || 'mp3'}` : `../baroque/a/${id}.${ext || 'm4a'}?v=${V}`);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// 성부마다 앉는 자리(왼쪽 -1 ~ 오른쪽 1): 귀로 가려듣기 쉽게
const PAN = { up: -.18, in: .38, in2: -.45, low: .06, bell: .1, s: -.42, a: .4, t: .18, b: -.12, tu1: .3, tu2: .5, tu3: .2 };
export class Sound extends EventTarget {
  constructor(base) { super(); this.base = base; this.banks = {}; this.recs = {}; this.buses = {}; this.live = new Set(); this.muted = false; this.vol = 1.9; this.lite = false; this.cents = 0; }
  get on() { return this.deaf || (!!this.ctx && this.ctx.state === 'running'); }
  get now() { return this.deaf ? performance.now() / 1000 : this.ctx ? this.ctx.currentTime : 0; }
  // 소리 장치가 끝내 안 켜지는 기기: 소리 없이 시계만 가요. 다시 소리를 켜 보면 꺼져요
  deafen(x) { this.deaf = x; this.dispatchEvent(new Event('mute')); }
  // 지금 귀에 닿는 시각(블루투스 스피커처럼 늦게 나는 만큼 뺌): 화면은 이 시계를 따라가요
  get heard() { const C = this.ctx; return this.deaf ? this.now : C ? C.currentTime - clamp((C.outputLatency || 0) + (C.baseLatency || 0), 0, .4) : 0; }
  async unlock() {
    if (this.deaf) return true;
    if (!this.ctx) {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* 옛 기기 */ }
      const C = this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      C.onstatechange = () => { if (C.state !== 'running') this.dispatchEvent(new Event('halt')); };
      const lim = C.createDynamicsCompressor(); lim.threshold.value = -4; lim.ratio.value = 12; lim.attack.value = .004; lim.release.value = .16; lim.knee.value = 5;
      this.out = C.createGain(); this.out.gain.value = this.muted ? 0 : this.vol; this.out.connect(lim); lim.connect(C.destination);
      this.dry = C.createGain(); this.dry.connect(this.out); this.wet = C.createGain(); this.wet.gain.value = .5;
      const cv = this.cv = C.createConvolver(); cv.normalize = false; cv.buffer = hall(C, this.wide = this.lite ? 1.2 : 2.4); this.wet.connect(cv); cv.connect(this.out);
      this.an = C.createAnalyser(); this.an.fftSize = 1024; this.an.smoothingTimeConstant = 0; this.out.connect(this.an); this.ad = new Float32Array(1024);
      if (!navigator.audioSession && /iP(ad|hone|od)|Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1) { const a = this.keep = new Audio(silent()); a.loop = true; a.play().catch(() => {}); }
    }
    if (this.ctx.state !== 'running') { try { if (this.keep) this.keep.play().catch(() => {}); await Promise.race([this.ctx.resume(), new Promise((r) => setTimeout(r, 900))]); } catch (e) { /* 다시 누르면 켜져요 */ } }
    return this.on;
  }
  // 가벼운 화면: 울림을 짧게 하고, 이 장에서 안 쓰는 소리는 기억에서 비워요(다시 필요하면 load가 받아 와요). 장을 옮겨 조용할 때 불러요
  trim() { const w = this.lite ? 1.2 : 2.4; if (this.cv && this.wide !== w) this.cv.buffer = hall(this.ctx, this.wide = w); if (!this.lite) return; const L = Object.keys(this.banks).filter((k) => this.banks[k].v).sort((a, b) => (this.banks[b].at || 0) - (this.banks[a].at || 0)); for (const k of L.slice(3)) delete this.banks[k]; }
  mute(m) { this.muted = m; if (!m) this.deaf = false; if (this.out) this.out.gain.setTargetAtTime(m ? 0 : this.vol, this.ctx.currentTime, .03); this.dispatchEvent(new Event('mute')); }
  // 전체 크기 0~1(진짜 연주가 화면을 숨쉬게 할 때)
  level() { if (!this.on || this.deaf) return 0; this.an.getFloatTimeDomainData(this.ad); let s = 0; for (let i = 0; i < 1024; i += 2) s += this.ad[i] * this.ad[i]; return Math.min(1, Math.sqrt(s / 512) * 4.5); }
  // 20초 안에 답이 없거나, 받기 시작한 뒤 60초가 지나도 다 못 받으면 못 받은 것으로 보고 다시 해 볼 수 있게 해요
  fetch(u, as = 'arrayBuffer') { const c = window.AbortController ? new AbortController() : null; let t = setTimeout(() => c && c.abort(), 20000); return fetch(this.base + u , c ? { signal: c.signal } : {}).then((r) => { if (!r.ok) throw new Error('소리 파일 ' + r.status); clearTimeout(t); t = setTimeout(() => c && c.abort(), 60000); return r[as](); }).finally(() => clearTimeout(t)); }
  // 통로 크기를 모두 제자리로(장을 옮길 때)
  level1() { for (const k in this.buses) this.buses[k].set(1, .02); }
  decode(a) { return new Promise((ok, no) => { const p = this.ctx.decodeAudioData(a, ok, no); if (p && p.catch) p.catch(no); }); }
  // 받기만 먼저(누르기 전에도 됨)
  warm(...ids) { for (const id of ids) this.raw(id).catch(() => {}); }
  raw(id) { this.rw = this.rw || {}; return this.rw[id] || (this.rw[id] = Promise.all([this.fetch(file(id, 'json'), 'json'), this.fetch(file(id))]).catch((e) => { delete this.rw[id]; throw e; })); }
  bank(id) {
    if (this.deaf) return Promise.resolve(null);
    return this.banks[id] || (this.banks[id] = (async () => {
      await this.unlock(); const [j, a] = await this.raw(id), b = await this.decode(a.slice(0)); delete this.rw[id];
      // 앞머리의 '딱' 신호가 실제로 놓인 자리로 기기마다 다른 풀기 지연을 바로잡아요
      const d = b.getChannelData(0), n = Math.floor(b.sampleRate * .19); let k = 0; for (let i = 1; i < n; i++) if (Math.abs(d[i]) > Math.abs(d[k])) k = i;
      const off = Math.abs(d[k]) > .2 ? k / b.sampleRate - j.click : 0; return this.banks[id].v = { id, b, j, off: Math.abs(off) < .12 ? off : 0 };
    })().catch((e) => { delete this.banks[id]; this.dispatchEvent(new CustomEvent('fail', { detail: e })); throw e; }));
  }
  ready(id) { return this.deaf || !!(this.banks[id] && this.banks[id].v); }
  // 성부마다 하나씩 쓰는 통로: 크기·좌우·울림
  bus(id, { g = 1, pan = PAN[id] || 0, wet = .3 } = {}) {
    if (this.buses[id]) return this.buses[id]; const C = this.ctx, i = C.createGain(), g0 = C.createGain(), p = C.createStereoPanner ? C.createStereoPanner() : null, w = C.createGain();
    g0.gain.value = g; w.gain.value = wet; i.connect(g0); if (p) { p.pan.value = pan; g0.connect(p); p.connect(this.dry); p.connect(w); } else { g0.connect(this.dry); g0.connect(w); } w.connect(this.wet);
    return this.buses[id] = { i, g: g0, p, w, set: (x, t = .06) => g0.gain.setTargetAtTime(x, C.currentTime, t), pan: (x, t = .08) => p && p.pan.setTargetAtTime(clamp(x, -1, 1), C.currentTime, t), wet: (x) => w.gain.setTargetAtTime(x, C.currentTime, .1) };
  }
  // 음 하나. dur가 없으면 stop()할 때까지. 돌려주는 것: { stop(t), glide(midi,t,sec), gain(v,sec) }
  play(id, midi, { t = 0, dur = 0, v = .8, bus = 'main', cents = 0, soft = 0 } = {}) {
    const K = this.banks[id] && this.banks[id].v; if (!K || !this.on || this.deaf) return null; const C = this.ctx; this.banks[id].at = C.currentTime; const at = Math.max(t, C.currentTime + .003), L = K.j.n; let e = L[0]; for (const q of L) if (Math.abs(q.m - midi) < Math.abs(e.m - midi)) e = q; v *= (e.g || 1) * (bus === 'low' && Math.round(midi) === 51 ? 1.6 : 1) * (bus === 'low' ? (K.j.k === 'pipe' ? 1.12 : .62) : 1); // 낮은 자리에서는 뜯는 소리가 멜로디보다 먼저 들리지 않게
    if (this.live.size > (this.lite ? 28 : 56)) { let o = null; for (const n of this.live) if (!o || (n.z || 1e9) < (o.z || 1e9)) o = n; o && o.stop(0, true); } // 가장 먼저 끝날 음부터 비워요
    const s = C.createBufferSource(), g = C.createGain(), pipe = K.j.k === 'pipe', B = this.bus(bus), rate = (m) => Math.pow(2, (m - e.m + (cents + this.cents) / 100) / 12), st = e.s + K.off; s.buffer = K.b; s.playbackRate.value = rate(midi);
    g.gain.value = 0; g.gain.setValueAtTime(soft ? 0 : v, at); if (soft) g.gain.linearRampToValueAtTime(v, at + soft); s.connect(g); g.connect(B.i);
    if (pipe) { s.loop = true; s.loopStart = st + e.a; s.loopEnd = st + e.b; s.start(at, st); } else s.start(at, st, e.d);
    const n = { at, midi, id, v, dead: false,
      // now: 이미 끝날 때가 정해진 음도 지금 끊어요(자리 비움·장 넘김). 아직 안 난 음은 아예 안 나게 해요
      stop: (x, now) => { if (n.dead && !now) return; const had = n.dead; n.dead = true; if (now && had && n.z <= C.currentTime) return; n.o && n.o(); if (now && at > C.currentTime) { g.gain.cancelScheduledValues(0); g.gain.setValueAtTime(0, C.currentTime); try { s.stop(); } catch (_) { /* */ } this.live.delete(n); return; } const z = n.z = Math.max(x || 0, C.currentTime + .002, at + .02), tau = pipe ? .018 : .035; g.gain.cancelScheduledValues(z); g.gain.setTargetAtTime(0, z, tau); try { s.stop(z + tau * 8); } catch (_) { /* 이미 끝남 */ } n.o = this.off(K, e, n.midi, z, v, B, rate); },
      glide: (m, x = 0, sec = .06) => { n.midi = m; s.playbackRate.setTargetAtTime(rate(m), Math.max(x, C.currentTime), sec / 3); },
      gain: (x, sec = .08) => { if (!n.dead) g.gain.setTargetAtTime(x, C.currentTime, sec / 3); } };
    s.onended = () => { this.live.delete(n); n.dead = true; try { g.disconnect(); } catch (_) { /* */ } }; this.live.add(n); if (dur) n.stop(at + dur); return n;
  }
  // 건반에서 손을 뗄 때 나는 진짜 소리(뜯개가 줄에 닿는 소리, 관에 남은 울림)
  off(K, e, midi, z, v, B, rate) {
    const C = this.ctx, J = K.j; let a, d, r = 1, k = v; if (J.k === 'pipe') { if (e.r == null) return; a = e.r; d = e.rd; r = rate(midi); } else { if (!J.rel || this.lite) return; let q = J.rel[0]; for (const x of J.rel) if (Math.abs(x.m - midi) < Math.abs(q.m - midi)) q = x; a = q.s; d = q.d; k = v * .7; }
    const s = C.createBufferSource(), g = C.createGain(); s.buffer = K.b; s.playbackRate.value = r; g.gain.value = k; s.connect(g); g.connect(B.i); s.start(z, a + K.off, d); s.onended = () => { try { g.disconnect(); } catch (_) { /* */ } }; return () => { if (z > C.currentTime) { g.gain.value = 0; try { s.stop(); } catch (_) { /* */ } } };
  }
  hush(t = 0) { for (const n of [...this.live]) n.stop(t, true); }
  // ---- 진짜 연주 녹음
  rec(id) { return this.recs[id] || (this.recs[id] = (async () => { await this.unlock(); const p = this.pre && this.pre[id], a = p ? await p : await this.fetch(file(id)); if (p) delete this.pre[id]; const b = await this.decode(a); const ks = Object.keys(this.recs); if (ks.length > (this.lite ? 2 : 4)) { const o = ks.find((x) => x !== id && !(this.cur && this.cur.id === x)); if (o) delete this.recs[o]; } return b; })().catch((e) => { delete this.recs[id]; this.dispatchEvent(new CustomEvent('fail', { detail: e })); throw e; })); }
  fetchRec(id) { this.pre = this.pre || {}; if (!this.pre[id] && !this.recs[id]) { this.pre[id] = this.fetch(file(id)); this.pre[id].catch(() => { delete this.pre[id]; }); } }
  async tape(id, { from = 0, to = 0, g = 1, fade = .03, onend } = {}) {
    const tk = this.tk = (this.tk || 0) + 1, b = await this.rec(id); if (this.tk !== tk || !this.on || this.deaf) return null; this.cur && this.cur.stop(.08); const C = this.ctx, s = C.createBufferSource(), a = C.createGain(), at = C.currentTime + .06; s.buffer = b; s.connect(a); a.connect(this.out); a.gain.value = 0; a.gain.setValueAtTime(0, at); a.gain.linearRampToValueAtTime(g, at + fade);
    const len = (to || b.duration) - from; s.start(at, from, len + .4); if (to) { a.gain.setValueAtTime(g, at + len); a.gain.linearRampToValueAtTime(0, at + len + .35); }
    const h = this.cur = { id, at, from, to: to || b.duration, dead: false, get pos() { return clamp(from + self.heard - at, from, this.to); }, gain: (x, t = .1) => a.gain.setTargetAtTime(x, C.currentTime, t / 3), stop: (t = .15) => { if (h.dead) return; h.dead = true; if (self.cur === h) self.cur = null; a.gain.cancelScheduledValues(C.currentTime); a.gain.setTargetAtTime(0, C.currentTime, t / 3); try { s.stop(C.currentTime + t * 2 + .05); } catch (_) { /* */ } } }; const self = this;
    s.onended = () => { const was = h.dead; h.dead = true; if (self.cur === h) self.cur = null; try { a.disconnect(); } catch (_) { /* */ } if (!was && onend) onend(); }; return h;
  }
  stopTape(t) { this.tk = (this.tk || 0) + 1; if (this.cur) this.cur.stop(t); }
}

// 박자 시계: events(b0,b1)이 그 사이에 시작하는 음을 돌려주면 제때 쳐요. 학생이 음을 옮기면 다음 음부터 바로 바뀌어요.
export class Seq {
  constructor(snd, { bpm = 60, events, loop = null, end = Infinity, onend } = {}) { Object.assign(this, { snd, bpm, events, loop, end, onend }); this.b0 = 0; this.t0 = 0; this.run = false; this.h = 0; this.notes = []; }
  start(from = 0, lead = .12) { this.stop(false); const s = this.snd; this.b0 = from; this.t0 = s.now + lead; this.h = from; this.run = true; this.tm = setInterval(() => this.tick(), 45); this.tick(); }
  stop(hush = true) { clearInterval(this.tm); if (this.run) this.b0 = this.beat; this.run = false; if (hush) for (const n of this.notes) n && n.stop(0, true); this.notes = []; }
  tempo(b) { if (!this.run) { this.bpm = b; return; } const h = this.h; this.t0 = this.at(h); this.b0 = h; this.bpm = b; }
  at(b) { return this.t0 + (b - this.b0) * 60 / this.bpm; }
  // 지금 귀에 들리는 박(되풀이하면 되풀이 안의 박)
  get raw() { return this.run ? Math.max(this.from0 || -9, this.b0 + (this.snd.heard - this.t0) * this.bpm / 60) : this.b0; }
  get beat() { const b = this.raw, L = this.loop; return L && b >= L[1] ? L[0] + (b - L[0]) % (L[1] - L[0]) : b; }
  tick() {
    if (!this.run) return; if (!this.snd.on) { this.stop(); return; } const s = this.snd, lim = Math.min(this.b0 + (s.now + .22 - this.t0) * this.bpm / 60, this.end); if (this.h < s.now && this.at(this.h) < s.now - .5) this.h = Math.max(this.h, this.b0 + (s.now - this.t0) * this.bpm / 60);
    while (this.h < lim) { const L = this.loop, a = this.h; let z = lim, d = 0; if (L) { const n = L[1] - L[0]; if (a >= L[0]) { d = Math.floor((a - L[0] + 1e-6) / n) * n; z = Math.min(z, L[1] + d); } } for (const e of this.events(a - d, z - d)) { const t = this.at(e.b + d) + (e.dt || 0), n = s.play(e.id, e.m, { t, dur: e.d ? e.d * 60 / this.bpm : 0, v: e.v == null ? .8 : e.v, bus: e.bus || 'main', cents: e.c || 0 }); if (n) { this.notes.push(n); e.on && e.on(n, t); } } this.h = z; }
    if (this.notes.length > 80) this.notes = this.notes.filter((n) => n.z == null || n.z > s.now); if (s.now > this.at(this.end)) { this.stop(false); this.onend && this.onend(); }
  }
}

// 돌로 지은 방의 울림을 직접 계산: 낮은 소리는 오래, 높은 소리는 일찍 사라져요
function hall(C, sec) {
  const R = C.sampleRate, n = Math.floor(R * sec), b = C.createBuffer(2, n, R); let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741824 - 1; };
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l1 = 0, l2 = 0; for (let i = 0; i < n; i++) { const t = i / R, x = rnd(); l1 += (x - l1) * .55; l2 += (x - l2) * .12; const up = Math.min(1, t / .035), lo = l2 * 1.7 * Math.exp(-t * 6.9 / sec), hi = (l1 - l2) * Math.exp(-t * 6.9 / (sec * .55)); d[i] = (lo + hi) * up * .075 * Math.min(1, (n - i) / (R * .2)); } for (const [t, g] of [[.011, .32], [.019, -.26], [.027, .22], [.038, -.17], [.053, .13], [.071, -.09]]) d[Math.floor((t + c * .0023) * R)] += g * .55; }
  return b;
}
function silent() { const n = 800, b = new Uint8Array(44 + n), w = (o, s) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); }, v = new DataView(b.buffer); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); let s = ''; b.forEach((x) => { s += String.fromCharCode(x); }); return 'data:audio/wav;base64,' + btoa(s); }
