import { INST, ORDER, P, blank } from '../inst.js';

const slots = Array.from({ length: 16 }, (_, i) => i);
const beats = [0, 4, 8, 12], offbeats = [2, 6, 10, 14], back = [4, 12];
const eighths = slots.filter(i => i % 2 === 0);
const basic = { closedHat: eighths, snare: back };

// 리듬 자료 2절. 엔진의 스윙 0~1은 뒤쪽 8분음표의 시작점 50~66.7%에 해당한다.
export const starts = [
  { name: '빈 북', pattern: blank() },
  { name: '기본 록', bpm: 90, pattern: P({ ...basic, kick: [0, 8] }) },
  { name: '하우스', bpm: 124, pattern: P({ openHat: offbeats, clap: back, kick: beats }) },
  { name: '붐뱁', bpm: 88, swing: .48, pattern: P({ ...basic, kick: [0, 7, 10] }) },
  { name: '펑크(funk)', bpm: 96, pattern: P({
    openHat: [7, 13], closedHat: slots.filter(i => i !== 7 && i !== 13),
    snare: { 4: 1, 7: 3, 9: 3, 11: 3, 12: 1, 15: 3 }, kick: [0, 2, 6, 10, 13],
  }) },
  { name: '드럼앤베이스', bpm: 174, pattern: P({ ...basic, kick: [0, 10] }) },
];

export function barOf(pattern, bar) {
  return Object.fromEntries(ORDER.map(k => [k, pattern[k].slice(bar * 16, bar * 16 + 16)]));
}

// 두 하이햇은 한 쌍으로 뽑고 잠근 쪽과 겹치면 새로 뽑은 쪽만 뺀다.
export function variation(p, locked, random = Math.random) {
  const pick = list => list[Math.floor(random() * list.length)];
  const choices = starts.slice(1).map(s => s.pattern);
  const hats = pick(choices);
  const next = {
    kick: pick(choices).kick, snare: pick(choices.filter(q => q.snare[4])).snare,
    clap: pick([starts[0].pattern.clap, starts[2].pattern.clap]),
    closedHat: hats.closedHat, openHat: hats.openHat,
  };
  for (const k of ORDER) if (locked.has(k)) next[k] = p[k];
  for (const k of ['closedHat', 'openHat']) {
    if (!locked.has(k)) next[k] = next[k].map((v, i) => next[k === 'openHat' ? 'closedHat' : 'openHat'][i] ? 0 : v);
  }
  // 한 줄만 풀려 있어도 같은 결과가 연달아 나오지 않도록 다른 후보를 찾는다.
  const differs = (k, row) => row.some((v, i) => v !== p[k][i]);
  if (!ORDER.some(k => differs(k, next[k]))) {
    for (const k of ORDER.filter(k => !locked.has(k))) {
      const other = k === 'openHat' ? 'closedHat' : k === 'closedHat' ? 'openHat' : null;
      const rows = starts.map(s => s.pattern[k].map((v, i) => other && next[other][i] ? 0 : v));
      const alternatives = rows.filter(r => differs(k, r) && r.some(Boolean));
      if (alternatives.length) { next[k] = pick(alternatives); break; }
      if (p[k].some(Boolean)) { next[k] = blank()[k]; break; }
    }
  }
  return next;
}

// 문장마다 해당 마디 안의 [악기, 칸]을 함께 돌려준다. 빈자리도 근거가 된다.
export function describeBeat(pattern) {
  const n = pattern.kick.length / 16;
  return Array.from({ length: n }, (_, bar) => {
    const p = barOf(pattern, bar), facts = [];
    const hits = k => slots.filter(i => p[k][i]);
    const used = ORDER.filter(k => hits(k).length);
    const cells = (keys, indices) => keys.flatMap(k => indices.map(i => [k, i]));
    const add = (text, marks) => facts.push({ text: (n === 2 ? (bar ? '둘째 마디는 ' : '첫 마디는 ') : '') + text, bar, cells: marks });
    if (!used.length) {
      add('앞의 두 박이 모두 비어 있어요.', cells(ORDER, slots.slice(0, 8)));
      add('뒤의 두 박에도 소리를 찍은 칸이 없어요.', cells(ORDER, slots.slice(8)));
      return facts;
    }

    const full = ORDER.every(k => hits(k).length === 16);
    const backbeat = ['snare', 'clap'].find(k =>
      back.every(i => [1, 2].includes(p[k][i])) && hits(k).every(i => back.includes(i) || p[k][i] === 3));
    if (full) add('다섯 줄 모두 열여섯 칸을 채웠어요.', cells(ORDER, slots));
    if (beats.every(i => p.kick[i])) {
      add('네 박이 시작할 때마다 킥을 찍었어요.', cells(['kick'], beats));
    } else if (backbeat && p.kick[0] && [1, 2].includes(p.kick[7]) && !p.kick[8]) {
      add('킥이 셋째 박보다 한 칸 앞에 있어 당김음이 들려요.', cells(['kick'], [7, 8]));
    } else if (hits('kick').join() === '0,10') {
      add('두 번째 킥이 셋째 박보다 두 칸 늦어요.', cells(['kick'], [0, 8, 10]));
    } else if (hits('kick').join() === '0,8') {
      add('킥이 첫째 박과 셋째 박을 짚어요.', cells(['kick'], [0, 8]));
    }
    const strong = used.flatMap(k => cells([k], hits(k).filter(i => p[k][i] === 2)));
    const soft = used.flatMap(k => cells([k], hits(k).filter(i => p[k][i] === 3)));
    if (strong.length && soft.length) {
      add(`세게 찍은 칸이 ${strong.length}개, 여리게 찍은 칸이 ${soft.length}개예요.`, [...strong, ...soft]);
    }
    if (backbeat) add(`둘째 박과 넷째 박에 ${INST[backbeat].name}로 백비트를 만들었어요.`, cells([backbeat], back));
    if (backbeat === 'snare' && soft.some(([k]) => k === 'snare')) {
      add('여리게 찍은 스네어가 유령음이에요.', soft.filter(([k]) => k === 'snare'));
    }
    const hats = slots.filter(i => p.openHat[i] || p.closedHat[i]);
    if (hats.length === 16 && !full) {
      add('하이햇이 한 박을 네 칸으로 나눠요.', hats.map(i => [p.closedHat[i] ? 'closedHat' : 'openHat', i]));
    } else if (offbeats.every(i => p.openHat[i])) {
      add('박 사이의 엇박마다 열린 하이햇을 찍었어요.', cells(['openHat'], offbeats));
    } else if (hats.join() === eighths.join()) {
      add('하이햇을 두 칸마다 찍었어요.', hats.map(i => [p.closedHat[i] ? 'closedHat' : 'openHat', i]));
    }
    const last = Math.max(...used.flatMap(hits));
    if (last === 12) add('넷째 박의 첫 칸 뒤에 세 칸을 쉬어요.', cells(ORDER, [13, 14, 15]));
    if (Boolean(strong.length) !== Boolean(soft.length)) {
      const loud = strong.length > 0;
      add(`${loud ? '세게' : '여리게'} 찍은 칸이 ${(loud ? strong : soft).length}개예요.`, loud ? strong : soft);
    }
    const filled = used.flatMap(k => cells([k], hits(k)));
    if (used.length === 1) add(`${INST[used[0]].name} 한 줄만 써서 ${filled.length}칸을 채웠어요.`, filled);
    else add(`악기 ${used.length}종류로 모두 ${filled.length}칸을 채웠어요.`, filled);
    const first = Math.min(...used.flatMap(hits));
    add(`첫 소리는 ${['첫째', '둘째', '셋째', '넷째'][first >> 2]} 박의 ${['첫', '둘째', '셋째', '넷째'][first % 4]} 칸에 있어요.`, cells(used.filter(k => p[k][first]), [first]));
    return facts.slice(0, n === 2 ? 2 : 3);
  }).flat();
}
