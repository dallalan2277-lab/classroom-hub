/* 1차시. 소리를 담다 (1896~1936) */
import { h } from '../util.js';
import { LAYERS } from '../sound.js';
import { store } from '../store.js';
import { choice, cells, vote, write } from '../quiz.js';
import { pads, ear, Old } from '../kit.js';
import { walkRule } from '../walk.js';
import { STOPS } from '../eras.js';
import { endRoom } from './end.js';
import { recs, LOC, CREDIT } from '../records.js';
const WHO = ['리듬 연주자', '저음 연주자', '반주 연주자', '노래하는 사람'], NAME4 = ['리듬', '저음', '반주', '멜로디'];
/* 미국 의회도서관이 공개한 1896년 녹음을 그 자리에서 바로 튼다(저장소에 넣지 않는다) */
export const FORCES = ['노래를 담고 트는 기계', '노래를 파는 사람', '막거나 순위를 매기는 사람', '듣고 부르는 사람'];

const Q101 = { id: '101', label: '101 1896년 녹음에서 들리는 사람', ask: '이 녹음에서 들리는 사람을 모두 고르세요.', paper: '원통에 담긴 1896년 아리랑에서 들리는 사람을 모두 고르세요.', n: 4, words: 1, name: (i) => WHO[i], right: [3], back: '지직거리는 소리는 녹음한 기계의 소리입니다. 그 뒤에 악기가 있는지 다시 들어 보세요.', why: '노래하는 사람뿐입니다. 이날 노래를 남긴 세 사람 가운데 안정식과 이희철이 연구자의 집에서 나팔에 대고 불렀고, 밀랍 원통이 그 소리를 새겼습니다. 악기는 없었습니다.' };
const Q102 = { id: '102', label: '102 두 아리랑의 다른 점', ask: '두 아리랑을 따라 흥얼거려 보세요. 무엇이 다른가요?', paper: '1896년에 녹음된 아리랑과 우리가 아는 아리랑은 무엇이 다른가요?', opts: ['멜로디가 다르다', '멜로디는 같고 빠르기만 다르다', '멜로디는 같고 높이만 다르다'], right: 0, back: '‘나’를 흥얼거릴 수 있을 때까지 듣고, 그대로 ‘가’에 맞춰 불러 보세요. 끝까지 맞아떨어지나요?', why: '닮은 데도 있지만 멜로디가 다릅니다. 노랫말도 다릅니다. 우리가 아는 아리랑은 30년 뒤, 1926년 영화 〈아리랑〉에서 퍼졌습니다. 그때는 그것이 새 노래였습니다.' };
const Q201 = { id: '201', label: '201 네 박 판의 저음 자리', ask: '‘나’ 판에서 저음이 마디마다 울리는 박을 모두 고르세요.', n: 4, name: (i) => i + 1, right: [0, 2], back: '저음은 줄을 뜯는 가장 낮은 소리입니다. 발로 네 박을 밟으며 저음이 나올 때만 손을 짚어 보세요.', why: '저음이 1박과 3박에서 ‘쿵’, 반주가 2박과 4박에서 ‘짝’. 뒷날 트로트라고 불릴 노래들이 이 걸음으로 걸었습니다. ‘가’와 ‘나’는 걸음만 견주려고 새로 만든 판입니다.', print: ['drum', 'bass', 'chord'], follow: (D) => (D.beats === 4 ? Math.floor(D.step / 4) % 4 : -1) };
const Q202 = { id: '202', label: '202 1936년 판의 저음 횟수', ask: '1936년 판의 저음은 한 마디(네 박)에 몇 번쯤 울리나요?', opts: ['2번', '3번', '4번'], fixed: 1, right: 2, back: '‘넷이 함께’를 틀고 하나, 둘, 셋, 넷을 세어 보세요. 그대로 세면서 1936년의 저음만 다시 들어 보세요. 저음이 쉬는 박이 있나요?', why: '네 박을 모두 밟으며 걸어갑니다. 유행가와 재즈송은 같은 때 같은 음반 회사에서 나온 이웃인데, 한쪽은 쿵짝거리고 한쪽은 걷습니다. 이런 저음을 ‘걷는 저음’(워킹 베이스)이라고 합니다.', print: ['bass'] };
const Q203 = { id: '203', label: '203 두 음반 가운데 세 박으로 도는 것', ask: '세 박으로 도는 아리랑은 어느 것인가요?', opts: ['1930년 음반만', '1936년 음반만', '둘 다', '둘 다 아니다'], fixed: 1, right: 2, back: '‘쿵’ 하는 낮은 소리에 발을 구르고, 다음 ‘쿵’까지 ‘짝’이 몇 번 나오는지 음반마다 따로 세어 보세요.', why: '둘 다 ‘쿵짝짝, 쿵짝짝’ 돕니다. 이름은 재즈밴드인데 왈츠의 걸음으로 연주했습니다. 앞에서 네 박으로 걷던 1936년 판은 그 무렵 다른 재즈송의 방식을 빌려 새로 만든 것입니다. 1930년 음반은 1933년에 금지된 음반 목록에 올랐습니다. 노래를 막는 일은 이때 이미 있었습니다.' };
const Q204 = { id: '204', label: '204 1930년대 방식으로 연주한 쪽', ask: '1930년대 방식으로 연주한 것은 어느 쪽일까요?', opts: ['가', '나', '둘 다'], fixed: 1, right: 1, back: '지직거리는 소리는 잊고, 저음과 리듬이 무엇을 하는지 들어 보세요.', why: '‘나’는 1936년 판을 오늘의 스피커로, ‘가’는 2023년 판을 유성기로 튼 것입니다. 유성기는 바늘로 음반의 홈을 훑어 소리를 내던 옛 기계라 소리를 좁고 거칠게 만들지만, 연주를 바꾸지는 않습니다. 낡은 소리와 옛 노래는 다릅니다.' };

const E1 = [
  { id: 'e11', label: '1차시 귀로 가리기 1', ask: '처음 듣는 노래입니다. 어떤 방식으로 연주했나요?', opts: ['1930년 판의 방식', '1936년 판의 방식', '둘 다 아니다'], fixed: 1, right: 2, look: 'p92', clips: [{ t: '듣기', pan: ['p92', 'new'], machine: 'sp', name: '1992년 방식, 유성기로' }], why: '1992년 방식으로 연주한 것을 유성기로 틀었습니다. 지직거리는 것은 기계이고, 기계가 치는 북과 전자음은 연주입니다.', tip: '틀린 학생이 많으면 유성기 소리를 벗긴 소리와 번갈아 들려주세요.' },
  { id: 'e12', label: '1차시 귀로 가리기 2', ask: '처음 듣는 노래입니다. 어떤 방식으로 연주했나요?', opts: ['1930년 세 박 판', '1930년 네 박 판', '1936년 판'], fixed: 1, right: 1, look: 'p30', clips: [{ t: '듣기', pan: ['p30', 'new'], name: '1930년대 네 박 방식' }], why: '저음이 1박과 3박에서만 ‘쿵’ 하고, 반주가 그 사이에서 ‘짝’ 합니다.' },
  { id: 'e13', label: '1차시 귀로 가리기 3', ask: '‘가’에서 ‘나’로 가며 연주자 한 명이 바뀌었습니다. 누구일까요?', opts: NAME4, fixed: 1, right: 1, look: 'p30', keys: { bass: ['p36', 'mix'] }, clips: [{ t: '가', pan: ['p30', 'mix'], name: '1930년 판' }, { t: '나', pan: ['p30', 'mix', { bass: ['p36', 'mix'] }], name: '저음만 1936년' }], why: '저음입니다. 쿵, 쿵 하던 저음이 네 박을 모두 걷는 1936년의 저음으로 바뀌었습니다.' },
  { id: 'e14', label: '1차시 귀로 가리기 4', ask: '셋 가운데 한 마디가 세 박인 것은?', opts: ['가', '나', '다'], fixed: 1, right: 2, look: 'p30', clips: [{ t: '가', pan: ['p36', 'ari'], name: '1936년 판' }, { t: '나', pan: ['p30', 'kung'], name: '네 박 판' }, { t: '다', pan: ['p30', 'ari'], name: '세 박 판' }], why: '‘다’만 쿵짝짝 하고 돕니다. 같은 악단, 같은 멜로디라도 한 마디의 박 수가 바뀌면 걸음이 달라집니다.' },
];

/* 첫 시간의 글은 마지막 차시에 다시 쓰이므로, 여러 반이 태블릿을 돌려 쓰는 학교를 위해 여기서 미리 알린다 */
const END1 = endRoom(1); END1.scenes[0].tip = '두세 명이 쓴 문장을 읽고, 그 소리를 다시 들려주세요. 첫 화면에서 쓴 글은 5차시에 다시 보니 모두 냈는지 확인하세요. 태블릿을 여러 반이 함께 쓰면 기기의 글은 지워집니다. 5차시 전에 시트의 ‘처음 귀’ 칸을 뽑아 두세요.';
export const L1 = [
  {
    id: 'ruler', lesson: 1, title: '줄자', when: '1896~2026', pan: null, look: 'p22',
    says: [{ id: 'cut1', label: '가장 크게 달라졌다고 느낀 자리(1차시)', get: () => { const c = store.pick('cut1'); return c ? `${c[0]}년과 ${c[1]}년 사이` : ''; } }, { id: 'ear1', label: '처음 귀: 2023년 판에서 들리는 것' }, { id: 'force1', label: '노래를 바꾸는 것(1차시)', get: () => FORCES[store.pick('force1')] || '' }],
    scenes: [
      { ask: '아리랑을 틀고, 줄자를 밀어 보세요.', sub: '노래는 끊기지 않고 연주하는 사람들만 바뀝니다. 가장 크게 달라졌다고 느낀 자리에 금을 하나 그으세요. 정답은 없습니다.', nounder: 1, tip: '칠판에서 1896년까지 밀어 소리가 뚝 끊기는 순간을 함께 겪고 “왜 없을까?”만 묻고 넘어가세요.', build: (cx) => walkRule(cx, STOPS, { id: 'cut1', need: 5 }) },
      { pan: ['p22', 'ari'], plain: 1, nostrip: 1, lock: 1, ask: '지금 들리는 것을 모두 적어 보세요.', sub: '2023년 방식으로 새로 만든 아리랑입니다. 악기 이름을 몰라도 됩니다. 마지막 시간에 같은 소리를 다시 듣고 또 적습니다.', tip: '이름을 모르는 소리는 흉내 내는 말로 적게 하세요. 이 글이 마지막 차시에 다시 나옵니다.', build: (cx) => write(cx, { id: 'ear1', ask: '', hint: '예: 통통 튀는 북소리, 숨소리 같은 목소리, …', rows: 5, max: 400 }) },
      { pan: ['p22', 'ari'], ask: '노래를 바꾸는 건 누구일까요?', sub: '지금 생각에 가장 가까운 것을 고르세요. 마지막 시간에 다시 고릅니다.', tip: '손을 들어 반의 생각을 세어 칠판에 적어 두면 5차시에 견줄 수 있습니다.', build: (cx) => vote(cx, { id: 'force1', opts: FORCES }) },
    ],
  },
  {
    id: 'y1896', lesson: 1, year: 1896, when: '1896년', title: '원통 앞의 세 사람', pan: null, look: 'y1896', qs: [Q101, Q102], says: [{ id: 'guess1896', label: '1896년에 있었을 것 같은 사람(짐작)', get: () => (store.pick('guess1896') || []).join(', ') }],
    scenes: [
      { pan: ['p30', 'ari', null, 'y1896v'], quiet: 1, mute: 1, ask: '1896년, 이 방에는 누가 있었을까요?', sub: '지금까지 알려진 가장 오래된 아리랑 녹음이 이 방에서 나왔습니다. 있었을 것 같은 사람만 남겨 보세요. 짐작이라 틀려도 됩니다.', tip: '왜 그 사람을 남겼는지 한두 명에게 물어보세요. 답은 다음 화면의 녹음이 말해 줍니다.', build: (cx) => { const D = cx.deck, out = h('p.q-ask', { role: 'status' }), b = h('button.btn', { type: 'button', on: { click: () => { store.choose('guess1896', LAYERS.filter((k) => D.on[k]).map((k) => WHO[LAYERS.indexOf(k)])); face(); cx.done(); } } }, '이렇게 생각해요'), face = () => { const on = LAYERS.filter((k) => D.on[k]).map((k) => WHO[LAYERS.indexOf(k)]), was = store.pick('guess1896'); out.textContent = on.length ? `남은 사람: ${on.join(', ')}` : '아무도 없습니다'; b.disabled = !on.length; b.classList.toggle('line', !!was && was.join() === on.join()); b.textContent = was && was.join() === on.join() ? '골랐어요' : '이렇게 생각해요'; }; cx.hook(face); face(); if (store.pick('guess1896')) queueMicrotask(() => cx.done(true)); return [h('p', {}, '그림이나 그 아래 이름을 누르면 그 사람이 빠집니다. 다시 누르면 돌아옵니다.'), out, h('div.row', {}, b)]; } },
      { ask: '1896년 7월 24일, 워싱턴에서 녹음한 진짜 소리입니다.', tip: '잡음이 심합니다. 처음 10초는 익숙해지는 시간이라고 미리 말해 주세요.', wall: (cx) => pads(cx, [{ t: '1896년 녹음', s: '1분 27초', old: new Old({ src: LOC }) }]), build: (cx) => [cells(cx, { ...Q101, after: (c, a, quiet) => { cx.stage.dress('y1896a'); if (!quiet) cx.stage.el.classList.add('inked'); } }), h('p.credit', {}, CREDIT)] },
      { look: 'y1896b', ask: '둘 다 ‘아리랑’입니다.', sub: '‘가’는 그때 사람이 부른 노래이고, ‘나’는 우리가 아는 아리랑을 악기로 새로 연주해 1896년 기계로 튼 것처럼 만든 소리입니다.', tip: '두 소리를 번갈아 튼 뒤 따라 흥얼거려 보게 하면 멜로디가 다르다는 것을 몸으로 압니다.', wall: (cx) => pads(cx, [{ t: '가', s: '1896년 녹음', old: new Old({ src: LOC, from: 0, to: 40 }) }, { t: '나', s: '우리가 아는 아리랑', pan: ['p30', 'ari'], on: ['mel'], machine: 'cylinder', look: 'y1896b' }]), build: (cx) => { const told = h('p.then', { hidden: true }, '이 원통은 세상에 하나뿐이었습니다. 우리 노래를 여러 장 찍어 파는 음반은 1907년에야 나왔고, 1920년대 말까지 음반의 주인공은 판소리와 민요였습니다.'); return [choice(cx, { ...Q102, after: () => { told.hidden = false; } }), told]; } },
    ],
  },
  {
    id: 'y1930', lesson: 1, year: 1930, when: '1930년대', title: '세 박과 네 박', pan: 'p30', look: 'p30', qs: [Q201, Q202, Q203, Q204],
    scenes: [
      { pan: ['p30', 'ari'], both: 1, veil: ['drum', 'bass', 'chord'], veilq: ['201'], ask: '같은 악단, 같은 멜로디, 다른 걸음', body: '일어서서 ‘가’에 맞춰 세 박, ‘나’에 맞춰 네 박을 밟아 보세요. 센 박에서 발을 구릅니다.', tip: '이 차시의 ‘화면을 내려놓는 1분’입니다. 칠판에서 가와 나를 번갈아 틀어 주세요.', wall: (cx) => pads(cx, [{ t: '가', s: '한 마디 세 박', pan: ['p30', 'ari'] }, { t: '나', s: '한 마디 네 박', pan: ['p30', 'kung'] }]), build: (cx) => cells(cx, Q201) },
      { pan: ['p30', 'mix'], on: ['bass'], veil: ['bass'], veilq: ['202'], ask: '저음만 견주어 들어 보세요.', sub: '1936년 판은 그 무렵 ‘재즈송’이라고 불린 서양풍 노래의 방식을 빌려 새로 만든 것입니다.', wall: (cx) => pads(cx, [{ t: '1930년', s: '유행가의 저음', pan: ['p30', 'mix'], on: ['bass'] }, { t: '1936년', s: '재즈송의 저음', pan: ['p36', 'mix'], on: ['bass'] }, { t: '1936년', s: '넷이 함께', pan: ['p36', 'mix'] }]), tip: '태블릿 스피커로는 저음이 약합니다. 이어폰을 쓰거나 칠판 소리로 들려주세요.', build: (cx) => choice(cx, Q202) },
      { ask: '이번에는 그때 나온 진짜 음반입니다.', sub: '지금까지 들은 것은 오늘날 아리랑 멜로디로 새로 만든 판입니다. 두 음반을 발로 세며 들어 보세요.', films: recs('chae', 'columbia'), filmAll: 1, tip: '1936년 음반에는 노래하는 사람이 없습니다. “따라 부르던 노래가 왜 연주만 남았을까?”를 물어보세요.', build: (cx) => choice(cx, Q203) },
      { pan: null, kind: 'blind', ask: '두 판을 번갈아 들어 보세요.', wall: (cx) => (cx.pads = pads(cx, [{ t: '가', pan: ['p22', 'ari'], machine: 'sp', name: '2023년 판, 유성기로' }, { t: '나', pan: ['p36', 'ari'], name: '1936년 판, 오늘의 스피커로' }], { blind: true })), build: (cx) => choice(cx, { ...Q204, after: (c, a, quiet) => { cx.stage.el.classList.add('open'); cx.stage.dress('p36'); cx.pads.name(); if (!quiet) cx.stage.poster.fit(true); } }) },
    ],
  },
  { id: 'ear1', lesson: 1, when: '귀로 가리기', title: '기계에 속지 않기', pan: null, look: null, qs: E1.map((q, i) => ({ ...q, once: 1, room: 'ear1', at: i })), scenes: E1.map((q, i) => ear(q, i + 1, E1.length)) },
  END1,
];

