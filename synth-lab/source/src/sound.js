// 소리 담당. 소리 엔진·판정·문구는 실제 학습지(synth-guide)의 파일을 그대로 쓴다.
// '지금 나는 소리'의 주인은 여기 하나뿐이다. 단추·눈금·빛은 state()만 읽고, 새 소리가 날 때마다 번호(token)가 오른다.
import { AudioEngine } from '../../../synth-guide/audio/output.js';
import { denormalize } from '../../../synth-guide/audio/parameters.js';
import { EVAL, renderPatchAsync, extractFeatures, judge, abGain } from '../../../synth-guide/learn/audio-eval.js';
import { L0, PLAY, feedbackFor } from '../../../synth-guide/learn/curriculum.js';

const EVEN = { oscillator_pulse_amplitude: 0.245, oscillator_saw_amplitude: 0.417, oscillator_noise_amplitude: 0.273 };
// 수업의 기준 크기를 1로 본 크기(장막의 크기에 쓴다).
const loudOf = p => { const m = Object.keys(EVEN).filter(k => p[k] > 0); return m.length ? p.amplitude * Math.hypot(...m.map(k => p[k] / EVEN[k])) : 0; };

export const rest = ms => new Promise(f => setTimeout(f, ms));

export class Sound {
  constructor() {
    this.engine = new AudioEngine(d => { if (d.type === 'telemetry') { this.tele = d; this.teleAt = performance.now(); } }, () => {});
    this.patch = { ...L0 }; this.tele = null; this.ref = null; this.token = 0; this.timer = 0; this.pending = '';
    this.held = this.tail = this.wanted = false; this.stroke = 0; this.hands = new Set(); this.onAt = this.offAt = -1e9; this.setAt = 0;
    this.cache = new Map(); this.listeners = new Set();
  }
  emit() { for (const f of this.listeners) f(this); }
  get playing() { return this.held || !!this.ref || this.tail; }
  get asleep() { return !!this.engine.context && this.engine.context.state !== 'running'; }
  get analyser() { return this.engine.analyser; }
  get left() { return this.held ? Math.max(0, this.until - performance.now()) / 1000 : 0; }
  async wake() { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* iPad 무음 스위치와 관계없이 들리게. 지원하지 않는 기기는 그대로 */ } await this.engine.start(); if (!this.engine._live) this.engine.enable(); this.engine.send({ type: 'params', values: this.patch }); }
  set(values) { Object.assign(this.patch, values); this.setAt = performance.now(); this.engine.send({ type: 'params', values }); }
  load(patch) { this.stop(); this.patch = { ...patch }; this.engine.send({ type: 'params', values: { ...patch, global_slew_time: 0 } }); this.engine.send({ type: 'params', values: { global_slew_time: patch.global_slew_time } }); }
  // 누르고 있는 손(빛·눈금·계속 울리기…)이 하나라도 남아 있으면 소리가 이어진다.
  // 이미 울리는 소리를 새로 잡으면 '한 번 듣기'의 끝을 기다리지 않고 손을 뗄 때까지 이어진다.
  hold(hand, seconds = PLAY.holdMax) { const on = this.held; this.hands.delete('once'); this.hands.add(hand); if (!on) this.press(seconds); else { this.span = seconds; clearTimeout(this.timer); this.until = performance.now() + seconds * 1000; if (this.sent) this.timer = setTimeout(() => this.release(), seconds * 1000); } }
  drop(hand) { if (this.hands.delete(hand) && !this.hands.size) this.release(); }
  once(seconds = PLAY.once) { this.hands.clear(); this.hands.add('once'); return this.press(seconds); }
  // 글쇠로 눈금을 옮길 때: 마지막 입력 뒤 0.7초까지 울린다.
  nudge() { if (this.held && !this.hands.has('nudge')) return; this.hold('nudge'); clearTimeout(this.nudging); this.nudging = setTimeout(() => this.drop('nudge'), 700); }
  async press(seconds = PLAY.holdMax) {
    const token = ++this.token; clearTimeout(this.timer); this.span = seconds; this.held = this.wanted = true; this.tail = false; this.pending = ''; this.ref = null;
    this.onAt = performance.now(); this.offAt = 1e15; this.sent = false; this.until = this.onAt + seconds * 1000; this.emit();
    this.engine.stopReference(.012); await this.wake(); if (token !== this.token) return;
    await this.engine.cutLive(); if (token !== this.token) return;
    if (!this.wanted) { this.held = false; this.emit(); return; }
    this.engine.send({ type: 'on', id: 'hand', note: PLAY.note }); this.sent = true; this.stroke++;
    this.onAt = performance.now(); this.until = this.onAt + this.span * 1000; this.emit();
    clearTimeout(this.timer); this.timer = setTimeout(() => this.release(), this.span * 1000);
  }
  release() {
    if (this.hands.has('riff')) this.token++; this.wanted = false; this.hands.clear(); clearTimeout(this.timer); if (!this.held) return;
    if (this.sent) { this.engine.send({ type: 'off', id: 'hand' }); this.offAt = performance.now(); }
    this.held = false; this.tail = this.sent; this.emit(); if (!this.sent) return;
    const long = this.patch.amplitude_envelope_release > PLAY.tailFade * 1000, token = this.token;
    this.timer = setTimeout(() => { if (token !== this.token) return; this.tail = false; if (long) this.engine.cutLive(.2); this.emit(); }, Math.min(PLAY.tailFade * 1000, this.patch.amplitude_envelope_release + 160));
  }
  // 통과한 뒤, 내가 만든 소리로 들려주는 짧은 가락. notes = [[음, 누르는 초, 쉬는 초], …]
  async riff(notes) {
    this.hands.clear(); this.hands.add('riff'); const token = this.token + 1; await this.press(60); if (token !== this.token) return; const wait = s => new Promise(f => setTimeout(f, s * 1000)); let first = true;
    for (const [note, hold, gap] of notes) {
      if (token !== this.token) return; if (first) { this.engine.send({ type: 'off', id: 'hand' }); first = false; }   // 세 음이 한 자국 위에 언덕 셋으로 이어지게 시작 시각은 그대로 둔다
      this.engine.send({ type: 'on', id: 'hand', note }); this.held = this.sent = true; this.tail = false; this.offAt = 1e15; this.until = performance.now() + hold * 1000; this.emit();
      await wait(hold); if (token !== this.token) return; this.engine.send({ type: 'off', id: 'hand' }); this.held = false; this.tail = true; this.offAt = performance.now(); this.emit(); await wait(gap);
    }
    if (token === this.token) { this.wanted = false; this.hands.clear(); clearTimeout(this.timer); this.timer = setTimeout(() => { if (token === this.token) { this.tail = false; this.emit(); } }, Math.min(6000, this.patch.amplitude_envelope_release)); }
  }
  // 뚝 소리가 나지 않게 짧게 줄이며 멈춘다.
  stop() { if (!this.playing && !this.pending) return; this.token++; clearTimeout(this.timer); this.hands.clear(); this.wanted = this.held = this.tail = false; this.pending = ''; this.ref = null; this.offAt = Math.min(this.offAt, performance.now()); this.engine.stopReference(.014); this.engine.cutLive(.014); this.emit(); }
  key(patch, hold = PLAY.once) { return hold + '|' + Object.values(patch).join(','); }
  has(patch) { return this.cache.has(this.key(patch)); }
  entry(patch, hold = PLAY.once) {
    const key = this.key(patch, hold); let e = this.cache.get(key);
    if (!e) {
      const copy = { ...patch }; e = renderPatchAsync(copy, { ...EVAL, hold }).then(async render => { const features = extractFeatures(render); await rest(0); return { render, patch: copy, features, gain: abGain(render.x, render.rate).gain }; });   // 계산 사이에 화면이 한 번 그려질 틈을 준다
      this.cache.set(key, e); if (this.cache.size > 24) this.cache.delete(this.cache.keys().next().value);
    }
    return e;
  }
  // 정해진 소리(A·B, 가린 소리)를 들려준다. match면 크기를 맞춘다.
  async play(patch, { hold = PLAY.once, match = true, label = '', veil = false } = {}) {
    const token = ++this.token; clearTimeout(this.timer); this.hands.clear(); this.held = this.wanted = this.tail = false; this.ref = null; this.pending = label; this.emit();
    this.engine.stopReference(.012); const [e] = await Promise.all([this.entry(patch, hold), this.wake()]); if (token !== this.token) return false;
    await this.engine.cutLive(); if (token !== this.token) return false; this.pending = '';
    const { x, rate } = e.render, end = Math.min(x.length, Math.ceil((hold + e.features.tail + .1) * rate));
    return new Promise(done => {
      const at = this.engine.playReference(x.subarray(0, end), rate, { gain: match ? e.gain : 1, onended: () => { if (this.ref?.token === token) { this.ref = null; this.emit(); } done(token === this.token); } });
      if (at == null) { done(false); return; }
      this.stroke++; this.ref = { token, e, at, label, veil, match, hold, loud: match ? 1 : loudOf(e.patch) }; this.onAt = performance.now(); this.offAt = this.onAt + hold * 1000; this.emit();
    });
  }
  async judge(checkId, start) {
    const e = await this.entry(this.patch, checkId === 'C04' ? 4 : 2), result = judge(checkId, e.features);
    return { result, features: e.features, feedback: feedbackFor(checkId, result, { values: this.patch, start, features: e.features }) };
  }
  // 지금 나는 소리를 빛과 눈금이 쓸 값으로.
  state() {
    const now = performance.now(), mix = p => ({ saw: p.oscillator_saw_amplitude, pulse: p.oscillator_pulse_amplitude, noise: p.oscillator_noise_amplitude, res: p.filter_resonance, rate: p.lfo_frequency, deep: p.oscillator_pitch_offset_lfo_amount, patch: p });
    if (this.ref) {
      const { e, at, loud, veil, label, hold } = this.ref, t = this.engine.context.currentTime - at, o = e.features.outline, f = Math.max(0, t) * 100, i = Math.min(o.length - 1, f | 0), a = o[i] || 0, b = o[Math.min(o.length - 1, i + 1)] || 0;
      return { id: this.stroke, src: 'ref', label, veil, hold, t: Math.max(0, t), gate: t < hold, level: t < 0 ? 0 : (a + (b - a) * (f - i)) * loud, outline: o, loud, pitch: e.render.trace[Math.max(0, Math.min(e.render.trace.length - 1, t * 1000 | 0))] || 0, cutoff: e.patch.filter_frequency, ...mix(e.patch) };
    }
    const p = this.patch, q = this.tele, on = this.held && this.sent || this.tail, fresh = on && q && this.teleAt >= this.onAt, stale = Math.exp(-Math.max(0, now - this.teleAt - 200) / 400);   // 기기가 바빠 소식이 늦어도 빛이 갑자기 꺼지지 않게 천천히 가라앉힌다
    return { id: this.stroke, src: on ? 'live' : 'idle', stamp: this.teleAt, label: '', veil: false, hold: 0, riff: this.hands.has('riff'), t: on ? (now - this.onAt) / 1000 : 0, gate: this.held && this.sent, level: fresh ? q.amp.level * loudOf(p) * stale : 0, loud: loudOf(p), pitch: fresh ? q.pitch_offset * 96 - 48 : 0, cutoff: fresh ? denormalize('filter_frequency', q.filter_frequency) : p.filter_frequency, ...mix(p) };
  }
}
