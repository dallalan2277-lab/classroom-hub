// 4차시 제출. 물음은 baroque/src/ch/check.js의 3차시 제출에서 옮겨 왔어요(커밋 4c05e02의 것). 제출을 먼저 하고, 그다음이 마지막 직조(S11)의 자리예요. 직조가 아직 없어도 여기서 차시가 끝나요
import { Rope } from '../scenes.js';
import { PAL } from '../pal.js';
import { send } from '../send.js';
import { U, path, calls } from './spring.js';

// [S5] 제출 화면에는 이번 차시에 내가 만든 조각이 걸려요: 〈봄〉에서 내가 모두를 부른 자리마다 굵어지는 밧줄. 아직 안 불렀거나 다시 열었으면 비발디의 것
const mineRope = (A) => { const m = calls(), H = m && m.u.length > 80 ? m.u : null; A.scene = new Rope({ col: { ...PAL.blank.col, top: PAL.spring.col.top, mid: PAL.spring.col.mid, live: PAL.spring.col.live }, sx: .2, back: 60, step: .2, y0: 78, path: path(), u: H ? (b) => H[Math.max(0, Math.min(H.length - 1, Math.floor(b * 8)))] || 0 : U, t: H ? Math.min(52, H.length / 8) : 121 }); if (innerWidth >= 600) A.mark('whose', H ? '내가 모두를 부른 자리' : '비발디가 모두를 부른 자리', { cls: 'nt', at: () => [-5.2, 1.8, 0] }); /* 누구의 자리인지 적어 둬요. 휴대폰은 밧줄이 글 바로 아래까지 올라와 적을 자리가 없어요 */ A.view({ at: [-5.2, -.2, 0], w: 11.4, h: 4.4, yaw: .1, pitch: .06 }); };

// 한 문장으로 답할 물음. '가'가 원본의 것이고 지금 들어 있어요. 고르는 분은 선생님이에요. 바꾸려면 ASK의 글자 하나만 고치면 돼요
//   가 원본의 물음. 처음 듣는 곡을 되짚어요. 나 〈봄〉을 되짚어요. 다 네 차시를 모두 모아요
export const ASKS = { 가: '처음 들은 세 곡 가운데 하나를 골라 써 보세요. 반대쪽 끝을 누가 잡고 있었는지 어떻게 알아들었나요?', 나: '비발디는 왜 혼자와 모두를 번갈아 불렀을까요? 내가 부른 자리와 견주어 써 보세요.', 다: '베이스, 조금 전의 나, 다른 목소리, 모두. 내 반대쪽 끝을 하나만 고른다면 누구인가요? 까닭도 써 보세요.' };
const ASK = '가', SAY = { 가: ['세 곡 가운데 어느 곡이 가장 알아듣기 쉬웠나요? 왜요?', '“맨 아래가 또 나와서요”, “다른 목소리가 따라 해서요”처럼 귀로 들은 근거면 돼요.'], 나: ['내가 모두를 부른 자리와 비발디가 부른 자리는 어떻게 달랐나요?', '“혼자 있다가 모두가 나오면 더 크게 느껴져서요”면 충분해요.'], 다: ['누구를 골랐나요? 왜요?', '정답은 없어요. 들은 곡에서 까닭을 하나 들면 돼요.'] };
export default { name: '4차시 제출', pal: PAL.blank, steps: [send(4, { ask: ASKS[ASK], pic: mineRope, memo: ['4분, 태블릿에서 각자', ...SAY[ASK], '한 문장은 말로 하고 보내기만 해요.', '화면의 밧줄은 학생이 〈봄〉에서 모두를 부른 자리예요. 다시 열었으면 비발디가 부른 자리가 보여요. 지난 시간에 빠진 학생은 앞 차시의 것이 ‘아직 안 한 것’에 보여요. 하지 않아도 보낼 수 있고, 다 한 뒤에 다시 보내면 돼요.'] })] };
