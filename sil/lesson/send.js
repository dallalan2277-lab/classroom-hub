// 제출: 1~n차시에 한 것을 선생님께 보내요. baroque/src/ch/check.js의 send를 옮겨 왔어요(커밋 4c05e02의 것). [S3] 표시가 붙은 곳만 달라요. 네 차시가 함께 써요
import { $, $$, esc } from './ui.js';
import { total, submit, flying, sign, todo, LESSON, WHERE } from './submit.js';
import { met } from './words.js';

// ask 한 문장으로 답할 물음, pic(A) 제출 화면에 걸 오늘의 조각
export const send = (n, { ask, pic, memo }) => ({ name: '제출', check: true, memo, run(A) {
  const s = n - 1, t = total(A, n); pic(A); // [S5] 넷째 제목에서는 이름('모두')을 빼요. '4차시 모두 여기까지 했어요'가 네 차시를 다 했다는 말로 읽혀요
  const state = () => { const x = $('#st'), o = A.D.sent[n]; if (x) x.textContent = !o ? '' : o === sign(A, n) ? '선생님께 보냈어요.' : '보낸 뒤에 고친 내용이 있어요. 다시 보내기를 눌러 주세요.'; };
  A.say(`<h2>${n === 4 ? '4차시' : LESSON[s]} <br>여기까지 했어요.</h2><p class="sc"><b>${t.score}</b> / ${t.total} <span>귀로 맞힌 것</span></p><p>처음 고른 답으로 세었어요. ${t.left ? '' : '모두 해 보았어요.'}</p><label class="fld"><span>${ask}</span><textarea id="note" maxlength="300" placeholder="한 문장이면 충분해요">${esc(A.D.note[n] || '')}</textarea></label><p id="st" role="status"></p>${t.left ? `<p class="todo">아직 안 한 것: ${todo(A, n).map((x) => `<button type="button" data-w="${x.join(' ')}">${esc(WHERE[x.join(' ')])}</button>`).join(' ')}</p>` : ''}<details class="met"><summary>지금까지 만난 말</summary>${met(n)}</details>`, { cls: 'form' }); $$('[data-w]').forEach((b) => { const [c, k] = b.dataset.w.split(' '); b.onclick = () => { A.to = [c, A.ch]; A.go(c, +k); }; }); /* 다 하고 나오면 제출로 돌아와요(gate.js) */ const x = $('#note'); x.oninput = () => { A.D.note[n] = x.value; A.store.save(); state(); if (A.D.sent[n] && !flying(n)) nx(); }; state();
  const w = $('#lsay .met'); w.ontoggle = () => { if (w.open) w.scrollIntoView({ block: 'start' }); }; // 좁은 화면에서 펼친 말이 아래로 숨지 않게
  const nx = () => { const o = A.D.sent[n], old = !!o && o !== sign(A, n); if (old) { A.skip('이어서 하기', () => A.next()); A.main('다시 보내기', go); } else { A.skip('다시 보내기', go); A.main('이어서 하기', () => A.next()); } }, // 보낸 뒤에 고쳤으면 다시 보내기가 큰 단추예요
    first = () => { A.main('선생님께 보내기', go); A.skip('나중에 보내기', () => A.next()); };
  const go = (again) => {
    const g = A.gen; let fin = false; A.skip(); A.where(''); A.main('보내는 중', () => {}, false); const late = A.later(25000, () => { if (!fin && A.gen === g) { A.where('답이 늦어요. 잠시 뒤 다시 보내 보세요.'); A.main('다시 보내기', () => go(true)); A.skip('나중에 보내기', () => A.next()); } });
    submit(A, n, again === true).then((r) => { fin = true; clearTimeout(late); if (A.gen !== g) return; state(); if (r.ok) { nx(); A.where(r.teacher ? '교사 모드라 보내지 않았어요. 학생 화면에서는 선생님께 보내져요.' : r.offline ? '연습 화면이라 보내지 않았어요. 답은 이 기기에만 남아 있어요.' : ''); } else { A.main('다시 보내기', go); A.skip('나중에 보내기', () => A.next()); A.where(r.error || '보내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'); } });
  }; if (flying(n)) go(); else if (A.D.sent[n]) nx(); else first();
} });
