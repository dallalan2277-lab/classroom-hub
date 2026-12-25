// 이 사이트에서 바로 치는 곡. 모두 저작권이 끝난 노래의 멜로디이고, 가사는 싣지 않는다.
// 한 마디 = '코드(들) | 음들'. 음은 이름+옥타브, 뒤의 숫자는 길이(박). 길이가 없으면 1박. r = 쉼.
//   코드가 둘이면 마디를 반씩 나눠 잡는다. pickup = 첫 마디 앞의 못갖춘마디
// 음 높이·길이는 test/data.check.mjs가 마디 길이·줄에서 낼 수 있는 음인지 확인한다.
export const SONGS = [
  { id: 'frere', title: '프레르 자크', from: '프랑스 민요', beats: 4, bpm: 100, note: '코드를 바꾸지 않아요. 두 마디 늦게 들어가면 돌림노래가 돼요. 끝의 낮은 솔은 우쿨렐레에 없어서 높은 솔로 쳐요.',
    bars: ['C | C4 D4 E4 C4', 'C | C4 D4 E4 C4', 'C | E4 F4 G4 2', 'C | E4 F4 G4 2',
      'C | G4 .5 A4 .5 G4 .5 F4 .5 E4 C4', 'C | G4 .5 A4 .5 G4 .5 F4 .5 E4 C4', 'C | C4 G4 C4 2', 'C | C4 G4 C4 2'] },
  { id: 'plane', title: '비행기', from: '미국 노래 〈메리의 어린 양〉', beats: 4, bpm: 104, note: '코드 두 개로 치는 첫 곡이에요.',
    bars: ['C | E4 D4 C4 D4', 'C | E4 E4 E4 2', 'G7 | D4 D4 D4 2', 'C | E4 E4 E4 2', 'C | E4 D4 C4 D4', 'C | E4 E4 E4 2', 'G7 | D4 D4 E4 D4', 'C | C4 4'] },
  { id: 'clementine', title: '클레멘타인', from: '미국 민요', beats: 3, bpm: 100, note: '세 박자 곡이에요. F와 C7, 두 코드로 쳐요.',
    pickup: 'F4 .5 F4 .5',
    bars: ['F | F4 C4 A4 .5 A4 .5', 'F | A4 F4 F4 .5 A4 .5', 'F | C5 C5 Bb4 .5 A4 .5', 'C7 | G4 2 G4 .5 A4 .5', 'C7 | Bb4 Bb4 A4 .5 G4 .5', 'F | A4 F4 F4 .5 A4 .5', 'C7 | G4 C4 E4 .5 G4 .5', 'F | F4 2'] },
  { id: 'jingle', title: '징글벨', from: '피어폰트', beats: 4, bpm: 112, note: '후렴만 쳐요. F에서 C로 돌아오는 자리를 먼저 연습해 두면 편해요.',
    bars: ['C | E4 E4 E4 2', 'C | E4 E4 E4 2', 'C | E4 G4 C4 1.5 D4 .5', 'C | E4 4', 'F | F4 F4 F4 1.5 F4 .5', 'C | F4 E4 E4 E4 .5 E4 .5', 'G7 | E4 D4 D4 E4', 'G7 | D4 2 G4 2',
      'C | E4 E4 E4 2', 'C | E4 E4 E4 2', 'C | E4 G4 C4 1.5 D4 .5', 'C | E4 4', 'F | F4 F4 F4 1.5 F4 .5', 'C | F4 E4 E4 E4 .5 E4 .5', 'G7 | G4 G4 F4 D4', 'C | C4 4'] },
  { id: 'susanna', title: '오 수재너', from: '포스터', beats: 4, bpm: 108, note: 'C, F, G7 세 코드가 고루 나와요.',
    pickup: 'C4 .5 D4 .5',
    bars: ['C | E4 G4 G4 1.5 A4 .5', 'C | G4 E4 C4 1.5 D4 .5', 'C | E4 E4 D4 C4', 'G7 | D4 3 C4 .5 D4 .5', 'C | E4 G4 G4 1.5 A4 .5', 'C | G4 E4 C4 1.5 D4 .5', 'C G7 | E4 E4 D4 D4', 'C | C4 4',
      'F | F4 2 F4 2', 'F | A4 A4 2 A4', 'C | G4 G4 E4 C4', 'G7 | D4 3 C4 .5 D4 .5', 'C | E4 G4 G4 1.5 A4 .5', 'C | G4 E4 C4 1.5 D4 .5', 'C G7 | E4 E4 D4 D4', 'C | C4 3'] },
  { id: 'twinkle', title: '작은 별', from: '프랑스 노래', beats: 4, bpm: 92, note: '한 마디에 코드가 두 개씩 나와요. 느리게부터 해요.',
    bars: ['C | C4 C4 G4 G4', 'F C | A4 A4 G4 2', 'F C | F4 F4 E4 E4', 'G7 C | D4 D4 C4 2', 'C F | G4 G4 F4 F4', 'C G7 | E4 E4 D4 2', 'C F | G4 G4 F4 F4', 'C G7 | E4 E4 D4 2',
      'C | C4 C4 G4 G4', 'F C | A4 A4 G4 2', 'F C | F4 F4 E4 E4', 'G7 C | D4 D4 C4 2'] },
  { id: 'ode', title: '환희의 송가', from: '베토벤', beats: 4, bpm: 104, note: '멜로디를 한 음씩 짚어 보기에 좋은 곡이에요. 낮은 솔은 우쿨렐레에 없어서 높은 솔로 쳐요.',
    bars: ['C | E4 E4 F4 G4', 'G7 | G4 F4 E4 D4', 'C | C4 C4 D4 E4', 'C G7 | E4 1.5 D4 .5 D4 2', 'C | E4 E4 F4 G4', 'G7 | G4 F4 E4 D4', 'C | C4 C4 D4 E4', 'G7 C | D4 1.5 C4 .5 C4 2',
      'G7 C | D4 D4 E4 C4', 'G7 C | D4 E4 .5 F4 .5 E4 C4', 'G7 C | D4 E4 .5 F4 .5 E4 D4', 'C G7 | C4 D4 G4 2', 'C | E4 E4 F4 G4', 'G7 | G4 F4 E4 D4', 'C | C4 C4 D4 E4', 'G7 C | D4 1.5 C4 .5 C4 2'] },
  { id: 'saints', title: '성자의 행진', from: '미국 흑인 영가', beats: 4, bpm: 120, note: '한 코드가 여러 마디 이어져요. 리듬을 바꿔 가며 쳐 봐요.',
    pickup: 'C4 E4 F4',
    bars: ['C | G4 4', 'C | r C4 E4 F4', 'C | G4 4', 'C | r C4 E4 F4', 'C | G4 2 E4 2', 'C | C4 2 E4 2', 'G7 | D4 4', 'G7 | r E4 E4 D4', 'C | C4 3 C4', 'C7 | E4 2 G4 2', 'F | G4 F4 3', 'F | r 2 E4 F4', 'C | G4 2 E4 2', 'C G7 | C4 2 D4 2', 'C | C4 4', 'C | r 4'] },
  { id: 'birthday', title: '생일 축하 노래', from: '힐 자매', beats: 3, bpm: 96, note: 'G, D, C 코드로 쳐요. 진짜 생일에 쓸 수 있어요.',
    pickup: 'D4 .5 D4 .5',
    bars: ['G | E4 D4 G4', 'D | F#4 2 D4 .5 D4 .5', 'D | E4 D4 A4', 'G | G4 2 D4 .5 D4 .5', 'G | D5 B4 G4', 'C | F#4 E4 C5 .5 C5 .5', 'G D | B4 G4 A4', 'G | G4 2'] },
  { id: 'grace', title: '어메이징 그레이스', from: '미국 찬송가', beats: 3, bpm: 84, note: '세 박자를 천천히 채워요. Em이 한 번씩 나와요.',
    pickup: 'D4',
    bars: ['G | G4 2 B4 .5 G4 .5', 'G | B4 2 A4', 'C | G4 2 E4', 'G | D4 2 D4', 'G | G4 2 B4 .5 G4 .5', 'Em | B4 2 A4', 'D | D5 3', 'D | ~D5 2 B4', 'G | D5 2 B4 .5 G4 .5', 'G | B4 2 A4', 'C | G4 2 E4', 'G | D4 2 D4', 'Em | G4 2 B4 .5 G4 .5', 'D | B4 2 A4', 'G | G4 3', 'G | ~G4 2'] },
  { id: 'arirang', title: '아리랑', from: '우리나라 민요', beats: 3, bpm: 88, note: '세 박자로 옮긴 악보예요. 원래 장단은 세마치예요.',
    bars: ['G | D4 1.5 E4 .5 D4 .5 E4 .5', 'G | G4 1.5 A4 .5 G4 .5 A4 .5', 'Em | B4 A4 .5 B4 .5 G4 .5 E4 .5', 'D7 | D4 1.5 E4 .5 D4 .5 E4 .5', 'G | G4 1.5 A4 .5 G4 .5 A4 .5', 'Em | B4 .5 A4 .5 G4 .5 E4 .5 D4 .5 E4 .5', 'C | G4 1.5 A4 .5 G4', 'G | G4 2 r',
      'G | D5 2 D5', 'G D7 | D5 B4 A4', 'Em | B4 A4 .5 B4 .5 G4 .5 E4 .5', 'D7 | D4 1.5 E4 .5 D4 .5 E4 .5', 'G | G4 1.5 A4 .5 G4 .5 A4 .5', 'Em | B4 .5 A4 .5 G4 .5 E4 .5 D4 .5 E4 .5', 'C | G4 1.5 A4 .5 G4', 'G | G4 2 r'] },
  { id: 'aloha', title: '알로하 오에', from: '하와이 노래, 릴리우오칼라니', beats: 4, bpm: 72, note: '우쿨렐레의 고향 하와이의 곡이에요. 후렴만 쳐요.',
    pickup: 'D4 .5',
    bars: ['C | E4 G4 C5 1.5 E4 .5', 'G | D4 G4 B4 1.5 G4 .5', 'D7 | F#4 .75 E4 .25 F#4 .5 G4 .5 A4 .5 A4 .5 C5 .5 C5 .5', 'G | B4 2 G4 1.5 D4 .5', 'C | E4 G4 C5 1.5 E4 .5', 'G | D4 .5 D4 .5 G4 .5 G4 .5 B4 1.5 G4 .5', 'D7 | F#4 1.5 G4 .5 B4 .5 A4 F#4 .5', 'G | G4 3 r .5'] },
];

const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export function midiOf(n) { const m = /^([A-G])([#b]?)(\d)$/.exec(n); return m ? STEP[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1) : null; }
function readNotes(text, at) {
  const out = []; let t = at, tie = 0;
  const tok = text.trim().split(/\s+/);
  for (let i = 0; i < tok.length; i++) {
    const name = tok[i], len = tok[i + 1] && /^[\d.]+$/.test(tok[i + 1]) ? +tok[++i] : 1;
    if (name[0] === '~') tie += len;                            // 앞 마디에서 이어지는 음
    else if (name !== 'r') out.push({ midi: midiOf(name), t, len });
    t += len;
  }
  return { notes: out, end: t, tie };
}
// 우쿨렐레에서 가장 쉬운 자리(개방현 먼저)
export function placeOf(midi) {
  if (midi === 67) return { si: 0, fret: 0 };
  if (midi >= 69) return { si: 3, fret: midi - 69 };
  if (midi >= 64) return { si: 2, fret: midi - 64 };
  return { si: 1, fret: midi - 60 };
}
// 풀어 쓴 곡: bars [{ t, chords:[{id,t,len}], notes }], notes [{midi,t,len,si,fret,bar}], pickup 길이, 전체 박 수
export function readSong(s) {
  const notes = [], bars = []; let pick = 0;
  if (s.pickup) { const p = readNotes(s.pickup, 0); pick = p.end; for (const n of p.notes) notes.push({ ...n, t: n.t - pick, bar: -1 }); }
  s.bars.forEach((line, i) => {
    const [cs, ns] = line.split('|'), ids = cs.trim().split(/\s+/), t = i * s.beats, half = Math.ceil(s.beats / ids.length);
    const r = readNotes(ns, t);
    bars.push({ i, t, end: r.end, chords: ids.map((id, k) => ({ id, t: t + k * half, len: k ? s.beats - half : ids.length > 1 ? half : s.beats })) });
    if (r.tie && notes.length) notes[notes.length - 1].len += r.tie;
    for (const n of r.notes) notes.push({ ...n, bar: i });
  });
  for (const n of notes) Object.assign(n, placeOf(n.midi));
  const chords = [...new Set(bars.flatMap((b) => b.chords.map((c) => c.id)))];
  return { ...s, bars, notes, pick, chords, total: s.bars.length * s.beats };
}
