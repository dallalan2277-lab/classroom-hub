// a04 ③ 모양 — "가로가 시간인 긴 화면".
// 화면: 위에 얇은 파형, 아래에 주인공 시간 막대(크기 모양: 가로 = 실제 시간, 누르는 동안 / 뗀 뒤 구간).
//   측정값 = 어택 · 릴리스(민트). 시간 막대의 오르는 끝점 · 꼬리 끝점을 끌면 그 손잡이 값이 바뀐다.
//   A(탁) · B(피어남) 윤곽은 늘 점선, 내 소리 윤곽은 채움. A·B가 울리는 동안에는 그 소리의 실제 윤곽이 채움 자리에 오고,
//   끝나면 내 소리 윤곽으로 돌아온다.
// 갑판: 어택(시작 시간)은 모양의 오르는 쪽 아래 왼편, 릴리스(여운)는 꼬리 아래 오른편. 두 칸의 경계 = 손 뗀 순간.
// 안내: 할 일 → 먼저 예측 → 확인 → 힌트 → 원리 정리.

import * as C from '../../curriculum.js';
import { createScope, createEnvelopeBar } from '../../visualizers.js';
import { createLevelLamps } from '../../viz-lab.js';
import { h, fader } from '../kit.js';
import * as G from '../guide.js';

const ATK = 'amplitude_envelope_attack', REL = 'amplitude_envelope_release';
const WINDOW = 5;   // 시간 막대의 가로 길이(초). visualizers.js의 ENV_SECONDS와 같다.
const NUM = /^(-?[\d.]+)\s*(.*)$/;

export function create(ctx) {
  const { step: s, api } = ctx;
  const format = ctx.formatValue;
  const values = api.view().values;   // 컨트롤러의 학습 값(같은 객체가 계속 바뀐다)
  const hold = s.eval?.hold ?? 2;
  let dead = false;

  // ------------------------------------------------------------ 화면
  const scopeCanvas = h('canvas', { class: 'st-canvas st-canvas-scope' });
  const envCanvas = h('canvas', { class: 'st-canvas st-canvas-env' });
  const lampRow = h('div', { class: 'st-lamps', 'aria-hidden': 'true' });
  const readAtk = readout('어택', ATK), readRel = readout('릴리스', REL);
  const display = h('div', { class: 'st-display', role: 'group', 'aria-label': '소리 화면', 'data-state': 'idle', 'data-count': '2' },
    h('div', { class: 'st-screens' },
      h('div', { class: 'st-screen', 'data-viz': 'scope' },
        h('p', { class: 'st-screen-label', text: '파형' }),
        h('div', { class: 'st-canvas-wrap' }, scopeCanvas)),
      h('div', { class: 'st-screen', 'data-viz': 'env' },
        h('p', { class: 'st-screen-label', text: '크기 모양 · 가로는 시간' }),
        h('div', { class: 'st-readouts d1-readouts', 'aria-hidden': 'true' }, readAtk.el, readRel.el),
        h('div', { class: 'st-canvas-wrap' }, envCanvas))),
    h('div', { class: 'st-display-foot' },
      h('p', { class: 'st-idle-note', text: '▶ 한 번 듣기를 누르면 여기에 소리가 보여요' }), lampRow));

  // 화면의 끝점 끌기: 한 프레임에 한 번만 값을 보낸다.
  const faders = new Map();
  const pending = new Map();
  let handleRaf = 0;
  function flushHandles() {
    if (handleRaf) cancelAnimationFrame(handleRaf);
    handleRaf = 0;
    if (dead) return;
    const list = [...pending];
    pending.clear();
    for (const [id, ms] of list) api.setControl(id, ms);
  }
  function onHandle(id, ms, phase) {
    faders.get(id)?.setGrab(phase !== 'end');
    pending.set(id, ms);
    if (phase === 'end') flushHandles();
    else if (!handleRaf) handleRaf = requestAnimationFrame(() => { handleRaf = 0; flushHandles(); });
  }

  let hasNode = Boolean(ctx.analyser());
  const scope = createScope(scopeCanvas, { analyser: ctx.analyser() ?? null, reduced: ctx.reduced(), hint: '', captions: false });
  const env = createEnvelopeBar(envCanvas, {
    reduced: ctx.reduced(), handles: { attack: true, release: true }, hold, onHandle,
    values: () => ({
      attack: values[ATK], decay: values.amplitude_envelope_decay,
      sustain: values.amplitude_envelope_sustain, release: values[REL]
    }),
    limits: { [REL]: C.LEARN_LIMITS[REL] }
  });
  const lamps = createLevelLamps(lampRow, { analyser: ctx.analyser, count: 12, reduced: ctx.reduced() });

  function attach() {
    if (hasNode) return;
    const node = ctx.analyser();
    if (!node) return;
    scope.setAnalyser(node);
    hasNode = true;
  }
  let running = false, keep = false, stopTimer = 0, lastNote = null;
  function runViz() {
    if (dead) return;
    attach();
    if (!running) { scope.start(); lamps.start(); running = true; }
    clearTimeout(stopTimer);
    stopTimer = setTimeout(stopViz, 500);
  }
  function stopViz() {
    if (dead) return;
    if (keep) { stopTimer = setTimeout(stopViz, 500); return; }
    running = false;
    scope.stop(); lamps.stop();
    display.dataset.state = 'idle';
  }

  // 내 소리 윤곽(컨트롤러가 미리 그려 준 것)과, A·B가 울리는 동안 잠시 보여 주는 그 소리의 윤곽.
  let mine = null, showingRef = false;
  function restoreMine() {
    if (!showingRef) return;
    showingRef = false;
    env.setOutline(mine?.outline ?? null, mine?.hold ?? hold, mine?.metrics ?? null);
  }

  // ------------------------------------------------------------ 갑판: 두 구간 아래에 자리 맞춤
  const ENDS = { [ATK]: ['바로', '천천히'], [REL]: ['바로 끝', '오래 남음'] };
  for (const id of [ATK, REL]) {
    faders.set(id, fader({ id, api, cell: ctx.cellOf(id), ends: ENDS[id], onGrab: (on, which) => grab(on, which) }));
  }
  let grabbed = null;
  function grab(on, id) {
    if (on) grabbed = id;
    else if (grabbed === id) grabbed = null;
    env.setGrab(grabbed);
    readAtk.el.toggleAttribute('data-grab', grabbed === ATK);
    readRel.el.toggleAttribute('data-grab', grabbed === REL);
  }
  const deck = h('div', { class: 'st-deck d1-split', role: 'group', 'aria-label': '이 단계의 손잡이', style: '--d1-hold: ' + hold + 'fr; --d1-rest: ' + Math.max(0.5, WINDOW - hold) + 'fr' },
    h('div', { class: 'd1-zone', 'data-zone': 'press' }, faders.get(ATK).el),
    h('div', { class: 'd1-zone', 'data-zone': 'after' }, faders.get(REL).el));

  // ------------------------------------------------------------ 안내
  const guide = h('div', { class: 'st-guide', role: 'group', 'aria-label': '할 일' });
  const focusTo = id => { if (!focusParam(id)) ctx.focusBoard(id); };
  function parts(v) {
    return [
      G.taskList(v, { onChip: focusTo, format }),
      G.predictBox(v, api, s.predict, 'MC01', s.predict.after),
      G.checkPanel(v, api), G.hintPanel(v, api), G.principlePanel(v)
    ];
  }

  const transport = h('div', { class: 'st-transport' }, ctx.transport());
  const main = h('div', { class: 'st-main' }, display, deck, transport);
  const el = h('div', { class: 'st-scene', 'data-scene': 'a04', 'data-layout': 'split' }, main, guide);

  function readout(name, id) {
    const num = h('b'), unit = h('small');
    const node = h('p', { class: 'd1-ro', 'data-param': id }, h('span', { class: 'd1-ro-name', text: name }), h('span', { class: 'd1-ro-num' }, num, unit));
    return {
      el: node,
      set(value) {
        const m = NUM.exec(format(id, value).trim());
        num.textContent = m ? m[1] : '';
        unit.textContent = m ? m[2] : '';
      }
    };
  }
  function paintReadouts(v) {
    readAtk.set(v.values[ATK] ?? 0);
    readRel.set(v.values[REL] ?? 0);
  }
  function focusParam(id) {
    const part = faders.get(id);
    if (!part) return false;
    part.focus(); part.pulse();
    return true;
  }
  paintReadouts(api.view());

  return {
    el,
    render(v) { G.swap(guide, parts(v)); },
    values(id) {
      const v = api.view();
      for (const [key, part] of faders) if (!id || key === id) part.sync(v);
      paintReadouts(v);
      if (!id || id.startsWith('amplitude_envelope_')) env.sync();
      G.syncChips(guide, v, id, format);
    },
    playState(v) {
      const p = v.playing;
      keep = Boolean(p && p.phase !== 'loading');
      if (!p || (p.kind !== 'A' && p.kind !== 'B')) restoreMine();
      if (keep) {
        display.dataset.state = p.kind === 'A' || p.kind === 'B' ? 'compare' : 'live';
        display.dataset.heard = 'true';
        runViz();
      }
      for (const part of faders.values()) part.sync(v);
    },
    telemetry(data) {
      const sounding = data.note != null || (data.amp && data.amp.stage !== 'idle');
      if (data.note != null && lastNote == null) env.noteOn(performance.now());
      if (data.note == null && lastNote != null) env.noteOff(performance.now());
      lastNote = data.note ?? null;
      env.telemetry(data);
      if (sounding) runViz();
    },
    reference(entry, refHold) {
      const f = entry.features;
      showingRef = true;
      env.setOutline(f.outline, refHold, { attack: f.attack, tail: f.tail, heldAtOff: f.heldAtOff });
      runViz();
    },
    outline(outline, outlineHold, metrics) {
      mine = { outline, hold: outlineHold, metrics };
      if (!showingRef) env.setOutline(outline, outlineHold, metrics);
    },
    targets(list) { env.setTargets(list); },
    wantsOutline() { return true; },
    focusParam,
    refused() { /* 잠긴 손잡이의 흔들림은 kit이, 알림은 컨트롤러가 맡는다 */ },
    focusResult() {
      const box = guide.querySelector('.st-check .g-result');
      if (!box || !box.textContent) return;
      const r = box.getBoundingClientRect();
      if (r.bottom > innerHeight - 120 || r.top < 0) box.scrollIntoView({ block: 'center', behavior: ctx.reduced() ? 'auto' : 'smooth' });
    },
    destroy() {
      if (dead) return;
      dead = true;
      clearTimeout(stopTimer);
      if (handleRaf) cancelAnimationFrame(handleRaf);
      pending.clear();
      scope.destroy(); env.destroy(); lamps.destroy();
      for (const part of faders.values()) part.destroy();
      faders.clear();
    }
  };
}
