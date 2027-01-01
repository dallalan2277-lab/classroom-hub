// 표시한 음 (파헬벨 카논): 내 음은 조금 뒤에 다음 사람의 손에서 울려요. 점수 문항 bell
// baroque/src/ch/canon.js에서 옮겨 왔어요(커밋 4c05e02의 것). [S5] 표시가 붙은 곳만 달라요. '에어도 걸릴까'(nofit)는 시간이 남을 때만 해서 점수에 넣지 않아요
// 작곡가와 장르 글(S14)은 맨 아래 내보내는 것에 meet, part를 더하면 문을 드나들 때 불려요(sil/lesson/gate.js의 slot)
import { Stack, line } from '../scenes.js';
import { CANON, AIR } from '../data/score.js';
import { ask, lock, load, quiet, play, events, Batch, mix, al, hex, cl, $, $$ } from '../act.js';
import { nm, still } from '../ui.js';
import { PAL } from '../pal.js';
import { BELL, bare } from '../submit.js';

const pal = PAL.canon, C = pal.col, GR = CANON.ground, ML = CANON.line;
export const bassNotes = (turns) => Array.from({ length: turns * 8 }, (_, i) => [i, 1, GR[i % 8]]);
const VIEW = { at: [0, .25, -.6], w: 8.6, h: 3.9, yaw: .1, pitch: .16 };
// 세 바이올린은 같은 멜로디를 delay박씩 늦게 연주해요
const voices = (n, end) => (d, v = 3, id = 'o8') => Array.from({ length: v }, (_, k) => ({ n: n.filter((x) => x[0] < end - k * d).map((x) => [x[0] + k * d, x[1], x[2]]), id, v: [.46, .36, .3][k], bus: ['up', 'in', 'in2'][k] }));
const MORE = '따라오는 멜로디가 들어올 때까지 들어 보세요.';
// [S5] 문을 드나들 때 내 실이 걸리는 높이: 멜로디가 시작하는 높이
// [S5] 방울(2027-01-01 선생님이 빨간 공을 방울로 알아보지 못하셨어요): 방울을 걸 수 있는 음에는 빈 고리(hooks)가, 단 음에는 실을 감아 만든 방울(bells: [바퀴, 음] 목록)이 매달려요
const LOW = .37, DARK = hex('#4a0a16'), TAU = 6.2832; // LOW: 한 음에서 실이 가장 낮게 처지는 자리
class Fold extends Stack {
  constructor(o) { super(o); this.bells = null; this.hooks = false; this.rung = -9; this.bs = 1; this.ball = new Batch(40, 1, 1); this.trim = new Batch(220, 1, 1); }
  get y() { return this.Y(ML[0][2]); }
  hang(k, i) { const m = this.mel(k * this.w + i + LOW, k); return m == null ? null : this.P(k, i + LOW, m); }
  // 방울의 반지름: 휴대폰에서도 방울로 보이게 13픽셀은 되게
  size(L) { return cl(13 / L.ppu, .2, .32) * this.bs; }
  draw(L) {
    super.draw(L); if (!this.bells && !this.hooks) return; const t = this.now - this.rung, move = !still && t < 2.4, puff = this.hooks && !this.bells && !still ? 1 + .09 * Math.sin(this.now * 3.4) : 1, r = this.size(L), key = [r, this.lift.toFixed(3), this.ky, this.hooks, JSON.stringify(this.bells), move ? t : 0, puff].join();
    if (key !== this.bkey) {
      this.bkey = key; const O = this.ball.clear(), B = this.trim.clear(), C = this.col, hot = C.dot || C.hot, dark = mix(hot, DARK, .88), a = move ? .5 * Math.exp(-t * 1.9) * Math.sin(t * 8.5) : 0;
      // q에 a만큼 기울어 매달린 것 그리기: x, y와 굵기는 방울의 반지름을 1로 잰 것
      const pen = (q, a, g, s = 1) => { const c = Math.cos(a) * s * r, n = Math.sin(a) * s * r, at = (x, y) => [q[0] + x * c - y * n, q[1] + x * n + y * c, q[2] + .05]; return (T, x, y, x2, y2, w, col) => T.add(...at(x, y), ...at(x2, y2), w * s * r, al(col, g)); };
      const loop = (d, z) => { for (let j = 0; j < 16; j++) { const u = j / 16 * TAU, v = (j + 1) / 16 * TAU; d(B, z * Math.sin(u), z * (Math.cos(u) - 1), z * Math.sin(v), z * (Math.cos(v) - 1), .16, C.top); } };
      if (this.hooks) for (let i = 0; i < 8; i++) { const q = this.hang(0, i); if (q && !(this.bells && this.bells.some((e) => e[1] === i))) loop(pen(q, 0, 1, puff), .46); }
      for (const [k, i] of this.bells || []) {
        const q = k * this.w + i + LOW < this.upto && this.hang(k, i), g = cl(1 - (Math.max(0, this.lift - k) - this.keep) * .8), y = -1.74; if (!q || g <= .02) continue; const d = pen(q, a, g); loop(d, .42);
        for (let j = 4; j >= -4; j--) { const h = j * .21, x = Math.sqrt(1 - (Math.abs(h) + .07) ** 2) - .13; d(O, -x, y + h, x, y + h, .29, j > 0 ? mix(hot, C.top, .05 * j) : mix(hot, DARK, -.06 * j)); } // 가로로 감은 실 아홉 가닥
        [[-.93, .08, -.45, -.05], [-.45, -.05, .45, -.05], [.45, -.05, .93, .08], [-.001, -.38, .001, -.38, .36], [0, -.38, 0, -.86]].forEach(([x, h, x2, h2, w = .16]) => d(B, x, y + h, x2, y + h2, w, dark)); // 허리와 아래로 갈라진 틈
      }
    }
    L.draw(this.ball); L.matte(true); L.draw(this.trim); L.matte(false);
  }
}
// [S5] '에어도 걸릴까'를 하지 않고 마쳐요
const out = (A) => { A.st = A.cur.steps.length - 1; A.next(); };

export default { name: '표시한 음', work: '파헬벨 카논', pal, steps: [
  { name: '표시한 음', memo: ['4분, 태블릿에서 각자, 점수 있음', '되짚기 1분: 지난 시간, 파헬벨 카논의 베이스는 몇 박마다 처음으로 돌아왔죠? 오늘은: 방울은 몇 번 울렸나요? 그때 첫 번째 사람은 무엇을 하고 있었나요?' /* [S5] 차시를 여는 말. 고를 수 있는 안은 .project/stages/S5.md */, '방울은 세 번, 여덟 박마다 울려요. 첫 번째 사람은 그때 이미 다음 멜로디로 가 있어요.', '칠판에서 한 음만 골라 다 같이 듣고 손가락으로 방울을 세요.', '표시한 음은 높은 방울 소리로 들려요. 보기는 두 번째 방울이 울린 뒤에 켜져요. 지난 시간에 빠진 학생도 바로 할 수 있어요. 위의 ‘차례’에서 3차시 ‘표시한 음’을 고르게 하세요.' /* [S5] */], run(A, S) {
    const f = line(ML, .22), g = line(bassNotes(8), .12), W = A.scene = new Fold({ col: { ...C, dot: C.hot }, mel: (b) => f(b), bass: (b) => g(b), bassNow: true, show: 0, showTo: 0, upto: 8, keep: 2, link: 0 }); let at = -1, asked = false, free = false, turn = 0, eye = false, rings = -1; A.passFn = () => out(A); /* [S5] 뒤의 '에어도 걸릴까'는 시간이 남을 때만 해요 */ A.view({ ...VIEW, at: [0, 0, -.6], h: A.short ? 5 : 4.5 }); A.pre('hh', 'o8', 'hf');
    A.say(`<h2>음 하나에 방울을 달아 보세요.</h2><p>세 사람이 여덟 박씩 늦게 같은 멜로디를 연주해요. 첫 번째 사람의 음 하나에 방울을 달면, 그 음은 뒷사람들의 손에서도 울려요.</p><p><b>실 위의 음을 눌러</b> 방울을 달아 보세요.</p>`); const P = A.play(`<div class="row" role="group" aria-label="방울을 달 음">${ML.slice(0, 8).map((n, i) => `<button type="button" class="opt" style="min-width:46px" data-n="${i}">${nm(n[2])}</button>`).join('')}</div>`), B = $$('.opt', P), pick = (i) => { at = i; W.bells = [[0, i]]; W.rung = W.now; hung(); A.tell(`${nm(ML[i][2])}에 방울을 달았어요.`); B.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); quiet(load(A, 'hh').then(() => { S.play('hh', ML[i][2] + 12, { v: .5, dur: 1 }); hung(); })); A.main('셋이 함께 듣기', go); };
    // [S5] 걸 수 있는 음마다 빈 고리와 이름을, 달고 나면 방울 아래에 무엇을 했는지 적어요(옆으로 눕힌 휴대폰에서는 글이 베이스 실을 가려서 아래 줄에)
    const names = (on) => { W.hooks = on; $('#hit').style.cursor = on ? 'pointer' : ''; ML.slice(0, 8).forEach((n, i) => A.mark('h' + i, on ? nm(n[2]) : null, { cls: 'nt', dy: -13, at: () => { const q = W.hang(0, i); return [q[0], q[1] + .12, q[2]]; } })); if (!on) { W.bells = null; A.mark('hung', null); A.where(''); } };
    const hung = () => { if (at < 0 || !W.hooks) return; const t = `${nm(ML[at][2])}에 방울을 달았어요`, i = at; A.where(A.short ? t : '', false); A.mark('hung', A.short ? null : t, { cls: 'tip tag', dy: 20, at: () => { const q = W.hang(0, i), r = W.size(A.L), n = Math.ceil(100 / A.L.ppu / W.sx); let y = q[1] - 2.9 * r; for (let j = Math.max(0, i - n); j <= Math.min(7, i + n); j++) y = Math.min(y, W.hang(0, j)[1] - 1.1 * r); /* 글이 닿는 옆의 고리보다 아래로 */ return [q[0], y, q[2]]; } }); }; A.onsize = hung; names(true); A.off.push(() => { $('#hit').style.cursor = ''; });
    B.forEach((b) => { b.onclick = () => pick(+b.dataset.n); }); A.ptr = { down: (p) => { if (asked) return; const u = W.u(A.cam.hit(p.u, p.v, 0)[0]); if (u > -.5 && u < 8.5) pick(cl(Math.round(u - LOW), 0, 7)); /* [S5] 가장 가까운 고리에 */ } };
    const go = () => { const my = ++turn; /* [S5] 소리를 기다리는 사이에 그림을 열면 앞 누름은 버려요 */ const hid = W.hooks; A.ptr = null; names(false); rings = -1; quiet(load(A, 'o8', 'hf', 'hh').then(() => { if (my !== turn) return; if (A.mutely) { eye = A.eyed = true; A.where('소리가 나지 않아서 그림으로 보여 줘요. 방울이 울리는 자리에 표시가 떠요.', false); } /* [S5] */ else if (hid) A.where('방울은 숨겼어요. 귀로 찾아보세요.'); /* 달아 둔 방울이 떨어진 줄 알지 않게 */ const L = 32, ps = voices(ML, L)(8, 3); ps.push({ n: bassNotes(4), id: ['hf', 'o8'], v: [.38, .22], bus: 'low' }, { n: [0, 1, 2].map((k) => [at + k * 8, 1, ML[at][2]]), id: 'hh', up: 12, v: .62, bus: 'bell' }); play(A, { bpm: 92, end: L, events: events(ps) }).start(0, .35); })); W.upto = .01; W.lift = 0; if (!asked) q(); A.main('다시 듣기', go); };
    const q = () => { asked = true; A.say(`<h2>두 번째 방울이 울릴 때 <br>첫 번째 사람은 무엇을 하고 있었나요?</h2><p>방울이 두 번 울리면 고를 수 있어요. 다시 들어도 좋아요. 처음 고른 답이 점수가 돼요.</p>`); const Q = ask(A, 'bell', '', BELL, 1, reveal, { why: { 0: '방울은 두 번째 사람의 손에서 울렸어요. 첫 번째 사람의 소리를 따라가 보세요.', 2: '첫 번째 사람은 한 번도 쉬지 않아요. 첫 번째 사람의 소리를 따라가 보세요.' } }); lock(Q, true); free = false; };
    A.tick = () => { if (!(A.seq && A.seq.run)) return; const b = A.seq.raw; W.upto = Math.max(.01, b); if (eye) bell(b); if (!free && asked && b > at + 9) { free = true; lock(document, false); A.tell('이제 고를 수 있어요.'); } };
    // [S5] 소리가 안 나는 기기에서는 방울이 울리는 자리를 그림으로 보여 줘요. 첫 번째 사람의 실 끝은 그때 이미 다른 데 가 있어요
    const bell = (b) => { const k = Math.floor((b - at) / 8), on = b >= at && k < 3 && b - at - k * 8 < 2.4; A.mark('bell', on ? `방울 ${k + 1}번` : null, { cls: 'tag nt', at: () => { const q = W.P(Math.max(0, Math.floor((W.upto - 1e-6) / 8) - k), at + .3, ML[at][2]); return [q[0], q[1] + .34, q[2]]; } }); W.bells = b >= at ? [[0, at]] : null; if (on && k !== rings) { rings = k; W.rung = W.now; } /* 울릴 때마다 흔들려요 */ };
    const reveal = () => { turn++; eye = false; names(false); A.mark('bell', null); /* [S5] */ A.play(); A.seq && A.seq.stop(); A.tick = null; Object.assign(W, { mel: (b) => f(b % 8), upto: 24, lift: 2, link: 2, bassNow: false, showTo: 1, bells: [0, 1, 2].map((k) => [k, at]), keep: 3, dz: .8, dy: .42, bs: .74 /* 방울이 다음 사람의 실을 가리지 않게 */ }); W.key = ''; W.tint = (k) => [C.top, C.two, C.three][k]; A.view({ at: [-.35, .6, -.8], w: 9.6, h: 4.4, yaw: .1, pitch: .14 }); ['첫', '두', '세'].forEach((t, k) => A.mark('p' + k, `${t} 번째 사람`, { cls: 'nt', at: () => { const p = W.P(k, 0, ML[0][2]); return [p[0] - .72, p[1], p[2]]; } }));
      A.say(`<h2>같은 음이 여덟 박마다 <br>다음 사람의 손에서 울렸어요.</h2><p>그때 첫 번째 사람은 벌써 다른 멜로디로 나아가 있었어요. 그래서 셋이 똑같은 멜로디를 연주해도, 한순간에는 저마다 다른 음을 내요.</p><p>카논에서 <b class="hl">반대쪽 끝</b>을 잡은 것은 조금 전의 나예요.</p>`); A.main('다음', () => out(A)); A.skip('다시 해 보기', () => A.go(A.ch, A.st)); $('.opt', A.play('<button type="button" class="opt alt">시간이 남으면: 에어도 걸릴까?</button>')).onclick = () => { if (!bare(A, A.ch)) A.D.done[A.ch] = 1; A.go(A.ch, 1); }; /* [S5] */ };
    A.main('음을 골라 주세요', () => {}, false); if (A.T) A.skip('그림 보기', () => { if (at < 0) at = 0; asked = true; A.ptr = null; A.where(''); reveal(); });
  } },
  { name: '에어도 걸릴까', memo: ['4분, 시간이 남을 때만, 점수 없음' /* [S5] */, '에어는 왜 어느 폭에서도 어울리지 않을까요?', '“겹치려고 만든 멜로디가 아니라서요”면 충분해요. 8박을 고르면 “셋 가운데 가장 낫지만 네 번에 한 번은 부딪혀요” 하고 받아 주세요.', '8박만 다 같이 듣고 답을 알려 줘요.', '함정이 있는 물음이에요. 되풀이되는 베이스가 없는 카논도 많아요. 돌림노래가 그래요.'], run(A) {
    const N = AIR.v[0].filter((n) => n[0] < 24), f = line(N, .25), W = A.scene = new Fold({ col: C, mel: (b) => f(b), show: 0, showTo: 0, w: 8, wTo: 8, keep: 2, upto: 8, y0: 74, link: 0 }), heard = new Set(); let w = 0, turn = 0; A.view(VIEW); A.pre('o8');
    A.say(`<h2>1차시의 에어도 <br>셋이 겹치면 어울릴까요?</h2><p>바흐 에어의 멜로디로 똑같이 해 봐요. 세 가지 폭을 모두 들어 보고, 맞는 폭이 있는지 정하세요.</p>`); const P = A.play(`<div class="row" role="group" aria-label="들어 보기">${[4, 8, 12].map((x) => `<button type="button" class="opt snd" data-w="${x}">${x}박 뒤</button>`).join('')}</div>`), B = $$('.opt', P), main = () => A.main(heard.size < 3 ? `${3 - heard.size}가지 더 들어 보기` : '정하기', fix, heard.size >= 3);
    const stop = () => { A.seq && A.seq.stop(); B.forEach((b) => b.classList.remove('run')); }; B.forEach((b) => { b.onclick = () => { const x = +b.dataset.w, run = A.seq && A.seq.run, same = w === x && run, early = run && !heard.has(w), my = ++turn; stop(); A.where(early ? MORE : ''); if (same) return; w = x; if (A.T) heard.add(x); b.classList.add('run'); b.setAttribute('aria-pressed', 'true'); W.wTo = x; W.upto = .01; W.lift = 0; quiet(load(A, 'o8').then(() => { if (my !== turn) return; if (A.mutely) { W.link = 2; W.showTo = 1; A.eyed = true; A.where('소리가 나지 않아서 그림으로 보여 줘요. 붉은 실은 두 멜로디가 부딪힌 자리예요.', false); } /* [S5] */ play(A, { bpm: 76, end: 22, events: events(voices(N, 22)(x, 2)), onend: stop }).start(0, .3); })); main(); }; }); A.oncut = () => { turn++; stop(); }; A.tick = () => { if (!(A.seq && A.seq.run)) return; W.upto = Math.max(.01, A.seq.raw); if (A.seq.raw > w + 4 && !heard.has(w)) { heard.add(w); A.where(''); main(); } };
    const fix = () => { turn++; stop(); const V = [0, 4, 8, 12]; A.say(`<h2>맞는 폭이 있었나요?</h2><p>처음 고른 답을 선생님께 함께 보내요. 점수에는 넣지 않아요.</p>`); ask(A, null, '', ['맞는 폭이 없다', '4박', '8박', '12박'], 0, reveal, { why: { 1: '다시 들어 보세요. 거의 절반이 부딪혀요.', 2: '셋 가운데 가장 낫지만, 네 번에 한 번꼴로 부딪혀요.', 3: '다시 들어 보세요. 거의 절반이 부딪혀요.' } }); $$('#play .opt').forEach((b) => { const o = b.onclick, i = +b.dataset.i; b.onclick = () => { if (!b.classList.contains('no')) A.ear('nofit', i === 0, V[i]); o(); }; }); A.main('다시 들어 보기', () => A.go(A.ch, A.st)); };
    const reveal = () => { turn++; A.play(); Object.assign(W, { wTo: 8, upto: 16, lift: 1, showTo: 1, link: 2 }); A.tick = null; A.say(`<h2>에어는 세 폭 모두에서 부딪혔어요.</h2><p>붉은 실은 두 멜로디가 부딪힌 자리예요. 에어의 멜로디는 겹치려고 지은 것이 아니에요.</p><p>카논은 처음부터 <b>조금 전의 나</b>와 어울리도록 음을 골라 지어요. 파헬벨은 <b class="hl">여덟 박마다 돌아오는 베이스</b>에 맞추어 그 일을 했어요.</p>`); A.main('다음', () => A.next()); A.skip('다시 들어 보기', () => A.go(A.ch, A.st)); }; main(); if (A.T) A.skip('그림 보기', () => { stop(); reveal(); });
  } },
] };
