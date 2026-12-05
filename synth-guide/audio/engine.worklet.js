import { MasterRenderer, VoiceRenderer } from './render.js';

class VoiceProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.renderer = new VoiceRenderer(sampleRate);
    this.port.onmessage = event => this.renderer.message(event.data);
  }
  process(inputs, outputs) {
    this.renderer.render(outputs[0][0], outputs[1][0], currentFrame, data => this.port.postMessage(data));
    return true;
  }
}
class MasterProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.renderer = new MasterRenderer(sampleRate, (data, transfer) => this.port.postMessage(data, transfer ?? []));
    this.port.onmessage = event => this.renderer.message(event.data);
  }
  process(inputs, outputs) {
    this.renderer.render(inputs[0][0], outputs[0][0]);
    return true;
  }
}
registerProcessor('classroom-voice', VoiceProcessor);
registerProcessor('classroom-master', MasterProcessor);
