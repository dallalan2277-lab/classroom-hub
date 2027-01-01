// 고리 (파헬벨 카논): 조금 전의 나와 함께 연주해요. 몇 박 뒤에 돌아와야 어울릴까요? 점수 문항 ring은 '고리 폭 찾기'
// baroque/src/ch/canon.js에서 옮겨 왔어요(커밋 4c05e02의 것). [S4] 표시가 붙은 곳만 달라요. '표시한 음'은 3차시, '에어도 걸릴까'는 시간이 남을 때 하는 것이라 S5가 옮겨요
// 작곡가와 장르 글(S14)은 맨 아래 내보내는 것에 meet, part를 더하면 문을 드나들 때 불려요(sil/lesson/gate.js의 slot)
import { Stack, line, clash } from '../scenes.js';
import { CANON } from '../data/score.js';
import { load, quiet, play, events, Batch, mix, al, $, $$, cl } from '../act.js';
import { nm, still } from '../ui.js';
import { PAL } from '../pal.js';
import { perform } from '../perform.js';
import { term } from '../words.js';
import { Cam } from '../loom.js';
import { composer, memos } from '../talk.js';

const pal = PAL.canon, C = pal.col, GR = CANON.ground, ML = CANON.line, WS = [2, 4, 6, 8, 10];
export const bassNotes = (turns) => Array.from({ length: turns * 8 }, (_, i) => [i, 1, GR[i % 8]]);
export const VIEW = { at: [0, .25, -.6], w: 8.6, h: 3.9, yaw: .1, pitch: .16 };
// 고리로 말린 조각을 보는 자리와 모양
export const RING = { curl: 1, curlTo: 1, sx: 2.7, dh: .52, turn: 1 }, RVIEW = { at: [0, .75, -3.2], w: 9.4, h: 5.6, yaw: .42, pitch: .3 };
// 세 바이올린은 같은 멜로디를 delay박씩 늦게 연주해요
export const voices = (n, end) => (d, v = 3, id = 'o8') => Array.from({ length: v }, (_, k) => ({ n: n.filter((x) => x[0] < end - k * d).map((x) => [x[0] + k * d, x[1], x[2]]), id, v: [.46, .36, .3][k], bus: ['up', 'in', 'in2'][k] }));
export const rate = (f, w, len) => { let a = 0, n = 0; for (let b = w; b < len; b += .125) { const x = f(b, 1), y = f(b - w, 1); if (x != null && y != null) { n++; a += clash(x, y) ? 1 : 0; } } return n ? Math.round(a / n * 100) : 0; };
// 지금 들리는 세 바퀴에 세 사람의 색, 그 앞은 옅게
const MORE = '따라오는 멜로디가 들어올 때까지 들어 보세요.';
const tint3 = (A) => (k) => { const n = Math.floor(Math.max(0, A.scene.upto - 1e-6) / A.scene.w) - k; return n <= 0 ? C.top : n === 1 ? C.two : C.three; };

// [S4] 손으로 만지는 겹: 실 끝에 고리(hoop)가 있어서 당겨 접고, 매듭(ties)을 묶으면 조금 전 매듭과 곧은 실로 이어져요
// [S4] 끌 수 있는 때(pull)에는 고리 양옆에 끄는 쪽을 가리키는 꺾은 실이 있어요(2027-01-01 선생님이 어느 쪽으로 끌지 알아보지 못하셨어요)
const TAU = 6.2832, R = .3;
class Hand extends Stack {
  constructor(o) { super(o); this.dot0 = 0; this.ties = []; this.pull = 0; this.back = new Batch(90, 1, 1); this.fore = new Batch(180, 1, 1); this.under = new Batch(8, 1, 1); }
  // 문을 드나들 때 내 실이 걸리는 높이: 펼쳐 있을 때는 멜로디가 시작하는 높이, 고리로 말렸을 때는 베이스
  get y() { return this.curl > .5 ? this.Yb(GR[0]) : this.Y(ML[0][2]); }
  // 앞으로 돌려세우기: face에 바퀴 안의 박을 적으면 그 자리가 보는 쪽으로 와서 멈춰요
  frame(dt, T) { super.frame(dt, T); if (this.face == null) return; let d = (RVIEW.yaw - (this.face / this.w - .5) * TAU - this.spin) % TAU; if (d > TAU / 2) d -= TAU; if (d < -TAU / 2) d += TAU; if (still || Math.abs(d) < .003) { this.spin += d; this.face = null; } else this.spin += d * (1 - Math.exp(-dt * 2.6)); }
  // 고리로 말렸을 때 n바퀴가 차지하는 자리: 맨 위와 맨 아래의 동그라미. 도는 동안 어느 쪽이 앞에 와도 이 안이에요
  rims(n) { const ky = this.ky; if (this.kt) this.ky = this.kt; const k = this.kc, m = ML.map((q) => q[2]), hi = (Math.max(...m) - this.y0) * this.ky * k + n * this.dh + .15, lo = this.Yb(Math.min(...GR)) - .15, r = this.r + .1, z = -this.r, out = []; this.ky = ky; for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; for (const y of [hi, lo]) out.push([Math.sin(a) * r, y, Math.cos(a) * r + z]); } return out; }
  // 멜로디가 없는 첫 바퀴에서는 베이스에 묶여요
  spot(b) { const k = Math.floor(b / this.w), u = b - k * this.w, m = this.mel && this.mel(b, k); return m == null ? this.B(k, u, this.bass(b)) : this.P(k, u, m); }
  way(e) { return e < 0 ? this.w > 2.1 : this.w < 9.9; } // 그쪽으로 더 끌 수 있나
  hoopAt() { const n = Math.max(1, Math.ceil((this.upto - 1e-6) / this.w)), u = Math.min(this.w, this.upto - (n - 1) * this.w); if (this.hoop === 'now') return this.spot(Math.max(0, this.upto - .02)); const m = this.mel(Math.max(0, (n - 1) * this.w + u - .02), n - 1); if (m != null) this.hm = m; /* 음과 음 사이에서는 앞 음의 높이에 머물러요 */ return this.P(n - 1, u, m != null ? m : this.hm || this.y0); }
  draw(L) {
    const Z = this.back.clear(), F = this.fore.clear(), U = this.under.clear(), T = this.now, far = (c, f) => (f > .995 ? c : mix(c, [...C.wall.slice(0, 3), c[3]], .62 * (1 - f))); let o = null, p = null;
    for (const [b, at] of this.ties) { const g = cl(1 - (Math.max(0, this.lift - Math.floor(b / this.w)) - this.keep) * .8); if (g <= .02) { p = null; continue; } const q = this.spot(b), B = q[3] < .5 ? Z : F, c = far(al(C.bass, g), q[3]), z = q[2] + .06; if (p && (p[3] > .3 || q[3] > .3)) B.add(p[0], p[1], p[2] + .06, q[0], q[1], z, .05, far(al(C.bass, .8 * g), p[3]), far(al(C.bass, .8 * g), q[3])); B.add(q[0] - .001, q[1], z, q[0] + .001, q[1], z, Math.max(.26, this.dot0 / L.ppu) * (1 + .9 * Math.exp(-(T - at) * 5)), c); p = q; }
    if (this.hoop && this.mel) { const q = this.hoopAt(), r = (this.hoop === 'now' ? .2 : R) * (1 + (this.held || !this.breath ? 0 : .07 * Math.sin(T * 3.4))); for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU, w = [q[0] + r * Math.cos(a), q[1] + r * Math.sin(a), q[2] + .06 + .05 * Math.sin(a * 2)]; if (o) F.add(...o, ...w, .066, al(C.top, 1)); o = w; }
      if (this.pull) { const s = R + .2 + (this.held || !this.breath ? 0 : .07 * (.5 + .5 * Math.sin(T * 3.4))), h = .17; for (const e of [-1, 1]) { if (!this.way(e)) continue; const x = q[0] + e * s, z = q[2] + .07; for (const y of [h, -h]) { const l = [x, q[1] + y, z, x + e * .15, q[1], z]; U.add(...l, .17, al(C.wall, 1)); /* 지나가는 실과 떨어져 보이게 바탕색을 깔아요 */ F.add(...l, .075, al(C.top, 1)); } } } }
    L.draw(Z); super.draw(L); if (this.pull && this.hoop) { L.matte(true); L.draw(U); L.matte(false); } L.draw(F);
  }
}

export default { name: '조금 전의 나', work: '파헬벨 카논', pal, ...composer('canon'), // [S14]
  // [S4] 다 하고 나오면 내 실에 매듭이 하나 생겨요: 진짜 연주를 들으며 묶은 매듭의 수
  knot: (A) => (A.tied ? { d: .2, t: `매듭 ${A.tied}개를 묶었어요` } : null), steps: [
  { name: '고리 폭 찾기', memo: ['6분, 태블릿에서 각자, 점수 있음', '베이스는 몇 박 만에 처음으로 돌아왔나요?' /* [S4] 되짚기는 2차시의 첫 활동으로 갔어요 */, '답은 여덟 박이에요. 베이스 없이 고르면 의견이 갈리는데 그게 맞아요. 열 박을 고르면 “거의 맞았어요, 베이스만 다시 세어 볼까요?” 하고 말해 주세요.', '칠판에서 4박과 8박만 베이스와 함께 견주어요.', '흰 고리를 왼쪽이나 오른쪽으로 끌었다 놓아도 되고 아래 단추를 눌러도 돼요. 왼쪽으로 끌면 뒷사람이 빨리, 오른쪽으로 끌면 늦게 들어와요. 돌림노래를 떠올리게 하면 쉬워요. 파헬벨처럼 같은 높이로 따라가는 카논이 흔하지만, 다른 높이로 따라가는 카논도 있어요.', ...memos('canon')], run(A, S) {
    const f = line(ML, .22), g = line(bassNotes(8), .12), W = A.scene = new Hand({ col: C, mel: (b) => f(b), show: 0, showTo: 0, w: 8, wTo: 8, keep: 2, link: 0, bassNow: true }), tried = new Set(), sure = new Set(); let low = false, w = 0, fixed = false, turn = 0; W.upto = 8; W.hoop = 'end'; W.pull = 1; W.breath = !A.still; A.view({ ...VIEW, at: [.2, .25, -.6], w: 10.7 }); /* [S4] 열 박까지 펴도 고리가 화면 안에 있게 */ A.pre('o8', 'hf'); A.tied = 0;
    A.say(`<h2>조금 전의 내가 <br>다시 들어온다면?</h2><p>한 사람이 멜로디를 시작해요. 똑같은 멜로디를 다른 사람이 <b>몇 박 뒤에</b> 다시 시작해요. 돌림노래처럼요.</p><p>몇 박 뒤에 들어와야 두 멜로디가 어울릴까요?</p><p><b>흰 고리를 왼쪽이나 오른쪽으로 끌어 보세요.</b> 뒷사람이 들어오는 때가 바뀌어요. 손을 놓으면 들려요. 아래 단추를 눌러도 똑같아요.</p>`); /* [S4] 끌기 */
    const P = A.play(`<div class="row slim" role="group" aria-label="몇 박 뒤에 들어올까요?">${WS.map((x) => `<button type="button" class="opt snd" data-w="${x}">${x}박 뒤</button>`).join('')}</div>`), B = $$('.opt', P);
    const stop = () => { A.seq && A.seq.stop(); B.forEach((b) => b.classList.remove('run')); }, main = () => { if (!low) A.main(tried.size < 2 ? `${2 - tried.size}가지 더 들어 보기` : '베이스 부르기', bring, tried.size >= 2); else A.main(sure.size < 3 ? `${3 - sure.size}가지 더 들어 보기` : w ? `${w}박으로 정하기` : '정하기', fix, sure.size >= 3 && !!w); };
    // [S4] 소리가 안 나는 기기에서는 두 멜로디 사이에 실을 걸어, 부딪힌 자리를 붉게 보여 줘요. 그림을 보고 골랐다고 함께 적혀요
    const eye = () => { if (!A.mutely) return ''; W.link = 2; W.showTo = 1; A.eyed = true; return '소리가 나지 않아서 그림으로 보여 줘요. 붉은 실은 두 멜로디가 부딪힌 자리예요.'; };
    // 따라오는 멜로디가 들어오고 네 박을 더 들어야 들은 것으로 세요(교사 모드는 누르면 바로)
    const got = () => { if (!tried.has(w) || (low && !sure.has(w))) { tried.add(w); if (low) sure.add(w); A.where(''); main(); } }, short = () => w && A.seq && A.seq.run && !(low ? sure : tried).has(w), go = (x) => { const same = w === x && A.seq && A.seq.run, early = short(), my = ++turn; /* [S4] 소리를 기다리는 사이에 다른 폭을 누르면 앞 누름은 버려요 */ stop(); A.where(early ? MORE : ''); if (same) return; w = x; if (A.T) got(); B.forEach((b) => { b.setAttribute('aria-pressed', +b.dataset.w === x); b.classList.toggle('run', +b.dataset.w === x); }); W.hoop = 'end'; W.pull = 0; /* 듣는 동안에도 고리가 실 끝을 따라가서, 언제든 당길 수 있는 것이 보여요 */ A.mark('w', null); W.wTo = x; W.upto = 0; W.lift = 0; quiet(load(A, 'o8', 'hf').then(() => { if (my !== turn) return; const L = 26, ps = voices(ML, L)(x, 2), t = eye(); if (t) A.where(t, false); if (low) ps.push({ n: bassNotes(4).filter((n) => n[0] < L), id: ['hf', 'o8'], v: [.38, .22], bus: 'low' }); play(A, { bpm: 92, end: L, events: events(ps), onend: () => { stop(); rest(); } }).start(0, .35); })); main(); };
    B.forEach((b) => { b.onclick = () => go(+b.dataset.w); }); A.oncut = () => { turn++; stop(); if (drag) { W.wTo = drag.w; drag = null; A.mark('w', null); press(w); } /* 끌다가 자리를 비우면 끌기 전으로 */ rest(); }; A.tick = () => { if (!(A.seq && A.seq.run)) return; W.upto = Math.max(.01, A.seq.raw); if (A.seq.raw > w + 4) got(); };
    // [S4] 당겨 접기: 실 끝의 고리를 옆으로 끌면 접히는 폭이 손을 따라오고, 놓으면 가까운 폭으로 맞춰져 바로 들려요. 두 겹이 곧 '지금의 나'와 '조금 전의 나'예요
    let drag = null; const rest = () => { if (fixed || drag) return; W.hoop = 'end'; W.held = false; W.pull = 1; W.upto = (w || 4) * 2; if (!w) W.upto = 8; }, u0 = (p) => A.cam.hit(p.u, p.v, 0)[0], snap = (x) => WS.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
    // 고리 옆의 말: 쉬고 있을 때는 어느 쪽이 빨리이고 늦게인지, 끄는 동안에는 몇 박 뒤인지. 끄는 동안 아래의 같은 단추도 함께 켜져요
    const ends = (a) => { const n = Math.max(1, Math.ceil((W.upto - 1e-6) / W.w)), Y = []; for (let u = W.w - a; u <= W.w; u += a / 6) for (const k of [n - 1, n - 2]) { const m = k >= 0 && u >= 0 ? W.mel(k * W.w + Math.min(u, W.w - .02), k) : null; if (m != null) Y.push(W.P(k, u, m)[1]); } return Y; }; // 고리 바로 왼쪽 a박 동안 실들의 높이
    const sides = () => [['soon', -1, '빨리'], ['late', 1, '늦게']].forEach(([k, e, t]) => A.mark(k, t, { cls: 'tip halo', dy: 16, at: () => { if (!W.pull || W.held || !W.way(e) || (low && w)) return null; /* 베이스가 있을 때는 노란 실과 겹쳐서 처음에만 */ const q = W.hoopAt(); return [q[0] + e * .7, Math.min(q[1] - R, ...ends(1.5)) - .06, q[2]]; } })); sides();
    const press = (n) => B.forEach((b) => b.setAttribute('aria-pressed', +b.dataset.w === n));
    const word = () => { press(drag.n); const m = A.mark('w', `${drag.n}박 뒤<small>뒷사람이 들어와요</small>`, { cls: 'n3 tipin halo' /* 이름에 tip이 있으면 화면 밖으로 나가지 않아요 */, at: () => { const q = W.hoopAt(); return [q[0], Math.max(q[1] + R, ...ends(1.5)) + .06, q[2]]; } }); m.dy = -m.el.offsetHeight / 2 - 4; };
    A.ptr = { down: (p) => { if (fixed) return; turn++; if (A.seq && A.seq.run && short()) A.where(MORE); stop(); drag = { x: u0(p), w: W.wTo, n: snap(W.wTo), px: p.x, go: false }; W.hoop = 'end'; W.pull = 1; W.held = true; W.upto = W.w * 2; }, move: (p) => { if (!drag) return; if (!drag.go) { if (Math.abs(p.x - drag.px) < 6) return; drag.go = true; A.where(''); word(); } const x = cl(drag.w + (u0(p) - drag.x) * 2 / W.sx, 1.7, 10.4), n = snap(x); W.w = W.wTo = x; W.upto = x * 2; if (n === drag.n) return; drag.n = n; word(); /* 그 폭에서 처음 만나는 두 음을 살짝 울려요 */ if (S.ready('hf')) [ML[0], ML.find((q) => q[0] <= n && q[0] + q[1] > n)].forEach((q) => q && S.play('hf', q[2], { v: .3, bus: 'up', dur: 1 })); },
      up: () => { const d = drag; drag = null; W.held = false; if (!d) return; if (d.go) go(d.n); else { rest(); A.where('고리를 누른 채로 왼쪽이나 오른쪽으로 끌어 보세요.'); } }, cancel: () => { const d = drag; drag = null; W.held = false; A.mark('w', null); press(w); if (d) { W.wTo = d.w; rest(); } } };
    A.off.push(() => { $('#hit').style.cursor = ''; }); $('#hit').style.cursor = 'ew-resize';
    const bring = () => { turn++; stop(); low = true; w = 0; B.forEach((b) => b.removeAttribute('aria-pressed')); W.bass = (b) => g(b); W.w = W.wTo = 8; W.hoop = 'end'; W.pull = 1; W.upto = 7.98; W.lift = 0; A.view({ ...VIEW, at: [.2, .02, -.6], w: 10.7, h: 4.3 }); /* [S4] 베이스가 단추에 가리지 않게 */ A.say(`<h2>이제 베이스가 함께 걸어요.</h2><p>베이스가 자꾸 처음으로 돌아가요. <b>몇 박 만에</b> 돌아오는지 세면서 들어 보세요.</p><p>아까 괜찮았던 폭도 베이스와 함께 들으면 달라질 수 있어요. 적어도 세 가지를 듣고 가장 잘 어울리는 폭을 정하세요. 처음 정한 폭이 점수가 돼요.</p>`); main(); A.tell('베이스가 들어왔어요.'); };
    const fix = () => { if (fixed) return; const ok = w === 8; A.ear('ring', ok, w); if (!ok) { A.where(w === 10 ? '거의 어울려요. 두 번째 바퀴에 베이스와 부딪히는 곳이 두 군데 있어요. 베이스가 돌아오는 때를 세어 보세요.' : '따라오는 멜로디가 베이스와 자꾸 부딪혀요. 베이스가 처음으로 돌아오는 때를 세어 보세요.'); return; } fixed = true; stop(); reveal(); };
    const reveal = () => {
      turn++; A.ptr = null; W.hoop = null; A.unmark(/^(w|soon|late)$/); $('#hit').style.cursor = ''; // [S4] 다 찾았으면 더 접지 않아요
      if (tried.size) { A.D.found.tried = [...tried].sort((a, b) => a - b); A.store.save(); } W.bass = (b) => g(b); A.play(); A.where(''); A.tick = null; // 어긋난 폭의 엉킨 모습 → 여덟 박으로 줄이면 베이스가 한 줄로 → 말면 고리로 닫혀요
      const bad = [...sure].reverse().find((x) => x !== 8) || 6; Object.assign(W, { bassNow: false, link: 2, keep: 9, upto: 32, showTo: 1, w: bad, wTo: bad, lift: Math.ceil(32 / bad) - 1 }); W.tint = (k) => [C.three, C.two, C.top, C.top][k % 4]; A.view({ ...VIEW, at: [0, .45, -1], h: 4.9 });
      const names = (on) => GR.forEach((m, i) => A.mark('g' + i, on ? nm(m) : null, { cls: 'nt', at: () => { const b = [W.X(i + .5), W.Yb(m)], f = W.bend([...b, 0])[3]; const flat = W.curl < .02, q = W.bend([b[0], b[1] - .22, flat ? 0 : .34]); return [q[0], q[1], q[2], flat ? 1 : Math.min(1, Math.max(0, (f - .42) / .3))]; } })), end = () => { if (S.on && S.ready('o8')) { S.play('hf', 50, { v: .6, bus: 'low', dur: 3 }); S.play('o8', 38, { v: .4, bus: 'low', dur: 2.4 }); } };
      A.later(1500, () => { W.wTo = 8; }); A.later(3000, () => names(true)); A.later(4600, () => { W.curlTo = RING.curl; W.sxTo = RING.sx; W.dh = RING.dh; W.turn = A.still ? 0 : 2; A.view(A.short ? { ...RVIEW, at: [0, .35, -3.2], h: 6.4 } : { ...RVIEW, at: [0, .42, -3.2], h: 6.4 }); /* [S4] 베이스의 음 이름이 아래 단추 줄에 걸리거나 잘리지 않게 */ A.later(1700, end); });
      A.say(`<h2>여덟 박마다 <br>베이스가 처음으로 돌아와요.</h2><p>그래서 여덟 박 전의 나와 지금의 내가 <b class="hl">같은 베이스 위에</b> 서요. 여덟 박으로 접으니 베이스가 한 줄로 모이고, 둥글게 말면 고리로 닫혀요. 멜로디만 그 위로 감겨 올라가요.</p>${term(['카논'])}`); A.main('다음', () => A.next()); A.skip('다시 들어 보기', () => A.go(A.ch, A.st));
    };
    main(); if (A.T) A.skip('그림 보기', () => { fixed = true; stop(); reveal(); });
  } },
  { name: '진짜 연주', keys: '키보드에서는 스페이스로 매듭을 묶어요.', memo: ['3분, 태블릿에서 각자. 칠판에서는 다 같이', '멜로디는 어디에서 잘아지고 어디에서 느긋해지나요?', '첫 바퀴는 베이스 혼자예요. 멜로디는 둘째 바퀴에 들어와 두 바퀴마다 두 배씩 잘아지다가, 여덟째 바퀴에서 갑자기 느긋해져요.', '다섯 바퀴(45초쯤)만 듣고 넘어가요.', '매듭 묶기는 점수가 없어요. 아무 데나 하나 묶고, 여덟 박 뒤 같은 자리에서 또 묶으면 매듭이 위아래로 가지런히 이어져요. 칠판에서는 한 바퀴마다 다 같이 손을 한 번 들면 돼요. 베이스는 여덟 음을 스물여덟 번 되풀이해요.' /* [S4] */], run(A, S) {
    const L = 208, M8 = ML.map(([b, d, m]) => [b + 8, d, m]), f = line(M8, .16), g = line(bassNotes(28), .12), W = A.scene = new Hand({ col: C, mel: (b) => f(b), bass: (b) => g(b), keep: 3, step: .0625, ...RING }); W.tint = tint3(A); if (A.still) W.turn = 0; let over = false;
    // [S4] 고리가 글과 단추 사이에 꼭 들어오게: 도착할 눈 자리에서 고리의 위아래와 양옆을 재어, 넘치면 물러나고 치우치면 옮겨요. 화면을 돌리거나 영상이 열려도 다시 맞춰요
    const look = () => { const F = A.free(), H = innerHeight, c = new Cam(), at = [0, .5, -3.2]; let w = 9.4, h = 4.6; for (let i = 0; i < 6; i++) { c.set(A.view({ ...RVIEW, at, w, h })); const { VP: M, px } = c.mat(innerWidth / H, H), X = [], Y = [], u = px / Math.hypot(...c.eye.map((v, j) => v - c.at[j])); for (const [x, y, z] of W.rims(over ? 8 : 4.4)) { const q = M[3] * x + M[7] * y + M[11] * z + M[15]; X.push(((M[0] * x + M[4] * y + M[8] * z + M[12]) / q * .5 + .5) * innerWidth); Y.push((.5 - (M[1] * x + M[5] * y + M[9] * z + M[13]) / q * .5) * H); } const l = Math.min(...X), r = Math.max(...X), t = Math.min(...Y), b = Math.max(...Y), k = Math.max((b - t) / Math.max(90, F.b - F.t - 20), (r - l) / Math.max(90, F.r - F.l - 24)); at[0] += ((l + r) - (F.l + F.r)) / 2 / u; at[1] -= ((t + b) - (F.t + F.b)) / 2 / u / (W.kt / W.k0 || 1); w *= k; h *= k; } };
    A.onsize = look; A.mark('bs', '베이스', { cls: 'tip', at: () => { if (W.upto < 4 && !(W.lift > 1)) return null; /* 노란 실이 거기까지 온 뒤에 */ const a = RVIEW.yaw + 1.5, r = W.r; return [Math.sin(a) * r, W.Yb(GR[0]) - .5, Math.cos(a) * r - r]; }, dx: 36 });
    const ask = () => A.say(`<h2>베이스는 여덟 음, <br>멜로디는 한 줄뿐이에요.</h2><p>처음 한 바퀴는 베이스 혼자예요. 그다음 세 바이올린이 같은 멜로디를 여덟 박씩 늦게 들고 들어와요.</p><p>들으면서 아무 때나 <b>매듭</b>을 하나 묶어 보세요. 그 매듭이 한 바퀴 돌아 <b>작은 고리</b> 있는 데로 다시 오면 또 묶어요.</p>${term(['바소 오스티나토', '디도의 탄식에서도 만났어요. 이 곡에서는 스물여덟 번 되풀이돼요.'])}`); /* [S4] 매듭 묶기 */ ask(); look();
    // [S4] 듣는 동안 손으로 하는 일: 여덟 박마다 돌아오는 자리에 매듭을 묶어요(점수 없음). 때가 맞으면 매듭이 위아래로 가지런히 서고, 아니면 비스듬히 이어져요
    let msg = '', until = 0, prev = 0; const N = W.ties, off = (i) => { const d = N[i][0] - N[i - 1][0], k = Math.max(1, Math.round(d / 8)); return d - 8 * k; }, near = (x) => Math.abs(x) <= .75;
    const say = (b) => A.where(`${Math.floor(b / 8) + 1}번째 바퀴${msg && b < until ? `. ${msg}` : ''}`, false);
    const T = perform(A, { rec: 'canon', live: true, label: '연주 듣기', end: 72, bpm: 58, what: '파헬벨 카논 첫 부분', parts: [...voices(M8, L)(8, 3), { n: bassNotes(28), id: ['hf', 'o8'], v: [.3, .19], bus: 'low' }], draw: (b) => { if (b < prev - 2 || over) fresh(b); prev = b; W.hoop = 'now'; W.upto = Math.max(.01, b); say(b); }, done: () => finish() }); W.upto = 24; W.lift = 2; A.main('다음', () => A.next());
    const fresh = (b) => { const again = over; over = false; for (let i = N.length; i--;) if (N[i][0] > b) N.splice(i, 1); Object.assign(W, { keep: 3, step: .0625, turn: A.still ? 0 : 1, face: null, dot0: 0 }); msg = ''; if (again) ask(); look(); };
    const b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'opt'; b1.textContent = '매듭 묶기'; $('#play .snd').after(b1); look(); /* 단추가 다 놓인 뒤에 */
    // 자판으로 '연주 듣기'를 누르면 초점이 '매듭 묶기'로 가요. 그래야 안내대로 스페이스를 눌렀을 때 연주가 멈추지 않고 매듭이 묶여요
    for (const b of $$('#play .snd, #play .alt')) b.addEventListener('click', () => setTimeout(() => { if (T.on && document.activeElement === b) b1.focus({ preventScroll: true }); }, 60));
    const tie = () => { const b = T.on ? T.pos() : null; if (b == null || b < 0) { A.where(T.on ? '연주가 시작되면 묶어 보세요.' : '연주 듣기를 누른 다음 매듭을 묶어 보세요.'); return; } if (N.length && b - N[N.length - 1][0] < .6) return; N.push([b, W.now || 0]); A.tied = N.length; if (S.ready('hf')) S.play('hf', GR[Math.floor(b) % 8] + 12, { v: .3, bus: 'bell', dur: 1.2 });
      if (N.length < 2) msg = '매듭이 한 바퀴 돌아 작은 고리로 오면 또 묶어 보세요.'; else { const x = off(N.length - 1); msg = near(x) ? '조금 전 매듭과 같은 자리에 묶였어요.' : `조금 전 매듭보다 ${Math.max(1, Math.round(Math.abs(x)))}박쯤 ${x < 0 ? '먼저' : '늦게'} 묶였어요.`; } until = b + 5; A.tell(msg); say(b); };
    b1.onclick = tie; A.ptr = { down: tie }; A.keyFn = (k, e) => { if (k === ' ') { if (!e || !e.repeat) tie(); return false; } };
    // 끝나면 묶은 매듭을 처음부터 끝까지 한눈에: 설명 글이 있던 자리를 비우고, 매듭이 앞을 보게 돌려세워요
    const finish = () => { W.hoop = null; const n = N.length, m = N.filter((_, i) => i && near(off(i))).length; A.where(''); if (!n) return; over = true; const [p, q] = N.reduce((s, [b]) => [s[0] + Math.sin(b / 8 * TAU), s[1] + Math.cos(b / 8 * TAU)], [0, 0]); Object.assign(W, { keep: 10, step: .125, turn: 0, face: (Math.atan2(p, q) / TAU * 8 + 8) % 8, dot0: 15 });
      A.say(`<h2>매듭을 <br>${n}개 묶었어요.</h2><p>${n < 2 ? '다시 들으면서, 그 매듭이 작은 고리로 돌아올 때 하나 더 묶어 보세요.' : `${m ? `그 가운데 ${m}개가 조금 전 매듭과 같은 자리에 앉았어요. ` : ''}여덟 박마다 묶으면 매듭이 위아래로 가지런히 이어져요. 늘 베이스의 같은 음을 만나니까요.`}</p>`); A.tell(`매듭을 ${n}개 묶었어요.`); look(); };
  } }
] };
