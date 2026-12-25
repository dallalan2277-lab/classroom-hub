// 화면 만들기 도구. 화면은 한 번만 만들고, 그 뒤에는 바뀐 글자와 속성만 고친다(초점·스크롤·영상을 잃지 않게).
import { ICONS } from './icons.js';
const NS = 'http://www.w3.org/2000/svg';

export function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style') for (const [p, x] of Object.entries(v)) el.style.setProperty(p, x);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && k !== 'list' && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  add(el, kids);
  return el;
}
function add(el, kids) { for (const c of kids.flat(3)) if (c != null && c !== false) el.append(c.nodeType ? c : String(c)); }
export const put = (el, ...kids) => { el.textContent = ''; add(el, kids); return el; };
export function s(tag, props, ...kids) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(props || {})) if (v != null) el.setAttribute(k, v);
  for (const c of kids.flat()) if (c != null) el.append(c);
  return el;
}
export const icon = (name) => s('svg', { viewBox: '0 0 256 256', class: 'ic', 'aria-hidden': 'true', fill: 'currentColor' }, s('path', { d: ICONS[name] }));
export const text = (el, v) => { v = String(v ?? ''); if (el.textContent !== v) el.textContent = v; };
const seen = (el, q) => [...(el?.querySelectorAll(q) || [])].find((x) => !x.disabled && x.getClientRects().length);
export function show(el, on) {
  if (el.hidden !== !!on) return;
  const at = !on && document.activeElement, had = at && at !== document.body && el.contains(at);
  el.hidden = !on;
  // 누른 단추가 사라지면 초점이 화면 맨 위로 튀지 않게 옆 단추로 옮긴다
  if (had) queueMicrotask(() => { if (document.activeElement === document.body || document.activeElement === at) (seen(el.parentElement, '.btn.main') || seen(el.parentElement, '.btn') || document.getElementById('panel'))?.focus({ preventScroll: true }); });
}
export const toTop = () => { const p = document.getElementById('panel'); if (p) p.scrollTop = 0; };

// 아이콘과 글자를 함께 둔 단추. set(글자, 아이콘)으로 바꾼다
export function button(label, { ic, cls = '', onclick, ...rest } = {}) {
  const span = h('span', {}, label), b = h('button', { type: 'button', class: `btn ${cls}`.trim(), onclick, ...rest }, ic && icon(ic), span);
  b.set = (t, i) => { text(span, t); if (i && b.dataset.ic !== i) { b.dataset.ic = i; b.querySelector('.ic')?.remove(); b.prepend(icon(i)); } };
  return b;
}
export const link = (label, href, { ic, cls = '', ...rest } = {}) => h('a', { class: `btn ${cls}`.trim(), href, ...rest }, ic && icon(ic), h('span', {}, label));

// 하나만 고르기(라디오). items [[값, 글자 또는 요소]]
let uid = 0;
export function choice(legend, items, value, onpick, { cls = '', hideLegend } = {}) {
  const name = `pick${++uid}`, inputs = new Map();
  const row = h('div', { class: `choice ${cls}`.trim() });
  const el = h('fieldset', { class: 'field' }, h('legend', { class: hideLegend ? 'sr' : '' }, legend), row);
  let was = null;
  el.fill = (list, key) => {                         // key가 그대로면 다시 만들지 않는다(초점을 잃지 않게)
    if (key != null && key === was) return; was = key; inputs.clear();
    put(row, list.map(([v, label]) => {
      const i = h('input', { type: 'radio', name, value: v }); inputs.set(String(v), i);
      i.addEventListener('change', () => onpick(v));
      return h('label', { class: 'opt' }, i, h('span', { class: 'opt-in' }, label));
    }));
  };
  el.set = (v) => { const i = inputs.get(String(v)); for (const x of inputs.values()) x.checked = x === i; };
  el.fill(items); el.set(value);
  return el;
}
export function toggle(label, on, onflip) {
  const i = h('input', { type: 'checkbox', checked: !!on });
  i.addEventListener('change', () => onflip(i.checked));
  const el = h('label', { class: 'switch' }, i, h('span', { class: 'switch-box', 'aria-hidden': 'true' }, icon('check')), h('span', {}, label));
  el.set = (v) => { i.checked = !!v; };
  return el;
}

// 받침에 맞는 조사
// ♯은 '샤프', ♭은 '플랫', 숫자는 읽는 소리로 받침을 따진다
const SAY = { '♯': '프', '♭': '랫', 0: '영', 1: '일', 2: '이', 3: '삼', 4: '사', 5: '오', 6: '육', 7: '칠', 8: '팔', 9: '구' };
const last = (w) => { const x = w[w.length - 1]; return (SAY[x] || x || '').charCodeAt(0) - 0xac00; };
export const josa = (w, a, b) => { const c = last(w); return w + (c >= 0 && c <= 11171 && c % 28 ? a : b); };
export const roJosa = (w) => { const c = last(w), f = c >= 0 && c <= 11171 ? c % 28 : 0; return w + (f && f !== 8 ? '으로' : '로'); };
// 코드 이름 뒤의 조사는 읽는 소리(씨, 지 세븐)에 맞춘다
export const cj = (c, a, b) => c.name + josa(c.say, a, b).slice(c.say.length);
export const cro = (c) => c.name + roJosa(c.say).slice(c.say.length);
