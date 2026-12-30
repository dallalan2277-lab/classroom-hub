// 무대: 화면 하나, 눈, 바탕의 은은한 빛. (가)와 (나)가 함께 써요.
import { cl, mix, view, spot, full, NOISE } from '../../js/gl.js';
const FOV = .74, f = 1 / Math.tan(FOV / 2);
export class Stage {
  constructor(cv) { const gl = this.gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) throw new Error('webgl'); this.cv = cv; this.bg = full(gl, BG); this.box = [0, 0, 1, 1]; }
  // 캐릭터가 설 네모(0~1)
  room(x0, y0, x1, y1) { this.box = [x0, y0, x1, y1]; }
  // c: 볼 곳 at, 크기 size [가로, 세로], 옆으로 도는 각 a, 위아래 e, 멀어지는 정도 far
  look(c) {
    const { width: w, height: h } = this.cv, asp = w / h, [x0, y0, x1, y1] = this.box, d = Math.max(c.size[1] * f / (2 * (y1 - y0)), c.size[0] * f / (2 * (x1 - x0) * asp)) * (c.far || 1);
    return this.C = view([c.at[0] + Math.sin(c.a) * Math.cos(c.e) * d, c.at[1] + Math.sin(c.e) * d, c.at[2] + Math.cos(c.a) * Math.cos(c.e) * d], c.at, FOV, asp, h, { shift: [x0 + x1 - 1, 1 - y0 - y1] });
  }
  clear(col, g = 1) { const { gl, cv } = this; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); const [x0, y0, x1, y1] = this.box; this.bg({ ASP: cv.width / cv.height, C: col.map((v) => v * g), O: [(x0 + x1) / 2, 1 - (y0 + y1) / 2] }); }
  spot(P) { return spot(this.C, P); }
}
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C; uniform vec2 O; ${NOISE} void main(){ vec2 p=(u-O)*vec2(ASP,1.); float g=exp(-dot(p,p)*3.4); vec3 c=vec3(.0032,.0030,.0036)+C*g; gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`;

// 용수철 하나. w 빠르기, z 가라앉는 정도(1이면 안 튀고, .4면 조금 지나쳤다가 와요)
export class Sp { constructor(v = 0, w = 6, z = .6) { this.v = this.to = v; this.y = 0; this.w = w; this.z = z; } step(dt) { const n = Math.max(1, Math.ceil(dt / .02)), h = dt / n; for (let i = 0; i < n; i++) { this.y += ((this.to - this.v) * this.w * this.w - 2 * this.z * this.w * this.y) * h; this.v += this.y * h; } return this.v; } snap(v) { this.v = this.to = v; this.y = 0; } }
// 몸을 따라 번지는 용수철 줄: 앞쪽이 먼저 움직이고 뒤쪽이 lag초씩 늦게 따라와요
export class Row {
  constructor(n, v = 0, { lag = .08, w = 5, z = .5 } = {}) { this.s = Array.from({ length: n }, () => new Sp(v, w, z)); this.lag = lag; this.q = [{ t: -9, v }]; this.t = 0; }
  // list: [[몇 초 뒤, 값], …] 또는 값 하나. 값은 수 또는 (자리 0~1) => 수
  to(list) { if (!Array.isArray(list)) list = [[0, list]]; this.q = [this.q[this.q.length - 1], ...list.map(([t, v]) => ({ t: this.t + t, v }))]; }
  step(dt) { this.t += dt; const n = this.s.length; for (let g = 0; g < n; g++) { let v = this.q[0].v; for (const q of this.q) if (this.t >= q.t + g * this.lag) v = q.v; this.s[g].to = typeof v === 'function' ? v(g / (n - 1)) : v; this.s[g].step(dt); } }
  // 움직임 줄이기: 마지막 값으로 바로
  end() { const v = this.q[this.q.length - 1].v, n = this.s.length; this.s.forEach((s, g) => s.snap(typeof v === 'function' ? v(g / (n - 1)) : v)); }
  at(u) { const n = this.s.length - 1, x = cl(u) * n, i = Math.min(n - 1, Math.floor(x)); return mix(this.s[i].v, this.s[i + 1].v, x - i); }
  get v() { return this.s[0].v; }
}
export const TAU = Math.PI * 2;
