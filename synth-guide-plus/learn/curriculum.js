// 소리 실험실(1차시, 45분) 교육과정 데이터.
// 근거: Phase 2 교육설계(02), Phase 3 시스템 설계(03), Phase 4 최종 승인안(04, REV-01~18).
//
// 쓰는 법
// - 이 파일은 데이터와 작은 순수 함수만 있다(DOM·오디오 없음, Node에서도 import 가능).
// - 내보내는 객체는 모두 깊게 얼려 있다(Object.freeze). 상태로 쓸 때는 꼭 복사한다: `{ ...step.start }`.
// - `start`·`target`·`patch`는 모두 30개 파라미터가 다 들어 있는 완전한 패치다.
// - 학생 문구에는 단독 '주파수'를 쓰지 않는다(REV-14). 늘 '필터 주파수(깎는 위치)'·'LFO 주파수(움직이는 빠르기)'처럼 겹 이름.
// - 통과 여부는 learn/audio-eval.js(judge)가 특성으로만 정한다. 여기의 feedbackFor()는 문장만 고른다.

import { parameters, defaults } from '../audio/parameters.js';
import { presets } from '../app/library.js';

const PARAM_IDS = Object.keys(parameters);

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const key of Object.keys(value)) deepFreeze(value[key]);
  }
  return value;
}
const full = (...parts) => Object.assign({ ...defaults }, ...parts);
const presetPatch = id => {
  const preset = presets.find(item => item.id === id);
  if (!preset) throw new Error('curriculum: 프리셋 없음 ' + id);
  return { ...preset.params };
};

// ------------------------------------------------------------------ 기준 소리

// 톱니 출발 기준음(L0_v2). amplitude 0.417 = 학습 모드 기준 약 −16 LKFS (REV-05).
export const L0 = deepFreeze(full({
  oscillator_pulse_amplitude: 0,
  oscillator_saw_amplitude: 1,
  oscillator_noise_amplitude: 0,
  filter_frequency: 8000,
  filter_resonance: 0,
  amplitude_envelope_attack: 5,
  amplitude_envelope_decay: 200,
  amplitude_envelope_sustain: 1,
  amplitude_envelope_release: 60,
  amplitude: 0.417
}));

// 목표 소리 1의 사각파 출발 기준음(REV-04·05). 0.245 = 사각파를 같은 크기로.
export const L0_SQ = deepFreeze(full(L0, {
  oscillator_pulse_amplitude: 1,
  oscillator_saw_amplitude: 0,
  amplitude: 0.245
}));

// A02 세 재료를 같은 크기(K-가중 약 −16.4 LKFS)로 맞춘 amplitude 값.
export const A02_LEVELS = deepFreeze({ pulse: 0.245, saw: 0.417, noise: 0.273 });

// 판정 단계(a02~a06)에서 기본으로 잠그는 7개(Phase 3 3.3). 단계마다 STEPS[i].unlock으로 풀 수 있다(REV-02).
export const LOCKED = deepFreeze([
  'oscillator_pitch_offset', 'oscillator_pitch_offset_envelope_amount', 'oscillator_saw_detune_coarse',
  'oscillator_saw_detune_fine', 'glide_time', 'lfo_frequency_envelope_amount', 'global_slew_time'
]);

// 학습 모드 setControl 범위 제한(REV-11·12). 자유 연주 공간에는 적용하지 않는다.
export const LEARN_LIMITS = deepFreeze({
  lfo_frequency: [0.1, 20],
  oscillator_pitch_offset_lfo_amount: [-24, 24],
  amplitude_envelope_release: [1, 5000],
  oscillator_pitch_offset: [-12, 12]
});

// 재생 길이(초). 한 번 듣기 2초 + 꼬리 최대 6초 자동 페이드(REV-12), 계속 울리기 기본 8초.
export const PLAY = deepFreeze({ note: 55, once: 2, tailFade: 6, holdMax: 8, abMax: 6 });

// ------------------------------------------------------------------ 이름표

// 30개 파라미터의 겹 이름(REV-14). 칩·카드·피드백·잠금 안내에서 이 이름을 쓴다.
export const PARAM_LABELS = deepFreeze({
  global_slew_time: '전체 슬루 시간(값이 천천히 따라오는 시간)',
  oscillator_pulse_amplitude: '사각파 진폭(재료 양)',
  oscillator_pulse_width: '사각파 펄스 폭(위쪽에 머무는 비율)',
  oscillator_pulse_width_lfo_amount: '펄스 폭 저주파 변조량(움직이는 폭)',
  oscillator_pulse_width_envelope_amount: '펄스 폭 엔벨로프 깊이(휘는 폭)',
  oscillator_saw_amplitude: '톱니파 진폭(재료 양)',
  oscillator_saw_detune_fine: '톱니파 미세 조율',
  oscillator_saw_detune_coarse: '톱니파 반음 조율',
  oscillator_pitch_offset: '음높이 이동',
  oscillator_pitch_offset_lfo_amount: '음높이 저주파 변조량(움직이는 폭)',
  oscillator_pitch_offset_envelope_amount: '음높이 엔벨로프 깊이(휘는 폭)',
  glide_time: '활주 시간(미끄러지는 시간)',
  oscillator_noise_amplitude: '잡음 진폭(재료 양)',
  amplitude_envelope_attack: '어택(시작 시간)',
  amplitude_envelope_decay: '디케이(줄어드는 시간)',
  amplitude_envelope_sustain: '서스테인(누르는 동안 크기)',
  amplitude_envelope_release: '릴리스(여운)',
  amplitude: '진폭(전체 크기)',
  amplitude_lfo_amount: '진폭 저주파 변조량(크기 흔들림)',
  filter_frequency: '필터 주파수(깎는 위치)',
  filter_resonance: '필터 공명(경계 강조)',
  filter_lfo_amount: '필터 저주파 변조량(밝기 흔들림)',
  filter_envelope_amount: '필터 엔벨로프 깊이(밝기가 휘는 폭)',
  lfo_shape: 'LFO 모양(움직이는 방식)',
  lfo_frequency: 'LFO 주파수(움직이는 빠르기)',
  lfo_frequency_envelope_amount: 'LFO 빠르기 엔벨로프 깊이',
  modulation_envelope_attack: '변조 엔벨로프 어택(시작 시간)',
  modulation_envelope_decay: '변조 엔벨로프 디케이(줄어드는 시간)',
  modulation_envelope_sustain: '변조 엔벨로프 서스테인(유지 크기)',
  modulation_envelope_release: '변조 엔벨로프 릴리스(여운)'
});

// 소리 만들기 지도 4칸. colorVar는 styles.css에 실제로 있는 변수에 맞췄다:
// 발진기 패널 = .source(--blue), 필터 = .filter(--amber), 음량 엔벨로프·진폭 = .level(--mint), LFO = .mod(--coral).
// (styles.css에는 --violet이 없다.)
export const MAP_CELLS = deepFreeze([
  { id: 1, key: 'source', name: '재료', sub: '발진기', panels: ['pulse', 'saw', 'noise'], colorVar: '--blue' },
  { id: 2, key: 'filter', name: '깎기', sub: '필터', panels: ['filter'], colorVar: '--amber' },
  { id: 3, key: 'shape', name: '모양', sub: '음량 엔벨로프', panels: ['amp-env', 'amp'], colorVar: '--mint' },
  { id: 4, key: 'motion', name: '움직임', sub: 'LFO', panels: ['lfo', 'pitch'], colorVar: '--coral' }
]);

// 미션 진단 특성 5개(비채점 기록, REV-14 이름).
export const DIAG_OPTIONS = deepFreeze({
  bright: '밝기(밝고 먹먹함)',
  tonal: '음높이가 들리나요?',
  attack: '시작(바로/천천히)',
  tail: '여운(바로 끝/오래 남음)',
  move: '흔들림(오르내림/떨림)'
});

// 판정 특성의 학생용 이름(✓/✗ 줄에 쓴다).
export const TRAIT_LABELS = deepFreeze({
  quiet: '확인할 수 있는 크기',
  dark: '먹먹한 밝기',
  pitched: '음높이가 또렷하게 들림',
  noisy: '음높이가 거의 없음',
  home: '기준음 높이 그대로',
  base: '기준음 높이 그대로',
  held: '손 뗄 때까지 소리가 남아 있음',
  slow: '천천히 시작',
  longTail: '손 뗀 뒤 오래 남음',
  siren: '천천히 크게 오르내림',
  tremble: '빠르고 작게 떨림'
});

// 미션 자기 점검 3단계(비채점, Phase 3 3.6).
export const SELF_CHECK = deepFreeze([
  { value: 0, label: '아직 달라요' },
  { value: 1, label: '비슷해요' },
  { value: 2, label: '거의 같아요' }
]);

// ------------------------------------------------------------------ 자주 쓰는 소리

const MATERIAL = {
  pulse: full(L0, { oscillator_pulse_amplitude: 1, oscillator_saw_amplitude: 0, oscillator_noise_amplitude: 0, filter_frequency: 20000, amplitude: A02_LEVELS.pulse }),
  saw: full(L0, { oscillator_pulse_amplitude: 0, oscillator_saw_amplitude: 1, oscillator_noise_amplitude: 0, filter_frequency: 20000, amplitude: A02_LEVELS.saw }),
  noise: full(L0, { oscillator_pulse_amplitude: 0, oscillator_saw_amplitude: 0, oscillator_noise_amplitude: 1, filter_frequency: 20000, amplitude: A02_LEVELS.noise })
};
const DOOR_OPEN = full(L0);
const DOOR_CLOSED = full(L0, { filter_frequency: 400 });
const QUIETER = full(L0, { amplitude: 0.3 });
const PLUCK = full(L0, { amplitude_envelope_attack: 0, amplitude_envelope_decay: 400, amplitude_envelope_sustain: 0, amplitude_envelope_release: 300 });
const BLOOM = full(L0, { amplitude_envelope_attack: 900, amplitude_envelope_sustain: 1, amplitude_envelope_release: 2500 });
const A05_START = full(L0, { filter_frequency: 1500, lfo_frequency: 2, oscillator_pitch_offset_lfo_amount: 0 });
const SIREN = full(A05_START, { lfo_frequency: 0.7, oscillator_pitch_offset_lfo_amount: 12 });

// 30개 중 A06 강조 8개(REV-16: 강조 8 · 허용 15 · 잠금 7).
const A06_SPOTLIGHT = [
  'oscillator_pulse_amplitude', 'oscillator_saw_amplitude', 'oscillator_noise_amplitude', 'filter_frequency',
  'amplitude_envelope_attack', 'amplitude_envelope_release', 'lfo_frequency', 'oscillator_pitch_offset_lfo_amount'
];

// ------------------------------------------------------------------ 피드백 문장

// 모든 확인에 공통인 문장. 미션·단계 문장이 같은 열쇠를 가지면 그쪽이 우선한다.
const COMMON_FEEDBACK = {
  unknown: '이번에는 확인할 수 없었어요. 소리를 한 번 더 듣고 다시 눌러 보세요.',
  quiet: '너무 작아서 확인할 수 없어요. 진폭(전체 크기)을 조금 올려 보세요.',
  base: '음높이가 기준음에서 달라졌어요. 목표 소리는 높이가 같아요.',
  home: '들리는 음높이가 기준음과 달라졌어요. 필터 공명이나 재료를 다시 확인해 보세요.',
  held: '손을 떼기 전에 이미 소리가 사라졌어요. 서스테인(누르는 동안 크기)을 올려 보세요.',
  dark: '아직 목표보다 밝아요. 더 깎아 볼까요?',
  near_dark: '거의 다 왔어요! 목표 소리는 조금 더 먹먹해요. A·B로 한 번 더 비교해 볼까요?',
  smaller: '소리가 작아졌지만 색깔은 그대로예요. 크기 손잡이가 아니라 깎는 손잡이를 찾아보세요.',
  pitched: '목표 소리처럼 음높이가 또렷하지 않아요. 재료를 다시 확인해 보세요.',
  pitched_wide: '너무 넓게 움직여서 음높이가 뭉개져요. 움직이는 폭을 줄여 보세요.',
  noisy: '아직 음높이가 또렷해요. 재료를 바꿔 볼까요?',
  noisy_mixed: '잡음이 섞였지만 음높이가 더 크게 들려요. 톱니파나 사각파를 더 줄여 보세요.',
  noisy_res: '휘파람 같은 음높이가 생겼어요. 필터 공명(경계 강조)을 줄여 보세요.',
  slow: '아직 바로 시작해요. 목표 소리는 천천히 커져요.',
  near_slow: '거의 다 왔어요! 조금만 더 천천히 시작하게 해 보세요.',
  longTail: '손을 떼자마자 사라져요. 목표 소리는 더 오래 남아요.',
  near_longTail: '거의 다 왔어요! 손을 뗀 뒤 조금만 더 오래 남게 해 보세요.',
  siren: '아직 사이렌처럼 들리지 않아요. 빠르기와 폭 두 가지를 들어 보세요.',
  siren_none: '자동 손이 아직 음높이에 닿지 않았어요. 어디를 올려야 할까요?',
  siren_where: '밝기나 크기가 흔들리지만 음높이는 그대로예요. 자동 손이 음높이에 닿게 하려면 어디를 올려야 할까요?',
  siren_fast: '떨림처럼 들려요. 사이렌은 더 천천히 움직여요.',
  siren_slow: '너무 느려서 오르내림이 거의 안 느껴져요. 조금 더 빠르게 해 보세요.',
  siren_narrow: '움직임이 작아요. 더 크게 오르내리게 해 보세요.',
  siren_random: '오르내리지 않고 무작위로 뛰어요. LFO 모양은 그대로 두고 다시 해 보세요.',
  siren_oneshot: '한 번 휘고 끝나요. 사이렌은 계속 되풀이해서 오르내려요.',
  tremble: '아직 떨림처럼 들리지 않아요. 빠르기와 폭 두 가지를 들어 보세요.',
  tremble_none: '거의 안 떨려요. 음높이 저주파 변조량(움직이는 폭)을 아주 조금 올려 보세요.',
  tremble_where: '밝기나 크기가 흔들리지만 음높이는 그대로예요. 자동 손이 어디에 닿아야 할까요?',
  tremble_slow: '사이렌처럼 들려요. 더 빠르고 작게 떨게 해 보세요.',
  tremble_fast: '너무 빨라서 떨림이 아니라 거친 소리가 됐어요. LFO 주파수(움직이는 빠르기)를 조금 낮춰 보세요.',
  tremble_narrow: '거의 안 떨려요. 움직이는 폭을 조금만 더 키워 보세요.',
  tremble_wide: '폭이 너무 넓어요. 더 작게 떨게 해 보세요.',
  tremble_wideSlow: '폭이 넓은 만큼 더 빠르게 떨어야 떨림으로 들려요. 폭을 줄이거나 빠르기를 올려 보세요.',
  tremble_random: '흔들림이 고르지 않고 불규칙해요. LFO 모양이나 빠르기를 다시 들어 보세요.',
  extra_tremble: '목표에는 없는 떨림이 더해졌어요.',
  extra_siren: '목표에는 없는 오르내림이 더해졌어요.',
  extra_noisy: '목표보다 쉬익 하는 잡음이 많아졌어요.',
  extra_dark: '목표보다 먹먹해졌어요.',
  extra_slow: '목표보다 천천히 시작해요.',
  extra_longTail: '목표보다 오래 남아요.',
  pass: '확인한 특성이 목표와 같아요.',
  pass_star: '확인한 특성이 목표와 같고, 도전 별까지 얻었어요!',
  pass_no_star: '확인한 특성이 목표와 같아요. 더 먹먹하게 하면 도전 별!',
  pass_near_note: '통과했어요. 경계에 가까우니 A·B를 한 번 더 비교해 보세요.',
  self_prompt: '이제 A·B를 다시 듣고 내 귀로도 확인해 보세요. 얼마나 비슷하게 들리나요?',
  diag_miss: '통과했어요! 어떤 특성을 바꿨는지 진단을 다시 골라 볼까요?'
};
const feedback = specific => ({ ...COMMON_FEEDBACK, ...specific });

// ------------------------------------------------------------------ 미션(A06 안의 탭)

export const MISSIONS = deepFreeze({
  M1: {
    id: 'M1', no: 1, seconds: 160,
    neutralTitle: '목표 소리 1', revealTitle: '벽 너머에서 들리는 소리', revealLine: '벽 너머에서 들리는 소리였어요!',
    start: full(L0_SQ),
    target: full(L0_SQ, { filter_frequency: 400 }),
    judge: 'M1', selfCheck: false, star: false, optionalOnDelay: false,
    cells: [2], viz: ['scope'],
    diag: ['bright', 'tonal', 'attack', 'tail', 'move'], expectDiag: ['bright'],
    traits: ['dark', 'pitched', 'home'],
    lead: '목표 소리와 내 소리는 한 가지만 달라요. 무엇이 다른지 먼저 A·B로 번갈아 들어 보세요.',
    hints: [
      'A와 B를 번갈아 들어 보세요. 목표 소리가 더 밝나요, 더 어둡나요? 음높이는 똑같이 들리나요?',
      '지도에서 깎기 칸을 살펴보세요.',
      '필터 주파수(깎는 위치)를 왼쪽으로 크게 옮긴 뒤 B 내 소리로 비교해 보세요.'
    ],
    feedback: feedback({
      pass: '확인한 특성이 목표와 같아요: 먹먹한 밝기, 또렷한 음높이.',
      pitched: '먹먹해졌지만 목표 소리처럼 음높이가 또렷하지 않아요. 재료를 다시 확인해 보세요.',
      extra_tremble: '밝기는 맞았어요. 목표에는 없는 떨림이 더해졌어요.'
    }),
    teacherTraits: '필수: 먹먹함(밝기 무게중심 ≤ 350 Hz, 350~450 Hz는 거의) · 음높이 또렷(≥ 0.8) · 기준음 유지. 출발은 사각파, 목표는 사각파 + 필터 400 Hz.',
    otherWays: '다른 방법도 있었을까요? 재료를 바꾸거나 필터 공명을 함께 써도 먹먹하게 만들 수 있어요.'
  },
  M2: {
    id: 'M2', no: 2, seconds: 210,
    neutralTitle: '목표 소리 2', revealTitle: '바람이 불어오는 소리', revealLine: '바람이 불어오는 소리였어요!',
    start: full(L0),
    target: full(L0, { oscillator_saw_amplitude: 0, oscillator_noise_amplitude: 1, amplitude: 0.273, amplitude_envelope_attack: 900, amplitude_envelope_release: 2000 }),
    judge: 'M2', selfCheck: true, star: false, optionalOnDelay: false,
    cells: [1, 3], viz: ['scope', 'env'],
    diag: ['bright', 'tonal', 'attack', 'tail', 'move'], expectDiag: ['tonal', 'attack', 'tail'],
    traits: ['noisy', 'slow', 'longTail'],
    lead: '이번에는 두 칸이 달라요. 음높이가 들리나요? 소리는 어떻게 시작하고 어떻게 사라지나요?',
    hints: [
      '목표 소리에서 음높이가 들리나요? 소리는 바로 시작하나요, 천천히 다가오나요? 손을 뗀 뒤에는요?',
      '지도에서 재료 칸과 모양 칸을 함께 살펴보세요.',
      '잡음 진폭을 올리고 톱니파 진폭을 내린 뒤, 어택(시작 시간)과 릴리스(여운)를 오른쪽으로 옮겨 보세요.'
    ],
    feedback: feedback({
      pass: '확인한 특성이 목표와 같아요: 음높이 거의 없음, 천천히 시작, 오래 남음.',
      slow: '목표 소리는 천천히 다가와요. 어택(시작 시간)을 살펴보세요.'
    }),
    teacherTraits: '필수: 음높이 거의 없음(또렷함 ≤ 0.45, 기준음 f0가 잡히면 실패) · 천천히 시작(≥ 0.25초) · 오래 남음(≥ 1.0초). 필터로 어둡게 한 바람도 인정.',
    otherWays: '다른 방법도 있었을까요? 필터로 어둡게 한 바람, 톱니파를 조금 섞은 바람도 모두 바람 소리가 될 수 있어요.'
  },
  M3: {
    id: 'M3', no: 3, seconds: 250,
    neutralTitle: '목표 소리 3', revealTitle: '떨리며 오래 남는 소리', revealLine: '떨리며 오래 남는 소리였어요!',
    start: full(L0),
    target: full(L0, { filter_frequency: 600, oscillator_pitch_offset_lfo_amount: 1.5, lfo_frequency: 6, amplitude_envelope_release: 2500 }),
    judge: 'M3', selfCheck: true, star: true, optionalOnDelay: true,
    delayNote: '오늘은 시간이 부족해서 목표 소리 3은 도전으로 해요. 해 보고 싶으면 이어서 해도 돼요.',
    cells: [4, 3], starCell: 2, viz: ['scope', 'pitch'],
    diag: ['bright', 'tonal', 'attack', 'tail', 'move'], expectDiag: ['move', 'tail'],
    traits: ['tremble', 'longTail', 'pitched', 'home'], starTrait: 'dark',
    lead: '사이렌과 비슷한 칸을 쓰지만 움직이는 방식이 달라요. 빠르기와 폭, 그리고 손을 뗀 뒤를 들어 보세요.',
    hints: [
      '목표 소리는 어떻게 움직이나요? 빠르게일까요, 느리게일까요? 크게일까요, 작게일까요? 손을 뗀 뒤에는요?',
      '지도에서 움직임 칸과 모양 칸을 살펴보세요.',
      '사이렌 때와 반대로 해 보세요. LFO 주파수(움직이는 빠르기)는 빠르게, 음높이 저주파 변조량(움직이는 폭)은 아주 조금. 그다음 릴리스(여운)를 키워요.'
    ],
    feedback: feedback({
      pass: '확인한 특성이 목표와 같아요: 빠르고 작은 떨림, 오래 남는 여운.',
      pitched: '음높이가 안 들려요. 떨림이 들리려면 음높이가 또렷한 재료가 필요해요.'
    }),
    teacherTraits: '필수: 떨림(주기·계단·불규칙, 폭 0.4~7 반음, 3~10 Hz, 폭 > 5 반음이면 ≥ 5 Hz) · 오래 남음(≥ 1.0초) · 음높이 또렷 · 기준음 유지. 도전 별: 먹먹함(≤ 450 Hz).',
    otherWays: '다른 방법도 있었을까요? LFO 모양을 바꾸거나 사각파 재료로도 떨리며 남는 소리를 만들 수 있어요.'
  }
});

// ------------------------------------------------------------------ 자동 확인(합계 10)

export const CHECKS = deepFreeze({
  C01: { type: 'abx', count: 3 },
  C02: { type: 'render+ox', judge: 'C02', ox: 'X' },
  C03: { type: 'render', judge: 'C03' },
  C04: { type: 'render', judge: 'C04' },
  M1: { type: 'render', judge: 'M1' },
  M2: { type: 'render', judge: 'M2' },
  M3: { type: 'render', judge: 'M3' },
  MAP: { type: 'match' }
});
export const CHECK_TOTAL = 10; // C01 3문항 + C02 + C03 + C04 + M1 + M2 + M3 + MAP

// ------------------------------------------------------------------ 단계

const WORD_CHIPS = ['밝다', '어둡다', '속이 빈 듯', '꽉 찬', '거칠다', '부드럽다', '음높이가 없다', '바람 같다'];

const VOCAB_CHIPS = [
  '재료', '톱니파', '사각파', '잡음', '필터', '필터 주파수(깎는 위치)', '어택(시작 시간)', '릴리스(여운)',
  'LFO(자동 손)', '변조량(움직이는 폭)', '밝아졌다', '먹먹해졌다', '천천히 커졌다', '오래 남았다', '오르내렸다', '떨렸다'
];

const R1_START = full(L0, {
  oscillator_pulse_amplitude: 1, oscillator_saw_amplitude: 0, oscillator_pulse_width: 0.5, filter_frequency: 20000,
  filter_resonance: 0, amplitude_envelope_attack: 0, amplitude_envelope_decay: 150, amplitude_envelope_sustain: 0.6,
  amplitude_envelope_release: 30, amplitude: 0.45 // 실측: amplitude 1이면 L0보다 약 7 dB 커서 맞춤
});
const R3_START = full(L0, {
  oscillator_pulse_amplitude: 0, oscillator_saw_amplitude: 0, oscillator_noise_amplitude: 0.38, filter_frequency: 700,
  filter_lfo_amount: 0.45, amplitude_lfo_amount: 0.4, lfo_frequency: 0.2, amplitude_envelope_attack: 1500,
  amplitude_envelope_sustain: 1, amplitude_envelope_release: 3000, amplitude: 1
  // 실측: 잡음 1이면 L0보다 약 8.6 dB 큼. 크기 LFO가 amplitude에 더해지는 방식이라 amplitude를 줄여도 덜 작아져서 잡음 양으로 맞춤(약 −17 LKFS).
});
const R4_START = full(presetPatch('old-fashioned-computer'), { amplitude: 0.8 }); // 실측: 1이면 L0보다 약 2 dB 큼
const R2_START = full(presetPatch('laser'));

export const STEPS = deepFreeze([
  {
    id: 'a01', no: 1, kind: 'core', title: '도입 — 한 기계, 세 소리', shortTitle: '한 기계, 세 소리', cell: null,
    seconds: 240, minutes: 4,
    goal: '같은 신디사이저가 아주 다른 소리를 낸다는 것을 듣고, 내 기기에서 첫 소리를 내요.',
    start: full(L0),
    spotlight: ['oscillator_pitch_offset', 'amplitude'], unlock: ['oscillator_pitch_offset'], lockAllExcept: [],
    show: [], viz: ['scope'], holdMax: 8, holdBar: false, eval: { hold: 2 },
    cards: [
      { no: '01', text: '방금 들은 세 소리는 모두 이 신디사이저 하나에서 나왔어요. 어떻게 이렇게 다를까요?', chips: [] },
      { no: '02', text: '먼저 내 소리를 내 볼까요? ▶ 한 번 듣기를 누르고, 음높이와 크기를 바꿔 보세요.', chips: ['oscillator_pitch_offset', 'amplitude'] },
      { no: '03', text: '높이와 크기만으로는 사이렌이 되지 않아요. 오늘은 소리를 만드는 네 단계(재료·깎기·모양·움직임)를 하나씩 열어 봐요.', chips: [] }
    ],
    ab: null, checks: [],
    hints: [
      '소리가 안 나요? 이어폰이 꽂혀 있는지, 기기 음량이 켜져 있는지 확인해 보세요.',
      '▶ 한 번 듣기 버튼을 눌러 보세요.',
      '그래도 소리가 안 나면 손을 들어 선생님을 불러 주세요.'
    ],
    principle: '높이와 크기만으로는 소리의 성격이 바뀌지 않아요. 소리를 만드는 지도 네 칸 — 재료, 깎기, 모양, 움직임 — 을 오늘 하나씩 채워요.\n음악 속에서: 영화·게임·대중음악의 효과음과 악기 소리 가운데 많은 것이 이런 신디사이저 한 대에서 만들어져요.',
    music: '영화·게임·대중음악의 효과음과 악기 소리 가운데 많은 것이 이런 신디사이저 한 대에서 만들어져요.',
    teacher: {
      demos: [
        { label: '사이렌', preset: 'american-siren', patch: presetPatch('american-siren'), hold: 4, note: 55 },
        { label: '레이저', preset: 'laser', patch: presetPatch('laser'), hold: 2, note: 55 },
        { label: '스트링', preset: 'strings', patch: presetPatch('strings'), hold: 2, note: 55 }
      ],
      unlock: [],
      note: '칠판에서 세 프리셋을 같은 기준음으로 들려준 뒤(사이렌 4초, 레이저·스트링 각 2초) "어떻게 이렇게 다를까?"를 묻고 지도 4칸을 빈칸으로 보여 줍니다. 소리 안 나는 기기는 손 들기.'
    }
  },
  {
    id: 'a02', no: 2, kind: 'core', title: '① 재료 — 같은 음인데 왜 다르게 들릴까?', shortTitle: '재료', cell: 1,
    seconds: 300, minutes: 5,
    goal: '크기를 맞춘 사각파·톱니파·잡음을 듣고 음색 차이를 낱말로 말하고 구별해요.',
    start: full(MATERIAL.saw),
    spotlight: ['oscillator_pulse_amplitude', 'oscillator_saw_amplitude', 'oscillator_noise_amplitude'], unlock: [], lockAllExcept: [],
    show: [], viz: ['scope'], holdMax: 8, holdBar: false, eval: { hold: 2 },
    hidden: { labels: ['X', 'Y', 'Z'], pool: ['pulse', 'saw', 'noise'], shuffle: true, seconds: 2, words: WORD_CHIPS },
    materials: [
      { key: 'pulse', label: '사각파', patch: MATERIAL.pulse },
      { key: 'saw', label: '톱니파', patch: MATERIAL.saw },
      { key: 'noise', label: '잡음', patch: MATERIAL.noise }
    ],
    abx: {
      refs: ['pulse', 'saw'], choices: ['pulse', 'saw', 'noise'], items: ['pulse', 'saw', 'noise'], shuffle: true, maxTries: 2,
      prompt: '기준 소리 사각파·톱니파를 옆에서 들어 보며, 가린 소리 X가 어떤 재료인지 골라 보세요.',
      right: { pulse: '✓ 맞아요. 음높이가 또렷하고 속이 빈 듯한 소리가 사각파예요.', saw: '✓ 맞아요. 음높이가 또렷하고 꽉 차고 거친 소리가 톱니파예요.', noise: '✓ 맞아요. 음높이 없이 쉬익 하는 소리가 잡음이에요.' },
      wrong: { tonal: '✗ 다시 들어 볼까요? 이 소리는 음높이가 또렷해요. 기준 사각파·톱니파와 번갈아 비교해 보세요.', noise: '✗ 다시 들어 볼까요? 이 소리는 음높이가 없어요. 재료 바꾸기로 비교해 보세요.' },
      reveal: '두 번 다 달랐어요. 이 소리는 {answer}예요. {clue}',
      clues: { pulse: '속이 빈 듯한 소리를 들어 보세요.', saw: '꽉 차고 거친 소리를 들어 보세요.', noise: '음높이가 없는 쉬익 소리를 들어 보세요.' }
    },
    cards: [
      { no: '01', text: '세 소리는 높이도 크기도 같아요. 그런데 색깔이 달라요. 어떤 낱말이 어울리나요?', chips: [] },
      { no: '02', text: '재료 바꾸기 버튼으로 사각파·톱니파·잡음을 직접 바꾸며 들어 보세요. 직접 섞으면 크기도 바뀔 수 있어요.', chips: ['oscillator_pulse_amplitude', 'oscillator_saw_amplitude', 'oscillator_noise_amplitude'] },
      { no: '03', text: '신디사이저의 소리는 재료에서 시작해요. 이 신디사이저의 재료는 사각파·톱니파·잡음 세 가지예요.', chips: [] }
    ],
    ab: null, checks: ['C01'],
    hints: [
      '음높이가 들리나요? 들리지 않는다면 어떤 재료일까요?',
      '보드의 사각파·톱니파 그래프와 잡음 패널을 살펴보세요.',
      '재료 바꾸기에서 사각파와 톱니파를 번갈아 눌러 비교한 뒤 다시 들어 보세요.'
    ],
    principle: '재료마다 함께 울리는 높은 성분(배음)이 달라서 색깔이 달라요. 사각파는 속이 빈 듯, 톱니파는 꽉 차고 거칠고, 잡음은 음높이가 없어요.\n음악 속에서: 옛날 게임기 음악은 사각파를, 신스 베이스·리드는 톱니파를 즐겨 쓰고, 하이햇이나 바람 효과음은 잡음으로 만들어요.',
    music: '옛날 게임기 음악은 사각파를, 신스 베이스·리드는 톱니파를 즐겨 쓰고, 하이햇이나 바람 효과음은 잡음으로 만들어요.',
    teacher: {
      demos: [
        { label: '사각파', patch: MATERIAL.pulse, hold: 2, note: 55 },
        { label: '톱니파', patch: MATERIAL.saw, hold: 2, note: 55 },
        { label: '잡음', patch: MATERIAL.noise, hold: 2, note: 55 }
      ],
      unlock: [],
      note: '가린 소리를 듣는 동안에는 패널 그래프로 정답을 짚지 않습니다. 낱말 칩은 채점하지 않아요. 사각·톱니 구별이 교실 이어폰으로 어렵다면 C01 사각·톱니 문항을 기록만 하도록 바꾸는 것을 검토(REV-13).'
    }
  },
  {
    id: 'a03', no: 3, kind: 'core', title: '② 깎기 — 벽 너머에서 들리는 소리', shortTitle: '깎기', cell: 2,
    seconds: 300, minutes: 5,
    goal: '필터 주파수(깎는 위치)를 낮추면 소리가 먹먹해지는 것을 듣고 만들며, 작아짐과 어두워짐을 구별해요.',
    start: full(L0),
    spotlight: ['filter_frequency'], unlock: [], lockAllExcept: ['amplitude'],
    show: [], viz: ['scope'], holdMax: 8, holdBar: true, eval: { hold: 2 },
    ab: {
      a: { label: 'A 문 앞에서 듣는 소리', patch: DOOR_OPEN },
      b: { label: 'B 닫힌 문 너머 소리', patch: DOOR_CLOSED },
      match: true, hold: 2
    },
    predict: { id: 'A03', question: '닫힌 문 너머 소리를 만들려면 지도의 어느 칸 손잡이일까요?', options: [{ value: 1, label: '재료' }, { value: 2, label: '깎기' }, { value: 3, label: '모양' }, { value: 4, label: '움직임' }], answer: 2, scored: false },
    compare: {
      prompt: '작아진 걸까요, 어두워진 걸까요? 크기를 맞춘 두 소리로 확인해 보세요.',
      items: [
        { key: 'smaller', label: '소리 1 · 진폭(크기)만 줄인 소리', patch: QUIETER },
        { key: 'darker', label: '소리 2 · 필터로 깎은 소리', patch: DOOR_CLOSED }
      ],
      match: true, hold: 2
    },
    ox: {
      check: 'C02', statement: '필터 주파수를 낮추는 것은 진폭(크기)을 줄이는 것과 같다.', answer: 'X',
      right: '✓ 맞아요. 크기를 맞춰 들어도 색깔이 달라요. 필터는 높은 성분을 깎고, 진폭은 전체 크기만 바꿔요.',
      wrong: '✗ 크기를 맞춘 소리 1·2를 다시 들어 보세요. 크기는 같은데 색깔이 달라요.'
    },
    cards: [
      { no: '01', text: '같은 소리를 문 앞과 닫힌 문 너머에서 들으면 어떻게 다를까요? A·B를 번갈아 들어 보세요.', chips: [] },
      { no: '02', text: '계속 울리기를 켜고 필터 주파수(깎는 위치)를 천천히 내렸다 올려 보세요. 필터 그래프의 꺾이는 점도 함께 보세요.', chips: ['filter_frequency'] },
      { no: '03', text: '내 소리를 벽 너머 소리로 만들고 ▶ 한 번 듣기로 들은 뒤 확인하기를 누르세요. 너무 내리면 거의 안 들려요.', chips: ['filter_frequency'] }
    ],
    checks: ['C02'],
    hints: [
      '목표 소리는 높은 성분이 적어요. 지도에서 깎기 칸을 찾아보세요.',
      '필터 패널의 필터 주파수(깎는 위치)를 살펴보세요.',
      '필터 주파수(깎는 위치)를 왼쪽으로 크게 옮긴 뒤 다시 들어 보세요.'
    ],
    feedback: feedback({
      pass: '✓ 높은 성분이 깎여 벽 너머처럼 먹먹해졌어요.',
      dark: '아직 목표보다 밝아요. 더 깎아 볼까요?',
      near_dark: '거의 다 왔어요! 조금만 더 깎아 볼까요?',
      quiet: '너무 많이 깎여 거의 안 들려요. 조금만 올려 보세요.',
      quiet_amp: '크기를 너무 줄여 거의 안 들려요. 진폭(전체 크기)은 처음대로 두고 필터 주파수(깎는 위치)를 내려 보세요.'
    }),
    principle: '필터는 소리의 높은 성분을 깎는 칼이에요. 필터 주파수(깎는 위치)를 낮출수록 더 많이 깎여 먹먹해져요. 크기를 줄이는 것과는 달라요.\n음악 속에서: 전자 음악에서는 필터를 천천히 열어 소리를 점점 밝게 만들며 분위기를 끌어올려요.',
    music: '전자 음악에서는 필터를 천천히 열어 소리를 점점 밝게 만들며 분위기를 끌어올려요.',
    teacher: {
      demos: [
        { label: 'A 문 앞', patch: DOOR_OPEN, hold: 2, note: 55 },
        { label: 'B 닫힌 문 너머', patch: DOOR_CLOSED, hold: 2, note: 55 },
        { label: '크기만 줄인 소리', patch: QUIETER, hold: 2, note: 55 }
      ],
      unlock: [],
      note: '확인하기는 렌더 판정(먹먹함 ≤ 450 Hz · 음높이 또렷 · 기준음)과 O/X(정답 X)를 따로 기록합니다(REV-01).'
    }
  },
  {
    id: 'a04', no: 4, kind: 'core', title: '③ 모양 — 탁 치고 사라지는 소리 vs 서서히 피어나는 소리', shortTitle: '모양', cell: 3,
    seconds: 380, minutes: 6.33,
    goal: '어택(시작 시간)과 릴리스(여운)가 소리의 시간 모양을 바꾼다는 것을 듣고 만들어요.',
    start: full(L0),
    spotlight: ['amplitude_envelope_attack', 'amplitude_envelope_release'], unlock: [], lockAllExcept: [],
    show: [], viz: ['scope', 'env'], holdMax: 8, holdBar: false, eval: { hold: 2 },
    ab: {
      a: { label: 'A 탁 치고 사라지는 소리', patch: PLUCK },
      b: { label: 'B 서서히 피어나 오래 남는 소리', patch: BLOOM },
      match: false, hold: 2, outlines: true
    },
    predict: {
      id: 'MC01', question: '어택(시작 시간) 값을 키우면 소리의 시작이 빨라질까요, 느려질까요?',
      options: [{ value: 'faster', label: '빨라져요' }, { value: 'slower', label: '느려져요' }], answer: 'slower', scored: false,
      after: '값이 클수록 천천히 시작해요. 처음 예측과 비교해 보세요.'
    },
    cards: [
      { no: '01', text: '두 소리는 재료도 높이도 같아요. 언제 커지고 언제 사라지는지가 달라요. A·B를 들으며 아래 시간 막대도 보세요.', chips: [] },
      { no: '02', text: '어택(시작 시간)은 소리가 가장 커질 때까지 걸리는 시간이에요. 값을 키우며 ▶ 한 번 듣기를 반복해 보세요. 한 번 떼고 다시 눌러야 시작이 들려요.', chips: ['amplitude_envelope_attack'] },
      { no: '03', text: '릴리스(여운)는 손을 뗀 뒤 소리가 사라지는 데 걸리는 시간이에요. 값을 키우고 손을 뗀 뒤를 들어 보세요.', chips: ['amplitude_envelope_release'] }
    ],
    checks: ['C03'],
    hints: [
      '목표 소리는 처음에 천천히 커지고, 손을 뗀 뒤에도 남아요. 두 가지를 들어 보세요.',
      '모양 칸의 음량 엔벨로프 패널에서 어택(시작 시간)과 릴리스(여운)를 살펴보세요.',
      '어택(시작 시간)을 오른쪽으로 크게, 그다음 릴리스(여운)도 오른쪽으로 크게 옮기고 ▶ 한 번 듣기.'
    ],
    feedback: feedback({
      pass: '✓ 천천히 피어나고, 손을 뗀 뒤에도 오래 남아요.',
      slow: '아직 바로 시작해요. 목표 소리는 천천히 피어나요.',
      longTail: '손을 떼자마자 사라져요. 목표 소리는 더 오래 남아요.'
    }),
    principle: '어택(시작 시간) 값이 클수록 천천히 커지고, 릴리스(여운) 값이 클수록 손을 뗀 뒤 오래 남아요. 누르는 동안과 뗀 뒤는 서로 다른 손잡이예요.\n음악 속에서: 기타·피아노처럼 줄을 튕기거나 두드리는 악기는 탁 치고 사라지고, 현악 합주처럼 활로 켜는 소리는 서서히 피어나요.',
    music: '기타·피아노처럼 줄을 튕기거나 두드리는 악기는 탁 치고 사라지고, 현악 합주처럼 활로 켜는 소리는 서서히 피어나요.',
    teacher: {
      demos: [
        { label: 'A 탁', patch: PLUCK, hold: 2, note: 55 },
        { label: 'B 피어남', patch: BLOOM, hold: 2, note: 55 }
      ],
      unlock: ['amplitude_envelope_decay', 'amplitude_envelope_sustain'],
      note: '여유가 있으면 0:40 "탁의 비밀" 시범: 디케이(줄어드는 시간)·서스테인(누르는 동안 크기)을 풀어 탁 소리는 누르고 있어도 줄어든다는 것을 보여 줍니다(선택). 예측 질문 첫 답은 오개념 확인용으로만 기록.'
    }
  },
  {
    id: 'a05', no: 5, kind: 'core', title: '④ 움직임 — 자동 손으로 사이렌 만들기', shortTitle: '움직임', cell: 4,
    seconds: 300, minutes: 5,
    goal: 'LFO가 음높이를 저절로 되풀이해 움직이는 자동 손임을 알고, 폭과 빠르기로 사이렌을 만들어요.',
    start: full(A05_START),
    spotlight: ['lfo_frequency', 'oscillator_pitch_offset_lfo_amount'], unlock: [], lockAllExcept: [],
    show: [], viz: ['scope', 'pitch'], holdMax: 8, holdBar: true, eval: { hold: 4 },
    ab: null,
    cards: [
      { no: '01', text: '사이렌은 누가 음높이를 계속 올렸다 내렸다 하는 걸까요? 신디사이저에는 자동 손(LFO)이 있어요.', chips: [] },
      { no: '02', text: 'LFO 주파수(움직이는 빠르기)만 먼저 돌려 보세요. 무슨 일이 생기나요?', chips: ['lfo_frequency'] },
      { no: '03', text: '자동 손이 음높이에 닿으려면 음높이 저주파 변조량(움직이는 폭)을 올려야 해요. 느리고 넓게 → 사이렌, 빠르고 좁게 → 떨림.', chips: ['oscillator_pitch_offset_lfo_amount', 'lfo_frequency'] }
    ],
    checks: ['C04'],
    hints: [
      '목표는 천천히, 크게 오르내리는 소리예요. 빠르기와 폭 두 가지를 들어 보세요.',
      'LFO 주파수(움직이는 빠르기)와 음높이 저주파 변조량(움직이는 폭)을 살펴보세요.',
      '음높이 저주파 변조량(움직이는 폭)을 크게 올리고, LFO 주파수(움직이는 빠르기)는 1초에 한 번쯤 오르내리게 낮춰 보세요.'
    ],
    feedback: feedback({
      pass: '✓ 느리고 넓게 오르내리는 사이렌이 됐어요.',
      explore: '더 해 보기: LFO 주파수(움직이는 빠르기)를 빠르게 올리고 변조량을 줄이면 어떤 소리가 될까요?'
    }),
    principle: 'LFO는 다른 손잡이를 저절로 되풀이해 움직이는 자동 손이에요. 어디를 얼마나 움직일지(변조량)가 있어야 들리고, LFO 주파수(움직이는 빠르기)가 얼마나 빨리 움직일지 정해요.\n음악 속에서: 가수나 바이올린 연주자가 음을 살짝 떨게 하는 비브라토도 음높이를 작고 빠르게 흔드는 같은 원리예요.',
    music: '가수나 바이올린 연주자가 음을 살짝 떨게 하는 비브라토도 음높이를 작고 빠르게 흔드는 같은 원리예요.',
    teacher: {
      demos: [
        { label: '사이렌 시범', preset: 'american-siren', patch: presetPatch('american-siren'), hold: 4, note: 55 },
        { label: '학습용 사이렌', patch: SIREN, hold: 4, note: 55 }
      ],
      unlock: [],
      note: '칠판 사이렌 시범(4초) 뒤 "누가 음높이 손잡이를 돌리고 있을까?" 질문. 학생은 LFO 주파수만 돌려 변화 없음을 먼저 발견합니다. 판정은 4초 누름 기준.'
    }
  },
  {
    id: 'a06', no: 6, kind: 'core', title: '목표 소리 다시 만들기', shortTitle: '목표 소리', cell: null,
    seconds: 620, minutes: 10.33,
    goal: '목표 소리와 내 소리의 다른 특성을 귀로 찾아내고(진단), 알맞은 칸의 손잡이로 다시 만들어요.',
    start: full(L0),
    spotlight: A06_SPOTLIGHT, unlock: [], locked: LOCKED,
    show: [], viz: ['scope', 'env', 'pitch'], holdMax: 8, holdBar: false, eval: { hold: 2 },
    missions: ['M1', 'M2', 'M3'],
    ab: { a: { label: 'A 목표 소리', patch: 'target' }, b: 'mine', match: true, required: true },
    cards: [
      { no: '01', text: 'A 목표 소리와 B 내 소리를 번갈아 들어요.', chips: [] },
      { no: '02', text: '무엇이 다르게 들리나요? 다른 특성을 하나 이상 골라요(점수 없음).', chips: [] },
      { no: '03', text: '지도 칸을 골라 그 손잡이를 조금씩 바꾸고 B 내 소리로 비교한 뒤 확인하기를 눌러요.', chips: A06_SPOTLIGHT }
    ],
    checks: ['M1', 'M2', 'M3'],
    hints: [
      'A와 B를 다시 번갈아 들어 보세요. 밝기, 음높이, 시작, 여운, 흔들림 가운데 무엇이 다른가요?',
      '다르게 들린 특성이 지도의 어느 칸에서 만들어지는지 떠올려 보세요.',
      '그 칸의 손잡이를 한 번에 크게 옮긴 뒤 B 내 소리로 비교해 보세요.'
    ],
    principle: '소리를 다시 만들 때는 먼저 귀로 무엇이 다른지 찾고(진단), 그 특성을 만드는 칸을 골라요. 자동 확인은 특성만 보고, 얼마나 비슷하게 들리는지는 내 귀로 확인해요.\n음악 속에서: 소리를 만드는 사람들도 좋아하는 음악 속 소리를 들으며 무엇이 다른지 찾고 따라 만들어 보면서 실력을 키워요.',
    music: '소리를 만드는 사람들도 좋아하는 음악 속 소리를 들으며 무엇이 다른지 찾고 따라 만들어 보면서 실력을 키워요.',
    teacher: {
      demos: [
        { label: '목표 소리 1', patch: full(L0_SQ, { filter_frequency: 400 }), hold: 2, note: 55 },
        { label: '목표 소리 2', patch: full(L0, { oscillator_saw_amplitude: 0, oscillator_noise_amplitude: 1, amplitude: 0.273, amplitude_envelope_attack: 900, amplitude_envelope_release: 2000 }), hold: 2, note: 55 },
        { label: '목표 소리 3', patch: full(L0, { filter_frequency: 600, oscillator_pitch_offset_lfo_amount: 1.5, lfo_frequency: 6, amplitude_envelope_release: 2500 }), hold: 2, note: 55 }
      ],
      unlock: [],
      note: '시작할 때 목표 소리 1의 A·B를 칠판에서 함께 듣고 "무엇이 다르지?" 손 들기(0:40). A05가 계획보다 2분 넘게 늦으면 목표 소리 3을 도전으로 돌립니다. 관찰: A·B를 번갈아 듣는가, 진단과 만진 칸이 맞는가, 안내 뒤 방향을 바꾸는가.'
    }
  },
  {
    id: 'a07', no: 7, kind: 'core', title: '정리 — 소리 만들기 지도 완성', shortTitle: '지도 완성', cell: null,
    seconds: 200, minutes: 3.33,
    goal: '오늘 다룬 특성을 지도 네 칸과 연결하고, 내가 만든 소리 하나를 한 문장으로 설명해요.',
    start: full(L0),
    spotlight: [], unlock: [], lockAllExcept: [],
    show: [], viz: [], holdMax: 8, holdBar: false, eval: { hold: 2 },
    map: {
      check: 'MAP',
      prompt: '특성 카드를 누른 뒤, 그 특성을 만든 지도 칸을 누르세요.',
      cards: [
        { id: 'hiss', text: '음높이가 없는 쉬익', cell: 1, replay: { patch: MATERIAL.noise, hold: 2 }, why: '이 특성은 재료 칸(잡음)에서 만들었어요.' },
        { id: 'muffled', text: '먹먹해짐', cell: 2, replay: { patch: DOOR_CLOSED, hold: 2 }, why: '이 특성은 깎기 칸(필터)에서 만들었어요.' },
        { id: 'bloom', text: '천천히 피어남 · 오래 남음', cell: 3, replay: { patch: BLOOM, hold: 2 }, why: '이 특성은 모양 칸(음량 엔벨로프)에서 만들었어요.' },
        { id: 'sweep', text: '저절로 오르내림', cell: 4, replay: { patch: SIREN, hold: 4 }, why: '이 특성은 움직임 칸(LFO)에서 만들었어요.' }
      ],
      right: '✓ 맞아요. {why}',
      wrong: '✗ 다시 생각해 볼까요? 그 특성을 만들 때 어느 패널을 만졌는지 떠올려 보세요.'
    },
    sentence: {
      frame: '나는 ____ 소리를 만들려고 ____ 칸의 ____ 손잡이를 ____ 했더니 소리가 ____ 되었다.',
      placeholder: '예: 나는 벽 너머 소리를 만들려고 깎기 칸의 필터 주파수(깎는 위치) 손잡이를 낮췄더니 소리가 먹먹해졌다.',
      chips: VOCAB_CHIPS, maxLength: 200, suggestLength: 80, optional: true
    },
    submit: {
      label: '학습 기록 보내기',
      note: '이 기록은 성적이 아니에요. 선생님이 다음 수업을 준비하는 데 써요.',
      summary: '해 본 확인 {total}개 중 {score}개 통과',
      ok: '보냈어요. 선생님께 기록이 전달됐어요.',
      offline: '지금은 연결이 안 돼서 기기에 저장해 두었어요. 연결되면 다시 보내 주세요.',
      fail: '보내지 못했어요. 잠시 뒤 다시 눌러 주세요.',
      teacher: '교사 모드에서는 기록을 보내지 않아요.'
    },
    playground: { label: '자유 연주 공간으로 가기', note: '자유 연주 공간의 내 소리는 실험실에 들어오기 전 그대로예요.' },
    cards: [
      { no: '01', text: '오늘 들은 특성 네 가지를 지도 칸에 놓아 보세요. 카드마다 대표 소리를 다시 들을 수 있어요.', chips: [] },
      { no: '02', text: '내가 만든 소리 하나를 한 문장으로 적어 보세요(선택). 아래 낱말 칩을 눌러 넣을 수 있어요.', chips: [] },
      { no: '03', text: '다 했으면 학습 기록을 보내고, 자유 연주 공간에서 마음껏 소리를 만들어 보세요.', chips: [] }
    ],
    ab: null, checks: ['MAP'],
    hints: [
      '그 특성을 만들 때 어느 패널을 만졌는지 떠올려 보세요.',
      '재료 → 깎기 → 모양 → 움직임, 오늘 지나온 단계 제목을 다시 보세요.',
      '카드의 대표 소리 다시 듣기를 눌러 보세요.'
    ],
    principle: '소리 만들기 지도: 재료(발진기)로 소리의 바탕 색깔을 고르고, 깎기(필터)로 밝기를, 모양(음량 엔벨로프)으로 시작과 여운을, 움직임(LFO)으로 저절로 바뀌는 흔들림을 만들어요.\n음악 속에서: 다음에 음악을 들을 때 이 소리는 어느 칸에서 달라졌을지 귀로 찾아보세요.',
    music: '다음에 음악을 들을 때 이 소리는 어느 칸에서 달라졌을지 귀로 찾아보세요.',
    teacher: {
      demos: [],
      unlock: [],
      note: '한 문장 관찰 기준: ① 손잡이 이름(또는 칸)이 있다 ② 바꾼 방향(올림/내림·크게/작게)이 있다 ③ 소리 변화를 특성 낱말로 썼다. 시간이 되면 2~3명 구두 공유.'
    }
  },
  {
    id: 'r1', no: 1, kind: 'recipe', title: '8비트 게임 소리', shortTitle: '8비트 게임', cell: 1,
    seconds: null, minutes: 5, range: '4~5분',
    goal: '펄스 폭·짧은 여운·빠른 음 진행이 옛 게임기 소리 느낌을 어떻게 만드는지 탐구해요.',
    start: full(R1_START),
    spotlight: ['oscillator_pulse_width', 'amplitude_envelope_release'], unlock: [], locked: LOCKED,
    show: ['sequence', 'record'], sequences: ['eleven-fast-notes', 'arpeggiated'], sequence: 'eleven-fast-notes', seqMax: 30,
    viz: ['scope'], holdMax: 8, holdBar: false, eval: { hold: 2 },
    cards: [
      { no: '01', text: '시퀀스 빠른 11개의 노트를 틀고, 사각파 펄스 폭(위쪽에 머무는 비율)을 움직여 보세요.', chips: ['oscillator_pulse_width'] },
      { no: '02', text: '릴리스(여운)를 짧게, 길게 바꿔 보세요. 어느 쪽이 더 옛 게임기 같나요?', chips: ['amplitude_envelope_release'] },
      { no: '03', text: '시퀀스를 아르페지오 적용됨으로 바꾸거나, 녹음으로 나만의 게임 배경음을 남겨 보세요. 시퀀스는 30초 뒤 저절로 멈춰요.', chips: [] }
    ],
    questions: [
      '옛날 게임기 소리처럼 들리게 하는 것은 음색일까요, 빠르게 튀는 음 진행일까요? 시퀀스를 끄고 한 음만 들으면 어떤가요?',
      '펄스 폭을 끝으로 보내면 소리가 어떻게 가늘어지나요?'
    ],
    honest: '초기 가정용 게임기는 폭을 바꿀 수 있는 펄스파 소리를 많이 썼어요.',
    ab: null, checks: [],
    hints: [
      '음색이 바뀐 걸까요, 음 진행이 바뀐 걸까요? 하나씩 바꿔 들어 보세요.',
      '사각파 패널의 펄스 폭을 살펴보세요.',
      '펄스 폭을 한쪽 끝 가까이 보내 보세요.'
    ],
    principle: '같은 사각파라도 펄스 폭에 따라 색깔이 달라지고, 짧은 여운과 빠른 음 진행이 더해지면 게임 소리 느낌이 나요.\n음악 속에서: 지금도 많은 게임과 대중음악이 일부러 이런 8비트 소리를 써서 옛 게임 분위기를 내요.',
    music: '지금도 많은 게임과 대중음악이 일부러 이런 8비트 소리를 써서 옛 게임 분위기를 내요.',
    teacher: { demos: [{ label: '8비트 출발 소리', patch: R1_START, hold: 2, note: 55 }], unlock: [], note: '이 단계에서만 시퀀스·녹음 패널이 보입니다(REV-03). 시퀀스는 30초 뒤 자동 정지.' }
  },
  {
    id: 'r2', no: 2, kind: 'recipe', title: 'SF 레이저', shortTitle: 'SF 레이저', cell: 4,
    seconds: null, minutes: 5, range: '4~5분',
    goal: '변조 엔벨로프로 음높이를 한 번 쓸어내리면 레이저 소리가 된다는 것을 탐구해요.',
    start: full(R2_START),
    spotlight: ['oscillator_pitch_offset_envelope_amount', 'modulation_envelope_decay'],
    unlock: ['oscillator_pitch_offset_envelope_amount', 'modulation_envelope_attack', 'modulation_envelope_decay', 'modulation_envelope_sustain', 'modulation_envelope_release'],
    locked: LOCKED.filter(id => id !== 'oscillator_pitch_offset_envelope_amount'),
    show: [], viz: ['scope', 'pitch'], holdMax: 8, holdBar: false, eval: { hold: 2 },
    cards: [
      { no: '01', text: '▶ 한 번 듣기로 레이저 소리를 들어 보세요. 음높이가 어떻게 움직이나요?', chips: [] },
      { no: '02', text: '음높이 엔벨로프 깊이(휘는 폭)를 줄이거나 키워 보세요. 음수로 보내면 어떻게 될까요?', chips: ['oscillator_pitch_offset_envelope_amount'] },
      { no: '03', text: '변조 엔벨로프 디케이(줄어드는 시간)를 늘려 보세요. 짧은 소리가 길게 휘는 소리가 되나요?', chips: ['modulation_envelope_decay'] }
    ],
    questions: [
      '떨어지는 폭을 줄이면 어떻게 들리나요? 떨어지는 시간을 늘리면 짧은 소리가 길게 휘는 소리가 되나요?',
      '깊이를 음수로 하면 어떤 소리가 되나요?',
      '이 엔벨로프는 크기를 바꾸는 음량 엔벨로프와 무엇이 다를까요?'
    ],
    honest: '변조 엔벨로프는 소리의 크기가 아니라 다른 손잡이(여기서는 음높이)를 시간에 따라 한 번 움직여요.',
    ab: null, checks: [],
    hints: [
      '떨어지는 폭과 떨어지는 시간을 들어 보세요.',
      '음높이 패널의 엔벨로프 깊이와 변조 엔벨로프의 디케이를 살펴보세요.',
      '깊이를 줄이고 디케이를 늘려 보세요.'
    ],
    principle: '변조 엔벨로프는 누른 순간부터 다른 손잡이를 한 번 움직이는 두 번째 엔벨로프예요. 음높이에 연결하면 쓸어내리는 레이저, 깊이를 작게 하면 킥 드럼 같은 소리가 돼요.\n음악 속에서: 전자 음악의 킥 드럼도 음높이를 아주 짧게 쓸어내려 만들어요.',
    music: '전자 음악의 킥 드럼도 음높이를 아주 짧게 쓸어내려 만들어요.',
    teacher: { demos: [{ label: '레이저', preset: 'laser', patch: R2_START, hold: 2, note: 55 }], unlock: [], note: '음높이 엔벨로프 깊이와 변조 엔벨로프 4개는 이 단계에서만 풀립니다(REV-02).' }
  },
  {
    id: 'r3', no: 3, kind: 'recipe', title: '파도', shortTitle: '파도', cell: 4,
    seconds: null, minutes: 6, range: '5~6분',
    goal: '잡음을 필터와 크기 LFO로 천천히 움직이면 파도처럼 밀려오는 소리가 된다는 것을 탐구해요.',
    start: full(R3_START),
    spotlight: ['lfo_frequency', 'filter_lfo_amount', 'filter_frequency'], unlock: [], locked: LOCKED,
    show: [], viz: ['scope'], holdMax: 15, holdBar: true, eval: { hold: 2 },
    cards: [
      { no: '01', text: '계속 울리기(15초)를 켜고 파도 소리를 들어 보세요. 한 번 밀려오는 데 얼마나 걸리나요?', chips: [] },
      { no: '02', text: 'LFO 주파수(움직이는 빠르기)로 파도 간격을, 필터 저주파 변조량(밝기 흔들림)으로 밀려오는 크기를 바꿔 보세요.', chips: ['lfo_frequency', 'filter_lfo_amount'] },
      { no: '03', text: '필터 주파수(깎는 위치)를 내리면 먼 바다, 올리면 가까운 파도처럼 들리나요?', chips: ['filter_frequency'] }
    ],
    questions: [
      '파도가 밀려오는 간격을 두 배로 늘리려면 어떻게 할까요?',
      '먼 바다처럼 들리게 하려면 어느 칸을 바꿀까요?'
    ],
    honest: '실제 파도 녹음이 아니라 잡음을 천천히 움직여 파도 느낌을 흉내 낸 소리예요.',
    ab: null, checks: [],
    hints: [
      '밀려오는 간격을 들어 보세요.',
      'LFO 주파수(움직이는 빠르기)를 살펴보세요.',
      'LFO 주파수(움직이는 빠르기)를 더 느리게 해 보세요.'
    ],
    principle: '잡음(재료)을 필터(깎기)로 어둡게 하고, LFO(움직임)가 밝기와 크기를 천천히 오르내리게 하면 파도처럼 밀려와요. 오늘 배운 칸을 한꺼번에 쓴 소리예요.\n음악 속에서: 영화와 게임의 바람·파도 같은 배경 소리도 이렇게 잡음을 천천히 움직여 만들곤 해요.',
    music: '영화와 게임의 바람·파도 같은 배경 소리도 이렇게 잡음을 천천히 움직여 만들곤 해요.',
    teacher: { demos: [{ label: '파도', patch: R3_START, hold: 10, note: 55 }], unlock: [], note: '계속 울리기는 이 단계에서만 15초. 청취 확인 미완료(교사 직접 확인 필요).' }
  },
  {
    id: 'r4', no: 4, kind: 'recipe', title: '옛날 컴퓨터 신호', shortTitle: '옛날 컴퓨터', cell: 4,
    seconds: null, minutes: 5, range: '4~5분',
    goal: '무작위 계단 모양(샘플 앤 홀드) LFO로 음높이를 움직이면 기계 신호 같은 소리가 된다는 것을 탐구해요.',
    start: full(R4_START),
    spotlight: ['lfo_shape', 'lfo_frequency', 'oscillator_noise_amplitude'], unlock: [], locked: LOCKED,
    show: [], viz: ['scope', 'pitch'], holdMax: 8, holdBar: false, eval: { hold: 2 },
    cards: [
      { no: '01', text: '▶ 한 번 듣기로 옛날 컴퓨터 신호를 들어 보세요.', chips: [] },
      { no: '02', text: 'LFO 모양(움직이는 방식)을 샘플 앤 홀드(무작위 계단)와 사인으로 번갈아 바꿔 보세요.', chips: ['lfo_shape'] },
      { no: '03', text: 'LFO 주파수(움직이는 빠르기)와 잡음 진폭(재료 양)도 바꿔 보세요.', chips: ['lfo_frequency', 'oscillator_noise_amplitude'] }
    ],
    questions: [
      '무작위 계단 모양으로 움직이면 사인과 어떻게 다르게 들리나요?',
      '빠르기를 느리게 하면 신호가 삐-삐-처럼 또박또박해지나요?'
    ],
    honest: '말하는 로봇 목소리는 이 신디사이저로 만들 수 없어요. 기계가 신호를 주고받는 느낌을 만들어요.',
    ab: null, checks: [],
    hints: [
      '움직이는 모양을 들어 보세요. 부드럽게 오르내리나요, 뚝뚝 뛰나요?',
      'LFO 패널의 모양 버튼을 살펴보세요.',
      '사인과 샘플 앤 홀드를 번갈아 눌러 비교해 보세요.'
    ],
    principle: 'LFO 모양을 바꾸면 자동 손이 움직이는 방식이 달라져요. 샘플 앤 홀드는 값을 무작위로 골라 잠깐 멈췄다 뛰어서 계단처럼 움직여요.\n음악 속에서: 공상 과학 영화와 게임에서 컴퓨터가 계산하는 소리를 이런 무작위 계단 소리로 표현하곤 해요.',
    music: '공상 과학 영화와 게임에서 컴퓨터가 계산하는 소리를 이런 무작위 계단 소리로 표현하곤 해요.',
    teacher: { demos: [{ label: '옛날 컴퓨터', preset: 'old-fashioned-computer', patch: R4_START, hold: 2, note: 55 }], unlock: [], note: '로봇 말소리는 만들 수 없다고 정직하게 안내합니다.' }
  }
]);

export const HELP_LINKS = deepFreeze({ pulse: 'a02', saw: 'a02', noise: 'a02', filter: 'a03', 'amp-env': 'a04', lfo: 'a05' });

// 교사 결정(2026-12-08): 1차시에는 '자유 공간으로 가져가기' 버튼을 숨김, 수업 끝 비평가성 기록 제출 사용.
export const allowImport = false;
export const SUBMIT_ENABLED = true;

// ------------------------------------------------------------------ 함수

export function getStep(id) {
  if (typeof id !== 'string') return null;
  const key = id.toLowerCase();
  return STEPS.find(step => step.id === key) ?? null;
}

// 단계의 30개 손잡이 상태. spotlight가 늘 이긴다(spotlight ∩ locked = ∅ 보장).
// - lockAllExcept가 있으면: spotlight와 lockAllExcept에 든 것만 열고 나머지는 잠금.
// - 아니면 locked(없으면 LOCKED)를 잠금.
// - unlock과 extraUnlock(교사 시범 등)은 잠금에서 뺀다.
export function stepRules(step, { extraUnlock = [] } = {}) {
  const resolved = typeof step === 'string' ? getStep(step) : step;
  if (!resolved) throw new Error('stepRules: 알 수 없는 단계');
  const spotlight = new Set(resolved.spotlight ?? []);
  const unlock = new Set([...(resolved.unlock ?? []), ...extraUnlock]);
  const locked = Array.isArray(resolved.lockAllExcept)
    ? new Set(PARAM_IDS.filter(id => !resolved.lockAllExcept.includes(id)))
    : new Set(resolved.locked ?? LOCKED);
  const rules = {};
  for (const id of PARAM_IDS) {
    rules[id] = spotlight.has(id) ? 'spotlight' : locked.has(id) && !unlock.has(id) ? 'locked' : 'available';
  }
  return rules;
}

// 문장 고르기용 경계(판정이 아님 — 판정은 audio-eval.js의 T). Phase 3 3.2·REV-10.
const MOVE = { siren: { rate: [0.25, 1.6], width: 8 }, tremble: { rate: [3, 10], width: [0.4, 7], wideNeedsRate: [5, 5] } };

function moveKey(kind, move, values) {
  const width = Math.abs(move?.width ?? 0);
  const rate = move?.rate ?? null;
  const pitchDepth = Math.abs(values?.oscillator_pitch_offset_lfo_amount ?? 1);
  const elsewhere = values && pitchDepth === 0 &&
    (Math.abs(values.filter_lfo_amount ?? 0) > 0 || Math.abs(values.amplitude_lfo_amount ?? 0) > 0);
  if (!move || move.kind === 'none' || width < 0.05) return elsewhere ? 'where' : 'none';
  if (kind === 'siren') {
    if (move.kind === 'oneshot') return 'oneshot';
    if (move.kind === 'stepped' || move.kind === 'random') return 'random';
    if (move.kind === 'audio-rate' || (rate != null && rate > MOVE.siren.rate[1])) return 'fast';
    if (rate != null && rate < MOVE.siren.rate[0]) return 'slow';
    if (width < MOVE.siren.width) return 'narrow';
    return null;
  }
  if (move.kind === 'oneshot') return 'none';
  if (move.kind === 'audio-rate' || (rate != null && rate > MOVE.tremble.rate[1])) return 'fast';
  if (rate != null && rate < MOVE.tremble.rate[0]) return 'slow';
  if (width < MOVE.tremble.width[0]) return 'narrow';
  if (width > MOVE.tremble.width[1]) return 'wide';
  if (width > MOVE.tremble.wideNeedsRate[0] && rate != null && rate < MOVE.tremble.wideNeedsRate[1]) return 'wideSlow';
  return null;
}

function feedbackTable(checkId) {
  if (MISSIONS[checkId]) return MISSIONS[checkId].feedback;
  const step = STEPS.find(item => item.checks.includes(checkId) && item.feedback);
  return step?.feedback ?? COMMON_FEEDBACK;
}

// 판정 결과(audio-eval judge: { pass, star, traits, extras, near, why })에서 보여 줄 문장 하나를 고른다.
// ctx: { values: 지금 패치, start: 단계 출발 패치, features: extractFeatures 결과, diag: 고른 진단 키 }
// → { key, text, notes: [덧붙일 문장…] }. 통과 여부는 바꾸지 않는다.
export function feedbackFor(checkId, result, ctx = {}) {
  const table = feedbackTable(checkId);
  const pick = (...keys) => {
    for (const key of keys) if (key && table[key]) return { key, text: table[key] };
    return { key: 'unknown', text: table.unknown };
  };
  if (!result) return { ...pick('unknown'), notes: [] };
  const notes = [];
  for (const extra of result.extras ?? []) if (table['extra_' + extra]) notes.push(table['extra_' + extra]);
  if (result.pass) {
    const mission = MISSIONS[checkId];
    const chosen = mission?.star ? pick(result.star ? 'pass_star' : 'pass_no_star', 'pass') : pick('pass');
    if (result.near?.length) notes.push(table.pass_near_note);
    if (mission?.expectDiag && Array.isArray(ctx.diag) && !mission.expectDiag.some(key => ctx.diag.includes(key))) notes.push(table.diag_miss);
    if (mission?.selfCheck) notes.push(table.self_prompt);
    return { ...chosen, notes };
  }
  const why = result.why ?? null;
  const { values, start, features } = ctx;
  if (why === 'quiet' && values && start && values.amplitude < start.amplitude * 0.5) {
    return { ...pick('quiet_amp', 'quiet'), notes };
  }
  if (why === 'dark') {
    const quieter = values && start && values.amplitude < start.amplitude - 1e-6 && values.filter_frequency >= start.filter_frequency;
    if (quieter) return { ...pick('smaller', 'dark'), notes };
    if (result.near?.includes('dark')) return { ...pick('near_dark', 'dark'), notes };
  }
  if ((why === 'slow' || why === 'longTail') && result.near?.includes(why)) return { ...pick('near_' + why, why), notes };
  if (why === 'noisy') {
    if ((values?.filter_resonance ?? 0) >= 0.8) return { ...pick('noisy_res', 'noisy'), notes };
    const tonal = features?.tonal;
    if (tonal != null && tonal < 0.8 && ((values?.oscillator_noise_amplitude ?? 0) > 0)) return { ...pick('noisy_mixed', 'noisy'), notes };
  }
  if (why === 'pitched' && Math.abs(features?.move?.width ?? 0) > 24) return { ...pick('pitched_wide', 'pitched'), notes };
  if (why === 'siren' || why === 'tremble') {
    const sub = moveKey(why, features?.move, values);
    return { ...pick(sub && why + '_' + sub, why), notes };
  }
  return { ...pick(why), notes };
}
