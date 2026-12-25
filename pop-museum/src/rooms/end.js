/* 차시 끝: 한 문장 쓰고 내기 */
import { h } from '../util.js';
import { store } from '../store.js';
import { write } from '../quiz.js';
import { tally, quizzes } from '../submit.js';
export const endRoom = (n, { ask, hint, extra } = {}) => ({
  id: `end${n}`, lesson: n, title: '마치며', when: '마치며', look: null, pan: null,
  says: [{ id: `turn${n}`, label: `${n}차시 내 생각을 바꾼 소리` }],
  scenes: [{
    pan: null, wide: true, kind: 'end', ask: ask || '오늘 들은 소리 가운데 내 생각을 바꾼 것은?', sub: '어떤 소리였고, 왜 생각이 바뀌었는지 한 문장이면 됩니다.', tip: '두세 명이 쓴 문장을 읽고, 그 소리를 칠판 화면에서 다시 들려주세요.',
    build(cx) {
      const Q = quizzes(n), t = tally(n), say = h('p.q-say', { role: 'status' }, store.sent(n) ? '이미 한 번 냈어요. 고쳐서 다시 낼 수 있어요.' : ''), b = h('button.btn', { type: 'button', on: { click: async () => { say.textContent = '보내는 중…'; show(await cx.app.submit(n, b, show)); } } }, store.sent(n) ? '다시 내기' : `${n}차시 내기`), show = (r) => { say.textContent = r === true ? `${n}차시를 냈어요.` : r || ''; if (r === true) b.textContent = '다시 내기'; };
      return [write(cx, { id: `turn${n}`, ask: '', hint: hint || '예: 1936년 판의 저음. 옛날 노래는 느릴 줄 알았는데 걸어가는 것 같았다.', rows: 3 }), extra ? extra(cx) : null,
        Q.length ? h('div.marks', {}, h('p', {}, `귀로 가리기 ${t.score}/${t.total}`), h('ol', {}, Q.map((q, i) => { const a = store.q(q.id); return h('li', { class: a ? (a.ok ? 'ok' : 'no') : '' }, h('button', { type: 'button', on: { click: () => cx.app.go(q.room, q.at) } }, `${i + 1}번 ${a ? (a.ok ? '맞음' : '다시 듣기') : '아직 안 함'}`)); }))) : null, h('div.q-foot', {}, b, say)];
    },
  }],
});

