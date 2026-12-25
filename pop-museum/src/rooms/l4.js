/* 4차시. 손안의 노래 (2000~2020) */
import { h, mmss } from '../util.js';
import { store } from '../store.js';
import { choice, write } from '../quiz.js';
import { pads, ear, rank } from '../kit.js';
import { recs } from '../records.js';
import { LOOK } from '../eras.js';
import { endRoom } from './end.js';
import { LAYERS } from '../sound.js';
import { Reel, ride, same, ALL } from './l4-reel.js';
import { songGraph, bellTag, BELL } from './l4-graph.js';
import { bells, bellText } from './l4-bell.js';
import { weave, head30, moved, first, rowOf, rowText, nameOf, USUAL } from './l4-weave.js';
import { burst, ballot, printed, EMPTY, FILLED } from './l4-burst.js';
const BAND = { id: 'p08', from: 0, bars: 4 };
const CD = [4104, 3733, 2861, 1833, 1338, 1087, 848, 788], DIG = [450, 911, 1344, 1850, 2014, 2468, 3562, 4276], won = (x) => `${Math.round(x).toLocaleString('ko-KR')}억 원`;
const rowsText = (d) => (a) => a.map((i) => d.items[i].name).join(' → ');
/* 순서를 정한 뒤 카드마다 그 시대의 종이색을 입힌다 */
const line4 = (cx, d) => { const el = rank(cx, { ...d, after: (c, a, quiet) => { d.after?.(c, a, quiet); queueMicrotask(() => cx.stage.bench.querySelectorAll('.rank-c').forEach((e) => { const L = LOOK[d.items[e.dataset.i].pan[0]]; e.classList.add('l4-inked'); e.style.setProperty('--stock', L.stock); e.style.setProperty('--dark', L.dark); })); } }); return el; };

const Q710 = { id: '710', label: '710 지난 소리 순서', ask: '지난 시간의 세 소리입니다. 옛날 방식부터 순서대로 놓으세요.', items: [{ t: '가', pan: ['p87', 'ari'], name: '1987년' }, { t: '나', pan: ['p92', 'mix'], name: '1992년' }, { t: '다', pan: ['p80', 'mix'], name: '1980년' }], right: [2, 0, 1], back: '북소리부터 견주어 보세요. 짧은 토막을 잘라 되풀이하는 판, 똑같은 세기로 치는 판, 여리다가 뒤 네 마디에서 크게 들어오는 판이 있습니다. 끝까지 이어 듣고, 어느 방식을 먼저 배웠는지 떠올려 보세요.', why: '기계 북이 똑같은 세기로 치던 1980년, 조용히 시작해 뒤에서 부풀던 1987년, 잘라 붙인 소리가 되풀이되던 1992년입니다.' };
Q710.text = rowsText(Q710);
const Q701 = { id: '701', label: '701 2004년 매출을 나눈 소리로 말할 수 있는 것', ask: '세 소리의 크기를 견주어 보고 말할 수 있는 것은?', paper: '2004년에 번 돈이 많을수록 크게 들리게 만든 세 소리입니다. ‘가’는 벨소리와 통화연결음, ‘나’는 노래를 통째로 내려받거나 바로 듣기, ‘다’는 공짜로 오간 파일입니다. 크기를 견주어 보고 말할 수 있는 것은?', opts: ['디지털로 번 돈은 거의 노래를 통째로 듣는 데서 나왔다', '디지털로 번 돈은 거의 벨소리와 통화연결음이었다', '공짜로 오간 파일은 아주 적었다'], right: 1, back: '‘가’와 ‘나’를 번갈아 들으면 어느 쪽이 큰가요? ‘다’가 조용하다고 해서 파일이 적었다고 말할 수 있을까요?', why: '디지털로 번 2,014억 원 가운데 1,840억 원이 벨소리와 통화연결음이었습니다. 짧은 토막을 판 돈이 노래를 통째로 판 돈(173억 원)의 열 배가 넘었습니다. 공짜로 오간 파일은 많았는지 적었는지 이 자료로는 말할 수 없습니다.' };
const Q801 = { id: '801', label: '801 같은 말을 되풀이하는 노래', ask: '같은 말을 잇달아 되풀이하는 대목은 어느 노래에서 들리나요?', paper: '〈Tell Me〉(2007년)와 〈Two of Hearts〉(1986년)를 듣습니다. 같은 말을 잇달아 되풀이하는 대목은 어느 노래에서 들리나요?', opts: ['2007년 노래에서만', '1986년 노래에서만', '두 노래 모두에서', '어느 노래에서도 들리지 않는다'], fixed: 1, right: 2, back: '한 곡씩 다시 틀고, 같은 말을 잇달아 되풀이할 때마다 손가락을 꼽아 보세요. 꼽을 것이 없는 노래가 있나요?', why: '두 노래 모두입니다. 〈Tell Me〉는 1986년 노래 〈Two of Hearts〉의 대목을 데려와 다시 불렀습니다. 그러니 되풀이 후렴이 30초 미리듣기 때문에 처음 생겼다고 할 수는 없습니다. 미리듣기가 후렴을 앞으로 당겼는지는 지금도 의견이 갈립니다.' };
const Q901 = { id: '901', label: '901 터지기 바로 앞 한 박', ask: '‘가’에서 터지기 바로 앞 한 박에는 무슨 일이 있나요?', opts: ['모든 소리가 비었다', '북소리만 남았다', '모든 소리가 가장 커졌다'], right: 0, back: '터지는 순간 말고, 그 바로 앞에서 무엇이 들리는지 들어 보세요.', why: '한 박 동안 모든 소리가 비었습니다. 터진 뒤의 크기는 둘이 똑같지만, 조용하다가 들으면 더 크게 느끼기 쉽습니다. 2010년대 초 세계의 춤 음악에는 이렇게 쌓고 비우고 터뜨리는 방식이 널리 퍼졌고, 터지는 순간을 ‘드롭’이라고 불렀습니다.' };

/* 맞히기 전에는 포스터를 다 찍힌 채로 세워 두고(빈 박이 눈에 먼저 보이지 않게), 맞힌 뒤에는 지금 울리는 소리에 맞춰 움직인다 */
const still = (cx, qid, id, list) => { const all = Object.fromEntries(LAYERS.map((k) => [k, { id, tag: 'ari', key: k }])), now = () => { const q = store.q(qid); return q?.ok || q?.end ? list.find((r) => r.playing) : null; }, D = { get playing() { return !!now(); }, get on() { return now()?.on || ALL; }, get slot() { return now()?.slot || all; }, get step() { return now()?.step || 0; }, listen: (f) => { const un = list.map((r) => r.listen(f)); return () => un.forEach((x) => x()); } }, un = ride(cx, D), was = cx.bye; cx.bye = () => { was?.(); un(); }; };
/* 세 시대를 두 마디씩 이어 붙인 소리: 멜로디는 이어지고 연주자만 바뀐다 */
const chain = (ids) => new Reel(() => { const tag = same(ids); return ids.map((id, i) => ({ id, tag, from: i * 2, bars: 2 })); });
const E4 = [
  { id: 'e41', label: '4차시 귀로 가리기 1', ask: '아리랑이 아닌 노래를 세 시대의 방식으로 연주했습니다. 옛날 방식부터 순서대로 놓으세요.', make: line4, look: 'p13', items: [{ t: '가', pan: ['p36', 'nmix'], name: '1936년' }, { t: '나', pan: ['p13', 'nmix'], name: '2013년' }, { t: '다', pan: ['p80', 'nmix'], name: '1980년' }], right: [0, 2, 1], why: '‘가’는 줄을 뜯는 저음이 네 박을 걸어갑니다. ‘다’는 기계 북이 똑같은 세기로 칩니다. ‘나’는 북이 칠 때마다 반주가 푹 꺼졌다 부풀어 오릅니다.', tip: '빠르기를 모두 같게 맞췄습니다. 무엇을 듣고 순서를 정했는지 짝에게 먼저 말하게 하세요.' },
  { id: 'e42', label: '4차시 귀로 가리기 2', ask: '세 시대를 이어 붙였습니다. 옛날에서 요즘 순서로 이어진 것은?', opts: ['가', '나', '다'], fixed: 1, right: 2, look: 'p92', clips: [{ t: '가', old: chain(['p55', 'p92', 'p30']), name: '1955 → 1992 → 1930' }, { t: '나', old: chain(['p92', 'p30', 'p55']), name: '1992 → 1930 → 1955' }, { t: '다', old: chain(['p30', 'p55', 'p92']), name: '1930 → 1955 → 1992' }], why: '‘다’는 쿵짝거리는 1930년 방식, 박과 박 사이를 두드리는 1955년 방식, 잘라 붙인 북소리의 1992년 방식으로 이어집니다. 멜로디는 끊기지 않고 연주자만 바뀌었습니다.' },
  { id: 'e43', label: '4차시 귀로 가리기 3', ask: '저음 연주자만 남겼습니다. 가장 나중 시대의 저음은?', opts: ['가', '나', '다'], fixed: 1, right: 0, look: 'p08', clips: [{ t: '가', pan: ['p08', 'nmix'], on: ['bass'], name: '2008년' }, { t: '나', pan: ['p36', 'nmix'], on: ['bass'], name: '1936년' }, { t: '다', pan: ['p55', 'nmix'], on: ['bass'], name: '1955년' }], why: '‘가’는 전자음입니다. 박마다 푹 꺼졌다가 박과 박 사이에서 부풀어 오릅니다. ‘나’와 ‘다’는 손가락으로 굵은 줄을 뜯는 소리입니다.', tip: '태블릿 스피커로는 저음이 약합니다. 이어폰을 쓰거나 칠판 소리로 들려주세요.' },
  { id: 'e44', label: '4차시 귀로 가리기 4', ask: '재생 기계를 일부러 섞었습니다. 연주한 방식이 오래된 순서로 놓으세요.', make: line4, look: 'p08', items: [{ t: '가', pan: ['p08', 'nmix'], machine: 'sp', name: '2008년, 유성기로' }, { t: '나', pan: ['p55', 'nmix'], machine: 'tape', name: '1955년, 카세트로' }, { t: '다', pan: ['p92', 'nmix'], name: '1992년, 오늘의 스피커로' }], right: [1, 2, 0], why: '지직거리는 ‘가’가 가장 요즘 방식입니다. 유성기는 소리를 낡게 만들 뿐, 전자음과 네 박 북을 옛날 연주로 바꾸지는 못합니다.', tip: '정한 뒤에 1차시의 ‘기계에 속지 않기’와 견주어 보게 하세요.' },
];
E4.filter((q) => q.items).forEach((q) => { q.text = rowsText(q); });

export const L4 = [
  {
    id: 'back4', lesson: 4, title: '지난 소리', when: '지난 소리', pan: null, look: null, qs: [Q710],
    scenes: [{ pan: null, wide: 1, kind: 'blind l4-wide', ask: Q710.ask, tip: '점수가 없습니다. 무엇을 듣고 순서를 정했는지 한 사람에게만 물어보고 넘어가세요.', build: (cx) => line4(cx, { ...Q710, ask: null }) }],
  },
  {
    id: 'y2004', lesson: 4, year: 2004, when: '2004년', title: '그래프에 없는 것', pan: null, look: 'y2004', qs: [Q701],
    says: [{ id: 'draw2004', label: '음반 매출 짐작 선(2001~2007년)', get: () => { const v = store.pick('draw2004')?.v; return v?.slice(1).some((x) => x != null) ? v.slice(1).map((x, i) => `${2001 + i}년 ${x == null ? '안 그음' : won(x)}`).join(', ') : ''; } }, { id: 'bell2004', label: '몇 음이면 아나', get: () => bellText('bell2004') }],
    scenes: [
      { pan: null, wide: 1, kind: 'l4-wide', ask: '2000년에 음반은 4,104억 원어치 팔렸습니다. 그 뒤 일곱 해는?', sub: '짐작한 선을 먼저 그으세요. 한 해가 한 마디이고, 많이 팔린 해일수록 노래가 크게 들립니다.', tip: '긋기 전에 “왜 그렇게 그었나?”를 두 명에게 물어보세요. ‘공짜로 오간 파일’을 켰을 때 아무 일도 없는 순간에 잠깐 멈추면 좋습니다.', build: (cx) => [songGraph(cx, { id: 'draw2004', y0: 2000, given: 1, max: 4500, cd: CD, dig: DIG, ticks: [0, 1000, 2000, 3000, 4000], say: { end: (mine) => `음반으로 번 돈은 일곱 해 만에 5분의 1 아래로 줄었습니다. 내가 그은 2007년은 ${won(mine)}, 실제는 788억 원입니다. ‘디지털’도 켜 보세요.`, dig: '디지털로 번 돈은 2003년에 음반과 거의 같아졌고, 2004년부터 크게 벌어졌습니다. ‘공짜로 오간 파일’도 켜 보세요.', free: '켜도 선이 생기지 않고 소리도 늘지 않습니다. 매출은 번 돈만 셉니다. 돈을 내지 않고 오간 파일이 얼마나 많았는지는 이 그래프에 없습니다.' } }), h('p.credit', {}, '음반: 한국콘텐츠진흥원 『2011 음악산업백서』. 디지털: 문화체육관광부(2008년), 2000년 값은 『2005 음악산업백서』.')] },
      { pan: null, bare: 1, ask: '몇 음이면 무슨 노래인지 알까요?', sub: '2000년대 휴대전화가 울립니다. 멜로디만 남겨 전자음 한 줄로 새로 만든 벨소리입니다.', tip: '학생마다 울리는 노래가 다릅니다. 옆 사람 답을 말하지 않게 하고, 끝난 뒤 몇 음이었는지 손가락으로 들어 보게 하세요.', wall: (cx) => (cx.bell = bells(cx, { id: 'bell2004' })).left, build: (cx) => cx.bell.right },
      { pan: null, bare: 1, kind: 'blind', look: null, ask: '2004년, 디지털로 번 돈은 2,014억 원입니다.', sub: '번 돈이 많을수록 크게 들리게 만들었습니다. ‘다’에서 소리가 나지 않는 것은 고장이 아닙니다.', tip: '‘다’를 틀었을 때 “없는 걸까, 모르는 걸까?”를 물어보세요.', wall: (cx) => (cx.pads = pads(cx, [{ t: '가', s: '벨소리와 통화연결음(전화를 걸면 들리는 노래)', name: '벨소리와 통화연결음 1,840억 원', old: new Reel(() => [{ ...BAND, tag: bellTag(), on: ['mel'], key: { mel: 'mel_bell' }, gain: BELL }]) }, { t: '나', s: '노래를 통째로 내려받거나 바로 듣기', name: '내려받기와 바로 듣기 173억 원', old: new Reel(() => [{ ...BAND, tag: bellTag(), gain: 173 / 1840 }]) }, { t: '다', s: '공짜로 오간 파일', name: '공짜로 오간 파일은 기록 없음', old: new Reel(() => [{ ...BAND, tag: bellTag(), on: [], bars: 2 }]) }])), build: (cx) => choice(cx, { ...Q701, after: () => cx.pads.name() }) },
    ],
  },
  {
    id: 'y2008', lesson: 4, year: 2008, when: '2008년', title: '3분 판과 30초 창', pan: null, look: 'p08', qs: [Q801],
    says: [{ id: 'side3', label: '3분 판에 담은 순서', get: () => rowText(rowOf('side3')) }, { id: 'win30', label: '30초 창에 짠 순서', get: () => rowText(rowOf('win30')) }],
    scenes: [
      { pan: null, nounder: 1, kind: 'l4-low', ask: '노래 한 곡을 3분에 담아 보세요.', sub: '유성기로 듣던 옛 음반에는 한 면에 보통 3분쯤 담겼습니다. 토막을 눌러 차례로 놓으면, 놓은 순서 그대로 이어서 울립니다.', tip: '끝까지 다 듣지 않아도 됩니다. 놓은 토막을 누르면 그 자리부터 들려서 이음매만 골라 들을 수 있습니다. 시간이 모자라면 이 화면은 건너뛰세요. 다음 화면은 보통 순서와 견줍니다.', build: (cx) => weave(cx, { id: 'side3', cap: 12, need: 8, marks: [[0, '0'], [4, '1분'], [8, '2분'], [12, '3분']], full: (row) => { const t = first(row).hook; return t === undefined ? '이 판에는 후렴이 없습니다. 후렴 없이도 기억에 남는지 들어 보세요.' : t < 5 ? '이 판은 후렴부터 시작합니다.' : `이 판의 후렴은 ${mmss(t)}에 처음 나옵니다.`; } }) },
      { pan: null, nounder: 1, kind: 'l4-low', ask: '이번에는 30초만 들려줄 수 있습니다.', sub: '2000년대 음원 사이트에서는 노래를 사기 전에 30초쯤 미리 들었습니다. 네 칸에 다시 짜 보세요.', tip: '“무엇을 버렸나, 무엇을 앞으로 옮겼나”를 짝과 견주게 하세요. 끝까지 들으면(30초) 버린 것과 옮긴 것이 글로 나옵니다.', build: (cx) => { const H = head30(cx, 'side3'); return weave(cx, { id: 'win30', cap: 4, need: 4, half: 1, before: H.el, hush: H.stop, marks: [[0, '0'], [2, '15초'], [4, '30초']], full: (row) => { const m = moved(H.row, row); return [m.drop.length ? `버린 것: ${m.drop.map(nameOf).join(', ')}.` : '버린 토막이 없습니다.', m.up.length ? `앞으로 온 것: ${m.up.map((x) => `${nameOf(x.k)}(${mmss(x.a)} → ${mmss(x.b)})`).join(', ')}.` : '앞으로 온 토막은 없습니다.'].join(' '); } }); } },
      { ask: '두 노래의 후렴을 견주어 보세요.', sub: '2007년 노래와 1986년 노래를 차례로 틀어 보세요.', films: recs('tellme', 'two'), filmAll: 1, tip: '두 노래의 후렴만 번갈아 틀어 주면 충분합니다. 영상이 막히면 영상 아래 링크를 칠판에서 열어 함께 들으세요. 미리듣기 때문에 노래가 바뀌었다는 설명은 의견이 갈리므로 단정하지 마세요.', build: (cx) => { return choice(cx, Q801); } },
    ],
  },
  {
    id: 'y2013', lesson: 4, year: 2013, when: '2013년', title: '쌓았다 터뜨리기', pan: null, look: 'p13', qs: [Q901],
    says: [{ id: 'hold13', label: '더 크게 느껴진 쪽(느낌)', get: () => ['오래 쌓은 쪽', '짧게 쌓은 쪽', '둘이 같았다'][store.pick('hold13')] || '' }, { id: 'count13', label: '무엇을 세어야 1위인가' }],
    scenes: [
      { pan: null, both: 0, plain: 1, ask: '누르고 있으면 쌓이고, 떼면 터집니다.', sub: '공연장의 춤 음악을 직접 터뜨려 보세요. 한 번은 짧게, 한 번은 끝까지 길게 누릅니다.', tip: '칠판에서는 한 학생이 누르고 반 전체가 언제 뗄지 손짓으로 정하게 하면 좋습니다. 빈 한 박은 아직 말하지 마세요. 다음 화면의 물음입니다.', wall: (cx) => (cx.bst = burst(cx, { id: 'hold13', ask: '터진 뒤, 어느 쪽이 더 크게 느껴졌나요?', opts: ['오래 쌓은 쪽', '짧게 쌓은 쪽', '둘이 같았다'], why: '기계로 재면 터진 뒤의 크기는 언제나 똑같습니다. 다르게 느꼈다면 까닭은 터지기 전에 있습니다.' })).left, build: (cx) => cx.bst.right },
      { pan: null, plain: 1, ask: '딱 한 박만 다른 두 소리입니다.', sub: '터진 뒤의 소리는 크기까지 똑같습니다. 다른 곳은 터지기 바로 앞뿐입니다.', tip: '맞힌 뒤 나오는 ‘몸으로’가 이 차시의 화면을 내려놓는 1분입니다. 칠판에서 ‘가’를 되풀이해 틀어 주세요.', wall: (cx) => { const R = [new Reel(EMPTY), new Reel(FILLED)], el = pads(cx, [{ t: '가', s: '', old: R[0], name: '한 박이 빈 소리' }, { t: '나', s: '', old: R[1], name: '끝까지 찬 소리' }]); still(cx, '901', 'p13', R); return (cx.pads = el); }, build: (cx) => { const more = h('div.l4-after', { hidden: true }); return [choice(cx, { ...Q901, after: () => { cx.named = 1; cx.stage.dress('p13'); more.hidden = false; more.replaceChildren(printed(), h('p.move', {}, h('b', {}, '몸으로'), ' 일어서서 ‘가’에 맞춰 제자리에서 걷다가, 빈 한 박에 모두 멈추고, 터질 때 함께 뛰세요.')); cx.pads.name(); } }), more]; } },
      { pan: null, bare: 1, ask: '무엇을 세어야 1위일까요?', sub: '두 노래의 점수는 지어낸 것입니다. 세는 것을 켜고 끄며 1위가 언제 바뀌는지 찾아보세요.', tip: '“어떤 규칙이 공평한가?”를 물어보세요. 정답은 없습니다. 유튜브 집계는 2026년 12월 현재 바뀌는 중입니다.', wall: (cx) => (cx.bal = ballot(cx, { on: [0, 1], items: [{ t: '판매', s: '돈을 내고 산 수' }, { t: '라디오', s: '방송에서 튼 수' }, { t: '유튜브', s: '영상을 본 수' }], songs: [{ t: '〈가〉', pan: ['p13', 'new'], n: [40, 10, 45] }, { t: '〈나〉', pan: ['p13', 'ari'], n: [30, 35, 15] }], turned: () => { cx.flip = 1; cx.fact && (cx.fact.hidden = false); } })), build: (cx) => [cx.fact = h('p.then.l4-told', { hidden: !cx.flip && store.say('count13').length < 5 }, '2012년 〈강남스타일〉은 미국의 노래 순위인 빌보드에서 7주 동안 2위였습니다. 판매는 앞섰지만 라디오에서 뒤졌고, 유튜브는 아직 세지 않던 때였습니다. 2013년부터 세던 유튜브는 2026년 초에 빠졌고, 2027년 1월에 다시 들어갈 예정입니다(2026년 12월 현재).'), write(cx, { id: 'count13', ask: '많이 산 노래, 많이 튼 노래, 많이 본 노래 가운데 무엇이 1위여야 할까요?', hint: '예: 나는 … 을 세어야 한다고 생각한다. 왜냐하면 …', rows: 3 })] },
    ],
  },
  { id: 'ear4', lesson: 4, when: '귀로 가리기', title: '줄 세우기', pan: null, look: null, qs: E4.map((q, i) => ({ ...q, once: 1, room: 'ear4', at: i })), scenes: E4.map((q, i) => { const s = ear(q, i + 1, E4.length), R = q.clips?.map((c) => c.old).filter(Boolean); return q.items ? { ...s, wide: 1, kind: 'blind l4-wide' } : R.length ? { ...s, wall: (cx) => { const el = s.wall(cx); still(cx, q.id, q.look, R); return el; } } : s; }) },
  endRoom(4, { hint: '예: 벨소리 세 음. 소리가 나빠도 무슨 노래인지 바로 알았다. 멜로디가 힘이 세다는 것을 알았다.' }),
];
