// (가) 자리 1의 성당: 프롤로그의 산 카를로 성당과 같은 실. 등뼈를 따라 웅크리고, 기지개를 켜고, 물결쳐요.
import church from '../../../js/scenes/church.js'; import { F } from '../../../js/weave.js'; import { cl, mix, rnd } from '../../../js/shape.js'; import { body, G, H } from '../body.js';
export default (N) => {
  const ne = Math.round(N * .075), nb = N - ne, S = church.shapes.flat.make(nb), T = church.shapes.bent.make(nb), w = new Float32Array(N), q = N / 2800;
  for (let i = 0; i < nb; i++) w[i] = T.w[i];
  // 창에 켜지는 불: 위층 두 창이 눈이에요. 문 안쪽에는 옅은 불
  const E = []; for (let i = 0; i < ne; i++) { const door = i % 5 === 4, s = i % 2 ? 1 : -1, n = door ? Math.floor(ne / 5) : Math.ceil(ne * 4 / 5) / 2, j = door ? Math.floor(i / 5) : Math.floor((i - Math.floor((i + 1) / 5)) / 2), u = ((j + .5) / n * 2 - 1); const [cx, W, y0, h] = door ? [0, .86, G + .05, 1.7] : [3.82 * s, .43, .44, .93]; E.push({ x: cx + u * W, y0: y0, y1: y0 + h + W * Math.sqrt(Math.max(0, 1 - u * u)), u, door, r: rnd(i, 2) }); w[nb + i] = (door ? .05 : .034) / Math.sqrt(q); }
  const M = body(), { R } = M, o3 = M.o, bend = M.bend;
  const C0 = { at: [0, .35, 0], size: [14.6, 12.4], bg: [.012, .012, .021] };
  return {
    w, lag: (i) => i < nb ? (S[i * F + 1] - G) / H : 1,
    cam: (port) => ({ ...C0, a: R.a.v, e: -.17, far: R.far.v, size: port ? [13.0, 12.9] : C0.size }),
    say: M.say, poke: M.poke, step: M.step,
    pose(B, t) {
      const still = M.still, g0 = R.gain.v, dawn = R.dawn.v, duel = R.duel.v, tt = still ? 5.2 : t, d1 = 6.4 * Math.cos(tt * .33), d2 = -d1, dx = still ? -1.5 : 3.4 * Math.sin(tt * .42);
      for (let i = 0; i < nb; i++) { const o = i * F, u = cl((S[o + 1] - G) / H), kk = cl(R.k.at(u) * (still ? 1 : 1 - duel * (.30 - .30 * Math.cos(tt * .8 - u * 1.4 + Math.abs(S[o]) * .22))), -.2, 1.25);
        let x = mix(S[o], T[o], kk), y = mix(S[o + 1], T[o + 1], kk), z = mix(S[o + 2], T[o + 2], kk), h = mix(S[o + 3], T[o + 3], kk), a = mix(S[o + 4], T[o + 4], kk), b = mix(S[o + 5], T[o + 5], kk), c = mix(S[o + 6], T[o + 6], kk), l = h / (Math.hypot(a, b, c) || 1); a *= l; b *= l; c *= l;
        bend(x - a, y - b, z - c); const px = o3[0], py0 = o3[1], pz = o3[2]; bend(x + a, y + b, z + c); const ax = (o3[0] - px) / 2, ay = (o3[1] - py0) / 2, az = (o3[2] - pz) / 2, L = Math.hypot(ax, ay, az) || 1e-4;
        // 빛: 겹치는 두 빛(1), 고른 빛(2), 맞서는 빛과 어둠(3)
        const e1 = Math.exp(-(((x - d1) / 4.2) ** 2)), e2 = Math.exp(-(((x - d2) / 4.2) ** 2)), day = .10 + 1.25 * e1 + 1.25 * e2, dk = .10 + 2.1 * Math.exp(-(((x - dx) / 2.5) ** 2)), I = mix(S[o + 7] * 2.35, T[o + 7], cl(kk)) * g0 * mix(mix(1, day, dawn), dk, duel), m = dawn * (e2 - e1) * .5;
        B[o] = px + ax; B[o + 1] = py0 + ay; B[o + 2] = pz + az; B[o + 3] = L; B[o + 4] = ax / L; B[o + 5] = ay / L; B[o + 6] = az / L; B[o + 7] = I; B[o + 8] = 1; B[o + 9] = mix(S[o + 9], T[o + 9], cl(kk)) * (1 + .14 * m); B[o + 10] = mix(S[o + 10], T[o + 10], cl(kk)) * (1 + .75 * m); B[o + 11] = T[o + 11]; }
      const eye = Math.max(.06, M.eye());
      for (let i = 0; i < ne; i++) { const o = (nb + i) * F, e = E[i], op = e.door ? .55 + .45 * cl(R.eye.v) : eye, z0 = .1, y0 = e.y0 + (e.door ? 0 : .13 * e.u * e.u), y1 = y0 + (e.y1 - y0) * op; bend(e.x, y0, z0); const a = o3[0], b = o3[1], c = o3[2]; bend(e.x, y1, z0); const ax = (o3[0] - a) / 2, ay = (o3[1] - b) / 2, az = (o3[2] - c) / 2, L = Math.hypot(ax, ay, az) || 1e-4;
        B[o] = a + ax; B[o + 1] = b + ay; B[o + 2] = c + az; B[o + 3] = L; B[o + 4] = ax / L; B[o + 5] = ay / L; B[o + 6] = az / L; B[o + 7] = e.door ? .10 + .20 * cl(R.eye.v) : (1.5 + .5 * cl(R.eye.v)) * (.8 + .4 * e.r); B[o + 8] = 1; B[o + 9] = .76; B[o + 10] = .42; B[o + 11] = e.door ? -1.2 : .3; }
    },
    spot: M.spot, tag: () => bend(0, G + H + 1.25, 0),
  };
};
