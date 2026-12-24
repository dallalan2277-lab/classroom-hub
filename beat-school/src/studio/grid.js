import { ORDER, INST } from '../inst.js';
import { lift } from '../util.js';

const strengths = ['빈 칸', '보통', '세게', '여리게'];

// 보이는 한 마디만 편집한다. 재생 중에도 손가락 아래의 마디가 바뀌지 않는다.
export function studioGrid(c, { read, write, preview }) {
  const { h } = c;
  const el = h('div.pg-grid', { role: 'group', 'aria-label': '비트 칸. 방향키로 이동하고 스페이스나 엔터로 찍어요.' });
  const cells = {}, labels = {}, head = h('div.pg-line.pg-beats', { 'aria-hidden': 'true' }, h('span', {}, '4박자'));
  const ticks = Array.from({ length: 16 }, (_, i) => h('span', {}, i % 4 === 0 ? String(i / 4 + 1) : ''));
  head.append(h('div.pg-steps', {}, ticks));
  el.append(head);
  let pen = 1, focus, drag, upAt = -1e9, playing = -1;
  const strength = c.seg([[1, '보통'], [2, '세게 +'], [3, '여리게 −']], 1, v => { pen = v; }, '찍을 소리의 세기');
  for (const k of ORDER) {
    const inst = INST[k];
    labels[k] = h('button.pg-name', { type: 'button', 'aria-label': inst.name + ' 소리 듣기',
      on: { click: () => preview(k, 1) } }, h('b', {}, inst.say), h('span', {}, inst.short));
    cells[k] = Array.from({ length: 16 }, (_, i) => h('button.pg-cell', {
      type: 'button', tabindex: -1, 'data-k': k, 'data-i': i,
      'data-beat': i % 4 ? null : i / 4 + 1,
    }));
    el.append(h('div.pg-line', { style: { '--k': inst.color, '--ki': inst.ink } },
      labels[k], h('div.pg-steps', {}, cells[k])));
  }
  focus = cells[ORDER[0]][0];
  focus.tabIndex = 0;
  function move(b) {
    focus.tabIndex = -1;
    focus = b;
    focus.tabIndex = 0;
    focus.focus({ preventScroll: true });
    if (b.getBoundingClientRect().bottom > c.app.el.play.getBoundingClientRect().top - 40 ||
        b.getBoundingClientRect().top < 0) b.scrollIntoView({ block: 'center' });
  }
  function paint(bar, muted, locked) {
    for (const k of ORDER) {
      const label = labels[k], status = [muted[k] && '꺼짐', locked.has(k) && '잠금'].filter(Boolean).join(' · ');
      label.parentElement.classList.toggle('pg-muted', muted[k]);
      label.dataset.status = status;
      label.setAttribute('aria-label', INST[k].name + ' 소리 듣기 ' + status);
      cells[k].forEach((b, i) => {
        const v = read(k, i);
        if (b.dataset.v !== String(v)) {
          b.dataset.v = v;
          b.textContent = v === 2 ? '+' : v === 3 ? '−' : '';
          b.setAttribute('aria-pressed', String(!!v));
        }
        const title = `${INST[k].name} ${bar + 1}마디 ${['첫째', '둘째', '셋째', '넷째'][i >> 2]} 박의 ${i % 4 + 1}번째 칸, ${strengths[v]} ${status}`;
        if (b.getAttribute('aria-label') !== title) b.setAttribute('aria-label', title);
      });
    }
  }
  const cell = e => e.target.closest('.pg-cell');
  const next = (k, i) => read(k, i) === pen ? 0 : pen;
  el.addEventListener('keydown', e => {
    const b = cell(e);
    if (!b) return;
    const i = +b.dataset.i, r = ORDER.indexOf(b.dataset.k);
    const d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0],
      Home: [0, -i], End: [0, 15 - i] }[e.key];
    if (!d) return;
    e.preventDefault();
    move(cells[ORDER[r + d[0]] || ORDER[r]][Math.max(0, Math.min(15, i + d[1]))]);
  });
  el.addEventListener('click', e => {
    const b = cell(e);
    // 손을 뗀 바로 뒤의 click은 같은 누름이다. 그 밖의 click은 글쇠나 보조기기가 보낸 것
    if (!b || e.detail && Math.abs(e.timeStamp - upAt) < 500) return;
    const { k, i } = b.dataset;
    write(k, +i, +i, next(k, +i), true);
  });
  el.addEventListener('pointerdown', e => {
    const b = cell(e);
    if (!b || e.button) return;
    e.preventDefault();
    const k = b.dataset.k, i = +b.dataset.i;
    focus.tabIndex = -1;
    focus = b;
    b.tabIndex = 0;
    b.focus({ preventScroll: true });
    const v = next(k, i), second = drag && drag.id !== e.pointerId;
    write(k, i, i, v, true);
    lift(e.pointerId, t => { upAt = t; if (drag?.id === e.pointerId) drag = null; });
    if (second) return; // 문지르기는 먼저 댄 손가락이 맡는다
    drag = { id: e.pointerId, k, last: i, v };
    try { el.setPointerCapture(e.pointerId); } catch { /* 옛 기기 */ }
  });
  el.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('.pg-cell');
    if (!b || b.dataset.k !== drag.k || !el.contains(b)) return;
    const i = +b.dataset.i, last = drag.last;
    if (last === i) return;
    // 가로로 빠르게 훑었을 때만 중간 칸을 메운다. 휴대폰의 줄바꿈을 가로지르지 않는다.
    const sameRow = b.offsetTop === cells[drag.k][last].offsetTop;
    drag.last = i;
    write(drag.k, sameRow ? last : i, i, drag.v, false);
  });
  function play(i) {
    if (playing === i) return;
    for (const row of [ticks, ...Object.values(cells)]) {
      row[playing]?.classList.remove('pg-now');
      row[i]?.classList.add('pg-now');
    }
    playing = i;
  }
  function mark(list = []) {
    for (const b of el.querySelectorAll('.pg-proof')) b.classList.remove('pg-proof');
    for (const [k, i] of list) cells[k][i].classList.add('pg-proof');
  }
  return { el, strength, paint, mark, play };
}
