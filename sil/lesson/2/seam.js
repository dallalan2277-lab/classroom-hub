// 돌아오는 자리 (퍼셀 디도의 탄식): 같은 베이스가 언제 처음으로 돌아오는지 들으며 찾아 눌러요. 점수 문항 seam
// baroque/src/ch/dido.js의 '돌아오는 자리'에서 옮겨 왔어요(커밋 4c05e02의 것). [S4]와 [폭] 표시가 붙은 곳만 달라요.
// 작곡가와 장르 글(S14)은 맨 아래 내보내는 것에 meet, part를 더하면 문을 드나들 때 불려요(sil/lesson/gate.js의 slot)
import { Weave, line } from '../scenes.js';
import { DIDO } from '../data/score.js';
import { Hum } from '../act.js';
import { term } from '../words.js';
import { PAL } from '../pal.js';
import { perform } from '../perform.js';
import { even } from './fill.js';

const pal = PAL.dido, G = DIDO.v[4], FIRST = '들으면서 ‘여기!’를 누르거나 화면을 눌러요.'; // [S4] 시작하기 전에는 무엇을 누를지 보이지 않아서 미리 알려 줘요
// [폭] 맞는 것으로 치는 때(박. 한 박은 0.57초쯤, 한 바퀴는 30박). 원본은 3박 전부터 5박 뒤까지였는데, 너무 빡빡하다는 선생님 말씀(2027-01-01)으로 '실'에서만 넓혔어요
// 앞 6박(3.5초): 한 바퀴를 끝맺는 낮은 레(6박 전. 그 앞의 레는 8박 전에 시작해요)와 솔(4박 전)에서 '돌아왔다'고 듣고 눌러도 맞아요. 뒤 8박(4.6초): 솔, 파♯, 파, 미로 다시 내려가는 것을 알아듣고 누를 때까지 기다려요
// LAST: 노래가 끝나는 자리(116박)에 걸린 다음 이음매. 그 앞 6박부터 누른 것은 찾은 것으로도 헛누름으로도 세지 않아요
const EARLY = 6, LATE = 8, LAST = 120, near = (t, s) => t > s - EARLY && t < s + LATE;
const weave = (o) => new Weave({ col: pal.col, sx: 1.02, span: 12, y0: 62, ky: .118, wave: .55, ...o });

export default { name: '돌아오는 자리', work: '퍼셀 디도의 탄식', pal, steps: [
  { name: '돌아오는 자리', memo: ['5분, 태블릿에서 각자, 점수 있음', '노래 문장은 베이스가 끝날 때 같이 끝났나요?', '노래는 이음매를 넘어 이어질 때가 많아요. 그래서 같은 베이스가 되풀이되는 줄 모르고 듣게 돼요.', '첫 번째 돌아오는 자리(노래 시작 20초쯤)까지만 듣고 그림을 봐요.', '첫 번째는 화면이 알려 줘요. 채점은 두 번째와 세 번째 자리만 해요. 베이스가 돌아오기 3초 반 전부터 4초 반 뒤까지 누르면 찾은 것으로 쳐요. 두 번 다 찾고 헛누름이 세 번 이하면 맞은 것으로 남아요. 두 번째(no trouble)는 노래와 베이스가 함께 시작해서 알아채기 쉬워요. 소리가 꺼진 기기에서는 베이스를 그림으로 보여 주고, 그림을 보고 찾았다고 함께 적어요.'], run(A) {
    const v = DIDO.v.map((x, i) => line(x, i === 4 ? .5 : .3, .3)), f = (t) => [v[4](t), v[0](t)], taps = [], from = 0, end = 116, seams = [60, 90]; let done = false, told = false, X = null, was = false, cut = false, wait = true; const show = () => { A.scene = new Hum(A, pal.col, { y: -.2 }); A.view({ w: 8, h: 4.4 }); }; show(); A.pre('of', 'hf', 'o8'); /* [S4] 영상 없이 들을 때 쓸 소리 */
    // [S4] 소리가 안 나는 기기에서는 떨리는 실 대신 베이스와 노래를 그림으로 보여 줘요. 그림을 보고 찾았다고 함께 적혀요
    const seen = (b) => { if (!X && A.mutely && !done) { X = A.scene = weave({ sx: .5, span: 24, show: 1, showTo: 1, live: false, wave: 0, ky: .11 }); A.eyed = true; A.wide(X, { h: 4.6, y: -.15, right: 1.6, yaw: .05, pitch: .03 }); A.where('소리가 나지 않아서 그림으로 보여 줘요. 아래 실이 처음 모양으로 돌아오는 때를 찾아보세요.', false); } if (X && !done) X.to(b, f); };
    A.say(`<h2>베이스는 처음으로 돌아가요. <br>언제일까요?</h2><p>같은 베이스가 다섯 마디마다 되풀이돼요. 첫 번째 돌아오는 자리는 화면이 알려 줘요. <b>그다음 두 번</b>은 스스로 찾아 누르세요. 아무 때나 누르면 헛누름이 돼요. 한 번 끝까지 들은 결과가 점수로 남아요.</p><p>퍼셀의 오페라에서, 사랑하는 사람이 떠난 뒤 여왕 디도가 옆에 있는 벨린다에게 부르는 마지막 노래예요. <br>“내가 땅에 묻힐 때, 나의 잘못이 그대를 괴롭히지 않기를.”</p>`);
    const tap = () => { const b = p.pos(); if (b == null) return; if (b < 27) { A.where('첫 번째는 화면이 알려 줄게요. 잘 들어 보세요.'); return; } if (b < 40) { A.where('맞아요, 여기예요. 다음 두 번은 스스로 찾아보세요.'); return; } if (taps.length && Math.abs(b - taps[taps.length - 1]) < 3) return; taps.push(b); A.where(`${taps.length}번 눌렀어요.`); A.mark('hit', '여기!', { cls: 'tip', at: () => [0, .75, 0] }); A.later(900, () => A.mark('hit', null)); };
    const p = perform(A, { rec: 'dido', live: true, video: true /* [듣기] 가수의 목소리가 영상에만 있어서 이 화면만 영상이 먼저 */, from, end, bpm: 104, label: '노래 듣기', what: '퍼셀 디도의 탄식', parts: [{ n: DIDO.v[0], id: 'of', v: .5, bus: 'up' }, { n: DIDO.v[1], id: 'o8', v: .2, bus: 'in' }, { n: DIDO.v[2], id: 'o8', v: .18, bus: 'in' }, { n: DIDO.v[3], id: 'o8', v: .18, bus: 'in' }, { n: G, id: ['hf', 'o8'], v: [.6, .3], bus: 'low', dyn: (b, m) => even(m) }], draw: (b) => { seen(b); if (!told && b >= 30 && b < 36) { told = true; A.where('지금이에요! 베이스가 처음으로 돌아왔어요.'); A.mark('hit', '처음으로 돌아왔어요', { cls: 'tip halo' /* [S4] 그림 위에서도 읽히게 */, at: () => [0, .75, 0] }); A.later(3200, () => A.mark('hit', null)); } }, tick: (dt, t, b, on) => { if (on && wait) { wait = false; if (A.wt === FIRST) A.where(''); } if (!done) { if (was && !on) { cut = true; A.where('여기까지 들었어요. ‘노래 듣기’를 누르면 이어져요.'); } else if (on && cut) { cut = false; A.where(taps.length ? `${taps.length}번 눌렀어요.` : ''); } was = on; } /* [S4] 듣다가 멈추면(자리 비움 뒤에도) 무엇을 눌러야 이어지는지 알려 줘요 */ if (!done) A.main(on ? '여기!' : '다음', on ? tap : () => A.next(), on); }, done: () => reveal(), focus: true }); A.where(FIRST, false); A.keyFn = (k) => { if (k === ' ' && p.on) { tap(); return false; } }; A.ptr = { down: tap };
    const reveal = () => {
      A.clip && A.clip.free(); done = true; const hit = seams.filter((s) => taps.some((t) => near(t, s))), miss = taps.filter((t) => ![...seams, LAST].some((s) => near(t, s))).length; /* [폭] */ A.ear('seam', hit.length === 2 && miss <= 3, hit.length); A.ptr = null; A.keyFn = null; A.unmark(); A.wd = null; A.play(); A.where('');
      const W = A.scene = weave({ sx: .115, span: 118, fade: .5, ds: .12, live: false, fix: true, wave: 0, show: 1, showTo: 1, seams: [30, 60, 90], ky: .11 }); W.to(end, f); A.view({ at: [-6.7, -.15, 0], w: 13.8, h: 5.8, yaw: 0, pitch: .03, snap: true }); [0, 30, 60, 90].forEach((s, i) => A.mark('s' + i, `${i + 1}`, { cls: 'n2', at: () => [(s + 15 - end) * W.sx, W.Y(38), .3] })); taps.forEach((b, i) => A.mark('t' + (i + 1), '', { cls: 'pin', at: () => [(b - end) * W.sx, W.Y(82), 0] }));
      A.say(`<h2>베이스는 네 번 돌았어요. <br>노래는 이음매를 건너가요.</h2><p>${taps.length ? `두 곳 가운데 ${hit.length}곳을 찾았어요. ${miss ? `헛누름은 ${miss}번이에요. ` : ''}${hit.length === 2 && miss > 3 ? '헛누름이 세 번을 넘어서 점수에는 안 들어가요. ' : ''}` : ''}노래는 베이스가 한 바퀴를 마치기 전에 먼저 들어와 이음매를 건너가곤 해요. 그래서 같은 베이스가 되풀이되는 줄 모르고 듣게 돼요.</p>${term(['바소 오스티나토', '디도는 이 베이스를 끝내 벗어나지 못해요.'])}`); A.main('다음', () => A.next()); A.skip('다시 듣기', () => A.go(A.ch, A.st));
    };
    if (A.T) A.skip('그림 보기', () => { p.stop(); reveal(); });
  } }
] };
