// 건너간 악보: 끝에서 비발디와 바흐 사이에 걸리는 옛 인쇄 악보. 300년쯤 전에 암스테르담에서 찍은 이 곡의 제1바이올린 책이에요(출처는 CREDITS.md, 오리는 법은 lab/crossing/cut.py).
// 실에 매단 종이, 종이가 받는 촛불은 '배우는 글'의 것(read/paper.js)을 그대로 써서 다른 판화와 한 벌로 보여요
import { sm } from '../gl.js'; import { Paper, load } from '../../read/paper.js'; import { port } from './crossing-stage.js';
const SRC = new URL('../../a/crossing/print.webp', import.meta.url).href, R = { wide: [4, 4, 1374, 481], tall: [1384, 4, 2024, 383] }; // 그림 속의 자리
// 놓이는 자리: 가운데 at, 너비 w. 높이는 그림의 비를 따라요
const PUT = { wide: { at: [0, 1.17, .35], w: 3.3 }, tall: { at: [0, 1.17, .35], w: 2.12 } }, way = () => (port() ? 'tall' : 'wide');
function sheet() {
  const S = {}, sheets = []; let T = 0, still = false;
  // 종이 위의 자리(0~1)를 무대의 자리로. 양 끝이 실에 걸려 가운데가 조금 처지고 천천히 흔들려요
  const at = (u, v, o) => { const k = way(), [x0, y0, x1, y1] = R[k], P = PUT[k], x = (u - .5) * P.w, s = 1 - (u * 2 - 1) ** 2, w = still ? 0 : 1, a = .30 * w; o[0] = P.at[0] + x; o[1] = P.at[1] + (.5 - v) * P.w * (y1 - y0) / (x1 - x0) - .035 * P.w * s + .012 * w * Math.sin(T * .8 + u * 3); o[2] = P.at[2] + .10 * s + .05 * Math.cos(u * 7.5 + 1 - T * a) + (v - .3) * .10 * (1 + .5 * w * Math.sin(T * .6 + u * 4)); return o; };
  return {
    src: SRC, sheets, drop: 1.5, at: [0, 1.17, .35], lamp: [-3.6, 4.6, 6.5],
    build(mk) { for (const k in R) { const s = S[k] = mk(R[k], k === 'wide' ? 30 : 18, 7); s.depth = .10; sheets.push(s); } },
    step(dt, t, st) { T = t; still = st; }, // 어두운 무대라서, 오르내리는 동안에도 검은 종이로 보이지 않게 늘 촛불을 받으며 스며들어요
    pose() { const k = way(), p = paper ? paper.p : 1, f = sm(.10, .85, p); for (const n in S) { S[n].on = n === k ? sm(.10, .50, p) : 0; S[n].lit = Math.min(9, (.5 + .5 * p) / Math.max(.02, f * f)); } S[k].shape(at); },
    pins: () => (port() ? [.04, .5, .96] : [.03, .27, .5, .73, .97]).map((u) => ({ p: at(u, .02, [0, 0, 0]), b: .62, n: 2 })), gain: () => 1.05,
  };
}

// 엔진의 화면이 바뀌어도(가벼운 화면, 끊겼다 돌아온 그림 장치) 다시 올려요. want 1이면 끌어 올리고 0이면 내려요. 다 내려가면 그림 장치에서 치워요
let paper = null, on = null, T = 0; const stage = { gl: null, C: null, w: 0, h: 0 };
// 그림 장치에서 내려요. 장치가 끊겼다 돌아왔으면 옛 조각은 이미 없어졌으니 치우지 않고 잊기만 해요(없는 것을 치우면 오류가 나요)
const drop = () => { if (paper && paper.s) { if (paper.gl.isProgram(paper.P.p)) paper.drop(); else paper.s = paper.tx = null; } on = null; };
export const print = {
  // 못 받으면 악보 띠만 있는 장면으로 이어져요. 다음에 다시 올 때 또 받아 봐요
  fetch: () => load(SRC).catch(() => {}), get p() { return paper ? paper.p : 0; },
  show(want) { if (!paper && want) paper = new Paper(sheet()); if (paper) paper.want = want; },
  // 바로 치워요. 다음 장에서 그림 장치에서도 내려요
  cut() { if (paper) paper.p = paper.want = 0; },
  // 자리를 비우거나 떠날 때: 그림 장치에서만 치우고, 돌아오면 있던 그대로 다시 올려요
  rest() { drop(); },
  // 다 올라온 자리에서 시작할 때
  full() { this.show(1); paper.p = 1; },
  // col 갈라져 나오는 한 가닥의 색
  draw(world, w, h, dt, calm, col) {
    if (!paper || (!paper.want && paper.p <= 0)) { if (on) this.rest(); return; } if (on !== world) { drop(); stage.gl = world.gl; paper.take(stage, world.W, world.N < 1500); on = world; }
    T += calm ? 0 : dt; paper.step(dt, T, calm); if (!paper.ready) return; stage.C = world.C; stage.w = w; stage.h = h; const { ln } = world.W; paper.draw((y) => (y - PUT.wide.at[1]) * .16, col); world.W.ln = ln;
  },
};
