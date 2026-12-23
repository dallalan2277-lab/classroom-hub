// 레슨 지도: 레슨마다 그 레슨의 비트가 북 하나로 보이고, 마치면 색이 든다
import { SESSIONS, CHECKS, byId } from './lessons/index.js';
import { INST } from './inst.js';
import { h } from './util.js';
import { svgEl } from './stage.js';
export function drum(m, on, size = 200) {
  const s = svgEl('svg', { viewBox: '-110 -110 220 220', width: size, height: size, 'aria-hidden': 'true' }), n = m.n || 16; svgEl('circle', { r: 100, fill: '#B4B8BC' }, s); svgEl('circle', { r: 92, fill: '#FCFCFB' }, s);
  for (let i = 0; i < n; i++) { const a = i / n * 6.28318, b = i % (m.b || 4) === 0; svgEl('circle', { cx: Math.sin(a) * 96, cy: -Math.cos(a) * 96, r: b ? 5 : 2.6, fill: b ? '#17191E' : '#6B7178' }, s); }
  for (const k in m.p) for (const i of m.p[k]) { const I = INST[k], a = i / n * 6.28318, r = I.lane * 92, x = Math.sin(a) * r, y = -Math.cos(a) * r, w = I.size * 92; const c = on ? I.color : '#C3C7CB'; if (I.shape === 'tick' || I.shape === 'tail') svgEl('rect', { x: -w * .32, y: -w, width: w * (I.shape === 'tail' ? 1.5 : .64), height: w * 2, rx: 1.5, fill: c, transform: `translate(${x} ${y}) rotate(${a * 57.2958})` }, s); else svgEl('circle', { cx: x, cy: y, r: w * (I.shape === 'disc' ? 1.05 : .9), fill: c }, s); }
  return s;
}
export function drawMap(app, el) {
  const { store } = app, cur = app.lesson?.id, tile = (id) => { const L = byId(id), on = store.isDone(id) || (L.mission === false && store.seen(id, L.scenes[0].id)); return h('button.tile', { type: 'button', 'aria-current': id === cur ? 'true' : null, 'aria-label': `${L.no}. ${L.title}${on ? ' (마침)' : ''}`, on: { click: () => app.open(id, store.isDone(id) ? 0 : undefined) } }, drum(L.motif, on), h('b', {}, `${L.no}. ${L.title}`), h('span', {}, on && L.mission !== false ? '마쳤어요 · 다시 볼 수 있어요' : L.goal)); };
  el.replaceChildren(h('div.map-h', {}, h('h2', {}, '레슨 지도'), h('button.tb', { type: 'button', 'data-act': 'close' }, '닫기')), ...SESSIONS.map((s) => h('section.map-s', {}, h('h3', {}, `${s.no}차시. ${s.title}`), h('p', {}, s.q), h('div.map-g', {}, ...s.lessons.map(tile)), CHECKS[s.no] ? h('button.map-c', { type: 'button', on: { click: () => app.open(CHECKS[s.no].id, 0) } }, `${s.no}차시 확인 문제 풀기`) : null)));
}
