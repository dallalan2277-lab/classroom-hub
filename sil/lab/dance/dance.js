// 춤 〈사슬〉(푀이예, 1706년 책 178쪽)의 걸음 자리와 멜로디. 숫자는 .project/facts/dance.md 3-2절에서 옮겼어요.
// 쪽 너비를 100으로 본 자리이고, 별표는 마디가 끝나는 곳이에요. 위쪽이 방의 윗자리예요.
const MAN = `29.1,27.2 33.3,23.9 38.9,23.2 45.6,23.9 49,25.8 54,27.7* 66.7,33.3 74.6,37.4* 82.2,44.4 85,51.1 86,56.9*
85.8,62.2 82.8,67.2 73.3,71.1 67,72.1* 54.4,75.9 49,77.2* 41.1,79.4 33,82* 22.2,87.2 18.3,91.1 17,94.4*
17.2,100.6 22.2,105 30,107.2 35,107.9* 45.6,111.1 51.1,112.8 57,114.6* 74.2,120* 82.2,125.6 85,131.1 86,136.3*
85.6,140 82.8,143.3 77.8,144.4 66,144.6* 52,144.2* 31,143.9* 23.9,144.1 20.6,147.2 19.4,152.2 20,156.9*
22.2,160 26.7,161.1 30,159.4 31.4,154.4 31.6,147.6*`;
const WOMAN = `72,27.2 68.9,23.9 64.4,22.8 56.7,23.6 49,25.8 43.4,28.1* 29,35.9* 20.6,42.2 17.8,46.1 17.1,50.1*
16.4,55.6 18.9,62.2 25.6,66.7 33.4,69.6* 54.4,75.9 58.4,77.2* 75.1,82.9* 82.8,88.9 85.8,94.4 85.6,101.2*
82.8,105 76.7,107.2 67,108.9* 51.1,112.8 48.3,113.2* 31.6,117.4* 22.2,121.7 18.9,124.4 18.1,126.8*
17.8,131.1 20.6,134.8 26.7,135.9 36.6,136.3* 50.7,136.8* 69.7,137.4* 76.7,138.9 81.7,143.3 83.7,148.9 84,154.2*
82.8,159.4 77.8,161.1 73.9,159.7 72.2,155 72,147.9*`;
export const BARS = 16, SUB = 24; // 한 쌍이 걷는 마디 수, 마디마다 나누는 수
// 점을 잇는 매끈한 길을 마디마다 같은 빠르기로 걸어요. 마디가 끝나는 곳에서는 책의 자리와 꼭 맞아요
function walk(src) {
  const p = src.trim().split(/\s+/).map((s) => ({ m: s.endsWith('*'), v: s.replace('*', '').split(',').map(Number) })), G = (i) => p[Math.max(0, Math.min(p.length - 1, i))].v, D = [], M = [0]; let l = 0, q = G(0); D.push([0, ...q]);
  for (let i = 0; i < p.length - 1; i++) { const [a, b, c, d] = [G(i - 1), G(i), G(i + 1), G(i + 2)]; for (let k = 1; k <= 16; k++) { const t = k / 16, e = [0, 1].map((n) => .5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t)); l += Math.hypot(e[0] - q[0], e[1] - q[1]); q = e; D.push([l, ...e]); } if (p[i + 1].m) M.push(l); }
  if (M.length !== BARS + 1) throw new Error('마디 수 ' + (M.length - 1));
  const at = (s) => { let lo = 0, hi = D.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (D[m][0] <= s) lo = m; else hi = m; } const A = D[lo], B = D[hi], t = Math.max(0, Math.min(1, (s - A[0]) / (B[0] - A[0] || 1))); return [A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]; };
  const sl = (i) => i <= 0 || i >= BARS ? .001 : 2 / (1 / (M[i] - M[i - 1]) + 1 / (M[i + 1] - M[i])), o = []; // 마디 사이에서 빠르기가 툭 끊기지 않게
  for (let i = 0; i <= BARS * SUB; i++) { const n = Math.min(BARS - 1, Math.floor(i / SUB)), t = i / SUB - n, h = M[n + 1] - M[n], a = Math.min(sl(n), h * 2.9) || h, b = Math.min(sl(n + 1), h * 2.9), t2 = t * t, t3 = t2 * t; o.push(at((2 * t3 - 3 * t2 + 1) * M[n] + (t3 - 2 * t2 + t) * a + (-2 * t3 + 3 * t2) * M[n + 1] + (t3 - t2) * b)); }
  return o;
}
const PATH = [walk(MAN), walk(WOMAN)];
export const step = (who, t) => { const P = PATH[who], x = Math.max(0, Math.min(BARS, t)) * SUB, i = Math.min(P.length - 2, Math.floor(x)), f = x - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; };
// 기다리는 자리 넷과, 다 내려온 쌍이 서는 자리
const SPOT = [[[29.1, 27.2], [29.6, 58], [29.8, 93.5], [29.4, 129.2], [31.6, 147.6]], [[72, 27.2], [72.6, 58.8], [72.5, 94.4], [72.4, 130], [72, 147.9]]];
const ez = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
// 쌍 c의 사람 who가 T마디에 서 있는 자리. dep: 쌍마다 출발한 마디(아직이면 Infinity). 앞 쌍이 등 뒤로 지나가면 한 칸 위로 올라가요
export function stand(c, who, T, dep) {
  const d = dep[c]; if (T >= d && T <= d + BARS) return step(who, T - d);
  let k = T < d ? c : 4; const S = SPOT[who], go = (at) => ez((T - at) / 1.3), g = (a) => { const i = Math.min(4, Math.floor(a)), f = a - i, A = S[i], B = S[Math.min(4, i + 1)]; return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]; };
  if (T < d) { for (let j = 0; j < c; j++) if (dep[j] < Infinity) k -= go(dep[j] + (c - j) * 4 - 1.1); } else { let n = 0; for (let j = c + 1; j < dep.length; j++) if (dep[j] < Infinity) { const u = go(dep[j] + (4 - (j - c)) * 4 - 1.1); n += u; } k = n <= 0 ? 4 : n < 1 ? 4 - 2 * n : 3 - n; }
  return g(Math.max(0, k));
}
// 쌍 c가 맨 윗자리에 닿는 때
export const ready = (c, dep) => c === 0 ? 0 : dep[c - 1] + 4.2;
// 네 마디 멜로디(4분음표로 센 길이). 반 마디 먼저 시작해서 스물네 박 만에 돌아와요
const TUNE = [[76, 1.5], [74, .5], [76, 1], [72, 1.5], [74, .5], [76, 1], [74, 2], [72, 1], [71, 1.5], [69, .5], [67, 1], [72, 2], [72, 1], [72, 2], [74, 1], [76, 3], [74, 3]];
const BASS = [45, 48, 47, 52, 48, 53, 45, 50]; // 받치는 소리는 이 시안을 위해 붙였어요(책에는 멜로디만 있어요)
export const LOOP = 24; export const NOTES = []; { let b = 0; for (const [m, d] of TUNE) { NOTES.push({ b, m, d: d * .92, v: b % 3 ? .46 : .58, id: 'hf' }); b += d; } BASS.forEach((m, i) => { NOTES.push({ b: i * 3, m, d: 2.8, v: .50, id: 'hf', low: 1 }); if (i % 2 === 0 || i === 7) NOTES.push({ b: i * 3, m: m + 12, d: 1.6, v: .20, id: 'hf', low: 1 }); }); NOTES.sort((a, b2) => a.b - b2.b); }
// a박부터 z박 앞까지 시작하는 음
export function notes(a, z) { const out = []; for (let n = Math.floor(a / LOOP); n * LOOP < z; n++) for (const e of NOTES) { const b = n * LOOP + e.b; if (b >= a && b < z) out.push({ ...e, b }); } return out; }
export const MARKS = [MAN, WOMAN].map((s) => s.trim().split(/\s+/).filter((x) => x.endsWith('*')).map((x) => x.replace('*', '').split(',').map(Number)));
