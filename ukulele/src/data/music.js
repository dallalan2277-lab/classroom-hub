// 코드·줄·손가락 자료. 화면과 무관하다.
// frets·fingers 순서: [4번 줄 솔, 3번 줄 도, 2번 줄 미, 1번 줄 라]. fingers: 1 검지, 2 중지, 3 약지, 4 새끼, 0 안 누름
// tones: 코드를 이루는 음(계이름, 으뜸음부터). 아래 표는 test/data.check.mjs가 실제 소리와 맞는지 확인한다.
export const STRINGS = [
  { no: 4, ko: '솔', midi: 67, color: '#ffd12e' },
  { no: 3, ko: '도', midi: 60, color: '#ff6b54' },
  { no: 2, ko: '미', midi: 64, color: '#4db4ff' },
  { no: 1, ko: '라', midi: 69, color: '#5fd99b' },
];
export const FINGERS = ['', '검지', '중지', '약지', '새끼손가락'];

export const CHORDS = [
  { id: 'C', name: 'C', say: '씨', tones: '도 미 솔', frets: [0, 0, 0, 3], fingers: [0, 0, 0, 3], level: 1 },
  { id: 'Am', name: 'Am', say: '에이 마이너', tones: '라 도 미', frets: [2, 0, 0, 0], fingers: [2, 0, 0, 0], level: 1 },
  { id: 'F', name: 'F', say: '에프', tones: '파 라 도', frets: [2, 0, 1, 0], fingers: [2, 0, 1, 0], level: 1 },
  { id: 'G7', name: 'G7', say: '지 세븐', tones: '솔 시 레 파', frets: [0, 2, 1, 2], fingers: [0, 2, 1, 3], level: 1 },
  { id: 'G', name: 'G', say: '지', tones: '솔 시 레', frets: [0, 2, 3, 2], fingers: [0, 1, 3, 2], level: 1 },
  { id: 'Em', name: 'Em', say: '이 마이너', tones: '미 솔 시', frets: [0, 4, 3, 2], fingers: [0, 3, 2, 1], level: 1 },
  { id: 'Dm', name: 'Dm', say: '디 마이너', tones: '레 파 라', frets: [2, 2, 1, 0], fingers: [2, 3, 1, 0], level: 1 },
  { id: 'D', name: 'D', say: '디', tones: '레 파♯ 라', frets: [2, 2, 2, 0], fingers: [1, 2, 3, 0], level: 1 },
  { id: 'A', name: 'A', say: '에이', tones: '라 도♯ 미', frets: [2, 1, 0, 0], fingers: [2, 1, 0, 0], level: 1 },
  { id: 'A7', name: 'A7', say: '에이 세븐', tones: '라 도♯ 미 솔', frets: [0, 1, 0, 0], fingers: [0, 1, 0, 0], level: 1 },
  { id: 'C7', name: 'C7', say: '씨 세븐', tones: '도 미 솔 시♭', frets: [0, 0, 0, 1], fingers: [0, 0, 0, 1], level: 1 },
  { id: 'E7', name: 'E7', say: '이 세븐', tones: '미 솔♯ 시 레', frets: [1, 2, 0, 2], fingers: [1, 2, 0, 3], level: 1 },
  { id: 'Em7', name: 'Em7', say: '이 마이너 세븐', tones: '미 솔 시 레', frets: [0, 2, 0, 2], fingers: [0, 1, 0, 2], level: 2 },
  { id: 'Cmaj7', name: 'Cmaj7', say: '씨 메이저 세븐', tones: '도 미 솔 시', frets: [0, 0, 0, 2], fingers: [0, 0, 0, 1], level: 2 },
  { id: 'D7', name: 'D7', say: '디 세븐', tones: '레 파♯ 라 도', frets: [2, 2, 2, 3], fingers: [1, 2, 3, 4], level: 2 },
  { id: 'B7', name: 'B7', say: '비 세븐', tones: '시 레♯ 파♯ 라', frets: [4, 3, 2, 0], fingers: [3, 2, 1, 0], level: 2 },
  { id: 'Am7', name: 'Am7', say: '에이 마이너 세븐', tones: '라 도 미 솔', frets: [0, 0, 0, 0], fingers: [0, 0, 0, 0], level: 2 },
  { id: 'Gsus4', name: 'Gsus4', say: '지 서스포', tones: '솔 도 레', frets: [0, 2, 3, 3], fingers: [0, 1, 2, 3], level: 2 },
  { id: 'F#m', name: 'F♯m', say: '에프 샤프 마이너', tones: '파♯ 라 도♯', frets: [2, 1, 2, 0], fingers: [2, 1, 3, 0], level: 2 },
  { id: 'Gm', name: 'Gm', say: '지 마이너', tones: '솔 시♭ 레', frets: [0, 2, 3, 1], fingers: [0, 2, 3, 1], level: 2 },
  { id: 'Csus4', name: 'Csus4', say: '씨 서스포', tones: '도 파 솔', frets: [0, 0, 1, 3], fingers: [0, 0, 1, 3], level: 2 },
  { id: 'Esus4', name: 'Esus4', say: '이 서스포', tones: '미 라 시', frets: [4, 4, 0, 0], fingers: [2, 3, 0, 0], level: 2 },
  { id: 'Gm7', name: 'Gm7', say: '지 마이너 세븐', tones: '솔 시♭ 레 파', frets: [0, 2, 1, 1], fingers: [0, 2, 1, 1], level: 3, barre: { fret: 1, from: 2, to: 3 } },
  { id: 'Gmaj7', name: 'Gmaj7', say: '지 메이저 세븐', tones: '솔 시 레 파♯', frets: [0, 2, 2, 2], fingers: [0, 1, 1, 1], level: 3, barre: { fret: 2, from: 1, to: 3 } },
  { id: 'Cm', name: 'Cm', say: '씨 마이너', tones: '도 미♭ 솔', frets: [0, 3, 3, 3], fingers: [0, 1, 1, 1], level: 3, barre: { fret: 3, from: 1, to: 3 } },
  { id: 'Bm7', name: 'Bm7', say: '비 마이너 세븐', tones: '시 레 파♯ 라', frets: [2, 2, 2, 2], fingers: [1, 1, 1, 1], level: 3, barre: { fret: 2, from: 0, to: 3 } },
  { id: 'Bb', name: 'B♭', say: '비 플랫', tones: '시♭ 레 파', frets: [3, 2, 1, 1], fingers: [3, 2, 1, 1], level: 3, barre: { fret: 1, from: 2, to: 3 } },
  { id: 'Bm', name: 'Bm', say: '비 마이너', tones: '시 레 파♯', frets: [4, 2, 2, 2], fingers: [3, 1, 1, 1], level: 3, barre: { fret: 2, from: 1, to: 3 } },
  { id: 'B', name: 'B', say: '비', tones: '시 레♯ 파♯', frets: [4, 3, 2, 2], fingers: [3, 2, 1, 1], level: 3, barre: { fret: 2, from: 2, to: 3 } },
];
// 예전 판의 '직접 만들기'에 저장된 Fmaj7을 되살릴 때만 쓴다
const SAVED_FMAJ7 = { id: 'Fmaj7', name: 'Fmaj7', say: '에프 메이저 세븐', tones: '파 라 도 미', frets: [2, 4, 1, 3], fingers: [2, 4, 1, 3], level: 2, hidden: true };
const byId = new Map([...CHORDS, SAVED_FMAJ7].map((c) => [c.id, c]));
export const chordOf = (id) => byId.get(id);
export const hasChord = (id) => byId.has(id);
export const chordMidis = (c) => c.frets.map((f, i) => STRINGS[i].midi + f);

// 처음 배우는 차례: 손가락이 적은 것부터, 앞 코드의 손가락을 남겨 둘 수 있는 차례
export const FIRST = ['C', 'Am', 'F', 'G7'];
export const GROUPS = [
  { name: '처음 네 코드', ids: ['C', 'Am', 'F', 'G7'] },
  { name: '손가락 한두 개', ids: ['C7', 'A7', 'Am7', 'Cmaj7', 'A', 'Em7', 'Csus4', 'Esus4'] },
  { name: '손가락 세 개', ids: ['G', 'Em', 'Dm', 'D', 'E7', 'B7', 'Gsus4', 'F#m', 'Gm'] },
  { name: '네 손가락과 바레', note: '바레는 한 손가락으로 여러 줄을 함께 누르는 거예요.', ids: ['D7', 'Bb', 'Gm7', 'Gmaj7', 'Cm', 'Bm7', 'Bm', 'B'] },
];

// 손가락 → 누르는 자리 문장. 바레(한 손가락으로 여러 줄)는 묶어서 말한다
// 코드 안에서 부르는 음 이름(같은 건반이라도 B7에서는 레♯이고 미♭이 아니다)
const PC = { 도: 0, 레: 2, 미: 4, 파: 5, 솔: 7, 라: 9, 시: 11 };
export function toneName(c, midi, or) {
  const pc = ((Math.round(midi) % 12) + 12) % 12;
  return c.tones.split(' ').find((t) => (PC[t[0]] + (t[1] === '♯' ? 1 : t[1] === '♭' ? 11 : 0)) % 12 === pc) || or;
}
export function fingerLines(c) {
  const by = {};
  c.fingers.forEach((f, i) => { if (f) (by[f] ||= []).push(i); });
  return Object.entries(by).map(([f, list]) => ({
    f: +f, name: FINGERS[f], fret: c.frets[list[0]],
    strings: list.map((i) => STRINGS[i].no),
    text: `${list.length === 4 ? '네 줄 모두' : `${list.map((i) => STRINGS[i].ko).join('·')} 줄`} ${c.frets[list[0]]}프렛`,
  }));
}
