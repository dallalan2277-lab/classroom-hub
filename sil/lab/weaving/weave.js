// 실의 자리를 셈하는 곳. 날실 144가닥(곡 여섯 × 24), 씨실(단마다 24가닥), 그리고 모든 날실이 걸린 맨 처음의 실 한 가닥(cord).
// 자세를 옮길 때도 실은 두 끝만 움직여서 언제나 곧아요: 한 가닥(one) → 베틀(loom) 또는 고리(ring) → 천(cloth) → 다시 한 가닥
import { cl, mix, ez } from './gl.js'; import { NW, NR, F, PC, RB, WZ, MAX } from './cloth.js'; import { WARP } from './mine.js';
export const GILT = [1, .72, .30], IVORY = [1, .90, .74], AMB = [1, .74, .44], PI2 = Math.PI * 2;
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export const lit = (h) => { const c = rgb(h), m = Math.max(...c, .01); return c.map((v) => .95 * mix(v / m, 1, .26)); }; // 벽의 색을 실이 빛날 만큼 밝혀요(sil/lesson/gate.js의 lit과 같은 셈)
export const RAWC = [1, .92, .78]; const DYE = WARP.map((w) => lit(w.hex));
const L3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
// 곡과 곡이 만나는 자리에서는 실이 몇 가닥씩 섞여요. OWN[i]는 i번째 날실이 본디 몇 번째인지(곡과 음을 정해요)
export const OWN = Array.from({ length: NW }, (_, i) => i); for (let z = 1; z < 6; z++) { const b = z * WZ; for (const [p, q] of [[b - 1, b], [b - 3, b + 2], [b - 6, b + 5]]) { OWN[p] = q; OWN[q] = p; } }
export const zone = (i) => Math.floor(OWN[i] / WZ), noteOf = (i) => Math.floor((OWN[i] % WZ) * 8 / WZ);
// 번호 3, 5, 8은 천에서 금빛 무늬 세 개, 다섯 개, 여덟 개가 돼요. 한 칸은 날실 열여덟, 씨실 스물네 가닥이고, 무늬 하나는 비스듬한 잎 모양이에요
const SPOT = { 3: [[0, 0], [1, 1], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 8: [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2]] };
const LEAF = [[0], [0, 1], [0, 1, 2], [0, 1, 2], [1, 2], [2]];
const CELLS = Object.fromEntries(Object.entries(SPOT).map(([d, L]) => { const m = new Uint8Array(PC * RB); for (let r = 0; r < RB; r++) for (let x = 0; x < PC; x++) m[r * PC + x] = r === RB - 2 ? (x % 3 ? 20 : 255) : (x * 5 + r * 3) % 8 === 0 ? 232 : 255; for (const [a, b] of L) LEAF.forEach((L2, r) => L2.forEach((x) => { m[(1 + b * 7 + r) * PC + 2 + a * 5 + x] = 0; })); return [d, m]; }));
export const shapeOf = (tall) => (tall ? { hw: 3.15, y0: -2.9, y1: 2.0, y2: 5.0, cy: .9, R: 3.1 } : { hw: 3.4, y0: -2.55, y1: 1.65, y2: 4.2, cy: .75, R: 3.05 });

export class Fabric {
  constructor() { this.O = new Float32Array(MAX * F); this.map = new Uint8Array(NW * NR); this.vib = new Float32Array(NW + NR); this.w = 1; this.pp = 5; this.reset({ warp: WARP.map(() => true), weft: [], digits: [3, 5, 3, 5, 3, 5, 3, 3] }); }
  reset(M) {
    this.map.fill(255); this.ver = (this.ver || 0) + 1; this.vib.fill(0); this.M = M; this.dye = M.warp.map((x) => (x ? 1 : 0)); this.dyeT = this.dye.slice(); this.band = []; this.B = 5; this.Bf = 5;
    this.o = { un: 0, ring: 0, turn: 0, tight: 0, amb: .2, end: 0, back: 0, lit: 1, shed: 1, gap: 0 }; this.shedT = 1; this.tilt = [0, 0]; this.tiltT = [0, 0]; this.hl = new Float32Array(32); this.tug = [0, 0]; this.jig = 0; this.pre = new Float32Array(NR);
  }
  // 새 단: D 번호, dir 왼쪽에서(1) 또는 오른쪽에서(-1), gold 금빛 실인지
  add(D, dir = 1, gold = true, x = {}) { const b = { D, dir, gold, s: 0, to: 0, set: 0, r: new Float32Array(RB), hv: 0, c: 0, k: this.band.length, ...x }; this.band.push(b); return b; }
  cells(b) { const { map } = this, up = b.s * NW + .001; for (let r = 0; r < RB; r++) for (let i = 0; i < NW; i++) { const n = b.dir > 0 ? i : NW - 1 - i, d = b.D[Math.floor(n / PC)]; map[(b.k * RB + r) * NW + i] = n < up && d ? CELLS[d][r * PC + i % PC] : 255; } this.ver++; }
  drop(k) { this.map.fill(255, k * RB * NW, (k + 1) * RB * NW); this.band.length = k; this.ver++; }
  get rows() { return Math.max(1, this.Bf * RB); }
  get fell() { let n = 0; for (const b of this.band) n += ez(b.set); return Math.min(1, n * RB / this.rows); } // 여기까지 짜였어요(0~1)
  frame() {
    const { hw, y0, y1, y2 } = this.S, k = ez(this.o.tight), a = 1.0 * k, [tx, ty] = this.tilt, yb = mix(y0, y0 + .15, k), yt = mix(y1, y1 + .55, k), top = mix(y2, yt + .34, k), w = this.w * hw;
    const z = (sx, sy) => (sx * sy * a) + sx * tx * k + sy * ty * k; this.C = [[-w, yb - .3, z(-1, -1) + .1 * (1 - k)], [w, yb - .3, z(1, -1) - .1 * (1 - k)], [-w, top, z(-1, 1) - .3 * (1 - k)], [w, top, z(1, 1) - 1.0 * (1 - k)]];
    const h = top - yb + .3; this.t0 = .3 / h; this.t1 = (yt - yb + .3) / h; const g = this.tug; if (g[0] || g[1]) for (const c of [this.C[2], this.C[3]]) { c[0] += g[0] * .5; c[1] += g[1] * .75; } if (this.o.back) for (const c of this.C) { c[2] -= 7 * this.o.back; c[1] += 1.0 * this.o.back; }
  }
  pt(s, v) { const C = this.C, t = this.t0 + (this.t1 - this.t0) * v; return L3(L3(C[0], C[1], s), L3(C[2], C[3], s), t); } // 천 위의 점. s 가로 0~1, v 세로 0~1
  put(n, P, Q, u0, u1, c, b, kind, wov, id, w, amp) { const O = this.O, o = n * F; O[o] = P[0]; O[o + 1] = P[1]; O[o + 2] = P[2]; O[o + 3] = u0; O[o + 4] = Q[0]; O[o + 5] = Q[1]; O[o + 6] = Q[2]; O[o + 7] = u1; O[o + 8] = c[0]; O[o + 9] = c[1]; O[o + 10] = c[2]; O[o + 11] = b; O[o + 12] = kind + .98 * cl(wov); O[o + 13] = id; O[o + 14] = w; O[o + 15] = amp; }
  iris() { return mix(.03, .84, Math.pow(cl(this.o.turn / 5), .8)); } // 고리 가운데가 비어 있는 만큼(0 모두 한 매듭을 지남)
  rimP(a) { const { R, cy } = this.S; return [R * Math.sin(a), cy + R * Math.cos(a), 1.0]; } // 앞쪽 고리 위의 점. a는 맨 위에서 시계 방향
  step(dt, on) {
    const o = this.o, k = (r) => 1 - Math.exp(-dt * r); this.Bf += (this.B - this.Bf) * k(5); o.shed += (this.shedT - o.shed) * k(2.4); for (let i = 0; i < 6; i++) this.dye[i] += (this.dyeT[i] - this.dye[i]) * k(1.8); for (let i = 0; i < 2; i++) this.tilt[i] += (this.tiltT[i] - this.tilt[i]) * k(3.2); for (let i = 0; i < this.vib.length; i++) this.vib[i] *= Math.exp(-dt * 3.2); this.jig *= Math.exp(-dt * 2.6);
    for (const b of this.band) if (b.free) {
      if (b.s < 1 || b.set < .999) { const s0 = b.s; b.s = Math.min(1, b.s + Math.min(Math.max(0, b.to - b.s) * k(10), dt * (b.vmax || .52))); if (b.to >= 1 && b.s > .996) b.s = 1; if (b.s !== s0) for (let i = Math.floor(s0 * NW); i < Math.floor(b.s * NW); i++) this.vib[b.dir > 0 ? i : NW - 1 - i] = 1; }
      while (b.c < 8 && b.s >= (b.c + .5) / 8) { if (on) on(b, b.c); b.c++; } if (b.s >= 1) { if (!b.end) { b.end = true; this.cells(b); this.shedT = -this.shedT; if (this.fin) this.fin(b); } b.set = Math.min(1, b.set + (1.002 - b.set) * k(4)); } for (let r = 0; r < RB; r++) b.r[r] += (b.s - b.r[r]) * k(b.s >= 1 ? 9 : 14 - Math.abs(r / RB - .5) * 16);
    }
  }
  // 모든 실의 두 끝을 다시 적어요. one: [위 끝, 아래 끝] 한 가닥이 놓이는 자리
  fill(one) {
    this.frame(); const { o, S, C, t0, t1 } = this, { R, cy } = S, ring = o.ring, R0 = this.rows, fine = cl((this.pp - 2.6) / 1.8), thin = mix(.62, 1, cl(this.pp / 4.6)), wm = mix(1.10, .84, fine), pitch = S.hw * 2 / NW, rowH = (C[2][1] - C[0][1]) * (t1 - t0) / R0, phi = 2 * Math.acos(this.iris()), sp = o.turn * PI2, zf = -3.4, R2 = R * 1.12, B = o.lit * (1 - .70 * o.back), lo = -t0 / (t1 - t0), hi = (1 - t0) / (t1 - t0), vf = this.fell, tk = ez(o.tight), open = o.gap * (1 - tk), sk = .075 * o.shed * (1 - tk), KR = ez(cl(1 - ring / .12)); this.K = ring > 0 ? KR : 1;
    const cir = (r, a, z) => [r * Math.sin(a), cy + r * Math.cos(a), z], topS = (s, p) => { const x = s * 2 - 1, t = Math.abs(x); return .5 + .5 * Math.sign(x || 1) * (open + (1 - open * .82) * t) + p * sk; };
    for (let i = 0; i < NW; i++) {
      const s = (i + .5) / NW, z = zone(i), n = OWN[i], e = ez(cl(o.un * 1.75 - s * .75)), p = i % 2 ? 1 : -1, c = L3(RAWC, DYE[z], this.dye[z]), dl = mix(.72, 1, this.dye[z]), v = this.vib[i]; let P, Q, u0 = vf, u1 = hi, kA = 0, w = .026, b = mix(.80 * thin, 1, tk);
      if (ring > 0) { const q = ez(cl(ring * 1.5 - s * .5)), a = PI2 * s + sp; P = L3(L3(C[0], C[1], s), cir(R, a + phi / 2, 1.0), q); Q = L3(L3(C[2], C[3], s), cir(R2, a - phi / 2, zf), q); u0 = lo; kA = KR; w = mix(pitch * wm, .030, ring); b = mix(1, .62, ring); }
      else { P = this.pt(s, vf); Q = L3(C[2], C[3], topS(s, p)); Q[2] += p * .35 * o.shed * (1 - tk); kA = tk; w = mix(.026, pitch * wm, tk); }
      if (e < 1) { const g = L3(one[0], one[1], .06 + .88 * n / NW), h = L3(one[0], one[1], .06 + .88 * (n + 1) / NW); P = L3(h, P, e); Q = L3(g, Q, e); }
      this.put(i, P, Q, u0, u1, c, (b * dl + v * .9) * B, 0, kA, i, w, v * .03 * (1 - kA));
      const on = ring > 0 ? 0 : cl(vf * 40) * e; this.put(NW + i, this.pt(s, on ? lo : 0), this.pt(s, on ? vf : .001), on ? lo : 0, on ? vf : .001, c, (dl + v * .8) * B * on, 0, 1, i, pitch * wm, 0);
    }
    let n = NW * 2; for (const b of this.band) for (let r = 0; r < RB; r++) {
      const j = b.k * RB + r, v = (j + .5) / R0, c = b.gold ? GILT : RAWC, vc = (b.k + .5) * RB / R0, set = b.free ? ez(b.set) : 1, L = b.dir > 0, h = b.r[r], tail = -mix(.10, .008, set), hand = vc + b.hv + (v - vc) * mix(.10, 1, set), a1 = h + (b.s >= 1 ? .008 : 0); let s0 = L ? tail : 1 - tail, s1 = L ? a1 : 1 - a1, P = this.pt(s0, mix(vc + (v - vc) * 1.7, v, set)), Q = this.pt(s1, hand), br = !b.free || b.s > .002 ? 1 : 0, k = set, w = mix(.022, rowH * .80, set);
      if (ring > 0) { const pr = this.pre[j], q = ez(cl(ring * 1.5 - (r / RB) * .5)), a = -PI2 * (j / (RB * 5)) - sp * .5, far = 1 + (1 - pr) * 4; br = pr; P = L3(this.pt(-.008, v), cir(R * far, a - phi / 2, 1.0), q); Q = L3(this.pt(1.008, v), cir(R2 * far, a + phi / 2, zf), q); s0 = -.008; s1 = 1.008; k = KR; w = mix(rowH * .80, .028, ring); }
      if (set < 1) P[2] += .1; this.put(n++, P, Q, s0, s1, c, (mix(1.5, 1.25, k) * br + this.vib[j + NW] * 1.0) * B, 1, k, j, w, 0);
    }
    this.n = n;
  }
  // 맨 처음의 실: 곧은 여덟 도막. 한 가닥일 때는 한 줄, 고리에서는 여덟 매듭을 지나는 팔각형, 베틀과 천에서는 모든 날실이 걸린 윗줄이에요
  cord(one) {
    const { o, C } = this, P = [], e = ez(o.un), T = (s) => L3(C[2], C[3], s); for (let i = 0; i <= 8; i++) { const u = i / 8; let p = T(-1.7 + 4.4 * u); if (o.ring > 0) p = L3(p, this.rimP(PI2 * u), ez(o.ring)); p = L3(L3(one[0], one[1], u), p, e); if (o.end > 0) p = L3(p, L3(one[0], one[1], u), ez(o.end)); P.push(p); }
    const m = mix(.32, 1, o.end); if (this.tug[0] || this.tug[1]) for (let i = 1; i < 8; i++) { const f = 1 - Math.abs(i - 4) / 4; P[i][0] += this.tug[0] * f * m; P[i][1] += this.tug[1] * f * m; } return P;
  }
  near(s, v) { return s < -.03 || s > 1.03 || v < -.05 || v > 1.05 ? null : [cl(Math.floor(s * NW), 0, NW - 1), cl(Math.floor(v * this.B * RB), 0, this.B * RB - 1)]; }
}
