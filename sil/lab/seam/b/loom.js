// 실 그리기: 실 한 가닥 = 인스턴스 하나(양 끝점·두 색·굵기·처짐·떨림). WebGL2로 그리고, 안 되는 기기에서는 Canvas 2D로 성기게 그려요.
const VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 q; layout(location=1) in vec4 a; layout(location=2) in vec4 b; layout(location=3) in vec4 ca; layout(location=4) in vec4 cb; layout(location=5) in vec4 m;
uniform mat4 VP; uniform vec2 R; uniform float T,PX,CAP,QD; uniform vec3 eye; uniform vec4 SH; uniform vec3 LD;
uniform vec2 fog; out vec4 c; out vec4 k; out float fg; out vec3 wp; float haze(vec3 p){ return 1.-exp(-max(0.,length(p-eye)-fog.x)*fog.y); }
vec3 at(float t){ vec3 p=mix(a.xyz,b.xyz,t); float s=4.*t*(1.-t); p.y-=m.x*s; if(m.y!=0.){ vec3 d=normalize(b.xyz-a.xyz+vec3(1e-5)); vec3 n=normalize(cross(d,vec3(.31,.2,.93))); p+=n*m.y*exp(-max(0.,T-m.w)*2.6)*sin(3.14159*t)*sin((T-m.w)*m.z); } if(SH.x>.5){ p+=LD*((SH.y-p.z)/LD.z); } return p; }
void main(){ float t=q.x; if(QD>.5){ vec3 p=mix(a.xyz,b.xyz,t); if(q.y>0.) p+=mix(vec3(a.w,m.x,m.z),vec3(b.w,m.y,m.w),t); if(SH.x>.5) p+=LD*((SH.y-p.z)/LD.z); gl_Position=VP*vec4(p,1.); k=vec4(0.,9.,0.,0.); wp=p; c=mix(ca,cb,t); fg=haze(p); if(gl_Position.w<.03) gl_Position=vec4(2.,2.,2.,1.); return; }
  // 곧은 실은 두 끝만 셈해요. 처지거나 떨리는 실만 앞뒤 자리로 방향을 잡아요
  bool st=m.x==0.&&m.y==0.; vec4 E0,E1,A,B,C; vec3 p; if(st||CAP>.5){ E0=VP*vec4(at(0.),1.); E1=VP*vec4(at(1.),1.); }
  if(st){ p=mix(a.xyz,b.xyz,t); if(SH.x>.5) p+=LD*((SH.y-p.z)/LD.z); A=mix(E0,E1,t); B=E1; C=E0; } else { p=at(t); A=VP*vec4(p,1.); B=VP*vec4(at(t+.02),1.); C=VP*vec4(at(t-.02),1.); }
  vec2 d=(B.xy/max(B.w,.01)-C.xy/max(C.w,.01))*R; float dl=length(d); d=dl>1e-5?d/dl:vec2(1.,0.); vec2 n=vec2(-d.y,d.x);
  float W=mix(a.w,b.w,t)*(SH.x>.5?SH.z:1.),px=W*PX/max(A.w,.02),vis=max(px,1.05),w=vis*.5+.75,al=clamp(px/vis,0.,1.);
  float ext=CAP*w*(q.x>.5?1.:-1.); gl_Position=A; gl_Position.xy+=(n*q.y*w+d*ext)*2./R*A.w;
  float L=0.; if(CAP>.5){ L=length((E1.xy/max(E1.w,.01)-E0.xy/max(E0.w,.01))*R)*.5; }
  k=vec4(q.y*w,vis*.5,q.x>.5?L+ext:ext,L); wp=p; c=mix(ca,cb,t); c.a*=al; fg=haze(p); if(A.w<.03) gl_Position=vec4(2.,2.,2.,1.); }`;
// 이음매가 둥글게: 끝점 바깥은 원으로 깎아요
const FS = `#version 300 es
precision highp float; in vec4 c; in vec4 k; in float fg; in vec3 wp; uniform vec3 bg; uniform float sheen,TW; uniform vec4 SC; out vec4 o;
void main(){ float r=k.y,v=k.x,h=max(0.,max(-k.z,k.z-k.w))*step(1e-4,k.w),D=length(vec2(v,h)),aa=1.-smoothstep(r-.75,r+.75,D); if(SC.a>0.){ float e=1.-smoothstep(0.,r+.75,D); float A=SC.a*c.a*e*e; o=vec4(SC.rgb*A,A); return; }
  // 천의 바탕은 면적이 가장 넓으니 셈을 여기서 끝내요
  float l=1.; if(sheen>.5&&r>1.2){ float x=clamp(v/max(r,.5),-1.,1.),nz=sqrt(1.-x*x),big=smoothstep(1.2,3.,r),g=max(0.,1.-abs(x+.38)),g2=g*g; l=mix(1.,.5+.55*nz+.28*g2*g2*g,big);
  // 굵은 실은 두 가닥을 꼰 무명실로: 꼬임이 실을 따라 함께 흘러요(TW)
  if(r>2.){ float tw=.5+.5*sin((wp.x+TW+wp.y*.8+wp.z*.5)*56.+x*1.9); l*=mix(1.,(smoothstep(0.,.55,tw)*.36+.68)*1.06,smoothstep(2.,4.5,r)); } }
  vec3 q=mix(c.rgb*l,bg,fg); float A=c.a*aa*(1.-fg*.55); o=vec4(q*A,A); }`;

export const hex = (h, a = 1) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255, a];
export const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
export const al = (c, a) => [c[0], c[1], c[2], a];

// 가벼운 화면: 느린 기기에서 그림자와 선명도를 줄이고 천을 조금 성기게 짜요(활동은 그대로)
// bare: 그래도 느린 기기에서 그림자를 아주 끄기
export const FX = { lite: false, bare: false };

export class Batch {
  constructor(max, seg = 1, cap = 0) { this.max = max; this.seg = seg; this.cap = cap; this.f = new Float32Array(max * 20); this.n = 0; this.dirty = true; }
  clear() { this.n = 0; this.dirty = true; return this; }
  add(ax, ay, az, bx, by, bz, w, ca, cb = ca, sag = 0, w2 = w) { if (this.n >= this.max) return -1; const i = this.n * 20, f = this.f; f[i] = ax; f[i + 1] = ay; f[i + 2] = az; f[i + 3] = w; f[i + 4] = bx; f[i + 5] = by; f[i + 6] = bz; f[i + 7] = w2; f[i + 8] = ca[0]; f[i + 9] = ca[1]; f[i + 10] = ca[2]; f[i + 11] = ca[3]; f[i + 12] = cb[0]; f[i + 13] = cb[1]; f[i + 14] = cb[2]; f[i + 15] = cb[3]; f[i + 16] = sag; f[i + 17] = f[i + 18] = f[i + 19] = 0; this.dirty = true; return this.n++; }
  pluck(i, amp, hz, t) { const k = i * 20; this.f[k + 17] = amp; this.f[k + 18] = hz; this.f[k + 19] = t; this.dirty = true; }
}

// 천의 바탕: 이웃한 두 자리의 네 귀를 빈틈없이 이어 붙인 면. a·b는 한 자리의 아래·위 끝, a2·b2는 다음 자리
export class Cloth extends Batch {
  constructor(max) { super(max, 1, 0); this.quad = true; }
  put(a, b, a2, b2, ca, cb) { const i = this.add(a[0], a[1], a[2], b[0], b[1], b[2], a2[0] - a[0], ca, cb, a2[1] - a[1], b2[0] - b[0]); if (i < 0) return; const k = i * 20; this.f[k + 17] = b2[1] - b[1]; this.f[k + 18] = a2[2] - a[2]; this.f[k + 19] = b2[2] - b[2]; }
}

export class Loom {
  constructor(cv) {
    this.cv = cv; this.q = this.lite ? 1.25 : 2; this.VA = new Map(); this.st = null; let gl = null; if (!/[?&]2d\b/.test(location.search)) try { gl = cv.getContext('webgl2', { antialias: !this.lite && !/[?&]aa0/.test(location.search), alpha: false, powerPreference: 'high-performance' }); } catch (e) { /* 2D로 */ }
    this.gl = gl; if (!gl) { this.g2 = cv.getContext('2d'); return; } this.init(); cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; }); cv.addEventListener('webglcontextrestored', () => { this.VA = new Map(); this.init(); this.lost = false; this.onrestore && this.onrestore(); });
  }
  get lite() { return FX.lite; }
  // 그림 장치 이름으로 아주 느린 기기를 미리 알아봐요
  get chip() { const gl = this.gl; if (!gl) return ''; try { const x = gl.getExtension('WEBGL_debug_renderer_info'); return String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); } catch (e) { return ''; } }
  init() {
    const gl = this.gl, sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const P = this.P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(P)); this.u = {}; for (const n of ['VP', 'R', 'T', 'PX', 'CAP', 'eye', 'bg', 'fog', 'sheen', 'SH', 'LD', 'SC', 'TW', 'QD']) this.u[n] = gl.getUniformLocation(P, n);
  }
  va(b) {
    let v = this.VA.get(b); if (v) return v; const gl = this.gl, g = [], a = gl.createVertexArray(); gl.bindVertexArray(a); for (let i = 0; i <= b.seg; i++) g.push(i / b.seg, -1, i / b.seg, 1);
    const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, b.f.byteLength, gl.DYNAMIC_DRAW); for (let i = 0; i < 5; i++) { gl.enableVertexAttribArray(1 + i); gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, 80, i * 16); gl.vertexAttribDivisor(1 + i, 1); }
    v = { a, q, buf }; this.VA.set(b, v); b.dirty = true; return v;
  }
  free(b) { const v = this.gl && this.VA.get(b); if (v) { this.gl.deleteVertexArray(v.a); this.gl.deleteBuffer(v.q); this.gl.deleteBuffer(v.buf); this.VA.delete(b); } }
  size() { const d = Math.min(this.q, window.devicePixelRatio || 1), w = Math.max(2, Math.round(this.cv.clientWidth * d)), h = Math.max(2, Math.round(this.cv.clientHeight * d)); if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; } return [w, h, d]; }
  begin(cam, bg, fog = [40, .03], T = 0, sheen = 1) {
    const [w, h, d] = this.size(), { VP, px } = cam.mat(w / h, h); this.VPm = VP; this.st = { w, h, d, VP, px, bg, sh: null, T };
    if (!this.gl) { const g = this.g2; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = css(bg); g.fillRect(0, 0, w, h); return; }
    const gl = this.gl, u = this.u; gl.viewport(0, 0, w, h); gl.clearColor(bg[0], bg[1], bg[2], 1); gl.clearDepth(1); gl.depthMask(true); gl.clear((this.keep ? 0 : gl.COLOR_BUFFER_BIT) | gl.DEPTH_BUFFER_BIT); /* [S2] keep: 먼저 칠한 바탕을 남겨요 */ gl.useProgram(this.P); gl.uniformMatrix4fv(u.VP, false, VP); gl.uniform2f(u.R, w, h); gl.uniform1f(u.T, T); gl.uniform1f(u.PX, px); gl.uniform3fv(u.eye, cam.eye); gl.uniform3f(u.bg, bg[0], bg[1], bg[2]); gl.uniform2fv(u.fog, fog); gl.uniform1f(u.sheen, sheen); gl.uniform1f(u.TW, 0); this.shadow(null); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
  }
  // 뒷벽(z)에 떨어지는 그림자: 같은 실을 빛 방향으로 벽까지 밀어 부드럽게 그려요
  shadow(o) { this.st.sh = o; if (!this.gl) return; const gl = this.gl, u = this.u; if (!o) { gl.uniform4f(u.SH, 0, 0, 0, 0); gl.uniform4f(u.SC, 0, 0, 0, 0); gl.uniform3f(u.LD, 0, 0, -1); return; } gl.uniform4f(u.SH, 1, o.z, o.w, 0); gl.uniform3fv(u.LD, o.dir || [.55, -.42, -1]); gl.uniform4f(u.SC, o.c[0], o.c[1], o.c[2], o.a); }
  // 천의 바탕: 둥근 실처럼 밝고 어둡게 칠하지 않고 고르게
  matte(on) { if (this.gl) this.gl.uniform1f(this.u.sheen, on ? 0 : 1); }
  // 화면 가운데에서 세계 1이 CSS 픽셀로 얼마인지(조금씩 달라질 때마다 다시 짜지 않게 2퍼센트씩 끊어요)
  get ppu() { const s = this.st, v = s.px / Math.max(.05, this.VPm[15]) / s.d; return Math.pow(1.02, Math.round(Math.log(v) / Math.log(1.02))); }
  // 실이 흘러간 만큼(세계 좌표) 꼬임도 옮겨요
  twist(x) { if (this.gl) this.gl.uniform1f(this.u.TW, x % (6.2832 / 56)); }
  depth(on, write = true) { if (!this.gl) return; const gl = this.gl; if (on) { gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(write); } else gl.disable(gl.DEPTH_TEST); }
  // cap을 0으로 주면 이음매를 둥글리지 않아요(그림자에서 겹친 점이 생기지 않게)
  draw(b, cap = b.cap) {
    if (!b.n) return; if (!this.gl) return this.flat(b); if (this.lost) return; const gl = this.gl, v = this.va(b); gl.bindVertexArray(v.a); if (b.dirty) { gl.bindBuffer(gl.ARRAY_BUFFER, v.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, b.f, 0, b.n * 20); b.dirty = false; } gl.uniform1f(this.u.CAP, cap ? 1 : 0); gl.uniform1f(this.u.QD, b.quad ? 1 : 0); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (b.seg + 1) * 2, b.n);
  }
  flat(b) {
    const g = this.g2, S = this.st, f = b.f, sh = S.sh; if (sh && !b.cap) return; const step = b.cap || b.quad ? 1 : Math.max(1, Math.ceil(b.n / 900)), P = (x, y, z) => { if (sh) { const D = sh.dir || [.55, -.42, -1], k = (sh.z - z) / D[2]; x += D[0] * k; y += D[1] * k; z = sh.z; } const M = S.VP, w = M[3] * x + M[7] * y + M[11] * z + M[15]; if (w < .05) return null; return [((M[0] * x + M[4] * y + M[8] * z + M[12]) / w * .5 + .5) * S.w, (.5 - (M[1] * x + M[5] * y + M[9] * z + M[13]) / w * .5) * S.h, w]; }; g.lineCap = b.cap ? 'round' : 'butt';
    for (let n = 0; n < b.n; n += step) { const i = n * 20, A = P(f[i], f[i + 1], f[i + 2]), B = P(f[i + 4], f[i + 5], f[i + 6]); if (!A || !B) continue; if (b.quad) { const E = P(f[i] + f[i + 3], f[i + 1] + f[i + 16], f[i + 2] + f[i + 18]), F = P(f[i + 4] + f[i + 7], f[i + 5] + f[i + 17], f[i + 6] + f[i + 19]); if (!E || !F) continue; g.globalAlpha = (f[i + 11] + f[i + 15]) / 2; g.fillStyle = css([(f[i + 8] + f[i + 12]) / 2, (f[i + 9] + f[i + 13]) / 2, (f[i + 10] + f[i + 14]) / 2]); g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...F); g.lineTo(...E); g.fill(); continue; } const w = f[i + 3] * S.px / ((A[2] + B[2]) / 2) * (sh ? 1.5 : 1); g.lineWidth = Math.max(1, w); g.globalAlpha = Math.min(1, (f[i + 11] + f[i + 15]) / 2 * (b.cap ? 1 : Math.min(1, .35 + w)) * (sh ? sh.a : 1)); const c = sh ? sh.c : [(f[i + 8] + f[i + 12]) / 2, (f[i + 9] + f[i + 13]) / 2, (f[i + 10] + f[i + 14]) / 2]; g.strokeStyle = css(c); g.beginPath(); g.moveTo(A[0], A[1]); if (f[i + 16]) g.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + f[i + 16] * 2 * S.px / A[2], B[0], B[1]); else g.lineTo(B[0], B[1]); g.stroke(); } g.globalAlpha = 1;
  }
  // 세계 좌표 → 화면(CSS 픽셀)
  spot(x, y, z) { const M = this.VPm; if (!M) return null; const w = M[3] * x + M[7] * y + M[11] * z + M[15]; if (w < .05) return null; const W = this.cv.clientWidth, H = this.cv.clientHeight; return { x: ((M[0] * x + M[4] * y + M[8] * z + M[12]) / w * .5 + .5) * W, y: (.5 - (M[1] * x + M[5] * y + M[9] * z + M[13]) / w * .5) * H, w }; }
}
const css = (c) => `rgb(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)})`;

const N3 = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, X3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], D3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// 카메라: eye·at·fov를 목표(to)로 부드럽게. off는 화면에서 그림이 놓일 자리(글이 덮는 만큼 옆이나 위로)
export class Cam {
  constructor() { this.eye = [0, 0, 6]; this.at = [0, 0, 0]; this.up = [0, 1, 0]; this.fov = .8; this.off = [0, 0]; this.to = null; }
  set(o) { Object.assign(this, { eye: o.eye.slice(), at: o.at.slice(), fov: o.fov || this.fov, off: (o.off || [0, 0]).slice() }); this.to = null; return this; }
  go(o) { this.to = o; }
  step(dt, k = 2.6) { const o = this.to; if (!o) return false; const e = 1 - Math.exp(-dt * k); let d = 0; for (const n of ['eye', 'at', 'off']) if (o[n]) for (let i = 0; i < this[n].length; i++) { const x = (o[n][i] - this[n][i]); this[n][i] += x * e; d += Math.abs(x); } if (o.fov) { d += Math.abs(o.fov - this.fov); this.fov += (o.fov - this.fov) * e; } return d > .002; }
  basis() { const z = N3([this.eye[0] - this.at[0], this.eye[1] - this.at[1], this.eye[2] - this.at[2]]), x = N3(X3(this.up, z)); return { x, y: X3(z, x), z }; }
  mat(asp, h) {
    const e = this.eye, { x, y, z } = this.basis(), V = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -D3(x, e), -D3(y, e), -D3(z, e), 1], f = 1 / Math.tan(this.fov / 2), n = .05, F = 300, Q = [f / asp, 0, 0, 0, 0, f, 0, 0, -this.off[0], -this.off[1], (F + n) / (n - F), -1, 0, 0, 2 * F * n / (n - F), 0], M = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let k = 0; for (let i = 0; i < 4; i++) k += Q[i * 4 + r] * V[c * 4 + i]; M[c * 4 + r] = k; } this.asp = asp; return { VP: M, px: f * h / 2 };
  }
  // 화면 자리(0~1) → z=깊이인 평면 위의 세계 좌표
  hit(u, v, z0 = 0) { const { x, y, z } = this.basis(), f = Math.tan(this.fov / 2), a = (u * 2 - 1 - this.off[0]) * f * this.asp, b = (1 - v * 2 - this.off[1]) * f, d = [x[0] * a + y[0] * b - z[0], x[1] * a + y[1] * b - z[1], x[2] * a + y[2] * b - z[2]], t = (z0 - this.eye[2]) / d[2]; return [this.eye[0] + d[0] * t, this.eye[1] + d[1] * t, z0]; }
}
