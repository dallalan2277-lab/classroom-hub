// 에어 뒤의 악보: 카치니의 《새로운 음악》(1607년에 다시 찍은 책) 한 쪽에서 노래 줄과 베이스 줄, 낮은 음표를 오려 실에 매달았어요.
import { cl, mix, sm, rnd } from '../js/shape.js'; import { Row, Sp, TAU } from './stage.js'; import P from './score-parts.js';
const K = .0212, CX = 281, BASS = -3.55;
export default () => {
  let tall = false; // 세로 화면
  const S = {}, sheets = [], R = { mess: new Row(3, 1, { lag: .22, w: 2.6, z: .8 }), up: new Row(4, 0, { lag: .16, w: 5.2, z: .42 }), walk: new Sp(0, 2, 1), fill: new Row(9, 0, { lag: .10, w: 5.4, z: .40 }), fly: new Sp(0, 1.7, .6), firm: new Sp(0, 2.2, 1), dim: new Sp(.3, 2.4, 1), gain: new Sp(1, 2, 1) }, hit = new Sp(0, 9, .16); let T = 0, still = false, n = 0, ph = 0, px = 0, hx = 0;
  const NX = [219, 238.5, 377.5, 400], HX = [-2.9, -1.35, 1.35, 2.9], notes = ['n0', 'n1', 'n2', 'n3'], tops = [], beads = [];
  // 한 음씩 번갈아 디뎌요: 위로 뜨는 높이와 기우는 정도
  const hop = (i) => { const a = ph + (i % 2 ? .5 : 0) + (i > 1 ? .12 : 0), f = a - Math.floor(a); return [f < .5 ? Math.sin(f * TAU) : 0, f < .5 ? Math.cos(f * TAU) * .5 : -.5 + (f - .5) * 2]; };
  // 화음을 어떻게 들려줄지는 그 자리에서: 디딜 때마다 화음의 모양이 달라져요
  const pick = (j, m) => { const a = ph + (j % 2 ? .5 : 0), i = Math.floor(a), g = (k) => rnd(k * 7 + j * 3 + m, 6) - .5; return mix(g(i), g(i + 1), sm(0, .4, a - i)); };
  return {
    src: new URL('./img/score.webp', import.meta.url).href, sheets, drop: 11, at: [0, .15, 0], lamp: [-4.5, 5.5, 7.5],
    build(mk) { const add = (k, id, nx, ny, d) => { const s = S[id] = mk(P[k].r, nx, ny); s.k = k; s.id = id; s.depth = d; sheets.push(s); return s; }; add('bass', 'bass', 26, 3, .2); for (let i = 0; i < 9; i++) beads.push(add('bead', 'b' + i, 2, 2, .22)); /* 노래 줄보다 먼저 그려서, 내려오는 화음이 노랫말 뒤로 지나가요 */ add('song', 'song', 36, 4, .24); for (const k of ['v1', 'v2', 'v3']) add(k, k, 24, 3, .28); notes.forEach((k) => add(k, k, 2, 6, .26)); },
    cam: (port) => ({ up: (tall = port, 0), at: [0, .1 + .25 * R.fly.v, 0], size: port ? [10.2, 9.8] : [10.4, 10.8], a: -.16, e: .02, bg: [.010, .016, .018] }),
    say(m, hold) { n = m; R.mess.to(m ? 0 : hold ? 1 : [[0, 1], [1.5, 0]]); R.dim.to = m === 0 ? .30 : 1; R.up.to([0, .55, 1, 1][m]); /* 둘째 문단에서는 가운데를 비워 두고 바닥에서만 일어서요 */ R.firm.to = m === 3 ? 1 : 0; /* 마지막에는 바닥이 든든하게, 위의 노래만 날아요 */ R.walk.to = m >= 2 ? 1 : 0; R.fill.to(m >= 2 ? 1 : 0); R.fly.to = m === 3 ? 1 : 0; },
    // 건드리면 가까운 종이가 팔랑이고 음표가 깡충 뛰어요
    poke(p) { hx = p[0]; hit.y += 9; if (n) R.up.s.forEach((s, i) => { s.y += 5 * Math.exp(-(((HX[i] + px - p[0]) / 1.6) ** 2)); }); },
    step(dt, t, st) { still = st; T = st ? 2.4 : t; for (const k in R) { const r = R[k]; if (st) r.end ? r.end() : r.snap(r.to); else r.step(dt); } st ? hit.snap(0) : hit.step(dt); ph = st ? .22 : ph + dt * .74 * R.walk.v; px = st ? .3 : .85 * Math.sin(ph * .52) * R.walk.v * (1 - .7 * R.firm.v); },
    pose() {
      const f = R.fly.v, ribbon = (s, b, k, cx, cy, r, amp, sp, phase, z0) => { const c = Math.cos(r), d = Math.sin(r), hw = (b[2] - b[0]) / 2 * k, hh = (b[3] - b[1]) / 2 * k; s.shape((u, v, o) => { const x = (u * 2 - 1) * hw, y = (1 - v * 2) * hh, w = x * .95 - T * sp + phase, e = .35 + .65 * u, y1 = y + amp * Math.sin(w) * e + hit.v * .16 * Math.exp(-(((x - hx) / 1.3) ** 2)), z = z0 + amp * 1.5 * Math.cos(w + .7) * e + hit.v * .5 * Math.exp(-(((x - hx) / 1.3) ** 2)); o[0] = cx + x * c - y1 * d; o[1] = cy + x * d + y1 * c; o[2] = z; }); };
      ribbon(S.song, P.song.b, K * .98, .05 + .1 * f, 2.9 + .65 * f, .02 + .10 * f, .05 + .42 * f, .7 + .9 * f, 0, .1); S.song.lit = 1.12;
      ribbon(S.bass, P.bass.b, K, 0, BASS, -.012, .03, .5, 2, 0); S.bass.lit = R.dim.v;
      // 겹치던 다른 목소리들은 위로 걷혀요
      ['v1', 'v2', 'v3'].forEach((k, i) => { const m = R.mess.s[i].v, a = [-.17, .13, -.05][i]; S[k].on = tall ? sm(.62, .96, m) : sm(.2, .65, m); /* 제목과 위쪽 단추를 가리기 전에 사라져요 */ if (S[k].on > .003) ribbon(S[k], P[k].b, K * .92, [-.5, .4, .1][i] + (1 - m) * [-3, 3, 1][i], [2.95, 2.45, 2.2][i] + (1 - m) * (tall ? 6.5 : 3), a * m + (1 - m) * a * 3, .10, .8, i * 2, .35 + i * .22); S[k].lit = .9; });
      notes.forEach((k, i) => { const b = P[k].b, q = R.up.s[i].v, e = cl(q), [h, l] = hop(i), w = R.walk.v, sc = mix(K, K * 1.8, q), fx = mix((NX[i] - CX) * K, HX[i] + px, e), top = b[3], foot = mix(BASS + (893 - top) * K, BASS + .42 + (i % 2) * .16, e) + h * .62 * w * (1 - .62 * R.firm.v) + Math.max(0, q - 1) * .8, idle = still ? 0 : Math.sin(T * 1.1 + i * 1.7) * .05, tilt = e * (idle * (1 - w) + l * .30 * w * (1 - .7 * R.firm.v)), c = Math.cos(tilt), d = Math.sin(tilt), z = .02 + e * (.9 + .25 * (i % 2)), sq = 1 - .10 * w * (h < .02 ? 1 : 0);
        const H = (y) => (top - y) * sc * sq; S[k].shape((u, v, o) => { const x = (mix(b[0], b[2], u) - NX[i]) * sc, y = H(mix(b[1], b[3], v)); o[0] = fx + x * c + y * d; o[1] = foot - x * d + y * c; o[2] = z + .06 * Math.cos((u - .5) * 3); }); const y = H(b[1] + 3); tops[i] = { p: [fx + y * d, foot + y * c, z], b: .55 * e, x: .1, n: 2 }; S[k].lit = mix(R.dim.v, 1.2, e); });
      // 화음: 음표가 디딜 때마다 실에 꿴 구슬처럼 내려와 흔들려요
      beads.forEach((s, i) => { const j = Math.floor(i / 3), m = i % 3, q = R.fill.s[i].v, [h] = hop(j), sc = K * 1.14, b = P.bead.b, x0 = [-2.15, .05, 2.2][j] + px * .5 + (still ? 0 : Math.sin(T * .9 + j * 2) * .05), y0 = 1.22 - m * .66 + (1 - q) * 7 + h * .10 * R.walk.v + pick(j, m) * .40 * R.fly.v, r = (rnd(i, 4) - .5) * .5; s.on = sm(.02, .2, q); s.shape((u, v, o) => { const x = (u - .5) * (b[2] - b[0]) * sc, y = (.5 - v) * (b[3] - b[1]) * sc; o[0] = x0 + x * Math.cos(r) - y * Math.sin(r); o[1] = y0 + x * Math.sin(r) + y * Math.cos(r); o[2] = .5 + m * .05; }); s.lit = 1.25; s.tint = [.46, 1, .86]; s.x0 = x0; s.y0 = y0; });
    },
    pins() { const f = R.fly.v, v = S.song.v, w = S.song.nx + 1, at = (s, i) => { const k = i * 6; return [s.v[k], s.v[k + 1], s.v[k + 2]]; }, L = [{ p: at(S.song, 1), b: .7 }, { p: at(S.song, S.song.nx - 1), b: .7 }, { p: at(S.song, S.song.nx >> 1), b: .4 * f }, { p: at(S.bass, 1), b: .4 }, { p: at(S.bass, S.bass.nx - 1), b: .4 }, ...tops]; for (let j = 0; j < 3; j++) { const s = beads[j * 3 + 2]; if (s.on > .01) L.push({ p: [s.x0, s.y0, .5], b: .5 * s.on, x: 0 }); } return L.filter((q) => q.b > .01); },
    gain: () => 1.15, spot: () => [0, -1.4, .8], notes: () => n >= 2 ? [38, 45, 50, 43, 47, 50] : [50, 53, 57, 62, 60, 57],
  };
};
