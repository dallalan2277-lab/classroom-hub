// 소리의 오로라(WebGL1). 그림의 뜻은 네 활동에서 하나로 고정한다.
//  · 장막 = 지금 나는 소리. 가로줄 하나가 배음 하나(아래가 낮은 성분, 위가 높은 성분)이고,
//           k번째 줄의 주름은 k번째 배음까지 더한 파형이다. 맨 윗자락의 주름이 곧 귀에 들리는 파형이다.
//  · 가루 = 잡음(음높이가 없는 소리).
//  · 자국 = 지나온 시간. 가로가 시간일 때 장막은 크기(모양)나 높이(움직임)가 지나간 길이 된다.
//  · 가림 = 귀로만 듣는 소리. 검은 원이 빛을 가리고 테두리만 새어 나온다(어느 소리든 똑같다).
export const LINES = 40;
const SEG = 320, OCT = 5.3219, POLY_MAX = 1800;
const WEAVE = [{ periods: 5, twist: .10 }, { periods: 20, twist: .10 }, { periods: 6, twist: 0 }];   // 큰 주름, 잔주름, 정면에서 보는 파형
export const lift = i => Math.log2(i + 1) / OCT * 2 - 1;                    // 줄 번호 → 높이(-1..1)
const F = x => { const s = String(x); return s.includes('.') ? s : s + '.'; };
// 배음을 k개까지 더한 파형. 끝을 부드럽게 해서 물결 자국(깁스 현상)을 줄인다.
const partial = (pulse, k, x) => {
  let v = 0; const top = Math.min(k, 24);
  for (let n = 1; n <= top; n++) { if (pulse && n % 2 === 0) continue; const a = Math.PI * n / (top + 1); v += Math.sin(n * x) / n * (.45 + .55 * Math.sin(a) / a); }
  return v * (pulse ? 1.12 : -.62);   // 톱니는 엔진과 같은 방향(천천히 올라갔다 뚝 떨어진다)
};
const HEAD = `
precision highp float;
float hsh(float n){return fract(sin(n*127.1)*43758.5453);}
float ly(float i){return log2(i+1.)/${F(OCT)}*2.-1.;}
float pick(vec4 v,float c){return c<.5?v.x:c<1.5?v.y:c<2.5?v.z:v.w;}
uniform vec3 uK0,uK1,uK2;
vec3 tone(float y){return y<.5?mix(uK0,uK1,y*2.):mix(uK1,uK2,y*2.-1.);}
uniform vec4 uC; // 돌림, 기울임, 크기, 원근
uniform vec4 uO; // 자리 x,y / 세로÷가로 / 시간
vec4 proj(vec3 p){
 float c=cos(uC.x),d=sin(uC.x);p=vec3(p.x*c+p.z*d,p.y,-p.x*d+p.z*c);
 c=cos(uC.y);d=sin(uC.y);p=vec3(p.x,p.y*c-p.z*d,p.y*d+p.z*c);
 float w=1./(1.-p.z*uC.w*.22);
 return vec4(p.x*w*uC.z*uO.z+uO.x,p.y*w*uC.z+uO.y,p.z,w);}
uniform vec4 uAmp[10]; uniform vec4 uGone[10]; uniform vec4 uHist[64];
uniform vec4 uP; // 소리 크기, 깎는 높이, 밝기, 세로 폭
uniform vec4 uM; // 톱니, 사각, 잡음, 주름 깊이
uniform vec4 uS; // 가로 폭, 휨, 주름 위아래, 주름 앞뒤
uniform vec4 uG; // 주기 수, 흐름(0..1), 왼쪽 옅어짐, 오른쪽 옅어짐
uniform float uN; // 보이는 물결 수(주기 수 - 1 이하)
uniform vec4 uX; // 앞쪽(지난 바퀴) 밝기, 일렁임, 배음 줄을 옅게(0..1), 깎인 줄에 남는 식은 실
uniform vec4 uW; // 물결: 시작 자리, 퍼진 거리, 세기, 폭
uniform vec4 uT; // 종류(0 그대로, 1 크기가 지나간 길, 2 높이가 지나간 길), 지금 자리, 새로움, 지난 자리의 밝기
float amp(float i){return pick(uAmp[int(floor(i/4.))],mod(i,4.));}
float gone(float i){return pick(uGone[int(floor(i/4.))],mod(i,4.));}
float hist(float s){float x=clamp(s,0.,.99999)*255.;float a=floor(x),f=x-a;float b=min(a+1.,255.);
 return mix(pick(uHist[int(floor(a/4.))],mod(a,4.)),pick(uHist[int(floor(b/4.))],mod(b,4.)),f);}
// 장막 위의 한 점. 네 번째 값은 그 자리의 옅고 짙음.
vec4 skin(float i,float s,vec2 w,float g){
 float y=ly(i),u=y*.5+.5,v=uM.w*(uM.x*w.x+uM.y*w.y),k=(s*uG.x-uG.y)/uN,x=(k-.5)*uS.x;
 float on=step(0.,k)*step(k,1.)*smoothstep(0.,uG.z,k)*smoothstep(1.,1.-uG.w,k),yy=y*uP.w,h=1.;
 if(uT.x>.5&&uT.x<1.5){h=hist(k);float age=max(0.,uT.y-k);yy=(-1.+2.*u*h)*uP.w;on*=smoothstep(uT.y+.004,uT.y-.001,k)*(uT.w+(1.-uT.w)*uT.z*exp(-age*5.)+uT.z*exp(-age*60.)*1.2)*(.05+.95*smoothstep(0.,.05,h));}
 else if(uT.x>1.5){float ahead=step(uT.y,k),age=uT.y-k+ahead;yy=hist(k)+(y+1.)*uP.w*.72;
  on*=(1.-ahead)*(mix(uT.w,1.,exp(-age*3.))+uT.z*.8*exp(-age*30.))+ahead*uX.x*uT.w*smoothstep(.015,.10,k-uT.y);}
 float rp=uW.z*exp(-pow((abs(k-uW.x)-uW.y)*uW.w,2.));
 float sway=rp*.16+(sin(x*1.7+uO.w*.22)*.10+sin(x*3.9-uO.w*.17+1.3)*.045)*uX.y;
 return vec4(x,yy+v*uS.z*h+abs(g)*.16*uP.w+rp*.05,v*uS.w*h+sway-uS.y*x*x,on*(1.+rp*1.5));}
float hue(float i){float y=ly(i)*.5+.5;return .16+.72*y*y+.10*y;}
`;
const LINE_V = HEAD + `
attribute vec3 aP; attribute vec4 aW; varying float vE; varying vec3 vC; uniform vec2 uR; uniform float uThick;
void main(){
 float i=aP.x,s=aP.y,a=amp(i),g=gone(i);
 vec4 p=skin(i,s,aW.xy,g),q=skin(i,s+1./${SEG}.,aW.zw,g),A=proj(p.xyz),B=proj(q.xyz);
 vec2 d=(B.xy-A.xy)*uR;d=length(d)>1e-6?normalize(d):vec2(1.,0.);
 float low=exp(-i*.45),up=max(g,0.),dn=max(-g,0.),near=clamp(A.w,.6,1.7);
 gl_Position=vec4(A.xy+vec2(-d.y,d.x)*aP.z*uThick*near*(1.+1.5*low)*(1.-.4*up)/uR*2.,0.,1.);
 vE=aP.z;
 float b=(a*(1.+1.0*low)*(1.-.75*dn)+up*.85)*(.55+.45*uP.x)*(1.-uX.z*smoothstep(0.,2.,i));
 b*=p.w*uP.z*mix(.55,1.,smoothstep(.75,1.25,A.w));
 vC=tone(mix(.02,mix(hue(i),.85,up),clamp(b*1.5,0.,1.)))*b+vec3(.34,.44,.80)*(uX.w*(1.-smoothstep(0.,.30,a))*p.w*uP.z);}
`;
const LINE_F = `precision mediump float;varying float vE;varying vec3 vC;void main(){float a=1.-abs(vE);a=a*a*(3.-2.*a);gl_FragColor=vec4(vC*a,1.);}`;
// 줄 사이를 채우는 옅은 빛. 오로라처럼 세로로 결이 지고, 주름이 옆을 보일수록 짙다.
const FILL_V = HEAD + `
attribute vec2 aP; attribute vec4 aW; varying vec2 vC; varying vec4 vS;
void main(){
 float i=aP.x,s=aP.y,a=amp(i),g=gone(i);vec4 p=skin(i,s,aW.xy,g);
 vec2 m=vec2(uM.x,uM.y);float slope=abs(dot(m,aW.zw-aW.xy))*${F(SEG / 2)}/uG.x;
 gl_Position=vec4(proj(p.xyz).xy,0.,1.);
 vC=vec2(hue(i),a*p.w*uP.z);
 vS=vec4((s*uG.x-uG.y)*3.1,ly(i)*.5+.5,clamp(slope*.16*uM.w,0.,1.),uO.w);}
`;
const FILL_F = `precision highp float;varying vec2 vC;varying vec4 vS;uniform float uFill;uniform vec3 uK0,uK1,uK2;vec3 tone(float y){return y<.5?mix(uK0,uK1,y*2.):mix(uK1,uK2,y*2.-1.);}
float h1(float n){return fract(sin(n*91.7)*43758.5453);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
void main(){float x=vS.x,t=vS.w,r=n1(x*4.+t*.35)*.55+n1(x*13.-t*.6)*.30+n1(x*37.+t*.9)*.15;r=smoothstep(.22,.86,r);r*=r;
 float foot=.34+1.05*exp(-vS.y*5.)+.30*smoothstep(.72,1.,vS.y);
 float I=vC.y*(.008+.62*r+vS.z*(.13+.62*r))*foot*uFill;
 gl_FragColor=vec4(tone(clamp(mix(.0,vC.x*.9,smoothstep(.0,.42,I)),0.,1.))*I,1.);}`;
const DUST_V = HEAD + `
attribute vec4 aD; attribute vec2 aW; varying vec3 vC; varying float vS; uniform float uPx;
void main(){
 float i=floor(aD.x),s=aD.y,t=uO.w,a=amp(i),g=gone(i),y=ly(i);
 vec4 q=skin(i,s,aW,g);vec3 p=q.xyz;
 vec3 j=vec3(hsh(aD.z*31.+1.),hsh(aD.w*17.+2.),hsh(aD.z*57.+aD.w))-.5;
 p+=j*.055*(.25+5.*pow(aD.w,8.))+vec3(sin(t*.5+aD.z*40.),cos(t*.43+aD.w*40.),sin(t*.37+aD.z*23.))*.010;
 a+=max(g,0.)*.8;
 float n=step(fract(aD.w*7.13+aD.z*3.71)+.002,uM.z);
 if(n>.001){float tt=floor(t*(4.+10.*uX.y)+aD.z*14.)*step(.05,uT.z),r=hsh(i*3.1+s*517.+aD.w*9.+tt*.0137),w=hsh(r*91.+aD.z),yy=r*2.-1.;
  vec3 c=vec3(p.x+(w-.5)*.10,(yy+(hsh(w*7.)-.5)*.1)*uP.w,(hsh(w*13.)-.5)*.9);p=mix(p,c,n);a=mix(a,(.22+.80*w*w)*q.w*(1.-smoothstep(.55,1.05,yy-uP.y))*(1.-smoothstep(.62,1.06,abs(yy))),n);q.w=mix(q.w,1.,n);}
 float fl=0.;
 if(uP.y<1.4&&uT.z>.004&&uT.x<.5){float over=smoothstep(-.12,.04,y-uP.y),life=fract(t*(.55+.75*aD.z)+aD.w*7.);
  fl=over*step(.30,aD.z)*(1.-life)*(1.-life)*uT.z;
  if(fl>.004)p=vec3(p.x+(aD.w-.5)*.22*life,uP.y*uP.w+(life*(.10+.55*aD.z*aD.w)-life*life*.35)*uP.w,p.z+(aD.z-.5)*.5*life);}
 vec4 A=proj(p);float tw=.45+.55*pow(.5+.5*sin(t*(1.2+aD.z*3.4)+aD.w*60.),2.);
 float br=max(a*(.35+.65*uP.x)*(1.+1.1*n),fl*2.6)*mix(tw,1.,n*.6)*q.w*uP.z*1.35;
 vec3 c=aD.z>.90?mix(uK2,vec3(1.),.6):aD.z>.74?mix(uK0,uK1,.35)*1.5:tone(hue(i));
 if(fl>.004)c=mix(uK1,uK2,(1.-fl)*.3+aD.w*.6);
 float size=(aD.w>.990?3.7:aD.w>.88?2.3:1.5)*(1.+.45*n*smoothstep(.5,1.,uP.x))*uPx*clamp(A.w,.7,1.6);
 vC=c*min(1.15,br);vS=size;
 gl_Position=vec4(A.xy,0.,1.);gl_PointSize=size;}
`;
const DOT_F = `precision mediump float;varying vec3 vC;varying float vS;void main(){vec2 d=gl_PointCoord-.5;float r=length(d)*2.;float a=vS>3.?smoothstep(1.,.1,r):smoothstep(1.05,.5,r);gl_FragColor=vec4(vC*a,1.);}`;
const POLY_V = `attribute vec3 aP;attribute vec3 aT;varying float vE;varying vec3 vC;void main(){vE=aP.z;vC=aT;gl_Position=vec4(aP.xy,0.,1.);}`;
const SPARK_V = `attribute vec4 aS;attribute vec3 aT;varying vec3 vC;void main(){vC=aT;gl_Position=vec4(aS.xy,0.,1.);gl_PointSize=aS.z;}`;
const SPARK_F = `precision mediump float;varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(.34,.26,r)+.42*pow(max(0.,1.-r),2.4);gl_FragColor=vec4(vC*a,1.);}`;
const QUAD_V = `attribute vec2 aQ;varying vec2 vU;void main(){vU=aQ*.5+.5;gl_Position=vec4(aQ,0.,1.);}`;
const NOISE = `float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+1.),f.x),f.y);}`;
const VEIL_V = `attribute vec2 aQ;varying vec2 vQ;uniform vec4 uE;void main(){vQ=aQ*2.7;gl_Position=vec4(uE.xy+aQ*2.7*uE.z*vec2(uE.w,1.),0.,1.);}`;
const VEIL_F = `precision highp float;varying vec2 vQ;uniform vec4 uF;uniform vec2 uG;uniform vec3 uK0,uK1,uK2;${NOISE}
void main(){
 float r=length(vQ),open=1.-uF.w,R=1.+open*open*.75,d=r-R,px=uG.x;vec2 dir=vQ/max(r,1e-4);
 float a=fract(atan(vQ.x,vQ.y)/6.28318+1.),t=uF.z,on=uF.x;
 float n=n2(dir*1.5+vec2(t*.10,-t*.07)+7.),fil=n2(dir*7.+vec2(t*.16,3.))*n2(dir*15.+vec2(-t*.12,d*1.3-t*.35));
 float out1=smoothstep(-px,px,d),e=max(d,0.);
 float glow=out1*(exp(-e*11.)*.55+exp(-e*3.4)*(.10+.85*fil))*(.35+.95*n)*(.30+.95*on);
 float edge=smoothstep(px*(1.5+on*.6),0.,abs(d))*(.26+.60*n+.35*on);
 float arc=smoothstep(px*2.6,px*.4,abs(d))*step(a,uF.y)*step(.0005,uF.y);
 float inner=(1.-out1)*exp(d*20.)*.16*(.3+on);
 vec3 c=mix(uK0,uK1,exp(-e*5.))*glow+mix(uK1,uK2,.5+.5*on)*edge+uK2*arc*1.1+uK1*inner;
 float f=uG.y*(1.-open)*(1.-open)*smoothstep(2.7,1.9,r),h=open*2.3,hole=smoothstep(h-.45,h,r),rim=exp(-pow((r-h)*5.5,2.))*open*(1.-open)*2.6*(.35+n);
 gl_FragColor=vec4(c*f+mix(uK1,uK2,.35)*rim*uG.y,(1.-out1)*uG.y*hole*smoothstep(0.,.25,uF.w)*.96);}`;
// 밤하늘: 활동의 빛 한 덩이와 맞은편의 찬 남색. 모서리 없이 아주 느리게 흐른다.
const BACK_F = `precision highp float;varying vec2 vU;uniform vec4 uB;uniform vec4 uB2;uniform vec3 uK0,uK1;uniform vec3 uCold;uniform float uA;${NOISE}
void main(){vec2 p=(vU-.5)*vec2(uA,1.),c=uB.xy*vec2(uA,1.)*.5,e=uB2.zw*vec2(uA,1.)*.5;float t=uB.z;
 vec2 w=vec2(n2(p*1.3+t*.045),n2(p*1.3-t*.037+7.))-.5;
 vec2 q=(p-c+w*.45)*uB2.xy,o=p-e+w*.6;
 float a=exp(-dot(q,q)*4.2),b=exp(-dot(q,q)*1.3),d=exp(-dot(o,o)*1.1);
 float sm=.55+.9*n2(p*1.1+w*1.4+t*.03);
 gl_FragColor=vec4((uK0*b*.30+uK1*a*.16)*sm*uB.w+uCold*d*(.65+.6*n2(p*.9-w+3.)),1.);}`;
const BLUR_F = `precision mediump float;varying vec2 vU;uniform sampler2D uS;uniform vec2 uD;void main(){vec3 c=texture2D(uS,vU).rgb*.227;
c+=(texture2D(uS,vU+uD*1.385).rgb+texture2D(uS,vU-uD*1.385).rgb)*.316;c+=(texture2D(uS,vU+uD*3.231).rgb+texture2D(uS,vU-uD*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`;
const MIX_F = `precision highp float;varying vec2 vU;uniform sampler2D uS,uT;uniform float uGl;void main(){
 vec3 g=texture2D(uS,vU).rgb*uGl,b=texture2D(uT,vU).rgb+vec3(.013,.014,.019);
 float di=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/140.;
 gl_FragColor=vec4(b+g*(1.-b)+di,1.);}`;

const ZERO = new Float32Array(LINES), FLAT = new Float32Array(256);
export class Sky {
  constructor(canvas, { dust = 14000 } = {}) {
    this.canvas = canvas; this.quality = 2; this.time = 0; this.dust = dust; this.ready = false;
    const gl = this.gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    if (!gl) { this.flat = canvas.getContext('2d'); return; }
    // 그래픽 장치를 잃으면 잠깐 기다렸다가, 돌아오지 않으면 단순한 그림으로 바꾼다.
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.ready = false; clearTimeout(this.lost); const wait = () => { this.lost = setTimeout(() => document.hidden ? wait() : this.fall(), 2500); }; wait(); });
    canvas.addEventListener('webglcontextrestored', () => { clearTimeout(this.lost); if (!this.flat) this.build(); });
    this.build(); if (!this.ready) this.fall();
  }
  // WebGL을 쓸 수 없는 기기: 같은 자리에 2D 캔버스를 새로 놓고 plain()으로 그린다.
  fall() { if (this.ready || this.flat) return; const fresh = this.canvas.cloneNode(false); this.canvas.replaceWith(fresh); this.canvas = fresh; this.flat = fresh.getContext('2d'); }
  program(v, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, a = {};
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; i < n; i++) { const name = gl.getActiveUniform(p, i).name; u[name.replace('[0]', '')] = gl.getUniformLocation(p, name); }
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES) || 0; i < n; i++) { const name = gl.getActiveAttrib(p, i).name; a[name] = gl.getAttribLocation(p, name); }
    return { p, u, a };
  }
  build() {
    const gl = this.gl, dust = this.dust;
    try {
      this.pLine = this.program(LINE_V, LINE_F); this.pFill = this.program(FILL_V, FILL_F); this.pDust = this.program(DUST_V, DOT_F); this.pVeil = this.program(VEIL_V, VEIL_F);
      this.pPoly = this.program(POLY_V, LINE_F); this.pSpark = this.program(SPARK_V, SPARK_F); this.pBack = this.program(QUAD_V, BACK_F); this.pBlur = this.program(QUAD_V, BLUR_F); this.pMix = this.program(QUAD_V, MIX_F);
    } catch (e) { console.error(e); return; }
    const buf = (t, d, use = gl.STATIC_DRAW) => { const x = gl.createBuffer(); gl.bindBuffer(t, x); gl.bufferData(t, d, use); return x; };
    // 결(주름의 짜임)은 쓰는 단계에서 처음 필요할 때 짠다.
    this.woven = []; this.weave = at => this.woven[at] ??= (({ periods, twist }) => {
      let seed = 7 + at; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const table = [0, 1].map(kind => Array.from({ length: LINES }, (_, i) => { const t = new Float32Array(SEG + 3); for (let s = 0; s < t.length; s++) t[s] = partial(kind, i + 1, (s / SEG * periods + lift(i) * twist) * Math.PI * 2); return t; }));
      const v = new Float32Array(LINES * (SEG + 1) * 2 * 7), f = new Float32Array(LINES * (SEG / 2 + 1) * 6); let a = 0, b = 0;
      for (let i = 0; i < LINES; i++) for (let s = 0; s <= SEG; s++) for (const e of [-1, 1]) { v[a++] = i; v[a++] = s / SEG; v[a++] = e; for (const q of [s, s + 1]) for (const k of [0, 1]) v[a++] = table[k][i][q]; }
      for (let i = 0; i < LINES; i++) for (let s = 0; s <= SEG; s += 2) { f[b++] = i; f[b++] = s / SEG; for (const q of [s, s + 2]) for (const k of [0, 1]) f[b++] = table[k][i][q]; }
      const d = new Float32Array(dust * 6);
      for (let n = 0, o = 0; n < dust; n++) { const i = Math.min(39, rnd() ** .9 * 40) | 0, s = rnd(); d[o++] = i; d[o++] = s; d[o++] = rnd(); d[o++] = rnd(); d[o++] = table[0][i][s * SEG | 0]; d[o++] = table[1][i][s * SEG | 0]; }
      return { periods, line: buf(gl.ARRAY_BUFFER, v), fill: buf(gl.ARRAY_BUFFER, f), dust: buf(gl.ARRAY_BUFFER, d) };
    })(WEAVE[at]);
    // 멀거나 흐린 그림에는 성긴 실을 쓴다(1·2·4칸 건너뛰기).
    this.lod = [1, 2, 4].map(step => {
      const idx = new Uint16Array(LINES * (SEG / step) * 6); let b = 0;
      for (let i = 0; i < LINES; i++) for (let s = 0; s < SEG; s += step) { const o = (i * (SEG + 1) + s) * 2, q = o + step * 2; idx.set([o, o + 1, q, q, o + 1, q + 1], b); b += 6; }
      return { n: b, b: buf(gl.ELEMENT_ARRAY_BUFFER, idx) };
    });
    const cols = SEG / 2 + 1, idx = new Uint16Array((LINES - 1) * (cols - 1) * 6); let c = 0;
    for (let i = 0; i < LINES - 1; i++) for (let s = 0; s < cols - 1; s++) { const o = i * cols + s; idx.set([o, o + 1, o + cols, o + cols, o + 1, o + cols + 1], c); c += 6; }
    this.fillIndex = { n: c, b: buf(gl.ELEMENT_ARRAY_BUFFER, idx) };
    this.bQuad = buf(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
    this.polyData = new Float32Array(POLY_MAX * 2 * 6); this.bPoly = buf(gl.ARRAY_BUFFER, this.polyData, gl.DYNAMIC_DRAW); this.sparkData = new Float32Array(16 * 7); this.bSpark = buf(gl.ARRAY_BUFFER, this.sparkData, gl.DYNAMIC_DRAW);
    this.fbo = null; this.w = this.h = 0; this.ready = true;
  }
  target(w, h) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, f, w, h };
  }
  resize() {
    const gl = this.gl, dpr = Math.min([1, 1.25, 1.75][this.quality], window.devicePixelRatio || 1);
    const w = Math.max(2, Math.round(this.canvas.clientWidth * dpr)), h = Math.max(2, Math.round(this.canvas.clientHeight * dpr));
    if (w === this.w && h === this.h && this.fbo) return;
    this.w = this.canvas.width = w; this.h = this.canvas.height = h; this.dpr = dpr;
    if (this.fbo) for (const x of this.fbo) { gl.deleteFramebuffer(x.f); gl.deleteTexture(x.t); }
    const k = dpr * 4, q = x => Math.max(2, Math.round(x)); this.fbo = [this.target(q(w / k), q(h / k)), this.target(q(w / k), q(h / k)), this.target(q(w / k / 1.5), q(h / k / 1.5))];
  }
  attr(l, n, stride = 0, off = 0) { if (l === undefined) return; const gl = this.gl; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, stride * 4, off * 4); }
  quad(q) { const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.bQuad); this.attr(q.a.aQ, 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  tint(u, c) { const gl = this.gl; gl.uniform3fv(u.uK0, c[0]); gl.uniform3fv(u.uK1, c[1]); if (u.uK2) gl.uniform3fv(u.uK2, c[2]); }
  // 장막 하나. { x,y,scale,yaw,tilt,persp, width,bend,foldY,foldZ, fade:[왼,오], flow, fine, amps,gone,hist, level,cut,bright,tall, saw,pulse,noise,depth, kind,head,fresh,old, fill,share, colors }
  sheet(b, w, h, thick, crisp) {
    if (b.bright < .004 || b.scale < .01) return; const gl = this.gl, wv = this.weave(b.weave ?? (b.fine ? 1 : 0)), n = this.quality;
    for (const q of crisp ? [this.pFill, this.pLine, this.pDust] : [this.pFill, this.pLine]) {
      if (q === this.pFill && b.fill < .01 || q === this.pDust && b.share === 0) continue;
      const u = q.u; gl.useProgram(q.p); this.tint(u, b.colors);
      gl.uniform4f(u.uC, b.yaw, b.tilt, b.scale, b.persp ?? 1); gl.uniform4f(u.uO, b.x, b.y, h / w, this.time); if (u.uR) gl.uniform2f(u.uR, w, h);
      gl.uniform4fv(u.uAmp, b.amps); gl.uniform4fv(u.uGone, b.gone || ZERO); gl.uniform4fv(u.uHist, b.hist || FLAT);
      gl.uniform4f(u.uP, b.level, b.cut, b.bright, b.tall); gl.uniform4f(u.uM, b.saw, b.pulse, b.noise, b.depth);
      gl.uniform4f(u.uS, b.width, b.bend || 0, b.foldY, b.foldZ); gl.uniform4f(u.uG, wv.periods, ((b.flow || 0) % 1 + 1) % 1, b.fade[0], b.fade[1]); gl.uniform1f(u.uN, Math.min(b.waves ?? 99, wv.periods - 1)); { const r = b.ripple; gl.uniform4f(u.uW, r ? r.k : 0, r ? r.d : 0, r ? r.power : 0, r?.w ?? 9); }
      gl.uniform4f(u.uX, b.lap ?? 0, b.sway ?? 1, b.thin ?? 0, crisp ? b.cold ?? 0 : 0);
      gl.uniform4f(u.uT, b.kind || 0, b.head ?? 1, b.fresh || 0, b.old ?? 1);
      if (q === this.pFill) {
        gl.uniform1f(u.uFill, (b.fill ?? 1) * (crisp ? 1 : .7)); gl.bindBuffer(gl.ARRAY_BUFFER, wv.fill); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.fillIndex.b); this.attr(u && q.a.aP, 2, 6, 0); this.attr(q.a.aW, 4, 6, 2); gl.drawElements(gl.TRIANGLES, this.fillIndex.n, gl.UNSIGNED_SHORT, 0);
      } else if (q === this.pLine) {
        const l = this.lod[!crisp || b.far ? 2 : n && b.width * b.scale > 1.3 ? 0 : 1];
        gl.uniform1f(u.uThick, thick); gl.bindBuffer(gl.ARRAY_BUFFER, wv.line); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, l.b); this.attr(q.a.aP, 3, 7, 0); this.attr(q.a.aW, 4, 7, 3); gl.drawElements(gl.TRIANGLES, l.n, gl.UNSIGNED_SHORT, 0);
      } else {
        gl.uniform1f(u.uPx, this.dpr); gl.bindBuffer(gl.ARRAY_BUFFER, wv.dust); this.attr(q.a.aD, 4, 6, 0); this.attr(q.a.aW, 2, 6, 4); gl.drawArrays(gl.POINTS, 0, Math.round(this.dust * [.35, .62, 1][n] * (b.share ?? 1)));
      }
    }
  }
  // 가림. { x,y, r(높이의 절반을 1로), on 0..1, progress 0..1, cover 1..0, show 0..1, colors }
  veil(b, w, h) {
    if (b.show < .004) return; const gl = this.gl, q = this.pVeil, u = q.u; gl.useProgram(q.p); this.tint(u, b.colors);
    gl.uniform4f(u.uE, b.x, b.y, b.r, h / w); gl.uniform4f(u.uF, b.on, b.progress || 0, this.time, b.cover ?? 1); gl.uniform2f(u.uG, 1.15 * this.dpr / (b.r * h * .5), b.show); this.quad(q);
  }
  // 선. { pts:[[x,y](화면 -1..1), …], width(px), color, alpha(0..1 자리, 번호)→0..1, power, glow }
  polys(lines, w, h, grow) {
    const gl = this.gl, D = this.polyData, runs = []; let o = 0;
    for (const l of lines) {
      const n = l.pts.length; if (n < 2 || o / 12 + n > POLY_MAX) continue; const from = o / 6;
      for (let i = 0; i < n; i++) {
        const p = l.pts[i], a = l.pts[Math.max(0, i - 1)], b = l.pts[Math.min(n - 1, i + 1)]; let dx = (b[0] - a[0]) * w, dy = (b[1] - a[1]) * h; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
        const k = l.width * this.dpr * grow, al = (l.alpha ? l.alpha(i / (n - 1), i) : 1) * (l.power ?? 1);
        for (const e of [-1, 1]) { D[o++] = p[0] - dy * e * k / w * 2; D[o++] = p[1] + dx * e * k / h * 2; D[o++] = e; D[o++] = l.color[0] * al; D[o++] = l.color[1] * al; D[o++] = l.color[2] * al; }
      }
      runs.push([from, n * 2]);
    }
    if (!runs.length) return; gl.useProgram(this.pPoly.p); gl.bindBuffer(gl.ARRAY_BUFFER, this.bPoly); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D.subarray(0, o)); this.attr(this.pPoly.a.aP, 3, 6, 0); this.attr(this.pPoly.a.aT, 3, 6, 3);
    for (const [a, n] of runs) gl.drawArrays(gl.TRIANGLE_STRIP, a, n);
  }
  // 장막 위 한 점이 화면 어디인가. clip = -1..1(세 번째 값은 크게 보이는 정도), point = CSS 픽셀.
  clip(b, [x, y, z]) {
    let c = Math.cos(b.yaw), d = Math.sin(b.yaw); [x, z] = [x * c + z * d, -x * d + z * c];
    c = Math.cos(b.tilt); d = Math.sin(b.tilt); [y, z] = [y * c - z * d, y * d + z * c];
    const w = 1 / (1 - z * (b.persp ?? 1) * .22), W = this.canvas.clientWidth || 1, H = this.canvas.clientHeight || 1;
    return [x * w * b.scale * H / W + b.x, y * w * b.scale + b.y, w];
  }
  // 가로 0..1, 높이 -1..1 자리의 바탕 면(주름 빼고)
  on(b, k, y) { const x = (k - .5) * b.width, s = Math.sin(x * 1.7 + this.time * .22) * .10 + Math.sin(x * 3.9 - this.time * .17 + 1.3) * .045; return [x, y * b.tall, s * (b.sway ?? 1) - (b.bend || 0) * x * x]; }
  point(b, p) { const [x, y] = this.clip(b, p); return [(x * .5 + .5) * this.canvas.clientWidth, (.5 - y * .5) * this.canvas.clientHeight]; }
  draw(dt, scene) {
    if (!this.ready) return this.plain(dt, scene); const gl = this.gl; this.resize(); this.time += dt; const { w, h } = this, [A, B, C] = this.fbo, { sheets = [], veils = [], lines = [], sparks = [] } = scene;
    gl.disable(gl.BLEND); gl.activeTexture(gl.TEXTURE0);
    const g = scene.back, k = this.pBack.u; gl.bindFramebuffer(gl.FRAMEBUFFER, C.f); gl.viewport(0, 0, C.w, C.h); gl.useProgram(this.pBack.p); this.tint(k, g.colors);
    gl.uniform4f(k.uB, g.x, g.y, this.time, g.power); gl.uniform4f(k.uB2, g.sx ?? 1, g.sy ?? 1, ...(g.coldAt || [-.7, .5])); gl.uniform3fv(k.uCold, g.cold); gl.uniform1f(k.uA, w / h); this.quad(this.pBack);
    gl.bindFramebuffer(gl.FRAMEBUFFER, A.f); gl.viewport(0, 0, A.w, A.h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
    for (const b of sheets) this.sheet(b, A.w, A.h, .8, false); this.polys(lines.filter(l => l.glow !== 0), A.w, A.h, .45 / this.dpr);
    gl.disable(gl.BLEND); gl.useProgram(this.pBlur.p); gl.uniform1i(this.pBlur.u.uS, 0); let src = A, dst = B;
    for (const r of this.quality ? [1, 2, 4.2] : [1.4, 3.6]) for (const v of [0, 1]) { gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.bindTexture(gl.TEXTURE_2D, src.t); gl.uniform2f(this.pBlur.u.uD, v ? 0 : r / src.w, v ? r / src.h : 0); this.quad(this.pBlur);[src, dst] = [dst, src]; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.useProgram(this.pMix.p); gl.bindTexture(gl.TEXTURE_2D, src.t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, C.t); gl.activeTexture(gl.TEXTURE0);
    gl.uniform1i(this.pMix.u.uS, 0); gl.uniform1i(this.pMix.u.uT, 1); gl.uniform1f(this.pMix.u.uGl, scene.bloom ?? .9); this.quad(this.pMix);
    gl.enable(gl.BLEND);
    if (veils.length) { gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); for (const b of veils) this.veil(b, w, h); }
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
    for (const b of sheets) this.sheet(b, w, h, .95 * this.dpr, true); this.polys(lines, w, h, 1);
    const sp = sparks.slice(0, 16); if (sp.length) {
      const D = this.sparkData; sp.forEach((s, i) => D.set([s.at[0], s.at[1], s.size * this.dpr * 3.2, 0, ...s.color.map(c => c * (s.power ?? 1))], i * 7));
      gl.useProgram(this.pSpark.p); gl.bindBuffer(gl.ARRAY_BUFFER, this.bSpark); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D); this.attr(this.pSpark.a.aS, 4, 7, 0); this.attr(this.pSpark.a.aT, 3, 7, 4); gl.drawArrays(gl.POINTS, 0, sp.length);
    }
    gl.disable(gl.BLEND);
  }
  plain(dt, { sheets = [], veils = [], lines = [] }) {
    const g = this.flat; if (!g) return; const w = this.canvas.width = this.canvas.clientWidth, h = this.canvas.height = this.canvas.clientHeight; this.time += dt;
    const X = p => (p[0] * .5 + .5) * w, Y = p => (.5 - p[1] * .5) * h, css = (c, a) => `rgba(${c.map(v => v * 255 | 0)},${Math.min(1, a)})`; g.fillStyle = '#0a0d1c'; g.fillRect(0, 0, w, h);
    for (const b of sheets) if (!b.far && b.bright > .02) for (let i = 0; i < LINES; i += i < 8 ? 1 : 3) {
      const a = b.amps[i] * b.bright; if (a < .03) continue; g.strokeStyle = css(b.colors[1], a); g.lineWidth = i ? 1.2 : 2.4; g.beginPath();
      for (let n = 0; n <= 90; n++) { const k = n / 90, v = b.kind ? 0 : b.depth * (b.saw * partial(0, i + 1, (k * 4 + b.flow) * 6.2832) + b.pulse * partial(1, i + 1, (k * 4 + b.flow) * 6.2832)), H = b.hist?.[k * 255 | 0] ?? 1, y = b.kind === 1 ? -1 + (lift(i) + 1) * H : lift(i), q = this.on(b, k, y); if (b.kind && b.kind < 3 && k > b.head) break; if (b.kind === 2) q[1] = H + (lift(i) + 1) * b.tall; q[2] += v * b.foldZ; const c = this.clip(b, q); n ? g.lineTo(X(c), Y(c)) : g.moveTo(X(c), Y(c)); } g.stroke();
    }
    for (const v of veils) if (v.show > .02) { g.beginPath(); g.arc(X([v.x, v.y]), Y([v.x, v.y]), v.r * h / 2, 0, 7); g.globalAlpha = v.show * v.cover; g.fillStyle = '#000'; g.fill(); g.strokeStyle = css(v.colors[1], .5 + .5 * v.on); g.lineWidth = 1.5 + 2 * v.on; g.stroke(); g.globalAlpha = 1; }
    for (const l of lines) { g.strokeStyle = css(l.color, (l.power ?? 1) * .9); g.lineWidth = l.width; g.beginPath(); l.pts.forEach((p, i) => i ? g.lineTo(X(p), Y(p)) : g.moveTo(X(p), Y(p))); g.stroke(); }
  }
  // 기기 빠르기 재기: 화면 갱신 간격이 아니라 실제로 그리는 데 걸린 시간을 본다(창이 느려진 것과 헷갈리지 않게).
  cost(scene, n = 2) { const gl = this.gl, px = new Uint8Array(4), t = performance.now(); for (let i = 0; i < n; i++) { this.draw(0, scene); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return (performance.now() - t) / n; }
  calibrate(scene, limit = 11) { if (!this.ready) return null; const log = []; for (const q of [2, 1, 0]) { this.quality = q; this.cost(scene, 1); const c = this.cost(scene, 2); log.push(+c.toFixed(1)); if (c <= limit) break; } return log; }
}
