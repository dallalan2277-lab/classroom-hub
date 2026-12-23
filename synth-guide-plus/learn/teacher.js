// 소리 실험실 교사 도구(?교사 · ?teacher 에서만 ui.js가 불러온다. 학생 화면 DOM에는 만들지 않는다).
// - 단계 자유 이동, 단계별 칠판 시범(한 번 누르기), A04 '탁의 비밀' 임시 잠금 해제,
//   A05 사이렌 한 번에 만들기, A06 목표 소리로 맞추기 · 목표 특성 보기 · 관찰 기준,
//   칠판 모드(큰 글씨 · 도크 펼침 고정 · 전체 화면 · Esc로 끔, 기기에 저장 안 함).
// - 소리·값은 모두 controller의 api(loadDemoPatch · play · setTempUnlock · getMissionTarget · go)로만 바꾼다.
// - 판정 기록은 교사 키(teacher:synth_plus_learn_v1)에만 남는다(classroom.js가 분리).

import * as C from './curriculum.js';
import { EVAL, renderPatchAsync, extractFeatures } from './audio-eval.js';
import { createEnvelopeBar, createPitchLine } from './visualizers.js';
import { formatValue } from '../audio/parameters.js';

const pad2 = n => String(n).padStart(2, '0');
const OBSERVE = [
  'A·B를 번갈아 듣는가',
  '고른 차이(진단)와 만진 칸이 맞는가',
  '안내를 본 뒤 손잡이 방향을 바꾸는가'
];
const SIREN_PATCH = { oscillator_pitch_offset_lfo_amount: 12, lfo_frequency: 0.7 };

function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value == null || value === false) continue;
    if (key === 'class') el.className = value;
    else if (key === 'text') el.textContent = value;
    else if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : String(kid));
  return el;
}
const btn = (props, ...kids) => h('button', { type: 'button', class: 'ld-btn lt-btn', ...props }, ...kids);
const stepLabel = s => (s.kind === 'core' ? pad2(s.no) : 'R' + s.no) + ' ' + s.shortTitle;
const fmt = (n, digits = 2) => Number.isFinite(n) ? String(Number(n.toFixed(digits))) : '—';

export function mountTeacherTools({ root, api, board }) {
  const slot = root?.querySelector('.learn-teacher-slot');
  if (!slot || slot.dataset.mounted) return null;
  slot.dataset.mounted = '1';

  const state = {
    stepId: null, missionId: null,
    unlock: false,          // A04 '탁의 비밀'
    showTarget: false,      // A06 목표 특성 보기(꺼진 채 시작)
    blackboard: false, fsByUs: false, prevCollapsed: null
  };
  const targetCache = new Map();   // missionId → Promise<{ render, features } | null>
  let targetViz = [];

  // ------------------------------------------------------------ 머리 오른쪽(작은 도구)
  const select = h('select', { class: 'lt-select', id: 'lt-step', 'aria-describedby': 'lt-step-help' },
    h('optgroup', { label: '1차시 단계' }, C.STEPS.filter(s => s.kind === 'core').map(s => h('option', { value: s.id, text: stepLabel(s) }))),
    h('optgroup', { label: '더 해 보기' }, C.STEPS.filter(s => s.kind === 'recipe').map(s => h('option', { value: s.id, text: stepLabel(s) }))));
  select.addEventListener('change', () => { if (select.value && select.value !== state.stepId) api.go(select.value); });
  const boardBtn = btn({ class: 'ld-btn lt-btn lt-board', 'aria-pressed': 'false', onclick: () => setBlackboard(!state.blackboard) }, '칠판 모드');
  slot.append(h('div', { class: 'lt-bar', role: 'group', 'aria-label': '교사 도구' },
    h('span', { class: 'lt-badge', text: '교사' }),
    h('label', { class: 'lt-field', for: 'lt-step' }, h('span', { class: 'lt-field-name', text: '단계 이동' }), select),
    h('span', { id: 'lt-step-help', class: 'sr-only', text: '진도와 상관없이 어느 단계로든 바로 가요.' }),
    boardBtn));

  // ------------------------------------------------------------ 도크 머리 아래(칠판 시범 판)
  const panel = h('section', { class: 'lt-panel', 'aria-label': '칠판 시범 도구' });
  const status = h('p', { class: 'lt-status', role: 'status', 'aria-live': 'polite' });
  const head = root.querySelector('.ld-head');
  if (head) head.after(panel); else root.prepend(panel);

  // 칠판 모드에서만 보이는 한 줄 안내(학생 기기에서 할 일)
  const banner = h('p', { class: 'lt-banner', hidden: true });
  root.prepend(banner);

  // ------------------------------------------------------------ 동작
  function say(text) { status.textContent = text; }
  function demo(item) {
    api.loadDemoPatch(item.patch);
    api.play('once', { hold: item.hold ?? 2 });
    say(item.label + ' 소리를 불러와 ' + (item.hold ?? 2) + '초 들려줘요. 손잡이 값도 이 소리로 바뀌었어요.');
  }
  function setUnlock(on) {
    const s = C.getStep(state.stepId);
    state.unlock = Boolean(on);
    api.setTempUnlock(state.unlock ? (s?.teacher?.unlock ?? []) : []);
  }
  function siren() {
    api.loadDemoPatch({ ...api.view().values, ...SIREN_PATCH });
    api.play('once', { hold: 4 });
    say('음높이 저주파 변조량 12 st · LFO 주파수 0.7 Hz로 맞추고 4초 들려줘요.');
  }
  function matchTarget() {
    const v = api.view();
    const target = api.getMissionTarget(v.missionId);
    if (!target) return;
    api.loadDemoPatch(target);
    say('내 소리(B)를 ' + v.mission.neutralTitle + '의 목표 값으로 맞췄어요. A·B를 번갈아 들려주며 해설해 보세요. (교사 기기에만 적용)');
  }

  function demoRow(s) {
    let demos = s.teacher?.demos ?? [];
    if (s.id === 'a06') demos = [];                              // 미션은 아래 '목표 소리로 맞추기'로
    if (s.id === 'a05') demos = demos.filter(d => d.preset);     // 학습용 사이렌은 '한 번에 만들기'가 대신
    const row = h('div', { class: 'lt-row' });
    for (const item of demos) row.append(btn({ onclick: () => demo(item) }, '▶ ' + item.label));
    if (s.id === 'a01') row.append(btn({ class: 'ld-btn lt-btn lt-quiet', onclick: () => { api.play('once'); say('지금 손잡이 값으로 기준음을 들려줘요.'); } }, '기준음 다시 듣기'));
    if (s.id === 'a05') row.append(btn({ onclick: siren }, '사이렌 한 번에 만들기', h('small', { text: ' 12 st · 0.7 Hz' })));
    if (s.id === 'a04' && s.teacher?.unlock?.length) {
      const names = s.teacher.unlock.map(id => C.PARAM_LABELS[id] ?? id).join(' · ');
      row.append(btn({
        class: 'ld-btn lt-btn lt-toggle', 'aria-pressed': String(state.unlock),
        onclick: () => { setUnlock(!state.unlock); render(); say(state.unlock ? names + ' 손잡이를 잠시 풀었어요. 다른 단계로 가면 다시 잠겨요.' : '다시 잠갔어요.'); }
      }, state.unlock ? '탁의 비밀: 풀림(다시 잠그기)' : '탁의 비밀: 디케이·서스테인 풀기'));
    }
    return row.childElementCount ? row : null;
  }

  function missionBlock(v) {
    const mission = v.mission;
    if (!mission) return null;
    const box = h('div', { class: 'lt-mission' },
      h('div', { class: 'lt-row' },
        btn({ onclick: matchTarget }, '목표 소리로 맞추기', h('small', { text: ' (해설용)' })),
        btn({
          class: 'ld-btn lt-btn lt-toggle', 'aria-pressed': String(state.showTarget), 'aria-controls': 'lt-target',
          onclick: () => { state.showTarget = !state.showTarget; render(); }
        }, state.showTarget ? '목표 특성 숨기기' : '목표 특성 보기')),
      h('div', { class: 'lt-observe' },
        h('p', { class: 'lt-sub', text: '관찰 기준 (' + mission.neutralTitle + ')' }),
        h('ol', null, OBSERVE.map(text => h('li', { text })))));
    const target = h('div', { class: 'lt-target', id: 'lt-target', hidden: !state.showTarget });
    box.append(target);
    if (state.showTarget) fillTarget(target, mission);
    return box;
  }

  function changedValues(mission) {
    return Object.keys(mission.target).filter(k => mission.target[k] !== mission.start[k]).map(k =>
      h('li', null, h('b', { text: C.PARAM_LABELS[k] ?? k }), ' ' + formatValue(k, mission.start[k]) + ' → ' + formatValue(k, mission.target[k])));
  }

  function measure(mission) {
    if (!targetCache.has(mission.id)) {
      const hold = C.getStep('a06')?.eval?.hold ?? EVAL.hold;
      targetCache.set(mission.id, renderPatchAsync({ ...mission.target }, { ...EVAL, hold })
        .then(render => render ? { render, features: extractFeatures(render), hold } : null, () => null));
    }
    return targetCache.get(mission.id);
  }

  function destroyTargetViz() { for (const viz of targetViz) viz.destroy?.(); targetViz = []; }

  function fillTarget(box, mission) {
    destroyTargetViz();
    const facts = h('p', { class: 'lt-facts', text: '목표 소리의 특성을 재는 중…' });
    const figs = h('div', { class: 'lt-figs' });
    box.replaceChildren(
      h('p', { class: 'lt-sub', text: '목표 값 (출발 소리와 다른 손잡이)' }),
      h('ul', { class: 'lt-values' }, changedValues(mission)),
      h('p', { class: 'lt-sub', text: '판정 문턱' }),
      h('p', { class: 'lt-traits', text: mission.teacherTraits }),
      h('p', { class: 'lt-sub', text: '목표 소리를 잰 값' }),
      facts, figs);
    measure(mission).then(entry => {
      if (!box.isConnected || state.missionId !== mission.id || !state.showTarget) return;
      if (!entry) { facts.textContent = '목표 소리를 재지 못했어요.'; return; }
      const f = entry.features;
      const move = f.move && f.move.kind !== 'none' && Math.abs(f.move.width ?? 0) >= 0.05
        ? '움직임 ' + fmt(Math.abs(f.move.width), 1) + ' 반음 · ' + fmt(f.move.rate, 1) + ' Hz'
        : '움직임 없음';
      facts.textContent = [
        '밝기 ' + Math.round(f.centroid) + ' Hz',
        '음높이 또렷함 ' + fmt(f.tonal) + (f.tonal >= 0.8 ? '(또렷)' : f.tonal <= 0.45 ? '(거의 없음)' : ''),
        f.f0Dev == null ? '기준음 못 잡음' : '기준음과 ' + fmt(f.f0Dev, 1) + ' 반음',
        '시작 ' + fmt(f.attack) + '초', '여운 ' + fmt(f.tail, 1) + '초', move
      ].join(' · ');
      const envCanvas = h('canvas', { class: 'ld-canvas ld-canvas-env lt-canvas' });
      figs.append(h('figure', { class: 'ld-figure' }, envCanvas, h('figcaption', { text: '목표 윤곽 · 크기 모양(누름 ' + entry.hold + '초)' })));
      const env = createEnvelopeBar(envCanvas, { reduced: true });
      env.setOutline(f.outline, entry.hold, { attack: f.attack, tail: f.tail, heldAtOff: f.heldAtOff });
      env.setTargets([{ outline: f.outline, label: '목표' }]);
      targetViz.push(env);
      if (mission.target.oscillator_pitch_offset_lfo_amount) {
        const pitchCanvas = h('canvas', { class: 'ld-canvas lt-canvas' });
        figs.append(h('figure', { class: 'ld-figure' }, pitchCanvas, h('figcaption', { text: '목표 윤곽 · 음높이 움직임' })));
        const pitch = createPitchLine(pitchCanvas, { reduced: true });
        pitch.setRange(Math.abs(mission.target.oscillator_pitch_offset_lfo_amount));
        pitch.setTargetTrace(entry.render);
        targetViz.push(pitch);
      }
    });
  }

  function render() {
    const v = api.view();
    const s = v.step;
    if (!s) return;
    select.value = s.id;
    const parts = [h('p', { class: 'lt-title' }, h('b', { text: '칠판 시범' }), ' · ' + stepLabel(s))];
    const row = demoRow(s);
    if (row) parts.push(row);
    parts.push(status);
    if (s.id === 'a06') parts.push(missionBlock(v));
    if (s.teacher?.note) parts.push(h('details', { class: 'lt-note' }, h('summary', { text: '교사 메모' }), h('p', { text: s.teacher.note })));
    if (!row && s.id !== 'a06' && !s.teacher?.note) parts.push(h('p', { class: 'lt-small', text: '이 단계에는 칠판 시범 단추가 없어요.' }));
    destroyTargetViz();
    panel.replaceChildren(...parts);
    banner.textContent = '';
    banner.append(h('b', { text: '학생 기기에서 할 일' }), ' · ' + stepLabel(s) + ' — ' + s.goal);
  }

  function onStep(id) {
    if (!id || id === state.stepId) return;
    // 단계를 옮기면 임시 잠금 해제는 원래대로, 목표 특성 보기는 꺼진 채로.
    if (state.unlock) { state.unlock = false; api.setTempUnlock([]); }
    state.showTarget = false;
    state.stepId = id;
    state.missionId = api.view().missionId;
    say('');
    render();
  }

  // ------------------------------------------------------------ 칠판 모드
  function setBlackboard(on) {
    on = Boolean(on);
    if (on === state.blackboard) return;
    state.blackboard = on;
    boardBtn.setAttribute('aria-pressed', String(on));
    boardBtn.textContent = on ? '칠판 모드 끄기' : '칠판 모드';
    banner.hidden = !on;
    if (on) {
      document.body.dataset.blackboard = '1';
      state.prevCollapsed = root.dataset.collapsed ?? null;
      root.dataset.collapsed = 'false';
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) {
        try {
          const p = el.requestFullscreen();
          state.fsByUs = true;
          p?.catch?.(() => { state.fsByUs = false; });
        } catch { state.fsByUs = false; }
      }
    } else {
      delete document.body.dataset.blackboard;
      if (state.prevCollapsed != null) root.dataset.collapsed = state.prevCollapsed;
      state.prevCollapsed = null;
      const collapse = root.querySelector('.ld-collapse');
      if (collapse) {
        const collapsed = root.dataset.collapsed === 'true';
        collapse.textContent = collapsed ? '펼치기' : '접기';
        collapse.setAttribute('aria-expanded', String(!collapsed));
      }
      if (state.fsByUs && document.fullscreenElement) document.exitFullscreen?.().catch?.(() => {});
      state.fsByUs = false;
    }
  }
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && state.fsByUs && state.blackboard) { state.fsByUs = false; setBlackboard(false); }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !state.blackboard || event.defaultPrevented) return;
    if (document.querySelector('dialog[open]')) return;   // 도움말 창을 먼저 닫는다
    setBlackboard(false);
    boardBtn.focus({ preventScroll: true });
  });

  // ------------------------------------------------------------ 연결
  document.addEventListener('learn:step', event => onStep(event.detail?.id));
  document.addEventListener('learn:update', () => {
    const v = api.view();
    if (!v.step) return;
    if (v.step.id !== state.stepId) { onStep(v.step.id); return; }
    if (v.step.id === 'a06' && v.missionId !== state.missionId) { state.missionId = v.missionId; say(''); render(); }
  });
  addEventListener('hashchange', () => {
    if (location.hash.startsWith('#/ko/learn')) return;
    // 학습 모드를 떠나면 칠판 모드·임시 해제를 끄고, 다시 들어오면 새로 시작한다.
    setBlackboard(false);
    if (state.unlock) { state.unlock = false; api.setTempUnlock([]); }
    state.stepId = null;
  });

  // ui.js가 첫 단계를 그린 뒤에 비동기로 불러오므로 첫 'learn:step'은 이미 지나갔을 수 있다.
  const first = api.view().step;
  if (first) onStep(first.id);

  return { setBlackboard, get state() { return { ...state }; }, board };
}
