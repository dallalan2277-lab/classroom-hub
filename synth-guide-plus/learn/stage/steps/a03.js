// 3단계 '높은 떨림을 줄이는 필터': 1 가락을 들으며 닫고 열기 → 2 작아진 소리와 어두워진 소리 → 3 문밖에서 들리는 소리 만들기
import { FILMS, K, PATTERNS, QUESTIONS, SOUNDS, tone } from '../../curriculum.js';
import { PAL, clamp, ycut, yhz } from '../art.js';
import { lights } from '../lights.js';
import { question } from '../quiz.js';
import { TAGS, hertz, words } from '../parts.js';

const GRIP = .43;                                 // 고리가 놓이는 가로 자리

export default kit => {
  const { sound, art, KEY } = kit, L = lights(kit), did = () => kit.A.did;
  const f1 = question(kit, {
    id: 'F1', ...QUESTIONS.F1, need: () => kit.left('f0', 'f1', 'f2').length ? '세 소리를 먼저 듣기' : '', ask: '소리와 까닭 고르기',
    // 답이 정해지면 소리 1과 2를 처음 소리만큼 키워서 들려준다. 1은 처음 소리로 돌아오고 2는 그대로 어둡다.
    after: () => { if (f1.over()) kit.inTurn(three.map(it => () => kit.hear(it.label, it.patch))); }
  });
  const three = [['full', '처음 소리', '처음'], ['softer', '소리 1', '1'], ['darker', '소리 2', '2']].map(([key, name, letter], i) => ({
    label: 'f' + i, letter, name, small: () => i && f1.over() ? '크게 키운 소리' : '', patch: SOUNDS[key], open: f1.over, play: () => ({ match: f1.over() })
  }));

  // 공명: 차단 주파수 근처를 키우면 나머지가 작아지므로 크기를 함께 맞춘다.
  const LOUD = SOUNDS.sawTune[K.level];
  const ring = {
    label: '공명 켜기', icon: 'ear', press: true, on: () => sound.patch[K.res] > .3,
    tap: () => { const up = sound.patch[K.res] < .3; sound.set({ [K.res]: up ? .72 : 0, [K.level]: up ? LOUD * 1.7 : LOUD }); if (up) kit.note('info', '공명은 차단 주파수 바로 근처의 떨림을 키워요. 켠 채로 필터를 움직여 보세요.'); kit.sync(); }
  };

  const scenes = [{
    title: '음악을 들으며 필터를 닫고 열어 보세요', guide: '1초에 많이 떨리는 떨림이 높은 떨림이에요. 필터를 천천히 닫았다가 다시 열며, 무엇이 달라지고 무엇이 그대로인지 들어 보세요.', deaf: true,
    why: '필터는 손잡이로 정한 횟수(차단 주파수)보다 높은 떨림을 줄여요. 높은 배음이 줄면 음색이 어두워지지만, 바탕 떨림이 남아 있는 동안 음높이는 그대로예요. 끝까지 닫으면 바탕 떨림도 줄어서 소리가 사라져요.',
    start: tone({ cut: 12000, level: LOUD }), dials: ['cut'], grips: ['cut'], tags: TAGS, keys: () => [{ ...kit.groove(PATTERNS.today, '가락 켜기'), need: () => !sound.grooving && !did().low }, ring, KEY.home],
    turned(param, v) { if (param === K.cut && sound.held) { if (v < 500) did().low = true; else if (did().low && v > 4000) did().high = true; } },
    todo: () => did().low ? did().high ? '' : '다시 활짝 열기' : sound.grooving ? '먹먹해질 때까지 닫기' : '가락 켜기'
  }, {
    wide: true, layout: 'ask four', asks: ['F1'], title: '음색까지 달라진 소리는 어느 쪽일까요?', guide: '소리 1과 소리 2는 둘 다 처음 소리보다 작아요. 그런데 하나는 음색까지 달라졌어요.',
    why: '음량은 모든 떨림을 똑같이 줄여요. 그래서 키우면 처음 소리로 돌아와요. 필터는 높은 떨림을 많이 줄여요. 그래서 키워도 어두워요.',
    deck: () => [words('')], lcd: () => f1.over() ? '셋을 모두 크게 키워서 다시 들어 보세요' : kit.left('f0', 'f1', 'f2').length ? '먼저 세 소리를 들어 보세요' : '음색이 어두워진 소리와 그 까닭은?',
    spots: () => kit.row(three), keys: f1.keys, todo: f1.todo, light: (view, snd) => L.row(view, snd, three, 'amber')
  }, {
    title: '문밖에서 들리는 소리를 만들어 보세요', guide: '닫힌 문은 필터와 비슷해요. 높은 떨림이 많이 줄고 낮은 떨림은 잘 지나와요. 목표 소리를 듣고 차단 주파수를 맞춰 보세요.',
    why: '문밖의 말소리가 웅얼거리는 것처럼 들리는 까닭도 같아요. 문이 높은 떨림을 더 많이 막아서 또렷하지 않아요.',
    start: tone({}), clean: true, dials: ['cut'], grips: ['cut'], tags: [...TAGS, ['goal', '목표 소리의 필터']], check: 'F2', goal: { patch: SOUNDS.behindDoor }, wait: 1700, song: FILMS.stranger,
    hints: ['목표 소리와 내 소리를 번갈아 들어 보세요. 어느 쪽이 더 또렷한가요?', '문을 다 닫으면 바탕 떨림까지 줄어서 안 들려요. 1000 Hz 아래에서 찾아보세요.', '500 Hz 근처로 맞추고 한 번 들어 보세요.'],
    keys: () => [KEY.goal, KEY.once, KEY.home], spots: () => [kit.goalSpot()], ...kit.checkpoint, won
  }];

  // ------------------------------------------------------------ 빛: 흰 선 위의 줄이 사라진다
  let last = null, dust = 0;
  // 필터가 빨리 닫힐수록 부스러기가 많이 난다.
  function shavings(snd) {
    const y = Math.log2(snd.cutoff), speed = (last ?? y) - y;
    last = y; dust = Math.max(dust * Math.exp(-art.dt / .3), clamp(speed / art.dt / 5) || 0);
    return snd.src === 'idle' ? dust * .4 : dust;
  }
  function blade(view, goal) {
    const s = art.sheets[3]; if (!s.shown) return;
    const v = s.v, y = ycut(view.patch[K.cut]);
    const row = (at, width, power, color, dash) => art.line(Array.from({ length: 41 }, (_, i) => art.onSheet(v, i / 40, at)), width, power, color, {
      alpha: x => Math.min(1, x * 3.2) * Math.min(1, (1 - x) * 9) * (dash && Math.round(x * 40) % 4 > 1 ? 0 : 1)
    });
    art.ends(s);
    row(y, 1.7, .95, [1, .97, .9], false);
    if (goal) { const b = ycut(SOUNDS.behindDoor[K.cut]); row(b, 1.6, .9, PAL.moon[1], true); art.at.goal = art.px(...art.onSheet(v, .74, b - .22)); }
    art.at.blade = art.px(...art.onSheet(v, GRIP, y));
    art.unit = Math.abs(art.px(...art.onSheet(v, GRIP, -1))[1] - art.px(...art.onSheet(v, GRIP, 1))[1]) / 2;
  }
  function light(view, snd) {
    const goal = view.step === 2 && kit.won('F2');
    // 목표 소리는 통과하기 전까지 귀로만 듣는다. 울리는 동안 내 빛 대신 검은 원이 뜬다.
    if (L.heard(snd) && !goal || view.wait === 'B' && !goal) return L.ear(view, snd, 'B', 'amber');
    const g = art.g, glow = clamp(Math.log2(snd.cutoff / 150) / 5);
    art.after = () => blade(view, goal);
    return {
      back: art.sky0('amber', .5, -.6, .72 + .5 * art.slow * glow),
      sheets: [null, null, null, art.sing({
        ...art.P(.05, .15), scale: g.hh, yaw: -.58, tilt: .31, width: 2.14 * g.A, tall: .54, foldZ: .48, foldY: .04, fadeL: .2, fadeR: .05,
        cutoff: snd.cutoff, res: snd.res, carve: true, cold: .13 + .22 * art.rest, colors: PAL.amber
      }, snd.src !== 'idle', { fresh: shavings(snd) })]
    };
  }
  // 통과: 문이 열리듯 필터가 열렸다 닫힌다. 학생이 만든 값은 그대로 둔다.
  function won() {
    const home = sound.patch[K.cut];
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

  return {
    color: 'amber', scenes, light,
    dials: { cut: { param: K.cut, label: '차단 주파수', graph: 'filter', min: 20, max: 20000, log: true, ends: ['닫기', '열기'], text: hertz } },
    grips: { cut: { at: 'blade', axis: 'y', param: K.cut, words: ['열기', '닫기'], from: ycut, to: (y0, dx, dy) => clamp(yhz(clamp(y0 - dy / kit.art.unit, -1.05, 1.08)), 20, 20000) } },
    stock: () => [SOUNDS.full, SOUNDS.softer, SOUNDS.darker, SOUNDS.behindDoor]
  };
};
