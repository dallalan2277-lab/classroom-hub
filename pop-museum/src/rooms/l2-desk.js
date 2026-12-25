/* 심의실: 노래 한 곡을 1초에 한 칸씩 눕힌 띠. 들으면서 그 자리에 줄을 긋는다.
   띠의 높낮이(v)는 영상의 소리 크기를 1초마다 잰 값(36단계)이고, 맞고 틀림은 없다 */
import { h, clamp, mmss, calm } from '../util.js';
import { store } from '../store.js';
import { filmOn } from '../film.js';
import { filmWall } from '../kit.js';
import { vote, write } from '../quiz.js';
import { rec, recs } from '../records.js';
export const SONG = {
  miin: { t: '미인', w: '신중현과 엽전들', word: '저속', v: 'giggkjghjkjjlmkjilmnmoqlhgjmpoorqfdgknonpnfcginnnomgdffpqspnqrxnprrulpruuniegijhhjjkiiddfffcefnplopkeefmmmorldijmolnqnjklonnoojfhjottwpruvvnttrqrsvzvmkjghfiigjmsqmlmnljnoofec95321000000' },
  why: { t: '왜 불러', w: '송창식', word: '방송 부적', v: 'knkinlnxttsuskdkklfh7fjmlgkiovydealqkj689almmh9bfmpofnvvwltfkihpsvsyooheqnooladjlqilkuwrcebeuoh68easrjkgglpqoluostzveoqnrxwvuwulorpttocgpgesqnvzvoafnlif' },
};
const KEYS = ['miin', 'why'], GUESS = ['〈미인〉은 방송 부적, 〈왜 불러〉는 저속', '〈미인〉은 저속, 〈왜 불러〉는 방송 부적'], len = (k) => SONG[k].v.length;
/* 영상 벽을 띠와 잇는다: 지금 몇 초인지 묻고(time), 그 자리로 보낸다(to) */
export function link(cx, keys, more) {
  const got = {}, want = {}, id = (k) => rec(k).id, on = (k) => { const f = filmOn(); return f && f.el.dataset.id === id(k) ? f : null; };
  const hear = (k) => { const f = on(k); if (!f) return; got[k] = f; if (want[k] != null) { const t = want[k]; delete want[k]; f.play(t); } };
  const el = filmWall(cx, recs(...keys.map((k) => [k, { start: 0, end: 0, tab: SONG[k].t, ...more, ontime: () => hear(k) }]))), tabs = [...el.querySelectorAll('.tv-tabs .btn')];
  const L = { el, at: keys[0], on, time: (k) => { const f = on(k); return f ? f.time() : null; }, show(k) { if (L.at !== k) tabs[keys.indexOf(k)].click(); }, to(k, t) { L.show(k); if (got[k]) got[k].play(t); else { if (Math.abs(t - (more?.start || 0)) > 1) want[k] = t; el.querySelector('.film-face')?.click(); } } };
  el.addEventListener('click', (e) => { const i = tabs.indexOf(e.target.closest('.btn')); if (i >= 0) { L.at = keys[i]; L.turn?.(); } }); return (cx.link = L);
}
/* 노래 하나. d: {S 줄을 담는 곳, save, old 앞에서 그은 줄, word 이유를 보일지, none '없다'도 고를지} */
function song(cx, k, d) {
  const G = SONG[k], N = len(k), v = [...G.v].map((c) => parseInt(c, 36) / 35), L = cx.link, S = d.S; let at = 0, ink = d.shut ? 1 : 0, sig = '', goal = 0;
  const lines = () => (Array.isArray(S[k]) ? S[k] : []), near = () => lines().find((t) => Math.abs(t - at) < 1.6);
  const cv = h('canvas.sv-cv', { tabindex: '0', role: 'slider', 'aria-label': `〈${G.t}〉에서 들을 자리`, 'aria-valuemin': 0, 'aria-valuemax': N, on: { pointerdown: (e) => { if (ink) return; const r = cv.getBoundingClientRect(); go((e.clientX - r.left) / r.width * N); }, keydown: (e) => { const m = { ArrowLeft: -2, ArrowRight: 2, ArrowDown: -2, ArrowUp: 2, PageDown: -15, PageUp: 15 }[e.key]; if (ink || !m && e.key !== 'Enter') return; e.preventDefault(); if (m && !L.on(k)) { at = clamp(at + m, 0, N - 1); face(); } else go(at + (m || 0)); } } }), g = cv.getContext('2d');
  const b = h('button.btn.line', { type: 'button', on: { click: draw } }), none = d.none ? h('button.btn.line', { type: 'button', 'aria-pressed': 'false', on: { click: () => { S[k] = S[k] === 0 ? [] : 0; d.save(); face(); } } }, '들리는 곳이 없다') : null, list = h('p.sv-t', { role: 'status' });
  const el = h('section.sv', { 'data-k': k, 'aria-label': G.t }, h('p.sv-h', {}, h('b', {}, G.t), h('span', {}, G.w), d.word ? h('strong', {}, h('small', {}, '금지 사유 '), G.word) : null), cv, h('div.sv-f', {}, b, none, list));
  /* 영상이 고른 자리에 닿기 전에는 바늘을 옛 시각으로 되돌리지 않는다(느린 인터넷에서 엉뚱한 자리에 줄이 그어진다) */
  function go(t) { at = clamp(t, 0, N - 1); goal = performance.now(); L.to(k, at); face(); }
  function draw() { const n = near(), a = lines(); S[k] = n != null ? a.filter((t) => t !== n) : [...a, Math.round(at)].sort((x, y) => x - y).slice(0, 12); d.save(); face(); }
  function face() { const a = lines(); b.textContent = near() != null ? '이 줄 지우기' : '이 자리에 줄 긋기'; b.disabled = at < 1; if (none) { none.disabled = at < 1 && S[k] !== 0; none.setAttribute('aria-pressed', String(S[k] === 0)); } const s = a.map(mmss).join(', '); if (list.textContent !== s) list.textContent = s; cv.setAttribute('aria-valuenow', Math.round(at)); cv.setAttribute('aria-valuetext', mmss(at)); paint(); }
  function paint() {
    const w = cv.clientWidth, hh = cv.clientHeight, q = Math.min(2, devicePixelRatio || 1); if (!w) return; if (cv.width !== Math.round(w * q) || cv.height !== Math.round(hh * q)) { cv.width = Math.round(w * q); cv.height = Math.round(hh * q); } g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, hh);
    const cs = getComputedStyle(cv), dark = cs.getPropertyValue('--dark').trim(), mel = cs.getPropertyValue('--mel').trim(), stock = cs.getPropertyValue('--stock').trim(), cw = w / N, X = (t) => t * cw; g.fillStyle = dark;
    v.forEach((x, i) => { const y = Math.max(2, x * (hh - 8)); g.globalAlpha = i <= at && at ? 1 : .5; g.fillRect(i * cw, (hh - y) / 2, Math.max(1, cw - 1), y); }); g.globalAlpha = 1;
    if (d.old) { g.strokeStyle = dark; g.lineWidth = 3; g.setLineDash([6, 5]); for (const t of d.old[k] || []) { g.beginPath(); g.moveTo(X(t), 0); g.lineTo(X(t), hh); g.stroke(); } g.setLineDash([]); }
    for (const t of lines()) { g.fillStyle = stock; g.fillRect(X(t) - 5, 0, 10, hh); g.fillStyle = mel; g.fillRect(X(t) - 3, 0, 6, hh); }
    if (!ink) { g.fillStyle = dark; g.fillRect(X(at) - 1.5, 0, 3, hh); g.fillRect(X(at) - 6, 0, 12, 5); } else { g.fillStyle = dark; g.fillRect(0, 0, w * ink, hh); if (ink === 1) { g.fillStyle = stock; g.font = '800 17px Pan,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`0:00부터 ${mmss(N)}까지`, w / 2, hh / 2 + 1); } }
  }
  /* 막힌 곳: 고른 몇 초가 아니라 노래 전체가 잉크로 덮인다 */
  function shut(quiet) { el.querySelector('.sv-f').hidden = true; cv.tabIndex = -1; if (quiet || calm()) { ink = 1; return paint(); } const t0 = performance.now(), f = (t) => { ink = clamp((t - t0) / 1400, .001, 1); paint(); if (ink < 1 && el.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); }
  new ResizeObserver(paint).observe(cv); if (d.shut) shut(true); face();
  return { el, face, shut, tick() { const t = L.time(k); if (goal && (t != null && Math.abs(t - at) < 1.5 || performance.now() - goal > 15000)) goal = 0; if (t != null && !goal) at = clamp(t, 0, N - 1); const s = Math.round(at * 4) + '|' + (near() ?? ''); if (s !== sig && !ink) { sig = s; face(); } } };
}
/* 두 노래를 나란히. 휴대폰에서는 지금 튼 노래만 보인다 */
function desk(cx, d) { cx.bye?.(); const T = KEYS.map((k) => song(cx, k, d)), el = h('div.sv-d', { 'data-at': cx.link.at }, T.map((s) => s.el)), t = setInterval(() => T.forEach((s) => s.tick()), 120); cx.link.turn = () => { el.dataset.at = cx.link.at; T.forEach((s) => s.face()); }; cx.bye = () => clearInterval(t); return { el, shut: (quiet) => T.forEach((s) => s.shut(quiet)) }; }
const spots = (S, none) => KEYS.filter((k) => S?.[k] !== undefined).map((k) => `${SONG[k].t}${none ? `(${SONG[k].word})` : ''} ${S[k] === 0 ? '들리는 곳이 없다' : S[k].length ? S[k].map(mmss).join(', ') : '긋지 않음'}`).join(' / ');
export const SAYS = [
  { id: 'mark1', label: '심의실 1 문제 삼았을 것 같은 자리', get: () => spots(store.pick('mark1')) }, { id: 'why1', label: '심의실 2 그은 까닭, 긋지 않은 까닭' },
  { id: 'guess2', label: '심의실 3 금지 사유 짐작', get: () => GUESS[store.pick('guess2')] || '' }, { id: 'mark2', label: '심의실 4 그 말이 들리는 곳', get: () => spots(store.pick('mark2'), true) },
];
export const found = () => spots(store.pick('mark2'), true);
export const deskWall = (cx) => link(cx, KEYS).el;
/* 첫 번째: 이유를 모른 채 듣고 줄을 긋는다 */
export function hearDesk(cx) {
  const S = store.pick('mark1') || {}; return [desk(cx, { S, save: () => { store.choose('mark1', S); cx.done(true); } }).el, write(cx, { id: 'why1', ask: '그은 까닭, 또는 긋지 않은 까닭', hint: '예: 1분쯤에 그었다. 여기서 소리가 갑자기 커진다.', rows: 2, max: 200 })];
}
/* 두 번째: 적힌 말이 어느 노래의 것인지 짐작하고, 그 말이 들리는 곳을 찾는다 */
export function wordDesk(cx) {
  const box = h('div.sv-w'), S = store.pick('mark2') || {};
  const wait = Object.create(cx, { done: { value: () => {} } });
  function ask() { box.replaceChildren(vote(wait, { id: 'guess2', ask: '어느 노래에 어느 말이 적혀 있을까요?', opts: GUESS, after: open })); }
  function open() {
    const old = store.pick('mark1') || {}, has = KEYS.some((k) => old[k]?.length), say = h('p.then', { role: 'status' }), go = h('button.btn', { type: 'button', on: { click: () => { S.shut = 1; store.choose('mark2', S); cx.app.quiet(); D.shut(); end(); } } }, '막힌 곳 보기'), left = () => KEYS.filter((k) => S[k] !== 0 && !S[k]?.length);
    const D = desk(cx, { S, old, word: true, none: true, shut: S.shut, save: () => { store.choose('mark2', S); face(); } });
    const face = () => { const l = left(); go.disabled = l.length === KEYS.length; /* 짝과 한 곡씩 맡아도 이어지게 한 곡이면 연다 */ say.textContent = l.length === 1 ? `〈${SONG[l[0]].t}〉에서는 어디였는지 짝에게 묻거나 직접 들어 보세요.` : l.length ? `목록에 적힌 말입니다. 그 말이 들리는 곳에 줄을 그으세요.${has ? ' 점선은 앞에서 그은 줄입니다.' : ''}` : ''; };
    const end = (quiet) => { go.hidden = true; say.textContent = '막힌 것은 어느 대목이 아니라 노래 전체였습니다. 목록에 적힌 것은 곡 이름, 지은 사람, 가수, 금지 사유 한마디입니다. 어느 대목이 그런지는 적혀 있지 않습니다.'; cx.done(quiet); };
    box.replaceChildren(D.el, h('div.q-foot', {}, go, say)); if (S.shut) end(true); else face();
  }
  if (store.pick('guess2') === undefined) ask(); else open(); return box;
}
