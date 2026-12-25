/* 열두 해: 노래를 한가운데서 끊고, 한 해를 1초로 센 뒤 끊긴 자리부터 잇는다. 이어서 막힌 노래를 한 곡에 한 줄로 */
import { h } from '../util.js';
import { link } from './l2-desk.js';
import { plate } from '../poster.js';
const FROM = 18, CUT = 30, Y0 = 1975, Y1 = 1987;
export const gapWall = (cx) => link(cx, ['miin'], { start: FROM }).el;
export function gap(cx) {
  plate('img/scene-scissors.webp').catch(() => {}); /* 12초 안에 보여야 하니 미리 받는다 */
  const L = cx.link; let st = 'ready', film = null, t0 = 0, call = 0, low = false;
  const y = h('p.gp-y', {}, String(Y0)), say = h('p.then', { role: 'status' }), b = h('button.btn', { type: 'button', on: { click: start } }, '〈미인〉 틀기'), mute = h('button.btn.line', { type: 'button', hidden: true, on: { click: () => cut() } }, '소리 없이 해만 세기');
  function start() { y.textContent = Y0; say.textContent = ''; st = 'song'; low = false; call = performance.now(); mute.hidden = b.hidden = true; L.to('miin', FROM); }
  function cut() { st = 'gap'; cutter.hidden = false; film = L.on('miin') || film; film?.pause(); t0 = performance.now(); mute.hidden = b.hidden = true; say.textContent = ''; }
  function back() { st = 'done'; cutter.hidden = true; y.textContent = Y1; film?.play(CUT); say.textContent = '1987년에 〈미인〉이 풀렸습니다. 열두 해는 여러분이 태어나서 지금까지 산 시간과 비슷합니다.'; b.textContent = '처음부터 다시'; b.classList.add('line'); b.hidden = false; cx.done(); }
  const cutter = h('i.gp-c', { hidden: true, 'aria-hidden': 'true' }), t = setInterval(() => {
    const at = L.time('miin'), now = performance.now(); if (st === 'ready' && at != null) { st = 'song'; b.hidden = true; }
    if (st === 'song') { if (at != null && at < CUT - 1) low = true; if (low && at >= CUT) cut(); else if (at == null && call && now - call > 7000) mute.hidden = false; else if (at != null) mute.hidden = true; }
    if (st === 'gap') { L.on('miin')?.pause(); const n = Math.min(Y1, Y0 + Math.floor((now - t0) / 1000)); if (y.textContent !== String(n)) y.textContent = n; if (now - t0 >= (Y1 - Y0) * 1000) back(); }
  }, 80); cx.bye = () => clearInterval(t);
  return h('div.gp', {}, y, cutter, say, h('div.row', {}, b, mute));
}
/* 한 줄이 노래 한 곡. 자료: 국가기록원 '금기와 자율' */
const LIST = [{ m: '6월', a: [[43, '43곡'], [87, '북으로 간 작가의 노래 87곡']] }, { m: '7월', a: [[44, '44곡']] }, { m: '9월', a: [[48, '48곡']] }];
export const listWall = () => h('div.ls', {}, LIST.map((r) => h('section.ls-r', {}, h('b', {}, r.m), h('div.ls-g', {}, r.a.map(([n, t], i) => h('figure', { style: { '--n': n }, class: i ? 'low' : '' }, h('div.ls-b', { 'aria-hidden': 'true' }, Array.from({ length: n }, () => h('i'))), h('figcaption', {}, t)))))), h('p.credit', {}, '국가기록원 ‘금기와 자율’의 수입니다. 자료에 따라 한 곡쯤 차이가 납니다.'));
