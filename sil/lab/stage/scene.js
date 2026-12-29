// 무대를 보는 눈, 바탕의 어둠, 손에 잡히는 매듭의 빛. sil/js/world.js에서 필요한 것만 옮겼어요.
import { NOISE, view, full, spot, program, set, buf, at, off, mix, cl } from './gl.js'; import { Theater } from './theater.js';
const KV = `precision highp float; attribute vec2 q; uniform vec4 K; uniform float ASP; varying vec2 u; void main(){ u=q; gl_Position=vec4(K.xy*2.-1.+q*vec2(K.z/ASP,K.z)*2.,0.,1.); }`;
const KF = `precision highp float; varying vec2 u; uniform vec4 K; void main(){ float r=length(u); float g=pow(max(0.,1.-r),3.)*.55+smoothstep(.13,.09,r)*1.; gl_FragColor=vec4(vec3(1.,.86,.62)*g*K.w,1.); }`;
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C; uniform vec2 O; ${NOISE} void main(){ vec2 p=(u-O)*vec2(ASP,1.); float g=exp(-dot(p,p)*2.6); vec3 c=vec3(.0032,.0030,.0036)+C*g*(.75+.5*fb(u*vec2(ASP,1.)*2.5)); gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`;
// 눈의 자리. need: 가로 화면에서 꼭 들어와야 하는 가로세로 비, pn: 세로 화면에서의 비, psh·pdx: 세로 화면에서 옮길 자리
export const EYES = {
  front: { eye: [0, 3.4, 13.9], at: [0, 3.2, -3], sh: [.17, 0], need: 1.62, pn: 1.36, psh: [0, .24], bg: [.015, .011, .008], pdx: 0 },
  sea: { eye: [.3, 3.1, 12.6], at: [0, 3.05, -3], sh: [.18, 0], need: 1.62, pn: 1.16, psh: [0, .24], bg: [.008, .015, .030], pdx: 0 },
  whole: { eye: [-3.2, 4.4, 18.9], at: [1.5, 2.55, -2], sh: [.14, .02], need: 1.62, pn: 1.52, psh: [0, .20], bg: [.012, .010, .009], pdx: 0 },
  rope: { eye: [1.5, 2.7, 12.4], at: [1.3, 2.7, -3], sh: [.10, 0], need: 1.55, pn: 1.0, psh: [0, .16], bg: [.015, .011, .008], pdx: 1.9 },
  down: { eye: [4.2, -1.5, 9.4], at: [3.4, -1.6, -3], sh: [.06, .04], need: 1.5, pn: 1.16, psh: [0, .14], bg: [.010, .008, .007], pdx: 0 },
  under: { eye: [.9, -1.75, 7.6], at: [.25, -1.30, -6], sh: [.14, .10], need: 1.5, pn: 1.2, psh: [0, .16], bg: [.011, .008, .006], pdx: 0 },
  side: { eye: [9.6, 2.6, 8.4], at: [2.6, 2.5, -4.6], sh: [.06, 0], need: 1.5, pn: 1.05, psh: [0, .14], bg: [.012, .010, .009], pdx: 0 },
  top: { eye: [9.9, 9.4, 7.4], at: [2.7, 3.3, -3.6], sh: [.02, .02], need: 1.5, pn: 1.12, psh: [0, .14], bg: [.012, .010, .010], pdx: 0.6 },
  // 껍질: 객석 뒤에서(프롤로그의 극장과 같은 거리), 극장 밖에서
  hall: { eye: [0, 5.4, 23.35], at: [0, 4.25, 0], sh: [.17, 0], need: 1.55, pn: 1.0, psh: [0, .22], bg: [.013, .006, .005], pdx: 0 },
  face: { eye: [-5, 2.4, 30], at: [0, 4.7, 2], sh: [.20, 0], need: 1.62, pn: 1.10, psh: [0, .22], bg: [.012, .012, .018], pdx: 0 } };
const mixE = (A, B, t) => { const o = {}; for (const k in A) o[k] = Array.isArray(A[k]) ? A[k].map((v, i) => mix(v, B[k][i], t)) : mix(A[k], B[k], t); return o; };
// 눈 자리 넷을 지나는 매끈한 길
const cat = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
export function along(list, s) { const n = list.length - 1, i = Math.min(n - 1, Math.max(0, Math.floor(s))), t = cl(s - i), G = (k) => list[Math.max(0, Math.min(n, k))], o = mixE(G(i), G(i + 1), t); for (const k of ['eye', 'at']) o[k] = [0, 1, 2].map((c) => cat(G(i - 1)[k][c], G(i)[k][c], G(i + 1)[k][c], G(i + 2)[k][c], t)); return o; }
export { mixE };
export class Scene {
  constructor(gl, lite) { this.gl = gl; this.T = new Theater(gl, lite); this.bg = full(gl, BG); this.kp = program(gl, KV, KF, ['q']); this.kb = buf(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); this.E = EYES.front; this.t = 0; this.fade = 1; this.knots = []; }
  look(w, h, calm) { const E = this.E, asp = w / h, port = asp < .95, fit = port ? E.pn / asp : Math.max(1, E.need / asp), s = port ? E.psh : E.sh, dx = port ? E.pdx : 0, a = calm ? 0 : .10 * Math.sin(this.t * .23), b = calm ? 0 : .05 * Math.sin(this.t * .31); return this.C = view([0, 1, 2].map((i) => E.at[i] + (E.eye[i] - E.at[i]) * fit + (i === 0 ? a + dx : i === 1 ? b : 0)), [E.at[0] + dx, E.at[1], E.at[2]], .74, asp, h, { shift: s }); }
  spot(P) { return spot(this.C, P); }
  at(u, v, d) { const c = this.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f; return [0, 1, 2].map((i) => c.eye[i] + d * (c.x[i] * a + c.y[i] * b - c.z[i])); }
  depth(P) { const c = this.C; return -((P[0] - c.eye[0]) * c.z[0] + (P[1] - c.eye[1]) * c.z[1] + (P[2] - c.eye[2]) * c.z[2]); }
  draw(w, h, q) { const { gl, C, E } = this; gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); const m = spot(C, E.at); this.bg({ ASP: w / h, C: E.bg, O: [m[0], 1 - m[1]] }); this.T.end({ VP: C.VP, RES: [w, h], PX: C.px, WM: this.wm || 1, FADE: this.fade });
    if (this.knots.length) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(this.kp.p); off(gl); at(gl, 0, this.kb, 2); for (const k of this.knots) { set(gl, this.kp, { K: [k[0], 1 - k[1], k[2] * q / h, k[3] * this.fade], ASP: w / h }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } } }
}
