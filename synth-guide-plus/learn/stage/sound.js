// 빛 무대의 소리. 소리 엔진·크기 맞춤·렌더 캐시는 학습 컨트롤러가 쓰는 것을 port로 받아 함께 쓴다.
// 무대가 열려 있는 동안 '지금 나는 소리'의 주인은 여기 하나뿐이다. 단추·눈금·빛은 state()만 읽고, 새 소리가 날 때마다 번호(token)가 오른다.
import { denormalize } from '../../audio/parameters.js';
import { PLAY, LEVEL } from '../curriculum.js';
import { Band, CYCLE } from './band.js';

const NOTE = 'learn:stage';
const EVEN = {
  oscillator_pulse_amplitude: LEVEL.pulse, oscillator_saw_amplitude: LEVEL.saw, oscillator_noise_amplitude: LEVEL.noise
};
// 수업의 기준 크기를 1로 본 크기(빛의 크기에 쓴다).
const loudOf = p => {
  const on = Object.keys(EVEN).filter(k => p[k] > 0);
  return on.length ? p.amplitude * Math.hypot(...on.map(k => p[k] / EVEN[k])) : 0;
};
// 가락에서 가장 긴 음을 누르는 동안 엔벨로프가 닿는 높이(0..1). 어택이 길면 커지기도 전에 음이 끝난다.
const reachOf = (p, { notes, bpm }) => {
  const x = Math.max(...notes.map(n => n[2])) * 60000 / bpm / Math.max(1, p.amplitude_envelope_attack);
  return x >= 1 ? 1 : Math.expm1(-2.4 * x) / Math.expm1(-2.4);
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
    this.guest = null;                           // 정해진 소리로 연주하는 가락 { patch, label, veil, hold }
    this.band = new Band(port.engine);           // 여러 층을 함께 울리는 장치(2차시)
    this.gather = 0;                             // 여러 층을 만들며 켤 준비를 하는 중(그때의 token)
    this.choir = null;                           // 지금 여러 층이 울리고 있다 { token, label, hold(한 번 연주하는 초), finite, patch }
    this.ends = null; this.ears = this.moving = 0;             // 가락이 끝났을 때 알릴 곳, '들었다'고 치는 때를 재는 시계
    this.onheard = null;                         // 정해진 소리를 알아들을 만큼 들었을 때 부른다(이름)
    this.listeners = new Set();
  }
  emit() { for (const f of this.listeners) f(this); }
  get patch() { return this.port.values; }
  get cutoff() { return this.over ?? this.patch.filter_frequency; }
  get playing() { return this.held || !!this.ref || this.tail || !!this.guest || !!this.choir; }
  // 끝이 정해진 소리를 들려주는 중인가(다시 눌러도 처음으로 되돌리지 않을 때)
  get telling() { return !!this.pending || (this.ref || this.guest) && performance.now() < this.offAt || !!this.choir?.finite; }
  get asleep() { return !!this.engine.context && this.engine.context.state !== 'running'; }
  get left() { return this.held ? Math.max(0, this.until - performance.now()) / 1000 : 0; }

  // 엔진을 깨운다. 소리를 내면 안 되는 때(로그인·이탈 경고 등)에는 false.
  async wake() {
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
    if (this.hands.has('riff') || this.guest) this.stop();
    if (this.grooving || this.choir || this.gathering) return;     // 반주나 음악이 울리는 동안 손잡이를 잡으면 그것으로 듣는다
    const on = this.held;
    this.hands.delete('once'); this.hands.add(hand);
    if (!on) { this.press(seconds); return; }
    this.span = seconds; clearTimeout(this.timer); this.until = performance.now() + seconds * 1000;
    if (this.sent) this.timer = setTimeout(() => this.release(), seconds * 1000);
  }
  drop(hand) { if (!this.grooving && this.hands.delete(hand) && !this.hands.size) this.release(); }
  once(seconds = PLAY.once) { this.quit(); this.hands.clear(); this.hands.add('once'); return this.press(seconds); }
  // 글쇠로 눈금을 옮길 때: 마지막 입력 뒤 0.7초까지 울린다.
  nudge() {
    if (this.held && !this.hands.has('nudge') || this.grooving || this.choir || this.gathering) return;
    this.hold('nudge'); clearTimeout(this.nudging); this.nudging = setTimeout(() => this.drop('nudge'), 700);
  }
  async press(seconds) {
    this.quit(); const token = ++this.token;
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
    if (this.grooving) return;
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
    this.quit(); const token = ++this.token, gone = () => token !== this.token, wait = s => new Promise(f => setTimeout(f, s * 1000));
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
  // 가락으로 듣기. patch가 없으면 학생이 만든 소리로 연주하고, 울리는 동안 손잡이를 돌리면 바로 달라진다.
  // patch가 있으면 그 소리로 한 번 연주한다(학생 값은 그대로). label·veil은 play()와 같다.
  // pattern = { bpm, beats, notes:[[박, 음, 길이], …], drums:[큰북, 작은북, 하이햇], accent }   loops = 몇 바퀴
  // move(지난 정도 0..1) = 연주하는 동안 저절로 움직일 값(필터가 천천히 열리는 가락 같은 것).
  // full = 거의 끝까지(90%) 울려야 들은 것으로 친다.
  // 빛에는 한 번의 긴 소리로 보인다(음마다 번쩍이지 않게). 끝까지 울렸으면 true.
  async groove(pattern, { loops = 8, patch = null, label = '', veil = false, move = null, full = false } = {}) {
    this.quit(); const token = ++this.token, gone = () => token !== this.token, mine = !patch, sound = { ...patch ?? this.patch };
    const seconds = loops * pattern.beats * 60 / pattern.bpm + .08, ring = Math.min(1.6, sound.amplitude_envelope_release / 1000 + .1);
    clearTimeout(this.timer); clearTimeout(this.nudging);
    this.hands.clear(); if (mine) this.hands.add('groove');
    this.held = this.wanted = mine; this.tail = this.sent = false; this.pending = mine ? '' : label; this.ref = null;
    this.onAt = performance.now(); this.offAt = 1e15; this.span = seconds; this.until = this.onAt + seconds * 1000;
    this.emit();
    this.engine.stopReference(.012);
    const ready = await this.ready(token);
    if (gone()) return false;
    if (!ready || mine && !this.wanted) { this.stop(); return false; }
    this.engine.send({ type: 'params', values: mine ? { ...this.patch } : sound });
    this.engine.send({ type: 'sequence', pattern: { ...pattern, loops }, token: 'stage' });
    this.stroke++; this.onAt = performance.now(); this.until = this.onAt + seconds * 1000; this.pending = '';
    if (mine) this.sent = true; else { this.guest = { token, patch: sound, label, veil, hold: seconds, level: Math.min(1, loudOf(sound)) * reachOf(sound, pattern) }; this.offAt = this.until; this.ear(label, full ? seconds * 900 : Math.min(1800, seconds * 600), token); }
    if (move) this.moving = setInterval(() => { if (gone()) return clearInterval(this.moving); this.engine.send({ type: 'params', values: move(Math.min(1, (performance.now() - this.onAt) / 1000 / seconds)) }); }, 40);
    this.emit();
    return new Promise(done => {
      this.ends = done;
      this.timer = setTimeout(() => { if (!gone()) { this.ends = null; this.stop(); done(true); } }, (seconds + ring) * 1000);
    });
  }
  // 여러 층을 함께 울린다. read()는 band.js의 약속대로 지금 울릴 것을 알려 준다. 끝까지 울렸으면 true.
  // loops = 두 마디를 몇 번(짜임이 있으면 여덟 토막을 한 번), from = 몇째 토막부터. full은 groove와 같다.
  async concert(read, { label = 'band', loops = Infinity, from = 0, patch = null, full = false } = {}) {
    this.quit(); const token = this.gather = ++this.token, gone = () => token !== this.token;
    clearTimeout(this.timer); clearTimeout(this.nudging);
    this.hands.clear(); this.held = this.wanted = this.tail = this.sent = false; this.pending = label; this.ref = null; this.emit();
    this.engine.stopReference(.012);
    const awake = await this.wake().catch(() => { if (!gone()) this.onfail?.(); return false; });        // 소리를 켜야 기기의 표본 빠르기를 안다
    const set = !gone() && awake && await this.band.prepare(read, () => !gone());
    if (gone()) return false;
    if (!set || !await this.engine.cutLive()) { if (!gone()) { this.gather = 0; this.pending = ''; this.engine.cutLive(.014); this.emit(); } return false; }
    if (gone()) return false;
    this.gather = 0; this.pending = ''; this.stroke++; this.onAt = performance.now();
    const finite = Number.isFinite(loops) || !!read().plan, hold = finite ? CYCLE * (read().plan ? read().plan[0].length - from : loops) : CYCLE;
    this.offAt = finite ? this.onAt + hold * 1000 : 1e15;
    return new Promise(done => {
      this.choir = { token, label, hold, finite, from, patch: patch ?? this.patch }; this.ends = done;
      this.band.start(read, { loops, from, ended: () => { if (gone()) return; this.ends = null; this.choir = null; clearTimeout(this.ears); this.emit(); done(true); } });
      this.ear(label, full ? hold * 900 : Math.min(1800, hold * 600), token);
      this.emit();
    });
  }
  // 가락이 끝나거나 끊겼다. 정해진 소리로 연주한 뒤에는 엔진을 학생의 값으로 되돌린다.
  quit() {
    clearTimeout(this.ears); clearInterval(this.moving);
    const done = this.ends; this.ends = null;
    this.choir = null; this.band.stop();
    if (this.guest) { this.guest = null; this.engine.send({ type: 'params', values: { ...this.patch, filter_frequency: this.cutoff } }); }
    done?.(false);
  }
  // '들었다'는 소리가 시작된 때가 아니라 알아들을 만큼 울린 뒤에 친다.
  ear(label, ms, token) { clearTimeout(this.ears); this.ears = setTimeout(() => { if (token === this.token && label) this.onheard?.(label); }, ms); }
  // 정해진 소리(이름)가 울리고 있거나 곧 울리는가
  isOn(label) { return this.ref?.label === label || this.guest?.label === label || this.choir?.label === label || this.pending === label; }
  get grooving() { return this.hands.has('groove'); }
  get gathering() { return this.gather > 0 && this.gather === this.token; }
  // 지금 나는 소리의 떨림 그대로(오실로스코프가 그린다). 소리가 없으면 null.
  scope() {
    const node = this.engine.scope;
    if (!node || !this.playing || this.asleep) return null;
    this.wave ??= new Float32Array(node.fftSize);
    node.getFloatTimeDomainData(this.wave);
    return { x: this.wave, rate: this.engine.context.sampleRate };
  }
  // 뚝 소리가 나지 않게 짧게 줄이며 멈춘다. 준비하던 소리도 없던 일로 한다.
  stop() {
    if (!this.playing && !this.pending) { this.token++; this.band.stop(); return; }      // 뒤에서 만들던 것(음악 파일)과 남은 여운도 멈춘다
    this.token++; clearTimeout(this.timer); clearTimeout(this.nudging); this.quit();
    this.hands.clear(); this.wanted = this.held = this.tail = this.sent = false;
    this.pending = ''; this.ref = null; this.offAt = Math.min(this.offAt, performance.now());
    this.engine.stopReference(.014); this.engine.cutLive(.014);
    this.emit();
  }
  // 정해진 소리(A·B, 소리 1·2)를 들려준다. 끝까지 들었으면 true.
  // match = 크기를 맞춤, veil = 가린 소리(빛에 답이 새지 않게)
  async play(patch, { hold = PLAY.once, match = true, label = '', veil = false, full = false } = {}) {
    this.quit(); const token = ++this.token;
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
      this.ear(label, full ? end / rate * 900 : Math.min(900, end / rate * 600), token);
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
      const { entry, patch, at, loud, veil, label, hold } = this.ref, o = entry.features.outline, { trace, cut } = entry.render;
      const t = Math.max(0, this.engine.context.currentTime - at), f = t * 100, i = Math.min(o.length - 1, f | 0);
      const a = o[i] || 0, b = o[Math.min(o.length - 1, i + 1)] || 0;
      return {
        id: this.stroke, src: 'ref', label, veil, hold, t, gate: t < hold, level: (a + (b - a) * (f - i)) * loud, loud,
        outline: o, pitch: trace[Math.min(trace.length - 1, t * 1000 | 0)] || 0,
        cutoff: patch.filter_frequency * 2 ** (cut.trace[Math.min(cut.trace.length - 1, t * 1000 | 0)] || 0), ...mixOf(patch)
      };
    }
    if (this.guest) {
      const { patch, label, veil, hold, level } = this.guest, q = this.teleAt >= this.onAt ? this.tele : null, t = (now - this.onAt) / 1000;
      return {
        id: this.stroke, src: 'ref', label, veil, hold, t, gate: t < hold, level: t < hold ? level * .8 : 0, loud: level, groove: true,
        pitch: q ? q.pitch_offset * 96 - 48 : 0, cutoff: q ? denormalize('filter_frequency', q.filter_frequency) : patch.filter_frequency, ...mixOf(patch)
      };
    }
    if (this.choir) {
      const { label, hold, from, finite, patch } = this.choir, at = this.band.look();
      if (at) return {
        id: this.stroke, src: 'ref', label, veil: false, hold, t: finite ? at.time - from * CYCLE : at.t, gate: true, level: Math.min(1, Math.hypot(...Object.values(at.levels)) * .8), loud: 1, groove: true,
        pitch: 0, cutoff: patch.filter_frequency, ...mixOf(patch), band: at
      };
    }
    const p = this.patch, q = this.tele, on = this.held && this.sent || this.tail, fresh = on && q && this.teleAt >= this.onAt;
    const stale = Math.exp(-Math.max(0, now - this.teleAt - 200) / 400);   // 기기가 바빠 소식이 늦어도 빛이 갑자기 꺼지지 않게 천천히 가라앉힌다
    return {
      id: this.stroke, src: on ? 'live' : 'idle', stamp: this.teleAt, label: '', veil: false, hold: 0, riff: this.hands.has('riff'),
      t: on ? (now - this.onAt) / 1000 : 0, gate: this.held && this.sent,
      level: this.grooving && on ? loudOf(p) * .8 : fresh ? q.amp.level * loudOf(p) * stale : 0, loud: loudOf(p), groove: this.grooving,
      pitch: fresh ? q.pitch_offset * 96 - 48 : 0,
      cutoff: fresh ? denormalize('filter_frequency', q.filter_frequency) : this.cutoff, ...mixOf(p)
    };
  }
}
