// 눈, 바탕의 어둠, 실과 판화를 그리는 차례, 손에 잡히는 매듭의 빛. sil/js/world.js에서 필요한 것만 옮겼어요.
import { NOISE, view, full, spot, program, set, buf, at, off, mix } from './gl.js'; import { World } from './world.js';
const KV = `precision highp float; attribute vec2 q; uniform vec4 K; uniform float ASP; varying vec2 u; void main(){ u=q; gl_Position=vec4(K.xy*2.-1.+q*vec2(K.z/ASP,K.z)*2.,0.,1.); }`;
const KF = `precision highp float; varying vec2 u; uniform vec4 K; uniform vec3 C; void main(){ float r=length(u); float g=pow(max(0.,1.-r),3.)*.55+smoothstep(.13,.09,r)*1.; gl_FragColor=vec4(C*g*K.w,1.); }`;
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C; uniform vec2 O; ${NOISE} void main(){ vec2 p=(u-O)*vec2(ASP,1.); float g=exp(-dot(p,p)*2.6); vec3 c=vec3(.0032,.0030,.0036)+C*g*(.75+.5*fb(u*vec2(ASP,1.)*2.5)); gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`;
export const mixE = (A, B, t) => { const o = {}; for (const k in A) o[k] = Array.isArray(A[k]) ? A[k].map((v, i) => mix(v, B[k][i], t)) : mix(A[k], B[k], t); return o; };
export class Scene {
  constructor(gl, lite, shell) { this.gl = gl; this.shell = shell; this.H = new World(gl, lite); this.bg = full(gl, BG); this.kp = program(gl, KV, KF, ['q']); this.kb = buf(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); this.E = null; this.t = 0; this.fade = 1; this.knots = []; }
  // need: 가로 화면에서 꼭 들어와야 하는 가로세로 비, pn: 세로 화면에서의 비, pa: 이보다 넓은 세로 화면에서는 높이에 맞춤(아래 글에 가리지 않게), psh: 세로 화면에서 옮길 자리
  look(w, h, calm) { const E = this.E, asp = w / h, port = asp < .95, fit = port ? E.pn / Math.min(asp, E.pa) : Math.max(1, E.need / asp), s = port ? E.psh : E.sh, a = calm ? 0 : .08 * Math.sin(this.t * .23), b = calm ? 0 : .04 * Math.sin(this.t * .31); return this.C = view([0, 1, 2].map((i) => E.at[i] + (E.eye[i] - E.at[i]) * fit + (i === 0 ? a : i === 1 ? b : 0)), E.at, .74, asp, h, { shift: s }); }
  spot(P) { return spot(this.C, P); }
  at(u, v, d) { const c = this.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f; return [0, 1, 2].map((i) => c.eye[i] + d * (c.x[i] * a + c.y[i] * b - c.z[i])); }
  depth(P) { const c = this.C; return -((P[0] - c.eye[0]) * c.z[0] + (P[1] - c.eye[1]) * c.z[1] + (P[2] - c.eye[2]) * c.z[2]); }
  draw(w, h, q) { const { gl, C, E } = this; gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); const m = spot(C, E.at); this.bg({ ASP: w / h, C: E.bg, O: [m[0], 1 - m[1]] }); const { W } = this.H, P = this.shell, u = { VP: C.VP, RES: [w, h], PX: C.px, WM: 1, FADE: this.fade }, k = this.H.top; // 성과 뚜껑 → 실 → 사람 → 손에 잡히는 실
    if (P) P.draw(C, ['castle', 'lid'], this.fade, this.H.lite); W.draw(u, 0, k); if (P) P.draw(C, ['man'], this.fade, this.H.lite); W.draw(u, k);
    if (this.knots.length) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(this.kp.p); off(gl); at(gl, 0, this.kb, 2); for (const k of this.knots) { set(gl, this.kp, { K: [k[0], 1 - k[1], k[2] * q / h, k[3] * this.fade], C: k[4] || [1, .86, .62], ASP: w / h }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } } }
}
