// 첫 장면: 어둠 속 실 한 가닥. 잡아당겼다 놓으면 떨려요.
import { thread } from '../shape.js'; import { pluck } from '../hands.js';

export default {
  shapes: { thread },
  steps: [
    { id: 'open', hand: pluck, tip: '실을 잡아당겼다 놓아 보세요', chord: [48, 55, 60, 64, 67, 72, 76],
      now: '<p class="b">실에는 끝이 두 개 있어요.<br>한쪽은 내가 잡아요.<br>반대쪽은 누가 잡고 있을까요?</p>' },
  ],
};
