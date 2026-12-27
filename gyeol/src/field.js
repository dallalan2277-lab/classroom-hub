// 결 그리기. 보이는 것은 모두 곡에서 계산한다: 줄 = 그때의 화음 구성음(모든 옥타브), 색 = 화음, 띠의 폭 = 줄 사이의 음정, 위아래 가장자리 = 셈여림.
// WebGL로 그리되, 안 되는 PC에서는 같은 것을 Canvas 2D로 그린다(?2d로 시험).
import * as M from './music.js';

// 화음 일곱의 물감 [짙은, 가운데, 도드라진]. 사슬에서 이웃한 화음(음 두 개를 함께 쓴다)은 색도 이웃한다
export const INKS = [
  ['#10345c', '#1f7396', '#f0a63a'],  // I
  ['#565012', '#b09c2c', '#d9652c'],  // ii
  ['#46224f', '#96578f', '#e58a6b'],  // iii
  ['#1b4f37', '#679a4b', '#efbf49'],  // IV
  ['#7a1322', '#de4b2f', '#f2a984'],  // V
  ['#0d454c', '#2b8b80', '#f1b64a'],  // vi
  ['#642a10', '#cb7327', '#7c2843'],  // vii°
];
export const CREAM = '#f2ead9', PAPER = '#f7f2e7';
// 한 줄에서 다음 줄까지의 띠 짜임(셋이 되풀이). [폭, 물감 0 짙은 1 가운데 2 도드라진 3 밝은(줄) 4 옅은, 색이 바뀌는 차례 0…1]
// 밝은 실은 화음 구성음이 지나는 자리에만 쓴다. 화면에서 밝은 실 = 잡아당길 수 있는 줄
const BANDS = [
  [[.055, 3, .5], [.06, 0, .42], [.22, 1, .2], [.035, 2, .7], [.13, 0, .55], [.26, 1, .85], [.04, 4, .3], [.12, 1, .1], [.06, 0, .48], [.055, 3, .5]],
  [[.055, 3, .5], [.06, 0, .58], [.15, 2, .75], [.04, 0, .25], [.25, 4, .4], [.05, 0, .15], [.22, 1, .6], [.07, 2, .35], [.06, 0, .52], [.055, 3, .5]],
  [[.055, 3, .5], [.06, 0, .46], [.28, 0, .8], [.035, 2, .35], [.13, 1, .12], [.05, 4, .65], [.19, 1, .28], [.06, 0, .7], [.06, 0, .5], [.055, 3, .5]],
].map(L => { let a = 0; const s = L.reduce((x, b) => x + b[0], 0); return L.map(([w, c, th]) => { const r = { a: a / s, b: (a + w) / s, c, th }; a += w; return r; }); });
// 인쇄용: 띠를 가는 실로 다시 나누어 실마다 색이 바뀌는 자리를 달리한다
const FINE = BANDS.map((L, k) => L.flatMap((b, q) => { if (b.c === 3) return [b]; const n = Math.max(1, Math.round((b.b - b.a) * 30)); return Array.from({ length: n }, (_, i) => { const r = Math.sin((k * 97 + q * 31 + i * 7.3) * 12.9898) * 4375.85, y = r - Math.floor(r); return { a: b.a + (b.b - b.a) * i / n, b: b.a + (b.b - b.a) * (i + 1) / n, c: b.c, th: M.clamp(b.th + (y - .5) * .5, .05, .95) }; }); }));
export const pale = m => { const a = hex(m), b = hex(CREAM); return `rgb(${a.map((v, i) => Math.round((v * .42 + b[i] * .58) * 255)).join()})`; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const J0 = -5, JN = 13, SUB = 6, CPT = 2;                       // 그릴 줄의 범위, 줄 사이 나눔, 틱마다 세로 칸 수
const quint = t => t * t * t * (t * (t * 6 - 15) + 10);

const VS = `
attribute float r; attribute vec4 a0,a1,a2,b0,b1,b2;
uniform vec4 V; uniform float J0,SUB,fly,play,amp,time; uniform mat4 M;
varying float phi,mixv,yy,tt; varying vec2 edge; varying vec3 Ad,Am,Aa,Bd,Bm,Ba; varying float dep,near;
uniform vec3 P[21]; uniform float GO,ZS,FAR;
vec3 ink(float c,int k){int i=int(c+.5)*3+k; for(int q=0;q<21;q++) if(q==i) return P[q]; return P[0];}
float st(vec3 p,float j){float o=floor(j/3.); float k=j-o*3.; return (k<.5?p.x:k<1.5?p.y:p.z)+7.*o;}
void main(){
  float side=mod(r,2.); float row=(r-side)/2.;
  vec4 c0=side<.5?a0:b0, c1=side<.5?a1:b1, c2=side<.5?a2:b2;
  phi=J0+row/SUB; float j=floor(phi+.0001); float f=phi-j;
  float y=mix(st(c0.xyz,j),st(c0.xyz,j+1.),f);
  for(int k=0;k<2;k++){ float m=k==0?c2.x:c2.y; if(m>-50.){ float d=y-m; y+=d/sqrt(d*d+.12)*.34*exp(-abs(d)*.8); } }
  float t=c1.w, dt=t-play; near=exp(-dt*dt*.09);
  y+=amp*near*.1*sin(phi*6.2831*1.+time*26.)*sin(time*9.+phi);
  yy=y; tt=t; mixv=side<.5?a1.z:(a1.x==b1.x&&a1.y==b1.y)?b1.z:(a1.z<.5?0.:1.); edge=c2.zw;
  Ad=ink(a1.x,0);Am=ink(a1.x,1);Aa=ink(a1.x,2);Bd=ink(a1.y,0);Bm=ink(a1.y,1);Ba=ink(a1.y,2);
  vec2 q=vec2((t-V.x)/(V.y-V.x)*2.-1.,(y-V.z)/(V.w-V.z)*2.-1.);
  dep=0.;
  if(abs(fly)<.5) gl_Position=vec4(q,0.,1.);
  else {                                        // 협곡: 높이는 그대로 음높이, 벽 사이는 셈여림, 길이 휘는 만큼이 집에서 떠난 만큼
    float u=max(0.,y+9.)/24., go=sin((c0.x+c0.y+c0.z-6.)*.897598)*GO;
    vec3 w=vec3(go+fly*(1.6+c0.w*5.+u*u*9.),y,-(t-play)*ZS); dep=clamp((t-play)/FAR,0.,1.);
    gl_Position=M*vec4(w,1.);
  }
}`;
const FS = `
precision mediump float;
varying highp float phi,tt; varying float mixv,yy; varying vec2 edge; varying vec3 Ad,Am,Aa,Bd,Bm,Ba; varying float dep,near;
uniform sampler2D T; uniform vec3 cream,paper; uniform float soft;
void main(){
  highp float f=fract(phi), w=f*(1.-f)*4.; w*=w;
  highp float ph=phi+w*(.035*sin(tt*.41+phi*2.3)+.022*sin(tt*.93-phi*4.1)+.012*sin(tt*2.3+phi*9.));
  vec4 k=texture2D(T,vec2(ph/3.,.5));
  highp float yarn=fract(sin(floor(phi*26.)*12.9898)*4375.85);
  float th=clamp(k.a+(yarn-.5)*.3,.04,.96), m=smoothstep(th-soft,th+soft,mixv);
  vec3 a=cream*(1.-k.r-k.g-k.b)+Ad*k.r+Am*k.g+Aa*k.b, b=cream*(1.-k.r-k.g-k.b)+Bd*k.r+Bm*k.g+Ba*k.b;
  vec3 c=mix(a,b,m); c*=.965+.07*yarn; c+=near*.05;
  float o=max(smoothstep(-.03,.03,yy-edge.x),smoothstep(-.03,.03,edge.y-yy));
  gl_FragColor=vec4(mix(mix(c,paper,o),paper,smoothstep(.45,1.,dep)),1.);
}`;

export class Field {
  constructor(canvas, { force2d } = {}) {
    this.cv = canvas; this.view = { t0: 0, t1: 128, y0: -9.4, y1: 15 }; this.dirty = true; this.cur = null; this.amp = 0; this.playT = -99;
    if (!force2d) try { this.initGL(); } catch (e) { this.gl = null; }
    if (!this.gl) this.plain(); const cv = this.cv;
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; this.wait(); });
    cv.addEventListener('webglcontextrestored', () => { if (cv !== this.cv) return; clearTimeout(this.to); this.lost = false; try { this.initGL(); } catch (e) { this.gl = null; } if (!this.gl) this.plain(); this.fresh(); });
  }
  // 그림 장치를 빼앗겼을 때: 잠깐 기다려도 돌아오지 않으면(보이는 동안만 센다) 보통 그리기로 바꾼다
  wait() { clearTimeout(this.to); this.to = setTimeout(() => { if (!this.lost) return; if (document.hidden) { this.wait(); return; } this.lost = false; this.plain(); this.fresh(); }, 1200); }
  fresh() { this.up = this.dirty = true; if (this.onfresh) this.onfresh(); }
  // WebGL을 한 번 만진 캔버스에서는 2D를 얻을 수 없으므로 새 캔버스로 갈아 끼운다
  plain() { this.gl = null; let g = null; try { g = this.cv.getContext('2d', { alpha: false }); } catch (e) { /* 아래에서 새로 만든다 */ } if (!g) { const c = this.cv.cloneNode(false); this.cv.replaceWith(c); this.cv = c; g = c.getContext('2d', { alpha: false }); } this.g = g; }
  initGL() {
    const o = { alpha: false, antialias: true, depth: true, powerPreference: 'low-power' }, gl = this.cv.getContext('webgl2', o) || this.cv.getContext('webgl', o); if (!gl) return;
    const two = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext, X = two ? null : gl.getExtension('ANGLE_instanced_arrays'); if (!two && !X) throw 0;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); ['r', 'a0', 'a1', 'a2', 'b0', 'b1', 'b2'].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    gl.useProgram(p); this.U = n => (this.u[n] = this.u[n] || gl.getUniformLocation(p, n)); this.u = {};
    const n = ((JN) * SUB + 1) * 2, r = new Float32Array(n); for (let i = 0; i < n; i++) r[i] = i; this.nr = n;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, r, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 1, gl.FLOAT, false, 0, 0);
    this.cb = gl.createBuffer(); this.div = (i, d) => (two ? gl.vertexAttribDivisor(i, d) : X.vertexAttribDivisorANGLE(i, d)); this.inst = (a, b, c, d) => (two ? gl.drawArraysInstanced(a, b, c, d) : X.drawArraysInstancedANGLE(a, b, c, d));
    // 띠 짜임을 그림 하나로(빨강 짙은·초록 가운데·파랑 도드라진·투명도 색이 바뀌는 차례). 크게도 작게도 매끈하게 보인다
    const W = 1024, px = new Uint8Array(W * 4), acc = new Float32Array(4), SS = 8;
    for (let x = 0; x < W; x++) { acc.fill(0); for (let q = 0; q < SS; q++) { const v = (x + (q + .5) / SS) / W * 3, i = Math.min(2, Math.floor(v)), f = v - i, b = BANDS[i].find(b => f < b.b) || BANDS[i][9]; if (b.c < 3) acc[b.c]++; else if (b.c === 4) acc[1] += .42; acc[3] += b.th; } for (let c = 0; c < 4; c++) px[x * 4 + c] = Math.round(acc[c] / SS * 255); }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const A = gl.getExtension('EXT_texture_filter_anisotropic'); if (A) gl.texParameterf(gl.TEXTURE_2D, A.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    gl.uniform3fv(this.U('P'), new Float32Array(INKS.flatMap(k => k.flatMap(hex)))); gl.uniform3fv(this.U('cream'), hex(CREAM)); gl.uniform3fv(this.U('paper'), hex(PAPER)); gl.uniform1f(this.U('J0'), J0); gl.uniform1f(this.U('SUB'), SUB);
    this.gl = gl; this.cols = 0;
  }
  size(w, h, dpr) { this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * dpr); this.w = w; this.h = h; this.dpr = dpr; this.dirty = true; }

  /* ----- 곡 → 세로 칸들의 목표 자리 ----- */
  set(song, comp, still) {
    const n = comp.end * CPT + 1, G = comp.G, sp = G.sp, F = 12;
    // 줄마다 자리가 바뀌는 때
    const ch = [0, 1, 2].map(i => { const L = [[0, G.at(0).p[i]]]; for (let t = 1; t < comp.end; t++) { const v = G.at(t).p[i]; if (v !== L[L.length - 1][1]) L.push([t, v]); } return L; });
    const T = this.tgt && this.tgt.length === n * F ? this.tgt : new Float32Array(n * F), at = [0, 0, 0]; let k = 0;
    const mel = comp.lead.map(L => { const a = new Float32Array(n).fill(-99); L.forEach((x, q) => { const nx = L[q + 1]; for (let c = x.t * CPT; c <= (x.t + x.d) * CPT && c < n; c++) { let v = x.s; const left = x.t + x.d - c / CPT; if (nx && nx.t === x.t + x.d && left < .7) v = x.s + (nx.s - x.s) * quint((.7 - left) / 1.4); else if (q && L[q - 1].t + L[q - 1].d === x.t && c / CPT - x.t < .7) v = L[q - 1].s + (x.s - L[q - 1].s) * quint((c / CPT - x.t + .7) / 1.4); a[c] = v; } }); return a; });
    for (let c = 0; c < n; c++) {
      const t = c / CPT, o = c * F;
      for (let i = 0; i < 3; i++) { const L = ch[i]; while (at[i] + 1 < L.length && L[at[i] + 1][0] <= t) at[i]++; let v = L[at[i]][1]; const w = 1.7, a = L[at[i]], b = L[at[i] + 1]; if (at[i] && t - a[0] < w) v = L[at[i] - 1][1] + (a[1] - L[at[i] - 1][1]) * quint((t - a[0] + w) / (2 * w)); if (b && b[0] - t < w) v += (b[1] - a[1]) * quint((t - b[0] + w) / (2 * w)); T[o + i] = v; }
      while (k + 1 < sp.length && sp[k + 1].t0 <= t) k++;
      const S = sp[k], w = 1.9, R = M.rootOf(S.c.h); let A = R, B = R, m = 0;
      if (k && t - S.t0 < w) { A = M.rootOf(sp[k - 1].c.h); m = (t - S.t0 + w) / (2 * w); } else if (sp[k + 1] && S.t1 - t < w) { B = M.rootOf(sp[k + 1].c.h); m = (w - (S.t1 - t)) / (2 * w); }
      const d = M.dynAt(song, t);
      T[o + 3] = d; T[o + 4] = A; T[o + 5] = B; T[o + 6] = m; T[o + 7] = t; T[o + 8] = mel[0][c]; T[o + 9] = mel[1][c]; T[o + 10] = 11.2 + d * 3.6; T[o + 11] = -6.4 - d * 3;
    }
    this.comp = comp; this.song = song;
    if (!this.cur || this.cur.length !== T.length || still) { this.cur = new Float32Array(T); this.vel = new Float32Array(n * 3); this.moving = false; } else this.moving = true;
    this.tgt = T; this.n = n; this.up = true; this.dirty = true;
  }
  // 잡은 줄이 손을 따라 휘는 만큼(잡은 칸 안에서만 가득, 밖으로 갈수록 사라진다)
  bend(b) { this.hold = b; this.moving = true; this.dirty = true; }
  step(dt) {                                                  // 줄이 새 자리로 미끄러져 간다. 만진 곳에서 먼 칸일수록 조금 늦다
    if (!this.moving && !this.hold) return; const F = 12, c = this.cur, T = this.tgt, V = this.vel, b = this.hold; let live = false; dt = Math.min(dt, .034);
    const a = Math.max(0, Math.floor(this.view.t0 * CPT) - 4), z = Math.min(this.n, Math.ceil(this.view.t1 * CPT) + 4);
    for (let q = 0; q < this.n; q++) { const o = q * F, vis = q >= a && q < z;
      for (let i = 0; i < 3; i++) { let g = T[o + i]; if (b && b.i === i) { const t = q / CPT, e = Math.min(1, Math.max(0, Math.min((t - b.t0 + 1.6) / 3.2, (b.t1 - t + 1.6) / 3.2))); g += b.dy * quint(e); }
        if (!vis) { c[o + i] = g; V[q * 3 + i] = 0; continue; } const x = c[o + i] - g; if (Math.abs(x) < .002 && Math.abs(V[q * 3 + i]) < .01) { c[o + i] = g; V[q * 3 + i] = 0; continue; }
        const K = 420, D = 30; V[q * 3 + i] += (-K * x - D * V[q * 3 + i]) * dt; c[o + i] += V[q * 3 + i] * dt; live = true; }
      for (let i = 3; i < 12; i++) { const m = (i === 8 || i === 9); if (m && c[o + i] > -50 && T[o + i] > -50 && Math.abs(c[o + i] - T[o + i]) > .01) { c[o + i] += (T[o + i] - c[o + i]) * Math.min(1, dt * 22); live = true; } else if ((i === 3 || i > 9) && Math.abs(c[o + i] - T[o + i]) > .004) { c[o + i] += (T[o + i] - c[o + i]) * Math.min(1, dt * 16); live = true; } else c[o + i] = T[o + i]; } }
    this.moving = live; this.up = true; this.dirty = true;
  }
  // 그 자리의 결(움직이는 중인 값 그대로)
  col(t) { const q = M.clamp(Math.round(t * CPT), 0, this.n - 1) * 12; return [this.cur[q], this.cur[q + 1], this.cur[q + 2]]; }

  draw(now = 0) {
    if (this.lost) return; this.dirty = false; const v = this.view; if (!this.gl) return this.draw2(v);
    const gl = this.gl, S = 48; gl.viewport(0, 0, this.cv.width, this.cv.height); gl.bindBuffer(gl.ARRAY_BUFFER, this.cb);
    if (this.up) { if (this.cols !== this.n) { gl.bufferData(gl.ARRAY_BUFFER, this.cur, gl.DYNAMIC_DRAW); this.cols = this.n; } else gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.cur); this.up = false; }
    const a = M.clamp(Math.floor(v.t0 * CPT) - 1, 0, this.n - 2), z = M.clamp(Math.ceil(v.t1 * CPT) + 1, 1, this.n - 1);
    for (let i = 0; i < 6; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, S, a * S + (i % 3) * 16 + (i > 2 ? S : 0)); this.div(i + 1, 1); }
    const p = hex(PAPER); gl.clearColor(p[0], p[1], p[2], 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform4f(this.U('V'), v.t0, v.t1, v.y0, v.y1); gl.uniform1f(this.U('play'), this.playT); gl.uniform1f(this.U('amp'), this.amp); gl.uniform1f(this.U('time'), now % 1000); gl.uniform1f(this.U('soft'), Math.min(.08, .5 * (v.t1 - v.t0) / this.cv.width / 3.8 * 2 + .004));
    this.inst(gl.TRIANGLE_STRIP, 0, this.nr, z - a);
  }
  /* ----- 협곡(펼쳐 보기) ----- */
  drawFly(m, play, o) {
    if (this.lost || !this.gl) return; const gl = this.gl, S = 48; gl.viewport(0, 0, this.cv.width, this.cv.height); gl.bindBuffer(gl.ARRAY_BUFFER, this.cb); if (this.up) { if (this.cols !== this.n) { gl.bufferData(gl.ARRAY_BUFFER, this.cur, gl.DYNAMIC_DRAW); this.cols = this.n; } else gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.cur); this.up = false; }
    const a = M.clamp(Math.floor((play - 14) * CPT), 0, this.n - 2), z = M.clamp(Math.ceil((play + o.far) * CPT) + 1, 1, this.n - 1), p = hex(PAPER); gl.clearColor(p[0], p[1], p[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if (z <= a) return;
    for (let i = 0; i < 6; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, S, a * S + (i % 3) * 16 + (i > 2 ? S : 0)); this.div(i + 1, 1); }
    gl.enable(gl.DEPTH_TEST); gl.uniformMatrix4fv(this.U('M'), false, m); gl.uniform1f(this.U('GO'), o.go); gl.uniform1f(this.U('ZS'), o.zs); gl.uniform1f(this.U('FAR'), o.far); gl.uniform1f(this.U('play'), play); gl.uniform1f(this.U('amp'), 0); gl.uniform1f(this.U('soft'), .02);
    for (const w of [-1, 1]) { gl.uniform1f(this.U('fly'), w); this.inst(gl.TRIANGLE_STRIP, 0, this.nr, z - a); } gl.uniform1f(this.U('fly'), 0); gl.disable(gl.DEPTH_TEST);
  }
  draw2(v) {
    const g = this.g, W = this.cv.width, H = this.cv.height, F = 12, c = this.cur, X = t => (t - v.t0) / (v.t1 - v.t0) * W, Y = y => H - (y - v.y0) / (v.y1 - v.y0) * H; g.fillStyle = PAPER; g.fillRect(0, 0, W, H);
    const a = M.clamp(Math.floor(v.t0 * CPT) - 1, 0, this.n - 1), z = M.clamp(Math.ceil(v.t1 * CPT) + 1, 1, this.n - 1), st = Math.max(1, Math.round((z - a) / 150)), pos = (q, phi) => { const p = [c[q * F], c[q * F + 1], c[q * F + 2]]; let y = M.yIn(p, phi); for (const k of [8, 9]) { const m = c[q * F + k]; if (m > -50) { const d = y - m; y += d / Math.sqrt(d * d + .12) * .34 * Math.exp(-Math.abs(d) * .8); } } return Y(y); };
    const Q = []; for (let q = a; q < z; q += st) Q.push(q); Q.push(z);
    // 같은 색이 이어지는 만큼씩 띠를 채운다
    for (let j = J0; j < J0 + JN; j++) for (const b of (this.fine ? FINE : BANDS)[M.mod(j, 3)]) { let s = 0; const root = q => (c[q * F + 6] > b.th ? c[q * F + 5] : c[q * F + 4]); while (s < Q.length - 1) { const r = b.c === 3 ? 0 : root(Q[s]); let e = s + 1; while (e < Q.length - 1 && (b.c === 3 || root(Q[e]) === r)) e++; g.fillStyle = b.c === 3 ? CREAM : b.c === 4 ? pale(INKS[r][1]) : INKS[r][b.c]; g.beginPath(); for (let i = s; i <= e; i++) g.lineTo(X(Q[i] / CPT) + (i === e ? .6 : 0), pos(Q[i], j + b.a)); for (let i = e; i >= s; i--) g.lineTo(X(Q[i] / CPT) + (i === e ? .6 : 0), pos(Q[i], j + b.b) - 1); g.fill(); s = e; } }
    g.fillStyle = PAPER; for (const k of [10, 11]) { g.beginPath(); for (const q of Q) g.lineTo(X(q / CPT), Y(c[q * F + k])); g.lineTo(W, k === 10 ? 0 : H); g.lineTo(0, k === 10 ? 0 : H); g.fill(); }
  }
}
