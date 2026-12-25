// 듣기: 마이크 소리를 기기 안에서만 풀이한다. 어디에도 보내거나 저장하지 않는다.
import { detectPitch, tunePitch, TUNE_N, createOnset, scoreChords, FFT_N, hzToMidi } from './pitch.js';
import { keepAwake } from '../play/awake.js';

const TAP = `registerProcessor('uke-tap', class extends AudioWorkletProcessor {
  constructor() { super(); this.b = new Float32Array(1024); this.n = 0; }
  process(inputs) {
    const x = inputs[0] && inputs[0][0];
    if (x) for (let i = 0; i < x.length; i++) { this.b[this.n++] = x[i]; if (this.n === 1024) { this.port.postMessage({ x: this.b, t: currentTime + (i + 1 - 1024) / sampleRate }); this.n = 0; } }
    return true;
  }
});`;
const RING = 32768;

export function createListener(sound) {
  let stream = null, nodes = [], sr = 48000, on = false, opening = null, deafUntil = 0, zeros = 0, alive = 0, watch = 0;
  const ring = new Float32Array(RING); let wp = 0, tEnd = 0;   // 고리 저장: 가장 최근 0.7초
  const view = new Float32Array(FFT_N);
  let onset = null, jobs = [], noise = 0.002, fine = false, turn = 0;
  const h = { pitch: null, onset: null, level: null, stop: null };

  const can = () => !!(navigator.mediaDevices?.getUserMedia && sound.supported);
  const reason = (e) => ({ NotAllowedError: 'denied', SecurityError: 'denied', NotFoundError: 'none', OverconstrainedError: 'none', NotReadableError: 'busy', AbortError: 'busy' }[e?.name] || 'fail');

  // 허락 창이 떠 있는 동안은 화면을 떠난 것이 아니므로, 그동안만 '창 밖을 누름' 신호를 자리 비움으로 넘기지 않는다
  function holdBlur() {
    const stop = (e) => { if (e.target === window) e.stopImmediatePropagation(); };
    window.addEventListener('blur', stop, true);
    let off = () => { window.removeEventListener('blur', stop, true); clearTimeout(id); off = () => {}; };
    const id = setTimeout(() => off(), 30000);
    return () => off();
  }

  // 켜는 데 몇 초가 걸리기도 한다(허락 창). 그사이 화면을 떠나거나 close()를 부르면 'off'로 끝나고 마이크는 켜지지 않는다
  function open() {
    if (on) return Promise.resolve('ok');
    if (opening) return opening;
    if (!can()) return Promise.resolve('unsupported');
    const me = ++turn, p = connect(() => me === turn).then((r) => { if (opening === p) opening = null; return r; });
    return opening = p;
  }
  async function connect(mine) {
    sound.unlock(); sound.hush(); sound.setRecording(true);
    const free = holdBlur(); let got;
    const drop = () => { got.getTracks().forEach((t) => t.stop()); return 'off'; };
    try {
      got = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
        .catch((e) => { if (reason(e) === 'none' || reason(e) === 'fail') return navigator.mediaDevices.getUserMedia({ audio: true }); throw e; });
    } catch (e) { if (!mine()) return 'off'; sound.setRecording(false); return reason(e); } finally { free(); }
    if (!mine()) return drop();
    const ctx = sound.ctx; sr = ctx.sampleRate;
    try {
      if (ctx.state !== 'running') await ctx.resume();
      if (!mine()) return drop();
      const src = ctx.createMediaStreamSource(got), zero = ctx.createGain(); zero.gain.value = 0;
      let tap = null;
      if (ctx.audioWorklet) {
        try {
          if (!ctx.__ukeTap) { const u = URL.createObjectURL(new Blob([TAP], { type: 'text/javascript' })); await ctx.audioWorklet.addModule(u); ctx.__ukeTap = true; URL.revokeObjectURL(u); }
          if (!mine()) return drop();
          tap = new AudioWorkletNode(ctx, 'uke-tap', { numberOfInputs: 1, numberOfOutputs: 1 });
          tap.port.onmessage = (e) => feed(e.data.x, e.data.t);
        } catch { tap = null; if (!mine()) return drop(); }
      }
      if (!tap) {   // 오래된 브라우저
        tap = ctx.createScriptProcessor(1024, 1, 1);
        tap.onaudioprocess = (e) => feed(e.inputBuffer.getChannelData(0), ctx.currentTime - 1024 / sr);
      }
      src.connect(tap).connect(zero).connect(ctx.destination);
      nodes = [src, tap, zero];
    } catch (e) { if (!mine()) return drop(); console.warn('[우쿨렐레] 마이크를 못 이었어요', e); drop(); close(); return 'fail'; }
    stream = got;
    onset = createOnset({ sr }); wp = 0; zeros = 0; jobs = []; ring.fill(0); on = true; alive = performance.now();
    keepAwake('mic', true);
    const track = stream.getAudioTracks()[0];
    track.onended = () => lost('ended');
    // 아이폰에서 마이크가 조용히 죽는 일이 있어 1초마다 살아 있는지 본다
    watch = setInterval(() => { if (performance.now() - alive > 2500 || zeros > 2.5 * sr / 1024) lost('silent'); }, 1000);
    return 'ok';
  }
  function lost(why) { if (!on) return; close(); h.stop?.(why); }
  function close() {
    clearInterval(watch); keepAwake('mic', false);
    for (const n of nodes) { try { n.disconnect(); } catch { /* 이미 끊김 */ } if (n.port) n.port.onmessage = null; if (n.onaudioprocess) n.onaudioprocess = null; }
    nodes = []; stream?.getTracks().forEach((t) => { t.onended = null; t.stop(); }); stream = null;
    if (on || opening) sound.setRecording(false);
    turn++; opening = null; on = false; jobs = [];
  }

  const latest = (n, back = 0) => { const a = wp - back - n; for (let i = 0; i < n; i++) view[i] = ring[((a + i) % RING + RING) % RING]; return view; };
  function feed(x, t) {
    if (!on) return;
    alive = performance.now();
    let e = 0; for (let i = 0; i < x.length; i++) { ring[wp % RING] = x[i]; wp++; e += x[i] * x[i]; }
    tEnd = t + x.length / sr;
    zeros = e === 0 ? zeros + 1 : 0;
    const level = Math.sqrt(e / x.length), deaf = t < deafUntil;
    noise += (level - noise) * (level < noise ? 0.05 : 0.0008);
    for (let i = 0; i + 256 <= x.length; i += 256) {
      const r = onset.push(x.subarray(i, i + 256), t + i / sr);
      if (r && !deaf) { h.onset?.(r); }
    }
    h.level?.(level, noise);
    if (deaf) return;
    if (h.pitch) {
      const n = fine ? TUNE_N : 2048, p = fine ? tunePitch(latest(n), sr) : detectPitch(latest(n), sr);
      h.pitch({ midi: fine ? p.midi : p.hz ? hzToMidi(p.hz) : 0, clarity: p.clarity, rms: p.rms, mixed: !!p.mixed, t: tEnd - n / 2 / sr, noise });
    }
    for (let k = jobs.length - 1; k >= 0; k--) if (tEnd >= jobs[k].until) { const [j] = jobs.splice(k, 1); j.run(Math.round((tEnd - j.until) * sr)); }
  }
  // 친 뒤 60ms부터 한 덩어리를 모아 어느 코드에 가까운지 본다
  function readChord(at, templates, done, cents = 0) {
    jobs.push({ until: at + 0.06 + FFT_N / sr, run: (back) => done(scoreChords(latest(FFT_N, Math.max(0, back)), sr, templates, cents)) });
  }

  return {
    open, close, readChord, handlers: h, can,
    get on() { return on; }, get noise() { return noise; }, get sr() { return sr; },
    // 앱이 소리를 내는 동안은 듣지 않는다
    deafen(sec) { deafUntil = sound.now() + sec; jobs = []; },
    reset() { onset?.reset(); jobs = []; },
    set fine(v) { fine = v; },
  };
}

// 한 줄을 튕긴 소리에서 음 하나를 확정한다: 또렷한 결과가 세 번 이어서 30센트 안에 모이면 그 음, 아니면 막힌 소리.
export function createNoteReader(onNote) {
  let start = -1, got = [], done = true, quiet = 0, last = null, held = false;     // held: 방금 알린 음이 아직 울리고 있다
  return {
    reset() { start = -1; got = []; done = true; quiet = 0; last = null; },
    next() { start = -1; got = []; done = true; quiet = 0; },          // 다음 줄로: 앞 줄의 남은 울림은 새 소리로 치지 않는다
    onset(o) { start = o.at; got = []; done = false; quiet = 0; },
    pitch(p) {
      const loud = p.rms > Math.max(0.0035, p.noise * 2.2);
      if (!loud) held = false;
      if (done) {
        // 친 순간을 놓쳤어도 또렷한 음이 이어지면 받아들인다(살살 튕긴 경우). 방금 알린 음의 남은 울림은 뺀다
        if (loud && p.clarity > 0.94 && (last == null || Math.abs(p.midi - last) > 0.6 || !held)) { if (++quiet >= 5) { start = p.t - 0.12; got = []; done = false; quiet = 0; } } else quiet = 0;
        if (done) return;
      }
      const dt = p.t - start;
      if (dt < 0.045) return;
      if (loud && p.clarity >= 0.88) got.push(p.midi);
      const tail = got.slice(-3);
      if (tail.length === 3 && Math.max(...tail) - Math.min(...tail) < 0.3) {
        done = true; last = tail.slice().sort((a, b) => a - b)[1]; held = true; onNote({ midi: last, clear: true, at: start });
      } else if (dt > 0.42) { done = true; last = null; onNote({ midi: null, clear: false, at: start }); }
    },
  };
}
