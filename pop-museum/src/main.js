import { h, lite, josa } from './util.js';
import { setPans, SND_V } from './sound.js';
import { Stage } from './room.js';
import { hasDeep, openDeep, closeDeep } from './deep.js';
import { openCredits } from './credits.js';
import { Poster } from './poster.js';
import { LOOK } from './eras.js';
import { store } from './store.js';
import { stopFilms, pauseFilms } from './film.js';
import { LESSONS, ROOMS, room as byId, lookOf } from './rooms/index.js';
import { bindPrint } from './print.js';
import { bindSubmit, tally } from './submit.js';
const $ = (s) => document.querySelector(s), teacher = () => !!window.Classroom?.teacher;
const app = {
  toast(t, ms = 3200) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(app.tt); app.tt = setTimeout(() => e.classList.remove('on'), ms); },
  /* 교사 화면의 발문: 교사 모드에서만 보인다 */
  tip(t) { const b = $('#tip'), p = $('#tip-p'); b.hidden = !teacher() || !t; p.textContent = t || ''; if (b.hidden) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); } },
  hush() { pauseFilms(); app.stage.cx?.hush?.(); },
  quiet() { app.stage.quiet(); },
  ready(quiet) { const n = $('#next'); n.classList.remove('line'); if (!quiet && !app.ok) n.classList.add('pop'); app.ok = true; },
  /* 화면 주소: #방/장면 */
  go(id, i = 0) { const r = byId(id); if (!r) return app.home(); location.hash = `${id}/${i + 1}`; },
  home() { location.hash = ''; },
  route() {
    if (app.gone) return; store.view();
    const m = decodeURIComponent(location.hash).match(/^#([\w-]+)\/(\d+)/), r = m && byId(m[1]); $('#next').classList.remove('pop');
    if (!r) { app.now = null; document.body.classList.add('at-home'); app.stage.leave(); app.homeView(); return; }
    if (!app.pans) { document.body.classList.add('at-home'); $('#home').hidden = false; $('#home').replaceChildren(h('p.wait-p', {}, '소리를 준비하고 있어요.')); return; }
    const i = Math.min(r.scenes.length, Math.max(1, +m[2])) - 1; document.body.classList.remove('at-home'); app.now = { r, i }; app.ok = store.seen(`${r.id}/${i}`); $('#home').hidden = true; app.stage.el.hidden = false; store.at = `${r.id}/${i + 1}`;
    const n = $('#next'), last = i === r.scenes.length - 1, nx = ROOMS[ROOMS.indexOf(r) + 1], same = nx && nx.lesson === r.lesson; n.classList.toggle('line', !app.ok); n.textContent = !last ? '다음' : same ? (nx.year ? josa(nx.when, '으로', '로') : nx.when) : ''; $('#prev').disabled = false;
    $('#where').replaceChildren(Object.assign(document.createElement('span'), { textContent: `${r.lesson}차시 · ` }), r.when); $('#next').hidden = last && !same; $('#deep').hidden = !hasDeep(r.id); $('#deep').onclick = () => openDeep(app, r); closeDeep(); ruler(r); try { app.stage.open(r, i); } catch (e) { console.error(e); app.ready(true); app.stage.bench.replaceChildren(h('h1.ask', {}, '이 화면을 열지 못했어요.'), h('p.sub', {}, '새로 고쳐도 그대로면 ‘다음’을 눌러 넘어가고 선생님께 알려 주세요.')); } document.title = `${r.title} · 판을 갈다`; app.stage.bench.focus({ preventScroll: true });
  },
  next() { const { r, i } = app.now; if (i < r.scenes.length - 1) return app.go(r.id, i + 1); const nx = ROOMS[ROOMS.indexOf(r) + 1]; if (nx && nx.lesson === r.lesson) return app.go(nx.id); app.home(); },
  prev() { const { r, i } = app.now; if (i) return app.go(r.id, i - 1); const p = ROOMS[ROOMS.indexOf(r) - 1]; if (p && p.lesson === r.lesson) return app.go(p.id, p.scenes.length - 1); app.home(); },
};
const Y0 = 1896, Y1 = 2026, at = (y) => ((y - Y0) / (Y1 - Y0)) * 100;
function ruler(r) { const el = $('#ruler'); el.className = 'ruler' + (r?.year ? at(r.year) < 38 ? ' lo' : at(r.year) > 62 ? ' hi' : '' : ''); el.replaceChildren(...[...ROOMS.filter((x) => x.year).map((x) => h('i', { style: { left: at(x.year) + '%' }, class: x === r ? 'on' : '' })), h('b.l', { style: { left: '0%' } }, '1896'), r?.year && at(r.year) > 9 && at(r.year) < 91 ? h('b', { style: { left: at(r.year) + '%' } }, r.year) : null, h('b.r', {}, '2026')].filter(Boolean)); }
app.homeView = () => { app.tip(''); $('#deep').hidden = true; closeDeep(); app.stage.quiet(); app.stage.el.hidden = true; const el = $('#home'); el.hidden = false; el.replaceChildren(home()); $('#where').textContent = ''; document.title = '판을 갈다'; };
/* 첫 화면의 포스터: 이어서 할 방의 것, 처음이면 날마다 다른 시대 */
const COVER = ['p36', 'p92', 'p30', 'p55', 'p87', 'p80']; let cover = null;
function home() {
  let last = store.at.match(/^([\w-]+)\/(\d+)/), r = last && byId(last[1]); /* 이미 낸 차시의 마지막 화면이면 다음 차시부터 */ if (r && r.id === `end${r.lesson}` && store.sent(r.lesson)) { const nx = ROOMS.find((x) => x.lesson > r.lesson && !store.sent(x.lesson)); if (nx) { r = nx; last = [0, nx.id, 1]; } }
  const first = LESSONS.filter((L) => ROOMS.some((x) => x.lesson === L.no)), start = r || ROOMS[0]; const lk = r && r.look && lookOf(r) && Object.keys(lookOf(r).art).length ? r.look : COVER[new Date().getDate() % COVER.length], k = LOOK[lk]; app.stage.dress(lk); if (cover) cover.free(); cover = new Poster({ listen: () => () => {}, on: {}, slot: {}, playing: false }); cover.vis = { drum: 1, bass: 1, chord: 1, mel: 1 }; cover.still = true; cover.show({ ...k, title: null });
  return h('div.lobby', {}, h('div.cover', {}, h('h1', { 'aria-label': '판을 갈다' }), cover.el), h('div.hello', {}, h('p', {}, '아리랑 한 곡을 붙잡고 1896년부터 2026년까지 시대를 갈아 끼웁니다. 귀로 130년을 건너가 보세요.'), h('div.row', {}, h('button.btn.big', { type: 'button', on: { click: () => (r ? app.go(r.id, last[2] - 1) : app.go(ROOMS[0].id)) } }, r ? `이어서 하기 · ${r.lesson}차시 ${r.when}` : '1차시 시작하기')),
    h('ol.halls', {}, first.map((L) => { const t = tally(L.no); return h('li.hall', {}, h('div.hall-h', {}, h('b', {}, `${L.no}차시`), h('span', {}, L.title), h('small', {}, store.sent(L.no) ? '냈어요' : t.did ? `귀로 가리기 ${t.did}/${t.total}` : L.years)), h('div.doors', {}, ROOMS.filter((x) => x.lesson === L.no).map((x) => { const c = lookOf(x); return h('button.door', { type: 'button', class: x.year ? '' : 'plain', style: x.year && c ? { '--stock': c.stock, '--dark': c.dark } : {}, 'aria-label': `${L.no}차시 ${x.when}, ${x.title}`, on: { click: () => app.go(x.id) } }, x.when); }))); }))));
}
async function boot() {
  app.stage = new Stage(app); $('#stage').replaceWith(app.stage.el); app.stage.el.hidden = true;
  const pans = (n) => fetch('snd/pans.json?v=' + (window.PAN_V || SND_V)).then((r) => { if (!r.ok) throw new Error('소리 목록 ' + r.status); return r.json(); }).then((j) => { setPans(j); app.pans = true; if (/^#[\w-]+\/\d/.test(location.hash)) app.route(); }, (e) => { if (n) return new Promise((f) => setTimeout(f, 1500)).then(() => pans(n - 1)); throw e; });
  $('#next').addEventListener('click', app.next); $('#prev').addEventListener('click', app.prev); $('#map').addEventListener('click', app.home); $('#ruler').addEventListener('click', app.home); addEventListener('hashchange', app.route);
  const qr = location.hash.length > 1 && performance.getEntriesByType?.('navigation')[0]?.type === 'navigate'; let inside = false; /* 본인 확인을 마쳤나 */
  const more = $('#more'), list = $('#menu'); list.addEventListener('click', () => { list.hidden = true; more.setAttribute('aria-expanded', 'false'); }); more.addEventListener('click', () => { list.hidden = !list.hidden; more.setAttribute('aria-expanded', String(!list.hidden)); }); document.addEventListener('click', (e) => { if (!e.target.closest('.menu')) { list.hidden = true; more.setAttribute('aria-expanded', 'false'); } });
  /* 교사 모드에서 푼 답은 이 기기에 남아 다음 반에게 보인다. 학생 기록은 저장 이름이 달라 지워지지 않는다 */
  $('#nextclass').hidden = !window.Classroom?.teacher; $('#nextclass').addEventListener('click', () => { if (!confirm('칠판에서 푼 답과 만든 판을 모두 지우고 처음으로 돌아갈까요?')) return; store.wipe(true); history.replaceState(null, '', location.pathname + location.search); location.reload(); });
  $('#tip').addEventListener('click', () => { const p = $('#tip-p'); p.hidden = !p.hidden; $('#tip').setAttribute('aria-expanded', String(!p.hidden)); });
  $('#board').addEventListener('click', () => { const on = document.body.classList.toggle('board'); $('#board').setAttribute('aria-pressed', String(on)); list.hidden = true; more.setAttribute('aria-expanded', 'false'); app.stage.poster.fit(true); });
  document.addEventListener('classroom:away', () => app.quiet()); document.addEventListener('classroom:switch', () => { store.wipe(); if (inside || !qr) history.replaceState(null, '', location.pathname + location.search); }); /* 다음 학생은 앞 학생이 있던 방이 아니라 첫 화면에서 */
  document.addEventListener('pan:sleep', () => { app.stage.deck.stop(); app.stage.cx?.hush?.(); }); document.addEventListener('pan:nosave', () => Promise.resolve(window.Classroom?.ready).then(() => app.toast('이 기기에는 기록이 남지 않아요. 창을 닫거나 새로 고치기 전에 이 차시를 내 주세요.', 9000))); /* 학번 창에 가리지 않게 그 뒤에 */
  /* 방 주소로 바로 들어와 학번을 이제 막 넣었으면, 학생마다 다른 문제가 이 학생의 것이 되도록 방을 다시 연다 */
  /* 다른 탭에서 이 화면의 답이 바뀌었으면 다시 그리고, 학생이 바뀌었으면 이 탭은 덮는다 */
  document.addEventListener('pan:moved', () => app.route()); addEventListener('beforeprint', () => store.live());
  document.addEventListener('pan:other', () => { app.gone = true; app.now = null; document.querySelectorAll('dialog[open]').forEach((d) => d.close()); closeDeep(); app.stage.quiet(); app.stage.leave(); app.stage.el.hidden = true; app.tip(''); $('#where').textContent = ''; $('#deep').hidden = true; document.body.classList.add('at-home'); $('#home').hidden = false; $('#home').replaceChildren(h('p.wait-p', { role: 'status' }, '다른 창에서 다른 학생으로 바뀌었어요. 이 창은 닫고 그 창에서 이어 하세요.')); });
  const num = () => window.Classroom?.student?.num || '', was = num(), left = '#' + store.at;
  /* 다른 학생의 기록이 남아 있으면 치우고, 새로 고쳐 다시 열린 것이면 그 학생이 있던 방 주소도 지운다. QR로 들어온 주소는 그대로 둔다 */
  const own = () => { if (teacher() || !store.claim(num())) return false; if (!qr && location.hash === left) history.replaceState(null, '', location.pathname + location.search); return true; }; if (window.Classroom) own();
  window.Classroom?.ready?.then(() => { inside = true; if (own() || app.now && num() !== was) app.route(); });
  addEventListener('keydown', (e) => { if (e.target.closest('textarea,input,select,button,a,[role=slider]') || document.querySelector('dialog[open],.cr-veil') || !app.now || app.stage.under.hidden || app.stage.cx?.scene.mute) return; if (e.key === ' ') { if (!app.stage.ear) return; e.preventDefault(); app.stage.flip(); } else if (/^[1-4]$/.test(e.key) && !app.stage.strip.el.hidden) app.stage.tap(['drum', 'bass', 'chord', 'mel'][e.key - 1]); });
  const chip = () => { const c = document.querySelector('body > .cr-chip'); if (c) $('#chip').append(c); }; new MutationObserver(chip).observe(document.body, { childList: true }); chip();
  if (lite) document.body.classList.add('lite'); bindSubmit(app); bindPrint(app, () => (app.now?.r || byId(store.at.split('/')[0]) || ROOMS[0]).lesson, (n) => LESSONS.find((l) => l.no === n)?.title || ''); $('#paper').addEventListener('click', () => app.print()); $('#cred').addEventListener('click', () => openCredits(app)); $('[data-action=class-qr]').addEventListener('click', () => window.QrDock?.toggle()); window.PAN = app; app.route(); await pans(3);
}
boot().catch((e) => { console.error(e); document.body.classList.add('at-home'); $('#home').hidden = false; $('#home').textContent = '학습지를 불러오지 못했어요. 인터넷을 확인하고 새로 고쳐 주세요.'; });
