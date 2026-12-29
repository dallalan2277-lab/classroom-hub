// 무도회장: 윗자리의 해, 양옆의 아치, 촛불, 춤추는 네 쌍, 두 사람 사이에 걸렸던 실. 모두 곧은 실이에요.
// 사람은 비틀린 실 다발이고(프롤로그의 기둥과 같은 원리), 걸은 길은 따로 그리지 않아요. 둘 사이의 곧은 실이 쌓이면 저절로 보여요.
import { cl, mix, ez, sm, N3 } from './gl.js'; import { Loom } from './loom.js'; import { stand, step, BARS } from './dance.js';
const PI = Math.PI, rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }, mixc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const L = N3([-.55, .60, .58]), IVORY = [1, .90, .74], GOLD = [1, .74, .40], AMB = [1, .56, .26], CANDLE = [1, .80, .50], ROSE = [1, .47, .25];
export const S = .088, X = (px) => (px - 51) * S, Z = (py) => (py - 88) * S, TOP = Z(27.2), END = Z(147.6), HAND = 1.18, SUN = [0, 3.15, TOP - 4.6];
const WHO = [IVORY, ROSE]; // 두 사람의 실 색. 자리를 바꾸면 색도 자리를 바꿔요
export class Hall {
  constructor(gl, lite) {
    this.gl = gl; this.lite = lite; this.q = lite ? .6 : 1; this.per = lite ? 8 : 12; this.nb = lite ? 30 : 46; this.nr = lite ? 9 : 16; this.fix = []; this.room(); this.cap = this.fix.length + 8 * (this.nb + this.nr + 14) + 4 * BARS * this.per * 2 + 80; this.W = new Loom(gl, this.cap); this.d = Array.from({ length: 8 }, () => ({ x: 0, z: 0, vx: 0, vz: 0, a: 0, lx: 0, lz: 0, y: 0, on: false, spin: 0 }));
    this.reset();
  }
  reset() { this.T = 0; this.dep = [Infinity, Infinity, Infinity, Infinity]; this.way = 'a'; this.rise = 0; this.fan = 0; this.dim = 1; this.dimT = 1; this.floor = 1; this.one = 0; this.oneT = 0; this.sun = 0; this.pull = [0, 0, 0, 0]; this.pullTo = null; this.ring = [0, 0, 0, 0]; this.me = 0; this.men = 1; this.lead = null; this.wake = new Float32Array(BARS * this.per + 1); for (const o of this.d) o.on = false; this.calm = false; this.t = 0; this.cloth = 1; this.sunA = 1; this.sunT = 1; }
  n(x, least = 3) { return Math.max(least, Math.round(x * this.q)); }
  room() {
    const F = this.fix, a = (P, Q, b, c, g = 0, w = .016, k = 0) => F.push({ P, Q, b, c, g, w, k });
    // 해: 둥근 둘레를 스치는 실과, 길고 짧게 뻗는 빛살
    { const [sx, sy, sz] = SUN, m = this.n(84); for (let i = 0; i < m; i++) { const h = i / m * 2 * PI, r = .98, l = .62; a([sx + r * Math.cos(h) + Math.sin(h) * l, sy + r * Math.sin(h) - Math.cos(h) * l, sz], [sx + r * Math.cos(h) - Math.sin(h) * l, sy + r * Math.sin(h) + Math.cos(h) * l, sz], 1.0, IVORY, 1.6, .020, 1); }
      const n = this.n(132, 54); for (let i = 0; i < n; i++) { const h = (i + .5) / n * 2 * PI, k = i % 6, len = [2.9, 1.2, 1.9, .9, 1.7, 1.25][k] * (.86 + .28 * rnd(i, 1)), t = h + [.72, 1.05, .84, 1.18, .92, 1.1][k], r = 1.04; a([sx + r * Math.cos(h), sy + r * Math.sin(h), sz], [sx + r * Math.cos(h) + len * Math.cos(t), sy + r * Math.sin(h) + len * Math.sin(t), sz], [1.0, .6, .78, .46, .72, .55][k], GOLD, -2.0, .024, 1); } // 빛살은 둘레를 비스듬히 스쳐 나가요
      const u = this.n(26); for (let i = 0; i < u; i++) { const x = ((i + .5) / u - .5) * 2.6; a([x * .5, .01, sz + 1.4], [x * 1.25, .01, sz + 6.4], .34 * Math.exp(-((x / .8) ** 2)), GOLD, -2.4, .05, 1); } }
    // 양옆: 아치가 늘어선 벽. 아치마다 실 다발 기둥과 둘레를 스치는 실
    for (const s of [-1, 1]) for (let j = 0; j < 6; j++) { const x = s * 5.1, z0 = SUN[2] + 1.0 + j * 2.55, z1 = z0 + 1.9, zc = (z0 + z1) / 2, r = .95, y1 = 2.75, lum = mix(.95, .42, j / 5); const c = this.n(8); for (const z of [z0, z1]) for (let i = 0; i < c; i++) { const h = i / c * 2 * PI, h2 = h + 2.3 * s; a([x + .12 * Math.cos(h2), y1, z + .12 * Math.sin(h2)], [x + .13 * Math.cos(h), .02, z + .13 * Math.sin(h)], (.22 + .75 * Math.max(0, -s * Math.cos(h + 1.1)) ** 2) * lum, GOLD, -.7, .020); }
      const m = this.n(20, 8); for (let i = 0; i < m; i++) { const h = (i + .5) / m * PI, l = .42; a([x, y1 + r * Math.sin(h) - Math.cos(h) * l, zc + r * Math.cos(h) + Math.sin(h) * l], [x, y1 + r * Math.sin(h) + Math.cos(h) * l, zc + r * Math.cos(h) - Math.sin(h) * l], .62 * lum, GOLD, 1.8, .018); }
      a([x - s * .1, 1.55, z1 + .32], [x - s * .1, 2.05, z1 + .32], 4.2 * lum, CANDLE, 6, .040, 2); a([x - s * .1, 1.05, z1 + .32], [x - s * .1, 1.52, z1 + .32], .5 * lum, GOLD, 0, .02); a([x - s * .1, -.05, z1 + .32], [x - s * .1, -1.6, z1 + .32], .5 * lum, CANDLE, 3, .05, 2); }
  }
  // 사람이 있는 자리(실의 세계에서): 손짓이 매듭을 놓을 곳을 물을 때도 써요
  body(c, who) { return this.d[c * 2 + who]; }
  hand(c, who) { const a = this.d[c * 2 + who], b = this.d[c * 2 + 1 - who], dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1, r = Math.min(.40, l * .42); return [a.x + dx / l * r, HAND + a.y, a.z + dz / l * r]; }
  tick(dt) {
    const { d, T, dep } = this; this.t += dt; let mv = 0; this.dim += (this.dimT - this.dim) * (1 - Math.exp(-dt * 2.4)); this.one += (this.oneT - this.one) * (1 - Math.exp(-dt * (this.calm ? 9 : 1.9))); this.sun *= Math.exp(-dt * 1.7); this.sunA += (this.sunT - this.sunA) * (1 - Math.exp(-dt * (this.calm ? 30 : 1.7))); for (let c = 0; c < 4; c++) this.ring[c] *= Math.exp(-dt * 2.2);
    for (let c = 0; c < 4; c++) { const t = T - dep[c], P = [stand(c, 0, T, dep), stand(c, 1, T, dep)]; { const gx = P[0][0] - P[1][0], gy = P[0][1] - P[1][1], g = Math.hypot(gx, gy); if (t > 0 && t < 12.5 && g < 9) { const k = 1.9 * ez(1 - g / 9); P[0][1] += k; P[1][1] -= k; } } // 스쳐 지날 때 한 뼘 비켜서요(책에는 누가 먼저인지 없어요)
      for (let w = 0; w < 2; w++) { const o = d[c * 2 + w], x = X(P[w][0]), z = Z(P[w][1]); if (!o.on) { o.on = true; o.x = o.lx = x; o.z = o.lz = z; o.a = w * 2 + c; o.vx = o.vz = 0; } const vx = (x - o.x) / (dt || 1), vz = (z - o.z) / (dt || 1), e = 1 - Math.exp(-dt * 9), sp = Math.hypot(x - o.x, z - o.z); o.x = x; o.z = z; o.vx += (cl(vx, -4, 4) - o.vx) * e; o.vz += (cl(vz, -4, 4) - o.vz) * e; mv = Math.max(mv, Math.abs(o.vx) + Math.abs(o.vz)); o.a += sp * (w ? -1.5 : 1.5); const f = t > 0 && t <= BARS ? t % 4 : 0; o.y = f > 3.62 ? .20 * Math.sin((f - 3.62) / .38 * PI) : 0; } }
    return Math.max(mv * .02, Math.abs(this.oneT - this.one), Math.abs(this.dimT - this.dim), this.sun * .2, ...this.ring);
  }
  // 실을 모두 제자리에 놓아요
  fill() {
    const { W, d, T, dep, dim, one, calm, per } = this; let i = 0; const O1 = this.line || [[-6, 1.2, 0], [6, 1.2, 0]], u1 = one > .002, put = (a, b, c, e, f, g, br, col, ga, am, w, key) => { if (i >= this.cap) return; if (u1 && key !== undefined) { const k = ez(cl(one * 1.7 - .7 * ((key * .618034) % 1))); if (k > .999 && key % 40) return; const [P, Q] = O1; a = mix(a, P[0], k); b = mix(b, P[1], k); c = mix(c, P[2], k); e = mix(e, Q[0], k); f = mix(f, Q[1], k); g = mix(g, Q[2], k); br *= mix(1, .018, k); ga *= 1 - k; } W.put(i++, a, b, c, e, f, g, br, col[0], col[1], col[2], ga, am, w); };
    const rm = dim * mix(1, .15, ez(one * 1.4)); // 방은 마지막에 어두워져요
    for (const r of this.fix) { const k = r.k === 1 ? 1 + 1.3 * this.sun : r.k === 2 ? 1 + .5 * this.sun : 1, b = r.b * k * (r.k === 1 ? rm * this.sunA : rm); if (b < .004) continue; W.put(i++, r.P[0], r.P[1], r.P[2], r.Q[0], r.Q[1], r.Q[2], b, r.c[0], r.c[1], r.c[2], r.g, 0, r.w); }
    // 두 사람 사이에 걸렸던 실: 가운데에서 색이 갈려요
    const N = BARS * per; if (this.cloth > .01) for (let c = 0; c < 4; c++) { const t0 = T - dep[c]; if (!(t0 > 0)) continue; if (this.way === 'a' && c > 0) continue; const last = Math.min(N, Math.floor(t0 * per)), off = this.fan * (1.5 - c) * 3.1, sq = mix(1, .46, this.fan);
      for (let k = 0; k <= last; k++) { const t = k / per, A = step(0, t), B = step(1, t); let ax = X(A[0]), az = Z(A[1]), bx = X(B[0]), bz = Z(B[1]); const age = t0 - t; let y, b, am = 0, w = .021; const l = Math.hypot(ax - bx, az - bz), tight = 1 + 1.5 * Math.exp(-l * .9);
        if (this.way === 'a') { const f = ez((age - .15) / 1.5); y = mix(HAND, .05 + .10 * rnd(k, 2), f) ; b = mix(.95, .50, f) * tight; let n = 0; for (let j = 1; j < 4; j++) { const s = T - dep[j] - t; if (s > 0) { b *= 1.24; if (!calm) am = Math.max(am, .055 * Math.exp(-s * 1.6)); b += .5 * Math.exp(-s * 1.2); } } }
        else { y = HAND + age * mix(this.rise, 6 / Math.max(20, T), this.fan); b = .62 * tight * (1 - sm(5.2, 8.5, y) * (1 - this.fan)); az = mix(az, this.flatZ || 0, this.fan * .9); bz = mix(bz, this.flatZ || 0, this.fan * .9); ax = ax * sq + off; bx = bx * sq + off; }
        b *= this.cloth * (k === last ? 0 : 1); if (b < .01) continue; const mx = (ax + bx) / 2, mz = (az + bz) / 2; put(ax, y, az, mx, y, mz, b, WHO[0], -1.5, am, w, k * 2 + c); put(bx, y, bz, mx, y, mz, b, WHO[1], -1.5, am, w, k * 2 + 1 + c); } }
    // 춤추는 사람: 비틀린 실 다발. 치맛자락은 조금 늦게 따라오고, 허리는 저절로 잘록해져요
    const men = this.men * (1 - ez(one * 1.6)); if (men > .01) for (let c = 0; c < 4; c++) for (let w = 0; w < 2; w++) { const o = d[c * 2 + w], me = this.way === 'a' ? c === 0 && w === this.me : false, live = T >= dep[c] && T <= dep[c] + BARS, lum = (me ? 1.5 : live ? 1.15 : this.way === 'a' ? .36 : .66) * men * mix(1, dim, .6) + (this.pull[c] || 0) * .5, col = WHO[w], lx = cl(-o.vx * .055, -.24, .24), lz = cl(-o.vz * .055, -.24, .24), r0 = w ? .50 : .42, r1 = w ? .21 : .25, y1 = 1.50 + o.y, tw = 2.35, hx = o.x + lx, hz = o.z + lz, tx = o.x - lx * .3, tz = o.z - lz * .3, y0 = .02 + o.y;
      const n = this.nb; for (let k = 0; k < n; k++) { const h = k / n * 2 * PI + o.a, ca = Math.cos(h), sa = Math.sin(h), cb = Math.cos(h + tw), sb = Math.sin(h + tw), nx = ca + cb, nz = sa + sb, nl = Math.hypot(nx, nz) || 1, v = Math.max(0, (nx * -.62 + nz * (this.way === 'a' ? .72 : -.72)) / nl), b = (.10 + .95 * v ** 1.6 + 1.1 * v ** 7) * lum; put(tx + r1 * cb, y1, tz + r1 * sb, hx + r0 * ca, y0, hz + r0 * sa, b, mixc(mixc(col, AMB, .35), mixc(col, IVORY, .5), cl(b)), -.55, 0, .021 / this.q, k + c * 7); }
      for (let k = 0; k < this.nr; k++) { const h = k / this.nr * 2 * PI + o.a, b = .17 * lum; W.put(i++, hx + r0 * Math.cos(h), -y0 - .04, hz + r0 * Math.sin(h), tx + r1 * Math.cos(h + tw), -y1, tz + r1 * Math.sin(h + tw), b, col[0], col[1], col[2], -2.4, 0, .036); }
      // 목과 머리: 작은 실 다발 하나
      for (let k = 0; k < 6; k++) { const h = k / 6 * 2 * PI + o.a; put(tx + .055 * Math.cos(h), y1 + .02, tz + .055 * Math.sin(h), tx + .10 * Math.cos(h + 2.2), y1 + .36, tz + .10 * Math.sin(h + 2.2), .75 * lum, mixc(col, IVORY, .4), .6, 0, .026, k + 3); }
      // 팔: 어깨에서 손까지
      const H = this.hand(c, w); for (let k = 0; k < 2; k++) put(tx, y1 - .05 - .05 * k, tz, H[0], H[1], H[2], .8 * lum, mixc(col, IVORY, .3), -.4, 0, .020, k + 11); }
    // 지금 두 사람이 잡고 있는 실. 뒤로 당기면 손가락에서 꺾여요
    if (this.men > .01) for (let c = 0; c < 4; c++) { const A = this.hand(c, 0), B = this.hand(c, 1), live = T >= dep[c] && T <= dep[c] + BARS, b = (live ? 1.5 : this.way === 'a' ? .4 : .8) * men + this.ring[c] * 2 + this.pull[c] * 1.2, am = calm ? 0 : this.ring[c] * .16; const M = this.pullTo && this.pull[c] > .001 ? this.pullTo : [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2], bent = this.pullTo && this.pull[c] > .001; if (bent) { for (let k = 0; k < 3; k++) { const e = (k - 1) * .02; W.put(i++, A[0], A[1] + e, A[2], M[0], M[1], M[2], b, ...WHO[0], 0, 0, .018); W.put(i++, B[0], B[1] + e, B[2], M[0], M[1], M[2], b, ...WHO[1], 0, 0, .018); } } else for (let k = 0; k < 2; k++) { const e = (k - .5) * .025; put(A[0], A[1] + e, A[2], M[0], M[1] + e, M[2], b, WHO[0], 0, am, .018, k); put(B[0], B[1] + e, B[2], M[0], M[1] + e, M[2], b, WHO[1], 0, am, .018, k); } }
    // 손가락에서 내 사람까지
    if (this.lead) { const { to, a } = this.lead, H = this.hand(0, this.me), o = d[this.me]; for (let k = 0; k < 7; k++) { const y = mix(.75, 1.75, k / 6); W.put(i++, to[0], to[1], to[2], mix(o.x, H[0], k === 3 ? 1 : .25), k === 3 ? H[1] : y, mix(o.z, H[2], k === 3 ? 1 : .25), (k === 3 ? 1.5 : .5) * a, 1, .86, .60, -1.2, 0, .014); } }
    // 마지막에 남는 두 가닥: 내 실, 그리고 해에서 온 금빛 실
    if (one > .02) { const [P, Q] = O1, k = ez(one), am = calm ? 0 : this.ring[0] * .12; const f = this.way === 'a' ? [WHO[0], WHO[1]] : [WHO[1], WHO[0]], M = P.map((v, n) => (v + Q[n]) / 2); W.put(i++, P[0], P[1], P[2], M[0], M[1], M[2], 1.8 * k, ...f[0], 0, am, .024); W.put(i++, Q[0], Q[1], Q[2], M[0], M[1], M[2], 1.8 * k, ...f[1], 0, am, .024); if (this.gold) { const [G, H] = this.gold, z = ez(cl(one * 1.5 - .5)); W.put(i++, G[0], G[1], G[2], mix(G[0], H[0], z), mix(G[1], H[1], z), mix(G[2], H[2], z), 1.5 * z, 1, .70, .30, 0, 0, .022); } }
    W.n = i; return i;
  }
}
