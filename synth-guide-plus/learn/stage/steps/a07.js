// 7단계 '들은 것을 말로 설명하기': 1 떨림 그림 읽기 → 2~3 처음 듣는 소리의 까닭 찾기 → 4 안 들리는 소리 고치기 → 5 한 문장으로 설명하고 보내기
import { CHECKS, FILMS, K, PATTERNS, QUESTIONS, SOUNDS, STAR } from '../../curriculum.js';
import { sentenceText } from '../../session.js';
import { PAL } from '../art.js';
import { lights } from '../lights.js';
import { question } from '../quiz.js';
import { el, words } from '../parts.js';

const OPEN = [260, 7000];                         // 천천히 열리는 필터의 처음과 끝(Hz)
const WHICH = ['문밖에서 들리는', '피어나는', '사이렌', '전자 드럼', '워블 베이스', '헬리콥터'], PART = ['발진기', '필터', '엔벨로프', 'LFO'];

export default kit => {
  const { sound, art } = kit, L = lights(kit), view = () => kit.port.view();
  const opening = { pattern: PATTERNS.calm, loops: 2, full: true, move(k) { const x = Math.min(1, k * 1.1); return { filter_frequency: OPEN[0] * (OPEN[1] / OPEN[0]) ** x, amplitude: SOUNDS.opening[K.level] * .42 ** x }; } };   // 열릴수록 커지지 않게 음량은 함께 낮춘다(달라진 것은 음색)
  const swell = { pattern: PATTERNS.swell, full: true };
  // 끝까지 들어야 고를 수 있는 소리
  const wholly = (label, ask) => () => !kit.left(label).length ? '' : kit.refOn(label) ? '소리를 듣고 있어요' : ask;
  const p1 = question(kit, { id: 'P1', ...QUESTIONS.P1, ask: '더 높은 쪽 고르기', after: () => { if (p1.over()) kit.inTurn([() => kit.hear('low', SOUNDS.lowLoud, { match: false }), () => kit.hear('high', SOUNDS.highSoft, { match: false })]); } });
  const t1 = question(kit, { id: 'T1', ...QUESTIONS.T1, need: wholly('t1', '가락 끝까지 듣기'), ask: '까닭 고르기', after: () => { if (t1.over()) kit.inTurn([() => kit.hear('t1', SOUNDS.opening, opening)]); } });
  const t2 = question(kit, { id: 'T2', ...QUESTIONS.T2, need: wholly('t2', '소리 끝까지 듣기'), ask: '만든 방법 고르기', after: () => { if (t2.over()) kit.inTurn([() => kit.hear('t2', SOUNDS.swell, swell)]); } });
  const t3 = question(kit, { id: 'T3', ...QUESTIONS.T3, need: () => kit.left('t3').length ? '가락 먼저 듣기' : '', ask: '고칠 방법 고르기', after: () => { if (t3.over()) kit.inTurn([() => kit.hear('t3-fixed', SOUNDS.fixed, { pattern: PATTERNS.quick })]); } });

  const one = [{ label: 't1', letter: '?', name: '점점 달라지는 가락', patch: SOUNDS.opening, open: t1.over, play: opening }];
  const two = [{ label: 't2', letter: '?', name: '처음 듣는 소리', patch: SOUNDS.swell, open: t2.over, play: swell }];
  const fix = [{ label: 't3', name: '지금 소리', soft: true, patch: SOUNDS.broken, open: () => true, play: { pattern: PATTERNS.quick } }, { label: 't3-fixed', name: '어택을 줄인 소리', patch: SOUNDS.fixed, open: () => true, gone: () => !t3.over(), play: { pattern: PATTERNS.quick } }];
  const still = {};
  for (const [k, patch] of [['low', SOUNDS.lowLoud], ['high', SOUNDS.highSoft]]) kit.port.rendered(patch).then(e => { if (e) still[k] = { x: e.render.x, rate: e.render.rate, at: Math.round(e.render.rate * .6) }; });

  // 한 문장: 소리와 부분(두 개까지)은 고르고, '무엇을 어떻게'는 직접 쓴다. 채점하지 않는다.
  let write = null;                               // 직접 쓰는 칸
  function form() {
    const n = el('form', 'ls-line'), said = view().save.sentence, out = el('p', 'ls-line-out');
    const show = () => { out.textContent = sentenceText(view().save) || '세 칸을 채우면 여기에 문장이 나와요.'; kit.sync(); };
    const choose = (name, title, list, most = 1) => {
      const set = el('fieldset', '', `<legend>${title}</legend>`);
      for (const text of list) {
        const label = el('label', '', `<input type="${most > 1 ? 'checkbox' : 'radio'}" name="ls-${name}"><span></span>`);
        label.lastChild.textContent = text; label.firstChild.checked = said[name].split('와 ').includes(text) || said[name] === text;
        label.firstChild.onchange = () => { kit.port.sentence(name, picked().join('와 ')); limit(); show(); }; set.append(label);
      }
      // 고를 수 있는 만큼 골랐으면 나머지는 잠근다. 하나를 빼면 다시 열린다.
      const boxes = [...set.querySelectorAll('input')], picked = () => list.filter((_, i) => boxes[i].checked);
      const limit = () => { if (most > 1) for (const box of boxes) box.disabled = !box.checked && picked().length >= most; };
      limit();
      return set;
    };
    const how = el('label', 'ls-line-how', '<b>무엇을 어떻게 해서 나는 소리인가요?</b><input type="text" maxlength="60" autocomplete="off" placeholder="예(피아노): 크기를 점점 줄여서 천천히 사라져요">');
    write = how.lastChild; how.lastChild.value = said.how; how.lastChild.oninput = () => { kit.port.sentence('how', how.lastChild.value); show(); };
    n.onsubmit = e => e.preventDefault();
    n.append(choose('sound', '어떤 소리를 설명할까요?', WHICH), choose('part', '어느 부분이 한 일인가요? 두 개까지 골라요.', PART, 2), how, out); show();
    return n;
  }
  const made = () => [...CHECKS, STAR].filter(c => c.make && view().save.kept[c.id]);
  const sent = () => view().sending?.state;
  // 문장이 비어 있으면 보내기 전에 한 번만 묻는다.
  function send() {
    if (view().save.sentence.how.trim() || kit.A.did.asked) return kit.port.submit();
    kit.A.did.asked = true;
    kit.ask('한 문장을 아직 안 썼어요.', '쓰러 가기', () => write?.focus(), () => kit.port.submit(), '그대로 보내기');
  }

  const scenes = [{
    wide: true, layout: 'ask', asks: ['P1'], title: '어느 쪽이 더 높은 소리일까요?', guide: '두 선은 똑같이 0.03초 동안의 떨림을 그린 거예요. 소리는 답을 고른 다음에 들려줘요.',
    sr: '위쪽 선은 0.03초 동안 3번쯤, 위아래로 크게 떨려요. 아래쪽 선은 같은 시간 동안 6번쯤, 위아래로 작게 떨려요.',
    deck: () => [words('')], lcd: () => p1.over() ? '위쪽과 아래쪽을 다시 들어 보세요' : '그림만 보고 골라 보세요', keys: p1.keys, todo: p1.todo, tags: [['top', '위쪽'], ['low', '아래쪽']],
    way: { icon: 'ear', label: '두 소리 다시 듣기', on: () => p1.over(), run: () => kit.inTurn([() => kit.hear('low', SOUNDS.lowLoud, { match: false }), () => kit.hear('high', SOUNDS.highSoft, { match: false })]) },
    light(v, snd) {
      const now = L.heard(snd);
      art.after = () => {
        const draw = (key, y, on) => L.scope('blue', { seconds: .03, key, y, h: .36, still: still[key], gain: 2.1, hear: false, power: on ? 1.6 : 1, width: on ? 3.4 : 2.2 });
        draw('low', .46, now === 'low'); draw('high', -.46, now === 'high');
        const g = art.g; art.at.top = [g.box.x + .4 * art.rem, g.box.y + .8 * art.rem]; art.at.low = [g.box.x + .4 * art.rem, g.box.y + g.box.h * .55];
      };
      return { back: L.back('blue', snd) };
    }
  }, {
    wide: true, layout: 'ask four', asks: ['T1'], color: () => t1.over() ? 'amber' : 'moon', title: '가락이 점점 달라져요. 무엇을 움직였을까요?', guide: '처음과 끝이 어떻게 다른지 귀 기울여 들어 보세요.',
    deck: () => [words('')], lcd: () => t1.over() ? '윗줄이 하나씩 나타나는 것을 보며 다시 들어 보세요' : kit.left('t1').length ? '검은 원을 눌러 끝까지 들어 보세요' : '무엇을 움직였을까요?', keys: t1.keys, todo: t1.todo,
    spots: () => kit.row(one).map(s => ({ ...s, at: 'v0', kind: 'veil plain', gone: t1.over })), way: { icon: 'ear', label: '가락 다시 듣기', on: () => t1.over(), run: () => kit.hear('t1', SOUNDS.opening, opening) },
    light: (v, snd) => t1.over() ? L.mine(snd.src === 'ref' ? snd : { ...snd, saw: 1, pulse: .4, noise: 0, cutoff: OPEN[1], res: 0 }, 'amber', { carve: true, cold: .2 }) : L.ear(v, snd, 't1', 'moon', .7)
  }, {
    wide: true, layout: 'ask four', asks: ['T2'], color: () => t2.over() ? 'coral' : 'moon', title: '처음 듣는 소리예요. 어떻게 만들었을까요?', guide: '검은 원을 눌러 끝까지 들어 보세요. 어떤 파형인지, 무엇이 되풀이해 바뀌는지 생각해 보세요.',
    deck: () => [words('')], lcd: () => t2.over() ? '빛이 되풀이해 바뀌는 것을 보며 다시 들어 보세요' : kit.left('t2').length ? '검은 원을 눌러 끝까지 들어 보세요' : '어떻게 만든 소리일까요?', keys: t2.keys, todo: t2.todo,
    spots: () => kit.row(two).map(s => ({ ...s, at: 'v0', kind: 'veil plain', gone: t2.over })), way: { icon: 'ear', label: '소리 다시 듣기', on: () => t2.over(), run: () => kit.hear('t2', SOUNDS.swell, swell) },
    light: (v, snd) => t2.over() ? L.mine(snd.src === 'ref' ? snd : { ...snd, saw: 0, pulse: 0, noise: 1, cutoff: SOUNDS.swell[K.cut], res: SOUNDS.swell[K.res] }, 'coral', { carve: true, cold: .2 }) : L.ear(v, snd, 't2', 'moon', .7)
  }, {
    wide: true, layout: 'ask four', asks: ['T3'], color: () => t3.over() ? 'mint' : 'moon', title: '빠른 가락을 켰는데 거의 안 들려요', guide: '지금 값: 어택 3초, 서스테인 100%, 릴리스 0.06초, 차단 주파수 8000 Hz, LFO 폭 0. 어떻게 고치면 될까요?',
    deck: () => [words('')], lcd: () => t3.over() ? '고친 소리와 견주어 보세요' : kit.left('t3').length ? '가락을 들어 보세요' : '어떻게 고칠까요?', keys: t3.keys, todo: t3.todo, spots: () => kit.row(fix),
    light: (v, snd) => L.row(v, snd, t3.over() ? fix : fix.slice(0, 1), t3.over() ? 'mint' : 'moon')
  }, {
    wide: true, layout: 'ask', color: 'blue', title: '오늘 만든 소리를 한 문장으로 설명해 보세요', guide: '소리와 부분을 고르고, 무엇을 어떻게 했는지 직접 써 보세요. 점수에는 들어가지 않아요.', board: form, song: FILMS.band, songOn: () => sent() === 'done',
    deck: () => [words('', ' ')], group: '만든 소리로 자유 연주하기',
    lcd: () => view().sending?.text ?? view().tally.groups.map(g => `${{ hear: '구별', make: '만들기', explain: '까닭' }[g.id]}\u00a0${g.right}/${g.total}`).join(' · '), sub: () => view().tally.open > 0,
    keys: () => made().length ? made().map(c => ({ label: c.label.replace('(도전)', ''), icon: 'beat', tap: () => kit.port.play(c.id) })) : [{ label: '자유 연주로 가기', icon: 'beat', tap: () => kit.port.play('') }],
    intro: () => { const s = kit.smallest(); if (s) s.textContent = `아직 안 한 문항 ${view().tally.open}개. 지금 보내도 돼요.`; },
    way: { icon: 'next', label: '2차시 ‘내 소리로 음악 만들기’로 가기', on: () => sent() === 'done' || !!view().save.submitted, run: () => kit.port.go('a08') },
    todo: () => sent() === 'busy' ? '보내고 있어요' : '', next: () => sent() === 'done' ? { label: '자유 연주로', run: kit.finish } : { label: sent() === 'fail' ? '다시 보내기' : '선생님께 보내기', run: send },
    light: (v, snd) => ({ back: L.back('blue', snd, .6) })
  }];

  return { color: 'blue', scenes, dials: {}, grips: {}, stay: () => !view().save.submitted, stock: () => [] };
};
