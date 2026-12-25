/* 장면에서 함께 쓰는 부품: 소리 단추, 순서 놓기, 손으로 선 긋기, 큰 영상, 옛 녹음 */
import { h, clamp, calm, shuffled } from './util.js';
import { LAYERS } from './sound.js';
import { film } from './film.js';
import { store } from './store.js';
import { choice } from './quiz.js';
import { plate } from './poster.js';
/* 밝힌 뒤 소리 단추에 붙는 재생 기계 그림 */
const MACHINE = { cylinder: 'img/media-cylinder.webp', sp: 'img/media-sp.webp', tape: 'img/media-tape.webp' };
/* 옛 녹음(원래 있던 소리 파일을 그대로 튼다). 한 번에 하나만 */
export class Old {
  constructor({ src, from = 0, to = 0 }) { this.src = src; this.from = from; this.to = to; this.subs = new Set(); }
  get playing() { return !!this.a && !this.a.paused; }
  /* 불러오는 동안에도 paused는 false라서, 정말 소리가 흐르는지는 따로 본다 */
  get sounding() { return this.playing && this.a.readyState > 2 && this.a.currentTime > this.from + .2; }
  say() { this.subs.forEach((f) => f()); }
  async play() { if (!this.a) { this.a = new Audio(); this.a.preload = 'none'; this.a.src = this.src; for (const e of ['play', 'pause', 'ended']) this.a.addEventListener(e, () => this.say()); this.a.addEventListener('timeupdate', () => { if (this.to && this.a.currentTime >= this.to) this.a.pause(); }); } else if (this.a.error) this.a.load(); if (this.a.currentTime < this.from || this.to && this.a.currentTime >= this.to - .2) this.a.currentTime = this.from; await this.a.play(); }
  stop() { if (this.a) this.a.pause(); }
}
/* 소리 단추. items: {t 이름, s 작은 글, pan:[판,벌,끼운 연주자], on:[켤 연주자], machine, rate, old:Old, name(밝힌 뒤 이름), look}
   all: 모두 들어야 고를 수 있다. blind: 그림과 색을 감춘다. fresh: 단추를 누를 때마다 처음부터 */
export function pads(cx, items, { all = items.length > 1, blind = false, fresh = false, on, onfull } = {}) {
  const S = cx.stage, D = cx.deck, got = new Set(); let cur = -1, t = 0; cx.hold = all && items.length;
  const live = (i) => cur === i && (items[i].old ? items[i].old.playing : D.playing);
  const el = h('div.pads', { role: 'group', 'aria-label': '소리 고르기', style: { '--n': items.length } }, items.map((it, i) => (it.b = h('button.pad', { type: 'button', 'aria-pressed': 'false', on: { click: () => tap(i) } }, h('i', { 'aria-hidden': 'true' }), h('b', {}, it.t), h('span', {}, it.s || '')))));
  const face = () => items.forEach((it, i) => { it.b.setAttribute('aria-pressed', String(live(i))); it.b.classList.toggle('got', got.has(i)); });
  const full = (i) => { got.add(i); face(); onfull?.(i); if (got.size === items.length || !all) cx.heard(true); }, sounds = (i) => live(i) && (items[i].old?.sounding ?? items[i].ready?.() ?? true), dry = items.map(() => 0), tries = items.map(() => 0);
  /* 바다 건너 도서관에 있는 옛 녹음은 학교 인터넷이 막을 수 있다. 끝내 안 나오면 물음이 잠긴 채로 남지 않게 연다 */
  const lost = (i) => { items[i].old.stop(); S.app.toast('녹음이 나오지 않으면 교실 화면의 소리로 듣고 고르세요.', 6000); full(i); };
  /* 1초마다 정말 소리가 나는지 보고, 나면 들은 것으로 친다. 인터넷이 느리면 날 때까지 기다린다. 소리가 없으면 다시 누르기 마련이라, 옛 녹음을 기다린 시간은 단추마다 쌓는다 */
  const mark = (i, n = 0) => { clearTimeout(t); t = setTimeout(() => { if (cur !== i || !items[i].b.isConnected) return; if (sounds(i)) { dry[i] = 0; return full(i); } if (items[i].old instanceof Old && live(i) && !got.has(i) && (++dry[i] > 11 || dry[i] > 4 && tries[i] > 2)) return lost(i); if (n < 120) mark(i, n + 1); }, 1000); };
  async function tap(i) {
    const it = items[i]; clearTimeout(t); if (live(i)) { it.old ? it.old.stop() : D.stop(); return face(); } items.forEach((x) => x.old?.stop()); cur = i; on?.(i, it);
    if (it.old) { D.stop(); S.app.hush(); face(); tries[i]++; mark(i); /* 답 없이 멈춘 녹음도 셀 수 있게 먼저 재기 시작한다 */ try { if ((await it.old.play()) === false && cur === i) S.app.toast('소리가 켜지지 않았어요. 한 번 더 눌러 주세요.'); } catch (e) { if (cur !== i || e?.name === 'AbortError') return face(); if (it.old instanceof Old && e?.name !== 'NotAllowedError') return lost(i); S.app.toast('소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'); } return face(); }
    const m = it.machine || 'clean', r = it.rate || 1; if (fresh || m !== (D.kind || 'clean') || r !== D.rate) { D.stop(); if (fresh) D.rest = 0; }
    D.machine(m); if (D.rate !== r) D.speed(r); face(); const job = S.hang(it.pan[0], it.pan[1], it.pan[2], blind ? null : it.look === undefined ? it.pan[0] : it.look, it.on || LAYERS), n = D.turn, hung = await job; if (hung === false || n !== D.turn) return face(); /* 그사이 멈췄거나 다른 것이 틀었다 */ if (cur !== i || !it.b.isConnected) return; /* 불러오는 사이 다른 장면으로 갔으면 울리지 않는다 */ if (!D.playing) await S.play(fresh ? 0 : undefined); face(); if (cur === i) mark(i);
  }
  cx.hush = () => items.forEach((x) => x.old?.stop()); cx.bye = () => { clearTimeout(t); items.forEach((x) => { x.old?.stop(); x.old?.subs.delete(face); }); };
  items.forEach((x) => x.old?.subs.add(face)); cx.hook(face); el.tap = tap; el.name = () => { blind = false; items.forEach((it) => { if (it.name) it.b.querySelector('span').textContent = it.name; if (it.name && MACHINE[it.machine] && !it.b.querySelector('u')) { const src = MACHINE[it.machine], u = h('u', { 'aria-hidden': 'true', style: { '--art': `url(${src})` } }); plate(src).then(() => { if (!it.b.querySelector('u')) it.b.append(u); }, () => {}); } }); }; if (D.playing) D.stop(); /* 앞 장면 소리가 멈출 단추 없이 남지 않게 */ face(); return el;
}
/* 순서 놓기. 카드마다 듣기와 앞뒤로 옮기기. d: {id, label, ask, items:[pads와 같은 꼴 + name], right:[번호 순서], ends:[왼쪽, 오른쪽], once, why} */
export function rank(cx, d) {
  const past = store.q(d.id), over = () => !!(store.q(d.id)?.ok || store.q(d.id)?.end); let row = past ? past.a.slice() : shuffled(d.items.map((_, i) => i), d.id + (window.Classroom?.student?.num || '')); if (!past && row.every((v, i) => v === d.right[i])) row.push(row.shift());
  let open = false; const P = pads(cx, d.items, { blind: !over(), all: true }), say = h('p.q-say', { role: 'status' }), go = h('button.btn', { type: 'button', disabled: true, on: { click: check } }, d.once ? '이 순서로 정하기' : '확인'), line = h('ol.rank'), cards = d.items.map((it, i) => h('li.rank-c', { 'data-i': i }, it.b, h('div.rank-m', {}, h('button', { type: 'button', 'aria-label': '앞으로 옮기기', on: { click: () => move(i, -1) } }, '◀'), h('button', { type: 'button', 'aria-label': '뒤로 옮기기', on: { click: () => move(i, 1) } }, '▶'))));
  function move(i, by) { if (over()) return; const a = row.indexOf(i), b = a + by; if (b < 0 || b >= row.length) return; [row[a], row[b]] = [row[b], row[a]]; put(); say.textContent = open ? '' : say.textContent; cards[i].querySelectorAll('button')[by < 0 ? 1 : 2]?.focus(); }
  function put() { line.replaceChildren(...row.map((i) => cards[i])); row.forEach((i, p) => { const [a, b] = cards[i].querySelectorAll('.rank-m button'); a.disabled = over() || !p; b.disabled = over() || p === row.length - 1; cards[i].classList.toggle('miss', over() && d.right[p] !== i); }); go.disabled = !open; if (!open && !over()) say.textContent = '모두 들어 보세요.'; }
  function check() { const ok = row.every((v, i) => v === d.right[i]); store.answer(d.id, row.slice(), ok, d.once); if (ok || d.once) solved(); else say.textContent = d.back || '다시 들어 보세요.'; }
  function solved(quiet) { put(); go.hidden = true; P.name(); say.replaceChildren(d.once ? h('b', {}, store.q(d.id).ok ? '맞았어요. ' : '아니에요. ') : '', d.why || ''); d.after?.(cx, store.q(d.id), quiet); cx.done(quiet); }
  const el = h('div.q', { 'data-q': d.id }, d.ask ? h('p.q-ask', {}, d.ask) : null, h('div.rank-w', {}, h('div.rank-e', {}, h('span', {}, d.ends?.[0] || '옛날'), h('span', {}, d.ends?.[1] || '요즘')), line), h('div.q-foot', {}, go, say));
  if (over()) solved(true); else { put(); cx.gate(() => { open = true; if (!over()) { say.textContent = ''; put(); } }); } return el;
}
/* 손으로 선 긋기: 먼저 긋고, 그다음 실제 선과 견준다. 점수 없음.
   d: {id, label, xs:[가로 이름], give:처음에 주어진 칸 수, max, real:[값], more:[{name, real, ink}], unit, name, go:'단추 글', after(cx), tick(v)} */
export function curve(cx, d) {
  const n = d.xs.length, saved = store.pick(d.id), v = d.real.map((x, i) => (i < d.give ? x : Array.isArray(saved?.v) ? saved.v[i] : null)); let shown = !!saved?.shown, k = shown ? 1 : 0, at = d.give, down = false;
  const cv = h('canvas.curve-cv', { tabindex: '0', role: 'slider', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': `${d.name} 선 긋기. 왼쪽·오른쪽 화살표로 자리를, 위·아래로 높이를 정합니다.` }), g = cv.getContext('2d'), go = h('button.btn', { type: 'button', on: { click: reveal } }, d.go || '실제와 견주기'), say = h('p.q-say', { role: 'status' }), pad = { l: 58, r: 26, t: 26, b: 34 };
  const el = h('div.curve', {}, h('div.curve-w', {}, cv), h('div.q-foot', {}, go, say));
  const X = (i, w) => pad.l + (w - pad.l - pad.r) * i / (n - 1), Y = (x, hh) => hh - pad.b - (hh - pad.t - pad.b) * clamp(x / d.max, 0, 1);
  function set(e) { if (shown) return; const r = cv.getBoundingClientRect(), i = Math.round((e.clientX - r.left - pad.l) / (r.width - pad.l - pad.r) * (n - 1)), y = clamp((r.height - pad.b - (e.clientY - r.top)) / (r.height - pad.t - pad.b), 0, 1) * d.max; if (i < d.give || i >= n) return; if (at !== i && down) { const a = Math.min(at, i), b = Math.max(at, i), from = v[at] ?? y; v[at] = from; for (let j = a + 1; j < b; j++) v[j] = from + (y - from) * (j - at) / (i - at); } v[i] = y; at = i; paint(); }
  cv.addEventListener('pointerdown', (e) => { down = true; cv.setPointerCapture?.(e.pointerId); const r = cv.getBoundingClientRect(); /* 그래프 바깥에서 대고 들어와도 첫 칸부터 이어진다 */ at = clamp(Math.round((e.clientX - r.left - pad.l) / (r.width - pad.l - pad.r) * (n - 1)), d.give, n - 1); set(e); }); cv.addEventListener('pointermove', (e) => { if (down) set(e); }); for (const x of ['pointerup', 'pointercancel']) cv.addEventListener(x, () => { down = false; });
  cv.addEventListener('keydown', (e) => { if (shown) return; const m = { ArrowLeft: -1, ArrowRight: 1 }[e.key], u = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (!m && !u) return; e.preventDefault(); if (m) at = clamp(at + m, d.give, n - 1); else v[at] = clamp((v[at] ?? v[at - 1] ?? 0) + u * d.max / 20, 0, d.max); paint(); });
  function path(a, ink, wd, dash, upto = n) { g.strokeStyle = ink; g.lineWidth = wd; g.lineJoin = g.lineCap = 'round'; g.setLineDash(dash || []); g.beginPath(); let on = false; const w = cv.clientWidth, hh = cv.clientHeight; for (let i = 0; i < n; i++) { if (a[i] == null) { on = false; continue; } if (i > upto) { const j = Math.floor(upto); if (i === j + 1 && upto % 1) { const f = upto % 1; g.lineTo(X(j + f, w), Y(a[j] + (a[i] - a[j]) * f, hh)); } break; } on ? g.lineTo(X(i, w), Y(a[i], hh)) : g.moveTo(X(i, w), Y(a[i], hh)); on = true; } g.stroke(); g.setLineDash([]); }
  function paint() {
    const w = cv.clientWidth, hh = cv.clientHeight, q = Math.min(2, devicePixelRatio || 1); if (!w) return; cv.width = w * q; cv.height = hh * q; g.setTransform(q, 0, 0, q, 0, 0); const cs = getComputedStyle(cv), dark = cs.getPropertyValue('--dark').trim(), mel = cs.getPropertyValue('--mel').trim(), px = document.body.classList.contains('board') ? 23 : 15; g.font = `700 ${px}px Pan,sans-serif`; g.fillStyle = dark; g.textBaseline = 'middle';
    for (const t of d.ticks || []) { const y = Y(t, hh); g.globalAlpha = .22; g.fillRect(pad.l, y, w - pad.l - pad.r, 1.5); g.globalAlpha = 1; g.textAlign = 'right'; g.fillText(d.tick ? d.tick(t) : t, pad.l - 8, y); }
    g.textAlign = 'center'; const each = Math.ceil(n * 44 * px / 15 / (w - pad.l - pad.r)); d.xs.forEach((x, i) => { if (i % each === 0 || i === n - 1) g.fillText(x, X(i, w), hh - 14); });
    if (!shown && v.every((x, i) => i < d.give || x == null)) { g.globalAlpha = .7; g.textAlign = 'center'; g.fillText('여기에 손가락으로 선을 그어 보세요', (pad.l + w) / 2, hh * .5); g.globalAlpha = 1; }
    path(v, dark, 5, k ? [2, 9] : null); if (d.give) path(d.real.map((x, i) => (i < d.give ? x : null)), dark, 6); if (k) { path(d.real, mel, 7, null, k * (n - 1)); (d.more || []).forEach((m) => { path(m.real, cs.getPropertyValue(m.ink || '--bass').trim(), 6, null, k * (n - 1)); }); }
    if (k >= 1) for (const m of [{ name: d.name, real: d.real, at: d.nameAt }, ...(d.more || [])]) { const i = m.at ?? n - 1; g.textAlign = i > n / 2 ? 'right' : 'left'; g.fillStyle = dark; g.fillText(m.name, X(i, w), Y(m.real[i], hh) - 18); }
    /* 자판으로 그을 때는 지금 칸이 보여야 한다 */ const c = clamp(at, 0, n - 1), y = v[c] == null ? null : Math.round(v[c] / d.max * 100); cv.setAttribute('aria-valuenow', y ?? 0); cv.setAttribute('aria-valuetext', shown ? '다 그었습니다' : `${n}칸 가운데 ${c + 1}번째, ${y == null ? '아직 긋지 않음' : `높이 ${y}`}`);
    if (!shown && cv.matches(':focus-visible')) { g.globalAlpha = .3; g.fillStyle = dark; g.fillRect(X(c, w) - 1.5, pad.t, 3, hh - pad.t - pad.b); g.globalAlpha = 1; g.beginPath(); g.arc(X(c, w), Y(v[c] ?? 0, hh), 10, 0, 7); g.fillStyle = mel; g.fill(); }
    go.disabled = v.some((x) => !Number.isFinite(x));
  }
  function reveal() { shown = true; store.choose(d.id, { v: v.map((x) => Math.round(x)), shown: 1 }); go.hidden = true; say.textContent = d.why || ''; if (calm()) { k = 1; paint(); } else { const t0 = performance.now(), f = (t) => { k = clamp((t - t0) / 1600, 0.001, 1); paint(); if (k < 1 && el.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); } d.after?.(cx); cx.done(); }
  if (shown) { go.hidden = true; say.textContent = d.why || ''; queueMicrotask(() => { d.after?.(cx); cx.done(true); }); } for (const x of ['focus', 'blur']) cv.addEventListener(x, paint); new ResizeObserver(paint).observe(cv); return el;
}
/* 큰 화면 영상: 한 번에 하나만 보이고, 둘이면 아래 단추로 바꾼다. list: [{id, start, end, title, by, note, tab}]
   영상이 막힌 교실에서도 물음은 풀 수 있어야 한다: 틀기를 눌렀는데 12초 동안 플레이어가 아무 소식이 없거나, 소식은 오는데 40초가 지나도 노래가 안 나오면 연다. 유튜브로 나가서 들어도 연다 */
export function filmWall(cx, list) {
  if (cx.scene.filmAll) cx.hold = list.length; /* 다 들어야 열리는 장면은 안내도 '모두 들어 보세요.'로 */
  const seen = new Set(), heard = (id) => { seen.add(id); if (!cx.scene.filmAll || seen.size === list.length) cx.heard(true); }, F = list.map((f) => film({ ...f, onplay: () => { cx.deck.stop(); heard(f.id); f.onplay?.(); } })), tv = h('div.tv-screen'), note = h('p.tv-note'), tabs = h('div.row.tv-tabs', { hidden: list.length < 2 }, list.map((f, i) => h('button.btn.line', { type: 'button', 'aria-pressed': 'false', on: { click: () => show(i) } }, f.tab || f.title)));
  function show(i) { F.forEach((f, j) => { if (j !== i) f.stop(); }); tv.replaceChildren(F[i].el); const f = list[i]; note.replaceChildren(f.note || '', ' ', h('a', { href: `https://youtu.be/${f.id}?t=${Math.floor(f.start || 0)}`, target: '_blank', rel: 'noopener', on: { click: () => heard(f.id) } }, '안 보이면 유튜브에서 열기')); [...tabs.children].forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))); }
  const el = h('div.tv-wall', {}, tabs, tv, note), late = (f, id) => { if (!el.isConnected || seen.has(id)) return; heard(id); cx.app.toast('영상이 나오지 않으면 아래 링크나 교실 화면의 소리로 듣고 고르세요.', 6000); };
  F.forEach((f, i) => { let tm = 0; const id = list[i].id; f.onopen = () => { clearTimeout(tm); tm = setTimeout(() => { if (f.awake) tm = setTimeout(late, 28000, f, id); else late(f, id); }, 12000); }; f.onclose = () => clearTimeout(tm); }); /* 다른 영상으로 옮기면 앞 영상은 세지 않는다 */ show(0); return el;
}
/* 귀로 가리기 한 문항 = 한 화면. 정하기 전에는 빈 종이, 정하면 그 시대 포스터가 찍힌다.
   q: 물음 정의(once) + clips:[소리], look: 밝힌 뒤 포스터(keys: 다른 시대에서 데려온 연주자), make(cx,q): 고르기 대신 쓸 부품 */
export function ear(q, no, of) {
  const open = (cx, quiet) => { cx.stage.el.classList.add('open'); cx.stage.dress(q.look, q.keys); cx.pads?.name(); if (!quiet) cx.stage.poster.fit(true); };
  return { kind: 'blind', pan: null, look: null, ask: `귀로 가리기 ${no}/${of}`, sub: no === 1 ? '점수에 들어가는 물음입니다. 한 번 정하면 바꿀 수 없으니 충분히 들어 보세요.' : null, tip: q.tip, wall: q.clips ? (cx) => (cx.pads = pads(cx, q.clips, { blind: true, all: true })) : null, build: (cx) => (q.make || choice)(cx, { ...q, once: true, after: (c, a, quiet) => open(cx, quiet) }) };
}
