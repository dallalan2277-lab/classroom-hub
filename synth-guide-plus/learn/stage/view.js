// 빛 무대: 한 단계를 여러 장면으로 나눠 보여 주는 틀. 무엇을 하는지는 단계 파일(steps/a02~a05)이 정하고, 진행·단추·눈금·고리·알림은 여기서 함께 쓴다.
// 흐름은 할 일(장면) → 소리(sound.js) → 빛(art.js·sky.js) 한쪽으로만 간다.
// 값·판정·저장·단계 이동은 학습 컨트롤러가 port로 준 것만 쓴다. 저장에는 새 칸을 만들지 않고, 하던 장면은 기록에서 되살린다.
//
// 단계 파일 = (kit, step) => {
//   color            PAL의 색 이름          scenes  장면 목록            light(art)  (view, snd) => { back, sheets, veils }
//   dials, grips     눈금·고리 목록         strike  true면 눈금을 놓는 순간 '한 번 듣기'
//   recall(save)     저장된 기록에서 되살린 기억(step, top, pass와 단계만의 칸)
//   whole()          확인을 모두 마쳤는가   unfinished()  마치지 않았을 때 되돌아갈 장면
//   hush(), hushed() 답이 새면 안 되는 때인가, 그때 위 칸을 누르면 할 말
//   wait             확인하기를 누른 뒤 판정까지(ms)   won()  통과한 순간의 연출({ frame(초)→계속?, end() })
//   stock()          미리 만들 소리          demo  교사 시범을 보여 줄 장면
// }
// 장면 = { title, guide, wide, small, layout, deck, lcd, sub, dials, grips, tags, spots, keys, group, hints, deaf, way, clean, check, replay,
//          todo(), next, job(), still(), intro(), heard(이름), played(), letgo(), turned(param, 값), grab() }
import { STEPS, MAP_CELLS, PLAY, getStep } from '../curriculum.js';
import { Sky } from './sky.js';
import { Art, PAL, clamp } from './art.js';
import { StageSound } from './sound.js';
import { Ruler } from './dial.js';
import { DRAW, ICON, MARK, MISS, NOTE, attr, bare, button, css, el, flag, icon, put } from './parts.js';
import a02 from './steps/a02.js';
import a03 from './steps/a03.js';
import a04 from './steps/a04.js';
import a05 from './steps/a05.js';

const MAKE = { a02, a03, a04, a05 };
const CELL_STEP = { 1: 'a02', 2: 'a03', 3: 'a04', 4: 'a05' }, CELL_COLOR = ['blue', 'amber', 'mint', 'coral'];
const DEAF = getStep('a01').hints.filter((_, i) => i !== 1);      // 소리가 안 날 때: 음량·이어폰 → 그래도 안 나면 선생님
const COUNT = ['', '한', '두', '세', '네', '다섯', '여섯'];
const eul = n => n === 1 || n === 3 || n === 6 ? '을' : '를';   // 장면 번호 뒤의 조사(일·삼·육을, 이·사·오를)

export function createStage(port) {
  const { teacher } = port;

  // ------------------------------------------------------------ 뼈대(한 번만)
  const root = el('section', 'ls', `
    <canvas class="ls-sky" aria-hidden="true"></canvas>
    <div class="ls-top">
      <p class="ls-count"><b aria-hidden="true"></b><span aria-hidden="true">/ 07</span><span class="sr-only"></span></p>
      <nav class="ls-tabs" aria-label="소리 만들기 지도 네 칸"></nav>
      <nav class="ls-steps"></nav>
      <p class="ls-store" hidden>이 기기에는 진도가 저장되지 않아요. 창을 닫으면 처음부터 해요.</p>
    </div>
    <div class="ls-main">
      <div class="ls-say">
        <h2 class="ls-title" id="ls-title" tabindex="-1"></h2>
        <div class="ls-tell"><p class="ls-guide"></p><div class="ls-note" role="status"></div></div>
        <div class="ls-help"></div>
      </div>
      <div class="ls-field"></div>
    </div>
    <div class="ls-over"></div>
    <div class="ls-band" role="group" aria-labelledby="ls-band-text" hidden><p id="ls-band-text"></p></div>
    <div class="ls-deck"><div class="ls-panel"></div></div>
    <p class="ls-wake" hidden>화면을 한 번 톡 두드리면 소리가 켜져요</p>`);
  root.id = 'learn-stage'; root.hidden = true; root.setAttribute('aria-labelledby', 'ls-title');
  const $ = name => root.querySelector('.ls-' + name);
  const main = $('main'), say = $('say'), title = $('title'), tell = $('tell'), guide = $('guide'), noteBox = $('note'), help = $('help');
  const field = $('field'), over = $('over'), band = $('band'), deck = $('deck'), panel = $('panel'), wake = $('wake');
  const go = button('ls-key ls-go', '', () => { if (performance.now() - born < 600) return; press(); born = performance.now(); });
  deck.append(go);
  const stay = button('ls-key', '', () => { shut(); bandRun?.(); }), pass = button('ls-key ls-soft', '<span>넘어가기</span>', () => { shut(); passRun?.(); });
  band.append(stay, pass);
  port.place(root);

  const sky = new Sky(root.querySelector('canvas')), art = new Art(sky);
  const sound = new StageSound(port, () => { note('no', '소리를 켜지 못했어요. 한 번 더 눌러 보세요.'); const n = sound.stroke; nag = () => sound.stroke === n; });

  // ------------------------------------------------------------ 기억
  const memories = new Map();      // 단계마다 한 일. 새로 고치면 recall()이 저장된 기록에서 되살린다
  let A = null, STEP = null, def = null, prev = null, after = null;   // 지금 단계의 기억·내용·정의와 앞뒤 단계
  let scene = null, rulers = [], keys = [], spots = [], grips = [], nums = [];
  let isOpen = false, stamp = 0;   // stamp = 차례로 들려주기·확인하기를 없던 일로 하는 번호
  let prize = null;                // 통과한 순간의 연출
  let touch = .5, born = -1e4, idle = 0, tint = 'moon', aid = null, way = null, asked = 0;
  let nag = null;                  // '먼저 들어 보세요' 같은 안내는 그 까닭이 풀리면 저절로 사라진다
  let bandRun = null, passRun = null, later = 0;

  const fresh = () => ({ fresh: false, same: false, busy: false, tips: 0, pass: false, ...def.recall(port.view().save) });
  const text = t => typeof t === 'function' ? t() : t ?? '';        // 장면의 글은 때마다 달라질 수 있다
  const whole = () => def.whole();
  const last = () => def.scenes.length - 1;
  const span = () => STEP.eval?.hold ?? PLAY.once;                  // 한 번 듣기·확인하기로 누르는 초(판정하는 길이와 같다)

  // ------------------------------------------------------------ 소리 나는 일
  // 정해진 소리(이름표가 있는 소리)를 들려준다. 끝까지 들었으면 true. veil = 가린 소리(빛에 답이 새지 않게)
  const hear = (label, patch, { veil = false, match = true } = {}) => sound.play(patch, { label, veil, match, hold: PLAY.once });
  const refOn = label => sound.ref?.label === label || sound.pending === label;
  // 지금 눈금 값(통과 연출 중에는 연출이 옮긴 값)
  const level = param => param === 'filter_frequency' ? sound.cutoff : sound.patch[param];
  const retune = () => { for (const r of rulers) r.show(level(r.param)); };
  const load = patch => { sound.load(patch); A.fresh = A.same = false; retune(); };
  // 소리 몇 개를 차례로 들려준다(list = 들려주기 함수들). 중간에 다른 것을 누르면 거기서 멈춘다.
  async function inTurn(list) {
    const mine = ++stamp;
    await new Promise(f => setTimeout(f, 350));
    for (const run of list) if (mine !== stamp || !await run()) return;
  }
  function settle() { if (prize) { const p = prize; prize = null; p.end?.(); retune(); } }
  // 확인하는 동안 소리를 바꾸거나 다른 소리를 들으면 그 확인은 없던 일로 한다.
  function cancel() { if (A.busy) { stamp++; A.busy = false; note(); } }
  // 무엇이든 새로 누르면 차례로 들려주던 것과 확인은 그 자리에서 끝난다.
  function tapped() { clearTimeout(later); if (A.busy) cancel(); else stamp++; if (nag) note(); shut(); }
  function own(run) { settle(); cancel(); A.fresh = true; run(); sync(); }
  const target = () => { settle(); cancel(); hear('B', STEP.ab.b.patch, { veil: !A.pass, match: STEP.ab.match !== false }); };
  const KEY = {
    once: { label: '한 번 듣기', icon: 'play', tap: () => own(() => sound.once(span())), on: () => sound.held && sound.hands.has('once'), need: () => !A.fresh && !A.same && !A.pass && !!scene.check },
    loop: { label: '계속 울리기', icon: 'loop', press: true, tap: () => { if (sound.hands.has('loop')) sound.drop('loop'); else own(() => sound.hold('loop')); }, on: () => sound.hands.has('loop') },
    home: { label: '처음 소리로', icon: 'undo', soft: true, tap: () => { settle(); cancel(); load(STEP.start); sync(); } },
    goal: { label: 'B 다시 듣기', icon: 'ear', tap: target, on: () => refOn('B') }
  };

  // ------------------------------------------------------------ 손잡이: 눈금과 빛 위의 고리
  function turn(param, v) {
    if (!isOpen || !Number.isFinite(v)) return;
    prize = null; cancel(); sound.set({ [param]: v }); A.fresh = A.same = false;
    scene.turned?.(param, v);
  }
  // 손가락마다 다른 이름(hand)으로 잡아, 한 손가락을 떼도 남은 손가락의 소리는 이어진다.
  // strike인 단계(모양)는 잡은 동안 조용하다가, 놓는 순간 한 번 들려준다(시작은 다시 눌러야 들린다). 화면 돌리기 등으로 끊긴 손은 놓은 것으로 치지 않는다.
  const strike = () => { A.fresh = true; sound.once(span()); };
  function grab(hand) { settle(); tapped(); scene.grab?.(); if (def.strike) sound.stop(); else sound.hold(hand); }
  function drag(hand) { if (isOpen && !def.strike && (!sound.held || sound.left < 1)) sound.hold(hand); }
  function drop(hand, cut) { if (!isOpen) return; if (!def.strike) sound.drop(hand); else if (!cut) strike(); sync(); }
  function dial(name) {
    const hand = 'dial-' + name;
    return new Ruler(def.dials[name], {
      grab: r => { r.touched = true; grab(hand); },
      move: r => { drag(hand); turn(r.param, r.v); sync(); },
      drop: (r, cut) => drop(hand, cut),
      nudge: r => {
        r.touched = true; settle(); tapped(); scene.grab?.();
        if (def.strike) sound.stop(); else sound.nudge();
        turn(r.param, r.v);
        if (def.strike) later = setTimeout(() => { if (isOpen) { strike(); sync(); } }, 450);
        sync();
      }
    });
  }
  // 빛을 직접 잡는 고리. 글쇠로는 눈금을 쓰므로 화면 읽기에서는 뺀다.
  function ring(name) {
    const g = def.grips[name], hand = 'grip-' + name;
    const n = el('div', 'ls-grip ' + g.axis, `<i></i>${g.words.map((w, i) => `<span class="w${i}">${w}</span>`).join('')}`);
    n.setAttribute('aria-hidden', 'true');
    let id = null, x = 0, y = 0, v0 = 0;
    const mine = () => rulers.filter(r => r.param === g.param);
    const end = e => { if (e.pointerId !== id) return; id = null; n.classList.remove('held'); drop(hand, e.type === 'pointercancel' || e.type === 'lostpointercapture'); };
    n.addEventListener('pointerdown', e => {
      if (id !== null || e.button) return;
      e.preventDefault(); id = e.pointerId; n.setPointerCapture(id); n.classList.add('held'); n.classList.remove('show');
      x = e.clientX; y = e.clientY; settle(); v0 = g.from(level(g.param)); touch = clamp((x - frameBox.left - box.x) / box.w);
      grab(hand);
    });
    n.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      if (!e.buttons) return end(e);
      drag(hand);
      turn(g.param, g.to(v0, e.clientX - x, e.clientY - y));
      for (const r of mine()) { r.touched = true; r.show(level(g.param)); }
      sync();
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) n.addEventListener(type, end);
    over.append(n);
    return { n, at: g.at, param: g.param, wink: 0, known: () => mine().some(r => r.touched) };
  }

  // ------------------------------------------------------------ 단계 파일에 건네는 도구
  // 목표 B는 통과하기 전까지 귀로만 듣는다. 울리는 동안에는 내 빛 대신 검은 원이 뜬다.
  const goalSpot = () => ({ at: 'v0', solo: true, letter: 'B', big: 'B', small: '목표 소리', say: '목표 소리 B 다시 듣기', covered: () => true, gone: () => A.pass || !refOn('B'), on: () => refOn('B'), tap: target });
  // '확인하기'가 있는 장면의 할 일
  const checkpoint = {
    check: true, todo: () => A.pass ? '' : A.busy ? '내 소리를 듣고 있어요' : A.same ? '손잡이 바꿔 보기' : !A.fresh ? '한 번 듣기' : '',
    next: () => A.pass ? { label: '다음' } : { label: '확인하기', run: check }
  };
  const kit = {
    port, teacher, sound, art, KEY, goalSpot, checkpoint, note, hear, refOn, inTurn, load, sync, paint, show, halt, finish,
    get A() { return A; }, get rulers() { return rulers; }, get spots() { return spots; }, get keys() { return keys; }
  };
  const defs = new Map();
  // 단계를 무대에 올린다.
  function mount(id) {
    STEP = getStep(id); const i = STEPS.indexOf(STEP);
    prev = STEPS[i - 1]; after = STEPS[i + 1];
    if (!defs.has(id)) { const d = MAKE[id](kit, STEP); d.light = d.light(art); defs.set(id, d); }
    def = defs.get(id); art.light = def.light; root.dataset.step = id;
    const [no, , read] = $('count').children; put(no, String(STEP.no).padStart(2, '0')); put(read, `7단계 중 ${STEP.no}단계`);
    nums = def.scenes.map((_, k) => button('', `<span aria-hidden="true">${k + 1}</span>`, () => step(k)));
    $('steps').replaceChildren(back, ...nums, fore); attr($('steps'), 'aria-label', `이 단계의 ${COUNT[nums.length]} 장면`);
    if (!memories.has(id)) memories.set(id, fresh());
    A = memories.get(id); scene = null;
  }

  // ------------------------------------------------------------ 확인하기: 맞든 틀리든 내 소리를 먼저 듣고, 그다음 판정을 듣는다
  async function check() {
    const mine = ++stamp;
    A.busy = true; note();
    const job = port.judge();
    sound.once(span()); sync();
    const [verdict] = await Promise.all([job, new Promise(f => setTimeout(f, def.wait))]);
    if (mine !== stamp || !isOpen) return;
    // 기록은 끝까지 들은 확인만 남긴다. 너무 작아 판정할 수 없는 소리는 컨트롤러가 기록하지 않는다.
    A.busy = false; port.record(verdict);
    A.pass = A.pass || verdict.pass;
    note(verdict.pass ? 'ok' : 'no', [verdict.text, ...verdict.notes].join(' '), verdict.pass ? '맞음: ' : verdict.text.includes('아직') ? '' : '아직: ');
    if (verdict.pass) { const won = def.won(); prize = won ? { ...won, at: performance.now() } : null; }
    else { A.fresh = false; A.same = true; }
    sync();
  }
  function reward() {
    if (!prize) return;
    if (prize.frame((performance.now() - prize.at) / 1000)) retune(); else settle();
  }

  // ------------------------------------------------------------ 알림·힌트·안내 띠
  // lead = 아이콘(✓·✗)이 뜻하는 말. 화면 읽기에만 들린다.
  function note(kind, text = '', lead = '') {
    nag = null; noteBox.className = 'ls-note' + (kind ? ' in ' + kind : '');
    noteBox.innerHTML = kind ? `${ICON[NOTE[kind]]}<p></p>` : '';
    if (kind) noteBox.lastChild.append(...lead ? [el('span', 'sr-only', lead)] : [], bare(text));
    share();
  }
  // 넓은 화면: 안내와 알림이 정해 둔 두 줄 자리에 함께 들어가면 같이 보이고, 넘치면 알림이 안내 자리를 잠시 쓴다(빛이 밀리지 않게).
  function share() {
    // 한 줄짜리(row) 소리는 이름표가 줄 위에 서므로 그만큼 자리를 덜 쓴다.
    const lines = parseFloat(getComputedStyle(tell).minHeight) || 0, room = lines && lines - (spots.some(s => s.kind === 'row') ? 1.4 * unit : 0);
    guide.classList.remove('away');
    if (room && noteBox.classList.contains('in') && guide.offsetHeight + noteBox.offsetHeight + .2 * unit > room + 2) guide.classList.add('away');
  }
  function tip() {
    A.tips = Math.min(scene.hints.length, A.tips + 1);
    note('hint', scene.hints[A.tips - 1]); port.hint(A.tips); sync();
  }
  function deaf() { note('hint', DEAF[asked++ % DEAF.length]); nag = () => true; }
  // 마치지 않고 넘어가려 할 때: 막지 않고 한 번 물어본다.
  function ask(text, label, back, run) {
    band.firstChild.textContent = text; stay.innerHTML = `<span>${label}</span>`;
    bandRun = back; passRun = run; band.hidden = false; stay.focus({ preventScroll: true });
  }
  function shut() { if (!band.hidden) { const had = band.contains(document.activeElement); band.hidden = true; if (had) go.focus({ preventScroll: true }); } }

  // ------------------------------------------------------------ 이동
  function step(to) {
    if (to === A.step) return;
    if (to < 0) return port.go('prev');
    if (to > last()) return finish();
    if (teacher || to <= A.top) return show(to);
    if (A.step < A.top || to > A.top + 1) {
      const n = A.top + (A.step === A.top && done() ? 2 : 1);
      note('info', `장면 ${n}${eul(n)} 먼저 해 보세요.`); nag = () => true; return;
    }
    if (done()) return show(to);
    ask('아직 이 장면을 마치지 않았어요.', '계속 하기', null, () => show(to));
  }
  function finish() {
    if (teacher || whole()) return port.go('next');
    const back = def.unfinished();
    ask('아직 이 단계의 확인을 마치지 않았어요.', A.step === back ? '계속 하기' : '확인하러 가기', () => { if (A.step !== back) show(back); }, port.skip);
  }
  function tab(cell) {
    const id = CELL_STEP[cell];
    const said = hush() && def.hushed();
    if (said) { note('info', said.text); nag = said.keep; return beckon(); }
    if (id === STEP.id) return;
    if (port.view().canEnter(id)) return port.go(id);
    if (id === after?.id) return finish();
    note('info', '앞 단계를 끝내면 열려요.'); nag = () => true;
  }
  const hush = () => !!def.hush?.();                                  // 답이 색·표시로 새면 안 되는 때
  const todo = () => scene.todo();
  // 확인하기가 있는 장면은 확인까지, 문항이 여럿인 장면은 모두 풀어야 마친 것이다.
  const done = () => !todo() && (!scene.check || A.pass) && (scene.done?.() ?? true);
  const next = () => typeof scene.next === 'function' ? scene.next() : scene.next;

  const tabs = MAP_CELLS.map((cell, i) => {
    const n = button('', `<i aria-hidden="true">${cell.id}</i><span>${cell.name}</span>${MARK}${icon(DRAW.lock, 'ls-lock')}<span class="sr-only"></span>`, () => tab(cell.id));
    n.style.setProperty('--tab', css(PAL[CELL_COLOR[i]][1])); $('tabs').append(n);
    return { n, id: CELL_STEP[cell.id], cell: cell.id, state: n.lastChild };
  });
  const back = button('ls-turn', ICON.prev, () => step(A.step - 1)), fore = button('ls-turn', ICON.next, () => step(A.step + 1));

  // ------------------------------------------------------------ 장면 바꾸기
  // 교사 시범을 보여 줄 수 있는 장면(눈금이 다 있는 곳)으로 옮긴다.
  function stand() { const move = A.step < def.demo || !scene.dials; if (move) { A.top = Math.max(A.top, def.demo); show(def.demo); } return move; }
  function show(to, first = false) {
    settle(); clearTimeout(later); sound.stop(); stamp++; band.hidden = true;
    const newly = to > A.top;
    A.busy = false; A.step = to; A.top = Math.max(A.top, to); A.fresh = A.same = false;
    scene = def.scenes[to]; root.dataset.scene = to + 1;
    if (scene.clean && newly) sound.load(STEP.start);                 // 만들기는 시작 소리에서 새로 시작한다
    title.replaceChildren(...[scene.title].flat().flatMap((t, i) => [i ? ' ' : '', el('span', '', t)]));
    flag(title, 'small', scene.small); guide.replaceChildren(...[text(scene.guide)].flat().map(t => el('span', '', t))); note();
    say.classList.remove('in'); void say.offsetWidth; say.classList.add('in');
    help.replaceChildren(); aid = way = null;
    if (scene.hints || scene.deaf) { aid = button('ls-text', `${ICON[scene.hints ? 'hint' : 'ear']}<span>${scene.hints ? '힌트 보기' : '소리가 안 나요?'}</span>`, scene.hints ? tip : deaf); help.append(aid); }
    if (scene.way) { way = button('ls-text', `${ICON[scene.way.icon]}<span>${scene.way.label}</span>`, () => scene.way.run()); help.append(way); }
    flag(main, 'wide', scene.wide); panel.className = 'ls-panel ' + (text(scene.layout) || 'one');

    const parts = scene.deck?.() ?? [];
    rulers = (typeof scene.dials === 'function' ? scene.dials() : scene.dials ?? []).map(dial);
    if (rulers.length) { const n = el('div', 'ls-lcd ls-dials'); n.append(...rulers.map(r => r.el)); parts.unshift(n); }
    keys = scene.keys().map(k => {
      const n = button(`ls-key${k.soft ? ' ls-soft' : ''}${k.choice ? ' ls-choice' : ''}`, `<i class="ls-led"><b></b></i>${k.icon ? ICON[k.icon] : ''}<span>${k.label}</span>${k.choice ? MARK + MISS : ''}`, () => {
        const why = k.off?.();
        if (!why) { tapped(); return k.tap(); }
        if (why === 'done') return;
        note('info', why); nag = () => { const w = k.off(); return !!w && w !== 'done'; }; beckon();
      });
      return { ...k, n };
    });
    const row = el('div', 'ls-keys'); if (scene.group) { row.dataset.group = scene.group; attr(row, 'role', 'group'); attr(row, 'aria-label', scene.group); } row.style.setProperty('--n', keys.length); row.append(...keys.map(k => k.n));
    panel.replaceChildren(...parts, row);
    if (panel.querySelector('.ls-words')) { panel.querySelector('.ls-words p').id = 'ls-ask'; attr(row, 'role', 'group'); attr(row, 'aria-labelledby', 'ls-ask'); }

    over.replaceChildren();
    spots = (scene.spots?.() ?? []).map(s => {
      const kind = s.kind ?? 'veil';
      const n = button(`ls-spot ${kind}${s.solo ? ' solo' : ''}`, `<i class="ls-hit">${s.letter ? `<em>${s.letter}</em>` : ''}${ICON.play}</i><span class="ls-name"><b></b>${MARK}<small></small>${kind === 'row' ? icon(DRAW.play, 'ls-again') : ''}</span>`, e => {
        touch = e.clientX ? clamp((e.clientX - frameBox.left - box.x) / box.w) : .5; tapped(); s.tap();
      });
      over.append(n);
      return { ...s, kind, n, b: n.querySelector('b'), sub: n.querySelector('small') };
    });
    for (const [at, text, cls = ''] of scene.tags ?? []) { const n = el('span', `ls-tag t-${at.replace(/\d/, '')} ${cls}`, text); over.append(n); spots.push({ at, n, tag: true }); }
    grips = (scene.grips ?? []).map(ring);
    retune();
    paint(); measure(); scene.intro?.(); idle = 0; sync(); measure();
    if (!first) title.focus({ preventScroll: true });
    born = first ? -1e4 : performance.now();
  }
  function paint() {
    tint = hush() ? 'moon' : def.color;
    root.style.setProperty('--c', css(PAL[tint][1])); root.style.setProperty('--c2', css(PAL[tint][2]));
  }

  // 초점이 있는 것을 감출 때는 초점을 큰 칸으로 옮긴다.
  const hide = (n, off) => { if (off && !n.hidden && n === document.activeElement) go.focus({ preventScroll: true }); n.hidden = off; };
  function sync() {
    if (!scene || !isOpen) return;
    if (nag && !nag()) note();
    for (const k of keys) {
      const on = k.on?.() ?? false, off = k.off?.();
      flag(k.n, 'on', on); if (k.miss) flag(k.n, 'miss', k.miss()); if (k.seen) flag(k.n, 'seen', k.seen());
      if (k.press || k.choice) attr(k.n, 'aria-pressed', on || !!k.miss?.());
      if (k.choice) attr(k.n, 'aria-label', k.label + (on ? k.said ?? ', 정답' : k.miss?.() ? ', 내가 고른 답, 정답 아님' : ''));   // said = 정답이 따로 없는 고르기에서 켜졌을 때의 말
      if (k.off) attr(k.n, 'aria-disabled', !!off);
    }
    for (const s of spots) if (!s.tag) {
      const dark = !!s.covered?.(), seen = !!s.seen?.(), big = text(s.big), small = text(s.small);
      if (s.b.textContent !== big || s.sub.textContent !== small) { put(s.b, big); put(s.sub, small); s.tall = 0; }
      flag(s.n, 'on', s.on()); flag(s.n, 'seen', seen); if (s.pick) flag(s.n, 'pick', s.pick());
      if (s.n.classList.contains('covered') !== dark) { flag(s.n, 'covered', dark); s.tall = 0; s.r = s.foot = null; }
      hide(s.n, !!s.gone?.());
      attr(s.n, 'aria-label', (text(s.say) || `${big}${small && ' ' + small} 듣기`) + (seen ? ', 들었어요' : ''));
    }
    const lcd = panel.querySelector('.ls-words p');
    if (lcd) {
      const t = scene.lcd().replace(/\(/g, '\u2060(');
      if (lcd.textContent !== t) { lcd.textContent = t; lcd.classList.remove('type'); void lcd.offsetWidth; lcd.classList.add('type'); }
      if (scene.sub) lcd.nextElementSibling.hidden = !scene.sub();
    }
    // 오른쪽 큰 칸 = 지금 할 일. 다 했으면 흰 단추(ready), 눌러서 할 수 있는 일이면 재생 단추(do), 손으로 고르거나 돌려야 하는 일이면 글만(wait).
    const need = todo(), label = need || next().label, mode = !need ? 'ready' : !A.busy && job() ? 'do' : 'wait';
    if (go.dataset.label !== label || go.dataset.mode !== mode) {
      go.dataset.label = label; go.dataset.mode = mode;
      go.innerHTML = `<i class="ls-led"><b></b></i>${mode === 'do' ? ICON.play : ''}<span>${label}</span>${mode === 'ready' ? ICON.next : ''}`;
      for (const m of ['ready', 'do', 'wait']) flag(go, m, mode === m);
    }
    attr(go, 'aria-disabled', mode === 'wait');
    if (aid && scene.hints) { put(aid.lastChild, A.tips >= scene.hints.length ? '힌트 다시 보기' : A.tips ? `힌트 더 보기 ${A.tips}/${scene.hints.length}` : '힌트 보기'); hide(aid, scene.aidOff ? scene.aidOff() : A.pass); }
    if (way) hide(way, !scene.way.on());

    const v = port.view(), quiet = hush();
    $('store').hidden = !v.memoryOnly;
    for (const t of tabs) {
      // 답하기 전에는 네 칸을 똑같이 보인다(끝냄·잠김 표시만으로도 답이 드러난다).
      const here = t.id === STEP.id, open = quiet || v.canEnter(t.id), done = !quiet && v.cellDone(t.cell);
      attr(t.n, 'aria-current', here && !quiet ? 'step' : 'false'); flag(t.n, 'seen', done); flag(t.n, 'locked', !open);
      put(t.state, !open ? ' 잠김' : done ? ' 끝냄' : '');
    }
    nums.forEach((n, i) => {
      const far = !teacher && i > A.top;
      attr(n, 'aria-current', i === A.step ? 'step' : 'false'); flag(n, 'past', i <= A.top);
      attr(n, 'aria-label', `장면 ${i + 1}` + (i === A.step ? ', 지금' : far ? ', 아직 하지 않음' : ''));
    });
    attr(back, 'aria-label', A.step ? '이전 장면' : `이전 단계: ${prev.shortTitle}`); attr(fore, 'aria-label', A.step < last() ? '다음 장면' : `다음 단계: ${after.shortTitle}`);
  }
  // 큰 칸에 적힌 일을 대신 눌러 줄 단추. 없으면 null.
  const unheard = () => spots.filter(s => s.seen && !s.seen() && !s.gone?.());
  const job = () => scene.job ? scene.job() : unheard()[0] ?? keys.find(k => k.need?.()) ?? null;
  // 큰 칸은 글자가 바뀌어도 늘 같은 자리라, 두 번 톡톡 누르면 바뀐 일까지 눌리지 않게 0.6초 쉰다(go의 born).
  // 정해진 소리가 울리는 동안에는 다음 것을 비추기만 한다.
  function press() {
    if (!todo()) { shut(); const { run } = next(); return run ? run() : show(A.step + 1); }
    if (A.busy || scene.still?.()) return;
    const o = job(), sounding = sound.pending || sound.ref && performance.now() < sound.offAt;
    if (o && (!sounding || o.need || scene.replay)) o.n.click(); else beckon();
  }
  // 지금 할 일이 있는 곳을 비춘다.
  function beckon() {
    const one = scene.job?.();
    let list = one ? [one.n] : [...unheard().map(s => s.n), ...keys.filter(k => k.need?.()).map(k => k.n), ...rulers.filter(r => !r.touched).map(r => r.el)];
    if (!list.length) list = keys.filter(k => k.choice && !k.off?.()).map(k => k.n);
    if (!list.length) list = rulers.map(r => r.el);
    if (rulers.some(r => list.includes(r.el))) for (const g of grips) g.wink = performance.now() + 1500;
    for (const n of list) { n.classList.remove('beckon'); void n.offsetWidth; n.classList.add('beckon'); }
  }

  // ------------------------------------------------------------ 자리 재기와 한 장면 그리기
  let frameBox = { left: 0, top: 0 }, box = { x: 0, y: 0, w: 1, h: 1 }, said = { right: 0, bottom: 0 }, W = 1, H = 1, unit = 16, glow = -1;
  function measure() {
    if (!isOpen) return;
    const a = frameBox = root.getBoundingClientRect(), f = field.getBoundingClientRect(), d = deck.getBoundingClientRect(), q = say.getBoundingClientRect();
    W = Math.max(1, Math.round(a.width)); H = Math.max(1, Math.round(d.top - a.top));
    sky.canvas.style.height = over.style.height = H + 'px'; band.style.bottom = wake.style.bottom = Math.round(a.height - H) + 'px';
    box = { x: f.left - a.left, y: f.top - a.top, w: Math.max(40, f.width), h: Math.max(40, f.height) };
    said = { right: q.right - a.left, bottom: q.bottom - a.top };
    unit = parseFloat(getComputedStyle(root).fontSize) || 16; art.rem = unit;
    for (const r of rulers) r.dirty = true;
    for (const s of spots) s.tall = s.wide = 0;
    share();
  }
  const watcher = new ResizeObserver(measure);
  for (const n of [root, field, say]) watcher.observe(n);
  function place(n, x, y, w, h) {
    const t = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    if (n.dataset.t !== t) { n.dataset.t = t; n.style.transform = t; }
    if (w === undefined) return;
    const s = `${Math.round(w)}x${Math.round(h)}`;
    if (n.dataset.s !== s) { n.dataset.s = s; n.style.width = Math.round(w) + 'px'; n.style.height = Math.round(h) + 'px'; }
  }
  function placeSpot(s, at) {
    const key = text(s.at), p = at[key], o = at[s.over ?? key] ?? p;
    s.n.style.visibility = p || o ? '' : 'hidden';
    if (!p && !o) return;
    if (s.tag) {
      let x = p[0];
      if (key === 'hi' || key === 'lo') x = Math.max(x, 5.5 * unit, box.x + 4.4 * unit);   // 화면 밖이나 왼쪽 글 위로 나가지 않게
      if (key === 'hand') { s.wide ||= s.n.offsetWidth + 12; if (x + s.wide + 1.3 * unit > W) x -= s.wide + 2.4 * unit; }   // 오른쪽이 모자라면 왼쪽에 단다
      return place(s.n, x, p[1]);
    }
    // row = 한 줄을 통째로 누른다(왼쪽 위 p에서 오른쪽 아래 end까지)
    if (s.kind === 'row') {
      const e = at[s.end], v = at[s.over]; place(s.n, p[0], p[1], e[0] - p[0], e[1] - p[1]);
      if (v) { const x = Math.round(v[0] - p[0]), y = Math.round(v[1] - p[1]), k = x + ' ' + y; if (s.hx !== k) { s.hx = k; s.n.style.setProperty('--hx', x + 'px'); s.n.style.setProperty('--hy', y + 'px'); } }
      return;
    }
    if (o.length > 2) {
      // 검은 원(반지름 o[2]) 크기로 놓고, 이름표는 원이나 장막의 아래에 단다.
      const r = o[2] * 1.04, k = Math.round(r);
      place(s.n, o[0] - r, o[1] - r, r * 2, r * 2);
      if (s.r !== k) { s.r = k; s.n.style.setProperty('--r', k + 'px'); s.n.style.setProperty('--max', o[3] - 12 + 'px'); s.tall = 0; }
      s.tall ||= s.n.querySelector('.ls-name').offsetHeight;
      const below = p?.length > 2 ? 0 : (p?.[1] ?? 0) - o[1] - r, room = box.y + box.h - 14 - .25 * unit - s.tall - o[1] - r;
      const foot = Math.round(Math.min(Math.max(below, 0), room) + 6);
      if (s.foot !== foot) { s.foot = foot; s.n.style.setProperty('--foot', foot + 'px'); }
      return;
    }
    // sheet = 장막 하나, side = 작은 장막. 아래 끝 가운데(p)에서 위로 놓는다.
    // 이름표가 옆 장막이나 화면 끝을 넘지 않는 너비까지만 쓴다.
    const wide = s.kind === 'side' ? Math.min(9 * unit, box.w * .3) : .8 * (at.wide?.[key.slice(1)] ?? box.w / 3.1);
    const w = Math.min(wide, 2 * (p[0] - box.x + .6 * unit), 2 * (box.x + box.w - p[0] + .6 * unit)), h = box.h * (s.kind === 'side' ? .36 : .55);
    place(s.n, p[0] - w / 2, p[1] - h, w, h);
    if (s.foot !== 6) { s.foot = 6; s.n.style.setProperty('--foot', '6px'); }
  }
  function placeGrip(g, at, quiet) {
    const p = at[g.at]; g.n.style.visibility = p ? '' : 'hidden';
    if (p) {
      place(g.n, clamp(p[0], 34, W - 34), clamp(p[1], 40, H - 34));
      flag(g.n, 'high', p[1] - 6.2 * unit < (p[0] < said.right ? said.bottom : 3.75 * unit));
      flag(g.n, 'edge', p[0] < box.x + 3.8 * unit); flag(g.n, 'far', p[0] > W - 3.8 * unit);
    }
    const known = g.known();
    flag(g.n, 'known', known); flag(g.n, 'show', !art.calm && (performance.now() < g.wink || quiet > 3 && !known));
  }
  let shown = null;
  function frame(dt) {
    reward();
    const snd = sound.state(), patch = { ...sound.patch, filter_frequency: sound.cutoff };
    shown = art.frame(dt, { step: A.step, patch, touch, wait: sound.pending, hush: hush() }, snd, box, W, H);
    sky.draw(dt, shown);
    idle = snd.src !== 'idle' || sound.pending ? 0 : idle + dt;
    for (const s of spots) placeSpot(s, art.at);
    for (const g of grips) placeGrip(g, art.at, idle);
    const live = snd.src === 'live', lit = live ? Math.ceil(clamp(snd.level) * 6) : 0, color = css(PAL[tint][1]), pitch = W < 600 ? 3 : unit / 16 * (unit > 20 ? 3.4 : 4);
    for (const r of rulers) { const k = r.v + color + lit; if (r.dirty || r.last !== k) { r.last = k; r.dirty = false; r.lit = lit; r.draw(color, pitch); } }
    const part = snd.src === 'ref' ? clamp(snd.t / snd.hold) : live && sound.held ? clamp(1 - sound.left * 1000 / (sound.until - sound.onAt)) : 0;
    for (const k of [...keys, ...spots]) if (k.n.classList.contains('on')) k.n.style.setProperty('--p', part.toFixed(3));
    const g = Math.round(clamp(art.slow) * 40) / 40; if (g !== glow) { glow = g; deck.style.setProperty('--glow', g); }
    const asleep = sound.asleep && (sound.held || !!sound.pending || !!sound.ref); if (wake.hidden === asleep) wake.hidden = !asleep;
  }
  // 그리기 고리. 쉬는 동안에는 한 프레임씩 건너뛰고, 느린 기기에서는 그림을 한 단계씩 가볍게 한다.
  let run = 0, past = 0, skip = 0, pace = 16, hold = 0;
  function loop(now) {
    run = requestAnimationFrame(loop);
    if (document.hidden) { past = now; return; }
    if (idle > 6 && ++skip % 2) return;
    const dt = Math.max(0, now - past) / 1000; past = now;
    frame(Math.min(dt, .1));
    if (idle >= 5) return;
    pace += (Math.min(dt * 1000, 80) - pace) * .04;
    if (pace >= 21 && now >= hold && sky.quality && sky.ready) { hold = now + 2500; if (sky.cost(shown, 2) > 8) { sky.quality--; pace = 16; } }
  }

  // ------------------------------------------------------------ 바깥 일
  let lastRef = 0, lastOn = 0, lastOff = 0;
  sound.listeners.add(() => {
    if (sound.ref && sound.ref.token !== lastRef) { lastRef = sound.ref.token; if (isOpen) scene?.heard?.(sound.ref.label); }
    if (sound.held && sound.sent && sound.token !== lastOn) { lastOn = sound.token; if (isOpen) scene?.played?.(); }     // 내 소리가 울리기 시작했다
    if (sound.tail && sound.token !== lastOff) { lastOff = sound.token; if (isOpen) scene?.letgo?.(); }                  // 손을 떼어 여운이 들린다
    sync();
  });
  // 첫 소리: 손가락을 '떼는' 순간부터 브라우저가 소리를 허락한다. 자고 있으면 두드릴 때마다 다시 깨운다.
  for (const type of ['pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(type, () => { if (isOpen && sound.asleep) sound.engine.context.resume?.(); }, { passive: true, capture: true });
  root.addEventListener('contextmenu', e => { if (e.target.closest('.ls-grip, .ls-glass')) e.preventDefault(); });
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && !band.hidden) { e.preventDefault(); shut(); } });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  art.calm = calm.matches; calm.addEventListener('change', () => { art.calm = calm.matches; });

  // 정해진 소리는 누르기 전에 미리 만들어 둔다. 느린 기기에서 빛이 끊기지 않게 조용할 때 하나씩 만든다.
  async function stock() {
    const mine = def;
    for (const patch of def.stock()) {
      do await new Promise(f => setTimeout(f, 500)); while (isOpen && sound.playing);
      if (!isOpen || mine !== def) return;
      await port.rendered(patch, PLAY.once);
    }
  }
  // 소리와 예약된 일(확인, 통과 연출, 이어 듣기)을 모두 멈춘다.
  function halt() {
    stamp++; prize = null; sound.over = null; clearTimeout(later); if (A) A.busy = false;
    sound.stop(); if (A) retune();
    sync();
  }

  return {
    root,
    get isOpen() { return isOpen; },
    open(id, focus) {
      const at = document.activeElement;
      mount(id); isOpen = true; root.hidden = false; root.inert = !port.allow();
      show(A.step, true); stock();
      // 다른 단계에서 넘어왔을 때만 제목으로 옮긴다(로그인 창의 글쓰기를 빼앗지 않게).
      if (focus && !root.inert && (at === document.body || !at?.isConnected || at.closest?.('#learn, .ld-bar, #contents'))) title.focus({ preventScroll: true });
      past = performance.now(); cancelAnimationFrame(run); run = requestAnimationFrame(loop);
    },
    close() {
      if (!isOpen) return;
      isOpen = false; halt();                           // 먼저 닫아 두어야 멈추는 동안 앞 단계의 장면을 다시 그리지 않는다
      if (root.contains(document.activeElement)) document.activeElement.blur();   // 다음 단계가 제 제목으로 옮길 수 있게
      root.hidden = true; cancelAnimationFrame(run);
    },
    sync, halt,
    release() { if (sound.hands.size) sound.release(); },
    telemetry(data) { sound.tele = data; sound.teleAt = performance.now(); },
    // 학생이 바뀌었을 때: 앞 학생이 한 일을 지운다.
    clear() { halt(); memories.clear(); if (isOpen) { mount(STEP.id); show(0, true); } },
    // 교사가 잠긴 손잡이를 잠시 풀거나 다시 잠갔을 때: 눈금이 달라지는 장면이면 다시 차린다.
    unlock() {
      if (port.view().extra.length && stand()) return;
      if (typeof scene.dials === 'function' && scene.dials().map(d => def.dials[d].param).join() !== rulers.map(r => r.param).join()) show(A.step);
    },
    // 교사 시범: 소리를 불러와 큰 장막으로 보여 준다. 이어서 once()로 들려준다.
    demo(patch) {
      stand(); tapped(); settle(); scene.grab?.(); load(patch); sync();
    },
    once(seconds) { stand(); tapped(); own(() => sound.once(seconds)); }
  };
}
