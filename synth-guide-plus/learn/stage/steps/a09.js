// 2차시 2단계 '소리에 일 맡기기': 리듬 → 낮은 소리 → 가락 → 배경. 일마다 소리를 고르고, 음악 속에서 들으며 손잡이로 다듬는다.
import { K } from '../../curriculum.js';
import { ROLES, choices, count, soundOf, unpitched } from '../../piece.js';
import { studio } from '../studio.js';
import { el, hertz } from '../parts.js';

const sec = v => (v / 1000).toFixed(2) + '초';
const TALK = {
  beat: {
    dials: ['attack', 'release'], title: '리듬은 어떤 소리에 맡길까요?', guide: '리듬을 맡은 소리는 박을 또렷하게 알려 줘요. 소리를 고르면 음악이 켜져요. 어택(커지는 시간)과 릴리스(손을 뗀 뒤 사라지는 시간)를 움직이며 박을 견주어 보세요.',
    whyAsk: '어떤 소리가 박을 또렷하게 알려 줄까요?', why: '바로 시작하고 금방 사라지는 소리는 박과 박 사이가 비어서 또렷해요. 릴리스가 길면 앞 소리가 남아서 박이 흐려지고, 어택이 길면 다 커지기도 전에 끝나서 잘 안 들려요. 그런 느낌이 마음에 들면 일부러 그렇게 만들어도 돼요.'
  },
  low: {
    dials: ['cut', 'release'], title: '아래를 받치는 일은 어떤 소리에 맡길까요?', guide: '낮은 소리는 아래에서 음악을 받쳐요. 차단 주파수로 필터를 열고 닫으며 가락이 더 잘 들리는 자리를 찾아보세요.',
    whyAsk: '필터는 왜 닫아 둘까요?', why: '낮은 음에도 높은 떨림(배음)이 함께 들어 있어요. 필터로 그것을 줄이면 음높이는 그대로인데 가락과 겹치는 곳이 줄어요. 그래서 두 소리가 서로 묻히지 않고 함께 들려요.'
  },
  tune: {
    dials: ['cut', 'attack'], title: '가락은 어떤 소리에 맡길까요?', guide: '가락은 따라 부를 수 있는 선을 그려요. 어택을 늘리면 가락이 어떻게 달라지는지 들어 보세요.', first: ' 지금은 보기 가락이고, 내 가락은 다음 단계에서 지어요.',
    whyAsk: '가락에는 어떤 소리가 잘 맞을까요?', why: '따라 부르기 쉬운 가락에는 높이가 또렷한 소리가 잘 맞아요. 잡음에는 따라 부를 높이가 없어요. 어택이 길면 빠른 음은 다 커지기도 전에 끝나 버려요.'
  },
  back: {
    dials: ['cut', 'attack'], title: '배경은 어떤 소리에 맡길까요?', guide: '배경은 뒤에서 빈 곳을 채워요. 가락이 잘 들리도록 차단 주파수와 어택을 움직여 보세요.',
    whyAsk: '배경은 왜 천천히 커질까요?', why: '천천히 커지는 소리는 언제 들어왔는지 귀가 잘 알아채지 못해요. 그래서 가락을 방해하지 않고 뒤를 채워 줘요.'
  }
};

export default kit => {
  const { sound } = kit, S = studio(kit);
  const scenes = ROLES.map(role => {
    const talk = TALK[role.id], now = () => soundOf(S.piece(), role.id, S.kept()), turned = () => !!kit.A.did['turn-' + role.id];
    let board = null;
    // 소리를 고르면 곧바로 음악 속에서 들려준다. 이미 울리고 있으면 그 층만 바뀐다.
    function pick(id) {
      S.edit(piece => { piece.sounds[role.id] = { id, set: {} }; }, 0); kit.swap(now().values);
      if (!kit.refOn('mix')) S.play(''); mark();
      if ((role.id === 'tune' || role.id === 'low') && unpitched(now().values)) kit.note('info', '이 소리는 잡음이라 따라 부를 높이가 없어요. 음을 바꿔도 같은 소리로 들려요.'); else kit.note();
    }
    const mark = () => { for (const box of board?.querySelectorAll('input') ?? []) box.checked = box.value === (now().chosen ? now().id : ''); };
    function shelf() {
      const list = choices(role.id, S.kept()), mine = list.filter(one => one.mine), ready = list.filter(one => !one.mine), group = (title, some) => S.choose({ title, list: some.map(one => ({ value: one.id, label: one.name })), value: () => now().chosen ? now().id : '', pick });
      board = el('form', 'ls-line ls-shelf'); board.onsubmit = e => e.preventDefault();
      if (mine.length) board.append(group('1차시에 내가 만든 소리', mine));
      board.append(group(mine.length ? '준비된 소리' : '준비된 소리(1차시에 만든 소리가 있으면 여기에 함께 나와요)', ready));
      // 두 묶음은 하나로 고른다
      board.querySelectorAll('input').forEach((box, k) => { box.name = 'ls-shelf-' + role.id; box.value = [...mine, ...ready][k].id; });
      return board;
    }
    return {
      wide: true, layout: 'two', clean: true, title: talk.title, get guide() { return talk.guide + (talk.first && !count(S.piece()) ? talk.first : ''); }, whyAsk: talk.whyAsk, why: talk.why, get start() { return now().values; },
      board: shelf, dials: talk.dials, keys: () => [...S.ways(role.id, `${role.name}만 듣기`), {
        label: '처음 값으로', icon: 'undo', soft: true, off: () => now().chosen && Object.keys(S.piece().sounds[role.id].set).length ? '' : 'done',
        tap: () => { S.edit(piece => { piece.sounds[role.id].set = {}; }, 0); kit.swap(now().values); }
      }],
      tags: [['cap', '두 마디 동안 커지고 사라지는 모양', 'row cap']], intro: () => { kit.A.did.solo = ''; mark(); S.follow(role.id); },
      // 손잡이는 고른 소리에 적힌다. 아직 고르지 않았으면 지금 울리는 준비된 소리를 고른 것으로 친다.
      turned: (param, v) => { kit.A.did['turn-' + role.id] = true; S.edit(piece => { const one = piece.sounds[role.id] ??= { id: now().id, set: {} }; one.set[param] = v; }, 110); mark(); },
      todo: () => !now().chosen ? '소리 고르기' : !S.back() && !turned() && !Object.keys(S.piece().sounds[role.id].set).length ? '손잡이로 다듬기' : '',
      made: () => now().chosen,
      glow: () => now().chosen ? kit.rulers.map(r => r.el) : [board],
      way: { icon: 'next', label: '들려주기로 돌아가기', on: S.back, run: () => kit.jump('a11', 0) },
      light: S.watch(role.id)
    };
  });
  return {
    color: 'moon', scenes, grips: {}, stock: () => [],
    dials: {
      cut: { param: K.cut, label: '차단 주파수', graph: 'filter', min: 20, max: 20000, log: true, ends: ['닫기', '열기'], text: hertz },
      attack: { param: K.a, label: '어택', graph: 'attack', min: 0, max: 3000, pow: 2, ends: ['바로', '천천히'], text: sec },
      release: { param: K.r, label: '릴리스', graph: 'release', min: 1, max: 5000, pow: 2, ends: ['짧게', '오래'], text: sec }
    }
  };
};
