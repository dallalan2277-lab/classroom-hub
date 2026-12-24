// 빛 무대: 한 단계를 여러 장면으로 나눠 보여 주는 틀. 무엇을 하는지는 단계 파일(steps/a01~a11, 2차시는 a08부터)이 정하고, 진행·단추·눈금·고리·알림은 여기서 함께 쓴다.
// 흐름은 할 일(장면) → 소리(sound.js) → 빛(art.js·sky.js) 한쪽으로만 간다. 값·판정·저장·단계 이동은 학습 컨트롤러가 port로 준 것만 쓴다.
//
// 단계 파일 = kit => {
//   color            PAL의 색 이름          scenes  장면 목록          dials, grips  눈금·고리의 정의
//   lit(칸)          위쪽 네 이름표를 하나씩 켤 때(1단계)             stock()       미리 만들 소리 목록
// }
// 장면 = {
//   title, guide     제목과 안내(해 보기 전)      why      해 본 다음 큰 칸(글 = whyAsk)을 누르면 안내 자리에 나오는 까닭
//   color            이 장면만의 색(답을 고르기 전에는 'moon')            sr       그림을 화면 읽기로 풀어 주는 글
//   aim()            지금 움직일 손잡이의 이름(큰 칸을 누르면 그 손잡이만 비춘다)     glow()  비출 것을 직접 정할 때(DOM 목록 또는 null)
//   change           확인한 뒤 '손잡이 바꿔 보기' 대신 쓸 할 일
//   light(v, snd)    빛                          layout, wide, small   놓는 모양      board()   빛 자리에 놓을 판(글·그림·문항)
//   deck, lcd, sub, dials, grips, tags, spots, keys, group   아래 칸과 빛 위의 단추
//   start            이 장면을 시작하는 소리(처음 들어올 때와 '처음 소리로')
//   check            만든 소리를 살펴볼 확인 이름   goal { patch, match, pattern }  목표 소리   pattern  확인할 때 울릴 가락
//   asks             이 장면의 문항 이름들         optional  하지 않아도 되는 장면
//   made()           문항이 없는 장면에서 꼭 남겨야 할 것을 남겼는가. 아니면 단계를 떠날 때 한 번 묻고 '덜 했음'으로 적는다(2차시)
//   hold, wait       한 번 듣기로 누르는 초, 확인하기를 누른 뒤 판정까지(ms)     strike  눈금을 놓는 순간 한 번 듣기
//   won()            통과한 순간의 연출 { frame(초)→계속?, end() }              song    마친 뒤 들어 볼 실제 음악(영상)
//   hints, deaf, way 도움 단추                    todo(), next, job(), still(), replay, done()   할 일과 큰 칸
//   intro(), heard(이름), played(), letgo(), turned(param, 값), grab()          그때그때 부르는 곳
//   tick(지금 연주하는 자리 또는 null)   여러 층이 울리는 동안 판의 자리 표시를 옮길 때(그릴 때마다)
// }
import { STEPS, MAP_CELLS, PLAY, getStep, stepName } from '../curriculum.js';
import { Sky } from './sky.js';
import { Art, PAL, clamp } from './art.js';
import { StageSound } from './sound.js';
import { Ruler } from './dial.js';
import { Film } from './video.js';
import { DRAW, ICON, MARK, MISS, NOTE, attr, bare, button, css, el, flag, icon, put } from './parts.js';
import a01 from './steps/a01.js';
import a02 from './steps/a02.js';
import a03 from './steps/a03.js';
import a04 from './steps/a04.js';
import a05 from './steps/a05.js';
import a06 from './steps/a06.js';
import a07 from './steps/a07.js';
import a08 from './steps/a08.js';
import a09 from './steps/a09.js';
import a10 from './steps/a10.js';
import a11 from './steps/a11.js';

const MAKE = { a01, a02, a03, a04, a05, a06, a07, a08, a09, a10, a11 };
const CELL_STEP = { 1: 'a02', 2: 'a03', 3: 'a04', 4: 'a05' }, CELL_COLOR = ['blue', 'amber', 'mint', 'coral'];
const DEAF = ['이어폰을 쓰면 끝까지 꽂혀 있는지 보고, 음량을 한 칸씩 올려 보세요.', '그래도 안 들리면 손을 들어 선생님께 알려 주세요.'];
const COUNT = ['', '한', '두', '세', '네', '다섯', '여섯'];
const eul = n => n === 1 || n === 3 || n === 6 ? '을' : '를';   // 장면 번호 뒤의 조사(일·삼·육을, 이·사·오를)

export function createStage(port) {
  const { teacher } = port;

  // ------------------------------------------------------------ 뼈대(한 번만)
  const root = el('section', 'ls', `
    <canvas class="ls-sky" aria-hidden="true"></canvas>
    <div class="ls-top">
      <p class="ls-count"><i aria-hidden="true"></i><b aria-hidden="true"></b><span aria-hidden="true"></span><span class="sr-only"></span></p>
      <p class="ls-lesson">내 소리로 음악 만들기</p>
      <nav class="ls-tabs" aria-label="소리를 만드는 네 부분"></nav>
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
  const go = button('ls-key ls-go', '', () => { const now = performance.now(); if (now < ready) return; ready = now + 600; press(); });
  deck.append(go);
  const stay = button('ls-key', '<span></span>', () => { shut(); bandRun?.(); }), pass = button('ls-key ls-soft', '<span>넘어가기</span>', () => { shut(); passRun?.(); });
  band.append(stay, pass);
  port.place(root);

  const sky = new Sky(root.querySelector('canvas')), art = new Art(sky);
  let film = null, popup = false, boards = [];     // 지금 보이는 영상(하나만), 장면 위에 잠시 띄운 영상인지, 장면이 빛 자리에 놓은 판
  art.probe = () => sound.scope();
  const sound = new StageSound(port, () => { note('no', '소리를 켜지 못했어요. 한 번 더 눌러 보세요.'); const n = sound.stroke; nag = () => sound.stroke === n; });

  // ------------------------------------------------------------ 기억
  const memories = new Map();      // 단계마다 한 일. 새로 고치면 recall()이 저장된 기록에서 되살린다
  let A = null, STEP = null, def = null, prev = null, after = null;   // 지금 단계의 기억·내용·정의와 앞뒤 단계
  let scene = null, rulers = [], keys = [], spots = [], grips = [], nums = [];
  let isOpen = false, stamp = 0;   // stamp = 차례로 들려주기·확인하기를 없던 일로 하는 번호
  let prize = null;                // 통과한 순간의 연출
  let touch = .5, ready = 0, idle = 0, tint = 'moon', aid = null, way = null, tune = null, asked = 0;
  let nag = null;                  // '먼저 들어 보세요' 같은 안내는 그 까닭이 풀리면 저절로 사라진다
  let bandRun = null, passRun = null, later = 0;
  let landing = null;              // 다른 단계의 정해 둔 장면으로 갈 때 { id, step }
  let must = '';                   // 끝까지 들어야 하는데 아직 듣고 있는 소리의 이름

  // 문항이나 확인이 어디까지 됐는지: '' 아직 안 함, 'part' 하는 중, 'done' 마침
  const entry = (save, id) => save.checks[id] ?? save.picks[id];
  const settled = one => !!one && (one.ok || one.tries >= 2);
  function progress(it, save = port.view().save) {
    const ids = [...it.asks ?? [], ...it.check ? [it.check] : []];
    if (!ids.length) return '';
    const over = ids.filter(id => id === it.check ? entry(save, id)?.ok : settled(entry(save, id)));
    return over.length === ids.length ? 'done' : ids.some(id => entry(save, id)) ? 'part' : '';
  }
  // 새로 열었을 때는 기록에서 하던 장면을 찾는다. 끝낸 단계는 첫 장면부터 다시 볼 수 있게 모두 열어 둔다.
  function fresh() {
    const { save } = port.view(), over = save.done[STEP.id] === true, won = {};
    let top = 0;
    def.scenes.forEach((it, i) => { const p = progress(it, save); if (p) top = Math.max(top, p === 'done' ? Math.min(i + 1, last()) : i); if (it.check && save.checks[it.check]?.ok) won[it.check] = true; });
    top = Math.min(last(), Math.max(top, save.reached[STEP.id] ?? 0));
    return { step: over ? def.stay?.() ? last() : 0 : top, top: over ? last() : top, fresh: false, same: false, busy: false, tips: {}, sounds: {}, q: {}, won, told: {}, heard: {}, did: {} };
  }
  const won = (id = scene.check) => !!A.won[id];
  const text = t => typeof t === 'function' ? t() : t ?? '';        // 장면의 글은 때마다 달라질 수 있다
  // 남은 문항·확인이 있는 첫 장면. 모두 마쳤으면 -1.
  const unfinished = () => def.scenes.findIndex(it => !it.optional && (it.made ? !it.made() : (it.asks || it.check) && progress(it) !== 'done'));
  const whole = () => A.top === last() && unfinished() < 0;
  const start = () => scene?.start ?? STEP.start;
  const tips = () => A.tips[A.step] ?? 0;                            // 이 장면에서 지금까지 본 힌트
  const last = () => def.scenes.length - 1;
  const span = () => scene.hold ?? STEP.hold;                       // 한 번 듣기·확인하기로 누르는 초(판정하는 길이와 같다)
  // 내 소리를 한 번 듣는다. 가락이 있는 장면은 그 가락을 한 바퀴 돈다.
  const listen = () => scene.pattern ? sound.groove(scene.pattern, { loops: 1 }) : sound.once(span());

  // ------------------------------------------------------------ 소리 나는 일
  // 정해진 소리(이름표가 있는 소리)를 들려준다. 끝까지 들었으면 true. veil = 가린 소리(빛에 답이 새지 않게)
  // song = 여러 층의 음악(sound.concert). 몇 번(loops)인지 적지 않으면 끌 때까지 되풀이한다.
  // full = 처음 한 번은 거의 끝까지 들어야 '들었다'가 된다. 그동안 다시 눌러도 처음부터 되돌리지 않는다.
  const hear = (label, patch, { veil = false, match = true, pattern = null, song = null, from = 0, loops = song ? Infinity : 1, hold = PLAY.once, move = null, full = false } = {}) => {
    must = full && !known(label) ? label : '';
    if (song) return sound.concert(song, { patch, label, loops, from, full });
    return pattern ? sound.groove(pattern, { patch, label, veil, loops, move, full }) : sound.play(patch, { label, veil, match, hold, full });
  };
  const known = label => !!A.heard[label === 'B' ? 'B' + A.step : label];
  const rapt = () => !!must && !known(must) && refOn(must);
  const refOn = label => sound.isOn(label);
  // 지금 눈금 값(통과 연출 중에는 연출이 옮긴 값)
  const level = param => param === 'filter_frequency' ? sound.cutoff : sound.patch[param];
  const retune = () => { for (const r of rulers) r.show(level(r.param)); };
  const load = patch => { sound.load(patch); A.fresh = A.same = false; retune(); };
  // 만들기 장면에서 아직 처음 소리 그대로인가. 그렇다면 '한 번 듣기'보다 손잡이를 바꾸는 일이 먼저다.
  const untouched = () => { const from = start(); return !!scene.check && !won() && Object.keys(from).every(k => sound.patch[k] === from[k]); };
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
  const target = () => { if (rapt()) return; settle(); cancel(); hear('B', scene.goal.patch, { veil: !won(), match: scene.goal.match, pattern: scene.goal.pattern, hold: span(), full: true }); };
  // 짧은 반주 속에서 듣기. 다시 누르면 멈춘다.
  const groove = (pattern, label = '가락으로 듣기', loops = 8) => ({ label, icon: 'beat', press: true, on: () => sound.grooving, tap: () => { if (sound.grooving) sound.stop(); else own(() => sound.groove(pattern, { loops })); } });
  const met = () => !scene.goal || !!A.heard['B' + A.step];         // 이 장면의 목표 소리를 들어 봤는지
  const KEY = {
    once: { label: '한 번 듣기', icon: 'play', tap: () => own(listen), on: () => sound.held && (sound.hands.has('once') || sound.grooving), need: () => met() && !A.fresh && !A.same && !!scene.check && !won() },
    loop: { label: '계속 울리기', icon: 'loop', press: true, tap: () => { if (sound.hands.has('loop')) sound.drop('loop'); else own(() => sound.hold('loop')); }, on: () => sound.hands.has('loop') },
    home: { label: '처음 소리로', icon: 'undo', soft: true, tap: () => { settle(); cancel(); load(start()); scene.reset?.(); A.same = untouched(); sync(); } },
    goal: { label: '목표 소리 듣기', icon: 'ear', tap: target, on: () => refOn('B'), need: () => !met() && !won() && !refOn('B') }
  };

  // ------------------------------------------------------------ 손잡이: 눈금과 빛 위의 고리
  function turn(param, v) {
    if (!isOpen || !Number.isFinite(v)) return;
    prize = null; cancel(); sound.set({ [param]: v }); A.fresh = A.same = false;
    scene.turned?.(param, v);
  }
  // 손가락마다 다른 이름(hand)으로 잡아, 한 손가락을 떼도 남은 손가락의 소리는 이어진다.
  // strike인 단계(모양)는 잡은 동안 조용하다가, 놓는 순간 한 번 들려준다(시작은 다시 눌러야 들린다). 화면 돌리기 등으로 끊긴 손은 놓은 것으로 치지 않는다.
  const quietly = () => scene.strike ?? def.strike;
  const strike = () => { A.fresh = true; sound.once(span()); };
  function grab(hand) { settle(); tapped(); scene.grab?.(); if (quietly()) sound.stop(); else sound.hold(hand); }
  function drag(hand) { if (isOpen && !quietly() && (!sound.held || sound.left < 1)) sound.hold(hand); }
  function drop(hand, cut) { if (!isOpen) return; if (!quietly()) sound.drop(hand); else if (!cut) strike(); sync(); }
  function dial(name) {
    const hand = 'dial-' + name;
    const ruler = new Ruler(def.dials[name], {
      grab: r => { r.touched = true; grab(hand); },
      move: r => { drag(hand); turn(r.param, r.v); sync(); },
      drop: (r, cut) => drop(hand, cut),
      nudge: r => {
        r.touched = true; settle(); tapped(); scene.grab?.();
        if (quietly()) sound.stop(); else sound.nudge();
        turn(r.param, r.v);
        if (quietly()) later = setTimeout(() => { if (isOpen) { strike(); sync(); } }, 450);
        sync();
      }
    });
    ruler.name = name; return ruler;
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
  const goalSpot = () => ({ at: 'v0', solo: true, letter: '목표', big: '목표 소리', small: '', say: '목표 소리 다시 듣기', covered: () => true, gone: () => won() || !refOn('B'), on: () => refOn('B'), tap: target });
  // '확인하기'가 있는 장면의 할 일
  const checkpoint = {
    todo: () => won() ? '' : A.busy ? '내 소리를 듣고 있어요' : !met() ? rapt() ? '목표 소리를 듣고 있어요' : '목표 소리 듣기' : A.same ? scene.change ?? '손잡이 바꿔 보기' : !A.fresh ? '한 번 듣기' : '',
    next: () => won() ? null : { label: '확인하기', run: check }
  };
  // 나란히 놓고 고르는 소리들. it = { label, letter, name, small, patch, open()(가림이 걷혔나), play(가락 등) }
  const row = list => list.map((it, i) => ({
    at: () => (it.open() ? 's' : 'v') + i, kind: 'sheet', letter: it.letter ?? String(i + 1), big: it.name, small: it.small, gone: it.gone,
    say: () => it.open() ? `${text(it.name)} 듣기` : `가린 소리 ${it.letter ?? i + 1} 듣기`,
    covered: () => !it.open(), seen: () => !!A.heard[it.label], on: () => refOn(it.label),
    tap: () => { if (rapt() && must === it.label) return; it.tap?.(); hear(it.label, it.patch, { veil: !it.open(), ...text(it.play) }); }
  }));
  // 다른 단계의 장면으로 바로 간다(들려주다가 고치러 갈 때, 고치고 돌아올 때).
  function jump(id, step) { if (whole()) port.finish(); if (id === STEP.id) return show(step); landing = { id, step }; port.go(id); }
  // 소리를 멈추지 않고 손잡이 값을 바꾼다(음악이 울리는 동안 소리를 갈아 끼울 때).
  function put_(values) { sound.set(values); retune(); }
  const kit = {
    port, teacher, sound, art, KEY, groove, goalSpot, checkpoint, note, hear, refOn, inTurn, load, sync, show, halt, finish, turn, own, won, target, row, ask, jump, swap: put_, measure, film: openFilm, smallest: () => panel.querySelector('.ls-words small'), left: (...names) => names.flat().filter(n => !A.heard[n]),
    step: () => STEP, get A() { return A; }, get rulers() { return rulers; }, get spots() { return spots; }, get keys() { return keys; }
  };
  const defs = new Map();
  // 단계를 무대에 올린다.
  function mount(id) {
    STEP = getStep(id); const i = STEPS.indexOf(STEP);
    const near = one => one?.lesson === STEP.lesson ? one : null;        // 차시의 끝에서는 다음 차시로 저절로 넘어가지 않는다
    prev = near(STEPS[i - 1]); after = near(STEPS[i + 1]);
    if (!defs.has(id)) { defs.set(id, MAKE[id](kit, STEP)); }
    def = defs.get(id); root.dataset.step = id; root.dataset.lesson = STEP.lesson;
    const [part, no, all, read] = $('count').children, size = STEPS.filter(near).length;
    put(part, `${STEP.lesson}차시`); put(no, String(STEP.no).padStart(2, '0')); put(all, '/ ' + String(size).padStart(2, '0')); put(read, `${STEP.lesson}차시, ${size}단계 중 ${STEP.no}단계`);
    nums = def.scenes.map((_, k) => button('', `<span aria-hidden="true">${k + 1}</span>`, () => step(k)));
    $('steps').replaceChildren(back, ...nums, fore); attr($('steps'), 'aria-label', `이 단계의 ${COUNT[nums.length]} 장면`);
    scene = null;
    if (!memories.has(id)) memories.set(id, fresh());
    A = memories.get(id);
    if (landing?.id === id) { A.step = Math.min(landing.step, last()); A.top = Math.max(A.top, A.step); A.came = true; }      // came = 다른 단계에서 고치러 건너왔다
    landing = null;
  }

  // ------------------------------------------------------------ 확인하기: 맞든 틀리든 내 소리를 먼저 듣고, 그다음 판정을 듣는다
  async function check() {
    const mine = ++stamp;
    A.busy = true; note();
    const id = scene.check, job = port.judge(id, span()), at = scene;
    listen(); sync();
    const [verdict] = await Promise.all([job, new Promise(f => setTimeout(f, at.wait ?? 1800))]);
    if (mine !== stamp || !isOpen || scene !== at) return;
    A.busy = false; port.record(verdict);              // 끝까지 들은 확인만 남긴다
    if (verdict.pass) A.won[id] = true;
    note(verdict.pass ? 'ok' : 'no', verdict.text, verdict.pass ? '맞음: ' : '아직: ');
    if (verdict.pass) { const show = scene.won?.(); prize = show ? { ...show, at: performance.now() } : null; }
    else { A.fresh = false; A.same = !verdict.failed; }
    A.fix = verdict.again ? verdict.result.why : '';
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
    share(); if (kind) peek(noteBox);
  }
  // 작은 화면에서 아래 단추를 누르고 있으면 위의 글이 화면 밖에 있다. 그때만 보이는 데까지 옮긴다.
  function peek(n) {
    const r = n.getBoundingClientRect();
    if (r.height && (r.top < 0 || r.bottom > innerHeight)) n.scrollIntoView({ block: 'nearest', behavior: art.calm ? 'auto' : 'smooth' });
  }
  // 넓은 화면: 안내와 알림이 정해 둔 두 줄 자리에 함께 들어가면 같이 보이고, 넘치면 알림이 안내 자리를 잠시 쓴다(빛이 밀리지 않게).
  function share() {
    // 한 줄짜리(row) 소리는 이름표가 줄 위에 서므로 그만큼 자리를 덜 쓴다.
    const lines = parseFloat(getComputedStyle(tell).minHeight) || 0, room = lines && lines - (spots.some(s => s.kind === 'row') ? 1.4 * unit : 0);
    guide.classList.remove('away');
    if (room && noteBox.classList.contains('in') && guide.offsetHeight + noteBox.offsetHeight + .2 * unit > room + 2) guide.classList.add('away');
  }
  function tip() {
    const n = tips() % scene.hints.length; A.tips[A.step] = n + 1;
    note('hint', scene.hints[n]); port.hint(); sync();
  }
  function deaf() { note('hint', DEAF[asked++ % DEAF.length]); nag = () => true; }
  // 마치지 않고 넘어가려 할 때: 막지 않고 한 번 물어본다.
  function ask(text, label, back, run, other = '넘어가기') {
    closeFilm();                                       // 영상이 떠 있으면 띠를 놓을 자리(아래 판)가 없다
    band.firstChild.textContent = text; put(stay.firstChild, label); put(pass.firstChild, other);
    bandRun = back; passRun = run; band.hidden = false; stay.focus({ preventScroll: true });
  }
  function shut() { if (!band.hidden) { const had = band.contains(document.activeElement); band.hidden = true; if (had) go.focus({ preventScroll: true }); } }

  // ------------------------------------------------------------ 이동
  function step(to) {
    if (to === A.step) return;
    if (to < 0) return prev && port.go('prev');
    if (to > last()) return finish();
    if (teacher || to <= A.top) return show(to);
    if (A.step < A.top || to > A.top + 1) {
      const n = A.top + (A.step === A.top && done() ? 2 : 1);
      note('info', `장면 ${n}${eul(n)} 먼저 해 보세요.`); nag = () => true; return;
    }
    if (done()) return show(to);
    ask('아직 이 장면을 마치지 않았어요.', '계속 하기', null, () => show(to));
  }
  // 이 단계를 마치고 다음으로. 남은 것이 있으면 한 번 물어보고, 넘어가도 막지 않는다('덜 했음'으로 적힌다).
  function finish() {
    if (whole()) { port.finish(); return port.go('next'); }
    if (teacher) return port.go('next');
    const left = unfinished(), here = left < 0 || left === A.step;
    ask('아직 이 단계를 다 하지 않았어요.', here ? '계속 하기' : '남은 것 하러 가기', () => { if (!here) show(left); }, port.skip);
  }
  function tab(cell) {
    const id = CELL_STEP[cell];
    if (id === STEP.id) return;
    if (port.view().canEnter(id)) return port.go(id);
    if (id === after?.id) return finish();
    leap(id);
  }
  // 아직 열리지 않은 단계로 간다. 사이의 단계는 '덜 했음'으로 적힌다.
  function leap(id) {
    if (id === after?.id) return finish();
    if (whole()) port.finish();                        // 도전만 남겨 둔 단계는 끝낸 것이다
    const to = getStep(id);
    ask(`아직 하지 않은 단계가 있어요. ‘${to.shortTitle}’(${stepName(to)})로 넘어갈까요?`, '계속 하기', null, () => port.leap(id));
  }
  const todo = () => scene.todo();
  // 확인하기가 있는 장면은 확인까지, 문항이 여럿인 장면은 모두 풀어야 마친 것이다.
  const done = () => !todo() && (!scene.check || won()) && (scene.done?.() ?? true);
  // 까닭(why)이 있는 장면은 할 일을 마친 뒤, 넘어가기 전에 까닭을 먼저 읽는다.
  const why = () => scene.why && done() && !A.told[A.step];
  // 까닭이 나온 뒤에는 '다음'을 잠깐(1.5초) 쉬게 해서, 두 번 톡톡 눌러 읽지 않고 지나가지 않게 한다.
  function tell_() {
    A.told[A.step] = true; note(); words(text(scene.why), true); sync(); guide.focus({ preventScroll: true }); peek(guide);
    ready = performance.now() + 1500; flag(go, 'rest', true); setTimeout(() => flag(go, 'rest', false), 1500);
  }
  const next = () => {
    if (why()) return { label: text(scene.whyAsk) || '왜 그럴까요?', run: tell_ };
    const go = typeof scene.next === 'function' ? scene.next() : scene.next;
    return go ?? (A.step < last() ? { label: '다음' } : { label: after ? '다음 단계로' : '자유 연주로', run: finish });
  };
  // 안내 자리의 글. why = 해 본 다음의 설명
  function words(list, why) {
    flag(guide, 'why', !!why); guide.tabIndex = -1;
    guide.replaceChildren(...[list].flat().map(t => el('span', '', t)), ...!why && scene?.sr ? [el('i', 'sr-only', scene.sr)] : []);
  }

  const tabs = MAP_CELLS.map((cell, i) => {
    const n = button('', `<i aria-hidden="true">${cell.id}</i><span>${cell.name}</span><small>${cell.sub}</small>${MARK}${icon(DRAW.lock, 'ls-lock')}<span class="sr-only"></span>`, () => tab(cell.id));
    n.style.setProperty('--tab', css(PAL[CELL_COLOR[i]][1])); $('tabs').append(n);
    return { n, id: CELL_STEP[cell.id], cell: cell.id, state: n.lastChild };
  });
  const back = button('ls-turn', ICON.prev, () => step(A.step - 1)), fore = button('ls-turn', ICON.next, () => step(A.step + 1));

  // ------------------------------------------------------------ 장면 바꾸기
  // 장면 위에 영상을 잠시 띄운다. '영상 닫기'를 누르면 하던 장면으로 돌아간다.
  function openFilm(clip) {
    tapped(); sound.stop(); film?.stop(true);
    film = new Film(clip, { play: () => sound.stop(), shut: closeFilm }); popup = true; flag(root, 'filming', true);
    field.replaceChildren(film.el); flag(field, 'slate', true); measure(); film.play?.();
  }
  function closeFilm() {
    if (!popup) return;
    popup = false; film = null; flag(root, 'filming', false);
    field.replaceChildren(...boards); flag(field, 'slate', boards.length); measure(); sync(); (tune ?? go).focus({ preventScroll: true });
  }
  function show(to, first = false) {
    settle(); clearTimeout(later); sound.stop(); film?.stop(true); film = null; popup = false; flag(root, 'filming', false); stamp++; band.hidden = true;
    if (!first) A.sounds[A.step] = { ...sound.patch };
    A.busy = false; A.step = to; A.top = Math.max(A.top, to); A.fresh = false; A.fix = ''; must = ''; if (!teacher) port.reach(to);
    scene = def.scenes[to]; root.dataset.scene = to + 1;
    art.light = scene.light ?? def.light;
    sound.load((scene.clean ? null : A.sounds[to]) ?? start());       // 새 장면은 정해 둔 소리에서, 하던 장면은 만지던 소리에서 시작한다
    A.same = untouched();
    title.replaceChildren(...[text(scene.title)].flat().flatMap((t, i) => [i ? ' ' : '', el('span', '', t)]));
    flag(title, 'small', scene.small); const told = scene.why && A.told[to] && done(); words(text(told ? scene.why : scene.guide), told); note();
    say.classList.remove('in'); void say.offsetWidth; say.classList.add('in');
    help.replaceChildren(); aid = way = null;
    if (scene.hints || scene.deaf) { aid = button('ls-text', `${ICON[scene.hints ? 'hint' : 'ear']}<span>${scene.hints ? '힌트 보기' : '소리가 안 나요?'}</span>`, scene.hints ? tip : deaf); help.append(aid); }
    tune = null;
    if (scene.song) { tune = button('ls-text', `${ICON.beat}<span>${scene.song.ask}</span>`, () => openFilm(scene.song)); help.append(tune); }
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
    if (panel.querySelector('.ls-words') && !scene.group) { panel.querySelector('.ls-words p').id = 'ls-ask'; attr(row, 'role', 'group'); attr(row, 'aria-labelledby', 'ls-ask'); }

    // 빛 자리에 놓는 판(이야기·문항·영상). 판이 있으면 그 자리는 손가락을 받는다.
    boards = [scene.board?.()].flat().filter(Boolean);
    if (scene.film) { film = new Film(scene.film, { play: () => { tapped(); sound.stop(); }, seen: () => { scene.seen?.(); sync(); } }); boards.push(film.el); }
    field.replaceChildren(...boards); flag(field, 'slate', boards.length);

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
    if (!first) { title.focus({ preventScroll: true }); peek(title); }
    ready = first ? 0 : performance.now() + 600; flag(go, 'rest', false);
    document.dispatchEvent(new CustomEvent('learn:scene'));
  }
  function paint() {
    tint = text(scene.color) || def.color;
    root.style.setProperty('--c', css(PAL[tint][1])); root.style.setProperty('--c2', css(PAL[tint][2]));
  }

  // 초점이 있는 것을 감출 때는 초점을 큰 칸으로 옮긴다.
  const hide = (n, off) => { if (off && !n.hidden && n === document.activeElement) go.focus({ preventScroll: true }); n.hidden = off; };
  function sync() {
    if (!scene || !isOpen) return;
    if (nag && !nag()) note();
    if ((text(scene.color) || def.color) !== tint) paint();
    flag(root, 'asking', !!scene.asks && progress(scene) !== 'done');          // 문항을 푸는 동안에는 위쪽 이름표의 풀이를 감춘다
    for (const k of keys) {
      const on = k.on?.() ?? false, off = k.off?.();
      flag(k.n, 'on', on); if (k.said) flag(k.n, 'held', on && text(k.said) !== ', 정답'); if (k.miss) flag(k.n, 'miss', k.miss()); if (k.seen) flag(k.n, 'seen', k.seen());
      if (k.press || k.choice) attr(k.n, 'aria-pressed', on || !!k.miss?.());
      if (k.choice) attr(k.n, 'aria-label', k.label + (on ? text(k.said) || ', 정답' : k.miss?.() ? ', 내가 고른 답, 정답 아님' : ''));   // said = 정답이 따로 없는 고르기에서 켜졌을 때의 말
      if (k.off) attr(k.n, 'aria-disabled', !!off);
      // live = 울리는 동안의 이름. 그림도 네모(멈추기)로 바꾼다.
      if (k.live && k.lit !== on) { k.lit = on; put(k.n.querySelector('span'), on ? k.live : k.label); k.n.querySelector('svg').outerHTML = ICON[on ? 'stop' : k.icon]; }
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
    const need = todo(), label = need || next().label, mode = !need ? 'ready' : !A.busy && !rapt() && job() ? 'do' : 'wait';
    if (go.dataset.label !== label || go.dataset.mode !== mode) {
      go.dataset.label = label; go.dataset.mode = mode;
      go.innerHTML = `<i class="ls-led"><b></b></i>${mode === 'do' ? ICON.play : ''}<span>${label}</span>${mode === 'ready' ? ICON.next : ''}`;
      for (const m of ['ready', 'do', 'wait']) flag(go, m, mode === m);
    }
    attr(go, 'aria-disabled', mode === 'wait');
    if (aid && scene.hints) { const n = tips(); put(aid.lastChild, n >= scene.hints.length ? '힌트 처음부터' : n ? `힌트 더 보기 ${n}/${scene.hints.length}` : '힌트 보기'); hide(aid, scene.aidOff ? scene.aidOff() : done()); }
    if (way) hide(way, !scene.way.on());
    if (tune) hide(tune, !teacher && (!done() || !!why() || scene.songOn?.() === false));          // 학생은 장면을 마친 뒤(songOn이 있으면 그때부터), 선생님은 언제나

    if (isOpen && whole() && done()) port.finish();
    const v = port.view();
    $('store').hidden = !v.memoryOnly;
    for (const t of tabs) {
      const here = t.id === STEP.id, lit = def.lit?.(t.cell), open = v.canEnter(t.id), over = v.stepDone(t.id);
      attr(t.n, 'aria-current', here ? 'step' : 'false'); flag(t.n, 'seen', over); flag(t.n, 'locked', !open && !lit); flag(t.n, 'lit', !!lit);
      put(t.state, lit ? ' 켜짐' : !open ? ' 잠김' : over ? ' 끝냄' : '');
    }
    nums.forEach((n, i) => {
      const far = !teacher && i > A.top;
      attr(n, 'aria-current', i === A.step ? 'step' : 'false'); flag(n, 'past', i <= A.top);
      attr(n, 'aria-label', `장면 ${i + 1}` + (i === A.step ? ', 지금' : far ? ', 아직 하지 않음' : ''));
    });
    attr(back, 'aria-label', A.step ? '이전 장면' : prev ? `이전 단계: ${prev.shortTitle}` : '첫 장면이에요'); attr(back, 'aria-disabled', !A.step && !prev);
    attr(fore, 'aria-label', A.step < last() ? '다음 장면' : after ? `다음 단계: ${after.shortTitle}` : '자유 연주로');
  }
  // 큰 칸에 적힌 일을 대신 눌러 줄 단추. 없으면 null.
  const unheard = () => spots.filter(s => s.seen && !s.seen() && !s.gone?.());
  const job = () => scene.job ? scene.job() : unheard()[0] ?? keys.find(k => k.need?.()) ?? null;
  // 큰 칸은 글자가 바뀌어도 늘 같은 자리라, 두 번 톡톡 누르면 바뀐 일까지 눌리지 않게 0.6초 쉰다(go의 born).
  // 정해진 소리가 울리는 동안에는 다음 것을 비추기만 한다.
  function press() {
    if (!todo()) { shut(); const { run } = next(); return run ? run() : show(A.step + 1); }
    if (A.busy || rapt() || scene.still?.()) return;
    const o = job(), sounding = sound.telling;
    if (o?.on?.() && sounding) return;                 // 듣고 있는 소리를 처음부터 다시 시작하지 않는다
    if (o && (!sounding || o.need || scene.replay)) o.n.click(); else beckon();
  }
  // 지금 할 일이 있는 곳을 비춘다.
  function beckon() {
    const one = scene.job?.(), aim = rulers.find(r => r.name && r.name === scene.aim?.()), some = aim ? [aim] : rulers;
    let list = one ? [one.n] : scene.glow?.() ?? [...unheard().map(s => s.n), ...keys.filter(k => k.need?.()).map(k => k.n), ...(aim ? some : rulers.filter(r => !r.touched)).map(r => r.el)];
    if (!list.length) list = keys.filter(k => k.choice && !k.off?.()).map(k => k.n);
    if (!list.length) list = rulers.map(r => r.el);
    if (some.some(r => list.includes(r.el))) for (const g of grips) if (!aim || g.param === aim.param) g.wink = performance.now() + 1500;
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
    shown = art.frame(dt, { step: A.step, patch, touch, wait: sound.pending }, snd, box, W, H);
    sky.draw(dt, shown);
    idle = snd.src !== 'idle' || sound.pending ? 0 : idle + dt;
    scene.tick?.(snd.band ?? null);
    for (const s of spots) placeSpot(s, art.at);
    for (const g of grips) placeGrip(g, art.at, idle);
    const live = snd.src === 'live', lit = live ? Math.ceil(clamp(snd.level) * 6) : 0, color = css(PAL[tint][1]), pitch = W < 600 ? 3 : unit / 16 * (unit > 20 ? 3.4 : 4);
    for (const r of rulers) { const k = r.v + color + lit; if (r.dirty || r.last !== k) { r.last = k; r.dirty = false; r.lit = lit; r.draw(color, pitch); } }
    const part = snd.src === 'ref' ? clamp(snd.t / snd.hold) : live && sound.held ? clamp(1 - sound.left * 1000 / (sound.until - sound.onAt)) : 0;
    for (const k of [...keys, ...spots]) if (k.n.classList.contains('on')) k.n.style.setProperty('--p', part.toFixed(3));
    const g = Math.round(clamp(art.slow) * 40) / 40; if (g !== glow) { glow = g; deck.style.setProperty('--glow', g); }
    const asleep = sound.asleep && (sound.playing || !!sound.pending); if (wake.hidden === asleep) wake.hidden = !asleep;
  }
  // 그리기 고리. 쉬는 동안에는 한 프레임씩 건너뛰고, 느린 기기에서는 그림을 한 단계씩 가볍게 한다.
  let run = 0, past = 0, skip = 0, pace = 16, hold = 0;
  function loop(now) {
    run = requestAnimationFrame(loop);
    if (document.hidden || popup) { past = now; return; }                // 영상을 보는 동안에는 빛을 그리지 않는다
    if (idle > 6 && ++skip % 2) return;
    const dt = Math.max(0, now - past) / 1000; past = now;
    frame(Math.min(dt, .1));
    if (idle >= 5) return;
    pace += (Math.min(dt * 1000, 80) - pace) * .04;
    if (pace >= 21 && now >= hold && sky.quality && sky.ready) { hold = now + 2500; if (sky.cost(shown, 2) > 8) { sky.quality--; pace = 16; } }
  }

  // ------------------------------------------------------------ 바깥 일
  let lastOn = 0, lastOff = 0;
  sound.onheard = label => { if (!isOpen || !scene) return; A.heard[label] = true; if (label === 'B') A.heard['B' + A.step] = true; scene.heard?.(label); sync(); };
  sound.listeners.add(() => {
    if (film?.playing && sound.playing) film.stop(true);             // 내 소리와 영상 소리가 겹치지 않게
    if (sound.held && sound.sent && sound.token !== lastOn) { lastOn = sound.token; if (isOpen) scene?.played?.(); }     // 내 소리가 울리기 시작했다
    if (sound.tail && sound.token !== lastOff) { lastOff = sound.token; if (isOpen) scene?.letgo?.(); }                  // 손을 떼어 여운이 들린다
    sync();
  });
  root.addEventListener('contextmenu', e => { if (e.target.closest('.ls-grip, .ls-glass')) e.preventDefault(); });
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && !band.hidden) { e.preventDefault(); shut(); } });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  art.calm = calm.matches; calm.addEventListener('change', () => { art.calm = calm.matches; });

  // 정해진 소리는 누르기 전에 미리 만들어 둔다. 느린 기기에서 빛이 끊기지 않게 조용할 때 하나씩 만든다.
  async function stock() {
    const mine = def;
    for (const patch of def.stock?.() ?? []) {
      do await new Promise(f => setTimeout(f, 500)); while (isOpen && sound.playing);
      if (!isOpen || mine !== def) return;
      await port.rendered(patch, PLAY.once);
    }
  }
  // 소리와 예약된 일(확인, 통과 연출, 이어 듣기)을 모두 멈춘다.
  function halt() {
    stamp++; prize = null; sound.over = null; film?.stop(true); clearTimeout(later); if (A) A.busy = false;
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
      if (focus && !root.inert && (at === document.body || !at?.isConnected || at.closest?.('#learn, #contents'))) title.focus({ preventScroll: true });
      past = performance.now(); cancelAnimationFrame(run); run = requestAnimationFrame(loop);
    },
    close() {
      if (!isOpen) return;
      A.sounds[A.step] = { ...sound.patch };
      isOpen = false; halt();                           // 먼저 닫아 두어야 멈추는 동안 앞 단계의 장면을 다시 그리지 않는다
      if (root.contains(document.activeElement)) document.activeElement.blur();   // 다음 단계가 제 제목으로 옮길 수 있게
      root.hidden = true; cancelAnimationFrame(run);
    },
    sync, halt, leap,
    release() { if (sound.hands.size) sound.release(); },
    telemetry(data) { sound.tele = data; sound.teleAt = performance.now(); },
    // 학생이 바뀌었을 때: 앞 학생이 한 일을 지운다.
    clear() { halt(); memories.clear(); if (isOpen) { mount(STEP.id); show(0, true); } },
    // 교사 시범: 지금 장면의 목표 소리를 손잡이에 그대로 맞추고 들려준다.
    goal: () => scene?.goal ? scene.check : null,
    demo() { if (!scene?.goal) return; tapped(); settle(); scene.grab?.(); load(scene.goal.patch); scene.demo?.(); A.fresh = true; listen(); sync(); }
  };
}
