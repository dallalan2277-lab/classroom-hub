// 바람을 넣는 사람의 무대에서 보는 눈과 그리는 것.
// 실 뭉치가 저마다 따로 움직이는 장면이라, 엔진처럼 두 모양 사이를 옮기지 않고 매 장 실마다의 자리를 다시 적어 그려요(Loom). 실은 언제나 곧아요.
//   Eye    보는 눈. 오르간을 가운데 두고 돌아요
//   Brush  그리는 것. 엔진의 화면(world)이 바뀌면 새로 만들고, 장면이 끝나면 치워요
import { NOISE, at, buf, full, mix, off, program, set, spot, view } from '../gl.js';

// ---- 눈. a 도는 각(0 앞, 3.14 뒤), e 내려다보는 각, at 보는 곳, ht·wd 화면에 꼭 들어와야 하는 세로와 가로(실의 세계에서 잰 길이), sh 화면에서 옮길 자리(글을 비켜요)
const DIM = [.0052, .0036, .0028];
export const EYES = {
  wide: { front: { a: .12, e: .02, at: [0, 5.75, 0], ht: 12.3, wd: 14.6, sh: [.26, 0], bg: DIM }, close: { a: .07, e: .03, at: [.12, 3.05, 0], ht: 7.3, wd: 9.6, sh: [.27, .02], bg: DIM }, side: { a: 1.98, e: .13, at: [0, 3.15, -4.6], ht: 9.4, wd: 14.2, sh: [.20, .02], bg: DIM }, near: { a: 1.98, e: .10, at: [0, 1.62, -7.0], ht: 5.1, wd: 8.1, sh: [.25, .24], bg: DIM } },
  tall: { front: { a: .12, e: .02, at: [0, 5.3, 0], ht: 19.5, wd: 10.2, sh: [0, .26], bg: DIM }, close: { a: .05, e: .03, at: [.22, 2.9, 0], ht: 9.0, wd: 5.0, sh: [0, .18], bg: DIM }, side: { a: 1.98, e: .16, at: [0, 3.6, -4.2], ht: 18, wd: 11.4, sh: [0, .30], bg: DIM }, near: { a: 1.98, e: .12, at: [0, 1.75, -7.1], ht: 7.6, wd: 4.7, sh: [0, .36], bg: DIM } } };
EYES.low = { ...EYES.wide, front: { ...EYES.wide.front, ht: 15.4, sh: [.22, .20] }, close: { ...EYES.wide.close, ht: 5.6, wd: 8.4, at: [.12, 2.3, 0], sh: [.20, .02] }, side: { ...EYES.wide.side, sh: [.21, .09] }, near: { ...EYES.wide.near, a: 2.38, at: [0, 1.62, -7.7], ht: 4.6, sh: [.48, .14] } };
export const mixE = (A, B, t) => { const o = {}; for (const k in A) o[k] = Array.isArray(A[k]) ? A[k].map((v, i) => mix(v, B[k][i], t)) : mix(A[k], B[k], t); return o; };
const NEAR = .5, FAR = 120; // 종이 몇 장이 바짝 붙어 있어서 엔진의 눈(.1~200)보다 깊이를 촘촘히 재요
export class Eye {
  constructor() { this.E = null; this.t = 0; }
  look(w, h, calm) {
    const E = this.E, asp = w / h, T = Math.tan(.37) * 2, d = Math.max(E.ht / T, E.wd / T / asp), a = E.a + (calm ? 0 : .010 * Math.sin(this.t * .23)), e = E.e + (calm ? 0 : .006 * Math.sin(this.t * .31)), c = Math.cos(e); const C = this.C = view([E.at[0] + d * Math.sin(a) * c, E.at[1] + d * Math.sin(e), E.at[2] + d * Math.cos(a) * c], E.at, .74, asp, h, { shift: E.sh });
    const M = C.VP, k = (FAR + NEAR) / (FAR - NEAR); for (let i = 0; i < 4; i++) M[i * 4 + 2] = k * M[i * 4 + 3] - (i === 3 ? 2 * FAR * NEAR / (FAR - NEAR) : 0); return C;
  }
  spot(P) { return spot(this.C, P); }
  // 화면 위의 자리(0~1)를 눈에서 d만큼 떨어진 곳으로
  at(u, v, d) { const c = this.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f; return [0, 1, 2].map((i) => c.eye[i] + d * (c.x[i] * a + c.y[i] * b - c.z[i])); }
}

// ---- 그리기. 종이와 그림자 → 바탕(종이가 없는 자리에만) → 실(종이 뒤로 숨어요) → 손에 잡히는 자리의 빛
export class Brush {
  constructor(world) { const gl = this.gl = world.gl; this.world = world; this.W = new Loom(gl, world.N); this.bg = full(gl, BG); this.kp = program(gl, KV, KF, ['q']); this.kb = buf(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); }
  // 장치가 끊겼다 돌아온 뒤라면 옛것은 이미 없어요
  free() { const { gl } = this; if (!gl.isProgram(this.kp.p)) return; this.W.free(); this.bg.free(); gl.deleteProgram(this.kp.p); gl.deleteBuffer(this.kb); }
  // bg: { C 바탕빛, O 그 가운데 }, knots: [화면의 자리 0~1 두 수, 반지름(화면의 점), 밝기]
  draw(loft, eye, print, { w, h, q, fade, bg, knots }) {
    const { gl, W } = this, { C } = eye; loft.fill(W); gl.bindFramebuffer(gl.FRAMEBUFFER, this.world.out || null); gl.viewport(0, 0, w, h); gl.disable(gl.BLEND); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
    const z = print.draw(C, fade, loft.lite > 0); gl.disable(gl.BLEND); gl.depthMask(false); if (z) { gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthRange(1, 1); } else gl.disable(gl.DEPTH_TEST); this.bg({ ASP: w / h, C: bg.C, O: bg.O }); gl.depthRange(0, 1);
    W.draw({ VP: C.VP, RES: [w, h], PX: C.px, WM: 1, FADE: fade }, z ? loft.pink || 0 : 0); gl.disable(gl.DEPTH_TEST);
    if (knots.length) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(this.kp.p); off(gl); at(gl, 0, this.kb, 2); for (const k of knots) { set(gl, this.kp, { K: [k[0], 1 - k[1], k[2] * q / h, k[3] * fade], C: [1, .74, .72], ASP: w / h }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } off(gl); }
    gl.depthMask(true); gl.depthFunc(gl.LESS); // 엔진과 활동이 쓰던 그대로 돌려놓아요
  }
}

// ---- 매 장 자리를 다시 적는 실 N가닥. 그리는 법은 엔진(js/weave.js)과 같아서, 첫 실과 마지막 실이 엔진의 실과 똑같이 보여요
const F = 12; // 가운데 xyz, 반길이 / 방향 xyz, 밝기 / 색 rgb, 빛 모임
const SEG = 13;
class Loom {
  constructor(gl, N) {
    this.gl = gl; this.N = N; this.ia = gl.getExtension('ANGLE_instanced_arrays'); if (!this.ia) throw new Error('instancing');
    this.P = program(gl, LV, LF, ['c', 'D', 'A0', 'A1', 'A2']); const c = []; for (let j = 0; j < SEG; j++) c.push(j / (SEG - 1), -1, j / (SEG - 1), 1); this.cb = buf(gl, new Float32Array(c));
    this.O = new Float32Array(N * F); this.D = new Float32Array(N * 2); this.ob = buf(gl, this.O, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.db = buf(gl, this.D, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.n = N; this.fix = [];
  }
  free() { const { gl } = this; for (const b of [this.cb, this.ob, this.db]) gl.deleteBuffer(b); gl.deleteProgram(this.P.p); }
  // 실 i를 P에서 Q로 놓아요
  put(i, px, py, pz, qx, qy, qz, b, r, g, bl, gather, amp, w) { const { O, D } = this, o = i * F, x = (qx - px) / 2, y = (qy - py) / 2, z = (qz - pz) / 2, h = Math.sqrt(x * x + y * y + z * z) || 1e-4; O[o] = px + x; O[o + 1] = py + y; O[o + 2] = pz + z; O[o + 3] = h; O[o + 4] = x / h; O[o + 5] = y / h; O[o + 6] = z / h; O[o + 7] = b; O[o + 8] = r; O[o + 9] = g; O[o + 10] = bl; O[o + 11] = gather; D[i * 2] = amp; D[i * 2 + 1] = w; }
  // 비워 두는 자리: 화면 밖의 보이지 않는 점
  none(i) { this.put(i, 0, -999, 0, 0, -999, 0, 0, 0, 0, 0, 0, 0, .01); }
  // a부터 b 앞까지를 다시 적었어요. 그만큼만 그림 장치에 올려요. shake면 떨림만
  mark(a, b, shake = false) { if (b > a) this.fix.push([a, b, shake]); }
  // more: 종이 뒤에 숨은 앞쪽 more가닥을 옅게 한 번 더 그려요
  draw(u, more = 0) {
    const { gl, ia } = this; gl.useProgram(this.P.p); for (const [b, d, k] of [[this.ob, this.O, F], [this.db, this.D, 2]]) { gl.bindBuffer(gl.ARRAY_BUFFER, b); let A = -1, Z = -1; const send = () => { if (Z > A) gl.bufferSubData(gl.ARRAY_BUFFER, A * k * 4, d.subarray(A * k, Z * k)); }; for (const [x, y, shake] of this.fix) { if (shake && k === F) continue; if (x === Z) Z = y; else if (x >= A && y <= Z) continue; else { send(); A = x; Z = y; } } send(); } this.fix.length = 0;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); set(gl, this.P, u); for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i);
    at(gl, 0, this.cb, 2); ia.vertexAttribDivisorANGLE(0, 0); at(gl, 1, this.db, 2); ia.vertexAttribDivisorANGLE(1, 1); for (let k = 0; k < 3; k++) { at(gl, 2 + k, this.ob, 4, F * 4, k * 16); ia.vertexAttribDivisorANGLE(2 + k, 1); }
    ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, SEG * 2, this.n); if (more) { gl.depthFunc(gl.GREATER); set(gl, this.P, { FADE: u.FADE * .34 }); ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, SEG * 2, Math.min(more, this.n)); gl.depthFunc(gl.LEQUAL); } for (let i = 0; i < 8; i++) { ia.vertexAttribDivisorANGLE(i, 0); gl.disableVertexAttribArray(i); }
  }
}
const LV = `precision highp float; attribute vec2 c,D; attribute vec4 A0,A1,A2; uniform mat4 VP; uniform vec2 RES; uniform float PX,WM; varying vec4 vc,vs; varying float vf,vg;
void main(){ vec3 d=A1.xyz; float t=c.x,h=A0.w; vec3 P=A0.xyz+d*h*(2.*t-1.),dw=d*2.*h; vec4 q=VP*vec4(P,1.),dq=VP*vec4(dw,0.); vec2 s=(dq.xy*q.w-q.xy*dq.w)*RES; float l=length(s); s=l>1e-6?s/l:vec2(0.,1.); s*=sign(q.w);
  float w=max(q.w,.05),wd=D.y*WM,px=wd*PX/w,amp=D.x*sin(3.14159*t)*PX/w,vis=max(px,.95); vs=vec4(t*2.-1.,c.y,amp/vis,px/vis*vis/(vis+amp)); float hw=vis*.5+amp+.5; q.xy+=vec2(-s.y,s.x)*c.y*hw/RES*2.*q.w; vc=vec4(A2.rgb,A1.w); vg=A2.w; vf=smoothstep(.016,.034,wd); gl_Position=q; }`;
const LF = `precision highp float; varying vec4 vc,vs; varying float vf,vg; uniform float FADE;
float pf(float v,float u){ return v>=0.?exp(-v*u*u):v>-20.?exp(v*(u*.5+.5)):exp((v+20.)*(.5-u*.5)); }
void main(){ float u=vs.x,a=abs(vs.y); float e=mix(1.-smoothstep(.35,1.,a),exp(-a*a*3.6)*(1.-smoothstep(.8,1.,a)),vf),k=smoothstep(.0,.8,vs.z),f=.42/(sqrt(max(0.,1.-a*a*.985))+.16)*(1.-smoothstep(.92,1.,a)); float body=mix(e,f,k)*vs.w;
  if(vc.a<0.){ gl_FragColor=vec4(0.,0.,0.,min(1.,-vc.a)*(1.-smoothstep(.55,1.,a))*smoothstep(1.,.72,abs(u))*FADE); return; }
  vec3 o=vc.rgb*(1.-exp(-vc.a*pf(vg,u)))*body; gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)))*FADE; }`;
const KV = `precision highp float; attribute vec2 q; uniform vec4 K; uniform float ASP; varying vec2 u; void main(){ u=q; gl_Position=vec4(K.xy*2.-1.+q*vec2(K.z/ASP,K.z)*2.,0.,1.); }`;
const KF = `precision highp float; varying vec2 u; uniform vec4 K; uniform vec3 C; void main(){ float r=length(u); float g=pow(max(0.,1.-r),3.)*.55+smoothstep(.13,.09,r)*1.; gl_FragColor=vec4(C*g*K.w,1.); }`;
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C; uniform vec2 O; ${NOISE} void main(){ vec2 p=(u-O)*vec2(ASP,1.); float g=exp(-dot(p,p)*2.6); vec3 c=vec3(.0032,.0030,.0036)+C*g*(.75+.5*fb(u*vec2(ASP,1.)*2.5)); gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`;
