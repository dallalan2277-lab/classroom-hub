// 귀로 확인: 가만히 있는 쪽은 어느 끝일까. baroque/src/ch/check.js에서 옮겨 왔어요(커밋 4c05e02의 것). [S3] 봄을 다시 만나는 차시만 바꿨어요
import { Weave, line, tense } from '../scenes.js';
import { AIR, SPRING } from '../data/score.js';
import { PAL } from '../pal.js';
import { listen } from '../listen.js';

const cut = (N, a, b) => N.filter((n) => n[0] < b && n[0] + n[1] > a).map((n) => [Math.max(0, n[0] - a), Math.min(b, n[0] + n[1]) - Math.max(a, n[0]), n[2]]);
// 멈춘 쪽 찾기: 위·아래 어느 끝이 가만히 있나. rep은 한 번 누르면 이어서 들려주는 횟수
export const WHO = [
  { id: 'who1', hi: cut(AIR.v[0], 8, 10.25), lo: cut(AIR.v[3], 8, 10.25), bpm: 48, rep: 2, ans: 0, why: '위의 라가 가만히 있고, 베이스가 파♯에서 레♯까지 내려갔어요. 바흐 에어의 셋째 마디예요.' },
  { id: 'who2', hi: cut(SPRING.v[0], 232.5, 240.5), lo: [[0, 8, 49]], bpm: 88, ans: 1, why: '이번엔 베이스가 도♯에 머물고 위에서 새가 노래해요. 비발디 봄에서 따왔어요. 4차시에 다시 만나요.' },
  { id: 'who3', hi: cut(AIR.v[0], 17.5, 22), lo: cut(AIR.v[3], 17.5, 22), bpm: 46, ans: 2, why: '두 끝이 모두 움직였어요. 에어의 다섯째 마디에서 여섯째 마디로 넘어가는 자리예요.' }
];
export const whoItems = WHO.map((w) => ({ ...w, opts: ['위쪽 끝', '아래쪽 끝', '둘 다 움직인다'], end: Math.max(...w.hi.map((n) => n[0] + n[1])) + .5, banks: ['o8', 'hf'], parts: [{ n: w.hi, id: 'o8', v: .5, bus: 'up' }, { n: w.lo, id: ['hf', 'o8'], v: [.6, .32], bus: 'low' }], hint: { 0: '위의 음만 따라가 보세요. 움직이나요?', 1: '낮은 소리만 따라가 보세요. 움직이나요?', 2: '한쪽은 같은 음에 머물러 있어요.' }, show: (A, S, q) => { const c = A.pal2.col, hi = line(q.hi, .1, .3), lo = line(q.lo, .1, .3), W = A.scene = new Weave({ col: c, sx: 6.4 / q.end, span: q.end + .5, ds: q.end / 420, y0: 63, ky: .085, fade: .01, wave: .4, live: false }); W.to(q.end - .52, (t) => { const a = lo(t), b = hi(t); return [a, b, null, a != null && b != null ? tense(a, b) : 0]; }); W.reveal(1.6); A.view({ at: [-3.1, 0, 0], w: 7.4, h: 4.6, yaw: .1 }); return (b) => [(b - q.end + .52) * W.sx, .3, .3]; } }));

export default { name: '귀로 확인', work: '귀로만 풀어요', pal: PAL.blank, steps: [listen(whoItems, '가만히 있는 쪽은 어느 끝일까요?', '이번에는 실도 숫자도 보이지 않아요. 귀로만 찾아보세요.', ['5분, 태블릿에서 각자, 점수 있음', '위와 아래 가운데 어느 쪽이 가만히 있었나요? 무엇을 듣고 알았나요?', '답은 1번 위쪽 끝(에어), 2번 아래쪽 끝(봄), 3번 둘 다(에어)예요. 3번에서 위쪽이라고 하면 “위의 음만 콧노래로 따라 해 볼까요?” 하고 다시 들려주세요.', '3번은 칠판에서 다 같이 한 번만 들어요.', '다시 듣는 것은 얼마든지 괜찮아요.'])] };
