// 음악 계산만 하는 파일(화면·소리와 무관). 여기 있는 것은 모두 node로 시험한다: node test/music.check.mjs
//
// 핵심 생각 — 결(strand)
//  음높이는 '음계의 칸' 번호로 센다. 0 = 도(가온), 1 = 레 … 7 = 높은 도, -1 = 낮은 시.
//  화음은 이름표가 아니라 세 줄의 자리다. 줄은 옥타브마다 되풀이되어 화면 전체를 채운다(줄 번호 j, j+3은 한 옥타브 위).
//  화음 상태는 정수 h 하나다. h가 1 늘 때마다 세 줄 가운데 꼭 한 줄이 한 칸 올라간다.
//     h :  -3    -2   -1   0   1    2    3   4 …
//        vii°    V   iii   I   vi   IV   ii  vii° …          (3도씩 이어진 화음 사슬)
//  그래서 집(I)을 평지로 놓으면 버금딸림 쪽(vi·IV·ii)은 결이 올라가고, 딸림 쪽(iii·V)은 내려간다.
//  멜로디은 음 이름이 아니라 '결 자리'(phi: 몇 번째 줄과 줄 사이 어디쯤)로 적어 둔다. 결이 움직이면 그 위에 그은 멜로디도 함께 움직인다.
//
// 곡(song)
//  { v, title, tonic(-5…6), mode(0 장 · 1 단), beats(3|4), tempo, bars, pull(0…1 끌림),
//    h: 마디마다 [칸] 또는 [앞 칸, 뒤 칸],   칸 = { h, b?: 베이스 음이름(0…6), d?: 한 줄만 당긴 값[3], late?: 줄마다 늦게(+)·일찍(-) 오는 틱[3] }
//    motifs: { id: { n: 길이(틱), y: 틱마다 결 자리, cut: 다시 소리 내는 틱들, r: 리듬 번호, dot: 두드려 만든 것, abs: y가 칸 번호(결이 움직여도 제자리) } },
//    parts: [ { m: 조각 id, v: 0|1 성부, t: 시작 틱, dy: 칸 단위로 올림, flip, rev } ],
//    dyn: 박마다 셈여림 0…1, feel: 0 길게 · 1 박마다 · 2 물결 · 3 춤, drum: 0 없음 · 1 가볍게 · 2 비트 · 3 엇박 비트, band: 악기 묶음 번호 }

export const mod = (a, n) => ((a % n) + n) % n;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const SCALE = [[0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]];     // 장음계 · 자연 단음계
const CHAIN = [0, 5, 3, 1, 6, 4, 2];                                  // h = 0…6 의 밑음(도=0)
export const TICKS = 4;                                               // 한 박을 넷으로 나눈다(16분음표)
export const GRID = 16;                                               // 손이 그은 높이를 적는 눈금(줄과 줄 사이의 1/16)
export const LO = -6, HI = 13;                                        // 멜로디이 쓸 수 있는 칸(낮은 레 … 높은 시)
export const H_MIN = -9, H_MAX = 9;

/* ---------- 결 ---------- */
export const rootOf = h => CHAIN[mod(h, 7)];
export const strand = (h, j) => Math.floor((h + 7 * j) / 3);          // 모든 h·j에서 3화음과 맞는지는 시험 파일이 확인한다
const base = c => [0, 1, 2].map(i => strand(c.h, i) + (c.d ? c.d[i] : 0));
export const at3 = (p, j) => p[mod(j, 3)] + 7 * Math.floor(j / 3);    // p = 줄 0·1·2의 자리
export const strandAt = (c, j) => at3(base(c), j);

// 높이 y(칸, 실수) ↔ 결 자리 phi(줄 번호, 실수)
export function phiIn(p, y) {
  let j = Math.floor(((y - 2) * 3) / 7);
  while (at3(p, j) > y) j--;
  while (at3(p, j + 1) <= y) j++;
  const a = at3(p, j), b = at3(p, j + 1);
  return j + (b > a ? (y - a) / (b - a) : 0);
}
export function yIn(p, phi) {
  const j = Math.floor(phi), a = at3(p, j), b = at3(p, j + 1);
  return a + (phi - j) * (b - a);
}
export const phiOf = (c, y) => phiIn(base(c), y);
export const yOf = (c, phi) => yIn(base(c), phi);

/* ---------- 당기기 ---------- */
// 한 줄(j)을 target 칸으로 당길 때: 그 줄이 거기 오는 가장 가까운 화음. 나머지 줄은 사슬을 따라 가장 조금 움직인다.
export function pull(c, j, target) {
  const from = c.h, now = strand(from, j);
  if (target === now) return { h: from };
  const dir = target > now ? 1 : -1;
  for (let h = from + dir; h >= H_MIN && h <= H_MAX; h += dir) {
    const s = strand(h, j);
    if ((s - target) * dir > 0) break;
    if (s !== target) continue;
    const n = h + dir;                                       // 감3화음(vii°)은 같은 자리에 다른 화음이 있으면 그쪽으로
    if (rootOf(h) === 6 && n >= H_MIN && n <= H_MAX && strand(n, j) === target) return { h: n };
    return { h };
  }
  return null;                                               // 더 당길 수 없음
}
// 한 줄만 당기기: 나머지 줄과 베이스는 그대로(sus4, sus2, 6, 7 …). 이웃 줄을 넘지 못한다.
export function pullOne(c, j, target) {
  const i = mod(j, 3), d = (c.d || [0, 0, 0]).slice(), v = target - strand(c.h, j);
  if (Math.abs(v) > 1 || target <= strandAt(c, j - 1) || target >= strandAt(c, j + 1)) return null;
  d[i] = v;
  const n = { h: c.h }; if (c.b != null) n.b = c.b;
  if (d.some(x => x)) n.d = d;
  return tidy(n);
}
// 한 줄씩 당겨 만든 모양이 사실은 다른 3화음의 자리바꿈이면 그 이름으로 고친다: 라·도·미에서 미만 파로 → '6도 화음+6'이 아니라 파·라·도(버금딸림화음), 베이스는 라 그대로
export function tidy(c) {
  if (!c.d) return c; const p = base(c), low = bassPc(c);
  for (let h = Math.max(H_MIN, c.h - 4); h <= Math.min(H_MAX, c.h + 4); h++) if (p.every((x, i) => x === strand(h, i))) { if (!p.some(x => mod(x, 7) === low)) return c; const n = { h }; if (low !== rootOf(h)) n.b = low; if (c.late) n.late = c.late; return n; }
  return c;
}

/* ---------- 소리 높이 · 이름 ---------- */
// 단조의 딸림화음에서는 7음(시)을 반음 올린다(화성 단음계)
export const raised = (pc, c, mode) => (mode === 1 && pc === 6 && rootOf(c.h) === 4 ? 1 : 0);
export function midi(step, c, song) {
  const pc = mod(step, 7);
  return 60 + (song.tonic || 0) + 12 * Math.floor(step / 7) + SCALE[song.mode][pc] + raised(pc, c, song.mode);
}
export const bassPc = c => (c.b == null ? rootOf(c.h) : c.b);
export const bassStep = c => { const p = bassPc(c); return p > 4 ? p - 21 : p - 14; };   // 낮은 라·시 … 솔
export const SOL = ['도', '레', '미', '파', '솔', '라', '시'];
// 계이름: 장조는 으뜸음이 도, 단조는 으뜸음이 라(교과서와 같게). 단조 딸림화음의 올린 7음은 솔♯
export const solName = (step, c, mode) => { const pc = mod(step, 7); return SOL[mod(pc + (mode === 1 ? 5 : 0), 7)] + (raised(pc, c, mode) ? '♯' : ''); };
// 어느 때의 결 z = G.at(t) 위에서 칸 → 실제 소리·이름(그 음이 줄에 앉으면 그 줄이 온 화음을 따른다)
const from = (step, z) => { const i = z.pcs.indexOf(mod(step, 7)); return i < 0 ? z.c : z.src[i]; };
export const midiAt = (step, z, song) => midi(step, from(step, z), song);
export const solAt = (step, z, mode) => solName(step, from(step, z), mode);
const RN = [['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], ['i', 'ii°', '♭III', 'iv', 'V', '♭VI', '♭VII']];
const KN = ['으뜸화음', '2도 화음', '3도 화음', '버금딸림화음', '딸림화음', '6도 화음', '7도 화음'];
export function chordName(c, mode = 0) {
  const r = rootOf(c.h), d = c.d || [0, 0, 0], parts = [];
  for (let i = 0; i < 3; i++) if (d[i]) {
    // 어느 구성음이 움직였는지로 이름을 붙인다: 3음 ↑ sus4 ↓ sus2, 5음 ↑ 6 ↓ add4, 밑음 ↓ 7(밑음은 베이스가 지킴) ↑ add9. 반음 수가 보통과 다르면 ♯·♭을 붙인다
    const deg = mod(strand(c.h, i) - r, 7), S = { tonic: 0, mode }, q = midi(r + mod(deg + d[i], 7), c, S) - midi(r, c, S);
    parts.push(deg === 2 ? (d[i] > 0 ? (q === 6 ? 'sus♯4' : 'sus4') : q === 1 ? 'sus♭2' : 'sus2') : deg === 4 ? (d[i] > 0 ? '6' : q === 6 ? 'add♯4' : 'add4') : d[i] < 0 ? '7' : q === 1 ? 'add♭9' : 'add9');
  }
  const inv = c.b != null && c.b !== r;
  return { rn: RN[mode][r] + (parts.length ? ' ' + parts.join(' ') : ''), ko: KN[r], root: r, extra: parts.join(' '), inv: inv ? solName(c.b, c, mode) : '' };
}
export const chordTones = c => base(c).map(x => mod(x, 7));
// 기능 쪽: 0 집(으뜸) · 1 버금딸림 쪽(vi·IV·ii) · 2 딸림 쪽(iii·V·vii°)
export const side = h => { const m = mod(h, 7); return m === 0 ? 0 : m <= 3 ? 1 : 2; };

/* ---------- 시간 ---------- */
export const barTicks = s => s.beats * TICKS;
export const total = s => s.bars * barTicks(s);
export const splitAt = s => (s.beats === 3 ? 2 : s.beats / 2) * TICKS;
// 화음 칸을 시간 순서로 편 것 [{ t0, t1, c, bar, half }]
export function spans(s) {
  const bt = barTicks(s), sp = splitAt(s), out = [];
  for (let b = 0; b < s.bars; b++) {
    const k = s.h[b], t = b * bt;
    if (k.length === 1) out.push({ t0: t, t1: t + bt, c: k[0], bar: b, half: 0 });
    else { out.push({ t0: t, t1: t + sp, c: k[0], bar: b, half: 0 }); out.push({ t0: t + sp, t1: t + bt, c: k[1], bar: b, half: 1 }); }
  }
  return out;
}
// 어느 때(t)의 결: 그 칸의 화음 c와 세 줄의 실제 자리 p(늦게 오거나 일찍 오는 줄까지 넣어서)
export class Ground {
  constructor(s) { this.s = s; this.sp = spans(s); this.b = this.sp.map(x => base(x.c)); this.memo = new Map(); this.end = total(s); }
  idx(t) { let a = 0, b = this.sp.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (this.sp[m].t0 <= t) a = m; else b = m - 1; } return a; }
  at(t) {
    t = clamp(Math.floor(t), 0, this.end - 1);
    let r = this.memo.get(t); if (r) return r;
    const k = this.idx(t), S = this.sp[k], N = this.sp[k + 1], p = this.b[k].slice(), src = [S.c, S.c, S.c]; let held = 0;   // src: 줄마다 어느 화음에서 온 소리인지(단조에서 늦게 남은 V의 시는 끝까지 반음 올린 시)
    for (let i = 0; i < 3; i++) {
      const l = S.c.late ? S.c.late[i] : 0, nl = N && N.c.late ? N.c.late[i] : 0;
      if (k && l > 0 && t < S.t0 + l) { p[i] = this.b[k - 1][i]; src[i] = this.sp[k - 1].c; if (p[i] !== this.b[k][i]) held |= 1 << i; }
      else if (N && nl < 0 && t >= N.t0 + nl) { p[i] = this.b[k + 1][i]; src[i] = N.c; if (p[i] !== this.b[k][i]) held |= 1 << i; }
    }
    r = { c: S.c, k, p, src, held, pcs: p.map(x => mod(x, 7)) }; this.memo.set(t, r); return r;
  }
}
// 늦거나 이른 줄이 이웃 줄과 겹치지 않는지(겹치면 그 값을 쓸 수 없다)
export function lateOk(prev, next) {
  const a = base(prev), b = base(next), l = next.late; if (!l) return true;
  for (const dir of [1, -1]) {
    const p = b.map((x, i) => (dir > 0 ? (l[i] > 0 ? a[i] : x) : (l[i] < 0 ? b[i] : a[i])));
    if (!(p[0] < p[1] && p[1] < p[2] && p[2] < p[0] + 7)) return false;
  }
  return true;
}
// 줄 i가 앞 화음(a)의 소리를 붙들고 늦게 올 때 새 화음(b)과 부딪치는지: 'sus' 부딪쳤다가 한 칸 내려와 풀림(걸림음) · 'up' 부딪쳤다가 올라가며 풀림 · 'clash' 부딪치기만 함 · '' 부딪치지 않음
export function hangs(a, b, i, mode, l = b.late || [0, 0, 0]) {
  const P = base(a), N = base(b), S = { tonic: 0, mode }, m = midi(P[i], a, S); if (P[i] === N[i]) return '';
  const bad = (x, low) => { const d = mod(m - x, 12); return d === 1 || d === 2 || d === 6 || d === 10 || d === 11 || (low && d === 5); };
  let hit = bad(midi(bassPc(b), b, S), true); for (const k of [0, 1, 2]) if (k !== i) hit = hit || bad(l[k] >= l[i] && l[k] > 0 ? midi(P[k], a, S) : midi(N[k], b, S));
  return !hit ? '' : N[i] === P[i] - 1 ? 'sus' : N[i] === P[i] + 1 ? 'up' : 'clash';
}
// 박의 무게: 첫 박 1, 셋째 박 .8, 나머지 박 .55, 박 사이 .3, 잔걸음 .18
export function weight(s, t) {
  const k = mod(t, barTicks(s));
  if (k === 0) return 1;
  if (s.beats === 4 && k === 2 * TICKS) return .8;
  if (k % TICKS === 0) return .55;
  return k % 2 === 0 ? .3 : .18;
}

/* ---------- 멜로디 ---------- */
// 같은 선에 다른 리듬: 마디 안에서 소리가 시작되는 틱과 길이. 0번은 그은 대로(선이 가파르면 빠르고 평평하면 길다)
export const RHY = [
  { id: 'free', name: '그은 대로' },
  { id: 'bone', name: '뼈대만', 4: [[0, 8], [8, 8]], 3: [[0, 8], [8, 4]] },
  { id: 'walk', name: '한 박씩', 4: [[0, 4], [4, 4], [8, 4], [12, 4]], 3: [[0, 4], [4, 4], [8, 4]] },
  { id: 'run', name: '반 박씩', 4: [0, 2, 4, 6, 8, 10, 12, 14].map(x => [x, 2]), 3: [0, 2, 4, 6, 8, 10].map(x => [x, 2]) },
  { id: 'dot', name: '점 리듬', 4: [[0, 6], [6, 2], [8, 6], [14, 2]], 3: [[0, 6], [6, 2], [8, 4]] },
  { id: 'sync', name: '엇박', 4: [[0, 2], [2, 4], [6, 2], [8, 2], [10, 4], [14, 2]], 3: [[0, 2], [2, 4], [6, 2], [8, 4]] },
  { id: 'gap', name: '쉼을 넣어', 4: [[0, 2], [4, 2], [6, 2], [8, 2], [12, 2]], 3: [[0, 2], [4, 2], [6, 2], [8, 2]] },
  { id: 'fine', name: '잘게', orn: 1 },
];
// 놓인 자리에서 본 결 자리(뒤집기·거꾸로를 넣은 뒤)
export function contour(s, p) {
  const m = s.motifs[p.m], out = new Array(m.n), e = v => (v == null ? null : Math.round(v * GRID) / GRID), b = e(m.y.find(v => v != null));   // null = 쉼. GRID 눈금으로 읽는다: 주소로 옮겨도 음이 달라지지 않게
  for (let k = 0; k < m.n; k++) { const v = e(m.y[p.rev ? m.n - 1 - k : k]); out[k] = v == null ? null : p.flip ? 2 * b - v : v; }
  return out;
}
export function cutsOf(s, p) {
  const m = s.motifs[p.m];
  return new Set(p.rev ? [0, ...(m.cut || []).map(k => m.n - k)].filter(k => k >= 0 && k < m.n) : [0, ...(m.cut || [])]);
}
// 토막 나누기: [시작, 길이, 새로 소리 냄] (조각 안 틱)
function slices(s, p, y) {
  const m = s.motifs[p.m], n = m.n, on = k => y[k] != null, bt = barTicks(s), R = RHY[m.r || 0], out = [];
  if (R[s.beats]) {
    for (let b = Math.floor(p.t / bt) * bt; b < p.t + n; b += bt) for (const [o, d] of R[s.beats]) {
      const a = Math.max(0, b + o - p.t); let e = a; while (e < Math.min(n, b + o + d - p.t) && on(e)) e++;
      if (e > a && (b + o >= p.t || !out.length)) out.push([a, e - a, 1]);
    }
    return out;
  }
  const cut = cutsOf(s, p), g = R.orn ? 1 : 2; let k = 0;
  while (k < n) { if (!on(k)) { k++; continue; } let e = k + 1; while (e < n && on(e) && !cut.has(e) && (p.t + e) % g) e++; out.push([k, e - k, cut.has(k) || !k || !on(k - 1) ? 1 : 0]); k = e; }
  return out;
}
/* 결 자리를 실제 음으로 앉힌다. 비용이 가장 작은 길을 찾는다(동적 계획법):
     손이 그은 자리에서 멀수록 + 화음 밖에 머물수록(박이 무거울수록 크게) + 화음 밖 음에서 뛰어 나가거나 들어올수록 비용이 크다.
   금지는 없다. 끌림(pull)이 0이면 음계 안에서 손 그대로, 1이면 거의 언제나 줄 위에 앉는다. */
export function settle(s, p, G = new Ground(s)) {
  const m = s.motifs[p.m], y = contour(s, p), sl = slices(s, p, y), S = HI - LO + 1, g = m.abs ? 0 : clamp(m.g == null ? s.pull : m.g, 0, 1);
  const orn = !!RHY[m.r || 0].orn, near = m.dot ? 1.7 : 1, F = g * (m.dot ? 1.15 : 2.1), dy = p.dy || 0, end = total(s);
  let cost = new Float64Array(S), prevC = null; const back = [], ct = [];
  for (let q = 0; q < sl.length; q++) {
    const [k, d, hard] = sl[q], t = p.t + k; if (t >= end) { sl.length = q; break; }
    const z = G.at(t), w = weight(s, t), row = new Float64Array(S), bk = new Int16Array(S), last = q === sl.length - 1 || sl[q + 1][0] > k + d, gap = q && sl[q - 1][0] + sl[q - 1][1] < k;
    let yy = 0; for (let e = 0; e < d; e++) { const v = y[Math.min(k + e, m.n - 1)]; yy += m.abs ? v : yIn(G.at(t + e).p, v); }
    yy = clamp(yy / d + dy, LO, HI);
    const C = new Uint8Array(S); for (let i = 0; i < S; i++) C[i] = z.pcs.includes(mod(i + LO, 7)) ? 1 : 0;
    const off = (1 - w) * (t % TICKS === 0 ? .1 : .3);                         // 박이 아닌 데서 음이 바뀌면 조금 더 비싸다
    for (let i = 0; i < S; i++) {
      const st = i + LO; let own = near * (st - yy) * (st - yy) * Math.min(1, d / 2 + .2) + (C[i] ? 0 : F * (.35 + w * .75) * (orn && w < .5 ? .15 : 1));
      if (last && !C[i]) own += F * .5;
      if (!prevC) { row[i] = own; bk[i] = -1; continue; }
      let best = Infinity, bi = i;
      for (let r = 0; r < S; r++) {
        const L = Math.abs(i - r); let tr = 0;
        if (gap) tr = 0; else if (L === 0) tr = orn && !hard ? .9 : 0;
        else tr = (hard || orn ? 0 : .16 + off) + (m.dot ? 0 : .02 * L);
        if (L > 1 && !gap) { if (!prevC[r]) tr += F * .9; if (!C[i]) tr += F * .45; if (orn) tr += .8 * (L - 1); }
        const v = cost[r] + tr; if (v < best) { best = v; bi = r; }
      }
      row[i] = own + best; bk[i] = bi;
    }
    back.push(bk); ct.push(C); cost = row; prevC = C;
  }
  if (!back.length) return [];
  let i = 0; for (let r = 1; r < S; r++) if (cost[r] < cost[i]) i = r;
  const path = new Array(back.length);
  for (let q = back.length - 1; q >= 0; q--) { path[q] = i; i = back[q][i]; }
  const out = [];
  path.forEach((i, q) => {
    const [k, d, hard] = sl[q], prev = out[out.length - 1], st = i + LO, dd = Math.min(d, end - p.t - k);
    if (prev && !hard && prev.s === st && prev.t + prev.d === p.t + k) prev.d += dd;
    else out.push({ t: p.t + k, d: dd, s: st, ct: ct[q][i], hard });
  });
  return out;
}
// 화음 밖 음이 어떤 움직임인지(판정이 아니라 설명): 지나가는 음 · 이웃음 · 머무는 음 · 뛰는 음. 소리 나는 동안 화음이 바뀐 것까지 본다: sus 걸림음 · stay 그대로 남음 · ahead 앞당김음
export function motion(notes, i) {
  const n = notes[i], a = notes[i - 1], b = notes[i + 1]; if (n.ct) return n.off == null ? 'chord' : b && b.s === n.s - 1 ? 'sus' : 'stay'; if (n.on != null) return 'ahead';
  const A = a ? n.s - a.s : 9, B = b ? b.s - n.s : 9;
  if (Math.abs(A) === 1 && Math.abs(B) === 1) return A === B ? 'pass' : 'neigh';
  if (Math.abs(B) === 1) return 'lean';                      // 다음 음으로 한 칸 풀림
  return 'open';                                              // 풀리지 않고 남음
}
// 소리 나는 동안 화음이 바뀌어 화음 밖으로 밀려난 때(off)나 화음 안으로 들어온 때(on)
function turn(n, G) { const pc = mod(n.s, 7); for (let t = n.t + 1; t < n.t + n.d; t++) { const c = G.at(t).pcs.includes(pc); if (c !== !!n.ct) { n[n.ct ? 'off' : 'on'] = t; return; } } }
export function voiceNotes(s, v, G = new Ground(s)) {
  const out = [], L = s.parts.filter(p => p.v === v).sort((a, b) => a.t - b.t);
  L.forEach((p, i) => {
    const lim = i + 1 < L.length ? L[i + 1].t : Infinity;     // 같은 성부가 겹치면 뒤에 온 것이 이긴다
    for (const n of settle(s, p, G)) { if (n.t >= lim) break; n.d = Math.min(n.d, lim - n.t); n.p = p; n.m = midiAt(n.s, G.at(n.t), s); turn(n, G); out.push(n); }
  });
  return out;
}

/* ---------- 소리 낼 것 전부 ---------- */
export const PAD = [-2, -1, 0];                               // 화음을 소리 내는 줄(멜로디 아래)
export function compile(s) {
  const G = new Ground(s), end = total(s), bt = barTicks(s), sp = splitAt(s);
  const lead = [voiceNotes(s, 0, G), voiceNotes(s, 1, G)];
  // 길게 이어지는 줄: 자리가 그대로면 끊지 않고 잇는다(함께 쓰는 음이 귀에도 이어져 들린다)
  const pad = PAD.map(j => { const L = []; for (let t = 0; t < end; t++) { const g = G.at(t), st = at3(g.p, j), m = midi(st, g.src[mod(j, 3)], s), q = L[L.length - 1]; if (q && q.m === m) q.d++; else L.push({ t, d: 1, s: st, m, j }); } return L; });
  const bass = []; for (const x of G.sp) { const st = bassStep(x.c), m = midi(st, x.c, s), q = bass[bass.length - 1]; if (q && q.m === m) q.d += x.t1 - x.t0; else bass.push({ t: x.t0, d: x.t1 - x.t0, s: st, m }); }
  const pluck = [], low = [], note = (t, j, v, d) => { const g = G.at(t); pluck.push({ t, d, s: at3(g.p, j), m: midi(at3(g.p, j), g.src[mod(j, 3)], s), v, j }); };
  const bs = (t, v, d) => { const g = G.at(t), st = bassStep(g.c); low.push({ t, d, s: st, m: midi(st, g.c, s), v }); };
  for (let t = 0; t < end; t += 2) {
    const k = mod(t, bt), beat = k % TICKS === 0, strong = k === 0 || (s.beats === 4 && k === sp) || (s.h[Math.floor(t / bt)].length === 2 && k === sp);
    if (s.feel === 1 && beat) { if (strong) bs(t, k ? .6 : .75, 4); for (const j of [-1, 0, 1]) note(t, j, k === 0 ? .62 : .48, 4); }
    if (s.feel === 2) { if (strong) bs(t, .6, 8); note(t, [-2, -1, 0, 1, 2, 1, 0, -1][(k / 2) % 8], beat ? .55 : .42, 6); }
    if (s.feel === 3) {
      if (s.beats === 3) { if (k === 0) bs(t, .66, 4); else if (beat) for (const j of [-1, 0, 1]) note(t, j, .4, 3); }
      else { if (strong) bs(t, .66, 3); if (!beat) for (const j of [-1, 0, 1]) note(t, j, .4, 2); }
    }
  }
  // 북: 1 가볍게(큰북·탬버린·우드블록) · 2 비트 · 3 엇박 비트(드럼 세트). [박자] 안의 틱 자리
  const D = s.drum && (s.beats === 3 ? [, { low: [0], high: [4, 8], tick: [] }, { low: [0], high: [8], tick: [0, 2, 4, 6, 8, 10] }, { low: [0, 6], high: [4, 10], tick: [0, 2, 4, 6, 8, 10] }] : [, { low: [0, 8], high: [4, 12], tick: [] }, { low: [0, 8, 10], high: [4, 12], tick: [0, 2, 4, 6, 8, 10, 12, 14] }, { low: [0, 6, 10], high: [4, 12, 15], tick: [0, 2, 4, 6, 8, 10, 12, 14] }])[s.drum];
  const drum = []; if (D) for (let t = 0; t < end; t++) { const k = mod(t, bt), beat = k % TICKS === 0; for (const q of ['low', 'high', 'tick']) if (D[q].includes(k)) drum.push({ t, k: q, v: q === 'low' ? (k ? .7 : .9) : q === 'high' ? (k === 15 ? .3 : .66) : beat ? .42 : .28 }); }
  return { G, end, lead, pad, bass, pluck, low, drum };
}
export const dynAt = (s, t) => { const D = s.dyn; if (!D || !D.length) return .6; const x = clamp(t / TICKS, 0, D.length - 1), i = Math.floor(x), a = D[i], b = D[Math.min(D.length - 1, i + 1)]; return a + (b - a) * (x - i); };

/* ---------- 새 곡 ---------- */
export const blank = (o = {}) => { const beats = o.beats || 4, bars = o.bars || 8; return { v: 1, title: '', tonic: 0, mode: 0, tempo: 92, pull: .3, feel: 0, drum: 0, band: 0, motifs: {}, parts: [], ...o, beats, bars, h: o.h || Array.from({ length: bars }, () => [{ h: 0 }]), dyn: o.dyn || new Array(bars * beats).fill(.6) }; };
