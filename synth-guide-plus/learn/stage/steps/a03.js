// '깎기'(a03): 1 A·B 듣고 예측 → 2 직접 깎기 → 3 벽 너머 소리 만들기(확인하기) → 4 같다·다르다 → 5 정리
import { PARAM_LABELS } from '../../curriculum.js';
import { PAL, clamp, ycut, yhz } from '../art.js';
import { TAGS, cutLabel, hertz, listen, missing, words } from '../parts.js';

const CUT = 'filter_frequency', GRIP = .43;       // 고리가 놓이는 가로 자리

export default (kit, STEP) => {
  const { port, sound, note, hear, refOn, inTurn, sync, KEY } = kit;
  const [B0, B1] = [STEP.ab.a, STEP.ab.b].map(x => ({ patch: x.patch, name: cutLabel(x.label) }));
  const PAIR = STEP.compare.items.map((item, i) => { const [name, small] = item.label.split(' · '); return { key: String(i + 1), patch: item.patch, name, small }; });
  const CUTS = [[B0, B1], null, null, PAIR].map(l => l?.map(x => x.patch[CUT]));
  const right = STEP.predict.answer;

  const scenes = [{
    wide: true, layout: 'ask', title: 'A·B를 번갈아 들어 보세요', guide: '같은 소리를 문 앞과 닫힌 문 너머에서 들으면 어떻게 다를까요?', deaf: true,
    deck: () => [words('', '지도는 맨 위 네 칸, 답은 단추로 골라요')], sub: () => kit.A.heard.size > 1,
    lcd: () => kit.A.heard.size < 2 ? '먼저 A와 B를 들어 보세요' : STEP.predict.question,
    spots: () => [B0, B1].map(({ patch, name: [k, small] }, i) => ({
      at: 's' + i, over: 'v' + i, letter: k, big: k, small, covered: () => !kit.A.lit.has(k), seen: () => kit.A.heard.has(k), on: () => refOn(k),
      tap: () => hear(k, patch, { veil: !kit.A.told })
    })),
    heard: k => { kit.A.heard.add(k); if (kit.A.told) kit.A.lit.add(k); },
    keys: () => STEP.predict.options.map(o => ({
      label: o.label, choice: true, on: () => kit.A.told !== null && o.value === right, miss: () => kit.A.told === o.value && o.value !== right,
      off: () => kit.A.heard.size < 2 ? 'A와 B를 먼저 들어 보세요' : kit.A.told !== null ? 'done' : '',
      tap: () => {
        kit.A.told = o.value; port.answer('A03', o.value);
        note(...o.value === right ? ['ok', '맞아요. 깎기 칸이에요. 이제 직접 깎아 보세요.'] : ['no', '정답은 깎기 칸이에요. 이제 직접 깎아 보며 확인해 보세요.']);
        kit.paint(); sync(); inTurn([B0, B1].map(({ patch, name: [k] }) => () => hear(k, patch)));
      }
    })),
    todo: () => kit.A.told ? '' : listen(missing(['A', 'B'], kit.A.heard)) || '답 고르기', next: { label: '직접 깎아 보기' }
  }, {
    title: '소리를 울리며 천천히 깎아 보세요', guide: STEP.cards[1].text, dials: ['cut'], grips: ['cut'], tags: TAGS,
    turned: (param, v) => { if (sound.held) { if (v < 900) kit.A.low = true; else if (kit.A.low && v > 3000) kit.A.high = true; } },
    keys: () => [KEY.loop, KEY.home], todo: () => !kit.A.low ? '먹먹해질 때까지 내리기' : !kit.A.high ? '다시 밝게 올리기' : '', next: { label: '다음' }
  }, {
    title: '벽 너머 소리를 만들어 보세요', guide: '목표는 B, 벽 너머 소리예요. 한 번 듣기로 들은 뒤 확인하기를 누르세요. 너무 내리면 거의 안 들려요.',
    dials: ['cut'], grips: ['cut'], tags: [...TAGS, ['goal', 'B가 깎인 자리']],
    hints: ['목표 B는 높은 성분이 적어요. B 다시 듣기와 한 번 듣기를 번갈아 들어 보세요.', STEP.hints[2]],
    keys: () => [KEY.goal, KEY.once, KEY.home], spots: () => [kit.goalSpot()], ...kit.checkpoint
  }, {
    wide: true, layout: 'ask', title: '작아진 걸까요, 어두워진 걸까요?', guide: STEP.compare.prompt.split('? ')[1],
    deck: () => [words('')], lcd: () => kit.A.cmp.size > 1 || kit.A.ox === 'X' ? STEP.ox.statement : kit.A.ox === 'O' ? '소리 1·2를 다시 들어 보세요' : '먼저 소리 1·2를 들어 보세요',
    spots: () => PAIR.map(({ key: k, patch, name, small }, i) => ({
      at: 's' + i, over: 'v' + i, letter: k, big: name, small, covered: () => !kit.A.bare.has(k), seen: () => kit.A.cmp.has(k), on: () => refOn(k),
      tap: () => hear(k, patch, { veil: kit.A.ox !== 'X' })
    })),
    heard: k => { kit.A.cmp.add(k); if (kit.A.ox === 'X') kit.A.bare.add(k); },
    keys: () => [['O', '같다', 'ring'], ['X', '다르다', 'cross']].map(([value, label, mark]) => ({
      label, icon: mark, choice: true, on: () => kit.A.ox === 'X' && value === 'X', miss: () => value === 'O' && kit.A.ox === 'O',
      off: () => kit.A.ox === 'X' ? 'done' : kit.A.cmp.size < 2 ? '소리 1과 소리 2를 먼저 들어 보세요' : '',
      tap: () => {
        kit.A.ox = value; port.answer('C02', value);
        if (value === STEP.ox.answer) { note('ok', STEP.ox.right, '맞음: '); inTurn(PAIR.map(p => () => hear(p.key, p.patch))); }
        else { kit.A.cmp.clear(); note('no', STEP.ox.wrong, '아직: '); }
        sync();
      }
    })),
    todo: () => kit.A.ox === 'X' ? '' : listen(missing(['1', '2'], kit.A.cmp).map(k => '소리 ' + k)) || '같다·다르다 고르기', next: { label: '정리하기' }
  }, {
    // 정리 제목은 뜻이 이어지는 말끼리만 줄을 바꾼다.
    title: ['필터는 소리의', '높은 성분을 깎는', '칼이에요.'], small: true, dials: ['cut'], grips: ['cut'], tags: TAGS,
    guide: STEP.principle.split('\n')[0].replace(/^.*?요\.\s*/, ''), intro: () => note('music', STEP.principle.split('\n')[1]),
    keys: () => [KEY.loop, KEY.home], todo: () => '', next: { label: '다음 단계', run: kit.finish }
  }];

  // ------------------------------------------------------------ 빛: 칼날 위의 줄이 사라진다
  function light(art) {
    const names = [['A', 'B'], null, null, ['1', '2']];
    let last = null, dust = 0;
    // 손으로 깎는 큰 장막
    function curtain(snd) {
      const g = art.g;
      return art.sing({
        ...art.P(.05, .15), scale: g.hh, yaw: -.58, tilt: .31, width: 2.14 * g.A, tall: .54, foldZ: .48, foldY: .04, fadeL: .2, fadeR: .05,
        cutoff: snd.cutoff, carve: true, cold: .13 + .22 * art.rest, colors: PAL.amber
      }, snd.src !== 'idle', { fresh: shavings(snd) });
    }
    // 칼날이 빨리 내려갈수록 부스러기가 많이 난다.
    function shavings(snd) {
      const y = Math.log2(snd.cutoff), speed = (last ?? y) - y;
      last = y; dust = Math.max(dust * Math.exp(-art.dt / .3), clamp(speed / art.dt / 5) || 0);
      return snd.src === 'idle' ? dust * .4 : dust;
    }
    // 나란히 놓고 견주는 두 장막
    function pair(i, hz, mine) {
      const g = art.g;
      return art.sing({
        ...art.P(i ? .52 : -.50, .20), scale: .84 * g.hh * Math.min(1, g.A / 1.2), yaw: -.36, tilt: .27, width: 1.12 * g.A, tall: .58,
        foldZ: .42, foldY: .05, fadeL: .14, fadeR: .14, cutoff: hz, cold: .13, climb: true, colors: PAL.amber, share: .6
      }, mine, mine ? {} : { fill: .6 });
    }
    // 고리와 흰 선은 늘 내가 정한 자리다. B를 다시 들어도 답 자리로 움직이지 않는다.
    function blade(view, goal) {
      const s = art.sheets[3]; if (!s.shown) return;
      const v = s.v, y = ycut(view.patch[CUT]);
      const row = (at, width, power, color, dash) => art.line(Array.from({ length: 41 }, (_, i) => art.onSheet(v, i / 40, at)), width, power, color, {
        alpha: x => Math.min(1, x * 3.2) * Math.min(1, (1 - x) * 9) * (dash && Math.round(x * 40) % 4 > 1 ? 0 : 1)
      });
      art.ends(s);
      row(y, 1.7, .95, [1, .97, .9], false);
      if (goal) { const b = ycut(B1.patch[CUT]); row(b, 1.6, .9, PAL.moon[1], true); art.at.goal = art.px(...art.onSheet(v, .74, b - .22)); }
      art.at.blade = art.px(...art.onSheet(v, GRIP, y));
      art.unit = Math.abs(art.px(...art.onSheet(v, GRIP, -1))[1] - art.px(...art.onSheet(v, GRIP, 1))[1]) / 2;
    }
    return (view, snd) => {
      const two = names[view.step], tone = view.hush ? 'moon' : 'amber', heard = snd.src === 'ref' ? snd.label : '';
      const glow = snd.veil ? .6 : clamp(Math.log2(snd.cutoff / 150) / 5);
      const back = art.sky0(tone, two ? 0 : .5, two ? -.75 : -.6, (view.hush ? .55 : .72) + .5 * art.slow * glow);
      if (two) {
        const lit = view.step ? kit.A.bare : kit.A.lit;             // 답한 뒤 제 소리와 함께 걷힌 원
        art.after = () => [0, 1].forEach(i => { const s = art.sheets[i]; if (s.shown) art.at['s' + i] = art.px(...art.onSheet(s.v, .46, -1.02)); });
        return {
          back,
          sheets: two.map((k, i) => lit.has(k) ? pair(i, CUTS[view.step][i], heard === k) : null),
          veils: two.map((k, i) => art.circle(2, i, { on: heard === k, wait: view.wait === k, open: lit.has(k), colors: PAL[tone], r: .78 }))
        };
      }
      // 목표 B는 통과하기 전까지 귀로만 듣는다. 울리는 동안 내 빛 대신 검은 원이 뜬다.
      const goal = kit.A.pass && view.step === 2;
      if (heard && !goal) return { back, veils: [art.circle(1, 0, { on: true, colors: PAL.amber, r: .6 })] };
      art.after = () => blade(view, goal);
      return { back, sheets: [null, null, null, curtain(snd)] };
    };
  }

  return {
    color: 'amber', scenes, light, demo: 1, wait: 1500,
    dials: { cut: { param: CUT, label: PARAM_LABELS[CUT], graph: 'filter', min: 20, max: 20000, log: true, ends: ['많이 깎음', '그대로'], text: hertz } },
    grips: { cut: { at: 'blade', axis: 'y', param: CUT, words: ['그대로', '많이 깎음'], from: ycut, to: (y0, dx, dy) => clamp(yhz(clamp(y0 - dy / kit.art.unit, -1.05, 1.08)), 20, 20000) } },
    recall(save) {
      const c = save.checks?.C02 ?? {}, told = save.predict?.A03;
      const done = c.render === true, tried = done || c.tries > 0, two = told ? ['A', 'B'] : [], same = c.ox === 'X' ? ['1', '2'] : [];
      const step = c.ok ? 4 : done ? 3 : tried || c.ox ? 2 : told ? 1 : 0;
      return {
        step, top: Math.max(step, c.ox ? 3 : 0), told: told ? Number(told) : null, heard: new Set(two), lit: new Set(two), low: tried, high: tried,
        pass: done, ox: c.ox ?? null, cmp: new Set(same), bare: new Set(same)
      };
    },
    whole: () => kit.A.pass && kit.A.ox === 'X',
    unfinished: () => kit.A.pass ? 3 : Math.min(kit.A.top, 2),      // 아직 안 해 본 장면을 건너뛰어 보내지 않는다
    // 예측에 답하기 전에는 색·표시로 답이 새지 않게 한다. 위 칸을 답 단추로 잘못 눌러도 네 칸이 똑같이 대답한다.
    hush: () => kit.A.step === 0 && kit.A.told === null,
    hushed() {
      const all = kit.A.heard.size > 1;
      if (kit.teacher && !all) return null;
      return { text: all ? '답은 아래 단추로 골라 주세요.' : 'A와 B를 먼저 들어 보세요.', keep: () => kit.A.told === null && all === kit.A.heard.size > 1 };
    },
    stock: () => [B0, B1, ...PAIR].map(x => x.patch),
    // 통과: 문이 열리듯 필터가 열렸다 닫힌다. 학생이 만든 값은 그대로 둔다.
    won() {
      const home = sound.patch[CUT];
      sound.once(2.6);
      return {
        frame(t) {
          if (t > 2.45 || !sound.held && t > .5) return false;
          const up = clamp((t - .25) / 1.0), down = clamp((t - 1.5) / .9);
          sound.sweep(home * (9000 / home) ** (up * up * (3 - 2 * up) * (1 - down * down * (3 - 2 * down))));
          return true;
        },
        end: () => sound.sweep(null)
      };
    }
  };
};
