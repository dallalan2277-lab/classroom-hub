// 에어 앞의 성당: 1700년쯤 로마에서 찍은 산타 마리아 델라 파체 성당 정면 판화를 지붕, 날개, 가운데, 둥근 현관 네 겹으로 오려 실에 매달았어요.
import { cl, mix, sm } from '../js/shape.js'; import { body, G } from './body.js'; import { Row } from './stage.js'; import P from './church-parts.js';
const K = .0083, CX = 510, BY = 1366, wx = (x) => (x - CX) * K, wy = (y) => G + (BY - y) * K, FAR = 3.2;
export default () => {
  const M = body(), { R, o: q } = M, S = {}, pop = new Row(4, .12, { lag: .1, w: 4.6, z: .4 }), sheets = []; let T = 0, held = true;
  // 첫 문단: 옛 돔(1519년에 짓기 시작)이 먼저 매달려 있고, 새 정면(1656~57년에 옛 성당 앞에 세움)이 이쪽 어둠에서 천천히 다가가 그 앞에 겹쳐요. 어느 쪽도 사라지지 않아요. apart 옛것과 새것이 따로인 정도(색과 높이), come 새 정면이 아직 남은 거리
  const apart = new Row(2, 1, { lag: 0, w: 3.6, z: .8 }), come = new Row(2, FAR, { lag: 0, w: .85, z: 1 }), drift = () => (M.still ? 0 : .20 * Math.sin(T * .5)) * apart.v, seen = () => 1 - sm(.9, 2.7, come.v);
  // 겹마다: 앞뒤 자리, 가운데가 앞으로 나온 정도, 건드렸을 때 흔들리는 정도
  const L = { dome: { z: -1.25, g: 0 }, wing: { z: -.35, g: 1 }, mid: { z: .5, g: 2 }, porch: { z: 1.15, g: 3 } };
  const bend = (k, x, y, o) => {
    const l = L[k], p = pop.s[l.g].v, u = cl((y - G) / 10.3), w = R.k.at(u), t = M.still ? 4.2 : T, a = Math.abs(x);
    let z = l.z * p, dy = 0, dx = 0;
    if (k === 'dome') z += .9 * Math.cos(cl(a / 2.4) * 1.5) * p; if (k === 'wing') z -= .55 * p * Math.exp(-(((a - 2.2) / .8) ** 2)); if (k === 'mid') z += .28 * Math.cos(cl(a / 1.75) * 1.5) * p; if (k === 'porch') z += 1.05 * p * Math.sqrt(Math.max(0, 1 - (x / 1.9) ** 2));
    // 물결: 벽이 커튼처럼 굽이쳐요
    if (w) { const f = x * 1.35 - t * .8 + l.g * .5; z += w * (k === 'dome' ? .95 - .6 * sm(.45, .8, u) : .95) * Math.sin(f) * sm(-.1, .35, u); dy += w * .20 * Math.sin(x * 1.5 - t * .8 + l.g * .5) * sm(.05, .55, u); dx += w * .20 * Math.sin(y * .85 + t * .55) * sm(0, .4, u); }
    // 기지개: 날개가 어깨처럼 올라가요
    if (k === 'wing') dy += R.arm.s[0].v * Math.max(0, a - 1.4) ** 1.6 * .11 * sm(-3.6, .3, y);
    const s = apart.v, old = k === 'dome'; M.bend(x + dx, y + dy, z); o[0] = q[0] + (old ? -drift() : .34 * come.v + drift()); o[1] = q[1] - (old ? .55 * s : .30 * s + .15 * come.v); o[2] = q[2] + (old ? 0 : .5 * s + .45 * come.v);
  };
  const tmp = [0, 0, 0];
  return {
    src: new URL('./img/church.webp', import.meta.url).href, sheets, drop: 13, at: [0, .35, 0], lamp: [-5.5, 5.5, 7.5],
    build(mk) { for (const k of ['dome', 'wing', 'eyeL', 'eyeR', 'mid', 'eyeC', 'porch']) { const s = S[k] = mk(P[k].r, ...(k[0] === 'e' ? [2, 4] : k === 'wing' ? [28, 14] : k === 'dome' ? [16, 16] : [16, 10])); s.k = k; s.depth = k === 'porch' ? .3 : .2; if (k[0] === 'e') s.shade = false; sheets.push(s); } },
    cam: (port) => ({ up: (M.tall = port, 0), at: [0, .55, 0], size: port ? [9.6, 12.0] : [10.6, 12.6], a: R.a.v * 1.15, e: -.12, far: R.far.v, bg: [.013, .012, .019] }),
    // hold: 아직 실을 당기는 중이라 옛 돔만 매달려 있어요
    say(m, hold) { M.say(m); apart.to(m ? 0 : 1); apart.s.forEach((s) => { s.w = m ? 7 : 3.6; }); come.s.forEach((s) => { s.w = m ? 4.4 : .85; }); come.to(m ? 0 : hold ? FAR : held ? [[.7, 0]] : 0); held = !!hold; pop.to(m === 0 ? .10 : m === 1 ? [[.25, 1.5], [1.7, 1]] : m === 2 ? 1.25 : .7); }, poke: M.poke,
    step(dt, t, still) { T = t; M.step(dt, t, still); for (const r of [pop, apart, come]) still ? r.end() : r.step(dt); },
    pose() {
      const e = M.eye(), a = apart.v, on = seen(); for (const s of sheets) { if (s.k === 'dome') { s.tint = [1 - .52 * a, 1 - .28 * a, 1 + .22 * a]; s.dusk = [mix(1.3, .78, a), mix(1.6, .90, a)]; } else { s.tint = [1 + .14 * a, 1 - .01 * a, 1 - .13 * a]; s.on = on; } const b = P[s.k].b, h = s.k === 'eyeC' ? 'mid' : s.k[0] === 'e' ? 'wing' : s.k;
        if (s.k[0] === 'e') { const op = Math.max(.09, Math.min(1.05, e)), mid = s.k === 'eyeC'; s.shape((u, v, o) => { const y = mix(b[3], b[1], (1 - v) * (mid ? 1 : op)); bend(h, wx(mix(b[0], b[2], u)), wy(y), o); o[2] += .03; }); s.warm = mid ? .55 * cl(R.eye.v) : 1.25; s.lit = mid ? .8 : .12; }
        else s.shape((u, v, o) => bend(h, wx(mix(b[0], b[2], u)), wy(mix(b[1], b[3], v)), o)); }
    },
    gain: () => R.gain.v * .95, lights: () => { const t = M.still ? 5.2 : T, d = R.dawn.v, g = R.duel.v, a = 5.2 * Math.cos(t * .33), x = M.still ? -1.4 : 2.7 * Math.sin(t * .42); return [mix(a, x, cl(g)), mix(-a, x, cl(g)), mix(2.9, 1.7, cl(g)), Math.max(cl(d), cl(g))]; },
    pins: () => [['dome', 515, 74, .9, 0], ['wing', 40, 790, .6, -.5], ['wing', 972, 772, .6, .5], ['mid', 513, 630, .45, .1], ['porch', 300, 1106, .3, -.2], ['porch', 720, 1110, .3, .2]].map(([k, x, y, b, d]) => { bend(k, wx(x), wy(y), tmp); return { p: [...tmp], b: k === 'dome' ? b : b * seen(), x: d, n: 2 }; }),
    spot: M.spot, tag: () => { bend('dome', wx(515), wy(74), tmp); return tmp; },
    // 첫 문단의 작은 이름표 둘: 어느 쪽이 옛것이고 어느 쪽이 새것인지
    names: [['옛 방식', () => { bend('dome', wx(236), wy(604), tmp); return tmp; }], ['새 방식', () => { bend('wing', wx(925), wy(775), tmp); return tmp; }]],
  };
};
