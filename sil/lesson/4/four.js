// 반대쪽 끝을 잡은 넷: 네 곡을 몇 초씩 다시 듣고 모아요. 점수 없음
// baroque/src/ch/check.js의 four를 옮겨 왔어요(커밋 4c05e02의 것). [S5] 표시가 붙은 곳만 달라요
import { Hum, load, quiet, play, events, mix, al, hex, $, $$ } from '../act.js';
import { Weave, Stack, Strands, Rope, line } from '../scenes.js';
import { SPRING, CANON, FUGUE, DIDO } from '../data/score.js';
import { FORM } from '../submit.js';
import { PAL } from '../pal.js';

// [S5] 네 가닥: 지금까지 내 실을 물들인 네 색(순서 파일의 자주, 쪽, 치자, 쑥)이에요. 맨 아래가 베이스예요
const DYES = ['#6b1d44', '#1b4fa8', '#f1b512', '#a9cc3f'];
class Ends extends Hum {
  constructor(...a) { super(...a); this.c4 = DYES.map((h) => al(hex(h), 1)); }
  at(i) { return this.y + (i - (this.n - 1) / 2) * .9; }
  draw(L) { const add = this.b.add; let k = 0; this.b.add = (...a) => { a[7] = this.c4[k++]; return add.apply(this.b, a); }; try { super.draw(L); } finally { this.b.add = add; } }
}

const springU = (b) => (b < 108 && b >= 51.5 ? 0 : 1);
// 곡마다 그 활동의 벽 색과 조각으로 돌아가요
const G = DIDO.v[4], CN = CANON.line, FOUR = [
  { t: FORM[0], w: '디도의 탄식', d: '되풀이되는 베이스가 음악을 붙들고 있었어요.', p: PAL.dido, from: 22, end: 38, bpm: 108, ids: ['of', 'hf', 'o8'], parts: [{ n: DIDO.v[0], id: 'of', v: .36, bus: 'up' }, { n: G, id: ['hf', 'o8'], v: [.62, .36], bus: 'low' }], make(A) { const v = [line(DIDO.v[0], .3, .3), line(G, .5, .3)], W = A.scene = new Weave({ col: PAL.dido.col, sx: .5, ds: .04, y0: 62, ky: .118, wave: .4, show: 1, showTo: 1, live: false }), f = (t) => [v[1](t), v[0](t)]; A.wide(W, { h: 4.6, y: .05, right: 1.2, yaw: .08 }); W.to(37.9, f); return (b) => W.to(b, f); } },
  { t: FORM[1], w: '파헬벨 카논', d: '조금 전의 내가 따라와 지금의 나와 함께 연주했어요.', p: PAL.canon, from: 4, end: 18, bpm: 100, ids: ['o8'], parts: [0, 1].map((k) => ({ n: CN.filter((x) => x[0] < 24).map((x) => [x[0] + k * 8, x[1], x[2]]), id: 'o8', v: [.46, .38][k], bus: ['up', 'in'][k] })), make(A) { const C = PAL.canon.col, f = line(CN, .22), W = A.scene = new Stack({ col: C, mel: (b) => f(b), keep: 2 }); W.tint = (k) => [C.three, C.two, C.top][k % 3]; W.upto = 18; W.lift = 2; A.view({ at: [0, .25, -.6], w: 8.6, h: 3.9, yaw: .1, pitch: .16 }); return (b) => { W.upto = Math.max(.01, b); }; } },
  { t: FORM[2], w: '푸가 사단조', d: '다른 목소리가 높이를 바꾸어 같은 멜로디로 대답했어요.', p: PAL.fugue, from: 14, end: 28, bpm: 92, ids: ['o8'], parts: FUGUE.v.map((n, i) => ({ n, id: 'o8', v: .42, bus: 'satb'[i] })), make(A) { const W = A.scene = new Strands({ col: PAL.fugue.col, v: FUGUE.v.map((n) => line(n, .14, .02)), y0: 66, ky: .1, sx: .4, back: 24, t: 28 }); W.dye = [[0, 0, 17.5, 1], [1, 20, 37.5, 1]]; A.wide(W, { h: 4.3, y: .2, right: 1.1, yaw: .1, pitch: .05 }); return (b) => { W.t = b; }; } },
  { t: FORM[3], w: '비발디 봄', d: '혼자 연주하던 사람에게 모두가 돌아왔어요.', p: PAL.spring, from: 101, end: 115, bpm: 104, ids: ['o8', 'o4', 'hf'], parts: [{ n: SPRING.v[0], id: 'o8', v: .46, bus: 'up' }, { n: SPRING.v[1], id: ['o8', 'o4'], v: [.34, .16], bus: 'tu1' }, { n: SPRING.v[2], id: 'o8', v: .32, bus: 'tu2' }, { n: SPRING.v[3], id: 'o8', v: .32, bus: 'tu3' }, { n: SPRING.v[4], id: ['hf', 'o8'], v: [.55, .4], bus: 'low' }], make(A) { const s = line(SPRING.v[0], .1, .3), a = line(SPRING.v[1], .1, .3), W = A.scene = new Rope({ col: PAL.spring.col, sx: .36, back: 24, y0: 78, u: springU, path: (b) => { const x = s(b); return x == null ? a(b) : x; }, t: 115 }); A.wide(W, { h: 4.3, y: -.35, right: 1.1, yaw: .12, pitch: .06 }); return (b) => { W.t = b; }; } }
];
export default { name: '반대쪽 끝을 잡은 넷', pal: PAL.blank, steps: [
  { name: '반대쪽 끝을 잡은 넷', memo: ['2분, 칠판에서 다 같이', '네 곡에서 반대쪽 끝을 누가 잡고 있었나요?', '디도는 되풀이되는 베이스, 카논은 조금 전의 나, 푸가는 다른 목소리, 봄은 모두예요.', '칠판에서 네 곡을 한 번씩만 누르고 넘어가요.', '바로 다음 활동의 보기 네 개가 이 이름들이에요.'], run(A) {
    A.scene = new Ends(A, A.pal2.col, { y: -.1, n: 4 }); A.view({ w: 8, h: 4.6 }); FOUR.forEach((f, i) => A.mark('f' + i, f.t, { cls: 'nt', at: () => [0, A.scene.at(i) + .27, 0] })); /* [S5] */ A.say('<h2>반대쪽 끝을 잡은 넷</h2><p>반대쪽 끝을 잡은 것은 곡마다 달랐어요. 처음 듣는 곡으로 가기 전에 <b>실을 하나씩 건드려</b> 다시 들어 보세요.</p>'); /* [S5] 네 차시로 나뉘어서 '세 시간 동안'을 뺐고, 실을 만지게 했어요 */
    const P = A.play(`<div class="row" role="group" aria-label="다시 들을 곡">${FOUR.map((f, i) => `<button type="button" class="opt snd" data-f="${i}">${f.t}</button>`).join('')}</div>`), B = $$('.opt', P); let cur = -1, draw = null; const stop = () => { A.seq && A.seq.stop(); B.forEach((b) => b.classList.remove('run')); };
    B.forEach((b, i) => { b.onclick = () => { const same = cur === i && A.seq && A.seq.run; stop(); if (same) return; const f = FOUR[i]; if (cur !== i) { cur = i; A.wd = null; A.unmark(); A.ptr = null; $('#hit').style.cursor = ''; /* [S5] */ A.paint(f.p); draw = f.make(A); A.say(`<h2>${f.t}</h2><p>${f.w}. ${f.d}</p>`); } b.classList.add('run'); quiet(load(A, ...f.ids).then(() => play(A, { bpm: f.bpm, end: f.end, events: events(f.parts), onend: stop }).start(f.from, .2))); }; }); A.oncut = stop; A.tick = () => { if (A.seq && A.seq.run && draw) draw(A.seq.raw); }; A.main('다음', () => { stop(); A.paint(A.pal2); A.main('다음', () => {}, false); A.later(450, () => A.next()); }); /* [S5] 실로 돌아가기 전에 벽의 색을 먼저 되돌려요 */
    // [S5] 단추 대신 네 가닥 가운데 하나를 건드려도 그 곡이 들려요
    A.ptr = { down: (e) => { const y = A.cam.hit(e.u, e.v, 0)[1], k = FOUR.map((f, i) => [Math.abs(A.scene.at(i) - y), i]).sort((a, b) => a[0] - b[0])[0]; if (k[0] < .5) B[k[1]].onclick(); } }; $('#hit').style.cursor = 'pointer'; A.off.push(() => { $('#hit').style.cursor = ''; });
  } }
] };
