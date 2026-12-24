// 6장 모두를 부르는 손 (비발디 봄 1악장): 혼자와 모두를 오가고, 모두는 다른 높이로 돌아와요
import { Rope, line } from '../scenes.js';
import { SPRING } from '../data/score.js';
import { hold, nope, lock, load, quiet, play, events, Hum, cl, $$ } from '../act.js';
import { ez } from '../ui.js';
import { term } from '../words.js';
import { PAL } from '../pal.js';
import { perform } from '../perform.js';

const pal = PAL.spring, C = pal.col, V = SPRING.v;
// 봄 1악장의 얼개: [시작 박, 이름, 조, 얼마나 모두인가]
export const MAP = [[0, '모두', '마장조', 1], [51.5, '새', '', 0], [108, '모두', '마장조', 1], [121, '샘물', '모두 여리게', .55], [160, '모두', '나장조', 1], [172.5, '천둥과 번개', '', .75], [220, '모두', '올림다단조', 1], [232.5, '새', '', 0], [260.5, '모두', '마장조로 가는 길', 1], [278.5, '혼자', '', 0], [300.5, '모두', '마장조', 1]], END = 329;
const U = (b) => { let u = 0; for (const m of MAP) if (b >= m[0]) u = m[3]; return u; };
// 멀리서 볼 때: 앞뒤 몇 박을 고르게 이어 매듭처럼 부풀었다 풀려요
const UT = Array.from({ length: END + 2 }, (_, i) => { let s = 0, n = 0; for (let k = -4; k <= 4; k++) if (i + k >= 0 && i + k <= END) { s += U(i + k); n++; } return ez(s / n); });
const US = (b) => { const i = cl(Math.floor(b), 0, END), f = cl(b - i); return UT[i] * (1 - f) + UT[i + 1] * f; };
// 비발디가 여리게(piano) 연주하라고 적은 곳: 첫 멜로디의 메아리 두 번, 샘물
const dyn = (b) => ((b >= 12 && b < 24) || (b >= 38 && b < 51.4) || (b >= 121 && b < 160) ? .5 : 1);
const PARTS = [{ n: V[0], id: 'o8', v: .46, bus: 'up' }, { n: V[1], id: ['o8', 'o4'], v: [.34, .16], bus: 'tu1' }, { n: V[2], id: 'o8', v: .32, bus: 'tu2' }, { n: V[3], id: 'o8', v: .32, bus: 'tu3' }, { n: V[4], id: ['hf', 'o8'], v: [.55, .4], bus: 'low' }].map((p) => ({ ...p, dyn, short: .88 }));
const path = () => { const s = line(V[0], .1, .3), a = line(V[1], .1, .3); return (b) => { const x = s(b); return x == null ? a(b) : x; }; };
const TB = ['tu1', 'tu2', 'tu3', 'low'];

export default { id: 'spring', no: 6, lesson: 3, name: '모두를 부르는 손', work: '비발디 봄', pal, steps: [
  { name: '혼자와 모두', memo: ['4분, 태블릿에서 각자', '어디에서 모두를 불렀나요? 왜 거기였나요?', '정답은 없어요. “멜로디가 다시 나올 때 불렀어요”라고 하면 비발디와 같은 생각이에요.', '한 학생이 칠판에서 손짓하고 나머지는 “모두”에 주먹을 쥐어요.', '이 화면의 소리는 오르간과 하프시코드예요. 바흐도 비발디의 협주곡을 건반으로 옮겨 연주했어요. 비발디는 첫 멜로디를 크게 한 번, 메아리처럼 여리게 한 번 연주하라고 적었어요.'], run(A, S) {
    const H = [], W = A.scene = new Rope({ col: C, sx: .36, back: 24, y0: 78, path: path(), u: (b) => H[Math.max(0, Math.floor(b * 8))] || 0 }); let on = 0, u = 0, n = 0, grow = false; W.t = 24; A.wide(W, { h: 4.3, y: -.35, right: 1.1, yaw: .12, pitch: .06 }); S.warm('o8', 'o4', 'hf');
    A.say(`<h2>누르면 모두가, <br>놓으면 혼자 연주해요.</h2><p>비발디의 사계 가운데 봄이에요. 손을 눌러 <b>모두를 부르고</b>, 떼어서 <b>한 사람만</b> 남겨 보세요. 어디에서 모두를 부르면 멋질까요?</p>`);
    const set = (x) => { on = x; if (S.on) TB.forEach((k) => S.bus(k).set(x ? 1 : 0, .02)); }, run = () => A.seq && A.seq.run, go = () => quiet(load(A, 'o8', 'o4', 'hf').then(() => { if (run()) return; H.length = 0; set(on); play(A, { bpm: 100, end: 52, events: events(PARTS), onend: () => fin() }).start(0, .4); }));
    const h = hold(A, { on: () => { set(1); n++; if (!run()) go(); if (n === 3) A.skip('다음', () => A.next()); }, off: () => set(0), label: ['모두 부르기', '혼자 남기기'] }); A.oncut = () => h.cut(); if (A.T) A.skip('건너뛰기', () => A.next());
    A.tick = (dt) => { if (!run()) { u += (on - u) * (1 - Math.exp(-dt * 7)); return; } const b = Math.max(0, A.seq.raw), k = Math.floor(b * 8); if (grow) { const g = cl(b / 22); u = g; S.bus('up').set(.4 + .6 * g, .05); TB.forEach((x) => S.bus(x).set(g, .05)); } else u += (on - u) * (1 - Math.exp(-dt * 7)); for (let i = H.length; i <= k; i++) H[i] = u; W.t = Math.max(.01, b); };
    const fin = () => { h.stop(); on = 0; if (S.on) S.level1(); A.oncut = null; A.skip('다시 해 보기', () => A.go(A.ch, A.st)); A.say(`<h2>한 줄로도, 밧줄로도 <br>같은 멜로디예요.</h2><p>바로크 작곡가들은 크게, 여리게도 썼지만 <b class="hl">몇 사람이 연주하는지</b>를 바꾸어서도 차이를 만들었어요. 비발디는 이 맞섬으로 곡 전체를 지었어요.</p>`); A.main('다음', () => A.next());
      const P = A.play('<button type="button" class="opt snd">조금씩 키우면 어떨까요? 실험해 보기</button>'), b = P.querySelector('.snd'), stop = () => { A.seq && A.seq.stop(); grow = false; S.on && S.level1(); b.classList.remove('run'); b.textContent = '조금씩 키우기 다시 듣기'; }; A.oncut = stop;
      b.onclick = () => { if (run()) { stop(); return; } b.classList.add('run'); b.textContent = '멈추기'; quiet(load(A, 'o8', 'o4', 'hf').then(() => { H.length = 0; grow = true; u = 0; S.bus('up').set(.4, .01); TB.forEach((k) => S.bus(k).set(0, .01)); play(A, { bpm: 100, end: 24.4, events: events(PARTS.map((p) => ({ ...p, dyn: null }))), onend: () => { stop(); A.say(`<h2>한 번에 바뀌는 것과 <br>조금씩 커지는 것</h2><p>방금 들은 것은 <b>실험</b>이에요. 한 사람에서 모두까지 조금씩 키웠어요. 비발디의 악보에는 이렇게 적혀 있지 않아요.</p><p>비발디는 이 자리에서 사람 수를 한꺼번에 바꾸었어요. 두 가지가 어떻게 다르게 들렸나요?</p>`); } }).start(0, .4); })); }; };
  } },
  { name: '귀로 가려듣기', memo: ['4분, 태블릿에서 각자, 점수 있음', '몇 사람만 남았을 때 무엇이 함께 사라졌나요?', '베이스예요. 새들이 노래하는 동안에는 바이올린 세 대만 남아요. 새가 울기 바로 앞은 여린 메아리인데, 작지만 모두 함께 연주해요.', '새 소리가 시작되는 곳까지만 듣고 그림을 봐요.', '여기서는 색도 모양도 보여 주지 않아요. 다 같이 할 때는 “모두”에 주먹을 쥐고 “몇 사람”에 펴게 해 보세요. 바뀌는 순간 앞뒤 두 박쯤은 채점하지 않아요.'], run(A) {
    const from = 28, end = 122, X = [51.5, 108], truth = (b) => (b < 51.5 || b >= 108 ? 1 : 0), MK = []; let on = 0, done = false, lk = null; const hum = () => { A.scene = new Hum(A, C, { y: -.2 }); A.view({ w: 8, h: 4.4 }); }; hum();
    A.say(`<h2>비발디는 언제 <br>모두를 불렀을까요?</h2><p>이번에는 비발디가 정한 대로 들어요. <b>모두 함께</b> 연주하는 동안 누르고 있고, <b>몇 사람만</b> 연주하면 손을 떼세요.</p><p>소리가 작아져도 모두일 수 있어요. 크기 말고 소리의 <b>두께</b>를 들으세요. 한 번 끝까지 들은 결과가 점수로 남아요.</p>`);
    const p = perform(A, { rec: 'spring', from, end, bpm: 100, what: '비발디 봄 1악장 8마디부터', parts: PARTS, tick: (dt, t, b, run) => { if (!run) { lk = null; return; } const k = Math.floor((b - from) * 8); if (lk == null || k < lk || k - lk > 40) lk = k - 1; for (let i = lk + 1; i <= k; i++) MK[i] = on; lk = k; }, done: () => fin() }), oc = A.oncut;
    const h = hold(A, { on: () => { on = 1; if (!p.on && !done) p.start(); }, off: () => { on = 0; }, label: ['누르고 있기', '떼기'] }); A.oncut = () => { oc && oc(); h.cut(); };
    const fin = (see) => { done = true; h.stop(); let a = 0, n = 0; MK.forEach((m, i) => { const b = from + i / 8; if (b < from + 2 || X.some((x) => b > x - .5 && b < x + 2.5)) return; n++; if (m === truth(b)) a++; }); const pc = n ? Math.round(a / n * 100) : 0; if (!see) A.ear('tutti', pc >= 80, pc); A.play(); A.where(''); A.wd = null;
      const W = A.scene = new Rope({ col: C, sx: .125, back: 95, step: .25, y0: 78, path: path(), u: truth, t: end }); W.marks = []; let s = null; MK.forEach((m, i) => { const b = from + i / 8; if (m && s == null) s = b; if (!m && s != null) { W.marks.push([s, b]); s = null; } }); if (s != null) W.marks.push([s, end]); A.view({ at: [-5.8, -.28, 0], w: 12.6, h: 5.1, yaw: .05, pitch: .05, snap: true }); [[33, '모두'], [78, '새 (바이올린 셋)'], [115, '모두']].forEach(([b, t], i) => A.mark('l' + i, t, { cls: 'n2', at: () => [(b - end) * W.sx, -2.68, .2] })); if (!see) A.mark('me', '내가 누른 자리', { cls: 'nt', at: () => [(from + 11 - end) * W.sx, 1.8, .2] });
      A.say(`<h2>${see ? '비발디는 앞뒤에서 모두를 불렀어요.' : `${pc}퍼센트가 비발디와 같았어요.`}</h2><p>가운데는 새들이 노래하는 자리예요. 바이올린 세 대만 남고 <b class="hl">베이스도 쉬어요</b>. 보통은 혼자 연주할 때도 베이스가 받쳐 주는데, 이 자리는 특별해요. 모두가 돌아오면 베이스도 함께 돌아와요.</p>`); A.main('다음', () => A.next()); A.skip('다시 듣기', () => A.go(A.ch, A.st)); };
    if (A.T) A.skip('그림 보기', () => { p.stop(); fin(true); });
  } },
  { name: '돌아오는 모두', memo: ['3분, 칠판에서 다 같이', '세 번 가운데 어느 것이 어두웠나요?', '세 번째예요. 올림다단조로 돌아와요. 두 번째는 높이만 달라진 밝은 나장조예요.', '세 번의 돌아옴만 듣고(30초쯤) 답을 알려 줘요.', '리토르넬로는 “돌아온다”는 뜻이에요. 답을 고른 뒤에는 조각을 눌러 아무 자리나 들을 수 있어요.'], run(A) {
    const W = A.scene = new Rope({ col: C, sx: .037, back: 334, step: .5, y0: 78, ky: .06, path: path(), u: US, t: END, n: 9, tw: .34, r: .3, slack: .8 }), at = (b) => (b - END) * W.sx; A.view({ at: [-6.1, -.1, 0], w: 13, h: 4.6, yaw: .04, pitch: .04 });
    const R = [[108, 121], [160, 172.6], [220, 233]], T = [], heard = new Set(); A.say(`<h2>모두는 돌아올 때마다 <br>조금씩 달라요.</h2><p>세 번의 돌아옴을 모두 들어 보세요. 그 가운데 하나는 <b>어두운 빛깔</b>로 돌아와요. 어느 것일까요?</p>`);
    const P = A.play(`<div class="row" role="group" aria-label="듣기">${R.map((r, i) => `<button type="button" class="opt snd" data-r="${i}">${i + 1}번 듣기</button>`).join('')}</div><div class="row" role="group" aria-label="어두운 빛깔로 돌아온 것">${R.map((r, i) => `<button type="button" class="opt" data-i="${i}">${i + 1}번이 어둡다</button>`).join('')}</div>`), B = $$('[data-r]', P);
    const ps = R.map((r, i) => { const p = perform(A, { rec: 'spring', live: true, from: r[0], end: r[1], bpm: 100, slot: { querySelector: (q) => (q === '.snd' ? B[i] : null) }, label: `${i + 1}번 듣기`, parts: PARTS }); T.push(A.tick); return p; }); lock(P, true); if (A.T) lock(P, false); else A.where('세 번을 다 들으면 고를 수 있어요.', false);
    B.forEach((b, i) => { b.onclick = () => { const w = ps[i].on; ps.forEach((p) => p.stop()); if (!w) ps[i].start(R[i][0]); }; }); const halt = () => ps.forEach((p) => p.stop()); A.oncut = halt; let free = false;
    A.tick = (dt, t) => { T.forEach((f) => f(dt, t)); const i = ps.findIndex((x) => x.on), b = i < 0 ? null : ps[i].pos(); if (b != null && b > R[i][0] + 6) heard.add(i); if (!free && heard.size === 3) { free = true; lock(P, false); A.where(''); A.tell('이제 고를 수 있어요.'); } A.mark('now', b == null ? null : '', { cls: 'pin', at: () => [at(b), .2, .3] }); };
    $$('[data-i]', P).forEach((b) => { b.onclick = () => { if (+b.dataset.i !== 2) { nope(b); A.where('밝은 장조예요. 다른 것도 들어 보세요.'); return; } halt(); all(); }; });
    const all = () => { A.clip && A.clip.free(); A.where(''); W.tint = (b) => (b >= 219 && b < 233 ? C.live : null); W.key = ''; const Q = A.play('<button type="button" class="opt" data-s="-1">앞 대목</button><button type="button" class="opt snd">처음부터 듣기</button><button type="button" class="opt" data-s="1">뒤 대목</button>'); let cur = 0;
      const p = perform(A, { rec: 'spring', live: true, end: 328.4, bpm: 100, slot: Q, label: '처음부터 듣기', parts: PARTS, draw: (b) => { let k = 0; MAP.forEach((m, i) => { if (b >= m[0] - .1) k = i; }); cur = k; A.mark('now', '', { cls: 'pin', at: () => [at(b), .2, .3] }); A.where(`${MAP[k][1]}${MAP[k][2] ? ` · ${MAP[k][2]}` : ''}`, false); } }), jump = (k) => { cur = cl(k, 0, MAP.length - 1); const b = MAP[cur][0]; A.tell(`${MAP[cur][1]} ${MAP[cur][2]}`); if (p.on) p.seek(b); else p.start(b); };
      $$('[data-s]', Q).forEach((x) => { x.onclick = () => jump(cur + +x.dataset.s); }); A.ptr = { down: (e) => { const b = A.cam.hit(e.u, e.v, 0)[0] / W.sx + END; let k = -1; MAP.forEach((m, i) => { if (b >= m[0] - 2) k = i; }); if (k >= 0 && b < END + 6) jump(k); } };
      if (!A.port) MAP.forEach((m, i) => A.mark('m' + i, m[1] === '모두' || i === 3 ? m[i === 3 ? 1 : 2] : m[1], { cls: 'nt zz', at: () => [at((m[0] + (MAP[i + 1] ? MAP[i + 1][0] : END)) / 2), i % 2 ? -2.25 : 1.55, .2] }));
      A.say(`<h2>세 번째는 어두운 단조로 돌아왔어요.</h2><p>돌아오는 사이에는 새가 울고, 샘물이 흐르고, 천둥이 쳐요. 멀리 다녀와도 모두가 돌아오니 <b>길을 잃지 않아요</b>. 조각을 누르면 그 자리부터 들려요.</p>${term(['리토르넬로'], ['협주곡'])}`); A.main('다음', () => A.next()); A.skip(); }; if (A.T) A.skip('그림 보기', () => { halt(); all(); });
  } }
] };
