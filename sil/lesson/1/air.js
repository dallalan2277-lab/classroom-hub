// 멈춘 손가락 (바흐 에어): 내 음은 그대로인데 베이스가 움직이면 느낌이 달라져요
// baroque/src/ch/air.js에서 옮겨 왔어요(커밋 4c05e02의 것). '붙들기'는 S2 시안(sil/lab/seam/air.js)에서 고친 것을 이어 썼어요. '악보가 되다'는 옮기지 않았어요(계획)
import { Weave, line, tense } from '../scenes.js';
import { AIR } from '../data/score.js';
import { hold, ask, load, quiet, play, mix, D7, near, dist, $ } from '../act.js';
import { cl, nm } from '../ui.js';
import { term } from '../words.js';
import { PAL } from '../pal.js';
import { composer, memos } from '../talk.js';
import { perform } from '../perform.js';

const pal = PAL.air, B5 = [50, 49, 47, 45, 43], FS = 78, BPM = 41;
const weave = (o) => new Weave({ col: pal.col, sx: 1.15, span: 12, y0: 60.5, ky: .1, ...o });
const VIEW = { h: 4.5, y: -.05, right: 1.7, yaw: .1, pitch: .05 };
export const parts = (W, L) => { const g = {}; for (const q of W.H) if (q.lo != null) { const k = L.reduce((m, p, i) => (Math.abs(q.lo - p) < Math.abs(q.lo - L[m]) ? i : m), 0); (g[k] = g[k] || []).push(q); } return g; };
// 공개: 들은 차례대로 물이 번지고, 물이 닿을 때마다 거리와 베이스 음이 나타나며 그 소리가 다시 울려요
export const unveil = (A, S, W, L, hi, { sec = 4.4, view = VIEW, peak = -1 } = {}) => {
  W.loop = null; W.live = false; A.wide(W, { ...view, h: view.h + .55, y: view.y + .24, right: .8 }); const g = parts(W, L), t0 = (g[0] || W.H)[0].t; A.fit = () => { W.sx = Math.min(1.15, (A.ww - 1.5) / Math.max(4, W.T - t0)); }; A.fit(); const at = W.reveal(sec), up = S.ready('o8') && S.play('o8', hi, { v: .3, bus: 'up', soft: .2, dur: sec + .9 }); void up;
  Object.keys(g).forEach((k) => { const Q = g[k], q = Q[Math.floor(Q.length * .5)], ms = Math.max(0, at(Q[0].t)) * 1000 + 260; if (Q.length < 8) return; A.later(ms, () => { A.mark('n' + k, dist(L[k], hi), { cls: 'n3', at: () => [(q.t - W.T) * W.sx, W.Y(hi) + .42, W.zh(q.t)] }); A.mark('b' + k, nm(L[k]), { cls: 'nt', at: () => [(q.t - W.T) * W.sx, W.Y(L[k]) - .32, W.zl(q.t, L[k])] }); if (S.on) { S.play('hf', L[k], { v: .5, bus: 'low', dur: 1.5 }); S.play('o8', L[k], { v: .26, bus: 'low', dur: sec / L.length }); } if (+k === peak) { A.wallTo = mix(A.pal2.col.wall, A.pal2.col.shade, .45); A.later(700, () => { A.wallTo = A.pal2.col.wall; }); } }); }); return sec * 1000 + 500;
};
// 다 하고 나오면 내 실에 매듭이 하나 생겨요: 처음에 손을 놓은 자리
const knot = (A) => { const k = A.D.found.air; return k == null ? null : { d: .10 + .04 * (4 - k), t: `${k + 3}에서 놓았어요` }; };
export default { name: '멈춘 손가락', work: '바흐 에어', pal, hi: FS, knot, ...composer('air'), steps: [
  {name: '붙들기', memo: ['5분, 태블릿에서 각자', '언제 놓고 싶었나요? 왜요?', '“점점 불편해졌어요”, “무서워졌어요”가 많아요. “내 음은 바뀌었나요?” 하고 되물어 주세요. 답은 “보이지 않는 다른 음이 움직여서”예요.', '한 학생이 칠판에서 한 번만 하고, 나머지는 놓고 싶은 순간에 손을 들어요.', '잡고 있는 동안에는 일부러 내 실만 보여요. 베이스는 고른 뒤에 나타나요. 화면의 도레미는 건반의 자리 이름이에요(도는 다, 레는 라, 솔은 사). 조가 바뀌어도 옮겨 가지 않아요.', ...memos('air')], run(A, S) {
    const W = A.scene = weave({ T: 0, fix: true, span: 60, fade: .4, pre: true, veil: true, loop: 'hi' }); let done = false, idx = -1, up = null, go = false, turn = 0; W.hi = W.ch0 = FS; A.wide(W, VIEW); A.pre('o8', 'hf'); /* 이미 푼 소리는 다시 받지 않아요 */
    A.say(`<h2>한쪽 끝을 잡고, 움직이지 마세요.</h2><p>내 음은 이 음 하나예요. 듣다가 <b>더는 못 견디겠다</b> 싶을 때 손을 놓으세요.</p>`);
    const end = () => { up && up.stop(); up = null; A.seq && A.seq.stop(); W.run = go = false; }, bass = (a, b) => { const r = []; for (let i = Math.max(0, Math.ceil(a - 1e-6)); i < b - 1e-6 && i < 5; i++) { const d = i === 4 ? 30 : 1; r.push({ b: i, m: B5[i], id: 'hf', d, v: .62, bus: 'low' }, { b: i, m: B5[i], id: 'o8', d: d * .99, v: .52, bus: 'low' }, { b: i, m: B5[i] + 12, id: 'o8', d: d * .99, v: .26, bus: 'low' }); } return r; };
    const h = hold(A, { on: () => { if (done) return; W.clear(); W.T = 0; W.held = true; W.lo = null; W.hi = FS; idx = -1; A.where(''); const my = ++turn; /* 소리를 기다리는 사이에 두 번 누르면 앞 누름은 버려요. 안 그러면 위 음이 둘 울리고 하나는 안 꺼져요 */ quiet(load(A, 'o8', 'hf').then(() => { if (!h.held || my !== turn) return; up = S.play('o8', FS, { v: .5, bus: 'up', soft: .12 }); W.run = go = true; play(A, { bpm: BPM, end: 40, events: bass }).start(0, 1.1); })); },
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
  } },
  { name: '끝 바꾸기', memo: ['5분, 태블릿에서 각자나 둘이', '어디에서 가장 팽팽했나요? 어디로 데려오니 편안해졌나요?', '2와 7이 팽팽하고, 3·5·6·8은 편안해요. 4는 그 사이예요. 아이마다 조금 다르게 느껴도 괜찮아요.', '한 명만 칠판에서 하고 “지금 팽팽해요, 편안해요”를 다 같이 말해요.', '둘이 하면 더 좋아요. 한 명은 위의 음을 목소리로 길게 부르고, 한 명은 베이스를 움직여요. 바로크 음악가들은 베이스 위의 4를 풀어 주어야 하는 음으로 다루곤 했어요.'], run(A, S) {
    const W = A.scene = weave({ show: 1, showTo: 1, loop: 'lo' }); W.hi = W.ch0 = FS; W.lo = 50; A.wide(W, VIEW); W.knit([[50, 3.4]]); let up = null, lo = null, cur = null, hurt = 0, calm = 0, ok = false, h = null, turn = 0; const LS = D7.filter((x) => x <= 66);
    A.say(`<h2>이번엔 내가 반대쪽 끝을 잡아요.</h2><p>아래 실을 잡고 위아래로 끌어 보세요. 위의 음은 가만히 있어요.</p><p>위의 음을 <b>팽팽하게</b> 만들었다가 다시 <b>편안하게</b> 데려오세요.</p>`); const numAt = () => W.loP && W.hiP && [W.loP[0] - (A.port ? .95 : 1.75), (W.loP[1] + W.hiP[1]) / 2, .2]; A.mark('num', '3', { cls: 'num', at: numAt });
    const word = (p) => (tense(p, FS) > .5 ? '팽팽해요' : tense(p, FS) < .15 ? '편안해요' : '그 사이예요');
    const set = (p, say) => { if (p === cur) return; cur = p; W.lo = p; A.mark('num', dist(p, FS), { cls: 'num' }); if (say) A.tell(`${nm(p)}, 거리 ${dist(p, FS)}, ${word(p)}.`); if (h && h.held && S.ready('o8')) { const o = lo; lo = [S.play('o8', p, { v: .6, bus: 'low' }), S.play('hf', p, { v: .6, bus: 'low' })]; o && o.forEach((x) => x && x.stop()); } };
    h = hold(A, { on: () => { W.held = true; if (h && h.latch) A.where('위아래 화살표로 베이스를 옮겨요.'); const my = ++turn; /* [S3] 소리를 기다리는 사이에 두 번 누르면 앞 누름은 버려요 */ quiet(load(A, 'o8', 'hf').then(() => { if (!h.held || my !== turn) return; up = S.play('o8', FS, { v: .46, bus: 'up', soft: .1 }); const p = cur || 50; cur = null; set(p); W.run = true; })); }, move: (p) => set(near(LS, W.pitch(A.cam.hit(p.u, p.v, 0)[1]))), off: () => { up && up.stop(); lo && lo.forEach((x) => x && x.stop()); up = lo = null; W.run = W.held = false; if (ok) fin(); else A.where(''); /* [S3] 놓으면 화살표 안내도 지워요 */ }, keys: (k) => { const i = LS.indexOf(cur || 50); if (k === 'ArrowUp') { set(LS[Math.min(LS.length - 1, i + 1)], 1); return false; } if (k === 'ArrowDown') { set(LS[Math.max(0, i - 1)], 1); return false; } } }); set(50); A.oncut = () => h.cut();
    A.tick = (dt) => { W.flow(dt); if (!W.run || cur == null) return; const t = tense(cur, FS); if (t > .5) { hurt += dt; calm = 0; } else if (t < .15 && hurt > .6) { calm += dt; if (calm > .7) { hurt = calm = 0; if (!ok) { ok = true; A.where('해냈어요. 놓으면 다음으로 갈 수 있어요.'); } } } };
    const fin = () => { A.say(`<h2>베이스를 잡은 사람이 음악의 느낌을 움직여요.</h2><p>위의 음이 그대로여도 아래가 바뀌면 다르게 들려요. 멀다고 팽팽한 것은 아니에요. 7보다 더 먼 8은 편안하고, 가까운 2는 팽팽해요.</p><p>바로크 시대(1600년 무렵~1750년 무렵)의 음악가들은 그래서 베이스를 먼저 생각했어요.</p>`); A.where(''); h.draw = () => {}; A.skip('더 움직여 보기', () => A.go(A.ch, A.st)); A.ptr = null; A.keyFn = null; A.main('다음', () => A.next()); }; if (A.T) A.skip('건너뛰기', () => A.next());
  } },
  { name: '진짜 연주', memo: ['2분, 칠판에서 다 같이', '가장 낮은 악기는 언제 쉬나요?', '쉬지 않아요. 여기서 통주저음이라는 말이 처음 나와요. 4차시 봄에서는 이 베이스가 잠깐 쉬는 자리를 만나요.', '첫 소절(20초)만 듣고 넘어가요. 통주저음은 바로 뒤의 글이 풀어 줘요.', '위의 음이 멈춘 동안만 실을 잡고 있는 활동은 점수가 없어요. 칠판에서는 손을 들었다 내리면 돼요.'], run(A, S) {
    A.say(`<h2>바흐의 베이스는 <br>쉬지 않고 걸어요.</h2><p>멜로디가 멈춰 있어도 음악은 멈추지 않아요. 붙들린 음 아래에서 베이스가 계속 걷기 때문이에요.</p><p>들으면서 <b>위의 음이 멈춘 동안</b> 실을 잡고, 움직이면 놓아 보세요.</p>${term(['통주저음'])}`);
    const W = A.scene = weave({ show: 1, showTo: 1, sx: 1.02, ds: .018, live: true }), v = AIR.v.map((x, i) => line(x, i === 3 ? .13 : .22, .3)), raw = AIR.v[3], AIRB = (t) => raw[cl(Math.floor(t * 2), 0, raw.length - 1)][2], f = (t) => { const lo = v[3](t), hi = v[0](t); return [lo, hi, [v[1](t), v[2](t)], lo != null && hi != null ? tense(AIRB(t), hi) : 0]; }; A.wide(W, { ...VIEW, right: 1.2 }); W.to(cl(W.span - .6, 4, 15.9), f);
    const T = perform(A, { rec: 'air', live: true, label: '연주 듣기', end: 24, bpm: 50, parts: [{ n: AIR.v[0], id: 'o8', v: .5, bus: 'up' }, { n: AIR.v[1], id: 'o8', v: .2, bus: 'in' }, { n: AIR.v[2], id: 'o8', v: .2, bus: 'in' }, { n: AIR.v[3], id: ['hf', 'o8'], v: [.39, .22], bus: 'low' }], draw: (b) => W.to(b, f), what: '바흐 에어 첫 부분' });
    // [S3] 듣는 동안 손으로 하는 일: 위의 음이 멈춘 동안 실을 잡고 있어요(점수 없음). 잡은 자리는 굵은 실로 남아요
    const G = []; let g = null, told = false; W.grip = (t) => G.some((x) => t >= x[0] && t <= (x[1] == null ? 1e9 : x[1])); const b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.textContent = '실 잡기'; b.setAttribute('aria-pressed', 'false'); $('#play .snd').after(b);
    const h = hold(A, { label: null, on: () => { b.textContent = '실 놓기'; b.setAttribute('aria-pressed', 'true'); if (T.on) G.push(g = [T.beat, null]); else A.where('연주 듣기를 누른 다음 잡아 보세요.'); W.held = true; }, off: () => { b.textContent = '실 잡기'; b.setAttribute('aria-pressed', 'false'); if (g) { g[1] = T.beat; g = null; if (!told) { told = true; A.where('내가 잡고 있던 동안이 실에 남았어요.'); } } W.held = false; } });
    b.onclick = () => { if (h.held) A.ptr && h.cut(); else { A.ptr.down(null); h.latch = true; } }; const cut = A.oncut; A.oncut = () => { h.cut(); cut(); };
    A.main('다음', () => A.next());
  } }
] };
