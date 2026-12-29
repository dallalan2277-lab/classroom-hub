// 1차시 제출. baroque/src/ch/check.js에서 옮겨 왔어요(커밋 4c05e02의 것)
import { Weave } from '../scenes.js';
import { PAL } from '../pal.js';
import { send } from '../send.js';

// 제출 화면에는 이번 차시에 내가 만든 조각이 걸려요
const mineAir = (A) => { const C = PAL.blank.col, W = A.scene = new Weave({ col: C, sx: .8, span: 40, y0: 60.5, ky: .1, fade: .3, show: 1, showTo: 1, live: false, pre: true }); W.knit([50, 49, 47, 45, 43].map((m, i) => [m, i === 4 ? 2.2 : 1.4]), 78); A.view({ at: [-3.1, .1, 0], w: 8.6, h: 4.4, yaw: .12, pitch: .05 }); };
export default { name: '1차시 제출', pal: PAL.blank, steps: [send(1, { ask: '내 음은 그대로인데 느낌이 바뀐 까닭은 무엇일까요?', pic: mineAir, memo: ['3분, 태블릿에서 각자', '내 음은 그대로인데 왜 느낌이 바뀌었나요?', '“베이스가 움직여서요”면 충분해요.', '한 문장은 말로 하고 보내기만 해요.'] })] };
