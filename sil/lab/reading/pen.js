// 실 붓: 매 장 같은 차례로 실을 놓아요. 그래서 실마다 늘 같은 자리를 맡고, 자세가 바뀌면 따라 움직여요.
import { F } from '../../js/weave.js';
export class Pen {
  constructor(N) { this.N = N; this.q = N / 2800; this.w = new Float32Array(N); this.i = 0; }
  begin(B) { this.B = B; this.i = 0; }
  // 몫 k만큼의 실의 수
  n(k) { return Math.max(3, Math.round(k * this.q)); }
  t(ax, ay, az, bx, by, bz, b, c, g = 0, w = 0) { if (this.i >= this.N) return; const { B } = this, o = this.i * F; if (this.first) this.w[this.i] = w; this.i++; let x = (bx - ax) / 2, y = (by - ay) / 2, z = (bz - az) / 2; const h = Math.hypot(x, y, z) || 1e-4; B[o] = ax + x; B[o + 1] = ay + y; B[o + 2] = az + z; B[o + 3] = h; B[o + 4] = x / h; B[o + 5] = y / h; B[o + 6] = z / h; B[o + 7] = b; B[o + 8] = c[0]; B[o + 9] = c[1]; B[o + 10] = c[2]; B[o + 11] = g; }
  // 남은 실은 어둡게 쉬어요
  end(x = 0, y = 0, z = 0) { while (this.i < this.N) this.t(x, y - 1, z, x, y + 1, z, 0, [1, .8, .5]); }
}
