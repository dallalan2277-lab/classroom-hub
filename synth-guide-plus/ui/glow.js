// 자유 연주의 빛. 조작판 뒤에 번지는 네 빛과, XY 패드 안에서 지금 소리의 떨림을 보여 주는 빛기둥.
// 빛은 소리를 따라가지만 켜질 때는 빠르게, 꺼질 때는 천천히 바뀐다. 빠른 가락에서도 넓은 곳이 번쩍이지 않게 하기 위해서다.
import { clamp, denormalize, normalize } from '../audio/parameters.js';
import { filterMagnitude, pulseDuty } from '../audio/synth-dsp.js';
import { K } from '../learn/curriculum.js';

const REST = .34;                                   // 소리가 없을 때 남아 있는 밝기
const RISE = .07, FALL = .7;                        // 밝아지고 어두워지는 데 걸리는 시간(초)
const TOP = 6, FLOOR = -60;                         // 빛기둥의 위와 아래(dB)
const dust = Array.from({ length: 110 }, (_, i) => [(i * .61803) % 1, (i * .7548777) % 1]);

export function makeGlow(host, canvas, redraw) {
  const lamps = [...host.children], shown = lamps.map(() => -1), warm = [0, 0, 0, 0];
  const pen = canvas.getContext('2d');
  let level = 0, last = 0, width = 0, height = 0, drawn = '';

  new ResizeObserver(() => {
    const ratio = Math.min(2, devicePixelRatio || 1);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawn = '';
    if (width) redraw();
  }).observe(canvas);

  const follow = (now, goal, seconds) => now + (goal - now) * (1 - Math.exp(-seconds / (goal > now ? RISE : FALL)));

  // 가로는 떨림의 높이(20~20000Hz), 세로는 그 떨림의 크기. 필터를 닫으면 오른쪽 빛기둥부터 낮아진다.
  function pad(values, live, note, inset) {
    if (!width) return;
    const cutoff = live ? denormalize(K.cut, live.filter_frequency) : values[K.cut];
    const res = live?.filter_resonance ?? values[K.res], rate = live?.sample_rate;
    const duty = pulseDuty(live ? live.pulse_width * 2 - 1 : values[K.width]);
    const shift = live ? live.pitch_offset * 96 - 48 : values[K.pitch];
    const key = [cutoff.toFixed(1), res.toFixed(3), duty.toFixed(3), shift.toFixed(2), note, level.toFixed(2),
      values[K.pulse], values[K.saw], values[K.noise], width, height].join();
    if (key === drawn) return;
    drawn = key;
    const span = normalize(K.cut, 20000), room = width - 2 * inset;
    const at = hz => inset + room * normalize(K.cut, hz) / span;
    const up = db => (height - 2) * (1 - clamp((db - FLOOR) / (TOP - FLOOR)) * .9);
    const pass = hz => 20 * Math.log10(filterMagnitude(hz, cutoff, res, rate));
    pen.clearRect(0, 0, width, height);
    pen.globalCompositeOperation = 'lighter';

    const base = 440 * 2 ** ((note - 69 + shift) / 12), power = .3 + .7 * level;
    for (let k = 1; k <= 72; k++) {
      const hz = base * k;
      if (hz > 19000) break;
      if (hz < 20) continue;
      const size = (4 * values[K.pulse] * Math.abs(Math.sin(Math.PI * k * duty)) + 2 * values[K.saw]) / (Math.PI * k);
      if (size < .0012) continue;
      const x = at(hz), y = up(20 * Math.log10(size) + pass(hz)), tall = 1 - y / height;
      if (tall < .015) continue;
      pen.fillStyle = `rgba(255, 143, 31, ${.16 * power})`;
      pen.fillRect(x - 3.5, y, 7, height - y);
      pen.fillStyle = `rgba(255, ${Math.round(150 + 80 * tall)}, ${Math.round(50 + 130 * tall)}, ${(.4 + .6 * tall) * power})`;
      pen.fillRect(x - .8, y, 1.6, height - y);
    }
    if (values[K.noise] > .004) {
      const loud = 20 * Math.log10(values[K.noise]) - 9;
      pen.fillStyle = `rgba(255, 205, 130, ${.85 * power})`;
      for (const [across, down] of dust) {
        const hz = denormalize(K.cut, across * span), top = up(loud + pass(hz));
        if (height - top > 3) pen.fillRect(at(hz) - 1, top + (height - top) * down, 2, 2);
      }
    }
    pen.beginPath();
    for (let i = 0; i <= 80; i++) {
      const hz = denormalize(K.cut, span * i / 80), y = up(pass(hz) - 6);
      if (i) pen.lineTo(at(hz), y); else pen.moveTo(at(hz), y);
    }
    pen.lineJoin = 'round';
    for (const [line, alpha] of [[6, .13], [1.6, .9]]) {
      pen.lineWidth = line; pen.strokeStyle = `rgba(255, 176, 88, ${alpha * power})`; pen.stroke();
    }
  }

  return {
    get level() { return level; },
    paint(values, live, note, inset, calm) {
      const now = performance.now(), seconds = Math.min(.1, last ? (now - last) / 1000 : 0);
      last = now;
      const heard = live?.amp?.level ?? 0;
      level = calm ? 0 : follow(level, Math.sqrt(clamp(heard)), seconds);
      if (level < .004) level = 0;
      const source = Math.max(values[K.pulse], values[K.saw], values[K.noise]);
      const swing = Math.min(1, Math.abs(values[K.vib]) / 4 + Math.abs(values[K.wah]) * 3 + Math.abs(values[K.trem]) * 2);
      const slow = live && live.lfo_shape < 2 && values[K.rate] < 2 ? .55 + .45 * live.lfo_value : .8;   // 빠른 흔들림은 빛으로 따라가지 않는다
      const goals = [source * level, level, level * (.25 + .75 * normalize(K.cut, values[K.cut])), swing * level * slow];
      goals.forEach((goal, i) => {
        warm[i] = calm ? 0 : follow(warm[i], goal, seconds);
        const light = +(REST + (1 - REST) * warm[i]).toFixed(3);
        if (Math.abs(light - shown[i]) > .005) { lamps[i].style.opacity = light; shown[i] = light; }
      });
      pad(values, live, note, inset);
    }
  };
}
