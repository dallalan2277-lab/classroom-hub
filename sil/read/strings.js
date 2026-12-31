// 실로 지은 장면(walk.js)을 판화 인형과 같은 무대에 그려요. 첫 시안 (가)의 lab/reading/threads.js에서 옮겼어요.
// 실마다 떠나는 모습 A와 지금 모습 B를 알고, 그 사이를 엔진의 실 그리는 법이 이어 줘요. A는 종이에 인쇄된 줄(score.js의 birth)이거나, 다 읽고 내려갈 때 남는 실 한 가닥이에요.
import { cl, set, buf, up, sm } from '../js/gl.js'; import { rnd } from '../js/shape.js'; import { F } from '../js/weave.js';
const FULL = 2800, wide = (N) => (N < FULL ? .0112 * (FULL / N) ** .5258 : .0112);
export class Strings {
  // scene 장면. on 종이에서 넘어온 정도(0이면 안 그려요), left 실 한 가닥으로 돌아가는 중, shut 닫기 시작함
  constructor(scene) { this.sc = scene; this.on = 0; this.left = this.shut = false; this.N = 0; this.gl = null; this.size(FULL); }
  size(N) { if (N === this.N) return; this.N = N; this.sc.thin(N); this.A = new Float32Array(N * F); this.B = new Float32Array(N * F); this.D = new Float32Array(N * 4); for (let i = 0; i < N; i++) this.D[i * 4 + 3] = this.sc.w[i]; this.sc.pose(this.B); this.born = this.gone = false; if (this.gl) { this.drop(); this.take(this.gl); } }
  take(gl) { this.gl = gl; this.b = [this.A, this.B, this.D].map((v) => buf(gl, v, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW)); }
  drop() { const { gl } = this; if (gl && !gl.isContextLost()) for (const b of this.b) gl.deleteBuffer(b); this.gl = null; }
  pose(dt) { this.sc.pose(this.B); const f = Math.exp(-dt * 2.4), { D, N } = this; for (let i = 1; i < N * 4; i += 4) D[i] *= f; }
  // 화면의 점(0~1) 가까운 실을 울려요. C 눈
  strum(C, u, v, r, a) { const { B, D, N } = this, M = C.VP; let n = 0; for (let i = 0; i < N; i++) { const o = i * F; if (B[o + 7] < .02) continue; let best = 9; for (const q of [-.7, 0, .7]) { const x = B[o] + B[o + 4] * B[o + 3] * q, y = B[o + 1] + B[o + 5] * B[o + 3] * q, z = B[o + 2] + B[o + 6] * B[o + 3] * q, w = M[3] * x + M[7] * y + M[11] * z + M[15], d = Math.hypot(((M[0] * x + M[4] * y + M[8] * z + M[12]) / w * .5 + .5 - u) * C.asp, .5 - (M[1] * x + M[5] * y + M[9] * z + M[13]) / w * .5 - v); if (d < best) best = d; } if (best < r) { D[i * 4 + 1] = Math.min(.4, Math.max(D[i * 4 + 1], a * (1 - best / r) * (.5 + rnd(i, 4)))); n++; } } return n; }
  // 실 한 가닥: 실은 저마다 제 높이쯤에서 짧게 포개져요. x(y)는 그 가닥이 서 있는 줄
  line(x, col) { const { A, B, N } = this, l = Math.hypot(x(1) - x(0), 1), d = [(x(1) - x(0)) / l, 1 / l]; for (let i = 0; i < N; i++) { const o = i * F, y = B[o + 1], s = B[o + 4] * d[0] + B[o + 5] * d[1] < 0 ? -1 : 1; A.set([x(y) + .008 * (rnd(i, 5) - .5), y, .008 * (rnd(i, 6) - .5), B[o + 3] * .8, d[0] * s, d[1] * s, 0, B[o + 7] > .001 ? .16 : 0, col[0] * 1.1, col[1] * 1.1, col[2] * 1.1, B[o + 11]], o); } }
  // p 올라온 정도, line 실 한 가닥이 서 있는 줄, W 엔진의 직물(실 그리는 법을 같이 써요), C 눈
  draw(gl, W, C, w, h, p, line, col) {
    const { A, B, D, N, sc, b } = this, k = wide(N); let a = false; if (this.on <= 0 || p <= 0) { this.born = this.gone = false; return; }
    if (!this.left) { if (!this.born) { sc.birth(A, B, N); this.born = a = true; } if (this.on < 1) { sc.keep(A, B, N); a = true; } if (this.on < 1 || a || !this.full) for (let i = 0; i < N; i++) D[i * 4] = sc.turn(i, this.on); this.full = this.on >= 1; } else { if (!this.gone) { this.line(line, col); this.gone = a = true; } for (let i = 0; i < N; i++) { const u = cl(p * 1.9 - (cl(sc.lag(i)) * .8 + rnd(i, 9) * .2) * .9); D[i * 4] = u * u * (3 - 2 * u); } this.full = false; }
    if (a) up(gl, b[0], A); up(gl, b[1], B); up(gl, b[2], D);
    gl.useProgram(W.P.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); set(gl, W.P, { VP: C.VP, RES: [w, h], PX: C.px, WD: [k, k], T0: .5, GV: [0, 0, 0], EY: C.eye, FADE: sm(0, .3, p) * sm(0, .12, this.on), HAND: 0, DM: 0, TX: 0, PA: 0, PB: 0, MX: 0, PG: 1, PR: [0, 0, 1, 1], KW: [0, 0], KK: [0, 0], SW: [0, 0, 0, 0] });
    W.bind(b[0], b[1], b[2]); W.ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 26, N); for (let i = 0; i < 8; i++) { W.ia.vertexAttribDivisorANGLE(i, 0); gl.disableVertexAttribArray(i); }
  }
}
