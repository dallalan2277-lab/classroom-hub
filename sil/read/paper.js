// 판화 꼭두각시: 옛 판화에서 윤곽대로 오린 종이가 빛나는 실에 매달려요. 종이는 그물로 휘고, 촛불을 받아요.
import { cl, mix, program, set, buf, at, off, sm } from '../js/gl.js'; import { rnd } from '../js/shape.js'; import { F } from '../js/weave.js';
const cache = {}, got = {}; // got 다 받은 그림
export const load = (src) => cache[src] || (cache[src] = new Promise((ok, no) => { const im = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => ok(got[src] = im)); im.onerror = () => { delete cache[src]; no(new Error(src)); }; im.src = src; }));
// 종이 한 장: 그림 묶음(1024×1024 같은 2의 거듭제곱)에서 uv 네모 [왼, 위, 오른, 아래](픽셀)를 nx×ny 칸 그물로
export class Sheet {
  constructor(gl, rect, W, H, nx, ny) { this.nx = nx; this.ny = ny; const n = (nx + 1) * (ny + 1); this.v = new Float32Array(n * 6); const uv = new Float32Array(n * 2), I = []; let k = 0; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { uv[k++] = mix(rect[0], rect[2], i / nx) / W; uv[k++] = mix(rect[1], rect[3], j / ny) / H; if (i < nx && j < ny) { const a = j * (nx + 1) + i; I.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); } } this.uv = uv; this.I = new Uint16Array(I); this.n = I.length; this.wake(gl); this.rc = [rect[0] / W, rect[1] / H, rect[2] / W, rect[3] / H]; this.lit = 1; this.on = 1; this.warm = 0; }
  // 그림 장치에 올려요. 화면이 새로 만들어지면(가벼운 화면, 끊겼다 돌아온 그림 장치) 자세는 그대로 두고 다시 올려요
  wake(gl) { this.gl = gl; this.b = buf(gl, this.v, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.ub = buf(gl, this.uv); this.ib = buf(gl, this.I, gl.ELEMENT_ARRAY_BUFFER); }
  // f(s, t, 담을 곳): 종이 위의 자리(왼쪽 위가 0,0)를 세상의 자리로
  shape(f) { const { nx, ny, v } = this, o = [0, 0, 0], w = nx + 1; for (let j = 0, k = 0; j <= ny; j++) for (let i = 0; i <= nx; i++, k += 6) { f(i / nx, j / ny, o); v[k] = o[0]; v[k + 1] = o[1]; v[k + 2] = o[2]; }
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const k = (j * w + i) * 6, l = (j * w + Math.max(0, i - 1)) * 6, r = (j * w + Math.min(nx, i + 1)) * 6, u = (Math.max(0, j - 1) * w + i) * 6, d = (Math.min(ny, j + 1) * w + i) * 6, ax = v[r] - v[l], ay = v[r + 1] - v[l + 1], az = v[r + 2] - v[l + 2], bx = v[u] - v[d], by = v[u + 1] - v[d + 1], bz = v[u + 2] - v[d + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, h = Math.hypot(x, y, z) || 1; v[k + 3] = x / h; v[k + 4] = y / h; v[k + 5] = z / h; }
    this.dirty = true; }
  free() { const { gl } = this; for (const b of [this.b, this.ub, this.ib]) gl.deleteBuffer(b); }
}
export class Paper {
  // who 인형(church.js, score.js, singer.js). p 올라온 정도(0~1), want 가려는 정도, tied 당기는 손에 묶여 바로 따라감
  constructor(who) { this.who = who; this.p = this.want = 0; this.shake = 0; this.ready = this.fail = false; this.s = null; }
  // 무대에 올려요. W 엔진의 직물(실을 그리는 데 같이 써요), light 가장 가벼운 화면이면 그림자를 빼요
  take(stage, W, light, wake = () => {}) { // wake 그림이 오거나 못 왔을 때 화면을 다시 그리게 해요(움직임 줄이기에서는 저절로 다시 그리지 않아요)
    this.drop(); const gl = this.gl = stage.gl, { who } = this; this.s = stage; this.W = W; this.light = light; this.P = program(gl, VS, FS, ['p', 'n', 'u']); if (this.ready) for (const s of who.sheets) s.wake(gl); if (who.yarn) this.y = [who.yarn.B, who.yarn.D].map((v) => buf(gl, v, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW));
    const put = (im) => { if (this.s !== stage) return; this.paint(im); if (!this.ready) who.build((r, nx, ny) => new Sheet(gl, r, im.width, im.height, nx, ny)); this.ready = true; wake(); }; if (got[who.src]) put(got[who.src]); else load(who.src).then(put, () => { this.fail = true; if (this.s === stage) wake(); });
  }
  paint(im) { const { gl } = this, t = this.tx = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }
  // 무대에서 내려요
  drop() { if (!this.s) return; const { gl } = this; if (!gl.isContextLost()) { gl.deleteProgram(this.P.p); if (this.tx) gl.deleteTexture(this.tx); if (this.ready) for (const s of this.who.sheets) s.free(); if (this.y) for (const b of this.y) gl.deleteBuffer(b); } this.s = this.tx = this.y = null; }
  step(dt, t, still) { if (!this.ready) return; if (still || this.tied) this.p = this.want; else this.p = this.want > this.p ? Math.min(this.want, this.p + dt * .7) : Math.max(this.want, this.p - dt * .85); this.who.step(dt, t, still); this.who.pose(t, still); }
  // 매달린 실과 종이. on(y)는 실 한 가닥이 서 있던 줄 위의 x, col은 그 실의 색이에요. 실은 모두 그 한 가닥에서 갈라져 나와 저마다의 매듭으로 가고, 종이는 아래에서 실에 끌려 올라오며 빛을 받아요
  draw(on, col) {
    const { gl, W, s, who } = this, C = s.C, p = this.p, e = p * p * (3 - 2 * p), drop = who.drop, c = [mix(col[0], 1, e * .75), mix(col[1], .86, e * .75), mix(col[2], .62, e * .75)], k = sm(.1, .8, p), top = who.at[1] + 12 * (C.far || 1.9); this.shake *= .94; W.ln = 0; if (!this.ready || p <= 0) return;
    for (const q of who.pins()) { const y = q.p[1] - (1 - e) * drop, x = mix(on(y), q.p[0], k), tx = mix(on(top), q.p[0] * .92 + q.p[1] * .04 + (q.x || 0), k); for (let i = 0; i < (q.n || 2) && W.ln < 110; i++) W.lead(W.ln++, [x, y, q.p[2] * k], [tx + i * .015 * k, top, q.p[2] * .5 * k], (q.b == null ? .55 : q.b) * sm(.12, .7, p), c, -1.1 * k, this.shake * (.4 + rnd(i, 2)) * .5 + (q.v || 0)); }
    const lead = () => { W.draw({ VP: C.VP, RES: [s.w, s.h], PX: C.px, WD: [.0112, .0112], T0: .5, GV: [0, 0, 0], EY: C.eye, FADE: 0, HAND: 1, DM: 0, TX: 0, PA: 0, PB: 0, MX: 0, PG: 1, PR: [0, 0, 1, 1], KW: [0, 0], KK: [0, 0] }); W.ln = 0; }; lead();
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tx); gl.useProgram(this.P.p); off(gl);
    const base = { VP: C.VP, T: 0, EY: C.eye, FD: sm(.10, .85, p), LP: who.lamp, G: who.gain ? who.gain() : 1, L2: who.lights ? who.lights() : [0, 0, 1, 0], OF: [0, -(1 - e) * drop, 0] };
    const put = (q, sh) => { if (q.on <= .003) return; if (q.dirty) { gl.bindBuffer(gl.ARRAY_BUFFER, q.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, q.v); q.dirty = false; } at(gl, 0, q.b, 3, 24, 0); at(gl, 1, q.b, 3, 24, 12); at(gl, 2, q.ub, 2); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, q.ib); const d = q.depth == null ? .16 : q.depth; set(gl, this.P, { ...base, SH: sh, RC: q.rc, ON: q.on, LT: q.lit, WM: q.warm, FB: q.dusk || [2, 3], TN: q.tint || [1, 1, 1], L2: q.lamps || base.L2, OF: sh ? [base.OF[0] + d * .8, base.OF[1] - d, base.OF[2] - .05] : base.OF }); gl.drawElements(gl.TRIANGLES, q.n, gl.UNSIGNED_SHORT, 0); };
    for (const q of who.sheets) { if (q.shade !== false && !this.light) put(q, 1); put(q, 0); } off(gl); if (who.weave) this.yarn(who, C, sm(.10, .85, p), (e - 1) * drop); if (who.string) { for (const q of who.string()) if (W.ln < 110) W.lead(W.ln++, [q.p[0], q.p[1] - (1 - e) * drop, q.p[2]], [q.q[0], q.q[1] - (1 - e) * drop, q.q[2]], q.b, col, 0, 0); if (W.ln) lead(); }
  }
  // 실로 지은 것(yarn.js). 엔진의 실 그리는 법을 같이 써요. 느린 기기에서는 실의 수를 줄이고 그만큼 굵게 해요
  yarn(who, C, on, dy) {
    const { gl, W, s, y: [b, d] } = this, Y = who.yarn; who.weave(W.N >= 2800 ? 1 : W.N >= 1700 ? .72 : .5, this.shake * .5); if (!Y.i || on <= .003) return; const VP = Array.from(C.VP); for (let k = 0; k < 4; k++) VP[12 + k] += VP[4 + k] * dy;
    gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, Y.B.subarray(0, Y.i * F)); gl.bindBuffer(gl.ARRAY_BUFFER, d); gl.bufferSubData(gl.ARRAY_BUFFER, 0, Y.D.subarray(0, Y.i * 4));
    gl.useProgram(W.P.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); set(gl, W.P, { VP, RES: [s.w, s.h], PX: C.px, WD: [.0112, .0112], T0: .5, GV: [0, 0, 0], EY: C.eye, FADE: on, DM: 0, TX: 0, PA: 0, PB: 0, MX: 0, PG: 1, PR: [0, 0, 1, 1], KW: [0, 0], KK: [0, 0], SW: [0, 0, 0, 0] });
    W.bind(b, b, d); W.ia.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 26, Y.i); for (let i = 0; i < 8; i++) { W.ia.vertexAttribDivisorANGLE(i, 0); gl.disableVertexAttribArray(i); }
  }
}
const VS = `precision highp float; attribute vec3 p,n; attribute vec2 u; uniform mat4 VP; uniform vec3 OF; varying vec2 vu; varying vec3 vn,vp; void main(){ vu=u; vn=n; vp=p+OF; gl_Position=VP*vec4(vp,1.); }`;
// 종이: 잉크 선은 그대로 두고, 휜 자리마다 촛불을 다르게 받아요. 자른 가장자리는 얇게 빛나요
const FS = `precision highp float; varying vec2 vu; varying vec3 vn,vp; uniform sampler2D T; uniform vec3 EY,LP,TN; uniform vec4 L2,RC; uniform vec2 FB; uniform float SH,ON,LT,FD,G,WM;
vec3 film(vec3 x){x=max(x,0.);return pow((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),vec3(.4545));}
void main(){ float up=1.-smoothstep(FB.x,FB.y,(vu.y-RC.y)/(RC.w-RC.y)); if(SH>.5){ vec2 q=min(vu-RC.xy,RC.zw-vu)*vec2(2048.,1024.); float a=texture2D(T,vu,3.2).a*smoothstep(0.,9.,min(q.x,q.y)); gl_FragColor=vec4(0.,0.,0.,a*.55*ON*up); return; }
  vec4 t=texture2D(T,vu,-.6); if(t.a<.01) discard; vec3 c=t.rgb/max(t.a,.01); c=c*c; vec3 n=normalize(vn),l=LP-vp; float r=length(l); l/=r; float d=dot(n,l); d=d*.5+.5; d=d*d*1.35; float f=60./(24.+r*r*.55); vec3 w=mix(vec3(1.,.80,.55),vec3(1.,.90,.74),cl(d)*.0+smoothstep(.3,1.2,d*f)); vec3 o=c*w*(d*f*G*.55+.035)*LT*TN;
  // 자리마다 옮겨 다니는 빛(x 두 곳, 폭, 세기)
  if(L2.w>0.){ float a=exp(-pow((vp.x-L2.x)/L2.z,2.)),b=exp(-pow((vp.x-L2.y)/L2.z,2.)); o*=mix(1.,.10+1.3*(a+b),L2.w); o*=mix(vec3(1.),vec3(1.)+vec3(-.05,.02,.16)*(b-a),L2.w); }
  o+=c*vec3(1.,.55,.22)*WM; float e=1.-smoothstep(.35,.98,texture2D(T,vu,1.6).a); o+=vec3(1.,.78,.5)*e*.10*d*LT; gl_FragColor=vec4(film(o*FD*FD)*t.a,t.a)*ON*up; }`.replace('cl(d)*.0+', '');
