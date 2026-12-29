// [S2] baroque/src/ch/air.js의 첫 활동 '붙들기'를 그대로 베꼈어요. 색을 두 방법에 따라 바꾸려고 pal 대신 A.pal2를 보고, 놓은 때를 W.cutT에 남기는 것만 달라요
import { Weave } from './b/scenes.js';
import { hold, ask, load, quiet, play, mix, dist } from './b/act.js';
import { nm } from './b/ui.js';

const B5 = [50, 49, 47, 45, 43], FS = 78, BPM = 41;
const VIEW = { h: 4.5, y: -.05, right: 1.7, yaw: .1, pitch: .05 };
// 베이스가 어느 음에 있던 자리인지 천에서 찾아 묶어요: { 음 차례: [그 자리들] }
export const parts = (W, L) => { const g = {}; for (const q of W.H) if (q.lo != null) { const k = L.reduce((m, p, i) => (Math.abs(q.lo - p) < Math.abs(q.lo - L[m]) ? i : m), 0); (g[k] = g[k] || []).push(q); } return g; };
// 공개: 들은 차례대로 물이 번지고, 물이 닿을 때마다 거리와 베이스 음이 나타나며 그 소리가 다시 울려요
export const unveil = (A, S, W, L, hi, { sec = 4.4, view = VIEW, peak = -1 } = {}) => {
  W.loop = null; W.live = false; A.wide(W, { ...view, h: view.h + .55, y: view.y + .24, right: .8 }); const g = parts(W, L), t0 = (g[0] || W.H)[0].t; A.fit = () => { W.sx = Math.min(1.15, (A.ww - 1.5) / Math.max(4, W.T - t0)); }; A.fit(); const at = W.reveal(sec), up = S.ready('o8') && S.play('o8', hi, { v: .3, bus: 'up', soft: .2, dur: sec + .9 }); void up; /* [S2] 벽색은 쓰는 순간에 봐요: 그사이 방법이 바뀔 수 있어요 */
  Object.keys(g).forEach((k) => { const Q = g[k], q = Q[Math.floor(Q.length * .5)], ms = Math.max(0, at(Q[0].t)) * 1000 + 260; if (Q.length < 8) return; A.later(ms, () => { A.mark('n' + k, dist(L[k], hi), { cls: 'n3', at: () => [(q.t - W.T) * W.sx, W.Y(hi) + .42, W.zh(q.t)] }); A.mark('b' + k, nm(L[k]), { cls: 'nt', at: () => [(q.t - W.T) * W.sx, W.Y(L[k]) - .32, W.zl(q.t, L[k])] }); if (S.on) { S.play('hf', L[k], { v: .5, bus: 'low', dur: 1.5 }); S.play('o8', L[k], { v: .26, bus: 'low', dur: sec / L.length }); } if (+k === peak) { A.wallTo = mix(A.pal2.col.wall, A.pal2.col.shade, .45); A.later(700, () => { A.wallTo = A.pal2.col.wall; }); } }); }); return sec * 1000 + 500;
};
export default { name: '붙들기', memo: ['5분, 태블릿에서 각자', '언제 놓고 싶었나요? 왜요?', '“점점 불편해졌어요”, “무서워졌어요”가 많아요. “내 음은 바뀌었나요?” 하고 되물어 주세요. 답은 “보이지 않는 다른 음이 움직여서”예요.', '한 학생이 칠판에서 한 번만 하고, 나머지는 놓고 싶은 순간에 손을 들어요.', '잡고 있는 동안에는 일부러 내 실만 보여요. 베이스는 고른 뒤에 나타나요. 화면의 도레미는 건반의 자리 이름이에요(도는 다, 레는 라, 솔은 사). 조가 바뀌어도 옮겨 가지 않아요.'], run(A, S) {
    const weave = (o) => new Weave({ col: A.pal2.col, sx: 1.15, span: 12, y0: 60.5, ky: .1, ...o });
    const W = A.scene = weave({ T: 0, fix: true, span: 60, fade: .4, pre: true, veil: true, loop: 'hi' }); let done = false, idx = -1, up = null, go = false, turn = 0; W.hi = W.ch0 = FS; A.wide(W, VIEW); S.warm(...['o8', 'hf'].filter((k) => !S.ready(k))); /* [S2] 이미 푼 소리는 다시 받지 않아요 */
    A.say(`<h2>한쪽 끝을 잡고, 움직이지 마세요.</h2><p>내 음은 이 음 하나예요. 듣다가 <b>더는 못 견디겠다</b> 싶을 때 손을 놓으세요.</p>`);
    const end = () => { up && up.stop(); up = null; A.seq && A.seq.stop(); W.run = go = false; }, bass = (a, b) => { const r = []; for (let i = Math.max(0, Math.ceil(a - 1e-6)); i < b - 1e-6 && i < 5; i++) { const d = i === 4 ? 30 : 1; r.push({ b: i, m: B5[i], id: 'hf', d, v: .62, bus: 'low' }, { b: i, m: B5[i], id: 'o8', d: d * .99, v: .52, bus: 'low' }, { b: i, m: B5[i] + 12, id: 'o8', d: d * .99, v: .26, bus: 'low' }); } return r; };
    const h = hold(A, { on: () => { if (done) return; W.clear(); W.T = 0; W.held = true; W.lo = null; W.hi = FS; idx = -1; A.where(''); const my = ++turn; /* [S2] 소리를 기다리는 사이에 두 번 누르면 앞 누름은 버려요. 안 그러면 위 음이 둘 울리고 하나는 안 꺼져요 */ quiet(load(A, 'o8', 'hf').then(() => { if (!h.held || my !== turn) return; up = S.play('o8', FS, { v: .5, bus: 'up', soft: .12 }); W.run = go = true; play(A, { bpm: BPM, end: 40, events: bass }).start(0, 1.1); })); },
      off: (p, cut) => { W.held = false; if (done || !go) return; const k = idx; end(); if (cut) { W.drop(); A.where('잠깐 멈췄어요. 다시 잡고 처음부터 들어 보세요.'); return; } if (k < 2) { W.drop(); A.where(k === 1 ? '벌써 조금 걸리기 시작했죠? 아직 더 달라져요. 다시 잡고 더 버텨 보세요.' : '아직 편안할 때 놓았어요. 조금 더 버텨 보세요.'); return; } done = true; A.D.found.air = k; A.store.save(); h.stop(); A.where(''); guess(); } }); if (A.T) A.skip('그림 보기', () => { h.stop(); end(); done = true; W.clear(); W.T = 0; W.hi = FS; W.knit(B5.map((m, i) => [m, i === 4 ? 1.9 : 1.46])); A.D.found.air = 4; reveal(); });
    A.oncut = () => { h.cut(); end(); };
    A.tick = (dt) => { if (A.seq && A.seq.run && go) { const b = A.seq.raw + .02, i = Math.floor(b); if (i !== idx && i >= 0) { idx = Math.min(4, i); W.lo = B5[idx]; } if (b > 7) W.run = false; if (b > 9 && b < 11) A.where('이제 놓아도 돼요.'); } W.hum += (S.level() - W.hum) * (1 - Math.exp(-dt * 10)); W.flow(dt); };
    const guess = () => { A.main('다음', () => {}, false); A.say(`<h2>가만히 잡고만 있었는데 <br>느낌이 달라졌어요. 왜일까요?</h2>`); ask(A, null, '', ['소리가 점점 커져서', '내 음이 조금씩 높아져서', '보이지 않는 다른 음이 움직여서'], 2, reveal, { why: { 0: '크기는 그대로였어요. 다시 붙들고 낮은 소리를 들어 보세요.', 1: '손가락은 가만히 있었어요. 내 음만 따라 들어 보세요.' } }); again(); };
    const again = () => { const b = document.createElement('button'); b.type = 'button'; b.className = 'opt snd'; b.textContent = '다시 붙들기'; b.onclick = () => A.go(A.ch, A.st); document.querySelector('#play .row').prepend(b); };
    const reveal = () => {
      const k0 = A.D.found.air, T1 = W.T; W.cutT = k0 < 4 ? T1 : null; A.play(); A.skip(); A.tick = (dt) => { void dt; }; // 일찍 놓았어도 끝까지 이어 짜서 보여 줘요
      if (k0 < 4) W.knit(B5.slice(k0 + 1).map((m, i, a) => [m, i === a.length - 1 ? 1.9 : 1.46])); const ms = unveil(A, S, W, B5, FS, { peak: 4 }); if (k0 < 4) A.mark('cut', '여기서 놓았어요', { cls: 'nt', at: () => [(T1 - W.T) * W.sx, W.Y(FS) - .3, .2] });
      A.say(`<h2>내 음은 처음부터 끝까지 <br>파♯ 하나였어요.</h2><p>움직인 것은 <b class="hl">반대쪽 끝</b>, 가장 낮은 소리인 <b>베이스</b>예요. 베이스가 내려갈수록 두 음 사이가 벌어졌어요.${k0 < 4 ? ` 나는 <b>${k0 + 3}</b>에서 놓았어요. 아직 편안한 거리지만, 아래가 자꾸 움직이면 불안하게 들리기도 해요. 그 뒤는 이어서 그렸어요.` : ''}</p><p>위의 숫자는 베이스 음을 1로 세어 잰 거리예요. 한 옥타브가 넘으면 그만큼은 빼고 세요. 이 다섯 가운데 <b>7</b>에서 실이 가장 팽팽해요.</p>`); A.main('다음', () => A.next()); A.later(ms, () => A.tell('숫자가 3, 4, 5, 6, 7로 늘어났어요.'));
    };
  } };
