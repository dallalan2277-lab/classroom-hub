// (나) 판화 꼭두각시: 옛 판화에서 윤곽대로 오린 종이가 빛나는 실에 매달려요. 종이는 그물로 휘고, 촛불을 받아요.
import { cl, mix, program, set, buf, at, off, sm } from '../../js/gl.js'; import { Weave } from '../../js/weave.js'; import { rnd } from '../../js/shape.js';
const hex = (h) => [1, 3, 5].map((k) => (parseInt(h.slice(k, k + 2), 16) / 255) ** 1.4), cache = {};
const load = (src) => cache[src] || (cache[src] = new Promise((ok, no) => { const im = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => ok(im)); im.onerror = () => { delete cache[src]; no(new Error(src)); }; im.src = src; }));
// 종이 한 장: 그림 묶음(1024×1024 같은 2의 거듭제곱)에서 uv 네모 [왼, 위, 오른, 아래](픽셀)를 nx×ny 칸 그물로
export class Sheet {
  constructor(gl, rect, W, H, nx, ny) { this.gl = gl; this.nx = nx; this.ny = ny; const n = (nx + 1) * (ny + 1); this.v = new Float32Array(n * 6); this.b = buf(gl, this.v, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); const uv = new Float32Array(n * 2), I = []; let k = 0; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { uv[k++] = mix(rect[0], rect[2], i / nx) / W; uv[k++] = mix(rect[1], rect[3], j / ny) / H; if (i < nx && j < ny) { const a = j * (nx + 1) + i; I.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); } } this.ub = buf(gl, uv); this.ib = buf(gl, new Uint16Array(I), gl.ELEMENT_ARRAY_BUFFER); this.n = I.length; this.rc = [rect[0] / W, rect[1] / H, rect[2] / W, rect[3] / H]; this.lit = 1; this.on = 1; this.warm = 0; }
  // f(s, t, 담을 곳): 종이 위의 자리(왼쪽 위가 0,0)를 세상의 자리로
  shape(f) { const { nx, ny, v } = this, o = [0, 0, 0], w = nx + 1; for (let j = 0, k = 0; j <= ny; j++) for (let i = 0; i <= nx; i++, k += 6) { f(i / nx, j / ny, o); v[k] = o[0]; v[k + 1] = o[1]; v[k + 2] = o[2]; }
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const k = (j * w + i) * 6, l = (j * w + Math.max(0, i - 1)) * 6, r = (j * w + Math.min(nx, i + 1)) * 6, u = (Math.max(0, j - 1) * w + i) * 6, d = (Math.min(ny, j + 1) * w + i) * 6, ax = v[r] - v[l], ay = v[r + 1] - v[l + 1], az = v[r + 2] - v[l + 2], bx = v[u] - v[d], by = v[u + 1] - v[d + 1], bz = v[u + 2] - v[d + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, h = Math.hypot(x, y, z) || 1; v[k + 3] = x / h; v[k + 4] = y / h; v[k + 5] = z / h; }
    this.dirty = true; }
  free() { const { gl } = this; for (const b of [this.b, this.ub, this.ib]) gl.deleteBuffer(b); }
}
export class Paper {
  constructor(stage, N) { const gl = stage.gl; this.s = stage; this.gl = gl; this.W = new Weave(gl, 1, 110); this.P = program(gl, VS, FS, ['p', 'n', 'u']); this.p = 0; this.want = 0; this.light = N < 1500; }
  free() { this.dead = true; this.W.free(); this.gl.deleteProgram(this.P.p); if (this.who && this.who.sheets) for (const s of this.who.sheets) s.free(); if (this.tx) this.gl.deleteTexture(this.tx); }
  cast(who, col) { this.who = who; this.col = hex(col); this.p = 0; this.want = 0; this.ready = false; const { gl } = this; load(who.src).then((im) => { if (this.dead) return; const t = this.tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); who.build((r, nx, ny) => new Sheet(gl, r, im.width, im.height, nx, ny)); this.ready = true; this.onready && this.onready(); }).catch(() => { this.fail = true; }); }
  open(x) { this.want = x ? 1 : 0; }
  step(dt, t, still) { if (!this.ready) return; if (still) this.p = this.want; else this.p = this.want > this.p ? Math.min(this.want, this.p + dt * .7) : Math.max(this.want, this.p - dt * .85); this.t = t; this.who.step(dt, t, still); this.who.pose(t, still); }
  strum(u, v, r, a) { this.shake = Math.min(.09, (this.shake || 0) + a * .5); return 1; }
  // 종이는 아래에서 실에 끌려 올라오며 빛을 받아요
  draw() {
    const { gl, W, s, who } = this, C = s.C, p = this.p, e = p * p * (3 - 2 * p); this.shake = (this.shake || 0) * .94; const drop = who.drop || 12;
    // 매달린 실: 위 끝은 화면 밖, 아래 끝은 종이의 매듭. 처음과 끝에는 모두 한 가닥으로 모여요
    const pins = this.ready ? who.pins() : [], c = this.col, one = [who.at[0], who.at[1]]; W.ln = 0; const L = (a, b, br, vib, g) => { if (W.ln < 110) W.lead(W.ln++, a, b, br, this.mixc(c, e), g || 0, vib || 0); };
    for (let i = 0; i < 6; i++) L([one[0] + 1.6 + i * .004, one[1] + 13, 0], [one[0] - 1.6 + i * .004, one[1] - 13, 0], .8 * (1 - sm(0, .55, p)), 0);
    for (const q of pins) { const x = mix(one[0], q.p[0], sm(.1, .8, p)), y = q.p[1] - (1 - e) * drop, tx = mix(one[0] + 1.6, q.p[0] * .92 + q.p[1] * .04 + (q.x || 0), sm(.1, .8, p)); for (let i = 0; i < (q.n || 2); i++) L([x, y, q.p[2]], [tx + i * .015, one[1] + 12 * (C.far || 1.9), q.p[2] * .5], (q.b == null ? .55 : q.b) * sm(.12, .7, p), this.shake * (.4 + rnd(i, 2)) * .5 + (q.v || 0), -1.1); }
    const lead = () => W.draw({ VP: C.VP, RES: [s.cv.width, s.cv.height], PX: C.px, WD: [.0112, .0112], T0: .5, GV: [0, 0, 0], EY: C.eye, FADE: 0, HAND: 1, DM: 0, TX: 0, PA: 0, PB: 0, MX: 0, PG: 1, PR: [0, 0, 1, 1], KW: [0, 0], KK: [0, 0] });
    if (!this.ready || p <= 0) return lead(); if (!who.front) lead();
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tx); gl.useProgram(this.P.p); off(gl);
    const base = { VP: C.VP, T: 0, EY: C.eye, FD: sm(.10, .85, p), LP: who.lamp || [-5, 5, 7], G: who.gain ? who.gain() : 1, L2: who.lights ? who.lights() : [0, 0, 1, 0], OF: [0, -(1 - e) * drop, 0] };
    const put = (q, sh) => { if (q.on <= .003) return; if (q.dirty) { gl.bindBuffer(gl.ARRAY_BUFFER, q.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, q.v); q.dirty = false; } at(gl, 0, q.b, 3, 24, 0); at(gl, 1, q.b, 3, 24, 12); at(gl, 2, q.ub, 2); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, q.ib); const d = q.depth == null ? .16 : q.depth; set(gl, this.P, { ...base, SH: sh, RC: q.rc, ON: q.on, LT: q.lit, WM: q.warm, TN: q.tint || [1, 1, 1], OF: sh ? [base.OF[0] + d * .8, base.OF[1] - d, base.OF[2] - .05] : base.OF }); gl.drawElements(gl.TRIANGLES, q.n, gl.UNSIGNED_SHORT, 0); };
    for (const q of who.sheets) { if (q.shade !== false && !this.light) put(q, 1); put(q, 0); } if (who.front) lead();
  }
  mixc(c, e) { return [mix(c[0], 1, e * .75), mix(c[1], .86, e * .75), mix(c[2], .62, e * .75)]; }
}
const VS = `precision highp float; attribute vec3 p,n; attribute vec2 u; uniform mat4 VP; uniform vec3 OF; varying vec2 vu; varying vec3 vn,vp; void main(){ vu=u; vn=n; vp=p+OF; gl_Position=VP*vec4(vp,1.); }`;
// 종이: 잉크 선은 그대로 두고, 휜 자리마다 촛불을 다르게 받아요. 자른 가장자리는 얇게 빛나요
const FS = `precision highp float; varying vec2 vu; varying vec3 vn,vp; uniform sampler2D T; uniform vec3 EY,LP,TN; uniform vec4 L2,RC; uniform float SH,ON,LT,FD,G,WM;
vec3 film(vec3 x){x=max(x,0.);return pow((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),vec3(.4545));}
void main(){ if(SH>.5){ vec2 q=min(vu-RC.xy,RC.zw-vu)*vec2(2048.,1024.); float a=texture2D(T,vu,3.2).a*smoothstep(0.,9.,min(q.x,q.y)); gl_FragColor=vec4(0.,0.,0.,a*.55*ON); return; }
  vec4 t=texture2D(T,vu,-.6); if(t.a<.01) discard; vec3 c=t.rgb/max(t.a,.01); c=c*c; vec3 n=normalize(vn),l=LP-vp; float r=length(l); l/=r; float d=dot(n,l); d=d*.5+.5; d=d*d*1.35; float f=60./(24.+r*r*.55); vec3 w=mix(vec3(1.,.80,.55),vec3(1.,.90,.74),cl(d)*.0+smoothstep(.3,1.2,d*f)); vec3 o=c*w*(d*f*G*.55+.035)*LT*TN;
  // 자리마다 옮겨 다니는 빛(x 두 곳, 폭, 세기)
  if(L2.w>0.){ float a=exp(-pow((vp.x-L2.x)/L2.z,2.)),b=exp(-pow((vp.x-L2.y)/L2.z,2.)); o*=mix(1.,.10+1.3*(a+b),L2.w); o*=mix(vec3(1.),vec3(1.)+vec3(-.05,.02,.16)*(b-a),L2.w); }
  o+=c*vec3(1.,.55,.22)*WM; float e=1.-smoothstep(.35,.98,texture2D(T,vu,1.6).a); o+=vec3(1.,.78,.5)*e*.10*d*LT; gl_FragColor=vec4(film(o*FD*FD)*t.a,t.a)*ON; }`.replace('cl(d)*.0+', '');
