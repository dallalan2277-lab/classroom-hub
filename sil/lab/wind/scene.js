// 눈, 바탕의 어둠, 손에 잡히는 매듭의 빛. sil/js/world.js와 sil/lab/alone(S9)에서 필요한 것만 옮겼어요. 눈은 오르간을 가운데 두고 돌아요.
import { NOISE, view, full, spot, program, set, buf, at, off, mix } from './gl.js'; import { World } from './world.js';
const KV = `precision highp float; attribute vec2 q; uniform vec4 K; uniform float ASP; varying vec2 u; void main(){ u=q; gl_Position=vec4(K.xy*2.-1.+q*vec2(K.z/ASP,K.z)*2.,0.,1.); }`;
const KF = `precision highp float; varying vec2 u; uniform vec4 K; uniform vec3 C; void main(){ float r=length(u); float g=pow(max(0.,1.-r),3.)*.55+smoothstep(.13,.09,r)*1.; gl_FragColor=vec4(C*g*K.w,1.); }`;
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C; uniform vec2 O; ${NOISE} void main(){ vec2 p=(u-O)*vec2(ASP,1.); float g=exp(-dot(p,p)*2.6); vec3 c=vec3(.0032,.0030,.0036)+C*g*(.75+.5*fb(u*vec2(ASP,1.)*2.5)); gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`;
export const mixE = (A, B, t) => { const o = {}; for (const k in A) o[k] = Array.isArray(A[k]) ? A[k].map((v, i) => mix(v, B[k][i], t)) : mix(A[k], B[k], t); return o; };
export class Scene {
  constructor(gl, lite, notes) { this.gl = gl; this.H = new World(gl, lite, notes); this.bg = full(gl, BG); this.kp = program(gl, KV, KF, ['q']); this.kb = buf(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); this.E = null; this.t = 0; this.fade = 1; this.knots = []; }
  // a 도는 각(0 앞, 3.14 뒤), e 올려다보는 각, d 거리, at 보는 곳. need·wd·ht: 화면에 꼭 들어와야 하는 가로와 세로(실의 세계에서 잰 길이)
  look(w, h, calm) { const E = this.E, asp = w / h, T = Math.tan(.37) * 2, d = Math.max(E.ht / T, E.wd / T / asp), a = E.a + (calm ? 0 : .010 * Math.sin(this.t * .23)), e = E.e + (calm ? 0 : .006 * Math.sin(this.t * .31)), c = Math.cos(e); return this.C = view([E.at[0] + d * Math.sin(a) * c, E.at[1] + d * Math.sin(e), E.at[2] + d * Math.cos(a) * c], E.at, .74, asp, h, { shift: E.sh }); }
  spot(P) { return spot(this.C, P); }
  at(u, v, d) { const c = this.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f; return [0, 1, 2].map((i) => c.eye[i] + d * (c.x[i] * a + c.y[i] * b - c.z[i])); }
  draw(w, h, q) { const { gl, C, E } = this; gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); const m = spot(C, E.at); this.bg({ ASP: w / h, C: E.bg, O: [m[0], 1 - m[1]] }); this.H.W.draw({ VP: C.VP, RES: [w, h], PX: C.px, WM: 1, FADE: this.fade });
    if (this.knots.length) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(this.kp.p); off(gl); at(gl, 0, this.kb, 2); for (const k of this.knots) { set(gl, this.kp, { K: [k[0], 1 - k[1], k[2] * q / h, k[3] * this.fade], C: k[4] || [1, .86, .62], ASP: w / h }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } } }
}
