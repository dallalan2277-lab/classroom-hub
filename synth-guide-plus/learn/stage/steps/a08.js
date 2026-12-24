// 2차시 1단계 '음악 속에서 맡은 일': 1 무리마다 한 소리를 맡은 뮤직비디오 → 2 네 소리를 하나씩 꺼 보기 → 3 박이 흐릿해진 까닭 찾기
import { FILMS, K, QUESTIONS } from '../../curriculum.js';
import { DEMO, ROLES, STARTERS, partsOf } from '../../piece.js';
import { question } from '../quiz.js';
import { studio } from '../studio.js';
import { words } from '../parts.js';

export default kit => {
  const { sound } = kit, S = studio(kit), did = () => kit.A.did;
  const demo = () => ({ parts: partsOf(DEMO, {}), plan: null, off: did().off ? new Set([did().off]) : null });
  const tried = () => ROLES.filter(role => did()['off-' + role.id]).length;
  // 한 번에 하나만 끈다. 다른 것을 끄면 앞에 끈 것은 다시 켜진다. 끈 채로 1.2초쯤 들어야 꺼 본 것으로 친다.
  let cutAt = 0; const waiting = () => kit.refOn('demo') && !!did().off && !did()['off-' + did().off];
  const cut = role => ({
    label: role.name, choice: true, said: ', 켜짐', on: () => did().off !== role.id, seen: () => !!did()['off-' + role.id], need: () => kit.refOn('demo') && !did()['off-' + role.id] && did().off !== role.id,
    off: () => kit.refOn('demo') ? '' : '음악을 먼저 켜 보세요.', tap: () => { did().off = did().off === role.id ? '' : role.id; cutAt = performance.now(); sound.band.refresh(); kit.sync(); }
  });
  const hat = STARTERS.beat[0].values, blur = { ...hat, [K.r]: 1500 };        // 릴리스만 다르다
  const pair = [['crisp', '음악 1', hat], ['blur', '음악 2', blur]].map(([label, name, patch]) => ({
    label, name, patch, open: () => true, play: { loops: 1, song: () => ({ parts: partsOf(DEMO, {}).map(part => part.id === 'beat' ? { ...part, patch } : part), plan: null, off: null }) }
  }));
  const again = () => kit.inTurn(pair.map(it => () => kit.hear(it.label, it.patch, it.play)));
  const q5 = question(kit, { id: 'Q5', ...QUESTIONS.Q5, need: () => kit.left('crisp', 'blur').length ? '두 음악을 먼저 듣기' : '', ask: '까닭 고르기', after: () => { if (q5.over()) again(); } });

  const scenes = [{
    wide: true, layout: 'ask', film: FILMS.world, title: '무리마다 한 가지 소리를 맡았어요', guide: '음악 속의 소리는 저마다 맡은 일이 있어요. 어느 무리가 어떤 소리에 맞춰 움직이는지 찾아보세요.',
    whyAsk: '어느 무리가 어떤 소리를 맡았을까요?', why: '로봇은 노래하는 목소리, 해골은 기타, 하얀 붕대를 감은 사람들은 전자 드럼, 머리가 아주 작은 사람들은 베이스, 수영 모자를 쓴 사람들은 신디사이저를 맡았어요.',
    deck: () => [words('')], lcd: () => '이제 신디사이저 소리 네 개로 음악을 만들어 볼 거예요', keys: () => [], todo: () => '', light: (view, snd) => ({ back: S.L.back('moon', snd, .6) })
  }, {
    wide: true, layout: 'ask', deaf: true, title: '네 소리를 하나씩 꺼 보세요', guide: '음악을 켜고 소리를 하나씩 꺼 보세요. 그 소리가 없을 때 음악이 어떻게 달라지는지 귀 기울여 들어 보세요.',
    sr: '위에서부터 리듬, 낮은 소리, 가락, 배경이 한 줄씩 그려져 있고, 세로 선이 지금 울리는 자리를 지나가요.',
    whyAsk: '네 소리는 어떤 일을 할까요?', why: '리듬은 박을 또렷하게 알려 주고, 낮은 소리는 아래에서 받쳐요. 가락은 따라 부를 수 있는 선을 그리고, 배경은 뒤에서 빈 곳을 채워요. 네 소리 모두 신디사이저로 만들었고, 리듬에는 미리 만들어 둔 전자 큰북을 함께 넣었어요.',
    deck: () => [words('')], tags: S.names, intro: () => S.warm(demo), still: waiting, group: '누르면 꺼지고, 다시 누르면 켜져요',
    lcd: () => { const off = ROLES.find(role => role.id === did().off); return !kit.refOn('demo') ? tried() === 4 ? '소리마다 맡은 일이 달라요' : '음악을 켜 보세요' : off ? `${off.name} 없이 듣는 중. 무엇이 사라졌나요?` : tried() ? '다시 네 소리가 함께 울려요' : '네 소리가 함께 울려요'; },
    keys: () => [S.toggle('음악 켜기', 'demo', demo, { icon: 'beat', need: () => !kit.refOn('demo') && tried() < 4 }), ...ROLES.map(cut)],
    todo: () => tried() === 4 ? '' : !kit.refOn('demo') ? '음악 켜기' : `하나씩 꺼 보기 ${tried()}/4`, light: S.flow(demo),
    tick: at => { if (at && waiting() && performance.now() - Math.max(cutAt, sound.onAt) > 1200) { did()['off-' + did().off] = true; kit.sync(); } }
  }, {
    wide: true, layout: 'ask', asks: ['Q5'], title: '음악 2는 박이 흐릿해요. 왜 그럴까요?', guide: '두 음악은 리듬을 맡은 소리만 달라요. 번갈아 들으며 무엇이 다른지 찾아보세요.',
    whyAsk: '맡은 일마다 어울리는 소리가 있을까요?', why: '빠르게 되풀이하는 일에는 바로 시작하고 금방 끝나는 소리가 잘 맞아요. 뒤에서 채우는 일에는 천천히 커지고 오래 남는 소리가 잘 맞아요. 이제 내 소리에 일을 맡겨 볼 차례예요.',
    deck: () => [words('')], lcd: () => q5.over() ? '두 음악을 다시 견주어 들어 보세요' : kit.left('crisp', 'blur').length ? '두 음악을 차례로 들어 보세요' : '박이 흐릿해진 까닭은 무엇일까요?',
    spots: () => kit.row(pair), keys: q5.keys, todo: q5.todo, light: (view, snd) => S.L.row(view, snd, pair, q5.over() ? 'mint' : 'moon')
  }];
  return { color: 'moon', scenes, dials: {}, grips: {}, stock: () => [] };
};
