// 소리 실험실 안내 부품: 할 일 줄 · 문항 묶음 · 확인 · 힌트 · 원리 정리.
// 장면(scenes/*.js)이 골라서 조립한다. 모든 부품은 (v, …) → HTMLElement(또는 배열)이고,
// v는 controller의 api.view(), 누르면 api로만 알린다. data-k 열쇠 · api.answer 인자 · 문구는 옛 ui.js와 같다.
// 그림은 그리지 않는다(아이콘은 kit의 Lucide SVG). curriculum 문장 맨 앞의 ✓/✗ 는 같은 뜻의 아이콘으로 바꿔 보여 준다.

import * as C from '../curriculum.js';
import { formatValue } from '../../audio/parameters.js';
import * as K from './kit.js';

const { h, btn, icon, playButton, segmented, chips } = K;

const LABEL = { pulse: '사각파', saw: '톱니파', noise: '잡음' };
const paragraphs = text => String(text).split('\n').map(line => h('p', { text: line }));
const elOf = part => (part instanceof Node ? part : part?.el ?? null);

// 아이콘 표에 없는 이름이면 아이콘 없이 글자만 보여 준다.
function mark(name, opts) {
  if (Array.isArray(K.ICON_NAMES) && !K.ICON_NAMES.includes(name)) return null;
  try { return icon(name, opts) ?? null; } catch { return null; }
}

// 듣기 단추. data-play 규칙(kind = api.play의 kind)을 따르고, 재생 상태는 뼈대(ui.js)가 칠한다.
function listen(api, kind, label, k, opts = {}) {
  const el = elOf(playButton({ kind, label, onPlay: () => api.play(kind), ...opts }));
  if (k) el.dataset.k = k;
  return el;
}

// ------------------------------------------------------------ 다시 그리기

// 안내를 통째로 바꿔 끼우되 손이 있던 자리(초점 · 글자 커서)와 학생이 연 접는 줄은 그대로 둔다.
export function swap(container, parts) {
  const active = document.activeElement;
  const key = container.contains(active) ? active.dataset.k : null;
  const sel = key && 'selectionStart' in active ? [active.selectionStart, active.selectionEnd] : null;
  const folds = new Map([...container.querySelectorAll('details[data-k]')].map(d => [d.dataset.k, [d.open, d.dataset.auto]]));
  container.replaceChildren(...[parts].flat(Infinity).filter(part => part != null && part !== false));
  for (const d of container.querySelectorAll('details[data-k]')) {
    const was = folds.get(d.dataset.k);
    if (was && was[1] === d.dataset.auto) d.open = was[0];
  }
  if (!key) return;
  const again = container.querySelector('[data-k="' + CSS.escape(key) + '"]');
  if (!again) return;
  again.focus({ preventScroll: true });
  if (sel) try { again.setSelectionRange(...sel); } catch { /* 선택 없는 칸 */ }
}

// ------------------------------------------------------------ 할 일 줄

// 할 일 01·02·03. 칩은 값 보기(이름 + 값)이고 누르면 onChip(id)(갑판의 그 손잡이로).
// now(0부터)를 주면 그 줄만 본문색, 나머지는 한 단 흐리게. format은 값 글자를 만드는 함수(기본 formatValue).
export function taskList(v, { onChip, now = null, format = formatValue } = {}) {
  return h('ol', { class: 'g-tasks' }, v.step.cards.map((card, index) =>
    h('li', { class: 'g-task', 'data-now': now == null ? null : String(index === now) },
      h('span', { class: 'g-task-no', 'aria-hidden': 'true', text: card.no }),
      h('div', { class: 'g-task-body' },
        h('p', { text: card.text }),
        card.chips?.length ? h('div', { class: 'g-chips' }, card.chips.map(id => {
          const label = C.PARAM_LABELS[id] ?? id;
          return btn({
            class: 'g-chip', k: 'chip-' + id, 'data-rule': v.rules[id] ?? 'available', 'data-param': id,
            'aria-label': label + ' 손잡이로 가기', onclick: () => onChip?.(id)
          }, h('span', { class: 'g-chip-name', text: label }),
          h('output', { 'data-chip-value': id, text: format(id, v.values[id]) }));
        })) : null))));
}

// 칩의 값 글자만 고친다(id가 없으면 전부).
export function syncChips(container, v, id, format = formatValue) {
  for (const out of container.querySelectorAll('output[data-chip-value]')) {
    const key = out.dataset.chipValue;
    if (!id || key === id) out.textContent = format(key, v.values[key]);
  }
}

// ------------------------------------------------------------ 고르기 · 결과

// 하나만 고르는 묶음. 단추의 data-k는 key + '-' + value.
export function choiceGroup(label, options, chosen, onPick, key) {
  const hit = chosen == null ? null : options.find(o => String(o.value) === String(chosen));
  return elOf(segmented({
    label, k: key, value: hit ? hit.value : null, onPick: value => onPick(value),
    options: options.map(o => ({ value: o.value, label: o.label }))
  }));
}

// 통과 / 아직 / 기다림. 결과가 없으면 빈 상자(알림 자리만 잡아 둔다).
export function resultBox(result, extra) {
  const box = h('div', { class: 'g-result', role: 'status', 'aria-live': 'polite' });
  if (!result) return box;
  const tone = result.pending || result.unavailable ? 'wait' : result.pass ? 'ok' : 'no';
  box.dataset.tone = tone;
  if (result.at && Date.now() - result.at < 1500) box.dataset.fresh = '';
  const lead = /^([✓✗])\s*/.exec(result.text ?? '');
  const text = lead ? result.text.slice(lead[0].length) : result.text;
  const name = lead ? (lead[1] === '✓' ? 'check' : 'x') : tone === 'ok' ? 'check' : tone === 'no' ? 'circle-dashed' : null;
  const said = name === 'check' ? '통과' : name === 'x' ? '다시' : name ? '아직' : null;
  box.append(h('p', { class: 'g-result-text' }, name ? mark(name, { size: 20, label: said }) : null, h('span', { text })));
  for (const note of result.notes ?? []) box.append(h('p', { class: 'g-result-note', text: note }));
  if (result.traits && !result.unavailable && Object.keys(result.traits).length) box.append(traitList(result.traits));
  if (extra) box.append(extra);
  return box;
}

export function traitList(traits) {
  return h('ul', { class: 'g-traits' }, Object.entries(traits ?? {}).map(([name, ok]) =>
    h('li', { 'data-ok': String(Boolean(ok)) }, mark(ok ? 'check' : 'circle-dashed', { size: 18 }),
      h('span', { class: 'sr-only', text: ok ? '맞음: ' : '아직: ' }), h('span', { text: C.TRAIT_LABELS[name] ?? name }))));
}

// ------------------------------------------------------------ 확인 · 힌트 · 원리

// 확인하기 단추(data-k="check") + 막힌 이유 + 결과 + 도전 별 + a05 더 해 보기 문장. 확인이 없는 단계는 null.
export function checkPanel(v, api) {
  if (!v.checkId) return null;
  const busy = v.busy === 'check';
  const result = v.memo?.result ?? null;
  const star = v.mission?.star && result?.pass
    ? h('p', { class: 'g-star', 'data-on': String(Boolean(result.star)) }, mark('star', { size: 18 }),
      h('span', { text: result.star ? '도전 별을 얻었어요!' : '더 먹먹하게 하면 도전 별' }))
    : null;
  return h('section', { class: 'g-block g-check st-check', 'aria-label': '확인하기' },
    btn({
      class: 'k-btn g-check-btn', k: 'check', 'aria-disabled': String(Boolean(v.checkBlock) || busy),
      onclick: () => api.check()
    }, busy ? '확인하는 중…' : '확인하기'),
    v.checkBlock && !result ? h('p', { class: 'g-small', text: v.checkBlock }) : null,
    resultBox(result, star),
    v.step.id === 'a05' && v.save.checks?.C04?.ok ? h('p', { class: 'g-small', text: v.step.feedback.explore }) : null);
}

export function hintPanel(v, api) {
  const list = v.mission ? v.mission.hints : v.step.hints;
  const used = v.memo?.hint ?? 0;
  const spent = used >= list.length;
  return h('div', { class: 'g-hints' },
    btn({ class: 'k-btn lr-quiet g-hint-btn', k: 'hint', disabled: spent, onclick: () => api.hint() },
      mark('lightbulb', { size: 18 }), h('span', { text: spent ? '힌트를 다 봤어요' : '힌트 ' + (used + 1) + '/' + list.length })),
    used ? h('ol', { class: 'g-hint-list' }, list.slice(0, used).map(text => h('li', { text }))) : null);
}

// 끝냈거나 교사일 때만. 끝냈으면 열린 채로 나온다(학생이 접으면 그대로 둔다).
export function principlePanel(v) {
  if (!v.finished && !v.teacher) return null;
  return h('details', { class: 'g-fold g-principle', k: 'principle', 'data-auto': String(Boolean(v.finished)), open: v.finished || null },
    h('summary', null, mark('book-open', { size: 18 }), h('span', { text: '원리 정리' }), mark('chevron-down', { size: 18 })),
    h('div', { class: 'g-fold-body' }, paragraphs(v.step.principle)));
}

// 먼저 예측해 보기. key: 'A03'(깎기) | 'MC01'(모양).
export function predictBox(v, api, predict, key, after) {
  const slot = key === 'A03' ? 'A03' : 'A04';
  const chosen = v.stepMemo.predict ?? v.save.predict?.[slot] ?? null;
  const box = h('section', { class: 'g-block', 'aria-labelledby': 'w-pred-' + key },
    h('h3', { id: 'w-pred-' + key, text: '먼저 예측해 보기' }), h('p', { text: predict.question }),
    choiceGroup(predict.question, predict.options, chosen, value => api.answer(key === 'A03' ? 'A03' : 'MC01', value), 'pred'));
  if (chosen != null) box.append(h('p', { class: 'g-small g-after', text: after ?? '예측을 골랐어요. 이제 직접 들으며 확인해 보세요.' }));
  return box;
}

// ------------------------------------------------------------ 단계별 문항

function a02Hidden(v, api) {
  const s = v.step, words = v.stepMemo.words ?? {};
  return h('section', { class: 'g-block', 'aria-labelledby': 'w-hidden' },
    h('h3', { id: 'w-hidden', text: '가린 소리 X · Y · Z' }),
    h('p', { class: 'g-small', text: '세 소리를 듣고 어울리는 낱말을 골라 보세요(점수 없음).' }),
    s.hidden.labels.map(label => h('div', { class: 'g-hidden-row' },
      listen(api, label, label + ' 듣기', 'hid-' + label),
      elOf(chips({
        label: label + ' 소리 낱말', values: words[label] ?? [], multi: true,
        options: s.hidden.words.map(word => ({ value: word, label: word, k: 'word-' + label + word })),
        onToggle: word => api.answer('word', { label, word })
      })))));
}

function a02Swap(v, api) {
  const s = v.step;
  return h('section', { class: 'g-block', 'aria-labelledby': 'w-mat' },
    h('h3', { id: 'w-mat', text: '재료 바꾸기' }),
    choiceGroup('재료 바꾸기', s.materials.map(item => ({ value: item.key, label: item.label })), v.stepMemo.material ?? null,
      value => api.material(value), 'mat'));
}

function a02Abx(v, api) {
  const s = v.step, mm = v.stepMemo, abx = v.abx;
  const quiz = h('section', { class: 'g-block g-abx', 'aria-labelledby': 'w-abx' },
    h('h3', { id: 'w-abx', text: '재료 맞히기' }), h('p', { class: 'g-small', text: s.abx.prompt }));
  if (abx.current) {
    const cur = abx.current;
    quiz.append(
      h('p', { class: 'g-progress', text: '문항 ' + (cur.index + 1) + ' / 3' + (cur.tries ? ' · 두 번째 기회' : '') }),
      h('div', { class: 'g-row' },
        listen(api, 'x', '가린 소리 X 듣기', 'abx-x', { icon: 'ear' }),
        s.abx.refs.map(ref => listen(api, ref, '기준 ' + LABEL[ref], 'abx-' + ref))),
      h('p', { class: 'g-small', text: 'X는 어떤 재료일까요?' }),
      choiceGroup('X의 재료', s.abx.choices.map(choice => ({ value: choice, label: LABEL[choice] })), null,
        value => api.answer('C01', value), 'abx-choice'));
  } else {
    const ok = abx.items.filter(item => item.ok).length;
    quiz.append(h('p', { class: 'g-done', text: '세 문항을 모두 마쳤어요. 맞힌 문항 ' + ok + ' / 3' }));
  }
  if (mm.msg) quiz.append(resultBox({ pass: mm.msg.ok, text: mm.msg.text }));
  return quiz;
}

function a03Compare(v, api) {
  const s = v.step, heard = v.stepMemo.heard ?? {};
  return h('section', { class: 'g-block', 'aria-labelledby': 'w-cmp' },
    h('h3', { id: 'w-cmp', text: '작아짐일까, 어두워짐일까?' }), h('p', { class: 'g-small', text: s.compare.prompt }),
    h('div', { class: 'g-row g-row-stack' }, s.compare.items.map(item => {
      const el = listen(api, item.key, item.label, 'cmp-' + item.key);
      if (heard[item.key]) el.append(h('span', { class: 'g-tick' }, mark('check', { size: 16 }), h('span', { class: 'sr-only', text: ' 들었음' })));
      return el;
    })));
}

function a03Ox(v, api) {
  const s = v.step;
  const ox = v.stepMemo.ox ?? v.save.checks?.C02?.ox ?? null;
  const box = h('section', { class: 'g-block', 'aria-labelledby': 'w-ox' },
    h('h3', { id: 'w-ox', text: 'O / X' }), h('p', { text: s.ox.statement }),
    choiceGroup('O 또는 X', [{ value: 'O', label: 'O 같다' }, { value: 'X', label: 'X 다르다' }], ox, value => api.answer('C02', value), 'ox'));
  if (ox) box.append(resultBox({ pass: ox === s.ox.answer, text: ox === s.ox.answer ? s.ox.right : s.ox.wrong }));
  return box;
}

// a03 예측 뒤에 보여 줄 문장(아직 안 골랐으면 null).
function a03After(v) {
  const predicted = v.stepMemo.predict ?? v.save.predict?.A03;
  if (predicted == null) return null;
  return String(predicted) === String(v.step.predict.answer)
    ? '맞아요. 깎기 칸이에요. 아래 손잡이로 직접 깎아 보세요.' : '정답은 깎기 칸이에요. 아래 손잡이로 직접 깎아 보며 확인해 보세요.';
}

// 목표 소리 1·2·3 탭. container는 탭이 다시 그려진 뒤에도 남아 있는 요소(화살표 키로 옮긴 초점을 찾는 데 쓴다).
function a06Tabs(v, api, { container } = {}) {
  const mission = v.mission, missions = v.save.missions ?? {};
  const ids = Object.keys(C.MISSIONS);
  return h('div', { class: 'g-tabs', role: 'tablist', 'aria-label': '목표 소리' }, Object.values(C.MISSIONS).map(item => {
    const passed = missions[item.id]?.auto?.pass === true;
    const star = missions[item.id]?.auto?.star === true;
    return btn({
      class: 'g-tab', role: 'tab', k: 'tab-' + item.id, 'aria-selected': String(item.id === mission.id),
      tabindex: item.id === mission.id ? '0' : '-1', onclick: () => api.mission(item.id),
      onkeydown: event => {
        const at = ids.indexOf(item.id);
        const next = event.key === 'ArrowRight' ? ids[(at + 1) % ids.length] : event.key === 'ArrowLeft' ? ids[(at + ids.length - 1) % ids.length] : null;
        if (!next) return;
        event.preventDefault();
        api.mission(next);
        requestAnimationFrame(() => (container?.isConnected ? container : document).querySelector('[data-k="tab-' + next + '"]')?.focus());
      }
    }, h('span', { class: 'g-tab-no', 'aria-hidden': 'true', text: String(item.no) }),
    h('span', { class: 'g-tab-name', text: passed ? item.revealTitle : item.neutralTitle }),
    passed ? h('span', { class: 'g-tick' }, mark('check', { size: 16 }), h('span', { class: 'sr-only', text: ' 통과' })) : null,
    star ? h('span', { class: 'g-tick g-tick-star' }, mark('star', { size: 16 }), h('span', { class: 'sr-only', text: ' 도전 별' })) : null);
  }));
}

function a06Panel(v, api) {
  const mission = v.mission;
  const record = (v.save.missions ?? {})[mission.id] ?? {};
  const passed = record.auto?.pass === true;
  const mm = v.memo;
  const heard = (on, text) => h('span', { 'data-on': String(Boolean(on)) }, mark(on ? 'check' : 'circle-dashed', { size: 16 }),
    h('span', { class: 'sr-only', text: on ? '들었음: ' : '아직 안 들음: ' }), h('span', { text }));
  const panel = h('section', { class: 'g-block g-mission', role: 'tabpanel', 'aria-label': passed ? mission.revealTitle : mission.neutralTitle },
    h('p', { text: mission.lead }),
    mission.optionalOnDelay && v.m3Optional ? h('p', { class: 'g-small g-delay', text: mission.delayNote }) : null,
    h('p', { class: 'g-heard' }, heard(mm.heardA, 'A 목표 소리'), heard(mm.heardB, 'B 내 소리')),
    h('h3', { text: '무엇이 다르게 들리나요? (점수 없음)' }),
    elOf(chips({
      label: '다르게 들린 특성', values: record.diag ?? [], multi: true,
      options: mission.diag.map(key => ({ value: key, label: C.DIAG_OPTIONS[key], k: 'diag-' + key })),
      onToggle: key => api.answer('diag', key)
    })));
  if (passed) {
    panel.append(h('p', { class: 'g-reveal', text: mission.revealLine }));
    if (mission.selfCheck) {
      panel.append(h('h3', { text: '내 귀로 점검하기' }),
        choiceGroup('얼마나 비슷한가요', C.SELF_CHECK, record.self ?? null, value => api.self(mission.id, value), 'self'));
    }
    panel.append(h('p', { class: 'g-small', text: mission.otherWays }));
  }
  return panel;
}

function a07Map(v, api) {
  const s = v.step, mm = v.stepMemo, placed = v.placed;
  const all = placed.size === s.map.cards.length;
  const map = h('section', { class: 'g-block g-mapgame', 'aria-labelledby': 'w-map' },
    h('h3', { id: 'w-map', text: '소리 만들기 지도 완성' }), h('p', { class: 'g-small', text: s.map.prompt }),
    h('div', { class: 'g-picks', role: 'group', 'aria-label': '특성 카드' }, s.map.cards.map(card => {
      const done = placed.has(card.id);
      const cell = C.MAP_CELLS.find(item => item.id === card.cell);
      return h('div', { class: 'g-pick', 'data-done': String(done) },
        btn({ class: 'g-card', k: 'card-' + card.id, disabled: done, 'aria-pressed': String(mm.selected === card.id), onclick: () => api.answer('map-card', card.id) },
          h('span', { text: card.text }),
          done ? h('span', { class: 'g-card-cell', 'data-cell': cell.id }, mark('check', { size: 16 }), h('span', { text: cell.name })) : null),
        listen(api, card.id, card.text + ' 대표 소리 다시 듣기', 'replay-' + card.id, { iconOnly: true }));
    })),
    h('div', { class: 'g-cells', role: 'group', 'aria-label': '지도 칸' }, C.MAP_CELLS.map(cell =>
      btn({ class: 'g-cell', k: 'cell-' + cell.id, 'data-cell': cell.id, disabled: !mm.selected || all, onclick: () => api.answer('map-cell', cell.id) },
        h('span', { class: 'g-cell-no', text: String(cell.id) }), h('b', { text: cell.name }), h('small', { text: cell.sub })))));
  if (mm.msg) map.append(resultBox({ pass: mm.msg.ok, text: mm.msg.text }));
  else if (all) map.append(resultBox({ pass: true, text: '네 칸을 모두 연결했어요.' }));
  return map;
}

function a07Sentence(v, api, notice) {
  const s = v.step;
  const counter = h('span', { class: 'g-counter' });
  const area = h('textarea', {
    class: 'g-sentence', k: 'sentence', id: 'learn-sentence', rows: '3', maxlength: String(s.sentence.maxLength),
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
    if ((before + text + after).length > s.sentence.maxLength) { notice?.('200자까지 쓸 수 있어요.'); return; }
    area.value = before + text + after;
    const at = (before + text).length;
    area.focus();
    area.setSelectionRange(at, at);
    api.answer('sentence', area.value);
    count();
  };
  return h('section', { class: 'g-block', 'aria-labelledby': 'w-sent' },
    h('h3', { id: 'w-sent' }, h('label', { for: 'learn-sentence', text: '오늘의 한 문장 (선택)' })),
    h('p', { class: 'g-small', id: 'learn-sentence-frame', text: s.sentence.frame }),
    area, counter,
    h('div', { class: 'g-vocab', role: 'group', 'aria-label': '넣을 낱말' }, s.sentence.chips.map(word =>
      btn({ class: 'g-word', k: 'vocab-' + word, onmousedown: event => event.preventDefault(), onclick: () => insert(word) }, word))));
}

function a07Send(v, api) {
  const s = v.step, sub = v.submit, submitted = v.save.submitted;
  return h('section', { class: 'g-block', 'aria-labelledby': 'w-send' },
    h('h3', { id: 'w-send', text: s.submit.label }),
    h('p', { class: 'g-score', text: s.submit.summary.replace('{total}', v.score.total).replace('{score}', v.score.score) }),
    h('p', { class: 'g-small', text: s.submit.note }),
    C.SUBMIT_ENABLED ? btn({ class: 'k-btn g-check-btn', k: 'submit', 'aria-disabled': String(sub?.state === 'sending'), onclick: () => api.submit() },
      mark('send', { size: 18 }), h('span', { text: sub?.state === 'sending' ? '보내는 중…' : submitted || sub?.state === 'ok' ? '다시 보내기' : s.submit.label })) : null,
    sub && sub.state !== 'sending'
      ? resultBox({ pass: sub.state === 'ok', pending: sub.state !== 'ok' && sub.state !== 'fail', text: sub.text })
      : resultBox(null),
    h('p', { class: 'g-row' }, h('a', { class: 'k-btn g-link', href: '#/ko/playground', 'data-k': 'to-play' },
      h('span', { text: s.playground.label }), mark('arrow-right', { size: 18 }))),
    h('p', { class: 'g-small', text: s.playground.note }));
}

function recipeQuestions(v) {
  const s = v.step;
  return h('section', { class: 'g-block', 'aria-labelledby': 'w-q' },
    h('h3', { id: 'w-q', text: '생각해 볼 질문' }),
    h('ul', { class: 'g-questions' }, s.questions.map(text => h('li', { text }))),
    h('p', { class: 'g-honest' }, h('b', { text: '정직한 안내 ' }), s.honest));
}

export const widgets = {
  a02Hidden, a02Swap, a02Abx,
  a03Compare, a03Ox, a03After,
  a06Tabs, a06Panel,
  a07Map, a07Sentence, a07Send,
  recipeQuestions
};
