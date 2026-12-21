// 소리 실험실 화면 뼈대: 신호 길(진도 겸 지도) · 단계 머리 · 무대(장면이 들어오는 자리) · 행동 띠 · 접는 전체 조작판 · 알림.
// 상태는 controller.js의 api.view()에서 읽고, 누르면 api로 알린다. 단계마다의 화면은 장면(stage/scenes/*)이 그리고,
// 문항 · 확인 · 힌트는 안내 부품(stage/guide.js)이 만든다. 그림은 그리지 않는다(아이콘은 kit의 Lucide SVG).

import * as C from './curriculum.js';
import { formatValue } from '../audio/parameters.js';
import { h, btn, icon, playButton } from './stage/kit.js';
import { sceneFor, generic } from './stage/scenes/index.js';

const FOLD_KEY = 'synth-learn-board';
const CORE = ['a01', 'a02', 'a03', 'a04', 'a05', 'a06', 'a07'];
const RECIPES = ['r1', 'r2', 'r3', 'r4'];
const PANEL_CELL = Object.fromEntries(C.MAP_CELLS.flatMap(cell => cell.panels.map(panel => [panel, cell.id])));
const pad2 = n => String(n).padStart(2, '0');
const stepNo = s => (s.kind === 'core' ? pad2(s.no) : 'R' + s.no);

function readStore(key) { try { return localStorage.getItem(key); } catch { return null; } }
function writeStore(key, value) { try { localStorage.setItem(key, value); } catch { /* 기억만 못 할 뿐 */ } }

// 재생 단추의 진행선 길이(초). controller가 실제로 울리는 길이와 같은 규칙.
function playSeconds(s, kind) {
  if (!s) return C.PLAY.once;
  if (kind === 'once') return s.eval?.hold ?? C.PLAY.once;
  if (kind === 'hold') return s.holdMax ?? C.PLAY.holdMax;
  if (kind === 'A' || kind === 'B') return s.ab?.hold ?? s.eval?.hold ?? 2;
  if (s.hidden?.labels.includes(kind)) return s.hidden.seconds ?? 2;
  if (s.compare?.items.some(item => item.key === kind)) return s.compare.hold ?? 2;
  const card = s.map?.cards.find(item => item.id === kind);
  if (card) return card.replay.hold ?? 2;
  return 2;
}

export function createLearnUI({ root, board, api, teacher, analyser, lfoValue }) {
  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => reducedQuery.matches;
  let scene = null, action = null, actionKey = '', transport = null;
  let toastTimer = 0, enterTimer = 0, refusedAt = 0, teacherLoaded = false, stepId = null, pendingKey = null;

  // 장면이 던진 오류가 컨트롤러 흐름(재생 · 판정 · 저장)을 끊지 않게 한다.
  function tell(name, ...args) {
    const fn = scene?.[name];
    if (typeof fn !== 'function') return undefined;
    try { return fn.apply(scene, args); } catch (error) { console.error('[learn] 장면 ' + name + '() 오류', error); return undefined; }
  }

  // ------------------------------------------------------------ 뼈대(한 번만)
  root.replaceChildren();
  root.className = 'learn';

  // 신호 길: 일곱 마디 + (열렸을 때) 더 해 보기 묶음
  const nodes = new Map();
  function makeNode(id, last) {
    const s = C.getStep(id);
    const cell = s.kind === 'core' && s.cell ? C.MAP_CELLS.find(item => item.id === s.cell) : null;
    const li = h('li', { class: 'lr-node', 'data-step': id, 'data-cell': cell?.id });
    const node = { id, s, cell, li, hit: null, open: null, done: null, last };
    nodes.set(id, node);
    return li;
  }
  function nodeHit(node, open) {
    const { s, cell } = node;
    const kids = [
      h('span', { class: 'lr-node-mark', text: cell ? String(cell.id) : stepNo(s) }),
      h('span', { class: 'lr-node-text' },
        h('b', { class: 'lr-node-name', text: cell ? cell.name : s.shortTitle }),
        cell ? h('small', { class: 'lr-node-sub', text: cell.sub }) : null),
      h('span', { class: 'lr-node-done', hidden: true }, icon('check', { size: 16 })),
      h('span', { class: 'lr-node-lock', hidden: true }, icon('lock', { size: 14 })),
      h('span', { class: 'sr-only lr-node-state' })
    ];
    if (open) return h('a', { class: 'lr-node-hit', href: '#/ko/learn/' + node.id }, kids);
    const why = () => notice(RECIPES.includes(node.id) ? '목표 소리 단계를 끝내면 열려요' : '앞 단계를 끝내면 열려요');
    return h('span', {
      class: 'lr-node-hit', role: 'link', tabindex: '0', 'aria-disabled': 'true', onclick: why,
      onkeydown: event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); why(); } }
    }, kids);
  }
  const chain = h('ol', { class: 'lr-chain' }, CORE.map((id, i) => makeNode(id, i === CORE.length - 1)));
  const moreList = h('ol', { class: 'lr-chain lr-chain-more', 'aria-labelledby': 'lr-more-name' }, RECIPES.map((id, i) => makeNode(id, i === RECIPES.length - 1)));
  const more = h('div', { class: 'lr-more', hidden: true }, h('p', { class: 'lr-more-name', id: 'lr-more-name', text: '더 해 보기' }), moreList);
  for (const node of nodes.values()) if (!node.last) node.li.append(h('span', { class: 'lr-link', 'aria-hidden': 'true' }));
  const track = h('nav', { class: 'lr-track', 'aria-label': '소리 실험실 단계' }, chain, more);
  const slot = h('div', { class: 'learn-teacher-slot' });
  const rail = h('div', { class: 'lr-rail' }, track, slot);

  // 단계 머리
  const title = h('h2', { class: 'lr-title', id: 'learn-title', tabindex: '-1' });
  const goal = h('p', { class: 'lr-goal' });
  const meter = h('p', { class: 'lr-meter' });
  const storeNote = h('p', { class: 'lr-store', hidden: true, text: '이 기기에는 진도가 저장되지 않아요. 창을 닫으면 처음부터 해요.' });
  const head = h('header', { class: 'lr-head' }, title, meter, goal, storeNote);

  // 무대
  const stage = h('div', { class: 'lr-stage' });

  // 행동 띠: 이전 · 지금 할 일 · 다음. 좁은 화면에서는 듣기 단추와 확인하기가 함께 들어온다.
  const play = kind => api.play(kind);
  const bPrev = btn({ class: 'k-btn lr-step-nav lr-prev', onclick: () => api.go('prev') }, icon('chevron-left'), h('span', { text: '이전' }));
  const primaryLabel = h('span');
  const bPrimary = btn({ class: 'k-btn lr-primary', 'data-variant': 'main', onclick: () => action?.run() }, primaryLabel);
  const nextLabel = h('span', { text: '다음' });
  const bNext = btn({ class: 'k-btn lr-step-nav lr-next', onclick: () => tryNext() }, nextLabel, icon('chevron-right'));
  const qOnce = playButton({ kind: 'once', label: '한 번 듣기', iconOnly: true, onPlay: play });
  const qHold = playButton({ kind: 'hold', label: '계속', icon: 'repeat', onPlay: play });
  const qA = playButton({ kind: 'A', label: 'A', onPlay: play });
  const qB = playButton({ kind: 'B', label: 'B', onPlay: play });
  qA.setAttribute('aria-label', 'A 듣기');
  qB.setAttribute('aria-label', 'B 듣기');
  const qCheck = btn({ class: 'k-btn lr-quick-check', hidden: true, onclick: () => api.check() }, '확인하기');
  const quick = h('div', { class: 'lr-quick', role: 'group', 'aria-label': '빠른 듣기' }, qOnce, qHold, qA, qB, qCheck);
  const band = h('div', { class: 'lr-band', role: 'group', 'aria-label': '아직 확인하지 않음', hidden: true },
    h('p', { text: '아직 이 단계의 확인을 마치지 않았어요.' }),
    btn({ class: 'k-btn', onclick: () => { band.hidden = true; action?.run(); } }, '확인하러 가기'),
    btn({ class: 'k-btn lr-quiet', onclick: () => { band.hidden = true; api.skip(); } }, '넘어가기'));
  const actionBar = h('div', { class: 'lr-action' }, band, h('div', { class: 'lr-action-row' }, bPrev, quick, bPrimary, bNext));

  const lockNote = h('p', { id: 'learn-lock-note', class: 'sr-only', text: '이 손잡이는 이 단계에서 잠겨 있어요. 강조된 손잡이를 써 보세요.' });
  root.append(rail, head, stage, actionBar, lockNote);

  const toast = h('p', { class: 'lr-toast', role: 'status', 'aria-live': 'polite', hidden: true });
  root.after(toast);

  // 행동 띠 높이를 알려 준다(좁은 화면에서 띠가 본문을 가리지 않게 main에 여백을 주고, 알림을 띠 위에 띄운다).
  const barWatch = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
    const height = entries[0]?.borderBoxSize?.[0]?.blockSize ?? actionBar.offsetHeight;
    document.body.style.setProperty('--lr-action-h', Math.round(height) + 'px');
  }) : null;
  barWatch?.observe(actionBar);

  // ------------------------------------------------------------ 전체 조작판 접기
  let fold = board.closest('.lr-boardfold');
  if (!fold) {   // index.html에 뼈대가 없을 때(옛 문서)에도 동작하게
    fold = h('div', { class: 'lr-boardfold' }, h('div', { class: 'lr-boardfold-head', hidden: true },
      btn({ class: 'lr-boardfold-toggle', 'aria-controls': 'board' },
        h('span', { class: 'lr-boardfold-name', text: '전체 조작판' }),
        h('span', { class: 'lr-boardfold-note', text: '이 단계에서 쓰는 손잡이는 위에 있어요' }))));
    board.before(fold);
    fold.append(board);
  }
  const foldHead = fold.querySelector('.lr-boardfold-head');
  const foldBtn = fold.querySelector('.lr-boardfold-toggle');
  const foldWord = h('span', { class: 'lr-boardfold-word' });
  foldBtn.append(h('span', { class: 'lr-boardfold-state' }, foldWord, icon('chevron-down', { size: 18 })));
  foldBtn.addEventListener('click', () => setFold(fold.dataset.open !== 'true'));
  function setFold(open, remember = true) {
    fold.dataset.open = String(open);
    foldBtn.setAttribute('aria-expanded', String(open));
    foldWord.textContent = open ? '접기' : '펼치기';
    if (remember) writeStore(FOLD_KEY, open ? 'open' : 'closed');
  }
  setFold(true, false);

  // ------------------------------------------------------------ 보드 3상태
  const sliderIds = panel => [...panel.querySelectorAll('.slider[data-param]')].map(el => el.dataset.param)
    .concat(panel.querySelector('.wave-choices') ? ['lfo_shape'] : []);
  function applyBoard() {
    const { rules } = api.view();
    for (const slider of board.querySelectorAll('.slider[data-param]')) {
      const rule = rules[slider.dataset.param] ?? 'available';
      slider.dataset.learn = rule;
      const hit = slider.querySelector('.slider-hit');
      if (rule === 'locked') { hit.setAttribute('aria-disabled', 'true'); hit.setAttribute('aria-describedby', 'learn-lock-note'); }
      else { hit.removeAttribute('aria-disabled'); hit.removeAttribute('aria-describedby'); }
    }
    const waves = board.querySelector('#panel-lfo .wave-choices');
    if (waves) {
      const rule = rules.lfo_shape ?? 'available';
      waves.dataset.learn = rule;
      for (const button of waves.querySelectorAll('button')) {
        if (rule === 'locked') { button.setAttribute('aria-disabled', 'true'); button.setAttribute('aria-describedby', 'learn-lock-note'); }
        else { button.removeAttribute('aria-disabled'); button.removeAttribute('aria-describedby'); }
      }
    }
    for (const panel of board.querySelectorAll('.panel')) {
      const ids = sliderIds(panel);
      if (!ids.length) { delete panel.dataset.learnPanel; delete panel.dataset.learnCell; continue; }
      const state = ids.some(id => rules[id] === 'spotlight') ? 'spotlight'
        : ids.every(id => rules[id] === 'locked') ? 'locked' : 'available';
      panel.dataset.learnPanel = state;
      const cell = PANEL_CELL[panel.id.slice(6)];
      if (state === 'spotlight' && cell) panel.dataset.learnCell = cell;
      else delete panel.dataset.learnCell;
    }
  }
  function clearBoard() {
    for (const el of board.querySelectorAll('[data-learn],[data-learn-panel],[data-learn-cell],.learn-pulse,.learn-refused')) {
      delete el.dataset.learn; delete el.dataset.learnPanel; delete el.dataset.learnCell;
      el.classList.remove('learn-pulse', 'learn-refused');
    }
    for (const el of board.querySelectorAll('[aria-describedby="learn-lock-note"]')) {
      el.removeAttribute('aria-describedby');
      el.removeAttribute('aria-disabled');
    }
  }
  function fieldOf(id) {
    return id === 'lfo_shape' ? board.querySelector('#panel-lfo .wave-choices') : board.querySelector('.slider[data-param="' + CSS.escape(id) + '"]');
  }
  // 전체 조작판의 그 손잡이로(접혀 있으면 펼친다).
  function focusBoard(id) {
    const field = fieldOf(id);
    if (!field) return;
    if (fold.dataset.open !== 'true') setFold(true, false);
    field.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' });
    const target = id === 'lfo_shape' ? field.querySelector('[aria-pressed=true]') ?? field.querySelector('button') : field.querySelector('.slider-hit');
    target?.focus({ preventScroll: true });
    field.classList.remove('learn-pulse');
    void field.offsetWidth;
    field.classList.add('learn-pulse');
    setTimeout(() => field.classList.remove('learn-pulse'), 1700);
  }
  // 갑판의 그 손잡이로. 장면이 못 찾으면(false) 전체 조작판에서 찾는다.
  function focusParam(id) {
    if (typeof scene?.focusParam === 'function' && tell('focusParam', id) !== false) return;
    focusBoard(id);
  }

  // 손잡이가 지도의 어느 칸 것인지(1~4, 없으면 null). 전체 조작판의 패널 배치에서 읽는다.
  const cellCache = new Map();
  function cellOf(id) {
    if (!cellCache.has(id)) {
      const panel = fieldOf(id)?.closest('.panel');
      cellCache.set(id, panel ? PANEL_CELL[panel.id.slice(6)] ?? null : null);
    }
    return cellCache.get(id);
  }
  const lfoShapes = () => [...board.querySelectorAll('#panel-lfo .wave-choices button')]
    .map((button, value) => ({ value, label: button.getAttribute('aria-label') ?? String(value) }));
  const valueText = (id, value) => id === 'lfo_shape'
    ? lfoShapes()[Math.round(value)]?.label ?? String(Math.round(value)) : formatValue(id, value);

  // ------------------------------------------------------------ 재생 묶음(장면에 건네는 것)
  const abText = s => s.ab.match === false ? 'A·B는 시간 모양을 그대로 비교해요(크기를 맞추지 않아요).' : 'A·B는 크기를 맞춰 들려줘요. 크기 말고 색깔·모양 차이를 들어 보세요.';
  const holdLabel = s => '계속 울리기' + (s.holdMax && s.holdMax !== C.PLAY.holdMax ? ' (' + s.holdMax + '초)' : '');
  function makeTransport(s) {
    const ab = s.ab;
    const once = playButton({ kind: 'once', label: '한 번 듣기', onPlay: play });
    const hold = playButton({ kind: 'hold', label: holdLabel(s), icon: 'repeat', onPlay: play });
    const note = ab ? h('p', { class: 'lr-abnote', text: abText(s) }) : null;
    const el = h('div', { class: 'lr-transport', role: 'group', 'aria-label': '듣기' },
      h('div', { class: 'lr-transport-row' }, once, hold,
        s.id === 'a07' ? null : btn({ class: 'k-btn lr-quiet lr-reset', onclick: () => api.reset() }, icon('rotate-ccw', { size: 18 }), h('span', { text: '처음 소리로' }))),
      ab ? h('div', { class: 'lr-transport-row lr-transport-ab' },
        playButton({ kind: 'A', label: s.id === 'a06' ? 'A 목표 소리' : ab.a.label, onPlay: play }),
        playButton({ kind: 'B', label: s.id === 'a06' ? 'B 내 소리' : ab.b.label, onPlay: play })) : null,
      note);
    return { el, hold, note, idle: holdLabel(s) };
  }
  // 재생 단추의 아이콘 · 글자를 바꾼다(바뀔 때만).
  function look(el, name, label) {
    const key = name + '|' + label;
    if (el.dataset.look === key) return;
    el.dataset.look = key;
    el.querySelector('svg')?.replaceWith(icon(name));
    const text = el.querySelector('.k-play-label');
    if (text) text.textContent = label;
  }

  function makeCtx(s) {
    let made = null;
    return {
      step: s, api, teacher, analyser, lfoValue, reduced, notice,
      transport() { made ??= makeTransport(s); transport = made; return made.el; },
      focusParam, focusBoard, cellOf, lfoShapes, formatValue: valueText
    };
  }
  function mountScene(s) {
    tell('destroy');
    scene = null;
    transport = null;
    try { scene = sceneFor(s)(makeCtx(s)); } catch (error) {
      console.error('[learn] ' + s.id + ' 장면을 만들지 못해 기본 장면으로 바꿔요.', error);
      transport = null;
      scene = generic(makeCtx(s));
    }
    stage.replaceChildren(scene.el);
    root.dataset.layout = scene.el.dataset.layout || 'split';
  }

  // ------------------------------------------------------------ 신호 길 · 머리
  function renderRail(v) {
    const lit = v.step.id === 'a06' ? v.mission?.cells ?? [] : [];
    const showMore = RECIPES.some(id => v.canEnter(id)) || v.step.kind === 'recipe';
    more.hidden = !showMore;
    rail.dataset.more = String(showMore);
    for (const node of nodes.values()) {
      const { id, li, cell } = node;
      const open = v.canEnter(id);
      const done = v.save.done?.[id] === true;
      const current = v.step.id === id;
      if (node.open !== open) {
        const had = node.hit && document.activeElement === node.hit;
        const hit = nodeHit(node, open);
        if (node.hit) node.hit.replaceWith(hit); else li.prepend(hit);
        node.hit = hit; node.open = open;
        if (had) hit.focus({ preventScroll: true });
      }
      const now = Boolean(cell && lit.includes(cell.id));
      li.dataset.state = current ? 'current' : done ? 'done' : open ? 'open' : 'locked';
      li.dataset.done = String(done);
      li.dataset.lit = String(now);
      if (current) node.hit.setAttribute('aria-current', 'step'); else node.hit.removeAttribute('aria-current');
      node.hit.querySelector('.lr-node-done').hidden = !done;
      node.hit.querySelector('.lr-node-lock').hidden = open;
      node.hit.querySelector('.lr-node-state').textContent = [
        current ? '지금 단계' : now ? '지금 배우는 칸' : '', done ? (cell ? '끝낸 칸' : '끝낸 단계') : '', open ? '' : '잠김'
      ].filter(Boolean).join(', ');
      // 통과 순간: 신호 한 점이 다음 마디로 한 번 흐른다.
      if (done && node.done === false && !node.last) {
        delete li.dataset.flow;
        void li.offsetWidth;
        li.dataset.flow = '';
        setTimeout(() => { delete li.dataset.flow; }, 1200);
      }
      node.done = done;
    }
  }
  function showCurrentNode() {
    const hit = nodes.get(stepId)?.li;
    if (!hit || track.scrollWidth <= track.clientWidth) return;
    const left = hit.offsetLeft - (track.clientWidth - hit.offsetWidth) / 2;   // .lr-track이 기준(position: relative)
    track.scrollTo({ left: Math.max(0, left), behavior: reduced() ? 'auto' : 'smooth' });
  }
  function renderHead(v) {
    const s = v.step;
    const core = s.kind === 'core';
    title.textContent = s.title;
    goal.textContent = s.goal;
    const time = core ? Math.round(s.minutes) + '분' : (s.range ?? s.minutes + '분');
    meter.replaceChildren(h('b', { text: stepNo(s) }), h('span', { text: core ? '/07' : '/R4' }), h('i', { 'aria-hidden': 'true', text: '·' }), h('span', { text: time }));
    meter.setAttribute('aria-label', (core ? '7단계 중 ' + s.no + '단계' : '더 해 보기 ' + s.no + '번') + ', 약 ' + time);
    storeNote.hidden = !v.memoryOnly;
    renderRail(v);
  }

  // ------------------------------------------------------------ 지금 할 일
  function nextAction(v) {
    const s = v.step, save = v.save;
    const toFree = s.id === 'a07' || s.id === 'r4';
    const go = { label: toFree ? '자유 연주 공간으로 가기' : '다음 단계로', icon: 'arrow-right', after: true, run: () => toFree ? (location.hash = '#/ko/playground') : api.go('next') };
    const focus = key => () => {
      const el = stage.querySelector('[data-k^="' + key + '"]');
      el?.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' });
      el?.focus({ preventScroll: true });
    };
    const listenOnce = { label: '한 번 듣기', icon: 'play', play: 'once', run: () => api.play('once') };
    const listenOwn = { label: '내 소리 듣기', icon: 'play', play: 'once', run: () => api.play('once') };
    const doCheck = { label: '확인하기', check: true, run: () => api.check() };
    const ab = memo => !memo.heardA ? { label: 'A 들어 보기', play: 'A', run: () => api.play('A') }
      : !memo.heardB ? { label: 'B 들어 보기', play: 'B', run: () => api.play('B') } : null;
    switch (s.id) {
      case 'a01': return v.stepMemo.played ? go : listenOnce;
      case 'a02': {
        if (v.abx.done) return go;
        return v.stepMemo.heard?.x ? { label: 'X의 재료 고르기', run: focus('abx-choice') } : { label: '가린 소리 X 듣기', run: () => api.play('x') };
      }
      case 'a03': {
        const c = save.checks?.C02 ?? {};
        const first = ab(v.stepMemo);
        if (first) return first;
        if (!c.render) return v.listened ? doCheck : listenOwn;
        if (!c.ox) return { label: 'O / X 답하기', run: focus('ox-') };
        return go;
      }
      case 'a04': {
        const first = ab(v.stepMemo);
        if (first) return first;
        if (!save.checks?.C03?.ok) return v.listened ? doCheck : listenOwn;
        return go;
      }
      case 'a05':
        if (!save.checks?.C04?.ok) return v.listened ? doCheck : listenOwn;
        return go;
      case 'a06': {
        const mission = v.mission, record = save.missions?.[mission.id] ?? {};
        if (!record.auto?.pass) {
          const first = ab(v.memo);
          if (first) return first;
          if (!record.diag?.length) return { label: '다른 점 고르기', run: focus('diag-') };
          return v.listened ? doCheck : listenOwn;
        }
        if (mission.selfCheck && record.self == null) return { label: '내 귀로 점검하기', run: focus('self-') };
        const rest = Object.keys(C.MISSIONS).find(id => !save.missions?.[id]?.auto?.pass && !(id === 'M3' && v.m3Optional));
        if (rest) return { label: '다음 목표 소리', run: () => api.mission(rest) };
        return go;
      }
      case 'a07':
        if (!save.map?.ok) return { label: '지도 연결하기', run: focus('card-') };
        if (C.SUBMIT_ENABLED && !save.submitted && !['ok', 'teacher', 'offline'].includes(v.submit?.state)) return { label: '학습 기록 보내기', icon: 'send', run: () => api.submit() };
        return go;
      default:
        return v.stepMemo.played ? { ...go, label: s.id === 'r4' ? go.label : '다음 레시피' } : listenOnce;
    }
  }
  function tryNext() {
    const v = api.view();
    const s = v.step;
    if (!v.teacher && !v.finished && s.checks?.length) {
      band.hidden = false;
      band.querySelector('button').focus();
      return;
    }
    if (s.id === 'a07' || s.id === 'r4') { location.hash = '#/ko/playground'; return; }
    api.go('next');
  }

  function soft(v = api.view()) {
    if (!v.step) return;
    action = nextAction(v);
    const key = (action.icon ?? '') + '|' + action.label;
    if (key !== actionKey) {
      actionKey = key;
      primaryLabel.textContent = action.label;
      bPrimary.replaceChildren(...(action.icon && !action.after ? [icon(action.icon), primaryLabel] : action.icon ? [primaryLabel, icon(action.icon)] : [primaryLabel]));
    }
    bPrev.disabled = v.step.id === 'a01';
    nextLabel.textContent = v.step.id === 'a07' || v.step.id === 'r4' ? '자유 연주' : '다음';
    const blocked = String(Boolean(v.checkBlock) || v.busy === 'check');
    const check = stage.querySelector('[data-k="check"]');
    if (check) check.setAttribute('aria-disabled', blocked);
    // 지금 할 일이 곧 확인하기일 때는 같은 단추를 두 번 보이지 않는다.
    qCheck.hidden = !v.checkId || Boolean(action.check);
    qCheck.setAttribute('aria-disabled', blocked);
    qOnce.hidden = action.play === 'once';
    qA.hidden = qB.hidden = !v.step.ab;
    quick.hidden = [...quick.children].every(el => el.hidden);
    if (v.finished) band.hidden = true;
  }

  function playState(v = api.view()) {
    const p = v.playing;
    const live = p && p.phase !== 'tail' ? p.kind : null;
    for (const el of root.querySelectorAll('[data-play]')) {
      const on = live != null && el.dataset.play === live;
      el.setAttribute('aria-pressed', String(on));
      el.classList.toggle('is-playing', on);
      if (on) {
        el.style.setProperty('--play-ms', Math.round(playSeconds(v.step, live) * 1000) + 'ms');
        el.dataset.phase = p.phase;
      } else if (el.dataset.phase) delete el.dataset.phase;
    }
    const holding = live === 'hold';
    look(qHold, holding ? 'square' : 'repeat', holding ? '멈추기' : '계속');
    if (transport) {
      look(transport.hold, holding ? 'square' : 'repeat', holding ? '멈추기' : transport.idle);
      if (transport.note && v.step?.ab) transport.note.textContent = p?.capped ? '이 소리는 아주 작아서 크기를 끝까지 맞추지 못했어요.' : abText(v.step);
    }
    tell('playState', v);
    soft(v);
  }

  function notice(text) {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 4000);
  }

  // ------------------------------------------------------------ 목차·모드 전환
  function chrome(active, v) {
    root.hidden = !active;
    foldHead.hidden = !active;
    if (!active) toast.hidden = true;
    document.querySelectorAll('.mode-switch a').forEach(link => {
      const learn = link.getAttribute('href').startsWith('#/ko/learn');
      if (learn === active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    const heading = document.querySelector('.page-heading h1');
    if (heading) heading.textContent = active ? '소리 실험실' : '자유 연주 공간';
    document.title = (active ? '소리 실험실' : '자유 연주 공간') + ' · 신디사이저 교실';
    const free = document.querySelector('#contents a[data-mode-link="playground"]');
    if (free) { if (active) free.removeAttribute('aria-current'); else free.setAttribute('aria-current', 'page'); }
    for (const li of document.querySelectorAll('#contents [data-step]')) {
      const id = li.dataset.step, s = C.getStep(id);
      const done = v.save.done?.[id] === true;
      const open = v.canEnter(id);
      const current = active && v.step?.id === id;
      const label = [h('span', { class: 'toc-no', text: stepNo(s) }), h('span', { class: 'toc-name', text: s.shortTitle }),
        done ? h('span', { class: 'toc-mark' }, icon('check', { size: 16 }), h('span', { class: 'sr-only', text: ' 끝냄' })) : null];
      li.replaceChildren(open
        ? h('a', { href: '#/ko/learn/' + id, 'aria-current': current ? 'step' : null }, label)
        : h('span', { class: 'toc-locked' }, label, h('small', { text: RECIPES.includes(id) ? '목표 소리 단계를 끝내면 열려요' : '앞 단계를 끝내면 열려요' })));
    }
  }

  // ------------------------------------------------------------ 교사 도구(교사 모드에서만 불러옴)
  function loadTeacher() {
    if (!teacher || teacherLoaded) return;
    teacherLoaded = true;
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = 'learn/teacher.css'; document.head.append(link);
    import('./teacher.js').then(m => m.mountTeacherTools?.({
      root, api, board,
      fold: { isOpen: () => fold.dataset.open === 'true', set: open => setFold(Boolean(open), false) }
    })).catch(error => console.error('[learn] 교사 도구를 불러오지 못했어요.', error));
  }

  // ------------------------------------------------------------ 컨트롤러가 부르는 것
  return {
    enterStep(s) {
      const moved = stepId !== null && stepId !== s.id;
      const again = stepId === s.id;   // 같은 단계에서 목표 소리만 바꿈(A06)
      const active = document.activeElement;
      const hadFocus = root.contains(active) || active === document.body || !active;
      pendingKey = again && stage.contains(active) ? active.dataset.k ?? null : null;
      // 토큰(색 · 글꼴)은 body[data-mode="learn"] 아래에 있다. 그래프가 처음부터 맞는 색을 읽도록 먼저 켠다(main.js도 곧 같은 값을 쓴다).
      document.body.dataset.mode = 'learn';
      const v = api.view();
      stepId = s.id;
      root.hidden = false;
      foldHead.hidden = false;
      band.hidden = true;
      root.dataset.step = s.id;
      root.dataset.kind = s.kind;
      if (s.cell) root.dataset.cell = String(s.cell); else delete root.dataset.cell;
      loadTeacher();
      mountScene(s);
      qHold.hidden = !s.holdBar;
      if (!again) {
        const kept = readStore(FOLD_KEY);
        setFold(s.kind === 'recipe' || Boolean(s.show?.length) || kept === 'open' || document.body.dataset.blackboard === '1', false);
      }
      applyBoard();
      renderHead(v);
      clearTimeout(enterTimer);
      delete root.dataset.enter;
      if (moved) {
        root.dataset.enter = '';
        enterTimer = setTimeout(() => { delete root.dataset.enter; }, 700);
        const top = root.getBoundingClientRect().top;
        if (top < 0) root.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
        if (hadFocus) title.focus({ preventScroll: true });
      }
      if (!again) requestAnimationFrame(showCurrentNode);
    },
    leave() {
      stepId = null;
      pendingKey = null;
      tell('destroy');
      scene = null;
      transport = null;
      stage.replaceChildren();
      clearBoard();
      setFold(true, false);
      root.hidden = true;
      foldHead.hidden = true;
      toast.hidden = true;
    },
    render() {
      const v = api.view();
      if (!v.step) return;
      renderHead(v);
      tell('render', v);
      if (pendingKey) {
        stage.querySelector('[data-k="' + CSS.escape(pendingKey) + '"]')?.focus({ preventScroll: true });
        pendingKey = null;
      }
      playState(v);
      chrome(true, v);
    },
    soft() { soft(); },
    playState() { playState(); },
    values(id) { tell('values', id); },
    board() { applyBoard(); },
    refused(id) {
      const field = fieldOf(id);
      if (field && !reduced() && fold.dataset.open === 'true') {
        field.classList.remove('learn-refused');
        void field.offsetWidth;
        field.classList.add('learn-refused');
        setTimeout(() => field.classList.remove('learn-refused'), 600);
      }
      tell('refused', id);
      const now = performance.now();
      if (now - refusedAt > 1200) {
        refusedAt = now;
        notice((C.PARAM_LABELS[id] ?? '이 손잡이') + '는 이 단계에서 잠겨 있어요. 테두리로 강조된 손잡이를 써 보세요.');
      }
    },
    notice,
    telemetry(data) { tell('telemetry', data); },
    reference(entry, hold) { tell('reference', entry, hold); },
    outline(outline, hold, metrics) { tell('outline', outline, hold, metrics); },
    targets(list) { tell('targets', list); },
    targetTrace(render) { tell('targetTrace', render); },
    wantsOutline() { return Boolean(tell('wantsOutline')); },
    focusResult() { tell('focusResult'); },
    chrome
  };
}
