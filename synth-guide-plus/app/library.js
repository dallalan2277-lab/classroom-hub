import { clamp, denormalize, normalize } from '../audio/parameters.js';
import { K, PATTERNS, tone } from '../learn/curriculum.js';

export const padMapping = {
  x: [[K.cut, 0, normalize(K.cut, 20000)]],
  y: [[K.res, 0, .8]]
};

export function xyValue(id, from, to, position) {
  return denormalize(id, from + (to - from) * position);
}

export function padPosition(values) {
  return [padMapping.x[0], padMapping.y[0]].map(([id, from, to]) =>
    clamp((normalize(id, values[id]) - from) / (to - from)));
}

function sound(id, name, part, how, tryText, tryParam, values) {
  return { id, name, part, how, tryText, tryParam, params: tone(values), mapping: padMapping };
}

export const presets = [
  sound('class-organ', '오르간', '발진기',
    '발진기의 사각파만 울려요. 음량 엔벨로프가 누르는 동안 크기를 유지해요.',
    '톱니파 크기를 올려 두 파형이 섞이는 소리를 들어 보세요.', K.saw,
    { pulse: 1, saw: 0, a: 5, s: 1, r: 32, cut: 4100, level: .257 }),
  sound('string-pluck', '플럭', '엔벨로프',
    '음량 엔벨로프가 소리를 바로 키웠다가 빠르게 줄여요. 변조 엔벨로프는 필터를 함께 닫아서 줄을 튕기는 소리처럼 들려요.',
    '디케이를 늘려 소리가 줄어드는 시간을 길게 해 보세요.', K.d,
    { a: 0, d: 380, s: 0, r: 180, cut: 520, open: .44, ma: 0, md: 215, ms: 0, mr: 140, level: .94 }),
  sound('soft-pad', '부드러운 패드', '엔벨로프',
    '음량 엔벨로프의 어택과 릴리스가 길어요. 소리가 서서히 피었다가 손을 떼도 이어져요.',
    '건반을 3초쯤 누르다가 떼어 보세요. 그다음 릴리스를 줄여 손을 뗀 뒤의 소리를 견주어 보세요.', K.r,
    { a: 680, s: .92, r: 1520, cut: 2420, level: .51 }),
  sound('singing-vibrato', '비브라토 노래', 'LFO',
    'LFO가 음높이를 조금씩 흔들어요. 길게 누르면 목소리가 떨리는 것처럼 들려요.',
    '음높이 LFO 폭을 키워 떨리는 폭을 바꿔 보세요.', K.vib,
    { cut: 3400, vib: .45, rate: 5.4, a: 65, r: 210, level: .455 }),
  sound('falling-laser', '레이저', '엔벨로프',
    '음높이를 움직이는 변조 엔벨로프가 처음 음을 높였다가 빠르게 내려요. 그래서 레이저 같은 소리가 나요.',
    '변조 엔벨로프의 디케이를 늘려 음높이가 내려오는 시간을 비교해 보세요.', K.md,
    { pulse: 1, saw: 0, a: 0, d: 500, s: 0, r: 185, drop: 35, ma: 0, md: 330, ms: 0, level: .5 }),
  sound('electronic-kick', '전자 킥', '엔벨로프',
    '변조 엔벨로프가 음높이를 아주 빨리 떨어뜨려요. 필터가 높은 떨림을 줄여 북처럼 둥글게 들려요.',
    '음높이 엔벨로프 폭을 조금 줄여 첫 소리가 어떻게 달라지는지 들어 보세요.', K.drop,
    { pulse: 1, saw: 0, pitch: -17, a: 0, d: 330, s: 0, r: 80, cut: 760, drop: 25, ma: 0, md: 95, ms: 0, level: .91 }),
  sound('wah-bass', '와우 베이스', '필터 + 엔벨로프',
    '건반을 누를 때마다 변조 엔벨로프가 필터를 잠깐 열었다 닫아요. 공명이 커서 ‘와우’ 하고 들려요.',
    '공명을 내려 ‘와우’ 소리가 어떻게 달라지는지 들어 보세요.', K.res,
    { pitch: -12, a: 5, d: 415, s: .78, r: 84, cut: 350, res: .62, open: .36, ma: 95, md: 405, ms: 0, level: .99 }),
  sound('noise-hat', '하이햇', '발진기 + 엔벨로프',
    '발진기의 잡음이 아주 짧게 울려요. 음량 엔벨로프가 소리를 바로 줄여서 심벌즈를 닮은 ‘칫’ 소리가 나요.',
    '디케이를 길게 해서 잡음이 남는 시간을 바꿔 보세요.', K.d,
    { noise: 1, saw: 0, a: 0, d: 92, s: 0, r: 50, cut: 11250, level: .641 }),
  sound('rising-wind', '바람', '필터',
    '필터의 공명이 잡음 속 한 부분을 키워요. LFO가 차단 주파수를 천천히 흔들어 바람 소리가 움직여요.',
    '필터 LFO 폭을 0%로 내려 멈춘 바람과 비교해 보세요.', K.wah,
    { noise: 1, saw: 0, a: 790, r: 2150, cut: 1040, res: .66, wah: .16, rate: .32, level: .98 }),
  sound('rotor', '헬리콥터', '발진기 + LFO',
    '발진기의 잡음이 이어져요. LFO가 음량을 빠르게 흔들어 날개가 도는 것처럼 들려요.',
    'LFO 빠르기를 낮춰 날개가 느리게 도는 소리를 들어 보세요.', K.rate,
    { noise: 1, saw: 0, cut: 2620, a: 15, r: 90, level: .95, trem: .46, rate: 10.8 }),
  sound('water-drop', '물방울', '엔벨로프',
    '변조 엔벨로프가 낮게 시작한 음을 빠르게 끌어올려요. 음량도 금방 줄어들어 물방울처럼 들려요.',
    '음높이 엔벨로프 폭을 0반음 가까이 올려 소리를 비교해 보세요.', K.drop,
    { pulse: 1, saw: 0, a: 0, d: 164, s: 0, r: 83, cut: 1570, drop: -14, ma: 0, md: 92, ms: 0, level: .8 }),
  sound('wobble-bass', '워블 베이스', '필터 + LFO',
    'LFO가 필터를 열었다 닫아요. 저음이 밝아졌다 어두워지기를 되풀이해요.',
    'LFO 모양을 사각파로 바꿔 저음이 어떻게 흔들리는지 들어 보세요.', K.shape,
    { pulse: .69, saw: .82, pitch: -12, fine: 7, cut: 530, res: .43, wah: .21, rate: 4.65, level: .77 }),
  sound('wide-siren', '사이렌', 'LFO',
    'LFO가 음높이를 천천히, 큰 폭으로 오르내리게 해요. 길게 누르면 사이렌처럼 들려요.',
    '음높이 LFO 폭을 줄이고 건반을 길게 눌러 보세요.', K.vib,
    { cut: 3050, vib: 7.4, rate: .62, level: .465 }),
  sound('handheld-game', '게임기', '발진기',
    '발진기의 사각파만 울려요. 한 번 떨릴 때 위에 있는 시간을 74%로 늘려서 옛 게임기처럼 또렷한 소리가 나요.',
    '사각파 위쪽 비율을 가운데(50%)로 옮겨 음색을 비교해 보세요.', K.width,
    { pulse: 1, saw: 0, width: .48, cut: 7800, a: 0, r: 46, level: .28 })
];

// 가장 크게 일한 부분(part) 말고도 함께 일한 부분. 자유 연주의 짐작 활동(guess.js)이 쓴다.
const also = { 'string-pluck': ['필터'], 'electronic-kick': ['필터'], 'rising-wind': ['발진기', 'LFO'] };
for (const one of presets) one.also = also[one.id] ?? [];

const keptIdeas = {
  'my-F2': ['필터', '필터의 차단 주파수를 내려 높은 떨림을 줄인 소리예요. 음높이는 처음과 같아요.',
    '차단 주파수를 올려 문이 열리는 것처럼 소리를 바꿔 보세요.', K.cut],
  'my-E1': ['엔벨로프', '엔벨로프의 어택과 릴리스를 늘리고 서스테인을 올린 소리예요. 건반을 3초쯤 누르고 있다가 떼어 보세요.',
    '릴리스를 바꿔 손을 뗀 뒤 소리가 남는 시간을 들어 보세요.', K.r],
  'my-L1': ['LFO', 'LFO가 음높이를 천천히, 넓게 흔드는 소리예요. 건반을 3초쯤 길게 눌러 보세요.',
    '음높이 LFO 폭을 줄여 사이렌이 흔들리는 폭을 바꿔 보세요.', K.vib],
  'my-M1': ['발진기 + 엔벨로프', '발진기의 파형을 잡음으로 바꾸고, 엔벨로프로 아주 짧게 끊은 소리예요.',
    '디케이를 바꿔 전자 드럼 소리를 길게 해 보세요.', K.d],
  'my-M2': ['필터 + LFO', 'LFO를 필터에 이은 소리예요. 필터가 되풀이해 열렸다 닫혀서 ‘와브와브’ 하고 울려요.',
    'LFO 빠르기를 바꿔 저음이 흔들리는 빠르기를 들어 보세요.', K.rate],
  'my-M3': ['발진기 + LFO', '발진기의 잡음을 쓰고, LFO가 음량을 빠르게 흔드는 소리예요.',
    '음량 LFO 폭을 바꿔 날개 소리를 비교해 보세요.', K.trem]
};

export function keptSound({ id, name, values }) {
  const [part, how, tryText, tryParam] = keptIdeas[id] ?? [
    '필터', '소리 실험실에서 손잡이를 바꿔 만든 소리예요.', '차단 주파수를 옮겨 소리를 비교해 보세요.', K.cut
  ];
  const prefix = id === 'my-M2' || id === 'my-M3' ? '내 ' : '';
  return { id, name: prefix + name.replace(/\s*\(도전\)/g, ''), part, how, tryText, tryParam, params: values, mapping: padMapping };
}

const suggestedPatterns = {
  'wide-siren': 'slow-steps', 'my-L1': 'slow-steps', 'rising-wind': 'slow-steps',
  'wobble-bass': 'wobbling-bass', 'my-M2': 'wobbling-bass',
  'noise-hat': 'class-melody', 'my-M1': 'class-melody'
};
export const suggestedPattern = id => suggestedPatterns[id] ?? patterns[0].id;

const noDrums = [[], [], []];
const even = (notes, spacing, hold) => notes.map((note, index) => [index * spacing, note, hold]);
const star = [
  [60,60,67,67,69,69,67], [65,65,64,64,62,62,60],
  [67,67,65,65,64,64,62], [67,67,65,65,64,64,62],
  [60,60,67,67,69,69,67], [65,65,64,64,62,62,60]
];

export const patterns = [
  { id: 'sparkle', name: '반짝이는 가락', bpm: 120, beats: 2,
    notes: even([60,63,67,70,72,70,67,63], .25, .2), drums: noDrums },
  { id: 'little-star', name: '작은 별', bpm: 100, beats: star.length * 8,
    notes: star.flatMap((line, phrase) => line.map((note, beat) => [phrase * 8 + beat, note, beat === 6 ? 1.8 : .88])),
    drums: noDrums },
  { id: 'running-bass', name: '달리는 저음', bpm: 124, beats: 4,
    notes: even([48,48,60,48,55,48,58,60], .5, .4), drums: noDrums },
  { id: 'slow-steps', name: '느린 걸음', bpm: 80, beats: 8,
    notes: even([60,63,67,65], 2, 2), drums: noDrums },
  { ...PATTERNS.wob, id: 'wobbling-bass', name: '흔들리는 저음' },
  { ...PATTERNS.today, id: 'class-melody', name: '오늘의 가락' },
  { id: 'drum-break', name: '드럼만', bpm: 108, beats: 8, notes: [],
    drums: [[0, 2.5, 4, 7], [1, 3, 5, 7.5], [.5, 1.5, 2, 3.5, 4.5, 5.5, 6.5, 7.25]], accent: .45 }
];
