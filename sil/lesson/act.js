// baroque/src/act.js을 옮겨 왔어요(커밋 4c05e02의 것). [S3] 표시가 붙은 곳만 달라요.
// 장마다 되풀이해 쓰는 손짓과 소리 묶음: 붙들기·고르기·귀로 확인·악보대로 연주
import { Seq } from '../js/sound.js';
import { esc, $, $$, cl, nm, still, shuffle } from './ui.js';
import { Batch, mix, al, hex } from './loom.js';

// 붙들기: label이 null이면 큰 단추를 건드리지 않아요. off(p, cut)의 cut은 스스로 놓은 것이 아니라 자리 비움·전화·차례로 끊긴 것. 조각 아무 데나 누르고 있으면 잡은 것. 단추·스페이스로는 '잡아 두기'가 돼요(선생님, 손을 오래 대기 힘든 학생)
const at = (e) => (e && e.timeStamp) || performance.now(); // [S3] 누른 시간은 손가락이나 글쇠가 닿고 떨어진 때로 재요. 느린 기기는 첫 누름을 늦게 알아채서, 지금 시각으로 재면 톡 누른 것이 길게 누른 것이 돼요
export function hold(A, { on, off, move, label = ['실 잡기', '실 놓기'], keys }) {
  const h = { held: false, latch: false, stop() { if (h.held) up(null, true); A.ptr = null; A.keyFn = null; $('#hit').setAttribute('aria-label', '실로 만든 조각'); } };
  const down = (p, latch) => { if (h.held) return; h.held = true; h.latch = latch; A.S.unlock(); document.body.classList.add('held'); on && on(p); draw(); }, up = (p, cut = false) => { if (!h.held) return; h.held = false; h.latch = false; document.body.classList.remove('held'); draw(); off && off(p, cut); };
  let kt = 0; const space = (e) => { if (h.held) { up(); kt = 0; } else { down(null, true); kt = at(e); } }; A.keyUp = (k, t) => { if (k !== ' ' || !kt) return; const d = (t || performance.now()) - kt; kt = 0; if (d > 320 && h.held) up(); };
  const press = () => (h.held ? up() : down(null, true)), draw = () => { if (label) A.main(h.held ? label[1] : label[0], press); };
  // 큰 단추도 정말로 누르고 있을 수 있어요: 누르는 순간 잡고 떼면 놓아요. 톡 누르면 잡아 두기가 되고, 한 번 더 누르면 놓여요(뒤따르는 click은 main.js의 GUARD가 걸러요)
  if (label) { let t0 = 0; const bt = $('#btDo'); A.on(bt, 'pointerdown', (e) => { if (e.button || h.held || bt.disabled || A.doFn !== press || performance.now() - (A['#btDo'] || 0) < 320) return; t0 = at(e); down(null, true); }); A.on(window, 'pointerup', (e) => { const d = t0 && at(e) - t0; t0 = 0; if (d > 320 && h.held) up(); }); A.on(window, 'pointercancel', () => { t0 = 0; }); A.on(bt, 'contextmenu', (e) => e.preventDefault());
    // 초점이 큰 단추에 있을 때 스페이스도 똑같이: 누르고 있으면 잡고, 떼면 놓아요
    A.on(bt, 'keydown', (e) => { if (e.key !== ' ' || A.doFn !== press) return; e.preventDefault(); if (!e.repeat) space(e); }); A.on(bt, 'keyup', (e) => { if (e.key === ' ' && A.doFn === press) e.preventDefault(); }); }
  A.ptr = { down: (p) => { if (h.held && h.latch) { move && move(p); return; } down(p, false); move && move(p); }, move: (p) => { if (h.held) move && move(p); }, hover: null, up: (p) => { if (h.held && !h.latch) up(p); }, cancel: () => h.cut() };
  A.keyFn = (k, e) => { if (k === ' ') { if (!e.repeat) space(e); return false; } if (keys && h.held && keys(k) === false) return false; }; A.off.push(() => { document.body.classList.remove('held'); A.ptr = null; A.keyFn = null; }); h.draw = draw; h.cut = () => { if (h.held) up(null, true); }; draw(); $('#hit').setAttribute('aria-label', `${(label || ['실 잡기'])[0]}. 스페이스를 누르고 있으면 잡고, 떼면 놓아요`); return h;
}
// 아닌 보기: 줄을 긋고 '아님'이라고 적어요. 끄지 않아서 키보드 초점이 그 자리에 남아요
export const nope = (b) => { if (b.classList.contains('no')) return; b.classList.add('no'); b.setAttribute('aria-disabled', 'true'); b.insertAdjacentHTML('beforeend', '<i>아님</i>'); };
// 듣기 전에는 고를 수 없게 잠갔다가 푸는 보기
export const lock = (p, on) => $$('.opt[data-i]', p).forEach((b) => { b.disabled = on; });
// 고르기: 처음 고른 답이 기록에 남고, 맞을 때까지 다시 고를 수 있어요
export function ask(A, id, q, opts, ans, done, { why = {}, mixed, out } = {}) {
  const o = opts.map((x, i) => i), p = A.play(`${q ? `<p>${q}</p>` : ''}<div class="row" role="group" aria-label="${esc((q || '고르기').replace(/<[^>]*>/g, ''))}">${(mixed ? shuffle(o) : o).map((i) => `<button type="button" class="opt" data-i="${i}">${opts[i]}</button>`).join('')}</div>`);
  $$('.opt', p).forEach((b) => { b.onclick = () => { if (b.classList.contains('no')) return; const i = +b.dataset.i, ok = i === ans; if (id) A.ear(id, ok, i); if (!ok) { nope(b); if (out) { out(`아니에요. ${why[i]}`); return; } A.tell(`아니에요. ${why[i] || '다시 들어 보세요.'}`); A.where(why[i] || '한 번 더 들어 보고 골라 보세요.', false); return; } $$('.opt', p).forEach((x) => { x.disabled = true; }); b.classList.add('ok'); A.where(''); done && done(i); }; }); return p;
}
export const D7 = [38, 40, 42, 43, 45, 47, 49, 50, 52, 54, 55, 57, 59, 61, 62, 64, 66, 67, 69, 71, 73, 74, 76, 78, 79, 81];
export const near = (L, p) => L.reduce((a, b) => (Math.abs(b - p) < Math.abs(a - p) ? b : a));
// 베이스에서 잰 거리(옥타브는 접어서 1~7, 옥타브 자리는 8)
const DEG = [1, 2, 2, 3, 3, 4, 4, 5, 6, 6, 7, 7];
// 반음 여섯은 이름에 따라 달라요: 파♯에서 도는 5(파·솔·라·시·도), 미♭에서 라는 4
const FIVE = [1, 4, 6, 9, 11];
export const dist = (lo, hi) => { const d = Math.round(hi) - Math.round(lo), k = ((d % 12) + 12) % 12; return k === 0 ? (d ? 8 : 1) : k === 6 && FIVE.includes(Math.round(lo) % 12) ? 5 : DEG[k]; };

// 악보대로 연주: parts = [{ n:[[시작,길이,높이]], id, bus, v, on? }]
export function events(parts, { swing } = {}) {
  void swing; const idx = parts.map((p) => p.n.map((x) => x[0])); const lb = (L, x) => { let a = 0, b = L.length; while (a < b) { const m = (a + b) >> 1; if (L[m] < x - 1e-6) a = m + 1; else b = m; } return a; };
  return (b0, b1) => { const r = []; parts.forEach((p, k) => { if (p.mute) return; const L = idx[k]; for (let i = lb(L, b0); i < L.length && L[i] < b1 - 1e-6; i++) { const [b, d, m] = p.n[i], nx = p.n[i + 1], same = nx && nx[2] === m && nx[0] - b - d < .05, leg = p.leg || (same ? .82 : d <= .5 ? p.short || .93 : p.bus === 'low' ? .92 : .985), ids = Array.isArray(p.id) ? p.id : [p.id]; ids.forEach((id, q) => r.push({ b, m: m + (p.up || 0) + (q && p.up2 ? p.up2 : 0), d: Math.max(.05, d * leg), id, bus: p.bus, v: (Array.isArray(p.v) ? p.v[q] : p.v) * (p.dyn ? p.dyn(b, m) : 1) * (1 + .05 * Math.sin(b * 3.7 + k)), dt: (p.dt || 0) + .006 * Math.sin(b * 7.3 + k * 2) })); } }); return r; };
}
export const play = (A, o) => { A.quiet(); A.seq && A.seq.stop(); return (A.seq = new Seq(A.S, o)); };
// 소리 장치가 깨고 소리를 다 받은 뒤에 시작해요. 그사이 장을 옮기거나 자리를 비우면(cuts) 시작하지 않아요
export const load = (A, ...ids) => { const g = A.gen, u = A.cuts; const all = ids.every((i) => A.S.ready(i)), W = '소리를 준비하고 있어요', clear = () => { if (!all && A.wt === W) A.where('', false); }; /* 그사이 다른 말(영상을 여는 중)이 떴으면 지우지 않아요 */ if (!all) A.where(W, false); return Promise.all([A.S.unlock(), ...ids.map((i) => A.S.bank(i))]).then(() => { if (A.gen !== g) throw new Error('left'); if (A.cuts !== u) { clear(); throw new Error('left'); } clear(); if (!A.S.on) { A.nosound(); throw new Error('left'); } /* [S3] 소리 장치가 안 켜지면 알리고 갈 길을 줘요 */ }); };
export const quiet = (p) => p.catch((e) => { if (e.message !== 'left') console.warn(e); });
// 진짜 연주 녹음과 악보 자리: map = [[초, 박]…]
export const beatAt = (map, s) => { let i = 1; while (i < map.length - 1 && map[i][0] < s) i++; const a = map[i - 1], b = map[i]; return a[1] + (s - a[0]) / (b[0] - a[0]) * (b[1] - a[1]); };
export const secAt = (map, b) => { let i = 1; while (i < map.length - 1 && map[i][1] < b) i++; const a = map[i - 1], c = map[i]; return a[0] + (b - a[1]) / (c[1] - a[1]) * (c[0] - a[0]); };

// 벽을 가로지르는 실 한 가닥: 소리 크기만큼 떨려요(무엇이 울리는지는 안 알려 줘요)
export class Hum {
  constructor(A, col, { y = 0, n = 1, w = 14 } = {}) { this.A = A; this.col = col; this.y = y; this.w = w; this.n = n; this.b = new Batch(8, 64, 0); this.lv = 0; this.fog = [60, .02]; }
  frame(dt, T) { this.now = T; this.lv += (this.A.S.level() - this.lv) * (1 - Math.exp(-dt * 14)); }
  draw(L) { const B = this.b.clear(), c = this.col; const v = document.querySelector('#vid'), q = v.hidden || this.A.port ? 0 : v.getBoundingClientRect().right, x0 = q ? this.A.cam.hit(q / innerWidth, .5)[0] : -this.w; for (let j = 0; j < this.n; j++) { const y = this.y + (j - (this.n - 1) / 2) * .9, i = B.add(x0, y, 0, this.w, y, 0, .055, al(c.top, 1), undefined, .12), a = (.02 + this.lv * .75) * (still ? .33 : 1), hz = 22 + j * 5, p = 6.2832 / hz; B.pluck(i, a, hz, this.now - (this.now % p)); } L.shadow({ z: -2, w: 2, c: c.shade, a: .3 }); L.draw(B); L.shadow(null); L.draw(B); }
}
export { mix, al, hex, Batch, nm, cl, $, $$, esc };
