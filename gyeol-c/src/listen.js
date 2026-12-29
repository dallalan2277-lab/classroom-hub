// 비교 듣기는 화면의 곡을 갈아 끼우지 않는다. 두 연주를 같은 녹음 악기로 먼저 만든 뒤
// AudioContext의 재생 시계로 마디를 짚고, 마지막 소리가 실제로 끝날 때만 완료를 알린다.
import * as M from './music.js';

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

  async function play(button, clips, state, melodyOnly = false) {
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
        const buffer = await S.render(song, comp, 24000, melodyOnly ? { pad: 1, drum: 1 } : {});
        if (melodyOnly && !buffer.getChannelData(0).some(v => Math.abs(v) > .0001)) throw Error();
        buffers.push(buffer);
      }
      if (current !== run) return;
      if (!S.on || document.hidden) throw Error();
      const times = [];
      let at = S.now + .06;
      for (let i = 0; i < clips.length; i++) {
        const [song, comp] = clips[i], source = S.ctx.createBufferSource();
        const sec = 60 / song.tempo / M.TICKS, duration = sec * comp.end;
        source.buffer = buffers[i];
        source.connect(S.ctx.destination);
        current.sources.push(source);
        times.push({ start: at + .05, bar: sec * M.barTicks(song), bars: song.bars });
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
