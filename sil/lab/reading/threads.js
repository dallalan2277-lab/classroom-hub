// (가) 실로 지은 캐릭터: 한 가닥에서 풀려 나와 매 장 자세를 다시 지어요. 실은 언제나 곧아요.
import { cl, up } from '../../js/gl.js'; import { Weave, F } from '../../js/weave.js'; import { rnd } from '../../js/shape.js';
const FULL = 2800, wide = (N) => N < FULL ? .0112 * (FULL / N) ** .5258 : .0112;
const hex = (h) => [1, 3, 5].map((k) => (parseInt(h.slice(k, k + 2), 16) / 255) ** 1.4);
export class Threads {
  constructor(stage, N) { this.s = stage; this.N = N; this.W = new Weave(stage.gl, N, 4); this.dl = new Float32Array(N); this.p = 0; this.want = 0; this.hit = []; }
  free() { this.W.free(); }
  // 캐릭터를 불러요. who는 (N) => { step(dt, t), pose(B), cam(port), say(k), poke(P) }
  cast(who, col, port) { this.port = port;
    this.who = who; const { N, W } = this, c = hex(col), C = who.cam(port); this.p = 0; this.want = 0; this.col = c;
    for (let i = 0; i < N; i++) { this.dl[i] = cl(who.lag ? who.lag(i) : rnd(i)) * .8 + rnd(i, 9) * .2; const o = i * 4; W.D[o] = W.D[o + 1] = W.D[o + 2] = 0; W.D[o + 3] = who.w ? who.w[i] : 0; }
    who.step(0, 0, true); who.pose(W.B, 0); this.line(C); this.first = true;
  }
  // 물들인 한 가닥: 실은 저마다 제 높이쯤에서 짧게 포개져 있다가, 돌아서며 제자리로 나가요. 몇 가닥만 길게 이어져 한 줄로 보여요
  line(C) { const { N, W } = this, { A, B } = W, c = this.col, l = Math.hypot(.10, 1), d = [.10 / l, 1 / l, 0], H = C.size[1] * (C.far || 1), long = Math.round(N / 10); for (let i = 0; i < N; i++) { const o = i * F, on = i % long === 0, y = on ? C.at[1] : B[o + 1], s = B[o + 4] * d[0] + B[o + 5] * d[1] < 0 ? -1 : 1; A.set([C.at[0] + (y - C.at[1]) * .10 + .008 * (rnd(i, 5) - .5), y, C.at[2] + .008 * (rnd(i, 6) - .5), on ? H * 1.6 : B[o + 3] * .8, d[0] * s, d[1] * s, 0, on ? .8 : B[o + 7] > .001 ? .16 : 0, c[0] * 1.1, c[1] * 1.1, c[2] * 1.1, B[o + 11]], o); } up(W.gl, W.ab, A); }
  open(x) { const w = x ? 1 : 0; if (!w && this.want && this.p === 1) this.line(this.who.cam(this.port)); this.want = w; }
  // dt초 뒤의 모습. still이면 다 지은 모습으로 바로
  step(dt, t, still) {
    const { W, N, who, dl } = this, { B, D } = W; if (still) { this.p = this.want; } else { const g = this.want ? .62 : .8; this.p = this.want > this.p ? Math.min(this.want, this.p + dt * g) : Math.max(this.want, this.p - dt * g); }
    if (this.p !== this.was || this.first) { const p = this.p; for (let i = 0; i < N; i++) { const u = cl(p * 1.9 - dl[i] * .9); D[i * 4] = u * u * (3 - 2 * u); } this.was = p; }
    who.step(dt, t, still); if (this.p > 0 || this.first) { who.pose(B, t); up(W.gl, W.bb, B); }
    this.first = false; const fade = Math.exp(-dt * 2.4); for (let i = 1; i < N * 4; i += 4) D[i] *= fade;
  }
  // 화면의 점(0~1) 가까운 실을 울려요
  strum(u, v, r, a) { const { W, N, s } = this, B = W.B, M = s.C.VP, asp = s.C.asp; let n = 0; for (let i = 0; i < N; i++) { const o = i * F; if (B[o + 7] < .02) continue; let best = 9; for (const q of [-.7, 0, .7]) { const x = B[o] + B[o + 4] * B[o + 3] * q, y = B[o + 1] + B[o + 5] * B[o + 3] * q, z = B[o + 2] + B[o + 6] * B[o + 3] * q, w = M[3] * x + M[7] * y + M[11] * z + M[15], X = ((M[0] * x + M[4] * y + M[8] * z + M[12]) / w * .5 + .5 - u) * asp, Y = .5 - (M[1] * x + M[5] * y + M[9] * z + M[13]) / w * .5 - v, dd = Math.hypot(X, Y); if (dd < best) best = dd; } if (best < r) { W.pluck(i, a * (1 - best / r) * (.5 + rnd(i, 4))); n++; } } return n; }
  draw(g = 1) { const { W, N, s } = this, C = s.C, k = wide(N); W.draw({ VP: C.VP, RES: [s.cv.width, s.cv.height], PX: C.px, WD: [k, k], T0: .5, GV: [0, 0, 0], EY: C.eye, FADE: g, HAND: 0, DM: 0, TX: 0, PA: 0, PB: 0, MX: 0, PG: 1, PR: [0, 0, 1, 1], KW: [0, 0], KK: [0, 0] }); }
}
