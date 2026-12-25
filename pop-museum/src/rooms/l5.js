/* 5차시. 지금, 그리고 내 판 (2020~2026). 점수가 없다. 앞의 두 방에서 얻은 귀로 자기 판을 짠다 */
import { h, josa } from '../util.js';
import { store } from '../store.js';
import { choice, vote, write } from '../quiz.js';
import { pads, filmWall, Old } from '../kit.js';
import { walkRule } from '../walk.js';
import { STOPS } from '../eras.js';
import { recs, LOC, CREDIT } from '../records.js';
import { endRoom } from './end.js';
import { FORCES } from './l1.js';
import { kick } from './l5-kick.js';
import { sort, map, mirror, lineSay } from './l5-line.js';
import { want, wantWall, wantSay, board, tray, relay, finish, panSay, mateSay, fixSay } from './l5-mine.js';
import { choir } from './l5-class.js';

const Q1001 = { id: '1001', label: '1001 새 판의 킥 횟수', ask: '‘나’의 킥은 한 마디(네 박)에 몇 번 울리나요?', paper: '새 킥(나)은 한 마디(네 박)에 몇 번 울리나요?', opts: ['4번', '5번', '6번'], fixed: 1, right: 1, back: '‘킥만’으로 바꾸고, 한 마디만 두드려 보세요. 1박에서 시작해 다음 1박이 오기 전까지 세면 됩니다.', why: '다섯 번입니다. 네 박 킥보다 한 번 늘었을 뿐인데 몸이 다르게 움직입니다. 어디에서 달라졌는지는 다음 화면에서 찾아봅니다.' };
const Q1002 = { id: '1002', label: '1002 두 판이 갈라지는 곳', ask: '두 판의 킥은 한 마디에서 몇 번째 킥까지 같은 자리에 울리나요?', paper: '네 박 킥(가)과 새 킥(나)은 한 마디에서 몇 번째 킥까지 같은 자리에 울리나요?', opts: ['첫 번째부터 다르다', '첫 번째까지만 같다', '두 번째까지만 같다', '세 번째까지만 같다'], fixed: 1, right: 3, back: '두 판을 번갈아 틀고, 두드린 자리를 위아래로 견주어 보세요. 왼쪽부터 하나씩 짝지으면 어디에서 처음 어긋나나요?', why: '세 번째 킥까지는 똑같이 쿵, 쿵, 쿵. 그다음 킥은 4박을 비켜 그 바로 앞과 뒤를 칩니다. 볼티모어에서 뉴저지로 건너간 이 클럽 리듬을 ‘저지 클럽’이라고 부릅니다.', after: (cx) => cx.kicks?.() };
const Q1101 = { id: '1101', label: '1101 BTS의 아리랑과 멜로디가 같은 것', ask: '세 아리랑 가운데 멜로디가 같은 둘은 어느 것인가요?', paper: 'BTS 〈Body to Body〉에 나오는 아리랑, 1896년에 녹음한 아리랑, 우리가 아는 아리랑. 이 가운데 멜로디가 같은 둘은 어느 것인가요?', opts: ['BTS 노래와 우리가 아는 아리랑', 'BTS 노래와 1896년 녹음', '1896년 녹음과 우리가 아는 아리랑', '셋이 모두 다르다'], right: 0, back: '우리가 아는 아리랑의 첫 줄을 흥얼거리면서 나머지 둘을 하나씩 다시 틀어 보세요. 끝까지 맞아 들어가는 쪽이 있나요?', why: '부르는 방식과 반주는 달라도, BTS 노래에 들어온 아리랑은 우리가 아는 멜로디 그대로입니다. 음반에는 민요 소리꾼 네 사람이 방송에서 부른 아리랑을 가져왔다고 적혀 있습니다. 1896년의 아리랑이 아니라 1926년 영화 〈아리랑〉에서 퍼진 그 멜로디입니다.' };
const Q1102 = { id: '1102', label: '1102 〈범 내려온다〉에 없는 연주자', ask: '이 대목에서 들리지 않는 연주자는 누구인가요?', paper: '〈범 내려온다〉의 첫 대목에서 들리지 않는 연주자는 누구인가요?', opts: ['리듬 연주자', '저음 연주자', '반주 연주자', '노래하는 사람'], fixed: 1, right: 2, back: '노래가 나오기 전까지만 다시 틀고, 들리는 악기를 하나씩 손가락으로 꼽아 보세요. 그다음 노래가 들어오면 하나를 더 꼽으세요.', why: '화음을 받쳐 주는 반주 악기가 없습니다. 소리꾼 넷, 베이스 둘, 드럼 하나가 전부입니다. 춤출 수 있는 박자를 먼저 정하고, 그 위에 판소리 〈수궁가〉의 한 대목을 얹었습니다.' };

const SHY = ['북은 잘게 뛰는데 목소리는 힘을 뺐다', '북과 목소리가 둘 다 세게 민다', '북은 느긋한데 목소리가 바쁘다'];
const shy = (cx) => { const told = '잘게 뛰는 북과 힘을 뺀 목소리를 붙여 놓은 것이 이 음반의 솜씨입니다. 같은 2023년에 나온 세븐틴의 〈손오공〉도 이 클럽 리듬을 가져왔습니다.', p = h('p.then', { role: 'status' }), el = vote(cx, { id: 'shy', ask: '북과 목소리를 견주어 들으면 어떤가요?', opts: SHY, after: () => { p.textContent = told; } }), B = [...el.querySelectorAll('button')]; if (store.pick('shy') === undefined) { p.textContent = '먼저 들어 보세요.'; B.forEach((b) => { b.disabled = true; }); cx.gate(() => { p.textContent = ''; B.forEach((b) => { b.disabled = false; }); }); } return [el, p]; };
/* 영상과 두 멜로디를 한 벽에: 셋을 모두 들어야 고를 수 있다. 하나라도 빠지면 어느 둘이 같은지 가릴 수 없다 */
function threeWall(cx) {
  const got = new Set(), O = new Old({ src: LOC, from: 0, to: 40 }), hear = (k) => { got.add(k); if (got.size === 3) return cx.heard(true); const s = cx.stage.bench.querySelector('.q-say'); if (/^(먼저 들|이제 )/.test(s?.textContent || '')) s.textContent = `이제 ${['1896년 녹음', '우리가 아는 아리랑', '영상'].filter((_, i) => !got.has(i)).join('과 ')}도 들어 보세요.`; }, P = pads({ ...cx, heard: () => {} }, [{ t: '1896년 녹음', s: '원통에 새긴 소리', old: O }, { t: '우리가 아는 아리랑', s: '반주 없이', pan: ['p30', 'ari'], on: ['mel'], look: 'y2026' }], { onfull: hear }); cx.hold = true;
  const F = filmWall({ ...cx, heard: () => { O.stop(); hear(2); } }, recs('body')); F.addEventListener('click', (e) => { if (e.target.closest('.film-face')) O.stop(); }); cx.hush = () => O.stop(); cx.bye = () => O.stop(); return h('div.tw', {}, F, P);
}
/* 처음 귀와 지금 귀를 나란히 */
function twoEars(cx) {
  const was = store.say('ear1'), box = h('div.te', {}, write(cx, { id: 'ear5', ask: '지금 귀', hint: '예: 통통 튀는 북소리, 숨소리 같은 목소리, …', rows: 6, max: 400, min: 10 })), old = h('section.te-o', { hidden: true }, h('h2', {}, '첫 시간의 귀'), h('p', {}, was || '첫 시간에 쓴 글이 이 기기에 없습니다. 그때 냈다면 선생님이 가지고 계십니다. 첫 시간에 없었다면 짝의 글과 견주어 보세요.')), after = h('p.then', { hidden: true }, '소리는 그때와 똑같습니다. 달라진 것은 무엇인가요?'), b = h('button.btn', { type: 'button', on: { click: () => open() } }, '첫 시간에 쓴 글과 견주기'), t = box.querySelector('textarea');
  const open = () => { old.hidden = after.hidden = false; b.hidden = true; box.classList.add('two'); queueMicrotask(() => cx.stage.bench.querySelector('.sub')?.remove()); }, face = () => { b.disabled = t.value.trim().length < 10; }; t.addEventListener('input', face); face(); box.prepend(old); if (store.seen(cx.key) && t.value.trim().length >= 10) open(); return [box, after, h('div.row', {}, b)];
}
/* 네 시간 동안 한 문장씩 써 둔 것을 증거로 다시 꺼내 놓는다 */
const trail = () => { const L = [1, 2, 3, 4].map((n) => [n, store.say(`turn${n}`)]).filter((x) => x[1]); return h('div.tl', {}, h('h2', {}, '내 생각을 바꾼 소리'), L.length ? h('ol', {}, L.map(([n, t]) => h('li', {}, h('b', {}, `${n}차시`), h('span', {}, t)))) : h('p', {}, '이 기기에는 앞 차시에 쓴 문장이 없습니다. 기억나는 소리 하나를 떠올려 보세요.')); };
const force = (cx) => { const a = store.pick('force1'), p = h('p.then', { role: 'status' }), was = (t) => `첫 시간에는 ‘${t}’${josa(t, '을', '를').slice(-1)} 골랐습니다.`, face = (v) => { p.textContent = FORCES[a] === undefined ? '' : v === undefined ? was(FORCES[a]) : String(v) === String(a) ? '첫 시간과 같은 생각입니다. 이제는 증거를 댈 수 있나요?' : was(FORCES[a]) + ' 무엇이 생각을 옮겼나요?'; }; face(store.pick('force5')); return [vote(cx, { id: 'force5', opts: FORCES, after: face }), p, write({ ...cx, done: () => {} }, { id: 'because', ask: '그렇게 생각하게 한 소리나 사건 하나를 들어 써 보세요.', hint: '예: 심의에 막힌 〈왜 불러〉. 소리는 그대로인데 들을 수 없게 되었다.', rows: 3 })]; };

const CLASS = { pan: null, bare: 1, ask: '우리 반의 아리랑을 1896년 옆에 놓아 봅시다.', sub: '모두 함께 한 번 부릅니다. 그 소리를 원통의 소리로 바꾸어, 130년 전 두 사람의 노래에 이어서 듣습니다.', tip: '3분쯤 더 걸립니다. 시간이 남을 때만 하세요. 학생 화면에는 나오지 않습니다. 마이크는 단추를 누를 때만 켜지고, 녹음은 저장되지 않습니다. 듣고 나서 “130년 뒤의 사람은 우리 소리에서 무엇을 들을까?”를 물어보세요.', wall: () => h('p.cl-y', { 'aria-hidden': 'true' }, h('span', {}, '1896'), h('span', {}, String(new Date().getFullYear()))), build: (cx) => [choir(cx, LOC), h('p.credit', {}, CREDIT)] };
const FIN = [
  { pan: ['p22', 'ari'], plain: 1, nostrip: 1, lock: 1, ask: '첫 시간의 그 소리입니다. 지금 들리는 것을 모두 적어 보세요.', sub: '첫 시간에 쓴 글은 다 적은 뒤에 보여 줍니다.', tip: '마무리와 제출은 모두 6분. 바쁘면 다음 화면의 금 긋기를 건너뛰세요. 두 글을 나란히 놓고 새로 생긴 낱말에 동그라미를 치게 하세요. 달라진 것은 노래가 아니라 듣는 사람입니다. 기기에 첫 글이 없는 학생에게는 1차시에 낸 글을 보여 주세요.', build: twoEars },
  { ask: '금을 다시 그어 보세요.', get sub() { return store.pick('cut1') ? '점선은 첫 시간에 그은 금입니다. 그 자리에 그대로 두어도 됩니다.' : '가장 크게 달라졌다고 느끼는 자리에 금을 하나 그으세요. 정답은 없습니다.'; }, nounder: 1, tip: '금이 옮겨 간 학생에게 “무엇을 듣고 옮겼나요?”를 물어보세요.', build: (cx) => walkRule(cx, STOPS, { id: 'cut5', before: 'cut1', need: 3 }) },
  { bare: 1, ask: '노래를 바꾸는 건 누구일까요?', wall: trail, tip: '1차시에 칠판에 적어 둔 반의 생각과 견주어 보세요. 하나로 모을 필요는 없습니다.', build: force },
];

/* 바로 앞에서 '생각을 바꾼 소리'를 이미 썼으므로, 마지막 한 문장은 내일 들을 노래로 넘긴다 */
const END = endRoom(5, { ask: '자주 듣는 노래에서 이제 무엇부터 들을까요?', hint: '예: 요즘 듣는 노래의 저음. 걷는지, 길게 깔리는지 먼저 들어 보고 싶다.' });
END.says[0].label = '5차시 다음에 들어 볼 것'; Object.assign(END.scenes[0], { sub: '노래 하나를 떠올리고, 네 연주자 가운데 누구를 따라가 볼지 한 문장으로 적어 보세요.', tip: '두세 명의 문장을 읽고, 그 가운데 한 노래의 첫 30초를 함께 들어 보세요.' });

export const L5 = [
  {
    id: 'y2023', lesson: 5, year: 2023, when: '2023년', title: '킥 두 개', pan: 'p22', look: 'p22', qs: [Q1001, Q1002], says: [{ id: 'shy', label: '〈Super Shy〉의 북과 목소리', get: () => SHY[store.pick('shy')] || '' }],
    scenes: [
      { ask: '두 판의 킥을 따라 두드려 보세요.', body: '킥이 들릴 때만 단추를 두드리세요. 잘되면 발로 네 박을 밟으면서 두드려 보세요.', sub: '킥은 발로 밟아 치는 큰북, 북 가운데 가장 낮은 ‘쿵’입니다.', tip: '2023년 방은 모두 6분. 이 차시의 ‘화면을 내려놓는 1분’입니다. 칠판에서 ‘나’를 틀고 반 전체가 책상을 두드리면 서로 어긋나는 자리가 들립니다.', wall: kick, build: (cx) => choice(cx, Q1001) },
      { ask: '어디서 갈라질까요?', sub: '빠르기도, 다른 연주자도 똑같습니다. 킥만 다릅니다.', tip: '두드린 자리가 흩어진 학생에게는 ‘킥만’으로 두 마디만 다시 두드리게 하세요.', wall: kick, build: (cx) => choice(cx, Q1002) },
      { films: recs('shy'), ask: '진짜 음반에서 그 킥을 찾아보세요.', body: '방금 익힌 ‘나’의 킥을 이 노래에 대고 책상에 두드려 보세요.', tip: '채점하지 않습니다. “이 목소리를 1987년 발라드처럼 힘껏 불렀다면?”을 이어서 물어보세요.', build: shy },
    ],
  },
  {
    id: 'y2026', lesson: 5, year: 2026, when: '2026년', title: '전통을 데려오는 길', pan: null, look: 'y2026', qs: [Q1101, Q1102], says: [{ id: 'kpop5', label: '어디까지 한국 대중음악일까', get: lineSay }, { id: 'def', label: '한국 대중음악에 대한 나의 정의' }],
    scenes: [
      { bare: 1, ask: '2026년 노래 속으로 아리랑이 들어왔습니다.', sub: 'BTS 〈Body to Body〉의 한 대목입니다. 1896년 녹음, 우리가 아는 아리랑과 견주어 들어 보세요.', tip: '2026년 방은 모두 8분. 1차시의 두 아리랑을 떠올리게 하세요. 영상이 막히면 칠판에서 이 대목을 함께 들려주세요.', wall: threeWall, build: (cx) => [choice(cx, Q1101), h('p.credit', {}, CREDIT)] },
      { films: recs('tiger'), ask: '이번에는 판소리가 밴드를 만났습니다.', sub: '녹음을 가져오지 않고, 소리꾼과 연주자가 함께 새로 연주했습니다.', tip: '빈자리도 편곡입니다. 다음 방에서 자기 판을 짤 때 네 자리를 다 채우지 않아도 된다는 것을 미리 알려 주세요.', build: (cx) => { return choice(cx, Q1102); } },
      { bare: 1, ask: '어디까지 한국 대중음악일까요?', sub: '다섯 가운데 셋 이상을 골라 안팎으로 갈라 보세요. 정답은 없습니다. 2026년 12월 현재의 이야기입니다.', tip: '3분. 셋만 갈라도 충분합니다. 모자라면 이 화면은 손 들기로 하고 다음 화면의 한 문장만 쓰게 하세요. 짝과 다르게 가른 노래 하나를 골라, 서로 무엇을 보고 갈랐는지 말하게 하세요.', wall: sort, build: (cx) => cx.line },
      { bare: 1, ask: '나는 한국 대중음악을 이렇게 정합니다.', tip: '세 명쯤 읽게 한 뒤, 그 정의로는 들어가지 못하는 노래를 반 친구들이 찾아보게 하세요.', wall: map, build: (cx) => [mirror(cx), write(cx, { id: 'def', ask: '나의 정의 한 문장', hint: '예: 한국 대중음악은 … 노래다. 그래서 …은 들어가고 …은 들어가지 않는다.', rows: 4 })] },
    ],
  },
  {
    id: 'make', lesson: 5, when: '나의 판', title: '나의 판', pan: null, look: 'mine', says: [{ id: 'my-want', label: '나의 판: 누가 어디서 들을 노래', get: wantSay }, { id: 'my-pan', label: '나의 판: 모은 연주자', get: panSay }, { id: 'my-mate', label: '나의 판: 짝이 귀로 맞힌 결과', get: mateSay }, { id: 'my-fix', label: '나의 판: 짝에게 들려준 뒤 바꾼 것', get: fixSay }, { id: 'my-name', label: '나의 판: 이름' }, { id: 'my-why', label: '나의 판: 이렇게 짠 까닭' }],
    scenes: [
      { bare: 1, ask: '이제 여러분이 판을 짭니다.', sub: '먼저 들을 사람을 정하세요. 누가 듣느냐에 따라 부를 연주자가 달라집니다.', tip: '나의 판은 모두 20분. 이 화면은 3분 안에 끝냅니다. ‘모두’보다 한 사람을 정한 학생이 고르기 쉽습니다.', wall: wantWall, build: want },
      { ask: '네 자리에 누구를 앉힐까요?', tip: '8분. 멜로디는 누구를 앉혀도 아리랑입니다. 무엇을 바꾸면 느낌이 가장 크게 달라지는지 돌아다니며 물어보세요.', wall: tray, build: board },
      { kind: 'blind', nostrip: 1, nounder: 1, ask: '', tip: '5분. 둘씩 짝을 지어 화면을 바꿉니다. 홀수면 한 모둠은 셋이서 합니다. 어두운 화면이 짝의 차례, 밝은 화면이 주인의 차례입니다.', build: relay },
      { ask: '판에 이름을 붙이세요.', nostrip: 1, tip: '4분. 모자라면 이름만 짓고 까닭은 짝에게 말로 하게 하세요. 인쇄한 포스터를 칠판에 연표처럼 붙이면 어느 시대 사람이 가장 많이 불려 왔는지 한눈에 보입니다.', build: finish },
    ],
  },
  { id: 'fin', lesson: 5, when: '마무리', title: '마무리', pan: null, look: 'p22', says: [{ id: 'ear5', label: '지금 귀: 2023년 판에서 들리는 것' }, { id: 'cut5', label: '가장 크게 달라졌다고 느낀 자리(5차시)', get: () => { const c = store.pick('cut5'); return c ? `${c[0]}년과 ${c[1]}년 사이` : ''; } }, { id: 'force5', label: '노래를 바꾸는 것(5차시)', get: () => FORCES[store.pick('force5')] || '' }, { id: 'because', label: '그렇게 생각하게 한 소리나 사건' }], get scenes() { return window.Classroom?.teacher ? [...FIN, CLASS] : FIN; } },
  END,
];
