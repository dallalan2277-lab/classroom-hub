// 3차시의 탁자: 아브라함 보스의 판화 〈청각〉(1638년쯤)에 둘러앉은 다섯 사람을 머리와 몸으로 오려, 저마다 다른 때에 고개를 움직이게 했어요. 사람마다 나오는 실은 판화에 없고, 멜로디를 보여 주려고 상상해서 더한 것이에요.
// 둘째, 셋째 글은 푹스의 책(1725): 47쪽의 두 줄에서 음표가 일어나 마주 서고, 정선율 레 파 미 레 위에 47쪽(하나씩), 57쪽(둘씩), 66쪽(넷씩)의 첫 네 마디를 그대로 세워요.
import { cl, ez, mix, sm } from '../js/shape.js'; import { Sp, TAU } from './stage.js'; import P from './table-parts.js';
const K = .00846, CX = 963, FY = 1132, FLOOR = -4.85, X = (x) => (x - CX) * K, Y = (y) => FLOOR + (FY - y) * K;
// 사람: 머리가 도는 점, 끄덕이는 빠르기와 크기, 실의 높이, 물결(폭, 길이, 빠르기)
const WHO = [{ at: [545, 632], w: 1.45, a: .055, y: 4.55, m: [.24, .95, 1.2] }, { at: [663, 588], w: 2.0, a: .075, y: 3.80, m: [.20, 1.25, 1.6] }, { at: [943, 590], w: 1.2, a: .085, y: 3.05, m: [.26, .72, .95] }, { at: [1203, 624], w: 2.5, a: .07, y: 2.30, m: [.17, 1.45, 1.9] }, { at: [1325, 604], w: .85, a: .06, y: 1.55, m: [.27, .5, .7] }];
const BOW = [.733, .680], SK = .0128, SX = 399, TOP = 3.95, LOW = -4.05, NX = [218, 264, 320, 374, 430.6, 486], NU = [185, 185, 192, 185, 178, 172], NL = [299, 285, 291, 297, 278, 283.5];
const UP = [4, 4, 3, 4, 5, 6], CF = [0, 2, 1, 0, 3, 2], TWO = [4, 7, 4, 5, 6, 3, 4, 7], FOUR = [0, 1, 2, 3, 4, 5, 6, 7, 8, 7, 5, 6, 7, 6, 5, 4], BAR = [-3.55, -1.2, 1.15, 3.5]; // 레에서 센 자리(0 레, 7 한 옥타브 위의 레)
// 셋째 글: 네 마디를 하나씩, 두 마디를 둘씩, 두 마디를 넷씩 걷고, 여덟 마디(19초쯤)마다 되풀이해요. 1분에 400자쯤 읽으면 글과 맞고, 더 느리면 되풀이될 때 다시 봐요
const BEAT = 2.4, FROM = .8, bar = (c) => (c < FROM ? 0 : ((c - FROM) / BEAT) % 8), SIX = (j) => -4.05 + j * 1.62;
export default () => {
  const S = {}, sheets = [], nod = WHO.map(() => new Sp(0, 5, .25)), life = WHO.map(() => new Sp(0, 1.8, .9)), pluck = WHO.map(() => new Sp(0, 9, .12)), gone = new Sp(0, 2.1, .95), sheet = new Sp(0, 2.4, .72), lift = NX.map(() => new Sp(0, 2.6, .7)), three = new Sp(0, 2.2, .85), two = new Sp(0, 3, .8), four = new Sp(0, 3, .8), hop = Array.from({ length: 16 }, () => new Sp(0, 9, .3)), hush = NX.map(() => new Sp(0, 6, .25));
  const A = [], B = [], D = [], E = [], spot = []; let T = 0, still = false, n = 0, held = true, clock = 0, last = -1;
  const tap = NX.map(() => 0); // 아래 음표의 걸음(0에서 1). 갑자기 튀지 않게 조금 늦게 따라가요
  const all = () => [...nod, ...life, ...pluck, gone, sheet, ...lift, three, two, four, ...hop, ...hush];
  // 물결: 저마다 제 길이와 빠르기로 흘러요
  const wave = (i, x) => { const p = WHO[i], [a, k, w] = p.m, t = still ? i * 1.3 : T; return p.y + a * (Math.sin(k * x - w * t + i * 1.9) + .30 * Math.sin(k * 1.6 * x - w * 1.3 * t + i)) + pluck[i].v * .22 * Math.exp(-(((x - X(p.at[0])) / 2.4) ** 2)); };
  const aim = () => { life.forEach((s, i) => { s.to = !held && n === 0 && clock > .35 + i * .55 ? 1 : 0; }); gone.to = n ? 1 : 0; sheet.to = n === 1 ? 1 : 0; lift.forEach((s, j) => { s.to = n === 2 ? 1 : n === 1 && clock > 1.0 + j * .34 ? 1 : 0; }); three.to = n === 2 ? 1 : 0; const b = bar(clock), again = clock > BEAT * 8 && b < .22; /* 넷이 둘로, 둘이 하나로 차례로 모여요 */ two.to = n === 2 && (still || b >= 4 || again) ? 1 : 0; four.to = n === 2 && (still || b >= 6) ? 1 : 0; };
  // 원본의 조각을 제자리에: m은 [도는 점 x, y, 각, 옮김 x, y]
  const lay = (k, z, m, bow = .10) => { const s = S[k], [x0, y0, x1, y1] = P[k].b, c = Math.cos(m[2]), d = Math.sin(m[2]), sink = gone.v * 9; s.shape((u, v, o) => { const x = X(mix(x0, x1, u)) - X(m[0]), y = Y(mix(y0, y1, v)) - Y(m[1]); o[0] = X(m[0]) + x * c + y * d + m[3]; o[1] = Y(m[1]) - x * d + y * c + m[4] - sink; o[2] = z + bow * (1 - (u * 2 - 1) ** 2); }); };
  // 음표 하나: 가운데 (x, y), 크기 k, 기울기 r
  const dot = (s, k0, x, y, z, k, r, on) => { s.on = on; if (on <= .003) return; const b = P[k0].b, cx = (b[0] + b[2]) / 2, top = b[1], h = k0 === 'n1' ? (b[1] + b[3]) / 2 : top + 14, c = Math.cos(r), d = Math.sin(r); s.shape((u, v, o) => { const px = (mix(b[0], b[2], u) - cx) * k, py = -(mix(b[1], b[3], v) - h) * k; o[0] = x + px * c + py * d; o[1] = y - px * d + py * c; o[2] = z + .05 * (1 - (u * 2 - 1) ** 2); }); s.c = [x, y, z]; };
  const lowY = (q) => -3.35 + q * .20, upY = (q) => -.55 + q * .42;
  return {
    src: new URL('./img/table.webp', import.meta.url).href, sheets, drop: 11, at: [0, 0, 0], lamp: [-3, 5.5, 8],
    build(mk) {
      const G = { body1: [4, 4], head1: [3, 3], body2: [5, 5], head2: [3, 3], body3: [4, 3], head3: [3, 3], desk: [8, 5], head4: [3, 3], body4: [6, 8], bow: [3, 3], body0: [7, 7], head0: [3, 4] }; for (const k in G) { const s = S[k] = mk(P[k].r, ...G[k]); s.depth = { body0: .12, body4: .12, desk: .10 }[k] || .06; s.lit = k === 'desk' ? 1.05 : 1.34; s.k = k; sheets.push(s); }
      for (const k of ['up', 'lo']) { const s = S[k] = mk(P[k].r, 30, 3); s.on = 0; s.depth = .2; sheets.push(s); }
      const add = (L, k, m, o) => { for (let i = 0; i < m; i++) { const s = mk(P[k].r, 2, 2); s.on = 0; s.depth = .10; Object.assign(s, o); L.push(s); sheets.push(s); } }; add(B, 'n1', 6); add(A, 'n1', 6); add(D, 'n2', 8); add(E, 'n4', 16, { shade: false }); },
    cam: (port) => ({ at: [0, 0, 0], size: port ? [9.8, 9.9] : [10.1, 10.7], a: 0, e: .01, bg: [.014, .013, .015] }),
    say(m, hold) { n = m; held = !!hold; clock = 0; last = -1; aim(); },
    // 건드리면 가까운 사람이 고개를 끄덕이고 그 사람의 실이 떨려요. 음표는 폴짝 뛰어요
    poke(p) { if (n === 0) { let k = 0, d = 99; WHO.forEach((q, i) => { const e = p[1] > 1.2 ? Math.abs(p[1] - q.y) : Math.hypot(p[0] - X(q.at[0]), (p[1] - Y(q.at[1])) * .5); if (e < d) { d = e; k = i; } }); nod[k].y += 1.5; pluck[k].y += 8; return; } if (n === 1) return hush.forEach((s, j) => { s.y += 5 * Math.exp(-(((SIX(j) - p[0]) / 1.1) ** 2)); }); hop.forEach((s, i) => { s.y += 6 * Math.exp(-(((BAR[i >> 2] + ((i & 3) - 1.5) * .54 - p[0]) / .8) ** 2)); }); },
    step(dt, t, st) { still = st; T = t; if (!st) clock += dt; else clock = 99; aim(); if (st) { for (const s of all()) s.snap(s.to); tap.fill(0); return; } for (const s of all()) s.step(dt); const now = n === 2 && clock >= FROM ? ((clock - FROM) / BEAT) % 4 : -1; tap.forEach((v, j) => { tap[j] += ((Math.floor(now) === j ? Math.sin((now % 1) * Math.PI) : 0) - v) * Math.min(1, dt * 16); });
      // 넷째 걸음까지: 지금 울리는 음표가 폴짝
      if (n === 2) { const c = (clock - FROM) / BEAT, k = Math.floor(c * 4); if (c > 0 && k !== last) { last = k; const q = k & 15, m = four.to ? 1 : two.to ? 2 : 4; if (q % m === 0) hop[q].y += 3.4; } } },
    pose() {
      const w = still ? 0 : 1, vis = 1 - sm(.75, .98, gone.v); for (const s of sheets) if (s.k) s.on = vis;
      if (vis > .003) { const br = (i, s = 1) => Math.sin(T * (.7 + i * .13) + i * 2) * .012 * s * w * life[i].v, turn = (i) => { const p = WHO[i]; return (still ? .3 : Math.sin(T * p.w + i * 1.7)) * p.a * 1.5 * life[i].v + nod[i].v * .16 + (1 - life[i].v) * [.14, -.12, .16, -.15, -.13][i]; }, body = (i, k, z, m = 0) => lay(k, z, [WHO[i].at[0], WHO[i].at[1] + 260, br(i) * .4 + m, 0, br(i)]), head = (i, k, z) => lay(k, z, [...WHO[i].at, turn(i), 0, br(i) - .03 * (1 - life[i].v) + .035 * Math.sin(T * WHO[i].w * 2) * w * life[i].v], .14);
        body(1, 'body1', .10); head(1, 'head1', .22); body(2, 'body2', .20); head(2, 'head2', .34); body(3, 'body3', .26); head(3, 'head3', .36); lay('desk', .40, [963, 1100, 0, 0, 0]); head(4, 'head4', .52); lay('body4', .60, [1330, 1100, br(4) * .25, 0, 0]); const g = Math.sin(T * 1.7) * w * .11 * life[4].v; lay('bow', .74, [1160, 760, 0, BOW[0] * g, -BOW[1] * g]); lay('body0', .66, [560, 1110, br(0) * .3, 0, 0]); head(0, 'head0', .82); }
      // 악보 두 줄
      const h = sheet.v; for (const [k, y0, s] of [['up', TOP, 1], ['lo', LOW, -1]]) { const q = S[k], b = P[k].b, my = (b[1] + b[3]) / 2; q.on = sm(.02, .3, h); q.lit = 1.0; if (q.on > .003) q.shape((u, v, o) => { const x = (mix(b[0], b[2], u) - SX) * SK, y = -(mix(b[1], b[3], v) - my) * SK, a = still ? 0 : T * .9; o[0] = x; o[1] = y0 + s * (1 - h) * 3.4 + y + .05 * Math.sin(x * .8 + a * s + s); o[2] = .1 + .12 * Math.sin(x * .7 + a); }); }
      // 음표: 악보에서 일어나 마주 서고, 셋째 글에서는 네 마디로 벌려 서요
      const th = ez(cl(three.v)), t2 = cl(two.v), t4 = cl(four.v), two1 = (b) => (still && n === 2 ? +(b > 0) : t2), four1 = (b) => (still && n === 2 ? +(b > 1) : t4); // 멈춘 그림에서는 마디마다 하나, 둘, 넷, 넷이 나란히 서요
      for (let j = 0; j < 6; j++) { const g = cl(lift[j].v, 0, 1.15), e = ez(cl(g)), on = sm(.04, .25, lift[j].v) * (j > 3 ? 1 - sm(0, .3, three.v) : 1), my = (k) => (P[k].b[1] + P[k].b[3]) / 2, x0 = (NX[j] - SX) * SK, bow = hush[j].v * .5 + (still ? 0 : Math.sin(T * 1.15 + j * .9) * .10), xj = mix(SIX(j), BAR[j] == null ? SIX(j) : BAR[j], th), k = mix(SK, .043, e), arc = Math.sin(Math.PI * e) * .3, hopA = n === 2 ? Math.max(0, hop[(j & 3) * 4].v) * .16 : 0;
        dot(A[j], 'n1', mix(x0, xj, e), mix(TOP - (NU[j] - my('up')) * SK, mix(1.35 + (UP[j] - 4) * .22, upY(UP[j]), th), e) + arc + hopA, .5, k, bow * mix(1, .4, th), on * (1 - sm(.16, .5, two1(j))));
        dot(B[j], 'n1', mix(x0, xj, e), mix(LOW - (NL[j] - my('lo')) * SK, mix(-1.55 + CF[j] * .22, lowY(CF[j]), th), e) - arc * .6 + tap[j] * .10, .5, mix(k, k * 1.12, th), -bow * mix(1, .4, th) + tap[j] * .16, on); }
      for (let i = 0; i < 8; i++) { const b = i >> 1, m = i & 1, t2 = two1(b), t4 = four1(b), x = BAR[b] + mix(0, m ? .56 : -.56, ez(t2)), y = mix(upY(UP[b]), upY(TWO[i]), ez(t2)); dot(D[i], 'n2', x, y + Math.max(0, hop[i * 2].v) * .18, .55, .036, (still ? 0 : Math.sin(T * 2.2 + i * 1.6) * .05), sm(.04, .26, t2) * (1 - sm(.16, .5, t4))); }
      for (let i = 0; i < 16; i++) { const b = i >> 2, t4 = four1(b), h2 = (b << 1) + ((i & 3) >> 1), x = BAR[b] + mix((i & 2) ? .56 : -.56, ((i & 3) - 1.5) * .54, ez(t4)), y = mix(upY(TWO[h2]), upY(FOUR[i]) + .30, ez(t4)); dot(E[i], 'n4', x, y + Math.max(0, hop[i].v) * .20, .6, .0265, (still ? 0 : Math.sin(T * 3.1 + i * 1.6) * .05), sm(.04, .26, t4)); }
    },
    pins() { const L = [], v = 1 - sm(.3, .8, gone.v); if (v > .01) WHO.forEach((p, i) => { const q = [545, 667, 955, 1190, 1318][i], y = [500, 495, 490, 540, 482][i]; L.push({ p: [X(q), Y(y) - gone.v * 9, .4], b: .34 * v, n: 1 }); }); if (sheet.v > .02) for (const x of [-4.2, 4.2]) L.push({ p: [x, TOP + .5 + (1 - sheet.v) * 3.4, .1], b: .7 * cl(sheet.v), n: 2 }); return L; },
    // 다섯 사람의 실, 또는 마주 선 음표를 잇는 실
    string() { const L = [], v = 1 - sm(.1, .5, gone.v); if (v > .01) for (let i = 0; i < 5; i++) { const g = life[i].v; if (g < .02) continue; const x0 = X(WHO[i].at[0]), a = mix(x0, -5.1, ez(cl(g))), b = mix(x0, 5.1, ez(cl(g))), N = 19; let x = a, y = wave(i, a); for (let k = 1; k <= N; k++) { const x1 = mix(a, b, k / N), y1 = wave(i, x1), m = (x + x1) / 2, e = sm(5.1, 4.2, Math.abs(m)); L.push({ p: [x, y, .3], q: [x1, y1, .3], b: (1.7 + 1.6 * Math.exp(-(((m - x0) / 1.5) ** 2)) + .5 * Math.abs(pluck[i].v)) * e * v }); x = x1; y = y1; } const y0 = wave(i, x0); for (const o of [-.05, 0, .05]) L.push({ p: [x0 + o - .02, y0 - .17, .35], q: [x0 + o + .02, y0 + .17, .35], b: 2.4 * cl(g) * v }); }
      const tie = (s, q, b) => { if (!s.c || !q.c || b < .02) return; L.push({ p: [s.c[0], s.c[1] + .42, .5], q: [q.c[0], q.c[1] - q.h, .5], b }); }; for (let j = 0; j < 6; j++) if (A[j]) { A[j].h = .42; tie(B[j], A[j], 1.25 * A[j].on * sm(.7, 1, lift[j].v)); } D.forEach((q, i) => { q.h = 1.35; tie(B[i >> 1], q, 1.15 * q.on); }); E.forEach((q, i) => { q.h = 1.10; tie(B[i >> 2], q, 1.0 * q.on); }); return L; },
    gain: () => 1.12, spot: () => (n ? [0, 0, .5] : [X(945), Y(560), .5]), notes: () => (n === 0 ? [50, 57, 62, 65, 69, 74] : n === 1 ? [50, 69, 53, 69, 52, 67] : [50, 62, 64, 65, 67, 69, 70, 72, 74]),
  };
};
