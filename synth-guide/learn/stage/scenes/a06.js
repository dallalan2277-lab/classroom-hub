// a06 목표 소리 다시 만들기 — "비교 화면 + 네 칸 작업대".
// 위: 목표 소리 세 칸(탭). 가운데 왼쪽: A 목표 소리 / B 내 소리를 번갈아 보여 주는 비교 화면 + 듣기 + 할 일,
// 가운데 오른쪽: 리드 · 들은 표시 · 진단 · 확인 · 자기 점검 · 힌트. 아래: 재료 · 깎기 · 모양 · 움직임 네 기둥의 작업대.
// 뼈대가 목표 소리를 바꿀 때마다 장면을 새로 만들므로, 화면은 create 시점의 미션으로 한 번만 짠다.
// 작업대는 정답 칸을 따로 강조하지 않는다(어느 칸인지 고르는 것이 과제). 손잡이를 잡으면 그 기둥 머리와,
// 화면에 그 칸이 바꾸는 그래프가 있으면 그 그래프가 그 칸의 색으로 켜진다.
// A 목표 소리의 윤곽 · 음높이 선은 A가 울리는 동안에만 점선으로 보인다(늘 남는 정답 표로 두지 않는다).

import * as C from '../../curriculum.js';
import { createScope, createEnvelopeBar, createPitchLine } from '../../visualizers.js';
import * as Lab from '../../viz-lab.js';
import { h, btn, icon, fader } from '../kit.js';
import * as G from '../guide.js';

const VIZ_NAME = { scope: '파형', env: '크기 모양', pitch: '음높이 움직임' };
const ATTACK = 'amplitude_envelope_attack';
const RELEASE = 'amplitude_envelope_release';
const RATE = 'lfo_frequency';
const DEPTH = 'oscillator_pitch_offset_lfo_amount';
const PITCH_IDS = new Set([RATE, DEPTH, 'lfo_shape']);
// 전체 조작판에서 칸을 못 찾을 때 이름으로 나눈다(재료 = 세 진폭, 깎기 = 필터, 모양 = 음량 엔벨로프, 움직임 = LFO).
const byName = id => /^amplitude_envelope_/.test(id) ? 3 : /^filter_/.test(id) ? 2 : /lfo/.test(id) ? 4
  : /^oscillator_(pulse|saw|noise)_amplitude$/.test(id) ? 1 : null;
// 기둥 접기는 휴대폰(< 640px)에서만 뜻이 있다. 넓은 화면에서는 CSS가 접힘과 상관없이 펼쳐 보인다.

export function create(ctx) {
  const { step: s, api } = ctx;
  const format = ctx.formatValue;
  const first = api.view();
  const mission = first.mission;
  const list = mission?.viz ?? [];
  const cellOf = id => ctx.cellOf(id) ?? byName(id);
  let dead = false;

  // ------------------------------------------------------------ 손잡이 값(그래프가 매 그림마다 읽는다 → view를 다시 부르지 않게 모아 둔다)
  const knob = { rate: 1, depth: 0, shape: 0, attack: 0, decay: 0, sustain: 1, release: 0 };
  function readKnobs(v) {
    const x = v.values;
    knob.rate = Number(x[RATE] ?? knob.rate);
    knob.depth = Number(x[DEPTH] ?? knob.depth);
    knob.shape = Math.round(x.lfo_shape ?? knob.shape);
    knob.attack = Number(x[ATTACK] ?? knob.attack);
    knob.decay = Number(x.amplitude_envelope_decay ?? knob.decay);
    knob.sustain = Number(x.amplitude_envelope_sustain ?? knob.sustain);
    knob.release = Number(x[RELEASE] ?? knob.release);
  }
  readKnobs(first);

  // ------------------------------------------------------------ 비교 화면
  const viz = { scope: null, env: null, pitch: null };
  const screens = {};
  let scopeHasAnalyser = false;
  const who = (key, text) => h('span', { class: 'a6-who', 'data-who': key }, h('i', { class: 'a6-line', 'aria-hidden': 'true' }), h('span', { text }));
  const legend = h('p', { class: 'a6-legend' }, who('A', 'A 목표 소리'), who('B', 'B 내 소리'));
  const idleNote = h('p', { class: 'st-idle-note', text: '▶ 한 번 듣기를 누르면 여기에 소리가 보여요' });
  const lampRow = h('div', { class: 'st-lamps', 'aria-hidden': 'true' });
  const screenWrap = h('div', { class: 'st-screens' });
  const display = h('div', {
    class: 'st-display', role: 'group', 'aria-label': '비교 화면', 'data-state': 'idle', 'data-count': String(Math.max(1, list.length)), 'data-who': ''
  }, screenWrap, h('div', { class: 'st-display-foot' }, idleNote, lampRow));

  for (const kind of list) {
    const canvas = h('canvas', { class: 'st-canvas st-canvas-' + kind });
    const box = h('div', { class: 'st-screen', 'data-viz': kind },
      h('p', { class: 'st-screen-label', text: VIZ_NAME[kind] ?? kind }), h('div', { class: 'st-canvas-wrap' }, canvas));
    screens[kind] = box;
    screenWrap.append(box);
    if (kind === 'scope') {
      viz.scope = createScope(canvas, { analyser: ctx.analyser(), reduced: ctx.reduced(), hint: '' });
      scopeHasAnalyser = Boolean(ctx.analyser());
    }
    if (kind === 'env') {
      viz.env = createEnvelopeBar(canvas, {
        reduced: ctx.reduced(), hold: s.eval?.hold ?? 2, values: () => knob,
        handles: { attack: true, release: true }, limits: { [RELEASE]: C.LEARN_LIMITS[RELEASE] },
        onHandle: (id, ms, phase) => {
          if (phase === 'start') grab(id, true, 'screen');
          api.setControl(id, ms);
          if (phase === 'end') grab(id, false, 'screen');
        }
      });
    }
    if (kind === 'pitch') {
      viz.pitch = createPitchLine(canvas, { reduced: ctx.reduced(), lfoValue: ctx.lfoValue, values: () => knob });
      viz.pitch.setRange(Math.abs(knob.depth));
    }
  }
  screenWrap.firstElementChild?.append(legend);
  const lamps = Lab.createLevelLamps(lampRow, { analyser: ctx.analyser, count: 12, reduced: ctx.reduced() });

  let vizRunning = false, keepViz = false, vizStop = 0, lastNote = null, lastKind = null;
  function ensureAnalyser() {
    const node = ctx.analyser();
    if (!node || scopeHasAnalyser || !viz.scope) return;
    viz.scope.setAnalyser(node);
    scopeHasAnalyser = true;
  }
  function runViz() {
    if (dead) return;
    ensureAnalyser();
    if (!vizRunning) { viz.scope?.start(); viz.pitch?.start(); lamps.start(); vizRunning = true; }
    clearTimeout(vizStop);
    vizStop = setTimeout(stopViz, 500);
  }
  function stopViz() {
    if (dead) return;
    if (keepViz) { vizStop = setTimeout(stopViz, 500); return; }
    vizRunning = false;
    viz.scope?.stop(); viz.pitch?.stop(); lamps.stop();
    if (display.dataset.state !== 'idle') display.dataset.state = 'idle';
  }

  // A가 울리는 동안만 겹쳐 보이는 목표 윤곽 · 음높이 선. 컨트롤러가 따로 준 비교 표(targets · targetTrace)는 그대로 지킨다.
  const fixed = { targets: null, trace: null };
  let overlay = false;
  function clearOverlay() {
    if (!overlay) return;
    overlay = false;
    viz.env?.setTargets(fixed.targets);
    viz.pitch?.setTargetTrace(fixed.trace);
  }

  // ------------------------------------------------------------ 네 칸 작업대
  const faders = new Map();
  const columns = new Map();   // cell id → { el, ids:Set }
  const grabs = new Set();
  const bench = h('section', { class: 'a6-bench', 'aria-label': '소리 만들기 지도 네 칸 작업대' });
  for (const cell of C.MAP_CELLS) {
    const bodyId = 'a6-col-body-' + cell.id;
    const body = h('div', { class: 'a6-col-body', id: bodyId });
    const name = h('span', { class: 'a6-col-text', id: 'a6-col-name-' + cell.id }, h('b', { text: cell.name }), h('small', { text: cell.sub }));
    const col = h('div', { class: 'a6-col', 'data-cell': String(cell.id), 'data-open': 'true', role: 'group', 'aria-labelledby': 'a6-col-name-' + cell.id });
    const toggle = btn({
      class: 'a6-col-toggle', 'aria-expanded': 'true', 'aria-controls': bodyId, 'aria-label': cell.name + ' 칸 접기',
      onclick: () => setOpen(cell.id, col.dataset.open !== 'true')
    }, icon('chevron-down', { size: 18 }));
    col.append(h('div', { class: 'a6-col-head' }, h('span', { class: 'a6-col-no', 'aria-hidden': 'true', text: String(cell.id) }), name, toggle), body);
    columns.set(cell.id, { el: col, body, toggle, ids: new Set() });
    bench.append(col);
  }
  function setOpen(cellId, open) {
    const col = columns.get(cellId);
    if (!col) return;
    col.el.dataset.open = String(open);
    col.toggle.setAttribute('aria-expanded', String(open));
    col.toggle.setAttribute('aria-label', C.MAP_CELLS.find(c => c.id === cellId).name + ' 칸 ' + (open ? '접기' : '펼치기'));
  }
  for (const id of s.spotlight ?? []) {
    const cellId = cellOf(id);
    const col = columns.get(cellId);
    if (!col) continue;
    const part = fader({ id, api, cell: cellId, compact: true, onGrab: on => grab(id, on, 'fader') });
    faders.set(id, part);
    col.ids.add(id);
    col.body.append(part.el);
  }

  // 손잡이(또는 화면의 점)를 잡음 → 그 기둥 머리 + 화면에서 그 칸이 바꾸는 그래프.
  function grab(id, on, from) {
    if (dead) return;
    if (on) grabs.add(id); else grabs.delete(id);
    if (from === 'screen') faders.get(id)?.setGrab(on);
    const cellId = cellOf(id);
    const col = columns.get(cellId);
    if (col) col.el.toggleAttribute('data-grab', [...col.ids].some(key => grabs.has(key)));
    const kind = cellId === 4 ? 'pitch' : cellId === 3 ? 'env' : cellId === 1 || cellId === 2 ? 'scope' : null;
    const box = kind ? screens[kind] : null;
    if (!box) return;
    if (on) { box.dataset.cell = String(cellId); box.dataset.grab = ''; }
    else if (![...grabs].some(key => cellOf(key) === cellId)) delete box.dataset.grab;
    if (kind === 'pitch') viz.pitch.setGrab(on ? (id === RATE ? 'rate' : id === DEPTH ? 'depth' : null) : null);
    if (kind === 'env' && from === 'fader') viz.env.setGrab(on ? id : null);
    if (kind === 'scope') viz.scope.setColor(on ? '--sig-' + cellId : '--viz-scope');
  }

  // ------------------------------------------------------------ 탭 · 할 일 · 안내
  const tabs = h('div', { class: 'a6-tabs' });
  // 할 일 세 줄(칩 없이: 손잡이는 바로 아래 작업대에 있다).
  const tasks = h('div', { class: 'a6-tasks' });
  const plain = v => ({ ...v, step: { ...v.step, cards: v.step.cards.map(card => ({ ...card, chips: [] })) } });
  const guide = h('div', { class: 'st-guide', role: 'group', 'aria-label': '진단과 확인' });
  const transport = h('div', { class: 'st-transport' }, ctx.transport());
  const main = h('div', { class: 'st-main' }, display, transport, tasks);
  const el = h('div', { class: 'st-scene', 'data-scene': 'a06', 'data-layout': 'wide', 'data-mission': mission?.id ?? '' }, tabs, main, guide, bench);

  function render(v) {
    G.swap(tabs, G.widgets.a06Tabs(v, api, { container: document.getElementById('learn') }));
    G.swap(tasks, G.taskList(plain(v), { format }));
    G.swap(guide, [G.widgets.a06Panel(v, api), G.checkPanel(v, api), G.hintPanel(v, api), G.principlePanel(v)]);
  }

  function flash() {
    if (ctx.reduced()) return;
    display.classList.remove('a6-flash');
    void display.offsetWidth;   // 같은 깜빡임을 처음부터(A ↔ B가 바뀔 때 한 번)
    display.classList.add('a6-flash');
  }
  display.addEventListener('animationend', event => { if (event.animationName === 'a6-flash') display.classList.remove('a6-flash'); });

  return {
    el,
    render,
    values(id) {
      const v = api.view();
      for (const [key, part] of faders) if (!id || key === id) part.sync(v);
      readKnobs(v);
      if (viz.pitch) {
        // 손잡이를 바꾸면 B 정지 그림은 옛 소리가 되므로 지우고, 예상 궤적을 새로 그린다.
        if (!id || PITCH_IDS.has(id)) viz.pitch.setStatic(null);
        viz.pitch.setRange(Math.abs(knob.depth));
      }
      viz.env?.sync();
    },
    playState(v) {
      const p = v.playing;
      keepViz = Boolean(p && p.phase !== 'loading');
      const kind = keepViz ? p.kind : null;
      lastKind = p?.kind ?? null;
      const side = kind === 'A' ? 'A' : kind ? 'B' : '';
      if (side !== display.dataset.who) {
        if (side && display.dataset.who) flash();
        display.dataset.who = side;
      }
      if (kind !== 'A') clearOverlay();
      if (kind === 'once' || kind === 'hold') viz.pitch?.setStatic(null);   // 실제로 울리는 내 소리를 그린다
      if (keepViz) {
        display.dataset.state = kind === 'A' || kind === 'B' ? 'compare' : 'live';
        display.dataset.heard = 'true';
        runViz();
      }
      for (const part of faders.values()) part.sync(v);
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
      if (lastKind === 'A') {
        overlay = true;
        viz.env?.setTargets([{ outline: f.outline, label: 'A' }]);
        viz.pitch?.setTargetTrace(entry.render);
      } else {
        viz.env?.setOutline(f.outline, hold, { attack: f.attack, tail: f.tail, heldAtOff: f.heldAtOff });
        viz.pitch?.setStatic(entry.render);
      }
      runViz();
    },
    outline(outline, hold, metrics) { viz.env?.setOutline(outline, hold, metrics); },
    targets(targetList) { fixed.targets = targetList; if (!overlay) viz.env?.setTargets(targetList); },
    targetTrace(render) { fixed.trace = render; if (!overlay) viz.pitch?.setTargetTrace(render); },
    wantsOutline() { return Boolean(viz.env); },
    focusParam(id) {
      const part = faders.get(id);
      if (!part) return false;
      const cellId = cellOf(id);
      if (columns.get(cellId)?.el.dataset.open === 'false') setOpen(cellId, true);
      part.focus(); part.pulse();
      return true;
    },
    refused() { /* 작업대에는 강조 손잡이만 있다 */ },
    focusResult() {
      const box = guide.querySelector('.st-check .g-result');
      if (!box || !box.textContent) return;
      const r = box.getBoundingClientRect();
      if (r.bottom > innerHeight - 120 || r.top < 0) box.scrollIntoView({ block: 'center', behavior: ctx.reduced() ? 'auto' : 'smooth' });
    },
    destroy() {
      dead = true;
      clearTimeout(vizStop);
      for (const part of faders.values()) part.destroy();
      faders.clear();
      viz.scope?.destroy(); viz.env?.destroy(); viz.pitch?.destroy(); lamps.destroy();
      viz.scope = viz.env = viz.pitch = null;
    }
  };
}
