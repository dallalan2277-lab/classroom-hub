// a03 ② 깎기 — "화면과 손잡이가 한 몸".
// 화면: 높은 성분 + 필터 곡선(호박). 가로축 낮은 소리 ↔ 높은 소리, 꺾이는 점을 화면에서 끌면 필터 주파수가 바뀐다.
//   오른쪽 위 측정값 = 필터 주파수.
// 갑판: 필터 주파수(깎는 위치) 손잡이 하나를 화면 바로 아래에, 화면 가로축과 같은 좌우 위치로 맞춘다
//   (손잡이 머리의 x = 꺾이는 점의 x). −·+ 단추는 이름 줄 오른쪽으로 옮겨 트랙이 화면 폭을 그대로 쓴다.
//   손잡이를 잡으면 화면 곡선이 굵어지고, 화면의 점을 끌면 손잡이도 잡힌 모양이 된다.
// 정답 위치는 그림으로 남기지 않는다: A·B와 비교 소리 1·2의 깎는 위치는 그 소리가 재생되는 동안에만 점선 표로 보인다.
// 안내: 할 일 → 먼저 예측 → 작아짐일까 어두워짐일까 → O/X → 확인 → 힌트 → 원리 정리.

import { normalize } from '../../../audio/parameters.js';
import { createSpectrum, createLevelLamps } from '../../viz-lab.js';
import { h, fader } from '../kit.js';
import * as G from '../guide.js';

const CUT = 'filter_frequency';
const NUM = /^(-?[\d.]+)\s*(.*)$/;
// 손잡이 트랙은 파라미터 전체(20 Hz ~ 20 kHz), 화면 가로축은 정규화 축 0~1(20 Hz ~ 20.48 kHz). 트랙이 덮는 몫.
const SPAN = normalize(CUT, 20000) - normalize(CUT, 20);

export function create(ctx) {
  const { step: s, api } = ctx;
  const format = ctx.formatValue;
  const values = api.view().values;   // 컨트롤러의 학습 값(같은 객체가 계속 바뀐다): 그래프가 그릴 때마다 읽는다
  let dead = false;

  // 재생되는 동안에만 보이는 그 소리의 깎는 위치(curriculum의 patch 값).
  const item = key => s.compare.items.find(it => it.key === key)?.patch;
  const MARKS = {
    A: { hz: s.ab.a.patch.filter_frequency, label: 'A 문 앞', kind: 'a' },
    B: { hz: s.ab.b.patch.filter_frequency, label: 'B 닫힌 문 너머', kind: 'b' },
    smaller: { hz: item('smaller')?.filter_frequency, label: '소리 1', kind: 'a' },
    darker: { hz: item('darker')?.filter_frequency, label: '소리 2', kind: 'b' }
  };

  // ------------------------------------------------------------ 화면
  const canvas = h('canvas', { class: 'st-canvas st-canvas-spectrum' });
  const lampRow = h('div', { class: 'st-lamps', 'aria-hidden': 'true' });
  const num = h('b'), unit = h('small');
  const display = h('div', { class: 'st-display', role: 'group', 'aria-label': '소리 화면', 'data-state': 'idle', 'data-count': '1' },
    h('div', { class: 'st-screens' },
      h('div', { class: 'st-screen', 'data-viz': 'spectrum' },
        h('p', { class: 'st-screen-label', text: '높은 성분 · 필터가 깎는 자리' }),
        h('div', { class: 'st-readouts d1-readouts', 'aria-hidden': 'true' },
          h('p', { class: 'd1-ro' }, h('span', { class: 'd1-ro-name', text: '필터 주파수' }), h('span', { class: 'd1-ro-num' }, num, unit))),
        h('div', { class: 'st-canvas-wrap' }, canvas))),
    h('div', { class: 'st-display-foot' },
      h('p', { class: 'st-idle-note', text: '▶ 한 번 듣기를 누르면 여기에 소리가 보여요' }), lampRow));

  // 화면의 점 끌기: 한 프레임에 한 번만 값을 보낸다.
  let part = null, pendingHz = null, cutRaf = 0;
  function flushCut() {
    if (cutRaf) cancelAnimationFrame(cutRaf);
    cutRaf = 0;
    if (pendingHz == null || dead) return;
    const hz = pendingHz;
    pendingHz = null;
    api.setControl(CUT, hz);
  }
  function onCutoff(hz, phase) {
    part?.setGrab(phase !== 'end');
    pendingHz = hz;
    if (phase === 'end') flushCut();
    else if (!cutRaf) cutRaf = requestAnimationFrame(() => { cutRaf = 0; flushCut(); });
  }
  const spectrum = createSpectrum(canvas, {
    analyser: ctx.analyser, reduced: ctx.reduced(), values: () => values,
    curve: true, editable: true, onCutoff, axisWords: ['낮은 소리', '높은 소리']
  });
  const lamps = createLevelLamps(lampRow, { analyser: ctx.analyser, count: 12, reduced: ctx.reduced() });

  let running = false, keep = false, stopTimer = 0, shownMark = null;
  function runViz() {
    if (dead) return;
    if (!running) { spectrum.start(); lamps.start(); running = true; }
    clearTimeout(stopTimer);
    stopTimer = setTimeout(stopViz, 500);
  }
  function stopViz() {
    if (dead) return;
    if (keep) { stopTimer = setTimeout(stopViz, 500); return; }
    running = false;
    spectrum.stop(); lamps.stop();
    display.dataset.state = 'idle';
  }
  function showMark(mark) {
    if (mark === shownMark) return;
    shownMark = mark;
    spectrum.setMarks(mark && Number.isFinite(mark.hz) ? [mark] : []);
  }

  // ------------------------------------------------------------ 갑판: 화면 가로축에 맞춘 손잡이 하나
  part = fader({ id: CUT, api, cell: ctx.cellOf(CUT), ends: ['먹먹하게', '밝게'], onGrab: on => spectrum.setGrab(on) });
  const deck = h('div', { class: 'st-deck d1-under', role: 'group', 'aria-label': '이 단계의 손잡이' }, part.el);
  const track = part.el.querySelector('.k-fader-track');

  // 트랙 안쪽 여백을 화면 가로축 끝(20 Hz · 20 kHz)의 실제 x에 맞춘다. 크기가 바뀔 때만 읽는다.
  let alignRaf = 0;
  function align() {
    alignRaf = 0;
    if (dead || !track) return;
    const c = canvas.getBoundingClientRect(), t = track.getBoundingClientRect();
    if (!(c.width > 0) || !(t.width > 0)) return;
    const ax = spectrum.axis();
    const left = c.left + ax.left, right = left + (ax.right - ax.left) * SPAN;
    part.el.style.setProperty('--k-pad-a', (left - t.left).toFixed(2) + 'px');
    part.el.style.setProperty('--k-pad-b', (t.right - right).toFixed(2) + 'px');
  }
  const queueAlign = () => { if (!alignRaf && !dead) alignRaf = requestAnimationFrame(align); };
  const sizes = typeof ResizeObserver === 'function' ? new ResizeObserver(queueAlign) : null;
  sizes?.observe(canvas);
  if (track) sizes?.observe(track);

  // ------------------------------------------------------------ 안내
  const guide = h('div', { class: 'st-guide', role: 'group', 'aria-label': '할 일' });
  const focusTo = id => { if (!focusParam(id)) ctx.focusBoard(id); };
  function parts(v) {
    const W = G.widgets;
    return [
      G.taskList(v, { onChip: focusTo, format }),
      G.predictBox(v, api, s.predict, 'A03', W.a03After(v)), W.a03Compare(v, api), W.a03Ox(v, api),
      G.checkPanel(v, api), G.hintPanel(v, api), G.principlePanel(v)
    ];
  }

  const transport = h('div', { class: 'st-transport' }, ctx.transport());
  const main = h('div', { class: 'st-main' }, display, deck, transport);
  const el = h('div', { class: 'st-scene', 'data-scene': 'a03', 'data-layout': 'split' }, main, guide);

  function paintReadout(v) {
    const m = NUM.exec(format(CUT, v.values[CUT]).trim());
    num.textContent = m ? m[1] : '';
    unit.textContent = m ? m[2] : '';
  }
  function focusParam(id) {
    if (id !== CUT) return false;
    part.focus(); part.pulse();
    return true;
  }
  paintReadout(api.view());

  return {
    el,
    render(v) { G.swap(guide, parts(v)); },
    values(id) {
      const v = api.view();
      if (!id || id === CUT) { part.sync(v); paintReadout(v); }
      if (!id || id === CUT || id === 'filter_resonance') spectrum.sync();
      G.syncChips(guide, v, id, format);
    },
    playState(v) {
      const p = v.playing;
      keep = Boolean(p && p.phase !== 'loading');
      showMark(keep ? MARKS[p.kind] ?? null : null);
      if (keep) {
        display.dataset.state = p.kind === 'A' || p.kind === 'B' ? 'compare' : 'live';
        display.dataset.heard = 'true';
        runViz();
      }
      part.sync(v);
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
      if (cutRaf) cancelAnimationFrame(cutRaf);
      if (alignRaf) cancelAnimationFrame(alignRaf);
      sizes?.disconnect();
      spectrum.destroy(); lamps.destroy();
      part.destroy();
    }
  };
}
