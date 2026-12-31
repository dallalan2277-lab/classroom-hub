// 춤추는 자리: 윗자리의 해, 양옆의 아치와 촛불, 춤추는 네 쌍, 두 사람 사이에 걸렸던 실, 그리고 끝에 둘러서는 무도회장(껍질).
// 사람은 비틀린 실 다발이고(프롤로그의 기둥과 같은 원리), 걸은 길은 따로 그리지 않아요. 둘 사이의 곧은 실이 쌓이면 저절로 보여요.
// 사람이 저마다 움직여서 매 장 실의 자리를 다시 적어요(weave). 적는 틀은 엔진의 것(실 하나에 수 열둘) 그대로예요.
import { CANDLE, cl, ez, F, GOLD, IVORY, mix, mixc, PI, rnd } from '../shape.js';
import { BARS, stand, step as foot } from './dance-path.js';
import { candle, flame, lightAt, scallop, tiers, TIERS } from './dance-shell.js';
const AMB = [1, .56, .26], ROSE = [1, .47, .25], WHO = [IVORY, ROSE]; // 두 사람의 실 색. 자리를 바꾸면 색도 자리를 바꿔요
// 책의 자리(쪽 너비 100)를 실의 세계로
const S = .088; export const X = (px) => (px - 51) * S, Z = (py) => (py - 88) * S, HAND = 1.18, SUN = [0, 3.15, Z(27.2) - 4.6], DEP = [0, 8, 16, 24]; // DEP 쌍마다 출발하는 마디
const GAP = 280; // 한 가닥만 남을 때 보이는 실의 차례(shape.js의 line). 그 자리에 나와 상대가 잡은 실을 두어, 첫 실이 둘 사이의 실이 되고 둘 사이의 실이 마지막 한 가닥이 돼요
// 실의 수마다 뭉치의 크기: q 방, tier 껍질, per 한 마디에 남기는 실, nb 옷자락, nr 바닥에 비친 옷자락, nh 머리, na 팔, fat 가는 실을 굵게
const LEVEL = (N) => (N >= 2800 ? { q: 1, tier: 1, per: 12, nb: 46, nr: 16, nh: 6, na: 2, fat: 1 } : N >= 1700 ? { q: .6, tier: .5, per: 8, nb: 30, nr: 9, nh: 6, na: 2, fat: 1.15 } : { q: .36, tier: .27, per: 5, nb: 19, nr: 4, nh: 3, na: 1, fat: 1.6 });

// ---- 지금의 모습(실의 수와 상관없어요). want에 적은 것만 처음과 달라요
//   T 몇째 마디까지 추었나, sk·skT 무도회장이 솟은 만큼과 솟을 만큼, wv·wvT 둘레가 물결치는 정도, dim·dimT 방의 밝기, sun 해가 잠깐 밝아지는 것, ring 쌍마다 잡은 실의 떨림, d 사람 여덟
export function state(want = {}) { const s = { T: 0, sk: 0, wv: 0, dim: 1, sun: 0, calm: false, ...want }; s.skT = s.sk; s.wvT = s.wv; s.dimT = s.dim; s.ring = new Float32Array(4); s.d = Array.from({ length: 8 }, (_, i) => ({ x: 0, z: 0, y: 0, lx: 0, lz: 0, vx: 0, vz: 0, a: (i & 1) * 2 + (i >> 1) })); at(s, s.T); for (const o of s.d) { o.lx = o.x; o.lz = o.z; } return s; }
// T마디에 사람들을 세워요. 스쳐 지날 때는 한 뼘 비켜서요(책에는 누가 먼저인지 없어요). 네 마디마다 끝에서 작게 뛰어요
export function at(s, T) {
  s.T = T; for (let c = 0; c < 4; c++) { const t = T - DEP[c], A = stand(c, 0, T, DEP), B = stand(c, 1, T, DEP), g = Math.hypot(A[0] - B[0], A[1] - B[1]), k = t > 0 && t < 12.5 && g < 9 ? 1.9 * ez(1 - g / 9) : 0, f = t > 0 && t <= BARS ? t % 4 : 0, y = f > 3.62 ? .20 * Math.sin((f - 3.62) / .38 * PI) : 0;
    [[A, k], [B, -k]].forEach(([P, e], w) => { const o = s.d[c * 2 + w]; o.x = X(P[0]); o.z = Z(P[1] + e); o.y = y; }); }
}
// 아직 차례가 먼 쌍은 어둡게 기다려요(눈 바로 앞에 서 있어서 글을 가리지 않게)
const wait = (c, T) => mix(.3, 1, cl(1 - (DEP[c] - T - 8) / 9));
// 쌍 c의 사람 w의 손
export function hand(s, c, w) { const a = s.d[c * 2 + w], b = s.d[c * 2 + 1 - w], dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1, r = Math.min(.40, l * .42); return [a.x + dx / l * r, HAND + a.y, a.z + dz / l * r]; }
// 한 걸음. 돌려주는 값은 얼마나 움직이고 있는지
export function step(s, dt) {
  const to = (k, x, r) => { s[k] += (x - s[k]) * (1 - Math.exp(-dt * r)); return Math.abs(x - s[k]); }, { calm } = s; let mv = Math.max(to('dim', s.dimT, 2.4), to('sk', s.skT, calm ? 12 : 4), to('wv', s.wvT, calm ? 30 : 1.5), s.sun * .2); s.sun *= Math.exp(-dt * 1.7); for (let c = 0; c < 4; c++) { s.ring[c] *= Math.exp(-dt * 2.2); mv = Math.max(mv, s.ring[c]); }
  const e = 1 - Math.exp(-dt * 9); s.d.forEach((o, i) => { const dx = o.x - o.lx, dz = o.z - o.lz; o.lx = o.x; o.lz = o.z; o.vx += (cl(dx / (dt || 1), -4, 4) - o.vx) * e; o.vz += (cl(dz / (dt || 1), -4, 4) - o.vz) * e; o.a += Math.hypot(dx, dz) * (i & 1 ? -1.5 : 1.5); mv = Math.max(mv, (Math.abs(o.vx) + Math.abs(o.vz)) * .02); }); return mv;
}

const cache = {};
export const stageOf = (N) => cache[N] || (cache[N] = new Stage(N));
export class Stage {
  constructor(N) {
    const V = this.V = LEVEL(N); this.N = N; this.O = new Float32Array(N * F); this.B = new Float32Array(N * 2); this.sun = []; this.skin = []; this.room(); for (const s of tiers(V.tier)) this.skin.push({ P: s.src[0], Q: s.src[1], b: 0, c: s.c, g: s.g, w: s.w, D: s.D, b1: s.b, c1: s.c, g1: s.g, w1: s.w, lag: .85 * s.t / TIERS + .25 * Math.abs(s.h) / PI, t: s.t, hop: 0, k: 0 });
    // 걸은 자리마다 둘 사이의 실이 걸리는 곳
    this.path = Array.from({ length: BARS * V.per + 1 }, (_, k) => { const A = foot(0, k / V.per), B = foot(1, k / V.per), a = [X(A[0]), Z(A[1])], b = [X(B[0]), Z(B[1])]; return [...a, ...b, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 1 + 1.5 * Math.exp(-.9 * Math.hypot(a[0] - b[0], a[1] - b[1])), .05 + .10 * rnd(k, 2)]; });
    // 그리는 차례대로 자리를 줘요: 해, 방(껍질), 남은 실, 사람, 다른 쌍이 잡은 실. GAP마다의 자리는 내가 잡은 실의 것
    this.mine = Array.from({ length: Math.ceil(N / GAP) }, (_, n) => n * GAP); let k = 0; const take = (n) => Uint16Array.from({ length: n }, () => { while (k % GAP === 0) k++; return k++; }); this.iSun = take(this.sun.length); this.iSkin = take(this.skin.length); this.iPath = take(this.path.length * 2); this.iMen = take(8 * (V.nb + V.nr + V.nh + V.na)); this.iHeld = take(3 * V.na * 2);
    this.used = k - Math.ceil(k / GAP) + this.mine.length; this.over = k - N; if (this.over > 0) throw new Error(`실이 ${this.over}가닥 넘쳐요`); for (; k < N; k++) if (k % GAP) this.put(k, 0, HAND, 0, 1, HAND, 0, 0, IVORY, 0, 0, .017); this.was = {}; this.ver = 0;
  }
  n(x, least = 3) { return Math.max(least, Math.round(x * this.V.q)); }
  put(i, px, py, pz, qx, qy, qz, b, c, g, amp, w) { const { O, B } = this, o = i * F, x = (qx - px) / 2, y = (qy - py) / 2, z = (qz - pz) / 2, h = Math.sqrt(x * x + y * y + z * z) || 1e-4; O[o] = px + x; O[o + 1] = py + y; O[o + 2] = pz + z; O[o + 3] = h; O[o + 4] = x / h; O[o + 5] = y / h; O[o + 6] = z / h; O[o + 7] = b < .004 ? 0 : b; O[o + 8] = c[0]; O[o + 9] = c[1]; O[o + 10] = c[2]; O[o + 11] = g; B[i * 2] = amp; B[i * 2 + 1] = w; }
  // 방. 아치와 촛불의 실은 저마다 껍질에서 갈 자리(to)를 알아요: 둥근 테두리는 조개껍데기로, 기둥은 촛대로
  room() {
    const { fat } = this.V, low = this.V.q < .5, sun = (P, Q, b, c, g, w) => this.sun.push({ P, Q, b, c, g, w: w * fat, up: P[1] > .05 }), wall = (P, Q, b, c, g, w, to, k = 0, fl = false) => { const D = [to(0), to(1)], h = Math.atan2(D[0][0][0], -(D[0][0][2] - .5)), v = lightAt(h); this.skin.push({ P, Q, b, c, g, w: w * fat, D, lag: .30 + .5 * Math.abs(h) / PI, t: 1, hop: .8, k, ...(fl ? { b1: 4.6 * mix(.55, 1, v), c1: CANDLE, g1: 5, w1: .085 } : g > 1 ? { b1: 1.6 * v + .1, c1: mixc(GOLD, IVORY, .5), g1: -.9, w1: .040 * fat } : { b1: (.35 + 1.6 * b) * mix(.5, .9, v), c1: GOLD, g1: -.4, w1: .028 * fat }) }); };
    // 해: 둥근 둘레를 스치는 실과, 둘레를 비스듬히 스쳐 나가는 길고 짧은 빛살
    { const [sx, sy, sz] = SUN, m = this.n(84), n = this.n(132, low ? 42 : 54), u = this.n(26); for (let i = 0; i < m; i++) { const h = i / m * 2 * PI, r = .98, l = .62; sun([sx + r * Math.cos(h) + Math.sin(h) * l, sy + r * Math.sin(h) - Math.cos(h) * l, sz], [sx + r * Math.cos(h) - Math.sin(h) * l, sy + r * Math.sin(h) + Math.cos(h) * l, sz], 1.0, IVORY, 1.6, .020); }
      for (let i = 0; i < n; i++) { const h = (i + .5) / n * 2 * PI, k = i % 6, len = [2.9, 1.2, 1.9, .9, 1.7, 1.25][k] * (.86 + .28 * rnd(i, 1)), t = h + [.72, 1.05, .84, 1.18, .92, 1.1][k], r = 1.04; sun([sx + r * Math.cos(h), sy + r * Math.sin(h), sz], [sx + r * Math.cos(h) + len * Math.cos(t), sy + r * Math.sin(h) + len * Math.sin(t), sz], [1.0, .6, .78, .46, .72, .55][k], GOLD, -2.0, .024); }
      for (let i = 0; i < u; i++) { const x = ((i + .5) / u - .5) * 2.6; sun([x * .5, .01, sz + 1.4], [x * 1.25, .01, sz + 6.4], .34 * Math.exp(-((x / .8) ** 2)), GOLD, -2.4, .05); } }
    // 양옆: 아치 여섯씩. 아치마다 실 다발 기둥 둘, 둘레를 스치는 실, 촛불과 바닥에 비친 촛불
    for (const s of [-1, 1]) for (let j = 0; j < 6; j++) { const x = s * 5.1, z0 = SUN[2] + 1.0 + j * 2.55, z1 = z0 + 1.9, zc = (z0 + z1) / 2, r = .95, y1 = 2.75, lum = mix(.95, .42, j / 5), c = this.n(8), m = this.n(20, 8), zf = z1 + .32, xf = x - s * .1;
      for (const z of [z0, z1]) for (let i = 0; i < c; i++) { const h = i / c * 2 * PI, h2 = h + 2.3 * s; wall([x + .12 * Math.cos(h2), y1, z + .12 * Math.sin(h2)], [x + .13 * Math.cos(h), .02, z + .13 * Math.sin(h)], (.22 + .75 * Math.max(0, -s * Math.cos(h + 1.1)) ** 2) * lum, GOLD, -.7, .020, (v) => candle(s, j, z === z1, i / c, v)); }
      for (let i = 0; i < m; i++) { const h = (i + .5) / m * PI, l = .42; wall([x, y1 + r * Math.sin(h) - Math.cos(h) * l, zc + r * Math.cos(h) + Math.sin(h) * l], [x, y1 + r * Math.sin(h) + Math.cos(h) * l, zc + r * Math.cos(h) - Math.sin(h) * l], .62 * lum, GOLD, 1.8, .018, (v) => scallop(s, j, (i + .5) / m, v)); }
      wall([xf, 1.55, zf], [xf, 2.05, zf], 4.2 * lum, CANDLE, 6, .040, (v) => flame(s, j, 0, v), 2, true); wall([xf, 1.05, zf], [xf, 1.52, zf], .5 * lum, GOLD, 0, .02, (v) => flame(s, j, 1, v), 0, true); wall([xf, -.05, zf], [xf, -1.6, zf], .5 * lum, CANDLE, 3, .05, (v) => flame(s, j, 2, v), 2, true); }
  }
  // ---- 실마다 자리를 적어요
  weave(s) { this.shell(s); if (this.fresh('trail', [s.T, s.calm ? 1 : 0])) this.trail(s); const m = [s.T, s.calm ? 1 : 0, mix(1, s.dim, .6), ...s.ring]; for (const o of s.d) m.push(o.x, o.z, o.y, o.vx, o.vz, o.a); if (this.fresh('men', m)) this.men(s); return this; }
  // 지난번과 달라졌으면 적어 두고 참을 돌려줘요. ver 몇 번 바뀌었는지(화면은 이것이 같으면 다시 올리지 않아요)
  fresh(k, is) { const was = this.was[k]; if (was && is.every((x, i) => Math.abs(x - was[i]) < 1e-4)) return false; this.was[k] = is; this.ver++; return true; }
  // 해와 방과 껍질. 바뀐 것이 없으면 그대로 둬요
  shell(s) {
    const { sk, dim } = s, wv = ez(s.wv), bt = s.T % 1, beat = s.calm || sk < .001 ? 0 : .55 * Math.exp(-bt * 1.2), on = bt * (TIERS + 3), moved = this.fresh('room', [sk, wv]), is = [dim, s.sun, beat, beat ? on : 0]; if (!this.fresh('light', is) && !moved) return;
    const lift = 2.3 * ez(cl(sk * 1.6 - .6)), bs = (1 + 1.3 * s.sun) * dim, u = sk * 2.1, { iSun, iSkin, skin } = this; this.sun.forEach((r, i) => { const { P, Q } = r, y = r.up ? lift : 0; this.put(iSun[i], P[0], P[1] + y, P[2] - y * .5, Q[0], Q[1] + y, Q[2] - y * .5, r.b * bs, r.c, r.g, 0, r.w); });
    const lit = Array.from({ length: TIERS + 1 }, (_, t) => 1 + beat * Math.exp(-((t - on) ** 2) * .5)), glow = (1 + .25 * wv) * dim, half = 1 + .5 * s.sun;
    if (!moved && sk >= 1) { const { O } = this; for (let n = 0; n < skin.length; n++) { const b = skin[n].b1 * glow * lit[skin[n].t]; O[iSkin[n] * F + 7] = b < .004 ? 0 : b; } return; } // 다 솟은 뒤에는 자리가 그대로라 밝기만 적어요
    for (let n = 0; n < skin.length; n++) { const r = skin[n], { P, Q } = r, k = ez(cl(u - r.lag)), b0 = r.b * dim * (r.k ? half : 1); if (k < .0005) { this.put(iSkin[n], P[0], P[1], P[2], Q[0], Q[1], Q[2], b0, r.c, r.g, 0, r.w); continue; }
      const [[a0, c0], [a1, c1]] = r.D, hop = r.hop * Math.sin(k * PI), m = (x, y, z) => mix(x, mix(y, z, wv), k); this.put(iSkin[n], m(P[0], a0[0], a1[0]), m(P[1], a0[1], a1[1]) + hop, m(P[2], a0[2], a1[2]), m(Q[0], c0[0], c1[0]), m(Q[1], c0[1], c1[1]) + hop, m(Q[2], c0[2], c1[2]), mix(b0, r.b1 * glow * lit[r.t], k), k === 1 ? r.c1 : mixc(r.c, r.c1, k), mix(r.g, r.g1, k), 0, mix(r.w, r.w1, k)); }
  }
  // 첫째 쌍 사이에 걸렸던 실. 놓이면 바닥으로 내려앉고, 다음 쌍이 그 자리를 밟을 때마다 떨리며 밝아져요. 가운데에서 색이 갈려요
  trail(s) {
    const { path, iPath, V } = this, { T } = s, last = Math.min(path.length - 1, Math.floor(T * V.per)); for (let k = 0; k < path.length; k++) {
      const [ax, az, bx, bz, mx, mz, tight, floor] = path[k], i = iPath[k * 2], j = iPath[k * 2 + 1]; if (k >= last) { this.O[i * F + 7] = this.O[j * F + 7] = 0; continue; } const t = k / V.per, f = ez((T - t - .15) / 1.5), y = mix(HAND, floor, f); let b = mix(.95, .50, f) * tight, am = 0;
      for (let c = 1; c < 4; c++) { const a = T - DEP[c] - t; if (a > 0) { b = b * 1.24 + .5 * Math.exp(-a * 1.2); if (!s.calm) am = Math.max(am, .055 * Math.exp(-a * 1.6)); } }
      this.put(i, ax, y, az, mx, y, mz, b, WHO[0], -1.5, am, .021 * V.fat); this.put(j, bx, y, bz, mx, y, mz, b, WHO[1], -1.5, am, .021 * V.fat); }
  }
  // 춤추는 사람과 잡은 실. 치맛자락은 조금 늦게 따라오고, 허리는 저절로 잘록해져요
  men(s) {
    const { iMen, iHeld, mine, V } = this, { T, d } = s, dim = mix(1, s.dim, .6), tw = 2.35; let i = 0; for (let c = 0; c < 4; c++) for (let w = 0; w < 2; w++) {
      const o = d[c * 2 + w], live = T >= DEP[c] && T <= DEP[c] + BARS, lum = (!c && !w ? 1.5 : live ? 1.15 : .36 * wait(c, T)) * dim, col = WHO[w], lx = cl(-o.vx * .055, -.24, .24), lz = cl(-o.vz * .055, -.24, .24), r0 = w ? .50 : .42, r1 = w ? .21 : .25, y0 = .02 + o.y, y1 = 1.50 + o.y, hx = o.x + lx, hz = o.z + lz, tx = o.x - lx * .3, tz = o.z - lz * .3, dark = mixc(col, AMB, .35), pale = mixc(col, IVORY, .5);
      for (let k = 0; k < V.nb; k++) { const h = k / V.nb * 2 * PI + o.a, ca = Math.cos(h), sa = Math.sin(h), cb = Math.cos(h + tw), sb = Math.sin(h + tw), nx = ca + cb, nz = sa + sb, v = Math.max(0, (nx * -.62 + nz * .72) / (Math.hypot(nx, nz) || 1)), b = (.10 + .95 * v ** 1.6 + 1.1 * v ** 7) * lum; this.put(iMen[i++], tx + r1 * cb, y1, tz + r1 * sb, hx + r0 * ca, y0, hz + r0 * sa, b, mixc(dark, pale, cl(b)), -.55, 0, .021 / Math.max(.45, V.q)); }
      for (let k = 0; k < V.nr; k++) { const h = k / V.nr * 2 * PI + o.a; this.put(iMen[i++], hx + r0 * Math.cos(h), -y0 - .04, hz + r0 * Math.sin(h), tx + r1 * Math.cos(h + tw), -y1, tz + r1 * Math.sin(h + tw), .17 * lum, col, -2.4, 0, .036 * V.fat); }
      for (let k = 0; k < V.nh; k++) { const h = k / V.nh * 2 * PI + o.a; this.put(iMen[i++], tx + .055 * Math.cos(h), y1 + .02, tz + .055 * Math.sin(h), tx + .10 * Math.cos(h + 2.2), y1 + .36, tz + .10 * Math.sin(h + 2.2), .75 * lum, pale, .6, 0, .026 * V.fat); }
      const H = hand(s, c, w); for (let k = 0; k < V.na; k++) this.put(iMen[i++], tx, y1 - .05 - .05 * k, tz, H[0], H[1], H[2], .8 * lum, pale, -.4, 0, .020 * V.fat); }
    i = 0; for (let c = 0; c < 4; c++) { const A = hand(s, c, 0), B = hand(s, c, 1), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2], live = T >= DEP[c] && T <= DEP[c] + BARS, am = s.calm ? 0 : s.ring[c] * .16, n = c ? V.na : mine.length / 2, b = ((!c || live ? 1.5 : .4 * wait(c, T)) + s.ring[c] * 2) * (c ? 2 / V.na : 2.3 / n);
      for (let k = 0; k < (c ? n * 2 : mine.length); k++) { const P = k & 1 ? B : A, e = ((k >> 1) - (Math.ceil(n) - 1) / 2) * (c ? .025 : .012); this.put(c ? iHeld[i++] : mine[k], P[0], P[1] + e, P[2], M[0], M[1] + e, M[2], b, WHO[k & 1], 0, am, .018 * V.fat); } }
  }
}
