// 6단계 '음악 속 소리 탐정': 처음 소리와 목표 소리를 견주어 달라진 두 곳을 찾고(귀), 그 두 곳의 손잡이만으로 목표 소리를 만든다(손).
// 1 전자 드럼 → 2 워블 베이스 → 3 도전 헬리콥터(점수 없음, 건너뛸 수 있음). 찾는 동안에는 색이 답을 흘리지 않게 은백색으로 두고, 만들 때 활동 색을 켠다.
import { FILMS, K, LEVEL, PATTERNS, QUESTIONS, SOUNDS } from '../../curriculum.js';
import { lights } from '../lights.js';
import { pair } from '../quiz.js';
import { hertz, words } from '../parts.js';

const PARTS = [{ value: 'osc', label: '발진기' }, { value: 'filter', label: '필터' }, { value: 'env', label: '엔벨로프' }, { value: 'lfo', label: 'LFO' }];
const WAVES = [['saw', '톱니파'], ['pulse', '사각파'], ['noise', '잡음']], PLACES = [['vib', '음높이'], ['wah', '필터'], ['trem', '음량']];

export default kit => {
  const { sound, KEY } = kit, L = lights(kit), did = () => kit.A.did;
  // 파형 고르기: 켠 파형만 남긴다. 톱니파는 처음 소리만큼(level), 잡음은 목표 소리만큼(hiss) 크게 들리게 맞춘다.
  const wave = (level, hiss) => WAVES.map(([k, label]) => ({
    label, choice: true, said: ', 지금', on: () => sound.patch[K[k]] > .5,
    tap: () => {
      const loud = k === 'noise' ? hiss : level * LEVEL[k] / LEVEL.saw, shaken = sound.patch[K.trem] > .02;
      kit.own(() => {}); sound.set({ [K.saw]: +(k === 'saw'), [K.pulse]: +(k === 'pulse'), [K.noise]: +(k === 'noise'), [K.level]: loud, [K.trem]: shaken ? .9 * loud : 0 }); kit.A.fresh = kit.A.same = false; kit.sync();
    }
  }));
  // LFO를 이을 곳 고르기: 한 번에 한 곳만 흔든다. 폭은 정해 두어 빠르기와 이을 곳에만 마음을 쓰게 한다.
  const wide = { vib: 3, wah: .2, trem: .3 };
  const place = () => PLACES.map(([k, name]) => ({
    label: 'LFO → ' + name, choice: true, said: ', 지금', on: () => sound.patch[K[k]] > .02,
    tap: () => { const on = sound.patch[K[k]] > .02; kit.own(() => {}); sound.set(Object.fromEntries(PLACES.map(([p]) => [K[p], p === k && !on ? p === 'trem' ? .9 * sound.patch[K.level] : wide[p] : 0]))); kit.A.fresh = kit.A.same = false; kit.sync(); }
  }));

  // 큰 칸을 눌렀을 때 비출 것. 처음에는 바꿀 수 있는 것을 모두, 같은 까닭으로 또 틀리면(fix) 바꿔야 할 것만 비춘다.
  const CHOOSE = ['noisy', 'steadyPitch', 'steadyLevel', 'steadyCut', 'wobble_none', 'chop_none'];
  const glow = c => {
    const picks = kit.keys.filter(k => k.choice).map(k => k.n), dials = names => kit.rulers.filter(r => names.includes(r.name)).map(r => r.el), why = kit.A.fix;
    if (!why) return [...picks, ...dials(c.dials)];
    if (CHOOSE.includes(why)) return why === 'noisy' ? picks.slice(0, 3) : picks.slice(-3);
    return dials(/_(slow|fast)$/.test(why) ? ['rate'] : c.id === 'M2' ? ['cut'] : c.dials);
  };

  const CASES = [{
    id: 'M1', from: 'hatFrom', to: 'hat', pattern: PATTERNS.hat, wait: 2400, tone: 'mint', dials: ['decay', 'sustain'], keys: () => wave(.4, .75), layout: 'two grid',
    change: '파형·손잡이 바꿔 보기', title: '이 소리는 무엇이 바뀐 걸까요?', make: '손잡이로 목표 소리를 만들어 보세요', guide: '파형을 고르고, 엔벨로프의 디케이와 서스테인으로 길이를 맞춰 보세요.',
    right: '맞아요. 발진기의 파형이 바뀌어 음높이가 사라졌고, 엔벨로프가 바뀌어 아주 짧아졌어요.', reveal: '발진기와 엔벨로프예요. 파형이 바뀌어 음높이가 사라졌고, 크기의 모양이 바뀌어 아주 짧아졌어요.',
    osc: '목표 소리는 따라 부를 높이가 없어요. 떨림을 만드는 곳이 바뀐 건 아닐까요?', env: '목표 소리는 아주 짧게 끝나요. 크기가 변하는 모양은 어디서 정했나요?',
    hints: ['목표 소리에는 따라 부를 높이가 없어요. 그런 파형은 무엇이었나요?', '누르고 있어도 바로 사라져야 해요. 서스테인을 끝까지 내려 보세요.', '잡음을 고르고, 서스테인 0%, 디케이 0.1초쯤으로 맞춰 보세요.'],
    whyAsk: '음악에서는 어떻게 쓸까요?', why: '드럼에서 ‘칫칫’ 하고 박자를 새기는 작은 심벌즈를 하이햇이라고 해요. 전자 음악에서는 이렇게 잡음을 아주 짧게 울려서 만들곤 해요.', song: FILMS.drum
  }, {
    id: 'M2', from: 'wobbleFrom', to: 'wobble', pattern: PATTERNS.wob, wait: 3600, tone: 'coral', dials: ['rate', 'cut'], keys: place, layout: 'two grid',
    change: '이을 곳·손잡이 바꿔 보기', title: '낮은 소리가 왜 이렇게 울릴까요?', make: '손잡이로 목표 소리를 만들어 보세요', guide: 'LFO를 이을 곳을 고르고, 빠르기와 필터의 차단 주파수를 맞춰 보세요.',
    right: '맞아요. LFO가 필터를 흔들어서 음색이 되풀이해 바뀌어요.', reveal: '필터와 LFO예요. 음색이 어두워졌다 밝아졌다 하는 것은 필터, 그 일을 되풀이하는 것은 LFO예요.',
    filter: '목표 소리는 먹먹해졌다 밝아졌다 해요. 높은 떨림을 줄이는 곳은 어디였나요?', lfo: '목표 소리는 한 번 바뀌고 끝나지 않고 되풀이해 바뀌어요. 되풀이해 흔드는 곳은 어디였나요?',
    hints: ['음높이나 음량이 흔들리는 소리와 견주어 보세요. 목표 소리는 음색이 흔들려요.', '먼저 LFO를 필터에 이은 다음, 차단 주파수를 내려서 어둡게 해 보세요.', '필터에 잇고, 빠르기 1초에 4~5번, 차단 주파수 500 Hz쯤으로 맞춰 보세요.'],
    whyAsk: '음악에서는 어떻게 쓸까요?', why: 'LFO가 필터를 되풀이해 열고 닫으면 ‘와브와브’ 하고 울려요. 이런 소리를 워블 베이스라고 하고, 덥스텝 같은 전자 음악에서 자주 써요.', song: FILMS.dance
  }, {
    id: 'M3', from: 'flyFrom', to: 'fly', pattern: PATTERNS.fly, wait: 2600, tone: 'coral', dials: ['rate'], keys: () => [...wave(.4, 1), ...place()], layout: 'two grid nine', optional: true,
    change: '파형·이을 곳·빠르기 바꿔 보기', title: '도전. 하늘에서 들리는 이 소리는?', make: '도전. 헬리콥터 소리를 만들어 보세요', guide: '파형, LFO를 이을 곳, 빠르기를 스스로 정해 보세요. 점수에는 들어가지 않아요.',
    right: '맞아요. 발진기의 파형이 바뀌고, LFO가 소리를 빠르게 흔들어요.', reveal: '발진기와 LFO예요. 파형이 잡음으로 바뀌고, LFO가 크기를 빠르게 흔들어요.',
    osc: '목표 소리는 따라 부를 높이가 없어요. 떨림을 만드는 곳을 떠올려 보세요.', lfo: '‘두두두두’ 하고 되풀이돼요. 되풀이해 흔드는 곳은 어디였나요?',
    hints: ['바람 같은 소리가 빠르게 끊겨 들려요. 어떤 파형이 바람 소리 같았나요?', '크기가 커졌다 작아졌다 하게 하려면 LFO를 음량에 이어 보세요.', '잡음, 음량, 1초에 11번쯤으로 맞춰 보세요.'],
    whyAsk: '어디에 쓸까요?', why: '진짜 헬리콥터를 녹음하지 않아도 원리를 알면 비슷한 소리를 만들 수 있어요. 게임과 영화의 효과음도 이렇게 만들 때가 많아요.'
  }];

  const scenes = CASES.map((c, i) => {
    const from = 'from-' + c.id, to = 'to-' + c.id, goal = { patch: SOUNDS[c.to], pattern: c.pattern };
    const q = pair(kit, {
      id: c.id + 'a', ...QUESTIONS[c.id + 'a'], options: PARTS, right: c.right, reveal: c.reveal, need: () => kit.left(from, to).length ? '두 소리를 먼저 듣기' : '',
      wrong: all => q.q.answer.split('+').filter(v => !all.includes(v)).map(v => c[v])[0]
    });
    const making = () => !!did()[c.id] || kit.won(c.id);
    const begin = () => { did()[c.id] = kit.A.heard['B' + kit.A.step] = true; sound.load(SOUNDS[c.from]); kit.show(kit.A.step); };
    const two = [{ label: from, letter: '처음', name: '처음 소리', patch: SOUNDS[c.from], open: q.over, play: { pattern: c.pattern } }, { label: to, letter: '목표', name: '목표 소리', patch: SOUNDS[c.to], open: q.over, play: { pattern: c.pattern } }];
    const later = kit.checkpoint;
    return {
      get wide() { return true; }, layout: () => making() ? c.layout : 'ask', optional: c.optional, asks: [c.id + 'a'], check: c.id, change: c.change, glow: () => making() && kit.A.same ? glow(c) : null, goal, pattern: c.pattern, wait: c.wait, start: SOUNDS[c.from], color: () => making() ? c.tone : 'moon', song: c.song, whyAsk: c.whyAsk, why: c.why,
      title: () => making() ? c.make : c.title, guide: () => making() ? c.guide : '처음 소리와 목표 소리를 번갈아 들어 보세요. 네 부분 가운데 두 곳이 바뀌었어요.',
      deck: () => making() ? [] : [words('')], lcd: () => q.over() ? '찾은 두 곳만 바꿔서 직접 만들어 볼까요?' : kit.left(from, to).length ? '처음 소리와 목표 소리를 들어 보세요' : '달라진 두 곳은 어디일까요?',
      dials: () => making() ? c.dials : [], hints: c.hints, aidOff: () => !making() || kit.won(c.id),
      way: c.optional ? { icon: 'next', label: '도전은 건너뛰기', on: () => !kit.won(c.id), run: kit.finish } : null,
      keys: () => making() ? [...c.keys(), KEY.goal, KEY.once, KEY.home] : q.keys(),
      spots: () => making() ? [kit.goalSpot()] : kit.row(two),
      todo: () => making() ? later.todo() : q.todo(), next: () => making() ? later.next() : { label: '직접 만들기', run: begin },
      done: () => kit.won(c.id), demo: () => { if (!making()) { did()[c.id] = true; kit.show(kit.A.step); } },
      light(view, snd) {
        if (!making()) return L.row(view, snd, two, 'moon');
        if (!kit.won(c.id) && (L.heard(snd) === 'B' || view.wait === 'B')) return L.ear(view, snd, 'B', c.tone);
        return L.mine(snd, c.tone);
      }
    };
  });

  const sec = ms => (ms / 1000).toFixed(2) + ' 초';
  return {
    color: 'mint', scenes, grips: {},
    dials: {
      decay: { param: K.d, label: '디케이', graph: 'decay', min: 1, max: 5000, pow: 2, ends: ['짧게', '오래'], text: sec },
      sustain: { param: K.s, label: '서스테인', graph: 'sustain', min: 0, max: 1, ends: ['사라짐', '그대로'], text: v => Math.round(v * 100) + '%' },
      rate: { param: K.rate, label: 'LFO 빠르기', graph: 'rate', min: .1, max: 20, log: true, ends: ['느리게', '빠르게'], text: v => `1초에 ${v < 10 ? v.toFixed(1) : Math.round(v)}번` },
      cut: { param: K.cut, label: '차단 주파수', graph: 'filter', min: 20, max: 20000, log: true, ends: ['닫기', '열기'], text: hertz }
    },
    stock: () => []
  };
};
