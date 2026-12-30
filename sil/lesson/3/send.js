// 3차시 제출. 그림(mineRing)과 물음은 baroque/src/ch/check.js의 2차시 제출에서 옮겨 왔어요(커밋 4c05e02의 것). [S5] 멜로디를 짓는 활동이 3차시로 와서 함께 왔어요
import { Stack, line } from '../scenes.js';
import { CANON } from '../data/score.js';
import { PAL } from '../pal.js';
import { send } from '../send.js';
import { mel, okD, PACH } from './mine.js';

// 제출 화면에는 이번 차시에 내가 만든 조각이 걸려요: 내 멜로디가 베이스 고리 위로 감겨 올라가요. 아직 안 지었으면 파헬벨의 번호로
const mineRing = (A) => { const L = (A.D.lines || []).filter(okD), D = L.length ? L : [okD(A.D.digits) ? A.D.digits : PACH], f = line(mel(D), .16), g = line(Array.from({ length: 24 }, (_, i) => [i, 1, CANON.ground[i % 8]]), .12), c = PAL.mine.col, W = A.scene = new Stack({ col: { ...PAL.blank.col, dull: c.two }, sx: 1.7, y0: 70, ky: .125, by: 12, keep: 5, step: .0625, mel: (b) => f(b), bass: (b) => g(b), tint: (k) => [c.one, c.two, c.three][k % 3], curl: 1, curlTo: 1, turn: A.still ? 0 : 2, spin: .5 }); W.upto = D.length * 8; W.lift = D.length - 1; A.view({ at: [0, .5, -2], w: 6.4, h: 4.6, yaw: .4, pitch: .3 }); };

// 한 문장으로 답할 물음. '가'가 원본의 것이고 지금 들어 있어요. 고르는 분은 선생님이에요. 바꾸려면 ASK의 글자 하나만 고치면 돼요
//   가 원본의 물음. 내 멜로디 짓기를 되짚어요. 나 친구의 번호를 되짚어요. 다 카논과 푸가를 견주어요
// 2차시의 임시 물음(sil/lesson/2/send.js의 '가')과 '가'가 거의 같아요. 2차시에 그것을 쓰시면 여기는 '다'가 어울려요
export const ASKS = { 가: '내가 만든 멜로디가 조금 전의 나와 어울린 까닭은 무엇일까요?', 나: '친구와 내가 서로 듣지 않고 지었는데도 어울린 까닭은 무엇일까요?', 다: '카논에서 따라오는 목소리와 푸가에서 대답하는 목소리는 무엇이 달랐나요?' };
const ASK = '가', SAY = { 가: ['조금 전의 나와 왜 어울렸나요?', '“같은 베이스 위에 있어서요”면 충분해요.'], 나: ['서로 듣지 않았는데 왜 어울렸나요?', '“같은 베이스와 화음에서 골라서요”면 충분해요.'], 다: ['따라오는 것과 대답하는 것은 무엇이 달랐나요?', '“카논은 끝까지 똑같이, 푸가는 주제만요”면 충분해요.'] };
export default { name: '3차시 제출', pal: PAL.blank, steps: [send(3, { ask: ASKS[ASK], pic: mineRing, memo: ['4분, 태블릿에서 각자', ...SAY[ASK], '한 문장은 말로 하고 보내기만 해요.', '화면의 고리는 학생이 지은 멜로디예요. 번호 여덟 개도 함께 보내져요. 지난 시간에 빠진 학생은 앞 차시의 것이 ‘아직 안 한 것’에 보여요. 하지 않아도 보낼 수 있고, 다 한 뒤에 다시 보내면 돼요.'] })] };
