// (가) 자리 3의 가수: 이름도 얼굴도 없는 사람. 허리와 어깨와 손끝의 둥근 자리를 곧은 실로 이어, 몸짓만으로 마음을 보여 줘요.
import { L, N3, PI, cl, dot, mix, rnd, sm } from '../../../js/shape.js'; import { Pen } from '../pen.js'; import { Row, Sp, TAU } from '../stage.js';
const IV = [1, .90, .74], AM = [1, .70, .40], GO = [1, .78, .46], DYE = [.34, .11, .20], D = PI / 180, FLOOR = -4.35;
const mixv = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// 자세: 허리·가슴·머리가 앞으로 숙는 정도 p, 옆으로 기우는 정도 l, 몸의 높이 y, 치마 폭 sk, 도는 각 yaw, 팔(위팔 높이·방향, 아래팔 높이·방향) 오른팔 r 왼팔 s
const POSE = [
  { p1: .02, p2: .02, p3: .02, l1: 0, l3: -.06, y: 0, sk: 1, yaw: -.42, sh: 0, r1: 28, r2: 44, r3: 84, r4: 112, s1: 30, s2: 40, s3: 88, s4: 118, g: 1, open: .35, hue: .32 },
  { p1: .22, p2: .62, p3: 1.02, l1: .02, l3: .06, y: -.50, sk: .80, yaw: -1.12, sh: .22, r1: 44, r2: 62, r3: 166, r4: 130, s1: 22, s2: 74, s3: 142, s4: 146, g: .9, open: .02, hue: 1 },
  { p1: -.10, p2: -.20, p3: -.34, l1: 0, l3: -.04, y: .16, sk: 1.22, yaw: -.26, sh: .10, r1: 112, r2: 8, r3: 140, r4: 14, s1: 106, s2: 6, s3: 134, s4: 10, g: 1.3, open: 1, hue: .04 },
  { p1: .07, p2: .03, p3: .10, l1: .04, l3: -.22, y: 0, sk: 1.05, yaw: -.52, sh: .02, r1: 28, r2: 30, r3: 56, r4: 80, s1: 72, s2: 40, s3: 96, s4: 50, g: 1.1, open: .55, hue: .4 },
];
const SPEED = { p1: 3.0, p2: 2.7, p3: 2.3, l1: 3, l3: 2.2, y: 3, sk: 2.2, yaw: 2.1, sh: 3.4, r1: 2.9, r2: 2.7, r3: 2.4, r4: 2.3, s1: 2.6, s2: 2.5, s3: 2.2, s4: 2.1, g: 2, open: 2, hue: 1.6 };
export default (N) => {
  const pen = new Pen(N), P = {}; for (const m in SPEED) P[m] = new Sp(POSE[0][m], SPEED[m], m[0] === 'g' || m === 'hue' ? 1 : .62);
  let k = 0, time = 0, still = false; const nudge = new Sp(0, 7, .22), turn = new Sp(0, 3.4, .5), head0 = { c: [0, 3, 0] };
  const sq = () => Math.sqrt(pen.q);
  // 몸의 한 자리: 가운데 c, 오른쪽 r, 위 u, 앞 f
  const frame = (c, u, yaw) => { const y0 = [Math.cos(yaw), 0, -Math.sin(yaw)], f = N3(X(y0, u)), r = N3(X(u, f)); return { c, u, r, f }; };
  const on = (F, a, rx, rz, dy = 0) => { const x = Math.cos(a) * rx, z = Math.sin(a) * rz; return [F.c[0] + F.r[0] * x + F.f[0] * z + F.u[0] * dy, F.c[1] + F.r[1] * x + F.f[1] * z + F.u[1] * dy, F.c[2] + F.r[2] * x + F.f[2] * z + F.u[2] * dy]; };
  const nrm = (F, a) => { const x = Math.cos(a), z = Math.sin(a); return [F.r[0] * x + F.f[0] * z, F.r[1] * x + F.f[1] * z, F.r[2] * x + F.f[2] * z]; };
  const lite = (n) => { const d = Math.max(0, dot(n, L) * .85 + .22), b = cl(n[2] * 1.4 + .75); return (.05 + 1.15 * d ** 1.7) * b; };
  // 둥근 두 자리를 잇는 실의 겉. tw만큼 비틀려 허리가 잘록해져요
  const tube = (n, A, a, B, b, tw, br, c, { g = 0, w = .02, fold = 0, a0 = 0, a1 = TAU, dy = 0, rag = 0 } = {}) => { for (let i = 0; i < n; i++) { const h = a0 + (i + .5) / n * (a1 - a0), h2 = h + tw, m = 1 + fold * Math.cos(h * 11 + 1), p = on(A, h, a[0], a[1], rag * (rnd(i, 21) - .8)), q = on(B, h2, b[0] * m, b[1] * m, dy + rag * (rnd(i, 22) - .2) * .8), v = lite(N3(add(nrm(A, h), nrm(B, h2)))) * (1 + fold * 3.2 * Math.cos(h * 11 + 1)); pen.t(p[0], p[1], p[2], q[0], q[1], q[2], br * v, c, g, w / sq()); } };
  const ball = (n, F, rx, ry, rz, br, c, bias = 0) => { for (let i = 0; i < n; i++) { const h = i * 2.39996, y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = Math.cos(h) * r, b = Math.sin(h) * r, t = N3([-b * .9 + a * y * bias, -r * bias, a * .9 + b * y * bias]), l = .55, q = (s) => { const x = (a * .95 + t[0] * l * s) * rx, yy = (y * .95 + t[1] * l * s) * ry, z = (b * .95 + t[2] * l * s) * rz; return [F.c[0] + F.r[0] * x + F.u[0] * yy + F.f[0] * z, F.c[1] + F.r[1] * x + F.u[1] * yy + F.f[1] * z, F.c[2] + F.r[2] * x + F.u[2] * yy + F.f[2] * z]; }, A = q(-1), B = q(1), nn = N3([F.r[0] * a + F.u[0] * y + F.f[0] * b, F.r[1] * a + F.u[1] * y + F.f[1] * b, F.r[2] * a + F.u[2] * y + F.f[2] * b]); pen.t(A[0], A[1], A[2], B[0], B[1], B[2], br * lite(nn), c, .8, .018 / sq()); } };
  // 머리의 겉에 놓을 자리(미리 골라 둬요): 얼굴은 위아래로 고운 결, 머리카락은 쪽을 향해 빗은 결
  const zone = (n, ok) => { for (let M = n; ; M = Math.ceil(M * 1.06)) { const L = []; for (let i = 0; i < M; i++) { const h = i * 2.39996, y = 1 - 2 * (i + .5) / M, r = Math.sqrt(1 - y * y), a = Math.cos(h) * r, b = Math.sin(h) * r; if (ok(a, y, b)) L.push([a, y, b]); } if (L.length >= n) return L.slice(0, n); } }, hairy = (y, b) => b < .10 + .95 * Math.max(0, y - .18) - .35 * Math.max(0, -y);
  const FACE = zone(pen.n(236), (a, y, b) => !hairy(y, b)), HAIR = zone(pen.n(230), (a, y, b) => hairy(y, b) && y > -.62);
  const skin = (list, F, R, to, l, br, c, w, mess) => { let j = 0; for (const [a, y, b] of list) { const e = (rnd(j++, 12) - .5) * mess; let t = [to[0] - a + e * 3, to[1] - y, to[2] - b - e]; const d = t[0] * a + t[1] * y + t[2] * b; t = N3([t[0] - a * d, t[1] - y * d, t[2] - b * d]); const q = (s) => { const x = (a * .95 + t[0] * l * s) * R[0], yy = (y * .95 + t[1] * l * s) * R[1] * (y < 0 ? 1.06 : 1), z = (b * .95 + t[2] * l * s) * R[2]; return [F.c[0] + F.r[0] * x + F.u[0] * yy + F.f[0] * z, F.c[1] + F.r[1] * x + F.u[1] * yy + F.f[1] * z, F.c[2] + F.r[2] * x + F.u[2] * yy + F.f[2] * z]; }, A = q(-1), B = q(1), n = N3([F.r[0] * a + F.u[0] * y + F.f[0] * b, F.r[1] * a + F.u[1] * y + F.f[1] * b, F.r[2] * a + F.u[2] * y + F.f[2] * b]); pen.t(A[0], A[1], A[2], B[0], B[1], B[2], br * (.10 + lite(n)) * cl(n[2] * 3 + .6), c, .7, w / sq()); } };
  const draw = () => {
    const n = (x) => pen.n(x), v = {}; for (const m in P) v[m] = P[m].v; const br = still ? .3 : Math.sin(time * 1.35), sway = still ? 0 : Math.sin(time * .62), nd = nudge.v, yaw = v.yaw + turn.v + sway * .03, G = v.g;
    const dir = (p, l) => { const a = Math.sin(p), b = Math.cos(p); return N3([Math.sin(l) + a * Math.sin(yaw), b * Math.cos(l), a * Math.cos(yaw)]); };
    const p1 = v.p1 - nd * .10, p2 = v.p2 - br * .035 - nd * .16, p3 = v.p3 - br * .02 + nd * .20, l1 = v.l1 + sway * .022, l2 = l1 * 1.3, l3 = v.l3 + sway * .03;
    const hem = frame([0, FLOOR, 0], [0, 1, 0], yaw + sway * .02), W = frame([Math.sin(p1) * Math.sin(yaw) * -.35, .15 + v.y, Math.sin(p1) * Math.cos(yaw) * -.35], dir(p1, l1), yaw), C = frame(add(W.c, dir((p1 + p2) / 2, l2), 1.62 + br * .03), dir(p2, l2), yaw), K = frame(add(C.c, C.u, .62), N3(add(C.u, dir(p3, l3))), yaw), H = frame(add(K.c, dir(mix(p2, p3, .6), l3), .76), dir(p3, l3), yaw - .1); head0.c = H.c; head0.w = W.c;
    const joy = mixv(GO, IV, .5), silk = mixv(joy, DYE, v.hue * .60), deep = mixv(AM, DYE, .35 + v.hue * .5);
    // 치마: 허리에서 바닥까지 한 가닥씩, 비틀려 종 모양으로 퍼져요
    const s = v.sk * (1 + .015 * br); tube(n(400), W, [.66, .50], hem, [2.75 * s, 2.15 * s], .95, 1.25 * G, silk, { g: -.35, w: .026, fold: .10 }); tube(n(150), W, [.60, .46], hem, [2.35 * s, 1.8 * s], -.8, .55 * G, deep, { g: -.6, w: .020, fold: .05 });
    // 겉치마: 허리 옆에서 부풀어 뒤로 넘어가요
    { const m = frame(add(W.c, [0, -1, 0], 1.55), N3(add(W.u, [0, 1, 0], 1.2)), yaw); tube(n(200), W, [.68, .52], m, [1.78 * s, 1.25 * s], .55, 1.35 * G, mixv(silk, IV, .35), { g: -.2, w: .024, fold: .16, a0: PI * .62, a1: PI * 2.38 }); }
    // 몸통: 허리에서 가슴으로, 앞은 뾰족하게 모여요
    tube(n(200), W, [.60, .47], C, [.96, .62], 1.05, 1.45 * G, mixv(IV, silk, .35), { g: .3, w: .022 }); { const m = n(44); for (let i = 0; i < m; i++) { const u = (i + .5) / m - .5, q = on(C, PI / 2 - u * 1.9, .95, .62, .02), p = on(W, PI / 2 - u * .30, .62, .56, -.32); pen.t(q[0], q[1], q[2], p[0], p[1], p[2], .95 * G * lite(N3(add(C.f, C.r, u * 1.2))), IV, -.5, .018 / sq()); } }
    // 목과 어깨, 어깨를 두른 깃
    const up = add(C.c, C.u, .30 + v.sh * .5), Y = frame(up, C.u, yaw); tube(n(70), C, [.98, .60], frame(add(C.c, C.u, .52 + v.sh * .3), C.u, yaw), [.34, .28], .5, 1.0 * G, IV, { w: .018 }); tube(n(44), frame(add(C.c, C.u, .45), C.u, yaw), [.19, .18], frame(add(H.c, H.u, -.28), H.u, yaw), [.135, .135], .7, .8 * G, IV, { w: .016 });
    tube(n(120), Y, [.60, .42], C, [1.22, .82], .22, 1.5 * G, IV, { g: .1, w: .018, fold: .07, dy: -.10 });
    // 머리: 얼굴은 비워 두고, 뒤로 빗어 올려 쪽진 머리
    skin(FACE, H, [.40, .54, .45], [0, 1.6, .4], .24, .50 * G, [1, .84, .64], .125, .25); const hair = mixv(AM, deep, .30); skin(HAIR, H, [.47, .60, .54], [0, .9, -1.5], .46, 1.2 * G, hair, .026, .35); ball(n(80), frame(add(add(H.c, H.u, .40), H.f, -.60), H.u, yaw), .27, .25, .27, 1.15 * G, hair, .5);
    // 팔: 위팔은 부푼 소매, 팔꿈치의 레이스, 아래팔, 손가락
    const hands = [], arms = []; for (const e of [1, -1]) { const r = e > 0, a1 = (r ? v.r1 : v.s1) * D, z1 = (r ? v.r2 : v.s2) * D, a2 = (r ? v.r3 : v.s3) * D + br * .03, z2 = (r ? v.r4 : v.s4) * D, arm = (a, z) => N3(add(add([-C.u[0] * Math.cos(a), -C.u[1] * Math.cos(a), -C.u[2] * Math.cos(a)], C.r, e * Math.sin(a) * Math.cos(z)), C.f, Math.sin(a) * Math.sin(z)));
      const S = add(add(C.c, C.r, e * .86), C.u, .22 + v.sh), d1 = arm(a1, z1), E = add(S, d1, 1.42), d2 = arm(a2, z2), H1 = add(E, d2, 1.36), lie = (c, d) => { const f = N3(X(d, Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), rr = X(f, d); return { c, u: d, r: rr, f }; }, F0 = lie(S, d1), F1 = lie(E, d1), F2 = lie(E, d2), F3 = lie(H1, d2);
      tube(n(84), F0, [.27, .27], F1, [.38, .38], .95, 1.25 * G, mixv(silk, IV, .2), { w: .021, fold: .06, rag: .34 }); { const m = n(72); for (let i = 0; i < m; i++) { const h = i / m * TAU, p = on(F1, h, .30, .30), o = nrm(F1, h), q = add(add(add(p, o, .36), d1, .30), [0, -1, 0], .36 + .05 * Math.sin(h * 9)); pen.t(p[0], p[1], p[2], q[0], q[1], q[2], 1.35 * G * (.25 + .75 * lite(N3(o))), IV, -.4, .017 / sq()); } }
      tube(n(40), F2, [.17, .17], F3, [.095, .095], .9, 1.35 * G, IV, { w: .017 }); { const m = n(30), f = mix(.35, 1, v.open); for (let i = 0; i < m; i++) { const j = i % 5, u = (j - 2) / 2, d = N3(add(add(d2, F3.r, u * .42 * f), F3.f, .16 - .10 * f)), p = add(H1, F3.r, u * .07), q = add(p, d, .44 - Math.abs(u) * .09 - (j === 0 ? .06 : 0)); pen.t(p[0] + rnd(i, 1) * .02, p[1], p[2], q[0], q[1], q[2] + rnd(i, 2) * .02, 1.3 * G, IV, -.3, .020 / sq()); } }
      hands.push(H1); arms.push([S, E, H1]); }
    // 숄: 팔에서 등 뒤 바닥까지 걸친 실. 팔을 모으면 닫히고, 벌리면 부채처럼 퍼져요
    arms.forEach(([S, E, H1], j) => { const e = j ? -1 : 1, m = n(210); for (let i = 0; i < m; i++) { const u = (i + .5) / m, t = u * 2, p0 = t < 1 ? add(S, add(E, S, -1), t) : add(E, add(H1, E, -1), t - 1), p = add(p0, hem.f, -.16), sp = v.open, a = -PI / 2 + e * mix(.12, mix(.5, 1.5, sp), u), q = on(hem, a, mix(2.0, 3.5, sp * u) * s, mix(1.7, 1.5, sp) * s, .02 + (.25 + .9 * rnd(i, 6) ** 2) * mix(1, .7, sp)), w = still ? 0 : Math.sin(time * .9 + u * 4 + j) * .07; pen.t(p[0], p[1], p[2], q[0] + w, q[1], q[2], mix(.16, .62, sp) * G * (.5 + .5 * Math.sin(u * 17 + j) ** 2) * mix(1.1, .55, u), mixv(DYE, joy, cl(1 - v.hue) * .75), -.9, .022 / sq()); } });
    // 발밑의 빛
    { const m = n(36); for (let i = 0; i < m; i++) { const u = (i + .5) / m - .5; pen.t(u * 7 - 1.4, FLOOR - .03, u * u * 4 + 1.4 * Math.cos(i), u * 7 + 1.4, FLOOR - .03, u * u * 4 + 1.4 * Math.cos(i), .10 * G * (1 - 2 * Math.abs(u)), AM, 2, .02); } }
    pen.end(0, 0, 0);
  };
  pen.first = true; pen.begin(new Float32Array(N * 12)); draw(); pen.first = false; const used = pen.i;
  return {
    w: pen.w, lag: (i) => i / N * .7, used,
    cam: (port) => ({ at: [0, -.05, 0], size: port ? [9.6, 10.2] : [9.8, 10.4], a: 0, e: .05, bg: [.020, .010, .018] }),
    say(m) { k = m; for (const q in P) P[q].to = POSE[m][q]; },
    // 건드리면 숨을 들이쉬며 그쪽으로 고개를 돌려요. 기쁠 때는 살짝 돌아요
    poke(p) { nudge.y += 4.4; turn.y += (p[0] > 0 ? 1 : -1) * (k === 2 ? 2.6 : 1.1); },
    step(dt, t, st) { still = st; time = t; if (st) { for (const q in P) P[q].snap(P[q].to); nudge.snap(0); turn.snap(0); return; } for (const q in P) P[q].step(dt); nudge.step(dt); turn.step(dt); },
    pose(B) { pen.begin(B); draw(); },
    spot: () => add(head0.w, [0, 1, .5]),
    notes: () => k === 1 ? [62, 61, 60, 59, 58, 57] : k === 2 ? [55, 62, 67, 74, 71, 79] : [55, 58, 62, 60, 65, 62],
  };
};
