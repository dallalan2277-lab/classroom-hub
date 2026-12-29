// 모양 만드는 도구: 실 한 가닥 = 두 끝점 + 밝기 + 색 + 빛 모임. 휜 것은 하나도 없고, 곧은 실이 모인 자리만 휘어 보여요.
import { cl, mix, ez, sm, N3, X3 } from './gl.js'; import { F } from './weave.js';
export { cl, mix, ez, sm, N3, X3, F };
export const PI = Math.PI, rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// 빛은 왼쪽 위 앞에서 와요
export const L = N3([-.55, .60, .58]), WARM = [1, .80, .56], IVORY = [1, .90, .74], GOLD = [1, .74, .40], CANDLE = [1, .80, .50], RED = [.92, .085, .05], COOL = [.62, .74, 1];
export const mixc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
// 다 만든 모양 S에서 실 i를 읽어요: 가운데의 자리, 꼬리표. match와 lag에 써요
export const x = (S, i) => S[i * F], y = (S, i) => S[i * F + 1], z = (S, i) => S[i * F + 2], tag = (S, i) => S.tag[i];

// 실을 하나씩 담는 바구니
export class Bag { constructor() { this.a = []; this.tag = []; this.w = []; } get n() { return this.a.length / F; } // 두 끝, 밝기, 색, 빛 모임(+: 가운데로 모임, -: 첫 끝에 모임)
  t(P, Q, b, col = WARM, g = 0, tag = 0, w = 0) { const x = (Q[0] - P[0]) / 2, y = (Q[1] - P[1]) / 2, z = (Q[2] - P[2]) / 2, h = Math.hypot(x, y, z) || 1e-4; this.a.push(P[0] + x, P[1] + y, P[2] + z, h, x / h, y / h, z / h, b, col[0], col[1], col[2], g); this.tag.push(tag); this.w.push(w); }
  // 꼭 N가닥으로: 모자라면 있는 실에 살짝 겹쳐 두고, 남으면 고르게 덜어요
  fit(N) { const n = this.n, o = new Float32Array(N * F), tag = new Uint8Array(N), wd = new Float32Array(N); for (let i = 0; i < N; i++) { const s = n >= N ? Math.floor((i + .5) * n / N) : i < n ? i : Math.floor(rnd(i, 3) * n), k = s * F; for (let c = 0; c < F; c++) o[i * F + c] = this.a[k + c]; if (n > N) o[i * F + 7] *= Math.min(1.6, n / N); else if (i >= n) o[i * F + 7] *= .35; tag[i] = this.tag[s]; wd[i] = this.w[s]; } o.tag = tag; o.w = wd; return o; } }

// 한 가닥: 모든 실이 한 줄에 겹쳐 있어요. 보이는 것은 그 가운데 몇 가닥뿐
export function line(N) { const o = new Float32Array(N * F), d = N3([.17, 1, 0]); for (let i = 0; i < N; i++) { const k = i * F, on = i % 280 === 0; o[k] = on ? .006 * (rnd(i, 5) - .5) : 0; o[k + 1] = 0; o[k + 2] = .006 * (rnd(i, 6) - .5); o[k + 3] = 5.4; o[k + 4] = d[0]; o[k + 5] = d[1]; o[k + 6] = d[2]; o[k + 7] = on ? .75 : 0; o[k + 8] = 1; o[k + 9] = .93; o[k + 10] = .80; o[k + 11] = 0; } return o; }
// 실 한 가닥만 남은 모양. 자리는 order.js의 ONE과 같아요. 장면이 한 가닥에서 시작하거나 끝날 때 shapes에 그대로 넣어요
export const thread = { make: line, fresh: true, still: 'a/f0.jpg', lift: 0, cam: { d: 9, a: .10, e: 0, at: [0, .05, 0], sh: [0, 0], bg: [.010, .008, .007], fit: [1, 1] } };

// 물들인 한 가닥. 색은 order.js에 적는 것과 같은 '#086b63' 꼴
export const dyed = (hex) => { const v = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16) / 255); return { ...thread, make: (N) => { const o = line(N); for (let i = 0; i < N; i++) o.set(v, i * F + 8); return o; } }; };

// 앞 모양의 실과 다음 모양의 실을 짝지어요. 이웃한 실이 이웃한 자리로 가야 가는 길도 곡면이에요
export function match(A, B, key) { const N = A.length / F, ia = [...Array(N).keys()], ib = [...Array(N).keys()], C = Math.round(Math.sqrt(N) * .8); const [ka, kb, ka2, kb2] = key; const sort = (I, S, k, k2) => { I.sort((a, b) => k(S, a) - k(S, b)); if (k2) for (let c = 0; c < C; c++) { const s = Math.floor(c * N / C), e = Math.floor((c + 1) * N / C), p = I.slice(s, e).sort((a, b) => k2(S, a) - k2(S, b)); for (let j = s; j < e; j++) I[j] = p[j - s]; } }; sort(ia, A, ka, ka2); sort(ib, B, kb, kb2); const m = new Uint16Array(N); for (let i = 0; i < N; i++) m[ia[i]] = ib[i]; return m; }
export function perm(S, m) { const o = new Float32Array(S.length); for (let i = 0; i < m.length; i++) o.set(S.subarray(m[i] * F, m[i] * F + F), i * F); if (S.tag) { o.tag = new Uint8Array(m.length); for (let i = 0; i < m.length; i++) o.tag[i] = S.tag[m[i]]; } if (S.w) { o.w = new Float32Array(m.length); for (let i = 0; i < m.length; i++) o.w[i] = S.w[m[i]]; } return o; }
