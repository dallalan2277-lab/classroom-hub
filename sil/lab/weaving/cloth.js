// 천: 곧은 날실과 곧은 씨실. 실 한 가닥은 언제나 직선 하나이고, 어느 실이 위로 지나가는지는 무늬표(NW×NR)를 보고 화소마다 정해요. 그래서 실 수백 가닥만으로 비단이 돼요.
import { program, set, buf, at } from './gl.js';
export const NW = 144, NR = 192, F = 16, PC = NW / 8, RB = 24, WZ = NW / 6; // 날실, 씨실, 가닥마다 적는 수, 번호 한 칸의 날실, 한 단의 씨실, 한 곡의 날실
export const MAX = NW * 2 + NR; // 날실은 아직 짜이지 않은 부분과 짜인 부분을 따로 그려요
// 한 가닥: P xyz, u0 / Q xyz, u1 / 색 rgb, 밝기 / 종류(0 날실, 1 씨실)+짜인 정도×.98, 차례, 너비, 떨림
export class Cloth {
  constructor(gl) {
    this.gl = gl; this.ia = gl.getExtension('ANGLE_instanced_arrays'); if (!this.ia) throw new Error('instancing'); this.P = program(gl, VS, FS, ['c', 'A0', 'A1', 'A2', 'A3']); const S = 9, c = []; for (let j = 0; j < S; j++) c.push(j / (S - 1), -1, j / (S - 1), 1); this.S = S; this.cb = buf(gl, new Float32Array(c)); this.O = new Float32Array(MAX * F); this.ob = buf(gl, this.O, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
    this.T = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.T); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); this.up = null;
  }
  // map: 날실이 위면 255, 씨실이 위면 0. n: 그릴 가닥 수
  draw(u, map, ver, n) {
    const { gl, ia } = this; gl.useProgram(this.P.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.T); if (this.up !== ver) { gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, NW, NR, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, map); this.up = ver; }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.ob); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.O); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); set(gl, this.P, { ...u, T: 0 }); for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i);
    at(gl, 0, this.cb, 2); ia.vertexAttribDivisorANGLE(0, 0); for (let k = 0; k < 4; k++) { at(gl, 1 + k, this.ob, 4, F * 4, k * 16); ia.vertexAttribDivisorANGLE(1 + k, 1); } ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, this.S * 2, n); for (let i = 0; i < 8; i++) { ia.vertexAttribDivisorANGLE(i, 0); gl.disableVertexAttribArray(i); }
  }
}
const VS = `precision highp float; attribute vec2 c; attribute vec4 A0,A1,A2,A3; uniform mat4 VP; uniform vec2 RES; uniform float PX; varying vec3 vw,vt; varying vec4 vc,vk; varying vec4 vu;
void main(){ vec3 P=mix(A0.xyz,A1.xyz,c.x),d=A1.xyz-A0.xyz; vec4 q=VP*vec4(P,1.),dq=VP*vec4(d,0.); vec2 s=(dq.xy*q.w-q.xy*dq.w)*RES; float l=length(s); s=l>1e-6?s/l:vec2(0.,1.);
  float w=max(q.w,.05),px=A3.z*PX/w,vis=max(px,1.1),amp=A3.w*sin(3.14159*c.x)*PX/w,hw=vis*.5+amp+.5; q.xy+=vec2(-s.y,s.x)*c.y*hw/RES*2.*q.w; vw=P; vt=normalize(d+vec3(0.,1e-5,0.)); vc=vec4(A2.rgb,A2.a*min(1.,px/vis)); float kd=floor(A3.x+.001); vk=vec4(kd,A3.y,vis,amp); vu=vec4(mix(A0.w,A1.w,c.x),c.y*hw/(vis*.5),c.x,(A3.x-kd)/.98); gl_Position=q; }`;
const FS = `precision highp float; varying vec3 vw,vt; varying vec4 vc,vk; varying vec4 vu; uniform sampler2D T; uniform float ROWS,FADE; uniform vec3 EYE,LP; uniform vec4 HL[8];
float cell(float i,float k){ return (i<0.||k<0.||i>=${NW}.||k>=ROWS)?-1.:texture2D(T,vec2((i+.5)/${NW}.,(k+.5)/${NR}.)).r; }
float over(float k){ float v=vk.x<.5?cell(vk.y,k):cell(k,vk.y); if(v<0.) return 1.; return vk.x<.5?v:1.-v; }
void main(){ float K=clamp(vu.w,0.,1.),n=vk.x<.5?ROWS:${NW}.,y=vu.x*n,k=floor(y),f=y-k-.5; float a=over(k),b=over(k+(f<0.?-1.:1.)),h=mix(1.,mix(a,(a+b)*.5,smoothstep(.10,.5,abs(f))),K);
  float x=abs(vu.y),am=vk.w/max(vk.z,1.); float thin=exp(-x*x*2.6),silk=mix(.82,1.-.46*x*x,smoothstep(2.2,4.2,vk.z))*(1.-.16*smoothstep(5.,9.,vk.z)*(.5+.5*cos(vu.y*9.6+1.2))); float e=am>.05?(1.-smoothstep(.6,1.,x/(1.+2.*am)))/(1.+1.4*am):mix(thin,silk,K)*(1.-smoothstep(.86,1.,x));
  vec3 l=normalize(LP-vw),v=normalize(EYE-vw),H=normalize(l+v),t=normalize(vt); if(vk.x<.5) t=normalize(t+vec3(0.,0.,K*(.42*sin(vk.y*.145+1.1)*(vu.x*1.7-.55)+.16*sin(vk.y*.33-.6)))); else t=normalize(t+vec3(0.,0.,K*.20*sin(vu.x*9.+vk.y*.03))); float tl=dot(t,l),th=dot(t,H),dif=sqrt(max(0.,1.-tl*tl)),sn=sqrt(max(0.,1.-th*th)),d2=dot(LP-vw,LP-vw),fall=1./(1.+d2*.05); float sp=pow(sn,26.)*.55+pow(sn,120.)*.65;
  float g=0.; if(vk.x>.5){ int r=int(floor(vk.y/${RB}.)); for(int q=0;q<8;q++){ if(q==r){ float d=vu.x*8.-HL[q].x-.5; g=HL[q].y*exp(-d*d*2.2)+HL[q].z; } } }
  float lift=h<.5?.07*K+h*h*2.:.42+.58*h*h; float b0=vc.a*(mix(1.,(vk.x<.5?.30:.62)+.26*dif+sp*2.2*fall+.20*exp(-d2*.16),K)+g*3.2)*lift; vec3 o=mix(vc.rgb,vk.x<.5?vc.rgb*vc.rgb*1.05:vc.rgb,K*.75)*(1.-exp(-b0*1.45)); o+=vec3(1.,.94,.82)*pow(sn,70.)*.30*fall*vc.a*K*lift*step(.5,h); o*=e;
  gl_FragColor=vec4(o,clamp(max(o.r,max(o.g,o.b))*mix(.55,1.,K)+K*e*.6*step(.5,h)*min(1.,vc.a*2.),0.,1.))*FADE; }`;
