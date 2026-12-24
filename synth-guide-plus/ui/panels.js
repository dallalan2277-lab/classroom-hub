// 자유 연주의 조작판. 손잡이 스물아홉 개가 모두 한 화면에 놓인다(예전 자유 연주의 여섯 줄 구조).
// 판의 순서와 도움말은 definitions, 놓는 자리는 layout()이 정한다.
import { defaults, denormalize, formatValue, normalize, clamp, parameters } from '../audio/parameters.js';
import { filterMagnitude, lfoValue, pulseDuty } from '../audio/synth-dsp.js';
import { HELP_LINKS, K, WORDS } from '../learn/curriculum.js';
import { hertz } from '../learn/stage/parts.js';

const $ = id => document.getElementById(id);
const words = new Map([...WORDS, ['사각파 위쪽 비율', '사각파가 한 번 떨릴 때 위에 있는 시간의 비율이에요.']]);
const amp = 'amplitude_envelope_';
const mod = 'modulation_envelope_';
const stages = [['attack', '어택'], ['decay', '디케이'], ['sustain', '서스테인'], ['release', '릴리스']];
const envelopeFields = (prefix, name) => stages.map(([stage, label]) => [prefix + stage, label, name + label]);

// [id, 이름, 영어, 도움말, 도움말에 붙는 낱말, 색 무리, 손잡이 [값, 판 안의 이름, 혼자 쓸 때의 이름]]
const definitions = [
  ['play', '연주하기', 'XY PAD', '패드를 누르고 있으면 한 음이 이어져요. 가로로 움직이면 차단 주파수가, 세로로 움직이면 공명이 바뀌고 음높이는 그대로예요. 빛기둥은 지금 소리에 들어 있는 떨림이에요. 오른쪽일수록 높은 떨림이고, 길수록 커요.', ['차단 주파수', '공명']],
  ['record', '녹음', 'RECORD', '빨간 버튼을 누르고 연주해요. 다시 누르거나 1분이 지나면 WAV 소리 파일이 만들어져요.'],
  ['sequence', '가락', 'MELODY', '가락은 미리 준비한 음과 리듬이에요. 틀어 놓고 손잡이를 옮겨 보세요.'],
  ['preset', '소리 고르기', 'SOUNDS', '소리를 하나 고르고 건반이나 가락으로 들어 보세요. 화살표 버튼을 누르면 고른 소리의 처음 값으로 돌아가요.', ['음색']],
  ['how'],
  ['keyboard', '건반', 'KEYBOARD', '컴퓨터 글쇠 A부터 누르거나 화면 건반을 눌러요. Z와 X로 음높이를 한 옥타브(12반음)씩 옮겨요.'],
  ['pulse', '사각파 발진기', 'PULSE OSCILLATOR', '위아래로 번갈아 움직이는 파형을 만들어요. 위쪽 비율을 바꾸면 음높이는 그대로인데 음색이 달라져요.', ['발진기', '파형', '사각파 위쪽 비율'], 'source', [
    [K.pulse, '크기', '사각파 크기'], [K.width, '위쪽 비율', '사각파 위쪽 비율'],
    ['oscillator_pulse_width_lfo_amount', 'LFO 폭', '사각파 비율 LFO 폭'], ['oscillator_pulse_width_envelope_amount', '엔벨로프 폭', '사각파 비율 엔벨로프 폭']]],
  ['saw', '톱니파 발진기', 'SAW OSCILLATOR', '천천히 올라갔다가 한 번에 떨어지는 파형을 만들어요. 미세 조율을 조금 옮겨 사각파와 섞으면 두 소리가 일렁이며 두꺼워져요.', ['발진기', '파형', '반음'], 'source', [
    [K.saw, '크기', '톱니파 크기'], [K.fine, '미세 조율', '톱니파 미세 조율'], [K.coarse, '반음 조율', '톱니파 반음 조율']]],
  ['pitch', '음높이', 'PITCH', '사각파와 톱니파의 높이를 함께 바꿔요. 이어지기는 한 음에서 다음 음으로 미끄러지는 시간이에요.', ['반음'], 'source', [
    [K.pitch, '이동', '음높이 이동'], [K.vib, 'LFO 폭', '음높이 LFO 폭'], [K.drop, '엔벨로프 폭', '음높이 엔벨로프 폭'], [K.glide, '이어지기', '음높이 이어지기']]],
  ['noise', '잡음', 'NOISE', '규칙 없이 떨려서 따라 부를 음높이가 없는 소리예요. 바람이나 드럼 같은 소리를 만들 때 섞어 보세요.', [], 'source', [[K.noise, '크기', '잡음 크기']]],
  ['amp-env', '음량 엔벨로프', 'AMPLITUDE ENVELOPE', '누르거나 손을 뗄 때 소리의 크기가 어떻게 변할지 정해요.', ['엔벨로프', ...stages.map(([, label]) => label)], 'level', envelopeFields(amp, '')],
  ['amp', '음량', 'VOLUME', '크기를 올리면 소리가 크게 들려요. LFO 폭을 올리면 커졌다 작아졌다 해요.', [], 'level', [[K.level, '크기', '음량 크기'], [K.trem, 'LFO 폭', '음량 LFO 폭']]],
  ['filter', '필터', 'LOW-PASS FILTER', '차단 주파수를 내리면 높은 떨림이 줄어서 소리가 어두워져요.', ['필터', '차단 주파수', '공명', 'Hz(헤르츠)'], 'filter', [
    [K.cut, '차단 주파수', '차단 주파수'], [K.wah, 'LFO 폭', '필터 LFO 폭'], [K.open, '엔벨로프 폭', '필터 엔벨로프 폭'], [K.res, '공명', '공명']]],
  ['lfo', 'LFO', 'LOW FREQUENCY OSCILLATOR', '빠르기는 1초에 흔드는 횟수예요. 흔들고 싶은 곳의 LFO 폭을 올려 보세요. 모양은 값이 어떻게 오르내리는지를 정해요. 1초에 20번보다 빠르면 흔들림이 아니라 거친 음색으로 들려요.', ['LFO', 'Hz(헤르츠)'], 'mod', [
    [K.rate, '빠르기', 'LFO 빠르기'], ['lfo_frequency_envelope_amount', '엔벨로프 폭', 'LFO 빠르기 엔벨로프 폭']]],
  ['mod-env', '변조 엔벨로프', 'MODULATION ENVELOPE', '음량이 아니라 음높이나 필터를 움직이는 엔벨로프예요. 움직이고 싶은 곳의 엔벨로프 폭을 올려 보세요.', ['변조 엔벨로프', '엔벨로프'], 'mod', envelopeFields(mod, '변조 엔벨로프 ')]
];
const names = new Map([...definitions.flatMap(([, , , , , , fields = []]) => fields.map(([id, , name]) => [id, name])), [K.shape, 'LFO 모양']]);
const helpStep = { ...HELP_LINKS, 'mod-env': HELP_LINKS['amp-env'] };
const graphs = new Map([['pulse', '사각파 파형'], ['saw', '톱니파 파형'], ['pitch', '음높이의 움직임'], ['noise', '잡음 파형'], ['amp-env', '음량 엔벨로프'],
  ['amp', '음량'], ['filter', '필터'], ['lfo', 'LFO 모양'], ['mod-env', '변조 엔벨로프']]);
const waves = [
  ['사인파', 'M1 9 Q5 0 9 9 T17 9'], ['내려가는 톱니파', 'M1 4 L8 14 V4 L16 14'],
  ['사각파', 'M1 13 V5 H8 V13 H16'], ['불규칙한 계단', 'M1 11 H5 V5 H10 V14 H13 V8 H17']
];
const svg = (body, box = '0 0 24 24') => '<svg viewBox="' + box + '" fill="none" aria-hidden="true" focusable="false">' + body + '</svg>';

const markup = {
  play: `<button id="xy" class="xy" type="button" aria-label="XY 패드">
    <span class="xy-surface" aria-hidden="true">
      <span class="xy-grid"></span><span class="xy-glow"></span><canvas id="xy-light"></canvas><span class="xy-frame"></span>
      <span id="xy-point"></span>
      <span class="axis axis-x" id="xy-x"></span><span class="axis axis-y" id="xy-y"></span>
    </span>
  </button><p id="xy-reconnect" class="note-line" hidden>처음 소리로 돌아가면 다시 연결돼요.</p>`,
  record: `<div class="panel-act"><output id="record-time" aria-label="녹음 시간"></output>
    <button id="record-toggle" class="round record-button" type="button" aria-pressed="false" aria-label="녹음 시작"><span aria-hidden="true"></span></button></div>
    <div id="record-result" class="record-result" hidden><button type="button" id="record-preview" aria-pressed="false">미리 듣기</button><a id="record-download" download>WAV 저장</a></div>`,
  sequence: '<div class="panel-act"><button id="sequence-toggle" class="round sequence-button" type="button" aria-pressed="false" aria-label="가락 재생" title="가락 재생">'
    + '<svg id="sequence-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14l12-7z" fill="currentColor"/></svg>'
    + svg('<circle class="ring-track" cx="12" cy="12" r="11"/><circle id="sequence-ring" cx="12" cy="12" r="11" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>')
    + '</button></div><select id="patterns" aria-label="가락 고르기" aria-describedby="pattern-tempo"></select><p id="pattern-tempo" class="note-line"></p>',
  preset: '<div class="panel-act"><button id="preset-reset" class="round" type="button" aria-label="처음 소리로">'
    + svg('<path d="M5 10a7 7 0 1 1 4 8 M5 5v6h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>')
    + '</button></div><select id="presets" aria-label="소리 고르기"></select>',
  keyboard: `<div class="panel-act"><output id="note" class="note" aria-label="지금 나는 음">—</output></div>
    <select id="keyboard-layout" aria-label="건반 배열"><option value="piano">피아노 배열</option><option value="iso">같은 간격 배열</option></select>
    <div class="key-tools"><div class="octave-line">
      <button id="octave-down" type="button" aria-label="옥타브 내리기" title="옥타브 내리기 (Z)">−</button><output id="octave" aria-label="옥타브 이동">0</output>
      <button id="octave-up" type="button" aria-label="옥타브 올리기" title="옥타브 올리기 (X)">+</button></div>
      <button id="keyboard-toggle" type="button" aria-expanded="false" aria-controls="screen-keys">건반 열기</button></div>`,
  how: `<fieldset id="sound-guess" class="sound-guess" hidden>
      <legend>소리를 먼저 들어 보세요. 어느 부분이 가장 크게 일했을까요?</legend>
      <button type="button" id="guess-listen">소리 듣기</button>
      <div class="guess-parts"><button type="button" data-part="발진기">발진기</button><button type="button" data-part="필터">필터</button><button type="button" data-part="엔벨로프">엔벨로프</button><button type="button" data-part="LFO">LFO</button></div>
      <button type="button" id="guess-skip">설명 바로 보기</button>
    </fieldset>
    <p id="guess-said" class="guess-said" role="status" hidden></p>
    <div id="sound-detail">
      <h2 id="sound-how-title" tabindex="-1">이 소리는 이렇게 만들었어요</h2>
      <p id="sound-part"></p>
      <p id="sound-how"></p>
      <p id="sound-try-text"></p>
      <div class="sound-acts"><button id="listen-once" type="button">한 번 듣기</button><button id="sound-try" type="button" aria-describedby="sound-try-text">해 보기</button></div>
      <div class="changes"><p id="sound-changes" hidden></p></div>
    </div>
    <label class="guess-switch"><input id="guess-switch" type="checkbox"><span>짐작하고 설명 보기</span></label>`
};

const markers = new Set([K.width, K.pitch, K.cut, K.level, K.rate]);
const decimal = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });
const signed = value => (value > 0 ? '+' : '') + decimal.format(value || 0);
// LFO 폭은 0에서 시작해 한쪽으로만 커진다. 소리 엔진에는 원래 값 그대로 보낸다.
const percentDepth = { min: 0, max: 1, curve: 1 };
const depthRanges = new Map([[K.vib, { min: 0, max: 48, curve: 2 }], [K.wah, percentDepth], [K.trem, percentDepth], ['oscillator_pulse_width_lfo_amount', percentDepth]]);
const arrowDirections = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1 };

export const controlName = id => names.get(id) ?? '';

export function readableValue(id, value) {
  const { min, max, unit } = parameters[id];
  if (id === K.shape) return waves[value][0];
  if (id === K.width) return Math.round(pulseDuty(value) * 100) + '%';
  if (id === K.vib) return '위아래 ' + decimal.format(Math.round(Math.abs(value) * 10) / 10) + '반음';
  if (depthRanges.has(id)) return Math.round(Math.abs(value) * 100) + '%';
  if (unit === 'ms') return value < 20 ? '바로' : (value / 1000).toFixed(2) + '초';
  if (unit === 'st') return signed(Math.round(value * 10) / 10) + '반음';
  if (unit === 'ct') return signed(Math.round(value)) + '센트';
  if (id === K.rate) return '1초에 ' + (value < 10 ? value.toFixed(1) : Math.round(value)) + '번';
  if (unit === 'Hz') return hertz(value);
  if (unit === '%' && max === 1) return (min < 0 ? signed(Math.round(value * 100)) : Math.round(value * 100)) + '%';
  return formatValue(id, value);
}
// 판 안의 좁은 자리에 적는 값
const shortValue = (id, value) => id === K.rate ? (value < 10 ? value.toFixed(1) : Math.round(value)) + ' Hz'
  : readableValue(id, value).replace('위아래 ', '');

function createSlider([id, label, name], change, allow, baseline, hear) {
  const element = document.createElement('div');
  element.className = 'slider' + (/_(lfo|envelope)_amount$/.test(id) ? ' depth' : '') + (id.includes('_lfo_') ? ' by-lfo' : '');
  element.dataset.param = id;
  // 이름과 값이 적힌 줄까지 모두 잡을 수 있다. 줄이 촘촘해도 손가락으로 잡기 쉽게 하기 위해서다.
  element.innerHTML = '<div class="slider-hit" tabindex="0" role="slider" aria-label="' + name + '" aria-valuemin="0" aria-valuemax="100">'
    + '<span class="slider-name">' + label + '</span><output aria-hidden="true" aria-live="off"></output><span class="rail"><span class="rail-fill"></span><span class="rail-was"></span>'
    + (markers.has(id) ? '<span class="mod-point"></span>' : '') + '<span class="thumb"></span></span></div>';
  const hit = element.firstChild, rail = element.querySelector('.rail'), output = element.querySelector('output');
  const { min, max, unit } = parameters[id], depth = depthRanges.get(id);
  if (words.has(label)) hit.title = label + ' · ' + words.get(label).replace(/\([A-Z]+\)$/, '');
  const zero = min < 0 && !depth && id !== K.width ? .5 : 0;                  // 값이 0인 자리. 레일은 여기서부터 채운다
  const positionFor = value => depth ? clamp((Math.abs(value) - depth.min) / (depth.max - depth.min)) ** (1 / depth.curve) : normalize(id, value);
  function commit(next) {
    const position = clamp(next);
    change(id, depth ? depth.min + (depth.max - depth.min) * position ** depth.curve : denormalize(id, position));
  }
  let value = defaults[id], x = positionFor(value), drag;
  const pressed = new Set();
  const step = min < 0 && !depth ? (unit === '%' ? .01 : 1) / (max - min) : .025;

  // 레일을 누르면 그 자리로 옮긴다. 손잡이를 바로 잡았거나 이름·값 글자를 눌렀으면 지금 값에서 이어 간다.
  function grab(clientX) {
    drag.live = true;
    drag.lastX = clientX;
    drag.position = drag.onText || Math.abs(clientX - drag.left - x * drag.width) <= 11 ? x : clamp((clientX - drag.left) / drag.width);
    if (drag.position !== x) commit(drag.position);
  }
  hit.addEventListener('pointerdown', event => {
    if (!allow() || event.button !== 0 || drag) return;
    hear.begin();
    hit.focus({ preventScroll: true });
    hit.setPointerCapture(event.pointerId);
    const rect = rail.getBoundingClientRect();
    drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY, left: rect.left, width: rect.width, onText: event.clientY < rect.top - 8 };
    // 손가락은 화면을 위아래로 밀 때도 여기에 닿는다. 옆으로 움직이거나 그대로 뗄 때만 값을 바꾼다.
    if (event.pointerType !== 'touch') grab(event.clientX);
  });
  hit.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    if (!allow()) { clearDrag(); return; }
    if (!drag.live) {
      const across = Math.abs(event.clientX - drag.startX), down = Math.abs(event.clientY - drag.startY);
      if (down > 10 && down > across) { clearDrag(); return; }         // 화면을 밀려던 손가락이다
      if (across < 6 || across < down) return;
      grab(drag.startX);
    }
    const distance = Math.abs(drag.startY - event.clientY);
    const position = clamp(drag.position + (event.clientX - drag.lastX) / drag.width / (1 + distance / 19));
    drag.lastX = event.clientX;
    element.classList.toggle('fine', distance > 16);
    if (drag.position === position) return;
    drag.position = position;
    commit(position);
  });
  function clearDrag() {
    const held = drag;
    drag = null;
    if (held && hit.hasPointerCapture(held.id)) hit.releasePointerCapture(held.id);
    element.classList.remove('fine');
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    hit.addEventListener(type, event => {
      if (drag?.id !== event.pointerId) return;
      if (type === 'pointerup' && !drag.live && allow()) grab(event.clientX);
      clearDrag();
      if (type === 'pointerup' && allow()) hear.end();
    });
  }
  hit.addEventListener('dblclick', () => { if (allow()) change(id, baseline(id)); });
  hit.addEventListener('keydown', event => {
    const direction = arrowDirections[event.key], edge = event.key === 'Home' || event.key === 'End';
    if (!allow() || (!direction && !edge)) return;
    event.preventDefault();
    pressed.add(event.key);
    hear.begin();
    if (edge) commit(event.key === 'Home' ? 0 : 1);
    else if (id === K.rate) {
      const next = clamp(value + direction * Math.max(.1, value * .05), min, max);
      if (next !== value) change(id, next);
    } else {
      const next = clamp(x + direction * step);
      if (next !== x) commit(next);
    }
  });
  hit.addEventListener('keyup', event => {
    if (pressed.delete(event.key) && !pressed.size && allow()) hear.end(400);
  });
  hit.addEventListener('blur', () => pressed.clear());

  return {
    element, hit,
    cancelGesture() { clearDrag(); pressed.clear(); },
    modulate(position) { element.style.setProperty('--now', clamp(position) * 100 + '%'); },
    update(next = value) {
      value = next;
      x = positionFor(value);
      const readable = readableValue(id, value), first = baseline(id);
      element.style.setProperty('--position', x * 100 + '%');
      element.style.setProperty('--from', Math.min(zero, x) * 100 + '%');
      element.style.setProperty('--span', Math.abs(x - zero) * 100 + '%');
      element.style.setProperty('--was', positionFor(first) * 100 + '%');
      element.classList.toggle('moved', Math.abs(value - first) > 1e-9);
      output.textContent = shortValue(id, value);
      hit.setAttribute('aria-valuenow', String(+(x * 100).toFixed(3)));
      hit.setAttribute('aria-valuetext', readable);
    }
  };
}

function createWaves(change, allow, hear) {
  const element = document.createElement('div');
  element.className = 'wave-choices';
  element.setAttribute('role', 'group');
  element.setAttribute('aria-label', 'LFO 모양');
  const buttons = waves.map(([title, d], shape) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.title = title;
    button.setAttribute('aria-label', title);
    button.innerHTML = svg('<path d="' + d + '" stroke="currentColor" stroke-width="1.6"/>', '0 0 18 18');
    button.addEventListener('click', () => {
      if (!allow()) return;
      hear.begin();
      change(K.shape, shape);
      hear.end();
    });
    element.append(button);
    return button;
  });
  return {
    element, get hit() { return buttons.find(button => button.getAttribute('aria-pressed') === 'true') ?? buttons[0]; },
    cancelGesture() {}, modulate() {},
    update(value) { if (value !== undefined) buttons.forEach((button, shape) => button.setAttribute('aria-pressed', String(shape === value))); }
  };
}

// LFO와 변조 엔벨로프는 폭을 올린 곳이 있을 때만 소리에 닿는다. 닿지 않는 동안에는 그래프를 어둡게 둔다.
const reach = [['lfo', Object.keys(parameters).filter(id => id.endsWith('_lfo_amount'))], ['mod-env', Object.keys(parameters).filter(id => id.endsWith('_envelope_amount'))]];

// letGo: 판을 다시 놓기 전에 누르고 있던 것을 모두 놓는다(요소를 떼어 내면 손을 뗀 신호가 오지 않는다).
export function makeBoard(board, change, allow, baseline, hear, letGo) {
  const cards = new Map(), sliders = new Map(), drawings = new Map();
  for (const [id, label, english, help, terms = [], group = 'control', fields = []] of definitions) {
    const card = document.createElement('section');
    card.className = 'panel ' + group;
    card.id = 'panel-' + id;
    card.setAttribute('aria-labelledby', id === 'how' ? 'sound-how-title' : id + '-title');
    if (label) {
      const heading = document.createElement('div');
      heading.className = 'panel-heading';
      heading.innerHTML = '<h2 id="' + id + '-title">' + label + '</h2><button type="button" class="help-button" title="' + label + ' 도움말" aria-label="' + label
        + ' 도움말" aria-haspopup="dialog" aria-controls="help" aria-expanded="false">?</button>';
      const button = heading.lastChild;
      button.addEventListener('click', () => { if (allow()) openHelp(button, label, english, help, terms, helpStep[id]); });
      card.append(heading);
    }
    if (graphs.has(id)) {
      card.insertAdjacentHTML('beforeend', '<svg class="graph" viewBox="0 0 160 84" preserveAspectRatio="none" role="img" aria-label="' + graphs.get(id)
        + ' 그래프"><path class="graph-grid" d="M0 21H160M0 42H160M0 63H160M40 0V84M80 0V84M120 0V84"/>'
        + '<path class="halo"/><path class="signal"/><path class="trace" hidden/></svg>');
      drawings.set(id, card.lastElementChild);
    }
    if (markup[id]) {
      card.insertAdjacentHTML('beforeend', markup[id]);
      const act = card.querySelector(':scope > .panel-act');
      if (act) card.firstChild.append(act);
    }
    if (id === 'lfo') {
      const choices = createWaves(change, allow, hear);
      sliders.set(K.shape, choices);
      card.append(choices.element);
    }
    for (const field of fields) {
      const slider = createSlider(field, change, allow, baseline, hear);
      sliders.set(field[0], slider);
      card.append(slider.element);
    }
    cards.set(id, card);
  }

  const keys = document.createElement('div');
  keys.id = 'screen-keys';
  keys.setAttribute('role', 'group');
  keys.setAttribute('aria-label', '화면 건반');
  keys.hidden = true;
  const wide = matchMedia('(min-width: 1000px)'), middle = matchMedia('(min-width: 640px)');
  function layout() {
    const groups = wide.matches ? [
      ['play', 'record', 'sequence', 'preset', 'keyboard'], ['pulse', 'pitch'], ['saw', 'noise'], ['amp-env', 'amp'], ['filter', 'how'], ['lfo', 'mod-env']
    ] : middle.matches ? [
      ['play', 'record', 'sequence', 'preset', 'keyboard', 'pitch', 'noise'], ['pulse', 'saw', 'amp-env', 'amp'], ['filter', 'lfo', 'mod-env', 'how']
    ] : [[...cards.keys()]];
    const focused = document.activeElement, restore = board.contains(focused);
    board.replaceChildren(...groups.map(group => {
      const rack = document.createElement('div');
      rack.className = 'rack';
      rack.append(...group.map(id => cards.get(id)));
      return rack;
    }), keys);
    if (groups.length === 1) cards.get('keyboard').after(keys);      // 휴대폰에서는 건반 판 바로 아래에
    if (restore) focused.focus({ preventScroll: true });
  }
  for (const query of [wide, middle]) query.addEventListener('change', () => { letGo(); layout(); });
  layout();

  let highlighted;
  return {
    drawings, sliders,
    // 모든 손잡이 값이 바뀔 때마다 부른다.
    link(values) {
      for (const [id, depths] of reach) cards.get(id).classList.toggle('unlinked', depths.every(depth => Math.abs(values[depth]) < .004));
    },
    cancelGestures() { for (const slider of sliders.values()) slider.cancelGesture(); },
    // 손잡이 하나를 밝게 비추고 초점을 옮긴다.
    highlight(id, behavior) {
      const slider = sliders.get(id);
      if (!slider) return;
      highlighted?.classList.remove('spotlight');
      highlighted = slider.element;
      highlighted.classList.add('spotlight');
      slider.hit.focus({ preventScroll: true });
      highlighted.scrollIntoView({ block: 'nearest', behavior });
    }
  };
}

const dialog = $('help');
let opener, scrollAtOpen;
function openHelp(button, title, english, description, terms = [], step) {
  if (dialog.open && opener === button) { closeHelp(); return; }
  opener?.setAttribute('aria-expanded', 'false');
  opener = button;
  opener.setAttribute('aria-expanded', 'true');
  $('help-title').textContent = title;
  $('help-english').textContent = english;
  const helpBody = $('help-description');
  const paragraph = document.createElement('p');
  paragraph.textContent = description;
  helpBody.replaceChildren(paragraph);
  if (terms.length) {
    const list = document.createElement('dl');
    for (const word of terms) {
      const explanation = words.get(word);
      if (!explanation) continue;
      const term = document.createElement('dt'), definition = document.createElement('dd');
      term.textContent = word;
      definition.textContent = explanation;
      list.append(term, definition);
    }
    if (list.childElementCount) helpBody.append(list);
  }
  const future = dialog.querySelector('.future');
  future.hidden = !step;
  if (step) {
    const link = document.createElement('a');
    link.href = '#/ko/learn/' + step;
    link.textContent = '소리 실험실에서 해 보기';
    future.replaceChildren(link);
  }
  if (!dialog.open) dialog.show();
  const box = button.getBoundingClientRect();
  const bottom = innerHeight - dialog.offsetHeight - 12;
  const anchor = box.bottom + 6 <= bottom ? box.bottom + 6 : box.top - dialog.offsetHeight - 6;
  dialog.style.left = clamp(box.left - 12, 12, innerWidth - dialog.offsetWidth - 12) + 'px';
  dialog.style.top = clamp(anchor, 12, Math.max(12, bottom)) + 'px';
  $('help-close').focus({ preventScroll: true });
  scrollAtOpen = [window.scrollX, window.scrollY];
}
export function closeHelp(restore = true) {
  if (!dialog.open) return;
  dialog.close();
  opener?.setAttribute('aria-expanded', 'false');
  if (restore) opener?.focus({ preventScroll: true });
  opener = null;
}
$('help-close').addEventListener('click', () => closeHelp());
const interactive = 'button,a[href],input,select,textarea,label,summary,[tabindex],[contenteditable]';
document.addEventListener('click', event => {
  if (dialog.open && !dialog.contains(event.target) && !event.target.closest('.help-button')) {
    closeHelp(!event.target.closest(interactive));
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && dialog.open) {
    event.preventDefault();
    closeHelp();
  }
});
window.addEventListener('scroll', () => {
  if (dialog.open && (scrollAtOpen[0] !== window.scrollX || scrollAtOpen[1] !== window.scrollY)) closeHelp();
}, { passive: true });
window.addEventListener('resize', () => closeHelp(), { passive: true });
function path(points) {
  return points.map(([x,y], i) => (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2)).join(' ');
}
function trace(draw, x, y) {
  const mark = draw.querySelector('.trace');
  mark.removeAttribute('hidden');
  mark.setAttribute('d', 'M' + x + ' ' + y + 'h0');
}

function envelope(draw, values, prefix, progress) {
  const duration = ['attack','decay','release'].map(stage => 8 + 1.8 * Math.sqrt(values[prefix + stage]));
  const scale = Math.min(1, 130 / duration.reduce((a,b) => a+b));
  const [a,d,r] = duration.map(time => time * scale);
  const sustain = values[prefix + 'sustain'];
  const y = level => 77 - 69 * level;
  const stageX = { attack:5, decay:5+a, sustain:5+a+d, release:27+a+d };
  const end = stageX.release + r;
  const points = [[5,77]];
  const segment = (from, length, start, target, exponent) => {
    for (let i = 1; i <= 12; i++) {
      const t = i/12;
      const level = start + (target - start) * Math.expm1(-t * exponent) / Math.expm1(-exponent);
      points.push([from + length*t, y(level)]);
    }
  };
  segment(stageX.attack, a, 0, 1, 2.4);
  segment(stageX.decay, d, 1, sustain, 4);
  points.push([stageX.release, y(sustain)]);
  segment(stageX.release, r, sustain, 0, 3.1);
  signal(draw, path(points) + ' L' + end + ' 77 H5 Z');
  if (progress && progress.stage !== 'idle') {
    const length = { attack:a, decay:d, sustain:9, release:r }[progress.stage];
    trace(draw, stageX[progress.stage] + length * progress.progress, y(progress.level));
  } else draw.querySelector('.trace').setAttribute('hidden','');
}

// Filter graph scale: 0 dB sits on the upper grid line. Cuts fall linearly to
// −48 dB at the floor; boosts rise on a compressed scale up to +24 dB at the
// top, so a resonant peak and the ladder's passband drop both stay readable.
const filterY = db => db >= 0 ? 21 - 15 * clamp(Math.log1p(db / 3) / Math.log1p(8)) : 21 + 56 * clamp(-db / 48);

// 음높이의 움직임: 최근 2초쯤의 음높이를 이어 그린다. 작은 흔들림도 보이게 가운데 가까이를 크게 벌렸다.
const pitchTrail = Array(100).fill(0);
const pitchY = semitones => 42 - Math.sign(semitones) * 36 * Math.log1p(Math.abs(semitones) / .5) / Math.log1p(96);
let lastSeen = null;
// 잡음은 규칙이 없으니 미리 만든 들쭉날쭉한 선 네 개를 번갈아 보여 준다.
const jagged = Array.from({ length: 4 }, () => Array.from({ length: 77 }, () => Math.random() * 2 - 1));

const set = (node, name, value) => { if (node.getAttribute(name) !== value) node.setAttribute(name, value); };
function signal(draw, d) {
  set(draw.querySelector('.signal'), 'd', d);
  set(draw.querySelector('.halo'), 'd', d);
}

// `idle` stands in for the LFO telemetry before any audio runs (a preview). `calm` = 움직임을 줄인 화면
export function drawGraphs(drawings, p, live, idle = null, calm = false) {
  const duty = pulseDuty(live ? live.pulse_width * 2 - 1 : p.oscillator_pulse_width);
  const height = p.oscillator_pulse_amplitude * 27;
  const hi = 42 - height, lo = 42 + height, rise = 27 * p.oscillator_saw_amplitude;
  signal(drawings.get('pulse'), 'M4 '+hi+' H'+(4+76*duty)+' V'+lo+' H80 V'+hi+' H'+(80+76*duty)+' V'+lo+' H156');
  // Rising ramp, the same direction as the oscillator: −1 → +1, then a drop.
  signal(drawings.get('saw'), 'M4 '+(42+rise)+' L80 '+(42-rise)+' V'+(42+rise)+' L156 '+(42-rise));
  signal(drawings.get('amp'), 'M5 77 L155 '+(77-68*(live?.amplitude ?? p.amplitude)).toFixed(1)+' V77 Z');
  envelope(drawings.get('amp-env'), p, amp, live?.amp);
  envelope(drawings.get('mod-env'), p, mod, live?.mod);

  const sample = live ? (live.lfo_shape === p.lfo_shape ? live : null) : idle;
  if (calm) pitchTrail.fill(p.oscillator_pitch_offset);
  else if (live !== lastSeen || !live) {
    lastSeen = live;
    pitchTrail.push(live ? live.pitch_offset * 96 - 48 : p.oscillator_pitch_offset + p.oscillator_pitch_offset_lfo_amount * (idle?.lfo_value ?? 0));
    pitchTrail.shift();
  }
  signal(drawings.get('pitch'), path(pitchTrail.map((semitones, i) => [4 + i * 152 / 99, pitchY(semitones)])));
  const loud = p.oscillator_noise_amplitude * 33;
  const turn = !calm && live?.amp?.level > .02 && loud ? Math.floor(performance.now() / 90) % 4 : 0;
  signal(drawings.get('noise'), path(jagged[turn].map((value, i) => [4 + i * 2, 42 - loud * value])));

  const cutoff = live ? denormalize('filter_frequency', live.filter_frequency) : p.filter_frequency;
  const resonance = live?.filter_resonance ?? p.filter_resonance;
  const filterGraph = drawings.get('filter');
  const response = [cutoff, resonance, live?.sample_rate].join('/');
  if (filterGraph.dataset.response !== response) {
    filterGraph.dataset.response = response;
    // One point per graph unit, so a narrow resonant peak is not skipped.
    const filter = Array.from({length:153}, (_,i) => {
      const hz = denormalize('filter_frequency',i/152);
      return [4 + i, filterY(20 * Math.log10(filterMagnitude(hz,cutoff,resonance,live?.sample_rate)))];
    });
    signal(filterGraph, path(filter)+' V77 H4 Z');
  }
  const lfo = drawings.get('lfo');
  const shape = p.lfo_shape;
  const heldY = 42 - 27*(sample?.lfo_value ?? -.4);
  const nextY = 42 - 27*(sample?.lfo_next ?? .65);
  signal(lfo, shape === 1 ? 'M4 15 L80 69 V15 L156 69' : shape === 2 ? 'M4 15 H42 V69 H80 V15 H118 V69 H156'
    : shape === 3 ? `M4 ${heldY} H80 V${nextY} H156` : sine);
  if (sample) trace(lfo, 4 + 76*sample.lfo_phase, 42 - 27*sample.lfo_value);
  else lfo.querySelector('.trace').setAttribute('hidden','');
}
const sine = path(Array.from({length:101}, (_,i) => [4+i*1.52,42-27*lfoValue(0,i/50,0)]));
