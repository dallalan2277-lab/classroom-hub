// 여러 단계가 함께 쓰는 빛: 나란히 놓고 견주는 소리(row), 지금 내 소리(mine), 귀로만 듣는 목표(ear), 떨림 선(scope).
// 무엇을 보여 줄지만 정하고, 부드럽게 옮겨 그리는 일은 art.js가 한다.
import { K } from '../curriculum.js';
import { PAL, clamp } from './art.js';

const WAVES = ['saw', 'pulse', 'noise'], SHAPE = { tilt: .16, foldZ: .16, foldY: .22, weave: 2 };

export function lights(kit) {
  const { art } = kit;
  const mix = patch => ({ ...Object.fromEntries(WAVES.map(k => [k, +(patch[K[k]] > .005)])), cutoff: patch[K.cut], res: patch[K.res] });
  const heard = snd => snd.src === 'ref' ? snd.label : '';
  const wave = () => 5.15 / (art.g.A * art.g.hh);                   // 물결 하나의 길이는 어느 소리든 같다(음높이가 같으니까)
  const foot = () => art.g.box.y + art.g.box.h - .5 * art.rem;
  const back = (tone, snd, x = .2) => art.sky0(tone, x, -.7, .74 + .45 * art.slow * (snd.veil ? .8 : 1));

  // 소리 n개(2~3)를 나란히. 가린 것은 검은 원, 걷힌 것은 장막. 울리는 것이 넓어진다.
  // list = kit.row()에 준 것과 같은 목록. it.soft = 볼륨만 줄인 소리(배음은 그대로, 물결만 낮다)
  function row(view, snd, list, tone, r = .74) {
    const g = art.g, now = heard(snd), n = list.length, all = list.every(it => it.open()), hot = all ? list.findIndex(it => it.label === now) : -1;
    const share = list.map((_, i) => hot < 0 ? 1 : i === hot ? 1 + (n - 1) * .25 : .75), q = Math.min(1, g.A / 1.2);
    const place = i => (share.slice(0, i).reduce((a, b) => a + b, 0) + share[i] / 2) / (n / 2) - 1;
    art.after = () => {
      art.sheets.forEach((s, i) => { if (s.shown && i < n) art.at['s' + i] = [art.px(...art.onSheet(s.v, .5, 0))[0], foot()]; });
      art.at.wide = share.map(w => w * g.box.w / n);
    };
    return {
      back: back(tone, snd),
      sheets: list.map((it, i) => {
        if (!it.open()) return null;
        const on = it.label === now, big = hot < 0 ? 1 : on ? 1.14 : .84, m = mix(it.patch), dust = m.noise, k = it.soft ? .34 : 1, fade = dust ? .22 : .05;
        return art.sing({
          ...SHAPE, ...m, ...art.P(place(i), .08), foldZ: SHAPE.foldZ * k, foldY: SHAPE.foldY * k, scale: .96 * q * g.hh * big, yaw: -.1, tall: .56, wave: wave(), climb: true, colors: PAL[tone],
          width: 1.98 / n * g.A / q * share[i] / big * (dust ? .88 : 1), fadeL: fade, fadeR: fade, share: dust ? 1 : .6, bright: it.soft ? .7 : .95
        }, on, on ? {} : { fill: .45 });
      }),
      veils: list.map((it, i) => art.circle(n, i, { on: now === it.label, wait: view.wait === it.label, open: it.open(), colors: PAL[tone], r }))
    };
  }
  // 지금 내 소리 하나를 큰 장막으로
  function mine(snd, tone, extra = {}) {
    const g = art.g, sum = Math.max(1, snd.saw + snd.pulse + snd.noise);
    art.after = () => art.ends(art.sheets[3]);
    return {
      back: back(tone, snd),
      sheets: [null, null, null, art.sing({
        ...SHAPE, ...art.P(0, .06), scale: .98 * g.hh, yaw: -.16, tilt: .18, width: 1.98 * g.A, tall: .58, foldZ: .2, fadeL: .06, fadeR: .06, weave: 0, bright: .95, colors: PAL[tone],
        cutoff: snd.cutoff, res: snd.res, saw: snd.saw, pulse: snd.pulse, noise: snd.noise ** .6 / sum, ...extra
      }, snd.src !== 'idle')]
    };
  }
  // 귀로만 듣는 소리 하나(검은 원)
  const ear = (view, snd, label, tone, r = .6) => ({ back: back(tone, snd), veils: [art.circle(1, 0, { on: heard(snd) === label, wait: view.wait === label, colors: PAL[tone], r })] });
  // 떨림 선: 무대 칸에 맞춰 놓는다. y, h는 칸 안의 자리(-1..1)와 절반 높이
  function scope(tone, { seconds, y = 0, h = .8, ...extra }) {
    const g = art.g, at = art.P(0, y);
    return art.trace({ x: at.x, y: at.y, w: 2 * g.hw * .98, h: g.hh * h }, { seconds, color: PAL[tone][2], width: 2.4, ...extra });
  }
  return { mix, heard, back, row, mine, ear, scope, clamp };
}
