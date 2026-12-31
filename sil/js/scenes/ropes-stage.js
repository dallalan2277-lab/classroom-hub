// 무대: 양옆 그림판 열여섯 자리(자리마다 궁전 한 장과 항구 한 장), 바닥, 뒤쪽 풍경, 무대 밑의 굴대와 줄, 높이 매단 돌, 그리고 무대 앞의 객석.
// 다른 장면의 모양은 만들어 두고 옮겨 가지만, 이 무대는 그림판과 돌이 따로 움직여서 매 장 실의 자리를 다시 적어요(weave). 적는 틀은 엔진의 것(실 하나에 수 열둘) 그대로예요.
// 실은 모두 곧아요. 그림판은 판째로 미끄러지고, 실은 저마다 조금씩 늦게 따라가요.
import { CANDLE, F, GOLD, IVORY, L, N3, PI, RED, cl, dot, ez, mix, mixc, rnd, sm } from '../shape.js'; import CUT from './ropes-cut.js';
const AMB = [1, .56, .26], MOON = [.90, .95, 1], TIDE = [.22, .42, .66], SAIL = [1, .90, .74], K0 = [0, 0, 0];
const gold = (b) => mixc(AMB, IVORY, cl(.12 + b * 1.1)), moon = (b) => mixc([.30, .44, .66], MOON, cl(.10 + b * 1.1)), sail = (b) => mixc([.62, .56, .54], SAIL, cl(.10 + b)), tone = (b) => mixc(AMB, IVORY, cl(.12 + b * 1.15)), lit = (n, p = 2.2) => Math.max(0, dot(n, L)) ** p;
export const AX = { y: -2.75, r: .46 }, ROPE = { x: 6.95, y: 5.4, z: .55, top: 8.7 }, STONE = { x: 8.55, lo: .9, hi: 6.75 };
// 그림판 자리 j(0~15): 짝수는 왼쪽, 홀수는 오른쪽. 뒤로 갈수록 작고 안쪽으로 모여요
export const slot = (j) => { const i = j >> 1, s = j & 1 ? 1 : -1, k = 1 - .078 * i; return { i, s, k, x: s * (4.35 * k + .28), z: -.75 - 1.32 * i, y: .085 * i, out: 2.55 * k + .35 }; };
const SLOT = Array.from({ length: 16 }, (_, j) => slot(j)), WING = 1, MORPH = 2, HANG = 3, AXLE = 4, WEIGHT = 5, FIX = 6, LONG = 7, SEA = 8;
// ---- 판화에서 오린 그림판 두 장(자리 0 왼쪽 성벽, 1 오른쪽 탑과 배). 가장 앞자리의 항구 그림판이에요. 그리는 일은 ropes-paper.js가 해요
// (a, t)는 오린 그림 안의 자리(왼쪽 위가 0, 0). 밑이 먼저 미끄러지고 꼭대기가 늦게 따라와요. 탑은 둥글게 앞으로 나와 있고, 바람이 들면 배와 깃발만 흔들려요
const TALL = [5.75, 6.35], round = (d) => (Math.abs(d) < 1 ? Math.cos(d * PI / 2) : 0), ROUND = [(a) => .34 * round((a - .22) / .24) + .20 * round((a - .56) / .13) + .30 * round((a - .84) / .16), (a) => .42 * round((a - .83) / .27) + .16 * round((a - .32) / .24)];
export function board(st, j, a, t, o) {
  const S = SLOT[j], [x0, y0, x1, y1] = j ? CUT.r : CUT.l, H = TALL[j], v = 1 - t, e = v ** 1.4, lag = st.tp[j] - st.pp[j], sail = j && !st.calm ? st.ww * sm(.56, .22, a) : 0;
  o[0] = S.x + S.s * (-.98 + H * (x1 - x0) / (y1 - y0) * (j ? a : 1 - a) + S.out * (1 - st.pp[j] - lag * e)) + sail * .06 * v * Math.sin(st.t * .8 + v * 2.2);
  o[1] = S.y + H * v - 7.5 * st.sink + sail * .05 * Math.sin(st.t * 1.05 + a * 3); o[2] = S.z + ROUND[j](a) + 1.5 * Math.abs(lag) * Math.sin(v * 2.6) + sail * .16 * Math.sin(st.t * 1.05 + v * 3.4); return o;
}
// 종이를 매단 실의 매듭 [a, t]: 지붕과 돛대 끝
const PIN = [[[.060, .060], [.212, .030], [.475, .005], [.704, .170], [.844, .218], [.918, .268]], [[.815, .004], [.600, .104], [.532, .232], [.402, .316], [.176, .370], [.128, .446]]];
// 떨림이 이보다 작으면 멎은 것으로 봐요(화면의 점 하나의 100분의 1쯤)
const HUSH = 5e-5, KEYS = 14;
export const GAP = 280; // 한 가닥만 남을 때 보이는 실의 차례(shape.js의 line). 그 자리에 긴 줄을 두어, 학생이 당기던 줄이 마지막 한 가닥이 돼요
// 실의 수마다 뭉치를 줄이는 정도 [무대, 객석]. 다 짜고 나면 그 수를 넘지 않아요(sil/test/s6_count.mjs가 세어요)
const LESS = (N) => (N >= 2800 ? [.588, .47] : N >= 1700 ? [.325, .30] : [.165, .13]);

// ---- 객석: 말굽꼴로 바닥을 감싸는 칸막이 자리와 천장. k=0이면 반듯하고 1이면 물결쳐요. 실의 차례는 k가 달라도 같아요
const TIER = [.95, 3.15, 5.35, 7.55, 9.75], HZ = 8.35, U0 = 1.16, U1 = .34, horse = (u, r = 0) => { const a = u * 1.98; return [(7.9 + r) * Math.sin(a), HZ + (8.2 + r) * Math.cos(a)]; };
const foot = (u) => { const a = u * 1.98, x = 7.9 * Math.cos(a), z = -8.2 * Math.sin(a), l = Math.hypot(x, z), p = horse(u); return [p[0], p[1], x / l, z / l]; }; // 말굽 위의 한 자리와 그 자리에서 나란한 쪽
function hall(n, k, q) {
  const a = []; let u0 = null, from = null, lag = 0; // u: 말굽을 따라 걸어 들어올 때 멈출 자리. 없으면 from에서 자라나요. lag: 늦게 떠나는 만큼
  const t = (P, Q, b, c, g = 0, w = .018, u = u0) => a.push({ P, Q, b, c, g, w, u, o: u === null ? from : null, lag }), m1 = (m, least = 3) => Math.max(least, Math.round(m * q)), r2 = Math.sqrt(q);
  const W = (u) => k * .34 * sm(.40, .62, Math.abs(u)) * Math.cos(Math.abs(u) * PI * 9), V = (u) => k * .10 * Math.cos(Math.abs(u) * PI * 9 + .6), at = (u, y, r = 0) => { const p = horse(u, r - W(u)); return [p[0], y + V(u), p[1]]; };
  const side = (m, f) => { m = m1(m, 8); for (let i = 0; i < m; i++) { const s = i & 1 ? 1 : -1, v = (Math.floor(i / 2) + .5) / Math.ceil(m / 2); f(s, mix(U1, 1.13, v), i, v); } }, face = (s, u) => { const e = .01, a = at(s * (u - e), 0), c = at(s * (u + e), 0), t = N3([c[0] - a[0], 0, c[2] - a[2]]); return N3([-s * Math.abs(t[2]), .25, Math.abs(t[0]) * .9 + .15]); };
  // 바닥: 무대 발치에서 앞으로 미끄러져 나와 무대 밑의 굴대와 줄 위를 덮어요. 덮인 기계는 희미하게만 비쳐요(under)
  { const m = m1(46, 12); for (let i = 0; i < m; i++) { const v = (i + .5 + .5 * (rnd(i, 31) - .5)) / m, z = 1.1 + 13.6 * v, hx = 7.7 * Math.sqrt(Math.max(.05, 1 - ((z - HZ) / 8.4) ** 2)) * (z < 4 ? mix(.86, 1, (z - 1.1) / 2.9) : 1); lag = 0; from = 'floor'; t([-hx, -.10, z], [hx, -.10, z], .13 + .12 * rnd(i, 32), mixc(AMB, GOLD, .5), 1.5, .030); } }
  TIER.forEach((y, l) => { lag = l * .055;
    // 난간: 말굽 곡선을 스치는 실과, 그 사이를 채운 얇은 빛의 막. 칸마다 앞으로 불룩해요
    for (const [dy, b, m] of [[0, .60, 60], [.62, .46, 54]]) side(m, (s, u, i, v) => { const e = .008, p = at(s * u, y + dy), a = at(s * (u - e), y + dy), c = at(s * (u + e), y + dy), d = N3([c[0] - a[0], c[1] - a[1], c[2] - a[2]]), r = mix(.62, .52, v) / r2; t(p.map((x, h) => x - d[h] * r), p.map((x, h) => x + d[h] * r), b * 1.75 * (.40 + .60 * v) * sm(-.06, .16, v), mixc(GOLD, IVORY, dy ? .1 : .4), 2.0, .023 / r2, s * u); });
    side(92, (s, u, i, v) => { const p = at(s * u, y + .60), d = at(s * u, y + .02, -.10 * k), li = .10 + 1.25 * lit(face(s, u), 1.5); t(p, d, mix(.5, li, .4 + .6 * k) * (.32 + .58 * v) * sm(-.03, .2, v), mixc(AMB, GOLD, .3 + .7 * v), -.9, .050 / Math.max(.3, q), s * u); });
    // 칸막이 기둥과 칸마다의 촛불
    const K = q > .3 ? 12 : 8, S = q > .5 ? 3 : q > .3 ? 2 : 1; for (let c = 0; c < K; c++) for (const s of [-1, 1]) { const u = mix(.40, 1.10, (c + .5) / K), y1 = l < 4 ? TIER[l + 1] : 11.6; for (let j = 0; j < S; j++) { const e = u + (j - (S - 1) / 2) * .0055; t(at(s * e, y + .62), at(s * e, y1), .45 * mix(.35, 1, sm(0, .22, c / K)), GOLD, -.9, .019 * Math.sqrt(3 / S), s * u); } const m = horse(s * (u + .026), -.55); t([m[0], y + .55, m[1] - .2], [m[0], y + 1.30, m[1] - .2], 4.6, CANDLE, 7, .036, s * u); } });
  // 무대 틀에 더하는 장식: 바깥 기둥(오른쪽 기둥은 긴 줄을 감싸요), 겹처마, 가운데 메달리온. 가장 먼저 서요
  const Z = .6; lag = 0; for (const s of [-1, 1]) { const m = m1(38, 14); from = [s * 7.05, 3.8, Z]; for (let i = 0; i < m; i++) { const h = i / m * 2 * PI, tw = mix(.3, 2.3, k) * -s, a = [Math.cos(h), Math.sin(h)], b = [Math.cos(h + tw), Math.sin(h + tw)], v = lit(N3([a[0] + b[0], .2, a[1] + b[1]]), 1.6), r = .40; t([s * 7.05 + r * a[0], .1, Z + r * a[1]], [s * 7.05 + r * b[0], 7.5, Z + r * b[1]], .08 + 1.7 * v, tone(.3 + v), 0, .024 / Math.max(.4, q)); } }
  lag = .30; for (const [y, h, b] of [[8.35, .62, .75], [8.80, .72, .50]]) { const m = m1(34, 12); for (let i = 0; i < m; i++) { const x = ((i + .5) / m - .5) * 15.4, f = (v) => y + h * Math.cos(v * PI / 7.7) * .5 + k * .20 * Math.cos(v * PI / 1.9), sl = (f(x + .05) - f(x - .05)) / .1; from = [Math.sign(x) * 7.4, y, Z]; t([x - .85, f(x) - sl * .85, Z + .3], [x + .85, f(x) + sl * .85, Z + .3], b, mixc(GOLD, IVORY, .5), 2.2, .022); } }
  lag = .45; { const cy = 9.75; from = [0, cy, Z + .5]; for (const [rx, ry, b, m] of [[1.15, .86, 1.3, 46], [.86, .62, .7, 30]]) { const c = m1(m, 14); for (let i = 0; i < c; i++) { const a = i / c * 2 * PI, x = rx * Math.cos(a), y = ry * Math.sin(a), d = N3([-rx * Math.sin(a), ry * Math.cos(a), 0]), l = .34 + .14 * k, v = b * (.3 + Math.max(0, Math.cos(a) * L[0] + Math.sin(a) * L[1] + .35)); t([x - d[0] * l, cy + y - d[1] * l, Z + .5], [x + d[0] * l, cy + y + d[1] * l, Z + .5], v, tone(v), 1.6, .022); } }
    // 천장: 메달리온에서 부챗살처럼 펴져요
    lag = .55; const n1 = m1(130, 24); for (let i = 0; i < n1; i++) { const a = i / n1 * 2 * PI, w = 1 + k * .05 * Math.cos(a * 8), o = [7.8 * w * Math.cos(a), HZ + .5 + 8.6 * w * Math.sin(a)], c = [1.7 * Math.cos(a + .55 + .5 * k), HZ + 1.9 * Math.sin(a + .55 + .5 * k)]; t([c[0], 12.9, c[1]], [o[0], 11.9, o[1]], .26, GOLD, -2.0, .020); } const m = m1(56, 14); for (let i = 0; i < m; i++) { const a = i / m * 2 * PI, o = [7.9 * Math.cos(a), HZ + .5 + 8.7 * Math.sin(a)], d = N3([-7.9 * Math.sin(a), 0, 8.7 * Math.cos(a)]); t([o[0] - d[0] * 1.5, 11.9, o[1] - d[2] * 1.5], [o[0] + d[0] * 1.5, 11.9, o[1] + d[2] * 1.5], .34, GOLD, 2.4, .020); } }
  if (!n) return a; const m = a.length; return Array.from({ length: n }, (_, i) => (m >= n ? a[Math.floor((i + .5) * m / n)] : i < m ? a[i] : { ...a[Math.floor(rnd(i, 3) * m)], b: 0 })); // 꼭 n가닥으로
}
// 궁전의 실과 객석의 실을 짝지어요. A와 B는 실마다의 [첫째 차례, 둘째 차례]. 이웃한 실이 이웃한 자리로 가야 가는 길도 고와요
function pair(A, B) { const n = A.length, C = Math.round(Math.sqrt(n) * .8), sort = (K) => { const I = [...Array(n).keys()].sort((a, b) => K[a][0] - K[b][0]); for (let c = 0; c < C; c++) { const s = Math.floor(c * n / C), e = Math.floor((c + 1) * n / C), p = I.slice(s, e).sort((a, b) => K[a][1] - K[b][1]); for (let j = s; j < e; j++) I[j] = p[j - s]; } return I; }, a = sort(A), b = sort(B), m = new Uint16Array(n); for (let i = 0; i < n; i++) m[a[i]] = b[i]; return m; }

// ---- 지금 무대의 모습. want에 적은 것만 처음과 달라요
//   p 그림판마다 궁전(0)에서 항구(1)로 밀린 만큼, ln 줄이 굴대에 걸린 정도, h 돌의 높이, under 무대 밑, house 돌과 도르래, off 무대 옆에서 기다리는 그림판의 밝기
//   dark 그림판 뒤의 어둠, mark 지금 밀 자리(기다리는 그림판이 밝아져요)
//   paper 판화 그림판이 실로 짠 배를 대신하는 정도, sink 판화 그림판이 바닥 밑으로 내려간 정도
//   morph 바닥과 뒤쪽 풍경이 바다와 배가 되는 정도, wind 돛에 든 바람, sp 객석이 짜인 정도, bd 객석이 물결치는 정도
const sixteen = (v) => (typeof v === 'number' ? new Float32Array(16).fill(v) : Float32Array.from(v));
export function state(want = {}) {
  const o = { h: 0, under: 0, house: 0, off: .34, dark: 1, mark: -1, mk: 0, morph: 0, wind: 0, sp: 0, bd: 0, paper: 0, sink: 0, ...want }, p = sixteen(want.p || 0), ln = sixteen(want.ln || 0);
  return { ...o, p, pp: p.slice(), pv: new Float32Array(16), ln, lp: ln.slice(), lv: new Float32Array(16), hs: o.h, mm: o.morph, ww: o.wind, lamp: 1, ropeA: 0, calm: false, tp: p.slice(0, 2), tv: new Float32Array(2), cord: null, t: 0, rest: 1, o: null, v: null, a: null };
}

const cache = {}, knot = [0, 0, 0];
export const stageOf = (N) => cache[N] || (cache[N] = new Stage(N));
export class Stage {
  constructor(N) {
    this.N = N; [this.q, this.qh] = LESS(N); this.r = []; this.build(); const { r } = this; this.over = r.length - (N - 10); if (this.over > 0) r.length = N - 10; // 넘치면 끝의 틀이 잘려요. s6_count.mjs가 봐요
    this.k = Float32Array.from({ length: r.length }, (_, i) => 8.5 + 5 * ((i * .7548777) % 1)); this.keep = [2, 0, 3, 1].flatMap((g) => r.map((e, i) => (e.type === LONG && (e.g0 >> 1) === g ? i : -1)).filter((i) => i >= 0)); this.id = this.line(r.keys()); this.skin = null;
    // 함께 움직이는 실끼리의 묶음: 그림판은 자리와 장마다, 줄은 자리마다, 나머지는 종류마다. 기대는 값이 그대로인 묶음은 다시 셈하지 않아요(flow)
    const at = {}; this.g = []; this.of = Uint8Array.from(r, (e, i) => { const set = e.set ? 1 : 0, k = e.type === WING ? `w${e.j}.${set}` : e.type === HANG ? `h${e.j}` : e.type; if (at[k] == null) at[k] = this.g.push({ type: e.type, j: e.j || 0, set, ids: [] }) - 1; this.g[at[k]].ids.push(i); return at[k]; }); for (const q of this.g) q.ids = Uint16Array.from(q.ids);
    this.key = new Float64Array((this.g.length + 1) * KEYS); this.O = new Float32Array(N * F); this.E = new Float32Array(N * 2); this.was = null; // 지난 장에 적은 것과, 그때 기대던 값
  }
  // 그리는 차례대로 자리를 줘요. GAP마다의 자리는 긴 줄의 것이에요
  line(seq) { const o = new Uint16Array(this.r.length), { keep, N } = this, mine = new Set(), M = Math.min(keep.length, Math.ceil(N / GAP)); for (let n = 0; n < M; n++) { o[keep[n]] = n * GAP; mine.add(keep[n]); } let k = 0; for (const i of seq) { if (mine.has(i)) continue; while (k % GAP === 0 && k / GAP < M) k++; o[i] = k++; } return o; }
  add(type, P, Q, b, c, g = 0, w = .0125, more) { this.r.push({ type, P, Q, b, c, g, w, ...more }); }
  n(x, least = 3) { return Math.max(least, Math.round(x * this.q)); }
  build() { this.floor(); this.back(); for (let i = 7; i >= 0; i--) for (const s of [0, 1]) { this.palace(i * 2 + s); const n = this.r.length; this.harbour(i * 2 + s); if (!i) this.rig(s, n); } this.fore = this.r.length; this.machine(); this.frame(); }
  // 바닥: 궁전에서는 한 점으로 모이는 돌바닥, 항구에서는 물결
  floor() {
    const n = this.n(190, this.q > .3 ? 60 : 44), fat = Math.min(1.7, Math.sqrt(.62 / this.q)); for (let i = 0; i < n; i++) { const u = (i + .5) / n, z = -.2 - 11.2 * u ** 1.15, k = 1 - .078 * (-z / 1.32), X = 5.0 * k + .4, y = .085 * (-z / 1.32); let P, Q, b, g = 0;
      if (i % 3) { const v = ((i * .618034) % 1) * 2 - 1, a = Math.round(v * 9) / 9; P = [a * 5.0, 0, -.2]; Q = [a * 1.9, .68, -10.6]; b = .22 + .15 * (1 - Math.abs(a)); g = -23; } else { P = [-X, y, z]; Q = [X, y, z]; b = .20; g = 1.2; }
      const r = (rnd(i, 3) * .9 + .5) * k * fat, cx = (rnd(i, 4) * 2 - 1) * (4.6 * k), wz = z + rnd(i, 5) * .3; this.add(SEA, P, Q, b, gold(.4), g, .017 * fat, { P1: [cx - r, y - .05, wz], Q1: [cx + r, y - .05, wz], b1: (.30 + 1.5 * Math.exp(-((cx / k / 1.5) ** 2)) * (.4 + .6 * rnd(i, 6))), c1: mixc(TIDE, MOON, .25 + .6 * Math.exp(-((cx / k / 1.2) ** 2))), g1: 2.2, d: .5 + .5 * u, ph: i * 1.7, amp: .10 * k }); }
  }
  // 뒤쪽 풍경: 궁전의 먼 문 → 먼 바다와 돛을 편 배. 옆 그림판이 다 바뀐 다음에 따로 바뀌어요
  back() {
    const Z = -11.6, A = [], B = [], y0 = .70, a = (P, Q, b, c, g = 0, w = .016) => A.push([P, Q, b, c, g, w]), h = (P, Q, b, c, g = 0, w = .014, P2 = P, Q2 = Q, b2 = b) => B.push([P, Q, b, c, g, w, P2, Q2, b2]);
    // 궁전 쪽: 겹겹이 물러나는 문 셋
    for (const [r, hh, z, b, m] of [[1.62, 2.1, Z, .75, 44], [1.22, 1.75, Z - 1.4, 1.0, 38], [.86, 1.4, Z - 2.8, 1.5, 32]]) { const n = this.n(m, 9); for (let i = 0; i < n; i++) { const t = i / (n - 1) * PI, l = r * Math.max(.34, 1.5 * PI / n / 2), px = r * Math.cos(t), py = y0 + hh + r * Math.sin(t); a([px + Math.sin(t) * l, py - Math.cos(t) * l, z], [px - Math.sin(t) * l, py + Math.cos(t) * l, z], b * .8, gold(b * .6), 2, .02); } const e = this.n(9); for (const s of [-1, 1]) for (let i = 0; i < e; i++) { const v = i / (e - 1) - .5; a([s * r + v * .22, y0, z], [s * r - v * .22, y0 + hh, z], b * .9, gold(b * .7), 0, .018); } }
    { const n = this.n(46, 9); for (let i = 0; i < n; i++) { const t = (i + .5) / n * PI, R = .80; a([Math.cos(t) * .10, y0 + 1.35, Z - 3], [Math.cos(t) * R, y0 + 1.4 + Math.sin(t) * R, Z - 3], .9, IVORY, -1.6, .03); } }
    // 항구 쪽: 배 한 척. 돛은 위아래 활대 사이에 건 곧은 실이라, 바람을 받아 활대가 비껴 서면 저절로 부풀어 보여요
    const ship = (sx, sz, K) => { const X = (x, y, z = 0) => [sx + x * K, y0 - .02 + y * K, sz + z * K];
      { const n = this.n(48, 12), f = (x) => .34 + .20 * x * x + .06 * x; for (const [dy, b] of [[0, 1.0], [-.14, .5], [-.28, .32]]) for (let i = 0; i < n / 3; i++) { const x = ((i + .5) / (n / 3) - .5) * 2.7, sl = .40 * x + .06, r = .42; h(X(x - r, f(x) + dy - sl * r), X(x + r, f(x) + dy + sl * r), b, sail(.5), 2.2, .02); } for (let i = 0; i < n / 2; i++) { const x = ((i + .5) / (n / 2) - .5) * 2.5; h(X(x, f(x) - .02), X(x * .80, .02), .42, sail(.25), -.8, .024); } }
      const masts = [[-.95, 2.35, .62], [.02, 2.95, .80], [.92, 2.25, .58]], thin = this.q > .5 ? 3 : 1; for (const [mx, mh, mw] of masts) { for (let i = 0; i < thin; i++) h(X(mx + (i - (thin - 1) / 2) * .02, .3), X(mx, mh + .25), .9, sail(.6), 0, .016 * Math.sqrt(3 / thin)); const e = this.n(6, 1); for (const s of [-1, 1]) for (let i = 0; i < e; i++) h(X(mx, mh), X(mx + s * (.10 + .42 * (i + .5) / e), .42), .42, sail(.4), 0, .010);
        for (const [y1, y2, w1, w2, b] of [[.62, 1.45, 1, .84, 1.0], [1.50, 2.12, .80, .60, 1.25]]) { const g = mh / 2.95, m = mx === .02 ? 22 : 16, n = this.n(m, 5); for (let i = 0; i < n; i++) { const v = i / (n - 1) * 2 - 1, br = b * (.35 + .65 * (.5 - .5 * v) ** 1.2) * (i % 2 ? 1 : .8), P = X(mx + v * mw * w1, y1 * g + .16), Q = X(mx + v * mw * w2, y2 * g + .16); h(P, Q, br * .28, sail(.3), 0, .030 * K * Math.sqrt(m / n), X(mx + v * mw * w1 + .12 * (1 - v * v), y1 * g + .16 + .05 * v, .55 + .3 * v), X(mx + v * mw * w2 * .78 + .16 * (1 - v * v), y2 * g + .16 - .04 * v, .15), br * 3.0); } for (const [yy, w] of [[y1, w1], [y2, w2]]) h(X(mx - mw * w, yy * g + .16), X(mx + mw * w, yy * g + .16), .95, sail(.6), .4, .018); } }
      const e = this.n(6, 2); for (let i = 0; i < e; i++) h(X(1.35 + .6 * i / e, .78 + .24 * i / e), X(.92, 2.2 - 1.32 * i / e), .4, sail(.4), 0, .010); for (let i = 0; i < thin; i++) h(X(1.2, .72 + .01 * i), X(2.15, 1.12), .8, sail(.6), 0, .016 * Math.sqrt(3 / thin)); };
    ship(.10, Z + 1.3, 1.34);
    { const n = this.n(26, 9); for (let i = 0; i < n; i++) { const x = ((i + .5) / n - .5) * 5.2; h([x - .9, y0 + .02, Z], [x + .9, y0 + .02, Z], .35 + .5 * Math.exp(-x * x), mixc(TIDE, MOON, .6), 2, .014); } }
    const M = Math.max(A.length, B.length), of = (n, i) => Math.floor(i * n / M), one = (n, i) => (n >= M || of(n, i) !== of(n, i - 1) ? 1 : 0); for (let i = 0; i < M; i++) { const A1 = A[of(A.length, i)], B1 = B[of(B.length, i)], w = one(A.length, i), w2 = one(B.length, i); this.add(MORPH, A1[0], A1[1], A1[2] * w, A1[3], A1[4], A1[5], { P1: B1[0], Q1: B1[1], b1: B1[2] * w2, c1: B1[3], g1: B1[4], P2: B1[6], Q2: B1[7], b2: B1[8] * w2, d: rnd(i, 8) }); }
  }
  // 그림판 한 장(궁전): 비틀린 실 다발 기둥 둘, 무거운 처마
  palace(j) {
    const { i, s, k, x, z, y } = SLOT[j], P = (u, v, w = 0) => [x + s * u * k, y + v * k, z + w * k], D = mix(1.05, .62, i / 7), lum = [.62, .80, .95, 1.05, 1.15, 1.25, 1.35, 1.45][i], a = (A, B, b, g = 0, w = .02) => this.add(WING, A, B, b * lum, gold(b * .75), g, w * mix(1, .85, i / 7), { j, set: 0, s });
    // 판 뒤의 어둠: 뒤에 선 판이 비치지 않게 해요
    const few = this.q < .3, dim = few && i > 3, vn = this.q > .5 ? 5 : few ? 2 : 3; for (let c = 0; c < vn; c++) { const u = mix(-.62, 1.06, c / (vn - 1)); this.add(WING, P(u, .02, -.25), P(u, 5.5, -.25), -.55, K0, 0, .46 * 5 / vn * k, { j, set: 0, s, veil: 1 }); }
    const col = (u0, r, m, b, least) => { const n = this.n(m * D, least), tw = 2.3 * -s; for (let c = 0; c < n; c++) { const h = c / n * 2 * PI, A = [Math.cos(h), Math.sin(h)], B = [Math.cos(h + tw), Math.sin(h + tw)], nn = N3([A[0] + B[0], 0, A[1] + B[1]]), v = Math.max(0, dot(nn, L)) ** 1.6, e = (.06 + 1.15 * v + 1.5 * v ** 7) * (.3 + .7 * sm(-.5, .35, nn[2])) * b, AA = P(u0, .78, r * A[1]), BB = P(u0, 4.62, r * B[1]); AA[0] += r * A[0] * k; BB[0] += r * B[0] * k; a(BB, AA, e, -.6, .030 / Math.max(.30, this.q)); } };
    col(-.34, .36, 38, 2.0, dim ? 6 : 7); col(.62, .30, 22, 1.2, dim ? 3 : 4);
    for (const [v, m, b] of [[.10, 3, .30], [.42, 2, .22], [.74, 3, .55]]) { if (few && v === .42) continue; const n = this.q > .5 ? m : 1; for (let c = 0; c < n; c++) a(P(-.86, v + c * .035, .4), P(1.25, v + c * .035, .4), b * Math.sqrt(m / n), 0, .018); }
    // 처마: 안쪽 끝으로 뻗은 실들이 살짝 어긋나 겹쳐요
    for (const [v, m, b, l, w] of [[4.72, 5, .50, .74, .30], [4.98, 4, .28, .70, .2], [5.26, 7, .95, .84, .5]]) { if (dim && v === 4.98) continue; const n = this.n(m * D, few ? 2 : 3); for (let c = 0; c < n; c++) { const f = c / (n - 1) - .5; a(P(-l - .10 * rnd(c, j), v + f * .16, w), P(1.3, v - f * .10, w * .6), b * (.7 + .5 * rnd(c + 3, j)), -.7, .024); } }
    // 아치 반쪽: 짝과 만나 하나가 되고, 미끄러지면 가운데에서 갈라져요
    const xi = Math.abs(x) - .62 * k, yb = y + 5.0 * k, H = 1.75 * k; for (const [m, dr, b] of [[17, 0, 1.0], [10, .20, .45]]) { if (dr && few) continue; const n = this.n(m * mix(1, .75, i / 7), few ? 4 : 5); for (let c = 0; c < n; c++) { const h = (c + .5) / n * PI / 2, A = xi + dr * k, B = H + dr * k, px = A * Math.cos(h), py = B * Math.sin(h), t = N3([-A * Math.sin(h), B * Math.cos(h), 0]), l = mix(.62, .30, i / 7) * (n < 5 ? 1.5 : n < 7 ? 1.25 : 1); a([s * (px - t[0] * l), yb + py - t[1] * l, z], [s * Math.max(-.12, px + t[0] * l), yb + py + t[1] * l, z], b * (.55 + .6 * Math.cos(h)), 1.7, .020); } }
  }
  // 그림판 한 장(항구): 정박한 배의 돛대와 밧줄, 돛
  harbour(j) {
    const { i, s, k, x, z, y } = SLOT[j], P = (u, v, w = 0) => [x + s * u * k, y + v * k, z + w * k], D = mix(1.05, .62, i / 7), lum = [.62, .78, .92, 1.0, 1.05, 1.1, 1.15, 1.2][i], few = this.q < .3, a = (A, B, b, g = 0, w = .014, A2 = A, B2 = B, b2 = b, c = sail) => this.add(WING, A, B, b * lum, c(b * .7), g, w * mix(1, .85, i / 7), { j, set: 1, s, P2: A2, Q2: B2, b2: b2 * lum, c2: c(b2 * .7) });
    const vn = this.q > .5 ? 4 : few ? 2 : 3; for (let c = 0; c < vn; c++) { const u = mix(-.42, .96, c / (vn - 1)); this.add(WING, P(u, .02, -.25), P(u, 5.0, -.25), -.42, K0, 0, .50 * 4 / vn * k, { j, set: 1, s, veil: 1 }); }
    const V = [[6.35, 0], [5.55, 1], [6.05, 0], [5.35, 1], [6.2, 0], [5.6, 1], [6.0, 0], [5.4, 1]][i], mh = V[0], mu = V[1] ? .22 : .30, lean = .05;
    // 뱃전: 휜 곡선을 스치는 곧은 실
    const f = (u) => .92 + .42 * (u + .1) ** 2 - .10 * u; for (const [dy, b, m] of [[0, 1.3, 9], [-.17, .6, 7], [-.36, .36, 6]]) { if (few && dy < (i > 3 ? -.1 : -.2)) continue; const n = this.n(m * D); for (let c = 0; c < n; c++) { const u = -.95 + 2.2 * (c + .5) / n, sl = .84 * (u + .1) - .10, r = Math.max(.34, .95 / n); a(P(u - r, f(u) + dy - sl * r, .3), P(u + r, f(u) + dy + sl * r, .3), b, 2, .020); } } if (!few) { const n = this.n(9 * D); for (let c = 0; c < n; c++) { const u = -.95 + 2.2 * (c + .5) / n; a(P(u, f(u) - .04, .3), P(u * .8, .04, .1), .34, -.9, .030, undefined, undefined, undefined, moon); } }
    // 돛대와 밧줄 사다리
    const mn = this.q > .5 ? 3 : 1; for (let c = 0; c < mn; c++) a(P(mu + (c - (mn - 1) / 2) * .035, .9), P(mu + lean + (c - (mn - 1) / 2) * .012, mh), .62, -20.8, .018 * Math.sqrt(3 / mn)); { const n = this.n(9 * D, few ? 2 : 4); for (let c = 0; c < n; c++) a(P(mu + lean, mh - .45 - .04 * c), P(mu + .16 + .82 * c / (n - 1), f(mu + .6) - .02, .2), .34, 0, .011); }
    // 돛: 활대에 건 곧은 실. 처음엔 활대에 접혀 있다가, 바람을 받으면 아래 끝이 밀려 나가 저절로 부풀어 보여요
    const yard = this.q > .5 ? 3 : 1, fine = few ? D : mix(1.6, .52, i / 7), sw = few ? .15 : .068 / Math.max(.22, this.q) * D / fine; if (!V[1]) { const n = this.n(27 * fine, few ? 5 : 6), Y0 = [-1.18, 2.15], Y1 = [.95, 6.0]; for (let c = 0; c < yard; c++) a(P(Y0[0] - .10, Y0[1] - .16 + c * .025, .1), P(Y1[0] + .06, Y1[1] + .10 + c * .02, .1), .9, .3, .017 * Math.sqrt(3 / yard));
      for (let c = 0; c < n; c++) { const t = c / (n - 1), A = [mix(Y0[0], Y1[0], t), mix(Y0[1], Y1[1], t)], q = t ** .8, lee = [mix(-1.10, 1.02, q), mix(1.62, 1.98, q) + .25 * Math.sin(q * PI)], b = .30 + 1.05 * Math.exp(-(((t - .46) / .26) ** 2)); a(P(A[0], A[1], .1), P(A[0] + .05, A[1] - .34, .12), b * .5, -.8, sw, P(A[0], A[1], .1), P(lee[0], lee[1], .9 * Math.sin(q * PI) + .2), b * 2.7); } }
    else { const n = this.n(26 * fine, few ? 5 : 6), yT = mh - .55, yB = 2.05, m = yard > 1 ? 2 : 1; for (const [v, w] of [[yT, .86], [yB, 1.06]]) for (let c = 0; c < m; c++) a(P(mu - w, v - .10 + c * .02, .1), P(mu + w, v + .10 + c * .02, .1), .85, .3, .017 * Math.sqrt(2 / m));
      for (let c = 0; c < n; c++) { const t = c / (n - 1) * 2 - 1, b = .30 + 1.05 * Math.exp(-(((t + .30) / .42) ** 2)), A = [mu + t * .86, yT + t * .10], bow = Math.sin((t + 1) / 2 * PI); a(P(A[0], A[1], .1), P(A[0], A[1] - .34, .12), b * .5, -.8, sw, P(A[0], A[1], .1), P(mu + t * .62 + .30 * bow - .10, yB + t * .10 + .12 * bow, .3 + .8 * bow), b * 2.7); } }
  }
  // 판화 그림판이 오면 실로 짠 배는 사라지고, 그 실 몇 가닥이 종이를 매단 줄이 돼요. 판화를 못 받으면 실로 짠 배가 그대로 남아요
  rig(j, n) { const own = this.r.slice(n).filter((e) => !e.veil), m = this.q < .3 ? 1 : 2; own.forEach((e) => { e.ship = true; }); PIN[j].forEach((q, i) => { for (let c = 0; c < m; c++) { const e = own[Math.floor((i * m + c + .5) * own.length / PIN[j].length / m)]; e.pin = q; e.lean = (c - (m - 1) / 2) * .05 + .10 * (rnd(i, 51 + j) - .5); } }); }
  // 무대 밑: 굴대, 그림판을 실은 수레와 줄. 그리고 돌과 긴 줄
  machine() {
    const few = this.q < .3, an = this.n(24, few ? 6 : 8), rn = this.n(18, few ? 5 : 7); for (let g = 0; g < 4; g++) for (let c = 0; c < an; c++) this.add(AXLE, [0, 0, .55 - g * 2.85], [0, 0, .55 - (g + 1) * 2.85 + .12], c % 6 ? .42 : 1.5, gold(c % 6 ? .4 : .9), 0, .030, { h0: c / an * 2 * PI, tw: .9 }); for (let g = 0; g <= 4; g++) for (let c = 0; c < rn; c++) this.add(AXLE, [0, 0, .5 - g * 2.85], [0, 0, .5 - g * 2.85], .7, gold(.6), 1.2, .022, { h0: c / rn * 2 * PI, ring: 1 });
    const m = this.q > .5 ? 3 : 1; for (let j = 0; j < 16; j++) for (const set of [0, 1]) { const S = SLOT[j]; for (let c = 0; c < m; c++) { const e = c - (m - 1) / 2; this.add(HANG, K0, K0, e ? .38 : .95 + .3 * (m < 2), set ? moon(.7) : gold(.7), 0, .013 * (m < 2 ? 1.4 : 1), { j, set, s: S.s, e, z: S.z + e * .05 }); } if (!few) { if (this.q > .5) for (const e of [-.5, .5]) this.add(WING, [S.x + e * S.k, S.y, S.z], [S.x + e * S.k, -1.05, S.z], .34, gold(.4), -23, .020, { j, set, s: S.s, low: 1 }); this.add(WING, [S.x - .75 * S.k, -1.05, S.z], [S.x + .75 * S.k, -1.05, S.z], .5, gold(.5), .4, .024, { j, set, s: S.s, low: 1 }); } }
    { const n = this.n(150, few ? 30 : 40), rad = (d) => .80 * (1 + .13 * Math.sin(d[0] * 2.6 + 1) + .12 * Math.cos(d[1] * 3.4 + d[2] * 2.2) - .16 * Math.max(0, d[1]) ** 3); for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, th = i * 2.399963, q = Math.sqrt(1 - y * y), d = [q * Math.cos(th), y, q * Math.sin(th)], R = rad(d), u = N3([d[2], .12, -d[0]]), w = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]], f = (i & 1 ? 1 : -1) * .75, t1 = u.map((v, c) => v * Math.cos(f) + w[c] * Math.sin(f)), l = .34 * (.5 + .5 * q) * (n < 40 ? 1.5 : n < 60 ? 1.3 : 1); this.add(WEIGHT, d.map((v, c) => v * R - t1[c] * l), d.map((v, c) => v * R + t1[c] * l), 1, IVORY, 1.5, .062 / Math.max(.3, this.q) ** .6, { d }); } }
    // 긴 줄 세 가닥. 손에 잡히는 토막(g0 4, 5)은 손의 자리에서 꺾이게 둘로 나눠요
    for (let c = 0; c < 3; c++) for (const g0 of [0, 2, 4, 5, 6]) this.add(LONG, K0, K0, c === 1 ? 1.5 : .6, IVORY, 0, .017, { g0, e: (c - 1) * .022 });
    for (const [px, py] of [[ROPE.x, ROPE.top], [STONE.x, ROPE.top], [ROPE.x, AX.y]]) { const n = this.n(16, few ? 4 : 6); for (let c = 0; c < n; c++) { const h = c / n * 2 * PI; this.add(FIX, [px + .20 * Math.cos(h), py + .20 * Math.sin(h), ROPE.z], [px + .20 * Math.cos(h + 1.7), py + .20 * Math.sin(h + 1.7), ROPE.z], .6, gold(.6), 1, .016, { low: 3 }); } }
  }
  // 무대 틀: 비틀린 기둥, 묶인 붉은 막, 물결치는 윗틀, 발치의 촛불
  frame() {
    const Z = .35, few = this.q < .3, fat = Math.min(few ? 2.2 : 1.8, Math.sqrt(1 / this.q)), a = (P, Q, b, c, g, w) => this.add(FIX, P, Q, b, c, g, w * fat); for (const s of [-1, 1]) { const n = this.n(46, few ? 11 : 14); for (let i = 0; i < n; i++) { const h = i / n * 2 * PI, tw = 2.2 * s, u = [Math.cos(h), Math.sin(h)], b = [Math.cos(h + tw), Math.sin(h + tw)], m = N3([u[0] + b[0], 0, u[1] + b[1]]), v = Math.max(0, m[0] * -.45 + m[2] * .8) ** 2; a([s * 5.95 + .42 * u[0], 0, Z + .42 * u[1]], [s * 5.95 + .42 * b[0], 7.0, Z + .42 * b[1]], .05 + .75 * v, mixc(GOLD, IVORY, .45), 0, .018); }
      const c = this.n(66, few ? 14 : 20); for (let i = 0; i < c; i++) { const e = (i + .5) / c, li = .5 + .5 * Math.sin(e * 23) * Math.sin(e * 9 + 1); a([s * (5.50 - 1.75 * e), 7.05, Z - .3 + .12 * Math.sin(e * 23)], [s * (5.42 - .12 * e), 3.65 - .3 * e, Z - .1], .07 + .60 * li ** 1.6, RED, 0, .017); if (i % 2) a([s * (5.43 - .11 * e), 3.35, Z - .1], [s * (5.60 - .55 * e), .06, Z - .1 + .1 * Math.sin(e * 23)], .10 + .60 * li ** 1.6, RED, 0, .017); } }
    for (const [y, h, b, m, c] of [[7.15, .42, .50, 58, IVORY], [7.55, .55, .28, 44, GOLD]]) { const n = this.n(m, few ? 12 : 16); for (let i = 0; i < n; i++) { const x = ((i + .5) / n - .5) * 13.0, f = (v) => y + h * Math.cos(v * PI / 6.6) * .5 + .14 * Math.cos(v * PI / 1.65), sl = (f(x + .05) - f(x - .05)) / .1; a([x - .95, f(x) - sl * .95, Z + .2], [x + .95, f(x) + sl * .95, Z + .2], b, c, 2.4, .016); } }
    const n = this.n(22, 6), cn = few ? 7 : 15; for (let i = 0; i < n; i++) { const x = ((i + .5) / n - .5) * 11.2; a([x - 1.2, -.03, Z + .5], [x + 1.2, -.03, Z + .5], .42, CANDLE, 2.4, .016); } for (let i = 0; i < cn; i++) { const x = (i / (cn - 1) - .5) * 10; this.add(FIX, [x, -.05, Z + .62], [x, .52, Z + .62], 2.0, CANDLE, 12, .026); }
  }

  // 객석의 실은 새로 더하지 않아요. 무대 옆으로 밀려나 안 보이는 궁전 그림판의 실이 자리를 얻어요. 굴대와 줄은 그대로 남아 바닥 밑에 있어요
  wear() {
    if (this.skin) return this.skin; const { r } = this, D = [], K = [], mid = (e) => [0, 1, 2].map((c) => (e.P[c] + e.Q[c]) / 2); r.forEach((e, i) => { if (e.type !== WING || e.set || e.low) return; const c = mid(e); D.push(i); K.push([c[0] + e.s * SLOT[e.j].out, c[1], e.j]); e.don = true; });
    const n = D.length, A = hall(n, 0, this.qh), B = hall(n, 1, this.qh), M = pair(K, B.map(mid)), S = D.map((i, m) => { const a = A[M[m]], b = B[M[m]], e = { i, a, b, c: mid(b), lag: b.lag, u: b.u, o: b.o, up: false }; e.sd = Math.sign(e.c[0]) || 1; if (b.u !== null) { const f = foot(b.u); e.l = [a.P, a.Q].map((p) => { const x = p[0] - f[0], z = p[2] - f[1]; return [x * f[2] + z * f[3], p[1], -x * f[3] + z * f[2]]; }); } return e; });
    // 그리는 차례: 무대와 기계, 그다음 멀리 있는 객석부터
    const out = new Set(D), G = new Float32Array(n * 14); S.forEach(({ a, b }, m) => { const A = [...a.P, ...a.Q, a.b], B = [...b.P, ...b.Q, b.b]; for (let c = 0; c < 7; c++) { G[m * 14 + c] = A[c]; G[m * 14 + 7 + c] = B[c] - A[c]; } });
    return this.skin = { S, G, ord: this.line([...r.keys()].filter((i) => !out.has(i)).concat([...S].sort((x, y) => x.c[2] - y.c[2]).map((s) => s.i))) };
  }

  // ---- 한 걸음. s가 바라는 모습(p, ln, h, morph, wind)을 지금 모습(pp, lp, hs, mm, ww)이 따라가요
  arm(s) { this.was = null; const { r } = this, n = r.length; s.o = new Float32Array(n); s.v = new Float32Array(n); s.a = new Float32Array(n); for (let i = 0; i < n; i++) if (r[i].type === WING) s.o[i] = r[i].set ? 1 - s.pp[r[i].j] : s.pp[r[i].j]; const m = this.g.length; s.loud = new Uint8Array(m); s.busy = new Uint8Array(m).fill(1); s.ver = new Uint32Array(m); s.seen = new Float32Array(m * 2); } // loud 떨리는 묶음, busy 자리를 옮기는 묶음, ver 바뀐 횟수, seen 지난번의 p와 pp
  step(s, dt, calm) {
    if (!s.o || s.o.length !== this.r.length) this.arm(s); const { r, k } = this, { o, v, a, p, pp, pv, ln, lp, lv } = s, n = Math.max(1, Math.ceil(dt / .017)), h = dt / n, N = r.length, z = calm ? 2 : 1.3, near = (x, y, f) => { const v = x + (y - x) * (1 - Math.exp(-dt * f)); return Math.abs(y - v) < 1e-5 ? y : v; }; s.t += dt; let mv = 0;
    for (let j = 0; j < 16; j++) { for (let e = 0; e < n; e++) { pv[j] += ((p[j] - pp[j]) * 110 - pv[j] * 21) * h; pp[j] += pv[j] * h; lv[j] += ((ln[j] - lp[j]) * 190 - lv[j] * (calm ? 28 : 9)) * h; lp[j] += lv[j] * h; } if (Math.abs(p[j] - pp[j]) + Math.abs(pv[j]) < 1e-5) { pp[j] = p[j]; pv[j] = 0; } if (Math.abs(ln[j] - lp[j]) + Math.abs(lv[j]) < 1e-5) { lp[j] = ln[j]; lv[j] = 0; } mv = Math.max(mv, Math.abs(pv[j]), Math.abs(lv[j]) * .3); }
    s.calm = calm; for (let j = 0; j < 2; j++) { if (calm) { s.tp[j] = pp[j]; continue; } for (let e = 0; e < n; e++) { s.tv[j] += ((pp[j] - s.tp[j]) * 58 - s.tv[j] * 6) * h; s.tp[j] += s.tv[j] * h; } if (Math.abs(pp[j] - s.tp[j]) + Math.abs(s.tv[j]) < 1e-5) { s.tp[j] = pp[j]; s.tv[j] = 0; } if (s.paper > 0) mv = Math.max(mv, Math.abs(s.tv[j]), Math.abs(pp[j] - s.tp[j])); }
    s.hs = near(s.hs, s.h, 26); s.mm = near(s.mm, s.morph, calm ? 60 : 1.9); s.ww = near(s.ww, s.wind, calm ? 60 : 1.5); if (s.sp > .62) { s.bd = near(s.bd, 1, calm ? 60 : 1.35); mv = Math.max(mv, 1 - s.bd); } s.ropeA = s.ropeA < HUSH ? 0 : s.ropeA * Math.exp(-dt * 1.6); s.lamp = near(s.lamp, 1, 1.4); s.mk = near(s.mk, s.mark < 0 ? 0 : 1, 3); mv = Math.max(mv, Math.abs(s.morph - s.mm), Math.abs(s.wind - s.ww), Math.abs(s.h - s.hs), s.ropeA, (s.lamp - 1) * .2);
    const fade = Math.exp(-dt * 2.3), { g, of } = this, { loud, busy, ver, seen } = s; for (let q = 0; q < g.length; q++) { const j = g[q].j; if (g[q].type === WING && (seen[q * 2] !== p[j] || seen[q * 2 + 1] !== pp[j])) { seen[q * 2] = p[j]; seen[q * 2 + 1] = pp[j]; busy[q] = 1; } if (g[q].type !== WING) busy[q] = 0; if (!loud[q] && !busy[q]) continue; ver[q]++; let top = 0, go = 0; for (const i of g[q].ids) {
      const e = r[i]; a[i] *= fade; if (a[i] > top) top = a[i]; if (e.type !== WING) continue; if (e.veil || e.low) { o[i] = e.set ? 1 - pp[j] : pp[j]; continue; } const u = e.set ? 1 - p[j] : p[j], kk = k[i]; let x = o[i], y = v[i]; if (x === u && y === 0) continue; go = 1; for (let c = 0; c < n; c++) { y += ((u - x) * kk * kk - y * z * kk) * h; x += y * h; } if (Math.abs(u - x) + Math.abs(y) < 1e-4) { x = u; y = 0; } o[i] = x; v[i] = y; if (!calm) { const q = Math.min(.05, Math.abs(y) * .012); if (a[i] < q) a[i] += (q - a[i]) * .3; if (a[i] > top) top = a[i]; } }
      busy[q] = go; loud[q] = top >= HUSH ? 1 : 0; if (!loud[q]) for (const i of g[q].ids) a[i] = 0; }
    s.rest = mv; return mv;
  }
  // 무대 밑의 줄을 떨게 해요. j가 있으면 그 자리의 줄만
  buzz(s, amp, j = -1) { if (!s.a || s.a.length !== this.r.length) this.arm(s); this.r.forEach((e, i) => { if (e.type === HANG && (j < 0 || e.j === j)) { s.a[i] = amp; s.loud[this.of[i]] = 1; } }); }
  // 지금 무대를 이어서 적어요(O, E). 서 있는 묶음은 지난 장의 것을 그냥 두고, 하나라도 다시 적었으면 true
  flow(s) { if (!s.o || s.o.length !== this.r.length) this.arm(s); const how = this.was === s ? 2 : 1; this.was = s; return this.weave(s, this.O, this.E, how); }
  // ---- 실마다 자리를 적어요. O 실 하나에 열둘, B 실 하나에 둘(떨림, 굵기). 쓰지 않는 실은 빛 없이 긴 줄에 겹쳐 둬요
  // how 0 모두 적어요, 1 모두 적고 기대던 값을 외워요, 2 값이 달라진 묶음만
  weave(s, O, B, how = 0) {
    if (!s.o || s.o.length !== this.r.length) this.arm(s); const { r } = this, { o, a, pp, lp } = s, on = s.sp > 0, skin = on ? this.wear() : null, ix = on ? skin.ord : this.id, full = s.sp >= .17, un = s.under, t = s.t, mm = s.mm, ww = s.ww, ho = s.house, N = r.length, { g, key } = this, all = how < 2 || this.ix !== ix || (on && !full); let sum = 0, tied = 0; for (let j = 0; j < 16; j++) { sum += pp[j] / 16; tied += cl(lp[j]) / 16; } const tn = sum * 7.5, sy = mix(STONE.lo, STONE.hi, s.hs);
    if (how) this.ix = ix; let hit = all; const same = (q, ...v) => { if (!how) return false; let z = !all; for (let c = 0, o = q * KEYS; c < v.length; c++, o++) if (key[o] !== v[c]) { key[o] = v[c]; z = false; } if (!z) hit = true; return z; };
    if (all) { if (N < this.N) for (let i = N, k = this.N - 1; i < this.N; i++, k--) this.bare(O, B, k); if (this.odd !== ix) { this.odd = ix; this.free = [...Array(this.N).keys()]; const used = new Uint8Array(this.N); for (const k of ix) used[k] = 1; this.free = this.free.filter((k) => !used[k]); } for (const k of this.free) this.bare(O, B, k); }
    const put = (i, px, py, pz, qx, qy, qz, b, c0, c1, c2, g, amp, w) => { const k = ix[i], e = k * F, x = (qx - px) / 2, y = (qy - py) / 2, z = (qz - pz) / 2, h = Math.sqrt(x * x + y * y + z * z) || 1e-4; O[e] = px + x; O[e + 1] = py + y; O[e + 2] = pz + z; O[e + 3] = h; O[e + 4] = x / h; O[e + 5] = y / h; O[e + 6] = z / h; O[e + 7] = b; O[e + 8] = c0; O[e + 9] = c1; O[e + 10] = c2; O[e + 11] = g; B[k * 2] = amp; B[k * 2 + 1] = w; };
    for (let q = 0; q < g.length; q++) {
      const { type, j, set, ids } = g[q], ver = s.ver[q], ours = set && j < 2, H = s.cord; // 빛이 없는 묶음(un, ho가 0)은 흔들려도 다시 적지 않아요
      if (type === WING ? same(q, ver, s.off, set && j === s.mark ? s.mk : -1, s.dark, un, full ? 1 : 0, set ? ww : 0, set && ww > (ours ? 0 : .001) ? t : 0, ours ? s.paper : 0, ours ? s.tp[j] : 0, ours ? pp[j] : 0, ours ? s.sink : 0)
        : type === SEA || type === MORPH ? same(q, mm, type === MORPH ? ww : 0, mm > 0 ? t : 0) : type === HANG ? same(q, ver, un, un && pp[j], un && lp[j], un && lp[j] < 1 ? t : 0) : type === AXLE ? same(q, un, un && tn, un && tied)
        : type === WEIGHT ? same(q, ho, ho && s.hs, ho && t) : type === LONG ? same(q, s.lamp, ho, un, s.ropeA, s.hs, H ? H[0] : 0, H ? H[1] : 0, H ? H[2] : 0) : same(q, un, ho)) continue;
      for (const i of ids) {
        const e = r[i]; if (full && e.don) continue; const { P, Q, c } = e; let b = e.b; switch (e.type) {
          case WING: { const S = SLOT[e.j], x = e.s * S.out * o[i], d = cl(o[i]); let li = e.veil ? s.dark * (1 - sm(.5, .95, d)) : mix(1, e.set && e.j === s.mark ? mix(s.off, 1.1, s.mk) : s.off, ez(d * 1.25)); b *= e.low ? un * mix(1, .7, d) : li; if (e.ship || (e.veil && e.set && e.j < 2)) { const pa = s.paper; if (e.pin && pa > .5) { board(s, e.j, e.pin[0], e.pin[1], knot); put(i, knot[0], knot[1], knot[2], knot[0] + e.lean, 8.3 - 7.5 * s.sink, knot[2] - .15, (.30 + .45 * li) * (2 * pa - 1) * s.dark, 1, .86, .62, -1.3, a[i], .015); break; } if (pa > 0) { b *= 1 - pa; li *= 1 - pa; } } if (e.P2 && ww > .001) { const w = cl(ww * 1.5 - .5 * ((i * .618) % 1)), q = w * w * (3 - 2 * w), sway = Math.sin(t * .9 + e.j * 1.3 + i * .02) * .05 * q; put(i, mix(P[0], e.P2[0], q) + x, mix(P[1], e.P2[1], q), mix(P[2], e.P2[2], q), mix(Q[0], e.Q2[0], q) + x + sway, mix(Q[1], e.Q2[1], q), mix(Q[2], e.Q2[2], q) + sway, mix(b, e.b2 * li, q), mix(c[0], e.c2[0], q), mix(c[1], e.c2[1], q), mix(c[2], e.c2[2], q), e.g, a[i], e.w); } else put(i, P[0] + x, P[1], P[2], Q[0] + x, Q[1], Q[2], b, c[0], c[1], c[2], e.g, a[i], e.w); break; }
          case SEA: case MORPH: { const m = cl(mm * 1.7 - .7 * e.d), q = m * m * (3 - 2 * m), sea = e.type === SEA, u = !sea && ww > .001 ? cl(ww * 1.4 - .4 * e.d) : 0, w = sea ? Math.sin(t * .9 + e.ph) * e.amp * q : Math.sin(t * .7) * .03 * q, w2 = sea ? Math.sin(t * .9 + e.ph + 1.1) * e.amp * q : w, f = (A, B, C, n) => A[n] + ((u ? mix(B[n], C[n], u) : B[n]) - A[n]) * q; put(i, f(P, e.P1, e.P2, 0), f(P, e.P1, e.P2, 1) + w, f(P, e.P1, e.P2, 2), f(Q, e.Q1, e.Q2, 0), f(Q, e.Q1, e.Q2, 1) + w2, f(Q, e.Q1, e.Q2, 2), mix(b, u ? mix(e.b1, e.b2, u) : e.b1 * (sea ? .72 + .28 * Math.sin(t * 1.3 + e.ph * 2.1) : 1), q), mix(c[0], e.c1[0], q), mix(c[1], e.c1[1], q), mix(c[2], e.c1[2], q), q < .5 ? e.g : e.g1, a[i], e.w); break; }
          case HANG: { const S = SLOT[e.j], u = e.set ? 1 - pp[e.j] : pp[e.j], x = S.x + e.s * S.out * u, l = lp[e.j], tx = e.s * AX.r * .55, ty = AX.y + (e.set ? 1 : -1) * AX.r * .84, sw = Math.sin(t * 1.1 + e.j + e.set) * .06 * (1 - cl(l)), y1 = -2.40 - .50 * ((e.j * .37 + e.set * .5) % 1); put(i, x, -1.05, e.z, mix(x + sw + e.e * .05, tx, l), mix(y1, ty, l), e.z, b * un * mix(3.2, 1.25, cl(l)), c[0], c[1], c[2], 0, a[i], e.w); break; }
          case AXLE: { const h = e.h0 + tn, R = AX.r * (e.ring ? 1.5 : 1), h2 = h + (e.ring ? .9 : e.tw), li = e.ring ? 1 : .35 + .9 * Math.max(0, Math.cos(h + e.tw / 2) * L[0] + Math.sin(h + e.tw / 2) * L[1] + .3); put(i, Math.cos(h) * R, AX.y + Math.sin(h) * R, P[2], Math.cos(h2) * R, AX.y + Math.sin(h2) * R, Q[2], b * li * un * mix(.42, 1, tied), c[0], c[1], c[2], e.g, a[i], e.w); break; }
          case WEIGHT: { const h = Math.sin(t * .5) * .25 + s.hs * 1.2, co = Math.cos(h), si = Math.sin(h), D = e.d, f = D[2] * co - D[0] * si; put(i, STONE.x + P[0] * co + P[2] * si, sy + P[1], ROPE.z - P[0] * si + P[2] * co, STONE.x + Q[0] * co + Q[2] * si, sy + Q[1], ROPE.z - Q[0] * si + Q[2] * co, ho * (f > -.15 ? .05 + .95 * Math.max(0, (D[0] * co + D[2] * si) * L[0] + D[1] * L[1] + f * L[2]) ** 1.5 : .02), c[0], c[1], c[2], e.g, a[i], e.w); break; }
          case LONG: { const O1 = e.e, z = ROPE.z + O1, H = s.cord, g = e.g0, hx = H ? H[0] : ROPE.x, hy = H ? H[1] : ROPE.y, hz = H ? H[2] : ROPE.z, v = b * s.lamp * ho, A = s.ropeA * (g === 4 || g === 5 ? .7 : .5);
            if (g === 0) put(i, STONE.x + O1, sy + .62, z, STONE.x + O1, ROPE.top + .1, z, v * ho, c[0], c[1], c[2], 0, A, e.w); else if (g === 2) put(i, STONE.x, ROPE.top + .2 + O1, z, ROPE.x, ROPE.top + .2 + O1, z, v * ho, c[0], c[1], c[2], 0, A, e.w); else if (g === 4) put(i, ROPE.x + O1, ROPE.top, z, hx + O1, hy, hz + O1, v, c[0], c[1], c[2], 0, A, e.w); else if (g === 5) put(i, hx + O1, hy, hz + O1, ROPE.x + O1, AX.y, z, v, c[0], c[1], c[2], 0, A, e.w); else put(i, ROPE.x, AX.y - .2 + O1, z, 0, AX.y - AX.r + O1, z, v * un, c[0], c[1], c[2], 0, A, e.w); break; }
          default: { const v = e.low === 2 ? un : e.low === 3 ? ho : 1; put(i, P[0], P[1], P[2], Q[0], Q[1], Q[2], b * v, c[0], c[1], c[2], e.g, a[i], e.w); }
        }
      }
    }
    if (on && !same(g.length, s.sp, s.bd, s.loud.some((v) => v) ? t : 0)) this.cover(s, O, B, ix, skin, put); return hit;
  }
  // 종이 그림판을 끼울 자리: 이 차례 앞의 실은 종이 뒤에, 나머지는 종이 앞에 와요. 그 앞에 섞여 있는 긴 줄(GAP마다)은 종이 앞에 다시 놓아야 해요
  split(s) { return (s.sp > 0 ? this.wear().ord : this.id)[this.fore]; }
  bare(O, B, k) { const e = k * F; O[e] = ROPE.x; O[e + 1] = 3; O[e + 2] = ROPE.z; O[e + 3] = 5.7; O[e + 4] = 0; O[e + 5] = 1; O[e + 6] = 0; O[e + 7] = 0; O[e + 8] = IVORY[0]; O[e + 9] = IVORY[1]; O[e + 10] = IVORY[2]; O[e + 11] = 0; B[k * 2] = 0; B[k * 2 + 1] = .017; }
  // sp 0~.17: 어둠 속의 실이 무대 옆으로 모여요. 그다음 앞자락이 말굽을 따라 걸으며, 실이 저마다 제자리에 남아요. 바닥은 그동안 무대 발치에서 앞으로 미끄러져 나와요
  cover(s, O, B, ord, { S, G }, put) {
    const { a, bd, sp } = s, half = U0 - U1, m = ez(sp / .17), fly = .05 * Math.sin(PI * m), fl = ez((sp - .02) / .46);
    for (let n = 0; n < S.length; n++) {
      const d = S[n], g = n * 14, k = ord[d.i]; let w = cl((sp - .14) / .62 - d.lag * .62), z = 1; w *= 2 - w; let x0 = G[g] + G[g + 7] * bd, x1 = G[g + 1] + G[g + 8] * bd, x2 = G[g + 2] + G[g + 9] * bd, y0 = G[g + 3] + G[g + 10] * bd, y1 = G[g + 4] + G[g + 11] * bd, y2 = G[g + 5] + G[g + 12] * bd;
      if (d.o === 'floor') { x2 = y2 = mix(1.0, x2, fl); z = mix(.35, 1, fl); }
      else if (w < 1) { if (d.u === null) { const c = d.o, e = w * w * (3 - 2 * w); z = w; x0 = mix(c[0], x0, e); x1 = mix(c[1], x1, e); x2 = mix(c[2], x2, e); y0 = mix(c[0], y0, e); y1 = mix(c[1], y1, e); y2 = mix(c[2], y2, e); }
        else { const au = Math.abs(d.u), left = Math.max(0, U0 - au - w * half); if (left > 0) { z = 1 - cl(left / .10); const f = foot(d.sd * (au + left)), [p, q] = d.l; x0 = f[0] + f[2] * p[0] - f[3] * p[2]; x1 = p[1]; x2 = f[1] + f[3] * p[0] + f[2] * p[2]; y0 = f[0] + f[2] * q[0] - f[3] * q[2]; y1 = q[1]; y2 = f[1] + f[3] * q[0] + f[2] * q[2]; } } }
      const C = d.b, c = C.c, b1 = (G[g + 6] + G[g + 13] * bd) * (z < 1 ? mix(.05, 1, z * z) : 1), sway = (1 - z) * .02; if (z >= 1 !== d.up) { d.up = z >= 1; if (d.up && sp < .99) { a[d.i] = .035; s.loud[this.of[d.i]] = 1; } }
      if (m >= 1) { put(d.i, x0, x1, x2, y0, y1, y2, b1, c[0], c[1], c[2], C.g, a[d.i] + sway, C.w); continue; }
      const o = k * F, h = O[o + 3]; let p0 = O[o] - O[o + 4] * h, p1 = O[o + 1] - O[o + 5] * h, p2 = O[o + 2] - O[o + 6] * h, q0 = O[o] + O[o + 4] * h, q1 = O[o + 1] + O[o + 5] * h, q2 = O[o + 2] + O[o + 6] * h; if ((y0 - x0) * O[o + 4] + (y1 - x1) * O[o + 5] + (y2 - x2) * O[o + 6] < 0) { let t = p0; p0 = q0; q0 = t; t = p1; p1 = q1; q1 = t; t = p2; p2 = q2; q2 = t; }
      put(d.i, mix(p0, x0, m), mix(p1, x1, m), mix(p2, x2, m), mix(q0, y0, m), mix(q1, y1, m), mix(q2, y2, m), mix(O[o + 7], b1, m) + fly, mix(O[o + 8], c[0], m), mix(O[o + 9], c[1], m), mix(O[o + 10], c[2], m), m < .5 ? 0 : C.g, sway, mix(B[k * 2 + 1], C.w, m)); }
  }
}
