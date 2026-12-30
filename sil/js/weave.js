// 직물 엔진: 팽팽한 곧은 실 N가닥. 실마다 '지금 모양'과 '다음 모양'의 자리(가운데, 방향, 길이)를 알고,
// 저마다의 용수철로 둘 사이를 옮겨 가요. 방향을 돌려 가며 옮기니 가는 동안에도 실은 늘 곧고 팽팽해요.
// 뜯긴 실은 진짜 줄처럼 눈에 안 보이게 빨리 떨려서, 배가 부른 빛의 띠로 보여요.
import { cl, mix, program, set, buf, up, at } from './gl.js';
export const F = 12; // 모양 하나에서 실 한 가닥이 갖는 수: 가운데 xyz, 반길이 / 방향 xyz, 밝기 / 색 rgb, 빛 모임
const SEG = 13;
export class Weave {
  constructor(gl, N, extra = 110) {
    this.gl = gl; this.N = N; this.X = extra; this.ia = gl.getExtension('ANGLE_instanced_arrays'); if (!this.ia) throw new Error('instancing');
    this.P = program(gl, VS, FS, ['c', 'D', 'A0', 'A1', 'A2', 'B0', 'B1', 'B2']); const c = []; for (let j = 0; j < SEG; j++) c.push(j / (SEG - 1), -1, j / (SEG - 1), 1); this.cb = buf(gl, new Float32Array(c));
    this.A = new Float32Array(N * F); this.B = new Float32Array(N * F); this.ab = buf(gl, this.A, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.bb = buf(gl, this.B, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
    this.D = new Float32Array(N * 4); this.db = buf(gl, this.D, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.v = new Float32Array(N); this.dl = new Float32Array(N); this.sp = .8; this.w = new Float32Array(N); for (let i = 0; i < N; i++) this.w[i] = 8.5 + 4.5 * ((i * .7548777) % 1);
    // 손에 잡히는 고삐 몇 가닥은 매 장 자리를 다시 적어요
    this.L = new Float32Array(extra * F); this.lb = buf(gl, this.L, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.LD = new Float32Array(extra * 4); this.ldb = buf(gl, this.LD, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.ln = 0; this.rest = 1; this.swirl = [0, 0, 0, 0];
  }
  // 두 모양을 물려요. dl: 실마다 출발이 늦는 정도 0~1, sp: 늦고 빠름이 벌어지는 폭
  pair(a, b, dl, sp = .8, swirl = [0, 0, 0, 0], keep = false) {
    const { gl, N, A, B, D, v } = this; A.set(a); B.set(b); for (let i = 0; i < N; i++) { const o = i * F; if (A[o + 4] * B[o + 4] + A[o + 5] * B[o + 5] + A[o + 6] * B[o + 6] < 0) { for (let c = 4; c < 7; c++) B[o + c] = -B[o + c]; if (B[o + 11] < 0) B[o + 11] -= 20; } D[i * 4 + 2] = a.w ? a.w[i] : 0; D[i * 4 + 3] = b.w ? b.w[i] : 0; D[i * 4] = 0; v[i] = 0; if (!keep) D[i * 4 + 1] = 0; }
    this.dl.set(dl); this.sp = sp; this.swirl = swirl; up(gl, this.ab, A); up(gl, this.bb, B); this.rest = 1;
  }
  free() { const { gl } = this; for (const b of [this.cb, this.ab, this.bb, this.db, this.lb, this.ldb]) gl.deleteBuffer(b); gl.deleteProgram(this.P.p); }
  // p까지 당겨졌을 때 한 걸음. 뻣뻣한 줄이라 조금 지나쳤다가 제자리로 와요
  step(p, dt, calm) {
    const { N, D, v, dl, w, sp } = this; let mv = 0; const n = Math.max(1, Math.ceil(dt / .017)), h = dt / n, z = calm ? 2 : 1.35, fade = Math.exp(-dt * 2.1);
    for (let i = 0; i < N; i++) { const o = i * 4; let u = cl(p * (1 + sp) - dl[i] * sp); u = u * u * (3 - 2 * u); let x = D[o], y = v[i]; const k = w[i]; for (let s = 0; s < n; s++) { y += ((u - x) * k * k - y * z * k) * h; x += y * h; } D[o] = x; v[i] = y; const m = Math.abs(u - x) + Math.abs(y) * .05; if (m > mv) mv = m; D[o + 1] *= fade; if (!calm) { const q = Math.min(.035, Math.abs(y) * .006); if (D[o + 1] < q) D[o + 1] += (q - D[o + 1]) * .3; } }
    this.rest = mv; return mv;
  }
  // 실 i의 두 끝
  ends(i, P, Q) { const o = i * F, { A, B } = this, x = this.D[i * 4]; let a = mix(A[o + 4], B[o + 4], x), b = mix(A[o + 5], B[o + 5], x), c = mix(A[o + 6], B[o + 6], x); const l = Math.hypot(a, b, c) || 1, h = mix(A[o + 3], B[o + 3], x) / l; a *= h; b *= h; c *= h; let X = mix(A[o], B[o], x), Y = mix(A[o + 1], B[o + 1], x), Z = mix(A[o + 2], B[o + 2], x); const S = this.swirl; if (S[3]) { const r = S[3] * Math.sin(Math.PI * cl(x)), co = Math.cos(r), si = Math.sin(r), u = X - S[0], w = Z - S[2]; X = S[0] + u * co + w * si; Z = S[2] - u * si + w * co; const a2 = a * co + c * si; c = -a * si + c * co; a = a2; } P[0] = X - a; P[1] = Y - b; P[2] = Z - c; Q[0] = X + a; Q[1] = Y + b; Q[2] = Z + c; }
  lit(i) { return mix(this.A[i * F + 7], this.B[i * F + 7], cl(this.D[i * 4])); }
  pluck(i, a) { const o = i * 4 + 1; this.D[o] = Math.min(.4, Math.max(this.D[o], a)); }
  // 고삐: P에서 Q로
  lead(k, P, Q, b, col, g, vib) { const o = k * F, { L } = this, x = Q[0] - P[0], y = Q[1] - P[1], z = Q[2] - P[2], l = Math.hypot(x, y, z) || 1e-4; L[o] = (P[0] + Q[0]) / 2; L[o + 1] = (P[1] + Q[1]) / 2; L[o + 2] = (P[2] + Q[2]) / 2; L[o + 3] = l / 2; L[o + 4] = x / l; L[o + 5] = y / l; L[o + 6] = z / l; L[o + 7] = b; L[o + 8] = col[0]; L[o + 9] = col[1]; L[o + 10] = col[2]; L[o + 11] = g; this.LD[k * 4 + 1] = vib; }
  bind(ab, bb, db) { const { gl, ia } = this; for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i); at(gl, 0, this.cb, 2); ia.vertexAttribDivisorANGLE(0, 0); at(gl, 1, db, 4); ia.vertexAttribDivisorANGLE(1, 1); for (let k = 0; k < 3; k++) { at(gl, 2 + k, ab, 4, F * 4, k * 16); ia.vertexAttribDivisorANGLE(2 + k, 1); at(gl, 5 + k, bb, 4, F * 4, k * 16); ia.vertexAttribDivisorANGLE(5 + k, 1); } }
  draw(u) {
    const { gl, ia } = this; gl.useProgram(this.P.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); set(gl, this.P, { SW: this.swirl, ...u }); if (u.FADE > .003) { up(gl, this.db, this.D); this.bind(this.ab, this.bb, this.db); ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, SEG * 2, this.N); }
    if (this.ln) { up(gl, this.lb, this.L); up(gl, this.ldb, this.LD); set(gl, this.P, { SW: [0, 0, 0, 0], PA: 0, PB: 0, DM: 0, KW: [0, 0], WD: [.0112, .0112], GV: [0, 0, 0], FADE: u.HAND, T0: .5 }); this.bind(this.lb, this.lb, this.ldb); ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, SEG * 2, this.ln); }
    for (let i = 0; i < 8; i++) { ia.vertexAttribDivisorANGLE(i, 0); gl.disableVertexAttribArray(i); }
  }
}
const VS = `precision highp float; attribute vec2 c; attribute vec4 D,A0,A1,A2,B0,B1,B2; uniform mat4 VP; uniform vec2 RES; uniform float PX,T0; uniform vec2 WD; uniform vec3 GV; uniform vec4 SW; varying vec4 vc; varying vec3 vq; varying vec4 vs; varying float vf,vd; varying vec3 vx; varying vec4 vn; uniform vec2 KW,KK; uniform float DM;
// 고르지 않은 진주의 반지름. scenes/pearl.js의 lump와 같은 식
float lump(vec3 d,float k){ return 1.72*(1.+k*(-.10+.24*exp((dot(d,vec3(.64,.70,.32))-1.)*4.2)+.34*exp((dot(d,vec3(-.36,-.90,.25))-1.)*4.6)-.26*exp((dot(d,vec3(.84,-.22,.50))-1.)*5.)-.14*exp((dot(d,vec3(-.90,.16,.40))-1.)*6.))); }
void main(){ float x=D.x, xc=clamp(x,0.,1.); vec3 m=mix(A0.xyz,B0.xyz,x), d=normalize(mix(A1.xyz,B1.xyz,x)+vec3(1e-6)); float h=max(0.,mix(A0.w,B0.w,x));
  if(SW.w!=0.){ float r=SW.w*sin(3.14159*xc),co=cos(r),si=sin(r); m.xz-=SW.xz; m.xz=vec2(m.x*co+m.z*si,-m.x*si+m.z*co)+SW.xz; d.xz=vec2(d.x*co+d.z*si,-d.x*si+d.z*co); }
  float t=c.x<.5?c.x*2.*T0:T0+(c.x-.5)*2.*(1.-T0); vec3 P=m+d*h*(2.*t-1.), dw=d*2.*h; float g=1.-xc; float tri=t<T0?t/T0:(1.-t)/(1.-T0); P+=GV*tri*g; dw+=GV*g*(c.x<.5?1./T0:c.x>.5?-1./(1.-T0):0.);
  vn=vec4(0.); float kw=mix(KW.x*step(A0.w,2.),KW.y*step(B0.w,2.),smoothstep(.0,1.,xc));
  // 빛이 하나도 없는 실은 그리지 않아요. 첫 실에서는 2800가닥 가운데 10가닥만 남아요
  if(mix(A1.w,B1.w,xc)<=0.&&kw<=.001){ gl_Position=vec4(2.,2.,2.,1.); return; }
  if(kw>.001){ float k=mix(KK.x,KK.y,xc); vec3 r=P-vec3(0.,.05,0.); float rr=length(r); vec3 n=r/max(rr,1e-4), t1=normalize(cross(n,vec3(.31,.95,.1))), t2=cross(n,t1); float R=lump(n,k), e=.03; vec3 g1=t1*(lump(normalize(n+t1*e),k)-R)/e+t2*(lump(normalize(n+t2*e),k)-R)/e; vn=vec4(normalize(n*R-g1), kw*exp(-abs(rr-R)*9.)); P-=n*(rr-R)*kw*.92*smoothstep(1.4,.3,rr-R); } 
  vec4 q=VP*vec4(P,1.), dq=VP*vec4(dw,0.); vec2 s=(dq.xy*q.w-q.xy*dq.w)*RES; float l=length(s); s=l>1e-6?s/l:vec2(0.,1.); s*=sign(q.w);
  float w=max(q.w,.05), wd=mix(D.z>0.?D.z:A0.w>2.?.0112:WD.x,D.w>0.?D.w:B0.w>2.?.0112:WD.y,xc), px=wd*PX/w, amp=D.y*sin(3.14159*t)*PX/w; float vis=max(px,.95); vs=vec4(t*2.-1.,c.y,amp/vis,px/vis*vis/(vis+amp)); float hw=vis*.5+amp+.5; q.xy+=vec2(-s.y,s.x)*c.y*hw/RES*2.*q.w; vq=P; vc=vec4(mix(A2.rgb,B2.rgb,xc),mix(A1.w,B1.w,xc)); vx=vec3(A2.w,B2.w,xc); vd=1.-DM*pow(sin(3.14159*xc),.6); vf=smoothstep(.016,.034,wd); gl_Position=q; }`;
const FS = `precision highp float; varying vec4 vc,vs; varying vec3 vq; varying float vf,vd; varying vec3 vx; varying vec4 vn; uniform vec3 EY; uniform float PA,PB,FADE,MX,PG; uniform sampler2D TX; uniform vec4 PR;
// 실을 따라 빛이 모이는 꼴. +: 가운데, -: 첫 끝, -20 아래: 뒤 끝
float pf(float v,float u){ return v>=0.?exp(-v*u*u):v>-20.?exp(v*(u*.5+.5)):exp((v+20.)*(.5-u*.5)); }
void main(){ float u=vs.x,a=abs(vs.y); float e=mix(1.-smoothstep(.35,1.,a),exp(-a*a*3.6)*(1.-smoothstep(.8,1.,a)),vf), k=smoothstep(.0,.8,vs.z), f=.42/(sqrt(max(0.,1.-a*a*.985))+.16)*(1.-smoothstep(.92,1.,a)); float body=mix(e,f,k)*vs.w;
  float g=mix(pf(vx.x,u),pf(vx.y,u),vx.z); float I=vc.a*g*mix(vd,1.,min(1.,vn.w)); vec3 c=vc.rgb*(1.-exp(-I)); float pw=mix(PA,PB,MX);
  if(pw>0.){ vec2 q=(vq.xy-PR.xy)/PR.zw+.5; float in1=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.); vec3 p=texture2D(TX,vec2(q.x,1.-q.y)).rgb; p=p*p*(1.6+.0*p); c=mix(c,mix(c*.10,p*PG*min(1.,I*1.7),in1),pw); }
  vec3 o=c*body; float al=max(o.r,max(o.g,o.b));
  // 진주: 실이 스치는 자리마다 진주층의 빛이 맺혀요. 겹칠수록 고른 살결이 돼요
  if(vn.w>.002){ vec3 n=normalize(vn.xyz),V=normalize(EY-vq),L=vec3(-.550,.600,.580),H=normalize(L+V); float nv=dot(n,V),nl=dot(n,L),nh=max(0.,dot(n,H)); float d=smoothstep(-.42,1.,nl); d=pow(d,1.7); float rim=pow(1.-max(nv,0.),2.6),bk=max(0.,dot(n,normalize(vec3(.75,-.55,.25))));
    vec3 ir=.5+.5*cos(6.283*(nv*1.15+n.y*.22+vec3(0.,.30,.62))); vec3 b=mix(vec3(1.,.91,.80),vec3(.88,.76,.74)+.22*ir,.45); vec3 s=b*(.050+1.25*d)*vc.w*(1.12-.42*a*a)+b*vec3(.55,.62,.85)*bk*rim*.55+vec3(1.,.97,.92)*(pow(nh,90.)*1.6+pow(nh,8.)*.22*d); s=1.-exp(-s*1.5); float cov=smoothstep(-.02,.16,nv)*mix(1.-smoothstep(.55,1.,a),1.,0.)*(.58+.32*(1.-a))*vn.w; o=mix(o,s*cov,vn.w); al=mix(al,cov,vn.w); }
  gl_FragColor=vec4(o,al)*FADE; }`;
