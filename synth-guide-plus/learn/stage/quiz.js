// 고르기 문항. 보기를 누르면 바로 답하고, 두 번까지 고칠 수 있다. 두 번 다 틀리면 답과 까닭을 알려 준다.
// 처음 답과 마지막 답은 port.answer가 적는다. 점수에 넣는지는 문항 이름(curriculum의 CHECKS)으로 컨트롤러가 정한다.
//
// 문항 q = {
//   id, answer          이름, 정답 값
//   options             [{ value, label }]
//   right, reveal       맞혔을 때, 두 번 틀렸을 때 할 말
//   wrong               { 값: 그 답을 고른 까닭에 맞춘 도움말 } 또는 함수(값)
//   need()              고르기 전에 할 일('' = 고를 수 있음)   ask = 고를 차례일 때 큰 칸에 적을 말
//   after(ok, value)    답한 뒤 이어서 들려줄 것(맞든 틀리든)
// }
const of = (kit, id) => {
  const memory = kit.A.q;
  if (!memory[id]) {
    const { checks, picks } = kit.port.view().save, was = checks[id] ?? picks[id];
    memory[id] = { tries: was?.tries ?? 0, ok: !!was?.ok, over: !!was && (was.ok || was.tries >= 2), wrong: was && !was.ok && was.last ? [was.last] : [], last: was?.last ?? null };
  }
  return memory[id];
};

// 두 번 다 틀려 답을 알려 줄 때는 ✗를 붙이지 않고 '정답: '이라고 눈에도 보이게 쓴다(맞는 설명이 틀렸다는 표시로 읽히지 않게).
function said(kit, q, ok, over, wrong, value) {
  if (ok) kit.note('ok', q.right, '맞음: '); else if (over) kit.note('tell', '정답: ' + q.reveal); else kit.note('no', wrong(value), '아직: ');
}

export function question(kit, q) {
  const state = () => of(kit, q.id), over = () => state().over;
  function pick(value) {
    const s = state(), ok = value === q.answer;
    s.tries++; s.last = value; s.ok = ok; if (!ok) s.wrong.push(value);
    s.over = ok || s.tries >= 2;
    kit.port.answer(q.id, value, ok);
    said(kit, q, ok, s.over, typeof q.wrong === 'function' ? q.wrong : v => q.wrong[v], value);
    kit.sync(); q.after?.(ok, value);
  }
  return {
    q, state, over,
    keys: () => q.options.map(o => ({
      label: o.label, choice: true, on: () => over() && o.value === q.answer, miss: () => state().wrong.includes(o.value),
      off: () => over() || state().wrong.includes(o.value) ? 'done' : q.need?.() ?? '', tap: () => pick(o.value)
    })),
    todo: () => over() ? '' : q.need?.() || q.ask || '답 고르기'
  };
}

// 두 곳을 함께 고르는 문항. 둘째 것을 고르는 순간 답한다. 값은 이름을 순서대로 이은 글('filter+lfo').
export function pair(kit, q) {
  const state = () => of(kit, q.id), over = () => state().over, answer = q.answer.split('+');
  const chosen = () => kit.A[q.id + ':pick'] ??= [];
  function pick(value) {
    const list = chosen(), at = list.indexOf(value);
    if (at >= 0) { list.splice(at, 1); return kit.sync(); }
    list.push(value);
    if (list.length < 2) return kit.sync();
    const s = state(), all = q.options.map(o => o.value).filter(v => list.includes(v)), ok = answer.every(v => all.includes(v));
    s.tries++; s.last = all.join('+'); s.ok = ok; s.over = ok || s.tries >= 2;
    kit.port.answer(q.id, s.last, ok);
    said(kit, q, ok, s.over, q.wrong, all);
    if (!ok) list.splice(0, 2, ...all.filter(v => answer.includes(v)));      // 맞은 쪽은 켜 둔다
    kit.sync(); q.after?.(ok);
  }
  return {
    q, state, over,
    keys: () => q.options.map(o => ({
      label: o.label, choice: true, said: () => over() ? ', 정답' : ', 고름', on: () => over() ? answer.includes(o.value) : chosen().includes(o.value),
      off: () => over() ? 'done' : q.need?.() ?? '', tap: () => pick(o.value)
    })),
    todo: () => over() ? '' : q.need?.() || `달라진 곳 고르기 ${chosen().length}/2`
  };
}

// 같은 보기로 여러 번 묻는 문항(가린 소리 맞히기). list = 문항들, name = 지금 몇 번째인지 기억할 이름
export function series(kit, name, list) {
  const at = () => kit.A[name] ??= Math.max(0, list.findIndex(q => !of(kit, q.q.id).over));
  const now = () => list[at()];
  return {
    at, now, over: () => now().over(), done: () => list.every(q => q.over()), last: () => at() >= list.length - 1,
    step: () => { kit.halt(); kit.A[name] = at() + 1; kit.note(); kit.sync(); },
    keys: () => list[0].q.options.map((o, i) => {
      const key = () => now().keys()[i];
      return { label: o.label, choice: true, on: () => key().on(), miss: () => key().miss(), off: () => key().off(), tap: () => key().tap() };
    }),
    todo: () => now().todo()
  };
}
