import { defaults, denormalize, parameters } from '../audio/parameters.js';

const keys = {
  pulse: 'oscillator_pulse_amplitude', width: 'oscillator_pulse_width', pwm: 'oscillator_pulse_width_lfo_amount',
  widthEnv: 'oscillator_pulse_width_envelope_amount', saw: 'oscillator_saw_amplitude',
  fine: 'oscillator_saw_detune_fine', coarse: 'oscillator_saw_detune_coarse', noise: 'oscillator_noise_amplitude',
  pitch: 'oscillator_pitch_offset', vibrato: 'oscillator_pitch_offset_lfo_amount',
  pitchEnv: 'oscillator_pitch_offset_envelope_amount', glide: 'glide_time',
  attack: 'amplitude_envelope_attack', decay: 'amplitude_envelope_decay',
  sustain: 'amplitude_envelope_sustain', release: 'amplitude_envelope_release',
  cutoff: 'filter_frequency', res: 'filter_resonance', wobble: 'filter_lfo_amount', sweep: 'filter_envelope_amount',
  level: 'amplitude', tremolo: 'amplitude_lfo_amount',
  wave: 'lfo_shape', speed: 'lfo_frequency', speedEnv: 'lfo_frequency_envelope_amount',
  modA: 'modulation_envelope_attack', modD: 'modulation_envelope_decay',
  modS: 'modulation_envelope_sustain', modR: 'modulation_envelope_release'
};

function patch(id, name, values, x, y) {
  return {
    id, name,
    params: { ...defaults, ...Object.fromEntries(Object.entries(values).map(([name, value]) => [keys[name], value])) },
    mapping: { x: x.map(([key, ...range]) => [keys[key], ...range]), y: y.map(([key, ...range]) => [keys[key], ...range]) }
  };
}

// XY destinations are interpolated in control space, including descending ranges.
export function xyValue(id, from, to, position) {
  const control = from + (to - from) * position;
  // The reference cutoff spans ten octaves. The DSP caps the last 480 Hz.
  if (id === 'filter_frequency') return Math.min(parameters[id].max, 20 * 2 ** (10 * control));
  return denormalize(id, control);
}

export const presets = [
  patch('basic', '기본', {},
    [['cutoff', 0.310741341991342, 0.561823593073593]], [['res', 0.57913961038961, 0.934117965367965]]),
  patch('wowbass', '와우 베이스', {
    pulse: 0, saw: 1, modS: 0, sweep: 0.0980000000000001, cutoff: 300.647279748484, res: 0.698
  },
    [['cutoff', 0.293425324675325, 0.696022727272727]], [['res', 0.254464285714286, 0.644074675324675]]),
  patch('west-coast-lead', '웨스트 코스트 리드', {
    pulse: 0, saw: 1, glide: 80.0150400000005
  },
    [['cutoff', 0.609442640692641, 0.834550865800866]], [['res', 0.0639880952380952, 0.392992424242424]]),
  patch('two-sounds-in-one', '두 개의 소리를 하나로', {
    saw: 1, coarse: 6.99999999999993, wave: 2, wobble: 1, vibrato: 5.00000000000001, level: 0.75
  },
    [['speed', 0.345441017316017, 0.522930194805195], ['width', 0, 1]], [['res', 0.120265151515152,
    0.436282467532468], ['wobble', 0, 1]]),
  patch('synthkick', '신스 킥', {
    attack: 0, decay: 2503.330353816, sustain: 0, release: 2486.62354075457, modA: 0, modD: 134.627764101,
    modS: 0, modR: 75.7733853519296, sweep: 0.5, cutoff: 101.260527517622, pitchEnv: 22
  },
    [['decay', 0.224093614718615, 0.648336038961039]], [['res', 0.163555194805195, 0.713338744588745]]),
  patch('subbass', '서브베이스', {
    pulse: 0.699751727323698, saw: 0.699751727323698, coarse: -12, fine: 5, attack: 0.97556, sustain: 1,
    modA: 1.503815, modD: 120.415472128, modS: 0, sweep: 0.25, cutoff: 200, res: 0.4, pitchEnv: 24, pitch:
    -12
  },
    [['cutoff', 0.276109307359307, 0.483901515151515]], [['res', 0.306412337662338, 0.609442640692641]]),
  patch('strings', '스트링', {
    pulse: 0.495763631629604, saw: 1, attack: 752.84384, sustain: 1, release: 754.086859346202, modA:
    1497.091545, modD: 3304.220778689, modS: 0, sweep: 0.246, cutoff: 1994.66132393088, res: 0, speed:
    4.51374852937461, vibrato: 0.048, level: 0.4
  },
    [['speed', 0.492627164502164, 0.553233225108225]], [['res', 0, 0.431953463203463]]),
  patch('release-pluck', '릴리즈 플럭', {
    pulse: 0, saw: 1, modA: 0, modD: 1, modS: 1, modR: 20, sweep: -0.298
  },
    [['cutoff', 0.652732683982684, 0.912472943722944]], [['res', 0, 0.453598484848485]]),
  patch('pluckedbass', '튕기는 베이스', {
    width: 0.002, attack: 1.50381500000002, decay: 1203.968598152, sustain: 0, release: 5.00458954667307,
    modA: 1.50381500000002, modD: 801.354931993, modS: 0, modR: 130.1387281093, sweep: 0.5, cutoff:
    244.49528, res: 0, level: 0.7
  },
    [['width', 0.28030303030303, 0.782467532467532], ['decay', 0.315002705627706, 0.743574134199134],
    ['cutoff', 0.224161255411255, 0.574810606060606]], [['res', 0, 0.635416666666667]]),
  patch('old-fashioned-computer', '올드 스쿨 컴퓨터', {
    noise: 0.498621749727803, speed: 12.104593211506, wave: 3, tremolo: 0.504, wobble: 0.502, vibrato: 12
  },
    [['speed', 0.453666125541126, 0.58786525974026]], [['res', 0, 1], ['noise', 0.0335497835497836,
    0.998917748917749]]),
  patch('noisy-lead', '노이즈 리드', {
    noise: 0.195503565314295, saw: 1, coarse: 12, fine: -10, modA: 15.243125, modD: 299.822578529, modS: 0,
    cutoff: 20000, res: 0, speed: 4.02404779319885, pwm: 0.12, vibrato: 0.100000000000009, pitchEnv: 12,
    pitch: -12, level: 0.25
  },
    [['speed', 0.423363095238095, 0.605181277056277], ['fine', 0.28030303030303, 0.453463203463203],
    ['cutoff', 0.882169913419913, 1]], [['pwm', 0.496268656716418, 0.640547263681592], ['res', 0,
    0.133252164502165]]),
  patch('laser', '레이저 / 드럼', {
    attack: 0, decay: 652.488891157, sustain: 0, release: 651.370692659839, modA: 0, modD: 652.488891157,
    modS: 0, modR: 651.370692659839, sweep: 1, cutoff: 199.732887824258, pitchEnv: 48
  },
    [['modD', 0.116003787878788, 0.501285173160173]], [['res', 0, 1], ['pitch', 0, 1]]),
  patch('hihat', '하이햇', {
    noise: 1, pulse: 0, attack: 0, decay: 5000, sustain: 0, modA: 0, modD: 51.38, modS: 0, sweep: 1, cutoff:
    20, speed: 0.1, wave: 3, wobble: 0.0200000000000033, pitch: 48
  },
    [['modD', 0.107345779220779, 0.540246212121212]], [['res', 0, 0.267451298701299]]),
  patch('german-siren', '독일 사이렌', {
    width: 0.004, saw: 0.00958731515514183, attack: 5, decay: 5000, sustain: 1, modA: 5000, modD: 5000,
    modS: 0, sweep: 0.396, cutoff: 375.307183754201, speed: 0.703214967263428, wave: 2, widthEnv: 0.2,
    vibrato: 2.496, pitchEnv: 1.056, level: 0.65
  },
    [], [['res', 0, 0.267451298701299]]),
  patch('distortion', '디스토션', {
    pulse: 0, saw: 1, speed: 523.25, wave: 2, tremolo: 1
  },
    [['speed', 0.808644480519481, 1], ['cutoff', 0.475243506493506, 0.903814935064935]], [['res', 0,
    0.626758658008658]]),
  patch('bouncingball', '통통 튀는 공', {
    attack: 0, decay: 5000, sustain: 0, modA: 5000, modD: 1, modS: 1, modR: 374.156481787993, sweep: 0.002,
    cutoff: 20, res: 0, speedEnv: 0.15, wave: 1, widthEnv: 0.798, wobble: 1, pitchEnv: 2.01600000000001,
    level: 0.7
  },
    [['noise', 0, 1]], [['res', 0, 1], ['pulse', 0, 0.522727272727273]]),
  patch('american-siren', '아메리칸 사이렌', {
    saw: 0.00958731515514182, attack: 5.00000000000002, decay: 5000, sustain: 1, modA: 5000, modD: 5000,
    modS: 0, sweep: 0.396, cutoff: 375.307183754201, res: 0, speed: 3.03401294941616, widthEnv: 0.002,
    vibrato: 12.048, pitchEnv: 1.056, level: 0.5
  },
    [['noise', 0, 1]], [['res', 0, 0.263122294372294]]),
];

// Each synth note is [start beat, MIDI pitch, sounding beats].
// Durations already include the reference gate gap. Drum voices are kick, snare, hi-hat.
const patternsWithNotes = [
  ['no-downbeat', '다운 비트 없음', 102, 4, [
    [0.5, 36, 0.625], [1.25, 36, 0.625], [2, 36, 0.625], [2.75, 36, 0.375], [3.25, 58, 0.125], [3.5, 60,
    0.125]
  ], [
    [0, 1, 2, 3], [1, 3], [0.5, 1.5, 2.5, 3.5]
  ]],
  ['legato-lead', '레가토 리드', 88, 8, [
    [0, 72, 0.875], [1, 82, 0.875], [2, 79, 0.875], [3, 77, 0.875], [5.5, 77, 0.125], [5.75, 79, 0.125], [6,
    80, 0.375], [6.5, 79, 0.125], [7, 77, 0.125], [7.25, 68, 0.625], [0.5, 84, 0.875], [1.5, 80, 0.875],
    [2.5, 80, 0.875], [3.5, 79, 1.875], [7.5, 67, 0.375]
  ], [
    [0, 2, 4, 6, 53 / 7], [1, 3, 5, 7], [0, 4 / 7, 1.0, 11 / 7, 2.0, 18 / 7, 3.0, 25 / 7, 4.0, 32 / 7, 5.0,
    39 / 7, 6.0, 46 / 7, 7.00000000000001, 53 / 7]
  ]],
  ['midtempo', '미드 템포', 92, 4, [
    [0, 38, 0.625], [0.75, 41, 0.125], [1, 45, 0.125], [1.25, 45, 0.125], [1.75, 38, 0.375], [2.25, 41,
    0.125], [2.5, 45, 0.125], [2.75, 57, 0.125], [3, 45, 0.125], [3.25, 53, 0.125], [3.5, 48, 0.375]
  ], [
    [0, 1, 2, 3, 3.75], [1, 3], [0.5, 1.5, 2.5, 3.5]
  ]],
  ['simple-bassline', '간단한 베이스', 115, 16, [
    [0.5, 54, 0.375], [1.5, 54, 0.375], [2.5, 54, 0.375], [3.5, 54, 0.375], [4.5, 49, 0.375], [5.5, 49,
    0.375], [6.5, 49, 0.375], [7.5, 49, 0.375], [8.5, 53, 0.375], [9.5, 53, 0.375], [10.5, 53, 0.375],
    [11.5, 53, 0.375], [12.5, 58, 0.375], [13.5, 58, 0.375], [14.5, 58, 0.375], [15.5, 58, 0.375]
  ], [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [1, 3, 5, 7, 9, 11, 13, 15], []
  ]],
  ['slow-and-insistent', '슬로우 템포', 64, 4, [
    [0, 57, 0.625], [0.75, 57, 0.375], [1.25, 57, 0.125], [1.5, 57, 0.125], [2.75, 57, 0.375], [3.25, 64,
    0.125], [3.5, 62, 0.375], [1, 69, 0.375], [3, 69, 0.375]
  ], [
    [], [], []
  ]],
  ['eleven-fast-notes', '빠른 11개의 노트', 108, 2.75, [
    [0, 50, 0.125], [0.25, 55, 0.125], [0.5, 57, 0.125], [0.75, 48, 0.125], [1, 62, 0.125], [1.25, 65,
    0.125], [1.5, 53, 0.125], [1.75, 58, 0.125], [2, 60, 0.125], [2.25, 74, 0.125], [2.5, 72, 0.125]
  ], [
    [], [], []
  ]],
  ['not-quite-triplets', '불완전한 트리플렛', 90, 8, [
    [0, 52, 0.125], [0.25, 48, 0.125], [0.5, 59, 0.375], [1, 48, 0.125], [1.25, 52, 0.125], [1.5, 47,
    0.0625], [1.6875, 50, 0.0625], [1.875, 54, 0.0625], [2.0625, 45, 0.0625], [2.25, 61, 0.375], [2.75, 47,
    0.125], [3, 43, 0.125], [3.25, 55, 0.125], [3.5, 54, 0.125], [3.75, 47, 0.125], [4, 57, 0.125], [4.25,
    48, 0.125], [4.5, 62, 0.375], [5, 48, 0.125], [5.25, 52, 0.125], [5.5, 47, 0.0625], [5.6875, 50,
    0.0625], [5.875, 54, 0.0625], [6.0625, 45, 0.0625], [6.25, 61, 0.375], [6.75, 47, 0.125], [7, 43,
    0.125], [7.25, 55, 0.125], [7.5, 54, 0.125], [7.75, 47, 0.125]
  ], [
    [], [], []
  ]],
  ['four-on-the-floor', '네 박자', 133, 4, [
    [0, 29, 0.875], [1, 29, 0.875], [2, 29, 0.875], [3, 29, 0.875]
  ], [
    [], [], []
  ]],
  ['arpeggiated', '아르페지오 적용됨', 110, 7.5, [
    [0, 57, 0.375], [0.5, 60, 0.125], [0.75, 64, 0.125], [1, 72, 0.125], [1.25, 57, 0.375], [1.75, 60,
    0.125], [2, 64, 0.125], [2.25, 72, 0.125], [2.5, 55, 0.375], [3, 59, 0.125], [3.25, 62, 0.125], [3.5,
    71, 0.125], [3.75, 55, 0.375], [4.25, 59, 0.125], [4.5, 62, 0.125], [4.75, 71, 0.125], [5, 60, 0.375],
    [5.5, 64, 0.125], [5.75, 67, 0.125], [6, 76, 0.125], [6.25, 60, 0.375], [6.75, 64, 0.125], [7, 67,
    0.125], [7.25, 76, 0.125]
  ], [
    [], [], []
  ]],
];
export const patterns = patternsWithNotes.map(([id, name, bpm, beats, notes, drums]) => ({
  id, name, bpm, beats, notes, drums
}));
