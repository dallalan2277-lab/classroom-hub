// 소리: 실제 악기 낱음 녹음(band.js)을 곡(music.js의 compile)에 맞춰 부린다.
// 가장 중요한 규칙 — 곡을 고쳐도 음악은 멈추지 않는다. 그래서 미리 만든 소리 목록을 틀지 않고, 0.2초 앞의 '지금 이 틱에 무슨 음이어야 하는가'를 그때그때 곡에 묻는다.
import { Band } from './band.js';
import { kit } from './kit.js';
import * as M from './music.js';

const clamp = M.clamp, AHEAD = .2, EVERY = 40;
// 악기 묶음: 멜로디 둘, 화음 세 줄(아래→위), 베이스, 뜯는 소리
export const SETS = [
  { id: 'strings', name: '현악기', lead: ['violin', 'cello'], pad: ['viola', 'viola', 'viola'], bass: 'bass', pluck: ['viola', 'pizz'], low: ['bass', 'pizz'] },
  { id: 'winds', name: '목관악기', lead: ['flute', 'clarinet'], pad: ['clarinet', 'clarinet', 'clarinet'], bass: 'bassoon', pluck: ['harp', 'hit'], low: ['harp', 'hit'] },
  { id: 'mixed', name: '섞어서', lead: ['clarinet', 'violin'], pad: ['horn', 'horn', 'viola'], bass: 'bass', pluck: ['harp', 'hit'], low: ['bass', 'pizz'] },
];
// 데시벨: 멜로디 · 이어지는 화음 · 긴 베이스 · 뜯는 반주 · 뜯는 베이스. 멜로디가 반주보다 4~7데시벨 크게 들리도록 재서 정했다. 클라리넷은 이 높이에서 어두워 묻히기 쉬워 더 올린다
const MIX = { l: 2, p: -4, b: -2.5, k: -5.5, o: -5, clarinetl: 2.2, cellol: -1.5 };
const PAN = { violin: -.22, viola: .2, cello: .3, bass: .06, harp: -.3, flute: -.15, clarinet: .18, bassoon: .2, horn: -.25 };
export const KO = { violin: '바이올린', viola: '비올라', cello: '첼로', bass: '더블베이스', flute: '플루트', clarinet: '클라리넷', bassoon: '바순', horn: '호른', harp: '하프', bassdrum: '큰북', tambourine: '탬버린' };
export const needs = (s, first) => { const B = SETS[s.band] || SETS[0], a = new Set([B.lead[0], ...B.pad, B.bass]); if (!first) { if (s.parts.some(p => p.v === 1)) a.add(B.lead[1]); if (s.feel) { a.add(B.pluck[0]); a.add(B.low[0]); } if (s.drum === 1) for (const d of ['bassdrum', 'tambourine']) a.add(d); } return [...a]; };

function room(C, sec) {                                       // 작은 연주 홀의 울림(계산으로 만든 것 하나를 모두 함께 쓴다)
  const sr = C.sampleRate, n = Math.floor(sr * sec), b = C.createBuffer(2, n, sr); let r = 7;
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { const t = i / sr; r = (r * 16807) % 2147483647; const w = r / 1073741823.5 - 1, k = .12 + .6 * Math.exp(-t * 3.2); l += (w - l) * k; d[i] = l * Math.exp(-t * 5.2 / sec) * Math.min(1, t / .012) * .13; } }
  return b;
}
function graph(S, C, dest, sec) {                             // 원음 + 울림 → 크기 제한
  const lim = C.createDynamicsCompressor(); lim.threshold.value = -7; lim.ratio.value = 8; lim.attack.value = .012; lim.release.value = .3; lim.knee.value = 8;
  S.ctx = C; S.out = C.createGain(); S.out.gain.value = S.vol; const post = C.createGain(); post.gain.value = .82; S.out.connect(lim); lim.connect(post); post.connect(dest);  // 크기 제한기가 스스로 키우는 만큼 줄여 소리가 찌그러지지 않게
  let K = null; S.hit = (k, v, at) => { K = K || S.kit || kit(C); S.kit = K; const n = C.createBufferSource(), g = C.createGain(); n.buffer = K[k]; g.gain.value = v * v * 2.3; n.connect(g); g.connect(S.dry); n.start(Math.max(at, C.currentTime)); (S.hits = (S.hits || []).filter(h => h.at > C.currentTime - 1)).push({ n, at }); };
  S.dry = C.createGain(); S.dry.connect(S.out); S.wet = C.createGain(); S.wet.gain.value = .62; const cv = C.createConvolver(); cv.normalize = false; cv.buffer = room(C, sec); S.wet.connect(cv); cv.connect(S.out);
}

/* 한 틱씩 앞으로 가며 소리를 잇는 연주자. 실제 재생과 파일 만들기가 같은 코드를 쓴다 */
class Player {
  constructor(B) { this.B = B; this.v = {}; }
  // 이어지는 성부 하나: 지금 울려야 할 음과 실제로 울리는 음을 견주어 필요한 것만 한다
  line(key, id, note, tick, at, s, slur) {
    const h = this.v[key];
    if (h && h.id !== id) { h.end(at, .1); this.v[key] = null; return this.line(key, id, note, tick, at, s, slur); }
    if (!note) { if (h) { h.end(at); this.v[key] = null; } return; }
    if (!h || h.over) { const n = this.B.hold(id, note.m, s, at, { soft: key[0] === 'p' ? .22 : 0, role: key[0] }); if (n) { n.no = key; this.v[key] = n; } return; }
    if (tick === note.t && note.hard && key[0] === 'l') { h.press(s, at, .03); h.to(note.m, at, .03, true); return; }
    if (h.m !== note.m) h.to(note.m, at, slur);
    h.press(s, at, .09);
  }
  tick(s, c, t, at, sec, mute = {}) {
    const B = SETS[s.band] || SETS[0], d = M.dynAt(s, t), find = (L) => { for (const n of L) if (n.t <= t && t < n.t + n.d) return n; return null; };
    const lv = .3 + .62 * d;
    for (const i of [0, 1]) this.line('l' + i, i && !this.B.ready(B.lead[1]) ? B.lead[0] : B.lead[i], mute['l' + i] ? null : find(c.lead[i]), t, at, clamp(lv + .12, 0, 1), .05);
    const soft = s.feel ? .34 : .62;                             // 뜯는 반주가 있으면 이어지는 화음은 여리게 깐다
    c.pad.forEach((L, i) => this.line('p' + i, B.pad[i], mute.pad ? null : find(L), t, at, lv * soft, .13));
    this.line('b', B.bass, mute.pad || s.feel ? null : find(c.bass), t, at, lv * .72, .1);
    if (!mute.drum) this.drums(s, c, t, at);
    if (!mute.pad) {
      for (const n of c.pluck) if (n.t === t) this.B.ping(B.pluck[0], B.pluck[1], n.m, clamp(n.v * (.55 + .8 * d), 0, 1), at, { seat: 'k' + n.j, role: 'k' });
      for (const n of c.low) if (n.t === t) this.B.ping(B.low[0], B.low[1], n.m, clamp(n.v * (.6 + .8 * d), 0, 1), at, { seat: 'lo', role: 'o' });
    }
  }
  // 드럼 세트(2·3)는 계산으로 만든 소리, 가볍게(1)는 녹음한 큰북과 탬버린
  drums(s, c, t, at) { const d = M.dynAt(s, t); for (const n of c.drum) if (n.t === t) { const v = clamp(n.v * (.45 + .75 * d), 0, 1); if (s.drum === 1) this.B.ping(n.k === 'low' ? 'bassdrum' : 'tambourine', 'hit', null, v, at, {}); else this.B.S.hit(n.k, v, at); } }
  stop(at, f = .16) { for (const k in this.v) { const h = this.v[k]; if (h) f < .1 ? h.halt(f) : h.end(at, f); } this.v = {}; }
}

export class Sound extends EventTarget {
  constructor(base) { super(); this.base = base; this.lite = false; this.vol = .24; this.playing = false; this.pos = 0; this.q = []; this.touch = {}; this.mute = {}; this.loop = null; this.lost = new Set(); this.set0 = null; }
  get on() { return !!this.ctx && this.ctx.state === 'running'; }
  get now() { return this.ctx ? this.ctx.currentTime : 0; }
  get heard() { const C = this.ctx; return C ? C.currentTime - clamp((C.outputLatency || 0) + (C.baseLatency || 0), 0, .4) : 0; }
  async unlock() {
    if (!this.ctx) {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* 옛 기기 */ }
      const C = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      graph(this, C, C.destination, this.lite ? 1.1 : 1.9);
      C.onstatechange = () => { if (C.state !== 'running' && !document.hidden) this.dispatchEvent(new Event('halt')); };
      this.band = new Band(this); this.band.mix = MIX; this.P = new Player(this.band); for (const k in PAN) { this.band.desk(k); this.band.pan(k, PAN[k]); }
      this.band.keep = (id) => this.want && this.want.has(id);
      if (!navigator.audioSession && /iP(ad|hone|od)|Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1) { const a = this.quiet = new Audio(silent()); a.loop = true; a.play().catch(() => {}); }
    }
    if (this.ctx.state !== 'running') { try { if (this.quiet) this.quiet.play().catch(() => {}); await Promise.race([this.ctx.resume(), new Promise(r => setTimeout(r, 900))]); } catch (e) { /* 다시 누르면 켜진다 */ } }
    return this.on;
  }
  // 악기 준비. 화면을 처음 만지기 전에는 받아 두기만 한다
  warm(ids) { this.pre = this.pre || {}; return Promise.all(ids.map(id => this.pre[id] || (this.pre[id] = fetch(`${this.base}a/${id}.m4a?v=1`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(() => { delete this.pre[id]; })))); }
  async ready(song, first) {
    const ids = needs(song, first); this.want = new Set(ids);
    const L = await Promise.all(ids.map(id => this.band.load(id).then(() => null, () => id))), was = [...this.lost].join(); this.lost = new Set(L.filter(Boolean));
    if ([...this.lost].join() !== was) this.dispatchEvent(new Event('lost')); return !this.lost.size;
  }
  // 이 곡에 드는 소리를 다 받았는지(받지 못한 악기는 빼고 가므로 기다리지 않는다)
  loaded(song = this.song) { return this.on && needs(song).every(id => this.has(id) || this.lost.has(id)); }
  // 악기를 바꾸면 새 소리가 다 올 때까지 쓰던 악기로 이어 간다. 음악은 끊기지 않는다
  get cast() { const s = this.song; if (this.set0 == null || this.set0 === s.band || (needs(s, true).every(id => this.has(id)) && needs(s).every(id => this.has(id) || this.lost.has(id)))) { this.set0 = s.band; return s; } if (!this.alt || this.alt.of !== s) this.alt = { ...s, band: this.set0, of: s }; return this.alt; }
  has(id) { return !!this.band && this.band.ready(id); }

  /* ----- 재생 ----- */
  set(song, comp) { this.song = song; this.comp = comp; if (this.pos >= comp.end) this.pos = 0; }
  get sec() { return 60 / this.song.tempo / M.TICKS; }          // 한 틱의 길이(초)
  play(from = this.pos, till = null) {
    if (!this.on) return; this.hush(); this.playing = true; this.till = till; this.pos = clamp(Math.floor(from), 0, this.comp.end - 1); this.at = this.now + .06; this.q = [];
    clearInterval(this.iv); this.iv = setInterval(() => this.pump(), EVERY); this.pump(); this.dispatchEvent(new Event('state'));
  }
  pump() {
    if (!this.playing) return; if (!this.on) { this.stop(); return; }
    if (this.at < this.now - .3) { this.P.stop(this.now); this.at = this.now + .05; }          // 화면이 오래 멈췄다 돌아왔을 때 밀린 음을 한꺼번에 내지 않는다
    while (this.at < this.now + AHEAD) {
      const [a, b] = this.loop || [0, this.comp.end];
      if (this.till != null && this.pos >= this.till) { this.P.stop(this.at, .3); this.q.push([this.at, this.pos]); this.playing = false; clearInterval(this.iv); this.done = setTimeout(() => { this.q = []; this.dispatchEvent(new Event('state')); }, 350); return; }
      if (this.pos >= b) { this.pos = a; this.dispatchEvent(new Event('wrap')); if (!this.playing) return; if (a === 0 && b === this.comp.end) this.P.stop(this.at, .12); }
      if (this.pos % 2 === 0) this.band.even();
      this.P.tick(this.cast, this.comp, this.pos, this.at, this.sec, this.mute); this.q.push([this.at, this.pos, this.sec]); if (this.q.length > 60) this.q.shift(); this.at += this.sec; this.pos++;
    }
  }
  cutHits() { for (const h of this.hits || []) if (h.at > this.now) try { h.n.stop(); } catch (e) { /* 이미 끝남 */ } this.hits = []; }
  stop(f = .16) { this.cutHits(); if (this.playing) this.pos = Math.floor(this.head() ?? this.pos); this.playing = false; clearInterval(this.iv); clearTimeout(this.done); if (this.band) { for (const v of [...this.band.V]) if (!v.touch) v.halt(f); this.P.v = {}; } this.q = []; this.dispatchEvent(new Event('state')); }
  hush() { clearTimeout(this.done); this.cutHits(); if (this.band) { this.release(.08); for (const v of [...this.band.V]) v.halt(.08); this.P.v = {}; } }
  // 지금 귀에 들리는 자리(틱, 소수)
  head() { if (!this.q.length) return this.playing ? this.pos : null; const t = this.heard; let r = null; for (const x of this.q) { if (x[0] <= t) r = x; else break; } return r ? r[1] + clamp((t - r[0]) / (r[2] || 1), 0, 1) : this.q[0][1]; }

  /* ----- 손끝 소리: 누르고 있는 동안 화음과 잡은 줄이 이어져 울린다 ----- */
  chord(p, c, grab = null, src) {                                    // p: 세 줄의 자리, grab: { j, y } 잡은 줄과 손의 높이
    if (!this.on || !this.song) return; const B = SETS[this.cast.band] || SETS[0], s = this.song, T = this.touch;
    M.PAD.forEach((j, i) => { let m = M.midi(M.at3(p, j), src ? src[M.mod(j, 3)] : c, s); if (grab && M.mod(j, 3) === M.mod(grab.j, 3)) m += this.bendOf(grab, p, c); this.finger('p' + i, B.pad[i], m, .4, .05); });
    this.finger('b', B.bass, M.midi(M.bassStep(c), c, s), .42, .05);
    if (grab) this.finger('g', B.pad[2], M.midi(M.at3(p, grab.j), c, s) + this.bendOf(grab, p, c), .62, .03); else if (T.g) { T.g.end(0, .2); delete T.g; }
  }
  bendOf(g, p, c) { const st = M.at3(p, g.j), d = clamp(g.y - st, -.5, .5); if (!d) return 0; const a = M.midi(st, c, this.song), b = M.midi(st + Math.sign(d), c, this.song); return (b - a) * Math.abs(d) * .9; }
  finger(k, id, m, s, g) {
    const T = this.touch, h = T[k]; if (h && !h.over && h.id === id) { if (Math.abs(h.m - m) > .01) h.bend(m, 0, g); h.press(s); return; }
    if (h) h.end(0, .1); const n = this.band.hold(id, m, s, 0, { soft: .05 }); if (n) { n.touch = true; T[k] = n; }
  }
  tone(m, i = 0) { const B = SETS[this.cast.band] || SETS[0], T = this.touch, h = T.l; if (!this.on) return; const id = this.has(B.lead[i]) ? B.lead[i] : B.lead[0]; if (h && !h.over && h.id === id) { if (h.m !== m) h.to(m, 0, .04); return; } if (h) h.end(0, .1); const n = this.band.hold(id, m, .72); if (n) { n.touch = true; T.l = n; } }
  quiet1(k) { const h = this.touch[k]; if (h) { h.end(0); delete this.touch[k]; } }
  release(f = .28) { for (const k in this.touch) this.touch[k].end(0, f); this.touch = {}; }

  /* ----- 파일로: 같은 연주자를 실제보다 빨리 돌려 WAV로 ----- */
  async render(song, comp, rate = 44100, mute = {}) {
    const sec = 60 / song.tempo / M.TICKS, len = comp.end * sec + 2.2, C = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, Math.ceil(len * rate), rate);
    const S = { on: true, lite: false, vol: this.vol, base: this.base }; graph(S, C, C.destination, 1.9);
    const B = new Band(S); B.mix = MIX; B.cap = 1e9; B.kits = this.band.kits; B.sum = null; for (const k in PAN) { B.desk(k); B.pan(k, PAN[k]); } const P = new Player(B), g = Math.pow(4, -.4); B.sum.gain.value = g; B.sumW.gain.value = g;
    for (let t = 0; t < comp.end; t++) P.tick(song, comp, t, .05 + t * sec, sec, mute); P.stop(.05 + comp.end * sec, .5);
    return C.startRendering();
  }
}
// 아이폰·아이패드 무음 스위치에서도 소리가 나게 하는 아주 짧은 빈 소리(옛 iOS)
function silent() { const n = 800, b = new ArrayBuffer(44 + n), d = new DataView(b), w = (o, s) => { for (let i = 0; i < s.length; i++) d.setUint8(o + i, s.charCodeAt(i)); }; w(0, 'RIFF'); d.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, 'data'); d.setUint32(40, n, true); for (let i = 0; i < n; i++) d.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); }
export function wav(buf) {
  const n = buf.length, a = new ArrayBuffer(44 + n * 4), d = new DataView(a), w = (o, s) => { for (let i = 0; i < s.length; i++) d.setUint8(o + i, s.charCodeAt(i)); }, L = buf.getChannelData(0), R = buf.getChannelData(1), sr = buf.sampleRate; let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); const g = pk > 0 ? Math.min(3, .89 / pk) : 1;
  w(0, 'RIFF'); d.setUint32(4, 36 + n * 4, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 2, true); d.setUint32(24, sr, true); d.setUint32(28, sr * 4, true); d.setUint16(32, 4, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, n * 4, true);
  for (let i = 0; i < n; i++) { d.setInt16(44 + i * 4, clamp(L[i] * g, -1, 1) * 32767, true); d.setInt16(46 + i * 4, clamp(R[i] * g, -1, 1) * 32767, true); }
  return new Blob([a], { type: 'audio/wav' });
}
