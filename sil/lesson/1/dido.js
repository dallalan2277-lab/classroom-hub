// 버티기 (퍼셀 디도의 탄식): 버티면 베이스가 집에 와요
// baroque/src/ch/dido.js의 첫 단계를 옮겨 왔어요(커밋 4c05e02의 것). [S3] 표시가 붙은 곳만 달라요. 반음 펴기는 옮기지 않고, 사이 채우기와 돌아오는 자리는 2차시예요(계획)
import { Weave } from '../scenes.js';
import { hold, load, quiet, play } from '../act.js';
import { term } from '../words.js';
import { PAL } from '../pal.js';
import { composer, memos } from '../talk.js';
import { unveil } from './air.js';

const pal = PAL.dido, HI = 74, DOWN = [55, 54, 53, 52, 51, 50];
const even = (m) => ({ 48: 1.35, 52: 1.25, 53: .75 }[m] || 1); // baroque/src/ch/fill.js의 것: 낮은 음마다 크기가 고르게
const weave = (o) => new Weave({ col: pal.col, sx: 1.02, span: 12, y0: 62, ky: .118, wave: .55, ...o });
const VIEW = { h: 4.1, y: .05, right: 1.6, yaw: .08, pitch: .04 };

export default { name: '버티기', work: '퍼셀 디도의 탄식', pal, hi: HI, ...composer('dido'), steps: [
  { name: '버티기', memo: ['5분, 태블릿에서 각자, 점수 있음', '언제 가장 팽팽했나요? 누가 와서 풀어 주었나요?', '마지막 바로 앞에서 가장 팽팽하고, 베이스가 레에 닿는 순간 풀려요.', '칠판에서 다 같이 듣고 “풀렸다” 싶을 때 손을 내려요.', '멈춘 손가락과 거꾸로예요. 거기서는 못 견딜 때 놓고, 여기서는 편안해질 때까지 버텨요. 풀린 뒤 세 박 안에 놓아야 맞은 것으로 남아요. 반음은 “건반에서 바로 옆 음”이라고만 말해도 돼요.', ...memos('dido', 'opera')], run(A, S) {
    const W = A.scene = weave({ T: 0, fix: true, span: 60, fade: .4, pre: true, veil: true, loop: 'hi' }); let up = null, idx = -1, done = false, go = false, late = false, turn = 0; W.hi = W.ch0 = HI; A.wide(W, VIEW); A.pre('o8', 'hf');
    A.say(`<h2>이번에는 편안해질 때까지 버텨요.</h2><p>내 음은 팽팽해졌다가 언젠가 풀려요. <b>풀렸다</b>고 느낀 순간 바로 손을 놓으세요. 처음 놓은 자리가 점수로 남아요.</p>`);
    const end = () => { up && up.stop(); up = null; A.seq && A.seq.stop(); W.run = go = false; }, bass = (a, b) => { const r = []; for (let i = Math.max(0, Math.ceil(a - 1e-6)); i < b - 1e-6 && i < 6; i++) { const d = i === 5 ? 30 : 1; r.push({ b: i, m: DOWN[i], id: 'hf', d, v: .6 * even(DOWN[i]), bus: 'low' }, { b: i, m: DOWN[i], id: 'o8', d: d * .99, v: .55 * even(DOWN[i]), bus: 'low' }); } return r; };
    const h = hold(A, { on: () => { if (done) return; W.clear(); W.T = 0; W.held = true; W.lo = null; idx = -1; late = false; A.where(''); const my = ++turn; /* [S3] 소리를 기다리는 사이에 두 번 누르면 앞 누름은 버려요 */ quiet(load(A, 'o8', 'hf').then(() => { if (!h.held || my !== turn) return; up = S.play('o8', HI, { v: .5, bus: 'up', soft: .12 }); W.run = go = true; play(A, { bpm: 36, end: 60, events: bass }).start(0, .9); })); },
      off: (p, cut) => {
        W.held = false; if (done || !go) return; const k = idx; end(); if (cut) { W.drop(); A.where('잠깐 멈췄어요. 다시 잡고 처음부터 들어 보세요.'); return; } if (k < 2) { W.drop(); A.where('아직 많이 움직이지 않았어요. 더 버텨 보세요.'); return; }
        if (late) { A.ear('home', false, 6); W.drop(); A.where('벌써 풀렸어요. 풀리는 순간을 다시 듣고, 바로 그때 놓아 보세요.'); return; } A.ear('home', k === 5, k); if (k < 5) { W.drop(); A.where(k === 4 ? '지금이 가장 팽팽한 때예요. 한 걸음만 더 버텨 보세요.' : '아직 다 풀리지 않았어요. 조금 더 버텨 보세요.'); return; } done = true; h.stop(); reveal();
      } }); if (A.T) A.skip('그림 보기', () => { h.stop(); end(); done = true; W.clear(); W.T = 0; W.hi = HI; W.knit(DOWN.map((m, i) => [m, i === 5 ? 1.9 : 1.46])); reveal(); });
    A.oncut = () => { h.cut(); end(); }; A.tick = (dt) => { if (A.seq && A.seq.run && go) { const b = A.seq.raw + .02, i = Math.floor(b); if (i !== idx && i >= 0) { idx = Math.min(5, i); W.lo = DOWN[idx]; } if (b > 7) W.run = false; if (b > 8.6 && !late) { late = true; A.where('풀린 지 한참 됐어요. 손을 놓고 다시 들어 보세요.'); } } W.hum += (S.level() - W.hum) * (1 - Math.exp(-dt * 10)); W.flow(dt); };
    const reveal = () => { A.play(); A.where(''); A.tick = () => {}; W.run = false; unveil(A, S, W, DOWN, HI, { sec: 5, view: VIEW, peak: 4 });
      A.say(`<h2>나는 움직이지 않았는데 <br>베이스가 와서 풀어 주었어요.</h2><p>솔에서 레까지 <b>반음씩</b> 내려앉는 베이스예요. 바로크 시대에는 이런 베이스로 <b>탄식</b>, 곧 깊은 슬픔의 한숨을 나타내곤 했어요.</p>${term(['불협화음과 해결', '바로 앞 미♭에서 부딪히고 레에서 풀렸어요.'])}`); A.main('다음', () => A.next()); A.skip('다시 버티기', () => A.go(A.ch, A.st)); };
  } },
] };
