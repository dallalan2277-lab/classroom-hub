import { MasterRenderer, VoiceRenderer } from './render.js';
import { roomImpulse, roomMix } from './sounds.js';

function fallback(context, voiceMessage, masterMessage) {
  const voice = context.createScriptProcessor(1024, 0, 2);
  const master = context.createScriptProcessor(1024, 1, 1);
  const source = new VoiceRenderer(context.sampleRate);
  const sink = new MasterRenderer(context.sampleRate, masterMessage);
  voice.onaudioprocess = ({ playbackTime, outputBuffer }) => source.render(
    outputBuffer.getChannelData(0), outputBuffer.getChannelData(1),
    Math.round(playbackTime * context.sampleRate), voiceMessage
  );
  master.onaudioprocess = ({ inputBuffer, outputBuffer }) =>
    sink.render(inputBuffer.getChannelData(0), outputBuffer.getChannelData(0));
  const split = context.createChannelSplitter(2);
  voice.connect(split);
  return {
    voice: split, master, wetOutput: 0, drumOutput: 1, mode: 'fallback',
    toVoice: message => source.message(message), toMaster: message => sink.message(message)
  };
}

function worklets(context, voiceMessage, masterMessage) {
  const voice = new AudioWorkletNode(context, 'classroom-voice', {
    numberOfInputs: 0, numberOfOutputs: 2, outputChannelCount: [1, 1]
  });
  const master = new AudioWorkletNode(context, 'classroom-master', {
    numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1],
    channelCountMode: 'explicit', channelCount: 1
  });
  voice.port.onmessage = ({ data }) => voiceMessage(data);
  master.port.onmessage = ({ data }) => masterMessage(data);
  return {
    voice, master, wetOutput: 0, drumOutput: 1, mode: 'worklet',
    toVoice: message => voice.port.postMessage(message),
    toMaster: message => master.port.postMessage(message)
  };
}

export class AudioEngine {
  constructor(voiceMessage, masterMessage) {
    this.voiceMessage = voiceMessage;
    this.masterMessage = masterMessage;
    this.reference = null;      // the reference buffer that is playing, if any
    this.layers = new Set();    // buffers that sound together (see layer())
    this._cut = null;           // a cutLive() that has not finished yet
    this._cutToken = 0;         // raised by silence() and by every cutLive()
    this._live = false;         // true between enable() and silence()
  }
  async start() {
    if (!this.context) this.context = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    const resume = this.context.resume();
    this.graphPromise ??= this.buildGraph().catch(error => {
      this.graphPromise = null;
      throw error;
    });
    await Promise.all([resume, this.graphPromise]);
  }
  async buildGraph() {
    const context = this.context;
    let graph;
    if (context.audioWorklet && window.AudioWorkletNode) {
      try {
        await context.audioWorklet.addModule(new URL('./engine.worklet.js', import.meta.url));
        graph = worklets(context, this.voiceMessage, this.masterMessage);
      } catch (error) {
        if (!context.createScriptProcessor) throw error;
      }
    }
    graph ??= fallback(context, this.voiceMessage, this.masterMessage);
    const { voice, master, wetOutput, drumOutput } = graph;
    const dry = context.createGain();
    const wet = context.createGain();
    const meter = context.createAnalyser();
    const output = context.createGain();
    const room = context.createConvolver();
    const impulse = roomImpulse(context.sampleRate);
    room.normalize = false;
    const roomBuffer = context.createBuffer(1, impulse.length, context.sampleRate);
    roomBuffer.copyToChannel(impulse, 0);
    room.buffer = roomBuffer;
    dry.gain.value = roomMix.dry;
    wet.gain.value = roomMix.wet;
    meter.fftSize = 1024;
    voice.connect(dry, wetOutput).connect(master);
    voice.connect(room, wetOutput).connect(wet).connect(master);
    voice.connect(master, drumOutput);
    master.connect(output).connect(meter).connect(context.destination);
    // The learning stage draws the wave itself (before the room), so the shape
    // on the screen is the shape the voice makes.
    const scope = context.createAnalyser();
    scope.fftSize = 8192;      // long enough to find one whole turn of a 12 Hz wave
    voice.connect(scope, wetOutput);
    this.graph = { ...graph, meter, scope, output, dry, room };
  }
  // The analyser sits after the limiter, so it shows the live voice and a
  // reference buffer alike.
  get analyser() { return this.graph?.meter ?? null; }
  get scope() { return this.graph?.scope ?? null; }
  send(message) { this.graph?.toVoice(message); }
  capture(message) { this.graph?.toMaster(message); }
  keepRecordingClock(running) {
    if (running && !this.clockSignal) {
      // Keep the live sink rendering during digital silence. This signal is
      // downstream of the recorder and far below the resolution of PCM16.
      const signal = this.context.createOscillator();
      const gain = this.context.createGain();
      signal.frequency.value = 10;
      gain.gain.value = 1e-7;
      signal.connect(gain).connect(this.graph.output);
      signal.start();
      this.clockSignal = signal;
    } else if (!running && this.clockSignal) {
      this.clockSignal.stop();
      this.clockSignal = null;
    }
  }
  enable() {
    if (this.graph) {
      this.capture({ type: 'mute', value: false });
      this.graph.output.gain.setValueAtTime(1, this.context.currentTime);
      this._live = true;
    }
  }
  silence() {
    if (!this.graph) return;
    const now = this.context.currentTime, gain = this.graph.output.gain;
    // A cutLive() that is still waiting must not bring the output back.
    this._cutToken++;
    this._live = false;
    this._endCut(false);
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(0, now);
    this.send({ type: 'silence' });
    this.capture({ type: 'mute', value: true });
    this.stopReference(0);
    this.stopLayers(0);
  }

  // Starts one of several buffers that sound together, at a context time and
  // from `offset` seconds inside the buffer. It takes the path of the live
  // voice: dry and room into the limiter. The handle's stop(fade) ends it.
  layer(buffer, at, offset = 0) {
    if (!this.graph) return null;
    const { context, layers } = this, source = context.createBufferSource(), level = context.createGain();
    source.buffer = buffer;
    level.gain.value = offset > 0 ? 0 : 1;
    if (offset > 0) { level.gain.setValueAtTime(0, at); level.gain.linearRampToValueAtTime(1, at + .03); }
    source.connect(level);
    for (const path of [this.graph.dry, this.graph.room, this.graph.scope]) level.connect(path);
    const gone = () => { layers.delete(handle); level.disconnect(); };
    const handle = {
      stop(fade = .03) {
        if (!layers.delete(handle)) return;
        const now = context.currentTime;
        if (at > now || fade <= 0) { source.onended = null; try { source.stop(); } catch { /* never started */ } level.disconnect(); return; }
        const held = level.gain.value;
        level.gain.cancelScheduledValues(now); level.gain.setValueAtTime(held, now); level.gain.linearRampToValueAtTime(0, now + fade);
        try { source.stop(now + fade + .005); } catch { level.disconnect(); }
      }
    };
    source.onended = gone;
    layers.add(handle);
    source.start(at, offset);
    return handle;
  }
  stopLayers(fade = .02) { for (const one of [...this.layers]) one.stop(fade); }

  // Plays a rendered buffer through the path of the live voice: dry and room
  // into the limiter. Returns the context time at which it starts, or null
  // when there is no graph yet. onended(stopped) is called once: false when
  // the buffer ran to its end, true when stopReference() or silence() cut it.
  playReference(samples, sampleRate, { gain = 1, onended } = {}) {
    if (!this.graph || !this.context || !samples?.length) return null;
    this.stopReference();
    const context = this.context, fade = 0.004;
    const start = context.currentTime + 0.012;
    const end = start + samples.length / sampleRate;
    const buffer = context.createBuffer(1, samples.length, sampleRate);
    buffer.getChannelData(0).set(samples);
    const source = context.createBufferSource();
    const level = context.createGain();
    source.buffer = buffer;
    level.gain.value = 0;
    level.gain.setValueAtTime(0, start);
    level.gain.linearRampToValueAtTime(gain, start + fade);
    // A render that is cut before its release has died away ends without a click.
    const out = Math.min(0.03, (end - start) / 4);
    if (end - out > start + fade) {
      level.gain.setValueAtTime(gain, end - out);
      level.gain.linearRampToValueAtTime(0, end);
    }
    source.connect(level);
    level.connect(this.graph.dry);
    level.connect(this.graph.room);
    level.connect(this.graph.scope);
    const reference = this.reference = { source, level, onended };
    source.onended = () => {
      level.disconnect();
      if (this.reference !== reference) return;
      this.reference = null;
      onended?.(false);
    };
    source.start(start);
    return start;
  }
  stopReference(fade = 0.004) {
    const reference = this.reference;
    if (!reference) return;
    this.reference = null;
    const { source, level, onended } = reference;
    const now = this.context.currentTime, held = level.gain.value;
    level.gain.cancelScheduledValues(now);
    if (fade > 0) {
      level.gain.setValueAtTime(held, now);
      level.gain.linearRampToValueAtTime(0, now + fade);
      source.onended = () => level.disconnect();
      try { source.stop(now + fade + 0.002); } catch { level.disconnect(); }
    } else {
      level.gain.setValueAtTime(0, now);
      source.onended = null;
      try { source.stop(); } catch { /* never started */ }
      level.disconnect();
    }
    onended?.(true);
  }

  // Empties the live voice without a click, so the next note or reference
  // buffer starts from silence: the output falls to zero over `fade` seconds,
  // the voice is reset (envelopes at zero, no release left), and `gap`
  // seconds later the output returns over 4 ms. This also ends a running
  // sequence inside the voice renderer, as every 'silence' message does.
  // Resolves true once the output is back, false when silence() or a newer
  // cutLive() took over meanwhile, or when the engine is not enabled.
  cutLive(fade = 0.004, gap = 0.012) {
    if (!this.graph || !this._live) return Promise.resolve(false);
    this._endCut(false);
    const token = ++this._cutToken;
    const context = this.context, gain = this.graph.output.gain;
    const rise = 0.004;
    const now = context.currentTime, held = gain.value;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(held, now);
    if (fade > 0) gain.linearRampToValueAtTime(0, now + fade);
    else gain.setValueAtTime(0, now);
    // The script processor path holds two 1024-frame blocks of old sound.
    if (this.graph.mode === 'fallback') gap = Math.max(gap, 4 * 1024 / context.sampleRate);
    return new Promise(resolve => {
      const cut = this._cut = { resolve, timer: 0 };
      const wait = (seconds, next) => { cut.timer = setTimeout(next, Math.max(0, seconds * 1000)); };
      let tries = 0;
      const reset = () => {
        if (this._cut !== cut || token !== this._cutToken) return;
        const left = now + fade - context.currentTime;
        if (left > 0 && context.state === 'running' && tries++ < 20) return wait(left + 0.001, reset);
        this.send({ type: 'silence' });
        // Counted from the reset itself, so a late timer cannot let the last
        // block of the old sound through.
        const back = Math.max(now + fade + gap, context.currentTime + gap * 0.75);
        gain.setValueAtTime(0, back);
        gain.linearRampToValueAtTime(1, back + rise);
        wait(back + rise - context.currentTime, () => {
          if (this._cut === cut && token === this._cutToken) this._endCut(true);
        });
      };
      wait(fade + 0.001, reset);
    });
  }
  _endCut(done) {
    const cut = this._cut;
    if (!cut) return;
    this._cut = null;
    clearTimeout(cut.timer);
    cut.resolve(done);
  }
}

export function pcm16Wave(chunks, frames, rate) {
  const buffer = new ArrayBuffer(44 + frames * 2);
  const view = new DataView(buffer);
  const tag = (offset, name) => [...name].forEach((char, i) => view.setUint8(offset + i, char.charCodeAt(0)));
  tag(0, 'RIFF'); view.setUint32(4, buffer.byteLength - 8, true); tag(8, 'WAVE');
  tag(12, 'fmt '); view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  tag(36, 'data'); view.setUint32(40, frames * 2, true);
  let at = 44;
  for (const part of chunks) {
    for (const x of part) {
      if (at === buffer.byteLength) return buffer;
      view.setInt16(at, Math.round(Math.min(1, Math.max(-1, x)) * (x < 0 ? 32768 : 32767)), true);
      at += 2;
    }
  }
  return buffer;
}
