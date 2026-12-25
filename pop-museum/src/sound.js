/* 소리: 판(층 네 개가 같은 순간에 도는 되풀이)과 재생 기계(원통·유성기·카세트…의 소리 길) */
export const LAYERS = ['drum', 'bass', 'chord', 'mel'];
const PRE = .15, FADE = .03;
let ctx = null, out = null, limiter = null, pans = null, base = 'snd/';
/* 소리를 새로 포장해 공개할 때마다 올린다. 브라우저에 남은 옛 소리와 새 소리 목록이 섞이면 길이가 어긋난다 */ export const SND_V = 2;
const cache = new Map(), waiting = new Map(), CAP = 110e6;
export const setPans = (j, b) => { pans = j; if (b) base = b; };
export const info = (id, tag = 'ari') => pans?.[id]?.[tag];
/* 아직 없는 벌을 부르면 가까운 벌로 대신하고 콘솔에 남긴다(다 만들어지면 나오지 않아야 한다) */
export const near = (id, tag) => { if (info(id, tag)) return tag; const t = { nmix: ['mix'], new: ['nmix', 'ari'], mix: ['ari'] }[tag]?.find((x) => info(id, x)); if (t) console.warn(`판 ${id}/${tag} 없음 → ${t}`); return t || tag; };
export function ac() {
  if (ctx) return ctx; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* 없는 기기 */ }
  ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
  out = ctx.createGain(); limiter = ctx.createDynamicsCompressor(); limiter.threshold.value = -3; limiter.knee.value = 2; limiter.ratio.value = 12; limiter.attack.value = .002; limiter.release.value = .12; out.connect(limiter).connect(ctx.destination);
  /* 화면을 껐다 켜면 소리 장치가 잠들어 있을 수 있다. 소리는 안 나는데 '멈추기'가 떠 있지 않도록 울리던 것을 멈춘다 */ document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx.state !== 'running') { document.dispatchEvent(new Event('pan:sleep')); ctx.resume().catch(() => {}); } }); return ctx;
}
/* 아이패드는 손가락이 닿은 그 순간에만 소리 장치를 깨울 수 있다. 소리를 다 불러온 뒤에는 늦으므로, 무엇을 누르든 그때 깨워 둔다 */
if (typeof document !== 'undefined') for (const e of ['pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(e, () => { const c = ac(); if (c.state !== 'running') c.resume().catch(() => {}); }, { capture: true, passive: true });
/* 손가락이 닿은 순간 부른다. 잠든 소리 장치를 깨우고, 안 깨어나면 false */
export async function wake() { const c = ac(); if (c.state !== 'running') { try { await Promise.race([c.resume(), new Promise((r) => setTimeout(r, 1200))]); } catch { /* 아래에서 확인 */ } } return c.state === 'running'; }
const size = (b) => b.length * b.numberOfChannels * 4;
function keep(k, b) { cache.delete(k); cache.set(k, b); let sum = 0; for (const v of cache.values()) sum += size(v); for (const [q, v] of cache) { if (sum <= CAP || cache.size < 9) break; if (inUse.has(q)) continue; cache.delete(q); sum -= size(v); } return b; }
const inUse = new Map(), hold = (k, n) => { const v = (inUse.get(k) || 0) + n; if (v > 0) inUse.set(k, v); else inUse.delete(k); };
export function sample(name) {
  if (cache.has(name)) return Promise.resolve(keep(name, cache.get(name))); if (waiting.has(name)) return waiting.get(name);
  const p = fetch(base + name + '.m4a?v=' + SND_V).then((r) => { if (!r.ok) throw new Error('소리 파일 ' + r.status); return r.arrayBuffer(); }).then((a) => new Promise((ok, no) => ac().decodeAudioData(a, ok, no))).then((b) => keep(name, b)).finally(() => waiting.delete(name));
  waiting.set(name, p); return p;
}
const nm = (id, tag, key) => `${id}-${tag}-${key}`;
export const preload = (id, tag = 'ari', keys = LAYERS) => Promise.all(keys.filter((k) => info(id, tag)?.lay[k]).map((k) => sample(nm(id, tag, k))));

/* 판 하나를 돌리는 장치. slot마다 (판, 벌, 층 이름)을 끼운다. 자리는 마디로 재서 빠르기가 다른 판으로 갈아도 같은 대목이 이어진다 */
export class Deck {
  constructor() { this.slot = {}; this.on = { drum: true, bass: true, chord: true, mel: true }; this.src = {}; this.gain = {}; this.T0 = 0; this.len = 0; this.bars = 8; this.beats = 4; this.playing = false; this.rate = 1; this.subs = new Set(); this.turn = 0; this.media = null; }
  listen(f) { this.subs.add(f); return () => this.subs.delete(f); }
  say(what) { this.subs.forEach((f) => f(what, this)); }
  bus() { if (!this.vol) { this.vol = ac().createGain(); this.vol.connect(out); } return this.vol; }
  set(id, tag = 'ari', keys) { keys = keys || {}; tag = near(id, tag); const I = info(id, tag); if (!I) throw new Error('없는 판 ' + id + '/' + tag); this.id = id; this.tag = tag; this.slot = {}; for (const k of LAYERS) { const v = keys[k]; if (v === null) continue; if (Array.isArray(v)) { this.slot[k] = { id: v[0], tag: near(v[0], v[1] || tag), key: v[2] || k }; continue; } const key = v || k; if (I.lay[key]) this.slot[k] = { id, tag, key }; } this.bars = I.bars; this.beats = I.beats; this.bpm = I.bpm; this.nat = I.sec; return this; }
  async load() { await Promise.all(LAYERS.map((k) => this.slot[k] && sample(nm(this.slot[k].id, this.slot[k].tag, this.slot[k].key)))); return this; }
  /* 지금 자리: 0~1(한 바퀴). 멈춰 있으면 마지막 자리 */
  get at() { if (!this.playing) return this.rest || 0; const t = ac().currentTime - (ac().outputLatency || ac().baseLatency || 0); return t < this.T0 ? 0 : ((t - this.T0) / this.len) % 1; }
  get step() { return Math.floor(this.at * this.bars * this.beats * 4); }
  async play(from = 0) {
    /* 그사이 멈추거나 다시 눌렀으면 null, 소리 장치가 안 깨어나면 false */ const turn = ++this.turn; await this.load(); if (turn !== this.turn) return null; const up = await wake(); if (turn !== this.turn) return null; if (!up) return false; if (!LAYERS.some((k) => this.slot[k])) return null; /* 걸린 판이 없으면 길이를 셀 수 없어, 그대로 두면 다음 방의 듣기까지 망가진다 */
    this.cut(); const t = ac().currentTime + .06; this.len = this.nat / this.rate; this.T0 = t - from * this.len; for (const k of LAYERS) if (this.slot[k]) this.start(k, t, from); this.playing = true; this.media?.run(true); this.say('play'); return true;
  }
  start(k, t, from) {
    const s = this.slot[k], name = nm(s.id, s.tag, s.key), b = cache.get(name); if (!b) return; const c = ac(), n = c.createBufferSource(), g = c.createGain(), I = info(s.id, s.tag); g.gain.value = 0; n.buffer = b; n.loop = true; n.loopStart = PRE; n.loopEnd = PRE + I.sec; n.playbackRate.value = this.rate;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(this.on[k] ? 1 : 0, t + .012); n.connect(g).connect(this.bus()); n.start(t, PRE + ((from % 1) + 1) % 1 * I.sec); this.src[k] = { n, g, name }; hold(name, 1);
  }
  end(k, t) { const s = this.src[k]; if (!s) return; delete this.src[k]; hold(s.name, -1); const now = Math.max(t, ac().currentTime); s.g.gain.cancelScheduledValues(now); s.g.gain.setTargetAtTime(0, now, .012); try { s.n.stop(now + .1); } catch { /* 이미 멈춤 */ } s.n.onended = () => { s.n.disconnect(); s.g.disconnect(); }; }
  cut() { for (const k in this.src) this.end(k, 0); }
  stop() { this.turn++; if (this.playing) { this.rest = this.at; this.cut(); this.playing = false; this.media?.run(false); this.say('stop'); } }
  toggle(k, on = !this.on[k]) { this.on[k] = on; const s = this.src[k]; if (s) { const t = ac().currentTime; s.g.gain.cancelScheduledValues(t); s.g.gain.setTargetAtTime(on ? 1 : 0, t, FADE); } this.say('layer'); return on; }
  solo(ks) { for (const k of LAYERS) if (this.on[k] !== ks.includes(k)) this.toggle(k, ks.includes(k)); }
  /* 층 하나만 갈아 끼운다(같은 길이의 판끼리). 다음 박에서 바뀐다 */
  async swap(k, id, tag, key = k) {
    tag = near(id, tag); const I = info(id, tag); if (!I?.lay[key]) return false; const s = { id, tag, key }; this.slot[k] = s; this.say('swap'); await sample(nm(id, tag, key)); if (this.slot[k] !== s) return false; if (!this.playing) return true;
    const c = ac(), beat = this.len / this.bars / this.beats, el = c.currentTime + .05 - this.T0, t = this.T0 + Math.ceil(el / beat) * beat; this.end(k, t); this.start(k, t, ((t - this.T0) / this.len) % 1); return true;
  }
  /* 판 전체를 간다. 같은 마디 자리에서 이어진다. 그사이 멈추거나 다시 갈았으면 null, 소리 장치가 안 깨어나면 false */
  async change(id, tag = 'ari', keys) {
    const was = this.playing, oldBars = this.bars; this.set(id, tag, keys); this.say('swap'); const turn = ++this.turn; await this.load(); if (turn !== this.turn) return null; if (!was) return true; const up = await wake(); if (turn !== this.turn) return null; if (!up) { this.stop(); return false; }
    const c = ac(), bar = this.len / oldBars, el = c.currentTime + .05 - this.T0, n = Math.ceil(el / (bar / 2)) / 2, t = this.T0 + n * bar, from = (n / this.bars) % 1; for (const k of LAYERS) this.end(k, t); this.len = this.nat / this.rate; this.T0 = t - from * this.len; for (const k of LAYERS) if (this.slot[k]) this.start(k, t, from); this.say('play'); return true;
  }
  speed(r) { const a = this.at, c = ac(); this.rate = r; if (!this.playing) return; this.len = this.nat / r; const t = c.currentTime; this.T0 = t - a * this.len; for (const k in this.src) this.src[k].n.playbackRate.setValueAtTime(r, t); }
  machine(kind) { if (this.kind === kind) return; this.kind = kind; const b = this.bus(), t = ac().currentTime; if (this.media) { const m = this.media; m.out.gain.setTargetAtTime(0, t, .02); setTimeout(() => m.free(), 160); } b.disconnect(); this.media = kind && kind !== 'clean' ? machine(kind) : null; if (this.media) { b.connect(this.media.in); this.media.out.connect(out); this.media.run(this.playing); } else b.connect(out); this.say('machine'); }
}

/* 재생 기계: 낮은 소리·높은 소리 끝, 찌그러짐, 흔들림(판 도는 빠르기의 출렁임), 바탕 잡음. 수치는 조사 문서의 매체별 대역에서 */
const M = {
  cylinder: { lo: 250, hi: 2500, peak: [900, 7], drive: 3.2, wow: [.9, .0011], flut: [7, .00016], noise: .03, kind: 'groove', every: .42, mono: 1, gain: 1.5 },
  sp: { lo: 100, hi: 4600, peak: [1700, 4], drive: 1.8, wow: [1.3, .00055], flut: [9, .00006], noise: .016, kind: 'groove', every: .77, mono: 1, gain: 1.15 },
  lp: { lo: 32, hi: 14500, peak: [220, 1], drive: 1.15, wow: [.555, .0002], noise: .0035, kind: 'tick', every: 1.8, gain: 1 },
  tape: { lo: 45, hi: 10500, peak: [120, 1.8], drive: 1.5, wow: [.7, .00038], flut: [6.5, .00009], noise: .0055, kind: 'hiss', gain: 1 },
  bell: { lo: 500, hi: 5200, peak: [2200, 8], drive: 1.3, noise: 0, mono: 1, gain: 1 },
  phone: { lo: 420, hi: 11000, peak: [2800, 5], drive: 1.1, noise: 0, mono: 1, gain: 1 },
};
const noiseBuf = {};
function noise(c, kind, every) {
  const k = kind + every; if (noiseBuf[k]) return noiseBuf[k]; const turns = kind === 'hiss' ? 1 : Math.max(1, Math.round(3 / every)), len = Math.round((kind === 'hiss' ? 3 : every * turns) * c.sampleRate), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0); let s = 7, lp = 0; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (let i = 0; i < len; i++) { const w = rnd(); lp += (w - lp) * .35; d[i] = kind === 'hiss' ? w * .5 : kind === 'groove' ? lp * (.55 + .25 * Math.sin(2 * Math.PI * i / (every * c.sampleRate))) : lp * .4; }
  const pops = kind === 'groove' ? 26 : kind === 'tick' ? 7 : 0; for (let j = 0; j < pops * turns / 2; j++) { const at = Math.floor((rnd() * .5 + .5) * (len - 400)), a = (rnd() * .5 + .5) ** 3 * (kind === 'groove' ? 7 : 16) + 1; for (let q = 0; q < 90; q++) d[at + q] += a * Math.exp(-q / 14) * (q % 9 < 4 ? 1 : -1) * .6; }
  if (kind !== 'hiss') for (let r = 0; r < turns; r++) { const at = Math.floor((r + .37) * every * c.sampleRate); for (let q = 0; q < 260 && at + q < len; q++) d[at + q] += 3.2 * Math.exp(-q / 50) * Math.sin(q / 6); }
  return (noiseBuf[k] = b);
}
export function machine(kind) {
  const p = M[kind], c = ac(), G = (v = 1) => { const g = c.createGain(); g.gain.value = v; return g; }, F = (t, f, q = .707, g = 0) => { const n = c.createBiquadFilter(); n.type = t; n.frequency.value = f; n.Q.value = q; n.gain.value = g; return n; }, input = G(), o = G(0), osc = [];
  if (p.mono) { input.channelCount = 1; input.channelCountMode = 'explicit'; input.channelInterpretation = 'speakers'; }
  const chain = [input, F('highpass', p.lo), F('highpass', p.lo), F('peaking', p.peak[0], .8, p.peak[1])], sh = c.createWaveShaper(), n = 1024, curve = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; curve[i] = Math.tanh(x * p.drive) / Math.tanh(p.drive); } sh.curve = curve; chain.push(sh);
  if (p.wow) { const d = c.createDelay(.05); d.delayTime.value = .012; for (const w of [p.wow, p.flut]) if (w) { const l = c.createOscillator(), g = G(w[1]); l.frequency.value = w[0]; l.connect(g).connect(d.delayTime); l.start(); osc.push(l); } chain.push(d); }
  chain.push(F('lowpass', p.hi, .9), F('lowpass', p.hi, .6)); const tail = G(p.gain / Math.sqrt(p.drive)); chain.push(tail); for (let i = 1; i < chain.length; i++) chain[i - 1].connect(chain[i]); tail.connect(o);
  const ng = G(0); if (p.noise) { const s = c.createBufferSource(), hf = F('lowpass', Math.min(p.hi * 1.6, 15000)); s.buffer = noise(c, p.kind, p.every); s.loop = true; s.connect(hf).connect(ng).connect(o); s.start(); osc.push(s); }
  o.gain.setTargetAtTime(1, c.currentTime, .02);
  return { in: input, out: o, run: (on) => ng.gain.setTargetAtTime(on ? p.noise : 0, c.currentTime, .06), free: () => { osc.forEach((x) => { try { x.stop(); } catch { /* 이미 멈춤 */ } }); o.disconnect(); input.disconnect(); } };
}
/* 한 번만 울리는 소리: 자른 조각, 자유로운 길이의 녹음 */
export function shot(buf, { at = 0, from = 0, dur, rate = 1, gain = 1, loop = false, to } = {}) { const c = ac(), n = c.createBufferSource(), g = c.createGain(), t = Math.max(at, c.currentTime); n.buffer = buf; n.playbackRate.value = rate; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .004); n.connect(g).connect(to || out); n.onended = () => { n.disconnect(); g.disconnect(); }; if (loop) { n.loop = true; n.loopStart = from; n.loopEnd = from + dur; n.start(t, from); } else { n.start(t, from); if (dur) { const e = t + dur / rate; g.gain.setValueAtTime(gain, Math.max(t + .004, e - .012)); g.gain.linearRampToValueAtTime(0, e); n.stop(e + .02); } } return { stop: () => { const x = c.currentTime; g.gain.cancelScheduledValues(x); g.gain.setTargetAtTime(0, x, .012); try { n.stop(x + .08); } catch { /* 이미 멈춤 */ } }, n, g }; }
export const now = () => ac().currentTime;
export const mainOut = () => { ac(); return out; };
