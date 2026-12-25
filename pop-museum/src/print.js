/* 인쇄: 화면 대신 그 차시의 종이가 나온다. 푼 것은 고른 답이 칠해지고, 안 푼 것은 빈칸이라 태블릿 없이 칠판 소리만 듣고도 할 수 있다 */
import { h, shuffled } from './util.js';
import { store } from './store.js';
import { textOf } from './quiz.js';
import { quizzes, practice, says } from './submit.js';
import { ROOMS } from './rooms/index.js';
const line = (n) => h('div.pr-lines', {}, Array.from({ length: n }, () => h('i')));
function item(q, i) {
  /* 보기는 소스에 적은 차례가 아니라 물음마다 섞은 차례로 찍는다(첫 칸이 답인 것이 비치지 않게) */
  const a = store.q(q.id), v = a ? (q.once ? a.a : a.f) : null, opts = q.opts && q.opts.map((o, k) => (typeof o === 'string' ? { t: o, v: k } : o)), list = opts ? (q.fixed ? opts : shuffled(opts, 'paper' + q.id)) : q.n && q.name ? Array.from({ length: q.n }, (_, k) => ({ t: String(q.name(k)), v: k })) : null, on = (k) => (Array.isArray(v) ? v.includes(k) : v != null && String(v) === String(k));
  const blank = q.items ? h('p.pr-r', {}, q.items.map((x) => x.t).join(' · '), h('span', {}, q.items.map(() => '(      )').join(' → '))) : line(1);
  let mine = ''; try { if (a && !list) mine = textOf(q, v); } catch { mine = ''; }
  const r = q.once ? null : ROOMS.find((x) => x.qs?.includes(q)); /* 종이에는 화면이 없으니 어느 방의 물음인지, 무엇을 듣는 것인지 적는다 */
  return h('li', {}, h('p', {}, r?.year ? h('small', {}, r.when) : null, q.paper || q.ask || q.label), list ? h('div.pr-o', {}, list.map((o) => h('span', { class: a && on(o.v) ? 'on' : '' }, o.t || ''))) : mine ? h('p.pr-a', {}, mine) : blank);
}
export function bindPrint(app, lessonOf, titleOf) {
  const box = h('section', { id: 'sheet', 'aria-hidden': 'true' }); document.body.append(box);
  const fill = () => {
    const n = lessonOf(), P = practice(n), Q = quizzes(n), S = says(n);
    box.replaceChildren(...[h('header', {}, h('h1', {}, `판을 갈다 ${n}차시 `, h('small', {}, titleOf(n))), h('p', {}, '학번 ____________  이름 ____________')),
      P.length ? [h('h2', {}, '방에서 듣고'), h('ol', {}, P.map(item))] : null, Q.length ? [h('h2', {}, '귀로 가리기'), h('ol', {}, Q.map(item))] : null,
      S.length ? [h('h2', {}, '내 귀의 기록'), h('ul', {}, S.map((s) => { const v = s.get ? s.get() : store.say(s.id); return h('li', {}, h('p', {}, s.label.replace(/\(\d차시\)$/, '')), v ? h('p.pr-a', {}, v) : line(s.get ? 1 : 2)); }))] : null].flat().filter(Boolean));
  };
  addEventListener('beforeprint', fill); app.print = () => { if (!store.live()) return; document.body.classList.remove('sheet-on'); /* 포스터 인쇄를 취소한 뒤 표시가 남는 기기가 있다 */ fill(); window.print(); };
}
