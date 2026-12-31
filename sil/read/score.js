// 에어 뒤의 악보: 카치니의 《새로운 음악》(1607년에 다시 찍은 책) 한 쪽에서 노래 줄과 베이스 줄, 낮은 음표를 오려 실에 매달았어요.
// 적힌 것은 판화, 소리는 실이에요. 셋째 문단부터 종이 음표가 실로 풀려 둘씩 두 다리로 걷고, 디딜 때마다 실 화음이 솟아 빈 가운데를 채워요(시안 (가)에서 옮김).
import { cl, mix, sm, rnd } from '../js/shape.js'; import { Row, Sp, TAU } from './stage.js'; import P from './score-parts.js'; import { Yarn, tone } from './yarn.js';
const K = .0212, CX = 281, BASS = -3.55;
// 걷는 실 음표 두 쌍: 왼쪽 끝에서 일어나 악보 줄을 따라 걷고 오른쪽 끝에서 어둠으로 나가요. 앞 쌍이 나가면 뒤 쌍이 이어서, 베이스가 끊기지 않아요
const STEP = 1.22, LAP = 7, LEFT = -4.55, GAP = 1.55, LEG = 2.0, FLOOR = BASS + 1.12, SW = .48, IV = [1, .90, .74], GO = [1, .78, .46], WARM = tone(IV, GO, .55), FILL = [.42, .95, .84], STALK = tone(GO, FILL, .7), LINE = [0, 1, 2, 1, 3, 2, 0, -1, 1, 0, 2, 3, 1, 2, 0, 1];
const mod = (a, b) => ((a % b) + b) % b, ez = (u) => u * u * (3 - 2 * u), line = (i) => LINE[((i % 16) + 16) % 16] * .11;
export default () => {
  let tall = false; // 세로 화면
  const S = {}, sheets = [], R = { mess: new Row(3, 1, { lag: .22, w: 2.6, z: .8 }), up: new Row(4, 0, { lag: .16, w: 5.2, z: .42 }), walk: new Sp(0, 4, 1), turn: new Row(4, 0, { lag: .14, w: 4.4, z: .75 }), fill: new Sp(0, 2.2, 1), fly: new Sp(0, 1.7, .6), firm: new Sp(0, 2.2, 1), dim: new Sp(.3, 2.4, 1), gain: new Sp(1, 2, 1) }, hit = new Sp(0, 9, .16); let T = 0, still = false, n = 0, hx = 0;
  const NX = [219, 238.5, 377.5, 400], HX = [-2.9, -1.35, 1.35, 2.9], notes = ['n0', 'n1', 'n2', 'n3'], tops = [], Y = new Yarn(1800), hops = [new Sp(0, 11, .3), new Sp(0, 11, .3)], at = [0, 0]; let life = 1, step = 0;
  // 발(f 0 뒷발, 1 앞발)의 자리. p는 그 쌍이 걸어온 걸음. 디딘 발은 다음 걸음까지 악보 위의 그 자리에 붙어 있어요
  const foot = (f, p, k) => { const c = p - (f ? 0 : .5), i = Math.floor(c), u = c - i, sw = cl(u / SW), e = ez(sw), n = i * 2 + f + k * 5; return { x: LEFT + (f - .5) * GAP + STEP * (i + e + (f ? 0 : .5) - .22), y: FLOOR + mix(line(n - 2), line(n), e) + Math.sin(Math.PI * sw) * .40, on: sw >= 1 ? Math.max(0, 1 - (u - SW) * 7) : 0, sw: sw < 1 ? 1 : 0 }; };
  const edge = (x) => sm(LEFT + .25, LEFT + 1.25, x) * (1 - sm(3.35, 4.05, x));
  return {
    src: new URL('./img/score.webp', import.meta.url).href, sheets, drop: 11, at: [0, .15, 0], lamp: [-4.5, 5.5, 7.5],
    build(mk) { const add = (k, id, nx, ny, d) => { const s = S[id] = mk(P[k].r, nx, ny); s.k = k; s.id = id; s.depth = d; sheets.push(s); return s; }; add('bass', 'bass', 26, 3, .2); add('song', 'song', 36, 4, .24); for (const k of ['v1', 'v2', 'v3']) add(k, k, 24, 3, .28); notes.forEach((k) => add(k, k, 2, 6, .26)); },
    cam: (port) => ({ up: (tall = port, 0), at: [0, .1 + .25 * R.fly.v, 0], size: port ? [10.2, 9.8] : [10.4, 10.8], a: -.16, e: .02, bg: [.010, .016, .018] }),
    say(m, hold) { n = m; R.mess.to(m ? 0 : hold ? 1 : [[0, 1], [1.5, 0]]); R.dim.to = [.30, 1, .62, .62][m]; /* 실이 걷는 동안에는 종이가 뒤로 물러나요 */ R.turn.to(m >= 2 ? (hold ? 1 : [[0, 0], [.15, 1]]) : 0); /* 종이에서 실로 */ R.up.to([0, .55, 1, 1][m]); /* 둘째 문단에서는 가운데를 비워 두고 바닥에서만 일어서요 */ R.firm.to = m === 3 ? 1 : 0; /* 마지막에는 바닥이 든든하게, 위의 노래만 날아요 */ R.walk.to = m >= 2 ? 1 : 0; R.fill.to = m >= 2 ? 1 : 0; R.fly.to = m === 3 ? 1 : 0; },
    // 건드리면 가까운 종이가 팔랑이고 음표가 깡충 뛰어요
    poke(p) { hx = p[0]; hit.y += 9; if (n >= 2) { const j = Math.abs(at[0] - p[0]) < Math.abs(at[1] - p[0]) ? 0 : 1; hops[j].y += 10; } else if (n) R.up.s.forEach((s, i) => { s.y += 5 * Math.exp(-(((HX[i] - p[0]) / 1.6) ** 2)); }); },
    step(dt, t, st) { still = st; T = st ? 2.4 : t; for (const k in R) { const r = R[k]; if (st) r.end ? r.end() : r.snap(r.to); else r.step(dt); } for (const s of [hit, ...hops]) st ? s.snap(0) : s.step(dt); if (n < 2 && R.turn.s[0].v < .02) step = 2; step = st ? 2.86 : step + dt * .62 * R.walk.v; },
    pose() {
      const f = R.fly.v, ribbon = (s, b, k, cx, cy, r, amp, sp, phase, z0) => { const c = Math.cos(r), d = Math.sin(r), hw = (b[2] - b[0]) / 2 * k, hh = (b[3] - b[1]) / 2 * k; s.shape((u, v, o) => { const x = (u * 2 - 1) * hw, y = (1 - v * 2) * hh, w = x * .95 - T * sp + phase, e = .35 + .65 * u, y1 = y + amp * Math.sin(w) * e + hit.v * .16 * Math.exp(-(((x - hx) / 1.3) ** 2)), z = z0 + amp * 1.5 * Math.cos(w + .7) * e + hit.v * .5 * Math.exp(-(((x - hx) / 1.3) ** 2)); o[0] = cx + x * c - y1 * d; o[1] = cy + x * d + y1 * c; o[2] = z; }); };
      ribbon(S.song, P.song.b, K * .98, .05 + .1 * f, 2.9 + .65 * f, .02 + .10 * f, .05 + .42 * f, .7 + .9 * f, 0, .1); S.song.lit = 1.12;
      ribbon(S.bass, P.bass.b, K, 0, BASS, -.012, .03, .5, 2, 0); S.bass.lit = R.dim.v;
      // 겹치던 다른 목소리들은 위로 걷혀요
      ['v1', 'v2', 'v3'].forEach((k, i) => { const m = R.mess.s[i].v, a = [-.17, .13, -.05][i]; S[k].on = tall ? sm(.62, .96, m) : sm(.2, .65, m); /* 제목과 위쪽 단추를 가리기 전에 사라져요 */ if (S[k].on > .003) ribbon(S[k], P[k].b, K * .92, [-.5, .4, .1][i] + (1 - m) * [-3, 3, 1][i], [2.95, 2.45, 2.2][i] + (1 - m) * (tall ? 6.5 : 3), a * m + (1 - m) * a * 3, .10, .8, i * 2, .35 + i * .22); S[k].lit = .9; });
      // 종이 음표: 실에 이끌려 일어섰다가, 셋째 문단에서 그 자리의 실 음표로 풀려요
      notes.forEach((k, i) => { const b = P[k].b, q = R.up.s[i].v, e = cl(q), g = cl(R.turn.s[i].v), sc = mix(K, K * 1.8, q), fx = mix((NX[i] - CX) * K, HX[i], e), top = b[3], foot = mix(BASS + (893 - top) * K, BASS + .42 + (i % 2) * .16, e) + Math.max(0, q - 1) * .8, tilt = e * (still ? 0 : Math.sin(T * 1.1 + i * 1.7) * .05), c = Math.cos(tilt), d = Math.sin(tilt), z = .02 + e * (.9 + .25 * (i % 2)); S[k].on = 1 - sm(.2, .8, g); S[k].lit = mix(R.dim.v, 1.2, e);
        const H = (y) => (top - y) * sc; S[k].shape((u, v, o) => { const x = (mix(b[0], b[2], u) - NX[i]) * sc, y = H(mix(b[1], b[3], v)); o[0] = fx + x * c + y * d; o[1] = foot - x * d + y * c; o[2] = z + .06 * Math.cos((u - .5) * 3); }); const y = H(b[1] + 3); tops[i] = { p: [fx + y * d, foot + y * c, z], b: .55 * e * (1 - g), x: .1, n: 2 }; });
      for (const k of [0, 1]) at[k] = LEFT + STEP * mod(step + k * LAP / 2, LAP); S.bass.lamps = [at[0], at[1], 1.5, .7 * cl(R.turn.v)];
    },
    // 실로 지은 것: 걷는 음표 두 쌍과, 디딜 때마다 솟는 화음. q는 느린 기기에서 실을 줄이는 몫
    yarn: Y, weave(q, vib) {
      Y.begin(q, vib); if (R.turn.v < .01 && R.turn.s[3].v < .01) return; const w = R.walk.v, f = R.fly.v, firm = R.firm.v, roof = 1.45 + .25 * f;
      // 화음은 디딘 자리에 서서 기다리다가 옅어져요. 쌓는 모양은 그 자리에서 정해서, 넷째 문단에서는 더 여러 가지예요
      for (const k of [0, 1]) { const a = step + k * LAP / 2; for (let n = Math.floor(a); n > a - 3.4; n--) { const age = a - n - SW * .85; if (age <= 0 || !still && n + SW * .85 - k * LAP / 2 < 2) continue; const i = mod(n, LAP), x = LEFT + .5 * GAP + STEP * (i + .78) - .30, lit = cl(R.fill.v) * sm(0, .5, age) * (1 - sm(1.7, 2.7, age)) * edge(x); if (lit < .01) continue; const y0 = FLOOR + .85, rise = sm(0, .85, age), y1 = mix(y0 + .05, roof, rise), g = (m) => (rnd(n * 7 + k * 31 + m, 6) - .5) * mix(.30, .85, f);
        Y.twist(26, x, y0, y1, -.5, .06, .25, 2.2 * rise, lit * .62, STALK); for (let m = 0; m < 3; m++) Y.head(54, x, Math.min(y1 - .06, mix(y0 + .42, roof - .42, m / 2) + g(m)), -.15, .60, 0, lit * 1.05 * sm(.12 * m, .4 + .2 * m, age), FILL, .42); } }
      for (const k of [0, 1]) { const g = [0, 1].map((n) => cl(R.turn.s[k * 2 + n].v)), p = mod(step + k * LAP / 2, LAP), X = at[k], up = still ? 1 : sm(.2, 1.3, p), H = hops[k].v, F = [foot(0, p, k), foot(1, p, k)], my = (F[0].y + F[1].y) / 2, hy = my + LEG + .10 * Math.sin(p * TAU * 2 + 1.2) * w - .12 * Math.abs(H), b = 1.3 * edge(X) * (.72 + .28 * firm); if (b < .01) continue;
        const L = F.map((q, n) => { const x = q.x, y = q.y + Math.max(0, H) * .8, hx = X + (n - .5) * GAP * .94 + .10 * w + .33, h1 = hy + Math.max(0, H) * .9 + (y - my) * .30; return { x, y, sq: q.on * .8 * w - q.sw * .15 * w + Math.max(0, -H) * .5, tx: mix(x + .37, hx, up), ty: mix(y + .10, h1, up) }; });
        L.forEach((q, n) => { Y.head(150, q.x, q.y, .5, .744 * mix(1.7, 1, ez(g[n])), q.sq, b * g[n], WARM, mix(.1, .40, up)); Y.rod(8, [q.x + .37, q.y + .10, .55], [q.tx, q.ty, .55], .042, b * 1.1 * g[n], WARM); }); Y.beam(13, [L[0].tx - .03, L[0].ty, .55], [L[1].tx + .03, L[1].ty, .55], .285, b * 1.25 * cl(up * 1.4 - .3) * Math.min(...g), WARM); }
    },
    pins() { const f = R.fly.v, v = S.song.v, w = S.song.nx + 1, at = (s, i) => { const k = i * 6; return [s.v[k], s.v[k + 1], s.v[k + 2]]; }, L = [{ p: at(S.song, 1), b: .7 }, { p: at(S.song, S.song.nx - 1), b: .7 }, { p: at(S.song, S.song.nx >> 1), b: .4 * f }, { p: at(S.bass, 1), b: .4 }, { p: at(S.bass, S.bass.nx - 1), b: .4 }, ...tops]; return L.filter((q) => q.b > .01); },
    gain: () => 1.15, spot: () => (n >= 2 ? [at[0], -2.2, .5] : [0, -1.4, .8]), notes: () => n >= 2 ? [38, 45, 50, 43, 47, 50] : [50, 53, 57, 62, 60, 57],
  };
};
