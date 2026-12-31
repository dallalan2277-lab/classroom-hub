// 판화 껍질: 바로크 때 찍은 판화를 오려 만든 종이 조각이에요. 풀무꾼만 판화처럼 새로 그렸어요(출처는 CREDITS.md, 오리는 일은 lab/wind/cut.py).
// 살아 있는 것(바람, 소리, 이어짐)은 실이 맡고, 그때의 물건과 사람은 종이가 맡아요. 종이는 실의 빛을 받아 밝아지고, 뒤로 돌아가면 아무것도 없는 뒷면이 보여요.
// 그림 장치가 없어도 자리의 셈은 돌아요(멈춘 그림 위의 이름표가 사람의 자리를 알아야 해서).
import { program, set, buf, at, off, cl, mix, ez, NOISE } from '../gl.js'; import PARTS from './wind-parts.js'; import { PIPES, GOLD, IVORY, lid, far, tread, PIV, RAIL, RZ, X, Y, mixc } from './wind-loft.js';
const SRC = new URL('../../a/wind/print.webp', import.meta.url).href; let image = null;
export const load = () => image || (image = new Promise((ok, no) => { const im = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => ok(im)); im.onerror = no; im.src = SRC; }).catch((e) => { image = null; throw e; }));
export const drop = () => { image = null; }; // 받아 둔 그림을 놓아줘요
// 조각 서른세 장을 한 번에 그려요. k는 몇째 조각인지, BR은 조각마다의 밝기 넷(앞의 빛, 뒤의 빛, 둘레의 빛, 그림자의 짙기). 조각마다 따로 그리면 느린 태블릿에서 명령을 받아 처리하는 일이 가장 무거웠어요
const VS = (n) => `precision highp float; attribute vec3 p,n; attribute vec2 t; attribute float k; uniform mat4 VP; uniform vec3 OF; uniform vec4 BR[${n}]; varying vec3 vp,vn; varying vec2 vt; varying vec4 vb; void main(){ vp=p+OF; vn=n; vt=t; vb=BR[int(k+.5)]; gl_Position=VP*vec4(vp,1.); }`;
// 앞면은 판화, 뒷면은 빈 종이. 빛: 앞쪽 촛불, 뒤쪽의 옅은 빛, 울리는 관 셋
const FS = `precision highp float; varying vec3 vp,vn; varying vec2 vt; varying vec4 vb; uniform sampler2D T; uniform vec3 EYE; uniform vec4 L0,L1,L2; uniform float SH,A2C; ${NOISE}
vec3 lamp(vec4 L,vec3 n){ if(L.w<.01) return vec3(0.); vec3 d=L.xyz-vp; float r=dot(d,d); float c=dot(n,d)/sqrt(r+.001); return vec3(1.,.66,.33)*L.w*(max(0.,c)*.7+.3+max(0.,-c)*.15)/(1.+r*.85); }
void main(){ if(SH>0.){ gl_FragColor=vec4(0.,0.,0.,texture2D(T,vt,3.4).a*vb.w); return; } vec4 q=texture2D(T,vt,-.35); float a=smoothstep(.22,.78,q.a); if(a<.04) discard; vec3 n=normalize(vn); float f=dot(n,EYE-vp); vec3 N=f<0.?-n:n, ink=q.rgb/max(q.a,.05), alb=mix(ink,vec3(.93,.86,.72),smoothstep(.97,.55,q.a)*.7);
  if(f<0.) alb=mix(vec3(.60,.52,.41)*(.86+.28*fb(vp.xy*3.+vp.z)),ink,.10);
  float k=max(0.,dot(N,vec3(-.43,.53,.73))), b=max(0.,dot(N,vec3(.47,.42,-.777)));
  vec3 c=alb*(vec3(1.,.77,.52)*(k*k*k*.75+k*.35)*vb.x+vec3(1.,.77,.53)*(b*.8+.12)*vb.y+vec3(1.,.74,.60)*vb.z+lamp(L0,N)+lamp(L1,N)+lamp(L2,N));
  c=film(c)+(h2(gl_FragCoord.xy)-.5)/255.; if(A2C>.5) gl_FragColor=vec4(c,a); else { if(a<.5) discard; gl_FragColor=vec4(c,1.); } }`;

// ---- 풀무꾼의 뼈대: 관절의 자리(cut.py가 재어 parts.js에 적은 점)와 마디의 길이. SC는 그림의 한 점이 세계에서 몇인지
const LIMB = ['ua1', 'fa1', 'sh1', 'ca1', 'th1', 'bo', 'sh0', 'ca0', 'th0', 'ua0', 'fa0']; // 0은 보는 쪽 팔다리, 1은 건너편
const K = PARTS.boy, SC = 2.05 / K.tall, len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) * SC, UA = len(...K.ua), FA = len(...K.fa), TH = len(...K.th), CA = len(...K.ca), TR = len(...K.bo), SOLE = (K.sole - K.sh[0][1]) * SC, LEAN = [.13, .05], LOW = tread(0, 1)[1] + .085 + SOLE + (TH + CA) * .985; // 몸의 자리와 앞으로 기댄 정도, 막대를 끝까지 밟았을 때의 엉덩이 높이
// a에서 b까지 두 마디로 닿기. side: 굽는 쪽
function reach(a, b, l1, l2, side) { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(.05, Math.hypot(dx, dy)), k = Math.max(1, d / (l1 + l2) * 1.001), L1 = l1 * k, L2 = l2 * k, m = (d * d + L1 * L1 - L2 * L2) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - m * m)) * side; return [a[0] + dx / d * m - dy / d * h, a[1] + dy / d * m + dx / d * h]; }

export class Print {
  constructor() {
    this.gl = null; this.S = {}; this.list = []; this.nv = 0; this.ix = []; this.ok = 0; this.t = 0; this.puff = 0; this.show = 0; this.L = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    const A = (id, part, nx, ny, flip = 0) => { const p = PARTS[part], s = this.S[id] = { id, nx, ny, v0: this.nv, i0: this.ix.length, b: p.b, r: p.r, flip, on: 0, am: 0, sh: 0, kf: 1, kb: 1 }; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = s.v0 + j * (nx + 1) + i, c = a + nx + 1; this.ix.push(a, c, a + 1, a + 1, c, c + 1); } s.n = this.ix.length - s.i0; this.nv += (nx + 1) * (ny + 1); this.list.push(s); return s; };
    A('crown', 'crown', 8, 10); for (const f of [0, 1]) A('wing' + f, 'wing', 6, 10, f); A('corn', 'corn', 14, 6); for (const f of [0, 1]) A('post' + f, 'post', 4, 12, f); A('cons', 'cons', 14, 6);
    for (let i = 0; i < 2; i++) { A('lid' + i, 'lid', 6, 2); for (const k of ['a', 'b', 'm']) A('rim' + k + i, 'bar', 2, 1); A('bar' + i, 'bar', 4, 2); A('pad' + i, 'bar', 2, 2); A('lip' + i, 'bar', 2, 1); } A('rail', 'bar', 4, 2);
    for (const k of LIMB) A(k, k.slice(0, 2), 3, 4);
    this.D = new Float32Array(this.nv * 8); this.K = new Float32Array(this.nv); this.BR = new Float32Array(this.list.length * 4); this.list.forEach((s, i) => this.K.fill(i, s.v0, s.v0 + (s.nx + 1) * (s.ny + 1))); for (const s of this.list) { const [x0, y0, x1, y1] = s.r, w = s.nx + 1, n = w * (s.ny + 1); s.UV = new Float64Array(n * 2); s.NB = new Int32Array(n * 4); /* 점마다 원본의 자리와 이웃한 네 점(왼, 오른, 위, 아래) */ for (let j = 0; j <= s.ny; j++) for (let i = 0; i <= s.nx; i++) { const o = (s.v0 + j * (s.nx + 1) + i) * 8; const q = j * w + i; s.UV[q * 2] = mix(s.b[0], s.b[2], i / s.nx); s.UV[q * 2 + 1] = mix(s.b[1], s.b[3], j / s.ny); s.NB.set([j * w + Math.max(0, i - 1), j * w + Math.min(s.nx, i + 1), Math.max(0, j - 1) * w + i, Math.min(s.ny, j + 1) * w + i].map((v) => (s.v0 + v) * 8), q * 4); this.D[o + 6] = mix(x0, x1, i / s.nx) / 2048; this.D[o + 7] = mix(y0, y1, j / s.ny) / 1024; } }
  }
  // 그림 장치에 올려요. 엔진의 화면이 바뀌면(가벼운 화면, 끊겼다 돌아온 장치) 다시 올려요. gl이 없으면 자리만 셈해요
  // key: 엔진의 실의 세계. 끊겼다 돌아온 장치는 이름이 같아도 올려 둔 것이 사라졌으니, 세계가 새것이면 한 번 확인해요
  bind(gl, key) {
    if (key !== this.key) { this.key = key; if (gl && gl === this.gl && !(this.T && gl.isTexture(this.T))) this.free(); }
    if (!gl) { this.ok = this.show = 1; return; } if (gl === this.gl && this.T) return; if (gl !== this.gl) { this.free(); this.gl = gl; }
    if (this.busy === gl) return; this.busy = gl; load().then((im) => { if (this.gl !== gl || this.busy !== gl || gl.isContextLost()) return; this.P = program(gl, VS(this.list.length), FS, ['p', 'n', 't', 'k']); this.aa = gl.getParameter(gl.SAMPLES) > 0; this.vb = buf(gl, this.D, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.kb = buf(gl, this.K); this.ib = buf(gl, new Uint16Array(this.ix), gl.ELEMENT_ARRAY_BUFFER); this.paint(im); this.ok = 1; if (this.ready) this.ready(); }, () => { setTimeout(() => { if (this.busy === gl) this.busy = null; if (this.ready) this.ready(); }, 5000); });
  }
  // 다 쓴 것을 그림 장치에서 치워요. 장치가 끊겼다 돌아온 뒤라면 옛것은 이미 없어요
  free() { const { gl } = this; if (gl && this.T && gl.isTexture(this.T)) { gl.deleteTexture(this.T); gl.deleteProgram(this.P.p); gl.deleteBuffer(this.vb); gl.deleteBuffer(this.kb); gl.deleteBuffer(this.ib); } this.T = this.busy = this.gl = null; this.ok = 0; }
  paint(im) { const { gl } = this; this.T = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.T); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 4); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }
  // 조각을 휘어요. f(u, v, o): 원본의 자리를 세계의 자리로
  shape(s, f) {
    const { D } = this, { UV, NB, v0 } = s, n = NB.length / 4, o = [0, 0, 0], g = s.flip ? -1 : 1; for (let a = 0, k = v0 * 8; a < n; a++, k += 8) { f(UV[a * 2], UV[a * 2 + 1], o); D[k] = o[0]; D[k + 1] = o[1]; D[k + 2] = o[2]; }
    for (let q = 0, k = v0 * 8; q < n * 4; q += 4, k += 8) { const a = NB[q], c = NB[q + 1], d = NB[q + 2], e = NB[q + 3], ux = D[c] - D[a], uy = D[c + 1] - D[a + 1], uz = D[c + 2] - D[a + 2], vx = D[d] - D[e], vy = D[d + 1] - D[e + 1], vz = D[d + 2] - D[e + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = g / (Math.sqrt(x * x + y * y + z * z) || 1); D[k + 3] = x * l; D[k + 4] = y * l; D[k + 5] = z * l; }
  }
  // 매 장 자리를 잡아요. L: 실의 세계, C: 눈
  pose(L, C, dt, calm) {
    if (!this.ok) return; this.t += calm ? 0 : dt; this.show = cl(this.show + dt / .8); const { S, t } = this, d = L.dim, lit = L.lit; let w = 0, m = 0; for (let k = 0; k < 7; k++) { w += L.up[k] / 7; m = Math.max(m, lit[k]); } const lax = 1 - ez(w), od = d.org * this.show; this.puff += ((L.breath * w) - this.puff) * (1 - Math.exp(-dt * 5)); const pf = this.puff * (calm ? .4 : .7 + .3 * Math.sin(t * 6.1));
    // 울리는 관의 빛 셋
    this.L = lit.slice(0, 7).map((v, k) => [v, k]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([v, k]) => { const p = PIPES[k]; return [p.x, p.y + p.h * .5, p.z + .75, v * .62 * od]; });
    // 오르간: 바람이 없으면 조금 처지고 어두워요. 바람이 오면 팽팽히 서고, 울리는 동안 숨 쉬듯 부풀어요
    const sw = (x, y, k) => lax < 1e-6 ? 0 : lax * (.10 * Math.sin(t * .8 + k + x * .7) + .05 * Math.sin(t * 1.3 + y + k)) * (calm ? .4 : 1), rise = this.up = ez(cl(L.gone.length ? L.go.reduce((a, b) => a + b, 0) / L.go.length * 1.25 : 0)), th = (1 - rise) * 1.72 + (calm ? 0 : .012 * Math.sin(t * .9) * rise), y0 = Y(500), cs = Math.cos(th), sn = Math.sin(th);
    const was = this.was; this.was = od > .004; if (od > .004) {
      if (calm || !was || (this.odd = !this.odd)) { // 오르간의 종이는 아주 천천히 일렁여서 두 장에 한 번만 휘어요
      this.shape(S.crown, (u, v, o) => { const x = X(u), h = Y(v) - y0; o[0] = x; o[1] = y0 + h * cs; o[2] = -.02 - h * sn + .10 * Math.cos(x * .62) * cs + .02 * pf; });
      this.shape(S.corn, (u, v, o) => { const x = X(u), y = Y(v), k = cl((Y(540) - y) / .7); o[0] = x; o[1] = y - lax * (.05 + .03 * Math.cos(x * 1.4)); o[2] = .92 - .085 * x * x + .05 * pf + sw(x, y, 0) - .10 * k * k + .06 * Math.sin(y * 3); });
      for (const f of [0, 1]) { const g = f ? -1 : 1; this.shape(S['wing' + f], (u, v, o) => { const a = X(u) - 2.3, y = Y(v), q = a * .52; o[0] = g * (2.3 + a * Math.cos(q * .8)); o[1] = y - lax * .05 * a; o[2] = .30 - a * Math.sin(q) * 1.15 + .04 * pf * Math.sin(y) + sw(a, y, f * 2 + 1); }); this.shape(S['post' + f], (u, v, o) => { const x = X(u), y = Y(v), a = (x - 2.30) / .32; o[0] = g * x; o[1] = y; o[2] = .62 + .10 * Math.cos(a * 1.35) + .02 * pf + sw(x, y, f + 4) * .4 * cl(y / 5); }); }
      this.shape(S.cons, (u, v, o) => { const x = X(u), y = Y(v), top = cl((y - 1.7) / .8); o[0] = x; o[1] = y - lax * .06 * top; o[2] = 1.06 - .10 * x * x + .03 * Math.sin(y * 4) + .035 * pf + lax * .16 * top * top + sw(x, y, 6) * .3; }); }
      // 매단 실: 위 끝은 화면 밖
      const tie = (id, u, v, b = 1) => { const s = S[id], [x0, y0, x1, y1] = s.b, i = Math.round(cl((u - x0) / (x1 - x0)) * s.nx), j = Math.round(cl((v - y0) / (y1 - y0)) * s.ny), k = (s.v0 + j * (s.nx + 1) + i) * 8, P = [this.D[k], this.D[k + 1], this.D[k + 2]]; L.tie(P, [P[0] * 1.03, P[1] + 11, P[2] - .1], mixc(GOLD, IVORY, .5), (.16 + .16 * w) * od * b, .012, 0, -.7); };
      for (const u of [262, 372, 485, 612, 738]) tie('crown', u, u > 400 && u < 640 ? 94 : u === 372 ? 216 : 356, .5 + rise); for (const u of [240, 395, 595, 750]) tie('corn', u, u > 300 && u < 700 ? 440 : 520); tie('wing0', 880, 664); tie('wing1', 880, 664);
    }
    const li = od * (.078 + .20 * w + .05 * m + .09 * (L.p || 0)); for (const [k, a, s] of [['crown', .9, 0], ['wing0', .75, 0], ['wing1', .75, 0], ['corn', 1.05, .62], ['post0', .95, .55], ['post1', .95, .55], ['cons', .95, .55]]) { const e = S[k]; e.on = od > .004 ? 1 : 0; e.kf = li * 1.15 * a; e.kb = od * (.035 + .02 * w); e.am = li * .13 * a; e.sh = s * cl(od * 3); }
    // 풀무의 윗판과 막대: 나뭇결은 판화, 주름과 바람은 실
    const bd = d.bel * this.show, md = d.man * this.show, V = L.v; for (let i = 0; i < 2; i++) { const o1 = bd > .004 ? 1 : 0, hot = .7 + .5 * V[i];
      if (o1) { const v = V[i], q = (P, o, y = 0) => { o[0] = P[0]; o[1] = P[1] + y; o[2] = P[2]; }; const [, , lw, lh] = S['lid' + i].b; this.shape(S['lid' + i], (u, y, o) => q(lid(i, 1 - u / lw, 1 - 2 * y / lh, v), o, .015)); const [, , rw, rh] = S['rima' + i].b; this.shape(S['rima' + i], (u, y, o) => q(lid(i, u / rw, 1, v), o, .015 - .10 * y / rh)); this.shape(S['rimb' + i], (u, y, o) => q(lid(i, 1 - u / rw, -1, v), o, .015 - .10 * y / rh)); this.shape(S['rimm' + i], (u, y, o) => q(lid(i, 1, 1 - 2 * u / rw, v), o, .015 - .10 * y / rh));
        const A = far(i, v), B = tread(i, v), [, , bw, bh] = S['bar' + i].b; this.shape(S['bar' + i], (u, y, o) => { const e = u / bw, k = y / bh, a = cl(k * 2), c = cl(k * 2 - 1); o[0] = mix(A[0], B[0], e) + .085 * (a * 2 - 1); o[1] = mix(A[1], B[1], e) + .05 - .13 * c; o[2] = mix(A[2], B[2], e); }); this.shape(S['pad' + i], (u, y, o) => { const k = y / bh, a = cl(k * 2), c = cl(k * 2 - 1); o[0] = B[0] + .26 * (1 - 2 * u / bw); o[1] = B[1] + .085 - .10 * c; o[2] = B[2] + .13 - .30 * a; }); const sx = C.eye[0] < B[0] ? -1 : 1; this.shape(S['lip' + i], (u, y, o) => { o[0] = B[0] + sx * .26; o[1] = B[1] + .085 - .10 * y / bh; o[2] = B[2] + .13 - .30 * u / bw; }); }
      for (const k of ['lid', 'rima', 'rimb', 'rimm', 'bar', 'pad', 'lip']) { const e = S[k + i]; e.on = o1; e.kf = .05 * bd; e.kb = bd * .19 * hot; e.am = bd * .030 * hot; e.sh = 0; } }
    if (md > .004) { const [, , bw, bh] = S.rail.b; this.shape(S.rail, (u, y, o) => { o[0] = 1.9 * (1 - 2 * u / bw); o[1] = RAIL + .05 - .10 * y / bh; o[2] = RZ - .03 * Math.cos((y / bh - .5) * 3); }); this.man(L, C, md, t, calm); } for (const k of ['rail', ...LIMB]) { const e = S[k], a = k === 'rail' ? .8 : k[2] === '1' ? .8 : 1.75; e.on = md > .004 ? 1 : 0; e.kf = .04 * md; e.kb = .25 * md * a; e.am = .055 * md * a; e.sh = 0; }
  }
  // 풀무꾼: 두 손은 가로대를, 두 발은 두 막대를 떠나지 않아요. 밟는 다리는 펴지고 올라온 다리는 무릎이 접혀요
  man(L, C, md, t, calm) {
    const { S } = this, r = C.x, rl = Math.hypot(r[0], r[2]), ax = [r[0] / rl, 0, r[2] / rl], nz = [-ax[2], 0, ax[0]], R = [0, 0, -8.02], e = C.eye, dn = (e[0] - R[0]) * nz[0] + (e[2] - R[2]) * nz[2], M = L.at, near = nz[0] > 0 ? 0 : 1;
    // 세계의 자리를 눈에서 보이는 그대로 종이의 평면에 옮겨요
    const deep = (P) => (P[0] - R[0]) * nz[0] + (P[2] - R[2]) * nz[2], on = (P) => { const s = dn / (dn - deep(P)), x = e[0] + (P[0] - e[0]) * s, y = e[1] + (P[1] - e[1]) * s, z = e[2] + (P[2] - e[2]) * s; return [(x - R[0]) * ax[0] + (z - R[2]) * ax[2], y]; };
    const put = (k, [a0, b0], a, b, z0, z1 = z0) => { const ux = (b0[0] - a0[0]) * SC, uy = -(b0[1] - a0[1]) * SC, wx = b[0] - a[0], wy = b[1] - a[1], q = ux * ux + uy * uy, c = (wx * ux + wy * uy) / q, s = (wy * ux - wx * uy) / q; this.shape(S[k], (u, v, o) => { const x = (u - a0[0]) * SC, y = -(v - a0[1]) * SC, px = a[0] + c * x - s * y, py = a[1] + s * x + c * y, g = 1 - mix(z0, z1, cl((x * ux + y * uy) / q)) / dn; o[0] = e[0] + (R[0] + ax[0] * px - e[0]) * g; o[1] = e[1] + (py - e[1]) * g; o[2] = e[2] + (R[2] + ax[2] * px - e[2]) * g; }); return (p) => { const x = (p[0] - a0[0]) * SC, y = -(p[1] - a0[1]) * SC; return [a[0] + c * x - s * y, a[1] + s * x + c * y]; }; };
    const T = [near, 1 - near].map((i) => { const P = tread(i, L.v[i]), f = on([P[0], P[1] + .085, P[2]]); const g = on(PIV(i)), sl = Math.atan2(g[1] - f[1] + .085, Math.abs(g[0] - f[0]) + .01) * .62; return { f, z: deep(P), sl, a: [f[0] + .05 + SOLE * Math.sin(sl), f[1] + SOLE * Math.cos(sl)], v: L.v[i] }; }), bob = calm ? 0 : .012 * Math.sin(t * 2.1);
    // 엉덩이: 더 낮은 발에서 다리가 거의 펴지는 높이
    const reachY = T.map((q) => q.a[1] + (TH + CA) * .985), lo = -.05 * Math.log(Math.exp(-reachY[0] / .05) + Math.exp(-reachY[1] / .05)), hip = [(T[0].a[0] + T[1].a[0]) / 2 + LEAN[0], mix(lo, LOW, .45) - .02 + bob], tilt = LEAN[1] + .05 * M[3] + .02 * (calm ? 0 : Math.sin(t * 2.1 + .6)), sho = [hip[0] - TR * Math.sin(tilt), hip[1] + TR * Math.cos(tilt)], B = put('bo', K.bo, hip, sho, 0);
    for (const n of [0, 1]) { const q = T[n], h = [hip[0] + (n ? -.02 : .01), hip[1]], z = n ? -.05 : .05, kn = reach(h, q.a, TH, CA, -1), zf = q.z + (n ? .06 : .14), zk = mix(z, zf, .5); put('th' + n, K.th, h, kn, z, zk); put('ca' + n, K.ca, kn, q.a, zk - .008, zf - .008); put('sh' + n, K.sh, q.a, [q.a[0] - Math.sin(q.sl) * SOLE, q.a[1] - Math.cos(q.sl) * SOLE], zf); if (!n) this.knee = kn;
      const H = on([n ? -.22 : .22, RAIL, RZ]), s = B(K.bo[1]), el = reach([s[0] + (n ? -.05 : 0), s[1]], H, UA, FA, 1), za = n ? -.07 : .09; put('ua' + n, K.ua, [s[0] + (n ? -.05 : 0), s[1]], el, za); put('fa' + n, K.fa, el, H, za + .01, (n ? 0 : .02) + deep([n ? -.22 : .22, RAIL, RZ]) + .06); if (!n) this.hand = H; }
    const W = (p, dz = 0) => [R[0] + ax[0] * p[0] + nz[0] * dz, p[1], R[2] + ax[2] * p[0] + nz[2] * dz]; this.chest = W(B(K.chest), .02); this.head = W(B(K.top), .03); for (const p of [B(K.top), B(K.bo[1]), this.hand, this.knee]) { const P = W(p, .04); L.tie(P, [P[0], P[1] + 12, P[2]], mixc(GOLD, IVORY, .5), .20 * md, .011, 0, -.7); }
  }
  // 고른 조각을 적힌 차례대로 그려요. 잇달아 있는 조각은 한 번에
  runs(pick) { const { gl, list } = this; let a = 0, n = 0; const send = () => { if (n) gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, a * 2); n = 0; }; for (const s of list) if (pick(s)) { if (!n) a = s.i0; n += s.n; } else send(); send(); }
  // 종이를 그린 뒤 앞 조각이 뒤 조각에 드리우는 그림자까지. 바탕은 이 뒤에 빈 자리에만 그려서(wind-stage.js), 그림자가 허공에 지지 않아요. light: 가벼운 화면에서는 그림자를 빼요
  draw(C, fade = 1, light = false) {
    if (!this.ok || !this.T || !this.list.some((s) => s.on)) return 0; const { gl, P } = this, lamp = (i) => [...this.L[i].slice(0, 3), this.L[i][3] * fade]; gl.useProgram(P.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.T); off(gl); gl.bindBuffer(gl.ARRAY_BUFFER, this.vb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.D); at(gl, 0, this.vb, 3, 32, 0); at(gl, 1, this.vb, 3, 32, 12); at(gl, 2, this.vb, 2, 32, 24); at(gl, 3, this.kb, 1); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ib);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); if (this.aa) gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); const { BR } = this; this.list.forEach((s, i) => { BR[i * 4] = s.kf * fade; BR[i * 4 + 1] = s.kb * fade; BR[i * 4 + 2] = s.am * fade; BR[i * 4 + 3] = s.sh; }); set(gl, P, { BR, VP: C.VP, EYE: C.eye, T: 0, SH: 0, A2C: this.aa ? 1 : 0, OF: [0, 0, 0], L0: lamp(0), L1: lamp(1), L2: lamp(2) });
    this.runs((s) => s.on); if (this.aa) gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.depthMask(false);
    if (!light) { gl.enable(gl.BLEND); gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA); set(gl, P, { OF: [.10, -.15, -.17], SH: 1 }); this.runs((s) => s.on && s.sh); gl.disable(gl.BLEND); } off(gl); return 1;
  }
}
