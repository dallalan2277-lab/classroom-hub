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
    this.graph = { ...graph, meter, output };
  }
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
    }
  }
  silence() {
    if (!this.graph) return;
    this.graph.output.gain.setValueAtTime(0, this.context.currentTime);
    this.send({ type: 'silence' });
    this.capture({ type: 'mute', value: true });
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
