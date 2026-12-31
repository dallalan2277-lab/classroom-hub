// 에어 뒤의 악보: 카치니의 《새로운 음악》(1607년에 다시 찍은 책) 한 쪽에서 노래 줄과 베이스 줄, 낮은 음표를 오려 실에 매달았어요.
// 앞의 두 문단은 판화예요. 셋째 문단에서 종이가 어둠으로 물러나고, 인쇄된 오선이 실 오선으로 화면 끝까지 늘어나고, 종이 음표가 그 자리에서 실 음표로 풀려 걸어요(walk.js).
import { cl, mix, sm, rnd } from '../js/shape.js'; import { F } from '../js/weave.js'; import { Row, Sp } from './stage.js'; import P from './score-parts.js'; import walk from './walk.js'; import { Strings } from './strings.js';
const K = .0212, CX = 281, BASS = -3.55, SONG = 2.9, TURN = 1.5, ez = (u) => u * u * (3 - 2 * u), IV = [1, .90, .74], AM = [1, .78, .46];
const LINES = { bass: [-18.46, -6.9, 4.49, 15.87, 27.61], song: [-18.44, -6.55, 4.83, 16.55, 28.09] }; // 인쇄된 다섯 줄이 띠의 가운데에서 떨어진 정도(원본의 픽셀, 아래 줄부터)
export default () => {
  let tall = false; // 세로 화면
  const S = {}, sheets = [], R = { mess: new Row(3, 1, { lag: .22, w: 2.6, z: .8 }), up: new Row(4, 0, { lag: .16, w: 5.2, z: .42 }), dim: new Sp(.3, 2.4, 1) }, hit = new Sp(0, 9, .16); let T = 0, still = false, n = 0, hx = 0, v = 0, feet = null; // v 종이(0)에서 실(1)로 넘어온 정도
  const NX = [219, 238.5, 377.5, 400], HX = [-2.9, -1.35, 1.35, 2.9], notes = ['n0', 'n1', 'n2', 'n3'], tops = [];
  // ---- 종이에서 실로. 실의 차례는 walk.js가 그리는 차례와 같아요: 오선 둘, 노래하는 음표, 걷는 쌍 둘, 화음, 마디줄
  const W = walk(2800), of = (N) => { const q = N / 2800, c = (k) => Math.max(3, Math.round(k * q)), a = c(26) * 10, b = a + c(230) + c(9) + c(46) + c(330), h1 = c(200) + c(8), h2 = c(130) + c(7), d = b + h1 * 2 + c(13), e = d + h2 * 2 + c(11); return { m: c(26), a, b, h1, d, h2, e, f: e + 5 * (c(46) + 3 * c(62)) }; }; let I = of(2800);
  W.birth = (A, B, N) => { // 실마다 떠나는 모습: 오선은 인쇄된 줄 위에, 음표는 종이 음표의 기둥을 따라, 노래하는 음표는 노래 줄 위에
    I = of(N); A.set(B); for (let i = 0; i < N; i++) { const o = i * F, put = (x, y, z, h, dx, dy, b, c) => { const s = B[o + 4] * dx + B[o + 5] * dy < 0 ? -1 : 1; A[o] = x; A[o + 1] = y; A[o + 2] = z; A[o + 3] = h; A[o + 4] = dx * s; A[o + 5] = dy * s; A[o + 6] = 0; A[o + 7] = b; A[o + 8] = c[0]; A[o + 9] = c[1]; A[o + 10] = c[2]; };
      if (i < I.a) { const s = i < I.a / 2 ? 'bass' : 'song', l = Math.floor(i / I.m) % 5; put(s === 'bass' ? 0 : .05, (s === 'bass' ? BASS : SONG) + LINES[s][l] * K, .12, 4.7, 1, s === 'bass' ? -.012 : .02, .10, IV); }
      else if (i < I.b) put((rnd(i, 21) - .5) * 5, SONG + LINES.song[Math.floor(rnd(i, 22) * 5)] * K, .12, .3, 1, 0, 0, IV);
      else if (i < I.e) { const back = i >= I.d, j = i - (back ? I.d : I.b), h = back ? I.h2 : I.h1, f = Math.min(1, Math.floor(j / h)), q = feet[(back ? 0 : 2) + f]; put(q[0] + (rnd(i, 23) - .5) * .18, q[1] + rnd(i, 24) * 1.9, .3, .3, 0, 1, 0, AM); }
      else A[o + 7] = 0; } };
  // 화음과 마디줄은 걷는 동안 계속 자리를 옮겨요. 넘어가는 동안 떠나는 자리도 같이 옮겨 두어야, 앞 글로 돌아갈 때 옛 자리로 날아가지 않고 제자리에서 옅어져요
  W.keep = (A, B, N) => { for (let i = I.e; i < N; i++) { const o = i * F; for (let k = 0; k < 7; k++) A[o + k] = B[o + k]; } };
  W.turn = (i, v) => { const go = (a, l, w) => ez(cl((v - a - l * rnd(i, 9)) / w)); return i < I.a ? go(.14, .26, .5) : i < I.b ? go(.36, .22, .42) : i < I.e ? go(.38, .16, .36) : i < I.f ? ez(sm(.5, .95, v)) : go(.5, .2, .3); };
  const air = new Strings(W), cam0 = (port) => ({ at: [0, .1, 0], size: port ? [10.2, 9.8] : [10.4, 10.8], a: -.16, e: .02, bg: [.010, .016, .018] });
  return {
    src: new URL('./img/score.webp', import.meta.url).href, sheets, drop: 11, at: [0, .15, 0], lamp: [-4.5, 5.5, 7.5], air,
    build(mk) { const add = (k, nx, ny, d) => { const s = S[k] = mk(P[k].r, nx, ny); s.depth = d; sheets.push(s); }; add('bass', 26, 3, .2); add('song', 36, 4, .24); for (const k of ['v1', 'v2', 'v3']) add(k, 24, 3, .28); for (const k of notes) add(k, 2, 6, .26); },
    cam(port) { tall = port; const a = cam0(port), b = W.cam(port), e = ez(sm(.12, .95, v)), m = (p, q) => (Array.isArray(p) ? p.map((x, i) => mix(x, q[i], e)) : mix(p, q, e)); return { at: m(a.at, b.at), size: m(a.size, b.size), a: m(a.a, b.a), e: m(a.e, b.e), bg: m(a.bg, b.bg) }; },
    say(m, hold) { const was = n; n = m; R.mess.to(m ? 0 : hold ? 1 : [[0, 1], [1.5, 0]]); R.dim.to = m === 0 ? .30 : 1; R.up.to([0, .55, 1, 1][m]); /* 둘째 문단에서는 가운데를 비워 두고 바닥에서만 일어서요 */ W.say(m, was < 2 && m >= 2 && !hold ? TURN * .8 * (1 - v) : 0); if (hold) v = m >= 2 ? 1 : 0; },
    // 건드리면 가까운 종이가 팔랑이고 음표가 깡충 뛰어요
    poke(p) { if (n >= 2) return W.poke(p); hx = p[0]; hit.y += 9; if (n) R.up.s.forEach((s, i) => { s.y += 5 * Math.exp(-(((HX[i] - p[0]) / 1.6) ** 2)); }); },
    step(dt, t, st) { still = st; T = st ? 2.4 : t; for (const k in R) { const r = R[k]; if (st) r.end ? r.end() : r.snap(r.to); else r.step(dt); } st ? hit.snap(0) : hit.step(dt); const to = n >= 2 ? 1 : 0; if (!v) feet = null; v = st ? to : to ? Math.min(1, v + dt / TURN) : Math.max(0, v - dt / 1.1); air.on = v; W.step(dt, t, st); if (v > 0) air.pose(dt); if (!feet) feet = W.feet(); }, // feet: 넘어가기 시작하는 장에 새로 그린 발
    pose() {
      const e = ez(sm(.22, .80, v)), on = 1 - sm(tall ? .25 : .34, tall ? .6 : .72, v), ribbon = (s, b, k, cx, cy, r, amp, sp, phase, z0) => { const c = Math.cos(r), d = Math.sin(r), hw = (b[2] - b[0]) / 2 * k, hh = (b[3] - b[1]) / 2 * k; s.shape((u, v, o) => { const x = (u * 2 - 1) * hw, y = (1 - v * 2) * hh, w = x * .95 - T * sp + phase, e = .35 + .65 * u, y1 = y + amp * Math.sin(w) * e + hit.v * .16 * Math.exp(-(((x - hx) / 1.3) ** 2)), z = z0 + amp * 1.5 * Math.cos(w + .7) * e + hit.v * .5 * Math.exp(-(((x - hx) / 1.3) ** 2)); o[0] = cx + x * c - y1 * d; o[1] = cy + x * d + y1 * c; o[2] = z; }); };
      for (const s of sheets) s.on = on; if (on <= .003) { for (const q of tops) q.b = 0; return; } // 종이가 다 물러나면 셈하지 않아요
      ribbon(S.song, P.song.b, K * .98, .05, SONG, .02, .05 * (1 - e), .7, 0, .1 - 5 * e); S.song.lit = 1.12 * (1 - .7 * e);
      ribbon(S.bass, P.bass.b, K, 0, BASS, -.012, .03 * (1 - e), .5, 2, -5 * e); S.bass.lit = R.dim.v * (1 - .7 * e);
      // 겹치던 다른 목소리들은 위로 걷혀요
      ['v1', 'v2', 'v3'].forEach((k, i) => { const m = R.mess.s[i].v, a = [-.17, .13, -.05][i]; S[k].on = on * (tall ? sm(.62, .96, m) : sm(.2, .65, m)); /* 제목과 위쪽 단추를 가리기 전에 사라져요 */ if (S[k].on > .003) ribbon(S[k], P[k].b, K * .92, [-.5, .4, .1][i] + (1 - m) * [-3, 3, 1][i], [2.95, 2.45, 2.2][i] + (1 - m) * (tall ? 6.5 : 3), a * m + (1 - m) * a * 3, .10, .8, i * 2, .35 + i * .22); S[k].lit = .9; });
      // 낮은 음표: 실에 이끌려 일어섰다가, 셋째 문단에서는 실 음표가 설 자리로 가서 풀려요
      const g = ez(sm(0, .40, v)); notes.forEach((k, i) => { const b = P[k].b, q = R.up.s[i].v, e = cl(q), sc = mix(K, K * 1.8, q), fx = mix(mix((NX[i] - CX) * K, HX[i], e), feet[i][0] + .05, g), top = b[3], foot = mix(mix(BASS + (893 - top) * K, BASS + .42 + (i % 2) * .16, e), feet[i][1] - .5, g) + Math.max(0, q - 1) * .8, tilt = e * (still ? 0 : Math.sin(T * 1.1 + i * 1.7) * .05) * (1 - g), c = Math.cos(tilt), d = Math.sin(tilt), z = .02 + e * (.9 + .25 * (i % 2)) * (1 - .8 * g);
        const H = (y) => (top - y) * sc; S[k].shape((u, v, o) => { const x = (mix(b[0], b[2], u) - NX[i]) * sc, y = H(mix(b[1], b[3], v)); o[0] = fx + x * c + y * d; o[1] = foot - x * d + y * c; o[2] = z + .06 * Math.cos((u - .5) * 3); }); const y = H(b[1] + 3); S[k].on = 1 - sm(.40, .64, v); tops[i] = { p: [fx + y * d, foot + y * c, z], b: .55 * e * S[k].on, x: .1, n: 2 }; S[k].lit = mix(R.dim.v, 1.2, e); });
    },
    pins() { const s = S.song, w = S.bass, a = S.song.on, at = (s, i) => { const k = i * 6; return [s.v[k], s.v[k + 1], s.v[k + 2]]; }; return [{ p: at(s, 1), b: .7 * a }, { p: at(s, s.nx - 1), b: .7 * a }, { p: at(w, 1), b: .4 * a }, { p: at(w, w.nx - 1), b: .4 * a }, ...tops].filter((q) => q.b > .01); },
    gain: () => 1.15, spot: () => n >= 2 ? W.spot() : [0, -1.4, .8], notes: () => n >= 2 ? W.notes() : [50, 53, 57, 62, 60, 57],
  };
};
