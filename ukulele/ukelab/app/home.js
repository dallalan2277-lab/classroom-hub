// 공개용(우쿨랩)의 첫 화면. 왼손은 우쿨랩이 잡고, 줄을 한 번 쓸 때마다 〈작은 별〉이 한 음씩 나아간다. 빠르기는 치는 사람의 손이 정한다.
// 아래로 내리면 맡겨 둔 일을 하나씩 돌려받는다: 조율 → 왼손 → 오른손 → 두 손 → 우리 반. 무대는 그대로 두고 자세만 바뀐다. 수업용 묶음에는 들어가지 않는다.
import { h, icon, button, link, put, show, text, choice, josa } from '../../src/ui/dom.js';
import { STRINGS, FIRST, chordOf } from '../../src/data/music.js';
import { SONGS, readSong } from '../../src/data/songs.js';
import { patternOf, slotsOf } from '../../src/data/patterns.js';
import { qrOf } from './share.js';
import { createFilm } from './film.js';
import { fresh, save } from '../../src/store.js';

const BEATS = 16, GAP = 110, ALL = [0, 1, 2, 3];                                   // 노래 한 소절 열여섯 박, 음과 음 사이의 가장 짧은 틈(ms)
const NAME = { 60: '도', 62: '레', 64: '미', 65: '파', 67: '솔', 69: '라' }, HIGH = { 60: 0, 62: 1, 64: 2, 65: 3, 67: 4, 69: 5 };
const OPEN = { id: '', name: '', frets: [0, 0, 0, 0], fingers: [0, 0, 0, 0] };              // 아무 데도 안 짚은 줄
const code = (id) => encodeURIComponent(id), WHAT = '우쿨렐레를 조율부터 곡까지 가입 없이 배워요.';

export function createHome(app) {
  const { data, stage, sound, clock } = app, calm = matchMedia('(prefers-reduced-motion: reduce)'), touch = matchMedia('(pointer: coarse)');
  const tune = readSong(SONGS.find((s) => s.id === 'twinkle')), notes = tune.notes.filter((n) => n.t < BEATS), flat = tune.bars.flatMap((b) => b.chords);
  const chordAt = (t) => chordOf(flat.filter((c) => c.t <= t + 1e-6).pop().id);
  let on = false, act = '', step = 0, timers = [], late = false, greet = fresh && !app.screen;      // 처음 온 사람이 첫 화면으로 들어왔을 때만 묻는다. 곡이나 코드 주소로 온 사람은 그 화면부터 시작한다
  // 소개 영상: 넓은 화면에서는 무대 구석의 빈 종이에 한 장면이 놓이고, 좁은 화면에서는 위 줄에 단추가 있다. 악기가 뜬 뒤에 장면을 받는다
  const film = createFilm(app, { before() { hush(); stopSweep(); rest(); forget(); held = null; pts.clear(); press = null; }, after() { if (!on || act !== 'play') return; if (step >= notes.length) { if (again.hidden) finish(); } else if (step) wait(); else if (app.stageReady && !touched) later(sweep, 500); } });
  const scenePic = h('img', { alt: '', loading: 'lazy', width: '480', height: '270', onload: () => print.classList.add('is-in') }), print = h('button', { type: 'button', class: 'film-print', 'aria-label': '소개 영상 보기, 15초', onclick: film.open }, scenePic, h('span', { class: 'film-tag' }, icon('play'), '소개 영상', h('i', {}, '15초')));
  const scenic = () => { if (!scenePic.getAttribute('src')) scenePic.src = globalThis.UKE_FILES['film-s.jpg']; };      // 곡이나 코드 주소로 들어왔다가 첫 화면에 온 사람에게도 놓인다
  stage.el.append(print); document.querySelector('.top .full').before(button('소개 영상', { ic: 'play', cls: 'film-top', 'aria-label': '소개 영상 보기, 15초', onclick: film.open }));
  const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
  const forget = () => { timers.forEach(clearTimeout); timers = []; };
  const panel = () => document.getElementById('panel');

  // 노래 지도: 세로줄은 마디, 조각의 높이는 음의 높이, 색은 그 음을 내는 줄
  function board(tag, props) {
    const dots = notes.map((n) => h('i', { class: 'mel-note', style: { '--x': n.t, '--y': HIGH[n.midi], '--w': n.len, '--s': STRINGS[n.si].color } }, NAME[n.midi]));
    const bars = [0, 4, 8, 12].map((x) => h('span', { class: 'mel-bar', style: { '--x': x } })), names = []; let was = '';
    for (let t = 0; t < BEATS; t += 2) { const c = chordAt(t).name; if (c !== was) names.push(h('span', { class: 'mel-chord', style: { '--x': t } }, c)); was = c; }
    const el = h(tag, { class: 'mel', ...props }, bars, names, dots);
    // 다음에 칠 음(k)에 테두리를, 지난 음에 줄의 색을
    el.paint = (k) => { dots.forEach((d, i) => { d.classList.toggle('is-on', i < k); d.classList.toggle('is-next', i === k); }); bars.forEach((b, i) => b.classList.toggle('is-now', !!notes[k] && Math.floor(notes[k].t / 4) === i)); };
    return el;
  }

  // ── 첫 자리: 쓸면 노래가 된다 ──
  const title = h('h1', { class: 'home-title' }), what = h('p', { class: 'home-what' }, WHAT), say = h('p', { class: 'home-say', role: 'status' });
  const map = board('button', { type: 'button', onclick: () => tap(), onkeydown: (e) => { if (e.repeat) e.preventDefault(); } });      // 꾹 눌러도 한 음
  const hit = button('한 번 치기', { cls: 'home-hit', hidden: true, onclick: () => tap() });                 // 3D를 못 쓰는 기기에서만
  const start = link('첫 코드 배우기', '#chord/C', { cls: 'main' }), second = link('내 악기 조율하기', '#tune', { ic: 'mic' });
  const again = button('다시 치기', { ic: 'redo', hidden: true, onclick: () => { reset(); map.focus({ preventScroll: true }); } });
  const acts = h('div', { class: 'acts home-acts' }, start, second, again);
  let locked = 0;
  acts.addEventListener('click', (e) => { if (performance.now() < locked) { e.preventDefault(); e.stopPropagation(); } }, true);     // 신나게 쓸던 손이 막 바뀐 단추를 누르지 않게
  const hero = h('section', { class: 'act act-play', 'data-act': 'play' }, title, what, h('div', { class: 'home-play' }, map, hit, say), acts);

  const pts = new Set();                                                               // 지금 무대에 닿아 있는 손가락
  let cur = null, lastT = 0, held = null, press = null, plucks = 0, touched = false, taps = [], idle = [], slowly = 0;
  const label = (a, t) => text(a.querySelector('span'), t);
  function paint() {
    map.paint(step); const n = notes[step]; map.classList.remove('is-asking');
    map.setAttribute('aria-label', n ? `한 번 치기. 지금 ${step + 1}번째 음, ${NAME[n.midi]}` : '한 번 치기');
  }
  function words() {
    if (step >= notes.length && !sound.failed) return;
    const flat = stage.dead;                                                           // 3D를 못 쓰는 기기에서는 쓸 줄이 없으니 누르라고 한다
    text(say, sound.failed ? `소리 파일을 못 읽었어요. 인터넷을 확인하고 다시 ${flat ? '눌러' : '쓸어'} 주세요.`
      : held && sound.running ? '소리를 가져오는 중이에요. 곧 울려요.'
      : late ? `이제 소리가 나요. 다시 ${flat || !app.stageReady ? '눌러' : '쓸어'} 보세요.`
      : step === 0 ? `왼손은 우쿨랩이 잡을게요. ${flat ? '줄 이름이나 노래를 눌러 보세요.' : !app.stageReady ? '우쿨렐레가 나오면 줄을 쓸어 보세요.' : touch.matches ? '줄을 쓸어 보세요.' : '줄을 누른 채 위아래로 쓸어 보세요.'}`
      : step < 4 ? (flat ? '좋아요. 계속 눌러 보세요.' : '좋아요. 위로 쓸어도, 아래로 쓸어도 돼요.') : step < 7 ? `왼손이 ${step < 6 ? 'F로 옮겨 잡았어요' : 'C로 돌아왔어요'}. 계속 ${flat ? '눌러요' : '쓸어요'}.` : '절반 왔어요. 아는 노래지요?');
  }
  const ready = () => { if (act === 'play' && notes[step]) stage.setChord(chordAt(notes[step].t), 260); };     // 다음 코드로 미리 옮겨 잡는다
  function rest() { idle.forEach(clearTimeout); idle = []; }
  function wait() {
    rest(); if (step >= notes.length) return;
    idle = [setTimeout(() => map.classList.add('is-asking'), 4000), setTimeout(() => { if (act !== 'play' || pts.size) return; text(say, `다음 음은 ${josa(NAME[notes[step].midi], '이에요', '예요')}. 이어서 ${stage.dead ? '눌러' : '쓸어'} 보세요.`); sweep(true); }, 8000)];
  }
  function advance(g) {
    const n = notes[step], now = performance.now(); taps.push(now); stage.setChord(chordAt(n.t), 90); step++; late = false;
    sound.lead(n.midi, Math.min(1, 0.8 + 0.25 * g), 0, 1.6);
    paint(); words(); wait(); if (step >= notes.length) later(finish, 700);
  }
  // 한 번의 쓸기 = 한 음. 되돌아가며 서로 다른 두 줄을 지나야 새 쓸기로 친다(손끝이 떨려도 음이 두 번 나가지 않게)
  function begin(dir, list) {
    const now = performance.now(), fresh = { dir, seen: new Set(list), back: new Set() };
    if (now - lastT < GAP) { cur ||= fresh; return; }
    cur = fresh; lastT = now; advance(0.6);
  }
  function onPluck(si, g, dir) {
    if (act !== 'play') return;
    plucks++; stopSweep(); wait(); touched = true;
    if (step >= notes.length) return;
    if (!sound.running || !sound.ready) { hold(false); return; }
    if (!cur || !dir) begin(dir, [si]);
    else if (!cur.dir) { cur.dir = dir; cur.seen.add(si); }                       // 줄을 누르며 시작했으면 다음 줄은 방향만 정한다
    else if (dir === cur.dir) { cur.back.clear(); cur.seen.add(si); }
    else { cur.back.add(si); if (cur.back.size >= 2) begin(dir, [...cur.back]); else if (cur.seen.size === 3) ready(); }      // 세 줄만 쓸고 되돌아올 때도 왼손이 먼저 옮겨 가게
    if (cur?.seen.size === 4) ready();
    if (!pts.size) { cur = null; later(ready, 90); }                               // 숫자키나 줄 이름 단추로 쳤으면 거기서 한 번이 끝난다
  }
  // 소리가 아직 잠겼거나 오는 중일 때의 첫 손길: 진도는 그대로 두고, 소리가 열리는 순간 첫 음과 코드를 함께 울린다
  function hold(whole) {
    const same = held && pts.size; held = { whole, t: performance.now() }; if (same) return;      // 손을 안 떼고 계속 문지르는 동안에는 기다리는 시간을 다시 세지 않는다
    words(); clearTimeout(slowly);
    if (!sound.running) slowly = setTimeout(() => { if (held && pts.size) text(say, '손가락을 떼면 소리가 나요.'); }, 600);
  }
  function first(missed) {
    if (!held || act !== 'play' || step >= notes.length) return false;
    const h0 = held; held = null; clearTimeout(slowly); if (performance.now() - h0.t > 6000) { late = true; words(); return true; }
    const c = chordAt(notes[step].t), t = sound.now() + 0.01, list = h0.whole ? ALL : [...new Set(missed.map(([si]) => si))];
    (list.length ? list : ALL).forEach((si, i) => sound.pluck(si, c.frets[si], 0.6, t + i * 0.016, 0.55));
    lastT = performance.now(); advance(0.6); if (!pts.size) later(ready, 120); else cur = { dir: 0, seen: new Set(list), back: new Set() };      // 손을 아직 안 뗐으면 이 쓸기가 이어지는 중이다
    return true;
  }
  // 손가락으로 쓸기 어려운 사람과 자판을 위한 '한 번 치기'
  function tap() {
    if (act !== 'play') scene('play');
    stopSweep(); rest(); touched = true;
    const c = step < notes.length ? chordAt(notes[step].t) : stage.chord; stage.setChord(c, 90); sound.unlock(); sound.load();
    const go = sound.running && sound.ready, t = go ? sound.now() + 0.01 : null;
    ALL.forEach((i) => { if (go) sound.pluck(i, c.frets[i], 0.6, t + i * 0.014, 0.55); stage.pluck(i, c.frets[i], 0.6, go ? t + i * 0.014 : undefined); });
    if (step >= notes.length) return;
    if (!go) { hold(true); return; }
    if (performance.now() - lastT < GAP) return;
    lastT = performance.now(); advance(0.6); later(ready, 90);
  }
  function reset() {
    step = 0; cur = null; held = null; late = false; taps = []; rest(); forget(); locked = 0;
    text(title, stage.dead ? '누르면 노래가 돼요' : '줄을 쓸면 노래가 돼요'); show(hit, stage.dead); text(what, WHAT);
    resume(); show(second, true); show(again, false); paint(); words();
    if (on && act === 'play') stage.setChord(chordAt(0), 260);
  }
  // 다시 온 사람은 하던 데로. 저장된 것이 깨졌으면 처음 온 사람으로 본다
  function resume() {
    const l = data.last, ok = !!l && typeof l.title === 'string' && /^#\w/.test(l.hash);
    acts.classList.toggle('is-back', ok); label(start, ok ? `이어서 하기: ${l.title}` : '첫 코드 배우기'); start.setAttribute('href', ok ? l.hash : '#chord/C'); label(second, ok ? '조율하기' : '내 악기 조율하기');
  }
  function finish() {
    rest(); locked = performance.now() + 900; acts.classList.remove('is-back');
    text(title, '작은 별을 쳤어요'); text(say, 'C, F, G7 코드 세 개로 친 노래예요.'); put(what, h('a', { href: '#tune' }, '우쿨렐레가 있으면 줄부터 맞춰요.'));
    label(start, '이 곡 쳐 보기'); start.setAttribute('href', '#song/twinkle'); show(again, true); show(second, false);
  }
  app.onSound(() => { if (on && act === 'play') words(); });

  // 시범: 동그란 점이 네 줄을 쓸고 지나가고 줄은 소리 없이 떤다. 만지면 바로 비킨다
  const finger = h('div', { class: 'guide-dots home-finger', 'aria-hidden': 'true', hidden: true }, h('i', {}));
  stage.el.append(finger);
  let sweeping = null, tries = 0;
  function sweep(once) {
    if (act !== 'play' || film.on || calm.matches || pts.size || sweeping || step >= notes.length || document.hidden || (!once && (touched || tries++ >= 4))) return;
    const p = stage.raw?.across?.(); if (!p) return;
    const [a, b] = p, dot = finger.firstChild; show(finger, true);
    const at = (t) => `translate(-50%, -50%) translate(${a.x + (b.x - a.x) * t}px, ${a.y + (b.y - a.y) * t}px)`;
    const me = sweeping = dot.animate([{ transform: at(-0.7), opacity: 0 }, { transform: at(-0.5), opacity: 1, offset: 0.25 }, { transform: at(1.5), opacity: 1, offset: 0.75 }, { transform: at(1.6), opacity: 0 }], { duration: 1300, easing: 'cubic-bezier(.45, 0, .3, 1)' });
    ALL.forEach((i) => later(() => { if (sweeping === me) stage.pluck(i, stage.chord?.frets[i] ?? 0, 0.5); }, 480 + i * 75));
    me.onfinish = () => { sweeping = null; show(finger, false); if (!once) later(sweep, 2200); };
  }
  function stopSweep() { sweeping?.cancel(); sweeping = null; show(finger, false); }

  // 무대는 스크롤되는 칸 밖에 있다. 줄에서 떨어진 자리를 밀거나 휠을 굴리면 아래 내용을 넘긴다
  let to = 0, gliding = 0;
  function glide(dy) {
    const p = panel(); if (!gliding) to = p.scrollTop; to = Math.max(0, Math.min(p.scrollHeight - p.clientHeight, to + dy));
    if (calm.matches) { p.scrollTop = to; return; }
    const go = () => { to = Math.min(to, p.scrollHeight - p.clientHeight); const d = to - p.scrollTop; gliding = 0; if (Math.abs(d) < 1.5) { p.scrollTop = to; return; } p.scrollTop += d * 0.24 + Math.sign(d); gliding = requestAnimationFrame(go); };
    if (!gliding) gliding = requestAnimationFrame(go);
  }
  const still = () => { cancelAnimationFrame(gliding); gliding = 0; };
  stage.el.addEventListener('wheel', (e) => { if (on && !e.ctrlKey) glide(e.deltaY * (e.deltaMode ? 32 : 1)); }, { passive: true });
  stage.el.addEventListener('pointerdown', (e) => {
    const pic = e.pointerType !== 'mouse' && e.target.closest('.film-print');      // 소개 영상 장면에서 시작한 밀기도 화면을 넘긴다. 톡 치면 영상만 열리고 음은 치지 않는다(n: -1)
    if (!on || e.button !== 0 || !(pic || (stage.dead ? !e.target.closest('button') : e.target.closest('canvas')))) return;
    if (!pts.size) cur = null; pts.add(e.pointerId); still(); stopSweep(); if (pts.size > 1) return;      // 화면을 넘기는 것은 먼저 닿은 손가락 하나만
    const r = stage.el.getBoundingClientRect(); press = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), n: pic ? -1 : plucks, v: 0 };
    if (e.pointerType !== 'mouse' && !stage.raw?.reach(e.clientX - r.x, e.clientY - r.y, e.pointerType)) press.pan = e.clientY;
  }, true);
  stage.el.addEventListener('pointermove', (e) => {
    if (!on || press?.pan == null || e.pointerId !== press.id) return;
    const dy = press.pan - e.clientY, now = performance.now(); press.v = dy / Math.max(8, now - (press.last || press.t)); press.last = now; press.pan = e.clientY; panel().scrollTop += dy;
  });
  function lift(e) {
    if (!on || !pts.delete(e.pointerId) || pts.size) return;
    const p = press; press = null; cur = null; ready();
    if (p?.pan != null && Math.abs(p.v) > 0.2 && performance.now() - p.last < 60) glide(p.v * 220);                       // 튕기듯 밀면 조금 더 흘러간다
    if (e.type === 'pointerup' && act === 'play' && p?.id === e.pointerId && p.n === plucks && performance.now() - p.t < 250 && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 10) tap();
  }
  addEventListener('pointerup', lift); addEventListener('pointercancel', lift);             // 무대 밖에서 떼어도 놓치지 않게
  addEventListener('keydown', (e) => { if (on && act === 'play' && e.code === 'Space' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest?.('button, a, input, select, textarea, [role=dialog]')) { e.preventDefault(); if (!e.repeat) tap(); } });

  // ── 조율 ──
  const keys = h('div', { class: 'skeys', role: 'group', 'aria-label': '줄 소리 듣기' }, STRINGS.map((s, i) => h('button', { type: 'button', class: 'skey', style: { '--s': s.color }, onclick: () => { scene('tune'); aim(i); stage.note(i, 0, 0.8); } }, h('span', { class: 'skey-name' }, s.ko), h('span', { class: 'skey-no' }, `${s.no}번 줄`))));
  const aimSay = h('p', { class: 'act-note', role: 'status' });
  function aim(i) {
    stage.guide({ si: i, dir: 1, reversed: false, amount: 1, reps: 3 }); const v = i < 2 ? 'headL' : 'headR'; if (stage.view !== v) stage.setView(v);
    text(aimSay, stage.dead ? '' : `${STRINGS[i].ko} 소리가 낮으면 화살표 쪽으로 돌려요.`);
  }
  // ── 코드 ──
  const picks = FIRST.map((id) => h('button', { type: 'button', class: 'chord-pick', onclick: () => { scene('chord'); pick(id); stage.strum(chordOf(id)); } }, chordOf(id).name));
  const learn = link('코드 배우기', '#chord'), hear = link('내 소리 확인', '#check', { cls: 'plain', ic: 'right' });
  function pick(id) { FIRST.forEach((x, i) => picks[i].setAttribute('aria-pressed', String(x === id))); stage.setChord(chordOf(id), 260); learn.href = `#chord/${code(id)}`; hear.href = `#check/${code(id)}`; picked = id; }
  let picked = 'C';
  // ── 리듬: 방금 친 소절에 '쿵 쿵짝'을 붙여 들려준다 ──
  const beat = button('리듬 듣기', { ic: 'play', onclick: () => (playing ? hush() : listen()) }), score = board('div', { 'aria-hidden': 'true' });
  let turn = 0, playing = false;
  // 빠르기는 내가 쓸었던 빠르기를 따른다(너무 느리거나 빠르면 당겨 온다)
  function pace() {
    const g = []; for (let i = 1; i < taps.length; i++) if (notes[i - 1].len <= 1) g.push(taps[i] - taps[i - 1]);
    if (g.length < 4) return 84; g.sort((a, b) => a - b); return Math.round(Math.max(72, Math.min(104, 60000 / g[g.length >> 1])));
  }
  async function listen() {
    scene('rhythm'); const me = ++turn; sound.unlock(); playing = true; beat.set('멈추기', 'stop');
    if (!sound.ready && !(await sound.load())) { if (me === turn) hush(); return; }
    if (me !== turn) return;
    const p = patternOf('du'), sl = slotsOf(p), B = p.beats, bpm = pace();
    clock.start({ bpm, from: 0, to: BEATS * 2, delay: 0.25, end: hush,
      steps(b0, b1) {
        const out = [], add = (b, run) => { if (b >= b0 - 1e-9 && b < b1 - 1e-9) out.push({ b, run }); };
        for (let bar = Math.floor(b0 / B); bar * B < b1; bar++) sl.forEach((x, i) => add(bar * B + x.beat, (t) => {
          const c = chordAt((bar * B + x.beat) % BEATS); stage.swing(t, x.down, x.hit, x.len * 60 / bpm, sl[(i + 1) % sl.length].hit);
          if (x.hit) sound.strum(c.frets, { when: t, down: x.down, gain: x.accent ? 0.62 : 0.46, onString: (q, tt, g) => stage.pluck(q, c.frets[q], g, tt) });
        }));
        for (const n of notes) for (let r = 0; r < 2; r++) add(n.t + r * BEATS, (t) => sound.lead(n.midi, 0.95, t, n.len * 60 / bpm));
        return out.sort((x, y) => x.b - y.b);
      },
      frame(b) { if (b < 0) return; const t = b % BEATS; stage.setChord(chordAt(t), 260); const k = notes.filter((n) => n.t <= t + 1e-6).length; if (k !== score.at) score.paint(score.at = k); },
    });
  }
  function hush() { turn++; playing = false; score.at = -1; score.paint(-1); beat.set('리듬 듣기', 'play'); if (clock.on) { clock.stop(); stage.clear(); sound.hush(0.05); } }
  // ── 곡 ──
  const mine = SONGS.map((s) => ({ s, chords: readSong(s).chords })), list = h('ul', { class: 'songs act-songs' });
  const fits = { one: ['C'], two: ['C', 'G7'], three: ['C', 'F', 'G7'] }, rank = (x) => (x.s.id === 'twinkle' ? 9 : x.chords.length);
  function songsFor(k) {
    const can = mine.filter((x) => x.chords.every((c) => fits[k].includes(c))).sort((a, b) => rank(b) - rank(a)).slice(0, 3);
    put(list, can.map(({ s, chords }) => h('li', {}, h('a', { class: 'song-row', href: `#song/${s.id}` }, h('span', { class: 'song-title' }, s.title), h('span', { class: 'song-chords' }, chords.map((c) => chordOf(c).name).join('  ')), icon('right')))));
  }
  const known = choice('할 줄 아는 코드', [['one', 'C'], ['two', 'C와 G7'], ['three', 'C, F, G7']], 'three', songsFor, { hideLegend: true }); songsFor('three');
  // ── 우리 반 ──
  const qr = h('div', { class: 'act-qr', 'aria-hidden': 'true' }), roomy = matchMedia('(min-width: 1024px) and (min-height: 521px)');
  const showQr = () => { if (roomy.matches && !qr.firstChild) qrOf(app, new URL('/', location.href).href).then((x) => put(qr, x), () => {}); };
  roomy.addEventListener?.('change', () => { if (on && act === 'class') showQr(); });

  const part = (id, name, lead, side, ...more) => h('section', { class: `act act-${id}`, 'data-act': id }, h('h2', { class: 'act-title' }, name), h('p', { class: 'act-lead' }, lead), h('div', { class: 'act-do' }, side), h('div', { class: 'acts' }, more));
  const el = h('section', { 'aria-label': '우쿨랩' }, hero,
    part('tune', '줄부터 맞춰요', '줄을 튕기면 어느 줄감개를 어느 쪽으로 돌릴지 알려 줘요.', [keys, aimSay], link('조율하기', '#tune', { ic: 'mic' }), link('조율기만 열기', '/tuner/', { cls: 'plain', ic: 'right' })),
    part('chord', '이제 왼손도 내가 잡아요', '어느 손가락으로 어디를 누르는지 돌려 보며 그대로 따라 해요.', h('div', { class: 'chords', role: 'group', 'aria-label': '코드 듣기' }, picks), learn, hear),
    part('rhythm', '오른손으로 박자를 쳐요', '〈작은 별〉에 ‘쿵 쿵짝’을 붙이면 이렇게 들려요.', score, beat, link('리듬 배우기', '#rhythm', { cls: 'plain', ic: 'right' })),
    part('songs', '두 손으로 곡을 쳐요', '할 줄 아는 코드를 고르면 칠 수 있는 곡이 나와요.', [known, list], link('곡 모두 보기', '#songs')),
    part('class', '수업에서도 바로 열어요', '곡이나 코드 화면에서 ‘공유’를 누르면 그 화면의 QR이 나와요. 학생은 그 화면부터 시작해요. 이름도 가입도 묻지 않고, 마이크 소리는 기기 밖으로 나가지 않아요.', qr, button('QR과 주소 보기', { onclick: (e) => app.share('home', e.currentTarget) }), button('소개 영상 보기', { ic: 'play', cls: 'plain', onclick: film.open })));
  const parts = [...el.querySelectorAll('.act')];

  // ── 지금 읽는 자리에 맞춰 악기가 자세를 바꾼다 ──
  function where() {
    const p = panel(); if (p.scrollTop < 24) return 'play';
    const r = p.getBoundingClientRect(), y = r.top + r.height * 0.42; return (parts.find((x) => x.getBoundingClientRect().bottom > y) || parts[parts.length - 1]).dataset.act;
  }
  let look = 0;
  function watch() { clearTimeout(look); if (on && where() !== act) look = setTimeout(() => { if (on) scene(where()); }, 140); }
  function scene(id) {
    if (act === id || !on) return;
    const from = act; act = id;
    if (from === 'rhythm') hush(); if (from === 'tune') { stage.guide(null); text(aimSay, ''); }
    if (from === 'play') { stopSweep(); rest(); forget(); held = null; if (step >= notes.length && again.hidden) finish(); }
    stage.el.dataset.act = id;
    const both = id === 'rhythm' || id === 'songs', hand = id !== 'tune';
    stage.setHands({ left: hand, right: both }); stage.setLabels({ fingers: hand && !both, frets: id === 'chord', names: true });
    if (id === 'play') { stage.setView('home'); stage.setChord(chordAt((notes[step] || notes[0]).t), 260); if (app.stageReady && !touched) later(sweep, 900); }
    if (id === 'tune') { stage.peg(data.peg === 'back' ? 'back' : 'side'); stage.setChord(OPEN, 260); aim(0); }                        // 조율할 때는 짚지 않은 소리가 난다
    if (id === 'chord') { stage.setView('front'); pick(picked); }
    if (id === 'rhythm') { stage.setView('both2'); stage.setChord(chordAt(0), 260); }
    if (id === 'songs') { stage.setView('both2'); stage.setChord(chordOf('C'), 260); }
    if (id === 'class') { stage.setView('home'); stage.setChord(chordOf('C'), 260); showQr(); }
  }
  // 조율기나 이용 안내에 갔다가 '뒤로'로 돌아오면 보던 자리에서 잇는다(얼려 둔 화면이 되살아날 때는 store.js가 새로 고친다)
  let spot = 0, left = null;
  try { if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate') spot = +sessionStorage.getItem('uke-home') || 0; } catch { /* 저장이 막힌 기기 */ }
  addEventListener('pagehide', () => { try { sessionStorage.setItem('uke-home', on ? panel().scrollTop : 0); } catch { /* 저장이 막힌 기기 */ } });
  return {
    el, title: () => '첫 화면', remember: true, stop: hush, first, onPluck, still,
    boost: () => (act === 'play' ? 0.55 : undefined),
    enter() {
      on = true; act = ''; tries = 0; if (app.stageReady) scenic(); pts.clear(); press = null; cur = null; stage.setActive(true); stage.setMode({ play: true, turn: false, tools: false });
      if (step >= notes.length || !step) reset(); else resume();
      queueMicrotask(() => {                                                       // 보던 자리로 되돌린 다음에 본다
        if (!on) return; if (spot) { panel().scrollTop = spot; spot = 0; } scene(where()); if (greet) { greet = false; film.ask(() => { data.met = true; save(); }); }
        left?.focus({ preventScroll: true }); left = null;                         // 자판으로 다니던 사람은 떠났던 단추에서 잇는다
      });
      panel().addEventListener('scroll', watch, { passive: true }); addEventListener('resize', watch);
    },
    ready() { if (!on) return; scenic(); if (stage.dead) { show(hit, true); if (step < notes.length) text(title, '누르면 노래가 돼요'); } words(); if (act === 'play' && !touched) later(sweep, 900); },
    leave() {
      film.close(); on = false; left = el.contains(document.activeElement) ? document.activeElement : null; panel().removeEventListener('scroll', watch); removeEventListener('resize', watch); clearTimeout(look); still(); hush(); stopSweep(); rest(); forget(); held = null; clearTimeout(slowly); if (act === 'tune') stage.setChord(chordOf('C')); act = '';
      delete stage.el.dataset.act; stage.guide(null); stage.setHands({ left: true, right: false }); stage.setLabels({ fingers: true, names: true, frets: true });
    },
  };
}
