/* 2차시 〈전기가 들어오다〉: 춤추는 판 / 노래가 쉬는 동안 / 막힌 노래 */
import { h } from '../util.js';
import { pads, ear, rank, Old } from '../kit.js';
import { choice, write } from '../quiz.js';
import { recs, LOC } from '../records.js';
import { endRoom } from './end.js';
import { NOTES, noteWall, notes } from './l2-notes.js';
import { duet } from './l2-duet.js';
import { SAYS, deskWall, hearDesk, wordDesk, found } from './l2-desk.js';
import { gapWall, gap, listWall } from './l2-gap.js';
const NAME4 = ['리듬', '저음', '반주', '멜로디'], RB = ['drum', 'bass'];
const Q210 = { id: '210', label: '210 지난 소리를 오래된 순서로', ask: '‘가’, ‘나’, ‘다’를 듣고 오래된 소리부터 순서대로 적으세요.', ends: ['오래된 소리', '나중 소리'], items: [{ t: '가' }, { t: '나' }, { t: '다' }], right: [1, 2, 0], name: (i) => ['1936년 판', '1896년 녹음', '1930년 판'][i], back: '지직거리는 소리는 셋 다 기계의 소리입니다. 목소리뿐인지 악기가 있는지 먼저 가리고, 악기가 있으면 저음이 한 마디에 두 번 울리는지 네 번 걷는지 들어 보세요.', why: '1896년에는 노래하는 사람뿐이었고 멜로디도 지금과 달랐습니다. 1930년 판에는 쿵짝 하는 반주가 붙고, 1936년 판에서는 저음이 네 박을 걷습니다. 1896년 것만 그때 녹음이고, 두 판은 그 시대 방식으로 새로 만든 소리입니다. 오늘은 그다음 소리를 듣습니다.' };
/* 1896년 것은 진짜 녹음이라 지직거린다. 음질로 가려지지 않게 나머지 둘도 유성기로 튼다 */
const pack210 = () => [{ t: '가', pan: ['p36', 'mix'], machine: 'sp', name: '1936년 판, 유성기로' }, { t: '나', old: new Old({ src: LOC, from: 0, to: 25 }), name: '1896년 녹음' }, { t: '다', pan: ['p30', 'mix'], machine: 'sp', name: '1930년 판, 유성기로' }];
const Q302 = { id: '302', label: '302 1955년 판의 저음이 울리는 때', ask: '네 박을 밟을 때, ‘나’의 저음은 주로 언제 울리나요?', opts: ['발과 함께, 네 박을 모두', '발과 발 사이에서', '발과 함께, 1박과 3박에만'], fixed: 1, right: 1, back: '‘나’를 다시 틀고, 발은 네 박을 밟으면서 저음이 울릴 때마다 손가락으로 무릎을 두드려 보세요. 손과 발이 함께 내려가나요?', why: '발이 바닥에 닿은 다음에 저음이 울립니다. 1936년 판의 저음은 발과 함께 걸었는데, 1955년 판의 저음은 박과 박 사이로 비켜섰습니다. 1950년대에 유행한 맘보의 저음이 이렇게 움직입니다.', print: ['bass'] };
const Q303 = { id: '303', label: '303 〈Fever〉에서 노래하는 동안의 반주', ask: '〈Fever〉에서 30초쯤 노래가 시작된 뒤, 목소리 곁에서 계속 이어지는 소리는 무엇인가요?', opts: ['저음과 색소폰 멜로디', '저음과 손가락 튕기는 소리', '저음과 큰 악단'], right: 1, back: '노래 바로 앞과 노래가 시작된 뒤를 견주어 보세요. 목소리가 나오면 어떤 소리가 물러나나요?', why: '노래가 나오자 색소폰이 물러나고, 줄을 뜯는 저음과 손가락 튕기는 소리가 남습니다. 관악기는 구절 사이에 잠깐 끼어들 뿐입니다. 소리를 덜어 내서 한 사람의 목소리를 앞에 세웠습니다.' };
const Q401 = { id: '401', label: '401 〈비속의 여인〉에서 노래가 멈춘 뒤 기타가 하는 일', ask: '〈비속의 여인〉에서 노래가 멈춘 뒤 전기 기타는 어떻게 하나요?', opts: ['한 번 나서서 길게 이어 간다', '노래 한 줄이 끝날 때마다 짧게 대답한다', '앞에 나서지 않고 반주만 한다'], right: 0, back: '목소리가 멈춘 때부터 돌아올 때까지 기타만 따라가 보세요. 금방 물러나나요, 계속 이어 가나요?', why: '목소리가 멈추자 전기 기타가 나서서 30초쯤 이끌어 갑니다. 다섯 해 전 〈Fever〉에서는 노래가 나오기 전에 색소폰이 나섰습니다. 애드훠는 외국 노래를 따라 하는 데 그치지 않고 직접 만든 우리말 노래를 연주했습니다.' };
const Q403 = { id: '403', label: '403 〈미인〉에서 노래할 때와 쉴 때 기타가 하는 일', ask: '〈미인〉의 기타는 노래할 때와 노래가 쉴 때 무엇을 하나요?', opts: ['노래할 때는 멜로디, 쉴 때는 같은 음만', '노래할 때는 같은 음만, 쉴 때는 멜로디', '노래할 때도 쉴 때도 멜로디'], right: 1, back: '목소리가 있을 때 한 번, 없을 때 한 번, 기타 음의 높낮이를 손으로 따라 그려 보세요. 손이 오르내리는 때는 언제인가요?', why: '목소리가 쉬면 기타가 멜로디로 대답하고, 목소리가 돌아오면 한 음만 되풀이하며 물러섭니다. 1964년의 기타는 가운데에서 한 번 길게 나섰는데, 10년 뒤의 기타는 노래와 말을 주고받습니다.' };
const E2 = [
  { id: 'e21', label: '2차시 귀로 가리기 1', ask: '처음 듣는 노래를 1955년 판의 방식으로 연주했습니다. 그런데 한 사람만 1992년 사람입니다. 누구일까요?', opts: NAME4, fixed: 1, right: 0, look: 'p55', keys: { drum: ['p92', 'nmix'] }, clips: [{ t: '듣기', pan: ['p55', 'nmix', { drum: ['p92', 'nmix'] }], name: '리듬만 1992년' }], why: '리듬입니다. 나무 막대와 쇠 종이 사라지고, 기계가 치는 북이 들어왔습니다. 저음은 여전히 박과 박 사이에서 울립니다.' },
  { id: 'e22', label: '2차시 귀로 가리기 2', ask: '‘가’는 네 사람 모두 1936년 사람입니다. ‘나’에서는 한 사람이 바뀌었습니다. 누구일까요?', opts: NAME4, fixed: 1, right: 2, look: 'p36', keys: { chord: ['p30', 'nmix'] }, clips: [{ t: '가', pan: ['p36', 'nmix'], name: '1936년 판' }, { t: '나', pan: ['p36', 'nmix', { chord: ['p30', 'nmix'] }], name: '반주만 1930년' }], why: '반주입니다. ‘나’에서는 2박과 4박에 ‘짝’ 하고 끊어 치는 소리가 들립니다. 1930년 유행가의 반주입니다. 저음은 두 판에서 똑같이 네 박을 걷습니다.' },
  { id: 'e23', label: '2차시 귀로 가리기 3', ask: '셋 가운데 다른 시대 사람이 끼어들지 않은 1955년 판은?', opts: ['가', '나', '다'], fixed: 1, right: 0, look: 'p55', clips: [{ t: '가', pan: ['p55', 'nmix'], name: '모두 1955년' }, { t: '나', pan: ['p55', 'nmix', { bass: ['p92', 'nmix'] }], name: '저음만 1992년' }, { t: '다', pan: ['p55', 'nmix', { drum: ['p80', 'nmix'] }], name: '리듬만 1980년' }], why: '‘가’입니다. ‘나’의 저음은 기계로 만든 1992년의 소리이고, ‘다’의 리듬은 1980년의 전자 북입니다.' },
  { id: 'e24', label: '2차시 귀로 가리기 4', ask: '1955년 판에 저음 한 사람만 다른 시대에서 왔습니다. 어느 판의 저음일까요?', opts: ['1930년 판', '1936년 판', '1992년 판'], fixed: 1, right: 1, look: 'p55', keys: { bass: ['p36', 'nmix'] }, clips: [{ t: '듣기', pan: ['p55', 'nmix', { bass: ['p36', 'nmix'] }], name: '저음만 1936년' }], why: '저음이 네 박을 하나도 거르지 않고 걷습니다. 1936년 판의 걷는 저음입니다. 1930년의 저음은 1박과 3박에만 울립니다.' },
];
export const L2 = [
  { id: 'back2', lesson: 2, title: '지난 소리', when: '지난 소리', pan: null, look: null, qs: [Q210], scenes: [{ pan: null, wide: 1, kind: 'l2-one', ask: '지난 시간의 소리입니다. 오래된 것부터 순서대로 놓으세요.', tip: '점수가 없습니다. 순서보다 무엇을 듣고 그렇게 놓았는지 한 사람에게 물어보세요.', build: (cx) => rank(cx, { ...Q210, ask: '', items: pack210() }) /* 화면에는 큰 제목이 있으니 물음 글은 종이에만 */ }] },
  {
    id: 'y1955', lesson: 2, year: 1955, when: '1955년', title: '춤추는 판', pan: 'p55', look: 'p55', qs: [...NOTES, Q302, Q303],
    scenes: [
      { pan: null, kind: 'blind l2-note', ask: '손님의 쪽지에 맞는 판을 골라 틀어 주세요.', sub: '짝과 함께, 한 사람은 쪽지대로 몸을 움직이고 한 사람은 악단장이 되어 판을 틉니다. 쪽지는 지어낸 것이고, 판은 그 시대 방식으로 새로 만들었습니다.', tip: '쪽지를 소리 내어 읽게 하고, 고른 까닭을 ‘저음이’, ‘리듬이’로 시작하는 말로 하게 해 주세요.', wall: noteWall, build: notes },
      { pan: ['p55', 'mix'], bare: 1, both: 1, kind: 'l2-step', on: RB, veil: ['bass'], veilq: ['302'], ask: '발로 네 박을 밟으면서 저음을 들어 보세요.', sub: '리듬과 저음만 남겼습니다. ‘가’와 ‘나’는 저음 한 사람만 다릅니다.', body: '일어서서 하나, 둘, 셋, 넷을 고르게 밟습니다.', tip: '‘나’에서도 발을 멈추지 말고, 저음이 울릴 때마다 손뼉을 치게 해 보세요.', wall: (cx) => pads(cx, [{ t: '가', pan: ['p55', 'mix', { bass: ['p36', 'mix'] }], on: RB, name: '1936년 저음' }, { t: '나', pan: ['p55', 'mix'], on: RB, name: '1955년 저음' }]), build: (cx) => choice(cx, { ...Q302, after: () => { const P = cx.stage.poster; cx.stage.own.firstChild.name(); P.el.hidden = false; cx.stage.el.classList.add('shown'); requestAnimationFrame(() => P.fit(true)); } }) },
      { pan: null, films: recs(['fever', { start: 0, end: 46 }]), ask: '노래가 시작된 뒤의 소리를 들어 보세요.', sub: '1959년 미국 텔레비전에 나온 김시스터즈입니다. 〈목포의 눈물〉을 부른 이난영의 두 딸과 조카입니다.', tip: '화면을 보지 않고 한 번 더 들려주면 노래 곁에 남은 소리를 찾기 쉽습니다.', build: (cx) => { return choice(cx, Q303); } },
    ],
  },
  {
    id: 'y1974', lesson: 2, year: 1974, when: '1974년', title: '노래가 쉬는 동안', pan: null, look: 'y1974', qs: [Q401, Q403],
    scenes: [
      { pan: null, films: recs(['add4', { start: 58, end: 99 }]), ask: '노래가 멈춘 뒤를 들어 보세요.', sub: '1964년, 신중현이 이끈 밴드 애드훠의 〈비속의 여인〉입니다.', tip: '목소리가 멈추는 순간 손을 들게 한 뒤, 기타가 언제 물러나는지 손을 내려 보게 하세요.', build: (cx) => { return choice(cx, Q401); } },
      { pan: null, films: recs('miin'), ask: '이번에는 기타만 따라가며 들어 보세요.', sub: '10년 뒤인 1974년, 신중현과 엽전들의 〈미인〉입니다. 목소리가 나올 때와 쉴 때를 나누어 들어 보세요.', tip: '반을 둘로 나누어 한쪽은 목소리가 나올 때, 한쪽은 기타가 나설 때 손을 들게 하면 주고받는 모양이 보입니다.', build: (cx) => { const box = h('div'); return [choice(cx, { ...Q403, after: (c, q, quiet) => { box.replaceChildren(duet(cx)); if (!quiet) requestAnimationFrame(() => box.scrollIntoView({ block: 'nearest' })); } }), box]; } },
    ],
  },
  {
    id: 'y1975', lesson: 2, year: 1975, when: '1975년', title: '막힌 노래', pan: null, look: 'y1975', says: [...SAYS, { id: 'law', label: '심의실 5 이유와 소리를 견준 생각' }],
    scenes: [
      { pan: null, bare: 1, kind: 'tv l2-desk', ask: '정부는 어디를 문제 삼았을까요? 들으면서 줄을 그어 보세요.', sub: '1975년, 정부는 이미 나온 노래를 다시 심사해 이 두 노래를 막았습니다. 짝과 한 곡씩 맡아 들으세요. 띠를 누르면 그 자리부터 들립니다.', tip: '두 곡을 끝까지 들으면 5분 반이 걸립니다. 짝과 한 곡씩 맡거나 띠를 눌러 건너뛰며 듣게 하세요. 아직 이유는 알려 주지 말고, 줄을 긋지 못한 학생에게도 왜 못 그었는지 물어보세요.', wall: deskWall, build: hearDesk },
      { pan: null, bare: 1, kind: 'tv l2-desk', ask: '금지 목록에 적힌 이유를 짐작하고, 소리에서 찾아보세요.', sub: '목록에는 곡마다 이유가 한마디씩 적혀 있습니다. 두 노래에 적힌 말은 ‘저속’(품위가 낮다)과 ‘방송 부적’(방송에 알맞지 않다)입니다.', tip: '짐작을 손들어 세어 보세요. 갈리면 왜 갈리는지 묻고, ‘어른들이 틀렸다’로 서둘러 맺지 마세요. 어디에 줄을 그었는지, 왜 못 찾았는지를 서로 듣게 하면 됩니다.', wall: deskWall, build: wordDesk },
      { pan: null, bare: 1, kind: 'tv l2-desk', ask: '〈미인〉이 막혀 있던 시간을 들어 보세요.', sub: '노래가 한가운데에서 끊깁니다. 한 해를 1초로 줄였습니다.', tip: '소리가 끊긴 동안 말로 채우지 말고 함께 기다려 주세요.', wall: gapWall, build: gap },
      { pan: null, bare: 1, kind: 'l2-list', ask: '적힌 이유와 내 귀로 들은 소리를 견주어 써 보세요.', sub: '한 줄이 막힌 노래 한 곡이고, 1975년 6월부터 9월까지 220여 곡입니다. 많은 노래가 1987년에 풀렸고, 북으로 간 작가의 노래는 1988년에야 풀렸습니다.', tip: '그해 12월에 가수들이 붙잡힌 일은 이 목록과 다른 조치입니다. 둘이 같은 청년 문화를 겨누었다는 말은 연구자의 해석이니 사실과 나누어 말해 주세요.', wall: listWall, build: (cx) => [found() ? h('p.then', {}, `내가 찾은 곳: ${found()}`) : null, write(cx, { id: 'law', ask: '목록에 적힌 한마디와 내 귀로 들은 소리는 맞았나요?', hint: '예: 〈왜 불러〉에서 방송에 알맞지 않은 곳을 찾으려고 두 번 들었는데 …', rows: 3 })].filter(Boolean) },
    ],
  },
  { id: 'ear2', lesson: 2, title: '잘못 들어온 연주자', when: '귀로 가리기', pan: null, look: null, qs: E2.map((q, i) => ({ ...q, once: true, room: 'ear2', at: i })), scenes: E2.map((q, i) => ear(q, i + 1, E2.length)) },
  endRoom(2, { hint: '예: 〈미인〉의 기타. 반주는 뒤에만 있는 줄 알았는데 노래에 대답하고 있었다.' }),
];
