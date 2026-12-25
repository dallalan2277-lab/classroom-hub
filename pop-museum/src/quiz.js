/* 물음. 방 안에서는 맞을 때까지 다시 듣고, 귀로 가리기(once)에서는 한 번에 정한다.
   정답을 바로 알려 주지 않고 다시 들을 곳을 말해 준다. 까닭은 맞힌 뒤(또는 정한 뒤)에 */
import { h, shuffled } from './util.js';
import { store } from './store.js';
const who = () => window.Classroom?.student?.num || window.Classroom?.student?.name || '';
const LISTEN = '먼저 들어 보세요.';
/* 물음마다 글을 만드는 법: 제출할 때 쓴다 */
export const textOf = (d, a) => { if (a == null) return ''; if (d.text) return d.text(a); if (d.opts) { const o = d.opts.map((x, i) => (typeof x === 'string' ? { t: x, v: i } : x)).find((x) => String(x.v) === String(a)); return o ? o.t : String(a); } if (Array.isArray(a) && d.label) return a.map((i) => d.name ? d.name(i) : i + 1).join(', '); return Array.isArray(a) ? a.join(', ') : String(a); };
/* d: {id, label, ask, opts:[글|{t,v}], right, why, back(틀렸을 때 다시 들을 곳), hear(cx), once, fixed, print:[띠], free(듣지 않고도 고를 수 있음)} */
export function choice(cx, d) {
  const past = store.q(d.id), opts = d.opts.map((o, i) => (typeof o === 'string' ? { t: o, v: i } : o)), list = d.fixed ? opts : shuffled(opts, d.id + who()); let sel = past ? past.a : null, open = !!d.free;
  const over = () => { const q = store.q(d.id); return !!(q && (q.ok || q.end)); };
  const say = h('p.q-say', { role: 'status' }), go = h('button.btn', { type: 'button', disabled: true, on: { click: check } }, d.once ? '이걸로 정하기' : '확인'), box = h('div.opts', { role: 'radiogroup', 'aria-label': d.ask }, list.map((o) => h('button.opt', { type: 'button', role: 'radio', 'aria-checked': 'false', 'data-v': o.v, on: { click: () => pick(o.v), keydown: move } }, h('i', { 'aria-hidden': 'true' }), h('span', {}, o.t))));
  const el = h('div.q', { 'data-q': d.id }, d.ask ? h('p.q-ask', {}, d.ask) : null, box, h('div.q-foot', {}, go, say));
  function pick(v) { if (over() || !open) return; sel = v; face(); go.disabled = false; el.classList.remove('no'); say.textContent = ''; }
  function move(e) { const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!k) return; e.preventDefault(); const b = [...box.children], i = b.indexOf(e.currentTarget), n = b[(i + k + b.length) % b.length]; n.focus(); n.click(); }
  function face() { const q = store.q(d.id), end = over(); for (const b of box.children) { const v = b.dataset.v, on = String(v) === String(sel), good = end && String(v) === String(d.right); b.setAttribute('aria-checked', String(on)); b.disabled = !open && !end || end && !on && !good; b.classList.toggle('right', good); b.classList.toggle('miss', end && on && !good); b.tabIndex = on || sel == null && b === box.firstChild ? 0 : -1; } if (!open && !end) say.textContent = cx.hold > 1 ? '모두 들어 보세요.' : LISTEN; return q; }
  function check() { if (sel == null) return; const ok = String(sel) === String(d.right); store.answer(d.id, sel, ok, d.once); if (ok || d.once) solved(); else { el.classList.add('no'); go.disabled = true; say.textContent = d.back || '한 번 더 들어 보세요.'; if (d.hear) d.hear(cx, store.q(d.id)); } }
  function solved(quiet) { const q = face(); go.hidden = true; el.classList.remove('no'); el.classList.add('ok'); say.replaceChildren(d.once ? h('b', {}, q.ok ? '맞았어요. ' : '아니에요. ') : '', d.why || ''); if (d.print) cx.print(d.print); if (d.after) d.after(cx, q, quiet); cx.done(quiet); }
  if (over()) solved(true); else { face(); cx.gate(() => { open = true; if (over()) return; say.textContent = ''; face(); }); } return el;
}
/* 여러 개 고르기: 들리는 자리(또는 사람)를 모두 누른다. d: {id, n, right:[칸], name(i), group, follow(deck), why, back, print} */
export function cells(cx, d) {
  const past = store.q(d.id), on = new Set(past && Array.isArray(past.a) ? past.a : []); let open = !!d.free; const over = () => !!(store.q(d.id)?.ok || store.q(d.id)?.end);
  const say = h('p.q-say', { role: 'status' }), go = h('button.btn', { type: 'button', on: { click: check } }, d.once ? '이걸로 정하기' : '확인'), name = d.name || ((i) => i + 1);
  const box = h('div.cells', { role: 'group', 'aria-label': d.ask, class: d.words ? 'words' : '', style: { '--n': d.n } }, Array.from({ length: d.n }, (_, i) => h('button.cell', { type: 'button', 'aria-pressed': 'false', class: d.group && i % d.group === 0 && i ? 'gap' : '', on: { click: () => { if (over() || !open) return; on.has(i) ? on.delete(i) : on.add(i); el.classList.remove('no'); say.textContent = ''; face(); } } }, name(i))));
  const el = h('div.q', { 'data-q': d.id }, d.ask ? h('p.q-ask', {}, d.ask) : null, box, h('div.q-foot', {}, go, say));
  function face() { [...box.children].forEach((b, i) => { b.setAttribute('aria-pressed', String(on.has(i))); b.disabled = !open && !over(); }); go.disabled = !on.size; if (!open && !over()) say.textContent = cx.hold > 1 ? '모두 들어 보세요.' : LISTEN; }
  function check() { const a = [...on].sort((x, y) => x - y), ok = a.length === d.right.length && a.every((v, i) => v === d.right[i]); store.answer(d.id, a, ok, d.once); if (ok || d.once) solved(); else { el.classList.add('no'); say.textContent = d.back || '한 번 더 들어 보세요.'; if (d.hear) d.hear(cx); } }
  function solved(quiet) { face(); go.hidden = true; el.classList.add('ok'); say.replaceChildren(d.why || ''); if (d.print) cx.print(d.print); if (d.after) d.after(cx, store.q(d.id), quiet); cx.done(quiet); }
  if (over()) solved(true); else { face(); cx.gate(() => { open = true; if (!over()) { say.textContent = ''; face(); } }); }
  /* 소리가 도는 동안 지금 칸을 밝힌다(맞힌 뒤에만: 미리 밝히면 눈으로 풀린다) */
  if (d.follow) { let last = -1; const t = setInterval(() => { if (!el.isConnected) return clearInterval(t); const i = cx.deck.playing && over() ? d.follow(cx.deck) : -1; if (i === last) return; last = i; [...box.children].forEach((b, j) => b.classList.toggle('now', j === i)); }, 40); }
  return el;
}
/* 생각 고르기: 점수 없음, 언제든 바꿀 수 있다. d: {id, label, ask, opts, after(v)} */
export function vote(cx, d) { const opts = d.opts.map((o, i) => (typeof o === 'string' ? { t: o, v: i } : o)), box = h('div.opts', { role: 'radiogroup', 'aria-label': d.ask || cx.scene.ask }, opts.map((o) => h('button.opt', { type: 'button', role: 'radio', 'data-v': o.v, on: { click: () => { store.choose(d.id, o.v); face(); d.after?.(o.v, cx); cx.done(); } } }, h('i', { 'aria-hidden': 'true' }), h('span', {}, o.t)))); function face() { const v = store.pick(d.id); for (const b of box.children) b.setAttribute('aria-checked', String(v !== undefined && String(v) === b.dataset.v)); } face(); const el = h('div.q.vote', {}, d.ask ? h('p.q-ask', {}, d.ask) : null, box); if (store.pick(d.id) !== undefined) { queueMicrotask(() => { d.after?.(store.pick(d.id), cx); cx.done(true); }); } return el; }
/* 생각 쓰기: 점수 없음. d: {id, label, ask, hint, rows, min, max} */
export function write(cx, d) { const t = h('textarea', { rows: d.rows || 3, maxlength: d.max || 300, placeholder: d.hint || '', on: { input: () => { store.write(d.id, t.value.trim()); if (t.value.trim().length >= (d.min || 5)) cx.done(true); } } }); t.value = store.say(d.id); if (t.value.length >= (d.min || 5)) queueMicrotask(() => cx.done(true)); return h('label.write', {}, d.ask ? h('span', {}, d.ask) : h('span.sr', {}, cx.scene.ask), t); }
