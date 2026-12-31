// 혼자 남은 반주자의 무대: 악기 여섯과 하프시코드를 놓고, 멈춘 사람의 실을 바닥으로 떨어뜨려 하프시코드의 줄로 모으고, 울리는 음에 따라 밝혀요.
// 실 뭉치가 저마다 따로 움직이는 장면이라, 엔진처럼 두 모양 사이를 옮기지 않아요. 실은 언제나 곧아요.
//   서 있는 악기와 하프시코드, 다 펴진 돛은 자리를 한 번만 올려 두고, 매 장에는 묶음마다의 밝기와 흔들림만 숫자 몇 개로 넘겨요(Rack). 느린 태블릿에서 이 셈이 가장 무거웠어요.
//   옮겨 가는 악기, 실로 지은 사람, 손에 잡히는 실만 매 장 자리를 다시 적어요(Loom).
//   Hall   무대의 셈. 그림 장치가 없어도 돌아서, 멈춘 그림 위의 이름표도 이것으로 자리를 잡아요
//   Eye    보는 눈. 세로와 가로에서 자리가 달라요
//   Brush  그리는 것. 엔진의 화면(world)이 바뀌면 새로 만들고, 장면이 끝나면 치워요
import { NOISE, at, buf, cl, ez, full, mix, off, program, set, spot, view } from '../gl.js'; import { AMB, CEM, EMBER, GOLD, IVORY, OPEN, cem, flute, harpsichord, lidAt, mixc, person, pitch, strings, violin } from './alone-shapes.js';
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
const BIN = 72, slot = (u) => Math.min(BIN - 1, u * BIN | 0);
// 자리가 정해진 실의 묶음. 이 숫자로 밝기의 표(U0~U2)를 찾아요: 바닥 빛, 하프시코드의 줄, 몸통, 건반, 판화가 붙으면 숨는 뚜껑, 서 있는 악기 여섯, 돛의 살, 돛의 넓은 면
const KIND = { flo: 0, str: 1, box: 2, keys: 3, leaf: 4, fl: 5, v1: 6, v2: 7, va: 8, vc: 9, vn: 10, sail: 11, veil: 12 }, KN = 13, RN = 20;
export class Hall {
  constructor() { this.amp = 1; this.q = 0; this.n = 0; this.free = []; this.t = 0; this.act = {}; this.bin = new Float32Array(BIN); this.src = {}; this.go = {}; this.way = {}; this.lift = {}; this.dim = {}; this.want = {}; this.tall = false; this.rev = 0; this.U0 = new Float32Array(KN * 4); this.U1 = new Float32Array(KN * 4); this.U2 = new Float32Array(KN * 4); this.back = []; this.front = []; this.reset(); this.density(1); }
  // 실의 촘촘함. 1이면 보통 기기(2800가닥), 느린 기기에서는 .6(1700가닥)이나 .34(1000가닥). 모습과 몸짓은 그대로 이어져요
  density(q) {
    if (q === this.q) return; this.q = q; this.amp = q < 1 ? .7 : 1; const g = (id, f) => { const L = []; f(L); this.src[id] = L; };
    g('fl', (L) => flute(L, 'fl', q)); for (const [id, d, c] of [['v1', .56, GOLD], ['v2', .50, mixc(GOLD, AMB, .4)], ['va', .54, mixc(GOLD, AMB, .7)], ['vc', .68, mixc(AMB, EMBER, .25)], ['vn', .68, mixc(AMB, EMBER, .5)]]) g(id, (L) => { violin(L, id, d * q, c); strings(L, id); });
    g('flo', (L) => { const n = Math.round(54 * q); for (let i = 0; i < n; i++) { const u = (i + .5) / n * 2 - 1, r = rnd(i, 3); L.push({ P: [.4 + u * 4.2, 0, -1.2 - r], Q: [.4 + u * 12.5, 0, 6.5], b: .085 * (.5 + r) * Math.exp(-u * u * 1.6), c: mixc(AMB, EMBER, r), g: -2.2, w: .10 + .10 * r }); } }); // 바닥에 번지는 옅은 빛
    g('cem', (L) => harpsichord(L, .80 * q)); g('man', (L) => person(L, 'man', q * .9)); for (const o of this.src.cem) if (o.u !== undefined) { o.n = slot(o.u); o.ci = mixc(o.c, IVORY, .5); } this.stage(this.tall);
  }
  reset() { this.act = {}; this.way = {}; this.sailB = 1; this.glow = 0; this.opening = false; this.bin.fill(0); for (const id of SIX) { this.go[id] = 0; this.lift[id] = 0; this.dim[id] = this.want[id] = 0; } this.dim.cem = this.want.cem = 0; this.dim.man = this.want.man = 0; this.dim.bach = this.want.bach = 0; this.bach = [0, 0, 0]; this.split = 0; this.lidA = OPEN; this.paper = 0; this.open = 0; this.touch = null; }
  // 화면 모양에 맞춰 자리를 정하고, 실마다 제자리와 바닥과 하프시코드 위의 자리를 미리 셈해요
  stage(tall) {
    this.tall = tall; if (!this.src.fl) return; const PL = this.place = PLACE[tall ? 'tall' : 'wide'], F = this.F = []; this.R = {};
    this.M = {}; for (const id of SIX) { const M = this.M[id] = mat(PL[id]), L = this.src[id], a = F.length, low = id === 'vc' || id === 'vn', c0 = PL[id].p, s = PL[id].s;
      L.forEach((o, i) => { const r = rnd(i, 1 + SIX.indexOf(id)), r2 = rnd(i, 21 + SIX.indexOf(id)); // u: 하프시코드 줄 위의 자리. 낮은 두 악기의 실은 낮은 줄로 가요
        const u = low ? .015 + .40 * ((i + r) / L.length) : .30 + .69 * ((i + r) / L.length), [A, B, li] = this.sail(u, r2), x = c0[0] + (r - .5) * 1.6 * s * .5, z = 1.4 + 2.6 * r2 + c0[2] * .2, dir = Math.atan2(.2 - z, 1.2 - x), l = .5 + .7 * r2, fy = .03 + .05 * r;
        const v = o.w > .03, P = put3(M, o.P), Q = put3(M, o.Q); F.push({ id, P, Q, n: slot(u), Fp: [x - Math.cos(dir) * l, fy, z - Math.sin(dir) * l], Fq: [x + Math.cos(dir) * l, fy, z + Math.sin(dir) * l], S: A, E: B, u, b: o.b, a: o.a, k: o.k, c: o.c, g: o.g, w: o.w * s, m: o.m * s, c1: mixc(mixc(EMBER, GOLD, cl(u * 1.8)), IVORY, .25 + .55 * u), b1: (v ? .05 : .055 + .40 * li), w1: v ? .16 : .013, d: .55 * r }); }); this.R[id] = [a, F.length]; }
    // 자리가 정해진 실을 그리는 차례대로 한 줄로: 바닥 빛, 하프시코드, 서 있는 악기 여섯(base부터), 돛이 된 악기 여섯(over부터). 하프시코드 테두리의 끝에서 셈이 안 되는 몇 가닥은 비워 둬요(전에도 안 보였어요)
    const { flo, cem: cm } = this.src, R = this.rack = new Float32Array((flo.length + cm.length + F.length * 2) * RN); let n = 0; const put = (P, V, b, w, c, g, a, m, kind, bin = 0, u = 0, x = 0, y = 0) => { const L = [...P, b, ...V, w, ...c, g, a, m, kind, bin, u, x, y, 0]; const ok = !L.some(Number.isNaN); if (ok) R.set(L, n * RN); else R[n * RN + 14] = KIND.box; n++; return ok; }, to = (P, Q) => P.map((v, k) => Q[k] - v);
    for (const o of flo) put(o.P, to(o.P, o.Q), o.b, o.w, o.c, o.g, 0, 0, KIND.flo); this.lids = []; for (const o of cm) { const ok = put(o.P, to(o.P, o.Q), o.b, o.w, o.ci || o.c, o.u === undefined ? o.g : 0, o.k ? o.a : 0, 0, o.u !== undefined ? KIND.str : o.leaf ? KIND.leaf : o.k === 'keys' ? KIND.keys : KIND.box, o.n || 0); if (ok && o.lid) this.lids.push([n - 1, o]); }
    this.base = n; for (const o of F) put(o.P, to(o.P, o.Q), o.b, o.w, o.c, o.g, o.k ? o.a : 0, o.k ? o.m : 0, KIND[o.id]); this.over = n; for (const o of F) put(o.S, to(o.S, o.E), o.b1, o.w1, o.c1, -.35, 0, 0, o.w1 > .1 ? KIND.veil : KIND.sail, o.n, o.u, Math.cos(o.u * 7), Math.sin(o.u * 7)); this.lidR = OPEN; this.rev++; this.redo = null;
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
    const op = this.opening ? 1 : 0; if (Math.abs(op - this.open) > .002) { this.open += (op - this.open) * (1 - Math.exp(-dt * 1.5)); mv = 1; } for (const id in this.want) { const d = this.want[id] - this.dim[id]; this.dim[id] += d * (1 - Math.exp(-dt * (calm ? 14 : 4))); if (Math.abs(d) > .004) mv = 1; } return mv;
  }
  // front면 종이보다 앞에 그려요
  tie(A, B, c, b, w = .013, m = 0, g = 0, front = false) { this.free.push({ P: A, Q: B, b, c, g, w, m, front }); }
  // 실로 지은 사람. split: 0이면 서 있고 1이면 가닥가닥 일곱 악기로 흩어져요
  body(W, i, dim, p, split) {
    const X = [0, 0, 0], Y = [0, 0, 0]; if (dim <= .004) return i;
    this.src.man.forEach((o, j) => { if (i >= W.N - this.free.length) return; for (let k = 0; k < 3; k++) { const s = k === 1 ? 1.12 : .8; X[k] = o.P[k] * s + p[k]; Y[k] = o.Q[k] * s + p[k]; } let br = (o.b + o.a * (this.act.man || 0)) * dim, c = o.c, g = o.g;
      if (split > 0) { const id = [...SIX, 'cem'][j % 7], r = rnd(j, 5), t = ez(split * 1.5 - .5 * r), x = r - .5, A = id === 'cem' ? cem(.8, .1 + .8 * r, .03) : id === 'fl' ? this.at(id, [-.5, x * .04, 0]) : this.at(id, [x * .4, .1, .1]), B = id === 'cem' ? cem(CEM.len(.1 + .8 * r), .1 + .8 * r, .03) : id === 'fl' ? this.at(id, [.5, x * .04, 0]) : this.at(id, [x * .1, 1.4, .1]); for (let k = 0; k < 3; k++) { X[k] = mix(X[k], A[k], t); Y[k] = mix(Y[k], B[k], t); } br *= 1 - ez((t - .72) / .28); g = mix(g, -.3, t); }
      if (br > .006) W.put(i++, ...X, ...Y, br, ...c, g, 0, o.w); }); return i;
  }
  // 뚜껑이 열리고 닫히는 동안에만 뚜껑의 실을 다시 적어요
  bend() {
    if (this.lidR === this.lidA) return; this.lidR = this.lidA; const R = this.rack; let a = 1e9, z = 0; for (const [i, o] of this.lids) { const P = lidAt(...o.lid[0], this.lidA), Q = lidAt(...o.lid[1], this.lidA), k = i * RN; for (let c = 0; c < 3; c++) { R[k + c] = P[c]; R[k + 4 + c] = Q[c] - P[c]; } a = Math.min(a, i); z = Math.max(z, i + 1); } if (z) this.redo = [a, z];
  }
  // 묶음마다의 밝기와 떨림. 셈은 Rack의 셰이더(RV)와 짝이에요
  // U0: 밝기 b와 a에 곱할 수, 위로 올린 만큼, 길이. U1: 친 음(e)과 손길(h)이 더하는 밝기, 떨림 m과 e에 곱할 수. U2: h가 더하는 떨림, 굵기가 e를 따라가는지, 이보다 어두우면 안 그림, 흔들리는지
  sums(cd) {
    const { act, amp, U0, U1, U2 } = this, gl0 = this.glow || 0, set4 = (U, k, a, b, c, d) => { k *= 4; U[k] = a; U[k + 1] = b; U[k + 2] = c; U[k + 3] = d; }, one = (k, a, b, y, l, e, h, m, ea, ha, w, min, sway) => { set4(U0, k, a, b, y, l); set4(U1, k, e, h, m, ea); set4(U2, k, ha, w, min, sway); };
    one(KIND.flo, cd * (1 + 1.6 * gl0), 0, 0, 1, 0, 0, 0, 0, 0, 0, -1, 0); one(KIND.str, (.55 + .45 * gl0) * cd, 0, 0, 1, 2.6 * cd, 0, 0, .022 * amp, 0, 1, -1, 0);
    const cs = cd * (act.case || 0); one(KIND.box, cd, cs, 0, 1, 0, 0, 0, 0, 0, 0, .006, 0); one(KIND.keys, cd, cd * (act.keys || 0), 0, 1, 0, 0, 0, 0, 0, 0, .006, 0); one(KIND.leaf, this.paper ? 0 : cd, this.paper ? 0 : cs, 0, 1, 0, 0, 0, 0, 0, 0, .006, 0);
    for (const id of SIX) { const di = this.dim[id], a = act[id] || 0; one(KIND[id], di, di * a, this.lift[id], 1, 0, 0, a * amp, 0, 0, 0, .006, 0); }
    const op = mix(.36, 1, this.open), sail = this.sailB * mix(.62, 1, this.open); one(KIND.sail, sail, 0, 0, op, 1.25, 2, 0, .05 * amp, .09 * amp, 0, .004, 1); one(KIND.veil, sail, 0, 0, op, .10, .16, 0, .05 * amp, .09 * amp, 0, .004, 1);
  }
  // 한 장을 어떻게 그릴지 정해요. back은 종이로 된 사람보다 먼저, front는 나중에 그릴 것: [Rack의 것인지, 처음, 끝]을 차례대로. 매 장 바뀌는 실의 자리는 W(Loom)에 적어요. 손에 잡히는 실(free)의 몫은 언제나 남겨 둬요
  fill(W) {
    const { act, bin, amp } = this, cap = W.N - this.free.length, cd = this.dim.cem, B = this.back, base = this.base, over = this.over; let i = 0, all = 0; B.length = this.front.length = 0;
    const add = (L, still, a, z) => { if (z <= a) return; all += z - a; const l = L[L.length - 1]; if (l && l[0] === still && l[2] === a) l[2] = z; else L.push([still, a, z]); };
    if (cd > .004) { this.bend(); add(B, true, 0, base); } this.sums(cd);
    i = this.body(W, i, this.dim.bach, this.bach, this.split); if (!this.paper) i = this.body(W, i, this.dim.man, [-4.05, 0, -.05], 0); add(B, false, 0, i); // 판화를 못 쓰면 연주자도 실로 서요
    this.mv = { fl: 0, v1: 0, v2: 0, va: 0, vc: 0, vn: 0 }; const tc = this.touch, X = [0, 0, 0], Y = [0, 0, 0], sw = this.t;
    const op = mix(.36, 1, this.open), sail = this.sailB * mix(.62, 1, this.open);
    for (const id of SIX) { const go = this.go[id], di = this.dim[id], ly = this.lift[id], [from, to] = this.R[id], i0 = i; if (go >= 1) { this.mv[id] = to - from; add(B, true, over + from, over + to); continue; } if (go <= 0) { if (di > .001) add(B, true, base + from, base + to); continue; } // 돛이 다 됐거나 제자리에 서 있어요
      for (let j = from; j < to && i < cap; j++) { const o = this.F[j]; // 떠나거나 돌아오는 중이에요
        const t = cl(go * 1.43 - o.d * .78), e1 = cl(t / .46), a = e1 * e1 * (3 - 2 * e1), e2 = ez((t - .34) / .66), wv = Math.sin(sw * .5 + o.u * 7) * .10 * e2, e = bin[o.n] * e2, veil = o.w1 > .1; let h = 0; if (tc && e2 > .5) { const d = (o.u - tc.u) * 15; h = tc.v * Math.exp(-d * d); }
        for (let k = 0; k < 3; k++) { X[k] = mix(mix(o.P[k] + (k === 1 ? ly : 0), o.Fp[k], a), o.S[k], e2); Y[k] = mix(mix(o.Q[k] + (k === 1 ? ly : 0), o.Fq[k], a), mix(o.S[k], o.E[k], op), e2); } Y[2] += wv * 3; Y[1] += wv;
        if (a > .03) this.mv[id]++; const br = mix(mix(o.b * di, .42, a), o.b1 * sail, e2) + e * (veil ? .10 : 1.25) + h * (veil ? .16 : 2.0); if (br < .004) continue;
        const cc = mixc(mixc(o.c, o.c1, e2), IVORY, Math.min(.7, h)); W.put(i++, ...X, ...Y, br, cc[0], cc[1], cc[2], mix(o.g, -.35, Math.min(1, a + e2)), (e * .05 + h * .09) * amp, mix(o.w, o.w1, e2)); }
      add(B, false, i0, i); }
    for (const front of [false, true]) { const i0 = i; for (const o of this.free) { if (o.front !== front) continue; W.put(i++, ...o.P, ...o.Q, o.b, ...o.c, o.g || 0, o.m || 0, o.w || .016); } add(front ? this.front : B, false, i0, i); }
    W.n = i; return this.n = all;
  }
}

// ---- 눈. need 가로 화면에서 꼭 들어와야 하는 가로세로 비, pn 세로 화면에서의 비, pa 이보다 넓은 세로 화면에서는 높이에 맞춤(아래 글에 가리지 않게), sh·psh 화면에서 옮길 자리
export const mixE = (A, B, t) => { const o = {}; for (const k in A) o[k] = Array.isArray(A[k]) ? A[k].map((v, i) => mix(v, B[k][i], t)) : mix(A[k], B[k], t); return o; };
export class Eye {
  constructor() { this.E = null; this.t = 0; }
  look(w, h, calm) { const E = this.E, asp = w / h, port = asp < .95, fit = port ? E.pn / Math.min(asp, E.pa) : Math.max(1, E.need / asp), s = port ? E.psh : E.sh, a = calm ? 0 : .08 * Math.sin(this.t * .23), b = calm ? 0 : .04 * Math.sin(this.t * .31); return this.C = view([0, 1, 2].map((i) => E.at[i] + (E.eye[i] - E.at[i]) * fit + (i === 0 ? a : i === 1 ? b : 0)), E.at, .74, asp, h, { shift: s }); }
  spot(P) { return spot(this.C, P); }
  // 화면 위의 자리(0~1)를 눈에서 d만큼 떨어진 곳으로
  at(u, v, d) { const c = this.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f; return [0, 1, 2].map((i) => c.eye[i] + d * (c.x[i] * a + c.y[i] * b - c.z[i])); }
}

// ---- 그리기. 성과 뚜껑 → 실 → 사람 → 손에 잡히는 실 → 매듭의 빛
export class Brush {
  constructor(world, cap) { const gl = this.gl = world.gl; this.world = world; this.cap = cap; this.W = new Loom(gl, cap); this.S = new Rack(gl); this.bg = full(gl, BG); this.kp = program(gl, KV, KF, ['q']); this.kb = buf(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); }
  // 장치가 끊겼다 돌아온 뒤라면 옛것은 이미 없어요
  free() { const { gl } = this; if (!gl.isProgram(this.kp.p)) return; this.W.free(); this.S.free(); this.bg.free(); gl.deleteProgram(this.kp.p); gl.deleteBuffer(this.kb); }
  // bg: { C 바탕빛, O 그 가운데 }, knots: [화면의 자리 0~1 두 수, 반지름(화면의 점), 밝기]
  draw(hall, eye, shell, { w, h, q, fade, bg, knots }) {
    const { gl, W, S } = this, { C } = eye; hall.fill(W); W.push(); S.push(hall); shell.push(gl); gl.bindFramebuffer(gl.FRAMEBUFFER, this.world.out || null); gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); this.bg({ ASP: w / h, C: bg.C, O: bg.O });
    const u = { VP: C.VP, RES: [w, h], PX: C.px, FADE: fade }, light = hall.q < 1, run = (L) => { let on = null; for (const [still, a, z] of L) { const g = still ? S : W; if (g !== on) { if (on) on.end(); g.begin(u, hall); on = g; } g.draw(a, z); } if (on) on.end(); }; shell.draw(gl, C, ['castle', 'lid'], fade, light); run(hall.back); shell.draw(gl, C, ['man'], fade, light); run(hall.front);
    if (knots.length) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(this.kp.p); off(gl); at(gl, 0, this.kb, 2); for (const n of knots) { set(gl, this.kp, { K: [n[0], 1 - n[1], n[2] * q / h, n[3] * fade], ASP: w / h }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } off(gl); }
  }
}

// ---- 실 여러 가닥을 한 번에 그리기. 그리는 법은 엔진(js/weave.js)과 같아서, 첫 실과 마지막 실이 엔진의 실과 똑같이 보여요
const F = 12, SEG = 13; // F 가운데 xyz, 반길이 / 방향 xyz, 밝기 / 색 rgb, 빛 모임
class Strands {
  constructor(gl, vs, names) { this.gl = gl; this.ia = gl.getExtension('ANGLE_instanced_arrays'); if (!this.ia) throw new Error('instancing'); this.P = program(gl, vs, LF, ['c', ...names]); this.k = names.length; const c = []; for (let j = 0; j < SEG; j++) c.push(j / (SEG - 1), -1, j / (SEG - 1), 1); this.cb = buf(gl, new Float32Array(c)); this.sent = false; }
  // 채비는 이어 그리는 동안 한 번만 하고, 숫자는 한 장에 한 번만 넘겨요
  begin(u, H) { const { gl, ia, k } = this; gl.useProgram(this.P.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); if (!this.sent) { this.sent = true; set(gl, this.P, u); this.more(H); } off(gl, k + 1); at(gl, 0, this.cb, 2); ia.vertexAttribDivisorANGLE(0, 0); for (let i = 1; i <= k; i++) { gl.enableVertexAttribArray(i); ia.vertexAttribDivisorANGLE(i, 1); } }
  more() {}
  // from번째 실부터 to번째 앞까지
  draw(from, to) { this.point(from); this.ia.drawArraysInstancedANGLE(this.gl.TRIANGLE_STRIP, 0, SEG * 2, to - from); }
  end() { for (let i = 0; i <= this.k; i++) { this.ia.vertexAttribDivisorANGLE(i, 0); this.gl.disableVertexAttribArray(i); } }
}
// 매 장 자리를 다시 적는 실. N가닥까지
class Loom extends Strands {
  constructor(gl, N) { super(gl, LV, ['D', 'A0', 'A1', 'A2']); this.N = N; this.O = new Float32Array(N * F); this.D = new Float32Array(N * 2); this.ob = buf(gl, this.O, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.db = buf(gl, this.D, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); this.n = 0; }
  free() { const { gl } = this; for (const b of [this.cb, this.ob, this.db]) gl.deleteBuffer(b); gl.deleteProgram(this.P.p); }
  // 실 i를 P에서 Q로 놓아요
  put(i, px, py, pz, qx, qy, qz, b, r, g, bl, gather, amp, w) { const { O, D } = this, o = i * F, x = (qx - px) / 2, y = (qy - py) / 2, z = (qz - pz) / 2, h = Math.sqrt(x * x + y * y + z * z) || 1e-4; O[o] = px + x; O[o + 1] = py + y; O[o + 2] = pz + z; O[o + 3] = h; O[o + 4] = x / h; O[o + 5] = y / h; O[o + 6] = z / h; O[o + 7] = b; O[o + 8] = r; O[o + 9] = g; O[o + 10] = bl; O[o + 11] = gather; D[i * 2] = amp; D[i * 2 + 1] = w; }
  // 이번 장에 적은 만큼만 올려요
  push() { const { gl, n } = this; this.sent = false; if (n) for (const [b, d, k] of [[this.ob, this.O, F], [this.db, this.D, 2]]) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d.subarray(0, n * k)); } }
  point(a) { const { gl } = this; gl.bindBuffer(gl.ARRAY_BUFFER, this.db); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 8, a * 8); gl.bindBuffer(gl.ARRAY_BUFFER, this.ob); for (let k = 0; k < 3; k++) gl.vertexAttribPointer(2 + k, 4, gl.FLOAT, false, F * 4, a * F * 4 + k * 16); }
}
// 자리가 정해진 실. Hall의 rack을 한 번 올려 두고, 화면의 모양이 바뀌면 모두 다시, 뚜껑이 움직이면 그 자리만 다시 올려요
class Rack extends Strands {
  constructor(gl) { super(gl, RV, ['A0', 'A1', 'A2', 'A3', 'A4']); this.b = gl.createBuffer(); this.rev = -1; }
  free() { const { gl } = this; gl.deleteBuffer(this.cb); gl.deleteBuffer(this.b); gl.deleteProgram(this.P.p); }
  push(H) { const { gl } = this, r = H.redo; this.sent = false; H.redo = null; if (this.rev !== H.rev) { this.rev = H.rev; gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferData(gl.ARRAY_BUFFER, H.rack, gl.DYNAMIC_DRAW); } else if (r) { gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferSubData(gl.ARRAY_BUFFER, r[0] * RN * 4, H.rack.subarray(r[0] * RN, r[1] * RN)); } }
  more(H) { const t = H.touch; set(this.gl, this.P, { U0: H.U0, U1: H.U1, U2: H.U2, B: H.bin, SW: [Math.sin(H.t * .5), Math.cos(H.t * .5)], TC: t ? [t.u, t.v] : [0, 0] }); }
  point(a) { const { gl } = this; gl.bindBuffer(gl.ARRAY_BUFFER, this.b); for (let k = 0; k < 5; k++) gl.vertexAttribPointer(1 + k, 4, gl.FLOAT, false, RN * 4, a * RN * 4 + k * 16); }
}
const TAIL = `vec4 q=VP*vec4(P,1.),dq=VP*vec4(dw,0.); vec2 s=(dq.xy*q.w-q.xy*dq.w)*RES; float l=length(s); s=l>1e-6?s/l:vec2(0.,1.); s*=sign(q.w);
  float w=max(q.w,.05),px=wd*PX/w,amp=am*sin(3.14159*t)*PX/w,vis=max(px,.95); vs=vec4(t*2.-1.,c.y,amp/vis,px/vis*vis/(vis+amp)); float hw=vis*.5+amp+.5; q.xy+=vec2(-s.y,s.x)*c.y*hw/RES*2.*q.w; vf=smoothstep(.016,.034,wd); gl_Position=q; }`, HEAD = `uniform mat4 VP; uniform vec2 RES; uniform float PX; varying vec4 vc,vs; varying float vf,vg;`;
const LV = `precision highp float; attribute vec2 c,D; attribute vec4 A0,A1,A2; ${HEAD}
void main(){ vec3 d=A1.xyz; float t=c.x,h=A0.w,wd=D.y,am=D.x; vec3 P=A0.xyz+d*h*(2.*t-1.),dw=d*2.*h; vc=vec4(A2.rgb,A1.w); vg=A2.w; ${TAIL}`;
// A0 처음 자리, 밝기 b · A1 끝까지의 거리, 굵기 · A2 색, 빛 모임 · A3 더할 밝기 a, 떨림 m, 묶음, 음의 자리 · A4 줄 위의 자리 u, 흔들림의 때 둘
const RV = `precision highp float; attribute vec2 c; attribute vec4 A0,A1,A2,A3,A4; uniform vec4 U0[${KN}],U1[${KN}],U2[${KN}],B[${BIN / 4}]; uniform vec2 SW,TC; ${HEAD}
void main(){ int k=int(A3.z+.5); vec4 a=U0[k],b=U1[k],m=U2[k]; float i=floor(A3.w*.25+.01),r=A3.w-4.*i; vec4 e4=B[int(i+.5)]; float e=r<.5?e4.x:r<1.5?e4.y:r<2.5?e4.z:e4.w,z=(A4.x-TC.x)*15.,h=m.w*TC.y*exp(-z*z);
  float br=A0.w*a.x+A3.x*a.y+e*b.x+h*b.y; vc=vec4(mix(A2.rgb,vec3(1.,.90,.74),min(.7,h)),br); vg=A2.w; if(br<=m.z){ vs=vec4(0.); vf=0.; gl_Position=vec4(2.,2.,2.,1.); return; }
  float t=c.x,wv=(SW.x*A4.y+SW.y*A4.z)*.10*m.w,wd=A1.w*(1.+e*m.y),am=A3.y*b.z+e*b.w+h*m.x; vec3 dw=A1.xyz*a.w+vec3(0.,wv,wv*3.),P=A0.xyz+vec3(0.,a.z,0.)+dw*t; ${TAIL}`;
const LF = `precision highp float; varying vec4 vc,vs; varying float vf,vg; uniform float FADE;
float pf(float v,float u){ return v>=0.?exp(-v*u*u):v>-20.?exp(v*(u*.5+.5)):exp((v+20.)*(.5-u*.5)); }
void main(){ float u=vs.x,a=abs(vs.y); float e=mix(1.-smoothstep(.35,1.,a),exp(-a*a*3.6)*(1.-smoothstep(.8,1.,a)),vf),k=smoothstep(.0,.8,vs.z),f=.42/(sqrt(max(0.,1.-a*a*.985))+.16)*(1.-smoothstep(.92,1.,a)); float body=mix(e,f,k)*vs.w;
  if(vc.a<0.){ gl_FragColor=vec4(0.,0.,0.,min(1.,-vc.a)*(1.-smoothstep(.55,1.,a))*smoothstep(1.,.72,abs(u))*FADE); return; }
  vec3 o=vc.rgb*(1.-exp(-vc.a*pf(vg,u)))*body; gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)))*FADE; }`;
const KV = `precision highp float; attribute vec2 q; uniform vec4 K; uniform float ASP; varying vec2 u; void main(){ u=q; gl_Position=vec4(K.xy*2.-1.+q*vec2(K.z/ASP,K.z)*2.,0.,1.); }`;
const KF = `precision highp float; varying vec2 u; uniform vec4 K; void main(){ float r=length(u); float g=pow(max(0.,1.-r),3.)*.55+smoothstep(.13,.09,r)*1.; gl_FragColor=vec4(vec3(1.,.86,.62)*g*K.w,1.); }`;
const BG = `precision highp float; varying vec2 u; uniform float ASP; uniform vec3 C; uniform vec2 O; ${NOISE} void main(){ vec2 p=(u-O)*vec2(ASP,1.); float g=exp(-dot(p,p)*2.6); vec3 c=vec3(.0032,.0030,.0036)+C*g*(.75+.5*fb(u*vec2(ASP,1.)*2.5)); gl_FragColor=vec4(film(c)+(h2(gl_FragCoord.xy)-.5)/255.*2.,1.); }`;
