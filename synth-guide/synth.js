'use strict';

const controls = Object.fromEntries(
  [...document.querySelectorAll('.controls [id]')].map((input) => [input.id, input]),
);
const status = document.getElementById('studio-status');
const preset = document.getElementById('preset');
const sequenceButton = document.getElementById('sequence');
const recordButton = document.getElementById('record');
const pad = document.getElementById('play-pad');
const keys = [...document.querySelectorAll('[data-note]')];

const defaults = Object.fromEntries(
  Object.entries(controls).map(([name, input]) => [name, input.value]),
);
const presets = {
  warm: {},
  bright: { square: 10, saw: 78, cutoff: 77, resonance: 22, release: 9 },
  pulse: { square: 82, width: 26, saw: 8, cutoff: 66, 'lfo-target': 'pitch', 'lfo-depth': 42, 'lfo-rate': 48 },
  noise: { square: 0, saw: 0, noise: 73, cutoff: 43, resonance: 27, attack: 24, release: 38 },
};

const melody = [60, 64, 67, 69, 67, 64, 62, 67];
let synth;
let sequenceTimer;
let releaseTimer;
let activeKey;
let padPointer = null;
let recorder;
let recordTimer;
let recordingURL;

function value(name) {
  return Number(controls[name].value);
}

function makeSynth() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  const context = new Audio();
  const square = context.createOscillator();
  const saw = context.createOscillator();
  saw.type = 'sawtooth';
  const squareLevel = context.createGain();
  const sawLevel = context.createGain();
  const noiseLevel = context.createGain();
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  const gate = context.createGain();
  gate.gain.value = 0;
  const master = context.createGain();
  const lfo = context.createOscillator();
  const pitchDepth = context.createGain();
  const filterDepth = context.createGain();
  const noise = context.createBufferSource();
  noise.buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const samples = noise.buffer.getChannelData(0);
  for (let index = 0; index < samples.length; index += 1) samples[index] = Math.random() * 2 - 1;
  noise.loop = true;

  square.connect(squareLevel).connect(filter);
  saw.connect(sawLevel).connect(filter);
  noise.connect(noiseLevel).connect(filter);
  filter.connect(gate).connect(master).connect(context.destination);
  lfo.connect(pitchDepth);
  pitchDepth.connect(square.detune);
  pitchDepth.connect(saw.detune);
  lfo.connect(filterDepth).connect(filter.detune);
  const recordingDestination = context.createMediaStreamDestination();
  master.connect(recordingDestination);
  [square, saw, noise, lfo].forEach((node) => node.start());

  return {
    context, square, saw, squareLevel, sawLevel, noiseLevel, filter, gate, master, lfo,
    pitchDepth, filterDepth, recordingStream: recordingDestination.stream,
  };
}

async function ensureAudio() {
  try {
    if (!synth) {
      synth = makeSynth();
      updateSound();
    }
    await synth.context.resume();
    return true;
  } catch {
    status.textContent = '소리를 시작할 수 없어요. 최신 브라우저에서 다시 열어 주세요.';
    return false;
  }
}

function updateSound() {
  if (!synth) return;
  const { context, square, squareLevel, sawLevel, noiseLevel, filter, master, lfo, pitchDepth, filterDepth } = synth;
  const now = context.currentTime;
  const width = value('width') / 100;
  if (synth.pulseWidth !== width) {
    const real = new Float32Array(28);
    const imaginary = new Float32Array(real.length);
    for (let harmonic = 1; harmonic < real.length; harmonic += 1) {
      real[harmonic] = 2 * Math.sin(Math.PI * harmonic * width) / (Math.PI * harmonic);
    }
    square.setPeriodicWave(context.createPeriodicWave(real, imaginary));
    synth.pulseWidth = width;
  }
  squareLevel.gain.setTargetAtTime(value('square') / 100, now, 0.02);
  sawLevel.gain.setTargetAtTime(value('saw') / 100, now, 0.02);
  noiseLevel.gain.setTargetAtTime(value('noise') / 100, now, 0.02);
  master.gain.setTargetAtTime(value('volume') / 220, now, 0.03);
  filter.frequency.cancelScheduledValues(now);
  filter.frequency.setTargetAtTime(filterFrequency(), now, 0.03);
  filter.Q.setTargetAtTime(value('resonance') / 9, now, 0.03);
  lfo.frequency.setTargetAtTime(value('lfo-rate') / 10, now, 0.03);
  const lfoDepth = value('lfo-depth');
  const changePitch = controls['lfo-target'].value === 'pitch';
  pitchDepth.gain.setTargetAtTime(changePitch ? lfoDepth : 0, now, 0.03);
  filterDepth.gain.setTargetAtTime(changePitch ? 0 : lfoDepth * 14, now, 0.03);
}

function filterFrequency() {
  return 180 * 48 ** (value('cutoff') / 100);
}

function hold(param, time) {
  if (typeof param.cancelAndHoldAtTime === 'function') {
    param.cancelAndHoldAtTime(time);
  } else {
    const previous = param.value;
    param.cancelScheduledValues(time);
    param.setValueAtTime(previous, time);
  }
}

function tune(note) {
  const now = synth.context.currentTime;
  const frequency = 440 * 2 ** ((note + value('pitch') - 69) / 12);
  for (const oscillator of [synth.square, synth.saw]) {
    hold(oscillator.frequency, now);
    oscillator.frequency.setTargetAtTime(frequency, now, 0.003 + value('glide') / 420);
  }
}

function highlight(note) {
  if (activeKey) activeKey.classList.remove('active');
  activeKey = keys.find((key) => Number(key.dataset.note) === note);
  if (activeKey) activeKey.classList.add('active');
}

function releaseNote() {
  clearTimeout(releaseTimer);
  highlight();
  if (!synth) return;
  const { context, gate } = synth;
  const now = context.currentTime;
  hold(gate.gain, now);
  gate.gain.setTargetAtTime(0, now, 0.018 + value('release') / 320);
}

function playNote(note, duration) {
  clearTimeout(releaseTimer);
  const { context, gate, filter } = synth;
  const now = context.currentTime;
  const attack = 0.012 + value('attack') / 160;
  const decay = 0.025 + value('decay') / 160;
  const sustain = value('sustain') / 100;
  tune(note);
  hold(gate.gain, now);
  gate.gain.linearRampToValueAtTime(0.68, now + attack);
  gate.gain.linearRampToValueAtTime(0.68 * sustain, now + attack + decay);
  const cutoff = filterFrequency();
  hold(filter.frequency, now);
  filter.frequency.setValueAtTime(Math.min(18000, cutoff * (1 + value('mod') / 32)), now);
  filter.frequency.exponentialRampToValueAtTime(cutoff, now + decay);
  highlight(note);
  if (duration) releaseTimer = setTimeout(releaseNote, duration);
}

function stopSequence() {
  clearInterval(sequenceTimer);
  sequenceTimer = undefined;
  sequenceButton.setAttribute('aria-pressed', 'false');
  sequenceButton.textContent = '시퀀스 재생';
  releaseNote();
}

sequenceButton.addEventListener('click', async () => {
  if (sequenceTimer !== undefined) {
    stopSequence();
    return;
  }
  sequenceButton.disabled = true;
  const ready = await ensureAudio();
  sequenceButton.disabled = false;
  if (!ready || document.hidden) return;
  let step = 0;
  const tick = () => {
    if (padPointer === null) playNote(melody[step], 310);
    step = (step + 1) % melody.length;
  };
  sequenceTimer = setInterval(tick, 440);
  sequenceButton.setAttribute('aria-pressed', 'true');
  sequenceButton.textContent = '시퀀스 멈추기';
  tick();
});

async function tapNote(note) {
  if (await ensureAudio() && !document.hidden) playNote(note, 450);
}

for (const key of keys) {
  key.addEventListener('click', () => tapNote(Number(key.dataset.note)));
}

document.addEventListener('keydown', (event) => {
  if (event.repeat || event.ctrlKey || event.altKey || event.metaKey ||
      event.target.closest('input, select, textarea, [contenteditable]')) return;
  const index = [...'asdfghjk'].indexOf(event.key.toLowerCase());
  if (index >= 0) tapNote(Number(keys[index].dataset.note));
});

function padNote(x, y) {
  const box = pad.getBoundingClientRect();
  const column = Math.max(0, Math.min(keys.length - 1, Math.floor((x - box.left) / box.width * keys.length)));
  controls.cutoff.value = Math.round(100 * (1 - (y - box.top) / box.height));
  updateSound();
  return Number(keys[column].dataset.note);
}

pad.addEventListener('pointerdown', async (event) => {
  if (event.button !== 0 || padPointer !== null) return;
  padPointer = event.pointerId;
  pad.setPointerCapture(padPointer);
  if (await ensureAudio() && padPointer === event.pointerId) playNote(padNote(event.clientX, event.clientY));
});

pad.addEventListener('pointermove', (event) => {
  if (event.pointerId !== padPointer || synth?.context.state !== 'running') return;
  const note = padNote(event.clientX, event.clientY);
  tune(note);
  highlight(note);
});

pad.addEventListener('lostpointercapture', () => {
  padPointer = null;
  releaseNote();
});

pad.addEventListener('click', (event) => {
  if (event.detail === 0) tapNote(60);
});

for (const input of Object.values(controls)) input.addEventListener('input', updateSound);
preset.addEventListener('change', () => {
  const settings = { ...defaults, ...presets[preset.value] };
  for (const [name, setting] of Object.entries(settings)) controls[name].value = setting;
  updateSound();
  status.textContent = `${preset.selectedOptions[0].textContent} 음색을 골랐어요. 건반으로 들어 보세요.`;
});

const recordedAudio = document.getElementById('recorded-audio');
const recording = document.getElementById('recording');
const download = document.getElementById('download-recording');

function finishRecording() {
  clearTimeout(recordTimer);
  if (recorder?.state === 'recording') recorder.stop();
}

recordButton.addEventListener('click', async () => {
  if (recorder?.state === 'recording') {
    finishRecording();
    return;
  }
  if (!window.MediaRecorder) {
    status.textContent = '이 브라우저에서는 녹음을 지원하지 않아요.';
    return;
  }
  recordButton.disabled = true;
  try {
    if (!await ensureAudio() || document.hidden) return;
    const parts = [];
    recorder = new MediaRecorder(synth.recordingStream);
    recorder.addEventListener('dataavailable', ({ data }) => {
      if (data.size) parts.push(data);
    });
    recorder.addEventListener('stop', () => {
      if (recordingURL) URL.revokeObjectURL(recordingURL);
      const type = recorder.mimeType || parts[0]?.type || 'audio/webm';
      const extension = type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm';
      recordingURL = URL.createObjectURL(new Blob(parts, { type }));
      recordedAudio.src = recordingURL;
      download.href = recordingURL;
      download.download = `신디사이저-연주.${extension}`;
      recording.hidden = false;
      recordButton.setAttribute('aria-pressed', 'false');
      recordButton.textContent = '녹음 시작';
      status.textContent = '녹음이 끝났어요. 들어 보거나 파일을 저장하세요.';
    }, { once: true });
    recorder.start();
    recordTimer = setTimeout(finishRecording, 60000);
    recordButton.setAttribute('aria-pressed', 'true');
    recordButton.textContent = '녹음 끝내기';
    status.textContent = '녹음 중이에요. 지금부터 연주하세요.';
  } catch {
    status.textContent = '녹음을 시작하지 못했어요. 다른 브라우저에서 다시 시도해 보세요.';
  } finally {
    recordButton.disabled = false;
  }
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  stopSequence();
  finishRecording();
});
