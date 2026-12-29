// 비교 듣기는 화면의 곡을 갈아 끼우지 않는다. 두 연주를 같은 녹음 악기로 먼저 만든 뒤
// AudioContext의 재생 시계로 마디를 짚고, 마지막 소리가 실제로 끝날 때만 완료를 알린다.
import * as M from './music.js';

// 같은 음을 두 번 연주해도 녹음 표본과 잔향이 미세하게 다르다. 듣기 문제는 첫 연주를
// 그대로 복제하고 답인 마디 안에서만 연주를 바꾼다. 양 끝 12ms도 해당 마디 안에서 잇는다.
function blindPair(ctx, buffers, song, answer) {
  const [a, b] = buffers, rate = a.sampleRate, lead = Math.round(.05 * rate);
  const bar = rate * 60 * song.beats / song.tempo;
  const from = Math.round((answer - 1) * bar), to = Math.round(answer * bar);
  const len = Math.round(song.bars * bar + rate * .6);
  const clips = [0, 1].map(() => ctx.createBuffer(a.numberOfChannels, len, rate));
  for (let ch = 0; ch < a.numberOfChannels; ch++) {
    const one = clips[0].getChannelData(ch), two = clips[1].getChannelData(ch), other = b.getChannelData(ch);
    one.set(a.getChannelData(ch).subarray(lead, lead + len));
    two.set(one);
    for (let k = from; k < to; k++) {
      const mix = Math.min(1, (k - from) / (rate * .012), (to - k - 1) / (rate * .012));
      two[k] = one[k] * (1 - mix) + other[k + lead] * mix;
    }
  }
  if (!clips[1].getChannelData(0).subarray(from, to).some((v, i) => Math.abs(v - clips[0].getChannelData(0)[from + i]) > .001)) throw Error();
  return clips;
}

export function listener(A) {
  let run;
  function stop() {
    const old = run;
    if (!old) return;
    run = null;
    cancelAnimationFrame(old.frame);
    for (const source of old.sources) {
      source.onended = null;
      try { source.stop(); } catch { /* 아직 시작하지 않은 경우 */ }
      source.disconnect();
    }
    old.state('stop');
  }

  async function play(button, clips, state, answer = 0) {
    const again = run?.button === button;
    stop();
    if (again) return;
    const S = A.sound;
    A.hn = (A.hn || 0) + 1;
    A.wait = 0;
    S.stop(.05);
    S.release(.05);
    const current = run = { button, state, sources: [] };
    state('load');
    try {
      if (!await S.unlock()) throw Error();
      const buffers = [];
      for (const [song, comp] of clips) {
        if (current !== run) return;
        if (!await S.ready(song)) throw Error();
        if (current !== run) return;
        const buffer = await S.render(song, comp, 24000, answer ? { pad: 1, drum: 1 } : {});
        if (answer && !buffer.getChannelData(0).some(v => Math.abs(v) > .0001)) throw Error();
        buffers.push(buffer);
      }
      if (current !== run) return;
      if (!S.on || document.hidden) throw Error();
      const times = [], playback = answer ? blindPair(S.ctx, buffers, clips[0][0], answer) : buffers;
      let at = S.now + .06;
      for (let i = 0; i < clips.length; i++) {
        const [song, comp] = clips[i], source = S.ctx.createBufferSource();
        const sec = 60 / song.tempo / M.TICKS, duration = sec * comp.end;
        source.buffer = playback[i];
        source.connect(S.ctx.destination);
        current.sources.push(source);
        times.push({ start: at + (answer ? 0 : .05), bar: sec * M.barTicks(song), bars: song.bars });
        source.start(at, 0, duration + .6);
        at += duration + .72;
      }
      let last;
      const tick = () => {
        if (run !== current) return;
        const i = times.length > 1 && S.heard >= times[1].start ? 1 : 0;
        const pos = times[i], bar = M.clamp(Math.floor((S.heard - pos.start) / pos.bar), 0, pos.bars - 1);
        if (last !== i * 32 + bar) { state('playing', i, bar); last = i * 32 + bar; }
        current.frame = requestAnimationFrame(tick);
      };
      current.sources[current.sources.length - 1].onended = () => {
        if (run !== current) return;
        cancelAnimationFrame(current.frame);
        run = null;
        if (S.on && !document.hidden) state('complete');
        else state('stop');
      };
      tick();
    } catch {
      if (current === run) { stop(); state('error'); }
    }
  }
  A.sound.addEventListener('halt', stop);
  A.sound.addEventListener('state', () => { if (A.sound.playing) stop(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  document.addEventListener('pointerdown', e => {
    if (run && !run.button.contains(e.target) && e.target.closest('#ink,#cells,#parts')) stop();
  }, true);
  return { stop, play, get button() { return run?.button; } };
}
