// 모두를 부르는 손 (비발디 봄 1악장): 혼자와 모두를 오가요. 점수 없음. 봄의 얼개와 성부는 tutti.js와 send.js도 여기서 가져가요
// baroque/src/ch/spring.js의 앞부분과 첫 단계를 옮겨 왔어요(커밋 4c05e02의 것). [S5] 표시가 붙은 곳만 달라요
import { Rope, line } from '../scenes.js';
import { SPRING } from '../data/score.js';
import { hold, load, quiet, play, events, cl } from '../act.js';
import { ez } from '../ui.js';
import { PAL } from '../pal.js';
import { composer, memos } from '../talk.js';

const pal = PAL.spring, C = pal.col, V = SPRING.v;
// 봄 1악장의 얼개: [시작 박, 이름, 조, 얼마나 모두인가]
export const MAP = [[0, '모두', '마장조', 1], [51.5, '새', '', 0], [108, '모두', '마장조', 1], [121, '샘물', '모두 여리게', .55], [160, '모두', '나장조', 1], [172.5, '천둥과 번개', '', .75], [220, '모두', '올림다단조', 1], [232.5, '새', '', 0], [260.5, '모두', '마장조로 가는 길', 1], [278.5, '혼자', '', 0], [300.5, '모두', '마장조', 1]], END = 329;
export const U = (b) => { let u = 0; for (const m of MAP) if (b >= m[0]) u = m[3]; return u; };
// 멀리서 볼 때: 앞뒤 몇 박을 고르게 이어 매듭처럼 부풀었다 풀려요
const UT = Array.from({ length: END + 2 }, (_, i) => { let s = 0, n = 0; for (let k = -4; k <= 4; k++) if (i + k >= 0 && i + k <= END) { s += U(i + k); n++; } return ez(s / n); });
export const US = (b) => { const i = cl(Math.floor(b), 0, END), f = cl(b - i); return UT[i] * (1 - f) + UT[i + 1] * f; };
// 비발디가 여리게(piano) 연주하라고 적은 곳: 첫 멜로디의 메아리 두 번, 샘물
const dyn = (b) => ((b >= 12 && b < 24) || (b >= 38 && b < 51.4) || (b >= 121 && b < 160) ? .5 : 1);
export const PARTS = [{ n: V[0], id: 'o8', v: .46, bus: 'up' }, { n: V[1], id: ['o8', 'o4'], v: [.34, .16], bus: 'tu1' }, { n: V[2], id: 'o8', v: .32, bus: 'tu2' }, { n: V[3], id: 'o8', v: .32, bus: 'tu3' }, { n: V[4], id: ['hf', 'o8'], v: [.55, .4], bus: 'low' }].map((p) => ({ ...p, dyn, short: .88 }));
export const path = () => { const s = line(V[0], .1, .3), a = line(V[1], .1, .3); return (b) => { const x = s(b); return x == null ? a(b) : x; }; };
const TB = ['tu1', 'tu2', 'tu3', 'low'];

// [S5] 내가 모두를 부른 자리: 여덟째 박마다 0(혼자)~1(모두). 나오면 부른 횟수가 매듭으로 묶이고, 4차시 제출 화면에 내 밧줄로 걸려요. 다시 열면 비발디의 것이 걸려요
let CALLS = null; export const calls = () => CALLS;
const keep = (H, n) => { CALLS = { u: H.slice(), n }; };

const { pull, meet } = composer('spring'); // [S14] 같은 곡을 두 활동에서 이어 해요. 들어갈 때의 두 문장은 여기, 나올 때의 한 문장은 tutti.js
export default { name: '모두를 부르는 손', work: '비발디 봄', pal, pull, meet, knot: () => (CALLS && CALLS.n ? { d: .2, t: `모두를 ${CALLS.n}번${innerWidth < 600 ? '<br>' : ' '}불렀어요` } : null), steps: [
  { name: '혼자와 모두', memo: ['4분, 태블릿에서 각자', '되짚기 1분: 지난 시간, 푸가에서는 반대쪽 끝을 누가 이어받았죠? 오늘은: 어디에서 모두를 불렀나요? 왜 거기였나요?' /* [S5] 이제 차시의 첫 활동이라 되짚는 말을 더했어요. 임시예요. 고를 안은 .project/stages/S5.md에 있어요 */, '정답은 없어요. “멜로디가 다시 나올 때 불렀어요”라고 하면 비발디와 같은 생각이에요.', '한 학생이 칠판에서 손짓하고 나머지는 “모두”에 주먹을 쥐어요.', '이 화면의 소리는 오르간과 하프시코드예요. 바흐도 비발디의 협주곡을 건반으로 옮겨 연주했어요. 비발디는 첫 멜로디를 크게 한 번, 메아리처럼 여리게 한 번 연주하라고 적었어요. 지난 시간에 빠진 학생도 바로 할 수 있어요. 위의 ‘차례’에서 4차시 ‘혼자와 모두’를 고르게 하세요.' /* [S5] */, ...memos('spring')], run(A, S) {
    const H = [], W = A.scene = new Rope({ col: C, sx: .36, back: 24, y0: 78, path: path(), u: (b) => H[Math.max(0, Math.floor(b * 8))] || 0 }); let on = 0, u = 0, n = 0, grow = false; W.t = 24; A.wide(W, { h: 4.3, y: -.35, right: 1.1, yaw: .12, pitch: .06 }); A.pre('o8', 'o4', 'hf'); CALLS = null; /* [S5] */
    A.say(`<h2>누르면 모두가, <br>놓으면 혼자 연주해요.</h2><p>비발디의 사계 가운데 봄이에요. 손을 눌러 <b>모두를 부르고</b>, 떼어서 <b>한 사람만</b> 남겨 보세요. 어디에서 모두를 부르면 멋질까요?</p>`);
    const set = (x) => { on = x; if (S.on) TB.forEach((k) => S.bus(k).set(x ? 1 : 0, .02)); }, run = () => A.seq && A.seq.run, go = () => quiet(load(A, 'o8', 'o4', 'hf').then(() => { if (run()) return; H.length = 0; set(on); play(A, { bpm: 100, end: 52, events: events(PARTS), onend: () => fin() }).start(0, .4); }));
    const h = hold(A, { on: () => { set(1); n++; if (!run()) go(); if (n === 3) A.skip('다음', () => { keep(H, n); /* [S5] */ A.next(); }); }, off: () => set(0), label: ['모두 부르기', '혼자 남기기'] }); A.oncut = () => h.cut(); if (A.T) A.skip('건너뛰기', () => A.next());
    A.tick = (dt) => { if (!run()) { u += (on - u) * (1 - Math.exp(-dt * 7)); return; } const b = Math.max(0, A.seq.raw), k = Math.floor(b * 8); if (grow) { const g = cl(b / 22); u = g; S.bus('up').set(.4 + .6 * g, .05); TB.forEach((x) => S.bus(x).set(g, .05)); } else u += (on - u) * (1 - Math.exp(-dt * 7)); for (let i = H.length; i <= k; i++) H[i] = u; W.t = Math.max(.01, b); };
    const fin = () => { h.stop(); on = 0; keep(H, n); /* [S5] */ if (S.on) S.level1(); A.oncut = null; A.skip('다시 해 보기', () => A.go(A.ch, A.st)); A.say(`<h2>한 줄로도, 밧줄로도 <br>같은 멜로디예요.</h2><p>바로크 작곡가들은 크게, 여리게도 썼지만 <b class="hl">몇 사람이 연주하는지</b>를 바꾸어서도 차이를 만들었어요. 비발디는 이 맞섬으로 곡 전체를 지었어요.</p>`); A.main('다음', () => A.next());
      const P = A.play('<button type="button" class="opt snd">조금씩 키우면 어떨까요? 실험해 보기</button>'), b = P.querySelector('.snd'), stop = () => { A.seq && A.seq.stop(); grow = false; S.on && S.level1(); b.classList.remove('run'); b.textContent = '조금씩 키우기 다시 듣기'; }; A.oncut = stop;
      b.onclick = () => { if (run()) { stop(); return; } b.classList.add('run'); b.textContent = '멈추기'; quiet(load(A, 'o8', 'o4', 'hf').then(() => { H.length = 0; grow = true; u = 0; S.bus('up').set(.4, .01); TB.forEach((k) => S.bus(k).set(0, .01)); play(A, { bpm: 100, end: 24.4, events: events(PARTS.map((p) => ({ ...p, dyn: null }))), onend: () => { stop(); A.say(`<h2>한 번에 바뀌는 것과 <br>조금씩 커지는 것</h2><p>방금 들은 것은 <b>실험</b>이에요. 한 사람에서 모두까지 조금씩 키웠어요. 비발디의 악보에는 이렇게 적혀 있지 않아요.</p><p>비발디는 이 자리에서 사람 수를 한꺼번에 바꾸었어요. 두 가지가 어떻게 다르게 들렸나요?</p>`); } }).start(0, .4); })); }; };
  } }
] };
