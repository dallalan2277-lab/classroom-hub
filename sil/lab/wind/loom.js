// 매 장 자리를 다시 적는 실 N가닥. 그리는 법은 sil/js/weave.js에서 베꼈고, 두 모양 사이를 옮기는 대신
// 무대처럼 실 뭉치가 저마다 움직이는 장면에 맞췄어요. 실은 언제나 곧아요.
import { program, set, buf, at } from './gl.js';
export const F = 12; // 가운데 xyz, 반길이 / 방향 xyz, 밝기 / 색 rgb, 빛 모임
const SEG = 13;
export class Loom {
  constructor(gl, N) {
    this.gl = gl; this.N = N; this.ia = gl.getExtension('ANGLE_instanced_arrays'); if (!this.ia) throw new Error('instancing');
    this.P = program(gl, VS, FS, ['c', 'D', 'A0', 'A1', 'A2']); const c = []; for (let j = 0; j < SEG; j++) c.push(j / (SEG - 1), -1, j / (SEG - 1), 1); this.cb = buf(gl, new Float32Array(c));
    this.O = new Float32Array(N * F); this.D = new Float32Array(N * 2); this.ob = buf(gl, this.O, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.db = buf(gl, this.D, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.n = N;
  }
  // 실 i를 P에서 Q로 놓아요
  put(i, px, py, pz, qx, qy, qz, b, r, g, bl, gather, amp, w) { const { O, D } = this, o = i * F, x = (qx - px) / 2, y = (qy - py) / 2, z = (qz - pz) / 2, h = Math.sqrt(x * x + y * y + z * z) || 1e-4; O[o] = px + x; O[o + 1] = py + y; O[o + 2] = pz + z; O[o + 3] = h; O[o + 4] = x / h; O[o + 5] = y / h; O[o + 6] = z / h; O[o + 7] = b; O[o + 8] = r; O[o + 9] = g; O[o + 10] = bl; O[o + 11] = gather; D[i * 2] = amp; D[i * 2 + 1] = w; }
  // more: 종이 뒤에 숨은 앞쪽 more가닥을 옅게 한 번 더 그려요
  draw(u, more = 0) {
    const { gl, ia } = this; gl.useProgram(this.P.p); for (const [b, d] of [[this.ob, this.O], [this.db, this.D]]) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d); }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); set(gl, this.P, u); for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i);
    at(gl, 0, this.cb, 2); ia.vertexAttribDivisorANGLE(0, 0); at(gl, 1, this.db, 2); ia.vertexAttribDivisorANGLE(1, 1); for (let k = 0; k < 3; k++) { at(gl, 2 + k, this.ob, 4, F * 4, k * 16); ia.vertexAttribDivisorANGLE(2 + k, 1); }
    ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, SEG * 2, this.n); if (more) { gl.depthFunc(gl.GREATER); set(gl, this.P, { FADE: u.FADE * .34 }); ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, SEG * 2, Math.min(more, this.n)); gl.depthFunc(gl.LEQUAL); } for (let i = 0; i < 8; i++) { ia.vertexAttribDivisorANGLE(i, 0); gl.disableVertexAttribArray(i); }
  }
}
const VS = `precision highp float; attribute vec2 c,D; attribute vec4 A0,A1,A2; uniform mat4 VP; uniform vec2 RES; uniform float PX,WM; varying vec4 vc,vs; varying float vf,vg;
void main(){ vec3 d=A1.xyz; float t=c.x,h=A0.w; vec3 P=A0.xyz+d*h*(2.*t-1.),dw=d*2.*h; vec4 q=VP*vec4(P,1.),dq=VP*vec4(dw,0.); vec2 s=(dq.xy*q.w-q.xy*dq.w)*RES; float l=length(s); s=l>1e-6?s/l:vec2(0.,1.); s*=sign(q.w);
  float w=max(q.w,.05),wd=D.y*WM,px=wd*PX/w,amp=D.x*sin(3.14159*t)*PX/w,vis=max(px,.95); vs=vec4(t*2.-1.,c.y,amp/vis,px/vis*vis/(vis+amp)); float hw=vis*.5+amp+.5; q.xy+=vec2(-s.y,s.x)*c.y*hw/RES*2.*q.w; vc=vec4(A2.rgb,A1.w); vg=A2.w; vf=smoothstep(.016,.034,wd); gl_Position=q; }`;
const FS = `precision highp float; varying vec4 vc,vs; varying float vf,vg; uniform float FADE;
float pf(float v,float u){ return v>=0.?exp(-v*u*u):v>-20.?exp(v*(u*.5+.5)):exp((v+20.)*(.5-u*.5)); }
void main(){ float u=vs.x,a=abs(vs.y); float e=mix(1.-smoothstep(.35,1.,a),exp(-a*a*3.6)*(1.-smoothstep(.8,1.,a)),vf),k=smoothstep(.0,.8,vs.z),f=.42/(sqrt(max(0.,1.-a*a*.985))+.16)*(1.-smoothstep(.92,1.,a)); float body=mix(e,f,k)*vs.w;
  if(vc.a<0.){ gl_FragColor=vec4(0.,0.,0.,min(1.,-vc.a)*(1.-smoothstep(.55,1.,a))*smoothstep(1.,.72,abs(u))*FADE); return; }
  vec3 o=vc.rgb*(1.-exp(-vc.a*pf(vg,u)))*body; gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)))*FADE; }`;
