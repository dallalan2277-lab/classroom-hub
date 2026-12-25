// 소리 내기: 실제 우쿨렐레 녹음을 줄마다 한 번에 한 음씩 울린다(진짜 악기처럼 새로 치면 앞 소리가 멎는다).
// 모든 소리는 AudioContext 시계로 예약한다. 화면도 같은 시계를 본다.
import { OPEN } from './judge.js';

const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function silentUrl() {
  const n = 4000, b = new ArrayBuffer(44 + n), v = new DataView(b), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
  new Uint8Array(b, 44).fill(128);
  return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
}

export function createSound({ loadFiles, onState } = {}) {
  let ctx = null, out = null, buses = null, bank = null, loading = null, files = null, failed = false, silent = null, recording = false, gen = 0;
  const voices = [[], [], [], []], extras = new Set();

  // 기기 소리 통로: 아이폰 옆면의 무음 스위치가 켜져 있어도 들리게 한다. 마이크를 쓰는 동안은 녹음 겸용으로 바꾼다
  function session(type) {
    try { if (navigator.audioSession && navigator.audioSession.type !== type) navigator.audioSession.type = type; } catch { /* 없는 기기 */ }
  }
  function build() {
    ctx = new AC({ latencyHint: 'interactive' });
    ctx.onstatechange = () => onState?.(ctx?.state);
    out = ctx.createDynamicsCompressor();
    out.threshold.value = -9; out.knee.value = 8; out.ratio.value = 6; out.attack.value = 0.002; out.release.value = 0.16;
    out.connect(ctx.destination);
    // 줄마다 자리를 조금씩 벌려 이어폰에서 네 줄이 나뉘어 들리게 한다
    buses = [-0.22, -0.08, 0.08, 0.22].map((p) => {
      const g = ctx.createGain(); g.gain.value = 1.25;
      if (ctx.createStereoPanner) { const s = ctx.createStereoPanner(); s.pan.value = p; g.connect(s).connect(out); } else g.connect(out);
      return g;
    });
  }
  // 손가락이 닿은 그 순간에 불러야 소리가 허용된다
  function unlock() {
    if (!AC) return false;
    if (!recording) session('playback');
    if (!ctx || ctx.state === 'closed') build();
    if (isIOS && !navigator.audioSession && !recording) {
      silent ||= Object.assign(new Audio(silentUrl()), { loop: true });
      silent.setAttribute('playsinline', '');
      if (silent.paused) silent.play().catch(() => {});
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    //#public
    if (this?.hold?.()) return true;      // 첫 화면의 악기가 아직 오는 중이면 소리 파일이 망을 나눠 쓰지 않게 미룬다(악기가 뜨면 main.js가 받는다)
    //#end
    load();
    return true;
  }

  // 파일만 먼저 받아 둔다(푸는 일은 load가)
  function prefetch() { if (!bank) (files ||= loadFiles()).catch(() => { files = null; }); return files; }
  // 녹음은 첫 손길 전에 미리 풀어 둔다(OfflineAudioContext는 허락 없이도 된다)
  function load() {
    return loading ||= (async () => {
      const list = await prefetch();
      const Off = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
      const dec = Off ? new Off(1, 1, 44100) : (ctx || (build(), ctx));
      const read = (bytes) => new Promise((ok, no) => {
        const p = dec.decodeAudioData(bytes, ok, no);
        p?.catch?.(no);
      });
      const notes = await Promise.all(list.notes.map(async (n) => {
        const buf = await read(n.data), x = buf.getChannelData(0);
        let peak = 0; for (let i = 0; i < x.length; i += 3) peak = Math.max(peak, Math.abs(x[i]));
        // 압축 파일 앞에 붙는 빈 자리를 건너뛰고 뜯는 순간부터 튼다
        let on = 0; while (on < x.length && Math.abs(x[on]) < peak * 0.05) on++;
        return { ...n, data: null, buf, start: Math.max(0, on / buf.sampleRate - 0.0015) };
      }));
      const hits = {};
      await Promise.all(Object.entries(list.hits).map(async ([k, bytes]) => {
        const buf = await read(bytes), x = buf.getChannelData(0); let on = 0; while (on < x.length && Math.abs(x[on]) < 0.02) on++;
        hits[k] = { buf, start: Math.max(0, on / buf.sampleRate - 0.001) };
      }));
      bank = { notes, hits }; files = null; failed = false;
      onState?.('ready');
      return true;
    })().catch((e) => { loading = files = null; failed = true; console.warn('[우쿨렐레] 소리 파일을 못 읽었어요', e); onState?.('failed'); return false; });
  }

  const now = () => (ctx ? ctx.currentTime : 0);
  function voice(src, g, t) {
    const v = { src, g, t, end: Infinity };
    src.onended = () => { v.end = 0; g.disconnect(); src.disconnect(); };
    return v;
  }
  function stopVoice(v, t, tau) {
    if (v.end <= t) return;
    try { v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, Math.max(t, v.t), tau); v.src.stop(Math.max(t, v.t) + tau * 7); } catch { /* 이미 끝난 소리 */ }
    v.end = t;
  }
  const pick = (si, midi) => {
    let best = null, bd = 1e9;
    for (const n of bank.notes) { const d = Math.abs(n.midi - midi) + (n.si != null && n.si !== si ? 0.4 + Math.abs(n.si - si) * 0.01 : 0); if (d < bd) { bd = d; best = n; } }
    return best;
  };
  // si번째 줄의 fret을 gain(0~1) 세기로. 세게 칠수록 밝다
  // boost: 한 줄만 울릴 때는 코드보다 작게 들리므로 조금 키운다
  function pluck(si, fret, gain = 0.7, when = 0, boost = 1) {
    if (!ctx || !bank) return 0;
    const t = Math.max(when || 0, ctx.currentTime + 0.002), midi = OPEN[si] + fret, n = pick(si, midi);
    for (const v of voices[si]) if (v.t <= t) stopVoice(v, t, 0.007);
    voices[si] = voices[si].filter((v) => v.end > t || v.t > t);
    const src = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    src.buffer = n.buf; src.playbackRate.value = 2 ** ((midi - n.midi - n.cents / 100) / 12);
    f.type = 'lowpass'; f.frequency.value = 1500 + 11000 * gain * gain; f.Q.value = 0.2;
    g.gain.setValueAtTime((n.gain || 1) * (0.16 + 0.84 * gain) * 0.62 * boost, t);
    src.connect(f).connect(g).connect(buses[si]);
    src.start(t, n.start);
    voices[si].push(voice(src, g, t));
    return t;
  }
  // 반주와 겹쳐 울리는 멜로디 한 음(줄에 매이지 않는다)
  let leadV = null;
  function lead(midi, gain, when, dur) {
    if (!ctx || !bank) return;
    let n = bank.notes[0]; for (const x of bank.notes) if (Math.abs(x.midi - midi) < Math.abs(n.midi - midi)) n = x;
    const t = Math.max(when, ctx.currentTime + 0.002), src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = n.buf; src.playbackRate.value = 2 ** ((midi - n.midi - n.cents / 100) / 12); g.gain.value = (n.gain || 1) * gain;
    if (leadV) stopVoice(leadV, t, 0.02);
    src.connect(g).connect(out); src.start(t, n.start);
    const v = leadV = voice(src, g, t); extras.add(v); const done = src.onended; src.onended = () => { done(); extras.delete(v); };
    if (dur) { g.gain.setTargetAtTime(0, t + dur * 0.96, 0.05); src.stop(t + dur + 0.5); }
  }
  // 코드 치기. onString(si, t, gain)으로 화면 줄도 함께 흔든다
  function strum(frets, { when = 0, down = true, gain = 0.7, spread = down ? 0.011 : 0.008, onString } = {}) {
    if (!ctx) return 0;
    spread *= 0.85 + Math.random() * 0.35;     // 사람 손처럼 쓸어내리는 빠르기가 조금씩 다르다
    const t0 = Math.max(when || 0, ctx.currentTime + 0.004), order = down ? [0, 1, 2, 3] : [3, 2, 1, 0];
    order.forEach((si, k) => {
      if (frets[si] == null) return;
      const g = gain * (down ? 1 : 0.8) * (0.93 + ((k * 5 + Math.round(t0 * 97)) % 7) / 50) * (down ? 1 : k === 3 ? 0.8 : 1), t = t0 + k * spread;
      pluck(si, frets[si], g, t); onString?.(si, t, g);
    });
    return t0;
  }
  function hit(name, { when = 0, gain = 0.5, rate = 1 } = {}) {
    if (!ctx || !bank?.hits[name]) return;
    const h = bank.hits[name], src = ctx.createBufferSource(), g = ctx.createGain(), t = Math.max(when || 0, ctx.currentTime + 0.002);
    src.buffer = h.buf; src.playbackRate.value = rate; g.gain.value = gain; src.connect(g).connect(out); src.start(t, h.start);
    const v = voice(src, g, t); extras.add(v); const done = src.onended; src.onended = () => { done(); extras.delete(v); };
  }
  function mute(si, when = 0, tau = 0.02) { if (ctx) for (const v of voices[si]) if (v.t <= (when || ctx.currentTime)) stopVoice(v, Math.max(when, ctx.currentTime), tau); }
  // 컷: 울리던 줄을 막으며 '착'
  function cut(when = 0, gain = 0.55) { for (let i = 0; i < 4; i++) mute(i, when, 0.012); hit('chuck', { when, gain }); }
  // 지금 울리는 소리와 예약해 둔 소리를 모두 멈춘다
  function hush(tau = 0.03) {
    gen++;
    if (!ctx) return;
    const t = ctx.currentTime;
    for (const list of [...voices, extras]) for (const v of list) { if (v.t > t) { try { v.src.stop(); } catch { /* 아직 시작 전 */ } v.end = 0; v.g.disconnect(); } else stopVoice(v, t, tau); }
    for (let i = 0; i < 4; i++) voices[i] = [];
    extras.clear();
  }
  // 자리 비움: 소리 장치를 쉬게 한다. 다시 누르면 unlock이 깨운다
  function rest() { hush(); silent?.pause(); ctx?.suspend().catch(() => {}); }
  // 마이크가 켜지면 녹음 겸용 통로로 바꾼다
  function setRecording(on) { recording = on; if (on) silent?.pause(); session(on ? 'play-and-record' : 'playback'); }

  return {
    supported: !!AC, unlock, prefetch, load, now, pluck, lead, strum, hit, mute, cut, hush, rest, setRecording,
    get ctx() { return ctx; }, get ready() { return !!bank; }, get failed() { return failed; }, get gen() { return gen; },
    get running() { return ctx?.state === 'running'; },
    // 소리가 실제로 들릴 때까지 걸리는 시간(초). 모르는 기기에서는 0에 가깝게 본다
    get lag() { return ctx ? Math.min(0.25, ctx.outputLatency || ctx.baseLatency || 0) : 0; },
  };
}
