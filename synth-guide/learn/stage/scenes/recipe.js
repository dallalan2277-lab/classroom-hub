// 레시피 r1~r4 — "칸을 섞어 만든 소리". 화면은 그 레시피의 그래프(파형 / 파형 + 음높이 선),
// 갑판은 강조 손잡이를 지도 칸별로 묶어 재료 → 깎기 → 모양 → 움직임 순으로 놓는다(레시피 = 여러 칸의 조합).
// 손잡이는 자기 칸의 색이고(지도에 없는 변조 엔벨로프 등은 그 레시피의 칸 색), 잡으면 화면에서 그 칸이 바꾸는 선이
// 같은 색으로 켜진다. LFO 모양은 하나 고르기. r1은 시퀀스 · 녹음이 전체 조작판에 있다는 한 줄과 그리로 가는 단추를 둔다.

import * as C from '../../curriculum.js';
import { createScope, createPitchLine } from '../../visualizers.js';
import * as Lab from '../../viz-lab.js';
import { h, btn, icon, fader, segmented } from '../kit.js';
import * as G from '../guide.js';

const VIZ_NAME = { scope: '파형', pitch: '음높이 움직임' };
const RATE = 'lfo_frequency';
const DEPTH = 'oscillator_pitch_offset_lfo_amount';

export function create(ctx) {
  const { step: s, api } = ctx;
  const format = ctx.formatValue;
  const first = api.view();
  const list = (s.viz ?? []).filter(kind => VIZ_NAME[kind]);
  const cellOf = id => ctx.cellOf(id) ?? s.cell ?? null;
  // 예상 궤적은 LFO만으로 계산한다. LFO가 이 레시피의 손잡이일 때만 보여 준다(레이저처럼 엔벨로프로 휘는 소리에는 틀린 그림).
  const lfoRecipe = (s.spotlight ?? []).some(id => id === RATE || id === 'lfo_shape');
  const knob = { rate: 1, depth: 0, shape: 0 };
  const readKnobs = v => {
    knob.rate = Number(v.values[RATE] ?? knob.rate);
    knob.depth = Number(v.values[DEPTH] ?? knob.depth);
    knob.shape = Math.round(v.values.lfo_shape ?? knob.shape);
  };
  readKnobs(first);
  let dead = false;

  // ------------------------------------------------------------ 화면
  const viz = { scope: null, pitch: null };
  const screens = {};
  let scopeHasAnalyser = false;
  const idleNote = h('p', { class: 'st-idle-note', text: '▶ 한 번 듣기를 누르면 여기에 소리가 보여요' });
  const lampRow = h('div', { class: 'st-lamps', 'aria-hidden': 'true' });
  const screenWrap = h('div', { class: 'st-screens' });
  const display = list.length ? h('div', { class: 'st-display', role: 'group', 'aria-label': '소리 화면', 'data-state': 'idle', 'data-count': String(list.length) },
    screenWrap, h('div', { class: 'st-display-foot' }, idleNote, lampRow)) : null;
  for (const kind of list) {
    const canvas = h('canvas', { class: 'st-canvas st-canvas-' + kind });
    const box = h('div', { class: 'st-screen', 'data-viz': kind },
      h('p', { class: 'st-screen-label', text: VIZ_NAME[kind] }), h('div', { class: 'st-canvas-wrap' }, canvas));
    screens[kind] = box;
    screenWrap.append(box);
    if (kind === 'scope') {
      viz.scope = createScope(canvas, { analyser: ctx.analyser(), reduced: ctx.reduced(), hint: '' });
      scopeHasAnalyser = Boolean(ctx.analyser());
    }
    if (kind === 'pitch') {
      viz.pitch = createPitchLine(canvas, { reduced: ctx.reduced(), lfoValue: ctx.lfoValue, values: lfoRecipe ? () => knob : null });
      viz.pitch.setRange(Math.abs(knob.depth));
    }
  }
  const lamps = display ? Lab.createLevelLamps(lampRow, { analyser: ctx.analyser, count: 12, reduced: ctx.reduced() }) : null;

  let vizRunning = false, keepViz = false, vizStop = 0;
  function ensureAnalyser() {
    const node = ctx.analyser();
    if (!node || scopeHasAnalyser || !viz.scope) return;
    viz.scope.setAnalyser(node);
    scopeHasAnalyser = true;
  }
  function runViz() {
    if (dead || !display) return;
    ensureAnalyser();
    if (!vizRunning) { viz.scope?.start(); viz.pitch?.start(); lamps?.start(); vizRunning = true; }
    clearTimeout(vizStop);
    vizStop = setTimeout(stopViz, 500);
  }
  function stopViz() {
    if (dead) return;
    if (keepViz) { vizStop = setTimeout(stopViz, 500); return; }
    vizRunning = false;
    viz.scope?.stop(); viz.pitch?.stop(); lamps?.stop();
    if (display && display.dataset.state !== 'idle') display.dataset.state = 'idle';
  }

  // 잡은 손잡이 → 화면: 움직임 칸은 음높이 선(빠르기면 한 물결 치수선), 그 밖의 칸은 파형이 그 칸 색으로.
  const grabs = new Map();   // id → cell
  function grab(id, on) {
    if (dead) return;
    const cellId = cellOf(id);
    if (on) grabs.set(id, cellId); else grabs.delete(id);
    const box = cellId === 4 && screens.pitch ? screens.pitch : screens.scope;
    if (box) {
      if (on) { box.dataset.cell = String(cellId ?? ''); box.dataset.grab = ''; }
      else if (![...grabs.values()].some(c => c === cellId)) delete box.dataset.grab;
    }
    if (!box) return;
    if (box === screens.pitch) viz.pitch.setGrab(on && id === RATE && lfoRecipe ? 'rate' : null);
    else if (viz.scope && cellId) viz.scope.setColor(on ? '--sig-' + cellId : '--viz-scope');
  }

  // ------------------------------------------------------------ 갑판: 칸별 묶음
  const faders = new Map();
  let shape = null, shapeBox = null;
  const groups = new Map();
  for (const id of s.spotlight ?? []) {
    const cellId = cellOf(id);
    if (!groups.has(cellId)) groups.set(cellId, []);
    groups.get(cellId).push(id);
  }
  const deck = h('div', { class: 'st-deck rc-deck', role: 'group', 'aria-label': '이 레시피의 손잡이' });
  const order = [...groups.keys()].sort((a, b) => (a ?? 9) - (b ?? 9));
  for (const cellId of order) {
    const cell = C.MAP_CELLS.find(item => item.id === cellId);
    const group = h('div', { class: 'rc-group', 'data-cell': cellId == null ? null : String(cellId), role: 'group', 'aria-label': cell ? cell.name + ' 칸' : '손잡이' },
      cell ? h('p', { class: 'rc-group-head' },
        h('span', { class: 'rc-group-no', 'aria-hidden': 'true', text: String(cell.id) }), h('b', { text: cell.name }), h('small', { text: cell.sub })) : null);
    for (const id of groups.get(cellId)) {
      if (id === 'lfo_shape') {
        const name = C.PARAM_LABELS[id] ?? id;
        shape = segmented({
          label: name, k: 'shape', value: Math.round(first.values.lfo_shape ?? 0), wrap: true,
          options: ctx.lfoShapes(), onPick: value => api.setControl('lfo_shape', value)
        });
        shapeBox = h('div', { class: 'st-deck-pick', 'data-param': id }, h('p', { class: 'st-deck-pick-name', text: name }), shape.el);
        group.append(shapeBox);
        continue;
      }
      const part = fader({ id, api, cell: cellId ?? undefined, onGrab: on => grab(id, on) });
      faders.set(id, part);
      group.append(part.el);
    }
    deck.append(group);
  }
  // r1: 시퀀스 · 녹음은 전체 조작판(뼈대가 펼쳐 둔다)에 있다.
  if ((s.show ?? []).length) {
    deck.append(h('div', { class: 'rc-board-note' },
      h('p', { text: '시퀀스와 녹음은 아래 전체 조작판에 있어요' }),
      btn({ class: 'k-btn rc-board-go', k: 'to-board', onclick: toBoard }, h('span', { text: '시퀀스로 가기' }), icon('chevron-down', { size: 18 }))));
  }
  if (!deck.childElementCount) deck.hidden = true;

  function toBoard() {
    const fold = document.querySelector('.lr-boardfold');
    if (fold?.dataset.open === 'false') fold.querySelector('.lr-boardfold-toggle')?.click();
    const panel = document.getElementById('panel-' + (s.show[0] ?? 'sequence'));
    if (!panel) return;
    panel.scrollIntoView({ block: 'center', behavior: ctx.reduced() ? 'auto' : 'smooth' });
    (panel.querySelector('#sequence-toggle') ?? panel.querySelector('button, select'))?.focus({ preventScroll: true });
  }

  // ------------------------------------------------------------ 안내
  const guide = h('div', { class: 'st-guide', role: 'group', 'aria-label': '할 일' });
  const parts = v => [
    G.taskList(v, { onChip: id => ctx.focusParam(id), format }),
    G.widgets.recipeQuestions(v),
    G.checkPanel(v, api), G.hintPanel(v, api), G.principlePanel(v)
  ];

  const transport = h('div', { class: 'st-transport' }, ctx.transport());
  const main = h('div', { class: 'st-main' }, display, transport, deck);
  const el = h('div', { class: 'st-scene', 'data-scene': 'recipe', 'data-recipe': s.id, 'data-layout': list.length ? 'split' : 'wide' }, main, guide);

  return {
    el,
    render(v) {
      G.swap(guide, parts(v));
      // 칩 앞 네모는 그 손잡이가 속한 칸의 색(단계 색이 아니라)
      for (const chip of guide.querySelectorAll('.g-chip[data-param]')) {
        const cell = ctx.cellOf(chip.dataset.param);
        if (cell) chip.dataset.cell = String(cell);
      }
    },
    values(id) {
      const v = api.view();
      for (const [key, part] of faders) if (!id || key === id) part.sync(v);
      if (shape && (!id || id === 'lfo_shape')) shape.set(Math.round(v.values.lfo_shape ?? 0));
      readKnobs(v);
      G.syncChips(guide, v, id, format);
      if (viz.pitch && (!id || id === DEPTH || id === RATE || id === 'lfo_shape')) {
        viz.pitch.setStatic(null);
        viz.pitch.setRange(Math.abs(knob.depth));
      }
    },
    playState(v) {
      const p = v.playing;
      keepViz = Boolean(p && p.phase !== 'loading');
      if (display && keepViz) {
        display.dataset.state = 'live';
        display.dataset.heard = 'true';
        runViz();
      }
      for (const part of faders.values()) part.sync(v);
    },
    telemetry(data) {
      viz.pitch?.telemetry(data);
      if (data.note != null || (data.amp && data.amp.stage !== 'idle')) runViz();
    },
    reference(entry) { viz.pitch?.setStatic(entry.render); runViz(); },
    targetTrace(render) { viz.pitch?.setTargetTrace(render); },
    wantsOutline() { return false; },
    focusParam(id) {
      const part = faders.get(id);
      if (part) { part.focus(); part.pulse(); return true; }
      if (id === 'lfo_shape' && shapeBox) {
        shapeBox.scrollIntoView({ block: 'center', behavior: ctx.reduced() ? 'auto' : 'smooth' });
        (shape.el.querySelector('[aria-pressed="true"]') ?? shape.el.querySelector('button'))?.focus({ preventScroll: true });
        return true;
      }
      return false;
    },
    refused() { /* 갑판에는 강조 손잡이만 있다 */ },
    focusResult() { /* 레시피에는 확인하기가 없다 */ },
    destroy() {
      dead = true;
      clearTimeout(vizStop);
      for (const part of faders.values()) part.destroy();
      faders.clear();
      viz.scope?.destroy(); viz.pitch?.destroy(); lamps?.destroy();
      viz.scope = viz.pitch = null;
    }
  };
}
