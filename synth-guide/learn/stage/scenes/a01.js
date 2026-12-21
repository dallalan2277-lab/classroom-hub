// a01 한 기계, 세 소리 — "아직 색이 없는 첫 소리".
// 화면: 큰 파형 한 장. 이 단계에는 지도 칸이 없으므로 선은 칸 색이 아니라 화면 글자색이다(색은 다음 단계부터 생긴다).
//   오른쪽 위 측정값 둘(음높이 이동 · 진폭), 아래 크기 등불.
// 갑판: 음높이 이동 · 진폭(전체 크기) 손잡이 둘을 화면 아래 좌우로. 잡는 동안 파형에 그 값이 가리키는 치수선
//   (음높이 = 물결 한 개의 폭, 진폭 = 물결 높이)이 나타난다. 재생 묶음은 화면과 갑판 사이 가운데.
// 안내: 할 일 01 → 02 → 03 가로 세 칸(넓은 화면), 그 아래 힌트 · 원리 정리.

import { createScope } from '../../visualizers.js';
import { createLevelLamps } from '../../viz-lab.js';
import { h, fader } from '../kit.js';
import * as G from '../guide.js';

const PITCH = 'oscillator_pitch_offset', AMP = 'amplitude';
const NUM = /^(-?[\d.]+)\s*(.*)$/;

export function create(ctx) {
  const { step: s, api } = ctx;
  const format = ctx.formatValue;
  let dead = false;

  // ------------------------------------------------------------ 화면
  const canvas = h('canvas', { class: 'st-canvas st-canvas-scope' });
  const lampRow = h('div', { class: 'st-lamps', 'aria-hidden': 'true' });
  const readPitch = readout('음높이 이동', PITCH), readAmp = readout('진폭', AMP);
  const display = h('div', { class: 'st-display', role: 'group', 'aria-label': '소리 화면', 'data-state': 'idle', 'data-count': '1' },
    h('div', { class: 'st-screens' },
      h('div', { class: 'st-screen', 'data-viz': 'scope' },
        h('p', { class: 'st-screen-label', text: '파형' }),
        h('div', { class: 'st-readouts d1-readouts', 'aria-hidden': 'true' }, readPitch.el, readAmp.el),
        h('div', { class: 'st-canvas-wrap' }, canvas))),
    h('div', { class: 'st-display-foot' },
      h('p', { class: 'st-idle-note', text: '▶ 한 번 듣기를 누르면 여기에 소리가 보여요' }), lampRow));

  let hasNode = Boolean(ctx.analyser());
  const scope = createScope(canvas, { analyser: ctx.analyser() ?? null, reduced: ctx.reduced(), hint: '' });
  const lamps = createLevelLamps(lampRow, { analyser: ctx.analyser, count: 12, reduced: ctx.reduced() });

  // 분석기는 첫 소리 뒤에야 생길 수 있다.
  function attach() {
    if (hasNode) return;
    const node = ctx.analyser();
    if (!node) return;
    scope.setAnalyser(node);
    hasNode = true;
  }
  let running = false, keep = false, stopTimer = 0;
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

  // ------------------------------------------------------------ 갑판: 두 손잡이(칸 색 없이 잉크색)
  let grabbed = null;
  function onGrab(on, id) {
    if (on) grabbed = id;
    else if (grabbed === id) grabbed = null;
    scope.setMeasure(grabbed === PITCH ? 'period' : grabbed === AMP ? 'height' : null);
    display.toggleAttribute('data-grab', Boolean(grabbed));
    readPitch.el.toggleAttribute('data-grab', grabbed === PITCH);
    readAmp.el.toggleAttribute('data-grab', grabbed === AMP);
  }
  const faders = new Map();
  for (const id of [PITCH, AMP]) faders.set(id, fader({ id, api, cell: null, onGrab }));
  const deck = h('div', { class: 'st-deck', role: 'group', 'aria-label': '이 단계의 손잡이' }, [...faders.values()].map(part => part.el));

  // ------------------------------------------------------------ 안내
  const guide = h('div', { class: 'st-guide', role: 'group', 'aria-label': '할 일' });
  const focusTo = id => { if (!focusParam(id)) ctx.focusBoard(id); };
  function parts(v) {
    return [
      G.taskList(v, { onChip: focusTo, now: v.stepMemo?.played ? 2 : 1, format }),
      h('div', { class: 'd1-after' }, G.checkPanel(v, api), G.hintPanel(v, api), G.principlePanel(v))
    ];
  }

  const transport = h('div', { class: 'st-transport' }, ctx.transport());
  const main = h('div', { class: 'st-main' }, display, transport, deck);
  const el = h('div', { class: 'st-scene', 'data-scene': 'a01', 'data-layout': 'wide' }, main, guide);

  function readout(name, id) {
    const num = h('b'), unit = h('small');
    const node = h('p', { class: 'd1-ro', 'data-param': id }, h('span', { class: 'd1-ro-name', text: name }), h('span', { class: 'd1-ro-num' }, num, unit));
    return {
      el: node,
      set(value) {
        let text = format(id, value).trim();
        if (/^-0(\.0+)?(?![\d.])/.test(text)) text = text.slice(1);   // '-0.00 st' → '0.00 st'
        const m = NUM.exec(text);
        num.textContent = m ? m[1] : text;
        unit.textContent = m ? m[2] : '';
      }
    };
  }
  function paintReadouts(v) {
    readPitch.set(v.values[PITCH] ?? 0);
    readAmp.set(v.values[AMP] ?? 0);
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
      G.syncChips(guide, v, id, format);
    },
    playState(v) {
      const p = v.playing;
      keep = Boolean(p && p.phase !== 'loading');
      if (keep) {
        display.dataset.state = 'live';
        display.dataset.heard = 'true';
        runViz();
      }
      for (const part of faders.values()) part.sync(v);
    },
    telemetry(data) {
      if (data.note != null || (data.amp && data.amp.stage !== 'idle')) runViz();
    },
    reference() { runViz(); },
    wantsOutline() { return false; },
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
      scope.destroy(); lamps.destroy();
      for (const part of faders.values()) part.destroy();
      faders.clear();
    }
  };
}
