// 한 곡에 차곡차곡 더해 보는 연습 규칙이다. 귀와 설명은 이 목록과 별도로 다룬다.
import * as M from './music.js';
import * as E from './edit.js';

export const LEVELS = [
  ['계이름 익히기', '서로 다른 화음이 두 가지 이상 들려요.', 3],
  ['화음 잇기', '세 가지 이상 쓰고 첫 화음으로 끝나요.', 5],
  ['멜로디 그리기', '한 조각에 높이가 다른 음이 둘 이상 있어요.', 6],
  ['되풀이하기', '그 조각을 같은 모양으로 한 번 더 써요.', 5],
  ['바꿔 되풀이하기', '그중 한 조각을 변형해 한 번 더 써요.', 6],
  ['자유 작곡', '여덟 마디 이상 만들고 끝 마디에 멜로디가 들려요.', 10],
];
export const EXAM = LEVELS.length;

function chordKey(cell, song) {
  // 전위, 옥타브, 베이스만 바뀐 것은 새 화음으로 세지 않는다.
  return [0, 1, 2].map(j => M.mod(M.midi(M.strandAt(cell, j), cell, song), 12)).sort((a, b) => a - b).join(',');
}
export function assess(s, c = M.compile(s)) {
  const bt = M.barTicks(s), bar = t => Math.floor(t / bt) + 1;
  const position = t => bar(t) + '마디 ' + (1 + (t % bt) / M.TICKS) + '박';
  const chords = c.G.sp.map(x => chordKey(x.c, s)), count = new Set(chords).size;
  const first = chords[0], last = chords[chords.length - 1];
  const change = c.G.sp.find((x, i) => chords[i] !== first);
  const all = c.lead.flat(), notes = new Map();
  for (const n of all) {
    if (!notes.has(n.p)) notes.set(n.p, []);
    notes.get(n.p).push(n);
  }
  // 같은 조각은 같은 음높이로만 반복할 필요가 없다. 화음이 달라지면
  // 멜로디도 따라 움직인다. 길이가 잘렸거나 쉼뿐인 복사본은 빼고 센다.
  const pieces = E.names(s).map(({ p, c: name }) => {
    const ns = notes.get(p) || [];
    return {
      p, name, bar: bar(p.t), changed: [p.dy || 0, +!!p.flip, +!!p.rev].join('/'),
      sound: ns.map(n => [n.t - p.t, n.d, n.m].join('/')).join(','),
      pitches: new Set(ns.map(n => n.m)).size,
    };
  }).filter(x => x.sound && E.endOf(s, x.p) <= c.end).sort((a, b) => a.p.t - b.p.t);
  const melody = pieces.find(x => x.pitches > 1);
  let repeat = null, variant = null;
  const groups = new Map();
  for (const x of pieces) {
    const k = x.p.v + ':' + x.p.m;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(x);
  }
  for (const list of groups.values()) {
    for (const a of list) {
      if (a.pitches < 2) continue;
      const b = list.find(x => x.p.t >= E.endOf(s, a.p) && x.changed === a.changed);
      if (!b) continue;
      const d = list.find(x => x.p.t >= E.endOf(s, b.p) && x.changed !== a.changed &&
        x.sound !== a.sound && x.sound !== b.sound);
      if (!repeat || d) repeat = [a, b];
      if (d) { variant = d; break; }
    }
    if (variant) break;
  }
  const ending = all.some(n => n.t + n.d > c.end - bt);
  const flags = [count >= 2, count >= 3 && first === last, !!melody, !!repeat, !!variant, s.bars >= 8 && ending];
  const proof = [
    change ? '화음 ' + count + '종 · ' + (change.bar + 1) + '마디에서 처음 바뀜' : '지금은 화음 한 가지',
    '화음 ' + count + '종 · 첫 화음과 끝 화음이 ' + (first === last ? '같음' : '다름'),
    melody ? melody.name + ' 조각 · ' + melody.pitches + '가지 높이' : '두 높이를 담은 조각 없음',
    repeat ? repeat[0].name + ' 조각 · ' + repeat.map(x => position(x.p.t)).join(', ') : '같은 모양의 되풀이 없음',
    variant ? variant.name + ' 조각 · ' + position(variant.p.t) + '에서 달라짐' : '되풀이 뒤에 달라진 조각 없음',
    s.bars + '마디 · 끝 마디에 멜로디 ' + (ending ? '있음' : '없음'),
  ];
  return { flags, proof, count, first, last, pieces, melody, repeat, variant, ending, change };
}
