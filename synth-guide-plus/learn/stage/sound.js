// 빛 무대의 소리. 소리 엔진·크기 맞춤·렌더 캐시는 학습 컨트롤러가 쓰는 것을 port로 받아 함께 쓴다.
// 무대가 열려 있는 동안 '지금 나는 소리'의 주인은 여기 하나뿐이다. 단추·눈금·빛은 state()만 읽고, 새 소리가 날 때마다 번호(token)가 오른다.
import { denormalize } from '../../audio/parameters.js';
import { PLAY, A02_LEVELS } from '../curriculum.js';

const NOTE = 'learn:stage';
const EVEN = {
  oscillator_pulse_amplitude: A02_LEVELS.pulse, oscillator_saw_amplitude: A02_LEVELS.saw, oscillator_noise_amplitude: A02_LEVELS.noise
};
// 수업의 기준 크기를 1로 본 크기(빛의 크기에 쓴다).
const loudOf = p => {
  const on = Object.keys(EVEN).filter(k => p[k] > 0);
  return on.length ? p.amplitude * Math.hypot(...on.map(k => p[k] / EVEN[k])) : 0;
};
const mixOf = p => ({
  saw: p.oscillator_saw_amplitude, pulse: p.oscillator_pulse_amplitude, noise: p.oscillator_noise_amplitude,
  res: p.filter_resonance, rate: p.lfo_frequency, deep: p.oscillator_pitch_offset_lfo_amount, patch: p
});

export class StageSound {
  // port: { engine, values, wake(), write(values), load(patch), rendered(patch, hold), gainOf(entry) }
  // onfail: 소리를 켜지 못했을 때 알리는 함수
  constructor(port, onfail) {
    this.port = port; this.engine = port.engine; this.onfail = onfail;
    this.tele = null; this.teleAt = 0;          // 엔진이 알려 준 지금 상태와 그때
    this.ref = null; this.pending = '';         // 정해진 소리(A·B…)와, 그 소리를 준비하는 동안의 이름
    this.token = 0; this.timer = 0; this.nudging = 0; this.stroke = 0;
    this.held = this.tail = this.wanted = this.sent = false;
    this.hands = new Set(); this.onAt = this.offAt = -1e9; this.until = 0; this.span = 0;
    this.seen = null; this.seenAt = 0;           // 빛에 마지막으로 보여 준 소리와 그때
    this.over = null;                            // 통과 연출이 잠시 덮어쓴 필터 자리(저장하지 않음)
    this.listeners = new Set();
  }
  emit() { for (const f of this.listeners) f(this); }
  get patch() { return this.port.values; }
  get cutoff() { return this.over ?? this.patch.filter_frequency; }
  get playing() { return this.held || !!this.ref || this.tail; }
  get asleep() { return !!this.engine.context && this.engine.context.state !== 'running'; }
  get left() { return this.held ? Math.max(0, this.until - performance.now()) / 1000 : 0; }

  // 엔진을 깨운다. 소리를 내면 안 되는 때(로그인·이탈 경고 등)에는 false.
  async wake() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* iPad 무음 스위치와 관계없이 들리게. 지원하지 않는 기기는 그대로 */ }
    if (!this.port.allow()) return false;
    if (this.engine._live && !this.asleep) return true;
    return this.port.wake();
  }
  set(values) { this.over = null; this.port.write(values); }
  // 통과 연출: 학생 값은 그대로 두고 엔진의 필터만 잠시 연다. null이면 되돌린다.
  sweep(hz) {
    if (hz === null && this.over === null) return;
    this.over = hz; this.engine.send({ type: 'params', values: { filter_frequency: this.cutoff } });
  }
  load(patch) { this.stop(); this.over = null; this.port.load(patch); }

  // 누르고 있는 손(빛·눈금·계속 울리기…)이 하나라도 남아 있으면 소리가 이어진다.
  // 이미 울리는 소리를 새로 잡으면 '한 번 듣기'의 끝을 기다리지 않고 손을 뗄 때까지 이어진다.
  hold(hand, seconds = PLAY.holdMax) {
    if (this.hands.has('riff')) this.stop();
    const on = this.held;
    this.hands.delete('once'); this.hands.add(hand);
    if (!on) { this.press(seconds); return; }
    this.span = seconds; clearTimeout(this.timer); this.until = performance.now() + seconds * 1000;
    if (this.sent) this.timer = setTimeout(() => this.release(), seconds * 1000);
  }
  drop(hand) { if (this.hands.delete(hand) && !this.hands.size) this.release(); }
  once(seconds = PLAY.once) { this.hands.clear(); this.hands.add('once'); return this.press(seconds); }
  // 글쇠로 눈금을 옮길 때: 마지막 입력 뒤 0.7초까지 울린다.
  nudge() {
    if (this.held && !this.hands.has('nudge')) return;
    this.hold('nudge'); clearTimeout(this.nudging); this.nudging = setTimeout(() => this.drop('nudge'), 700);
  }
  async press(seconds) {
    const token = ++this.token;
    clearTimeout(this.timer); this.span = seconds;
    this.held = this.wanted = true; this.tail = this.sent = false; this.pending = ''; this.ref = null;
    this.onAt = performance.now(); this.offAt = 1e15; this.until = this.onAt + seconds * 1000;
    this.emit();
    this.engine.stopReference(.012);
    const ready = await this.ready(token);
    if (token !== this.token) return;
    if (!ready || !this.wanted) { this.stop(); return; }
    // 다른 화면에서 온 직후에도 엔진이 지금 값으로 울리게 한 번 더 보낸다.
    this.engine.send({ type: 'params', values: { ...this.patch } });
    this.engine.send({ type: 'on', id: NOTE, note: PLAY.note });
    this.sent = true; this.stroke++;
    this.onAt = performance.now(); this.until = this.onAt + this.span * 1000;
    clearTimeout(this.timer); this.timer = setTimeout(() => this.release(), this.span * 1000);
    this.emit();
  }
  // 엔진을 깨우고 앞 소리를 딸깍 없이 비운다.
  async ready(token) {
    try {
      if (!await this.wake() || token !== this.token) return false;
      return await this.engine.cutLive();
    } catch {
      if (token === this.token) this.onfail?.();
      return false;
    }
  }
  release() {
    const riff = this.hands.has('riff');
    if (riff) this.token++;                      // 이어질 음은 없던 일로 한다
    this.wanted = false; this.hands.clear(); clearTimeout(this.timer);
    if (!this.held) { if (riff) this.fade(); return; }
    this.lift();
    if (this.sent) this.fade();
  }
  // 건반에서 손을 뗀다. 여운은 이어진다.
  lift() {
    this.held = false; this.tail = this.sent;
    if (this.sent) { this.engine.send({ type: 'off', id: NOTE }); this.offAt = performance.now(); }
    this.emit();
  }
  // 여운이 끝나면 조용해진 것으로 친다.
  fade() {
    const token = this.token, fade = this.patch.amplitude_envelope_release, long = fade > PLAY.tailFade * 1000;
    this.timer = setTimeout(() => {
      if (token !== this.token) return;
      this.tail = false; if (long) this.engine.cutLive(.2);
      this.emit();
    }, Math.min(PLAY.tailFade * 1000, fade + 160));
  }
  // 통과 가락: 학생이 만든 소리 그대로 음만 바꿔 이어 울린다. notes = [[음, 누르는 초, 뗀 뒤 초], …]
  // 한 번의 소리(stroke)로 세어, 시간을 그리는 빛에는 언덕 여러 개가 한 줄로 이어진다.
  async riff(notes) {
    const token = ++this.token, gone = () => token !== this.token, wait = s => new Promise(f => setTimeout(f, s * 1000));
    clearTimeout(this.timer); clearTimeout(this.nudging);
    this.hands.clear(); this.hands.add('riff');
    this.held = this.wanted = true; this.tail = this.sent = false; this.pending = ''; this.ref = null;
    this.onAt = performance.now(); this.offAt = 1e15; this.span = notes[0][1]; this.until = this.onAt + this.span * 1000;
    this.emit();
    this.engine.stopReference(.012);
    const ready = await this.ready(token);
    if (gone()) return;
    if (!ready || !this.wanted) { this.stop(); return; }
    this.engine.send({ type: 'params', values: { ...this.patch } });
    this.stroke++; this.onAt = performance.now();
    for (const [note, hold, gap] of notes) {
      this.engine.send({ type: 'on', id: NOTE, note });
      this.held = this.sent = true; this.tail = false; this.offAt = 1e15; this.span = hold; this.until = performance.now() + hold * 1000;
      this.emit();
      await wait(hold); if (gone()) return;
      this.lift();
      await wait(gap); if (gone()) return;
    }
    this.wanted = false; this.hands.clear(); this.fade();
  }
  // 뚝 소리가 나지 않게 짧게 줄이며 멈춘다. 준비하던 소리도 없던 일로 한다.
  stop() {
    if (!this.playing && !this.pending) return;
    this.token++; clearTimeout(this.timer); clearTimeout(this.nudging);
    this.hands.clear(); this.wanted = this.held = this.tail = this.sent = false;
    this.pending = ''; this.ref = null; this.offAt = Math.min(this.offAt, performance.now());
    this.engine.stopReference(.014); this.engine.cutLive(.014);
    this.emit();
  }
  // 정해진 소리(A·B, 소리 1·2)를 들려준다. 끝까지 들었으면 true.
  // match = 크기를 맞춤, veil = 가린 소리(빛에 답이 새지 않게)
  async play(patch, { hold = PLAY.once, match = true, label = '', veil = false } = {}) {
    const token = ++this.token;
    clearTimeout(this.timer); clearTimeout(this.nudging);
    this.hands.clear(); this.held = this.wanted = this.tail = this.sent = false;
    this.ref = null; this.pending = label; this.emit();
    this.engine.stopReference(.012);
    const [entry, ready] = await Promise.all([this.port.rendered(patch, hold), this.wake().catch(() => { if (token === this.token) this.onfail?.(); return false; })]);
    if (token !== this.token) return false;
    if (!entry || !ready || !await this.engine.cutLive()) { if (token === this.token) { this.pending = ''; this.engine.cutLive(.014); this.emit(); } return false; }
    if (token !== this.token) return false;
    this.pending = '';
    const { x, rate } = entry.render, end = Math.min(x.length, Math.ceil((hold + entry.features.tail + .1) * rate));
    return new Promise(done => {
      const at = this.engine.playReference(x.subarray(0, end), rate, {
        gain: match ? this.port.gainOf(entry).gain : 1,
        onended: () => {
          if (this.ref?.token === token) { this.ref = null; this.emit(); }
          done(token === this.token);
        }
      });
      if (at == null) { this.emit(); done(false); return; }
      this.stroke++;
      this.ref = { token, entry, patch, at, label, veil, hold, loud: match ? 1 : loudOf(patch) };
      this.onAt = performance.now(); this.offAt = this.onAt + hold * 1000;
      this.emit();
    });
  }

  // 지금 나는 소리를 빛과 눈금이 쓸 값으로.
  // 다음 소리를 준비하는 짧은 틈에는 앞 소리의 빛을 그대로 둔다(연달아 누를 때 빛이 껐다 켜지며 번쩍이지 않게).
  state() {
    const s = this.look(), now = performance.now();
    if (s.src !== 'idle') { this.seen = s; this.seenAt = now; }
    else if (this.seen && (this.pending || this.held && !this.sent) && now - this.seenAt < 250) return this.seen;
    return s;
  }
  look() {
    const now = performance.now();
    if (this.ref) {
      const { entry, patch, at, loud, veil, label, hold } = this.ref, o = entry.features.outline, trace = entry.render.trace;
      const t = Math.max(0, this.engine.context.currentTime - at), f = t * 100, i = Math.min(o.length - 1, f | 0);
      const a = o[i] || 0, b = o[Math.min(o.length - 1, i + 1)] || 0;
      return {
        id: this.stroke, src: 'ref', label, veil, hold, t, gate: t < hold, level: (a + (b - a) * (f - i)) * loud, loud,
        outline: o, pitch: trace[Math.min(trace.length - 1, t * 1000 | 0)] || 0, cutoff: patch.filter_frequency, ...mixOf(patch)
      };
    }
    const p = this.patch, q = this.tele, on = this.held && this.sent || this.tail, fresh = on && q && this.teleAt >= this.onAt;
    const stale = Math.exp(-Math.max(0, now - this.teleAt - 200) / 400);   // 기기가 바빠 소식이 늦어도 빛이 갑자기 꺼지지 않게 천천히 가라앉힌다
    return {
      id: this.stroke, src: on ? 'live' : 'idle', stamp: this.teleAt, label: '', veil: false, hold: 0, riff: this.hands.has('riff'),
      t: on ? (now - this.onAt) / 1000 : 0, gate: this.held && this.sent,
      level: fresh ? q.amp.level * loudOf(p) * stale : 0, loud: loudOf(p),
      pitch: fresh ? q.pitch_offset * 96 - 48 : 0,
      cutoff: fresh ? denormalize('filter_frequency', q.filter_frequency) : this.cutoff, ...mixOf(p)
    };
  }
}
