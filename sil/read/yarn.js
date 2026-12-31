// 실 붓: 판화 인형 곁에 실로 지은 것을 그려요. 매 장 곧은 실을 하나씩 놓으면 paper.js가 한 번에 그려요(시안 (가)의 pen.js에서 옮김).
// 음표 머리는 실뭉치처럼 여러 방향으로 감기고, 기둥과 꼬리와 화음은 비틀린 실다발이에요.
import { cl, mix, rnd } from '../js/shape.js'; import { F } from '../js/weave.js'; import { TAU } from './stage.js';
const AX = [[.2, .95, .24], [.86, -.3, .4], [-.5, .5, .7]];
export class Yarn {
  constructor(max) { this.max = max; this.B = new Float32Array(max * F); this.D = new Float32Array(max * 4); this.i = 0; this.q = 1; this.vib = 0; }
  begin(q, vib) { this.i = 0; this.q = q; this.vib = vib; this.fat = 1 / Math.sqrt(q); }
  n(k) { return Math.max(3, Math.round(k * this.q)); }
  // 실 하나: 두 끝, 밝기, 색, 빛이 모이는 꼴, 굵기
  t(ax, ay, az, bx, by, bz, b, c, g, w) { if (this.i >= this.max || b < .004) return; const { B, D } = this, o = this.i * F, d = this.i * 4, x = (bx - ax) / 2, y = (by - ay) / 2, z = (bz - az) / 2, h = Math.hypot(x, y, z) || 1e-4; B[o] = ax + x; B[o + 1] = ay + y; B[o + 2] = az + z; B[o + 3] = h; B[o + 4] = x / h; B[o + 5] = y / h; B[o + 6] = z / h; B[o + 7] = b; B[o + 8] = c[0]; B[o + 9] = c[1]; B[o + 10] = c[2]; B[o + 11] = g; D[d + 1] = this.vib * (.4 + rnd(this.i, 2)); D[d + 2] = D[d + 3] = w * this.fat; this.i++; }
  // 둥근 머리. r 크기, sq 디딜 때 눌리는 정도, tilt 기운 정도
  head(n, x, y, z, r, sq, b, c, tilt) { n = this.n(n); const co = Math.cos(tilt), si = Math.sin(tilt), rx = .62 * r * (1 + .25 * sq), ry = .45 * r * (1 - .35 * sq); for (let i = 0; i < n; i++) { const h = i * 2.39996, w = 1 - 1.12 * (i + .5) / n, q = Math.sqrt(Math.max(0, 1 - w * w)), nx = Math.cos(h) * q, ny = Math.sin(h) * q, A = AX[Math.floor((nx * .8 + ny * .6 + 1) * 1.5) % 3], tx = ny * A[2] - w * A[1], ty = w * A[0] - nx * A[2], tz = nx * A[1] - ny * A[0], l = .60 / (Math.hypot(tx, ty, tz) || 1), s = cl(.36 - .30 * nx + .62 * ny + .34 * w), X0 = (nx * .93 - tx * l) * rx, Y0 = (ny * .93 - ty * l) * ry, X1 = (nx * .93 + tx * l) * rx, Y1 = (ny * .93 + ty * l) * ry; this.t(x + co * X0 - si * Y0, y + si * X0 + co * Y0, z + (w * .93 - tz * l) * ry, x + co * X1 - si * Y1, y + si * X1 + co * Y1, z + (w * .93 + tz * l) * ry, b * (.05 + 1.35 * s * s) * (.7 + .6 * rnd(i, 4)), c, .9, .034 * r); } }
  // 기둥
  rod(n, a, b, r, lit, c) { n = this.n(n); for (let i = 0; i < n; i++) { const h = i / n * TAU, u = h + 1.9; this.t(a[0] + Math.cos(h) * r, a[1], a[2] + Math.sin(h) * r, b[0] + Math.cos(u) * r, b[1], b[2] + Math.sin(u) * r, lit * (.35 + .65 * cl(.5 + .6 * Math.sin(h + .9))), c, 0, .019); } }
  // 두 기둥을 잇는 꼬리
  beam(n, a, b, d, lit, c) { n = this.n(n); for (let i = 0; i < n; i++) { const v = (i + .5) / n, z = .16 * Math.sin(v * Math.PI); this.t(a[0], a[1] - v * d, a[2] + z, b[0], b[1] - v * d, b[2] + z, lit * (1.1 - .7 * v), c, .25, .022); } }
  // 비틀리며 올라가는 다발. twist 비틀린 정도
  twist(n, x, y0, y1, z, r0, r1, twist, lit, c) { n = this.n(n); for (let i = 0; i < n; i++) { const h = i / n * TAU, u = h + twist; this.t(x + Math.cos(h) * r0, y0, z + Math.sin(h) * r0, x + Math.cos(u) * r1, y1, z + Math.sin(u) * r1, lit * (.35 + .65 * cl(.5 + .7 * Math.sin((h + u) / 2 + 2.3))), c, -.9, .017); } }
}
export const tone = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
