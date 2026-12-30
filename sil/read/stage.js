// 인형의 무대: 눈, 바탕의 은은한 빛, 용수철. 그림 장치(gl)는 엔진의 것을 같이 써요
import { cl, mix, view, spot, full, NOISE } from '../js/gl.js';
const FOV = .74, f = 1 / Math.tan(FOV / 2);
export class Stage {
  constructor(gl) { this.gl = gl; this.bg = full(gl, BG); this.box = [0, 0, 1, 1]; }
  free() { this.bg.free(); }
  // 인형이 설 네모(화면의 0~1)
  room(x0, y0, x1, y1) { this.box = [x0, y0, x1, y1]; }
  // c: 볼 곳 at, 크기 size [가로, 세로], 옆으로 도는 각 a, 위아래 e, 멀어지는 정도 far. w, h는 캔버스의 크기
  look(c, w, h) {
    const asp = w / h, [x0, y0, x1, y1] = this.box, d = Math.max(c.size[1] * f / (2 * (y1 - y0)), c.size[0] * f / (2 * (x1 - x0) * asp)) * (c.far || 1); this.w = w; this.h = h;
    return this.C = view([c.at[0] + Math.sin(c.a) * Math.cos(c.e) * d, c.at[1] + Math.sin(c.e) * d, c.at[2] + Math.cos(c.a) * Math.cos(c.e) * d], c.at, FOV, asp, h, { shift: [x0 + x1 - 1, 1 - y0 - y1] });
  }
  // 바탕: 실 한 가닥 곁의 빛 c0(화면의 자리 o0)에서 인형 둘레의 빛 c1으로
  clear(w, h, c0, o0, c1 = [0, 0, 0]) { const { gl, box: [x0, y0, x1, y1] } = this; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); this.bg({ ASP: w / h, C: c0, O: [o0[0], 1 - o0[1]], C1: c1, O1: [(x0 + x1) / 2, 1 - (y0 + y1) / 2] }); }
  spot(P) { return spot(this.C, P); }
  // 화면의 점(0~1)을 인형이 선 평면으로
  plane(u, v) { const c = this.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f, d = [0, 1, 2].map((i) => c.x[i] * a + c.y[i] * b - c.z[i]), t = -c.eye[2] / d[2]; return [c.eye[0] + d[0] * t, c.eye[1] + d[1] * t, 0]; }
}
// 인형이 다 올라오면 실 곁의 빛(C)이 없으니, 느린 기기에서 무거운 얼룩 무늬(fb)도 세지 않아요
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C,C1; uniform vec2 O,O1; ${NOISE} void main(){ vec2 k=vec2(ASP,1.),q=(u-O1)*k; vec3 c=vec3(.0032,.0030,.0036)+C1*exp(-dot(q,q)*3.4); if(C.x>.00001){ vec2 p=(u-O)*k; c+=C*exp(-dot(p,p)*2.6)*(.75+.5*fb(u*k*2.5)); } gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`;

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
