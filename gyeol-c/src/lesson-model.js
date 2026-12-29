// 수업의 재료와 판정. 학생이 만진 순서나 단추 횟수를 조건에 쓰지 않는다.
import * as M from './music.js';
import * as E from './edit.js';
import { SONGS } from './songs.js';

export function starter() {
  const s = SONGS[0].make();
  E.resize(s, 4);
  s.tempo = 108;
  return s;
}

// 한 마디씩 실제로 연주되는 음을 뽑는다. 마디를 넘어가는 음과 새로 치는 음을 구별한다.
function melody(comp, bar, bt) {
  const a = bar * bt, b = a + bt;
  return comp.lead.flatMap((line, voice) => line
    .filter(n => n.t < b && n.t + n.d > a)
    .map(n => [voice, n.t < a ? -1 : n.t - a, Math.min(n.t + n.d, b) - a, n.m]));
}

export function inspect(song, comp = M.compile(song)) {
  const bt = M.barTicks(song), bars = Array.from({ length: song.bars }, (_, i) => melody(comp, i, bt));
  const same = [], changed = [];
  for (let i = 4; i < bars.length; i++) {
    const a = bars[i - 4], b = bars[i];
    if (!a.length || !a.some(n => n[1] >= 0) || a.length !== b.length) continue;
    if (!a.every(([voice, t, end], j) => voice === b[j][0] && t === b[j][1] && end === b[j][2])) continue;
    const list = a.every((n, j) => n[3] === b[j][3]) ? same : changed;
    list.push([i - 3, i + 1]);
  }
  return { bars: song.bars, same, changed, met: song.bars >= 8 && !!same.length && !!changed.length };
}

// 학생의 곡은 읽지 않는다. 매번 별도 원본의 한 줄을 올리고 네 마디의 실제 멜로디를 대조한다.
// 답은 미리 화면에 그리지 않고 두 악보와 함께 이 문제의 재생 안에서만 쓴다.
export function puzzle(index) {
  const a = starter(), b = E.copy(a);
  const c = a.h[index][0];
  b.h[index][0] = M.pull(c, 2, M.strandAt(c, 2) + 1);
  const ac = M.compile(a), bc = M.compile(b);
  const bt = M.barTicks(a), diff = [];
  for (let i = 0; i < 4; i++) {
    if (JSON.stringify(melody(ac, i, bt)) !== JSON.stringify(melody(bc, i, bt))) diff.push(i);
  }
  if (diff.length !== 1 || diff[0] !== index) throw new Error('달라진 마디를 확인할 수 없어요.');
  return { clips: [[a, ac], [b, bc]], answer: diff[0] + 1 };
}

// 원곡의 리듬과 셈여림을 유지한 채 고른 마디만 연주한다. 이어지는 소리는 마디 경계에서 자른다.
export function excerpt(s, bar) {
  const c = M.compile(s), bt = M.barTicks(s), t = bar * bt;
  const clip = line => line.filter(n => n.t < t + bt && n.t + (n.d || 1) > t)
    .map(n => ({ ...n, t: Math.max(0, n.t - t), d: Math.min(t + bt, n.t + (n.d || 1)) - Math.max(t, n.t) }));
  const comp = { end: bt, lead: c.lead.map(clip), pad: c.pad.map(clip), bass: clip(c.bass),
    pluck: clip(c.pluck), low: clip(c.low), drum: clip(c.drum) };
  return [{ ...s, bars: 1, dyn: s.dyn.slice(bar * s.beats, (bar + 1) * s.beats) }, comp];
}
