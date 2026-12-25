// 오른손 리듬. steps 한 글자 = 한 칸
//   D 내려치기  U 올려치기  X 컷(손날로 줄을 막으며 '착')  . 헛치기(손은 그대로 흔들고 줄은 건드리지 않음)
// sub = 한 박을 나눈 수(2 = 8분, 3 = 셋잇단, 4 = 16분). 손은 늘 고르게 오르내린다.
// 셋잇단은 가운데 칸을 비우므로 길게-짧게 두 번으로 센다.
export const PATTERNS = [
  { id: 'one', name: '첫 박만', beats: 4, sub: 2, steps: 'D.......', say: '쿵', tip: '코드를 바꿀 시간이 세 박이나 있어요.' },
  { id: 'four', name: '네 박 내려치기', beats: 4, sub: 2, steps: 'D.D.D.D.', say: '쿵 쿵 쿵 쿵', tip: '올라오는 손은 줄에 닿지 않게 지나가요.' },
  { id: 'du', name: '쿵 쿵짝', beats: 4, sub: 2, steps: 'D.DUD.DU', say: '쿵 쿵짝 쿵 쿵짝' },
  { id: 'calypso', name: '칼립소', beats: 4, sub: 2, steps: 'D.DU.UDU', say: '쿵 쿵짝 짝쿵짝', tip: '셋째 박은 헛치기예요. 손은 내려가되 줄은 건드리지 않아요.' },
  { id: 'gogo', name: '고고', beats: 4, sub: 2, steps: 'D.DUDUDU', say: '쿵 쿵짝쿵짝쿵짝' },
  { id: 'eight', name: '계속 내리고 올리기', beats: 4, sub: 2, steps: 'DUDUDUDU', say: '쿵짝쿵짝쿵짝쿵짝' },
  { id: 'cut', name: '컷 넣기', beats: 4, sub: 2, steps: 'D.XUD.XU', say: '쿵 착짝 쿵 착짝', tip: '컷은 내려치면서 손날로 줄을 막아 짧게 끊는 소리예요.' },
  { id: 'shuffle', name: '셔플', beats: 4, sub: 3, steps: 'D.UD.UD.UD.U', say: '쿵－짝쿵－짝쿵－짝쿵－짝', tip: '한 박을 셋으로 나눠 둘은 길게, 하나는 짧게 쳐요.' },
  { id: 'waltz', name: '세 박자', beats: 3, sub: 2, steps: 'D.D.D.', say: '쿵 쿵 쿵', tip: '첫 박을 조금 더 세게 쳐요.' },
  { id: 'waltz2', name: '세 박자 채우기', beats: 3, sub: 2, steps: 'D.DUDU', say: '쿵 쿵짝쿵짝' },
  { id: 'sixteen', name: '느린 16비트', beats: 4, sub: 4, steps: 'D...D..U.UD.D.DU', say: '쿵 쿵－짝 짝쿵 쿵 쿵짝', tip: '손이 한 박에 두 번 오르내려요. 아주 느리게 시작해요.' },
];
export const patternOf = (id) => PATTERNS.find((p) => p.id === id);

// 칸마다 손이 내려가는지(true) 올라가는지, 줄을 치는지, 박의 어디에 있는지
export function slotsOf(p) {
  const n = p.beats * p.sub, out = [];
  for (let i = 0; i < n; i++) {
    const inBeat = i % p.sub, ch = p.steps[i];
    if (p.sub === 3 && inBeat === 1) continue;                 // 셋잇단의 가운데는 앞 칸에 붙인다
    const down = p.sub === 3 ? inBeat === 0 : i % 2 === 0;
    out.push({ i, beat: i / p.sub, len: p.sub === 3 ? (inBeat === 0 ? 2 / 3 : 1 / 3) : 1 / p.sub, down, hit: ch !== '.', cut: ch === 'X', accent: inBeat === 0 && (i === 0 || (p.beats === 4 && i / p.sub === 2)) && ch !== '.' });
  }
  return out;
}

export const PROGRESSIONS = [
  { id: 'basic', name: '처음 네 코드', chords: ['C', 'Am', 'F', 'G7'] },
  { id: 'three', name: '세 코드', chords: ['C', 'F', 'G7', 'C'] },
  { id: 'pop', name: '팝에 많은 차례', chords: ['C', 'G', 'Am', 'F'] },
  { id: 'canon', name: '캐논', chords: ['C', 'G', 'Am', 'Em', 'F', 'C', 'F', 'G'] },
  { id: 'gmaj', name: 'G로 시작하는 차례', chords: ['G', 'Em', 'C', 'D'] },
  { id: 'minor', name: 'Am으로 시작하는 차례', chords: ['Am', 'Dm', 'E7', 'Am'] },
];
