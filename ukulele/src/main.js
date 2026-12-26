// 우쿨렐레: 조율 → 코드 → 리듬 → 곡. 한 악기(3D 무대)를 모든 화면이 함께 쓴다.
// inClassroom·REC는 build.cjs가 묶을 때 넣는 값이다. 공개용(우쿨랩)에서는 if (inClassroom) 뒤의 코드가 결과물에서 통째로 빠진다.
import { h, icon, show, text, put } from './ui/dom.js';
import { createSound } from './sound/engine.js';
import { RECORDINGS, getRecordings } from './sound/samples.js';
import { createListener } from './sound/listen.js';
import { createClock } from './play/clock.js';
import { createStageView, loadScript } from './ui/stageview.js';
import { data, save, wipe } from './store.js';
import { hasChord } from './data/music.js';
import tune from './ui/tune.js';
import chord from './ui/chord.js';
import check from './ui/check.js';
import change from './ui/change.js';
import rhythm from './ui/rhythm.js';
import songs from './ui/songs.js';
import song from './ui/song.js';
import video from './ui/video.js';
import { createGuide } from './ui/guide.js';
import { infoLink } from './ui/info.js';
//#public
import { createHome } from '../ukelab/app/home.js';
import { createShare } from '../ukelab/app/share.js';
import { createFoot } from '../ukelab/app/feedback.js';
import { SONGS } from './data/songs.js';
//#end

const root = document.getElementById('app');
const listeners = new Set();
const sound = createSound({ loadFiles: () => getRecordings(REC, RECORDINGS), onState: () => listeners.forEach((f) => f()) });
const app = { data, save, sound, session: null, onSound: (f) => { listeners.add(f); return () => listeners.delete(f); }, loadScript };
app.loadVideos = async () => { if (!globalThis.UKE_VIDEOS) await loadScript('videos.js'); return globalThis.UKE_VIDEOS; };
app.mic = createListener(sound);
app.clock = createClock(sound);
app.openGuide = (from) => guide.open(from);
app.stage = createStageView(app);

// ── 화면 틀 ──
const TABS = [['tune', '조율'], ['chord', '코드'], ['rhythm', '리듬'], ['songs', '곡']];
const OWNER = { tune: 'tune', chord: 'chord', check: 'chord', change: 'chord', rhythm: 'rhythm', songs: 'songs', song: 'songs', video: 'songs' };
// 리듬 탭을 누르면 곡에서 넘어온 연습을 끝내고 내 설정으로 연다
const tabs = TABS.map(([id, label]) => h('a', { class: 'tab', href: `#${id}`, onclick: () => { app.from = null; if (id !== 'rhythm' || !app.session) return; app.session = null; if (app.screenId === id) { app.screen.stop(); app.screen.enter([]); paintTop(id); } } }, label));
const back = h('button', { type: 'button', class: 'btn plain back', hidden: true, onclick: () => app.go(app.screen.back?.() || '#chord') }, icon('back'), h('span', {}, ''));
const brand = h('a', { class: 'brand', href: '#chord' }, '우쿨렐레');
//#public
brand.href = '#home'; text(brand, '우쿨랩'); brand.onclick = () => { if (app.screenId !== 'home') return; app.screen.still(); panel.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
//#end
const chip = h('span', { class: 'chip-slot' });
const qr = h('button', { type: 'button', class: 'btn plain qr', 'data-action': 'class-qr', onclick: () => globalThis.QrDock?.toggle() }, 'QR');
const full = h('button', { type: 'button', class: 'btn plain full', hidden: true, onclick: () => { const d = document; if (d.fullscreenElement) d.exitFullscreen(); else d.documentElement.requestFullscreen?.().catch(() => {}); } }, '전체 화면');
const nav = h('nav', { class: 'nav', 'aria-label': '화면 고르기' }, tabs);
const top = h('header', { class: 'top' }, brand, back, h('span', { class: 'top-gap' }), chip, full, qr);
const panel = h('main', { class: 'panel', id: 'panel', tabindex: '-1' });
put(root, top, app.stage.el, panel, nav);
//#public
if (document.fullscreenEnabled) show(full, true);      // 좁은 폭에서는 main.css가 숨긴다. 태블릿을 세워서 열고 눕혀도 나오게
root.insertBefore(nav, app.stage.el);      // 자판으로 옮겨 다닐 때 메뉴가 내용보다 먼저 온다(보이는 자리는 그대로)
const lost = h('p', { class: 'lost', role: 'status', hidden: true }); panel.append(lost);
//#end
const guide = createGuide(app, { host: root, panel });
if (document.fullscreenEnabled && matchMedia('(min-width: 700px)').matches) show(full, true);
document.addEventListener('fullscreenchange', () => text(full, document.fullscreenElement ? '작게 보기' : '전체 화면'));

const make = { tune, chord, check, change, rhythm, songs, song, video };
//#public
make.home = createHome; app.share = createShare(app); app.info = createFoot(app);
// 이 화면의 온전한 주소. '코드' 탭으로 돌아오면 주소가 #chord뿐이라, 그대로 나누면 받은 사람에게 다른 코드가 열린다
app.here = () => (/^#(chord|check)$/.test(location.hash) ? `${location.hash}/${encodeURIComponent(data.chord)}` : location.hash);
sound.hold = () => app.screenId === 'home' && !app.stageReady;
// 없는 곡·영상 주소로 오면 아무거나 열지 않고 목록에서 고르게 한다
app.lose = (t) => { history.replaceState(null, '', '#songs'); route(); text(lost, t); show(lost, true); };
delete qr.dataset.action; qr.onclick = () => app.share(); put(qr, '공유');
//#end
const made = {};

// ── 길 찾기: 주소의 # 뒤가 화면이다. 뒤로 가기가 그대로 통한다 ──
function read() {
  //#public
  try { decodeURIComponent(location.hash); } catch { history.replaceState(null, '', '#home'); }      // 끝이 잘린 주소(%만 남은 것)는 첫 화면으로
  //#end
  const [id, ...rest] = decodeURIComponent(location.hash.replace(/^#/, '')).split('/');
  //#public
  if (!Object.keys(make).includes(id)) return { id: 'home', args: [] };
  //#end
  return { id: make[id] ? id : 'chord', args: rest };
}
app.go = (hash, { replace } = {}) => {
  if (location.hash === hash) return;
  if (replace) { history.replaceState(null, '', hash); route(); } else location.hash = hash;
};
//#public
let numsOff = false;
//#end
function route() {
  const { id, args } = read();
  //#public
  if (id === 'song' && !SONGS.some((s) => s.id === args[0])) { app.lose('찾는 곡이 없어요. 다른 곡을 골라 보세요.'); return; }
  show(lost, false);
  //#end
  if (app.screen && app.screenId === id && app.screen.update) { app.screen.update(args); paintTop(id); return; }
  leave();
  if (!made[id]) { made[id] = make[id](app); made[id].el.classList.add('screen', `is-${id}`); panel.append(made[id].el); if (!inClassroom) panel.append(app.info ||= infoLink()); }      // 공개용: 어느 화면에서나 맨 아래에 '이용 안내와 개인정보'
  //#public
  if (!/^(home|tune)$/.test(app.screenId)) numsOff = app.stage.fingers === false;       // '손가락 번호'를 꺼 둔 사람: 첫 화면과 조율은 떠날 때 다시 켜므로 여기서 되돌린다
  //#end
  app.screenId = id; app.screen = made[id];
  root.dataset.screen = id;
  for (const [k, sc] of Object.entries(made)) show(sc.el, k === id);
  app.stage.setMode({});
  app.stage.setNext(null);
  app.screen.enter(args);
  //#public
  if (numsOff && !/^(home|tune)$/.test(id)) app.stage.setLabels({ fingers: false });
  //#end
  panel.scrollTop = args.length ? 0 : app.screen.keepScroll || 0;     // 다른 조건으로 다시 온 목록은 처음부터
  paintTop(id);
  if (root.classList.contains('is-on')) panel.focus({ preventScroll: true });       // 새 화면의 처음부터 읽고 누를 수 있게
  guide.maybe();
}
function leave() {
  if (!app.screen) return; guide.close();
  app.screen.keepScroll = app.screen.remember ? panel.scrollTop : 0;
  app.mic.close(); app.screen.leave?.();                             // 화면이 스스로 멈춘 뒤에 남은 것을 끈다(단추 글자가 '멈추기'로 남지 않게)
  app.mic.handlers.pitch = app.mic.handlers.onset = app.mic.handlers.level = app.mic.handlers.stop = null;
  app.clock.stop(); app.stage.clear(); sound.hush();
}
function paintTop(id) {
  TABS.forEach(([t], i) => { if (OWNER[id] === t) tabs[i].setAttribute('aria-current', 'page'); else tabs[i].removeAttribute('aria-current'); });
  const label = app.screen.backLabel?.();
  show(back, !!label); show(brand, !label); if (label) text(back.lastChild, label);
  document.title = `${app.screen.title?.() || TABS.find(([t]) => t === OWNER[id])[1]} · 우쿨렐레`;
  //#public
  document.title = id === 'home' ? '우쿨랩 · 브라우저로 배우는 우쿨렐레' : document.title.replace(/우쿨렐레$/, '우쿨랩');
  const name = app.screen.title?.(); if (!/^(home|songs|tune)$/.test(id) && name && name !== '영상') { data.last = { hash: app.here(), title: name }; save(); }      // 첫 화면의 '이어서 하기'. 목록과 조율은 이어서 할 일이 아니라 적지 않고, 영상은 제목을 받은 뒤에 적는다
  //#end
}
app.retitle = () => paintTop(app.screenId);
addEventListener('hashchange', route);

// ── 소리 허락: 어디든 한 번 누르면 켜 둔다 ──
for (const t of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(t, () => { if (!sound.running) sound.unlock(); }, { capture: true, passive: true });
// 건반처럼: 1~4 = 네 줄, 스페이스는 화면마다 시작·멈춤
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'radio' && e.target.type !== 'checkbox') return;
  const si = ['1', '2', '3', '4'].indexOf(e.key);
  if (si >= 0 && !e.repeat && !app.stage.el.hidden) { const f = app.stage.chord?.frets[si] ?? 0; app.stage.note(si, f, 0.7); app.screen?.onPluck?.(si, 0.7, 0); }
});

// ── 자리 비움: 소리·마이크·박자를 모두 멈춘다 ──
function pause() { app.mic.close(); app.screen?.stop?.(); app.clock.stop(); app.stage.clear(); sound.rest(); }
if (inClassroom) document.addEventListener('classroom:away', pause);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else if (sound.ctx) app.stage.raw?.draw(); });
if (inClassroom) document.addEventListener('classroom:switch', () => { wipe(); });
if (inClassroom) globalThis.Classroom?.ready?.then(() => { const c = document.querySelector('.cr-chip'); if (c) chip.append(c); app.signed = true; guide.maybe(); });
if (!inClassroom || !globalThis.Classroom) app.signed = true;

//#public
if (!location.hash || location.hash === '#') history.replaceState(null, '', '#home');      // 첫 화면. 아래 줄(코드 화면으로 보내기)은 수업용에서만 일어난다
//#end
if (!location.hash || location.hash === '#') history.replaceState(null, '', `#chord/${encodeURIComponent(hasChord(data.chord) ? data.chord : 'C')}`);
route();
root.classList.add('is-on');
// 악기를 먼저 그리고, 소리 파일은 그다음에 미리 풀어 둔다
app.stage.boot().finally(() => { sound.load(); guide.maybe(); });
globalThis.UkeApp = app;
