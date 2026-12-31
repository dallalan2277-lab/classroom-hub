// 마지막 직조의 무대: 보는 눈(Eye), 판화 껍질의 자리(ART, frameOf), 3D로 그리기(Stage).
// 천은 실 한 가닥이 언제나 직선 하나이고, 어느 실이 위로 지나가는지는 무늬표(NW×NR)를 보고 화소마다 정해요. 그래서 실 수백 가닥만으로 비단이 돼요.
// 뒤에서 앞으로 차례대로 그려서 깊이 칸은 쓰지 않아요: 어둠 → 두 기둥과 뒤의 옅은 실 → 판화 → 천 → 앞쪽의 실 → 매듭의 빛
import { NOISE, at, buf, ez, full, mix, off, program, set, spot, view } from '../gl.js'; import { AMB, IVORY, MAX, NR, NW, RB, SZ } from './weaving-fabric.js';
export class Eye {
  constructor() { this.E = null; this.C = null; }
  look(w, h) { const { E } = this, asp = w / h, T = Math.tan(.37) * 2, d = Math.max(E.ht / T, E.wd / T / asp), c = Math.cos(E.e); return this.C = view([E.at[0], E.at[1] + d * Math.sin(E.e), E.at[2] + d * c], E.at, .74, asp, h, { shift: E.sh }); }
  spot(P) { return spot(this.C, P); }
  // 화면 위의 자리(0~1)를 눈에서 d만큼 떨어진 곳으로
  at(u, v, d) { const c = this.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f; return [0, 1, 2].map((i) => c.eye[i] + d * (c.x[i] * a + c.y[i] * b - c.z[i])); }
}

// ---- 판화: 씨실의 반대쪽 끝에 매달린 옛 판화 한 조각. 한 번에 하나만 나오고 실의 빛을 받아요. 그림은 a/weaving/era.webp(test/s11_cut.py가 앞 장면들의 판화에서 오려요)
export const ART = { ropes: [4, 4, 430, 433], dance: [444, 4, 420, 427], wind: [4, 450, 500, 406], crossing: [514, 450, 500, 257], alone: [514, 720, 500, 275] }; // [x, y, 너비, 높이], 1024짜리 한 장에서
let sheet = null, tries = 0; export const art = { im: null, ready: null, lost: false }; // 못 받으면 세 번 더 받아 보고, 그래도 안 되면 글과 실만으로 이어 가요
export function load() { if (sheet) return; sheet = new Image(); sheet.onload = () => { art.im = sheet; art.lost = false; if (art.ready) art.ready(); }; sheet.onerror = () => { sheet = null; if (tries++ < 3) setTimeout(load, 900 * tries); else art.lost = true; }; sheet.src = 'a/weaving/era.webp' + (tries ? '?r=' + tries : ''); }
// p: { id, c 가운데, w 너비의 반, ry 옆으로 돈 각, rz 기운 각, a 밝기 }
export function frameOf(p) { const r = ART[p.id], h = p.w * r[3] / r[2], a = Math.cos(p.ry), b = Math.sin(p.ry), c = Math.cos(p.rz), s = Math.sin(p.rz); return { X: [a * c * p.w, s * p.w, -b * c * p.w], Y: [-a * s * h, c * h, b * s * h], h, r }; }

// ---- 그리기. 엔진의 화면(world)이 바뀌면 새로 만들고, 다 쓰면 치워요. lite: 0 보통, 1 가볍게, 2 가장 가볍게
const BACK = [220, 120, 64], FRONT = 64, QUAD = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
export class Stage {
  constructor(world) {
    const gl = this.gl = world.gl; this.world = world; const nb = BACK[world.N > 2000 ? 0 : world.N > 1200 ? 1 : 2]; this.back = new Loom(gl, nb); this.front = new Loom(gl, FRONT); this.cloth = new Cloth(gl); this.bg = full(gl, BG);
    this.kp = program(gl, KV, KF, ['q']); this.kb = buf(gl, QUAD); this.pp = program(gl, PV, PF, ['q']); const v = [], ix = []; for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) v.push(i / NX, j / NY); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, c = a + NX + 1; ix.push(a, c, a + 1, a + 1, c, c + 1); } this.pn = ix.length; this.pv = buf(gl, new Float32Array(v)); this.pi = buf(gl, new Uint16Array(ix), gl.ELEMENT_ARRAY_BUFFER); this.tex = null;
  }
  // 장치가 끊겼다 돌아온 뒤라면 옛것은 이미 없어요
  free() { const { gl } = this; if (!gl.isProgram(this.kp.p)) return; for (const x of [this.back, this.front, this.cloth, this.bg]) x.free(); for (const p of [this.kp.p, this.pp.p]) gl.deleteProgram(p); for (const b of [this.kb, this.pv, this.pi]) gl.deleteBuffer(b); if (this.tex) gl.deleteTexture(this.tex); }
  // 베틀의 두 기둥: 위아래 두 고리를 비스듬히 이은 곧은 실이라 허리가 잘록해요(프롤로그의 성당 기둥과 같은 법). 나머지는 뒤에 엇갈려 선 옅은 실
  wall(F) {
    const n = this.back.N, { o } = F, un = ez(Math.min(1, o.un * 1.4)), { hw, y0, y2 } = F.S, W = Math.sqrt(220 / n), nc = Math.floor(n * .36), B = un * (1 - .85 * o.back) * mix(.45, 1, Math.min(1, o.amb * 1.4)), tw = 2.05 + .25 * o.shed * (1 - ez(o.tight));
    for (let i = 0; i < n; i++) {
      const h = (i * .618034) % 1, m = i % 2 ? 1 : -1; if (i < nc * 2) { const t = Math.PI * 2 * (i >> 1) / nc, x = m * (hw + .74), r = .40; this.back.put(i, [x + r * Math.cos(t), y0 - .75, -.5 + r * Math.sin(t)], [x + r * Math.cos(t + tw * m), y2 + .30, -.5 + r * Math.sin(t + tw * m)], (.30 + .34 * h) * (.55 + .45 * Math.cos(t - .9)) * B, IVORY, -.4, 0, .034 * W); continue; }
      const f = (i - nc * 2) / (n - nc * 2) * 2 - 1; this.back.put(i, [f * 13, -7.5, -8 - 2 * m], [f * 9 + m * 4.5, 10, -9 + 3 * m], (.05 + .06 * h) * B, AMB, 0, 0, .07 * W);
    }
  }
  print(C, LP, p) {
    const { gl } = this; if (!art.im || p.a < .01) return; if (!this.tex) { gl.activeTexture(gl.TEXTURE0); this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art.im); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); }
    const { X, Y, r } = frameOf(p); gl.useProgram(this.pp.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); set(gl, this.pp, { VP: C.VP, T: 0, R: r.map((v) => v / 1024), C: p.c, X, Y, B: [p.w * .07, p.w * .018], LP, EYE: C.eye, A: p.a }); off(gl); at(gl, 0, this.pv, 2); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.pi); gl.drawElements(gl.TRIANGLES, this.pn, gl.UNSIGNED_SHORT, 0);
  }
  // V: { eye, ties 앞쪽의 실, prints, knots [화면의 자리 0~1 두 수, 반지름(화면의 점), 밝기, 색], LP 빛의 자리, bg { C, O }, fade, q }
  draw(w, h, F, V) {
    const { gl } = this, { C } = V.eye, U = { VP: C.VP, RES: [w, h], PX: C.px, FADE: V.fade }; gl.bindFramebuffer(gl.FRAMEBUFFER, this.world.out || null); gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); this.bg({ ASP: w / h, ...V.bg });
    if (F.o.amb > .01 && F.o.un > .001) { this.wall(F); this.back.draw(U); } for (const p of V.prints) this.print(C, V.LP, { ...p, a: p.a * V.fade }); this.cloth.draw({ ...U, ROWS: F.rows, EYE: C.eye, LP: V.LP, HL: F.hl }, F);
    const n = Math.min(FRONT, V.ties.length); for (let i = 0; i < n; i++) { const t = V.ties[i]; this.front.put(i, t[0], t[1], t[3], t[2], 0, t[5] || 0, t[4]); } this.front.draw(U, n);
    if (V.knots.length) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(this.kp.p); off(gl); at(gl, 0, this.kb, 2); for (const k of V.knots) { set(gl, this.kp, { K: [k[0], 1 - k[1], k[2] * V.q / h, k[3] * V.fade], C: k[4], ASP: w / h }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } } off(gl);
  }
}

// ---- 천과 날실
class Cloth {
  constructor(gl) {
    this.gl = gl; this.ia = gl.getExtension('ANGLE_instanced_arrays'); this.P = program(gl, CV, CF, ['c', 'A0', 'A1', 'A2', 'A3']); const c = []; for (let j = 0; j < 9; j++) c.push(j / 8, -1, j / 8, 1); this.cb = buf(gl, new Float32Array(c)); this.ob = buf(gl, new Float32Array(MAX * SZ), gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
    this.T = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.T); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); this.up = -1;
  }
  free() { const { gl } = this; for (const b of [this.cb, this.ob]) gl.deleteBuffer(b); gl.deleteTexture(this.T); gl.deleteProgram(this.P.p); }
  // F.map: 날실이 위면 255, 씨실이 위면 0
  draw(u, F) {
    const { gl, ia } = this; gl.useProgram(this.P.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.T); if (this.up !== F.ver) { gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, NW, NR, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, F.map); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); this.up = F.ver; }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.ob); gl.bufferSubData(gl.ARRAY_BUFFER, 0, F.O); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); set(gl, this.P, { ...u, T: 0 }); off(gl); at(gl, 0, this.cb, 2); ia.vertexAttribDivisorANGLE(0, 0); for (let k = 0; k < 4; k++) { at(gl, 1 + k, this.ob, 4, SZ * 4, k * 16); ia.vertexAttribDivisorANGLE(1 + k, 1); } ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 18, F.n); off(gl);
  }
}
// ---- 매 장 자리를 다시 적는 실. 그리는 법은 엔진(js/weave.js)과 같아요
class Loom {
  constructor(gl, N) { this.gl = gl; this.N = N; this.ia = gl.getExtension('ANGLE_instanced_arrays'); this.P = program(gl, LV, LF, ['c', 'D', 'A0', 'A1', 'A2']); const c = []; for (let j = 0; j < 13; j++) c.push(j / 12, -1, j / 12, 1); this.cb = buf(gl, new Float32Array(c)); this.O = new Float32Array(N * 14); this.ob = buf(gl, this.O, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); }
  free() { const { gl } = this; gl.deleteBuffer(this.cb); gl.deleteBuffer(this.ob); gl.deleteProgram(this.P.p); }
  put(i, P, Q, b, c, g, amp, w) { const { O } = this, o = i * 14, x = (Q[0] - P[0]) / 2, y = (Q[1] - P[1]) / 2, z = (Q[2] - P[2]) / 2, h = Math.hypot(x, y, z) || 1e-4; O[o] = P[0] + x; O[o + 1] = P[1] + y; O[o + 2] = P[2] + z; O[o + 3] = h; O[o + 4] = x / h; O[o + 5] = y / h; O[o + 6] = z / h; O[o + 7] = b; O[o + 8] = c[0]; O[o + 9] = c[1]; O[o + 10] = c[2]; O[o + 11] = g; O[o + 12] = amp; O[o + 13] = w; } // 가운데와 반길이 / 방향과 밝기 / 색과 빛 모임 / 떨림과 너비
  draw(u, n = this.N) {
    if (!n) return; const { gl, ia } = this; gl.useProgram(this.P.p); gl.bindBuffer(gl.ARRAY_BUFFER, this.ob); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.O.subarray(0, n * 14)); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); set(gl, this.P, u); off(gl);
    at(gl, 0, this.cb, 2); ia.vertexAttribDivisorANGLE(0, 0); at(gl, 1, this.ob, 2, 56, 48); for (let k = 0; k < 3; k++) at(gl, 2 + k, this.ob, 4, 56, k * 16); for (let k = 1; k < 5; k++) ia.vertexAttribDivisorANGLE(k, 1); ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 26, n); off(gl);
  }
}

// ---- 셰이더
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C; uniform vec2 O; ${NOISE} void main(){ vec2 p=(u-O)*vec2(ASP,1.); float g=exp(-dot(p,p)*2.6); vec3 c=vec3(.0032,.0030,.0036)+C*g*(.75+.5*fb(u*vec2(ASP,1.)*2.5)); gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`; // 엔진의 바탕(js/world.js)과 같아요
const KV = `precision highp float; attribute vec2 q; uniform vec4 K; uniform float ASP; varying vec2 u; void main(){ u=q; gl_Position=vec4(K.xy*2.-1.+q*vec2(K.z/ASP,K.z)*2.,0.,1.); }`;
const KF = `precision highp float; varying vec2 u; uniform vec4 K; uniform vec3 C; void main(){ float r=length(u); float g=pow(max(0.,1.-r),3.)*.55+smoothstep(.13,.09,r)*1.; gl_FragColor=vec4(C*g*K.w,1.); }`;
const NX = 10, NY = 8; // 판화 종이를 조금 휘게 하려고 나눈 칸
const PV = `precision highp float; attribute vec2 q; uniform mat4 VP; uniform vec4 R; uniform vec3 C,X,Y; uniform vec2 B; varying vec2 vt; varying vec3 vp,vn; void main(){ vec2 a=q*2.-1.; vec3 Z=normalize(cross(X,Y)); float bend=B.x*(a.x*a.x-.4)+B.y*sin(a.y*2.4+a.x*1.3); vp=C+X*a.x+Y*a.y+Z*bend; vn=normalize(Z-normalize(X)*B.x*2.*a.x/max(.2,length(X))); vt=R.xy+vec2(q.x,1.-q.y)*R.zw; gl_Position=VP*vec4(vp,1.); }`;
const PF = `precision highp float; varying vec2 vt; varying vec3 vp,vn; uniform sampler2D T; uniform vec3 LP,EYE; uniform float A; ${NOISE} void main(){ vec4 q=texture2D(T,vt,-.4); float a=smoothstep(.2,.8,q.a); if(a<.02) discard; vec3 n=normalize(vn); if(dot(n,EYE-vp)<0.) n=-n; vec3 ink=q.rgb/max(q.a,.05), d=LP-vp; float r=dot(d,d),c=max(0.,dot(n,d)/sqrt(r+.001)); vec3 l=vec3(1.,.77,.52)*(.13+.26*max(0.,dot(n,vec3(-.43,.53,.73)))+1.5*c/(1.+r*.22)); vec3 o=film(ink*l*.82)*A; gl_FragColor=vec4(o,1.)*a*smoothstep(0.,.25,A); }`;
// 천. 한 가닥: P xyz, u0 / Q xyz, u1 / 색 rgb, 밝기 / 종류+짜인 정도, 차례, 너비, 떨림. HL: 칠판에서 지금 울리는 자리의 빛
const CV = `precision highp float; attribute vec2 c; attribute vec4 A0,A1,A2,A3; uniform mat4 VP; uniform vec2 RES; uniform float PX; varying vec3 vw,vt; varying vec4 vc,vk; varying vec4 vu;
void main(){ vec3 P=mix(A0.xyz,A1.xyz,c.x),d=A1.xyz-A0.xyz; vec4 q=VP*vec4(P,1.),dq=VP*vec4(d,0.); vec2 s=(dq.xy*q.w-q.xy*dq.w)*RES; float l=length(s); s=l>1e-6?s/l:vec2(0.,1.);
  float w=max(q.w,.05),px=A3.z*PX/w,vis=max(px,1.1),amp=A3.w*sin(3.14159*c.x)*PX/w,hw=vis*.5+amp+.5; q.xy+=vec2(-s.y,s.x)*c.y*hw/RES*2.*q.w; vw=P; vt=normalize(d+vec3(0.,1e-5,0.)); vc=vec4(A2.rgb,A2.a*min(1.,px/vis)); float kd=floor(A3.x+.001); vk=vec4(kd,A3.y,vis,amp); vu=vec4(mix(A0.w,A1.w,c.x),c.y*hw/(vis*.5),c.x,(A3.x-kd)/.98); gl_Position=q; }`;
const CF = `precision highp float; varying vec3 vw,vt; varying vec4 vc,vk; varying vec4 vu; uniform sampler2D T; uniform float ROWS,FADE; uniform vec3 EYE,LP; uniform vec4 HL[8];
float cell(float i,float k){ return (i<0.||k<0.||i>=${NW}.||k>=ROWS)?-1.:texture2D(T,vec2((i+.5)/${NW}.,(k+.5)/${NR}.)).r; }
float over(float k){ float v=vk.x<.5?cell(vk.y,k):cell(k,vk.y); if(v<0.) return 1.; return vk.x<.5?v:1.-v; }
void main(){ float K=clamp(vu.w,0.,1.),n=vk.x<.5?ROWS:${NW}.,y=vu.x*n,k=floor(y),f=y-k-.5; float a=over(k),b=over(k+(f<0.?-1.:1.)),h=mix(1.,mix(a,(a+b)*.5,smoothstep(.10,.5,abs(f))),K);
  float x=abs(vu.y),am=vk.w/max(vk.z,1.); float thin=exp(-x*x*2.6),silk=mix(.82,1.-.46*x*x,smoothstep(2.2,4.2,vk.z))*(1.-.16*smoothstep(5.,9.,vk.z)*(.5+.5*cos(vu.y*9.6+1.2))); float e=mix(mix(thin,silk,K)*(1.-smoothstep(.86,1.,x)),(1.-smoothstep(.6,1.,x/(1.+2.*am)))/(1.+1.4*am),smoothstep(.02,.8,am));
  vec3 l=normalize(LP-vw),v=normalize(EYE-vw),H=normalize(l+v),t=normalize(vt); if(vk.x<.5) t=normalize(t+vec3(0.,0.,K*(.42*sin(vk.y*.145+1.1)*(vu.x*1.7-.55)+.16*sin(vk.y*.33-.6)))); else t=normalize(t+vec3(0.,0.,K*.20*sin(vu.x*9.+vk.y*.03))); float tl=dot(t,l),th=dot(t,H),dif=sqrt(max(0.,1.-tl*tl)),sn=sqrt(max(0.,1.-th*th)),d2=dot(LP-vw,LP-vw),fall=1./(1.+d2*.05); float sp=pow(sn,26.)*.55+pow(sn,120.)*.65;
  float g=0.; if(vk.x>.5){ int r=int(floor(vk.y/${RB}.)); for(int q=0;q<8;q++){ if(q==r){ float d=vu.x*8.-HL[q].x-.5; g=HL[q].y*exp(-d*d*2.2)+HL[q].z; } } }
  float lift=h<.5?.07*K+h*h*2.:.42+.58*h*h; float b0=vc.a*(mix(1.,(vk.x<.5?.30:.62)+.26*dif+sp*2.2*fall+.20*exp(-d2*.16),K)+g*3.2)*lift; vec3 o=mix(vc.rgb,vk.x<.5?vc.rgb*vc.rgb*1.05:vc.rgb,K*.75)*(1.-exp(-b0*1.45)); o+=vec3(1.,.94,.82)*pow(sn,70.)*.30*fall*vc.a*K*lift*step(.5,h); o*=e;
  gl_FragColor=vec4(o,clamp(max(o.r,max(o.g,o.b))*mix(.55,1.,K)+K*e*.6*step(.5,h)*min(1.,vc.a*2.),0.,1.))*FADE; }`;
const LV = `precision highp float; attribute vec2 c,D; attribute vec4 A0,A1,A2; uniform mat4 VP; uniform vec2 RES; uniform float PX; varying vec4 vc,vs; varying float vf,vg;
void main(){ vec3 d=A1.xyz; float t=c.x,h=A0.w; vec3 P=A0.xyz+d*h*(2.*t-1.),dw=d*2.*h; vec4 q=VP*vec4(P,1.),dq=VP*vec4(dw,0.); vec2 s=(dq.xy*q.w-q.xy*dq.w)*RES; float l=length(s); s=l>1e-6?s/l:vec2(0.,1.); s*=sign(q.w);
  float w=max(q.w,.05),px=D.y*PX/w,amp=D.x*sin(3.14159*t)*PX/w,vis=max(px,.95); vs=vec4(t*2.-1.,c.y,amp/vis,px/vis*vis/(vis+amp)); float hw=vis*.5+amp+.5; q.xy+=vec2(-s.y,s.x)*c.y*hw/RES*2.*q.w; vc=vec4(A2.rgb,A1.w); vg=A2.w; vf=smoothstep(.016,.034,D.y); gl_Position=q; }`;
const LF = `precision highp float; varying vec4 vc,vs; varying float vf,vg; uniform float FADE;
float pf(float v,float u){ return v>=0.?exp(-v*u*u):v>-20.?exp(v*(u*.5+.5)):exp((v+20.)*(.5-u*.5)); }
void main(){ float u=vs.x,a=abs(vs.y); float e=mix(1.-smoothstep(.35,1.,a),exp(-a*a*3.6)*(1.-smoothstep(.8,1.,a)),vf),k=smoothstep(.0,.8,vs.z),f=.42/(sqrt(max(0.,1.-a*a*.985))+.16)*(1.-smoothstep(.92,1.,a)); float body=mix(e,f,k)*vs.w; vec3 o=vc.rgb*(1.-exp(-vc.a*pf(vg,u)))*body; gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)))*FADE; }`;
