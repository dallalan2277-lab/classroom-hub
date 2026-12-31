// 실 오선 위를 걷는 음표: 첫 시안 (가)의 '에어 뒤' 장면을 그대로 옮겼어요(lab/reading/a/score.js). 구도, 걸음, 빠르기, 색의 수를 바꾸지 않아요.
// 오선은 팽팽한 줄, 음표는 실 뭉치. 꼬리로 이은 낮은 음표 한 쌍이 두 다리로 걸어요. 판화에서 이리로 넘어오는 일은 score.js와 strings.js가 해요. 여기서 달라진 것은 끝의 thin, feet와 say의 wait뿐이에요.
import { cl, mix, rnd, sm, PI } from '../js/shape.js'; import { Pen } from './pen.js'; import { Row, Sp, TAU } from './stage.js';
const AX = [[.2, .95, .24], [.86, -.3, .4], [-.5, .5, .7]], S = .62, LO = -2.75, HI = 2.55, IV = [1, .90, .74], AM = [1, .66, .34], GO = [1, .78, .46], TEAL = [.40, .82, .74], FILL = [.42, .95, .84], LEG = 3.35 * S;
const WALK = [-1, 0, 1, 2, 1, 0, -1, -2, 0, 1, 3, 2, 1, -1, 0, 2], SONG = [1, 2, 4, 3, 5, 4, 2, 3, 1, 2, 0, 1, 3, 5, 4, 2], STEP = 1.34, GAP = 1.62; // 오선의 칸으로 센 자리
export default (N) => {
  const pen = new Pen(N); let k = 0, time = 0, still = false, wide = false, hop = new Sp(0, 11, .3), leap = new Sp(0, 9, .3);
  const R = { tangle: new Row(2, 1, { w: 1.7, z: 1 }), wake: new Row(4, 0, { lag: .28, w: 4.2, z: .42 }), go: new Row(2, 0, { w: 2.4, z: 1 }), fill: new Row(2, 0, { w: 2, z: 1 }), song: new Row(2, 0, { w: 2.4, z: 1 }), low: new Row(2, .25, { w: 2.2, z: 1 }), fly: new Row(2, 0, { w: 1.5, z: .8 }), up: new Row(2, 1, { w: 2.4, z: 1 }) };
  let ph = 0, sing = 0, X = 0; const land = [0, 0]; let lead = null, back = null; // 걸음, 노래, 지나온 길, 앞 쌍과 뒤 쌍의 발
  const pat = (L, i) => L[((i % L.length) + L.length) % L.length], yl = (p) => LO + p * S / 2, yh = (p) => HI + p * S / 2;
  // 둥근 음표 머리: 실뭉치처럼, 곧은 실이 둥근 겉을 여러 방향으로 스치며 감겨요
  const head = (n, x, y, z, a, sq, b, c, tilt = .42) => { const co = Math.cos(tilt), si = Math.sin(tilt), rx = .62 * S * (1 + .25 * sq) * a, ry = .45 * S * (1 - .35 * sq) * a; for (let i = 0; i < n; i++) { const h = i * 2.39996, w = 1 - 1.12 * (i + .5) / n, r = Math.sqrt(Math.max(0, 1 - w * w)), nx = Math.cos(h) * r, ny = Math.sin(h) * r, k = Math.floor((nx * .8 + ny * .6 + 1) * 1.5), A = AX[k % 3], tx = ny * A[2] - w * A[1], ty = w * A[0] - nx * A[2], tz = nx * A[1] - ny * A[0], tl = Math.hypot(tx, ty, tz) || 1, l = .60 / tl, s = cl(.36 - .30 * nx + .62 * ny + .34 * w); const p = (u) => { const X = (nx * .93 + tx * l * u) * rx, Y = (ny * .93 + ty * l * u) * ry; return [x + co * X - si * Y, y + si * X + co * Y, z + (w * .93 + tz * l * u) * ry]; }, P = p(-1), Q = p(1); pen.t(P[0], P[1], P[2], Q[0], Q[1], Q[2], b * (.05 + 1.35 * s * s) * (.7 + .6 * rnd(i, 4)), c, .9, .021 / Math.sqrt(pen.q)); } };
  const rod = (n, ax, ay, az, bx, by, bz, r, b, c, g = 0) => { for (let i = 0; i < n; i++) { const h = i / n * TAU, u = h + 1.9; pen.t(ax + Math.cos(h) * r, ay, az + Math.sin(h) * r, bx + Math.cos(u) * r, by, bz + Math.sin(u) * r, b * (.35 + .65 * cl(.5 + .6 * Math.sin(h + .9))), c, g, .019 / Math.sqrt(pen.q)); } };
  const beam = (n, ax, ay, az, bx, by, bz, b, c) => { for (let i = 0; i < n; i++) { const v = (i + .5) / n, d = -v * .46 * S; pen.t(ax, ay + d, az + .16 * Math.sin(v * PI), bx, by + d, bz + .16 * Math.sin(v * PI), b * (1.1 - .7 * v), c, .25, .022 / Math.sqrt(pen.q)); } };
  // 발의 자리: 앞발(f=1)이 먼저 내딛고 뒷발(f=0)이 따라와요. 한 바퀴(p가 1만큼)에 STEP만큼 나아가요
  const foot = (f, p, go) => { const c = p - (f ? 0 : .5), i = Math.floor(c), u = c - i, sw = cl(u / .56), e = sw * sw * (3 - 2 * sw), A = i * 2 + f; return { x: (f - .5) * GAP + (e - u - .22) * STEP * go, y: mix(yl(pat(WALK, A - 2)), yl(pat(WALK, A)), e) + Math.sin(PI * sw) * .40 * go, on: sw >= 1 ? Math.max(0, 1 - (u - .56) * 7) : 0, sw: sw < 1 ? 1 : 0 }; };
  // 낮은 음표 한 쌍. w: 누운 채 0, 일어서면 1
  const pair = (x0, w, b, c, nh, ns, nb, j) => {
    const go = R.go.v, F = [foot(0, ph + j * .5, go), foot(1, ph + j * .5, go)], H = hop.v * (j ? .6 : 1), br = still ? 0 : .035 * Math.sin(time * 1.5 + j) * (1 - go), e = cl(w, 0, 1.15), my = (F[0].y + F[1].y) / 2, mx = (F[0].x + F[1].x) / 2, bob = .10 * Math.sin(ph * TAU * 2 + 1.2) * go;
    const hy = my + LEG * (1 + br) + bob - .12 * Math.abs(H), sway = (still ? 0 : Math.sin(time * 1.1 + j * 2) * .06 * (1 - go)) + .16 * go; const T = [0, 1].map((f) => { const q = F[f], tap = f && !still ? Math.max(0, Math.sin(time * 2.6 + j)) ** 6 * .16 * (1 - go) * (e > .9 ? 1 : 0) : 0; return { fx: x0 + q.x, fy: q.y + Math.max(0, H) * .8 + tap, sq: q.on * .8 * go - q.sw * .15 * go + Math.max(0, -H) * .5 }; });
    T.forEach((q, f) => { const hx = x0 + mx + (f - .5) * GAP * .94 + sway + .56 * S, h2 = hy + Math.max(0, H) * .9 + (q.fy - my) * .30, lx = q.fx + LEG * .98 + .3, ly = q.fy + .10 + f * .12; q.tx = mix(lx, hx, e); q.ty = mix(ly, h2, Math.sin(cl(e, 0, 1.2) * PI / 2)); });
    T.forEach((q) => { head(nh, q.fx, q.fy, 0, 1.2, q.sq, b, c, mix(.12, .40, cl(e))); rod(ns, q.fx + .60 * S, q.fy + .16 * S, .05, q.tx, q.ty, .05, .042, b * 1.1, c, 0); }); beam(nb, T[0].tx - .03, T[0].ty, .05, T[1].tx + .03, T[1].ty, .05, b * 1.25 * cl(e * 1.4 - .3), c); return T;
  };
  const songY = (s) => { const i = Math.floor(s), u = s - i, e = sm(.55, 1, u); return mix(yh(pat(SONG, i)), yh(pat(SONG, i + 1)), e); };
  const flyY = (s, f) => songY(s) + f * (1.0 + .95 * Math.sin(s * .9) + .35 * Math.sin(s * 2.1)), note = { x: 0, y: 0 };
  const draw = () => {
    const { n } = { n: (x) => pen.n(x) }, tan = R.tangle.v, low = R.low.v, sg = R.song.v, fly = R.fly.v, L = 9.5, go = R.go.v;
    // 오선: 처음에는 여러 목소리처럼 뒤엉켜 있다가 가지런해져요
    for (let s = 0; s < 2; s++) for (let l = 0; l < 5; l++) { const m = n(26), y = (s ? HI : LO) + (l - 2) * S, b = s ? mix(.16, .30, sg) : mix(.05, .32, low); for (let i = 0; i < m; i++) { const r = rnd(i + l * 40 + s * 300, 3) - .5, r2 = rnd(i + l * 40 + s * 300, 5) - .5, tw = tan * (s ? 1 : .25), a = r * 1.5 * tw + (still ? 0 : Math.sin(time * .5 + i) * .05 * tw), y0 = y + r2 * 3.4 * tw + (i / m - .5) * .012, x0 = (wide ? -9 : -5.9) + 3.6 * (i / m) ** 1.5; pen.t(x0, y0 + a * (x0 - 1) * .55, r * .5 * tw, L, y0 + a * L * .5, -r * .5 * tw, b * (1 - .35 * tw) * .95, s ? IV : mixv(IV, TEAL, .35), .12, .010); } }
    // 노래하는 음표
    const y = flyY(sing, fly), dy = (flyY(sing + .12, fly) - y) * 1.6, tilt = cl(dy, -.7, .7) * .5 + (still ? 0 : .06 * Math.sin(time * 1.7)), lv = leap.v, puff = still ? 0 : .06 * Math.sin(time * 3.1), up = R.up.v, Nx = -.2, Ny = y + lv * .8, b = mix(.45, 1.25, sg), c0 = Math.cos(tilt), s0 = Math.sin(tilt), P = (u, v) => [Nx + u * c0 + v * s0, Ny - u * s0 + v * c0]; note.x = Nx; note.y = Ny;
    head(n(230), Nx, Ny, .15, 1.28 * up, puff - Math.min(0, lv) * .5, b, IV, .42 - tilt * .5); const a = P(.70 * S, .2 * S), t = P(.70 * S, LEG * 1.05 * up); rod(n(9), a[0], a[1], .15, t[0], t[1], .15, .045, b * 1.1, IV, 0);
    // 깃발: 노래하는 숨에 날려요
    { const m = n(46); for (let i = 0; i < m; i++) { const u = (i + .5) / m, w = still ? .3 : Math.sin(time * 2.4 - u * 2.6), q0 = P(.70 * S, LEG * 1.05 * up - u * 1.15 * S), r = (1.25 - .35 * u) * S * (1 + .3 * fly), q1 = [q0[0] - (.45 + .45 * u) * r * (fly > .3 ? 1 : -1) * mix(1, 1.5, fly), q0[1] - r * (.95 - .55 * u * 1) + w * .12]; pen.t(q0[0], q0[1], .15, q1[0], q1[1], .15 + w * .25, b * (.95 - .5 * u), mixv(IV, GO, u), -1.0, .022 / Math.sqrt(pen.q)); } }
    // 노래가 지나온 길: 곧은 실이 길을 스치며 잇달아 놓여요
    { const m = n(330), len = mix(2.4, wide ? 5.6 : 4.1, fly); for (let i = 0; i < m; i++) { const u = (i + .5) / m, s = sing - u * len, x = Nx - .5 - u * len * 1.45, y0 = flyY(s, fly) - .05, sl = (flyY(s + .05, fly) - flyY(s - .05, fly)) / .145, h = .34 + .25 * u, of = (rnd(i, 8) - .5) * (.05 + .34 * u * u) * (1 + fly); pen.t(x - h, y0 - sl * h + of, .1 - of, x + h, y0 + sl * h + of, .1 + of, sg * .62 * (1 - u) ** 1.3, mixv(IV, GO, u), 1.4, .013 / Math.sqrt(pen.q)); } }
    // 걷는 낮은 음표: 앞선 한 쌍이 주인공, 뒤에 한 쌍이 따라와요
    const w = R.wake, B = mix(.22, 1.3, low), T = pair(1.35, w.s[0].v, B, mixv(IV, GO, .55), n(200), n(8), n(13), 0); back = pair(-2.5, w.s[2].v, B * .40, mixv(AM, IV, .35), n(130), n(7), n(11), 1); lead = T;
    // 화음: 한 걸음마다 그 위로 실다발이 비틀리며 올라와 빈 가운데를 채우고, 왼쪽으로 물러나요
    const C = 5, bottom = LO + 2.35 * S; for (let j = 0; j < C; j++) { const s0 = Math.floor(ph) - j, age = ph - s0, x = 1.75 + (s0 - ph) * STEP, f = R.fill.v * sm(0, .5, age) * (1 - sm(C - 1.9, C - .2, age)), rise = sm(0, .85, age), top = mix(bottom + .05, HI - 2.7 * S + (pat(SONG, s0) - 2) * .12, rise), m = n(46), z = -.5; for (let i = 0; i < m; i++) { const h = i / m * TAU, u = h + 2.2 * rise, r0 = .06, r1 = .26, li = .35 + .65 * cl(.5 + .7 * Math.sin((h + u) / 2 + 2.3)); pen.t(x + Math.cos(h) * r0, bottom, z + Math.sin(h) * r0, x + Math.cos(u) * r1, top, z + Math.sin(u) * r1, f * .62 * li, mixv(GO, FILL, .7), -.9, .016 / Math.sqrt(pen.q)); } for (let h = 0; h < 3; h++) { const y0 = mix(bottom, HI - 2.9 * S, (h + .55 + .3 * ((pat(WALK, s0 + h * 3) & 1) - .5)) / 3); head(n(62), x, Math.min(top, y0), z + .35, .98, 0, f * 1.05 * sm(.12 * h, .4 + .2 * h, age), FILL); } }
    // 마디줄이 지나가요
    for (let j = 0; j < 3; j++) { const D = STEP * 4, x = ((j * D - X) % (3 * D) + 3 * D) % (3 * D) - 1.5 * D, m = n(12), e = cl(1.4 - Math.abs(x) / 6.5); for (const [y0, b0] of [[LO, low], [HI, sg]]) for (let i = 0; i < m; i++) pen.t(x + i * .004, y0 - 2 * S, 0, x + i * .004, y0 + 2 * S, 0, .16 * e * b0 * (1 - tan), IV, .5, .012); }
    pen.end(0, 0, 0); return T;
  };
  const mixv = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
  pen.first = true; pen.begin(new Float32Array(N * 12)); draw(); pen.first = false;
  return {
    w: pen.w, lag: (i) => (i / N) * .7,
    cam: (port) => (wide = port, { at: [-.15, (port ? .55 : .15) + (port ? 1.0 : .25) * R.fly.v, 0], size: port ? [10.4, 10.4] : [11.4, 10.6], a: -.20, e: .02, bg: [.010, .017, .019] }),
    say(m, wait = 0) { k = m; const p = (o) => { for (const q in o) R[q].to(o[q]); };
      if (m === 0) p({ tangle: [[1.6, 0]], wake: 0, go: 0, fill: 0, song: [[1.2, 1]], low: .12, fly: 0, up: [[0, .55], [1.7, 1]] });
      if (m === 1) p({ tangle: 0, wake: [[.5, 1]], go: 0, fill: 0, song: .35, low: 1, fly: 0, up: 1 });
      if (m === 2) p({ tangle: 0, wake: 1, go: wait ? [[wait, 1]] : 1, fill: [[wait + .4, 1]], song: .35, low: 1, fly: 0, up: 1 });
      if (m === 3) p({ tangle: 0, wake: 1, go: 1, fill: .62, song: 1, low: .72, fly: 1, up: 1 }); },
    // 건드리면 가까운 음표가 폴짝 뛰어요
    poke(P) { if (P[1] > .6 || k === 0) leap.y += 9; else hop.y += 10; },
    step(dt, t, st) { still = st; time = t; if (st) { for (const m in R) R[m].end(); ph = k > 1 ? 4.72 : 0; sing = [2.3, 2.3, 4.6, 9.2][k]; hop.snap(0); leap.snap(0); X = ph * STEP; return; } for (const m in R) R[m].step(dt); hop.step(dt); leap.step(dt); if (R.go.v < .02 && R.go.s[0].to === 0) ph += (Math.round(ph) - ph) * Math.min(1, dt * 3); ph += dt * .62 * R.go.v; sing += dt * .78 * mix(.55, 1, R.song.v); X = ph * STEP; },
    pose(B) { pen.begin(B); draw(); },
    // 실의 수를 바꿔요(느린 기기). 걸음과 노래는 하던 데서 이어져요
    thin(M) { if (M === N) return; N = pen.N = M; pen.q = M / 2800; pen.w = this.w = new Float32Array(M); pen.first = true; pen.begin(new Float32Array(M * 12)); draw(); pen.first = false; },
    // 네 발의 자리 [뒤 쌍 둘, 앞 쌍 둘]. 종이 음표가 이 자리로 와서 실로 풀려요
    feet: () => [...back, ...lead].map((q) => [q.fx, q.fy]),
    spot: () => k === 0 ? [note.x, note.y, .1] : [1.05, LO + 1, .1],
    notes: () => k === 0 || k === 3 ? [62, 64, 67, 66, 69, 67] : [38, 40, 42, 43, 45, 42],
  };
};
