// a05 ④ 움직임 — "자동 손이 손잡이를 움직인다".
// 화면의 주인공은 음높이 움직임 선(오른쪽 끝 세로 눈금 위를 자동 손 표가 실제 음높이대로 오르내린다), 위에 얇은 파형.
// 폭 손잡이(음높이 저주파 변조량)는 세로로 화면 바로 옆에 서서 화면의 세로 눈금과 나란하고(폭 = 위아래 범위),
// 빠르기 손잡이(LFO 주파수)는 화면 아래 가로로 눕는다(빠르기 = 가로로 촘촘함). 자리가 좁으면 둘 다 가로로 화면 아래에.
// 변조량이 0이면 예상 궤적은 평평한 선이고 표는 가운데에 멈춰 있다(카드 02의 발견을 그대로 보이게).

import { createScope, createPitchLine } from '../../visualizers.js';
import * as Lab from '../../viz-lab.js';
import { h, fader } from '../kit.js';
import * as G from '../guide.js';

const RATE = 'lfo_frequency';
const DEPTH = 'oscillator_pitch_offset_lfo_amount';
const NUM = /^(-?[\d.]+)\s*(.*)$/;
const VERTICAL_MIN = 600;   // 화면 + 세로 손잡이 줄의 폭(px). 이보다 좁으면 화면이 520px 아래로 줄어 둘 다 가로로 눕힌다.

export function create(ctx) {
  const { step: s, api } = ctx;
  const format = ctx.formatValue;
  const cell = id => ctx.cellOf(id) ?? s.cell ?? 4;
  const first = api.view();
  const knob = { rate: Number(first.values[RATE] ?? 1), depth: Number(first.values[DEPTH] ?? 0), shape: Math.round(first.values.lfo_shape ?? 0) };
  let dead = false;

  // ------------------------------------------------------------ 화면
  const screen = (kind, label) => {
    const canvas = h('canvas', { class: 'st-canvas st-canvas-' + kind });
    const wrap = h('div', { class: 'st-canvas-wrap' }, canvas);
    const el = h('div', { class: 'st-screen', 'data-viz': kind }, h('p', { class: 'st-screen-label', text: label }), wrap);
    return { el, wrap, canvas };
  };
  const scopeBox = screen('scope', '파형');
  const pitchBox = screen('pitch', '음높이 움직임');
  pitchBox.el.dataset.cell = String(cell(RATE));

  // 측정값: 빠르기(Hz) · 폭(st). 손잡이가 같은 값을 읽어 주므로 화면 쪽은 보조 기술에 숨긴다.
  const readout = id => {
    const num = h('b'), unit = h('small');
    const el = h('span', { class: 'a5-readout', 'data-param': id }, num, unit);
    return {
      el,
      set(value) {
        let text = String(format(id, value)).trim();
        if (/^-0(\.0+)?(?![\d.])/.test(text)) text = text.slice(1);
        const m = NUM.exec(text);
        num.textContent = m ? m[1] : text;
        unit.textContent = m ? m[2] : '';
      }
    };
  };
  const rRate = readout(RATE), rDepth = readout(DEPTH);
  const readouts = h('div', { class: 'st-readouts a5-readouts', 'aria-hidden': 'true' }, rRate.el, rDepth.el);
  pitchBox.el.append(readouts);

  const idleNote = h('p', { class: 'st-idle-note', text: '▶ 한 번 듣기를 누르면 여기에 소리가 보여요' });
  const lampRow = h('div', { class: 'st-lamps', 'aria-hidden': 'true' });
  const display = h('div', { class: 'st-display', role: 'group', 'aria-label': '소리 화면', 'data-state': 'idle', 'data-count': '1' },
    h('div', { class: 'st-screens' }, scopeBox.el, pitchBox.el),
    h('div', { class: 'st-display-foot' }, idleNote, lampRow));

  let scopeHasAnalyser = Boolean(ctx.analyser());
  const scope = createScope(scopeBox.canvas, { analyser: ctx.analyser(), reduced: ctx.reduced(), hint: '', captions: false });
  const pitch = createPitchLine(pitchBox.canvas, { reduced: ctx.reduced(), lfoValue: ctx.lfoValue, hand: true, values: () => knob });
  pitch.setRange(Math.abs(knob.depth));
  const lamps = Lab.createLevelLamps(lampRow, { analyser: ctx.analyser, count: 12, reduced: ctx.reduced() });

  // 휴대폰에서는 파형 줄을 숨긴다(CSS). 숨은 동안에는 그리지 않는다.
  let scopeVisible = true, vizRunning = false, keepViz = false, vizStop = 0;
  const watch = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
    for (const entry of entries) {
      if (entry.target === scopeBox.wrap) {
        const visible = entry.contentRect.width > 0;
        if (visible === scopeVisible) continue;
        scopeVisible = visible;
        if (vizRunning) { if (visible) scope.start(); else scope.stop(); }
      }
      if (entry.target === rig) orientFor(entry.contentRect.width);
    }
  }) : null;

  function ensureAnalyser() {
    const node = ctx.analyser();
    if (!node || scopeHasAnalyser) return;
    scope.setAnalyser(node);
    scopeHasAnalyser = true;
  }
  function runViz() {
    if (dead) return;
    ensureAnalyser();
    if (!vizRunning) {
      if (scopeVisible) scope.start();
      pitch.start(); lamps.start();
      vizRunning = true;
    }
    clearTimeout(vizStop);
    vizStop = setTimeout(stopViz, 500);
  }
  function stopViz() {
    if (dead) return;
    if (keepViz) { vizStop = setTimeout(stopViz, 500); return; }
    vizRunning = false;
    scope.stop(); pitch.stop(); lamps.stop();
    if (display.dataset.state !== 'idle') display.dataset.state = 'idle';
  }

  // ------------------------------------------------------------ 손잡이
  // 잡은 손잡이 → 화면의 같은 부분(빠르기 = 마지막 한 물결의 가로 길이, 폭 = 눈금 위 ±범위)이 산호색으로 굵어진다.
  let grabbed = null;
  function grab(kind, on) {
    if (dead) return;
    const next = on ? kind : grabbed === kind ? null : grabbed;
    if (next === grabbed) return;
    grabbed = next;
    pitch.setGrab(grabbed);
    if (grabbed) display.dataset.grab = grabbed; else delete display.dataset.grab;
  }
  const rate = fader({ id: RATE, api, cell: cell(RATE), ends: ['느리게', '빠르게'], onGrab: on => grab('rate', on) });
  // 폭은 0을 가운데에 두고 위아래로 같은 폭이 된다(음수는 반대 방향으로 같은 폭). 그래서 양 끝 모두 '넓게', 가운데가 '좁게'.
  function makeDepth(orient) {
    const part = fader({ id: DEPTH, api, cell: cell(DEPTH), orient, ends: ['넓게', '넓게'], onGrab: on => grab('depth', on) });
    const ends = part.el.querySelector('.k-fader-ends');
    if (ends?.lastChild) ends.insertBefore(h('span', { class: 'a5-mid', text: '좁게' }), ends.lastChild);
    return part;
  }

  const depthCol = h('div', { class: 'a5-depth' });
  const rig = h('div', { class: 'a5-rig', 'data-orient': 'v' }, display, depthCol);
  const deck = h('div', { class: 'st-deck a5-deck', role: 'group', 'aria-label': '이 단계의 손잡이' }, rate.el);
  let orient = typeof innerWidth === 'number' && innerWidth < 700 ? 'h' : 'v';
  let depth = makeDepth(orient);
  place();

  function place() {
    rig.dataset.orient = orient;
    if (orient === 'v') depthCol.replaceChildren(depth.el);
    else { depthCol.replaceChildren(); deck.append(depth.el); }
  }
  function orientFor(width) {
    const next = width >= VERTICAL_MIN ? 'v' : 'h';
    if (next === orient || dead) return;
    const had = depth.el.contains(document.activeElement);
    depth.destroy();
    orient = next;
    depth = makeDepth(orient);
    place();
    if (had) depth.focus({ scroll: false });
  }
  watch?.observe(scopeBox.wrap);
  watch?.observe(rig);

  // ------------------------------------------------------------ 안내
  const guide = h('div', { class: 'st-guide', role: 'group', 'aria-label': '할 일' });
  // 지금 할 줄: 폭이 0이면 02(빠르기만 돌려 보기), 폭을 올렸으면 03. 끝냈으면 모두 같은 색.
  const nowIndex = v => (v.finished ? null : Math.abs(knob.depth) < 0.05 ? 1 : 2);
  function markNow(v) {
    const now = nowIndex(v);
    guide.querySelectorAll('.g-task').forEach((li, i) => { if (now == null) delete li.dataset.now; else li.dataset.now = String(i === now); });
  }
  function parts(v) {
    return [
      G.taskList(v, { onChip: id => ctx.focusParam(id), now: nowIndex(v), format }),
      G.checkPanel(v, api), G.hintPanel(v, api), G.principlePanel(v)
    ];
  }

  const transport = h('div', { class: 'st-transport' }, ctx.transport());
  const main = h('div', { class: 'st-main' }, rig, deck, transport);
  const el = h('div', { class: 'st-scene', 'data-scene': 'a05', 'data-layout': 'split' }, main, guide);

  function readKnobs(v) {
    knob.rate = Number(v.values[RATE] ?? knob.rate);
    knob.depth = Number(v.values[DEPTH] ?? knob.depth);
    knob.shape = Math.round(v.values.lfo_shape ?? knob.shape);
    rRate.set(knob.rate);
    rDepth.set(knob.depth);
  }
  readKnobs(first);

  return {
    el,
    render(v) { G.swap(guide, parts(v)); },
    values(id) {
      const v = api.view();
      rate.sync(v); depth.sync(v);
      readKnobs(v);
      pitch.setRange(Math.abs(knob.depth));   // 범위를 다시 잡고 예상 궤적을 새로 그린다
      G.syncChips(guide, v, id, format);
      markNow(v);
    },
    playState(v) {
      const p = v.playing;
      keepViz = Boolean(p && p.phase !== 'loading');
      if (keepViz) {
        display.dataset.state = 'live';
        display.dataset.heard = 'true';
        runViz();
      }
      rate.sync(v); depth.sync(v);
    },
    telemetry(data) {
      pitch.telemetry(data);
      if (data.note != null || (data.amp && data.amp.stage !== 'idle')) runViz();
    },
    wantsOutline() { return false; },
    focusParam(id) {
      const part = id === RATE ? rate : id === DEPTH ? depth : null;
      if (!part) return false;
      part.focus(); part.pulse();
      return true;
    },
    refused() { /* 이 단계의 두 손잡이는 모두 강조 손잡이다 */ },
    focusResult() {
      const box = guide.querySelector('.st-check .g-result');
      if (!box || !box.textContent) return;
      const r = box.getBoundingClientRect();
      if (r.bottom > innerHeight - 120 || r.top < 0) box.scrollIntoView({ block: 'center', behavior: ctx.reduced() ? 'auto' : 'smooth' });
    },
    destroy() {
      dead = true;
      clearTimeout(vizStop);
      watch?.disconnect();
      rate.destroy(); depth.destroy();
      scope.destroy(); pitch.destroy(); lamps.destroy();
    }
  };
}
