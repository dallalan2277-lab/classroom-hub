// 기본 장면: 어떤 단계든 처음부터 끝까지 되게 하는 안전망이자 맞춤 장면의 본보기.
// 화면(그 단계의 그래프 + 크기 등불) · 재생 묶음 · 갑판(spotlight 손잡이) · 안내(옛 '할 일' 순서 그대로)를 만든다.
// 그래프는 소리가 날 때만 그리고, 가린 소리(A02의 X·Y·Z와 재료 맞히기 X)가 나는 동안은 가림 상태로 둔다.

import * as C from '../../curriculum.js';
import { createScope, createEnvelopeBar, createPitchLine } from '../../visualizers.js';
import * as Lab from '../../viz-lab.js';
import { h, fader, segmented } from '../kit.js';
import * as G from '../guide.js';

const VIZ_NAME = { scope: '파형', env: '크기 모양', pitch: '음높이 움직임' };

export function create(ctx) {
  const { step: s, api } = ctx;
  const first = api.view();
  const list = (s.id === 'a06' ? first.mission?.viz : s.viz) ?? [];
  const format = ctx.formatValue;
  const hiddenKinds = s.id === 'a02' ? new Set([...s.hidden.labels, 'x']) : new Set();

  // ------------------------------------------------------------ 화면
  let viz = { scope: null, env: null, pitch: null, scopeCanvas: null, scopeHasAnalyser: false };
  let lamps = null, lampsHasAnalyser = false;
  let vizStop = 0, vizRunning = false, keepViz = false, lastNote = null, masked = false, dead = false;

  const idleNote = h('p', { class: 'st-idle-note', text: '▶ 한 번 듣기를 누르면 여기에 소리가 보여요' });
  const lampRow = h('div', { class: 'st-lamps', 'aria-hidden': 'true' });
  const screens = h('div', { class: 'st-screens' });
  const display = list.length
    ? h('div', { class: 'st-display', role: 'group', 'aria-label': '소리 화면', 'data-state': 'idle', 'data-count': String(list.length) },
      screens, h('div', { class: 'st-display-foot' }, idleNote, lampRow))
    : null;

  for (const kind of list) {
    const canvas = h('canvas', { class: 'st-canvas st-canvas-' + kind });
    screens.append(h('div', { class: 'st-screen', 'data-viz': kind },
      h('p', { class: 'st-screen-label', text: VIZ_NAME[kind] ?? kind }),
      h('div', { class: 'st-canvas-wrap' }, canvas)));
    if (kind === 'scope') {
      viz.scope = createScope(canvas, { analyser: ctx.analyser(), reduced: ctx.reduced(), hint: '' });   // 안내 한 줄은 화면 아래 DOM으로
      viz.scopeHasAnalyser = Boolean(ctx.analyser());
      viz.scopeCanvas = canvas;
    }
    if (kind === 'env') viz.env = createEnvelopeBar(canvas, { reduced: ctx.reduced() });
    if (kind === 'pitch') {
      viz.pitch = createPitchLine(canvas, { reduced: ctx.reduced(), lfoValue: ctx.lfoValue });
      viz.pitch.setRange(Math.abs(first.values.oscillator_pitch_offset_lfo_amount ?? 0));
    }
  }

  // 분석기는 첫 소리 뒤에야 생길 수 있다. 생기면 파형과 등불을 그때 붙인다.
  function ensureAnalyser() {
    const node = ctx.analyser();
    if (!node || !display) return;
    if (viz.scope && !viz.scopeHasAnalyser) {
      viz.scope.destroy();
      viz.scope = createScope(viz.scopeCanvas, { analyser: node, reduced: ctx.reduced(), hint: '' });
      viz.scopeHasAnalyser = true;
      setMask(masked, true);
    }
    if (!lampsHasAnalyser && typeof Lab.createLevelLamps === 'function') {
      lamps?.destroy?.();
      lamps = Lab.createLevelLamps(lampRow, { analyser: node, count: 12, reduced: ctx.reduced() });
      lampsHasAnalyser = true;
    }
  }
  function setMask(on, force = false) {
    if (on === masked && !force) return;
    masked = on;
    if (!viz.scope) return;
    if (viz.scope.setMask) viz.scope.setMask(on);
    else viz.scope.setSilent?.(on);   // 가림 기능이 없는 옛 그래프: 파형을 아예 그리지 않는다
  }
  function runViz() {
    if (dead || !display) return;
    ensureAnalyser();
    if (!vizRunning) { viz.scope?.start(); viz.pitch?.start(); lamps?.start?.(); vizRunning = true; }
    clearTimeout(vizStop);
    vizStop = setTimeout(stopViz, 500);
  }
  function stopViz() {
    if (dead) return;
    if (keepViz) { vizStop = setTimeout(stopViz, 500); return; }
    vizRunning = false;
    viz.scope?.stop(); viz.pitch?.stop(); lamps?.stop?.();
    if (display && display.dataset.state !== 'idle') display.dataset.state = 'idle';
  }

  // ------------------------------------------------------------ 갑판(이 단계의 손잡이)
  const faders = new Map();
  let shape = null;
  const deck = h('div', { class: 'st-deck', role: 'group', 'aria-label': '이 단계의 손잡이' });
  for (const id of s.spotlight ?? []) {
    if (id === 'lfo_shape') {
      const name = C.PARAM_LABELS[id] ?? id;
      shape = segmented({
        label: name, k: 'shape', value: Math.round(first.values.lfo_shape ?? 0),
        options: ctx.lfoShapes(), onPick: value => api.setControl('lfo_shape', value)
      });
      deck.append(h('div', { class: 'st-deck-pick', 'data-param': id, 'data-cell': ctx.cellOf(id) },
        h('p', { class: 'st-deck-pick-name', text: name }), shape.el));
      continue;
    }
    const part = fader({ id, api, cell: ctx.cellOf(id) });
    faders.set(id, part);
    deck.append(part.el);
  }
  if (!deck.childElementCount) deck.hidden = true;

  // ------------------------------------------------------------ 안내(옛 '할 일'과 같은 순서)
  const guide = h('div', { class: 'st-guide', role: 'group', 'aria-label': '할 일' });
  function parts(v) {
    const W = G.widgets;
    const out = [];
    if (s.id === 'a06') out.push(W.a06Tabs(v, api, { container: document.getElementById('learn') }), W.a06Panel(v, api));
    out.push(G.taskList(v, { onChip: id => ctx.focusParam(id), format }));
    if (s.id === 'a02') out.push(W.a02Hidden(v, api), W.a02Swap(v, api), W.a02Abx(v, api));
    if (s.id === 'a03') out.push(G.predictBox(v, api, s.predict, 'A03', W.a03After(v)), W.a03Compare(v, api), W.a03Ox(v, api));
    if (s.id === 'a04') out.push(G.predictBox(v, api, s.predict, 'MC01', s.predict.after));
    if (s.id === 'a07') out.push(W.a07Map(v, api), W.a07Sentence(v, api, ctx.notice), W.a07Send(v, api));
    if (s.kind === 'recipe') out.push(W.recipeQuestions(v));
    out.push(G.checkPanel(v, api), G.hintPanel(v, api), G.principlePanel(v));
    return out;
  }

  const transport = h('div', { class: 'st-transport' }, ctx.transport());
  const main = h('div', { class: 'st-main' }, display, transport, deck);
  const tall = (s.spotlight?.length ?? 0) > 3 || list.length > 2;
  const el = h('div', {
    class: 'st-scene', 'data-scene': 'generic', 'data-layout': list.length ? 'split' : 'wide', 'data-tall': tall || null
  }, main, guide);

  return {
    el,
    render(v) { G.swap(guide, parts(v)); },
    values(id) {
      const v = api.view();
      for (const [key, part] of faders) if (!id || key === id) part.sync(v);
      if (shape && (!id || id === 'lfo_shape')) shape.set(Math.round(v.values.lfo_shape ?? 0));
      G.syncChips(guide, v, id, format);
      if (!id || id === 'oscillator_pitch_offset_lfo_amount') viz.pitch?.setRange(Math.abs(v.values.oscillator_pitch_offset_lfo_amount ?? 0));
    },
    playState(v) {
      const p = v.playing;
      keepViz = Boolean(p && p.phase !== 'loading');
      setMask(Boolean(keepViz && hiddenKinds.has(p.kind)));
      if (display && keepViz) {
        display.dataset.state = masked ? 'mask' : p.kind === 'A' || p.kind === 'B' ? 'compare' : 'live';
        display.dataset.heard = 'true';
      }
      if (keepViz) runViz();
      for (const part of faders.values()) part.sync(v);   // 규칙(잠금 · 강조)이 바뀌었을 수 있다
    },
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
    targets(targetList) { viz.env?.setTargets(targetList); },
    targetTrace(render) { viz.pitch?.setTargetTrace(render); },
    wantsOutline() { return Boolean(viz.env); },
    // 갑판에 그 손잡이가 있으면 그리로 가고 true, 없으면 false(뼈대가 전체 조작판에서 찾는다).
    focusParam(id) {
      const part = faders.get(id);
      if (part) { part.focus(); part.pulse(); return true; }
      if (id === 'lfo_shape' && shape) {
        shape.el.scrollIntoView({ block: 'center', behavior: ctx.reduced() ? 'auto' : 'smooth' });
        (shape.el.querySelector('[aria-pressed="true"]') ?? shape.el.querySelector('button'))?.focus({ preventScroll: true });
        return true;
      }
      return false;
    },
    refused() { /* 갑판에는 강조 손잡이만 있다. 잠긴 손잡이의 흔들림은 kit과 전체 조작판이 맡는다. */ },
    focusResult() {
      const box = guide.querySelector('.st-check .g-result');
      if (!box || !box.textContent) return;
      const r = box.getBoundingClientRect();
      // 아래에 붙은 행동 띠에 가리지 않게 넉넉히 본다.
      if (r.bottom > innerHeight - 120 || r.top < 0) box.scrollIntoView({ block: 'center', behavior: ctx.reduced() ? 'auto' : 'smooth' });
    },
    destroy() {
      dead = true;
      clearTimeout(vizStop);
      viz.scope?.destroy(); viz.env?.destroy(); viz.pitch?.destroy(); lamps?.destroy?.();
      for (const part of faders.values()) part.destroy();
      faders.clear();
    }
  };
}
