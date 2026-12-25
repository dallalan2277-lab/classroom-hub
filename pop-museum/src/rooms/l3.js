/* 3차시. 기계가 연주하다 (1980~1999) */
import { h, clamp, shuffled } from '../util.js';
import { info } from '../sound.js';
import { store } from '../store.js';
import { choice, vote } from '../quiz.js';
import { curve, ear, rank } from '../kit.js';
import { recs } from '../records.js';
import { endRoom } from './end.js';
import { takes, halves, tapper, tapText, follow } from './l3-beat.js';
import { OLD, IDS, whole, part, spot, found, cutter, loopPads } from './l3-cut.js';
const ABC = ['가', '나', '다'], num = () => window.Classroom?.student?.num || '', WHO = ['사람이 쳤다', '기계가 쳤다', '둘이 섞였다'], FROM = ['옛 음반에서 잘라 왔다', '이 노래를 위해 새로 불었다'], BACK = ['1936년', '1930년', '1955년'];
/* 학생마다 다른 자리와 조각. 다시 열어도 같다 */
const hand = () => shuffled([0, 1, 2], '501' + num())[0];
const piece = () => { const id = shuffled(IDS, '601' + num())[0]; return whole(id, shuffled({ p30: [0, 8, 16], p36: [4, 8, 16], p55: [4, 8, 20] }[id], num() + id)[0]); };
/* 한 화면에 이어지는 두 물음: 첫 물음을 풀면 그 답만 남고 다음 물음이 나온다 */
const then = (cx, first, next) => { const slot = h('div.l3-next'), q = choice({ ...cx, done: () => {} }, { ...first, after: (c, a, quiet) => { queueMicrotask(() => q.classList.add('l3-shut')); slot.append(next()); if (!quiet) requestAnimationFrame(() => slot.scrollIntoView({ block: 'nearest' })); } }); return [q, slot]; };


const Q510 = { id: '510', label: '510 오래된 순서', ask: '세 판을 오래된 것부터 놓아 보세요.', items: [{ t: '가', pan: ['p36', 'mix'], name: '1936년 판' }, { t: '나', pan: ['p30', 'mix'], name: '1930년 판' }, { t: '다', pan: ['p55', 'mix'], name: '1955년 판' }], right: [1, 0, 2], text: (a) => a.map((i) => BACK[i]).join(' → '), back: '저음과 북에 귀를 대 보세요. 이 세 판에서는 박과 박 사이를 촘촘히 채울수록 나중 시대의 방식입니다.', why: '쿵짝거리는 1930년, 저음이 네 박을 모두 걷는 1936년, 박과 박 사이가 붐비는 1955년입니다. 이때까지는 모두 사람이 치고 불고 뜯던 시대입니다. 오늘은 기계가 들어옵니다.' };
const Q501 = { id: '501', label: '501 사람이 치는 것 같은 북', ask: '사람이 치는 것 같은 토막은 어느 것인가요?', opts: ABC, fixed: 1, text: (a) => `${ABC[a]} (${+a === hand() ? '사람 손처럼' : '기계'})`, back: '셋 가운데 둘은 똑같은 소리입니다. 앞 두 마디만 듣고 바로 다음 토막으로 넘어가며, 똑같은 둘부터 찾아보세요.' };
const Q502 = { id: '502', label: '502 무엇을 듣고 알았나', ask: '무엇을 듣고 알았나요?', opts: ['북의 음색', '북을 치는 때와 세기', '빠르기'], right: 1, back: '세 토막을 다시 번갈아 들어 보세요. 셋이 똑같은 것은 지우고, 하나만 다른 것을 남기면 됩니다.', why: '세 토막은 같은 전자 북소리이고 빠르기도 같습니다. 사람은 박보다 조금 이르거나 늦게, 때로는 세게 때로는 여리게 칩니다. 여덟 마디를 한 마디 위에 겹쳐 찍으면 기계는 한 줄로 포개지고 사람은 번집니다.' };
const Q503 = { id: '503', label: '503 뒤 네 마디의 멜로디 악기', ask: '1987년 판의 뒤 네 마디에서 멜로디를 이어받은 악기는 무엇인가요?', opts: ['플루트', '전자 피아노', '바이올린'], right: 2, back: '리듬, 저음, 반주를 눌러 끄고 멜로디만 남긴 다음, 앞과 뒤를 번갈아 들어 보세요. 입으로 부는 소리인가요, 건반을 누르는 소리인가요, 활로 긋는 소리인가요?', why: '앞 네 마디는 플루트가 불고, 뒤 네 마디는 바이올린이 활로 길게 긋습니다. 포스터의 가수가 부를 멜로디를 이 판에서는 두 악기가 대신합니다. 뒤에서는 현악기 여럿이 더해지고 북도 세집니다. 발라드는 이렇게 뒤로 가며 연주자를 보태어 소리를 키우는 일이 많습니다.' };
const Q504 = { id: '504', label: '504 〈사랑하기 때문에〉에 새로 들어온 연주자', ask: '〈사랑하기 때문에〉에서 조용하던 음악이 꽉 찹니다. 이때 새로 들어온 것은 무엇인가요?', opts: ['피아노', '드럼과 베이스', '여러 사람의 합창'], right: 1, back: '발로 박을 밟으며 다시 들어 보세요. 갑자기 밟기 쉬워지는 순간이 있습니다. 그 바로 앞에는 없다가 바로 뒤에 생긴 소리를 찾아보세요.', why: '3분 20초에 드럼이, 1초쯤 뒤에 베이스가 들어옵니다. 그 순간의 크기는 거의 그대로인데 훨씬 꽉 찬 것처럼 들리고, 소리가 가장 커지는 곳은 더 뒤인 4분 48초부터입니다. 이 음반은 1987년에 나왔고, 이런 발라드는 여러 가수를 거쳐 1988년 무렵 틀이 잡혔습니다.' };
const Q601 = { id: '601', label: '601 되풀이되는 조각이 온 판', ask: '되풀이되는 조각은 어느 판에서 왔나요?', opts: IDS.map((k) => ({ t: OLD[k], v: k })), fixed: 1, back: '조각에서 가장 또렷한 악기부터 정하세요. 활로 긋나요, 입으로 부나요? 입으로 분다면 손으로 치는 북과 쇠 종도 함께 울리는지, 세 판과 견주어 들어 보세요.' };
const Q602 = { id: '602', label: '602 〈하여가〉에 나오는 악기', ask: '〈하여가〉에서 랩과 함께 높이 울리는 악기는 무엇인가요?', opts: ['태평소', '해금', '대금'], right: 0, back: '1분 45초쯤, 목소리가 비는 곳에서 다시 들어 보세요. 줄을 문지르는 소리인가요, 바람 소리가 많이 섞이나요, 쨍하게 뻗나요?', why: '태평소입니다. 나무 관을 입으로 불고 끝에 나팔이 달려 있어, 마당에서도 멀리 들립니다.' };

const flat = [1, 1, 1, 1, 1, 1, 1, 1], LINES = [{ t: '처음부터 끝까지 고르다', v: 0, y: flat.map((x, i) => .56 + (i % 2) * .06) }, { t: '뒤로 갈수록 잦아든다', v: 1, y: [.86, .84, .78, .7, .5, .38, .26, .16] }, { t: '앞은 여리고 뒤에서 솟는다', v: 2, y: [.2, .3, .28, .34, .74, .84, .86, .6] }];
/* 보기마다 크기 선을 작게 곁들인다 */
const lines = (cx, d) => { const el = choice(cx, d); el.querySelectorAll('.opt').forEach((b) => { const y = LINES[b.dataset.v].y, s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); s.setAttribute('viewBox', '0 0 120 36'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'l3-ln'); p.setAttribute('points', y.map((v, i) => `${4 + i * 16},${34 - v * 32}`).join(' ')); s.append(p); b.append(s); b.classList.add('l3-opt'); }); return el; };
const HAND = ['p80', 'ari', 'drum_h'], ROBOT = ['p80', 'ari', 'drum'], ON92 = ['drum', 'bass'];
const E3 = [
  { id: 'e31', label: '3차시 귀로 가리기 1', ask: '둘 다 1992년 북 위에 옛 판을 얹었습니다. 짧게 잘라 되풀이한 것은 어느 쪽인가요?', opts: ['가', '나', '둘 다', '둘 다 아니다'], fixed: 1, right: 1, look: 'p92', keys: { mel: ['p30', 'mix'], chord: ['p30', 'mix'] }, clips: [{ t: '가', pan: ['p92', 'mix'], on: ON92, look: 'p92', cut: { ...whole('p30', 0), run: 1 }, name: '자르지 않고 이어 튼 것' }, { t: '나', pan: ['p92', 'mix'], on: ON92, look: 'p92', cut: whole('p30', 8), name: '두 박을 되풀이한 것' }], why: '‘나’는 두 박마다 같은 소리가 돌아옵니다. ‘가’는 멜로디가 끝까지 흘러갑니다.' },
  { id: 'e32', label: '3차시 귀로 가리기 2', ask: '처음 듣는 노래에서 북과 저음만 남겼습니다. 사람이 치는 것 같은 북은 어느 쪽인가요?', opts: ['가', '나', '둘 다', '둘 다 아니다'], fixed: 1, right: 0, look: 'p80', clips: [{ t: '가', pan: ['p80', 'new', { drum: HAND }], on: ON92, look: 'p80', name: '사람 손처럼 친 북' }, { t: '나', pan: ['p80', 'new', { drum: ROBOT }], on: ON92, look: 'p80', name: '기계가 친 북' }], why: '‘가’의 북은 저음보다 조금 앞서거나 처지고 세기도 고르지 않습니다. ‘나’는 저음과 늘 한 몸처럼 떨어집니다. 북의 음색은 둘이 같습니다.' },
  { id: 'e33', label: '3차시 귀로 가리기 3', ask: '처음 듣는 노래입니다. 여덟 마디 동안의 소리 크기를 바르게 말한 것은 무엇인가요?', opts: LINES, fixed: 1, right: 2, look: 'p87', make: lines, sub: '끝까지 들으면 고를 수 있습니다.', clips: [{ t: '여덟 마디', pan: ['p87', 'new'], look: 'p87', name: '1987년 방식' }], fresh: 1, upto: .95, why: '앞 네 마디는 여리고, 뒤 네 마디에서 연주자가 늘며 솟습니다. 1987년 발라드의 방식으로 연주한 것입니다.' },
  { id: 'e34', label: '3차시 귀로 가리기 4', ask: '처음 듣는 노래에서 두 박을 잘라 1992년 북 위에 얹었습니다. 잘라 온 노래는 어떤 방식으로 연주한 것인가요?', opts: ['1930년 판의 방식', '1936년 판의 방식', '1955년 판의 방식'], fixed: 1, right: 2, look: 'p92', keys: { mel: ['p55', 'mix'], chord: ['p55', 'mix'] }, clips: [{ t: '듣기', pan: ['p92', 'nmix'], on: ON92, look: 'p92', cut: part('p55', 26), name: '1955년 방식의 조각' }], why: '나팔 여럿이 짧게 터지고, 손으로 치는 북과 쇠 종이 함께 울립니다. 1930년과 1936년 판에는 없는 타악기이고, 1955년 맘보의 방식입니다. 노래가 바뀌어도 악기를 쓰는 방식은 남아서, 두 박만 들어도 어디에서 왔는지 가릴 수 있습니다.' },
];
const ear3 = (q, i) => ({ ...ear(q, i + 1, E3.length), ...(q.sub ? { sub: q.sub } : {}), wall: (cx) => (cx.pads = loopPads(cx, q.clips, { blind: true, all: true, fresh: !!q.fresh, upto: q.upto, dress: () => cx.stage.dress(q.look, q.keys) })) });

export const L3 = [
  { id: 'back3', lesson: 3, when: '지난 소리', title: '지난 소리', pan: null, look: null, qs: [Q510], scenes: [{ pan: null, wide: true, kind: 'l3-one back', ask: '지난 소리', sub: '앞에서 들은 판들로, 그 시대 방식으로 새로 만든 소리입니다. 점수에는 들어가지 않습니다.', tip: '순서를 다 놓으면 “무엇을 듣고 놓았니?”를 한 명에게 물어보세요. 저음이나 북이라는 답이 나오면 오늘 수업으로 바로 이어집니다.', build: (cx) => rank(cx, Q510) }] },
  {
    id: 'y1980', lesson: 3, year: 1980, when: '1980년', title: '사람일까 기계일까', pan: 'p80', look: 'p80', qs: [Q501, Q502], says: [{ id: 'tap80', label: '내 손으로 친 북', get: tapText }, { id: 'who1980', label: '〈단발머리〉의 북은 누가 쳤을까(짐작)', get: () => WHO[store.pick('who1980')] || '' }],
    scenes: [
      { pan: ['p80', 'ari'], on: ['drum'], bare: 1, quiet: 1, ask: '북만 남긴 세 토막', sub: '셋 다 같은 무늬를 여덟 마디 칩니다. 둘은 기계가 친 그대로이고, 하나는 사람이 칠 때처럼 만들었습니다.', tip: '“기계 같아요”라는 답이 나오면 무엇이 기계 같은지 되물어 주세요. 스피커보다 이어폰에서 차이가 또렷합니다.', wall: (cx) => (cx.takes = takes(cx, ABC.map((t, i) => (i === hand() ? { t, key: 'drum_h', who: '사람 손처럼' } : { t, key: 'drum', who: '기계' })))), build: (cx) => then(cx, { ...Q501, right: hand(), why: `‘${ABC[hand()]}’입니다.` }, () => choice(cx, { ...Q502, after: (c, a, quiet) => { cx.takes.names(); cx.takes.press(quiet); } })) },
      { pan: ['p80', 'ari'], on: ['drum'], bare: 1, quiet: 1, ask: '내 손은 기계와 얼마나 어긋날까요?', sub: '기계 북에 맞춰 한 박에 한 번씩, 열여섯 번 두드려 보세요. 점수에는 들어가지 않습니다.', tip: '칠판에서는 반 전체가 책상을 두드리고 한 명이 화면을 누르게 하세요. “어긋나면 틀린 걸까?”를 물으면 다음 음반으로 이어집니다. 시간이 빠듯하면 칠판으로 한 번만 하고 넘어가도 됩니다.', wall: (cx) => (cx.tap = tapper(cx)).wall, build: (cx) => cx.tap.bench },
      { pan: null, ask: '이번에는 그해에 나온 진짜 음반입니다.', sub: '노래가 나오기 전, ‘뿅뿅’ 하는 전자음과 그 밑의 북을 들어 보세요.', films: recs('danbal'), tip: '정답이 없는 물음입니다. 손을 들어 세어 본 뒤, 앞 화면의 자국처럼 재어 보면 알 수 있을지 이야기해 보세요.', build: (cx) => { const out = h('p.then', { role: 'status' }); return [vote(cx, { id: 'who1980', ask: '이 북은 누가 쳤을까요?', opts: WHO, after: () => { out.textContent = '정답은 비워 둡니다. 조용필은 이 노래에 전자 드럼을 썼다고 말했지만, 사람이 두드렸는지 기계가 되풀이했는지 적은 녹음 기록은 찾지 못했습니다. 전자 소리라고 모두 기계가 연주한 것은 아닙니다. 사람이 전자 드럼을 두드릴 수도 있습니다.'; } }), out]; } },
    ],
  },
  {
    id: 'y1987', lesson: 3, year: 1987, when: '1987년', title: '두 개의 선', pan: 'p87', look: 'p87', qs: [Q503, Q504], says: [{ id: 'line87', label: '내가 그은 1987년 판의 크기', get: () => { const s = store.pick('line87'), m = (a) => Math.round(a.reduce((x, y) => x + y, 0) / a.length / 1.8), two = (a) => `앞 네 마디 ${m(a.slice(0, 8))}, 뒤 네 마디 ${m(a.slice(8))}`; const real = info('p87', 'ari')?.vol; /* 첫 화면은 소리 목록이 오기 전에도 이 글을 묻는다 */ return s?.shown ? two(s.v) + (real ? ` (실제는 ${two(real)}, 100이 가장 큼)` : '') : ''; } }],
    scenes: [
      { pan: ['p87', 'ari'], nostrip: 1, kind: 'l3-draw', ask: '소리의 크기를 선으로 그어 보세요.', sub: '1987년 방식의 아리랑, 여덟 마디입니다. 처음 들을 때는 팔로, 다시 들을 때는 손가락으로 그립니다.', body: '눈을 감고, 소리가 커지면 팔을 올리고 작아지면 내립니다. 다시 들을 때는 눈을 뜨고 왼쪽 끝부터 오른쪽 끝까지 선을 긋습니다.', tip: '이 차시의 ‘화면을 내려놓는 1분’입니다. 칠판에서 한 바퀴를 틀고 눈을 감은 채 팔로 크기를 그리게 한 다음, 화면에 선을 긋게 하세요.', build: line },
      { pan: ['p87', 'ari'], kind: 'blind', both: 1, quiet: 1, ask: '앞 네 마디와 뒤 네 마디', wall: (cx) => (cx.pads = halves(cx, ['앞 네 마디', '뒤 네 마디'], ['p87', 'ari'])), tip: '틀린 학생이 많으면 멜로디만 남기고 넷째 마디에서 다섯째 마디로 넘어가는 곳을 함께 들어 보세요.', build: (cx) => choice(cx, { ...Q503, after: (c, a, quiet) => { cx.stage.el.classList.add('open'); if (!quiet) cx.stage.poster.fit(true); } }) },
      { pan: null, ask: '진짜 음반에서도 뒤가 커질까요?', sub: '노래 한가운데, 조용한 대목부터 시작합니다. 소리가 바뀌는 순간을 기다려 보세요.', films: recs('because'), tip: '드럼은 3분 20초쯤 들어옵니다. 들어오는 순간 다 같이 손을 들게 해 보세요.', build: (cx) => choice(cx, Q504) },
    ],
  },
  {
    id: 'y1992', lesson: 3, year: 1992, when: '1992년', title: '잘라 붙이다', pan: 'p92', look: 'p92', qs: [Q601, Q602], says: [{ id: 'cut92', label: '내가 잘라 붙인 조각', get: () => { const c = store.pick('cut92'); return c ? `${OLD[c.p]} ${spot(c.b)}부터 두 박` : ''; } }, { id: 'guess602', label: '〈하여가〉의 그 악기는 어디에서 왔을까(짐작)', get: () => FROM[store.pick('guess602')] || '' }],
    scenes: [
      { pan: ['p92', 'mix'], on: ON92, wide: true, kind: 'l3-one', ask: '옛 판에서 두 박만 잘라 1992년 북 위에 얹어 보세요.', sub: '물결 위의 네모를 끌어 옮기면 다음 되풀이부터 그 대목이 울립니다. 가장 마음에 드는 조각을 찾으세요.', tip: '칠판에서 한 명이 네모를 옮기고 나머지는 “그만”을 외치게 해 보세요. 왜 그 자리였는지 물으면 북이나 멜로디 이야기가 나옵니다.', build: (cx) => { const out = h('p.then', { hidden: true }, '소리를 잘라 담아 다시 울리는 기계를 샘플러라고 합니다. 이 판들은 새로 만든 것이지만, 남의 음반을 자르려면 권리를 가진 사람의 허락이 필요합니다.'); return [cutter(cx, { id: 'cut92', after: () => { out.hidden = false; } }), out]; } },
      { pan: null, look: 'p92', kind: 'blind l3-four', ask: '이 조각은 어디에서 왔을까요?', sub: '세 판 가운데 하나에서 두 박을 잘라 1992년 북 위에 얹었습니다.', tip: '학생마다 다른 조각이 나옵니다. 짝과 서로 들려주고 무엇을 단서로 삼았는지 말하게 하세요.', wall: (cx) => (cx.pads = loopPads(cx, [{ t: '잘라 온 조각', pan: ['p92', 'mix'], on: ON92, look: 'p92', cut: piece() }, ...IDS.map((k) => ({ t: OLD[k], pan: [k, 'mix'], look: 'p92' }))], { dress: () => { const k = piece().id; cx.stage.dress('p92', { mel: [k, 'mix'], chord: [k, 'mix'] }); } })), build: (cx) => { const p = piece(), slot = h('div'); return [choice(cx, { ...Q601, right: p.id, why: `${OLD[p.id]}에서 온 조각입니다. 원래 판에서는 한 번 지나가던 소리인데, 잘라서 되풀이하니 새 노래의 반주가 됩니다. 이렇게 잘라 온 소리를 샘플이라고 합니다.`, after: (c, a, quiet) => { cx.stage.el.classList.add('open'); cx.pads.name(); if (!quiet) cx.stage.poster.fit(true); slot.append(found(p)); } }), slot]; } },
      { pan: null, ask: '랩 사이로 옛 악기가 들어옵니다.', sub: '1993년 음반입니다. 1분 34초쯤부터 랩과 함께 울리는 악기에 귀를 대 보세요.', films: recs('hayeoga'), tip: '악기 이름을 맞힌 다음 짐작을 고르게 하세요. 어느 쪽이든 “무엇을 듣고 그렇게 생각했니?”를 물어보세요.', build: (cx) => then(cx, Q602, () => { const out = h('p.then', { role: 'status' }); return h('div.l3-next', {}, vote(cx, { id: 'guess602', ask: '이 소리는 어떻게 음반에 들어왔을까요?', opts: FROM, after: () => { out.textContent = '사물놀이로 이름난 김덕수가 직접 불었습니다. 옛 소리를 데려오는 길은 하나가 아닙니다. 잘라 붙일 수도 있고, 연주할 사람을 부를 수도 있습니다. 이때는 음반을 내기 전에 노래를 검사받아야 했습니다. 이 사전심의는 1996년에 사라졌습니다.'; } }), out); }) },
    ],
  },
  { id: 'ear3', lesson: 3, when: '귀로 가리기', title: '재료 찾기', pan: null, look: null, qs: E3.map((q, i) => ({ ...q, once: 1, room: 'ear3', at: i })), scenes: E3.map(ear3) },
  endRoom(3, { hint: '예: 두 박을 잘라 되풀이한 소리. 옛날 노래의 한 조각인데 전혀 다른 노래처럼 들렸다.' }),
];

/* 1987년 판의 크기 선 긋기. 소리가 도는 동안 지금 자리를 세로줄로 보여 준다 */
function line(cx) {
  const el = curve(cx, { id: 'line87', name: '1987년 판', xs: Array.from({ length: 16 }, (_, i) => (i % 2 ? '' : i ? `${i / 2 + 1}` : '1마디')), give: 0, max: 180, real: info('p87', 'ari').vol, nameAt: 11, ticks: [20, 174], tick: (v) => (v > 99 ? '크게' : '작게'), more: [{ name: '1980년 판', real: info('p80', 'ari').vol, ink: '--chord', at: 0 }], go: '실제 크기와 견주기', why: '1987년 판은 여리게 시작해 다섯째 마디에서 솟습니다. 1980년 판은 처음부터 끝까지 거의 고릅니다. 기계처럼 고른 소리가 퍼지던 때, 한쪽에서는 이렇게 크기가 물결치는 발라드가 자라났습니다.' }), w = el.firstChild, now = h('i.l3-now', { hidden: true }), off = follow(cx, (on) => { now.hidden = !on; if (on) now.style.left = 58 + (w.clientWidth - 84) * clamp(cx.deck.at * 16 - .5, 0, 15) / 15 + 'px'; }), bye = cx.bye;
  w.append(now); cx.bye = () => { bye?.(); off(); }; return el;
}
