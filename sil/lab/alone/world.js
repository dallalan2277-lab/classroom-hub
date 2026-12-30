// 실의 세계: 악기 여섯과 하프시코드를 놓고, 멈춘 사람의 실을 바닥으로 떨어뜨려 하프시코드의 줄로 모으고, 울리는 음에 따라 밝혀요
import { cl, mix, ez } from './gl.js'; import { Loom } from './loom.js'; import { violin, strings, flute, harpsichord, person, cem, CEM, OPEN, lidAt, pitch, IVORY, GOLD, AMB, EMBER, mixc } from './shapes.js';
export const GREEN = [.663, .800, .247], GILT = [1, .70, .26]; // 받는 실의 쑥빛, 돈을 댄 사람의 금빛
const PI = Math.PI, rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const mat = ({ p, r, s }) => { const [cx, sx, cy, sy, cz, sz] = [Math.cos(r[0]), Math.sin(r[0]), Math.cos(r[1]), Math.sin(r[1]), Math.cos(r[2]), Math.sin(r[2])]; return [s * (cy * cz), s * (cz * sx * sy - cx * sz), s * (sx * sz + cx * cz * sy), s * (cy * sz), s * (cx * cz + sx * sy * sz), s * (cx * sy * sz - cz * sx), s * (-sy), s * (cy * sx), s * (cx * cy), ...p]; };
const put3 = (M, P) => [M[0] * P[0] + M[1] * P[1] + M[2] * P[2] + M[9], M[3] * P[0] + M[4] * P[1] + M[5] * P[2] + M[10], M[6] * P[0] + M[7] * P[1] + M[8] * P[2] + M[11]];
const P7 = (p, r, s) => ({ p, r, s });
// 여섯 악기의 이름. 순서는 score.js의 NOTE와 같아요
export const SIX = ['fl', 'v1', 'v2', 'va', 'vc', 'vn'], NAME = { fl: '플루트', v1: '독주 바이올린', v2: '합주 바이올린', va: '비올라', vc: '첼로', vn: '비올로네' };
// 놓는 자리: 가로 화면과 세로 화면
const PLACE = {
  wide: { fl: P7([-4.7, 5.35, -2.2], [.1, .25, .16], 2.5), v1: P7([-4.5, 2.75, -2.6], [0, .30, .10], 1.32), v2: P7([-2.7, 3.45, -3.0], [0, .22, .05], 1.32), va: P7([-.75, 3.75, -3.2], [0, .08, -.02], 1.50), vc: P7([4.25, .75, -1.8], [0, -.30, -.10], 2.35), vn: P7([6.2, .55, -2.6], [0, -.38, -.13], 3.0) },
  tall: { fl: P7([-1.9, 8.55, -2.2], [.1, .2, .14], 2.7), v1: P7([-3.1, 5.35, -2.4], [0, .25, .12], 1.55), v2: P7([-1.45, 5.75, -2.8], [0, .12, .04], 1.55), va: P7([.35, 5.55, -2.8], [0, -.02, -.03], 1.75), vc: P7([2.05, 4.3, -2.4], [0, -.2, -.07], 2.3), vn: P7([3.7, 3.2, -3.0], [0, -.28, -.10], 3.0) } };
const TAIL = [[0, .02, .06], [0, .02, .06]]; // 실이 악기를 떠나는 자리(아래 끝)
const BIN = 72;
export class World {
  constructor(gl, lite) {
    this.lite = lite; const q = this.q = lite ? .60 : 1; this.amp = lite ? .7 : 1; this.W = new Loom(gl, lite ? 1700 : 2800); this.free = []; this.t = 0; this.act = {}; this.bin = new Float32Array(BIN); this.hit = new Float32Array(BIN); this.src = {}; this.go = {}; this.way = {}; this.lift = {}; this.dim = {}; this.want = {};
    const g = (id, f) => { const L = []; f(L); this.src[id] = L; };
    g('fl', (L) => flute(L, 'fl', q)); for (const [id, d, c] of [['v1', .56, GOLD], ['v2', .50, mixc(GOLD, AMB, .4)], ['va', .54, mixc(GOLD, AMB, .7)], ['vc', .68, mixc(AMB, EMBER, .25)], ['vn', .68, mixc(AMB, EMBER, .5)]]) g(id, (L) => { violin(L, id, d * q, c); strings(L, id); });
    g('flo', (L) => { const n = Math.round(54 * q); for (let i = 0; i < n; i++) { const u = (i + .5) / n * 2 - 1, r = rnd(i, 3); L.push({ P: [.4 + u * 4.2, 0, -1.2 - r], Q: [.4 + u * 12.5, 0, 6.5], b: .085 * (.5 + r) * Math.exp(-u * u * 1.6), c: mixc(AMB, EMBER, r), g: -2.2, w: .10 + .10 * r }); } }); // 바닥에 번지는 옅은 빛
    g('cem', (L) => harpsichord(L, .80 * q)); g('man', (L) => person(L, 'man', q * .9)); this.reset(); this.stage(false);
  }
  reset() { this.act = {}; this.sailB = 1; this.glow = 0; this.opening = false; this.bin.fill(0); for (const id of SIX) { this.go[id] = 0; this.lift[id] = 0; this.dim[id] = this.want[id] = 0; } this.dim.cem = this.want.cem = 0; this.dim.man = this.want.man = 0; this.dim.bach = this.want.bach = 0; this.bach = [0, 0, 0]; this.split = 0; this.lidA = OPEN; this.paper = 0; this.open = 0; this.touch = null; }
  copy(o) { for (const k of ['act', 'go', 'way', 'lift', 'dim', 'want', 'open', 'opening', 'sailB', 'glow', 'touch', 'bach', 'split', 'lidA', 'paper', 't']) this[k] = o[k]; this.bin.set(o.bin); this.stage(o.tall); }
  // 화면 모양에 맞춰 자리를 정하고, 실마다 제자리와 바닥과 하프시코드 위의 자리를 미리 셈해요
  stage(tall) {
    this.tall = tall; const PL = this.place = PLACE[tall ? 'tall' : 'wide'], F = this.F = []; let k = 0, all = 0; for (const id of SIX) all += this.src[id].length;
    this.M = {}; for (const id of SIX) { const M = this.M[id] = mat(PL[id]), L = this.src[id], low = id === 'vc' || id === 'vn', c0 = PL[id].p, s = PL[id].s;
      L.forEach((o, i) => { const r = rnd(i, 1 + SIX.indexOf(id)), r2 = rnd(i, 21 + SIX.indexOf(id)); // u: 하프시코드 줄 위의 자리. 낮은 두 악기의 실은 낮은 줄로 가요
        const u = low ? .015 + .40 * ((i + r) / L.length) : .30 + .69 * ((i + r) / L.length), [A, B, li] = this.sail(u, r2), x = c0[0] + (r - .5) * 1.6 * s * .5, z = 1.4 + 2.6 * r2 + c0[2] * .2, dir = Math.atan2(.2 - z, 1.2 - x), l = .5 + .7 * r2, fy = .03 + .05 * r;
        const v = o.w > .03; F.push({ id, P: put3(M, o.P), Q: put3(M, o.Q), Fp: [x - Math.cos(dir) * l, fy, z - Math.sin(dir) * l], Fq: [x + Math.cos(dir) * l, fy, z + Math.sin(dir) * l], S: A, E: B, u, b: o.b, a: o.a, k: o.k, c: o.c, g: o.g, w: o.w * s, m: o.m * s, c1: mixc(mixc(EMBER, GOLD, cl(u * 1.8)), IVORY, .25 + .55 * u), b1: (v ? .05 : .055 + .40 * li), w1: v ? .16 : .013, d: .55 * r }); }); }
  }
  // 하프시코드의 줄이 자라난 큰 돛: 아래 끝은 줄 위에, 위 끝은 무대를 두르는 큰 호에 걸려요. 아래와 위가 엇갈려 비틀린 면이 돼요
  sail(u, r) {
    const T = this.tall, k = r > .42 ? 0 : 1, l = CEM.len(u), f = k ? .86 - .60 * u : .16 + .66 * u, A = cem(mix(.7, l, f), u, .03), h = mix(PI * 1.05, -PI * .09, u) + (k ? -.30 * Math.sin(u * PI) - .10 : .06), R = (T ? [5.6, 6.7] : [9.4, 7.0]).map((x) => x * (k ? .80 : 1)), y0 = T ? 3.4 : 1.7, B = [.5 + R[0] * Math.cos(h), y0 + R[1] * Math.sin(h) + .32 * Math.sin(u * 11 + k * 2), -3.4 - 2.6 * Math.cos(h * 1.6) + (k ? 1.6 : 0)];
    const n = Math.cos(u * (k ? 14 : 9.5) - .8 + k * 2) * .5 + .5; return [A, B, .08 + .92 * n ** 2.6];
  }
  at(id, P) { const v = put3(this.M[id], P); v[1] += this.lift[id] || 0; return v; }
  tail(id) { return id === 'fl' ? this.at('fl', [-.1, -.02, .02]) : this.at(id, [0, .02, .06]); }
  // 이름마다의 빛: 울리는 동안 1, 멈추면 천천히 꺼져요
  light(want, dt) { const A = this.act; let mv = 0; for (const k in want) if (A[k] === undefined) A[k] = 0; for (const k in A) { const w = want[k] || 0, v = A[k]; A[k] = v + (w - v) * (1 - Math.exp(-dt * (w > v ? 30 : 7))); mv = Math.max(mv, Math.abs(A[k] - v)); if (!w && A[k] < .002) delete A[k]; } return mv; }
  // 하프시코드가 친 음: 그 줄의 자리에서 빛이 일어나 옆으로 번져요
  pluck(m, v = 1) { const c = pitch(m) * (BIN - 1); for (let i = -4; i <= 4; i++) { const k = Math.round(c) + i; if (k >= 0 && k < BIN) this.bin[k] = Math.min(1.5, this.bin[k] + v * Math.exp(-((k - c) ** 2) / 2.2)); } }
  step(dt, calm) {
    const b = this.bin, f = Math.exp(-dt * 4.2); let mv = 0; for (let i = 0; i < BIN; i++) { b[i] *= f; if (b[i] > .01) mv = 1; }
    for (const id of SIX) { const w = this.way[id] ? 1 : 0, g = this.go[id], n = w ? Math.min(1, g + dt / (calm ? .3 : 3.0)) : Math.max(0, g - dt / (calm ? .3 : 1.25)); if (n !== g) mv = 1; this.go[id] = n; }
    const op = this.opening ? 1 : 0; if (Math.abs(op - this.open) > .002) { this.open += (op - this.open) * (1 - Math.exp(-dt * 1.5)); mv = 1; } for (const id in this.want) { const d = this.want[id] - this.dim[id]; this.dim[id] += d * (1 - Math.exp(-dt * 4)); if (Math.abs(d) > .004) mv = 1; } return mv;
  }
  // front면 종이보다 앞에 그려요
  tie(A, B, c, b, w = .013, m = 0, g = 0, front = false) { this.free.push({ P: A, Q: B, b, c, g, w, m, front }); }
  // 실로 지은 사람. split: 0이면 서 있고 1이면 가닥가닥 일곱 악기로 흩어져요
  body(i, dim, p, split) {
    const { W } = this, X = [0, 0, 0], Y = [0, 0, 0]; if (dim <= .004) return i;
    this.src.man.forEach((o, j) => { if (i >= W.N) return; for (let k = 0; k < 3; k++) { const s = k === 1 ? 1.12 : .8; X[k] = o.P[k] * s + p[k]; Y[k] = o.Q[k] * s + p[k]; } let br = (o.b + o.a * (this.act.man || 0)) * dim, c = o.c, g = o.g;
      if (split > 0) { const id = [...SIX, 'cem'][j % 7], r = rnd(j, 5), t = ez(split * 1.5 - .5 * r), x = r - .5, A = id === 'cem' ? cem(.8, .1 + .8 * r, .03) : id === 'fl' ? this.at(id, [-.5, x * .04, 0]) : this.at(id, [x * .4, .1, .1]), B = id === 'cem' ? cem(CEM.len(.1 + .8 * r), .1 + .8 * r, .03) : id === 'fl' ? this.at(id, [.5, x * .04, 0]) : this.at(id, [x * .1, 1.4, .1]); for (let k = 0; k < 3; k++) { X[k] = mix(X[k], A[k], t); Y[k] = mix(Y[k], B[k], t); } br *= 1 - ez((t - .72) / .28); g = mix(g, -.3, t); }
      if (br > .006) W.put(i++, ...X, ...Y, br, ...c, g, 0, o.w); }); return i;
  }
  fill() {
    const { W, act, bin, amp } = this, cap = W.N; let i = 0; const C = this.src.cem, cd = this.dim.cem, gl0 = this.glow || 0;
    if (cd > .004) for (const o of this.src.flo) W.put(i++, ...o.P, ...o.Q, o.b * cd * (1 + 1.6 * gl0), ...o.c, o.g, 0, o.w);
    if (cd > .004) for (const o of C) { if (i >= cap) break; if (o.u !== undefined) { const e = bin[Math.min(BIN - 1, o.u * BIN | 0)]; W.put(i++, ...o.P, ...o.Q, (o.b * (.55 + .45 * gl0) + 2.6 * e) * cd, ...mixc(o.c, IVORY, .5), 0, .022 * e * amp, o.w * (1 + e)); continue; } if (o.leaf && this.paper) continue; const A = o.k ? act[o.k] || 0 : 0, br = (o.b + o.a * A) * cd, mv = o.lid && this.lidA !== OPEN; if (br > .006) W.put(i++, ...(mv ? lidAt(...o.lid[0], this.lidA) : o.P), ...(mv ? lidAt(...o.lid[1], this.lidA) : o.Q), br, ...o.c, o.g, 0, o.w); }
    i = this.body(i, this.dim.bach, this.bach, this.split); if (!this.paper) i = this.body(i, this.dim.man, [-4.05, 0, -.05], 0); // 판화를 못 쓰면 연주자도 실로 서요
    this.mv = { fl: 0, v1: 0, v2: 0, va: 0, vc: 0, vn: 0 }; const tc = this.touch, X = [0, 0, 0], Y = [0, 0, 0], sw = this.t;
    for (const o of this.F) {
      if (i >= cap) break; const go = this.go[o.id], di = this.dim[o.id], A = act[o.k] || 0, ly = this.lift[o.id];
      if (go <= 0) { const br = (o.b * di + o.a * A * di) * 1; if (br > .006) W.put(i++, o.P[0], o.P[1] + ly, o.P[2], o.Q[0], o.Q[1] + ly, o.Q[2], br, o.c[0], o.c[1], o.c[2], o.g, o.m * A * amp, o.w); continue; }
      const op = mix(.36, 1, this.open); const t = cl(go * 1.43 - o.d * .78), e1 = cl(t / .46), a = e1 * e1 * (3 - 2 * e1), e2 = ez((t - .34) / .66), wv = Math.sin(sw * .5 + o.u * 7) * .10 * e2;
      for (let k = 0; k < 3; k++) { X[k] = mix(mix(o.P[k] + (k === 1 ? ly : 0), o.Fp[k], a), o.S[k], e2); Y[k] = mix(mix(o.Q[k] + (k === 1 ? ly : 0), o.Fq[k], a), mix(o.S[k], o.E[k], op), e2); } Y[2] += wv * 3; Y[1] += wv;
      const e = bin[Math.min(BIN - 1, o.u * BIN | 0)] * e2; let h = 0; if (tc && e2 > .5) { const d = (o.u - tc.u) * 15; h = tc.v * Math.exp(-d * d); }
      if (a > .03) this.mv[o.id]++; const br = mix(mix(o.b * di, .42, a), o.b1 * this.sailB * mix(.62, 1, this.open), e2) + e * (o.w1 > .1 ? .10 : 1.25) + h * (o.w1 > .1 ? .16 : 2.0); if (br < .004) continue;
      const cc = mixc(mixc(o.c, o.c1, e2), IVORY, Math.min(.7, h)); W.put(i++, ...X, ...Y, br, cc[0], cc[1], cc[2], mix(o.g, -.35, Math.min(1, a + e2)), (e * .05 + h * .09) * amp, mix(o.w, o.w1, e2));
    }
    for (const front of [false, true]) { if (front) this.top = i; for (const o of this.free) { if (o.front !== front) continue; if (i >= cap) break; W.put(i++, ...o.P, ...o.Q, o.b, ...o.c, o.g || 0, o.m || 0, o.w || .016); } }
    W.n = i; return i;
  }
}
