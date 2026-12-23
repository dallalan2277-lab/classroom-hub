// 비트 놀이터 본체: 화면 틀, 레슨·장면 이동, 소리 시계 → 화면, 교실 연동
import { createAudio } from './audio.js';
import { createStage } from './stage.js';
import { createStore } from './store.js';
import { createContext } from './context.js';
import { stopFilms, pauseFilms } from './film.js';
import { LESSONS, SESSIONS, CHECKS, byId, MISSIONS } from './lessons/index.js';
import { h, deviceTier, reducedMotion, stacked } from './util.js';
import { INST } from './inst.js';
import { bindSubmit } from './submit.js';
import { drawMap } from './map.js';
import { readShare } from './share.js';

const $ = (s) => document.querySelector(s), body = document.body, tier = deviceTier();
const store = createStore(LESSONS.map((l) => l.id)), audio = createAudio();
const stage = createStage($('#stage'), { tier, audio, reduced: reducedMotion() });
const room = window.Classroom, teacher = !!(room && room.teacher);
const app = { store, audio, stage, tier, teacher, room, el: { say: $('#say'), panel: $('#panel'), deck: $('#deck'), todo: $('#todo'), play: $('#play'), tempo: $('#tempo'), pulse: $('#pulse'), next: $('#next'), prev: $('#prev'), dots: $('#dots'), where: $('#where'), toast: $('#toast'), sr: $('#sr'), tip: $('#tip') }, lesson: null, index: 0, ctx: null };
window.BeatSchool = app;

// ---- 알림 ----
let toastT = 0; app.toast = (m, ms = 2600) => { const e = app.el.toast, d = app.el.deck.hidden ? null : app.el.deck.getBoundingClientRect(); e.style.bottom = d && d.bottom > innerHeight - 140 && d.top > 160 && d.top < innerHeight - 140 ? innerHeight - d.top + 8 + 'px' : ''; e.textContent = m; /* 칸 판이 있으면 그 위에 띄운다 */ e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), ms); };
app.sr = (m) => { app.el.sr.textContent = ''; setTimeout(() => { app.el.sr.textContent = m; }, 30); };

// ---- 소리 켜기: 손짓 안에서만 ----
const wake = () => { if (audio.state !== 'running') audio.unlock(); };
for (const t of ['pointerup', 'keydown', 'touchend']) addEventListener(t, wake, { passive: true });
addEventListener('pointerdown', () => { app.pressed = true; }, true); for (const t of ['pointerup', 'pointercancel', 'blur']) addEventListener(t, () => { app.pressed = false; }, true);
function hush() { audio.halt(); pauseFilms(); if (app.ctx) app.ctx.hush(); }
document.addEventListener('classroom:away', hush); document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); else stage.busyAt = performance.now() / 1000 + 1; }); /* 돌아오면 북을 한 번 다시 그린다 */ addEventListener('pagehide', hush);
document.addEventListener('classroom:switch', () => { hush(); store.wipe(); $('#app').style.visibility = 'hidden'; closeMap(); app.toast('다음 사람의 화면을 여는 중이에요. 오래 걸리면 새로고침해 주세요.', 60000); }); // 새로 열릴 때까지 앞 학생의 작업을 가린다

// ---- 레슨·장면 ----
function leave() { if (!app.ctx) return; audio.stop(); stopFilms(); app.ctx.dispose(); app.ctx = null; }
app.open = (id, i, { focus = true } = {}) => {
  const L = byId(id); if (!L) return; leave(); closeMap(); app.lesson = L; const n = L.scenes.length; if (i == null) i = store.scene(id); app.index = Math.max(0, Math.min(n - 1, Math.trunc(i) || 0)); store.setScene(id, app.index);
  const sc = L.scenes[app.index], E = app.el; body.dataset.lesson = L.id; body.dataset.scene = sc.id; body.dataset.light = 'lit';
  E.where.replaceChildren(h('b', {}, L.no ? `${L.no}. ${L.title}` : L.title), h('span', {}, (L.session ? `${L.session}차시` : '') + (sc.extra ? ' · 더 해 보기' : '')));
  E.say.replaceChildren(); E.panel.replaceChildren(); E.deck.replaceChildren(); E.deck.hidden = true; E.tip.innerHTML = L.tip || ''; stage.host.classList.remove('dim'); stage.host.hidden = false;
  E.dots.replaceChildren(...L.scenes.map((s, k) => h('button', { type: 'button', class: k === app.index ? 'on' : '', 'data-seen': store.seen(L.id, s.id) ? '1' : null, 'data-extra': s.extra ? '1' : null, 'aria-label': `${k + 1}. ${s.name}${s.extra ? ', 더 해 보기' : ''}${store.seen(L.id, s.id) ? ' (마침)' : ''}`, 'aria-current': k === app.index ? 'step' : null, title: s.name + (s.extra ? ' (더 해 보기)' : ''), on: { click: () => app.open(L.id, k) } }, h('i'), h('span', {}, s.name))));
  app.ctx = createContext(app, L, sc); try { sc.enter(app.ctx); } catch (e) { console.error(e); app.toast('이 장면을 여는 중에 문제가 생겼어요. 새로고침해 주세요.'); }
  app.ctx.ready(); nav(); skip(); scrollTo(0, 0); if (focus) { const t = E.say.querySelector('h1'); if (t) t.focus({ preventScroll: true }); } if (stacked()) E.dots.querySelector('.on')?.scrollIntoView?.({ inline: 'center', block: 'nearest' });
  setTimeout(() => stage.warm('16lit', '12lit', '16dim', ...(L.id === 'we-will-rock-you' ? ['8lit'] : [])), 2500);
};
app.step = (d) => { const L = app.lesson, i = app.index + d; if (i >= 0 && i < L.scenes.length) return app.open(L.id, i); const all = path(), k = all.indexOf(L.id) + d; if (k < 0) return; if (k >= all.length) return openMap(); app.open(all[k], d > 0 ? 0 : byId(all[k]).scenes.length - 1); };
const path = () => SESSIONS.flatMap((s) => [...s.lessons, ...(CHECKS[s.no] ? [CHECKS[s.no].id] : [])]);
function nav() {
  const L = app.lesson, E = app.el, last = app.index === L.scenes.length - 1, all = path(), k = all.indexOf(L.id), seen = store.seen(L.id, L.scenes[app.index].id); E.prev.disabled = app.index === 0 && k === 0;
  E.next.textContent = last ? (k === all.length - 1 ? '레슨 지도' : byId(all[k + 1]).no ? '다음 레슨' : '차시 확인') : '다음'; E.next.classList.toggle('go', seen); [...E.dots.children].forEach((b, i) => { if (store.seen(L.id, L.scenes[i].id)) b.dataset.seen = '1'; });
}
app.nav = nav;
// 더 해 보기 앞과 안에서는 바로 다음 레슨으로 가는 길을 함께 보여 준다
function skip() {
  const L = app.lesson, sc = L.scenes[app.index], nx = L.scenes[app.index + 1]; if (!nx || !(sc.extra || nx.extra && store.isDone(L.id)) || app.el.panel.querySelector('.skip')) return;
  const all = path(), to = byId(all[all.indexOf(L.id) + 1]); app.el.panel.append(h('p.skip', {}, h('button.btn', { type: 'button', on: { click: () => (to ? app.open(to.id, 0) : openMap()) } }, !to ? '레슨 지도 보기' : to.no ? `다음 레슨으로: ${to.title}` : '차시 확인으로'), h('small', {}, sc.extra ? '더 해 보기는 건너뛰어도 돼요.' : '‘다음’을 누르면 더 해 보기를 할 수 있어요.')));
}
app.sceneDone = () => {
  const L = app.lesson, sc = L.scenes[app.index], fresh = !store.seen(L.id, sc.id); store.see(L.id, sc.id); nav();
  if (!L.no || L.mission === false) return fresh; if (L.scenes.every((s) => s.extra || store.seen(L.id, s.id)) && store.complete(L.id)) { app.toast(L.scenes[app.index + 1]?.extra ? `“${L.title}” 레슨을 마쳤어요. 다음 장면부터는 더 해 보기예요.` : `“${L.title}” 레슨을 마쳤어요.`, 3600); app.sr('레슨을 마쳤어요'); } skip(); return fresh;
};

// ---- 아래 막대 ----
app.toggle = async () => { const c = app.ctx; if (!c || !c.spec) return; if (audio.playing) { audio.stop(); return; } if (!(await audio.unlock())) { app.toast('소리를 켜지 못했어요. 화면을 한 번 더 눌러 주세요.'); return; } if (app.ctx === c) c.start(); };
app.el.play.addEventListener('click', () => app.toggle()); app.el.next.addEventListener('click', () => app.step(1)); app.el.prev.addEventListener('click', () => app.step(-1));
const face = () => { const on = audio.playing; app.el.play.dataset.on = on ? '1' : '0'; app.el.play.querySelector('b').textContent = on ? '■' : '▶'; app.el.play.querySelector('span').textContent = on ? '멈춤' : '듣기'; app.el.play.setAttribute('aria-label', on ? '멈춤' : '듣기'); };
audio.on('play', () => { face(); pauseFilms(); if (app.ctx) app.ctx.played(); }); audio.on('stop', () => { face(); stage.lamp(-1); if (app.ctx) app.ctx.stopped(); });

// 아래 막대는 단추 수에 따라 높이가 달라진다. 실제 높이만큼 본문 아래를 비워 마지막 단추가 가려지지 않게 한다
const foot = $('.transport'); new ResizeObserver(() => document.documentElement.style.setProperty('--foot', foot.offsetHeight + 'px')).observe(foot);

// ---- 글쇠 ----
const KEY = Object.fromEntries(Object.values(INST).map((i) => ['Key' + i.key, i.id])); Object.assign(KEY, { KeyF: 'tomHigh', KeyV: 'tomMid', KeyC: 'floorTom', KeyG: 'crash', KeyW: 'pedalHat' });
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || $('#map').dataset.open === '1' && e.key !== 'Escape') return; const t = e.target, typing = /^(TEXTAREA|SELECT)$/.test(t.tagName) || t.tagName === 'INPUT' && t.type !== 'range' && t.type !== 'checkbox'; if (typing || document.querySelector('.cr-veil')) return;
  if (e.key === 'Escape') { if ($('#map').dataset.open === '1') closeMap(); else if (!more.hidden) { more.hidden = true; const b = $('[data-act=more]'); b.setAttribute('aria-expanded', 'false'); b.focus(); } return; }
  const c = app.ctx; if (!c) return; const onBtn = t.type !== 'range' && t.closest && t.closest('button,a,summary,label');
  if (e.code === 'Space' || (e.key === 'Enter' && c.tapping && !onBtn)) { if (onBtn && !c.tapping) return; if (onBtn && c.tapping && t.id !== 'play' && !t.closest('.stage')) return; e.preventDefault(); if (e.repeat) return; if (c.tapping) c.tapFrom(e); else app.toggle(); return; }
  if (c.onkey && !e.repeat && c.onkey(e) === true) { e.preventDefault(); return; }
  if (KEY[e.code] && !e.repeat && c.keys) { e.preventDefault(); wake(); c.keys(KEY[e.code], e); }
});
addEventListener('keyup', (e) => { if (e.code === 'Space' && app.ctx?.tapping && e.target.closest?.('#play,.stage button')) e.preventDefault(); });
app.byKey = false; addEventListener('keydown', () => { app.byKey = true; }, true); addEventListener('pointerdown', () => { app.byKey = false; }, true);
document.addEventListener('change', (e) => { if (e.target.type === 'range' && !app.byKey) e.target.blur(); }); // 손으로 끈 막대에 초점이 남으면 작은 창 감지가 막힌다. 글쇠로 움직일 때는 이어서 움직이게 둔다

// ---- 위 막대 ----
const more = $('#more'); const act = { map: () => openMap(), more: () => { more.hidden = !more.hidden; $('[data-act=more]').setAttribute('aria-expanded', !more.hidden); }, tip: (b) => { const on = body.classList.toggle('tips'); b.setAttribute('aria-pressed', on); }, board: (b) => { const on = body.classList.toggle('board'); b.setAttribute('aria-pressed', on); stage.fit(); if (app.ctx && app.ctx.resize) app.ctx.resize(); }, close: () => closeMap() };
document.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b && act[b.dataset.act]) { act[b.dataset.act](b); return; } if (!more.hidden && !e.target.closest('#more')) { more.hidden = true; $('[data-act=more]').setAttribute('aria-expanded', 'false'); } });
const count = () => { const n = MISSIONS.filter((id) => store.isDone(id)).length; $('#count').textContent = `${n}/${MISSIONS.length}`; };
store.on(count); count(); bindSubmit(app, $('#send'));
const chip = () => { const c = document.querySelector('body > .cr-chip'); if (c) $('#chip').appendChild(c); }; new MutationObserver(chip).observe(body, { childList: true }); chip();

// ---- 레슨 지도 ----
const map = $('#map'); let backTo = null;
function openMap() { if (audio.playing) audio.stop(); pauseFilms(); more.hidden = true; backTo = document.activeElement; drawMap(app, map); map.hidden = false; map.dataset.open = '1'; $('#app').inert = true; requestAnimationFrame(() => { map.classList.add('on'); (map.querySelector('[aria-current]') || map.querySelector('button'))?.focus({ preventScroll: true }); }); }
function closeMap() { if (map.dataset.open !== '1') return; map.dataset.open = '0'; map.classList.remove('on'); map.hidden = true; $('#app').inert = !!document.querySelector('.cr-veil'); if (backTo && backTo.isConnected) backTo.focus({ preventScroll: true }); }
app.openMap = openMap;
// 로그인·자리 비움 창이 떠 있는 동안에는 뒤의 화면을 글쇠로도 만질 수 없게 한다
const veil = () => { const on = !!document.querySelector('.cr-veil'); $('#app').inert = on || map.dataset.open === '1'; map.inert = on; }; new MutationObserver(veil).observe(body, { childList: true }); veil();

// ---- 매 화면 ----
let prev = performance.now(), slow = 0;
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.06, (now - prev) / 1000); if (now - prev > 45) slow++; else slow = Math.max(0, slow - .25); prev = now; if (document.hidden) return;
  if (slow > 40 && stage.quality) { slow = 0; stage.quality(); }
  const t = now / 1000, c = app.ctx, playing = audio.playing, evs = audio.drain(), heard = evs.length ? audio.now() : 0; for (const ev of evs) if (c) c.beat(ev, t - Math.min(.12, Math.max(0, heard - ev.t))); const pos = playing ? audio.pos() : null; if (c) c.frame(t, dt, pos); stage.tick(t, dt, pos);
}
requestAnimationFrame(frame);

// ---- 시작 ----
const share = readShare(); if (share) app.shared = share; const cut = () => { if (/^#beat=/.test(location.hash)) app.toast('공유 주소가 중간에 잘렸어요. 주소를 처음부터 끝까지 다시 복사해 주세요.', 5000); };
addEventListener('hashchange', () => { const s = readShare(); if (s) { app.shared = s; app.open('playground', 0); } else cut(); });
const q = new URLSearchParams(location.search), go = q.get('go');
if (share) app.open('playground', 0, { focus: false }); else if (go) { const [id, k] = go.split('.'); app.open(byId(id) ? id : LESSONS[0].id, +(k || 0), { focus: false }); } else app.open(byId(store.last || '') ? store.last : LESSONS[0].id, undefined, { focus: false }); if (!share) cut();
document.title = document.title.replace(/^$/, '비트 놀이터'); if (q.has('lab')) setTimeout(() => { document.title = 'ready'; }, 300);
(document.fonts && document.fonts.ready || Promise.resolve()).then(() => stage.fit());
