// baroque/src/submit.js에서 옮겨 왔어요(커밋 4c05e02의 것). [S3] 네 차시로 다시 나눴어요. 문항의 이름(id)과 화면 이름, 맞는 답은 그대로예요.
// 점수(귀로 처음 고른 답만)와 제출, 인쇄용 기록
import { store, esc } from './ui.js';
import { met } from './words.js';
export const LESSON = ['1차시 붙들기', '2차시 돌아오기', '3차시 대답하기', '4차시 모두']; // [S3]
// 차시마다 채점하는 것: [기록 이름, 화면에 보일 이름, 고른 답을 말로, 맞는 답]
const W3 = ['위쪽 끝', '아래쪽 끝', '둘 다 움직인다'];
export const FORM = ['돌아오는 베이스', '조금 전의 나', '대답하는 다른 목소리', '모두'];
export const BELL = ['같은 음을 다시 연주했다', '벌써 다른 멜로디로 나아가 있었다', '쉬고 있었다'];
export const SLIP = ['두 사람이 동시에 시작하지 않아서', '서로 다른 화음 위에 서게 돼서', '음이 한꺼번에 너무 많이 나와서'];
export const SIGH = ['반음씩 내려앉는 쪽', '펴서 내려오는 쪽', '비슷하다'];
export const ITEMS = [ // [S3] 차시마다 네 묶음. '에어도 걸릴까'(nofit)는 시간이 남을 때 하는 것이라 점수에 넣지 않아요
  [['home', '베이스가 풀어 준 순간', (a) => (a > 5 ? '풀린 뒤에도 계속 잡음' : `${a + 1}번째 음에서 놓음`), '여섯째 음 레'], ['who1', '가만히 있는 쪽 듣기 1 (에어)', (a) => W3[a], W3[0]], ['who2', '가만히 있는 쪽 듣기 2 (봄)', (a) => W3[a], W3[1]], ['who3', '가만히 있는 쪽 듣기 3 (에어)', (a) => W3[a], W3[2]]],
  [['seam', '베이스가 돌아온 자리', (a) => `두 곳 중 ${a}곳`, '두 곳 모두, 헛누름 세 번 이하'], ['ring', '카논은 몇 박 뒤에 겹치면 어울리나', (a) => `${a}박`, '8박']],
  [['bell', '두 번째 방울 때 첫 번째 사람', (a) => BELL[a], BELL[1]], ['why', '한 박 밀면 부딪힌 까닭', (a) => SLIP[a], SLIP[1]], ['ans', '두 번째 목소리의 높이', (a) => ['더 낮게', '같은 높이', '더 높게'][a], '더 낮게'], ['catch', '푸가 주제 붙잡기', (a, x) => `네 번 중 ${a}번${x ? `, 헛누름 ${x}번` : ''}`, '세 번 이상, 헛누름 두 번 이하']],
  [['tutti', '혼자와 모두 가려듣기', (a) => `${a}%`, '80% 이상'], ['un1', '처음 듣는 곡 1 (파사칼리아)', (a) => FORM[a], FORM[0]], ['un2', '처음 듣는 곡 2 (푸가의 기법)', (a) => FORM[a], FORM[2]], ['un3', '처음 듣는 곡 3 (조화의 영감)', (a) => FORM[a], FORM[3]]]
];
export const EXTRA = [[], [], [['nofit', '에어도 몇 박 뒤에 겹치면 어울리나', (a) => (a === 0 ? '맞는 폭이 없다' : `${a}박`), '맞는 폭이 없다']], []]; // [S3] 점수 없이 고른 답만 함께 보내요. [S5] 이 활동을 하는 3차시 묶음에 있어야 해요. 앞 차시 묶음에 있으면, 3차시에서 하는 순간 이미 보낸 앞 차시가 '다시 보내 주세요'로 바뀌어요
// 채점하는 것이 있는 자리: [장, 단계]
const AT = { home: ['dido', 0], who1: ['ear1', 0], who2: ['ear1', 0], who3: ['ear1', 0], seam: ['seam', 0], ring: ['canon', 0], bell: ['marks', 0], why: ['friend', 0], ans: ['fugue', 0], catch: ['fugue', 1], tutti: ['tutti', 0], un1: ['unheard', 0], un2: ['unheard', 0], un3: ['unheard', 0] }; // [S3] 순서 파일의 id. [S5] 친구의 번호(why)는 순서 파일에서 제 줄을 가져요
export const WHERE = { 'dido 0': '버티기', 'ear1 0': '귀로 확인', 'seam 0': '돌아오는 자리', 'canon 0': '고리 폭 찾기', 'marks 0': '표시한 음', 'friend 0': '친구의 번호', 'fugue 0': '주제와 응답', 'fugue 1': '주제 붙잡기', 'tutti 0': '귀로 가려듣기', 'unheard 0': '처음 듣는 곡' }; // [S3] 아직 안 한 것으로 가는 단추의 이름
const uniq = (L) => L.filter((x, i) => L.findIndex((y) => y.join() === x.join()) === i);
export const todo = (A, n) => uniq(ITEMS.slice(0, n).flat().filter(([id]) => !E(A, id)).map(([id]) => AT[id]));
// 차례에 적을 말: 채점하는 단계를 다 했는지
export const mark = (A, ch, st) => { const L = Object.keys(AT).filter((id) => AT[id][0] === ch && AT[id][1] === st); return L.length && L.every((id) => E(A, id)); };
// [S3] 건너뛴 자리인지: '그냥 넘어가기'로 지나간 단계가 있거나, 채점하는 것을 하나라도 안 했을 때(그런 활동은 '했어요'로 치지 않아요)
export const bare = (A, ch) => Object.keys(A.D.skip).some((k) => k.split(' ')[0] === ch) || Object.keys(AT).some((id) => AT[id][0] === ch && !E(A, id));
// [S3] 마친 자리인지. 제출은 정말 보냈고, 보낸 뒤에 고친 것이 없을 때만. stale: 보낸 뒤에 고침
export const did = (D, r) => (r.kind === 'send' ? !!D.sent[r.lesson] && D.sent[r.lesson] === sign({ D }, r.lesson) : !!D.done[r.id]);
export const stale = (D, r) => r.kind === 'send' && !!D.sent[r.lesson] && !did(D, r);
const E = (A, id) => A.D.ear[id], good = (A, id) => !!(E(A, id) && E(A, id).ok);
export function total(A, n) { const L = ITEMS.slice(0, n).flat(); return { score: L.filter(([id]) => good(A, id)).length, total: L.length, left: L.filter(([id]) => !E(A, id)).length }; }
// 고른 답을 말로: 맞았으면 (맞음), 아니면 맞는 답을 함께
const said = (A, [id, , f, right]) => { const e = E(A, id); return e ? `${f(e.a, e.x)} ${e.ok ? '(맞음)' : `(맞는 답: ${right})`}${e.eye ? (e.eye === 2 ? ' (고를 때 소리가 꺼져 있었음)' : ' (소리 없이 그림을 보고 고름)') : ''}` /* [S3] */ : ''; };
// 1~n차시에 한 것을 보낼 모양으로
export function pack(A, n) {
  const D = A.D, t = total(A, n), L = ITEMS.slice(0, n).flat(), a = { '제출 차시': `${n}차시까지`, '차시별 점수': ITEMS.slice(0, n).map((X, i) => { const no = X.filter(([id]) => !E(A, id)).length; return `${i + 1}차시 ${X.filter(([id]) => good(A, id)).length}/${X.length}${no ? `(안 함 ${no})` : ''}`; }).join(' · ') };
  for (const X of L) a[X[1]] = said(A, X) || '안 함'; for (const X of EXTRA.slice(0, n).flat()) if (E(A, X[0])) a[X[1]] = said(A, X); // [S3]
  a['안 한 활동'] = L.filter(([id]) => !E(A, id)).map((x) => x[1]).join(', ') || '없음'; if (D.found.air != null) a['못 견디고 놓은 자리'] = ['레', '도♯', '시', '라', '솔'][D.found.air]; if (n > 1 && SIGH[D.found.sigh]) a['더 탄식처럼 들린 베이스'] = SIGH[D.found.sigh];
  if (n > 1 && D.found.tried) a['들어 본 고리 폭'] = D.found.tried.join(', ') + '박'; if (n > 2) a['내 번호 여덟 개'] = D.digits ? D.digits.join(' ') : '안 만듦'; /* [S3] 짓는 활동이 3차시로 갔어요 */ for (let i = 1; i <= n; i++) a[`${i}차시 한 문장`] = (D.note[i] || '').trim() || '안 씀';
  return { score: t.score, total: t.total, wrong: L.filter(([id]) => E(A, id) && !good(A, id)).map((x) => x[1]), answers: a };
}
// 보낸 뒤에 고쳤는지 알아보는 짧은 표시
export const sign = (A, n) => { const s = JSON.stringify(pack(A, n)); let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 's' + (h >>> 0).toString(36); };
// 같은 차시를 보내는 중이면 새로 보내지 않고 그 답을 기다려요(again: 답이 늦어 다시 보낼 때)
const fly = {}; export const flying = (n) => fly[n] || null;
// [S4] 제출을 마치고 나왔을 때, 정말 보내지는 화면에서 아직 못 보냈으면 할 말(없으면 ''). 뒤에 다음 차시가 이어질 때 문(gate.js)이 써요. 끝 화면(mine.js의 bye)과 같은 글이에요
export const unsent = (D, r) => { const C = window.Classroom; return r.kind !== 'send' || !C || !C.online || C.teacher || did(D, r) ? '' : flying(r.lesson) ? '선생님께 보내는 중이에요.' : stale(D, r) ? '보낸 뒤에 고친 내용이 있어요.<br>차례에서 다시 보낼 수 있어요.' : '아직 선생님께 보내지 않았어요.<br>차례에서 보낼 수 있어요.'; };
export const submit = (A, n, again) => (!again && fly[n]) || (() => { const p = fly[n] = post(A, n).then((r) => { if (fly[n] === p) fly[n] = null; return r; }); return p; })();
async function post(A, n) {
  try { const C = window.Classroom; if (!C) return { ok: false, error: '보내는 도구를 못 불러왔어요. 새로고침해 주세요.' }; const D = A.D, s = sign(A, n), r = await C.submit(pack(A, n)); if (!r || !r.ok) return { ok: false, error: r && r.error }; if (!r.teacher && !r.offline) { D.sent[n] = s; if (D === store.d) store.save(); } return { ok: true, teacher: !!r.teacher, offline: !!r.offline }; } catch (e) { return { ok: false }; }
}
// 학생 인쇄: 지금까지 연 차시까지만(n) 넣어요
export function report(A, n = 4) {
  const D = A.D, s = window.Classroom && window.Classroom.student, w = s && !A.T ? `${esc(s.num)} ${esc(s.name)}` : `학번 (${'&nbsp;'.repeat(14)}) 이름 (${'&nbsp;'.repeat(24)})`;
  return `<h1>바로크: 시대를 직조하다</h1><p>${w}</p>${ITEMS.slice(0, n).map((X, i) => `<h2>${LESSON[i]}</h2><table><tr><th>귀로 알아낸 것</th><th>처음 고른 답</th></tr>${X.map((x) => `<tr><td>${esc(/^un/.test(x[0]) && !E(A, x[0]) ? x[1].replace(/ \(.*$/, '') : x[1]) /* [S5] 처음 듣는 곡의 이름은 답한 뒤에만 */}</td><td>${esc(said(A, x))}</td></tr>`).join('')}</table><p class="ps${D.note[i + 1] ? '' : ' no'}">한 문장: ${esc(D.note[i + 1] || '')}</p>`).join('')}${D.digits && n > 2 ? `<h2>내 멜로디의 번호</h2><p>${D.digits.join(' ')}</p>` : ''}<h2>우리가 만난 말</h2>${met(n)}`;
}
// 교사 모드의 인쇄: 모든 단계의 수업 메모
export const NOTE = ['시간', '물어볼 말', '나올 대답', '늦었으면', '알아 두기', '이어폰이 없으면', '시간이 모자라면', '성취기준', '작곡가', '장르'];
export function plan(CH) {
  return `<h1>바로크: 시대를 직조하다 · 수업 메모</h1><p>답이 적혀 있어요. 학생에게는 보여 주지 마세요.</p>${CH.map((c) => `<h2>${c.no ? c.no + '. ' : ''}${esc(c.name)}${c.work ? ` · ${esc(c.work)}` : ''}${c.lesson ? ` (${c.lesson}차시)` : ''}</h2>${c.steps.map((s) => (s.memo ? `<div class="pn">${c.steps.length > 1 || (s.name && s.name !== c.name) ? `<h3>${esc(s.name || c.name)}</h3>` : ''}${s.memo.map((t, i) => (t ? `<p><b>${NOTE[i]}</b> ${esc(t)}</p>` : '')).join('')}</div>` : '')).join('')}`).join('')}`;
}
