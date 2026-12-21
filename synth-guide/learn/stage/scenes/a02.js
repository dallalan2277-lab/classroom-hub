// a02 ① 재료 — "세 재료가 나란한 믹서".
// 화면: 두 칸 — 왼쪽 파형, 오른쪽 높은 성분(필터 곡선 없음). 색은 ① 재료의 파랑.
//   가린 소리(X·Y·Z, 재료 맞히기의 X)가 재생되는 동안과 그 뒤 다음 재생 전까지 두 그래프 모두 '가린 소리'(빗금)로 둔다.
//   기준 소리(사각파·톱니파)와 재료 바꾸기는 가리지 않는다.
// 갑판: 재료 세 줄(채널). 채널마다 모양 표 · 이름 · 듣기(= 재료 바꾸기, api.material) · 세로 손잡이(그 재료의 진폭).
//   그 재료의 진폭이 0보다 크면 모양 표가 켜진다. 사각파 모양 표는 펄스 폭을 따른다.
// 안내: 할 일 → 가린 소리 X·Y·Z 낱말 → 재료 맞히기 → 힌트 → 원리 정리('재료 바꾸기' 묶음은 채널 듣기 단추가 대신한다).

import * as C from '../../curriculum.js';
import { createScope } from '../../visualizers.js';
import { createSpectrum, createWaveGlyph, createLevelLamps } from '../../viz-lab.js';
import { h, btn, icon, fader } from '../kit.js';
import * as G from '../guide.js';

const CHANNELS = [
  { key: 'pulse', id: 'oscillator_pulse_amplitude' },
  { key: 'saw', id: 'oscillator_saw_amplitude' },
  { key: 'noise', id: 'oscillator_noise_amplitude' }
];
const MASK = '가린 소리';

export function create(ctx) {
  const { step: s, api } = ctx;
  const format = ctx.formatValue;
  const hiddenKinds = new Set([...s.hidden.labels, 'x']);
  let dead = false;

  // ------------------------------------------------------------ 화면(파형 | 높은 성분)
  const scopeCanvas = h('canvas', { class: 'st-canvas st-canvas-scope' });
  const specCanvas = h('canvas', { class: 'st-canvas st-canvas-spectrum' });
  const lampRow = h('div', { class: 'st-lamps', 'aria-hidden': 'true' });
  const screen = (kind, name, canvas) => h('div', { class: 'st-screen', 'data-viz': kind },
    h('p', { class: 'st-screen-label', text: name }), h('div', { class: 'st-canvas-wrap' }, canvas));
  const display = h('div', { class: 'st-display', role: 'group', 'aria-label': '소리 화면', 'data-state': 'idle', 'data-count': '2' },
    h('div', { class: 'st-screens' }, screen('scope', '파형', scopeCanvas), screen('spectrum', '높은 성분', specCanvas)),
    h('div', { class: 'st-display-foot' },
      h('p', { class: 'st-idle-note', text: '▶ 한 번 듣기를 누르면 여기에 소리가 보여요' }), lampRow));

  let hasNode = Boolean(ctx.analyser());
  const scope = createScope(scopeCanvas, { analyser: ctx.analyser() ?? null, reduced: ctx.reduced(), hint: '' });
  const spectrum = createSpectrum(specCanvas, { analyser: ctx.analyser, reduced: ctx.reduced(), curve: false });
  const lamps = createLevelLamps(lampRow, { analyser: ctx.analyser, count: 12, reduced: ctx.reduced() });

  function attach() {
    if (hasNode) return;
    const node = ctx.analyser();
    if (!node) return;
    scope.setAnalyser(node);
    hasNode = true;
  }
  let running = false, keep = false, masked = false, stopTimer = 0;
  // 가림은 가린 소리가 시작될 때 켜고, 가리지 않는 소리가 시작될 때만 끈다(끝난 뒤에도 정답 모양이 남지 않게).
  function setMask(on) {
    if (on === masked) return;
    masked = on;
    scope.setMask(on, MASK);
    spectrum.setMask(on, MASK);
  }
  function runViz() {
    if (dead) return;
    attach();
    if (!running) { scope.start(); spectrum.start(); lamps.start(); running = true; }
    clearTimeout(stopTimer);
    stopTimer = setTimeout(stopViz, 500);
  }
  function stopViz() {
    if (dead) return;
    if (keep) { stopTimer = setTimeout(stopViz, 500); return; }
    running = false;
    scope.stop(); spectrum.stop(); lamps.stop();
    display.dataset.state = masked ? 'mask' : 'idle';
  }

  // ------------------------------------------------------------ 갑판: 재료 세 줄
  const faders = new Map(), channels = [];
  const first = api.view();
  for (const { key, id } of CHANNELS) {
    const name = s.materials.find(item => item.key === key)?.label ?? key;
    const full = C.PARAM_LABELS[id] ?? id;
    const glyphCanvas = h('canvas', { class: 'd1-glyph' });
    const glyph = createWaveGlyph(glyphCanvas, { shape: key, width: pulseWidth(first), cycles: 2, active: (first.values[id] ?? 0) > 0 });
    const listen = btn({
      class: 'k-btn d1-listen', k: 'mat-' + key, 'aria-pressed': String(first.stepMemo?.material === key),
      'aria-label': name + ' 듣기(재료 바꾸기)', onclick: () => api.material(key)
    }, icon('play', { size: 18 }), h('span', { text: '듣기' }));
    const part = fader({ id, api, orient: 'v', cell: ctx.cellOf(id), label: '진폭(재료 양)' });
    // 보이는 이름은 채널 안에서 짧게, 보조 기술에는 겹 이름 전체를 들려준다.
    part.el.querySelector('[role="slider"]')?.setAttribute('aria-label', full);
    part.el.querySelector('[data-k^="minus-"]')?.setAttribute('aria-label', full + ' 조금 내리기');
    part.el.querySelector('[data-k^="plus-"]')?.setAttribute('aria-label', full + ' 조금 올리기');
    const strip = h('div', { class: 'd1-ch', role: 'group', 'aria-label': name, 'data-key': key, 'data-on': String((first.values[id] ?? 0) > 0) },
      h('div', { class: 'd1-ch-head' }, glyphCanvas, h('p', { class: 'd1-ch-name', text: name })),
      listen, part.el);
    faders.set(id, part);
    channels.push({ key, id, glyph, listen, strip });
  }
  const deck = h('div', { class: 'st-deck d1-mixer', role: 'group', 'aria-label': '재료 세 가지' }, channels.map(ch => ch.strip));

  function pulseWidth(v) { return ((v.values.oscillator_pulse_width ?? 0) + 1) / 2; }   // 엔진 −1..1 → 0..1
  function paintChannels(v) {
    for (const ch of channels) {
      const on = (v.values[ch.id] ?? 0) > 0;
      ch.glyph.setActive(on);
      if (ch.key === 'pulse') ch.glyph.setWidth(pulseWidth(v));
      ch.strip.dataset.on = String(on);
      const pressed = String(v.stepMemo?.material === ch.key);
      if (ch.listen.getAttribute('aria-pressed') !== pressed) ch.listen.setAttribute('aria-pressed', pressed);
    }
  }

  // ------------------------------------------------------------ 안내
  const guide = h('div', { class: 'st-guide', role: 'group', 'aria-label': '할 일' });
  const focusTo = id => { if (!focusParam(id)) ctx.focusBoard(id); };
  function parts(v) {
    const W = G.widgets;
    return [
      G.taskList(v, { onChip: focusTo, format }),
      W.a02Hidden(v, api), W.a02Abx(v, api),
      G.checkPanel(v, api), G.hintPanel(v, api), G.principlePanel(v)
    ];
  }

  const transport = h('div', { class: 'st-transport' }, ctx.transport());
  const main = h('div', { class: 'st-main' }, display, transport, deck);
  const el = h('div', { class: 'st-scene', 'data-scene': 'a02', 'data-layout': 'split' }, main, guide);

  function focusParam(id) {
    const part = faders.get(id);
    if (!part) return false;
    part.focus(); part.pulse();
    return true;
  }

  return {
    el,
    render(v) {
      G.swap(guide, parts(v));
      paintChannels(v);
    },
    values(id) {
      const v = api.view();
      for (const [key, part] of faders) if (!id || key === id) part.sync(v);
      paintChannels(v);
      G.syncChips(guide, v, id, format);
    },
    playState(v) {
      const p = v.playing;
      // 가린 소리는 불러오는 순간부터 가린다. 재생이 끝나도(p = null) 가림은 그대로 둔다.
      if (p?.kind) setMask(hiddenKinds.has(p.kind));
      keep = Boolean(p && p.phase !== 'loading');
      if (p?.kind && masked) display.dataset.state = 'mask';
      if (keep) {
        if (!masked) display.dataset.state = 'live';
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
      scope.destroy(); spectrum.destroy(); lamps.destroy();
      for (const ch of channels) ch.glyph.destroy();
      for (const part of faders.values()) part.destroy();
      faders.clear();
    }
  };
}
