// 2장 내려앉는 바닥 (퍼셀 디도의 탄식): 버티면 베이스가 집에 와요. 숫자만 보고 채우고, 돌아오는 자리를 느껴요
import { Weave, line } from '../scenes.js';
import { DIDO } from '../data/score.js';
import { hold, load, quiet, play, Hum } from '../act.js';
import { cl, $$ } from '../ui.js';
import { term } from '../words.js';
import { PAL } from '../pal.js';
import { perform } from '../perform.js';
import { unveil } from './air.js';
import { SIGH } from '../submit.js';
import fill, { even } from './fill.js';

const pal = PAL.dido, HI = 74, DOWN = [55, 54, 53, 52, 51, 50], G = DIDO.v[4];
const weave = (o) => new Weave({ col: pal.col, sx: 1.02, span: 12, y0: 62, ky: .118, wave: .55, ...o });
const VIEW = { h: 4.1, y: .05, right: 1.6, yaw: .08, pitch: .04 };

export default { id: 'dido', no: 2, lesson: 1, name: '내려앉는 바닥', work: '퍼셀 디도의 탄식', pal, steps: [
  { name: '버티기', memo: ['5분, 태블릿에서 각자, 점수 있음', '언제 가장 팽팽했나요? 누가 와서 풀어 주었나요?', '마지막 바로 앞에서 가장 팽팽하고, 베이스가 레에 닿는 순간 풀려요.', '칠판에서 다 같이 듣고 “풀렸다” 싶을 때 손을 내려요.', '1장과 거꾸로예요. 1장은 못 견딜 때 놓고, 여기는 편안해질 때까지 버텨요. 풀린 뒤 세 박 안에 놓아야 맞은 것으로 남아요. 반음은 “건반에서 바로 옆 음”이라고만 말해도 돼요.'], run(A, S) {
    const W = A.scene = weave({ T: 0, fix: true, span: 60, fade: .4, pre: true, veil: true, loop: 'hi' }); let up = null, idx = -1, done = false, go = false, late = false; W.hi = W.ch0 = HI; A.wide(W, VIEW); S.warm('o8', 'hf');
    A.say(`<h2>이번에는 편안해질 때까지 버텨요.</h2><p>내 음은 팽팽해졌다가 언젠가 풀려요. <b>풀렸다</b>고 느낀 순간 바로 손을 놓으세요. 처음 놓은 자리가 점수로 남아요.</p>`);
    const end = () => { up && up.stop(); up = null; A.seq && A.seq.stop(); W.run = go = false; }, bass = (a, b) => { const r = []; for (let i = Math.max(0, Math.ceil(a - 1e-6)); i < b - 1e-6 && i < 6; i++) { const d = i === 5 ? 30 : 1; r.push({ b: i, m: DOWN[i], id: 'hf', d, v: .6 * even(DOWN[i]), bus: 'low' }, { b: i, m: DOWN[i], id: 'o8', d: d * .99, v: .55 * even(DOWN[i]), bus: 'low' }); } return r; };
    const h = hold(A, { on: () => { if (done) return; W.clear(); W.T = 0; W.held = true; W.lo = null; idx = -1; late = false; A.where(''); quiet(load(A, 'o8', 'hf').then(() => { if (!h.held) return; up = S.play('o8', HI, { v: .5, bus: 'up', soft: .12 }); W.run = go = true; play(A, { bpm: 36, end: 60, events: bass }).start(0, .9); })); },
      off: (p, cut) => {
        W.held = false; if (done || !go) return; const k = idx; end(); if (cut) { W.drop(); A.where('잠깐 멈췄어요. 다시 잡고 처음부터 들어 보세요.'); return; } if (k < 2) { W.drop(); A.where('아직 많이 움직이지 않았어요. 더 버텨 보세요.'); return; }
        if (late) { A.ear('home', false, 6); W.drop(); A.where('벌써 풀렸어요. 풀리는 순간을 다시 듣고, 바로 그때 놓아 보세요.'); return; } A.ear('home', k === 5, k); if (k < 5) { W.drop(); A.where(k === 4 ? '지금이 가장 팽팽한 때예요. 한 걸음만 더 버텨 보세요.' : '아직 다 풀리지 않았어요. 조금 더 버텨 보세요.'); return; } done = true; h.stop(); reveal();
      } }); if (A.T) A.skip('그림 보기', () => { h.stop(); end(); done = true; W.clear(); W.T = 0; W.hi = HI; W.knit(DOWN.map((m, i) => [m, i === 5 ? 1.9 : 1.46])); reveal(); });
    A.oncut = () => { h.cut(); end(); }; A.tick = (dt) => { if (A.seq && A.seq.run && go) { const b = A.seq.raw + .02, i = Math.floor(b); if (i !== idx && i >= 0) { idx = Math.min(5, i); W.lo = DOWN[idx]; } if (b > 7) W.run = false; if (b > 8.6 && !late) { late = true; A.where('풀린 지 한참 됐어요. 손을 놓고 다시 들어 보세요.'); } } W.hum += (S.level() - W.hum) * (1 - Math.exp(-dt * 10)); W.flow(dt); };
    const reveal = () => { A.play(); A.where(''); A.tick = () => {}; W.run = false; unveil(A, S, W, DOWN, HI, { sec: 5, view: VIEW, peak: 4 });
      A.say(`<h2>나는 움직이지 않았는데 <br>베이스가 와서 풀어 주었어요.</h2><p>솔에서 레까지 <b>반음씩</b> 내려앉는 베이스예요. 바로크 시대에는 이런 베이스로 <b>탄식</b>, 곧 깊은 슬픔의 한숨을 나타내곤 했어요.</p>${term(['불협화음과 해결', '바로 앞 미♭에서 부딪히고 레에서 풀렸어요.'])}`); A.main('다음', () => A.next()); A.skip('다시 버티기', () => A.go(A.ch, A.st)); };
  } },
  ...fill,
  { name: '돌아오는 자리', memo: ['5분, 태블릿에서 각자, 점수 있음', '노래 문장은 베이스가 끝날 때 같이 끝났나요?', '노래는 이음매를 넘어 이어질 때가 많아요. 그래서 같은 베이스가 되풀이되는 줄 모르고 듣게 돼요.', '첫 번째 돌아오는 자리(노래 시작 20초쯤)까지만 듣고 그림을 봐요.', '첫 번째는 화면이 알려 줘요. 채점은 두 번째와 세 번째 자리만 해요. 두 번 다 앞뒤 몇 박 안에 누르고 헛누름이 세 번 이하면 맞은 것으로 남아요. 두 번째(no trouble)는 노래와 베이스가 함께 시작해서 알아채기 쉬워요.'], run(A) {
    const v = DIDO.v.map((x, i) => line(x, i === 4 ? .5 : .3, .3)), f = (t) => [v[4](t), v[0](t)], taps = [], from = 0, end = 116, seams = [60, 90]; let done = false, told = false; const show = () => { A.scene = new Hum(A, pal.col, { y: -.2 }); A.view({ w: 8, h: 4.4 }); }; show();
    A.say(`<h2>베이스는 처음으로 돌아가요. <br>언제일까요?</h2><p>같은 베이스가 다섯 마디마다 되풀이돼요. 첫 번째 돌아오는 자리는 화면이 알려 줘요. <b>그다음 두 번</b>은 스스로 찾아 누르세요. 아무 때나 누르면 헛누름이 돼요. 한 번 끝까지 들은 결과가 점수로 남아요.</p><p>퍼셀의 오페라에서, 사랑하는 사람이 떠난 뒤 여왕 디도가 벨린다에게 부르는 마지막 노래예요. <br>“내가 땅에 묻힐 때, 나의 잘못이 그대를 괴롭히지 않기를.”</p>`);
    const tap = () => { const b = p.pos(); if (b == null) return; if (b < 27) { A.where('첫 번째는 화면이 알려 줄게요. 잘 들어 보세요.'); return; } if (b < 40) { A.where('맞아요, 여기예요. 다음 두 번은 스스로 찾아보세요.'); return; } if (taps.length && Math.abs(b - taps[taps.length - 1]) < 3) return; taps.push(b); A.where(`${taps.length}번 눌렀어요.`); A.mark('hit', '여기!', { cls: 'tip', at: () => [0, .75, 0] }); A.later(900, () => A.mark('hit', null)); };
    const p = perform(A, { rec: 'dido', live: true, from, end, bpm: 104, label: '노래 듣기', what: '퍼셀 디도의 탄식', parts: [{ n: DIDO.v[0], id: 'of', v: .5, bus: 'up' }, { n: DIDO.v[1], id: 'o8', v: .2, bus: 'in' }, { n: DIDO.v[2], id: 'o8', v: .18, bus: 'in' }, { n: DIDO.v[3], id: 'o8', v: .18, bus: 'in' }, { n: G, id: ['hf', 'o8'], v: [.6, .3], bus: 'low', dyn: (b, m) => even(m) }], draw: (b) => { if (!told && b >= 30 && b < 36) { told = true; A.where('지금이에요! 베이스가 처음으로 돌아왔어요.'); A.mark('hit', '처음으로 돌아왔어요', { cls: 'tip', at: () => [0, .75, 0] }); A.later(3200, () => A.mark('hit', null)); } }, tick: (dt, t, b, on) => { if (!done) A.main(on ? '여기!' : '다음', on ? tap : () => A.next(), on); }, done: () => reveal(), focus: true }); A.keyFn = (k) => { if (k === ' ' && p.on) { tap(); return false; } }; A.ptr = { down: tap };
    const reveal = () => {
      A.clip && A.clip.free(); done = true; const hit = seams.filter((s) => taps.some((t) => t > s - 3 && t < s + 5)), miss = taps.filter((t) => !seams.some((s) => t > s - 3 && t < s + 5)).length; A.ear('seam', hit.length === 2 && miss <= 3, hit.length); A.ptr = null; A.keyFn = null; A.unmark(); A.wd = null; A.play(); A.where('');
      const W = A.scene = weave({ sx: .115, span: 118, fade: .5, ds: .12, live: false, fix: true, wave: 0, show: 1, showTo: 1, seams: [30, 60, 90], ky: .11 }); W.to(end, f); A.view({ at: [-6.7, -.15, 0], w: 13.8, h: 5.8, yaw: 0, pitch: .03, snap: true }); [0, 30, 60, 90].forEach((s, i) => A.mark('s' + i, `${i + 1}`, { cls: 'n2', at: () => [(s + 15 - end) * W.sx, W.Y(38), .3] })); taps.forEach((b, i) => A.mark('t' + (i + 1), '', { cls: 'pin', at: () => [(b - end) * W.sx, W.Y(82), 0] }));
      A.say(`<h2>베이스는 네 번 돌았어요. <br>노래는 이음매를 건너가요.</h2><p>${taps.length ? `두 곳 가운데 ${hit.length}곳을 찾았어요. ${miss ? `헛누름은 ${miss}번이에요. ` : ''}${hit.length === 2 && miss > 3 ? '헛누름이 세 번을 넘어서 점수에는 안 들어가요. ' : ''}` : ''}노래는 베이스가 한 바퀴를 마치기 전에 먼저 들어와 이음매를 건너가곤 해요. 그래서 같은 베이스가 되풀이되는 줄 모르고 듣게 돼요.</p>${term(['바소 오스티나토', '디도는 이 베이스를 끝내 벗어나지 못해요.'])}`); A.main('다음', () => A.next()); A.skip('다시 듣기', () => A.go(A.ch, A.st));
    };
    if (A.T) A.skip('그림 보기', () => { p.stop(); reveal(); });
  } },
  { name: '반음 펴기', memo: ['4분, 태블릿에서 각자', '어느 쪽이 더 탄식처럼 들렸나요? 왜 그렇게 들렸나요?', '정답은 없어요. “조금씩 내려가서 더 무거워요”처럼 음의 움직임으로 답하게 해 주세요.', '칠판에서 두 가지를 한 번씩 들려주고 손을 들게 해요.', '펴진 베이스는 이 노래에는 없는 실험이에요. 그런데 이렇게 네 음으로 내려오는 베이스도 바로크 시대에 탄식에 쓰였어요(몬테베르디 님프의 탄식). 그래서 정답이 없어요. 고른 답은 점수 없이 제출에만 남아요.'], run(A, S) {
    const STR = [55, 53, 51, 50], CHR = DOWN, W = A.scene = weave({ show: 1, showTo: 1 }); W.hi = W.ch0 = HI; A.wide(W, { ...VIEW, all: 9.6 }); W.knit(DOWN.map((m, i) => [m, i === 5 ? 1.6 : 1.1])); let mode = 0, up = null, run = false, idx = -1; const heard = [0, 0], L = () => (mode ? STR : CHR);
    A.say(`<h2>반음을 펴면 어떻게 될까요?</h2><p>처음과 끝은 같아요. 하나는 여섯 음으로 <b>스며 내려오고</b>, 하나는 네 음으로 <b>걸어 내려와요</b>. 두 베이스를 번갈아 들어 보세요.</p>`); const P = A.play(`<div class="row"><button type="button" class="opt snd" data-m="0">반음씩 내려앉기</button><button type="button" class="opt snd" data-m="1">펴서 내려오기</button></div><div class="row" id="sg" role="group" aria-label="어느 쪽이 더 탄식처럼 들렸나요?" hidden></div>`), B = $$('[data-m]', P);
    const stop = () => { run = false; up && up.stop(); up = null; A.seq && A.seq.stop(); W.run = false; B.forEach((b) => b.classList.remove('run')); }, go = (m) => { stop(); mode = m; quiet(load(A, 'o8', 'hf').then(() => { W.clear(); W.lo = null; W.hi = W.ch0 = HI; idx = -1; run = W.run = true; up = S.play('o8', HI, { v: .42, bus: 'up', soft: .1 }); const N = L(), d = 6 / N.length; B[m].classList.add('run'); play(A, { bpm: 52, end: 8.2, events: (a, b) => N.map((x, i) => i).filter((i) => i * d >= a - 1e-6 && i * d < b - 1e-6).flatMap((i) => [{ b: i * d, m: N[i], id: 'hf', d: i === N.length - 1 ? 2.6 : d, v: .62, bus: 'low' }, { b: i * d, m: N[i], id: 'o8', d: i === N.length - 1 ? 2.6 : d * .99, v: .5, bus: 'low' }]), onend: () => { stop(); heard[m] = 1; if (heard[0] && heard[1]) pick(); } }).start(0, .3); })); };
    B.forEach((b) => { b.onclick = () => (run && mode === +b.dataset.m ? stop() : go(+b.dataset.m)); }); A.oncut = stop; A.tick = (dt) => { if (run && A.seq && A.seq.run) { const N = L(), i = cl(Math.floor((A.seq.raw + .02) / (6 / N.length)), -1, N.length - 1); if (i !== idx && i >= 0) { idx = i; W.lo = N[i]; } } W.flow(dt); };
    let asked = false; const pick = () => { if (asked) return; asked = true; A.say(`<h2>어느 쪽이 더 <br>탄식처럼 들렸나요?</h2><p>정답은 없어요. 들은 대로 고르세요.</p>`); const Q = P.querySelector('#sg'); Q.innerHTML = SIGH.map((t, i) => `<button type="button" class="opt" data-g="${i}">${t}</button>`).join(''); Q.hidden = false; A.relay(); $$('[data-g]', Q).forEach((b) => { b.onclick = () => { A.D.found.sigh = +b.dataset.g; A.store.save(); $$('[data-g]', Q).forEach((x) => x.setAttribute('aria-pressed', x === b)); say2(); }; }); };
    let told = false; const say2 = () => { if (told) return; told = true; A.say(`<h2>같은 곳에서 떠나 같은 곳에 닿아도 <br>길이 다르면 마음이 달라요.</h2><p>바로크 시대 음악가들은 한 곡에 대체로 <b class="hl">한 가지 감정</b>을 담으려 했어요. 퍼셀은 이 노래에 반음씩 내려앉는 길을 골랐고, 끝까지 바꾸지 않았어요.</p>`); A.main('다음', () => A.next()); }; A.main('다음', () => A.next(), A.T);
  } }
] };
