// 박자 시계. 소리는 AudioContext 시계로 0.12초 앞까지 미리 예약하고, 화면은 같은 시계를 읽어 따라간다.
// 그래서 화면이 잠깐 버벅여도 소리의 박은 흔들리지 않는다.
import { keepAwake } from './awake.js';
export function createClock(sound) {
  const AHEAD = 0.12;
  let run = null, raf = 0, timer = 0;
  // 빠르기를 바꾼 자리는 0.12초 앞이라, 그 전 시각은 바꾸기 전 빠르기로 읽는다(안 그러면 화면의 박이 잠깐 뒤로 간다)
  const beatAt = (t) => { let g = run, k = run.old.length; while (t < g.t0 && k) g = run.old[--k]; return g.b0 + (t - g.t0) * g.bpm / 60; };
  const timeOf = (b) => run.t0 + (b - run.b0) * 60 / run.bpm;

  // opt: bpm, from(시작 박), to(끝 박, 없으면 계속), steps(b0, b1) → [{b, run(t)}] 그 사이에 있는 일, frame(박), end()
  function start(opt) {
    stop();
    run = { ...opt, t0: sound.now() + (opt.delay ?? 0.12), b0: opt.from ?? 0, done: opt.from ?? 0, old: [], gen: {} };
    const me = run.gen; keepAwake('clock', true);
    const tick = () => {
      if (!run || run.gen !== me) return;
      if (!sound.running) return;                      // 소리 장치가 쉬는 동안은 시계도 멈춰 있다
      let b1 = beatAt(sound.now() + AHEAD);
      if (run.to != null) b1 = Math.min(b1, run.to);
      if (b1 > run.done) {
        const b0 = run.done; run.done = b1;
        for (const s of run.steps(b0, b1)) { s.run(timeOf(s.b)); if (!run || run.gen !== me) return; }
      }
      if (run.to != null && beatAt(sound.now()) >= run.to + (run.tail ?? 0)) { const end = run.end; stop(); end?.(); }
    };
    timer = setInterval(tick, 25); tick();
    const draw = () => { if (!run || run.gen !== me) return; raf = requestAnimationFrame(draw); run.frame?.(beatAt(sound.now() - sound.lag)); };
    raf = requestAnimationFrame(draw);
  }
  function stop() { if (!run) return; run = null; keepAwake('clock', false); clearInterval(timer); cancelAnimationFrame(raf); }
  // 치는 도중에 빠르기를 바꾸면 지금 박에서 이어 간다(이미 예약한 0.12초는 그대로 둔다)
  function setBpm(bpm) { if (!run || run.bpm === bpm) return; const b = Math.max(run.done, run.b0), t = timeOf(b); if (t > run.t0) { run.old.push({ b0: run.b0, t0: run.t0, bpm: run.bpm }); if (run.old.length > 8) run.old.shift(); } run.b0 = b; run.t0 = t; run.bpm = bpm; }
  return { start, stop, setBpm, timeOf, get on() { return !!run; }, get beat() { return run ? beatAt(sound.now()) : 0; }, get bpm() { return run?.bpm; } };
}
