// 2차시 3단계 '가락 짓고 짜 보기': 1 두 마디 가락 놓기 → 2 나머지 소리의 연주 모양 고르기 → 3 여덟 토막에 소리를 넣고 빼기
import { COLS, DEMO, FORMS, NAMES, PARTS, PLANS, ROLES, SCALE, count, roleOf, soundOf, unpitched } from '../../piece.js';
import { studio } from '../studio.js';
import { el, words } from '../parts.js';

const HALF = COLS / 2, ROWS = [...NAMES].reverse(), top = SCALE.length - 1;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export default kit => {
  const { sound } = kit, S = studio(kit), did = () => kit.A.did, now = () => S.piece();
  const home = { icon: 'next', label: '들려주기로 돌아가기', on: S.back, run: () => kit.jump('a11', 0) };
  let pad = null;

  // ---------------------------------------------------------------- 가락
  // 한 칸에는 한 음만. 지운 것과 덮어쓴 것은 '되돌리기'로 되살린다.
  const past = () => did().past ??= [];
  function write(change) { past().push([...now().tune]); if (past().length > 40) past().shift(); S.edit(piece => { piece.tune = change([...piece.tune]); }, 60); pad.draw(); }
  function tap(r, c) {
    const value = top - r, on = now().tune[c] !== value;
    write(tune => { tune[c] = on ? value : -1; return tune; });
    if (on && !kit.refOn('mix')) sound.riff([[SCALE[value], .22, .05]]);      // 음악이 꺼져 있으면 놓은 음을 한 번 들려준다
  }
  const apart = () => { const { tune } = now(); let n = 0; for (let i = 0; i < HALF; i++) if (tune[i] !== tune[i + HALF]) n++; return n; };
  const first = () => now().tune.slice(0, HALF).some(v => v >= 0);       // 첫 마디에 음이 있는가
  const tuneSaid = () => {
    const n = count(now()), half = first() && now().tune.slice(HALF).some(v => v >= 0);
    return !n ? '칸을 눌러 음을 놓아 보세요' : n < 4 ? `음 ${n}개. 조금 더 놓아 볼까요?` : !half ? first() ? '둘째 마디가 비어 있어요. 첫 마디를 되풀이해 볼까요?' : '첫 마디가 비어 있어요. 첫 마디에도 음을 놓아 볼까요?' : apart() === 0 ? '두 마디가 똑같아요. 한두 음만 바꿔 볼까요?' : apart() <= 4 ? '두 마디가 닮았지만 조금 달라요' : '두 마디가 서로 달라요. 되풀이하는 곳을 넣어 볼까요?';
  };

  // ---------------------------------------------------------------- 연주 모양
  function forms() {
    const n = el('form', 'ls-line ls-forms'); n.onsubmit = e => e.preventDefault();
    for (const id of Object.keys(FORMS)) n.append(S.choose({
      title: `${roleOf(id).name} · ${soundOf(now(), id, S.kept()).name}`, value: () => now().forms[id], list: FORMS[id].map((form, value) => ({ value, label: form.name, html: S.strip(form) })),
      pick: value => { did().form = true; S.edit(piece => { piece.forms[id] = value; }, 0); if (!kit.refOn('mix')) S.play(''); }
    }));
    return n;
  }

  // ---------------------------------------------------------------- 짜임
  function put(r, c) { did().shape = true; S.edit(piece => { piece.plan ??= ROLES.map(() => Array(PARTS).fill(0)); piece.plan[r][c] = piece.plan[r][c] ? 0 : 1; }, 0); pad.draw(); }
  // 짜임이 없거나 텅 비었으면 켜지 않고 알려 준다.
  const mute = () => !now().plan ? '시작할 짜임을 먼저 골라 보세요.' : now().plan.some(row => row.some(Boolean)) ? '' : '칸을 눌러 소리를 먼저 넣어 보세요.';
  const listen = from => { const no = mute(); if (no) return kit.note('info', no); did().from = from; kit.hear('song', null, { song: S.whole, from }); };
  // 시작할 짜임을 깐다. 칸을 고친 짜임이 있으면 지우기 전에 한 번 묻는다.
  function lay(plan) {
    const put = () => { S.edit(piece => { piece.plan = plan.map(row => [...row]); }, 0); pad.draw(); }, mine = now().plan;
    if (mine?.some(row => row.some(Boolean)) && !PLANS.some(one => same(one.plan, mine))) kit.ask('내가 고친 짜임이 사라져요. 바꿀까요?', '그대로 두기', null, put, '바꾸기'); else put();
  }
  const planSaid = () => {
    const { plan } = now(); if (!plan) return '시작할 짜임을 하나 골라 보세요';
    const cols = Array.from({ length: PARTS }, (_, c) => plan.map(row => row[c]).join('')), bare = cols.indexOf('0000');
    return cols.every(col => col === cols[0]) ? '처음부터 끝까지 똑같아요. 한 곳에서 소리를 빼 볼까요?' : bare >= 0 ? `${bare + 1}번째 토막에는 아무 소리도 없어요. 일부러 쉬게 했나요?` : '칸을 눌러 소리를 넣거나 빼 보세요';
  };

  const scenes = [{
    wide: true, layout: 'ask grid', clean: true, title: '내 가락을 지어 보세요', guide: '두 마디를 되풀이하는 가락이에요. 첫 마디를 짓고, 둘째 마디에 되풀이한 다음, 몇 음만 바꿔 보세요. 어느 음을 놓아도 잘 어울리는 음만 골라 두었어요.',
    get start() { return soundOf(now(), 'tune', S.kept()).values; },
    whyAsk: '귀에 남는 가락은 어떻게 지을까요?', why: '많은 노래가 짧은 가락을 되풀이하다가 조금씩 바꿔요. 되풀이하면 귀에 익고, 바뀌는 곳에서는 새로운 느낌이 나요.',
    board: () => (pad = S.pad({
      cls: 'tune', label: '가락 놓는 판. 가로는 시간, 세로는 음의 높이', names: ROWS, cols: COLS, bar: HALF, head: c => c % 2 ? '' : c % HALF ? String(c % HALF / 2 + 1) : c ? '둘째 마디' : '첫 마디', strong: c => c % 2 === 0,
      say: (r, c) => `${c < HALF ? '첫' : '둘째'} 마디 ${(c % HALF >> 1) + 1}박${c % 2 ? ' 반' : ''}, ${ROWS[r]}`, on: (r, c) => now().tune[c] === top - r, tap
    })).el,
    tick: at => { pad.mark(at ? at.col : -1); if (at && !did().heard && !did().solo && at.time > 1.8 && count(now()) >= 4) { did().heard = true; kit.sync(); } },      // 네 음을 놓고 들어 봤다
    deck: () => [words('')], lcd: tuneSaid,
    keys: () => [...S.ways('tune', '가락만 듣기').map((key, i) => i ? { ...key, off: () => count(now()) ? '' : '칸을 눌러 음을 먼저 놓아 보세요.' } : { ...key, need: () => count(now()) >= 4 && !did().heard && !key.on() }),
      { label: '되돌리기', icon: 'undo', soft: true, off: () => past().length ? '' : 'done', tap: () => { const was = past().pop(); S.edit(piece => { piece.tune = was; }, 0); pad.draw(); } },
      { label: '첫 마디 되풀이', icon: 'loop', off: () => first() ? '' : '첫 마디에 음을 먼저 놓아 보세요.', tap: () => write(tune => [...tune.slice(0, HALF), ...tune.slice(0, HALF)]) },
      { label: '보기 가락 넣기', icon: 'beat', tap: () => write(() => [...DEMO.tune]) },
      { label: '모두 지우기', icon: 'cross', soft: true, off: () => count(now()) ? '' : 'done', tap: () => write(tune => tune.fill(-1)) }],
    intro: () => {
      did().solo = ''; S.own(true);
      if (unpitched(soundOf(now(), 'tune', S.kept()).values)) kit.note('info', '가락을 맡긴 소리가 잡음이라 어느 음을 놓아도 높이가 같게 들려요. 앞 단계에서 다른 소리로 바꿀 수 있어요.');
    },
    way: home, made: () => count(now()) >= 4,
    todo: () => count(now()) < 4 ? `음 놓기 ${count(now())}/4` : !did().heard ? '음악과 함께 듣기' : same(now().tune, DEMO.tune) ? '한두 음 바꿔 보기' : '', glow: () => count(now()) < 4 || same(now().tune, DEMO.tune) ? [pad.el] : [], light: (view, snd) => ({ back: S.L.back('moon', snd, .3) })
  }, {
    wide: true, layout: 'ask', title: '나머지 소리는 어떻게 연주할까요?', guide: '내 가락을 틀어 놓고 연주 모양을 바꿔 보세요. 막대는 소리가 시작하는 때와 길이를 나타내요. 리듬에는 큰북이 함께 나와요.',
    board: forms, deck: () => [words('')], lcd: () => did().form ? '내 가락과 잘 어울리는 것을 골라 보세요' : '하나씩 바꿔 가며 들어 보세요',
    keys: () => S.ways('beat', '리듬만 듣기').slice(0, 1), intro: () => { did().solo = ''; S.own(false); }, way: home, todo: () => did().form ? '' : '연주 모양 바꿔 보기', glow: () => [kit.keys[0].n.closest('.ls').querySelector('.ls-forms')],
    whyAsk: '모양을 바꾸면 무엇이 달라질까요?', why: '음의 수와 자리만 바꿔도 느낌이 달라져요. 잘게 나누면 바쁘고, 길게 이으면 느긋하고, 엇박으로 놓으면 통통 튀어요.', light: (view, snd) => ({ back: S.L.back('moon', snd, .3) })
  }, {
    wide: true, layout: 'ask four', title: '언제 들어오고 언제 쉴까요?', guide: '두 마디씩 여덟 토막이에요. 시작할 짜임을 고른 다음, 칸을 눌러 소리를 넣거나 빼 보세요. 위의 숫자를 누르면 그 토막부터 들려요.',
    whyAsk: '소리를 빼면 왜 더 신날까요?', why: '소리가 잠깐 줄어들면, 다시 들어올 때 그 차이가 크게 느껴져요. 뮤직비디오 속 음악도 소리를 넣고 빼면서 달라지는 곳을 만들었어요.',
    board: () => (pad = S.pad({
      cls: 'plan', label: '짜임 판. 가로는 토막, 세로는 소리', names: ROLES.map(role => role.name), cols: PARTS, bar: PARTS, head: c => String(c + 1), jump: listen, jumpSay: c => `${c + 1}번째 토막부터 듣기`,
      say: (r, c) => `${ROLES[r].name}, ${c + 1}번째 토막`, on: (r, c) => !!now().plan?.[r][c], tap: put
    })).el,
    tick: at => { pad.mark(at?.plan ? at.n : -1); if (at?.plan && !did().song && (at.n > did().from || at.t > 1.8)) { did().song = true; kit.sync(); } },
    deck: () => [words('')], lcd: planSaid,
    keys: () => [...PLANS.map(({ name, plan }) => ({ label: name, choice: true, said: ', 지금 짜임', on: () => same(now().plan, plan), tap: () => lay(plan) })),
      S.toggle('처음부터 듣기', 'song', S.whole, { off: () => kit.refOn('song') ? '' : mute(), need: () => !mute() && !did().song && !kit.refOn('song'), tap: () => { if (kit.refOn('song')) sound.stop(); else listen(0); } })],
    intro: () => S.own(false), way: home, made: () => !!now().plan,
    todo: () => !now().plan ? '시작할 짜임 고르기' : !did().song ? '처음부터 듣기' : !did().shape && PLANS.some(one => same(now().plan, one.plan)) ? '한 칸 넣거나 빼 보기' : '',
    glow: () => did().song ? [pad.el] : null, light: (view, snd) => ({ back: S.L.back('moon', snd, .3) })
  }];
  return { color: 'moon', scenes, dials: {}, grips: {}, stock: () => [] };
};
