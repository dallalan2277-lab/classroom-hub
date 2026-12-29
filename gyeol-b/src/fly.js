// 펼쳐 보기: 완성한 곡 안을 지나간다. 결은 협곡의 벽이 되고, 멜로디는 그 사이를 나는 선이 된다.
// 높이는 여전히 음높이, 협곡의 폭은 셈여림, 길이 휜 만큼이 집(으뜸화음)에서 떠난 만큼이다. 보이는 것 가운데 곡에 없는 것은 없다.
import * as M from './music.js';
import { CREAM } from './field.js';
import { INK } from './ink.js';
const GO = 5.5, ZS = 1.15, FAR = 92;
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let v = 0; for (let k = 0; k < 4; k++) v += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = v; } return o; };
function look(e, t) { const z = [e[0] - t[0], e[1] - t[1], e[2] - t[2]], l = Math.hypot(...z); z.forEach((_, i) => { z[i] /= l; }); const x = [z[2], 0, -z[0]], m = Math.hypot(...x); x.forEach((_, i) => { x[i] /= m; }); const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]], d = v => -(v[0] * e[0] + v[1] * e[1] + v[2] * e[2]); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, d(x), d(y), d(z), 1]); }
function persp(f, a, n, r) { const t = 1 / Math.tan(f / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0]); }

export class Fly {
  constructor(A) { this.A = A; this.on = false; }
  async open() {
    const A = this.A; A.act = null; A.sel = null; A.ab = false; if (!this.el) this.make(); this.on = true; this.flat = !A.field.gl || A.field.lost || A.calm(); document.body.classList.add('fly'); this.el.hidden = false; this.title(A.song.title || '제목 없는 곡'); this.back = document.activeElement; this.el.querySelector('.stop').focus();
    this.saved = { ...A.view }; A.field.bend(null); this.eye = null; this.pos = 0; A.resize(); if (!A.sound.loaded()) this.el.querySelector('.stop').textContent = '소리 받는 중'; await A.touch(); if (!this.on) return; A.sound.pos = 0; A.sound.play(0, A.comp.end); this.state(true); A.wake();
  }
  make() { const e = this.el = document.createElement('div'); e.id = 'flyui'; e.innerHTML = '<p class="t" aria-live="polite"></p><div><button type="button" class="stop">멈춤</button><button type="button" class="out">곡으로 돌아가기</button></div>'; document.body.append(e); e.querySelector('.stop').onclick = this.toggle = () => { const S = this.A.sound; if (S.playing) { S.stop(); this.state(false); } else { if (this.pos >= this.A.comp.end - 2) this.pos = 0; S.play(Math.floor(this.pos), this.A.comp.end); this.state(true); this.A.wake(); } }; e.querySelector('.out').onclick = () => this.close(); e.addEventListener('keydown', x => { if (x.key === 'Escape') { x.stopPropagation(); this.close(); } }); this.A.sound.addEventListener('state', () => { if (this.on && !this.A.sound.playing) { this.state(false); if (this.pos >= this.A.comp.end - 6) this.title(this.A.song.title || '제목 없는 곡', true); } }); }
  state(on) { this.el.querySelector('.stop').textContent = on ? '멈춤' : '다시 보기'; }
  title(t, stay) { const p = this.el.querySelector('.t'); p.textContent = t; p.classList.remove('go'); void p.offsetWidth; p.classList.toggle('go', !stay); clearTimeout(this.tt); p.hidden = false; if (!stay) this.tt = setTimeout(() => { p.hidden = true; }, 3200); }
  close() { const A = this.A; this.on = false; A.sound.stop(); document.body.classList.remove('fly'); this.el.hidden = true; Object.assign(A.view, this.saved); A.field.dirty = true; A.resize(); A.refresh(); if (this.back && this.back.isConnected) this.back.focus(); }
  road(t) { const F = this.A.field, a = Math.floor(M.clamp(t, 0, F.n / 2 - .6) * 2), f = M.clamp(t, 0, F.n / 2 - .6) * 2 - a, s = q => { const o = Math.min(q, F.n - 1) * 12, c = F.cur; return c[o] + c[o + 1] + c[o + 2]; }, v = s(a) * (1 - f) + s(a + 1) * f; return Math.sin((v - 6) * .897598) * GO; }
  draw(now, head) {
    const A = this.A, F = A.field, K = A.ink, g = K.g, w = K.w, h = K.h; if (head != null) this.pos = head; const t = this.pos;
    if (this.flat || !F.gl) { const v = A.view, n = Math.min(A.comp.end, M.barTicks(A.song) * (w < 700 ? 3 : 5)); let a = M.clamp(t - n * .3, 0, A.comp.end - n); if (A.calm()) a = Math.min(Math.floor(t / n) * n, A.comp.end - n); v.t0 = a; v.t1 = a + n; F.dirty = true; F.playT = t; F.draw(now); const T = A.tool; A.tool = 'fly'; K.draw(t); A.tool = T; return; }
    // 눈: 지금 자리에서 조금 뒤, 멜로디의 높이를 천천히 따라간다
    const near = A.comp.lead[0].filter(n => n.t < t + 24 && n.t + n.d > t - 4), my = near.length ? near.reduce((a, n) => a + n.s * n.d, 0) / near.reduce((a, n) => a + n.d, 0) : 3, want = [this.road(t - 5), M.clamp(my + 2.6, 0, 11), 11], aim = [this.road(t + 22), M.clamp(my - .2, -2, 9), -24 * ZS];
    if (!this.eye) this.eye = [...want, ...aim]; const k = .06; [...want, ...aim].forEach((v, i) => { this.eye[i] += (v - this.eye[i]) * k; });
    const m = mul(persp(w > h ? 1.02 : 1.35, w / h, .5, 400), look(this.eye.slice(0, 3), this.eye.slice(3))); F.drawFly(m, t, { go: GO, zs: ZS, far: FAR });
    const pr = (x, y, z) => { const c = [0, 1, 2, 3].map(r => m[r] * x + m[4 + r] * y + m[8 + r] * z + m[12 + r]); return c[3] < .6 ? null : [(c[0] / c[3] * .5 + .5) * w, (.5 - c[1] / c[3] * .5) * h, h / c[3]]; };
    g.setTransform(K.dpr, 0, 0, K.dpr, 0, 0); g.clearRect(0, 0, w, h); g.lineCap = 'round'; const fog = d => M.clamp(1.25 - d / (FAR * .86), 0, 1);
    // 음이 바뀌는 자리를 앞뒤 두 틱에 걸쳐 둥글린다(나는 선이지 계단이 아니다). 음이름 방울도 같은 선 위에 놓인다
    const flow = (q, v) => { const y0 = F.cur[q * 12 + 8 + v]; if (!(y0 > -50)) return null; let y = 0, x = 0, W = 0; for (let o = -4; o <= 4; o++) { const p = q + o, z = p < 0 || p >= F.n ? -99 : F.cur[p * 12 + 8 + v]; if (!(z > -50)) continue; const c = 5 - Math.abs(o); y += z * c; x += this.road(p / 2) * c; W += c; } return [q / 2, y / W, x / W]; };
    for (const v of [1, 0]) { const L = []; for (let q = Math.max(0, Math.floor((t - 1.5) * 2)); q <= Math.min(F.n - 1, (t + FAR) * 2); q++) L.push(flow(q, v));
      for (const pass of [0, 1]) for (let i = L.length - 1; i > 0; i--) { const a = L[i], b = L[i - 1]; if (!a || !b) continue; const A1 = pr(a[2], a[1], -(a[0] - t) * ZS), B1 = pr(b[2], b[1], -(b[0] - t) * ZS); if (!A1 || !B1) continue; const lw = Math.min(40, (A1[2] + B1[2]) * .5 * (v ? .3 : .42)); g.globalAlpha = fog(a[0] - t); g.strokeStyle = pass ? (v ? CREAM : INK) : v ? INK : CREAM; g.lineWidth = pass ? lw : lw * 1.4 + 1; g.beginPath(); g.moveTo(A1[0], A1[1]); g.lineTo(B1[0], B1[1]); g.stroke(); }
      const n = A.comp.lead[v].find(n => n.t <= t && t < n.t + n.d), y = flow(Math.min(F.n - 1, Math.round(t * 2)), v); g.globalAlpha = 1; if (n && y) { const c = pr(y[2], y[1], 0); if (c) { const r = Math.min(46, c[2] * (.62 + .25 * M.dynAt(A.song, t))); g.fillStyle = CREAM; g.strokeStyle = INK; g.lineWidth = r * .32; g.beginPath(); g.arc(c[0], c[1], r, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.font = `800 ${r * .82}px Wanted, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(M.solAt(n.s, A.comp.G.at(n.t), A.song.mode), c[0], c[1] + r * .06); } } }
  }
}
