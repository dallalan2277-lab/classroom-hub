// 세계: 모양과 모양 사이, 그때의 눈과 어둠
import { cl, mix, ez, NOISE, view, full, spot, program, set, buf, at, off } from './gl.js'; import { Weave, F } from './weave.js'; import { Forms, PIC, SEAT, CEM } from './forms.js';
// 모양마다의 눈: 거리, 옆으로 도는 각, 위아래 각, 바라보는 곳, 화면 안에서 비켜 앉히기, 바탕빛
const CAM = [
  { d: 9, a: .10, e: 0, at: [0, .05, 0], sh: [0, 0], bg: [.010, .008, .007], fit: [1, 1] },
  { d: 7.6, a: .10, e: 0, at: [0, .05, 0], sh: [.24, .02], bg: [.020, .015, .013], fit: [1, 1.5], w: .116, pl: 1 },
  { d: 7.2, a: .20, e: .02, at: [0, .05, 0], sh: [.24, .02], bg: [.022, .015, .014], fit: [1, 1.5], w: .116, pl: 2 },
  { d: 16.2, a: -.10, e: -.16, at: [0, .55, 0], sh: [.26, 0], bg: [.012, .012, .019], fit: [1, 1.78] },
  { d: 16.2, a: -.40, e: -.20, at: [0, .55, 0], sh: [.30, 0], bg: [.017, .021, .042], fit: [1, 1.78] },
  { d: 12.4, a: 0, e: 0, at: [0, 0, 0], sh: [.26, 0], bg: [.007, .005, .004], fit: [1, 1.7] },
  { d: 12.4, a: 0, e: 0, at: [0, 0, 0], sh: [.26, 0], bg: [.007, .005, .004], fit: [1, 1.7] },
  { d: 23, a: 0, e: .05, at: [0, .75, -13.2], sh: [.16, 0], bg: [.016, .006, .005], fit: [1, 1.25] },
  { d: 20.2, a: 0, e: .06, at: [0, -.30, -13.2], sh: [.27, 0], bg: [.013, .006, .005], fit: [1, 1.25] },
  { d: 9, a: .10, e: 0, at: [0, .05, 0], sh: [0, 0], bg: [.010, .008, .007], fit: [1, 1] }];
export const WALLW = 13;
export class World {
  constructor(gl, lite) { this.gl = gl; this.lite = lite; const N = this.N = lite ? 1700 : 2800; this.W = new Weave(gl, N, 64); this.forms = new Forms(N); this.bg = full(gl, BG); this.kp = program(gl, KV, KF, ['q']); this.kb = buf(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); this.knot = null; this.k = -1; this.p = 0; this.tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([90, 60, 34])); this.c = 0; this.fade = 1; this.grab = [0, 0, 0]; this.t0 = .5; this.t = 0; this.hand = 0; }
  picture(im) { const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, this.tx); if (im.data) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, im.width, im.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(im.data)); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }
  // k번째 모양에서 k+1번째로 가는 길을 물려요
  set(k, keep) { if (this.k === k && !keep) { const D = this.W.D; for (let i = 0; i < D.length; i += 4) D[i] = D[i + 1] = 0; this.W.v.fill(0); this.c = 0; return; } const f = this.forms, [d, sp] = f.delay(k); const sw = [[0, 0, 0, .9], [0, 0, 0, 0], [0, 0, 0, 1.1], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, -4, 0], [0, 0, 0, 0], [0, 0, -13, 0]][k]; this.W.pair(f.get(k), f.get(k + 1), d, sp, sw, keep); this.k = k; this.c = 0; }
  step(p, dt, calm) { this.t += dt; this.p = p; this.c += (cl(p) - this.c) * (1 - Math.exp(-dt * 5)); return this.W.step(p, dt, calm); }
  cam(w, h) { const A = CAM[this.k], B = CAM[this.k + 1], c = ez(this.c), asp = w / h, port = asp < .95, low = this.k >= 7; const fit = (C) => port ? C.fit[1] * Math.max(1, .52 / asp) : C.fit[0] * Math.max(1, 1.5 / asp); const g = (n) => mix(A[n], B[n], c), v = (n, i) => mix(A[n][i], B[n][i], c), d = mix(A.d * fit(A), B.d * fit(B), c), a = g('a') + .05 * Math.sin(this.t * .23), e = g('e') + .012 * Math.sin(this.t * .31), at = [0, 1, 2].map((i) => v('at', i)); const s = port ? [0, .16 * (this.k ? 1 : c)] : [v('sh', 0), v('sh', 1)]; return view([at[0] + Math.sin(a) * Math.cos(e) * d, at[1] + Math.sin(e) * d, at[2] + Math.cos(a) * Math.cos(e) * d], at, .74, asp, h, { shift: s }); }
  look(w, h) { return this.C = this.cam(w, h); }
  spot(P) { return spot(this.C, P); }
  // 화면 위의 자리(0~1)를 눈에서 d만큼 떨어진 곳으로
  at(u, v, d) { const c = this.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f; return [0, 1, 2].map((i) => c.eye[i] + d * (c.x[i] * a + c.y[i] * b - c.z[i])); }
  depth(P) { const c = this.C; return -((P[0] - c.eye[0]) * c.z[0] + (P[1] - c.eye[1]) * c.z[1] + (P[2] - c.eye[2]) * c.z[2]); }
  // 손에 잡히는 매듭의 빛
  glow(w, h) { const gl = this.gl, k = this.knot; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(this.kp.p); set(gl, this.kp, { K: [k[0], 1 - k[1], k[2] / h, k[3]], ASP: w / h }); off(gl); at(gl, 0, this.kb, 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  // [S2] 바탕은 두고 고삐(한 가닥)와 매듭의 빛만
  threads(w, h) { const gl = this.gl, C = this.C; gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); if (this.knot) this.glow(w, h); this.W.draw({ VP: C.VP, RES: [w, h], PX: C.px, WD: [.0112, .0112].map((v) => v * (this.lite ? 1.3 : 1)), T0: .5, GV: [0, 0, 0], PA: 0, PB: 0, MX: 0, PG: 1.25, PR: PIC, EY: C.eye, KW: [0, 0], KK: [0, 0], DM: 0, TX: 0, FADE: this.fade, HAND: this.hand }); }
  draw(w, h) { const gl = this.gl, C = this.C, A = CAM[this.k], B = CAM[this.k + 1], c = ez(this.c); gl.bindFramebuffer(gl.FRAMEBUFFER, this.out || null); gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); const mid = spot(C, [0, 1, 2].map((i) => mix(A.at[i], B.at[i], c))); this.bg({ ASP: w / h, C: [0, 1, 2].map((i) => mix(A.bg[i], B.bg[i], c)), O: [mid[0], 1 - mid[1]] }); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tx);
    if (this.knot) this.glow(w, h); this.W.draw({ VP: C.VP, RES: [w, h], PX: C.px, WD: [A.w || .0112, B.w || .0112].map((v) => v * (this.lite ? (v > .05 ? 1.42 : 1.3) : 1)), T0: this.t0, GV: this.grab, PA: this.k === 6 ? 1 : 0, PB: this.k === 5 ? 1 : 0, MX: this.k === 5 ? ez(this.c * 3) : 1 - (1 - c) ** 2, PG: 1.25, PR: PIC, EY: C.eye, KW: [A.pl ? 1 : 0, B.pl ? 1 : 0], KK: [A.pl === 2 || this.k === 2 ? 1 : 0, B.pl === 1 || this.k === 0 ? 0 : 1], DM: this.k === 0 ? .82 : 0, TX: 0, FADE: this.fade, HAND: this.hand }); }
}
const KV = `precision highp float; attribute vec2 q; uniform vec4 K; uniform float ASP; varying vec2 u; void main(){ u=q; gl_Position=vec4(K.xy*2.-1.+q*vec2(K.z/ASP,K.z)*2.,0.,1.); }`;
const KF = `precision highp float; varying vec2 u; uniform vec4 K; void main(){ float r=length(u); float g=pow(max(0.,1.-r),3.)*.55+smoothstep(.13,.09,r)*1.; gl_FragColor=vec4(vec3(1.,.86,.62)*g*K.w,1.); }`;
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C; uniform vec2 O; ${NOISE} void main(){ vec2 p=(u-O)*vec2(ASP,1.); float g=exp(-dot(p,p)*2.6); vec3 c=vec3(.0032,.0030,.0036)+C*g*(.75+.5*fb(u*vec2(ASP,1.)*2.5)); gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`;
