// 눈, 바탕의 어둠, 뒤에 선 옅은 실의 벽, 판화, 천, 앞쪽의 실, 매듭의 빛. 뒤에서 앞으로 차례대로 그려서 깊이 칸은 쓰지 않아요.
import { NOISE, view, full, spot, program, set, buf, at, off, mix, cl, ez } from './gl.js'; import { Loom } from './loom.js'; import { Cloth } from './cloth.js'; import { Print } from './print.js'; import { AMB, IVORY, PI2 } from './weave.js';
const KV = `precision highp float; attribute vec2 q; uniform vec4 K; uniform float ASP; varying vec2 u; void main(){ u=q; gl_Position=vec4(K.xy*2.-1.+q*vec2(K.z/ASP,K.z)*2.,0.,1.); }`;
const KF = `precision highp float; varying vec2 u; uniform vec4 K; uniform vec3 C; void main(){ float r=length(u); float g=pow(max(0.,1.-r),3.)*.55+smoothstep(.13,.09,r)*1.; gl_FragColor=vec4(C*g*K.w,1.); }`;
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C; uniform vec2 O; ${NOISE} void main(){ vec2 p=(u-O)*vec2(ASP,1.); float g=exp(-dot(p,p)*2.2); vec3 c=vec3(.0030,.0028,.0034)+C*g*(.75+.5*fb(u*vec2(ASP,1.)*2.5)); gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`;
export const mixE = (A, B, t) => { const o = {}; for (const k in A) o[k] = Array.isArray(A[k]) ? A[k].map((v, i) => mix(v, B[k][i], t)) : mix(A[k], B[k], t); return o; };
export const BACK = [220, 120, 64], FRONT = 72;
export class Eye { // 눈만 따로: 3D가 없는 기기에서도 같은 자리에 그려요
  look(w, h) { const E = this.E, asp = w / h, T = Math.tan(.37) * 2, d = Math.max(E.ht / T, E.wd / T / asp), c = Math.cos(E.e); return this.C = view([E.at[0] + d * Math.sin(E.a) * c, E.at[1] + d * Math.sin(E.e), E.at[2] + d * Math.cos(E.a) * c], E.at, .74, asp, h, { shift: E.sh }); }
  spot(P) { return spot(this.C, P); }
  at(u, v, d) { const c = this.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f; return [0, 1, 2].map((i) => c.eye[i] + d * (c.x[i] * a + c.y[i] * b - c.z[i])); }
}
export class Scene extends Eye {
  constructor(gl, lite, base, old) { super(); this.gl = gl; this.lite = lite; this.nb = BACK[lite]; this.Lb = new Loom(gl, this.nb); this.Lf = new Loom(gl, FRONT); this.K = new Cloth(gl); this.Z = old ? old.Z : new Print(gl, base); this.bg = full(gl, BG); this.kp = program(gl, KV, KF, ['q']); this.kb = buf(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); this.t = 0; this.fade = 1; this.knots = []; this.prints = []; this.nf = 0; this.LP = [0, 2, 5]; if (old) { this.E = old.E; this.fade = old.fade; } }
  // 앞쪽 실 한 가닥
  tie(P, Q, c, b, w, amp = 0, g = 0) { if (this.nf < FRONT) this.Lf.put(this.nf++, P[0], P[1], P[2], Q[0], Q[1], Q[2], b, c[0], c[1], c[2], g, amp, w); }
  // 베틀의 두 기둥: 위아래 두 고리를 비스듬히 이은 곧은 실이라 허리가 잘록해요(프롤로그의 성당 기둥과 같은 법). 나머지는 뒤에 엇갈려 선 옅은 실. 고리일 때는 모두 바깥으로 벌어지는 돔이 돼요
  wall(F) {
    const n = this.nb, o = F.o, r = ez(o.ring), un = ez(o.un * 1.4), { R, cy, hw, y0, y2 } = F.S, W = Math.sqrt(220 / n), sp = o.turn * .5, nc = Math.floor(n * .36), bk = 1 - .85 * o.back, tw = 2.05 + .5 * o.shed * (1 - ez(o.tight)) * .5; for (let i = 0; i < n; i++) {
      const u = (i + .5) / n, h = (i * .618034) % 1, a = PI2 * u + sp, col = i < nc * 2, m = i % 2 ? 1 : -1; let P, Q, b, c = IVORY, w = .034, g = -.4;
      if (col) { const t = PI2 * (i >> 1) / nc, x = m * (hw + .74), z = -.5, rr = .40; P = [x + rr * Math.cos(t), y0 - .75, z + rr * Math.sin(t)]; Q = [x + rr * Math.cos(t + tw * m), y2 + .30, z + rr * Math.sin(t + tw * m)]; b = (.30 + .34 * h) * (.55 + .45 * Math.cos(t - .9)); }
      else { const q = (i - nc * 2) / (n - nc * 2), f = q * 2 - 1, d = i % 2 ? 1 : -1; P = [f * 13, -7.5, -8 - 2 * d]; Q = [f * 9 + d * 4.5, 10, -9 + 3 * d]; b = .05 + .06 * h; c = AMB; w = .07; g = 0; }
      if (r > 0) { P = P.map((v, k) => mix(v, [1.12 * R * Math.sin(a), cy + 1.12 * R * Math.cos(a), .6][k], r)); Q = Q.map((v, k) => mix(v, [5.2 * R * Math.sin(a + 1.15), cy + 5.2 * R * Math.cos(a + 1.15), -9][k], r)); b = mix(b, .06 + .07 * h, r); w = mix(w, .07, r); }
      this.Lb.put(i, P[0], P[1], P[2], Q[0], Q[1], Q[2], b * un * bk * mix(.45, 1, Math.min(1, o.amb * 1.4)), ...c, mix(g, 1.3, r), 0, w * W);
    }
  }
  draw(w, h, q, F) {
    const { gl, C, E } = this; gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); const m = spot(C, E.at); this.bg({ ASP: w / h, C: E.bg, O: [m[0], 1 - m[1]] }); const U = { VP: C.VP, RES: [w, h], PX: C.px, WM: 1, FADE: this.fade };
    if (F.o.amb > .01) { this.wall(F); this.Lb.draw(U); } for (const p of this.prints) this.Z.draw(C, this.LP, { ...p, a: p.a * this.fade }); this.K.O.set(F.O); this.K.draw({ ...U, ROWS: F.rows, EYE: C.eye, LP: this.LP, HL: F.hl }, F.map, F.ver, F.n);
    for (let i = this.nf; i < FRONT; i++) this.Lf.put(i, 0, 0, -50, 0, .01, -50, 0, 0, 0, 0, 0, 0, .01); this.Lf.draw(U);
    if (this.knots.length) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(this.kp.p); off(gl); at(gl, 0, this.kb, 2); for (const k of this.knots) { set(gl, this.kp, { K: [k[0], 1 - k[1], k[2] * q / h, k[3] * this.fade], C: k[4] || [1, .86, .62], ASP: w / h }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } }
  }
}
