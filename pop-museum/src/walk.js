/* 줄자: 모든 시대의 아리랑(108 BPM 합본)을 같은 순간에 함께 돌리고, 지금 자리의 것만 들리게 한다. 그래서 시대를 밀어도 노래가 끊기지 않는다 */
import { ac, wake, sample, mainOut } from './sound.js';
import { h, clamp } from './util.js';
import { store } from './store.js';
import { LOOK } from './eras.js';
import { plate } from './poster.js';
const PRE = .15, SEC = 8 * 4 * 60 / 108;
export class Walk {
  constructor(stops) { this.stops = stops; this.i = stops.length - 1; this.subs = new Set(); this.beats = 4; this.bars = 8; this.on = { drum: true, bass: true, chord: true, mel: true }; this.src = []; this.playing = false; this.turn = 0; }
  listen(f) { this.subs.add(f); return () => this.subs.delete(f); }
  say(w) { this.subs.forEach((f) => f(w)); }
  get slot() { const id = this.stops[this.i].id; return id ? Object.fromEntries(['drum', 'bass', 'chord', 'mel'].map((k) => [k, { id, tag: 'mix', key: k }])) : {}; }
  get at() { return this.playing ? (Math.max(0, ac().currentTime - this.T0) / SEC) % 1 : 0; }
  get step() { return Math.floor(this.at * 128); }
  async play() {
    /* 불러오는 사이 멈추거나 방을 떠났으면 null */ if (this.playing) return true; const my = ++this.turn, B = await Promise.all(this.stops.map((s) => (s.id ? sample('all-' + s.id).catch(() => null) : null))); if (my !== this.turn) return null; if (B.filter(Boolean).length < 3) throw new Error('줄자 소리'); const up = await wake(); if (my !== this.turn) return null; if (!up) return false; const c = ac(), t = c.currentTime + .06; this.T0 = t; this.bus = c.createGain(); this.bus.connect(mainOut());
    this.src = B.map((b, i) => { if (!b) return null; const n = c.createBufferSource(), g = c.createGain(); n.buffer = b; n.loop = true; n.loopStart = PRE; n.loopEnd = PRE + SEC; g.gain.value = i === this.i ? 1 : 0; n.connect(g).connect(this.bus); n.start(t, PRE); return { n, g }; }); this.playing = true; this.say('play'); return true;
  }
  to(i) { if (i === this.i) return; const c = this.playing && ac(), f = (j, v, d) => { const s = this.src[j]; if (c && s) { s.g.gain.cancelScheduledValues(c.currentTime); s.g.gain.setTargetAtTime(v, c.currentTime, d); } }; f(this.i, 0, .035); f(i, 1, .02); this.i = i; this.say('move'); }
  stop() { this.turn++; if (!this.playing) return; this.playing = false; const t = ac().currentTime, b = this.bus; setTimeout(() => b.disconnect(), 300); b.gain.setTargetAtTime(0, t, .02); for (const s of this.src) if (s) s.n.stop(t + .15); this.src = []; this.say('stop'); }
}
/* 줄자 부품. o: {id 금을 저장할 이름, before 지난번에 그은 금의 이름, need 몇 시대를 들러야 하나} */
export function walkRule(cx, stops, o) {
  const W = new Walk(stops), S = cx.stage, seen = new Set(), Y0 = 1896, Y1 = 2026, X = (y) => (y - Y0) / (Y1 - Y0) * 100, name = h('b.wk-y'), what = h('span.wk-n'), gear = h('i.wk-g', { 'aria-hidden': 'true' }), gearN = h('span.wk-gn'), knob = h('i.wk-k'), cut = h('i.wk-cut'), old = h('i.wk-cut.old');
  const bar = h('div.wk-bar', { role: 'slider', tabindex: '0', 'aria-label': '시대 밀기', 'aria-valuemin': '0', 'aria-valuemax': String(stops.length - 1) }, stops.map((s) => h('i.wk-t', { style: { left: X(s.y) + '%' } })), old, cut, knob), play = h('button.btn.wk-play', { type: 'button', on: { click: () => (W.playing ? W.stop() : go()) } }, '아리랑 듣기'), mark = h('button.btn.line', { type: 'button', disabled: true, on: { click: () => { store.choose(o.id, [stops[W.i - 1].y, stops[W.i].y]); face(); cx.done(); } } }, '');
  const step = (by) => h('button.wk-s', { type: 'button', 'aria-label': by < 0 ? '한 시대 앞으로' : '한 시대 뒤로', on: { click: () => to(W.i + by) } }, by < 0 ? '◀' : '▶');
  async function go() { S.app.hush(); S.deck.stop(); play.disabled = true; const wait = setTimeout(() => { play.textContent = '소리를 불러오는 중'; }, 400); try { if ((await W.play()) === false) S.app.toast('소리가 켜지지 않았어요. 한 번 더 눌러 주세요.'); } catch { S.app.toast('소리를 불러오지 못했어요. 인터넷을 확인해 주세요.'); } clearTimeout(wait); if (S.cx !== cx) return; /* 방을 떠났으면 새 방의 색을 건드리지 않는다 */ play.disabled = false; face(); }
  function to(i) { i = clamp(i, 0, stops.length - 1); if (i !== W.i) W.to(i); face(); }
  function near(e) { const r = bar.getBoundingClientRect(), y = Y0 + clamp((e.clientX - r.left) / r.width, 0, 1) * (Y1 - Y0); let b = 0; stops.forEach((s, i) => { if (Math.abs(s.y - y) < Math.abs(stops[b].y - y)) b = i; }); return b; }
  let down = false; bar.addEventListener('pointerdown', (e) => { down = true; bar.setPointerCapture?.(e.pointerId); to(near(e)); if (!W.playing) go(); }); bar.addEventListener('pointermove', (e) => { if (down) to(near(e)); }); for (const x of ['pointerup', 'pointercancel']) bar.addEventListener(x, () => { down = false; });
  bar.addEventListener('keydown', (e) => { const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]; if (m) { e.preventDefault(); to(W.i + m); } });
  function face() {
    const s = stops[W.i]; if (W.playing) seen.add(W.i); S.dress(s.id && LOOK[s.id] ? s.id : null); name.textContent = s.y; what.textContent = s.n; const art = `img/media-${s.m}.webp`; if (gear.dataset.art !== art) { gear.dataset.art = art; gear.style.setProperty('--art', 'none'); gear.style.visibility = 'hidden'; plate(art).then(() => { if (gear.dataset.art === art) { gear.style.setProperty('--art', `url(${art})`); gear.style.visibility = ''; } }, () => {}); } gearN.textContent = s.mn; knob.style.left = X(s.y) + '%'; bar.setAttribute('aria-valuenow', W.i); bar.setAttribute('aria-valuetext', `${s.y}년 ${s.n}`); play.textContent = W.playing ? '멈추기' : '아리랑 듣기'; play.classList.toggle('line', W.playing);
    const c = store.pick(o.id), p = o.before && store.pick(o.before), mid = (a) => X((a[0] + a[1]) / 2) + '%'; cut.hidden = !c; old.hidden = !p; if (c) cut.style.left = mid(c); if (p) old.style.left = mid(p); const can = W.i > 1 && seen.size >= (o.need || 5); mark.disabled = !can; mark.textContent = seen.size < (o.need || 5) ? (c ? `금을 옮기려면 ${o.need || 5}개 시대를 다시 들어 보세요` : `${o.need || 5}개 시대를 들으면 금을 그을 수 있어요`) : W.i > 1 ? `${stops[W.i - 1].y}년과 ${s.y}년 사이에 ${c && c[0] === stops[W.i - 1].y && c[1] === s.y ? '금을 그었습니다' : '금 긋기'}` : '오른쪽으로 밀면 금을 그을 수 있어요';
  }
  const P = S.poster, was = P.deck; P.deck = W; const un = W.listen(() => { P.dirty = true; P.go(); face(); }); cx.hush = () => W.stop(); cx.bye = () => { W.stop(); un(); P.deck = was; }; if (store.pick(o.id)) queueMicrotask(() => cx.done(true)); queueMicrotask(face);
  return h('div.wk', {}, h('div.wk-h', {}, name, gear, what, gearN), h('div.wk-r', {}, step(-1), bar, step(1)), h('div.row', {}, play, mark));
}
