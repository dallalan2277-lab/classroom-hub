// 소리 실험실 도크 화면(머리 · 듣고 보기 · 할 일 · 발)과 보드 3상태 표시.
// 상태는 controller.js의 api.view()에서 읽고, 누르면 api로 알린다. 그림은 그리지 않는다
// (캔버스는 소리의 실제 모양을 보여 주는 기능 그래프만, visualizers.js).

import * as C from './curriculum.js';
import { createScope, createEnvelopeBar, createPitchLine } from './visualizers.js';
import { normalize, denormalize, formatValue, parameters } from '../audio/parameters.js';

const DOCK_KEY = 'synth-plus-learn-dock';
const CORE = ['a01', 'a02', 'a03', 'a04', 'a05', 'a06', 'a07'];
const RECIPES = ['r1', 'r2', 'r3', 'r4'];
const PANEL_CELL = Object.fromEntries(C.MAP_CELLS.flatMap(cell => cell.panels.map(panel => [panel, cell.id])));
const VIZ_NAME = { scope: '파형', env: '시간 막대 · 크기 모양', pitch: '음높이 움직임' };
const LABEL = { pulse: '사각파', saw: '톱니파', noise: '잡음' };
const mobile = matchMedia('(max-width:639px)');

function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value == null || value === false) continue;
    if (key === 'class') el.className = value;
    else if (key === 'text') el.textContent = value;
    else if (key === 'k') el.dataset.k = value;
    else if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : String(kid));
  return el;
}
const btn = (props, ...kids) => h('button', { type: 'button', ...props }, ...kids);
const pad2 = n => String(n).padStart(2, '0');
const paragraphs = text => String(text).split('\n').map(line => h('p', { text: line }));

function readStore(key) { try { return localStorage.getItem(key); } catch { return null; } }
function writeStore(key, value) { try { localStorage.setItem(key, value); } catch { /* 기억만 못 할 뿐 */ } }

export function createLearnUI({ root, board, api, teacher, analyser, lfoValue }) {
  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
  let viz = { scope: null, env: null, pitch: null, scopeHasAnalyser: false };
  let vizStop = 0, vizRunning = false, keepViz = false, lastNote = null;
  let action = null, toastTimer = 0, refusedAt = 0, teacherLoaded = false, stepId = null;

  // ------------------------------------------------------------ 뼈대(한 번만)
  root.replaceChildren();
  const countNo = h('span', { class: 'ld-no' });
  const countOf = h('span', { class: 'ld-of' });
  const kicker = h('p', { class: 'ld-kicker' });
  const title = h('h2', { class: 'ld-title', id: 'learn-title', tabindex: '-1' });
  const goal = h('p', { class: 'ld-goal' });
  const storeNote = h('p', { class: 'ld-store', hidden: true, text: '이 기기에는 진도가 저장되지 않아요. 창을 닫으면 처음부터 해요.' });
  const mapList = h('ol', { class: 'ld-map', 'aria-label': '소리 만들기 지도' },
    C.MAP_CELLS.map(cell => h('li', { 'data-cell': cell.id, style: '--cell:var(' + cell.colorVar + ')' },
      h('span', { class: 'ld-map-no', text: cell.id }),
      h('span', { class: 'ld-map-name' }, h('b', { text: cell.name }), h('small', { text: cell.sub })),
      h('span', { class: 'ld-map-mark', 'aria-hidden': 'true' }),
      h('span', { class: 'sr-only ld-map-state' }))));
  const collapse = btn({ class: 'ld-collapse', 'aria-controls': 'learn-body', 'aria-expanded': 'true', onclick: () => setCollapsed(root.dataset.collapsed !== 'true') }, '접기');
  const slot = h('div', { class: 'learn-teacher-slot' });
  const head = h('div', { class: 'ld-head' },
    h('p', { class: 'ld-count', 'aria-label': '' }, countNo, countOf),
    h('div', { class: 'ld-titles' }, kicker, title, goal, storeNote),
    mapList,
    h('div', { class: 'ld-tools' }, collapse, slot));

  const vizArea = h('div', { class: 'ld-viz' });
  const vizBox = h('details', { class: 'ld-vizbox', open: true }, h('summary', { text: '그래프 보기' }), vizArea);
  const bOnce = btn({ class: 'ld-btn ld-play', 'data-play': 'once', onclick: () => api.play('once') }, '▶ 한 번 듣기');
  const bHold = btn({ class: 'ld-btn', 'data-play': 'hold', 'aria-pressed': 'false', onclick: () => api.play('hold') }, '계속 울리기');
  const bA = btn({ class: 'ld-btn ld-ab', 'data-play': 'A', 'aria-pressed': 'false', onclick: () => api.play('A') }, 'A');
  const bB = btn({ class: 'ld-btn ld-ab', 'data-play': 'B', 'aria-pressed': 'false', onclick: () => api.play('B') }, 'B');
  const abNote = h('p', { class: 'ld-abnote' });
  const bReset = btn({ class: 'ld-btn ld-quiet', onclick: () => api.reset() }, '처음 소리로');
  const listen = h('div', { class: 'ld-listen' },
    h('p', { class: 'ld-col-title', text: '듣고 보기' }),
    vizBox,
    h('div', { class: 'ld-row' }, bOnce, bHold),
    h('div', { class: 'ld-row ld-abrow' }, bA, bB),
    abNote,
    h('div', { class: 'ld-row' }, bReset));
  const todo = h('div', { class: 'ld-do' });
  const body = h('div', { class: 'ld-body', id: 'learn-body' }, listen, todo);

  const bPrev = btn({ class: 'ld-btn ld-quiet', onclick: () => api.go('prev') }, '← 이전');
  const bPrimary = btn({ class: 'ld-btn ld-primary', onclick: () => action?.run() }, '지금 할 일');
  const bNext = btn({ class: 'ld-btn ld-quiet', onclick: () => tryNext() }, '다음 →');
  const band = h('div', { class: 'ld-band', role: 'group', 'aria-label': '아직 확인하지 않음', hidden: true },
    h('p', { text: '아직 이 단계의 확인을 마치지 않았어요.' }),
    btn({ class: 'ld-btn', onclick: () => { band.hidden = true; action?.run(); } }, '확인하러 가기'),
    btn({ class: 'ld-btn ld-quiet', onclick: () => { band.hidden = true; api.skip(); } }, '넘어가기'));
  const foot = h('div', { class: 'ld-foot' }, h('div', { class: 'ld-foot-row' }, bPrev, bPrimary, bNext), band);
  const lockNote = h('p', { id: 'learn-lock-note', class: 'sr-only', text: '이 손잡이는 이 단계에서 잠겨 있어요. 강조된 손잡이를 써 보세요.' });
  root.append(head, body, foot, lockNote);

  // 태블릿에서는 위에 붙는 막대, 휴대폰에서는 아래 고정 막대. 보드를 따라 내려가도 보이도록 main 바로 아래에 둔다.
  const qOnce = btn({ class: 'ld-btn ld-play', 'data-play': 'once', 'aria-label': '한 번 듣기', onclick: () => api.play('once') }, '▶');
  const qHold = btn({ class: 'ld-btn', 'data-play': 'hold', 'aria-pressed': 'false', onclick: () => api.play('hold') }, '계속');
  const qA = btn({ class: 'ld-btn ld-ab', 'data-play': 'A', 'aria-pressed': 'false', 'aria-label': 'A 듣기', onclick: () => api.play('A') }, 'A');
  const qB = btn({ class: 'ld-btn ld-ab', 'data-play': 'B', 'aria-pressed': 'false', 'aria-label': 'B 듣기', onclick: () => api.play('B') }, 'B');
  const qCheck = btn({ class: 'ld-btn ld-primary', onclick: () => api.check() }, '확인하기');
  const qStep = h('span', { class: 'ld-bar-step', 'aria-hidden': 'true' });
  const bar = h('div', { class: 'ld-bar', role: 'toolbar', 'aria-label': '소리 실험실 빠른 단추', hidden: true }, qStep, qOnce, qHold, qA, qB, qCheck);
  const toast = h('p', { class: 'ld-toast', role: 'status', 'aria-live': 'polite', hidden: true });
  root.after(bar, toast);

  setCollapsed(readStore(DOCK_KEY) === 'collapsed', false);
  function setCollapsed(on, remember = true) {
    root.dataset.collapsed = String(on);
    collapse.textContent = on ? '펼치기' : '접기';
    collapse.setAttribute('aria-expanded', String(!on));
    if (remember) writeStore(DOCK_KEY, on ? 'collapsed' : 'open');
  }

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
    return id === 'lfo_shape' ? board.querySelector('#panel-lfo .wave-choices') : board.querySelector('.slider[data-param="' + id + '"]');
  }
  function focusParam(id) {
    const field = fieldOf(id);
    if (!field) return;
    field.scrollIntoView({ block: 'center', behavior: reducedQuery.matches ? 'auto' : 'smooth' });
    const target = id === 'lfo_shape' ? field.querySelector('[aria-pressed=true]') ?? field.querySelector('button') : field.querySelector('.slider-hit');
    target?.focus({ preventScroll: true });
    field.classList.remove('learn-pulse');
    void field.offsetWidth;
    field.classList.add('learn-pulse');
    setTimeout(() => field.classList.remove('learn-pulse'), 1700);
  }
  function nudge(id, dir) {
    const value = api.view().values[id];
    const p = parameters[id];
    if (!p) return;
    if (p.curve === 'steps') return api.setControl(id, Math.max(p.min, Math.min(p.max, Math.round(value) + dir)));
    if (p.unit === 'st') return api.setControl(id, Math.max(p.min, Math.min(p.max, Math.round((value + dir * 0.5) * 2) / 2)));
    if (p.unit === 'ct') return api.setControl(id, Math.max(p.min, Math.min(p.max, value + dir * 5)));
    const x = Math.min(1, Math.max(0, normalize(id, value) + dir * 0.02));
    api.setControl(id, denormalize(id, x));
  }

  // ------------------------------------------------------------ 시각화
  const reduced = () => reducedQuery.matches;
  function destroyViz() {
    clearTimeout(vizStop);
    viz.scope?.destroy(); viz.env?.destroy(); viz.pitch?.destroy();
    viz = { scope: null, env: null, pitch: null, scopeHasAnalyser: false };
    vizRunning = false;
    vizArea.replaceChildren();
  }
  function buildViz(list) {
    destroyViz();
    vizBox.hidden = !list.length;
    for (const kind of list) {
      const canvas = h('canvas', { class: 'ld-canvas ld-canvas-' + kind });
      vizArea.append(h('figure', { class: 'ld-figure' }, canvas, h('figcaption', { text: VIZ_NAME[kind] })));
      if (kind === 'scope') { viz.scope = createScope(canvas, { analyser: analyser(), reduced: reduced() }); viz.scopeHasAnalyser = Boolean(analyser()); viz.scopeCanvas = canvas; }
      if (kind === 'env') viz.env = createEnvelopeBar(canvas, { reduced: reduced() });
      if (kind === 'pitch') {
        viz.pitch = createPitchLine(canvas, { reduced: reduced(), lfoValue });
        viz.pitch.setRange(Math.abs(api.view().values.oscillator_pitch_offset_lfo_amount ?? 0));
      }
    }
  }
  function ensureScope() {
    if (!viz.scope || viz.scopeHasAnalyser || !analyser()) return;
    viz.scope.destroy();
    viz.scope = createScope(viz.scopeCanvas, { analyser: analyser(), reduced: reduced() });
    viz.scopeHasAnalyser = true;
  }
  function runViz() {
    ensureScope();
    if (!vizRunning) { viz.scope?.start(); viz.pitch?.start(); vizRunning = true; }
    clearTimeout(vizStop);
    vizStop = setTimeout(stopViz, 500);
  }
  function stopViz() {
    if (keepViz) { vizStop = setTimeout(stopViz, 500); return; }
    vizRunning = false;
    viz.scope?.stop(); viz.pitch?.stop();
  }

  // ------------------------------------------------------------ 머리
  function renderHead(v) {
    const s = v.step;
    const core = s.kind === 'core';
    countNo.textContent = core ? pad2(s.no) : 'R' + s.no;
    countOf.textContent = core ? ' / 07' : ' / R4';
    head.querySelector('.ld-count').setAttribute('aria-label', core ? '7단계 중 ' + s.no + '단계' : '더 해 보기 ' + s.no + '번');
    kicker.textContent = core ? '소리 실험실 · 약 ' + Math.round(s.minutes) + '분' : '더 해 보기 · ' + (s.range ?? s.minutes + '분');
    title.textContent = s.title;
    goal.textContent = s.goal;
    storeNote.hidden = !v.memoryOnly;
    const current = s.id === 'a06' ? v.mission.cells : s.cell ? [s.cell] : [];
    for (const li of mapList.children) {
      const cell = Number(li.dataset.cell);
      const done = v.cellDone(cell), now = current.includes(cell);
      li.dataset.state = now ? 'current' : done ? 'done' : 'todo';
      li.querySelector('.ld-map-mark').textContent = now ? '●' : done ? '✓' : '';
      li.querySelector('.ld-map-state').textContent = now ? '지금 배우는 칸' : done ? '끝낸 칸' : '';
    }
  }

  // ------------------------------------------------------------ 할 일(오른쪽)
  const traitList = traits => h('ul', { class: 'ld-traits' }, Object.entries(traits ?? {}).map(([name, ok]) =>
    h('li', { class: ok ? 'is-ok' : 'is-no' }, h('span', { 'aria-hidden': 'true', text: ok ? '✓' : '✗' }),
      h('span', { class: 'sr-only', text: ok ? '맞음: ' : '아직: ' }), C.TRAIT_LABELS[name] ?? name)));

  function chipRow(v, ids) {
    if (!ids?.length) return null;
    return h('div', { class: 'ld-chips' }, ids.map(id => {
      const rule = v.rules[id];
      const label = C.PARAM_LABELS[id] ?? id;
      return h('span', { class: 'ld-chipline', 'data-rule': rule },
        btn({ class: 'ld-chip', k: 'chip-' + id, onclick: () => focusParam(id), 'aria-label': label + ' 손잡이로 가기' },
          h('span', { text: label }), h('output', { 'data-chip-value': id, text: formatValue(id, v.values[id]) })),
        rule === 'spotlight' ? [
          btn({ class: 'ld-fine', k: 'minus-' + id, 'aria-label': label + ' 조금 내리기', onclick: () => nudge(id, -1) }, '−'),
          btn({ class: 'ld-fine', k: 'plus-' + id, 'aria-label': label + ' 조금 올리기', onclick: () => nudge(id, 1) }, '+')
        ] : null);
    }));
  }

  function choiceGroup(label, options, chosen, onPick, key) {
    return h('div', { class: 'ld-choices', role: 'group', 'aria-label': label },
      options.map(o => btn({
        class: 'ld-choice', k: key + '-' + o.value, 'aria-pressed': String(chosen === String(o.value) || chosen === o.value),
        onclick: () => onPick(o.value)
      }, o.label)));
  }

  function resultBox(result, extra) {
    const box = h('div', { class: 'ld-result', role: 'status', 'aria-live': 'polite' });
    if (!result) return box;
    const tone = result.pending || result.unavailable ? 'is-wait' : result.pass ? 'is-ok' : 'is-no';
    box.classList.add(tone);
    box.append(h('p', { class: 'ld-result-text', text: result.text }));
    for (const note of result.notes ?? []) box.append(h('p', { class: 'ld-result-note', text: note }));
    if (result.traits && !result.unavailable && Object.keys(result.traits).length) box.append(traitList(result.traits));
    if (extra) box.append(extra);
    return box;
  }

  function checkButton(v) {
    if (!v.checkId) return null;
    const busy = v.busy === 'check';
    return btn({
      class: 'ld-btn ld-check', k: 'check', 'aria-disabled': String(Boolean(v.checkBlock) || busy),
      onclick: () => api.check()
    }, busy ? '확인하는 중…' : '확인하기');
  }

  function hintBox(v) {
    const s = v.step;
    const list = v.mission ? v.mission.hints : s.hints;
    const used = v.memo?.hint ?? 0;
    return h('div', { class: 'ld-hints' },
      btn({ class: 'ld-btn ld-quiet', k: 'hint', disabled: used >= list.length, onclick: () => api.hint() },
        used >= list.length ? '힌트를 다 봤어요' : '힌트 ' + (used + 1) + '/' + list.length),
      used ? h('ol', { class: 'ld-hint-list' }, list.slice(0, used).map(text => h('li', { text }))) : null);
  }

  function widgetA02(v) {
    const s = v.step, mm = v.stepMemo;
    const words = mm.words ?? {};
    const hidden = h('section', { class: 'ld-widget', 'aria-labelledby': 'w-hidden' },
      h('h3', { id: 'w-hidden', text: '가린 소리 X · Y · Z' }),
      h('p', { class: 'ld-small', text: '세 소리를 듣고 어울리는 낱말을 골라 보세요(점수 없음).' }),
      s.hidden.labels.map(label => h('div', { class: 'ld-hidden-row' },
        btn({ class: 'ld-btn', k: 'hid-' + label, 'aria-pressed': String(v.playing?.kind === label), onclick: () => api.play(label) }, label + ' 듣기'),
        h('div', { class: 'ld-words', role: 'group', 'aria-label': label + ' 소리 낱말' }, s.hidden.words.map(word =>
          btn({ class: 'ld-word', k: 'word-' + label + word, 'aria-pressed': String((words[label] ?? []).includes(word)), onclick: () => api.answer('word', { label, word }) }, word))))));
    const swap = h('section', { class: 'ld-widget', 'aria-labelledby': 'w-mat' },
      h('h3', { id: 'w-mat', text: '재료 바꾸기' }),
      h('div', { class: 'ld-choices' }, s.materials.map(item =>
        btn({ class: 'ld-choice', k: 'mat-' + item.key, 'aria-pressed': String(mm.material === item.key), onclick: () => api.material(item.key) }, item.label))));
    const abx = v.abx;
    const quiz = h('section', { class: 'ld-widget ld-abx', 'aria-labelledby': 'w-abx' },
      h('h3', { id: 'w-abx', text: '재료 맞히기' }), h('p', { class: 'ld-small', text: s.abx.prompt }));
    if (abx.current) {
      const cur = abx.current;
      quiz.append(h('p', { class: 'ld-progress', text: '문항 ' + (cur.index + 1) + ' / 3' + (cur.tries ? ' · 두 번째 기회' : '') }),
        h('div', { class: 'ld-row' },
          btn({ class: 'ld-btn ld-x', k: 'abx-x', 'aria-pressed': String(v.playing?.kind === 'x'), onclick: () => api.play('x') }, '가린 소리 X 듣기'),
          s.abx.refs.map(ref => btn({ class: 'ld-btn ld-quiet', k: 'abx-' + ref, 'aria-pressed': String(v.playing?.kind === ref), onclick: () => api.play(ref) }, '기준 ' + LABEL[ref]))),
        h('p', { class: 'ld-small', text: 'X는 어떤 재료일까요?' }),
        h('div', { class: 'ld-choices', role: 'group', 'aria-label': 'X의 재료' }, s.abx.choices.map(choice =>
          btn({ class: 'ld-choice', k: 'abx-choice-' + choice, onclick: () => api.answer('C01', choice) }, LABEL[choice]))));
    } else {
      const ok = abx.items.filter(item => item.ok).length;
      quiz.append(h('p', { class: 'ld-done', text: '세 문항을 모두 마쳤어요. 맞힌 문항 ' + ok + ' / 3' }));
    }
    if (mm.msg) quiz.append(resultBox({ pass: mm.msg.ok, text: mm.msg.text }));
    return [hidden, swap, quiz];
  }

  function predictBox(v, predict, key, after) {
    const chosen = v.stepMemo.predict ?? v.save.predict?.[key === 'A03' ? 'A03' : 'A04'] ?? null;
    const box = h('section', { class: 'ld-widget', 'aria-labelledby': 'w-pred-' + key },
      h('h3', { id: 'w-pred-' + key, text: '먼저 예측해 보기' }), h('p', { text: predict.question }),
      choiceGroup(predict.question, predict.options, chosen, value => api.answer(key === 'A03' ? 'A03' : 'MC01', value), 'pred'));
    if (chosen != null) box.append(h('p', { class: 'ld-small ld-after', text: after ?? '예측을 골랐어요. 이제 직접 들으며 확인해 보세요.' }));
    return box;
  }

  function widgetA03(v) {
    const s = v.step;
    const c02 = v.save.checks?.C02 ?? {};
    const ox = v.stepMemo.ox ?? c02.ox ?? null;
    const heard = v.stepMemo.heard ?? {};
    const compare = h('section', { class: 'ld-widget', 'aria-labelledby': 'w-cmp' },
      h('h3', { id: 'w-cmp', text: '작아짐일까, 어두워짐일까?' }), h('p', { class: 'ld-small', text: s.compare.prompt }),
      h('div', { class: 'ld-row' }, s.compare.items.map(item =>
        btn({ class: 'ld-btn', k: 'cmp-' + item.key, 'aria-pressed': String(v.playing?.kind === item.key), onclick: () => api.play(item.key) },
          item.label, heard[item.key] ? h('span', { class: 'ld-tick', text: ' ✓' }) : null))));
    const oxBox = h('section', { class: 'ld-widget', 'aria-labelledby': 'w-ox' },
      h('h3', { id: 'w-ox', text: 'O / X' }), h('p', { text: s.ox.statement }),
      choiceGroup('O 또는 X', [{ value: 'O', label: 'O 같다' }, { value: 'X', label: 'X 다르다' }], ox, value => api.answer('C02', value), 'ox'));
    if (ox) oxBox.append(resultBox({ pass: ox === s.ox.answer, text: ox === s.ox.answer ? s.ox.right : s.ox.wrong }));
    const predicted = v.stepMemo.predict ?? v.save.predict?.A03;
    const after = predicted == null ? null : String(predicted) === String(s.predict.answer)
      ? '맞아요. 깎기 칸이에요. 아래 손잡이로 직접 깎아 보세요.' : '정답은 깎기 칸이에요. 아래 손잡이로 직접 깎아 보며 확인해 보세요.';
    return [predictBox(v, s.predict, 'A03', after), compare, oxBox];
  }

  function widgetA06(v) {
    const mission = v.mission;
    const missions = v.save.missions ?? {};
    const tabs = h('div', { class: 'ld-tabs', role: 'tablist', 'aria-label': '목표 소리' }, Object.values(C.MISSIONS).map(item => {
      const passed = missions[item.id]?.auto?.pass === true;
      const star = missions[item.id]?.auto?.star === true;
      return btn({
        class: 'ld-tab', role: 'tab', k: 'tab-' + item.id, 'aria-selected': String(item.id === mission.id),
        tabindex: item.id === mission.id ? '0' : '-1', onclick: () => api.mission(item.id),
        onkeydown: event => {
          const ids = Object.keys(C.MISSIONS), at = ids.indexOf(item.id);
          const next = event.key === 'ArrowRight' ? ids[(at + 1) % 3] : event.key === 'ArrowLeft' ? ids[(at + 2) % 3] : null;
          if (next) { event.preventDefault(); api.mission(next); requestAnimationFrame(() => todo.querySelector('[data-k="tab-' + next + '"]')?.focus()); }
        }
      }, (passed ? item.revealTitle : item.neutralTitle), passed ? h('span', { class: 'ld-tick', text: ' ✓' }) : null, star ? ' ★' : null);
    }));
    const record = missions[mission.id] ?? {};
    const passed = record.auto?.pass === true;
    const mm = v.memo;
    const panel = h('section', { class: 'ld-widget ld-mission', role: 'tabpanel', 'aria-label': passed ? mission.revealTitle : mission.neutralTitle },
      h('p', { text: mission.lead }),
      mission.optionalOnDelay && v.m3Optional ? h('p', { class: 'ld-small ld-delay', text: mission.delayNote }) : null,
      h('p', { class: 'ld-heard' },
        h('span', { class: mm.heardA ? 'is-ok' : '' , text: (mm.heardA ? '✓' : '○') + ' A 목표 소리' }),
        h('span', { class: mm.heardB ? 'is-ok' : '', text: (mm.heardB ? '✓' : '○') + ' B 내 소리' })),
      h('h3', { text: '무엇이 다르게 들리나요? (점수 없음)' }),
      h('div', { class: 'ld-words', role: 'group', 'aria-label': '다르게 들린 특성' }, mission.diag.map(key =>
        btn({ class: 'ld-word', k: 'diag-' + key, 'aria-pressed': String((record.diag ?? []).includes(key)), onclick: () => api.answer('diag', key) }, C.DIAG_OPTIONS[key]))));
    if (passed) {
      panel.append(h('p', { class: 'ld-reveal', text: mission.revealLine }));
      if (mission.selfCheck) {
        panel.append(h('h3', { text: '내 귀로 점검하기' }),
          choiceGroup('얼마나 비슷한가요', C.SELF_CHECK, record.self ?? null, value => api.self(mission.id, value), 'self'));
      }
      panel.append(h('p', { class: 'ld-small', text: mission.otherWays }));
    }
    return [tabs, panel];
  }

  function widgetA07(v) {
    const s = v.step, mm = v.stepMemo, placed = v.placed;
    const map = h('section', { class: 'ld-widget ld-mapgame', 'aria-labelledby': 'w-map' },
      h('h3', { id: 'w-map', text: '소리 만들기 지도 완성' }), h('p', { class: 'ld-small', text: s.map.prompt }),
      h('div', { class: 'ld-cards-pick', role: 'group', 'aria-label': '특성 카드' }, s.map.cards.map(card => {
        const done = placed.has(card.id);
        const cell = C.MAP_CELLS.find(item => item.id === card.cell);
        return h('div', { class: 'ld-pick' + (done ? ' is-done' : '') },
          btn({ class: 'ld-choice', k: 'card-' + card.id, disabled: done, 'aria-pressed': String(mm.selected === card.id), onclick: () => api.answer('map-card', card.id) },
            card.text, done ? h('span', { class: 'ld-tick', text: ' ✓ ' + cell.name }) : null),
          btn({ class: 'ld-fine ld-replay', k: 'replay-' + card.id, 'aria-label': card.text + ' 대표 소리 다시 듣기', onclick: () => api.play(card.id) }, '▶'));
      })),
      h('div', { class: 'ld-cells', role: 'group', 'aria-label': '지도 칸' }, C.MAP_CELLS.map(cell =>
        btn({ class: 'ld-cell', k: 'cell-' + cell.id, style: '--cell:var(' + cell.colorVar + ')', disabled: !mm.selected || placed.size === s.map.cards.length, onclick: () => api.answer('map-cell', cell.id) },
          h('b', { text: cell.id + ' ' + cell.name }), h('small', { text: cell.sub })))));
    if (mm.msg) map.append(resultBox({ pass: mm.msg.ok, text: mm.msg.text }));
    else if (placed.size === s.map.cards.length) map.append(resultBox({ pass: true, text: '✓ 네 칸을 모두 연결했어요.' }));

    const counter = h('span', { class: 'ld-counter' });
    const area = h('textarea', {
      class: 'ld-sentence', k: 'sentence', id: 'learn-sentence', rows: '3', maxlength: String(s.sentence.maxLength),
      placeholder: s.sentence.placeholder, 'aria-describedby': 'learn-sentence-frame'
    });
    area.value = v.save.sentence ?? '';
    const count = () => {
      counter.textContent = area.value.length + ' / ' + s.sentence.maxLength + '자';
      counter.dataset.over = String(area.value.length > s.sentence.suggestLength);
    };
    area.addEventListener('input', () => { api.answer('sentence', area.value); count(); });
    count();
    const insert = word => {
      const start = area.selectionStart ?? area.value.length, end = area.selectionEnd ?? start;
      const before = area.value.slice(0, start), after = area.value.slice(end);
      const text = (before && !/\s$/.test(before) ? ' ' : '') + word + (after && !/^\s/.test(after) ? ' ' : '');
      if ((before + text + after).length > s.sentence.maxLength) { notice('200자까지 쓸 수 있어요.'); return; }
      area.value = before + text + after;
      const at = (before + text).length;
      area.focus();
      area.setSelectionRange(at, at);
      api.answer('sentence', area.value);
      count();
    };
    const sentence = h('section', { class: 'ld-widget', 'aria-labelledby': 'w-sent' },
      h('h3', { id: 'w-sent' }, h('label', { for: 'learn-sentence', text: '오늘의 한 문장 (선택)' })),
      h('p', { class: 'ld-small', id: 'learn-sentence-frame', text: s.sentence.frame }),
      area, counter,
      h('div', { class: 'ld-words', role: 'group', 'aria-label': '넣을 낱말' }, s.sentence.chips.map(word =>
        btn({ class: 'ld-word', k: 'vocab-' + word, onmousedown: event => event.preventDefault(), onclick: () => insert(word) }, word))));

    const sub = v.submit;
    const submitted = v.save.submitted;
    const send = h('section', { class: 'ld-widget', 'aria-labelledby': 'w-send' },
      h('h3', { id: 'w-send', text: s.submit.label }),
      h('p', { class: 'ld-score', text: s.submit.summary.replace('{total}', v.score.total).replace('{score}', v.score.score) }),
      h('p', { class: 'ld-small', text: s.submit.note }),
      C.SUBMIT_ENABLED ? btn({ class: 'ld-btn ld-check', k: 'submit', 'aria-disabled': String(sub?.state === 'sending'), onclick: () => api.submit() },
        sub?.state === 'sending' ? '보내는 중…' : submitted || sub?.state === 'ok' ? '다시 보내기' : s.submit.label) : null,
      sub && sub.state !== 'sending' ? resultBox({ pass: sub.state === 'ok', pending: sub.state !== 'ok' && sub.state !== 'fail', text: sub.text }) : h('div', { class: 'ld-result', role: 'status', 'aria-live': 'polite' }),
      h('p', { class: 'ld-row' }, h('a', { class: 'ld-btn ld-link', href: '#/ko/playground', 'data-k': 'to-play' }, s.playground.label)),
      h('p', { class: 'ld-small', text: s.playground.note }));
    return [map, sentence, send];
  }

  function widgetRecipe(v) {
    const s = v.step;
    return h('section', { class: 'ld-widget', 'aria-labelledby': 'w-q' },
      h('h3', { id: 'w-q', text: '생각해 볼 질문' }),
      h('ul', { class: 'ld-questions' }, s.questions.map(text => h('li', { text }))),
      h('p', { class: 'ld-honest' }, h('b', { text: '정직한 안내 ' }), s.honest));
  }

  function renderTodo(v) {
    const s = v.step;
    const parts = [];
    parts.push(h('p', { class: 'ld-col-title', text: '할 일' }));
    if (s.id === 'a06') parts.push(...widgetA06(v));
    parts.push(h('ol', { class: 'ld-cards' }, s.cards.map(card =>
      h('li', { class: 'ld-card' }, h('span', { class: 'ld-card-no', 'aria-hidden': 'true', text: card.no }),
        h('div', null, h('p', { text: card.text }), chipRow(v, card.chips))))));
    if (s.id === 'a02') parts.push(...widgetA02(v));
    if (s.id === 'a03') parts.push(...widgetA03(v));
    if (s.id === 'a04') parts.push(predictBox(v, s.predict, 'MC01', s.predict.after));
    if (s.id === 'a07') parts.push(...widgetA07(v));
    if (s.kind === 'recipe') parts.push(widgetRecipe(v));
    if (v.checkId) {
      const result = v.memo?.result ?? null;
      const extra = v.mission?.star && result?.pass ? h('p', { class: 'ld-star', text: result.star ? '★ 도전 별을 얻었어요!' : '☆ 더 먹먹하게 하면 도전 별' }) : null;
      parts.push(h('section', { class: 'ld-widget ld-checkbox', 'aria-label': '확인하기' },
        checkButton(v),
        v.checkBlock && !result ? h('p', { class: 'ld-small', text: v.checkBlock }) : null,
        resultBox(result, extra),
        s.id === 'a05' && v.save.checks?.C04?.ok ? h('p', { class: 'ld-small', text: s.feedback.explore }) : null));
    }
    parts.push(hintBox(v));
    if (v.finished || v.teacher) {
      parts.push(h('details', { class: 'ld-principle', open: v.finished || null },
        h('summary', { text: '원리 정리' }), paragraphs(s.principle)));
    }
    // 다시 그려도 손이 있던 자리(포커스·글자 커서)를 그대로 둔다.
    const active = document.activeElement;
    const key = todo.contains(active) ? active.dataset.k : null;
    const sel = key && 'selectionStart' in active ? [active.selectionStart, active.selectionEnd] : null;
    todo.replaceChildren(...parts);
    if (key) {
      const again = todo.querySelector('[data-k="' + CSS.escape(key) + '"]');
      if (again) {
        again.focus({ preventScroll: true });
        if (sel) try { again.setSelectionRange(...sel); } catch { /* 선택 없는 칸 */ }
      }
    }
  }

  // ------------------------------------------------------------ 지금 할 일
  function nextAction(v) {
    const s = v.step, save = v.save;
    const go = { label: s.id === 'a07' ? '자유 연주 공간으로 가기' : s.kind === 'recipe' && s.id === 'r4' ? '자유 연주 공간으로 가기' : '다음 단계로 →', run: () => (s.id === 'a07' || s.id === 'r4') ? (location.hash = '#/ko/playground') : api.go('next') };
    const focus = key => () => { const el = todo.querySelector('[data-k^="' + key + '"]'); el?.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }); el?.focus({ preventScroll: true }); };
    const listenOwn = { label: '▶ 내 소리 듣기', run: () => api.play('once') };
    const doCheck = { label: '확인하기', run: () => api.check() };
    const ab = memo => !memo.heardA ? { label: 'A 들어 보기', run: () => api.play('A') }
      : !memo.heardB ? { label: 'B 들어 보기', run: () => api.play('B') } : null;
    switch (s.id) {
      case 'a01': return v.stepMemo.played ? go : { label: '▶ 한 번 듣기', run: () => api.play('once') };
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
        if (C.SUBMIT_ENABLED && !save.submitted && !['ok', 'teacher', 'offline'].includes(v.submit?.state)) return { label: '학습 기록 보내기', run: () => api.submit() };
        return go;
      default:
        return v.stepMemo.played ? { ...go, label: s.id === 'r4' ? go.label : '다음 레시피 →' } : { label: '▶ 한 번 듣기', run: () => api.play('once') };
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
    bPrimary.textContent = action.label;
    bPrev.disabled = v.step.id === 'a01';
    bNext.textContent = v.step.id === 'a07' || v.step.id === 'r4' ? '자유 연주 →' : '다음 →';
    const check = todo.querySelector('[data-k="check"]');
    if (check) check.setAttribute('aria-disabled', String(Boolean(v.checkBlock) || v.busy === 'check'));
    qCheck.hidden = !v.checkId;
    qCheck.setAttribute('aria-disabled', String(Boolean(v.checkBlock) || v.busy === 'check'));
    if (v.finished) band.hidden = true;
  }

  function playState(v = api.view()) {
    const p = v.playing;
    const on = kind => p?.kind === kind && p.phase !== 'tail';
    for (const el of [bOnce, qOnce]) el.classList.toggle('is-playing', on('once'));
    for (const el of [bHold, qHold]) {
      el.setAttribute('aria-pressed', String(on('hold')));
    }
    bHold.textContent = on('hold') ? '■ 멈추기' : '계속 울리기' + (v.step?.holdMax && v.step.holdMax !== C.PLAY.holdMax ? ' (' + v.step.holdMax + '초)' : '');
    qHold.textContent = on('hold') ? '■' : '계속';
    for (const [el, kind] of [[bA, 'A'], [qA, 'A'], [bB, 'B'], [qB, 'B']]) el.setAttribute('aria-pressed', String(on(kind)));
    for (const el of todo.querySelectorAll('[data-k][aria-pressed]')) {
      const key = el.dataset.k;
      const kind = key.startsWith('hid-') ? key.slice(4) : key === 'abx-x' ? 'x' : key.startsWith('abx-') && !key.startsWith('abx-choice') ? key.slice(4) : key.startsWith('cmp-') ? key.slice(4) : null;
      if (kind) el.setAttribute('aria-pressed', String(on(kind)));
    }
    if (v.step?.ab) abNote.textContent = p?.capped ? '이 소리는 아주 작아서 크기를 끝까지 맞추지 못했어요.' : abText(v.step);
    keepViz = Boolean(p && p.phase !== 'loading');
    if (keepViz) runViz();
    soft(v);
  }
  const abText = s => s.ab.match === false ? 'A·B는 시간 모양을 그대로 비교해요(크기를 맞추지 않아요).' : 'A·B는 크기를 맞춰 들려줘요. 크기 말고 색깔·모양 차이를 들어 보세요.';

  function notice(text) {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 4000);
  }

  // ------------------------------------------------------------ 목차·모드 전환
  function chrome(active, v) {
    root.hidden = !active;
    bar.hidden = !active;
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
      const label = [h('span', { class: 'toc-no', text: s.kind === 'core' ? pad2(s.no) : 'R' + s.no }), h('span', { class: 'toc-name', text: s.shortTitle }),
        done ? h('span', { class: 'toc-mark' }, h('span', { 'aria-hidden': 'true', text: '✓' }), h('span', { class: 'sr-only', text: ' 끝냄' })) : null];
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
    import('./teacher.js').then(m => m.mountTeacherTools?.({ root, api, board })).catch(() => {});
  }

  // ------------------------------------------------------------ 컨트롤러가 부르는 것
  return {
    enterStep(s) {
      const moved = stepId !== null && stepId !== s.id;
      const v = api.view();
      stepId = s.id;
      root.hidden = false;
      bar.hidden = false;
      band.hidden = true;
      loadTeacher();
      buildViz(s.id === 'a06' ? v.mission.viz : s.viz);
      if (mobile.matches) vizBox.open = false;
      const ab = s.ab;
      for (const el of [bA, bB, qA, qB]) el.hidden = !ab;
      if (ab) {
        bA.textContent = s.id === 'a06' ? 'A 목표 소리' : ab.a.label;
        bB.textContent = s.id === 'a06' ? 'B 내 소리' : ab.b.label;
        abNote.textContent = abText(s);
      }
      abNote.hidden = !ab;
      qHold.hidden = !s.holdBar;
      qStep.textContent = s.kind === 'core' ? pad2(s.no) + ' ' + s.shortTitle : 'R' + s.no + ' ' + s.shortTitle;
      bReset.hidden = s.id === 'a07';
      applyBoard();
      renderHead(v);
      if (moved) {
        const top = root.getBoundingClientRect().top;
        if (top < 0) root.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
        if (root.contains(document.activeElement) || bar.contains(document.activeElement) || document.activeElement === document.body) {
          title.focus({ preventScroll: true });
        }
      }
    },
    leave() {
      stepId = null;
      destroyViz();
      clearBoard();
      root.hidden = true;
      bar.hidden = true;
      toast.hidden = true;
    },
    render() {
      const v = api.view();
      if (!v.step) return;
      renderHead(v);
      renderTodo(v);
      playState(v);
      chrome(true, v);
    },
    soft() { soft(); },
    playState() { playState(); },
    values(id) {
      const v = api.view();
      for (const out of todo.querySelectorAll('output[data-chip-value]')) {
        const key = out.dataset.chipValue;
        if (!id || key === id) out.textContent = formatValue(key, v.values[key]);
      }
      if (!id || id === 'oscillator_pitch_offset_lfo_amount') viz.pitch?.setRange(Math.abs(v.values.oscillator_pitch_offset_lfo_amount ?? 0));
    },
    board() { applyBoard(); },
    refused(id) {
      const field = fieldOf(id);
      if (field && !reduced()) {
        field.classList.remove('learn-refused');
        void field.offsetWidth;
        field.classList.add('learn-refused');
        setTimeout(() => field.classList.remove('learn-refused'), 600);
      }
      const now = performance.now();
      if (now - refusedAt > 1200) {
        refusedAt = now;
        notice((C.PARAM_LABELS[id] ?? '이 손잡이') + '는 이 단계에서 잠겨 있어요. 테두리로 강조된 손잡이를 써 보세요.');
      }
    },
    notice,
    telemetry(data) {
      const sounding = data.note != null || (data.amp && data.amp.stage !== 'idle');
      if (data.note != null && lastNote == null) viz.env?.noteOn(performance.now());
      if (data.note == null && lastNote != null) viz.env?.noteOff(performance.now());
      lastNote = data.note ?? null;
      viz.env?.telemetry(data);
      viz.pitch?.telemetry(data);
      if (sounding) runViz();
    },
    reference(entry, hold) {
      const f = entry.features;
      viz.env?.setOutline(f.outline, hold, { attack: f.attack, tail: f.tail, heldAtOff: f.heldAtOff });
      viz.pitch?.setStatic(entry.render);
      runViz();
    },
    outline(outline, hold, metrics) { viz.env?.setOutline(outline, hold, metrics); },
    targets(list) { viz.env?.setTargets(list); },
    targetTrace(render) { viz.pitch?.setTargetTrace(render); },
    wantsOutline() { return Boolean(viz.env); },
    focusResult() {
      const box = todo.querySelector('.ld-checkbox .ld-result');
      if (!box || !box.textContent) return;
      const r = box.getBoundingClientRect();
      if (r.bottom > innerHeight || r.top < 0) box.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
    },
    chrome
  };
}
