// 화면과 3D 무대 사이. 무대가 아직 안 떴거나 못 뜨는 기기에서도 같은 말로 부를 수 있게 한다.
import { h, icon, put, show, text, toggle, button } from './dom.js';
import { STRINGS, CHORDS, chordOf } from '../data/music.js';
import { chordBox } from './chordbox.js';
import { data, save } from '../store.js';

export function loadScript(name) {
  const url = globalThis.UKE_FILES?.[name] || name;
  return new Promise((ok, no) => {
    const el = document.createElement('script');
    el.src = url; el.onload = ok; el.onerror = () => { el.remove(); no(new Error(`${name}을(를) 못 읽었어요`)); };
    document.head.append(el);
  });
}
const SOLO = 1.45;
export const VIEW_NAMES = [['front', '앞에서'], ['player', '치는 사람 눈으로'], ['chart', '코드표처럼 세워서']];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

export function createStageView(app, { file = 'stage.js', wait: waiting = '우쿨렐레를 꺼내는 중', view = 'front' } = {}) {
  const { sound } = app;
  let st = null, dead = false, chord = chordOf('C'), playable = true, turnable = true, turned = false, quiet = false, base = view, missed = [], moved = [0, 0], guided = false, tooled = true;
  const want = { next: null, hands: { left: true, right: false }, labels: { fingers: true, names: true, frets: true }, guide: null, peg: 'side', active: true, see: false };

  const tags = () => ({ ...want.labels, fingers: want.labels.fingers && !want.hide });

  const box = h('div', { class: 'stage-box' });
  const wait = h('p', { class: 'stage-wait', role: 'status' }, waiting);
  const hint = h('p', { class: 'stage-hint', hidden: true }, '줄을 쓸어 보세요');
  const home = button('제자리', { ic: 'redo', cls: 'float', onclick: () => api.setView(base), hidden: true });
  const eye = h('button', { type: 'button', class: 'btn float', 'aria-expanded': 'false', 'aria-controls': 'viewMenu', onclick: () => { api.onEye?.(); openMenu(menu.hidden); } }, icon('eye'), h('span', {}, '보기'));
  const viewButtons = VIEW_NAMES.map(([v, label]) => h('button', { type: 'button', class: 'menu-item', onclick: () => { api.pickView(v); openMenu(false, true); } }, h('span', { class: 'menu-mark' }, icon('check')), label));
  const see = toggle('손 비춰 보기', false, (on) => api.setSee(on));
  const nums = toggle('손가락 번호', true, (on) => api.setLabels({ fingers: on }));
  // 안내는 내용 자리를 덮으므로 소리를 듣거나 세는 중일 수 있는 다른 화면에서는 권하지 않는다
  const again = app.openGuide && h('button', { type: 'button', class: 'menu-again', onclick: () => { openMenu(false, true); app.openGuide(eye); } }, '처음 안내 다시 보기');
  const menu = h('div', { class: 'menu', id: 'viewMenu', hidden: true }, viewButtons, h('div', { class: 'menu-more' }, see, nums, h('p', { class: 'menu-note' }, '줄 바깥을 끌면 돌아가고, 두 손가락으로 벌리면 커져요.'), again));
  const flat = h('div', { class: 'flat', hidden: true });
  const el = h('section', { class: 'stage', 'aria-label': '우쿨렐레' }, box, flat, wait, h('div', { class: 'stage-tools' }, eye, home, hint, menu));

  const hinting = (on) => { on &&= !guided || quiet; show(hint, on); el.classList.toggle('is-hinting', on); };
  function openMenu(on, back) {
    if (again) show(again, app.screenId === 'chord'); show(menu, on); eye.setAttribute('aria-expanded', String(on));
    VIEW_NAMES.forEach(([v], i) => viewButtons[i].setAttribute('aria-pressed', String(v === base)));
    if (!on && back) eye.focus();
  }
  document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !menu.contains(e.target) && !eye.contains(e.target)) openMenu(false); });
  menu.addEventListener('keydown', (e) => { if (e.key === 'Escape') openMenu(false, true); });

  // 소리가 아직 준비되지 않았을 때 누른 것은 잠깐만 기억했다가 이어서 울린다. 화면을 옮기면(clear) 잊는다: 나중에 엉뚱한 화면에서 울리지 않게
  let missedT = 0;
  const later = (list, ms) => { missed = list; clearTimeout(missedT); missedT = setTimeout(() => { missed = []; }, ms); };
  // 화면 줄을 건드렸을 때: 소리와 줄 떨림을 같은 순간에
  function onPluck(si, gain, dir) {
    //#public
    const SOLO = app.screen?.boost?.() ?? 1.45;      // 첫 화면에서는 코드를 작게, 멜로디를 앞세운다
    //#end
    const fret = chord ? chord.frets[si] ?? 0 : 0;
    sound.unlock();
    if (sound.running && sound.ready) sound.pluck(si, fret, gain, 0, SOLO);
    else later([...missed, [si, fret, gain]].slice(-8), 1500);   // 첫 손길: 소리가 허락되는 순간 이어서 울린다
    st?.pluck(si, fret, gain);
    if (!data.plucked) { data.plucked = true; save(); if (!quiet) hinting(false); }
    app.screen?.onPluck?.(si, gain, dir); api.onPlucked?.();
  }
  // 소리 파일을 못 받으면 악기 옆에 말로 알린다. 다시 누르면 unlock이 새로 받아 온다
  app.onSound(() => {
    if (sound.failed !== quiet) {
      quiet = sound.failed;
      text(hint, !quiet ? '줄을 쓸어 보세요' : location.protocol === 'file:' ? '파일로 열면 소리가 안 나요. 인터넷 주소로 열어 주세요.' : '소리 파일을 못 읽었어요. 인터넷을 확인하고 다시 눌러 주세요.');
      hint.classList.toggle('is-long', quiet); hinting(quiet);
    }
    //#public
    if (sound.running && sound.ready && app.screen?.first?.(missed)) missed = [];      // 첫 화면의 첫 쓸기는 멜로디와 함께 새로 울린다
    //#end
    if (!missed.length || !sound.running || !sound.ready) return;
    const t = sound.now() + 0.01; missed.forEach(([si, f, g], i) => sound.pluck(si, f, g, t + i * 0.016, missed.length > 1 ? 1 : SOLO)); missed = [];
  });

  const lag = () => sound.now() - sound.lag;
  async function boot() {
    try {
      //#public
      // 가장 큰 파일이라 약한 와이파이에서 끊기기 쉽다. 두 번 더 받아 본 뒤에야 코드표로 대신한다
      for (let n = 1; n < 3 && !globalThis.UkeStage; n++) await loadScript(file).catch(() => new Promise((ok) => setTimeout(ok, 600 * n)));
      if (!globalThis.UkeStage)
      //#end
      await loadScript(file); sound.prefetch();                       // 악기를 꾸미는 동안 소리도 받아 둔다
      //#public
      const born = [base, chord];
      //#end
      st = await globalThis.UkeStage.create(box, {
        stringColors: STRINGS.map((s) => s.color), stringNames: STRINGS, ground: getComputedStyle(document.documentElement).getPropertyValue('--ground').trim() || '#bcdcf2', shadowColor: '#1b3a52',
        clock: lag, onPluck, still: () => reduce.matches, playable: () => playable, canTurn: () => turnable, chord, chords: CHORDS, view: base,
        //#public
        word: app.solo ? '' : '우쿨랩', wordColor: '#8bb6d3',
        //#end
        onTurned: (on) => { turned = on; show(home, on && turnable); },
        onMoved: (t, z) => { moved = [t, z]; api.onMoved?.(t, z); },
        onLost: (on) => { show(wait, on); if (on) text(wait, '화면을 다시 그리는 중'); },
      });
      if (!st) throw new Error('이 기기는 3D를 못 그려요');
      st.setHands(want.hands); st.setLabels(tags()); if (want.next) st.setNext(want.next); st.setPegType(want.peg); if (want.guide) st.guide(want.guide);
      if (want.see) st.setSeeThrough(true);
      //#public
      if (base !== born[0]) st.setView(base, { instant: true });      // 악기를 만드는 동안 화면을 옮겼거나 코드가 바뀌었으면 다시 맞춘다
      if (chord !== born[1]) st.setChord(chord, 1);
      //#end
      st.setActive(want.active);
      if (!quiet) hinting(!data.plucked && base === 'front');
      el.classList.add('is-ready');
    } catch (e) {
      console.warn('[우쿨렐레] 3D 무대를 못 띄웠어요. 코드표로 대신해요', e);
      dead = true; box.remove(); show(eye, false); el.classList.add('is-flat'); drawFlat(); show(flat, true);
    }
    show(wait, false);
    app.stageReady = true;
    //#public
    app.screen?.ready?.();
    //#end
  }
  // 3D를 못 쓰는 기기: 큰 코드표와 줄 단추
  function drawFlat() {
    if (!dead) return;
    //#public
    const at = [...flat.querySelectorAll('.flat-string')].indexOf(document.activeElement);      // 단추를 새로 그려도 자판의 자리를 잃지 않게
    //#end
    put(flat, chord && chordBox(chord, { cls: 'big' }), h('div', { class: 'flat-strings', role: 'group', 'aria-label': '줄 튕기기' }, STRINGS.map((s, i) => h('button', { type: 'button', class: 'flat-string', style: { '--s': s.color }, onclick: () => onPluck(i, 0.7, 0) }, s.ko))));
    //#public
    if (at >= 0) flat.querySelectorAll('.flat-string')[at].focus({ preventScroll: true });
    //#end
  }

  const api = {
    el, boot,
    get chord() { return chord; }, get dead() { return dead; }, get raw() { return st; },
    setChord(c, dur) { if (!c || c === chord) return; chord = c; st?.setChord(c, dur); drawFlat(); },
    setView(v, o) { base = v; st?.setView(v, o); show(home, false); if (!quiet && !hint.hidden && v !== 'front') hinting(false); },
    get view() { return base; },
    // 학생이 고른 모습은 기억해 둔다. 손 비춰 보기는 이번에만
    pickView(v) { data.view = v; save(); api.setView(v); },
    get see() { return want.see; }, setSee(on) { want.see = on; see.set(on); st?.setSeeThrough(on); }, get fingers() { return want.labels.fingers; },
    // 처음 안내(guide.js)가 쓰는 것: 시범, 학생이 움직인 양, 안내하는 동안 다른 안내와 '보기' 접기
    demo(kind, tick) { st?.demo(kind, tick); }, get moved() { return moved; },
    showEye(on) { show(eye, on && tooled && !dead); eye.classList.toggle('is-lit', on && guided); },
    guiding(on) { guided = on; api.showEye(!on); if (on) { openMenu(false); if (!quiet) hinting(false); } else if (!data.plucked && base === 'front') hinting(true); },
    setNext(c) { if (want.next === c) return; want.next = c; st?.setNext(c); },
    setHands(o) { Object.assign(want.hands, o); st?.setHands(want.hands); },
    // 화면 사정으로 잠깐 숨길 때(학생이 고른 '손가락 번호'는 그대로 둔다)
    hideFingers(on) { want.hide = on; st?.setLabels(tags()); },
    setLabels(o) { Object.assign(want.labels, o); if ('fingers' in o) nums.set(o.fingers); st?.setLabels(tags()); },
    // 조율: 돌릴 줄감개와 방향, 줄감개 모양(side 옆 / back 뒤)
    guide(j) { if (!j && !want.guide) return; want.guide = j; st?.guide(j); }, peg(t) { want.peg = t; st?.setPegType(t); },
    pluck(si, fret, gain, when) { st?.pluck(si, fret, gain, when); },
    mute(si, when) { st?.mute(si, when); },
    swing(...a) { st?.strumSlot(...a); },
    clear() { missed = []; st?.clearQueue(); },
    setActive(on) { want.active = on; show(el, on); st?.setActive(on); },
    // 줄을 만질 수 있는지, 돌려 볼 수 있는지, 보기 메뉴를 보일지
    setMode({ play = true, turn = true, tools = true }) { playable = play; turnable = turn; tooled = tools; show(eye, tools && !dead && !guided); if (!tools) openMenu(false); if (!turn && turned) api.setView(base); },     // 치는 동안에는 돌려 둔 악기를 제자리로
    // 코드 한 번 치기: 소리 + 줄 떨림
    strum(c = chord, o = {}) {
      if (!sound.running || !sound.ready) { sound.unlock(); later(c.frets.map((f, i) => [i, f, 0.7]), 4000); return; }
      sound.strum(c.frets, { gain: 0.72, spread: 0.02, ...o, onString: (si, t, g) => st?.pluck(si, c.frets[si], g, t) });
    },
    note(si, fret, gain = 0.75, when = 0) {
      //#public
      const SOLO = app.screen?.boost?.() ?? 1.45;
      //#end
      if (!sound.running || !sound.ready) { sound.unlock(); later([[si, fret, gain]], 4000); return; } sound.pluck(si, fret, gain, when, SOLO); st?.pluck(si, fret, gain, when || null);
    },
  };
  return api;
}
