// 작곡가가 나타나 말을 건네는 한 토막. 들어갈 때(두 문장)와 나올 때(한 문장)를 같은 꼴로 해요.
// 문(gate)은 이 토막에 실의 두 끝과 당긴 정도만 알려 주면 돼요. 본 화면의 meet·part에 그대로 꽂히게 나눠 두었어요(옮기는 법은 .project/stages/S14.md).
//   start(piece, 'in' | 'out', way)  way: 'fan'(가) | 'near'(나)
//   pull(p)     당긴 정도 0~1. 절반을 넘겨 놓으면 finish()로 끝까지 나타나요
//   step(dt)    매 장. draw()로 그려요. settled면 다 나타나서 글을 읽고 있는 때예요
//   go()        작곡가가 실을 놓고 어둠으로 물러나요. gone이 참이 되면 활동으로 넘어가도 돼요
import { PEOPLE, PIECES } from './people.js';
import { cl, mix, ez } from './meet.js';
const IVORY = [1, .93, .80], el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
export class Talk {
  constructor(meet, { tale, voice, live, still, calm = false, note = () => {} }) { Object.assign(this, { M: meet, tale, voice, live, still, calm, note }); this.im = {}; this.p = this.tp = this.q = 0; this.on = false; this.ls = []; }
  load(who) { return this.im[who] || (this.im[who] = new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => { delete this.im[who]; no(new Error('초상을 못 불러왔어요')); }; im.src = PEOPLE[who].src; })); }
  async start(piece, side, way, { tint = IVORY } = {}) {
    const P = this.P = PIECES[piece], H = this.H = PEOPLE[P.who]; Object.assign(this, { piece, side, way, tint, p: 0, tp: 0, q: 0, v: 0, t: 0, said: 0, on: true, leaving: false, dye: side === 'out' ? 1 : 0, ls: [], ready: false }); this.tale.replaceChildren(); this.voice.replaceChildren(); this.live.textContent = ''; const my = this.k = (this.k || 0) + 1;
    try { const im = await this.load(P.who); if (my !== this.k) return; if (this.M) this.M.picture(im); this.still.src = im.src; this.still.alt = H.alt; } catch (e) { /* 그림이 안 와도 글로 이어 가요 */ } if (my === this.k) this.ready = true;
  }
  // 화면 크기마다 초상과 매듭과 글의 자리
  lay(w, h) {
    const [iw, ih] = this.H.size, ar = iw / ih, port = w / h < .95, L = { port, w, h }; let pw, ph;
    if (this.way === 'fan') { if (port) { ph = Math.min(.60 * h, w * 1.02 / ar); pw = ph * ar; L.pic = [w - pw + .02 * w, .052 * h, pw, ph]; L.hold = [.15 * w, L.pic[1] + ph + .045 * h]; L.knot = [.64 * w, L.hold[1]]; } else { ph = Math.min(1.06 * h, .60 * w / ar); pw = ph * ar; L.pic = [Math.min(w - pw * .98, .70 * w - pw / 2), Math.max(-.02 * h, h - ph), pw, ph]; L.hold = [(h <= 560 ? .375 : .345) * w, .84 * h]; L.knot = [.42 * w, .80 * h]; } }
    else { if (port) { ph = Math.min(.50 * h, w * .92 / ar); pw = ph * ar; L.pic = [.60 * w - pw / 2, .055 * h, pw, ph]; L.hold = [.10 * w, .555 * h]; L.knot = [.62 * w, .585 * h]; L.far = [.62 * w, .25 * h]; L.vp = [2.4 * w, .70 * h]; L.y = [.635 * h, .895 * h]; } else { ph = Math.min(1.0 * h, .54 * w / ar); pw = ph * ar; L.pic = [.765 * w - pw / 2, h - ph * .98, pw, ph]; L.hold = [.30 * w, .87 * h]; L.knot = [.40 * w, .82 * h]; L.far = [.735 * w, .40 * h]; L.vp = [1.35 * w, .56 * h]; L.y = [.27 * h, .765 * h]; } }
    L.x0 = Math.max(.034 * w, 18); return this.L = L;
  }
  // 지금 초상이 서 있는 자리(나는 걸어오는 만큼 커져요)
  get pic() { const L = this.L, P = L.pic; if (this.way === 'fan') return P; const o = this.side === 'out' ? .55 : 1, k = ez(this.p) * (1 - .55 * ez(this.q)), s = mix(.13, o, k), c = [mix(L.far[0], P[0] + P[2] / 2, k), mix(L.far[1], P[1] + P[3] * mix(.5, this.side === 'out' ? .62 : .5, 1), k)], b = this.calm ? 0 : Math.sin(this.p * 21) * 5 * s * (1 - this.p) * (this.p > .02 ? 1 : 0); return [c[0] - P[2] * s / 2, c[1] - P[3] * s / 2 + b, P[2] * s, P[3] * s]; }
  get hand() { const [x, y, w, h] = this.pic, H = this.H.hand; return [x + w * H[0], y + h * H[1]]; }
  pull(p) { this.tp = cl(p); } finish() { this.tp = 1; } back() { this.tp = 0; }
  get settled() { return this.on && this.p > .985 && this.said >= this.lines.length && !this.leaving; }
  get gone() { return !this.on || (this.leaving && this.q > .97); }
  get lines() { return this.side === 'in' ? this.P.tell.in : [this.P.tell.out]; }
  go() { this.leaving = true; this.voice.classList.add('off'); this.tale.classList.add('off'); }
  stop() { this.k = (this.k || 0) + 1; this.on = false; this.tale.replaceChildren(); this.voice.replaceChildren(); this.ls = []; }
  speak(i) {
    this.said = i + 1; const say = this.side === 'in' ? this.P.say.in : [this.P.say.out]; const text = this.way === 'fan' ? this.lines[i] : say[i].join(' '); this.live.textContent = text;
    if (this.way === 'fan') { this.tale.classList.remove('off'); this.tale.append(el('p', 'b', text)); } else { this.voice.classList.remove('off'); say[i].forEach((s, k) => { const e = el('span', 'ln', s); this.voice.append(e); this.ls.push({ e, s: i, f: this.calm ? 1 : -.16 * k, w: 0 }); }); this.fit(); }
    this.note(i);
  }
  // 나: 줄마다 실 한 가닥. 모두 작곡가 너머의 한 점으로 모여요
  fit() { const L = this.L; if (!L || !this.ls.length) return; const say = this.side === 'in' ? this.P.say.in : [this.P.say.out], n = say.flat().length + (say.length - 1) * .55, [a, b] = L.y, step = Math.min((b - a) / Math.max(1, n - 1), this.fs(L) * 1.95), top = this.side === 'in' ? a : mix(a, b, .34); this.ls.forEach((l, i) => { l.y = top + step * (i + l.s * .55) + (this.side === 'in' ? Math.max(0, (b - a) - step * (n - 1)) * .5 : 0); l.a = Math.atan2(L.vp[1] - l.y, L.vp[0] - L.x0); }); this.voice.style.fontSize = this.fs(L) + 'px'; }
  fs(L) { return L.port ? cl(L.w * .053, 19, 40) : L.h <= 560 ? cl(L.h * .05, 17, 24) : cl(L.w * .0245, 22, 46); }
  step(dt, w, h) {
    if (!this.on) return; this.lay(w, h); this.t += dt; const g = this.ready ? this.tp : Math.min(this.tp, .2);
    if (this.calm) this.p = g; else { const f = this.way === 'fan' ? 6.2 : 4.4; this.v += ((g - this.p) * f * f - this.v * 1.75 * f) * dt; this.p = cl(this.p + this.v * dt, 0, 1); if (g === 1 && this.p > .992) this.p = 1; }
    if (this.leaving) this.q = this.calm ? 1 : Math.min(1, this.q + dt * 1.25);
    const at = this.side === 'in' ? (this.way === 'fan' ? [.40, .90] : [.42, .93]) : [.72], late = this.said ? (this.at && this.t - this.at > (this.calm ? 0 : this.way === 'fan' ? .9 : 1.25)) : true;
    if (!this.leaving && this.said < at.length && this.p >= at[this.said] && late) { this.speak(this.said); this.at = this.t; }
    for (const l of this.ls) if (l.f < 1) l.f = Math.min(1, l.f + dt / 1.05); this.place();
  }
  place() { const L = this.L; if (this.way !== 'near') return; const hx = this.hand[0]; for (const l of this.ls) { if (l.y == null) continue; const u = cl(l.f), k = 1 - (1 - u) ** 3, x = mix(hx, L.x0, k), y = l.y + Math.tan(l.a) * (x - L.x0), s = mix(.10, 1, k); const tf = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${l.a.toFixed(4)}rad) scale(${s.toFixed(3)}) translateY(-100%)`; if (tf !== l.tf) { l.e.style.transform = l.tf = tf; l.e.style.opacity = cl(u * 3).toFixed(2); } } }
  get busy() { return this.on && (Math.abs(this.tp - this.p) > .002 || Math.abs(this.v) > .004 || this.leaving || this.ls.some((l) => l.f < 1) || this.side === 'out'); }
  // knot: 지금 내 손의 매듭(화면 픽셀)
  draw(knot, T) {
    if (!this.on) return; const M = this.M, e = ez(this.p), out = 1 - ez(this.q), dye = this.dye * .5; if (!M) return;
    if (this.way === 'fan') M.fan({ knot, hand: this.hand, pic: this.pic, p: this.p * (1 - .9 * ez(this.q)), a: cl(this.p * 5) * out, tint: this.tint, dye, t: T });
    else { M.near({ pic: this.pic, front: ez(cl((this.p - .34) / .6)) * out, back: (.09 + .30 * ez(cl(this.p * 2.2))) * (1 - .72 * ez(cl((this.p - .5) / .5))) * out, a: 1, tint: this.tint, dye, from: (this.L.port ? 0 : .30 * this.L.w), t: T });
      for (const l of this.ls) { const u = cl(l.f), f = cl(u * 3) * out, tn = Math.tan(l.a), y0 = l.y - tn * this.L.x0 + 3; M.line([0, y0], [this.L.port ? this.L.w : this.hand[0], y0 + tn * (this.L.port ? this.L.w : this.hand[0])], { col: this.tint, b: .17 * f, w: 1, vib: this.calm ? 0 : 2.2 * (1 - u) * f, bead: u < 1 ? 1 - (1 - (1 - u) ** 3) : -9, len: .06 }); } }
    void e;
  }
  // 나올 때 실이 보여 주는 들을 것: 빛이 작곡가의 손에서 내 손으로 걸어와요
  hints(knot, T0) { const B = this.P.hint, M = this.M; if (!M || this.side !== 'out' || !this.said || this.leaving) return null; const t = this.calm ? 1.6 : T0 % B.sec, trip = 1.25, H = this.hand; for (const [s, len] of B.beads) { const a = (t - s) / trip; if (a > 0 && a < 1) M.line(knot, H, { col: this.tint, b: .02, w: 1.4, bead: 1 - a, len: Math.max(.012, len * .8) }); } if (B.stay && (t > B.stay || this.calm)) { const u = this.calm ? 1 : ez(cl((t - B.stay) / 1.1)) * ez(cl((B.sec - t) / .8)); M.line(knot, H, { col: this.tint.map((v) => v * u), b: .55, w: 2.2, bead: .5, len: mix(.02, .34, u), vib: this.calm ? 0 : 1.6 * u }); } return t; }
}
