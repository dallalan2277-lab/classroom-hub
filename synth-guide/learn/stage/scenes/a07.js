// a07 지도 완성 — "카드를 칸에 꽂는다". 화면(어두운 display) 없이 큰 소리 만들기 지도가 무대다.
// 위: 할 일 세 칸. 가운데: 특성 카드 네 장 → 신호선으로 이어진 지도 네 칸(휴대폰은 2×2). 맞게 놓인 카드는 그 칸 안에
// 꽂혀 칸 색 옅은 바탕으로 남고, 그 칸까지의 신호선이 채워진다. 네 칸이 다 차는 순간 신호가 처음부터 끝까지 한 번 흐른다.
// 대표 소리가 울리는 동안에는 지도 아래 가장자리의 크기 등불 한 줄만 켜진다(어느 칸인지 드러내지 않게 남색 한 가지).
// 동작은 guide.widgets.a07Map과 같다: 카드 api.answer('map-card', id) → 칸 api.answer('map-cell', cellId),
// 열쇠 card-<id> · cell-<id> · replay-<id>. 그 아래 한 문장 → 보내기(guide 부품 그대로), 힌트 · 원리 정리.

import * as C from '../../curriculum.js';
import * as Lab from '../../viz-lab.js';
import { h, btn, icon, playButton } from '../kit.js';
import * as G from '../guide.js';

export function create(ctx) {
  const { step: s, api } = ctx;
  const map = s.map;
  const cardIds = new Set(map.cards.map(card => card.id));
  // 카드 더미는 지도 칸 순서와 다르게 놓는다(홀수째 → 짝수째). 네 장이면 어느 카드도 제 칸 위에 오지 않는다.
  const deck = [...map.cards.filter((_, i) => i % 2), ...map.cards.filter((_, i) => !(i % 2))];
  let dead = false;

  const replay = card => {
    const el = playButton({ kind: card.id, label: card.text + ' 대표 소리 다시 듣기', iconOnly: true, onPlay: kind => api.play(kind) });
    el.dataset.k = 'replay-' + card.id;
    return el;
  };

  // ------------------------------------------------------------ 지도(뼈대는 한 번만, 안쪽만 갈아 끼운다)
  const cardsRow = h('div', { class: 'a7-cards', role: 'group', 'aria-label': '특성 카드' });
  const row = h('div', { class: 'a7-row', role: 'group', 'aria-label': '지도 칸' });
  const cells = new Map();
  for (const cell of C.MAP_CELLS) {
    const hit = btn({ class: 'a7-cell-hit', k: 'cell-' + cell.id, 'data-cell': String(cell.id), onclick: () => api.answer('map-cell', cell.id) },
      h('span', { class: 'a7-cell-no', text: String(cell.id) }),
      h('span', { class: 'a7-cell-text' }, h('b', { text: cell.name }), h('small', { text: cell.sub })));
    const slot = h('div', { class: 'a7-slot' });
    const box = h('div', { class: 'a7-cell', 'data-cell': String(cell.id), 'data-filled': 'false' }, hit, slot);
    cells.set(cell.id, { cell, hit, slot, box });
    row.append(box);
  }
  const lampRow = h('div', { class: 'st-lamps a7-lamps', 'aria-hidden': 'true' });
  const result = h('div', { class: 'a7-result' });
  const mapBox = h('section', { class: 'a7-map', 'aria-labelledby': 'w-map' },
    h('h3', { id: 'w-map', text: '소리 만들기 지도 완성' }),
    h('p', { class: 'g-small a7-prompt', text: map.prompt }),
    cardsRow, row, lampRow, result);
  const lamps = Lab.createLevelLamps(lampRow, { analyser: ctx.analyser, count: 12, reduced: ctx.reduced() });

  // 네 칸이 다 차는 순간에만 한 번 흐른다(다시 들어왔을 때 이미 차 있으면 흐르지 않는다).
  // 신호 한 점이 칸 사이 신호선을 1 → 4 차례로 지나간다(CSS, 모두 합쳐 --d-4).
  let filledBefore = api.view().placed?.size ?? 0, flowTimer = 0;
  function flowOnce() {
    if (ctx.reduced()) return;
    delete row.dataset.flow;
    void row.offsetWidth;   // 같은 흐름을 처음부터(다 찬 순간 한 번)
    row.dataset.flow = '';
    clearTimeout(flowTimer);
    flowTimer = setTimeout(() => { delete row.dataset.flow; }, 1200);
  }

  function renderMap(v) {
    const mm = v.stepMemo, placed = v.placed;
    const all = placed.size === map.cards.length;
    // 아직 놓지 않은 카드
    G.swap(cardsRow, deck.filter(card => !placed.has(card.id)).map(card =>
      h('div', { class: 'a7-card' },
        btn({
          class: 'a7-card-btn', k: 'card-' + card.id, 'aria-pressed': String(mm.selected === card.id),
          onclick: () => api.answer('map-card', card.id)
        }, h('span', { text: card.text })),
        replay(card))));
    cardsRow.hidden = all;
    // 칸: 고른 카드가 있어야 누를 수 있다. 맞게 놓인 카드는 칸 안에 꽂힌다.
    for (const { cell, hit, slot, box } of cells.values()) {
      const card = map.cards.find(item => item.cell === cell.id && placed.has(item.id));
      hit.disabled = !mm.selected || all;
      box.dataset.filled = String(Boolean(card));
      G.swap(slot, card ? h('div', { class: 'a7-placed' },
        btn({ class: 'a7-card-btn', k: 'card-' + card.id, disabled: true, 'aria-pressed': 'false' },
          icon('check', { size: 18 }), h('span', { text: card.text }), h('span', { class: 'sr-only', text: ' · ' + cell.name + ' 칸에 놓았어요' })),
        replay(card)) : null);
    }
    G.swap(result, mm.msg ? G.resultBox({ pass: mm.msg.ok, text: mm.msg.text })
      : all ? G.resultBox({ pass: true, text: '네 칸을 모두 연결했어요.' }) : null);
    if (filledBefore < map.cards.length && all) flowOnce();
    filledBefore = placed.size;
  }

  // ------------------------------------------------------------ 할 일(가로 세 칸) · 한 문장 · 보내기 · 힌트 · 원리
  const tasks = h('div', { class: 'st-guide a7-tasks', role: 'group', 'aria-label': '할 일' });
  const record = h('div', { class: 'a7-record' });
  const tail = h('div', { class: 'st-guide a7-tail' });
  const main = h('div', { class: 'st-main' }, mapBox, record);
  const el = h('div', { class: 'st-scene', 'data-scene': 'a07', 'data-layout': 'wide' }, tasks, main, tail);

  return {
    el,
    render(v) {
      G.swap(tasks, G.taskList(v, {}));
      renderMap(v);
      G.swap(record, [G.widgets.a07Sentence(v, api, ctx.notice), G.widgets.a07Send(v, api)]);
      G.swap(tail, [G.hintPanel(v, api), G.principlePanel(v)]);
    },
    playState(v) {
      const p = v.playing;
      const on = Boolean(p && p.phase !== 'loading' && cardIds.has(p.kind));
      if (dead) return;
      if (on) lamps.start(); else lamps.stop();
    },
    wantsOutline() { return false; },
    focusParam() { return false; },
    destroy() {
      dead = true;
      clearTimeout(flowTimer);
      lamps.destroy();
    }
  };
}
