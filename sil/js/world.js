// 세계: 모양과 모양 사이, 그때의 눈과 어둠. 모양마다의 눈은 장면 파일의 cam에 적혀 있어요.
import { cl, mix, ez, NOISE, view, full, spot, program, set, buf, at, off } from './gl.js'; import { Weave } from './weave.js'; import { match, perm } from './shape.js';
const FULL = 2800, THIN = .0112; // 보통 기기의 실의 수, 따로 적지 않은 실의 굵기
const wide = (N, v) => N < FULL ? v * (FULL / N) ** (v > .05 ? .7027 : .5258) : v; // 실이 줄어든 만큼 굵게
export class World {
  // list: 모든 장면의 모양을 차례로 이어 놓은 것
  constructor(gl, N, list) {
    this.gl = gl; this.N = N; this.list = list; this.f = []; this.m = []; this.W = new Weave(gl, N); this.bg = full(gl, BG); this.kp = program(gl, KV, KF, ['q']); this.kb = buf(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); this.tx = {};
    this.blank = this.tex(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([90, 60, 34])));
    this.a = this.b = -1; this.via = {}; this.p = 0; this.c = 0; this.t = 0; this.fade = 1; this.hand = 0; this.knot = null; this.grab = [0, 0, 0]; this.t0 = .5;
  }
  free() { const { gl } = this; this.W.free(); this.bg.free(); gl.deleteProgram(this.kp.p); gl.deleteBuffer(this.kb); gl.deleteTexture(this.blank); for (const k in this.tx) gl.deleteTexture(this.tx[k]); }
  tex(fill) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); fill(); return t; }
  // 실에 맺힐 그림. src는 모양의 pic.src와 같은 이름
  // WebGL1의 작은 그림 묶음(mipmap)은 가로와 세로가 1024처럼 2의 거듭제곱일 때만 돼요. 아니면 그 크기로 옮겨 그려요
  picture(src, im) {
    if (this.tx[src]) return; const gl = this.gl, two = (n) => 2 ** Math.min(11, Math.round(Math.log2(n))), w = two(im.width), h = two(im.height); if (w !== im.width || h !== im.height) { const e = document.createElement('canvas'); e.width = w; e.height = h; e.getContext('2d').drawImage(im, 0, 0, w, h); im = e; }
    this.tx[src] = this.tex(() => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }); }
  // k번째 모양. 앞 모양의 실과 짝지어(match) 다시 줄 세워요. match를 적지 않으면 앞 모양과 같은 차례(휘기 전과 후처럼 짝인 모양), fresh면 새로 시작해요
  get(k) {
    const { f, m, list, N } = this; if (f[k]) return f[k]; const s = list[k], before = s.fresh || !k ? null : this.get(k - 1), raw = s.make(N);
    m[k] = !before ? null : s.match ? match(before, raw, s.match) : m[k - 1]; return f[k] = m[k] ? perm(raw, m[k]) : raw;
  }
  // 모양 a에서 모양 b로 가는 길을 물려요. via: lag 실마다 늦게 떠나는 정도(0~1), spread 늦고 빠름이 벌어지는 폭, swirl 소용돌이 [x, y, z, 각도], dim 가는 동안 어두워지는 정도
  set(a, b, via = {}, keep = false) {
    if (this.a === a && this.b === b && !keep) { const D = this.W.D; for (let i = 0; i < D.length; i += 4) D[i] = D[i + 1] = 0; this.W.v.fill(0); this.c = 0; return; }
    const A = this.get(a), B = this.get(b), d = new Float32Array(this.N); if (via.lag) for (let i = 0; i < d.length; i++) d[i] = cl(via.lag(i, B, A));
    this.W.pair(A, B, d, via.spread == null ? .8 : via.spread, via.swirl || [0, 0, 0, 0], keep); this.a = a; this.b = b; this.via = via; this.c = 0;
  }
  step(p, dt, calm) { this.t += dt; this.p = p; this.c += (cl(p) - this.c) * (1 - Math.exp(-dt * 5)); return this.W.step(p, dt, calm); }
  cam(w, h) {
    const X = this.list[this.a], Y = this.list[this.b], A = X.cam, B = Y.cam, c = ez(this.c), asp = w / h, port = asp < .95, lift = (s) => s.lift == null ? .16 : s.lift; const fit = (C) => port ? C.fit[1] * Math.max(1, .52 / asp) : C.fit[0] * Math.max(1, 1.5 / asp);
    const g = (n) => mix(A[n], B[n], c), v = (n, i) => mix(A[n][i], B[n][i], c), d = mix(A.d * fit(A), B.d * fit(B), c), a = g('a') + .05 * Math.sin(this.t * .23), e = g('e') + .012 * Math.sin(this.t * .31), at = [0, 1, 2].map((i) => v('at', i));
    const s = port ? [0, mix(lift(X), lift(Y), c)] : [v('sh', 0), v('sh', 1)]; return view([at[0] + Math.sin(a) * Math.cos(e) * d, at[1] + Math.sin(e) * d, at[2] + Math.cos(a) * Math.cos(e) * d], at, .74, asp, h, { shift: s });
  }
  look(w, h) { return this.C = this.cam(w, h); }
  spot(P) { return spot(this.C, P); }
  // 화면 위의 자리(0~1)를 눈에서 d만큼 떨어진 곳으로
  at(u, v, d) { const c = this.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f; return [0, 1, 2].map((i) => c.eye[i] + d * (c.x[i] * a + c.y[i] * b - c.z[i])); }
  depth(P) { const c = this.C; return -((P[0] - c.eye[0]) * c.z[0] + (P[1] - c.eye[1]) * c.z[1] + (P[2] - c.eye[2]) * c.z[2]); }
  // 손에 잡히는 매듭의 빛
  glow(w, h) { const gl = this.gl, k = this.knot; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(this.kp.p); set(gl, this.kp, { K: [k[0], 1 - k[1], k[2] / h, k[3]], ASP: w / h }); off(gl); at(gl, 0, this.kb, 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  // 바탕을 두고 실과 매듭만(활동의 문에서 번지는 색 위에)
  threads(w, h) { const gl = this.gl, C = this.C; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.blank); if (this.knot) this.glow(w, h); this.W.draw({ VP: C.VP, RES: [w, h], PX: C.px, WD: [wide(this.N, THIN), wide(this.N, THIN)], T0: .5, GV: [0, 0, 0], EY: C.eye, FADE: this.fade, HAND: this.hand, DM: 0, TX: 0, PA: 0, PB: 0, MX: 0, PG: 1, PR: [0, 0, 1, 1], KW: [0, 0], KK: [0, 0] }); }
  draw(w, h) {
    const gl = this.gl, C = this.C, X = this.list[this.a], Y = this.list[this.b], A = X.cam, B = Y.cam, c = ez(this.c), P = X.pic || Y.pic, mid = spot(C, [0, 1, 2].map((i) => mix(A.at[i], B.at[i], c)));
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.out || null); gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    this.bg({ ASP: w / h, C: [0, 1, 2].map((i) => mix(A.bg[i], B.bg[i], c)), O: [mid[0], 1 - mid[1]] }); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, P && this.tx[P.src] || this.blank);
    if (this.knot) this.glow(w, h);
    this.W.draw({ VP: C.VP, RES: [w, h], PX: C.px, WD: [wide(this.N, X.wide || THIN), wide(this.N, Y.wide || THIN)], T0: this.t0, GV: this.grab, EY: C.eye, FADE: this.fade, HAND: this.hand, DM: this.via.dim || 0,
      TX: 0, PA: X.pic ? 1 : 0, PB: Y.pic ? 1 : 0, MX: Y.pic && !X.pic ? ez(this.c * 3) : 1 - (1 - c) ** 2, PG: P ? P.gain : 1, PR: P ? P.at : [0, 0, 1, 1], // 실에 맺히는 그림
      KW: [X.pearl ? 1 : 0, Y.pearl ? 1 : 0], KK: [X.pearl === 2 ? 1 : 0, Y.pearl === 1 ? 0 : 1] }); // 진주
  }
}
const KV = `precision highp float; attribute vec2 q; uniform vec4 K; uniform float ASP; varying vec2 u; void main(){ u=q; gl_Position=vec4(K.xy*2.-1.+q*vec2(K.z/ASP,K.z)*2.,0.,1.); }`;
const KF = `precision highp float; varying vec2 u; uniform vec4 K; void main(){ float r=length(u); float g=pow(max(0.,1.-r),3.)*.55+smoothstep(.13,.09,r)*1.; gl_FragColor=vec4(vec3(1.,.86,.62)*g*K.w,1.); }`;
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C; uniform vec2 O; ${NOISE} void main(){ vec2 p=(u-O)*vec2(ASP,1.); float g=exp(-dot(p,p)*2.6); vec3 c=vec3(.0032,.0030,.0036)+C*g*(.75+.5*fb(u*vec2(ASP,1.)*2.5)); gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`;
