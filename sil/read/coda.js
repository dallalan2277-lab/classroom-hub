// 4차시를 여는 글의 악보: 1차시의 옛 악보에서 일어섰던 낮은 음표들(score.js의 판화와 같은 그림)이 걷다가 하나씩 걸음을 멈추고 바닥의 실에 기대앉았다가, 실에 이끌려 다시 일어나 걸어요.
import { cl, mix, sm } from '../js/shape.js'; import { Row, Sp, TAU } from './stage.js'; import P from './score-parts.js';
const K = .0212, FLOOR = -2.75, KIND = ['n0', 'n1', 'n2', 'n3', 'n0', 'n1'], MID = { n0: 219, n1: 238.5, n2: 377.5, n3: 400 }, HX = [-4.15, -2.35, -.85, .75, 2.45, 4.2], STAY = 3; // STAY 끝까지 걷는 음표
const LEAN = [.70, .54, .36, 0, -.40, -.68], SIT = [7, 12, 16, 1e9, 14, 9.5], RISE = [3.7, 2.1, .5, 0, 1.3, 2.9]; // 기대는 각(시계 방향. 모두 아직 걷는 음표 쪽으로), 앉는 때, 일어나는 때(초). 마지막 셋은 '통주저음도 차츰'을 읽을 무렵(1분에 400자쯤)에 앉아요
export default () => {
  const S = [], sheets = [], sit = KIND.map(() => new Sp(0, 3.6, .55)), walk = KIND.map((_, i) => new Sp(i === STAY ? 1 : 0, 2.4, 1)), hop = KIND.map(() => new Sp(0, 8, .22)), air = new Sp(1, 1.6, 1), fan = new Sp(0, 3, 1), wave = new Row(2, 0, { w: 3, z: .4 }), tops = [], feet = []; let song = null, T = 0, still = false, n = 0, held = true, ph = 0, clock = 0, hx = 0, was = KIND.map(() => false); // was: 다음 글로 넘길 때 이미 앉아 있던 음표. 그 음표만 실에 이끌려 일어나고, 걷던 음표는 그대로 걸어요
  const step = (i) => { const a = ph + (i % 2 ? .5 : 0) + (i > 2 ? .1 : 0), f = a - Math.floor(a); return [f < .5 ? Math.sin(f * TAU) : 0, f < .5 ? Math.cos(f * TAU) * .5 : -.5 + (f - .5) * 2]; };
  const down = (i) => (i === STAY ? 0 : n ? was[i] && clock < RISE[i] ? 1 : 0 : held ? 0 : clock > SIT[i] ? 1 : 0);
  // 바닥의 실: 앉은 음표의 무게만큼 처지고, 걷는 자리에서 환해요. 한 번도 끊어지지 않아요
  const floor = (x) => { let y = 0, b = 0; for (let i = 0; i < 6; i++) { const g = Math.exp(-(((x - HX[i]) / .85) ** 2)), [h] = step(i); y -= g * (.34 * cl(sit[i].v, 0, 1.2) + .08 * walk[i].v * (h < .02 ? 1 : 0)); b = Math.max(b, g * (1 - cl(sit[i].v))); } return [FLOOR + y + hop.reduce((s, q, i) => s + q.v * .10 * Math.exp(-(((x - HX[i]) / 1.1) ** 2)), 0), b]; };
  // 이름표가 걸린 자리: 걷는 음표들이 저마다 실로 들고 있다가, 하나씩 앉을 때마다 실이 풀려 내려오고 남은 음표 쪽으로 옮겨 가요
  const knot = () => { let w = 0, x = 0; sit.forEach((s, i) => { const g = 1 - cl(s.v) + .02; w += g; x += g * HX[i]; }); return [x / w, FLOOR - .62 - .34 * (1 - w / 6.12), .62]; };
  return {
    src: new URL('./img/score.webp', import.meta.url).href, sheets, drop: 11, at: [0, .15, 0], lamp: [-3.5, 5.5, 7.5],
    build(mk) { song = mk(P.song.r, 36, 4); song.depth = .24; sheets.push(song); KIND.forEach((k) => { const s = mk(P[k].r, 2, 6); s.depth = .26; S.push(s); sheets.push(s); }); },
    cam: (port) => ({ at: [0, port ? -.5 : 0, 0], size: port ? [11.4, 10.6] : [11.0, 10.4], a: -.10, e: .02, bg: mixbg(air.v) }),
    say(m, hold) { n = m; held = !!hold; clock = 0; air.to = m ? 1 : .55; fan.to = m || hold ? 0 : 1; wave.to([[0, 1], [.5, .55]]); if (m) was = sit.map((s) => s.v > .5); },
    // 건드리면 가까운 음표가 고개를 들었다가 다시 기대요. 걷던 음표는 깡충 뛰어요
    poke(p) { hx = p[0]; hop.forEach((s, i) => { s.y += 7 * Math.exp(-(((HX[i] - hx) / 1.2) ** 2)); }); wave.s.forEach((s) => { s.y += 1.6; }); },
    step(dt, t, st) { still = st; T = st ? 2.4 : t; clock += st ? 0 : dt; if (st) { sit.forEach((s, i) => s.snap(i === STAY ? 0 : n ? 0 : held ? 0 : 1)); walk.forEach((s, i) => s.snap(1 - sit[i].v)); hop.forEach((s) => s.snap(0)); air.snap(air.to); fan.snap(fan.to); wave.end(); ph = .22; return; }
      sit.forEach((s, i) => { s.to = down(i); s.step(dt); walk[i].to = s.to || (n && was[i] && clock < RISE[i] + .5) ? 0 : 1; walk[i].step(dt); }); hop.forEach((s) => s.step(dt)); air.step(dt); fan.step(dt); wave.step(dt); ph += dt * (n ? .74 : .52); },
    pose() {
      const b = P.song.b, hw = (b[2] - b[0]) / 2 * K * .94, hh = (b[3] - b[1]) / 2 * K * .94, a = still ? .10 : .10 + .16 * wave.v; song.shape((u, v, o) => { const x = (u * 2 - 1) * hw, y = (1 - v * 2) * hh, w = x * .9 - T * .75; o[0] = x; o[1] = 3.15 + x * .05 + y + a * Math.sin(w); o[2] = .1 + a * 1.4 * Math.cos(w + .7); }); song.lit = mix(.56, .74, air.v);
      S.forEach((s, i) => { const k = KIND[i], q = P[k].b, sq = sit[i].v, w = walk[i].v, [h, l] = step(i), sc = K * 2.25 * (i === STAY ? 1.06 : 1), breathe = still ? 0 : Math.sin(T * .8 + i * 1.7) * .025, jump = hop[i].v * .14, r = LEAN[i] * sq * (1 - .35 * cl(jump * 2)) + breathe * (1 + sq) + l * .26 * w, c = Math.cos(r), d = Math.sin(r), top = q[3] - 6, y0 = floor(HX[i])[0] + .10 + h * .52 * w + Math.max(0, jump) * (1 - .7 * sq), x0 = HX[i] - .54 * Math.sign(LEAN[i]) * sq, H = (y) => (top - y) * sc * (1 - .08 * w * (h < .02 ? 1 : 0));
        s.shape((u, v, o) => { const x = (mix(q[0], q[2], u) - MID[k]) * sc, y = H(mix(q[1], q[3], v)); o[0] = x0 + x * c + y * d; o[1] = y0 - x * d + y * c; o[2] = .5 + .2 * (i % 2) + .06 * Math.cos((u - .5) * 3); }); const y = H(q[1] + 3); tops[i] = { p: [x0 + y * d, y0 + y * c, .5 + .2 * (i % 2)], b: .62 * (1 - .97 * cl(sq)), x: .1, n: 2 }; feet[i] = [x0, y0]; s.lit = mix(1.22, .50, cl(sq)) * mix(.9, 1, air.v); });
    },
    pins() { const v = song.v, w = song.nx + 1, at = (i) => [v[i * 6], v[i * 6 + 1], v[i * 6 + 2]]; return [{ p: at(1), b: .6 }, { p: at(w - 2), b: .6 }, ...tops]; },
    string() { const N = 34, L = []; for (let i = 0, x = -6.4, [y, b] = floor(x); i < N; i++) { const x1 = -6.4 + 12.8 * (i + 1) / N, [y1, b1] = floor(x1), e = sm(6.4, 4.6, Math.abs((x + x1) / 2)); for (const o of [-.024, 0, .024]) L.push({ p: [x, y + o, .62], q: [x1, y1 + o, .62], b: (.62 + .85 * (b + b1) / 2) * (n ? 1.45 : 1) * e }); x = x1; y = y1; b = b1; } if (fan.v > .02) { const k = knot(), e = cl(fan.v); feet.forEach((f, i) => { const g = 1 - cl(sit[i].v * 1.6); if (g > .02) L.push({ p: [f[0], f[1], .62], q: [mix(f[0], k[0], e), mix(f[1], k[1], e), .62], b: g * cl(e * 3) }); }); } return L; },
    names: [['통주저음', knot, 0]], // 앉는 음표가 무엇인지
    gain: () => 1.15, spot: () => [HX[STAY], -1.2, .8], notes: () => (n ? [38, 45, 50, 43, 47, 50] : [50, 47, 45, 43, 42, 38]),
  };
};
const mixbg = (a) => [mix(.010, .018, a), mix(.011, .015, a), mix(.016, .013, a)];
