// 1차시의 문 앞에 뜨는 글. 순서 파일(js/order.js)의 id마다 하나씩이에요
// now 그 자리로 바로 왔을 때, after 그 활동을 마치고 나왔을 때(바로 다음 자리가 활동일 때만 보여요)
import { FIRST } from '../gate.js';
export default {
  air: { now: FIRST, after: '<p class="b">〈에어〉에서 물든 색이<br>내 실에 남았어요.</p><p class="s">매듭은 내가 손을 놓은 자리예요.</p>', chord: [50, 57, 62, 66, 69, 74, 78] },
  dido: { now: '<p class="b">이번에도 베이스가<br>반대쪽 끝을 잡아요.</p><p class="s">퍼셀이 쓴 오페라 속 노래, 〈디도의 탄식〉이에요.</p>', after: '<p class="b">〈디도의 탄식〉에서 물든 색이<br>내 실에 남았어요.</p><p class="s">이제 귀로만 찾아볼까요?</p>', chord: [50, 55, 58, 62, 67, 70, 74] },
  ear1: { now: '<p class="b">이번에는<br>귀로만 찾아요.</p><p class="s">가만히 있는 쪽이 어느 끝인지 들어 보세요.</p>', after: '<p class="b">실도 숫자도 없이<br>귀로만 찾아보았어요.</p><p class="s">실을 당겨 오늘 한 것을 모아 보세요.</p>' },
  send1: { now: '<p class="b">오늘 만진 실을<br>모아 볼까요?</p><p class="s">실을 당기면 오늘 한 것을 선생님께 보낼 수 있어요.</p>', after: '<p class="b">오늘은 여기까지예요.</p><p class="s">다음 시간에 이 실을 이어서 당겨요.</p>' },
};
