// 디도 뒤의 가수: 장 베랭이 그린 이름 없는 무대 의상 그림을 머리, 몸통, 두 팔, 치마, 늘어진 천으로 오려 관절을 달았어요.
import { cl, mix, sm } from '../js/shape.js'; import { Sp } from './stage.js'; import { hang, joint, put, root } from './rig.js'; import P from './singer-parts.js';
const K = .0072, FLOOR = -4.55;
// 각은 시계 방향(라디안). y 허리 높이, sk 치마 폭, b 몸통, h 머리, a 위팔(왼·오), f 아래팔(왼·오), g 빛
const POSE = [
  { y: .04, sk: .02, b: -.08, h: -.12, a1: -.46, f1: 3.10, a2: -.06, f2: .04, g: 1 },
  { y: -.42, sk: -.10, b: .32, h: .42, a1: -.50, f1: 3.05, a2: .50, f2: 2.35, g: .78 },
  { y: .10, sk: .16, b: -.10, h: -.20, a1: 1.15, f1: -.05, a2: -1.15, f2: .28, g: 1.3 },
  { y: 0, sk: .04, b: -.05, h: .16, a1: .20, f1: .05, a2: -.80, f2: -1.34, g: 1.1 },
];
// 첫 문단: 가슴에 묶인 실이 울리면 떨림이 실을 타고 와서 가만히 있던 몸을 움직여요. 떨림 하나에 자세 하나
const WAIT = { y: -.08, sk: -.03, b: .05, h: .24, a1: -.34, f1: -.20, a2: .34, f2: .22, g: .50 }, LIFT = { y: .02, sk: 0, b: -.03, h: -.08, a1: -.16, f1: .10, a2: .14, f2: .05, g: .74 }, GO = .8, RING = [1, 2.5, 4];
const W = { y: 3.2, sk: 2.4, b: 2.7, h: 2.3, a1: 3.0, f1: 2.7, a2: 2.8, f2: 2.5, g: 2 };
export default () => {
  const S = {}, sheets = [], V = {}; for (const k in W) V[k] = new Sp(WAIT[k], W[k], k === 'g' ? 1 : .5); const nod = new Sp(0, 6, .22), swing = new Sp(0, 3.2, .16); let T = 0, still = false, n = 0, J = {}, last = 0;
  // 가슴의 실: waves 지금 지나가는 떨림이 떠난 때, clock 이 문단에 들어온 뒤의 시간, count 떨림의 수
  const str = new Sp(0, 4, 1), heart = new Sp(0, 2.6, 1); let waves = [], clock = 0, count = 0, note = 0, held = true; const go = (p) => { for (const k in V) V[k].to = p[k]; };
  const pluck = () => { waves.push(clock); count++; }, arrive = () => { heart.v = 1; V.b.y -= .75; V.h.y -= .6; V.y.y += .8; swing.y += .8; go(n || held ? POSE[n] : count < 2 ? LIFT : POSE[0]); };
  const pts = { head: [], armL: [], armR: [], handL: [], handR: [] };
  return {
    src: new URL('./img/singer.webp', import.meta.url).href, sheets, drop: 13, at: [0, .1, 0], lamp: [-4, 5, 7],
    build(mk) { const G = { veil: [8, 8], veilL: [4, 8], veilR: [4, 8], sash: [5, 10], foot: [2, 2], skirt: [14, 14], body: [8, 8], handL: [6, 4], armL: [6, 6], handR: [6, 4], armR: [6, 6], head: [8, 8] }; for (const k in G) { const s = S[k] = mk(P[k].r, ...G[k]); s.k = k; s.depth = k === 'head' || k[0] === 'h' || k[0] === 'a' ? .13 : .18; sheets.push(s); } },
    cam: (port) => ({ at: [0, .25, 0], size: port ? [9.4, 10.6] : [9.8, 11.0], a: 0, e: .02, bg: [.018, .010, .016] }),
    // hold: 아직 실을 당기는 중이에요
    say(m, hold) { n = m; held = !!hold; go(m ? POSE[m] : WAIT); str.to = m || hold ? 0 : 1; waves = []; clock = count = 0; if (m === 2) V.y.y += 2.4; }, poke(p) { if (!n) pluck(); nod.y += p[0] > 0 ? 1.9 : -1.9; swing.y += p[0] > 0 ? -1.3 : 1.3; if (n === 2) V.y.y += 2.6; },
    step(dt, t, st) { still = st; T = t; if (st && !n && !held) go(POSE[0]); clock += dt;
      if (!n && !held && !st) { const k = count < RING.length ? RING[count] : RING[2] + 3.8 * (count - 2); if (clock > k) { if (count < 4) note = [55, 58, 62, 67][count]; pluck(); } }
      waves = waves.filter((w) => clock - w < GO || (arrive(), false)); str.to = !n && !held ? 1 : 0; for (const s of [str, heart]) st ? s.snap(s === str ? s.to : 0) : s.step(dt);
      for (const k in V) st ? V[k].snap(V[k].to) : V[k].step(dt); st ? nod.snap(0) : nod.step(dt); const x = V.b.v * .8 + V.a1.v * .1; if (!st) swing.y += (last - x) * 1.6; last = x; st ? swing.snap(0) : swing.step(dt); },
    pose() {
      const v = {}; for (const k in V) v[k] = V[k].v; const w = still ? 0 : 1, br = Math.sin(T * 1.3) * w, sl = Math.sin(T * .7) * w, sw = swing.v + sl * .02;
      const R0 = root(K, 520, 1368, .08 + sl * .04, FLOOR + .25), hip = [...R0]; const lift = v.y + br * .015;
      const waist = [R0[0], R0[1], R0[2], R0[3], R0[4], R0[5] + lift], B = joint(waist, 560, 655, v.b + sl * .012, 1, 1 + br * .006), H = joint(B, 540, 394, v.h + nod.v * .35 + br * .02), A1 = joint(B, 434, 428, v.a1 - v.b * .35 + br * .03), F1 = joint(A1, 336, 562, v.f1 + br * .04), A2 = joint(B, 652, 424, v.a2 - v.b * .35 - br * .03), F2 = joint(A2, 754, 520, v.f2 - br * .04);
      Object.assign(J, { body: B, head: H, armL: A1, handL: F1, armR: A2, handR: F2, sash: hang(waist, 494, 652, K, -v.b * .35 + sw * .9), veil: joint(B, 540, 300, v.h * .55 + nod.v * .2 + sw * .15), veilL: hang(B, 470, 600, K, -.04 + v.b * .3 + sw * 1.1), veilR: hang(B, 640, 540, K, sw * 1.1), foot: hip });
      const Z = { veil: .1, veilL: -.5, veilR: -.5, sash: -.3, foot: -.1, body: .55, handL: .85, armL: 1, handR: .85, armR: 1, head: 1.1 };
      // 팔을 가슴 앞으로 접으면 손이 소매보다 앞으로 나와요
      const fr = [['handL', 'armL', v.f1 > 1.2], ['handR', 'armR', v.f2 > 1.2]]; for (const [h, a, x] of fr) { const i = sheets.indexOf(S[h]), j = sheets.indexOf(S[a]); if (i > j !== x) { sheets[i] = S[a]; sheets[j] = S[h]; } }
      for (const s of sheets) { const k = s.k, b = P[k].b, [x0, y0, x1, y1] = b;
        // 치마: 허리는 몸을 따르고 밑단은 바닥에 남아, 그 사이가 부드럽게 휘어요
        if (k === 'skirt') { s.shape((a, c, o) => { const px = mix(x0, x1, a), py = mix(y0, y1, c), u = cl((py - 640) / 730), cx = mix(560, 480, u), q = (px - cx) / mix(110, 260, u), p = put(R0, cx + (px - cx) * (1 + v.sk * u) + Math.sin(py * .012 + T * .9) * 5 * u * w + sw * 130 * u * u, py), h = (1 - u) ** .8; o[0] = p[0] + v.b * .25 * (1 - u) * u * 2; o[1] = p[1] + lift * h + v.sk * .25 * u * q * q; o[2] = .9 * Math.sqrt(Math.max(0, 1 - q * q * .8)) + .10 * Math.sin(px * .055 + 1) * u; }); continue; }
        const m = J[k], z = Z[k], soft = k === 'sash' || k[0] === 'v', cx = (x0 + x1) / 2, hw = (x1 - x0) / 2;
        s.shape((a, c, o) => { let px = mix(x0, x1, a), py = mix(y0, y1, c); const u = c; if (soft) px += Math.sin(u * 4 - T * 1.2 + (k === 'veilR' ? 2 : 0)) * 12 * u * w + sw * 70 * u * u; const p = put(m, px, py), q = (px - cx) / hw; o[0] = p[0]; o[1] = p[1]; o[2] = z + (soft ? .25 * Math.sin(u * 5 - T * 1.1) * u : .30 * (1 - q * q) * (k === 'body' || k === 'head' ? 1 : .4)); });
        s.warm = k === 'body' ? .42 * heart.v : k === 'handL' || k === 'veil' ? .16 * heart.v : 0; s.lit = k === 'veil' ? .78 : soft ? .82 : k === 'foot' ? .7 : 1.05; }
    },
    pins: () => [['head', 520, 62, .7, 0], ['handL', 124, 612, .6, -.6], ['handR', 952, 520, .6, .6], ['armL', 434, 396, .35, -.2], ['armR', 664, 396, .35, .2], ['sash', 200, 1120, .35, -.5]].map(([k, x, y, b, d]) => { const p = put(J[k], x, y); return { p: [p[0], p[1], .9], b, x: d, n: 2 }; }),
    ring() { const k = note; note = 0; return k; },
    // 가슴에 묶인 실: 오른쪽 어둠에서 와서 가슴에 닿아요. 떨림이 지나가는 자리만 물결치고 환해져요
    string() {
      const a = str.v, L = []; if (a < .01 || !J.body) return L; const h = put(J.body, 596, 490), N = 36, at = still ? [.44] : waves.map((w) => .74 * (1 - (clock - w) / GO));
      const P = (s) => { let d = 0, b = 0; for (const c of at) { const q = (s - c) / .15, e = Math.exp(-q * q); d += .50 * e * Math.sin(q * 2.9); b += e; } return [h[0] + 7.8 * s - .33 * d, h[1] + 2.6 * s + d, 1.05 - .6 * s, b, 1 - sm(.55, 1, s)]; };
      for (let i = 0, u = P(0); i < N; i++) { const w = P((i + 1) / N), b = a * (.8 + 1.3 * (u[3] + w[3]) / 2) * (u[4] + w[4]) / 2; for (const o of [-.024, 0, .024]) L.push({ p: [u[0], u[1] + o * (1 - 1 / (1 + i)), u[2]], q: [w[0], w[1] + o * (1 - 1 / (2 + i)), w[2]], b }); u = w; } return L; },
    gain: () => V.g.v * 1.1, lights: () => [0, 0, 1, 0], spot: () => [0, 1.4, .6], notes: () => n === 1 ? [62, 61, 60, 59, 58, 57] : n === 2 ? [55, 62, 67, 74, 71, 79] : [55, 58, 62, 60, 65, 62],
  };
};
