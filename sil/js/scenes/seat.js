// 객석: 자리에 앉으면 극장이 걷히고 다시 실 한 가닥이 남아요. 뜯으면 반대쪽 끝에서 대답이 와요.
import { cl, thread, x, y, z } from '../shape.js'; import { pluck } from '../hands.js';

let turn = 0; // 새로 뜯으면 앞의 대답은 그만둬요
function answer(c) {
  c.note(38, .7, { dur: 5 }); c.note(50, .4, { t: c.S.now + .02, dur: 4 }); const me = ++turn;
  setTimeout(() => { if (me !== turn || c.step.id !== 'end' || c.st.held) return; c.ring(.075); [[57, 0], [62, .26], [65, .52], [64, .78], [62, 1.04]].forEach(([m, t]) => c.note(m, .42, { t: c.S.now + t, dur: 2.6 })); c.poke(4); }, 1500);
}

export default {
  // 세로 화면에서 앉는 동안의 눈은 객석의 높이(.16)에 머물고, 한 가닥이 남으면 처음의 눈으로 돌아가요
  shapes: { last: { ...thread, lift: .16 }, thread },
  steps: [
    { id: 'sit', to: 'last', auto: 5, lag: (i, T, A) => 1 - Math.hypot(x(A, i), y(A, i) + 2, (z(A, i) + 14) * .5) / 14, spread: 1.4 },
    { id: 'end', from: 'thread', auto: 2.4, stay: true, hand: pluck, tip: '실을 다시 뜯어 보세요', plucked: answer,
      now: '<p class="b">객석의 불이 꺼지고<br>실 한 가닥이 남았어요.</p><p class="b">반대쪽 끝은<br>누가 잡고 있을까요?</p><p class="w">여기서 1차시가 이어져요. 프롤로그 시제품은 여기까지예요.</p>' },
  ],
};
