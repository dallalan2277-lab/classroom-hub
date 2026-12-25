/* 더 깊이: 방마다 이야기와 진짜 음반을 더 담아 둔 서랍. 하지 않아도 되는 것이라고 밝히고, 점수·제출과 이어지지 않는다 */
import { h } from './util.js';
import { film } from './film.js';
import { DEEP } from './deep/index.js';
export const hasDeep = (id) => !!DEEP[id];
let box = null, F = [];
export function closeDeep() { F.forEach((f) => f.stop()); F = []; if (box?.open) box.close(); }
/* DEEP[방] = {lead, stories:[{t 제목, p 글(두세 문장), src 근거}], recs:[{id, title, who, y, start, end, hear 들을 것}]} */
export function openDeep(app, room) {
  const d = DEEP[room.id]; if (!d) return; app.hush(); app.stage.deck.stop(); if (!box) { box = h('dialog.deep', { 'aria-labelledby': 'deep-t' }); box.addEventListener('close', () => { F.forEach((f) => f.stop()); F = []; }); box.addEventListener('click', (e) => { if (e.target === box) closeDeep(); }); document.body.append(box); }
  const tv = h('div.tv-screen'), cap = h('p.deep-cap', { role: 'status' }), list = h('ul.deep-r', {}, d.recs.map((r, i) => h('li', {}, h('button', { type: 'button', 'aria-pressed': 'false', on: { click: () => show(i, true) } }, h('b', {}, String(r.y)), h('span', {}, r.title), h('small', {}, r.who)))));
  function show(i, go) { F.forEach((f) => f.stop()); const r = d.recs[i], f = film({ id: r.id, start: r.start || 0, end: r.end, title: r.title, by: `${r.who} · ${r.y}년` }); F = [f]; tv.replaceChildren(f.el); cap.replaceChildren(r.hear || '', ' ', h('a', { href: `https://youtu.be/${r.id}?t=${Math.floor(r.start || 0)}`, target: '_blank', rel: 'noopener' }, '유튜브에서 열기')); [...list.querySelectorAll('button')].forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))); if (go) tv.scrollIntoView({ block: 'nearest' }); }
  box.replaceChildren(h('div.deep-top', {}, h('div', {}, h('h2', { id: 'deep-t' }, `더 깊이: ${room.when}`), h('p', {}, d.lead || '하지 않아도 됩니다. 더 듣고 싶은 사람을 위한 서랍입니다.')), h('button.btn', { type: 'button', on: { click: closeDeep } }, '닫기')),
    h('div.deep-b', {}, h('section.deep-l', { 'aria-label': '음반' }, d.recs.length ? [tv, cap, list] : null), h('section.deep-s', { 'aria-label': '이야기' }, d.stories.map((s) => h('article', {}, h('h3', {}, s.t), h('p', {}, s.p), s.src ? h('small', {}, `근거: ${s.src}`) : null))))); if (d.recs.length) show(0); box.showModal(); box.scrollTop = 0;
}
