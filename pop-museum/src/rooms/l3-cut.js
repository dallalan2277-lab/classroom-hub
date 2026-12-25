/* 3차시 부품 둘: 옛 판에서 두 박을 잘라 1992년 북 위에 되풀이해 얹는다 */
import { h, clamp, calm } from '../util.js';
import { ac, near, preload, sample } from '../sound.js';
import { store } from '../store.js';
import { pads } from '../kit.js';
import { follow, here } from './l3-beat.js';
const PRE = .15, X = .012, AHEAD = .22, SLOTS = 16, BEATS = 32, SEC = BEATS * 60 / 108;
export const OLD = { p30: '1930년 판', p36: '1936년 판', p55: '1955년 판' }, IDS = Object.keys(OLD);
const year = (id) => [(OLD[id] || '1992년 판').slice(0, 5), h('span', {}, ' 판')];
export const spot = (b) => `${Math.floor(b / 4) + 1}마디 ${b % 4 + 1}박`;
/* 조각: whole은 옛 판의 합본에서, part는 처음 듣는 노래의 연주자들에게서. run이면 자르지 않고 흘러간다 */
export const whole = (id, b) => ({ id, b, src: ['all-' + id] });
export const part = (id, b) => { let src; return { id, b, get src() { if (!src) { const t = near(id, 'nmix'); src = ['mel', 'chord', 'drum'].map((k) => `${id}-${t}-${k}`); } return src; } }; };
/* 판(deck)이 도는 동안 두 박마다 조각을 새로 놓는다. 박 바로 앞 0.012초 동안 앞 조각과 뒤 조각을 포개어 바꾸므로 이음매가 비거나 튀지 않고, 박의 첫소리도 깎이지 않는다 */
export class Cut {
  constructor(deck) { this.D = deck; this.buf = {}; this.live = new Map(); this.slots = []; this.k = 0; this.p = null; this.was = deck.playing; this.un = deck.listen((w) => { if (w === 'play') { this.sync(this.was); this.was = true; } else if (w === 'stop') { this.was = false; this.halt(); } }); }
  load(src) { return Promise.all(src.map(async (n) => { if (!this.buf[n]) this.buf[n] = await sample(n); })); }
  ok(p = this.p) { return !!p && p.src.every((n) => this.buf[n]); }
  get step() { return this.D.len / SLOTS; }
  /* 옛 판의 저음은 1992년 저음과 부딪쳐서 덜어 낸다 */
  get out() { if (!this.bus) { const c = ac(), f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 170; this.bus = c.createGain(); this.bus.gain.value = .8; this.bus.connect(f).connect(this.D.bus()); this.end = f; } return this.bus; }
  async set(p) {
    this.p = p; if (!p) { this.halt(); return true; } if (!this.ok(p)) { await this.load(p.src); if (this.p !== p) return false; } if (!this.D.playing) return true;
    /* 아직 소리 나지 않은 조각만 새것으로 바꾼다: 그래서 바로 다음 되풀이부터 들린다 */
    const t = ac().currentTime + .012; let first = 1 / 0; for (const [k, s] of this.live) if (s.at > t) { s.off(); this.live.delete(k); first = Math.min(first, k); } if (first < 1 / 0) this.k = first; if (this.tm) this.pump(); else this.sync(false); return true;
  }
  /* 판이 막 돌기 시작했으면 지금 자리의 중간부터, 돌던 판이 갈리는 중이면 갈리는 박부터 */
  sync(later) { this.halt(); if (!this.ok() || !this.D.playing) return; const c = ac().currentTime, x = (c + (later ? .05 : .06) - this.D.T0) / this.step; this.k = later ? Math.ceil(x - 1e-4) : Math.floor(x + 1e-4); this.place(this.k++, c + .06); this.pump(); this.tm = setInterval(() => this.pump(), 40); }
  pump() { const c = ac().currentTime; this.k = Math.max(this.k, Math.floor((c - this.D.T0) / this.step)); while (this.D.T0 + this.k * this.step - X < c + AHEAD) this.place(this.k++); }
  place(k, min = 0) {
    if (this.live.has(k) || !this.ok()) return; const c = ac(), p = this.p, t = this.D.T0 + k * this.step, e = t + this.step, at = Math.max(t - X, min, c.currentTime + .003), i = ((k % SLOTS) + SLOTS) % SLOTS; if (e - X - at < .04) return;
    const g = c.createGain(), v = g.gain, from = PRE + (p.run ? i * 2 : p.b) * SEC / BEATS + at - t; v.setValueAtTime(0, at); v.linearRampToValueAtTime(1, Math.max(t, at + X)); v.setValueAtTime(1, e - X); v.linearRampToValueAtTime(0, e); g.connect(this.out);
    const N = p.src.map((n) => { const s = c.createBufferSource(); s.buffer = this.buf[n]; s.connect(g); s.start(at, Math.max(0, from)); s.stop(e + .02); return s; }), off = () => { const x = c.currentTime; if (v.cancelAndHoldAtTime) v.cancelAndHoldAtTime(x); else { const y = v.value; v.cancelScheduledValues(x); v.setValueAtTime(y, x); } v.linearRampToValueAtTime(0, x + .015); N.forEach((s) => { try { s.stop(x + .03); } catch { /* 이미 멈춤 */ } }); };
    N[0].onended = () => { g.disconnect(); if (this.live.get(k)?.g === g) this.live.delete(k); }; this.live.set(k, { at, g, off }); this.slots[i] = p;
  }
  halt() { clearInterval(this.tm); this.tm = 0; for (const s of this.live.values()) s.off(); this.live.clear(); }
  free() { this.halt(); this.un(); const e = this.end; if (e) setTimeout(() => e.disconnect(), 120); }
}
/* 조각을 얹는 소리 단추: 여느 소리 단추에 cut을 더한 것. blind면 name()으로 밝힐 때까지 색을 감춘다. dress: 밝힌 뒤의 포스터. upto: 한 바퀴의 이만큼을 들어야 물음이 열린다(0~1) */
export function loopPads(cx, list, o = {}) {
  const cut = cx.cut = new Cut(cx.deck), items = list.map((it) => ({ ...it, look: o.blind ? null : it.look, /* 북만 울리고 조각이 아직이면 들은 것이 아니다 */ ready: it.cut ? () => cut.p === it.cut && cut.ok() : null })), sorry = () => cx.app.toast('소리를 불러오지 못했어요. 인터넷을 확인해 주세요.'), el = pads(here(cx, o.upto ? { heard: () => {} } : {}), items, { ...o, blind: false, on: (i, it) => { if (cx.deck.playing && !it.cut !== !cut.p) cx.deck.stop(); cut.set(it.cut || null).catch(sorry); } }), off = o.upto ? follow(cx, (on) => { if (on && cx.deck.at >= o.upto && (!cut.p || cut.ok())) cx.heard(true); }) : null, bye = cx.bye, name = el.name, P = cx.stage.poster;
  items.forEach((it) => it.cut && cut.load(it.cut.src).catch(sorry)); preload(items[0].pan[0], near(items[0].pan[0], items[0].pan[1]), items[0].on).catch(() => {}); /* 밝힌 뒤에는 데려온 연주자가 쉬고 있어도 포스터에 또렷이 찍힌다 */ el.name = () => { name(); items.forEach((it, i) => { it.look = list[i].look; }); P.still = list.some((it) => it.cut); if (o.dress) { o.dress(); cx.hook(o.dress); } }; cx.bye = () => { bye?.(); off?.(); cut.free(); P.still = false; }; return el;
}

/* 물결: 소리 크기를 폭만큼 나눠 가장 큰 값으로 잰다 */
const seen = new WeakMap();
function peaks(b, w) { const m = seen.get(b) || seen.set(b, {}).get(b); if (m[w]) return m[w]; const x = b.getChannelData(0), a = PRE * b.sampleRate, L = SEC * b.sampleRate / w, o = new Float32Array(w); let top = 0; for (let i = 0; i < w; i++) { let v = 0; for (let j = Math.floor(a + i * L), e = Math.floor(a + (i + 1) * L); j < e; j += 3) { const y = Math.abs(x[j] || 0); if (y > v) v = y; } o[i] = v; if (v > top) top = v; } for (let i = 0; i < w; i++) o[i] = (o[i] / (top || 1)) ** .8; return (m[w] = o); }
const sheet = (cv) => { const w = cv.clientWidth, hh = cv.clientHeight, q = Math.min(2, devicePixelRatio || 1), g = cv.getContext('2d'); cv.width = Math.round(w * q); cv.height = Math.round(hh * q); g.setTransform(q, 0, 0, q, 0, 0); return { g, w, hh, ink: (n) => getComputedStyle(cv).getPropertyValue(n).trim() }; };
function wave(g, P, from, n, x, y, half, up) { g.beginPath(); g.moveTo(x, y); for (let i = 0; i < n; i++) g.lineTo(x + i, y - Math.max(1, (P[from + i] || 0) * half)); g.lineTo(x + n, y); if (!up) for (let i = n - 1; i >= 0; i--) g.lineTo(x + i, y + Math.max(1, (P[from + i] || 0) * half)); g.closePath(); g.fill(); }
/* 물결 한 줄(고칠 수 없음): 조각이 있던 자리를 밝힐 때 */
export function found(p) {
  const cv = h('canvas.l3-cv', { 'aria-hidden': 'true' }), el = h('div.l3-found', {}, h('p.q-ask', {}, `${OLD[p.id]} ${spot(p.b)}부터 두 박`), h('div.l3-strip', {}, cv));
  const paint = async () => { const b = await sample('all-' + p.id).catch(() => null); if (!b || !cv.clientWidth) return; const { g, w, hh, ink } = sheet(cv), n = Math.round(w), P = peaks(b, n), a = Math.round(p.b / BEATS * n), m = Math.round(n / SLOTS); g.fillStyle = ink('--dark'); g.globalAlpha = .45; wave(g, P, 0, n, 0, hh / 2, hh / 2 - 6); g.globalAlpha = 1; g.fillStyle = ink('--stock'); g.fillRect(a, 0, m, hh); g.fillStyle = ink('--mel'); wave(g, P, a, m, a, hh / 2, hh / 2 - 6); g.strokeStyle = ink('--dark'); g.lineWidth = 4; g.strokeRect(a, 2, m, hh - 4); };
  new ResizeObserver(paint).observe(cv); return el;
}
/* 자르기. 창을 끌면 물결 위를 박마다 딱딱 옮겨 다니고, 되풀이가 새로 시작될 때마다 그 조각이 아래 1992년 판의 다음 칸에 찍힌다.
   d: {id 저장할 이름, after()} */
export function cutter(cx, d) {
  const S = cx.stage, D = cx.deck, cut = cx.cut = new Cut(D), was = store.pick(d.id); let p = whole(was?.p || IDS[0], was?.b ?? 0), moved = !!was, inked = false, ear = false, held = null, late = false, raf = 0, slot = -1, sent = -1; const done = Array(SLOTS).fill(null), drum = {};
  const cvs = {}, strip = {}, row = (id) => h('div.l3-row', {}, h('button.l3-name', { type: 'button', 'aria-label': OLD[id], on: { click: () => to(id, p.b) } }, year(id)), (strip[id] = h('div.l3-strip', { 'data-id': id }, (cvs[id] = h('canvas.l3-cv', { 'aria-hidden': 'true' })))));
  const wcv = h('canvas.l3-cv', { 'aria-hidden': 'true' }), win = h('div.l3-win', { role: 'slider', tabindex: '0', 'aria-label': '자르는 네모. 왼쪽·오른쪽 화살표로 한 박씩, 위·아래로 다른 판에 옮깁니다. 스페이스로 듣고 멈춥니다', 'aria-valuemin': '0', 'aria-valuemax': String(BEATS - 2), on: { keydown: key } }, wcv), old = h('div.l3-old', { on: { pointerdown: grab, pointermove: drag, pointerup: drop, pointercancel: drop } }, IDS.map(row), win);
  const ncv = h('canvas.l3-cv', { 'aria-hidden': 'true' }), head = h('i.l3-head', { hidden: true }), lane = h('div.l3-strip.new', {}, ncv, head), box = h('div.l3-cut', {});
  const play = h('button.btn', { type: 'button', on: { click: () => S.flip() } }, '듣기'), beat = h('button.btn.line', { type: 'button', on: { click: () => { D.solo(D.on.drum ? [] : ['drum', 'bass']); face(); } } }, ''), step = (by) => h('button.wk-s', { type: 'button', 'aria-label': by < 0 ? '네모를 한 박 앞으로' : '네모를 한 박 뒤로', on: { click: () => to(p.id, p.b + by) } }, by < 0 ? '◀' : '▶'), fix = h('button.btn', { type: 'button', on: { click: () => { store.choose(d.id, { p: p.id, b: p.b }); face(); d.after?.(); cx.done(); } } }, ''), say = h('p.l3-pos', { role: 'status' });
  box.append(old, h('div.l3-row', {}, h('span.l3-name', {}, year('p92')), lane), h('div.l3-tools', {}, play, step(-1), step(1), beat, say, fix));
  const sorry = () => cx.app.toast('소리를 불러오지 못했어요. 인터넷을 확인해 주세요.');
  function to(id, b) { b = clamp(b, 0, BEATS - 2); if (id === p.id && b === p.b) return; p = whole(id, b); moved = true; cut.set(p).catch(sorry); face(); }
  function near2(e) { const x = e.clientX - held, y = e.clientY; let id = p.id, best = 1 / 0; for (const k of IDS) { const r = strip[k].getBoundingClientRect(), m = Math.abs(y - r.top - r.height / 2); if (m < best) { best = m; id = k; } } const r = strip[id].getBoundingClientRect(); return [id, Math.round((x - r.left) / r.width * BEATS)]; }
  function grab(e) { if (e.target.closest('.l3-name')) return; const r = win.getBoundingClientRect(), on = e.clientX > r.left - 14 && e.clientX < r.right + 14 && e.clientY > r.top - 4 && e.clientY < r.bottom + 4; held = on ? e.clientX - r.left : r.width / 2; old.setPointerCapture?.(e.pointerId); win.classList.add('held'); to(...near2(e)); if (!D.playing) { if (e.pointerType === 'touch' && ac().state !== 'running') late = true; else S.play(); } e.preventDefault(); win.focus({ preventScroll: true }); }
  function drag(e) { if (held != null) to(...near2(e)); }
  function drop() { held = null; win.classList.remove('held'); if (late) { late = false; if (!D.playing) S.play(); } }
  function key(e) { const m = { ArrowLeft: -1, ArrowRight: 1 }[e.key], u = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (m) to(p.id, p.b + m); else if (u) to(IDS[clamp(IDS.indexOf(p.id) + u, 0, 2)], p.b); else if (e.key === ' ' || e.key === 'Enter') S.flip(); else return; e.preventDefault(); }
  /* 그리기 */
  const size = () => { const r = strip.p30; return { w: r.clientWidth, m: Math.round(r.clientWidth / SLOTS) }; };
  function paintOld() { for (const id of IDS) { const b = cut.buf['all-' + id], { g, w, hh, ink } = sheet(cvs[id]); g.fillStyle = ink('--dark'); g.globalAlpha = .3; for (let i = 0; i <= 8; i++) g.fillRect(Math.min(w - 1.5, i * w / 8), 0, 1.5, hh); g.globalAlpha = 1; if (b) wave(g, peaks(b, Math.round(w)), 0, Math.round(w), 0, hh / 2, hh / 2 - 5); else g.fillRect(0, hh / 2 - 1, w, 2); } }
  function paintWin() { const { w, m } = size(), { g, hh, ink } = sheet(wcv), b = cut.buf['all-' + p.id]; g.fillStyle = ink('--mel'); if (b && w) wave(g, peaks(b, Math.round(w)), Math.round(p.b / BEATS * w), m, 0, hh / 2, hh / 2 - 7); }
  function paintNew() {
    const { g, w, hh, ink } = sheet(ncv), n = Math.round(w), m = w / SLOTS, up = hh * .52; g.fillStyle = ink('--dark'); g.globalAlpha = .3; for (let i = 0; i <= SLOTS; i++) g.fillRect(Math.min(w - 1.5, i * m), 0, i % 2 ? 1 : 2, up); g.globalAlpha = 1; g.fillRect(0, up - 1, w, 2.5);
    const b = drum.b; g.globalAlpha = D.on.drum ? 1 : .25; if (b) wave(g, peaks(b, n), 0, n, 0, up + (hh - up) / 2, (hh - up) / 2 - 3); g.globalAlpha = 1; g.fillStyle = ink('--mel'); done.forEach((q, i) => { const o = q && cut.buf['all-' + q.id]; if (o) wave(g, peaks(o, n), Math.round(q.b / BEATS * n), Math.floor(m) - 1, Math.round(i * m) + 1, up / 2, up / 2 - 4); });
  }
  function face() {
    const r = strip[p.id], sv = store.pick(d.id), same = sv && sv.p === p.id && sv.b === p.b; win.style.width = r.clientWidth / SLOTS + 'px'; win.style.height = r.clientHeight + 12 + 'px'; win.style.transform = `translate(${r.offsetLeft + r.parentNode.offsetLeft + p.b / BEATS * r.clientWidth}px,${r.offsetTop + r.parentNode.offsetTop - 6}px)`; win.setAttribute('aria-valuenow', p.b); win.setAttribute('aria-valuetext', `${OLD[p.id]} ${spot(p.b)}부터 두 박`); box.querySelectorAll('.l3-old .l3-name').forEach((b, i) => b.setAttribute('aria-pressed', String(IDS[i] === p.id)));
    play.textContent = D.playing ? '멈추기' : '듣기'; play.classList.toggle('line', D.playing); beat.textContent = D.on.drum ? '1992년 북 빼기' : '1992년 북 넣기'; fix.disabled = !(moved && ear) || same; fix.textContent = same ? '정했어요' : '이 조각으로 정하기'; say.textContent = moved ? `${OLD[p.id]} ${spot(p.b)}부터` : '네모를 옮겨 보세요'; paintWin();
  }
  /* 조각이 다음 칸으로 떨어진다. 박에 맞춰 닿는다 */
  function fly(i, ms) { if (calm()) return; const a = win.getBoundingClientRect(), b = lane.getBoundingClientRect(), o = box.getBoundingClientRect(), c = h('canvas.l3-fly', { 'aria-hidden': 'true' }); c.width = wcv.width; c.height = wcv.height; c.getContext('2d').drawImage(wcv, 0, 0); c.style.width = a.width + 'px'; c.style.height = a.height + 'px'; box.append(c); const f = `translate(${a.left - o.left}px,${a.top - o.top}px)`, k = lane.clientHeight * .52 / a.height; c.animate([{ transform: f + ' scale(1)' }, { transform: `translate(${b.left - o.left + i * b.width / SLOTS}px,${b.top - o.top}px) scale(1,${k})` }], { duration: ms, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' }).onfinish = () => c.remove(); }
  function tick() {
    cancelAnimationFrame(raf); const on = D.playing; head.hidden = !on; if (!on) { slot = sent = -1; return; } const at = D.at, i = Math.floor(at * SLOTS), left = ((i + 1) / SLOTS - at) * D.len * 1000; if (!calm() || i !== slot) head.style.transform = `translateX(${(calm() ? i / SLOTS : at) * lane.clientWidth}px)`;
    if (i !== slot) { slot = i; inked = false; } if (!inked && cut.slots[i] && cut.live.size) { inked = true; done[i] = cut.slots[i]; paintNew(); } const nx = (i + 1) % SLOTS; if (left < 230 && sent !== nx && cut.ok()) { sent = nx; fly(nx, left); } raf = requestAnimationFrame(tick);
  }
  cx.hook(() => { face(); paintNew(); tick(); }); cx.gate(() => { ear = true; face(); }); cx.bye = () => { cancelAnimationFrame(raf); cut.free(); }; cut.p = p;
  cut.load(IDS.map((id) => 'all-' + id)).then(() => { paintOld(); cut.set(p); face(); }).catch(sorry); sample('p92-mix-drum').then((b) => { drum.b = b; paintNew(); }).catch(() => {});
  new ResizeObserver(() => { paintOld(); paintNew(); face(); }).observe(box); if (was) queueMicrotask(() => { d.after?.(); cx.done(true); }); return box;
}
