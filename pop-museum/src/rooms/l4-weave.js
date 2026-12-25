/* 노래 짜기: 토막을 골라 띠에 놓으면 놓은 순서 그대로 이어서 울린다. 토막은 2008년 판(p08)의 아리랑 벌과 새 노래 벌에서 잘랐다.
   둘은 빠르기(126)와 조가 같아 어떤 순서로 이어도 박이 맞는다. 한 칸 = 여덟 마디(약 15초), 30초 창에서는 네 마디(약 7.6초) */
import { h, mmss } from '../util.js';
import { LAYERS, info } from '../sound.js';
import { store } from '../store.js';
import { Reel, ride } from './l4-reel.js';
const A = 'ari', B = 'new', ID = 'p08';
/* 전주: 반주로 시작해 북이 들어온다 / 1절: 노래와 반주뿐 → 모두 / 후렴: 짧은 말을 되풀이하는 아리랑 / 간주: 노래가 쉰다 / 2절: 모두 / 3절: 반주가 쉬고 저음과 북 */
const PART = {
  intro: { t: '전주', u: 1, p: [[A, 0, 4, ['chord']], [A, 4, 4, ['chord', 'drum']]] },
  v1: { t: '1절', u: 2, p: [[B, 0, 4, ['mel', 'chord']], [B, 4, 4, ['mel', 'chord']], [B, 0, 4, LAYERS], [B, 4, 4, LAYERS]] },
  hook: { t: '후렴', u: 2, p: [[A, 0, 4, LAYERS], [A, 4, 4, LAYERS], [A, 0, 4, LAYERS], [A, 4, 4, LAYERS]] },
  mid: { t: '간주', u: 1, p: [[A, 0, 4, ['drum', 'bass', 'chord']], [A, 4, 4, ['drum', 'bass', 'chord']]] },
  v2: { t: '2절', u: 2, p: [[B, 0, 4, LAYERS], [B, 4, 4, LAYERS], [B, 0, 4, LAYERS], [B, 4, 4, LAYERS]] },
  v3: { t: '3절', u: 2, p: [[B, 0, 4, ['mel', 'bass', 'drum']], [B, 4, 4, ['mel', 'bass', 'drum']], [B, 0, 4, LAYERS], [B, 4, 4, LAYERS]] },
};
export const KEYS = Object.keys(PART), nameOf = (k) => PART[k]?.t || '';
const piece = (k, [tag, from, bars, on], i) => ({ id: ID, tag, from, bars, on, k, i }), four = () => info(ID, A).sec / 2;
/* 띠 → 울릴 조각들. half: 네 마디씩만. 같은 토막을 잇달아 놓으면 그다음 네 마디로 이어진다 */
const cut = (row, half) => row.flatMap((k, i) => { const P = PART[k].p; if (!half) return P.map((x) => piece(k, x, i)); let n = 0; while (i - n > 0 && row[i - n - 1] === k) n++; return [piece(k, P[n % P.length], i)]; });
const units = (row, half) => row.reduce((s, k) => s + (half ? 1 : PART[k].u), 0);
/* 토막마다 처음 나오는 때(초) */
export const first = (row, half) => { const o = {}; let t = 0; for (const k of row) { o[k] ??= t; t += (half ? 1 : PART[k].u * 2) * four(); } return o; };
export const rowText = (row) => (row || []).map(nameOf).join(' → ');
export const USUAL = ['intro', 'v1', 'hook', 'mid', 'v2', 'hook', 'v3'];
const good = (a) => (Array.isArray(a) ? a.filter((k) => PART[k]) : []);
export const rowOf = (id) => good(store.pick(id));
/* 버린 토막과 앞으로 온 토막 */
export function moved(long, win) { const a = first(long), b = first(win, true); return { drop: Object.keys(a).filter((k) => !(k in b)), up: Object.keys(b).filter((k) => k in a && b[k] < a[k] - 1).map((k) => ({ k, a: a[k], b: b[k] })) }; }
/* d: {id, cap 칸 수, half, marks:[[칸, 글]], full(row, cx) 다 짜고 들은 뒤의 글, need 몇 칸부터 끝낼 수 있나, before 앞에 둘 것} */
export function weave(cx, d) {
  let row = rowOf(d.id), sel = -1, heard = !!store.pick(d.id + 'x'); const R = new Reel(), un = ride(cx, R), half = !!d.half;
  const track = h('div.l4-track', { role: 'group', 'aria-label': '짠 순서', style: { '--n': d.cap } }), marks = h('div.l4-marks', { 'aria-hidden': 'true', style: { '--n': d.cap } }, d.marks.map(([i, t]) => h('span', { style: { '--i': i } }, t))), say = h('p.q-say', { role: 'status' });
  const play = h('button.btn', { type: 'button', on: { click: () => (R.playing ? R.stop() : go(0)) } }, '짠 순서대로 듣기'), acts = h('div.l4-acts', {}, h('button', { type: 'button', on: { click: () => move(-1) } }, '앞으로'), h('button', { type: 'button', on: { click: () => move(1) } }, '뒤로'), h('button', { type: 'button', on: { click: drop } }, '빼기'));
  const pool = h('div.l4-pool', { role: 'group', 'aria-label': '노래 토막' }, KEYS.map((k) => h('button', { type: 'button', 'data-k': k, on: { click: () => add(k) } }, h('b', {}, PART[k].t), h('span', {}, half ? '8초' : `${PART[k].u * 15}초`))));
  async function go(i) { cx.app.hush(); cx.deck.stop(); R.list = cut(row, half); const k = R.list.findIndex((p) => p.i === i); play.disabled = true; let ok = false; try { ok = await R.play(Math.max(0, k)); } catch { cx.app.toast('소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'); } play.disabled = false; if (ok) loop(); face(); }
  function put(r) { row = r; R.stop(); /* 불러오던 옛 순서도 함께 거둔다 */ store.choose(d.id, row.slice()); face(); }
  function add(k) { if (units(row, half) + (half ? 1 : PART[k].u) > d.cap) return; sel = row.length; put([...row, k]); }
  function move(by) { const j = sel + by; if (sel < 0 || j < 0 || j >= row.length) return; const a = row.slice(); [a[sel], a[j]] = [a[j], a[sel]]; sel = j; put(a); }
  function drop() { if (sel < 0) return; const a = row.slice(); a.splice(sel, 1); sel = Math.min(sel, a.length - 1); put(a); }
  function tap(i) { const same = sel === i; sel = i; if (R.playing) { R.stop(); go(i); } else if (same) go(i); else face(); }
  /* 두 토막을 이어 들었거나(긴 판), 끝까지 들었으면(30초 창) 들은 것으로 친다 */
  function mark() { if (heard || units(row, half) < d.need) return; heard = true; store.choose(d.id + 'x', 1); face(); cx.done(); }
  R.listen((w) => { if (w === 'end' || w === 'piece' && !half && R.cur.i > 0 && R.cur.i !== R.list[R.k - 1]?.i) mark(); face(); });
  let raf = 0; function loop() { cancelAnimationFrame(raf); if (!el.isConnected || !R.playing) return; const p = R.cur, N = R.list.filter((x) => x.i === p.i), j = N.indexOf(p); track.style.setProperty('--at', String((start(p.i) + (j + R.part) / N.length * (half ? 1 : PART[p.k].u)) / d.cap)); raf = requestAnimationFrame(loop); }
  const start = (i) => units(row.slice(0, i), half);
  function face() {
    const used = units(row, half), now = R.playing ? R.cur?.i : -1, key = row.join(), act = document.activeElement; /* 순서가 그대로면 표시만 바꾼다: 새로 만들면 자판의 자리를 잃는다 */ if (track.dataset.row !== key) { track.dataset.row = key; track.replaceChildren(...row.flatMap((k, i) => { const n = half ? 1 : PART[k].u; return Array.from({ length: n }, (_, j) => h('button.l4-b', { type: 'button', 'data-k': k, 'data-i': i, tabindex: j ? '-1' : '0', 'aria-hidden': j ? 'true' : null, 'aria-label': `${i + 1}번째 ${PART[k].t}, ${mmss(start(i) * (half ? 1 : 2) * four())}부터`, class: `${j ? 'on2' : ''} ${j < n - 1 ? 'go2' : ''}`, on: { click: () => tap(i) } }, j ? '' : h('b', {}, PART[k].t))); }), ...Array.from({ length: d.cap - used }, () => h('i.l4-e')), h('i.l4-head')); }
    track.querySelectorAll('.l4-b').forEach((b) => { const i = +b.dataset.i; b.setAttribute('aria-pressed', String(i === sel)); b.classList.toggle('now', i === now); }); track.lastChild.hidden = !R.playing;
    play.disabled = !row.length; play.textContent = R.playing ? '멈추기' : '짠 순서대로 듣기'; play.classList.toggle('line', R.playing); acts.classList.toggle('off', sel < 0); acts.children[0].disabled = sel <= 0; acts.children[1].disabled = sel < 0 || sel >= row.length - 1; acts.children[2].disabled = sel < 0;
    for (const b of pool.children) b.disabled = used + (half ? 1 : PART[b.dataset.k].u) > d.cap; const left = d.cap - used; say.textContent = !row.length ? d.empty || '' : heard && used >= d.need ? d.full(row) : left && used < d.need ? '' : '이어서 들어 보세요.';
    if (act?.disabled && (acts.contains(act) || pool.contains(act))) (acts.contains(act) && acts.querySelector('button:not(:disabled)') || pool.querySelector('button:not(:disabled)') || play).focus({ preventScroll: true });
  }
  const el = h('div.l4-weave', { class: half ? 'half' : '' }, d.before || null, pool, h('div.l4-tw', {}, track, marks), h('div.row', {}, play, acts), say);
  cx.reel = R; const hush = () => { R.stop(); d.hush?.(); }; cx.hush = hush; cx.bye = () => { hush(); un(); cancelAnimationFrame(raf); }; face(); if (heard && units(row, half) >= d.need) queueMicrotask(() => cx.done(true)); return el;
}
/* 내 판의 첫 30초: 여기서 뚝 끊긴다 */
export function head30(cx, id) {
  const own = rowOf(id), row = own.length > 1 ? own : USUAL, R = new Reel(() => cut(row).slice(0, 4)), at = first(row).hook, b = h('button.btn.line', { type: 'button', on: { click: async () => { if (R.playing) return R.stop(); cx.app.hush(); cx.deck.stop(); await R.play().catch(() => cx.app.toast('소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.')); } } }), out = h('p.l4-cutoff', { role: 'status' });
  const bar = h('div.l4-mini', { 'aria-hidden': 'true' }, row.flatMap((k) => Array.from({ length: PART[k].u }, (_, j) => h('i', { class: j < PART[k].u - 1 ? 'go2' : '' }, j ? '' : PART[k].t)))), face = (w) => { b.textContent = R.playing ? '멈추기' : own.length > 1 ? '내 판의 첫 30초 듣기' : '보통 순서의 첫 30초 듣기'; if (w === 'end') out.textContent = at === undefined ? '여기서 끊깁니다. 이 판에는 후렴이 없습니다.' : at < 29 ? `여기서 끊깁니다. 후렴은 ${mmss(at)}에 나왔습니다.` : `여기서 끊깁니다. 후렴은 ${mmss(at)}에야 나옵니다.`; }; R.listen(face); face();
  return { row, el: h('div.l4-head30', {}, bar, h('div.row', {}, b, out)), stop: () => R.stop() };
}
