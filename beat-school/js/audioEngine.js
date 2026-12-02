/**
 * Web Audio API 기반 드럼 신시사이저 & 정밀 Lookahead 시퀀서 엔진
 * 외부 음원 파일 없이 오프라인/학교 환경에서도 100% 지연 없이 동작합니다.
 */

(function (global) {
  'use strict';

  const INSTRUMENTS = [
  {
    id: 'openHat',
    name: '열린 하이햇',
    shortName: '열린 하이햇',
    onomatopoeia: '치이~',
    description: '심벌즈를 살짝 열어 길게 울리는 시원한 금속 소리예요.',
    color: '#8b5cf6',
    softBg: '#f3e8ff',
    emoji: '✨',
  },
  {
    id: 'closedHat',
    name: '닫힌 하이햇',
    shortName: '닫힌 하이햇',
    onomatopoeia: '츠!',
    description: '심벌즈를 닫아 짧고 찰랑이게 박자를 쪼개 주는 소리예요.',
    color: '#0ea5e9',
    softBg: '#e0f2fe',
    emoji: '⚡',
  },
  {
    id: 'clap',
    name: '박수 (클랩)',
    shortName: '박수',
    onomatopoeia: '짝!',
    description: '여럿이 손뼉을 치는 것처럼 경쾌하고 신나는 소리예요.',
    color: '#10b981',
    softBg: '#d1fae5',
    emoji: '👏',
  },
  {
    id: 'snare',
    name: '스네어 (작은북)',
    shortName: '스네어',
    onomatopoeia: '딱!',
    description: '북 아래 쇠줄이 떨리며 경쾌하게 터지는 작은북 소리예요.',
    color: '#f59e0b',
    softBg: '#fef3c7',
    emoji: '🥁',
  },
  {
    id: 'kick',
    name: '킥 (큰북)',
    shortName: '킥',
    onomatopoeia: '쿵!',
    description: '발로 페달을 밟아 치는 깊고 단단한 큰북 소리예요.',
    color: '#ef4444',
    softBg: '#fee2e2',
    emoji: '💥',
  },
];

  const INSTRUMENT_MAP = Object.fromEntries(
    INSTRUMENTS.map((inst) => [inst.id, inst])
  );

class DrumAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.noiseBuffer = null;

    this.isPlaying = false;
    this.bpm = 110;
    this.totalSteps = 16; // 기본 1마디 (16스텝), 2마디(32스텝) 확장 가능
    this.currentStep = 0;
    this.nextNoteTime = 0;
    this.timerId = null;

    // Lookahead 스케줄러 파라미터
    this.lookaheadMs = 25;
    this.scheduleAheadTime = 0.1;

    // 외부 콜백 및 데이터
    this.getPattern = () => ({});
    this.getMuted = () => ({});
    this.onStepVisual = () => {};
    this.visualQueue = [];
    this.rafId = null;

    // 메트로놈 옵션
    this.metronomeEnabled = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;

      // 약한 컴프레서를 걸어 여러 드럼이 동시에 울려도 찢어지지 않게 처리
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-10, this.ctx.currentTime);
      compressor.knee.setValueAtTime(12, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.15, this.ctx.currentTime);

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);

      this.noiseBuffer = this._createNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  _createNoiseBuffer(ctx) {
    const bufferSize = ctx.sampleRate * 1.0;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  setVolume(val) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(val, this.ctx.currentTime, 0.02);
    }
  }

  setBpm(bpm) {
    this.bpm = Math.max(50, Math.min(200, Number(bpm) || 110));
  }

  setTotalSteps(steps) {
    this.totalSteps = steps;
    if (this.currentStep >= steps) {
      this.currentStep = 0;
    }
  }

  setMetronome(enabled) {
    this.metronomeEnabled = Boolean(enabled);
  }

  /**
   * 특정 악기를 즉시 미리듣기 재생
   */
  triggerPreview(instrumentId) {
    const ctx = this.ensureContext();
    this._scheduleInstrument(ctx, this.masterGain, this.noiseBuffer, instrumentId, ctx.currentTime + 0.005);
  }

  /**
   * 악기별 신시사이저 소리 생성 (실시간 AudioContext & 오프라인 WAV Export 공용)
   */
  _scheduleInstrument(ctx, dest, noiseBuffer, id, time) {
    switch (id) {
      case 'kick':
        this._playKick(ctx, dest, time);
        break;
      case 'snare':
        this._playSnare(ctx, dest, noiseBuffer, time);
        break;
      case 'clap':
        this._playClap(ctx, dest, noiseBuffer, time);
        break;
      case 'closedHat':
        this._playHiHat(ctx, dest, noiseBuffer, time, false);
        break;
      case 'openHat':
        this._playHiHat(ctx, dest, noiseBuffer, time, true);
        break;
      case 'tom':
      case 'tomHigh':
        this._playTom(ctx, dest, time, 220, 125);
        break;
      case 'tomMid':
        this._playTom(ctx, dest, time, 175, 96);
        break;
      case 'floorTom':
        this._playTom(ctx, dest, time, 132, 68);
        break;
      case 'crash':
        this._playCrash(ctx, dest, noiseBuffer, time);
        break;
      case 'metronomeAccent':
        this._playMetronome(ctx, dest, time, true);
        break;
      case 'metronome':
        this._playMetronome(ctx, dest, time, false);
        break;
      default:
        break;
    }
  }

  _playKick(ctx, dest, time) {
    // 메인 바디 (피치 엔벨로프)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(155, time);
    osc.frequency.exponentialRampToValueAtTime(48, time + 0.055);
    osc.frequency.exponentialRampToValueAtTime(34, time + 0.28);

    gain.gain.setValueAtTime(1.1, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.32);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.34);

    // 어택 펀치 (비터 타격감)
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(320, time);
    clickOsc.frequency.exponentialRampToValueAtTime(70, time + 0.02);

    clickGain.gain.setValueAtTime(0.45, time);
    clickGain.gain.exponentialRampToValueAtTime(0.001, time + 0.025);

    clickOsc.connect(clickGain);
    clickGain.connect(dest);
    clickOsc.start(time);
    clickOsc.stop(time + 0.03);
  }

  _playSnare(ctx, dest, noiseBuffer, time) {
    // 스네어 와이어 노이즈
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1100, time);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.75, time);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.19);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(dest);
    noise.start(time);
    noise.stop(time + 0.21);

    // 북통 울림 (톤)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(210, time);
    osc.frequency.exponentialRampToValueAtTime(115, time + 0.07);

    oscGain.gain.setValueAtTime(0.6, time);
    oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

    osc.connect(oscGain);
    oscGain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.13);
  }

  _playClap(ctx, dest, noiseBuffer, time) {
    // 808 스타일 다중 마이크로 버스트로 자연스러운 박수 소리 구현
    const burstOffsets = [0, 0.011, 0.022, 0.034];
    burstOffsets.forEach((offset, idx) => {
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(1350, time + offset);
      bandpass.Q.setValueAtTime(1.4, time + offset);

      const gain = ctx.createGain();
      const isTail = idx === burstOffsets.length - 1;
      const peak = isTail ? 0.72 : 0.48;
      const dur = isTail ? 0.22 : 0.025;

      gain.gain.setValueAtTime(0.001, time + offset);
      gain.gain.linearRampToValueAtTime(peak, time + offset + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.001, time + offset + dur);

      noise.connect(bandpass);
      bandpass.connect(gain);
      gain.connect(dest);
      noise.start(time + offset);
      noise.stop(time + offset + dur + 0.01);
    });
  }

  _playHiHat(ctx, dest, noiseBuffer, time, isOpen) {
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(isOpen ? 6200 : 7600, time);

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(isOpen ? 9500 : 10800, time);
    bandpass.Q.setValueAtTime(0.8, time);

    const gain = ctx.createGain();
    const duration = isOpen ? 0.34 : 0.055;
    const peak = isOpen ? 0.42 : 0.36;

    gain.gain.setValueAtTime(peak, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    noise.connect(highpass);
    highpass.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(dest);

    noise.start(time);
    noise.stop(time + duration + 0.01);
  }

  _playTom(ctx, dest, time, startFreq = 195, endFreq = 98) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, time);
    osc.frequency.exponentialRampToValueAtTime(endFreq, time + 0.16);
    osc.frequency.exponentialRampToValueAtTime(endFreq * 0.82, time + 0.36);

    gain.gain.setValueAtTime(0.92, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.38);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.4);

    // 스틱 타격감
    const stick = ctx.createOscillator();
    const stickGain = ctx.createGain();
    stick.type = 'triangle';
    stick.frequency.setValueAtTime(startFreq * 2.1, time);
    stick.frequency.exponentialRampToValueAtTime(endFreq * 1.2, time + 0.025);
    stickGain.gain.setValueAtTime(0.28, time);
    stickGain.gain.exponentialRampToValueAtTime(0.001, time + 0.03);
    stick.connect(stickGain);
    stickGain.connect(dest);
    stick.start(time);
    stick.stop(time + 0.035);
  }

  _playCrash(ctx, dest, noiseBuffer, time) {
    // 길고 화려하게 퍼지는 크래시 심벌즈
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(3400, time);

    const peak = ctx.createBiquadFilter();
    peak.type = 'peaking';
    peak.frequency.setValueAtTime(7200, time);
    peak.gain.setValueAtTime(6, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.55, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.92);

    noise.connect(highpass);
    highpass.connect(peak);
    peak.connect(gain);
    gain.connect(dest);

    noise.start(time);
    noise.stop(time + 0.95);
  }

  _playMetronome(ctx, dest, time, isAccent) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isAccent ? 1200 : 880, time);

    gain.gain.setValueAtTime(isAccent ? 0.25 : 0.14, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.05);
  }

  start() {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    this.isPlaying = true;
    this.currentStep = 0;
    this.nextNoteTime = ctx.currentTime + 0.04;
    this.visualQueue = [];

    this.timerId = setInterval(() => this._scheduler(), this.lookaheadMs);
    this._visualLoop();
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    clearInterval(this.timerId);
    this.timerId = null;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.visualQueue = [];
    this.onStepVisual(-1);
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  _scheduler() {
    if (!this.ctx) return;
    while (this.nextNoteTime < this.ctx.currentTime + this.scheduleAheadTime) {
      this._scheduleStep(this.currentStep, this.nextNoteTime);
      this._advanceStep();
    }
  }

  _scheduleStep(step, time) {
    const pattern = this.getPattern();
    const muted = this.getMuted();
    const fired = [];

    for (const inst of INSTRUMENTS) {
      if (muted[inst.id]) continue;
      const row = pattern[inst.id];
      if (row && row[step]) {
        this._scheduleInstrument(this.ctx, this.masterGain, this.noiseBuffer, inst.id, time);
        fired.push(inst.id);
      }
    }

    // 메트로놈 (매 4스텝 = 1박마다)
    if (this.metronomeEnabled && step % 4 === 0) {
      const isBarStart = step % 16 === 0;
      this._scheduleInstrument(
        this.ctx,
        this.masterGain,
        this.noiseBuffer,
        isBarStart ? 'metronomeAccent' : 'metronome',
        time
      );
    }

    this.visualQueue.push({ step, time, fired });
  }

  _advanceStep() {
    // 16분음표 1스텝 길이 = 60 / BPM / 4
    const secondsPerBeat = 60.0 / this.bpm;
    this.nextNoteTime += 0.25 * secondsPerBeat;
    this.currentStep = (this.currentStep + 1) % this.totalSteps;
  }

  _visualLoop() {
    if (!this.isPlaying) return;
    const now = this.ctx ? this.ctx.currentTime : 0;

    let latestEvent = null;
    while (this.visualQueue.length > 0 && this.visualQueue[0].time <= now + 0.015) {
      latestEvent = this.visualQueue.shift();
    }

    if (latestEvent !== null) {
      this.onStepVisual(latestEvent.step, latestEvent.fired);
    }

    this.rafId = requestAnimationFrame(() => this._visualLoop());
  }

  /**
   * 현재 비트를 2회 반복한 WAV 오디오 파일로 오프라인 렌더링 (아이들이 작품 저장용!)
   */
  async renderToWavBlob(pattern, bpm, totalSteps, loops = 2) {
    const sampleRate = 44100;
    const stepDur = 60.0 / bpm / 4;
    const totalDur = stepDur * totalSteps * loops + 0.45; // 여운 포함
    const frameCount = Math.ceil(sampleRate * totalDur);

    const offlineCtx = new OfflineAudioContext(2, frameCount, sampleRate);
    const masterGain = offlineCtx.createGain();
    masterGain.gain.value = 0.85;
    masterGain.connect(offlineCtx.destination);

    const noiseBuffer = this._createNoiseBuffer(offlineCtx);

    for (let loop = 0; loop < loops; loop++) {
      for (let step = 0; step < totalSteps; step++) {
        const time = (loop * totalSteps + step) * stepDur + 0.02;
        for (const inst of INSTRUMENTS) {
          const row = pattern[inst.id];
          if (row && row[step]) {
            this._scheduleInstrument(offlineCtx, masterGain, noiseBuffer, inst.id, time);
          }
        }
      }
    }

    const renderedBuffer = await offlineCtx.startRendering();
    return this._audioBufferToWavBlob(renderedBuffer);
  }

  _audioBufferToWavBlob(buffer) {
    const numChannels = buffer.numberOfChannels;
    const sampleRate = buffer.sampleRate;
    const length = buffer.length * numChannels * 2;
    const arrayBuffer = new ArrayBuffer(44 + length);
    const view = new DataView(arrayBuffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + length, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * numChannels * 2, true);
    view.setUint16(32, numChannels * 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, length, true);

    const channels = [];
    for (let c = 0; c < numChannels; c++) {
      channels.push(buffer.getChannelData(c));
    }

    let offset = 44;
    for (let i = 0; i < buffer.length; i++) {
      for (let c = 0; c < numChannels; c++) {
        const sample = Math.max(-1, Math.min(1, channels[c][i]));
        view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
        offset += 2;
      }
    }

    return new Blob([arrayBuffer], { type: 'audio/wav' });
  }
}

  const audioEngine = new DrumAudioEngine();

  global.BeatSchool = global.BeatSchool || {};
  global.BeatSchool.INSTRUMENTS = INSTRUMENTS;
  global.BeatSchool.INSTRUMENT_MAP = INSTRUMENT_MAP;
  global.BeatSchool.audioEngine = audioEngine;
})(window);
