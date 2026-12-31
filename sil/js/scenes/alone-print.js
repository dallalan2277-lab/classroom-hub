// 판화 껍질: 옛 판화에서 오린 종이가 실에 매달려요. 바이마르 성, 하프시코드 뚜껑에 붙인 쾨텐 풍경, 건반 앞에 앉은 사람(출처는 CREDITS.md, 오리는 법은 lab/alone/cut.py).
// 무엇인지 한눈에 알아보게 하는 일과 사람의 몸짓만 맡아요. 손, 소리, 떠나고 돌아오는 일은 모두 실이 해요. 종이 그물과 빛은 read/paper.js에서 옮겼어요.
// 그림 장치가 없어도 자리의 셈은 돌아요. 그래서 멈춘 그림 위에서도 이름표와 실이 제자리에 놓여요.
import { at, buf, cl, ez, mix, off, program, set, sm } from '../gl.js'; import { CEM, OPEN, lidAt, pitch } from './alone-shapes.js';
const SRC = new URL('../../a/alone/print.webp', import.meta.url).href; let image = null;
export const load = () => image || (image = new Promise((ok, no) => { const im = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => ok(im)); im.onerror = no; im.src = SRC; }).catch((e) => { image = null; throw e; }));
export const drop = () => { image = null; }; // 받아 둔 그림을 놓아줘요
// 조각마다 원본 판화에서의 자리 b와 묶음 그림에서의 자리 r. cut.py가 적어 준 값이에요
const PT = {body: {b: [24.5, 480, 245, 829], r: [5, 5, 305, 480]}, tower: {b: [500, 111, 611, 683], r: [317, 5, 406, 463]}, legs: {b: [146, 654, 317, 939.5], r: [417, 5, 650, 393]}, lid: {b: [1077, 921, 1803, 1125], r: [661, 5, 1968, 372]}, bridge: {b: [1005, 667, 1805, 1101], r: [661, 382, 1301, 729]}, wingL: {b: [596, 456, 1043, 799], r: [1313, 382, 1671, 656]}, wingR: {b: [1071, 458, 1622, 797], r: [5, 490, 446, 761]}, head: {b: [63, 386, 171.5, 572], r: [1681, 382, 1829, 635]}, gate: {b: [210, 475, 765, 790], r: [1313, 666, 1757, 918]}, mid: {b: [953, 461, 1133, 771], r: [1841, 382, 1985, 630]}, bench: {b: [26, 750, 238, 923], r: [457, 739, 745, 974]}, cup: {b: [1313, 285, 1472, 511], r: [1841, 640, 1968, 821]}, dome: {b: [1069, 313, 1211, 515], r: [757, 739, 871, 901]}, fore: {b: [206.5, 563, 378, 669], r: [881, 739, 1114, 883]}};
const W = 2048, H = 1024;
class Sheet {
  constructor(gl, k, nx, ny, z) { const { r } = PT[k]; this.b = PT[k].b; this.k = k; this.z = z; this.nx = nx; this.ny = ny; const n = (nx + 1) * (ny + 1), uv = new Float32Array(n * 2), I = []; this.v = new Float32Array(n * 6); let q = 0; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { uv[q++] = mix(r[0], r[2], i / nx) / W; uv[q++] = mix(r[1], r[3], j / ny) / H; if (i < nx && j < ny) { const a = j * (nx + 1) + i; I.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); } } this.n = I.length; this.vb = buf(gl, this.v, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.ub = buf(gl, uv); this.ib = buf(gl, new Uint16Array(I), gl.ELEMENT_ARRAY_BUFFER); this.gl = gl; this.rc = [r[0] / W, r[1] / H, r[2] / W, r[3] / H]; }
  free() { for (const b of [this.vb, this.ub, this.ib]) this.gl.deleteBuffer(b); }
  // f(원본 판화의 x, y, 담을 곳): 종이 위의 자리를 세상의 자리로
  shape(f) { const { nx, ny, v, b } = this, o = [0, 0, 0], w = nx + 1; for (let j = 0, k = 0; j <= ny; j++) for (let i = 0; i <= nx; i++, k += 6) { f(mix(b[0], b[2], i / nx), mix(b[1], b[3], j / ny), o); v[k] = o[0]; v[k + 1] = o[1]; v[k + 2] = o[2]; }
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const k = (j * w + i) * 6, l = (j * w + Math.max(0, i - 1)) * 6, r = (j * w + Math.min(nx, i + 1)) * 6, u = (Math.max(0, j - 1) * w + i) * 6, d = (Math.min(ny, j + 1) * w + i) * 6, ax = v[r] - v[l], ay = v[r + 1] - v[l + 1], az = v[r + 2] - v[l + 2], bx = v[u] - v[d], by = v[u + 1] - v[d + 1], bz = v[u + 2] - v[d + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, h = Math.hypot(x, y, z) || 1; v[k + 3] = x / h; v[k + 4] = y / h; v[k + 5] = z / h; } this.dirty = true; }
}
// 관절(read/rig.js): m을 점 (x, y)를 축으로 시계 방향으로 r만큼 돌려요
const put = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]], joint = (m, x, y, r) => { const c = Math.cos(r), s = Math.sin(r), tx = x - c * x + s * y, ty = y - s * x - c * y; return [m[0] * c + m[2] * s, m[1] * c + m[3] * s, -m[0] * s + m[2] * c, -m[1] * s + m[3] * c, m[0] * tx + m[2] * ty + m[4], m[1] * tx + m[3] * ty + m[5]]; };
class Sp { constructor(k, c) { this.k = k * k; this.c = 2 * k * c; this.v = this.y = this.to = 0; } step(dt) { for (let n = Math.ceil(dt / .012), h = dt / n; n > 0; n--) { this.y += ((this.to - this.v) * this.k - this.y * this.c) * h; this.v += this.y * h; } } snap() { this.v = this.to; this.y = 0; } }

// ---- 바이마르 성: 원본의 점 → 세상의 자리
const CK = .0044, cx = (x) => -12.25 + (x - 1000) * CK, cy = (y) => .15 + (1096 - y) * CK, LAY = { dome: -1.1, cup: -1.0, tower: -.55, mid: -.5, wingL: -.05, wingR: .05, gate: .40, bridge: .35 };
// 바흐에게 뻗은 스물여섯 가닥이 나오는 창(오른쪽 건물). 순서를 섞어 하루에 하나씩 풀려요
const WIN = [...[305, 353].flatMap((y) => [196, 229, 261, 293, 324, 378, 413, 447, 483, 520, 547].map((x) => [950 + x, 250 + y])), ...[396, 439, 481, 525].map((x) => [950 + x, 668])], MIX = WIN.map((_, i) => i).sort((a, b) => (a * .618) % 1 - (b * .618) % 1);
// ---- 건반 앞의 사람: 손끝이 건반 위에 닿고 발이 바닥에 닿는 크기
const MK = .0037, TIP = [374, 619], SEAT = [-2.70, 1.21, .45], root = [MK, 0, 0, -MK, SEAT[0] - TIP[0] * MK, SEAT[1] + TIP[1] * MK], MZ = { bench: -.12, legs: 0, body: .10, head: .22, fore: .34 };

export class Shell {
  constructor(calm) { this.calm = calm; this.gl = null; this.ok = false; this.p = { castle: 0, lid: 0, man: 0 }; this.want = { castle: 0, lid: 0, man: 0 }; this.lit = { castle: 1, lid: .6, man: .7 }; this.to = { ...this.lit }; this.arm = new Sp(17, .42); this.nod = new Sp(5, .5); this.lean = new Sp(3, .8); this.jolt = new Sp(7, .16); this.t = 0; this.S = { castle: [], lid: [], man: [] }; }
  // 그림 장치에 올려요. 엔진의 화면이 바뀌면(가벼운 화면, 끊겼다 돌아온 장치) 새 장치에 다시 올려요. gl이 없으면 자리만 셈해요
  // key: 엔진의 실의 세계. 끊겼다 돌아온 장치는 이름이 같아도 올려 둔 것이 사라졌으니, 세계가 새것이면 한 번 확인해요
  bind(gl, key) {
    if (key !== this.key) { this.key = key; if (gl && gl === this.gl && !(this.tx && gl.isTexture(this.tx))) this.free(); }
    if (gl === this.gl && this.ok) return; if (!gl) { this.ok = true; return; } if (gl !== this.gl) { this.free(); this.gl = gl; }
    if (this.busy === gl) return; this.busy = gl; load().then((im) => { if (this.gl !== gl || this.busy !== gl) return; this.P = program(gl, VS, FS, ['p', 'n', 'u']); const S = (k, nx, ny, z) => new Sheet(gl, k, nx, ny, z);
      this.S = { castle: [['dome', 6, 4], ['cup', 6, 4], ['tower', 2, 8], ['mid', 4, 4], ['wingL', 10, 5], ['wingR', 12, 5], ['gate', 10, 5], ['bridge', 14, 5]].map(([k, a, b]) => S(k, a, b, LAY[k])), lid: [S('lid', 20, 6, 0)], man: [['bench', 2, 2], ['legs', 5, 6], ['body', 6, 8], ['head', 5, 6], ['fore', 7, 3]].map(([k, a, b]) => S(k, a, b, MZ[k])) }; this.paint(im); this.ok = true; }, () => { setTimeout(() => { if (this.busy === gl) this.busy = null; }, 5000); });
  }
  // 다 쓴 것을 그림 장치에서 치워요. 장치가 끊겼다 돌아온 뒤라면 옛것은 이미 없어요
  free() { const { gl } = this; if (gl && this.tx && gl.isTexture(this.tx)) { gl.deleteTexture(this.tx); gl.deleteProgram(this.P.p); for (const k in this.S) for (const s of this.S[k]) s.free(); } this.S = { castle: [], lid: [], man: [] }; this.tx = this.busy = this.gl = null; this.ok = false; }
  paint(im) { const { gl } = this; this.tx = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tx); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }
  reset() { for (const k in this.p) this.p[k] = this.want[k] = 0; for (const s of [this.arm, this.nod, this.lean, this.jolt]) { s.to = 0; s.snap(); } }
  // 하프시코드가 음을 치면 손목의 실이 팔을 튕겨요. 높은 음일수록 팔을 멀리 뻗어요
  hit(m) { this.arm.y += 1.5; this.arm.to = .05 * pitch(m) - .02; if (this.t - (this.b0 || 0) > .5 || this.t < this.b0) { this.b0 = this.t; this.nod.y += .55; } }
  step(dt, t) { const { calm } = this; this.t = calm ? 0 : t; let mv = 0; for (const k in this.p) { const d = this.want[k] - this.p[k]; if (d) { mv = 1; this.p[k] = calm ? this.want[k] : d > 0 ? Math.min(this.want[k], this.p[k] + dt * (k === 'lid' ? .55 : .62)) : Math.max(this.want[k], this.p[k] - dt * .7); } const l = this.to[k] - this.lit[k]; if (Math.abs(l) > .003) { mv = 1; this.lit[k] += l * (1 - Math.exp(-dt * 2.4)); } } for (const s of [this.arm, this.nod, this.lean, this.jolt]) calm ? s.snap() : s.step(dt); return mv; }
  // 성의 한 점. 겹마다 앞뒤가 있고 종이라서 조금 휘어요
  castle(k, x, y, o) { const X = cx(x), Y = cy(y), t = this.t, u = cl((Y - .1) / 4.4), j = this.jolt.v; o[0] = X + (.02 * Math.sin(t * .6 + Y * .5) + j * .05) * u; o[1] = Y + .012 * Math.sin(t * .8 + X); o[2] = LAY[k] + (k === 'bridge' ? 1.5 * cl((x - 1010) / 790) : k === 'gate' ? .25 * Math.sin((x - 210) / 550 * 3.1) : k === 'dome' || k === 'cup' ? 0 : .10 * Math.sin(X * 1.7 + 1)) + .05 * Math.sin(X * 1.1 - t * .7) * (.4 + u) + j * .10 * Math.sin(X); return o; }
  window(i) { const [x, y] = WIN[MIX[i]]; return this.castle('wingR', x, y, [0, 0, 0]); }
  get angle() { return mix(2.95, OPEN, ez(sm(.15, 1, this.p.lid))); } // 덮인 뚜껑이 실에 끌려 열려요
  // 관절마다의 자리. 몸은 허리에서, 머리는 목에서, 아래팔은 팔꿈치에서 돌아요
  joints() { const t = this.t, w = this.calm ? 0 : 1, B = joint(root, 150, 752, .035 * this.lean.v + .006 * Math.sin(t * .9) * w), Hd = joint(B, 134, 486, .05 * this.nod.v + .012 * Math.sin(t * .7 + 1) * w + .05 * this.lean.v), F = joint(B, 217, 604, -1.7 * cl(this.arm.v, -.03, .16)); return { bench: root, legs: root, body: B, head: Hd, fore: F }; }
  pose() {
    if (this.p.castle > 0) for (const s of this.S.castle) s.shape((x, y, o) => this.castle(s.k, x, y, o));
    if (this.p.lid > 0) { const a = this.angle; for (const s of this.S.lid) s.shape((x, y, o) => { const l = (x - 1080) / 720 * CEM.len(0) + .10, v = (1122 - y) / 198; lidAt(l, v, a, o); o[2] += .05 * Math.sin(l * .9 + this.t * .5) * v; }); }
    if (this.p.man > 0) { const J = this.J = this.joints(); for (const s of this.S.man) { const m = J[s.k], c = (s.b[0] + s.b[2]) / 2, h = (s.b[2] - s.b[0]) / 2; s.shape((x, y, o) => { const q = (x - c) / h, p = put(m, x, y); o[0] = p[0]; o[1] = p[1]; o[2] = SEAT[2] + s.z + (s.k === 'bench' ? 0 : .16 * (1 - q * q)); }); } }
  }
  up(k) { const p = this.p[k]; return p * p * (3 - 2 * p); }
  get drop() { return { castle: -6.5 * (1 - this.up('castle')), lid: 0, man: -1.6 * (1 - this.up('man')) }; } // 연주자는 조금만 올라와요. 더 아래에서 올라오면 제목 글 뒤를 지나가요
  court(k, j) { const v = lidAt(.10 + ((k ? 1236 : 1158) - 1080) / 720 * CEM.len(0), (1122 - 1016 + j * 3) / 198, this.angle); v[2] += .03; return v; } // 뚜껑 그림 속 쾨텐 성의 두 탑
  hand() { const p = put(this.J ? this.J.fore : root, 352, 616); return [p[0], p[1], SEAT[2] + .5]; }
  // 종이를 매단 실의 두 끝: 매듭 자리와 화면 위쪽
  pins() {
    if (!this.ok) return []; const o = [], add = (k, P, b, dx, n = 2) => { const p = this.p[k]; if (p > .02) o.push({ P: [P[0], P[1] + this.drop[k], P[2]], Q: [P[0] + dx, 12.5, P[2] - .6], b: b * sm(.05, .5, p), n }); }, q = [0, 0, 0], c = (k, x, y) => [...this.castle(k, x, y, q)];
    if (this.p.castle > .02) { add('castle', c('tower', 555, 118), .5, -.2); add('castle', c('dome', 1141, 322), .42, .1); add('castle', c('cup', 1394, 292), .42, .2); add('castle', c('gate', 281, 484), .34, -.5); add('castle', c('bridge', 1355, 850), .34, .4); }
    if (this.p.lid > .02) { const a = this.angle; for (const [l, v] of [[.2, 1], [1.7, .98]]) add('lid', lidAt(l, v, a, [0, 0, 0]), .34 * this.lit.lid + .1, l < 1 ? -.3 : .5); }
    if (this.p.man > .02) { const J = this.J || this.joints(); for (const [k, x, y, b, d] of [['head', 128, 390, .5, -.1], ['fore', 300, 590, .5, .25], ['body', 104, 512, .3, -.4], ['body', 30, 736, .26, -.7]]) { const p = put(J[k], x, y); add('man', [p[0], p[1], SEAT[2] + .4], b, d); } }
    return o;
  }
  // 이번 장에 보일 종이의 자리를 그리기 전에 한꺼번에 올려요. 그리다가 올리면 태블릿의 그림 장치가 하던 일을 끊었다 이어요
  push(gl) { if (!this.tx || gl !== this.gl) return; for (const g in this.S) if (this.p[g] > 0) for (const s of this.S[g]) if (s.dirty) { gl.bindBuffer(gl.ARRAY_BUFFER, s.vb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, s.v); s.dirty = false; } }
  // which: 실보다 먼저 그릴 것(성, 뚜껑)과 나중에 그릴 것(사람). push 다음에 불러요
  draw(gl, C, which, fade, light) {
    if (!this.tx || gl !== this.gl || !which.some((k) => this.p[k] > 0)) return; const d = this.drop; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tx); gl.useProgram(this.P.p); off(gl); set(gl, this.P, { VP: C.VP, T: 0 }); // 같은 숫자는 되풀이해 넘기지 않아요
    const LP = { castle: [-8.0, 2.6, 4.6], lid: [-1.6, 1.0, 1.7], man: [-.9, 2.3, 2.6] }, FO = { castle: [34, 13], lid: [7.5, 2.6], man: [15, 5] };
    for (const g of which) { if (this.p[g] <= 0) continue; const FD = g === 'lid' ? sm(0, .3, this.p.lid) : sm(.1, .85, this.p[g]); set(gl, this.P, { LP: LP[g], FO: FO[g], G: this.lit[g], ON: g === 'castle' ? fade : fade * FD, FD }); // 뚜껑과 사람은 나타나고 사라질 때 비쳐 보여요. 안 그러면 검은 판이 실과 글 앞뒤에 남아요
      for (const s of this.S[g]) { at(gl, 0, s.vb, 3, 24, 0); at(gl, 1, s.vb, 3, 24, 12); at(gl, 2, s.ub, 2); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, s.ib); set(gl, this.P, { RC: s.rc }); const go = (sh) => { set(gl, this.P, { SH: sh, OF: sh ? [-.09, d[g] - .11, -.05] : [0, d[g], 0] }); gl.drawElements(gl.TRIANGLES, s.n, gl.UNSIGNED_SHORT, 0); }; if (!light && g !== 'lid') go(1); go(0); } } off(gl);
  }
}
const VS = `precision highp float; attribute vec3 p,n; attribute vec2 u; uniform mat4 VP; uniform vec3 OF; varying vec2 vu; varying vec3 vn,vp; void main(){ vu=u; vn=n; vp=p; gl_Position=VP*vec4(p+OF,1.); }`;
// 잉크 선은 그대로 두고, 실이 모여 빛나는 자리(LP)에서 가까운 종이일수록 밝아요. 자른 가장자리는 얇게 빛나요
const FS = `precision highp float; varying vec2 vu; varying vec3 vn,vp; uniform sampler2D T; uniform vec3 LP; uniform vec2 FO; uniform vec4 RC; uniform float SH,ON,FD,G;
vec3 film(vec3 x){x=max(x,0.);return pow((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),vec3(.4545));}
void main(){ if(SH>.5){ vec2 q=min(vu-RC.xy,RC.zw-vu)*vec2(2048.,1024.); float a=texture2D(T,vu,3.2).a*smoothstep(0.,9.,min(q.x,q.y)); gl_FragColor=vec4(0.,0.,0.,a*.55*ON*FD); return; }
  vec4 t=texture2D(T,vu,-.6); if(t.a<.01) discard; vec3 c=t.rgb/max(t.a,.01); c=c*c; vec3 n=normalize(vn),l=LP-vp; float r2=dot(l,l); float d=abs(dot(n,l/sqrt(r2)))*.5+.5; d=d*d*1.35; float f=FO.x/(FO.y+r2); vec3 w=mix(vec3(1.,.72,.44),vec3(1.,.90,.74),smoothstep(.2,1.1,d*f)); vec3 o=c*w*(d*f*G*.55+.012);
  float e=1.-smoothstep(.35,.98,texture2D(T,vu,1.6).a); o+=vec3(1.,.78,.5)*e*.10*d*min(1.,f*G); gl_FragColor=vec4(film(o*FD*FD)*t.a,t.a)*ON; }`;
