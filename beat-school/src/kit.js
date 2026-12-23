// 3D 드럼 세트를 무대에 올린다. 3D를 못 켜는 기기에서는 같은 자리의 사진으로 대신한다(누르기·듣기는 같다)
import { h, clamp } from './util.js';
import { INST, EXTRA } from './inst.js';
let ready = null;
const V = '2', script = (src) => new Promise((ok, no) => { if (window.BeatKit3D) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
const load = (tier) => (ready ||= (async () => { if (/[?&]kit=flat/.test(location.search)) throw Error('flat'); await script(`kit3d.js?v=${V}`); return window.BeatKit3D.createKit({ url: `assets/m/${tier < 1 ? 'kit-lo' : 'kit'}.glb`, tier, reduced: matchMedia('(prefers-reduced-motion: reduce)').matches }); })().catch((e) => { console.info('드럼 세트를 사진으로 보여 줘요', e && e.message); return null; }));
// 소리 이름 ↔ 세트 부분
export const PART = { kick: 'kick', snare: 'snare', closedHat: 'hat', openHat: 'hat', pedalHat: 'pedal', tomHigh: 'tomHigh', tomMid: 'tomMid', floorTom: 'floorTom', crash: 'crash' };
export const SAY = { kick: ['쿵', '킥', INST.kick.color], snare: ['딱', '스네어', INST.snare.color], hat: ['츠', '하이햇', INST.closedHat.color], tomHigh: [EXTRA.tomHigh.say, '높은 탐', EXTRA.tomHigh.color], tomMid: [EXTRA.tomMid.say, '중간 탐', EXTRA.tomMid.color], floorTom: [EXTRA.floorTom.say, '플로어탐', EXTRA.floorTom.color], crash: [EXTRA.crash.say, '크래시 심벌', EXTRA.crash.color], pedal: ['칙', '하이햇 발판', EXTRA.pedalHat.color] };
const FLAT = {player: {kick: [54.2, 60.7, 11.2], snare: [38.1, 54.1, 8.7], tomHigh: [47.6, 26.3, 5.4], tomMid: [62.2, 27.5, 6.4], floorTom: [79.8, 55.0, 9.4], hat: [16.9, 31.3, 8.3], crash: [34.9, 14.9, 8.4], pedal: [26.0, 88.4, 2.8]}, audience: {kick: [43.1, 53.2, 11.6], snare: [58.1, 28.9, 7.0], tomHigh: [48.8, 22.1, 5.9], tomMid: [33.4, 22.3, 6.9], floorTom: [24.8, 30.6, 7.7], hat: [75.0, 12.2, 7.5], crash: [62.3, 9.9, 10.0], pedal: [69.3, 60.6, 2.6]}};

// 무대에 세트를 놓고, 소리·가루·누르기를 이어 준다
export function mountKit(c, { onHit = null, parts = Object.keys(SAY), view = 'player', piles = ['hat', 'snare', 'kick'], orbit = true } = {}) {
  const { stage, audio } = c, host = stage.host; stage.free({}); c.auto = false; host.classList.add('has-kit'); let gone = false, shut = true; const off = {};
  const T = c.kit = { K: null, view, off, shut: () => shut, play: null, ready: null, names: false };
  // 사진과 3D는 카메라가 같다. 사진을 먼저 놓고, 3D가 준비되면 그 자리에서 바꾼다
  const im = h('img', { alt: '', draggable: 'false' }), flat = h('div.kit-flat', { 'aria-hidden': 'true' }, im); const src = () => { im.src = `assets/img/kit-${T.view}.webp`; };
  const box = () => { const k = Math.min(stage.w / 1600 / .86, stage.h / 1100 / 1.02), w = 1600 * k, hh = 1100 * k; return { x: (stage.w - w) / 2, y: (stage.h - hh) / 2, w, h: hh }; };
  const pos = (id) => { if (T.K) return T.K.screen(id); const p = FLAT[T.view][id], b = box(); return p && { x: b.x + p[0] / 100 * b.w, y: b.y + p[1] / 100 * b.h, r: p[2] / 100 * b.w }; };
  T.screen = pos; T.pick = (x, y) => { if (T.K) return T.K.pick(x, y); let best = null, d0 = 40; for (const id in SAY) { const p = pos(id), d = Math.hypot(p.x - x, p.y - y) - p.r; if (d < d0) { d0 = d; best = { id, at: null }; } } return best; };
  // 가루: 악기마다 한 무더기, 막 가운데에 얹힌다
  const put = () => { for (const id of T.piles) { const p = pos(id); if (!p || p.hide) { stage.grains.drop('kt:' + id, true); continue; } const [x, y] = stage.un(p.x, p.y), cym = id === 'hat' || id === 'crash'; stage.grains.put('kt:' + id, { x, y, s: clamp(p.r / stage.U * (cym ? .26 : id === 'kick' ? .34 : .36), .03, .2), a: off[id] || T.dark ? 0 : 1, color: SAY[id][2], shape: cym ? 'cluster' : id === 'snare' ? 'burst' : 'disc', ease: 30 }); } };
  T.piles = piles.slice(); T.hit = (id, vel = .8, t = performance.now() / 1000, at = null, dur) => { if (T.K) T.K.strike(id, vel, t, at); if (!T.dark && T.piles.includes(id)) stage.grains.hit('kt:' + id, .3 + vel * .6, t); };
  T.say = (id, text) => { const p = pos(id); if (!p) return; const [x, y] = stage.un(p.x, p.y - p.r * .55); c.pop(text || (id === 'hat' ? (shut ? '츠' : '치이') : SAY[id][0]), x, y, { color: SAY[id][2], size: .16, life: 800 }); };
  T.sound = (id) => (id === 'hat' ? (shut ? 'closedHat' : 'openHat') : id === 'pedal' ? 'pedalHat' : id);
  T.setShut = (v) => { shut = v; if (T.K) T.K.pedal(v); };
  T.mute = (id, v) => { off[id] = v; if (T.K) T.K.show(id, !v); if (id === 'hat' && T.K) T.K.show('pedal', !v); put(); mark(); };
  T.look = (v) => { T.view = v; if (T.K) T.K.look(v); else { src(); put(); mark(); } };
  T.dim = (v) => { T.dark = v; spots.hidden = v; if (T.K) { T.K.dimT = v ? 1 : 0; T.K.wake(); } else flat.style.opacity = v ? .08 : 1; c.light(v ? 'dim' : 'lit'); put(); };
  // 이름표: 누르기 전에는 숨겨 두고, 만난 악기만 이름이 붙는다
  const tags = {}; T.tag = (id, on = true, text) => { if (!on) { tags[id]?.remove(); delete tags[id]; return; } if (!tags[id]) { tags[id] = h('span.kit-tag', { 'aria-hidden': 'true' }); stage.on.append(tags[id]); } tags[id].textContent = text || SAY[id][1]; mark(); };
  const mark = () => { for (const id in tags) { const p = pos(id); if (!p) continue; const down = id === 'pedal' ? p.r + 6 : id === 'hat' || id === 'crash' ? p.r * .72 : p.r * (id === 'kick' ? .62 : .66); tags[id].style.transform = `translate(${p.x.toFixed(1)}px,${(p.y + down).toFixed(1)}px) translate(-50%,-50%)`; tags[id].dataset.off = off[id] ? '1' : '0'; } if (spots.contains(document.activeElement)) place(); };
  // 글쇠·화면 낭독기로도 칠 수 있게 악기마다 보이지 않는 단추를 둔다. 초점이 오면 악기 둘레에 테가 생긴다
  const spots = h('div.kit-spots', { role: 'group', 'aria-label': '드럼 세트' }), hot = {}; for (const id of parts) { hot[id] = h('button.kit-spot', { type: 'button', 'aria-label': `${SAY[id][1]} 치기`, on: { click: () => T.touch(id) } }); spots.append(hot[id]); }
  const place = () => { for (const id in hot) { const p = pos(id); if (p) Object.assign(hot[id].style, { left: p.x - p.r + 'px', top: p.y - p.r + 'px', width: p.r * 2 + 'px', height: p.r * 2 + 'px' }); } }; spots.addEventListener('focusin', place); stage.on.append(spots);
  // 누르기: 닿는 순간 소리가 난다. 빈 곳을 끌면 둘러본다
  let drag = null; const xy = (e) => { const b = host.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  stage.onpointer = (type, p, e) => { if (type === 'down') { const [x, y] = xy(e), q = T.pick(x, y); e.preventDefault(); if (q && parts.includes(q.id)) T.touch(q.id, q.at, e); else if (orbit) drag = [e.clientX, e.clientY]; } else if (type === 'move' && drag && T.K) { T.K.orbit(e.clientX - drag[0], e.clientY - drag[1]); drag = [e.clientX, e.clientY]; } else if (type === 'up' || type === 'leave') drag = null; };
  T.touch = async (id, at = null, e = null) => { if (audio.state !== 'running' && !(await audio.unlock())) return; if (gone || (onHit && onHit(id, 'before') === false)) return; if (id === 'pedal') T.setShut(!shut); const s = T.sound(id); if (id === 'pedal') { if (shut) audio.hit(s, { vel: .8 }); } else audio.hit(s, { vel: .85 }); T.hit(id, .85, performance.now() / 1000, at); if (id !== 'pedal' || shut) T.say(id); onHit && onHit(id, 'after'); };
  c.keys = (k) => { const id = PART[k]; if (!id || !parts.includes(id)) return; if (k === 'closedHat') T.setShut(true); if (k === 'openHat') T.setShut(false); T.touch(id); }; host.classList.add('tappable');
  // 소리에 맞춰 움직이기
  c.beats.add((ev, t) => { if (T.still) return; for (const q of ev.hits) { const id = PART[q.inst]; if (!id || off[id]) continue; if (id === 'hat') T.setShut(q.inst === 'closedHat'); T.hit(id, q.vel, t); } });
  c.every((t, dt, p) => { if (T.K) { const P = T.pattern && T.pattern(), n = stage.steps, on = p && P && !T.still; const K = T.K; K.tick(t, dt, on ? { step: p.step, n, sps: 60 / c.bpm / stage.perBeat, rows: { hat: (P.closedHat || []).map((v, i) => v || P.openHat?.[i]), snare: P.snare || [], kick: P.kick || [] } } : null); if (T.K === K && K.drew === t) { put(); mark(); } } });
  const cls = host.querySelector('.plates'); stage.onfit = () => { if (T.K) { T.K.size(stage.w, stage.h); T.K.tick(performance.now() / 1000, .016, null); } else { const b = box(); Object.assign(im.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' }); } put(); mark(); };
  cls.after(flat); src(); stage.fit();
  T.ready = load(stage.tier).then((K) => {
    if (gone || !K || !K.ok) return T; T.K = K; K.dimT = K.dim = T.dark ? 1 : 0; for (const id in K.parts) if (id !== 'throne') K.show(id, !off[id]); for (const id in PART) K.tint(PART[id], '#000', 0); K.slow(null); K.look(T.view, true); K.pedal(shut);
    K.onlost = () => { T.K = null; K.canvas.remove(); ready = Promise.resolve(null); if (gone) return; flat.style.opacity = T.dark ? .08 : 1; if (!flat.isConnected) cls.after(flat); src(); stage.fit(); };
    K.canvas.classList.add('in'); flat.after(K.canvas); stage.fit(); requestAnimationFrame(() => requestAnimationFrame(() => { if (T.K !== K || !K.ok) return; K.canvas.classList.remove('in'); flat.style.opacity = 0; setTimeout(() => { if (T.K) flat.remove(); }, 420); })); T.onready && T.onready(); return T;
  });
  const bye = c.onleave; c.onleave = () => { bye && bye(); gone = true; host.classList.remove('tappable', 'has-kit'); if (T.K) { T.K.slow(null); T.K.canvas.remove(); } flat.remove(); }; return T;
}
