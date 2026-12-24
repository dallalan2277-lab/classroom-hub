// 2차시 '내 소리로 음악 만들기'의 내용: 네 층이 맡은 일, 준비된 소리, 연주 모양, 보기 음악, 학생의 작품을 적는 칸.
// 화면은 learn/stage/steps/a08~a11.js, 여러 층을 함께 울리는 일은 learn/stage/band.js가 맡는다. 여기에는 DOM도 소리도 없다.
//
// 음은 도·레·미·솔·라만 쓴다. 어느 음을 놓아도 다른 층과 크게 부딪치지 않아서, 음악 이론을 몰라도 소리와 짜임에 마음을 쓸 수 있다.
import { CHECKS, K, SOUNDS, STAR, only, tone } from './curriculum.js';
import { parameters, clamp } from '../audio/parameters.js';

export const BPM = 112, BEATS = 8, COLS = 16, PARTS = 8;     // 되풀이하는 두 마디 = 8박 = 반 박씩 16칸, 전체 짜임은 8토막
export const SCALE = [60, 62, 64, 67, 69, 72], NAMES = ['도', '레', '미', '솔', '라', '높은 도'];

// 층마다 맡은 일. target = 다른 층과 함께 울릴 때의 크기(LKFS). 소리마다 다른 크기는 여기에 맞춰 저절로 고른다.
export const ROLES = [
  { id: 'beat', name: '리듬', job: '박을 또렷하게 알려 줘요', target: -26 },
  { id: 'low', name: '낮은 소리', job: '아래에서 음악을 받쳐요', target: -21 },
  { id: 'tune', name: '가락', job: '따라 부를 수 있는 선을 그려요', target: -19 },
  { id: 'back', name: '배경', job: '뒤에서 빈 곳을 채워요', target: -25 }
];
export const roleOf = id => ROLES.find(role => role.id === id);

// 준비된 소리. 1차시에 만든 소리가 없어도 이것만으로 끝까지 할 수 있다. 첫째 것이 아직 고르지 않았을 때 울리는 소리다.
// trim = 잰 크기보다 귀에 튀는 소리를 낮추는 dB. 리듬 소리는 서스테인을 조금 남겨 둔다. 0이면 손을 뗄 때 이미 작아져 있어서, 릴리스를 아무리 늘려도 박이 흐려지지 않는다.
export const STARTERS = {
  beat: [
    { id: 'hat', name: '하이햇', trim: -2, values: only('noise', { cut: 12000, a: 0, d: 120, s: .3, r: 40, level: .75 }) },
    { id: 'snap', name: '짧은 잡음', trim: -3, values: only('noise', { cut: 3000, res: .2, a: 0, d: 200, s: .3, r: 110, level: .8 }) },
    { id: 'tom', name: '통통 튀는 소리', values: tone({ pulse: 1, saw: 0, pitch: -5, a: 0, d: 200, s: .3, r: 90, cut: 900, drop: 14, ma: 0, md: 70, ms: 0, level: .8 }) }
  ],
  low: [
    { id: 'round', name: '둥근 베이스', values: tone({ pulse: .4, saw: .7, cut: 640, a: 5, d: 320, s: .6, r: 90, level: .8 }) },
    { id: 'thumb', name: '퉁기는 베이스', values: tone({ cut: 260, res: .25, open: .34, ma: 0, md: 170, ms: 0, a: 0, d: 520, s: .25, r: 90, level: .9 }) },
    { id: 'chip', name: '게임기 베이스', values: only('pulse', { cut: 1400, a: 0, r: 60 }) }
  ],
  tune: [
    { id: 'pluck', name: '튕기는 소리', values: SOUNDS.pluck },
    { id: 'game', name: '게임기 소리', values: only('pulse', { width: .48, cut: 7800, a: 0, r: 46 }) },
    { id: 'clear', name: '맑게 울리는 소리', values: only('pulse', { cut: 1500, a: 0, d: 800, s: .15, r: 420, level: .4 }) }
  ],
  back: [
    { id: 'mist', name: '피어나는 패드', values: tone({ pulse: .4, a: 700, s: .9, r: 1500, cut: 1500, level: .5 }) },
    { id: 'wind', name: '바람', values: only('noise', { a: 800, r: 1600, cut: 1000, res: .6, wah: .16, rate: .32, level: .9 }) },
    { id: 'waves', name: '일렁이는 소리', values: tone({ a: 400, r: 1200, cut: 800, res: .3, wah: .14, rate: 1.2, level: .6 }) }
  ]
};

// 연주 모양: [박, MIDI, 길이(박)]. 리듬은 아주 짧게 눌러서, 어택과 릴리스가 그대로 귀에 들어온다.
const hits = list => list.map(beat => [beat, 60, .08]), steps = (list, length) => list.map(([beat, note]) => [beat, note, length]);
export const FORMS = {
  beat: [
    { name: '쿵 치 쿵 치', kicks: [0, 2, 4, 6], notes: hits([1, 3, 5, 7]) },
    { name: '반 박마다 잘게', kicks: [0, 2, 4, 6], notes: hits([0, .5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5]) },
    { name: '엇박으로 튀게', kicks: [0, 1.5, 4, 5.5], notes: hits([1, 2.5, 3, 3.5, 5, 6.5, 7, 7.5]) }
  ],
  low: [
    { name: '한 음을 지키기', notes: steps([[0, 48], [1, 48], [2, 48], [3, 48], [4, 48], [5, 48], [6, 48], [7, 48]], .7) },
    { name: '두 음을 오가기', notes: steps([[0, 48], [1.5, 48], [3, 48], [4, 45], [5.5, 45], [7, 45]], .9) },
    { name: '한 걸음씩 걷기', notes: steps([[0, 48], [1, 50], [2, 52], [3, 50], [4, 48], [5, 45], [6, 43], [7, 45]], .8) }
  ],
  back: [
    { name: '한 음을 길게', notes: steps([[0, 55]], 7.8) },
    { name: '마디마다 새 음', notes: steps([[0, 52], [4, 57]], 3.8) },
    { name: '끝에만 한 번', notes: steps([[5, 67]], 2.6) }
  ]
};

// 시작 짜임(리듬, 낮은 소리, 가락, 배경 순서로 여덟 토막)
const row = text => [...text].map(Number);
export const PLANS = [
  { name: '하나씩 쌓기', plan: ['11111111', '01111111', '00111111', '00001111'].map(row) },
  { name: '가운데 비우기', plan: ['01110011', '00110011', '11111111', '00001111'].map(row) },
  { name: '번갈아 나오기', plan: ['11111111', '11001111', '00110011', '11001101'].map(row) }
];

const DEMO_TUNE = [2, -1, 3, 4, -1, 3, 2, -1, 2, -1, 3, 4, -1, 1, 0, -1];      // 첫 마디를 되풀이하고 끝의 두 음만 바꾼 가락
// 2차시 첫 단계에서 듣고, 아직 만들지 않은 층을 대신하는 보기 음악
export const DEMO = { sounds: {}, tune: DEMO_TUNE, forms: { beat: 1, low: 1, back: 0 }, plan: PLANS[0].plan };

// ------------------------------------------------------------------ 학생의 작품

export const TEXT = { title: 20, why: 80 };
export const blankPiece = () => ({
  sounds: {},                                    // 층마다 고른 소리 { id, set: { 손잡이로 바꾼 값 } }
  tune: Array(COLS).fill(-1),                    // 칸마다 음의 번호(-1 = 쉼)
  forms: { beat: 0, low: 0, back: 0 },
  plan: null,                                    // 층마다 여덟 토막(0·1). 고르기 전에는 null
  title: '', best: '', why: '', heard: false     // 제목, 가장 마음에 드는 층, 그 소리에 그 일을 맡긴 까닭, 끝까지 들어 봤는지
});

const isMap = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const digit = (value, top) => Number.isInteger(value) && value >= 0 && value <= top;
// 저장된 것 가운데 깨졌거나 모르는 칸은 버린다.
export function tidyPiece(raw) {
  const piece = blankPiece();
  if (!isMap(raw)) return piece;
  for (const { id } of ROLES) {
    const sound = raw.sounds?.[id];
    if (!isMap(sound) || typeof sound.id !== 'string' || !(sound.id.startsWith('my-') || STARTERS[id].some(one => one.id === sound.id))) continue;
    const set = {};
    if (isMap(sound.set)) for (const [key, value] of Object.entries(sound.set)) if (DIALS.includes(key) && Number.isFinite(value)) set[key] = clamp(value, parameters[key].min, parameters[key].max);
    piece.sounds[id] = { id: sound.id.slice(0, 20), set };
  }
  if (Array.isArray(raw.tune) && raw.tune.length === COLS) piece.tune = raw.tune.map(value => digit(value, SCALE.length - 1) ? value : -1);
  for (const id of Object.keys(piece.forms)) if (digit(raw.forms?.[id], FORMS[id].length - 1)) piece.forms[id] = raw.forms[id];
  if (Array.isArray(raw.plan) && raw.plan.length === ROLES.length && raw.plan.every(one => Array.isArray(one) && one.length === PARTS)) piece.plan = raw.plan.map(one => one.map(value => value ? 1 : 0));
  for (const key of Object.keys(TEXT)) if (typeof raw[key] === 'string') piece[key] = raw[key].slice(0, TEXT[key]);
  if (roleOf(raw.best)) piece.best = raw.best;
  piece.heard = raw.heard === true;
  return piece;
}
// 2차시에서 다듬는 손잡이 셋. 어느 소리에서나 듣고 구별할 수 있는 것만 골랐다.
export const DIALS = [K.cut, K.a, K.r];

// 한 층에 고를 수 있는 소리: 1차시에 만든 소리가 먼저, 준비된 소리가 다음
export function choices(role, kept) {
  const called = label => { const name = label.replace(/\s*\(도전\)/, ''); return name.endsWith('는 소리') ? name : name.replace(/ 소리$/, ''); };      // 사이렌 소리 → 사이렌
  const mine = [...CHECKS, STAR].filter(check => check.make && kept[check.id]).map(check => ({ id: 'my-' + check.id, mine: true, name: called(check.label), values: { ...tone({}), ...kept[check.id] } }));
  return [...mine, ...STARTERS[role]];
}
export function soundOf(piece, role, kept) {
  const chosen = piece.sounds[role], list = choices(role, kept), base = list.find(one => one.id === chosen?.id) ?? STARTERS[role][0];
  return { ...base, chosen: base.id === chosen?.id, first: base.values, values: { ...base.values, ...base.id === chosen?.id ? chosen.set : {} } };
}
// 한 층이 두 마디 동안 연주할 것
export function partOf(piece, role) {
  if (role === 'tune') return { notes: piece.tune.flatMap((value, i) => value < 0 ? [] : [[i / 2, SCALE[value], .45]]), kicks: [] };
  const form = FORMS[role][piece.forms[role]];
  return { notes: form.notes, kicks: form.kicks ?? [] };
}
// band.js에 건네는 네 층
export const partsOf = (piece, kept) => ROLES.map(({ id, target }) => { const { values, trim = 0 } = soundOf(piece, id, kept); return { id, target: target + trim, patch: values, ...partOf(piece, id) }; });
export const planOf = piece => piece.plan ?? PLANS[0].plan;
// 잡음뿐이라 따라 부를 높이가 없는 소리
export const unpitched = values => !(values[K.pulse] > .01 || values[K.saw] > .01);
export const count = piece => piece.tune.filter(value => value >= 0).length;

// ------------------------------------------------------------------ 선생님께 보낼 글

const batchim = word => { const code = word.charCodeAt(word.length - 1) - 0xAC00; return code >= 0 && code < 11172 && code % 28 > 0; };
export const josa = (word, [yes, no]) => word + (batchim(word) ? yes : no);
export function pieceText(piece, kept) {
  if (!piece.best && !piece.why.trim()) return '';
  const role = roleOf(piece.best), why = piece.why.trim().replace(/[.。]+$/, '');
  return `${josa(role ? role.name : '(층)', ['은', '는'])} ‘${role ? soundOf(piece, role.id, kept).name : '(소리)'}’에 맡겼어요. ${why ? why + '.' : '…'}`;
}
const alike = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const hertz = value => Math.round(value) + 'Hz', second = value => (value / 1000).toFixed(2) + '초';
const DIAL = { [K.cut]: ['차단 주파수', hertz], [K.a]: ['어택', second], [K.r]: ['릴리스', second] };
export function describe(piece, kept) {
  const sound = role => {
    const one = soundOf(piece, role.id, kept);
    if (!one.chosen) return `${role.name}: 고르지 않음`;
    const set = Object.entries(piece.sounds[role.id].set).filter(([key, value]) => Math.abs(value - one.first[key]) > 1e-6).map(([key, value]) => `${DIAL[key][0]} ${DIAL[key][1](one.first[key])}→${DIAL[key][1](value)}`);
    return `${role.name}: ${one.mine ? '내가 만든 ' : ''}${one.name}${set.length ? ` (${set.join(', ')})` : ''}`;
  };
  const ready = PLANS.find(one => alike(one.plan, piece.plan));
  return {
    '2차시 음악 제목': piece.title.trim() || '-',
    '2차시 층마다 맡긴 소리': ROLES.map(sound).join(' · '),
    '2차시 가락': count(piece) ? piece.tune.map(value => value < 0 ? '·' : NAMES[value]).join(' ') + (alike(piece.tune, DEMO.tune) ? ' (보기 가락 그대로)' : '') : '짓지 않음(보기 가락으로 들음)',
    '2차시 연주 모양': Object.keys(FORMS).map(id => `${roleOf(id).name}: ${FORMS[id][piece.forms[id]].name}`).join(' · '),
    '2차시 짜임': piece.plan ? ROLES.map((role, i) => `${role.name} ${piece.plan[i].map(on => on ? '●' : '○').join('')}`).join(' · ') + (ready ? ` (‘${ready.name}’ 그대로)` : '') : `짜지 않음(‘${PLANS[0].name}’로 들음)`,
    '2차시 까닭 한 문장': pieceText(piece, kept) || '-',
    '2차시 끝까지 들어 봤나요': piece.heard ? '네' : '아니요'
  };
}
