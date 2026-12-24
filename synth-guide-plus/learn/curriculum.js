// 소리 실험실의 내용: 단계, 문항, 들려줄 소리와 가락, 판정에 붙이는 말. 2차시의 음악 만들기에 쓰는 소리와 연주 모양은 piece.js에 있다.
// 화면마다의 제목과 안내, 해 본 다음에 나오는 설명은 learn/stage/steps/의 단계 파일에 있다.
//
// 글을 고칠 때 지킬 것
//  · 먼저 듣거나 돌려 보고, 이름과 까닭은 그다음에 말한다.
//  · 한 가지에 이름 하나. 처음 나올 때 뜻을 붙이고, 그 뒤로는 같은 이름만 쓴다.
//  · 물음에 답하기 전에는 제목·안내·이름표·교사 화면 어디에도 답을 적지 않는다.

import { defaults } from '../audio/parameters.js';

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const inner of Object.values(value)) deepFreeze(inner);
  }
  return value;
}

// ------------------------------------------------------------------ 소리

// 소리 값에 쓰는 짧은 이름.
const KEYS = {
  pulse: 'oscillator_pulse_amplitude', width: 'oscillator_pulse_width', saw: 'oscillator_saw_amplitude', noise: 'oscillator_noise_amplitude',
  fine: 'oscillator_saw_detune_fine', coarse: 'oscillator_saw_detune_coarse',
  pitch: 'oscillator_pitch_offset', vib: 'oscillator_pitch_offset_lfo_amount', drop: 'oscillator_pitch_offset_envelope_amount', glide: 'glide_time',
  a: 'amplitude_envelope_attack', d: 'amplitude_envelope_decay', s: 'amplitude_envelope_sustain', r: 'amplitude_envelope_release',
  level: 'amplitude', trem: 'amplitude_lfo_amount',
  cut: 'filter_frequency', res: 'filter_resonance', wah: 'filter_lfo_amount', open: 'filter_envelope_amount',
  shape: 'lfo_shape', rate: 'lfo_frequency',
  ma: 'modulation_envelope_attack', md: 'modulation_envelope_decay', ms: 'modulation_envelope_sustain', mr: 'modulation_envelope_release'
};
export const K = deepFreeze({ ...KEYS });

// 견줄 때 크기가 같게 들리는 값(한 음을 길게 울릴 때).
export const LEVEL = deepFreeze({ pulse: .245, saw: .417, noise: .273 });

// 모든 단계의 바탕 소리: 톱니파 하나, 필터는 열려 있고 아무것도 흔들리지 않는다.
const base = { ...defaults, ...Object.fromEntries(Object.entries({
  pulse: 0, saw: 1, noise: 0, cut: 8000, res: 0, a: 5, d: 200, s: 1, r: 60, level: LEVEL.saw, vib: 0, wah: 0, trem: 0
}).map(([key, value]) => [KEYS[key], value])) };
export const tone = values => ({ ...base, ...Object.fromEntries(Object.entries(values).map(([key, value]) => {
  if (!KEYS[key]) throw new RangeError('unknown value: ' + key);
  return [KEYS[key], value];
})) });
export const L0 = deepFreeze({ ...base });

// 파형 하나만 남긴 소리.
export const only = (wave, values = {}) => tone({ pulse: 0, saw: 0, noise: 0, [wave]: 1, level: LEVEL[wave], ...values });

// 음 하나는 가온다 아래의 솔(MIDI 55). 한 번 들을 때 2초 누른다.
export const PLAY = deepFreeze({ note: 55, once: 2, tailFade: 6, holdMax: 8, abMax: 6 });

// 가락: [박, MIDI, 길이(박)]. 드럼은 [킥, 스네어, 하이햇]. 이번 수업에 쓰려고 새로 지었다.
const eighths = [.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5];
const melody = [[0, 55, .45], [.5, 59, .45], [1, 62, .9], [2, 64, .45], [2.5, 62, .45], [3, 59, .9], [4, 57, .45], [4.5, 59, .45], [5, 62, .9], [6, 59, .45], [6.5, 57, .45], [7, 55, .9]];
export const PATTERNS = deepFreeze({
  today: { bpm: 112, beats: 8, notes: melody, drums: [[0, 2.5, 4, 6.5], [2, 6], eighths], accent: .5 },
  calm: { bpm: 84, beats: 8, notes: melody, drums: [[], [], []] },
  slow: { bpm: 80, beats: 8, notes: [[0, 55, 1.9], [2, 62, 1.9], [4, 59, 1.9], [6, 57, 1.9]], drums: [[], [], []] },
  quick: { bpm: 120, beats: 4, notes: [60, 63, 67, 70, 72, 70, 67, 63, 60, 63, 67, 70, 72, 70, 67, 63].map((note, i) => [i * .25, note, .2]), drums: [[], [], []] },
  wob: { bpm: 140, beats: 8, notes: [[0, 55, 1.9], [2, 55, 1.9], [4, 58, 1.9], [6, 53, 1.9]], drums: [[0, 2.5, 4, 6.5], [2, 6], [1, 3, 5, 7]], accent: .45 },
  hat: { bpm: 110, beats: 4, notes: [0, .5, 1, 1.5, 2, 2.5, 3, 3.5].map(beat => [beat, 60, .45]), drums: [[0, 2.5], [1, 3], []], accent: .5 },
  fly: { bpm: 100, beats: 4, notes: [[0, 55, 3.8]], drums: [[], [], []] },
  swell: { bpm: 60, beats: 5, notes: [[0, 55, 4.8]], drums: [[], [], []] }
});

export const SOUNDS = deepFreeze({
  // 1단계: 한 대가 내는 세 가지 소리, 부분을 하나씩 더한 소리
  organ: only('pulse', { cut: 3000, r: 40, level: .26 }),
  pluck: tone({ a: 0, d: 350, s: 0, r: 200, cut: 500, open: .42, ma: 0, md: 220, ms: 0, mr: 150, level: .92 }),
  pad: tone({ a: 110, r: 420, cut: 1300, vib: .35, rate: 5.5, level: .53 }),
  part1: tone({ cut: 20000, r: 30, level: .4 }),
  part2: tone({ cut: 900, r: 30, level: .6 }),
  part3: tone({ cut: 900, d: 700, s: 0, r: 250, level: 1 }),
  part4: tone({ cut: 900, d: 700, s: 0, r: 250, vib: .6, rate: 6, level: 1 }),
  // 2단계: 파형 셋. 한 음(가린 소리)과 가락(반주)에서 크기가 같게 들리도록 값이 다르다.
  pulse: only('pulse'), saw: only('saw'), noise: only('noise'),
  pulseTune: only('pulse', { cut: 20000, level: .234 }), sawTune: only('saw', { cut: 20000, level: .4 }), noiseTune: only('noise', { cut: 20000, level: .267 }),
  // 3단계: 음량만 줄인 소리와 필터로 어두워진 소리. 크기는 둘이 비슷하게 들리도록 잡았다(잰 값으로는 앞이, 귀로는 뒤가 조금 더 작다).
  full: tone({}), softer: tone({ level: .086 }), darker: tone({ cut: 400 }),
  behindDoor: tone({ cut: 500 }),
  // 4단계
  plucked: tone({ a: 0, d: 250, s: 0, r: 150 }), bloom: tone({ a: 800, r: 2000 }),
  // 5단계: 흔들리는 곳만 다르고 빠르기(1초에 3번)는 같다.
  siren: tone({ cut: 3000, vib: 7, rate: .6 }),
  shakePitch: tone({ cut: 2500, vib: 2, rate: 3 }), shakeFilter: tone({ cut: 700, res: .3, wah: .16, rate: 3, level: .7 }), shakeLevel: tone({ cut: 2500, level: .28, trem: .24, rate: 3 }),
  // 가린 소리는 파형을 바꿔서, 앞 화면에서 들은 소리를 외운 것만으로는 맞힐 수 없다.
  guessPitch: only('pulse', { cut: 3000, vib: 1.6, rate: 2.4 }), guessFilter: tone({ pulse: .7, saw: .7, cut: 800, res: .25, wah: .17, rate: 2.4, level: .5 }), guessLevel: only('pulse', { cut: 3000, level: .17, trem: .15, rate: 2.4 }),
  // 6단계: 처음 소리와 목표 소리
  hatFrom: tone({ cut: 12000, a: 0, r: 40, level: .4 }), hat: only('noise', { cut: 12000, a: 0, d: 60, s: 0, r: 40, level: .75 }),
  wobbleFrom: tone({ pitch: -12, pulse: .7, saw: .8, fine: 7, cut: 3000, res: .45, level: .75, rate: 1 }), wobble: tone({ pitch: -12, pulse: .7, saw: .8, fine: 7, cut: 500, res: .45, wah: .2, rate: 4.667, level: .75 }),
  flyFrom: tone({ cut: 1600, level: .4, rate: 2 }), fly: only('noise', { cut: 1600, trem: .9, rate: 11, level: 1 }),
  // 7단계
  lowLoud: tone({ pitch: -12, cut: 3000, level: .5 }), highSoft: tone({ cut: 3000, level: .16 }),
  opening: tone({ pulse: .4, saw: .9, cut: 260, r: 80, level: .7 }),
  swell: only('noise', { a: 5, r: 200, cut: 900, res: .5, wah: .15, rate: .5, level: 1 }),
  broken: tone({ a: 3000, r: 60, level: .51 }), fixed: tone({ a: 5, r: 60, level: .51 })
});

// ------------------------------------------------------------------ 이름

// 소리가 지나가는 길의 두 칸(발진기, 필터)과 값을 움직이는 두 칸(엔벨로프, LFO).
export const MAP_CELLS = deepFreeze([
  { id: 1, name: '발진기', sub: '떨림을 만들어요' },
  { id: 2, name: '필터', sub: '높은 떨림을 줄여요' },
  { id: 3, name: '엔벨로프', sub: '한 음의 크기 변화를 그려요' },
  { id: 4, name: 'LFO', sub: '다른 값을 되풀이해 흔들어요' }
]);
export const HELP_LINKS = deepFreeze({ pulse: 'a02', saw: 'a02', noise: 'a02', pitch: 'a02', filter: 'a03', 'amp-env': 'a04', amp: 'a04', lfo: 'a05' });

// 낱말 뜻(자유 연주의 도움말과 목차에서 함께 쓴다).
export const WORDS = deepFreeze([
  ['음색', '높이와 크기가 같아도 다르게 들리는 소리의 색깔'],
  ['파형', '소리의 떨림을 선으로 그린 모양'],
  ['Hz(헤르츠)', '1초에 떨리는 횟수를 세는 단위'],
  ['반음', '피아노에서 바로 옆 건반(검은건반 포함)까지의 음높이 차이'],
  ['배음', '바탕이 되는 떨림의 2배, 3배, 4배…로 떨리며 함께 울리는 소리'],
  ['발진기', '전기로 떨림을 만드는 부분'],
  ['필터', '정한 높이보다 높은 떨림을 줄이는 부분'],
  ['차단 주파수', '필터가 줄이기 시작하는 높이(CUTOFF)'],
  ['공명', '차단 주파수 바로 근처의 떨림을 키우는 정도(RESONANCE)'],
  ['엔벨로프', '건반을 누를 때마다 값이 변해 가는 모양을 정하는 부분'],
  ['변조 엔벨로프', '음량 대신 음높이나 필터 같은 값을 움직이는 엔벨로프'],
  ['어택', '소리가 가장 커질 때까지 걸리는 시간(ATTACK)'],
  ['디케이', '가장 커진 뒤 줄어드는 시간(DECAY)'],
  ['서스테인', '누르고 있는 동안 남아 있는 크기(SUSTAIN)'],
  ['릴리스', '손을 뗀 뒤 사라지는 시간(RELEASE)'],
  ['LFO', '아주 느린 떨림으로 다른 값을 되풀이해 흔드는 부분(Low Frequency Oscillator, 느린 발진기)']
]);

// ------------------------------------------------------------------ 문항

const wave = [{ value: 'pulse', label: '사각파' }, { value: 'saw', label: '톱니파' }, { value: 'noise', label: '잡음' }];
const waveQuestion = {
  options: wave,
  wrong: {
    pulse: '사각파는 텅 빈 느낌이 나요. 양옆 소리와 번갈아 들으며 다시 골라 보세요.',
    saw: '톱니파는 꽉 차고 날카로운 느낌이 나요. 양옆 소리와 번갈아 들으며 다시 골라 보세요.',
    noise: '잡음은 따라 부를 수 있는 높이가 없어요. 이 소리에 높이가 있는지 들어 보세요.'
  }
};
const waveRight = { pulse: '맞아요, 사각파예요. 텅 빈 느낌이 나요.', saw: '맞아요, 톱니파예요. 꽉 차고 날카로운 느낌이 나요.', noise: '맞아요, 잡음이에요. 따라 부를 높이가 없어요.' };
const waveReveal = { pulse: '사각파였어요. 텅 빈 느낌이 나요. 왼쪽 소리와 다시 견주어 보세요.', saw: '톱니파였어요. 꽉 차고 날카로운 느낌이 나요. 오른쪽 소리와 다시 견주어 보세요.', noise: '잡음이었어요. 양옆 소리와 달리 따라 부를 높이가 없어요.' };

const place = [{ value: 'pitch', label: '음높이' }, { value: 'filter', label: '필터' }, { value: 'level', label: '음량' }];
const placeSaid = {
  pitch: '음이 올라갔다 내려갔다 했어요. LFO가 음높이를 흔들었어요.',
  filter: '높이는 그대로인데 어두워졌다 밝아졌다 했어요. LFO가 필터를 흔들었어요.',
  level: '높이와 음색은 그대로인데 커졌다 작아졌다 했어요. LFO가 음량을 흔들었어요.'
};
const placeQuestion = {
  options: place,
  wrong: {
    pitch: '따라 불러 보세요. 음이 정말 오르내리나요?',
    filter: '음색이 어두워졌다 밝아졌다 하나요, 아니면 다른 것이 바뀌나요? 다시 들어 보세요.',
    level: '소리가 작아졌다 커졌다 하기만 하나요? 높이나 음색도 바뀌는지 다시 들어 보세요.'
  }
};

// 가린 소리의 순서. 셋이 한 번씩 나오지 않을 수도 있어서 남은 것으로 셋째를 맞힐 수 없다.
export const ORDERS = deepFreeze({
  wave: [['saw', 'pulse', 'saw'], ['pulse', 'saw', 'pulse'], ['noise', 'saw', 'pulse'], ['saw', 'noise', 'pulse'], ['pulse', 'noise', 'saw'], ['pulse', 'pulse', 'saw']],
  place: [['pitch', 'filter', 'level'], ['filter', 'level', 'filter'], ['level', 'pitch', 'filter'], ['pitch', 'level', 'filter'], ['filter', 'pitch', 'level'], ['level', 'filter', 'level']]
});

// 점수에 넣지 않는 물음(생각을 모으는 물음)과 넣는 물음. 점수는 CHECKS에 있는 것만 센다.
export const QUESTIONS = deepFreeze({
  Q1: {
    label: '세 소리에서 달라진 것', answer: 'color',
    options: [{ value: 'pitch', label: '음높이' }, { value: 'speed', label: '빠르기' }, { value: 'color', label: '소리의 색깔' }],
    right: '맞아요. 높이와 빠르기가 같아도 소리의 색깔은 다를 수 있어요. 이 색깔을 음색이라고 해요.',
    reveal: '달라진 것은 소리의 색깔이에요. 이 색깔을 음색이라고 해요.',
    wrong: { pitch: '세 가락을 따라 불러 보세요. 음의 높이는 모두 같아요.', speed: '가락에 맞춰 손뼉을 쳐 보세요. 빠르기는 모두 같아요.' }
  },
  Q2: {
    label: '신디사이저를 만든 까닭', answer: 'color',
    options: [{ value: 'loud', label: '더 크게 울리려고' }, { value: 'color', label: '음색을 직접 만들고 바꾸려고' }, { value: 'record', label: '연주를 녹음하려고' }],
    right: '맞아요. 떨림을 만들고 바꾸는 부분이 따로 있어서, 음색을 연주자가 직접 정할 수 있어요.',
    reveal: '음색을 직접 만들고 바꾸려고 만들었어요. 그래서 떨림을 만드는 부분과 바꾸는 부분이 따로 있어요.',
    wrong: { loud: '크게 울리는 일은 앰프와 스피커가 해요. 상자마다 무슨 일을 하는지 다시 읽어 보세요.', record: '녹음하는 기계는 이미 있었어요. 상자마다 무슨 일을 하는지 다시 읽어 보세요.' }
  },
  Q3: {
    label: '음높이를 바꾼 것', answer: 'count',
    options: [{ value: 'count', label: '떨림 횟수' }, { value: 'width', label: '떨림 폭' }],
    right: '맞아요. 1초에 많이 떨릴수록 높은 소리가 나요. 떨림 폭은 소리의 크기를 바꿔요.',
    reveal: '떨림 횟수예요. 1초에 많이 떨릴수록 높은 소리가 나요.',
    wrong: { width: '떨림 폭 손잡이만 움직여 보세요. 높이가 바뀌나요, 크기가 바뀌나요?' }
  },
  Q4: {
    label: '두 소리의 다른 점', answer: 'shape',
    options: [{ value: 'pitch', label: '음높이' }, { value: 'wave', label: '파형' }, { value: 'shape', label: '커지고 사라지는 모양' }],
    right: '맞아요. 파형도 음높이도 같은데, 커지고 사라지는 모양만 달라요. 이 모양을 정하는 부분이 엔벨로프예요.',
    reveal: '커지고 사라지는 모양이 달라요. 이 모양을 정하는 부분이 엔벨로프예요.',
    wrong: { pitch: '두 소리를 따라 불러 보세요. 음높이는 같아요.', wave: '두 소리 모두 톱니파예요. 소리가 어떻게 시작하고 끝나는지 들어 보세요.' }
  },
  W1: { label: '가린 소리 1', ...waveQuestion }, W2: { label: '가린 소리 2', ...waveQuestion }, W3: { label: '가린 소리 3', ...waveQuestion },
  F1: {
    label: '어두워진 소리와 까닭', answer: '2high',
    options: [
      { value: '1all', label: '소리 1, 모든 떨림이 똑같이 줄어서' }, { value: '1high', label: '소리 1, 높은 떨림이 많이 줄어서' },
      { value: '2all', label: '소리 2, 모든 떨림이 똑같이 줄어서' }, { value: '2high', label: '소리 2, 높은 떨림이 많이 줄어서' }
    ],
    right: '맞아요. 소리 2는 높은 떨림이 많이 줄어서, 크게 키워도 처음 음색으로 돌아오지 않아요.',
    reveal: '소리 2예요. 소리 1은 키우면 처음 소리로 돌아오지만, 소리 2는 키워도 어두워요. 높은 떨림이 많이 줄었기 때문이에요.',
    wrong: {
      '1all': '소리 1은 작아졌을 뿐 음색은 처음과 같아요. 음색까지 달라진 것은 어느 쪽일까요?',
      '1high': '높은 떨림이 많이 줄었다면 음색이 어두워졌을 거예요. 소리 1의 음색을 처음 소리와 견주어 보세요.',
      '2all': '소리는 맞게 골랐어요. 모든 떨림이 똑같이 줄었다면 음색은 그대로였을 거예요. 까닭을 다시 골라 보세요.'
    }
  },
  L2: { label: 'LFO가 흔든 곳 1', ...placeQuestion }, L3: { label: 'LFO가 흔든 곳 2', ...placeQuestion }, L4: { label: 'LFO가 흔든 곳 3', ...placeQuestion },
  Q5: {
    label: '박이 흐릿해진 까닭', answer: 'release',
    options: [{ value: 'pitch', label: '음이 너무 높아서' }, { value: 'release', label: '앞 소리가 오래 남아서' }, { value: 'fast', label: '음악이 더 빨라서' }],
    right: '맞아요. 릴리스가 길어서 앞 소리가 다음 소리와 겹쳐요. 박을 알려 주는 소리는 금방 사라지면 더 또렷해요.',
    reveal: '앞 소리가 오래 남아서예요. 릴리스를 줄이면 금방 사라져서 박이 또렷해져요.',
    wrong: { pitch: '두 음악에서 음높이가 달라진 곳은 없어요. 소리가 끝나는 모양을 견주어 보세요.', fast: '두 음악의 빠르기는 똑같아요. 소리가 끝나는 모양을 견주어 보세요.' }
  },
  M1a: { label: '전자 드럼에서 달라진 두 곳', answer: 'osc+env' },
  M2a: { label: '워블 베이스에서 달라진 두 곳', answer: 'filter+lfo' },
  M3a: { label: '헬리콥터에서 달라진 두 곳', answer: 'osc+lfo' },
  P1: {
    label: '더 높은 소리의 떨림', answer: 'b',
    options: [{ value: 'a', label: '위쪽 떨림' }, { value: 'b', label: '아래쪽 떨림' }, { value: 'same', label: '높이가 같다' }],
    right: '맞아요. 같은 시간 동안 더 많이 떨려서 더 높은 소리예요. 떨림 폭이 작아서 소리는 더 작아요.',
    reveal: '아래쪽이에요. 같은 시간 동안 더 많이 떨리면 높은 소리예요. 위쪽은 떨림 폭이 커서 더 클 뿐이에요.',
    wrong: { a: '위쪽은 떨림 폭이 커요. 폭은 크기를 정해요. 높이는 무엇이 정했나요?', same: '같은 시간 동안 몇 번 떨리는지 세어 보세요. 두 그림이 달라요.' }
  },
  T1: {
    label: '점점 달라지는 가락의 까닭', answer: 'filter',
    options: [{ value: 'pitch', label: '음을 점점 높였다' }, { value: 'level', label: '음량만 천천히 키웠다' }, { value: 'filter', label: '필터를 천천히 열었다' }, { value: 'attack', label: '어택을 점점 늘렸다' }],
    right: '맞아요. 필터를 열수록 높은 떨림이 더 많이 지나가서 음색이 밝아져요. 노래에서 신나는 부분이 나오기 바로 전에도 이렇게 필터를 천천히 열곤 해요.',
    reveal: '필터를 천천히 연 소리예요. 높은 떨림이 더 많이 지나가면서 음색이 밝아졌어요.',
    wrong: { level: '소리가 커지기만 했나요? 처음과 끝의 음색을 견주어 보세요.', pitch: '가락을 따라 불러 보세요. 음의 높이는 처음부터 끝까지 같아요.', attack: '음 하나하나가 시작하는 모양은 그대로예요. 음색이 어떻게 달라지는지 들어 보세요.' }
  },
  T2: {
    label: '처음 듣는 소리를 만든 방법', answer: 'noiseFilter',
    options: [{ value: 'sawPitch', label: '톱니파, LFO를 음높이에' }, { value: 'noiseFilter', label: '잡음, LFO를 필터에' }, { value: 'noiseAttack', label: '잡음, 어택만 길게' }, { value: 'pulseLevel', label: '사각파, LFO를 음량에' }],
    right: '맞아요. 따라 부를 높이가 없으니 잡음이고, 음색이 어두워졌다 밝아졌다 되풀이하니 LFO가 필터를 흔든 소리예요.',
    reveal: '잡음을 쓰고 LFO로 필터를 흔든 소리예요. 따라 부를 높이가 없고, 음색이 되풀이해 바뀌어요.',
    wrong: { sawPitch: '소리를 따라 불러 보세요. 따라 부를 높이가 있나요?', noiseAttack: '어택은 음이 시작할 때 한 번만 일해요. 이 소리는 몇 번 되풀이해 바뀌나요?', pulseLevel: '사각파라면 따라 부를 높이가 들려요. 이 소리에도 높이가 있나요?' }
  },
  T3: {
    label: '빠른 가락이 안 들리는 까닭', answer: 'attack',
    options: [{ value: 'cut', label: '필터를 더 연다' }, { value: 'decay', label: '디케이를 늘린다' }, { value: 'depth', label: 'LFO 폭을 넓힌다' }, { value: 'attack', label: '어택을 짧게 줄인다' }],
    right: '맞아요. 어택이 3초나 되어서 소리가 커지기도 전에 다음 음으로 넘어갔어요.',
    reveal: '어택을 줄여야 해요. 어택이 3초나 되어서 소리가 커지기도 전에 다음 음으로 넘어갔어요.',
    wrong: { cut: '필터는 이미 활짝 열려 있어요. 소리가 가장 커질 때까지 걸리는 시간을 보세요.', decay: '디케이는 가장 커진 뒤 줄어드는 시간이에요. 여기서는 가장 커지기도 전에 음이 끝나요.', depth: 'LFO로 더 넓게 흔들어도, 커지기 전에 음이 끝나는 것은 그대로예요. 한 음의 시작을 보세요.' }
  }
});
export const waveText = deepFreeze({ right: waveRight, reveal: waveReveal });
export const placeText = deepFreeze({ right: Object.fromEntries(Object.entries(placeSaid).map(([key, text]) => [key, '맞아요. ' + text])), reveal: placeSaid });

// 점수에 넣는 18문항(모두 1차시). make는 손잡이로 만든 소리를 컴퓨터가 살펴보는 것, 나머지는 고르기 문항.
export const CHECKS = deepFreeze([
  { id: 'W1', step: 'a02', group: 'hear' }, { id: 'W2', step: 'a02', group: 'hear' }, { id: 'W3', step: 'a02', group: 'hear' },
  { id: 'F1', step: 'a03', group: 'hear' },
  { id: 'F2', step: 'a03', group: 'make', make: true, label: '문밖에서 들리는 소리' },
  { id: 'E1', step: 'a04', group: 'make', make: true, label: '피어나 오래 남는 소리' },
  { id: 'L1', step: 'a05', group: 'make', make: true, label: '사이렌 소리' },
  { id: 'L2', step: 'a05', group: 'hear' }, { id: 'L3', step: 'a05', group: 'hear' }, { id: 'L4', step: 'a05', group: 'hear' },
  { id: 'M1a', step: 'a06', group: 'hear' }, { id: 'M1', step: 'a06', group: 'make', make: true, label: '전자 드럼 소리' },
  { id: 'M2a', step: 'a06', group: 'hear' }, { id: 'M2', step: 'a06', group: 'make', make: true, label: '워블 베이스' },
  { id: 'P1', step: 'a07', group: 'explain' }, { id: 'T1', step: 'a07', group: 'explain' }, { id: 'T2', step: 'a07', group: 'explain' }, { id: 'T3', step: 'a07', group: 'explain' }
]);
export const STAR = deepFreeze({ id: 'M3', step: 'a06', make: true, label: '헬리콥터(도전)' });
export const GROUPS = deepFreeze([{ id: 'hear', name: '귀로 구별하기' }, { id: 'make', name: '원리로 만들기' }, { id: 'explain', name: '까닭 찾기' }]);

// ------------------------------------------------------------------ 만든 소리를 살펴본 뒤의 말

const PASS = {
  F2: '높은 떨림이 줄어서 문밖에서 듣는 소리가 됐어요. 음높이는 그대로예요.',
  E1: '서서히 커지고, 손을 뗀 뒤에도 오래 남아요.',
  L1: 'LFO가 음높이를 천천히, 넓게 흔들어서 사이렌 소리가 됐어요.',
  M1: '높이가 없는 잡음이 아주 짧게 울려서 ‘칫’ 하는 소리가 됐어요.',
  M2: 'LFO가 필터를 열었다 닫았다 해서 ‘와브와브’ 하고 울려요.',
  M3: 'LFO가 잡음의 음량을 빠르게 흔들어서 헬리콥터처럼 들려요.'
};
const MISS = {
  F2: {
    quiet: '문을 너무 닫아서 거의 안 들려요. 차단 주파수를 조금 올려 보세요.', open: '문을 너무 닫아서 잘 안 들려요. 차단 주파수를 조금만 올려 보세요.',
    dark: '아직 또렷하게 들려요. 차단 주파수를 더 내려 보세요.'
  },
  E1: {
    held: '누르고 있는데도 소리가 사라졌어요. 서스테인을 올려 보세요.', keeps: '누르는 동안 소리가 많이 작아져요. 서스테인을 더 올려 보세요.', slow: '목표 소리보다 빨리 커져요. 어택을 늘려 보세요.',
    arrives: '가장 커질 때까지 너무 오래 걸려요. 어택을 조금 줄여 보세요.', longTail: '손을 뗀 뒤 목표 소리보다 빨리 사라져요. 릴리스를 늘려 보세요.',
    ends: '손을 뗀 뒤 너무 오래 남아요. 릴리스를 조금 줄여 보세요.'
  },
  L1: {
    siren_none: '음높이가 그대로예요. LFO 폭을 넓혀 보세요.', siren_narrow: '오르내리는 폭이 좁아요. LFO 폭을 더 넓혀 보세요.',
    siren_fast: '너무 급하게 오르내려요. LFO 빠르기를 줄여 보세요.', siren_slow: '너무 천천히 오르내려요. LFO 빠르기를 조금 올려 보세요.'
  },
  M1: {
    noisy: '아직 음높이가 들려요. 파형을 잡음으로 바꿔 보세요.', short: '소리가 길게 남아요. 서스테인을 끝까지 내리고 디케이를 줄여 보세요.',
    enough: '너무 짧아서 ‘틱’ 소리만 나요. 디케이를 조금 늘려 보세요.', quiet: '너무 짧아서 거의 안 들려요. 디케이를 조금 늘려 보세요.'
  },
  M2: {
    quiet: '필터를 너무 닫아서 거의 안 들려요. 차단 주파수를 조금 올려 보세요.', steadyPitch: '지금은 음높이가 흔들려요. LFO를 다른 곳에 이어 보세요.',
    steadyLevel: '지금은 음량이 흔들려요. 음색이 흔들리게 하려면 LFO를 어디에 이을까요?', wobble_none: '아직 흔들리지 않아요. LFO를 이을 곳을 골라 보세요.',
    wobble_slow: '목표 소리보다 천천히 흔들려요. 빠르기를 올려 보세요.', wobble_fast: '목표 소리보다 빠르게 흔들려요. 빠르기를 줄여 보세요.',
    murky: '목표 소리보다 밝아요. 차단 주파수를 내려 보세요.', lit: '목표 소리보다 어두워요. 차단 주파수를 조금 올려 보세요.'
  },
  M3: {
    quiet: '소리가 너무 작아요. 한 번 더 들어 보세요.', noisy: '아직 음높이가 들려요. 파형을 잡음으로 바꿔 보세요.',
    steadyPitch: '잡음에는 높이가 없어서 음높이를 흔들어도 달라지지 않아요. LFO를 다른 곳에 이어 보세요.', steadyCut: '지금은 음색이 흔들려요. 커졌다 작아졌다 하게 하려면 어디에 이을까요?',
    chop_none: '아직 이어지는 소리예요. LFO를 이을 곳을 골라 보세요.', chop_slow: '목표 소리보다 천천히 흔들려요. 빠르기를 올려 보세요.', chop_fast: '목표 소리보다 빠르게 흔들려요. 빠르기를 줄여 보세요.'
  }
};
// 처음 나온 까닭이면 무엇이 다른지만 말하고 스스로 생각하게 한다. 같은 까닭이 이어서 나오면(again) 어떻게 고칠지까지 알려 준다.
// 거의 안 들려서 견줄 수 없는 때(TELL)와 이미 묻는 말인 때는 처음부터 그대로 말한다.
const TELL = new Set(['quiet', 'open', 'enough']);
const ASK = { F2: { dark: '아직 또렷하게 들려요. 차단 주파수를 어느 쪽으로 옮기면 될까요?' } };
const wonder = text => text.endsWith('?') ? text : text.slice(0, text.indexOf('요. ') + 2) + ' 무엇을 바꾸면 될까요?';
// result = judge()가 준 { pass, why }
export function feedbackFor(id, result, again = true) {
  if (result.pass) return '맞아요. ' + PASS[id];
  const text = MISS[id]?.[result.why];
  if (!text) return '목표 소리와 아직 달라요. 두 소리를 번갈아 들으며 무엇이 다른지 찾아보세요.';
  return again || TELL.has(result.why) ? text : ASK[id]?.[result.why] ?? wonder(text);
}

// ------------------------------------------------------------------ 단계

// lesson = 몇 차시, no = 그 차시 안의 번호. hold = '확인하기'가 살펴보는 길이(초).
// minutes와 teacher는 교사 화면에만 나온다. 수업 앞의 준비(READY분)에 그 차시의 minutes를 차례로 더하면 그 단계가 끝나는 때다.
export const READY = 4;
export const STEPS = deepFreeze([
  {
    id: 'a01', lesson: 1, no: 1, title: '신디사이저를 만나요', shortTitle: '만나기', cell: 0, minutes: 4.5, start: tone({}), hold: 2,
    goal: '신디사이저는 음색을 직접 만들고 바꾸는 악기이고, 네 부분이 그 일을 나눠 맡는다.',
    teacher: {
      ready: '이어폰을 하나씩 준비해요. 없으면 태블릿 한 대를 둘이 함께 쓰고 음량을 절반 아래로 맞춰요. 2단계와 5단계의 넷째 화면은 학생마다 소리 순서가 달라서 칠판 소리로 대신할 수 없어요.',
      flow: '로그인과 소리 확인에 4분, 일곱 단계에 33분, 남는 8분은 함께 이야기하고 보내는 데 써요. 3단계와 5단계가 끝날 때 다 같이 멈추고 그 단계의 「물을 말」을 물어요. 다른 단계의 「물을 말」은 돌아다니며 한 명씩 물을 때 써요.',
      ask: '세 소리가 정말 한 악기에서 나왔을까요? 무엇이 같고 무엇이 달랐나요?',
      expect: '“가락이랑 빠르기는 같은데 느낌이 달라요.”', answer: '네, 한 대에서 나왔어요. 가락과 빠르기는 같고 음색만 달라요.', follow: '그 ‘느낌’을 음악에서는 뭐라고 부를까요? (음색)',
      film: '둘째 화면의 1969년 영상(1분 4초)은 칠판에 틀어 다 같이 봐요. 이 시간까지 넣어 잡은 4.5분이에요. 다 같이 보는 영상은 이것과 3단계의 드라마 주제곡이에요. 다른 영상은 먼저 끝낸 학생이 혼자 봐요.',
      fast: '위쪽 「자유 연주」는 7단계까지 하고 보낸 뒤에 누르기로 약속해요.',
      late: '둘째 화면의 영상을 건너뛰고 글만 읽어요.'
    }
  },
  {
    id: 'a02', lesson: 1, no: 2, title: '떨림과 파형', shortTitle: '발진기', cell: 1, minutes: 5.5, start: tone({}), hold: 2,
    goal: '떨림 횟수는 높이, 떨림 폭은 크기, 떨림 모양(파형)은 음색을 바꾼다.',
    teacher: {
      ask: '떨림이 1초에 두 배로 많아지면 소리는 어떻게 될까요?', expect: '“더 높아져요.” “커져요.”(크기와 헷갈리는 학생이 많아요.)',
      answer: '두 배로 많아지면 한 옥타브 높아져요. 떨림 폭만 키우면 높이는 그대로이고 소리만 커져요.', follow: '그럼 떨림 폭만 키우면 무엇이 달라지나요?',
      film: '시간이 남으면 둘째 화면의 게임기 소리(28초), 넷째 화면의 K-pop 톱니파(54초)를 봐요.', late: '셋째 화면은 칠판에서 톱니파로만 한 번 보여 줘요. 한 음 속에 높은 떨림이 함께 들어 있다는 것만 확인하면 돼요. 다음 단계 필터를 이해하는 바탕이라 아예 빼지는 않아요. 오른쪽 위 →와 「넘어가기」를 누르면 다음 화면으로 가요.'
    }
  },
  {
    id: 'a03', lesson: 1, no: 3, title: '높은 떨림을 줄이는 필터', shortTitle: '필터', cell: 2, minutes: 4.5, start: tone({}), hold: 2,
    goal: '필터는 높은 떨림을 줄여 음색을 어둡게 한다. 음높이는 그대로다.',
    teacher: {
      ask: '필터를 닫는 것과 음량을 줄이는 것은 무엇이 다를까요?', expect: '“둘 다 작아져요.” “필터는 먹먹해져요.”',
      answer: '음량만 줄인 소리는 키우면 처음 소리로 돌아와요. 필터를 지난 소리는 높은 떨림이 줄어서 키워도 어두워요.', follow: '작아진 소리를 크게 키우면 처음 소리로 돌아올까요?',
      film: '셋째 화면의 드라마 주제곡(27초)은 칠판에 틀어 다 같이 봐요. 가락은 그대로인데 무엇이 달라지는지, 어느 손잡이를 움직이는지 물어보세요.',
      late: '셋째 화면은 「칠판 시범」으로 한 번 보여 주고 넘어가요. 둘째 화면은 음량과 필터를 구별하는 곳이라 꼭 해요. 오른쪽 위 →와 「넘어가기」를 누르면 다음 화면으로 가요.'
    }
  },
  {
    id: 'a04', lesson: 1, no: 4, title: '크기의 변화를 그리는 엔벨로프', shortTitle: '엔벨로프', cell: 3, minutes: 4.5, start: tone({}), hold: 2,
    goal: '엔벨로프는 건반을 누를 때마다 크기가 변해 가는 모양을 정한다.',
    teacher: {
      ask: '피아노와 오르간 건반을 계속 누르고 있으면 소리가 각각 어떻게 될까요?', expect: '“피아노는 사라지고 오르간은 계속 나요.”',
      answer: '피아노는 누르고 있어도 점점 사라지고, 오르간은 손을 뗄 때까지 이어져요. 서스테인이 그 차이를 만들어요.', follow: '네 손잡이 가운데 무엇이 그 차이를 만들까요? (서스테인)',
      film: '시간이 남으면 셋째 화면의 K-pop 튕기는 소리(22초), 넷째 화면의 1969년 엔벨로프 설명(32초)을 봐요.', late: '빼는 화면 없이, 넷째 화면에서 힌트를 끝까지 열고 맞춰 시간을 줄여요. 셋째 화면의 서스테인은 넷째 화면에서 바로 쓰니 꼭 해요.'
    }
  },
  {
    id: 'a05', lesson: 1, no: 5, title: '되풀이해 흔드는 LFO', shortTitle: 'LFO', cell: 4, minutes: 4.5, start: tone({ cut: 3000 }), hold: 4,
    goal: 'LFO는 아주 느린 떨림으로 다른 값을 흔든다. 어디에 잇느냐에 따라 다른 소리가 된다.',
    teacher: {
      ask: 'LFO가 직접 소리를 낼까요?', expect: '“네, 사이렌 소리를 내요.”(LFO가 소리를 낸다고 생각하기 쉬워요.)',
      answer: 'LFO는 소리를 내지 않아요. 발진기가 낸 소리의 음높이나 음색, 크기를 흔들어요. 신디사이저에서는 음량을 흔드는 효과를 트레몰로라고 해요. 한 음을 빠르게 되풀이하는 연주법과 이름이 같으니 짚어 주세요.',
      follow: '흔들 곳을 하나도 고르지 않으면 무슨 소리가 날까요? (흔들리지 않는 소리)',
      film: '시간이 남으면 둘째 화면의 K-pop 효과음(44초), 셋째 화면의 진짜 신디사이저 LFO(31초)를 봐요.', late: '첫 화면 ‘손으로 사이렌’을 칠판에서 한 번만 보여 줘요.'
    }
  },
  {
    id: 'a06', lesson: 1, no: 6, title: '음악 속 소리 탐정', shortTitle: '소리 탐정', cell: 0, minutes: 5, start: tone({}), hold: 2,
    goal: '두 소리를 견주어 달라진 부분을 찾고, 그 부분의 손잡이로 목표 소리를 만든다.',
    teacher: {
      ask: '손잡이를 만지기 전에 말해 볼까요? 무엇이 달라졌나요?', expect: '“높이가 없어졌어요.” “짧아졌어요.”',
      answer: '높이가 없어진 것은 발진기의 파형이 잡음으로 바뀌어서예요. 짧아진 것은 엔벨로프가 바뀌어서예요.', follow: '높이가 없어지게 하는 것은 네 부분 가운데 어디일까요?',
      film: '시간이 남으면 첫째 화면의 1975년 전자 드럼(46초), 둘째 화면의 춤 음악 베이스(36초)를 봐요.', fast: '헬리콥터 도전을 해요. 점수에는 들어가지 않아요.', score: '달라진 두 곳 찾기(고르기 2문항)와 목표 소리 만들기(2문항)가 점수에 들어가요.',
      late: '둘째 화면을 칠판에서 다 같이 풀거나 건너뛰어요. 학생 기록에는 그 두 문항이 ‘안 한 문항’으로 남아요.'
    }
  },
  {
    id: 'a07', lesson: 1, no: 7, title: '들은 것을 말로 설명하기', shortTitle: '정리', cell: 0, minutes: 4.5, start: tone({}), hold: 2,
    goal: '처음 듣는 소리를 네 부분의 말로 설명한다.',
    teacher: {
      ask: '오늘 들은 소리 하나를 골라 어떻게 만들었는지 짝에게 설명해 볼까요?', expect: '“잡음을 짧게 해서 드럼 소리를 만들었어요.”',
      answer: '정해진 답은 없어요. 어느 부분이 무엇을 어떻게 바꿨는지가 들어 있으면 잘한 설명이에요.', follow: '그 소리를 어떤 음악에서 들어 봤나요?',
      score: '점수에는 두 번째에 맞힌 것도 들어가요. 이해했는지는 「처음 답에 맞힌 문항」과 「오늘의 한 문장」으로 봐요.',
      film: '모두 보낸 뒤 시간이 남으면 마지막 화면의 밴드 연주(52초)를 다 같이 보며 어느 부분을 움직이는지 말해 봐요.', fast: '자유 연주에서 「이렇게 놀아 보세요」를 차례로 해요. 소리 고르기 아래의 「짐작하고 설명 보기」를 켜면 어느 부분이 한 일인지 맞혀 볼 수 있어요. 이어폰이 없으면 모두 보낸 다음에 시작해요.',
      late: '문항만 풀고 문장은 말로 해요. 종이 치면 어느 단계에서든 왼쪽 위 ☰의 「지금까지 한 것 보내기」를 누르고, 「선생님께 보냈어요」가 떴는지 짝끼리 확인해요.'
    }
  },

  // ---------------------------------------------------------------- 2차시: 내 소리로 음악 만들기(점수 없음)
  {
    id: 'a08', lesson: 2, no: 1, title: '음악 속에서 맡은 일', shortTitle: '맡은 일', cell: 0, minutes: 6, start: tone({}), hold: 2,
    goal: '음악 속의 소리는 저마다 다른 일을 맡고, 맡은 일에 따라 어울리는 소리의 성질이 다르다.',
    teacher: {
      ready: '주소를 열면 1차시 화면이 먼저 나와요. 모두 왼쪽 위 ☰을 누르고 「2차시 · 내 소리로 음악 만들기」 아래의 1번을 골라 시작해요. 이어폰을 하나씩 준비해요. 없으면 태블릿 한 대로 둘이 함께 만들고 음량을 절반 아래로 맞춰요. 낮은 소리는 태블릿 스피커로 잘 안 들리니, 1단계 둘째 화면은 칠판 소리로 다 같이 하나씩 꺼 봐요. 1차시에 만든 소리는 그 학생이 쓴 태블릿에 남아 있어요. 그 사이 다른 학생이 썼거나 태블릿이 바뀌었으면 준비된 소리로 시작하면 돼요. 끝까지 하는 데 아무 지장이 없어요.',
      flow: '로그인에 4분, 네 단계에 35분, 남는 6분은 짝의 음악을 듣고 이야기하는 데 써요. 이 차시에는 점수가 없어요. 1단계와 3단계가 끝날 때 다 같이 멈추고 그 단계의 「물을 말」을 물어요. 음악은 끌 때까지 되풀이되니, 멈출 때는 켜져 있는 듣기 단추를 한 번 더 눌러 끄게 해요.',
      ask: '이 음악에서 낮은 소리를 끄면 무엇이 달라질까요?', expect: '“허전해요.” “가벼워져요.”',
      answer: '아래에서 받치던 소리가 없어져서 가볍고 허전하게 들려요. 가락은 그대로인데 음악의 느낌이 달라져요.', follow: '네 소리 가운데 하나만 남긴다면 무엇을 남길까요?',
      film: '첫 화면의 뮤직비디오(1분 4초)는 칠판에 틀어 다 같이 봐요. 무리마다 맡은 소리가 달라요. 처음 17초 동안에는 필터가 천천히 열리는 소리가 나와서, 1차시에 배운 것을 물어보기 좋아요.',
      late: '영상을 건너뛰고 둘째 화면부터 해요.'
    }
  },
  {
    id: 'a09', lesson: 2, no: 2, title: '소리에 일 맡기기', shortTitle: '소리 고르기', cell: 0, minutes: 11, start: tone({}), hold: 2,
    goal: '맡은 일에 맞게 소리를 고르고, 필터와 엔벨로프를 움직여 다듬는다.',
    teacher: {
      ask: '이 소리에 리듬을 맡긴 까닭이 무엇인가요?', expect: '“짧아서요.” “시원해서요.”',
      answer: '정해진 답은 없어요. 바로 시작하고 짧게 끝나는 소리는 박이 또렷하고, 천천히 커지는 소리는 뒤에서 채우기 좋아요. 맡은 일과 소리의 성질을 이어서 말하면 잘한 거예요.',
      follow: '어택을 길게 하면 이 소리는 어떤 일에 더 어울릴까요?',
      fast: '같은 소리를 다른 일에도 맡겨 보고, 무엇이 달라지는지 말해 봐요.', late: '리듬과 가락만 고르고 넘어가요. 고르지 않은 자리에는 준비된 소리가 들어가요. 하지 않을 화면에서는 오른쪽 위 →와 「넘어가기」를 눌러요.'
    }
  },
  {
    id: 'a10', lesson: 2, no: 3, title: '가락 짓고 짜 보기', shortTitle: '가락과 짜임', cell: 0, minutes: 11, start: tone({}), hold: 2,
    goal: '되풀이와 변화로 가락을 짓고, 소리가 들어오고 빠지는 자리를 정한다.',
    teacher: {
      ask: '모든 소리가 처음부터 끝까지 함께 나오면 어떤 느낌이 들까요?', expect: '“신나요.” “계속 똑같아요.”',
      answer: '처음부터 다 나오면 달라지는 곳이 없어서 금방 익숙해져요. 하나씩 들어오거나 잠깐 빠지면 달라지는 곳이 생겨요.', follow: '가장 신나는 곳 바로 앞에서는 무엇을 빼면 좋을까요?',
      fast: '셋째 화면에서 배경만 남는 토막을 하나 만들고, 그 앞뒤가 어떻게 달라지는지 들어 봐요.', late: '첫 화면에서 「보기 가락 넣기」를 누르고 한두 음만 바꿔요. 둘째 화면은 오른쪽 위 →와 「넘어가기」를 눌러 건너뛰어도 돼요.'
    }
  },
  {
    id: 'a11', lesson: 2, no: 4, title: '들려주고 설명하기', shortTitle: '들려주기', cell: 0, minutes: 7, start: tone({}), hold: 2,
    goal: '내 음악을 끝까지 듣고 고치며, 소리에 그 일을 맡긴 까닭을 말한다.',
    teacher: {
      ask: '짝의 음악에서 어떤 소리가 어떤 일을 맡았나요?', expect: '“사이렌 소리가 뒤에서 나와요.”',
      answer: '짝에게 맞는지 물어봐요. 들은 것과 맡긴 일이 같으면 소리가 그 일을 잘하고 있는 거예요.', follow: '손잡이 하나만 바꾼다면 무엇을 바꾸고 싶나요?',
      score: '점수는 없어요. 허브에는 층마다 고른 소리, 바꾼 손잡이 값, 가락, 짜임, 까닭 한 문장이 글로 와요. 소리는 오지 않으니, 들어 보고 싶으면 학생이 저장한 WAV 파일을 받아요.',
      fast: '음악을 파일로 저장해 둬요. 그다음 「짜임 고치기」에서 한 토막만 바꿔 다시 들어 보고, 무엇이 달라졌는지 짝에게 말해 봐요.', late: '제목은 비워 두고 까닭 한 문장만 써요. 종이 치면 왼쪽 위 ☰의 「2차시까지 한 것 보내기」를 누르고, 「선생님께 보냈어요」가 떴는지 짝끼리 확인해요.'
    }
  }
]);
// 보내는 글과 상태에 쓰는 단계 이름. 1차시는 '3단계', 2차시는 '2차시 3단계'
export const LESSONS = { 1: '소리가 만들어지는 원리', 2: '내 소리로 음악 만들기' };
export const stepName = step => (step.lesson > 1 ? `${step.lesson}차시 ` : '') + step.no + '단계';
export const getStep = id => STEPS.find(step => step.id === String(id ?? '').toLowerCase()) ?? null;

// ------------------------------------------------------------------ 영상(유튜브). 단계 파일이 이름으로 꺼내 쓴다.
// from·to는 영상의 초, ask는 영상을 여는 단추, says는 영상 아래에 늘 보이는 우리말 설명이다(영어로 말하는 영상이 많다).
export const FILMS = deepFreeze({
  moog: {
    id: 'RpuV-kpXZRI', from: 12, to: 76, ask: '1969년 신디사이저 보기', title: '텔레비전에 나온 모그 신디사이저', who: 'BBC, 1969년', note: '영어',
    says: '앞에 나오는 음악은 모두 한 사람이 신디사이저 한 대로 만들었어요. 떨림을 만드는 상자, 음색을 바꾸는 상자, 크기를 바꾸는 상자를 전선으로 이어요.'
  },
  game: {
    id: 'q_3d1x2VPxk', from: 144, to: 172, ask: '옛날 게임기 소리 보기', title: '1980년대 게임기가 음악을 만든 방법', who: 'The 8-Bit Guy', note: '영어',
    says: '소리를 내는 칸마다 파형이 정해져 있어요. 사각파 칸이 둘, 낮은음을 맡은 삼각파 칸이 하나, 잡음 칸이 하나예요. 삼각파는 이 실험실에 없는 파형이에요.'
  },
  layers: {
    id: '7vwBsGPv9kw', from: 40, to: 94, ask: 'K-pop 속 톱니파 보기', title: '작곡가가 들려주는 K-pop의 톱니파 소리', who: '케이던스 뮤직', note: '예로 든 곡은 에스파 〈Spicy〉',
    says: '소투스 웨이브가 톱니파예요. 유니즌은 같은 소리를 여러 개 겹치는 것, 디튠은 겹친 소리의 음높이를 아주 조금씩 어긋나게 하는 것이에요.'
  },
  stranger: {
    id: '8vFtEuP5SiQ', from: 203, to: 230, ask: '드라마 음악 속 필터 보기', title: '드라마 〈기묘한 이야기〉 주제곡의 가락과 필터', who: 'Reverb', note: '영어',
    says: '왼손 옆의 막대를 움직여 필터를 열고 닫아요. 되풀이되는 가락은 그대로인데 음색만 밝아졌다 어두워져요.'
  },
  pluck: {
    id: '7vwBsGPv9kw', from: 128, to: 150, ask: 'K-pop 속 엔벨로프 보기', title: '작곡가가 K-pop의 튕기는 소리를 만드는 방법', who: '케이던스 뮤직', note: '예로 든 곡은 아이브 〈Baddie〉',
    says: '서스테인을 내리고 디케이를 짧게 해서 튕기는 소리를 만들어요. 떨림을 만드는 방법은 우리와 다르지만, 엔벨로프는 똑같이 써요.'
  },
  shape: {
    id: 'RpuV-kpXZRI', from: 126, to: 158, ask: '1969년의 엔벨로프 보기', title: '피아노와 플루트를 가르는 크기의 모양', who: 'BBC, 1969년', note: '영어',
    says: '소리가 시작하고 끝나는 모양을 엔벨로프로 정해요. 떨림이 비슷해도 이 모양이 다르면 피아노처럼도, 플루트처럼도 들린다는 설명이에요.'
  },
  riser: {
    id: '7vwBsGPv9kw', from: 153, to: 197, ask: 'K-pop 속 LFO 보기', title: '작곡가가 K-pop의 효과음을 만드는 방법', who: '케이던스 뮤직', note: '예로 든 곡은 에스파 〈Rich Man〉',
    says: '톱니파의 음높이를 LFO로 움직여요. 사이렌은 오르내림을 되풀이하지만, 이 효과음은 LFO가 아주 느려서 한 번 길게 내려가는 것처럼 들려요.'
  },
  wobble: {
    id: 'YUTOcczG4K8', from: 100, to: 131, ask: '진짜 신디사이저의 LFO 보기', title: 'LFO를 필터에 이으면', who: 'Sweetwater', note: '영어',
    says: 'LFO를 필터에 이으니 필터가 저절로 열렸다 닫혔다 해요. 뒤에서는 LFO의 빠르기를 올리고 내려요.'
  },
  drum: {
    id: 'Hmu8LL-K3KM', from: 20, to: 66, ask: '1975년 전자 드럼 보기', title: '크라프트베르크의 전자 드럼', who: 'BBC, 1975년', note: '영어',
    says: '독일의 전자 음악 그룹이에요. 금속 원판마다 다른 소리가 정해져 있고, 금속 막대를 대면 전기가 통하면서 드럼 소리가 울려요.'
  },
  dance: {
    id: 'W868tnYADDk', from: 22, to: 58, ask: '춤 음악의 베이스 보기', title: '박자에 맞춰 필터가 움직이는 베이스', who: 'Moog Music', note: '영어 자막',
    says: '드럼 소리가 커질 때마다 필터가 열리도록 이었어요. 필터를 움직이는 것은 LFO가 아니라 드럼이지만, 음색이 박자처럼 되풀이해 바뀌는 것은 같아요.'
  },
  band: {
    id: 'XOPa_CeQ5yo', from: 118, to: 170, ask: '밴드의 신디사이저 연주 보기', title: '이디오테잎 〈0805〉', who: '온스테이지, 2011년', note: '한국 밴드의 실제 연주',
    says: '신디사이저를 드럼, 기타와 함께 연주해요. 손잡이를 돌리는 손을 보세요. 뒤쪽에서 소리가 점점 밝아지며 치솟아요. 네 부분 가운데 무엇을 움직이면 그렇게 될까요?'
  },
  world: {
    id: 'K0HSD_i2DvA', from: 8, to: 72, ask: '뮤직비디오 보기', title: '무리마다 한 가지 소리에 맞춰 춤추는 뮤직비디오', who: '다프트 펑크 〈Around the World〉, 1997년', note: '감독 미셸 공드리',
    says: '로봇, 해골, 하얀 붕대를 감은 사람들, 머리가 아주 작은 사람들, 수영 모자를 쓴 사람들이 나와요. 한 무리를 골라, 그 무리가 움직일 때 어떤 소리가 나는지 들어 보세요.'
  }
});

// 역사 화면의 사진(위키미디어 공용). 불러오지 못하면 그 자리만 숨긴다.
export const PHOTOS = deepFreeze({
  story: [{
    src: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/RCA_Mark_II_Sound_Synthesizer,_Computer_Music_Center_at_Columbia_University,_NIME2007.jpg',
    alt: '사람 키보다 높은 기계가 벽 한 면을 채우고 있고, 두 사람이 그 앞에 서 있다', name: '1957년, RCA 마크 II', credit: '사진 Somaya Langley, CC BY-SA 2.0, 위키미디어 공용'
  }, {
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/1st_commercial_Moog_synthesizer_(1964,_commissioned_by_the_Alwin_Nikolai_Dance_Theater_of_NY)_@_Stearns_Collection_(Stearns_2035),_University_of_Michigan.jpg',
    alt: '손잡이가 가득한 상자 세 줄 아래에 건반이 놓인 나무 상자 모양의 악기', name: '1964년, 모그 신디사이저', credit: '사진 Chad, CC BY-SA 2.0, 위키미디어 공용'
  }]
});

export const SUBMIT_ENABLED = true;
