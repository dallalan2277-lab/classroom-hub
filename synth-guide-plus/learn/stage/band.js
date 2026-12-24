// 여러 층을 함께 울린다(2차시). 신디사이저의 목소리는 한 번에 한 음뿐이라, 층마다 두 마디를 미리 만들어 두고 같은 시계로 나란히 튼다.
// - 소리를 만드는 방법은 자유 연주·1차시와 같다(SynthDSP). 큰북만 자유 연주의 전자 드럼을 가져다 쓴다.
// - 두 마디 뒤에도 남는 여운은 자르지 않는다. 다음 두 마디와 저절로 겹친다.
// - 연주하는 동안 고치면 그 층만 다시 만들어, 하던 자리에서 짧게 바꿔 끼운다.
//
// read() → { parts: [{ id, patch, notes:[[박, 음, 길이], …], kicks:[박, …], target(LKFS) }], plan(층마다 토막 켜고 끄기) 또는 null, off(Set, 끈 층) }
import { SynthDSP } from '../../audio/synth-dsp.js';
import { MasterRenderer } from '../../audio/render.js';
import { drumSamples, roomMix } from '../../audio/sounds.js';
import { defaults } from '../../audio/parameters.js';
import { loudness, nextTask } from '../audio-eval.js';
import { BEATS, BPM, COLS, PARTS, ROLES } from '../piece.js';

export const CYCLE = BEATS * 60 / BPM;             // 두 마디(초)
const TAIL = 3.5, AHEAD = .45, KICK = .4;
const FAST = 20;                                    // 크기를 맞출 때 쓰는 어택(ms)
const BOOST = 5, PEAK = .6;                         // 작은 소리를 키우는 끝(약 14dB)과 한 층의 가장 큰 값
const SLOW = 'amplitude_envelope_attack', RING = 'amplitude_envelope_release';

let drum = null, drumRate = 0;
const kickOf = rate => { if (drumRate !== rate) { drum = drumSamples(rate)[0]; drumRate = rate; } return drum; };

// 한 층의 두 마디. 0.25초어치씩 만들고 그때마다 다른 일에 차례를 준다.
async function perform(patch, notes, rate, alive) {
  const voice = new SynthDSP(rate, { ...defaults, ...patch }), ring = Math.min(TAIL, patch[RING] / 1000 + .1);
  const total = Math.round((CYCLE + ring) * rate), x = new Float32Array(total), beat = rate * 60 / BPM;
  const events = notes.flatMap(([at, note, length], i) => [[Math.round(at * beat), 1, i, note], [Math.round((at + length) * beat), 0, i, note]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  for (let i = 0, next = 0; i < total;) {
    for (const end = Math.min(total, i + (rate >> 2)); i < end; i++) {
      while (next < events.length && events[next][0] <= i) { const [, on, id, note] = events[next++]; if (on) voice.on('b' + id, note); else voice.off('b' + id); }
      x[i] = voice.step();
    }
    await nextTask();
    if (!alive()) return null;
  }
  // 여운이 다 끝나기 전에 자르는 소리는 끝을 부드럽게 줄인다.
  const fade = Math.round(rate * .3);
  if (patch[RING] / 1000 + .1 > TAIL) for (let i = 0; i < fade; i++) x[total - 1 - i] *= i / fade;
  return x;
}

// 다른 층과 함께 울릴 크기. 밝기나 여운 때문에 커지고 작아지는 것은 맞춰 주지만, 어택이 길어서 음이 다 자라기 전에 끝나는 것은 맞추지 않는다
// (천천히 시작하는 소리에 빠른 일을 맡기면 정말로 잘 안 들려야 한다).
async function render(part, rate, alive) {
  const { patch, notes, kicks, target } = part;
  if (!notes.length && !kicks.length) return { x: null, outline: null };
  let x = new Float32Array(Math.round((CYCLE + .4) * rate)), gain = 0;
  if (notes.length) {
    x = await perform(patch, notes, rate, alive); if (!x) return null;
    const full = patch[SLOW] > FAST ? await perform({ ...patch, [SLOW]: FAST }, notes, rate, alive) : x; if (!full) return null;
    let peak = 1e-6; for (let i = 0; i < full.length; i++) peak = Math.max(peak, Math.abs(full[i]));
    gain = Math.min(10 ** ((target - loudness(full, rate)) / 20), BOOST, PEAK / peak);
    for (let i = 0; i < x.length; i++) x[i] *= gain;
  }
  const hop = Math.round(rate / 50), outline = new Float32Array(Math.ceil(x.length / hop));      // 빛이 따라갈 크기(1초에 50칸)
  for (let i = 0, sum = 0; i < x.length; i++) { sum = Math.max(sum, Math.abs(x[i])); if ((i + 1) % hop === 0 || i === x.length - 1) { outline[i / hop | 0] = sum; sum = 0; } }
  if (kicks.length) {
    const hit = kickOf(rate);
    for (const at of kicks) for (let i = 0, from = Math.round(at * rate * 60 / BPM); i < hit.length && from + i < x.length; i++) x[from + i] += hit[i] * KICK;
  }
  return { x, outline };
}

export class Band {
  constructor(engine) {
    this.engine = engine; this.cache = new Map(); this.jobs = new Map();
    this.on = false; this.spec = null; this.live = []; this.now = {};     // live = 틀어 놓은 버퍼 { id, n, handle }, now = 층마다 지금 쓰는 소리
    this.turn = 0; this.timer = 0;
  }
  get rate() { return this.engine.context?.sampleRate ?? 48000; }
  key(part) { return [this.rate, part.target, part.kicks, JSON.stringify(part.notes), ...Object.values({ ...defaults, ...part.patch })].join(); }
  // 만들어 둔 소리. 없으면 null
  ready(part) { const key = this.key(part), hit = this.cache.get(key); if (hit) { this.cache.delete(key); this.cache.set(key, hit); } return hit ?? null; }      // 쓴 것은 맨 뒤로(오래 안 쓴 것부터 버린다)
  async make(part, alive = () => true) {
    const key = this.key(part), hit = this.cache.get(key);
    if (hit) { this.cache.delete(key); this.cache.set(key, hit); return hit; }
    if (this.jobs.has(key)) { const got = await this.jobs.get(key); if (got || !alive()) return got; return this.make(part, alive); }
    const rate = this.rate, job = render(part, rate, alive).then(made => {
      if (!made) return null;
      if (made.x) { const { context } = this.engine; made.buffer = context ? context.createBuffer(1, made.x.length, rate) : new AudioBuffer({ length: made.x.length, numberOfChannels: 1, sampleRate: rate }); made.buffer.copyToChannel(made.x, 0); made.x = null; }
      this.cache.set(key, made); while (this.cache.size > 18) this.cache.delete(this.cache.keys().next().value);
      return made;
    }, () => null).finally(() => this.jobs.delete(key));
    this.jobs.set(key, job);
    return job;
  }
  // 울리기 전에 모든 층을 만들어 둔다. 느린 기기에서도 한 번에 하나씩만 만든다.
  async prepare(read, alive) {
    const spec = read(), now = {};
    for (const part of spec.parts) { const made = await this.make(part, alive); if (!alive()) return false; now[part.id] = made; }
    this.pending = { spec, now };
    return true;
  }
  // loops = 두 마디를 몇 번(짜임이 있으면 여덟 토막). from = 몇째 토막부터
  start(read, { loops = Infinity, from = 0, ended }) {
    this.stop();
    const { spec, now } = this.pending;
    Object.assign(this, { read, spec, now, on: true, ended, from, next: from, total: spec.plan ? PARTS : loops, pending: null });
    this.t0 = this.engine.context.currentTime + .06 - from * CYCLE;
    this.timer = setInterval(() => this.tick(), 90); this.tick();
    this.refresh();                                  // 준비하는 동안 바뀐 것이 있으면 바로 고친다
  }
  sounds(id, n) { const { plan, off } = this.spec; return plan ? !!plan[ROLES.findIndex(role => role.id === id)][n] : !off?.has(id); }
  place(id, n, at, offset = 0) {
    const made = this.now[id];
    if (!made?.buffer || !this.sounds(id, n) || offset >= made.buffer.duration) return;
    const handle = this.engine.layer(made.buffer, at, offset);
    if (handle) this.live.push({ id, n, handle });
  }
  tick() {
    if (!this.on) return;
    const { currentTime: time } = this.engine.context;
    while (this.next < this.total && this.t0 + this.next * CYCLE < time + AHEAD) {
      const at = this.t0 + this.next * CYCLE, late = Math.max(0, time + .01 - at);     // 기기가 바빠 늦었으면 제자리부터
      for (const part of this.spec.parts) this.place(part.id, this.next, at + late, late);
      this.next++;
    }
    const n = Math.floor((time - this.t0) / CYCLE);
    this.live = this.live.filter(one => one.n >= n - 1);
    if (this.next >= this.total && time > this.t0 + this.total * CYCLE + .35) { const done = this.ended; this.finish(); done?.(); }
  }
  // 읽어 온 것이 달라졌으면(소리·가락·모양·짜임·끄기) 달라진 층만 바꿔 끼운다.
  async refresh() {
    if (!this.on) return;
    const turn = ++this.turn, was = this.spec, spec = this.read(), alive = () => this.on && turn === this.turn;
    const seat = part => { const at = Math.max(this.from, Math.floor((this.engine.context.currentTime - this.t0) / CYCLE)); return at; };
    // 켜고 끄기와 짜임은 기다리지 않고 바로
    const changed = spec.parts.filter(part => { for (let n = seat(); n < this.next; n++) { this.spec = was; const a = this.sounds(part.id, n); this.spec = spec; if (a !== this.sounds(part.id, n)) return true; } return false; });
    this.spec = spec; for (const part of changed) this.swap(part.id, seat());
    for (const part of spec.parts) {
      const made = this.ready(part) ?? await this.make(part, alive);
      if (!alive()) return;
      if (made && made !== this.now[part.id]) { this.now[part.id] = made; this.swap(part.id, seat()); }
    }
  }
  swap(id, n) {
    for (const one of this.live) if (one.id === id) one.handle.stop(.04);
    this.live = this.live.filter(one => one.id !== id);
    const time = this.engine.context.currentTime + .015;
    for (; n < this.next; n++) { const at = this.t0 + n * CYCLE, late = Math.max(0, time - at); this.place(id, n, at + late, late); }
  }
  finish() { this.on = false; this.turn++; clearInterval(this.timer); this.live = []; }      // 남은 여운은 다음 소리가 날 때까지 그대로 둔다
  stop() { if (this.on) this.finish(); this.engine.stopLayers(.03); }                            // 저절로 끝난 뒤 남아 있던 여운도 함께 거둔다
  // 지금 어디를 연주하는가. levels = 층마다 지금 크기(0..1쯤)
  look() {
    if (!this.on) return null;
    const time = Math.max(0, this.engine.context.currentTime - this.t0 - this.from * CYCLE) + this.from * CYCLE, n = Math.min(this.total - 1, Math.floor(time / CYCLE)), t = time - n * CYCLE, levels = {};
    for (const part of this.spec.parts) levels[part.id] = this.sounds(part.id, n) ? Math.min(1, (this.now[part.id]?.outline?.[t * 50 | 0] ?? 0) * 4) : 0;
    return { n, t, time, beat: Math.min(BEATS - 1e-6, t * BPM / 60), col: Math.min(COLS - 1, t * BPM / 30 | 0), levels, plan: this.spec.plan, total: this.total };
  }

  // 처음부터 끝까지를 파일 하나로. 들을 때와 같은 울림과 크기 지킴이를 거친다. 돌려주는 값은 { x, rate } 또는 null
  async mixdown(read, alive = () => true) {
    const spec = read(), rate = this.rate, length = Math.ceil((PARTS * CYCLE + TAIL) * rate), room = this.engine.graph?.room?.buffer;
    const context = new OfflineAudioContext(1, length, rate), dry = context.createGain(), wet = context.createGain();
    dry.gain.value = roomMix.dry; wet.gain.value = roomMix.wet; dry.connect(context.destination);
    if (room) { const hall = context.createConvolver(); hall.normalize = false; hall.buffer = room; wet.connect(hall).connect(context.destination); }
    for (const part of spec.parts) {
      const made = await this.make(part, alive); if (!alive()) return null;
      const line = spec.plan[ROLES.findIndex(role => role.id === part.id)];
      if (made?.buffer) line.forEach((on, n) => { if (!on) return; const source = context.createBufferSource(); source.buffer = made.buffer; source.connect(dry); source.connect(wet); source.start(n * CYCLE); });
    }
    const x = (await context.startRendering()).getChannelData(0), master = new MasterRenderer(rate, () => {}), step = rate >> 1;
    for (let i = 0; i < length; i += step) { const cut = x.subarray(i, Math.min(length, i + step)); master.render(cut, cut); await nextTask(); if (!alive()) return null; }
    // 끝의 빈 곳은 잘라 낸다.
    let end = length; while (end > rate && Math.abs(x[end - 1]) < 1e-4) end--;
    return { x: x.subarray(0, Math.min(length, end + (rate >> 3))), rate };
  }
}
