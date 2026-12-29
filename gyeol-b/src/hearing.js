// 듣기 평가는 편집 중인 곡과 분리한다. 두 곡은 같은 녹음 조각을 공유하고
// 둘째 곡의 한 마디만 다른 버퍼를 쓴다. 재생 표시에는 마디 번호만 전달한다.
import * as M from './music.js';

const seconds = 2, rate = 32000;

async function phrases(sound) {
  if (!sound.has('violin')) await sound.band.load('violin');
  if (!sound.has('violin')) throw new Error('sound');
  const render = async changed => {
    const s = M.blank({ bars: 1, tempo: 120 });
    const c = M.compile(s);
    // 한 마디의 짧은 연습 음형. 맨 끝에 숨 쉴 틈을 둔다.
    c.lead[0] = [64, 67, changed ? 72 : 62].map((m, i) => ({ t: i * 4, d: i === 2 ? 5 : 3, m, hard: 1 }));
    const buf = await sound.render(s, c, rate, { pad: 1, drum: 1 });
    const data = buf.getChannelData(0);
    if (![0, 1, 2].every(i => data.subarray(i * rate / 2, (i + 1) * rate / 2).some(x => Math.abs(x) > .0005))) throw new Error('empty');
    return buf;
  };
  return [await render(false), await render(true)];
}

export function hearing(sound, box, data, save) {
  const $ = sel => box.querySelector(sel);
  const play = [...box.querySelectorAll('[data-listen]')], bars = [...$('#meter').children];
  const choice = $('#choice'), status = $('#soundStatus'), result = $('#resultEar'), judge = $('#judgeEar');
  let cached, heard = [false, false], current = -1, seq = 0, src, raf;
  const ready = () => heard.every(Boolean);
  function update() {
    const done = !!data.answer;
    play.forEach((b, i) => {
      const name = i ? '둘째 곡' : '첫 곡';
      b.textContent = current === i ? name + ' 멈춤' : name + (heard[i] ? ' 다시 듣기' : ' 듣기');
    });
    choice.disabled = done || !ready() || current !== -1;
    judge.disabled = choice.disabled || !$('input:checked');
    judge.hidden = done;
    result.textContent = !done ? '' : data.answer === data.bar
      ? data.bar + '마디를 맞혔어요.' : '고른 답은 ' + data.answer + '마디, 달라진 곳은 ' + data.bar + '마디예요.';
  }
  function idle() {
    current = -1;
    cancelAnimationFrame(raf);
    bars.forEach(b => b.classList.remove('now'));
    status.textContent = data.answer ? '다시 듣고 확인할 수 있어요.' : ready() ? '달라진 마디를 고른 뒤 답을 확인하세요.'
      : heard.some(Boolean) ? (heard[0] ? '둘째 곡' : '첫 곡') + '도 끝까지 들어요.' : '두 곡을 끝까지 들으면 답을 고를 수 있어요.';
    update();
  }
  function stop() {
    seq++;
    if (src) { src.onended = null; src.stop(); src = null; }
    idle();
  }
  async function listen(i) {
    const toggle = current === i;
    stop();
    if (toggle) return;
    const token = seq;
    current = i;
    status.textContent = '악기 소리를 준비하고 있어요.';
    update();
    try {
      if (!await sound.unlock()) throw new Error('unlock');
      if (token !== seq) return;
      if (!cached) cached = phrases(sound).catch(e => { cached = null; throw e; });
      const samples = await cached;
      if (token !== seq) return;
      if (!sound.on || document.hidden) throw new Error('suspended');
      const frames = rate * seconds, ctx = sound.ctx;
      const buf = ctx.createBuffer(2, frames * 4, rate);
      for (let j = 0; j < 4; j++) {
        const piece = samples[i === 1 && j + 1 === data.bar ? 1 : 0];
        for (let ch = 0; ch < 2; ch++) {
          const dst = buf.getChannelData(ch).subarray(j * frames, (j + 1) * frames);
          dst.set(piece.getChannelData(ch).subarray(0, frames));
          for (let f = 0; f < 1600; f++) dst[frames - f - 1] *= f / 1600;
        }
      }
      src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      const start = ctx.currentTime + .08;
      src.onended = () => {
        if (token !== seq) return;
        src = null;
        heard[i] = true;
        idle();
      };
      src.start(start);
      status.textContent = (i ? '둘째 곡' : '첫 곡') + '을 듣고 있어요.';
      let prev = -1;
      const tick = () => {
        if (token !== seq || !src) return;
        const n = Math.floor((sound.heard - start) / seconds);
        if (n !== prev) bars.forEach((b, j) => b.classList.toggle('now', j === n));
        prev = n;
        raf = requestAnimationFrame(tick);
      };
      tick();
    } catch (_) {
      if (token !== seq) return;
      stop();
      status.textContent = '소리가 준비되지 않았어요. 연결과 음량을 확인하고 다시 눌러 주세요.';
    }
  }
  play.forEach((b, i) => b.addEventListener('click', () => listen(i)));
  choice.addEventListener('change', update);
  judge.addEventListener('click', () => {
    if (choice.disabled || !$('input:checked')) return;
    data.answer = Number($('input:checked').value);
    save(); idle();
  });
  function reset() {
    stop(); heard = [false, false];
    choice.querySelectorAll('input').forEach(r => { r.checked = data.answer === Number(r.value); });
    idle();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  sound.addEventListener('halt', stop);
  box.addEventListener('close', stop);
  reset();
  return { reset, stop };
}
