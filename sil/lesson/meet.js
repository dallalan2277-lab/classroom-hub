// 당긴 실의 반대쪽 끝에서 작곡가가 나타나요. 한 가닥이 손에서 부채로 펼쳐지고, 실마다 어긋나 있던 초상 조각이 팽팽해질수록 제자리로 모여요. 초상은 실 위에만 맺혀요(실이 없는 자리에는 아무것도 없어요).
// 선생님이 고르신 '가'예요(S14 시안 sil/lab/composer/meet.js에서 옮김). 언제 무엇을 그릴지는 talk.js가 정해요.
// 자리는 모두 화면 픽셀(위가 0). WebGL2 장치 하나를 다른 화면과 나눠 써요: 부르기 전후로 gl.bindVertexArray(null)이면 돼요.
export const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t, ez = (t) => { t = cl(t); return t * t * (3 - 2 * t); };
const SEG = 14;
function prog(gl, vs, fs, names) {
  const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
  names.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; }
  return { p, set(o) { gl.useProgram(p); for (const k in o) { const x = u[k], v = o[k]; if (!x) continue; if (x[1] === gl.FLOAT) gl.uniform1f(x[0], v); else if (x[1] === gl.FLOAT_VEC2) gl.uniform2fv(x[0], v); else if (x[1] === gl.FLOAT_VEC3) gl.uniform3fv(x[0], v); else if (x[1] === gl.FLOAT_VEC4) gl.uniform4fv(x[0], v); else gl.uniform1i(x[0], v); } } };
}
export class Meet {
  constructor(gl, { lite = false } = {}) {
    this.gl = gl; this.N = lite ? 520 : 900; this.lite = lite; const mk = (d, use = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, use); return b; };
    const c = []; for (let j = 0; j < SEG; j++) c.push(j / (SEG - 1), -1, j / (SEG - 1), 1); this.cb = mk(new Float32Array(c));
    const N = this.N, r = new Float32Array(N * 4), g = (i, k) => (i * k) % 1; for (let i = 0; i < N; i++) r.set([(i + .5 + (g(i + 1, .7548777) - .5) * .7) / N, g(i + 1, .6180340), g(i + 1, .5698403), g(i + 1, .4142136)], i * 4); this.rb = mk(r);
    this.L = new Float32Array(64 * 12); this.lb = mk(this.L, gl.DYNAMIC_DRAW); this.n = 0;
    this.F = prog(gl, FANV, PIC, ['c', 'r']); this.S = prog(gl, LINEV, LINEF, ['c', 'a0', 'a1', 'a2']); this.O = prog(gl, OUTV, OUTF, ['c']); this.tx = this.fb = this.ft = null; this.fs = ''; this.had = this.key = '';
  }
  // 초상 한 장. im: 다 불러온 <img>나 ImageBitmap(알파는 몸의 자리)
  picture(im) {
    const gl = this.gl; this.had = this.key = ''; /* 그려 둔 앞 초상을 다시 쓰지 않게 */ if (this.tx) gl.deleteTexture(this.tx); this.tx = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tx); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
  }
  begin(W, H, q) { const gl = this.gl; this.R = [W, H]; this.q = q; gl.bindVertexArray(null); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); this.n = 0; }
  free() { const gl = this.gl; for (const b of [this.cb, this.rb, this.lb]) gl.deleteBuffer(b); for (const p of [this.F, this.S, this.O]) gl.deleteProgram(p.p); for (const t of [this.tx, this.ft]) if (t) gl.deleteTexture(t); if (this.fb) gl.deleteFramebuffer(this.fb); this.tx = this.ft = this.fb = null; }
  strips(b, k, count) { const gl = this.gl; for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i); gl.bindBuffer(gl.ARRAY_BUFFER, this.cb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, b); for (let i = 0; i < k; i++) { gl.enableVertexAttribArray(1 + i); gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, k * 16, i * 16); gl.vertexAttribDivisor(1 + i, 1); } gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, SEG * 2, count); for (let i = 0; i <= k; i++) { gl.vertexAttribDivisor(i, 0); gl.disableVertexAttribArray(i); } }
  tex() { const gl = this.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tx); }
  // 느린 기기에서: 움직이는 동안에는 반 크기로 그려 늘리고, 멈추면 제 크기로 한 번만 그려 두고 다시 써요
  fan(o) {
    if (!this.tx || o.p <= .001 || (o.a != null && o.a <= .003)) return; if (!this.lite) { this.had = this.key = ''; return this.full(o); }
    const { gl, R, q } = this, k = o.p === 1 && o.a === 1 ? [...o.knot.map((v) => Math.round(v * 2)), o.hand, o.pic, o.tint, o.dye, R].join() : '', still = k && k === this.key, [x0, y0, x1, y1] = this.room(o), box = (s, m) => gl.scissor(Math.floor(x0 * q * s) - m, Math.floor(R[1] * s - y1 * q * s) - m, Math.ceil((x1 - x0) * q * s) + 2 * m, Math.ceil((y1 - y0) * q * s) + 2 * m); this.key = k; gl.enable(gl.SCISSOR_TEST); // [S12] 초상과 실이 닿는 네모 안에서만 지우고 겹쳐요
    if (!still || this.had !== k) {
      const s = still ? 1 : .5, W = Math.max(1, Math.round(R[0] * s)), H = Math.max(1, Math.round(R[1] * s)); gl.activeTexture(gl.TEXTURE0);
      if (!this.fb) { this.fb = gl.createFramebuffer(); this.ft = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.ft); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); if (this.fs !== W + 'x' + H) { this.fs = W + 'x' + H; gl.bindTexture(gl.TEXTURE_2D, this.ft); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.ft, 0); }
      gl.viewport(0, 0, W, H); box(s, 4); gl.clearBufferfv(gl.COLOR, 0, [0, 0, 0, 0]); this.R = [W, H]; this.q = q * s; this.full(o); this.R = R; this.q = q; this.had = still ? k : ''; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, R[0], R[1]);
    }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.ft); box(1, 2); this.O.set({}); this.strips(this.rb, 1, 1); gl.disable(gl.SCISSOR_TEST);
  }
  // 부채가 닿는 네모(화면 픽셀)
  room({ knot, hand, pic }) { const { lo, hi, far, aim } = this.span(knot, hand, pic), X = [knot[0]], Y = [knot[1]], d = far * 1.02 + 2; for (let i = 0; i <= 16; i++) { const a = aim + mix(lo, hi, i / 16); X.push(knot[0] + d * Math.cos(a)); Y.push(knot[1] + d * Math.sin(a)); } return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; }
  // 매듭에서 본 초상의 넓이: aim 작곡가의 손 쪽, lo·hi 부채의 두 끝(aim에서 잰 각도), far 가장 먼 귀퉁이까지
  span(knot, hand, [x, y, w, h]) {
    const aim = Math.atan2(hand[1] - knot[1], hand[0] - knot[0]); let lo = 0, hi = 0, far = 0;
    for (const c of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) { let d = Math.atan2(c[1] - knot[1], c[0] - knot[0]) - aim; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; lo = Math.min(lo, d); hi = Math.max(hi, d); far = Math.max(far, Math.hypot(c[0] - knot[0], c[1] - knot[1])); }
    if (knot[0] > x && knot[0] < x + w && knot[1] > y && knot[1] < y + h) { lo = -Math.PI; hi = Math.PI; } // 손이 초상 위에 있으면 실이 사방으로 퍼져요. 그래야 빈 데가 없어요
    return { lo, hi, far, aim };
  }
  // knot: 내 손의 매듭, hand: 실이 닿는 작곡가의 자리, pic: [왼쪽, 위, 너비, 높이], p: 모인 정도 0~1, a: 진하기, tint·dye: 물든 색과 정도
  full({ knot, hand, pic, p, a = 1, tint = [1, 1, 1], dye = 0 }) {
    const q = this.q, h = pic[3], { lo, hi, far, aim } = this.span(knot, hand, pic);
    this.tex(); this.F.set({ RES: this.R, K: [knot[0] * q, knot[1] * q], PR: pic.map((v) => v * q), TH: [aim + lo, aim + hi, aim], P: p, N: this.N, LEN: far * q, SL: .62 * h * q, Q: q, A: a, TINT: tint, DYE: dye, }); this.strips(this.rb, 1, this.N);
  }
  // 실 한 가닥: P에서 Q로. b 밝기, w 굵기, vib 떨림, bead·len 실을 타고 가는 빛의 자리와 길이
  line(P, Q, { col = [1, .93, .80], b = .8, w = 1.5, vib = 0, bead = -9, len = .03, end = 1 } = {}) { if (this.n >= 64) return; const o = this.n++ * 12, q = this.q; this.L.set([P[0] * q, P[1] * q, Q[0] * q, Q[1] * q, col[0], col[1], col[2], b, w * q, vib * q, bead, len * end], o); }
  flush() { const gl = this.gl; if (!this.n) return; gl.bindBuffer(gl.ARRAY_BUFFER, this.lb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.L.subarray(0, this.n * 12)); this.S.set({ RES: this.R, Q: this.q }); this.strips(this.lb, 3, this.n); this.n = 0; }
}
const HEAD = 'precision highp float;';
const FANV = `${HEAD} attribute vec2 c; attribute vec4 r; uniform vec2 RES,K; uniform vec4 PR; uniform vec3 TH; uniform float P,N,LEN,SL,Q; varying vec2 vq,vp; varying vec4 vs; varying float vr;
void main(){ float u=clamp(P*1.7-r.y*.7,0.,1.); u=u*u*(3.-2.*u); float th=mix(TH.x,TH.y,r.x), a=mix(TH.z,th,sqrt(u)), d=c.x*LEN; vec2 dir=vec2(cos(a),sin(a)), nn=vec2(-dir.y,dir.x), fin=vec2(cos(th),sin(th));
  float sp=(TH.y-TH.x)*d/N, w=max(sp*mix(2.4,1.16+.35*r.z,smoothstep(1.3,4.2,sp/Q)),.8*Q), hw=w*.5+.6; vec2 X=K+dir*d+nn*c.y*hw; float sl=(1.-u)*(r.w-.5)*2.*SL;
  vq=(K+fin*(d+sl)+vec2(-fin.y,fin.x)*c.y*hw-PR.xy)/PR.zw; vp=X; vs=vec4(c.y*hw/(w*.5),u,d/Q,mix(1.,.86+.28*r.z,smoothstep(1.3,4.2,sp/Q))); vr=.25+1.5*r.w*r.w; gl_Position=vec4(X/RES*vec2(2.,-2.)+vec2(-1.,1.),0.,1.); }`;
const PIC = `${HEAD} varying vec2 vq,vp; varying vec4 vs; varying float vr; uniform sampler2D TX; uniform float A,DYE; uniform vec3 TINT;
void main(){ float e=1.-smoothstep(.62,1.25,abs(vs.x)); vec2 q=vq; float in1=smoothstep(0.,.16,q.x)*smoothstep(1.,.86,q.x)*smoothstep(-.01,.05,q.y)*smoothstep(1.,.80,q.y); vec4 t=texture2D(TX,q);
  // 그림의 바탕은 어둠에 녹이고 몸에만 빛을 줘요
  vec3 c=t.rgb; float l=dot(c,vec3(.30,.59,.11)); c=mix(c,TINT*(l*1.25+.02),DYE); c=c*mix(.26,1.,t.a)*in1*1.08;
  // 그림이 없는 자리의 실: 매듭 가까이에서만 어렴풋이
  c+=mix(vec3(1.,.90,.74),TINT,DYE)*(.30*exp(-vs.z/60.)+.085*exp(-vs.z/330.))*vr*(1.-in1*.9);
  c*=vs.w*vs.y*A*e; float al=max(c.r,max(c.g,c.b))*1.15; al=max(al,e*vs.y*vs.y*A*in1*mix(.3,1.,t.a)); gl_FragColor=vec4(c,clamp(al,0.,1.)); }`;
const LINEV = `${HEAD} attribute vec2 c; attribute vec4 a0,a1,a2; uniform vec2 RES; uniform float Q; varying vec4 vc; varying vec4 vs; varying vec2 vb;
void main(){ vec2 d=a0.zw-a0.xy; float l=max(length(d),1e-3); d/=l; float amp=a2.y*sin(3.14159*c.x), hw=max(a2.x*.5,.5)+amp+5.*Q; vec2 X=mix(a0.xy,a0.zw,c.x)+vec2(-d.y,d.x)*c.y*hw; vc=a1; vs=vec4(c.y*hw,max(a2.x*.5,.5),amp,c.x); vb=a2.zw; gl_Position=vec4(X/RES*vec2(2.,-2.)+vec2(-1.,1.),0.,1.); }`;
const LINEF = `${HEAD} varying vec4 vc,vs; varying vec2 vb; uniform float Q;
void main(){ float a=abs(vs.x),r=vs.y+vs.z; float core=(1.-smoothstep(r-.5,r+.7,a))*vs.y/(vs.y+vs.z*.7); float g=(vs.w-vb.x)/vb.y, b=exp(-g*g); float halo=exp(-a*a/(7.*Q*Q))*b*.8; vec3 c=vc.rgb*vc.a*core*(1.+b*1.3)+vc.rgb*halo; float al=max(c.r,max(c.g,c.b)); c=min(c,1.); gl_FragColor=vec4(c,min(1.,al)); }`;
const OUTV = `${HEAD} attribute vec2 c; varying vec2 v; void main(){ v=vec2(c.x,c.y*.5+.5); gl_Position=vec4(c.x*2.-1.,c.y,0.,1.); }`, OUTF = `${HEAD} varying vec2 v; uniform sampler2D TX; void main(){ gl_FragColor=texture2D(TX,v); }`;
