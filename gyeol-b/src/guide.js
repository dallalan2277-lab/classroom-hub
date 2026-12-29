// 손짓을 아직 모르는 학생에게도 같은 편집과 같은 소리를 단추로 제공한다.
import * as M from './music.js';
import * as E from './edit.js';
import * as Say from './say.js';

function addNote(A, t, y) {
  const s = E.copy(A.song), v = A.voice, p = E.dot(s, v, t, M.TICKS, y);
  if (!p) return;
  A.tool = 'draw';
  A.sel = s.parts.indexOf(p);
  A.pick = null;
  A.cur = { t, d: M.TICKS, y };
  A.jump(t);
  A.commit(s, null, p);
  if (A.sound.playing && A.sound.till != null) A.sound.stop();
  A.poke(t, v);
}
function copyPart(A, item, delta) {
  const s = E.copy(A.song), p = s.parts[A.song.parts.indexOf(item.p)];
  if (!p) return;
  // 뒤에 놓인 조각을 덮거나 마지막 음이 잘리지 않는 자리만 찾는다.
  const end = M.total(s), n = E.lenOf(s, p);
  let t = p.t + E.pitchOf(s, p);
  while (t + n <= end && s.parts.some(q => q.v === p.v && q.t < t + n && E.endOf(s, q) > t)) t += M.TICKS;
  if (t + n > end) {
    A.say('뒤에 빈자리가 모자라요. ‘곡의 틀’에서 네 마디를 더하거나 짧은 조각을 골라요.');
    return;
  }
  const q = { ...p, t };
  if (delta) q.dy = M.clamp((p.dy || 0) + delta, -14, 14);
  s.parts.push(q);
  E.gc(s);
  A.tool = 'draw'; A.sel = s.parts.indexOf(q); A.pick = null;
  A.jump(t);
  A.commit(s, (Math.floor(t / M.barTicks(s)) + 1) + '마디에 ' + item.name + ' 조각을 ' +
    (delta ? (delta > 0 ? '두 칸 높여 ' : '두 칸 낮춰 ') : '') + '한 번 더 놓았어요.');
  A.hear(p.t, E.endOf(s, q), true);
}
function showChord(A, k, j, dir = 1) {
  const s = A.song, c = A.comp.G.sp[k].c;
  const from = M.strandAt(c, j), dest = from + dir, after = M.pull(c, j, dest);
  if (!after) return null;
  const a = M.solName(from, c, s.mode), b = M.solName(dest, after, s.mode);
  return { a, b, button: [a + (dir > 0 ? ' 올리기' : ' 내리기'), () => {
    A.tool = 'pull'; A.scope = 'flow'; A.focus = { span: k, j }; A.sel = A.pick = null;
    const span = A.comp.G.sp[k], x = E.copy(s);
    E.setCell(x, k, after);
    A.jump(span.t0);
    A.commit(x, Say.pulled(c, after, span.bar, s.mode, span.half));
    A.hear(span.t0, span.t1);
  }] };
}
function listen(A, from, to) { return ['비교 듣기', () => {
  if (A.sound.playing) A.sound.stop();
  A.jump(from);
  A.hear(from, to, true);
}]; }
function firstFree(A, last) {
  const s = A.song, end = A.comp.end, bt = M.barTicks(s);
  const starts = last ? [end - bt] : [0, bt, 2 * bt];
  for (const start of starts) for (let t = start; t < start + bt; t += M.TICKS) {
    if (s.parts.every(p => p.v !== A.voice || t + M.TICKS <= p.t || t >= E.endOf(s, p))) return t;
  }
  return -1;
}
export function coach(A, r, index) {
  const s = A.song, spans = A.comp.G.sp, bt = M.barTicks(s), end = A.comp.end;
  const where = spans.findIndex(x => x.bar === 1), third = spans.findIndex(x => x.bar === 2);
  const use = (goal, tip, ...buttons) => ({ goal, tip, buttons: buttons.filter(Boolean) });
  const done = r.flags[index];
  if (index === 0) {
    if (done) {
      const at = r.change.t0;
      const roots = [0, spans.indexOf(r.change)].map(k => Say.chord(spans[k].c, s.mode).tones.join('·'));
      return use('화음이 ' + roots[0] + '에서 ' + roots[1] + '로 바뀌었어요.', '그대로 남은 음과 움직인 음을 들어요.', listen(A, Math.max(0, at - bt), r.change.t1));
    }
    const c = showChord(A, where, 2, 1) || showChord(A, where, 2, -1);
    if (!c) return use('2마디의 밝은 줄을 당겨요.', '화음은 여러 음이 함께 울리는 소리예요.');
    return use('2마디의 ‘' + c.a + '’ 줄을 ' + (c.button[0].includes('올리기') ? '위' : '아래') + '로 한 칸 당겨요.',
      Say.J(c.a, '이', '가') + ' ' + Say.ro(c.b) + ' 바뀔 때, 다른 두 음도 움직일까요?', ['먼저 듣기', () => A.hear(spans[where].t0, spans[where].t1, true)], c.button);
  }
  if (index === 1) {
    if (done) return use('세 가지 이상의 화음이 이어졌어요.', '처음과 끝의 화음이 같을 때 어떤 느낌인가요?', listen(A, 0, 3 * bt));
    if (r.first !== r.last) return use('마지막 ' + s.bars + '마디를 첫 화음으로 끝내요.', '끝에서 처음의 소리가 돌아오는지 들어요.', ['첫 화음으로 끝내기', () => {
      const x = E.copy(s), c = { ...s.h[0][0] }; delete c.late; E.setCell(x, spans.length - 1, c);
      A.jump(end - bt); A.commit(x, '처음과 같은 화음으로 끝나요.'); A.hear(end - 2 * bt, end, true);
    }]);
    const k = third, c = showChord(A, k, 0, -1), d = showChord(A, k, 1);
    return use('3마디를 바꿔 화음 세 가지를 이어요.', '마지막 ' + s.bars + '마디는 첫 화음으로 돌아오게 해요.', c?.button, d?.button);
  }
  if (index === 2 || index === 5) {
    const last = index === 5;
    if (last && s.bars < 8) return use('여덟 마디 이상으로 펼쳐요.', '어디서 쉬고 어디서 다시 시작할까요?', ['네 마디 더하기', () => A.do.longer('more')]);
    const t = firstFree(A, last), notes = t === -1 ? [] : [0, 2, 4].map(y =>
      [M.solAt(y, A.comp.G.at(t), s.mode), () => addNote(A, t, y)]);
    if (done && last) return use('이제 내 방식으로 자유롭게 고쳐요.', '처음부터 듣고, 끝을 이렇게 만든 까닭을 생각해요.',
      ['처음부터 듣기', () => { A.sound.stop(); A.jump(0); A.hear(0, end, true); }]);
    if (done) return use('두 높이가 한 조각에 담겼어요.', '조금 더 이어요. 위로 가면 어떤 느낌일까요?', ...notes);
    return use(last ? '마지막 ' + s.bars + '마디에 내 멜로디를 남겨요.' : '한 조각에 다른 높이 두 음을 넣어요.',
      notes.length ? '선을 긋거나 계이름을 눌러요. 높이 차이를 들어요.' : '멜로디 선을 잡아 휘어 보고 들어요.', ...notes);
  }
  if (index === 3) {
    if (done) return use(r.repeat[0].name + ' 조각을 한 번 더 썼어요.', '같은 모양이 되돌아오는 순간을 들어요.',
      listen(A, r.repeat[0].p.t, E.endOf(s, r.repeat[1].p)));
    const item = r.pieces.find(x => x.p === s.parts[A.sel] && x.pitches > 1) || r.melody;
    return use(item.name + ' 조각을 같은 모양으로 한 번 더 써요.', '처음 조각이 끝나고 되풀이가 시작되는 순간을 들어요.', ['한 번 더 놓기', () => copyPart(A, item, 0)]);
  }
  if (done) return use('같은 조각을 다르게 되풀이했어요.', '어디에서 낯선 느낌이 드나요?', listen(A, r.repeat[1].p.t, E.endOf(s, r.variant.p)));
  const item = r.repeat[1];
  return use(item.name + ' 조각의 높이를 바꿔 한 번 더 놓아요.', '높인 되풀이와 낮춘 되풀이 중 어느 쪽이 어울릴까요?',
    ['높여 놓기', () => copyPart(A, item, 2)], ['낮춰 놓기', () => copyPart(A, item, -2)]);
}
