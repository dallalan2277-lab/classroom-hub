// 2차시 제출. 그림은 baroque/src/ch/check.js의 mineRing을 고리 폭 찾기에 맞게 바꿨어요(커밋 4c05e02의 것). [S4]
import { Stack, line } from '../scenes.js';
import { CANON } from '../data/score.js';
import { PAL } from '../pal.js';
import { send } from '../send.js';
import { bassNotes } from './canon.js';

// 제출 화면에는 오늘 찾은 여덟 박 고리가 걸려요: 베이스는 한 줄로 닫히고 멜로디만 감겨 올라가요. 원본은 쉬지 않고 돌지만, 느린 기기에서 쓸 때 끊기지 않게 한 번 천천히 돌고 멈춰요
const ring = (A) => { const f = line(CANON.line, .16), g = line(bassNotes(3), .12), c = PAL.canon.col, W = A.scene = new Stack({ col: { ...PAL.blank.col, dull: c.two }, sx: 1.7, y0: 70, ky: .125, by: 12, keep: 5, step: .0625, mel: (b) => f(b), bass: (b) => g(b), tint: (k) => [c.three, c.two, c.top][k % 3], curl: 1, curlTo: 1, spin: A.still ? .5 : -.02 }); if (!A.still) { let v = .85; const f0 = W.frame.bind(W); W.frame = (dt, T) => { f0(dt, T); if (!v) return; W.spin += v * dt; v *= Math.exp(-dt * 1.6); if (v < .012) v = 0; }; } W.upto = 24; W.lift = 2; A.view({ at: [0, .5, -2], w: 6.4, h: 4.6, yaw: .4, pitch: .3 }); };

// 한 문장으로 답할 물음은 원본에 없어서 안을 적어 두었어요. 고르는 분은 선생님이에요. 지금은 '가'를 임시로 넣어 두었고, 바꾸려면 ASK의 글자 하나만 고치면 돼요
//   가 고리 폭 찾기를 되짚어요. 나 돌아오는 자리와 고리를 함께 되짚어요. 다 사이 채우기를 되짚어요
export const ASKS = { 가: '조금 전의 내가 지금의 나와 어울린 까닭은 무엇일까요?', 나: '같은 베이스가 자꾸 돌아오는데도 음악이 지루하지 않은 까닭은 무엇일까요?', 다: '숫자만 보고 노래를 받칠 때, 악보에 없어서 내가 정한 것은 무엇이었나요?' };
const ASK = '가';
export default { name: '2차시 제출', pal: PAL.blank, steps: [send(2, { ask: ASKS[ASK], pic: ring, memo: ['4분, 태블릿에서 각자', ASKS[ASK], '“같은 베이스 위에 있어서요”면 충분해요.', '한 문장은 말로 하고 보내기만 해요.', '지난 시간에 빠진 학생은 1차시 것이 ‘아직 안 한 것’에 보여요. 하지 않아도 보낼 수 있고, 다 한 뒤에 다시 보내면 돼요.'] })] };
