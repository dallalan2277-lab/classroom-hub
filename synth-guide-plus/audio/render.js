import { SynthDSP } from './synth-dsp.js';
import { drumSamples } from './sounds.js';
import { sequenceEvents } from './sequence-clock.js';

export class VoiceRenderer {
  constructor(rate) {
    this.voice = new SynthDSP(rate);
    this.drums = drumSamples(rate);
    this.queue = [];
    this.hits = [];
    this.rate = rate;
    this.drumFadeFrames = Math.round(rate * .006);
    this.untilTelemetry = 0;
  }
  message(msg) {
    switch (msg.type) {
      case 'params': this.voice.setParams(msg.values); break;
      case 'on': this.voice.on(msg.id, msg.note); break;
      case 'off': this.voice.off(msg.id); break;
      case 'sequence': this.pendingSequence = msg; break;
      case 'schedule':
        for (const item of msg.events) this.queue.push(item);
        this.queue.sort((a, b) => a.frame - b.frame);
        break;
      case 'stop':
        this.pendingSequence = this.clock = null;
        this.queue.length = 0;
        for (const hit of this.hits) hit.fade ??= this.drumFadeFrames;
        for (const entry of this.voice.notes.slice()) if (entry.id.startsWith('seq:')) this.voice.off(entry.id);
        break;
      case 'silence':
        this.pendingSequence = this.clock = null;
        this.queue.length = this.hits.length = 0;
        this.voice.silence();
        break;
    }
  }
  // Position inside the running pattern, 0..1, read from the render clock.
  sequenceProgress(frame) {
    if (!this.clock) return null;
    const cycles = (frame / this.rate - this.clockStart) / this.clock.cycleLength;
    return cycles <= 0 ? 0 : cycles - Math.floor(cycles);
  }
  render(synth, drums, frame, tell) {
    if (this.pendingSequence) {
      const { pattern, token } = this.pendingSequence;
      const start = (frame + Math.round(this.rate * .08)) / this.rate;
      this.clock = sequenceEvents(pattern, start, this.rate);
      this.clockStart = start;
      this.pendingSequence = null;
      tell({ type: 'sequenceStart', start, token });
    }
    // Fill from the render clock. UI delays cannot starve this queue.
    if (this.clock) this.queue.push(...this.clock.next(frame / this.rate));
    for (let i = 0; i < synth.length; i++) {
      while (this.queue.length && this.queue[0].frame <= frame + i) {
        const event = this.queue.shift();
        if (event.kind === 'drum') this.hits.push({ data: this.drums[event.drum], i: 0, accent: event.accent });
        else if (event.kind === 'on') this.voice.on(event.id, event.note, true);
        else this.voice.off(event.id);
      }
      synth[i] = this.voice.step();
      let mix = 0;
      for (let j = this.hits.length - 1; j >= 0; j--) {
        const hit = this.hits[j];
        const gain = hit.fade === undefined ? 1 : hit.fade-- / this.drumFadeFrames;
        mix += hit.data[hit.i++] * hit.accent * gain;
        if (hit.i === hit.data.length || hit.fade === 0) this.hits.splice(j, 1);
      }
      drums[i] = mix;
    }
    this.untilTelemetry -= synth.length;
    if (this.untilTelemetry <= 0) {
      this.untilTelemetry += Math.ceil(this.rate / 50);
      if (this.untilTelemetry <= 0) this.untilTelemetry = Math.ceil(this.rate / 50);
      const notes = this.voice.notes;
      tell({
        type: 'telemetry', note: notes.at(-1)?.note ?? null, ...this.voice.snapshot(),
        sequence_progress: this.sequenceProgress(frame + synth.length)
      });
    }
  }
}

// Look-ahead peak limiter. Below the ceiling the gain is exactly 1, so normal
// playing passes untouched. Above it the gain is lowered before the peak
// arrives and never lets a sample through over the ceiling:
//   peak  = largest |x| of the last `look` samples (sliding maximum)
//   need  = ceiling / peak, at most 1
//   gain  = need, followed by a fast and a slow release, then averaged twice
//           over look/2 samples so it moves without corners
//   out   = x delayed by look − 1 samples, times gain
// Every gain value that reaches a delayed sample was computed while that
// sample was inside the peak window, so the product stays under the ceiling.
const limiterCeiling = 10 ** (-0.3 / 20);
class Limiter {
  constructor(rate) {
    const look = Math.max(8, Math.round(rate * 0.0025 / 2) * 2);
    let size = 16;
    while (size < look + 1) size *= 2;
    this.look = look;
    this.mask = size - 1;
    this.line = new Float64Array(size);
    this.peaks = new Float64Array(size);
    this.peakFrames = new Float64Array(size);
    this.head = this.count = this.frame = this.write = 0;
    this.half = look / 2;
    this.first = new Float64Array(this.half).fill(1);
    this.second = new Float64Array(this.half).fill(1);
    this.firstSum = this.secondSum = this.half;
    this.at = 0;
    this.fast = this.slow = 1;
    this.fastRelease = 1 - Math.exp(-1 / (0.06 * rate));
    this.slowAttack = 1 - Math.exp(-1 / (0.25 * rate));
    this.slowRelease = 1 - Math.exp(-1 / (2 * rate));
  }
  step(input) {
    let level = Math.abs(input);
    if (!(level < Infinity)) input = level = 0;
    const { mask, peaks, peakFrames, look } = this;
    // Sliding maximum: a queue of candidates in falling order.
    while (this.count && peaks[this.head + this.count - 1 & mask] <= level) this.count--;
    const tail = this.head + this.count & mask;
    peaks[tail] = level;
    peakFrames[tail] = this.frame;
    this.count++;
    if (peakFrames[this.head] <= this.frame - look) {
      this.head = this.head + 1 & mask;
      this.count--;
    }
    this.frame++;
    const peak = peaks[this.head];
    const need = peak > limiterCeiling ? limiterCeiling / peak : 1;

    const released = this.fast + (1 - this.fast) * this.fastRelease;
    this.fast = need < released ? need : released;
    // The slow stage settles on sustained reduction, so a steady loud patch
    // gets a steady gain; short peaks are left to the fast stage.
    this.slow += this.fast < this.slow ? (this.fast - this.slow) * this.slowAttack
      : (1 - this.slow) * this.slowRelease;
    const gain = this.fast < this.slow ? this.fast : this.slow;

    const at = this.at;
    this.firstSum += gain - this.first[at];
    this.first[at] = gain;
    const once = this.firstSum / this.half;
    this.secondSum += once - this.second[at];
    this.second[at] = once;
    if ((this.at = at + 1) === this.half) {
      // Rebuild the running sums so rounding can never accumulate.
      this.at = 0;
      let a = 0, b = 0;
      for (let i = 0; i < this.half; i++) { a += this.first[i]; b += this.second[i]; }
      this.firstSum = a;
      this.secondSum = b;
    }
    const smooth = this.secondSum / this.half;

    const line = this.line;
    line[this.write] = input;
    const output = line[this.write - (look - 1) & mask] * smooth;
    this.write = this.write + 1 & mask;
    return output > limiterCeiling ? limiterCeiling : output < -limiterCeiling ? -limiterCeiling : output;
  }
}

export class MasterRenderer {
  constructor(rate, tell) {
    this.rate = rate;
    this.tell = tell;
    this.record = null;
    this.muted = false;
    this.limiter = new Limiter(rate);
  }
  message(msg) {
    if (msg.type === 'record') {          // a take that never got its 'finish' gives way
      this.record = { id: msg.id, frames: 0, chunk: new Float32Array(4096), cursor: 0 };
    }
    if (msg.type === 'finish' && this.record?.id === msg.id) this.finish();
    if (msg.type === 'mute') this.muted = msg.value;
  }
  sendChunk() {
    const record = this.record;
    if (!record.cursor) return;
    const data = record.cursor === record.chunk.length ? record.chunk : record.chunk.slice(0, record.cursor);
    this.tell({ type: 'chunk', id: record.id, data }, [data.buffer]);
    record.chunk = new Float32Array(4096);
    record.cursor = 0;
  }
  finish() {
    if (!this.record) return;
    this.sendChunk();
    const { id, frames } = this.record;
    this.record = null;
    this.tell({ type: 'recordEnd', id, frames });
  }
  render(input, output) {
    const limiter = this.limiter;
    for (let i = 0; i < output.length; i++) {
      // While muted the limiter keeps running on silence, so nothing old
      // is left in its delay line when the sound comes back.
      const limited = limiter.step(this.muted ? 0 : input?.[i] ?? 0);
      const sample = this.muted ? 0 : limited;
      output[i] = sample;
      const rec = this.record;
      if (!rec) continue;
      rec.chunk[rec.cursor++] = sample;
      rec.frames++;
      if (rec.cursor === rec.chunk.length) this.sendChunk();
      if (rec.frames === this.rate * 60) this.finish();
    }
  }
}
