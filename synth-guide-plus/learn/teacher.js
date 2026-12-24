// 교사 도구: 단계 고르기, 칠판 시범(지금 장면의 목표 소리를 손잡이에 맞춰 들려주기), 칠판 모드, 단계마다의 수업 메모.
import { READY, STEPS, stepName } from './curriculum.js';
import { button, el } from './stage/parts.js';

const MEMO = [['ready', '준비'], ['flow', '수업 흐름'], ['ask', '물을 말'], ['expect', '나올 답'], ['answer', '맞는 답'], ['follow', '되물을 말'], ['film', '영상'], ['score', '점수'], ['fast', '먼저 끝냈다면'], ['late', '늦었다면']];
// 이 단계가 끝나는 때(수업 시작부터 잰 분)
const endsAt = step => Math.round(STEPS.filter(one => one.lesson === step.lesson && one.no <= step.no).reduce((sum, one) => sum + one.minutes, READY));

export function mountTeacher({ host, api }) {
  const pick = el('label', 'lt-pick', '단계 <select></select>'), select = pick.querySelector('select');
  select.append(...STEPS.map(step => new Option(`${stepName(step)}. ${step.title}`, step.id)));
  select.addEventListener('change', () => api.go(select.value));
  const demo = button('lt-btn', '칠판 시범', () => api.demo());
  demo.title = '지금 화면의 목표 소리에 손잡이를 맞추고 들려줘요';
  const note = button('lt-btn', '수업 메모', () => open(memo.hidden)), board = button('lt-btn', '칠판 모드', () => blackboard(!on));
  board.title = '칠판 모드에서는 수업 메모가 보이지 않아요. 메모는 선생님 휴대폰에서 이 주소를 열어 봐요.';
  const time = el('span', 'lt-time'), memo = el('div', 'lt-memo');
  memo.id = 'lt-memo'; note.setAttribute('aria-controls', memo.id); board.setAttribute('aria-pressed', 'false');
  host.replaceChildren(el('b', '', '교사 화면'), pick, demo, note, board, time, memo);

  let on = false, mine = false;                    // 칠판 모드, 전체 화면을 이 도구가 켰는지
  function open(show) { memo.hidden = !show; note.setAttribute('aria-expanded', String(show)); }
  function draw() {
    const step = api.step();
    if (!step) return;
    select.value = step.id; demo.hidden = !api.goal(); time.textContent = `이 단계 약 ${step.minutes}분(어림) · 수업 시작 뒤 ${endsAt(step)}분쯤 끝나요`;
    const list = el('dl'); list.append(el('dt', 'lt-when', '시간'), el('dd', 'lt-when', time.textContent));     // 휴대폰에는 위 줄에 시간이 들어갈 자리가 없다
    for (const [key, name] of MEMO) if (step.teacher?.[key]) { const dd = el('dd'); dd.textContent = step.teacher[key]; list.append(el('dt', '', name), dd); }
    memo.replaceChildren(list);
  }
  function blackboard(want) {
    if (want === on) return;
    on = want; board.setAttribute('aria-pressed', String(on)); board.textContent = on ? '칠판 모드 끄기' : '칠판 모드';
    note.hidden = on; if (on) open(false);          // 메모에는 답이 적혀 있어서 칠판에 비치지 않게 한다
    if (on) {
      document.body.dataset.blackboard = '1';
      if (!document.fullscreenElement) { mine = true; document.documentElement.requestFullscreen?.().catch(() => { mine = false; }); }
    } else {
      delete document.body.dataset.blackboard;
      if (mine && document.fullscreenElement) document.exitFullscreen().catch(() => {});
      mine = false;
    }
  }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && mine) { mine = false; blackboard(false); } });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented || document.querySelector('dialog[open]')) return;
    if (!memo.hidden) { open(false); note.focus({ preventScroll: true }); } else if (on) blackboard(false);
  });
  document.addEventListener('pointerdown', event => { if (!memo.hidden && !host.contains(event.target)) open(false); });
  document.addEventListener('learn:leave', () => { blackboard(false); open(false); });
  document.addEventListener('learn:step', draw); document.addEventListener('learn:scene', draw);
  open(false); draw();
}
