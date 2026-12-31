// 3D가 안 되는 기기: 같은 실을 평면 캔버스에 그려요. 멈춘 그림으로는 저마다 다른 내 천을 보여 줄 수 없어서, 셈은 그대로 쓰고 그리는 법만 바꿨어요.
import { cl, mix } from '../gl.js'; import { NW, PC, RB, SZ } from './weaving-fabric.js'; import { art, frameOf } from './weaving-stage.js';
const css = (c, k) => `rgb(${c.map((v) => Math.round(255 * cl(1 - Math.exp(-v * k * 1.5)))).join(',')})`;
export class Flat {
  constructor() { this.cv = document.createElement('canvas'); this.cv.id = 'vcv'; this.cv.setAttribute('aria-hidden', 'true'); this.cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; document.body.insertBefore(this.cv, document.querySelector('#hit')); this.g = this.cv.getContext('2d'); }
  free() { this.cv.remove(); this.cv.width = this.cv.height = 1; }
  ln(P, Q, c, b, w) { if (b < .02) return; const { g, C, W, H, eye } = this, a = eye.spot(P), d = eye.spot(Q), z = C.px / Math.max(.5, Math.hypot(P[0] - C.eye[0], P[1] - C.eye[1], P[2] - C.eye[2])); g.strokeStyle = css(c, b); g.lineWidth = Math.max(1, w * z); g.beginPath(); g.moveTo(a[0] * W, a[1] * H); g.lineTo(d[0] * W, d[1] * H); g.stroke(); }
  // V는 weaving-stage.js의 것과 같아요
  draw(w, h, q, F, V) {
    const { g, cv } = this; if (!g) return; const W = this.W = Math.round(w * q), H = this.H = Math.round(h * q), O = F.O, eye = this.eye = V.eye; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } this.C = eye.look(W, H); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#0b0a0a'; g.fillRect(0, 0, W, H); g.lineCap = 'butt'; const P = [0, 0, 0], Q = [0, 0, 0];
    for (const p of V.prints) if (art.im && p.a > .02) { const f = frameOf(p), r = f.r, a = eye.spot(p.c.map((v, i) => v - f.X[i] + f.Y[i])), b = eye.spot(p.c.map((v, i) => v + f.X[i] + f.Y[i])), c = eye.spot(p.c.map((v, i) => v - f.X[i] - f.Y[i])); g.save(); g.globalAlpha = p.a * .8; g.setTransform((b[0] - a[0]) * W / r[2], (b[1] - a[1]) * H / r[2], (c[0] - a[0]) * W / r[3], (c[1] - a[1]) * H / r[3], a[0] * W, a[1] * H); g.drawImage(art.im, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); g.restore(); }
    const rows = Math.round(F.rows), fl = F.fell; for (let n = 0; n < F.n; n++) {
      const o = n * SZ, b = O[o + 11]; if (b < .03) continue; for (let i = 0; i < 3; i++) { P[i] = O[o + i]; Q[i] = O[o + 4 + i]; } const c = [O[o + 8], O[o + 9], O[o + 10]], kind = Math.floor(O[o + 12] + .001), K = (O[o + 12] - kind) / .98, id = O[o + 13];
      g.globalCompositeOperation = K < .5 ? 'lighter' : 'source-over'; if (!kind || K < .5) { this.ln(P, Q, c, b * mix(.55, .5, K), O[o + 14]); continue; } // 날실은 한 줄로 긋고, 그 위로 지나가는 씨실만 도막도막 얹어요
      const u0 = O[o + 3], u1 = O[o + 7], lo = Math.min(u0, u1), hi = Math.max(u0, u1), at = (u) => { const t = (u - u0) / (u1 - u0 || 1); return P.map((v, i) => mix(v, Q[i], t)); }; if (id >= rows || fl <= 0) continue; const r = Math.floor(id / RB); let k = 0;
      while (k < NW) { if (F.map[id * NW + k] > 127) { k++; continue; } let e = k + 1; while (e < NW && F.map[id * NW + e] < 128) e++; const a = Math.max(lo, k / NW), z = Math.min(hi, e / NW); if (z > a) this.ln(at(a), at(z), c, b * (.8 + F.hl[r * 4 + 1] * Math.max(0, 1 - Math.abs((k + .5) / PC - F.hl[r * 4] - .5)) * 1.5), O[o + 14] * 1.05); k = e; }
    }
    g.globalCompositeOperation = 'source-over'; for (const t of V.ties) this.ln(t[0], t[1], t[2], t[3], t[4]);
    for (const k of V.knots) { const x = k[0] * W, y = k[1] * H, r = k[2] * q, G = g.createRadialGradient(x, y, 0, x, y, r), c = k[4].map((v) => Math.round(v * 255)).join(','); for (const [s, a] of [[0, 1], [.11, 1], [.14, .45], [1, 0]]) G.addColorStop(s, `rgba(${c},${k[3] * a})`); g.fillStyle = G; g.fillRect(x - r, y - r, r * 2, r * 2); }
  }
}
