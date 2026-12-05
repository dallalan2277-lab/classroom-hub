import { SynthDSP, limitSample } from './synth-dsp.js';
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
  render(synth, drums, frame, tell) {
    if (this.pendingSequence) {
      const { pattern, token } = this.pendingSequence;
      const start = (frame + Math.round(this.rate * .08)) / this.rate;
      this.clock = sequenceEvents(pattern, start, this.rate);
      this.pendingSequence = null;
      tell({ type: 'sequenceStart', start, token });
    }
    // Fill from the render clock. UI delays cannot starve this queue.
    if (this.clock) this.queue.push(...this.clock.next(frame / this.rate));
    for (let i = 0; i < synth.length; i++) {
      while (this.queue.length && this.queue[0].frame <= frame + i) {
        const event = this.queue.shift();
        if (event.kind === 'drum') this.hits.push({ data: this.drums[event.drum], i: 0, accent: event.accent });
        else if (event.kind === 'on') this.voice.on(event.id, event.note);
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
      tell({ type: 'telemetry', note: notes.at(-1)?.note ?? null, ...this.voice.snapshot() });
    }
  }
}

export class MasterRenderer {
  constructor(rate, tell) {
    this.rate = rate;
    this.tell = tell;
    this.record = null;
    this.muted = false;
  }
  message(msg) {
    if (msg.type === 'record' && !this.record) {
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
    for (let i = 0; i < output.length; i++) {
      const sample = this.muted ? 0 : limitSample(input?.[i] ?? 0);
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
