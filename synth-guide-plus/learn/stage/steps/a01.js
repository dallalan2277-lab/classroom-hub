// 1단계 '신디사이저를 만나요': 1 같은 가락, 세 가지 소리 → 2 왜 생겼을까 → 3 네 부분을 하나씩 켜기
import { FILMS, PATTERNS, PHOTOS, QUESTIONS, SOUNDS } from '../../curriculum.js';
import { lights } from '../lights.js';
import { question } from '../quiz.js';
import { el, flag, words } from '../parts.js';

const STORY = [
  ['오래된 악기', '바이올린에서는 바이올린다운 소리가, 피리에서는 피리다운 소리가 나요. 악기의 생김새와 소리 내는 방법이 음색을 거의 정하기 때문이에요.'],
  ['1950년대', '소리는 떨림이에요. 전기로 떨림을 만드는 악기는 그전에도 있었고, 이때는 소리를 더 여러 가지로 만드는 신디사이저가 나왔어요. 하지만 방 하나를 채울 만큼 컸고, 종이에 구멍을 뚫어 음을 하나하나 정해 줘야 했어요.'],
  ['1964년', '로버트 모그가 작곡가 허버트 도이치와 함께 새 신디사이저를 만들었어요. 떨림 만들기, 음색 바꾸기, 크기 바꾸기를 상자마다 하나씩 맡겼어요. 이 상자들을 전선으로 잇고, 건반을 눌러 바로 연주할 수 있게 했어요.']
];
const PARTS = [
  { cell: 1, key: '발진기만', say: '발진기가 떨림을 만들어요' },
  { cell: 2, key: '필터 켜기', say: '필터가 높은 떨림을 줄여서 음색이 부드러워졌어요' },
  { cell: 3, key: '엔벨로프 켜기', say: '엔벨로프가 음마다 크기를 바꿔서 튕기는 소리가 됐어요' },
  { cell: 4, key: 'LFO 켜기', say: 'LFO가 음높이를 살짝 흔들어서 떨리는 소리가 됐어요' }
];

export default kit => {
  const { sound } = kit, L = lights(kit);
  const q1 = question(kit, { id: 'Q1', ...QUESTIONS.Q1, need: () => kit.left('t1', 't2', 't3').length ? '세 소리를 먼저 듣기' : '', ask: '달라진 것 고르기' });
  const q2 = question(kit, { id: 'Q2', ...QUESTIONS.Q2, ask: '읽고 답 고르기' });
  const three = [['organ', '텅 빈 듯한 소리'], ['pluck', '튕기는 소리'], ['pad', '부드럽게 이어지는 소리']].map(([key, name], i) => ({
    label: 't' + (i + 1), name, patch: SOUNDS[key], open: q1.over, play: { pattern: PATTERNS.today }
  }));

  function story() {
    const n = el('div', 'ls-story', `<dl>${STORY.map(([when, text]) => `<dt>${when}</dt><dd>${text}</dd>`).join('')}</dl>`);
    const side = el('div', 'ls-story-side');
    for (const photo of PHOTOS.story) {
      const f = el('figure', 'ls-photo', `<img alt="" loading="lazy" referrerpolicy="no-referrer"><figcaption><b></b><small></small></figcaption>`), img = f.firstChild;
      img.alt = photo.alt; img.onerror = () => f.remove(); img.src = photo.src;
      f.querySelector('b').textContent = photo.name; f.querySelector('small').textContent = photo.credit;
      side.append(f);
    }
    if (side.childElementCount) n.append(side);
    return n;
  }

  let map = null;
  const lit = () => kit.A.did.part ?? 0;
  function draw() { for (const n of map?.querySelectorAll('[data-cell]') ?? []) flag(n, 'on', Number(n.dataset.cell) <= lit()); }
  function road() {
    map = el('div', 'ls-map', `<section><h3>소리가 지나가는 길</h3><ol><li data-cell="1"><b>발진기</b><span>떨림을 만들어요</span></li><li data-cell="2"><b>필터</b><span>높은 떨림을 줄여요</span></li><li data-cell="0"><b>음량</b><span>소리의 크기를 정해요</span></li></ol></section>
      <section><h3>음높이·필터·음량을 저절로 움직이는 부분</h3><ul><li data-cell="3"><b>엔벨로프</b><span>건반을 누를 때마다 음량을 한 번 키웠다 줄여요</span></li><li data-cell="4"><b>LFO</b><span>쉬지 않고 되풀이해 흔들어요</span></li></ul></section>`);
    draw();
    return map;
  }

  const scenes = [{
    wide: true, layout: 'ask', deaf: true, asks: ['Q1'], title: '같은 가락을 세 가지 소리로 들어 보세요', guide: '검은 원을 누르면 소리가 들려요. 무엇이 그대로이고 무엇이 달라지는지 귀 기울여 들어 보세요.',
    whyAsk: '어느 악기가 냈을까요?', why: '세 소리 모두 신디사이저 한 대가 냈어요. 신디사이저는 전기로 소리를 만들고 바꾸는 악기예요.',
    deck: () => [words('')], lcd: () => q1.over() ? '이 차이를 음색이라고 해요' : kit.left('t1', 't2', 't3').length ? '먼저 1, 2, 3을 들어 보세요' : '세 소리에서 달라진 것은 무엇일까요?',
    spots: () => kit.row(three), keys: q1.keys, todo: q1.todo, light: (view, snd) => L.row(view, snd, three, 'blue')
  }, {
    wide: true, layout: 'ask', asks: ['Q2'], title: '신디사이저는 왜 생겼을까요?', guide: '옛 악기부터 1964년의 신디사이저까지 이어지는 이야기예요. 할 일을 상자마다 나눈 까닭을 생각하며 읽어 보세요.',
    deck: () => [words('')], lcd: () => q2.over() ? '합쳐서 만든다는 뜻의 영어 synthesize에서 온 이름이에요' : '상자를 나눠 만든 까닭은 무엇일까요?',
    board: story, song: FILMS.moog, keys: q2.keys, todo: q2.todo, light: (view, snd) => ({ back: L.back('blue', snd, .6) })
  }, {
    wide: true, layout: 'ask', title: '네 부분을 하나씩 켜 보세요', guide: '음량은 처음부터 켜져 있어요. 나머지 네 부분을 하나씩 켜며 소리가 어떻게 달라지는지 들어 보세요.',
    whyAsk: '네 부분은 어떻게 이어질까요?', why: '소리는 발진기, 필터, 음량을 차례로 지나가요. 엔벨로프와 LFO는 음높이, 필터, 음량을 저절로 움직여 줘요. 이제 한 부분씩 직접 다뤄 볼 거예요.',
    deck: () => [words('')], lcd: () => lit() ? PARTS[lit() - 1].say : '발진기부터 차례로 켜 보세요', board: road,
    keys: () => PARTS.map(({ cell, key }) => ({
      label: key, icon: 'play', on: () => kit.refOn('p' + cell), seen: () => !!kit.A.heard['p' + cell], need: () => !kit.A.heard['p' + cell] && (cell === 1 || !!kit.A.heard['p' + (cell - 1)]),
      off: () => cell > 1 && !kit.A.heard['p' + (cell - 1)] ? '왼쪽부터 차례로 켜 보세요.' : '',
      tap: () => { kit.A.did.part = cell; draw(); kit.hear('p' + cell, SOUNDS['part' + cell], { pattern: PATTERNS.today }); kit.sync(); }
    })),
    intro: () => { kit.A.did.part = kit.left('p1', 'p2', 'p3', 'p4').length ? 4 - kit.left('p1', 'p2', 'p3', 'p4').length : 4; draw(); },
    todo: () => { const left = PARTS.filter(p => !kit.A.heard['p' + p.cell]); return left.length ? left[0].key.replace('만', '만 듣기') : ''; },
    light: (view, snd) => ({ back: L.back(['blue', 'blue', 'amber', 'mint', 'coral'][lit()], snd, .3) })
  }];

  return {
    color: 'blue', scenes, dials: {}, grips: {},
    lit: cell => kit.A.step === 2 && cell <= lit(),
    stock: () => []
  };
};
