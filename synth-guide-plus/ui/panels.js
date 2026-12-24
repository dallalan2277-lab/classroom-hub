import { defaults, denormalize, formatValue, normalize, clamp, parameters } from '../audio/parameters.js';
import { filterMagnitude, lfoValue, pulseDuty } from '../audio/synth-dsp.js';
import { HELP_LINKS, K, WORDS } from '../learn/curriculum.js';
import { hertz } from '../learn/stage/parts.js';

const $ = id => document.getElementById(id);
const words = new Map([...WORDS, ['사각파 위쪽 비율', '사각파가 한 번 떨릴 때 위에 있는 시간의 비율이에요.']]);
const meaning = word => words.get(word)?.replace(/\([A-Z]+\)$/, '');
const envLabels = [['어택', 'ATTACK'], ['디케이', 'DECAY'], ['서스테인', 'SUSTAIN'], ['릴리스', 'RELEASE']];
const envelopeFields = prefix => ['attack', 'decay', 'sustain', 'release'].map((stage, i) => [prefix + stage, ...envLabels[i]]);
const amp = 'amplitude_envelope_';
const mod = 'modulation_envelope_';
const pitchLfo = [K.vib, '음높이 LFO 폭', 'LFO DEPTH'];
const filterLfo = [K.wah, '필터 LFO 폭', 'LFO DEPTH'];
const levelLfo = [K.trem, '음량 LFO 폭', 'LFO DEPTH'];

const basicFields = {
  'oscillator-controls': [
    [K.pulse, '사각파 크기', 'PULSE LEVEL'], [K.saw, '톱니파 크기', 'SAW LEVEL'],
    [K.noise, '잡음 크기', 'NOISE LEVEL'], [K.pitch, '음높이 이동', 'PITCH']
  ],
  'filter-controls': [[K.cut, '차단 주파수', 'CUTOFF'], [K.res, '공명', 'RESONANCE']],
  'amp-controls': [[K.level, '크기', 'LEVEL']],
  'amp-env-controls': envelopeFields(amp),
  'lfo-controls': [[K.rate, '빠르기', 'RATE'], [K.shape, '모양', 'SHAPE']],
  'lfo-destinations': [pitchLfo, filterLfo, levelLfo]
};
const extraFields = {
  'oscillator-controls': [
    [K.width, '사각파 위쪽 비율', 'PULSE WIDTH'],
    ['oscillator_pulse_width_lfo_amount', '사각파 비율 LFO 폭', 'LFO DEPTH'],
    ['oscillator_pulse_width_envelope_amount', '사각파 비율 엔벨로프 폭', 'ENVELOPE AMOUNT'],
    [K.fine, '톱니파 미세 조율', 'FINE TUNE'], [K.coarse, '톱니파 반음 조율', 'COARSE TUNE'],
    pitchLfo, [K.drop, '음높이 엔벨로프 폭', 'ENVELOPE AMOUNT'], [K.glide, '음높이 이어지기', 'GLIDE TIME']
  ],
  'filter-controls': [filterLfo, [K.open, '필터 엔벨로프 폭', 'ENVELOPE AMOUNT']],
  'amp-controls': [levelLfo],
  'lfo-controls': [['lfo_frequency_envelope_amount', 'LFO 빠르기 엔벨로프 폭', 'ENVELOPE AMOUNT']],
  'mod-env-controls': envelopeFields(mod),
  'response-controls': [['global_slew_time', '손잡이 반응 시간', 'SMOOTHING TIME']]
};
const basicIds = new Set(Object.values(basicFields).flat().map(([id]) => id));
const advancedIds = Object.keys(parameters).filter(id => !basicIds.has(id));
const markers = new Set([K.width, K.pitch, K.cut, K.level, K.rate]);
const waveNames = ['사인파', '내려가는 톱니파', '사각파', '불규칙한 계단'];
const decimal = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });
const signed = value => (value > 0 ? '+' : '') + decimal.format(value || 0);
// Display ranges for free play. The audio engine still receives its original values.
const percentDepth = { min: 0, max: 1, curve: 1 };
const depthRanges = new Map([
  [K.vib, { min: 0, max: 24, curve: 1.4 }], [K.wah, percentDepth], [K.trem, percentDepth]
]);
const basicRate = { ...parameters[K.rate], max: 20 };
const arrowDirections = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1 };

export function controlName(id) {
  return [...Object.values(basicFields), ...Object.values(extraFields)].flat().find(([key]) => key === id)?.[1] ?? '';
}

export function readableValue(id, value) {
  const { min, max, unit } = parameters[id];
  if (id === K.shape) return waveNames[value];
  if (id === K.width) return Math.round(pulseDuty(value) * 100) + '%';
  if (id === K.vib) return '위아래 ' + decimal.format(Math.round(Math.abs(value) * 10) / 10) + '반음';
  if (depthRanges.has(id)) return Math.round(Math.abs(value) * 100) + '%';
  if (unit === 'ms') {
    return value < 20 ? '바로' : (value / 1000).toFixed(2) + '초';
  }
  if (unit === 'st') return signed(Math.round(value * 10) / 10) + '반음';
  if (unit === 'ct') return signed(Math.round(value)) + '센트';
  if (id === K.rate) return '1초에 ' + (value < 10 ? value.toFixed(1) : Math.round(value)) + '번';
  if (unit === 'Hz') return hertz(value);
  if (unit === '%' && max === 1) {
    return (min < 0 ? signed(Math.round(value * 100)) : Math.round(value * 100)) + '%';
  }
  return formatValue(id, value);
}

function createSlider([id, label, english], change, allow, baseline, isAll, hear) {
  const element = document.createElement('div');
  element.className = 'slider';
  element.dataset.param = id;
  element.innerHTML = '<div class="slider-caption"><span>' + label + ' <small lang="en">' + english + '</small></span><output></output></div>'
    + '<div class="slider-hit" tabindex="0" role="slider" aria-label="' + label
    + '" aria-valuemin="0" aria-valuemax="100"><div class="rail"><span class="rail-fill"></span><span class="thumb"></span>'
    + (markers.has(id) ? '<span class="mod-point" aria-hidden="true"></span>' : '') + '</div></div>';

  const hit = element.querySelector('.slider-hit');
  const rail = element.querySelector('.rail');
  const thumb = element.querySelector('.thumb');
  const output = element.querySelector('output');
  const { min, max, curve, unit } = parameters[id];
  const title = meaning(label);
  if (title) hit.title = label + ' · ' + title;
  const depth = depthRanges.get(id);
  const range = () => depth ?? (id === K.rate && !isAll() ? basicRate : null);
  function positionFor(value) {
    const display = range();
    if (!display) return normalize(id, value);
    const shown = depth ? Math.abs(value) : value;
    return clamp((shown - display.min) / (display.max - display.min)) ** (1 / display.curve);
  }
  function commit(next) {
    const display = range(), position = clamp(next);
    change(id, display ? display.min + (display.max - display.min) * position ** display.curve
      : denormalize(id, position));
  }
  let value = defaults[id], x = positionFor(value), drag;
  const pressed = new Set();
  const step = curve === 'steps' ? 1 / (max - min)
    : min < 0 && !depth ? (unit === '%' ? .01 : 1) / (max - min) : .025;
  hit.addEventListener('pointerdown', event => {
    if (!allow() || event.button !== 0 || drag) return;
    hear.begin();
    hit.focus({ preventScroll: true });
    hit.setPointerCapture(event.pointerId);
    const rect = rail.getBoundingClientRect();
    const position = thumb.contains(event.target) ? x : clamp((event.clientX - rect.left) / rect.width);
    drag = { id: event.pointerId, lastX: event.clientX, startY: event.clientY, width: rect.width, position };
    if (position !== x) commit(position);
  });
  hit.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    if (!allow()) { clearDrag(); return; }
    const distance = Math.abs(drag.startY - event.clientY);
    const sensitivity = 1 + distance / 19;
    const position = clamp(drag.position + (event.clientX - drag.lastX) / drag.width / sensitivity);
    drag.lastX = event.clientX;
    element.classList.toggle('fine', distance > 16);
    if (drag.position === position) return;
    drag.position = position;
    commit(position);
  });
  function clearDrag() {
    if (drag && hit.hasPointerCapture(drag.id)) hit.releasePointerCapture(drag.id);
    drag = null;
    element.classList.remove('fine');
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    hit.addEventListener(type, event => {
      if (drag?.id !== event.pointerId) return;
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
      const high = range()?.max ?? max, shown = clamp(value, min, high);
      const next = clamp(shown + direction * Math.max(.1, shown * .05), min, high);
      if (next !== shown) change(id, next);
    } else {
      const next = clamp(x + direction * step);
      if (next !== x) commit(next);
    }
  });
  hit.addEventListener('keyup', event => {
    if (pressed.delete(event.key) && !pressed.size && allow()) hear.end(400);
  });
  hit.addEventListener('blur', () => pressed.clear());
  if (curve === 'steps') hit.setAttribute('aria-valuemax', String(max));

  return {
    element, hit,
    cancelGesture() { clearDrag(); pressed.clear(); },
    modulate(position) {
      const shown = id === K.rate ? positionFor(denormalize(id, position)) : clamp(position);
      element.style.setProperty('--mod', shown * 100 + '%');
    },
    update(next = value) {
      value = next;
      x = positionFor(value);
      const readable = readableValue(id, value);
      element.style.setProperty('--position', (x * 100) + '%');
      output.textContent = readable;
      hit.setAttribute('aria-valuenow', String(curve === 'steps' ? value : +(x * 100).toFixed(3)));
      hit.setAttribute('aria-valuetext', readable);
    }
  };
}

const graphBoxes = [
  ['pulse', '.oscillator-graphs', '사각파 파형'], ['saw', '.oscillator-graphs', '톱니파 파형'],
  ['filter', '#filter-controls', '필터'], ['amp-env', '#amp-env-controls', '음량 엔벨로프'],
  ['lfo', '#lfo-controls', 'LFO 모양'], ['mod-env', '#mod-env-controls', '변조 엔벨로프']
];
const helpTopics = [
  ['play-title', '패드를 누르고 있으면 한 음이 이어져요. 가로로 움직이면 차단 주파수가, 세로로 움직이면 공명이 바뀌고 음높이는 그대로예요.', ['차단 주파수', '공명']],
  ['sequence-title', '가락은 미리 준비한 음과 리듬이에요. 틀어 놓고 손잡이를 옮겨 보세요.'],
  ['preset-title', '소리를 하나 고르고 건반이나 가락으로 들어 보세요. ‘처음 소리로’를 누르면 고른 소리의 처음 값으로 돌아가요.', ['음색']],
  ['record-title', '녹음 시작을 누르고 연주해요. 녹음을 끝내거나 1분이 지나면 WAV 소리 파일이 만들어져요.'],
  ['keyboard-title', '컴퓨터 글쇠 A부터 누르거나 화면 건반을 눌러요. Z와 X로 음높이를 한 옥타브(12반음)씩 옮겨요.'],
  ['oscillator-title', '사각파와 톱니파, 따라 부를 음높이가 없는 잡음의 크기를 바꿔 섞어요. 음높이 이어지기는 한 음에서 다음 음으로 미끄러지는 시간이에요.', ['발진기', '파형', '음색', '반음', '사각파 위쪽 비율'], HELP_LINKS.pulse],
  ['filter-title', '차단 주파수를 내리면 높은 떨림이 줄어서 소리가 어두워져요.', ['필터', '차단 주파수', '공명', 'Hz(헤르츠)'], HELP_LINKS.filter],
  ['amp-title', '음량의 크기를 올리면 소리가 크게 들려요.', [], HELP_LINKS.amp],
  ['amp-env-title', '누르거나 손을 뗄 때 소리의 크기가 어떻게 변할지 정해요.', ['엔벨로프', ...envLabels.map(([label]) => label)], HELP_LINKS['amp-env']],
  ['lfo-title', '빠르기는 1초에 흔드는 횟수예요. 흔들고 싶은 곳의 LFO 폭을 올려 보세요. 모양은 값이 어떻게 오르내리는지를 정해요. 사인파는 부드럽게 오르내려요.', ['LFO', '반음', 'Hz(헤르츠)'], HELP_LINKS.lfo],
  ['mod-env-title', '음량이 아니라 음높이나 필터를 움직이는 엔벨로프예요. 움직이고 싶은 곳의 엔벨로프 폭을 올려 보세요.', ['변조 엔벨로프', '엔벨로프'], HELP_LINKS['amp-env']]
];

export function makeBoard(board, change, allow, baseline, hear) {
  const sliders = new Map(), drawings = new Map();
  let all = false;
  for (const [key, selector, label] of graphBoxes) {
    const container = board.querySelector(selector);
    container.insertAdjacentHTML('beforeend', '<svg class="graph" viewBox="0 0 160 84" preserveAspectRatio="none" role="img" aria-label="' + label
      + ' 그래프"><path class="graph-grid" d="M0 21H160M0 42H160M0 63H160M40 0V84M80 0V84M120 0V84"/>'
      + '<path class="signal"/><path class="trace" hidden/></svg>');
    drawings.set(key, container.lastElementChild);
  }
  for (const [selector, term] of [['oscillator', '발진기'], ['filter', '필터'], ['amp-env', '엔벨로프'], ['lfo', 'LFO']]) {
    $(selector + '-meaning').textContent = meaning(term) + '이에요.';
  }
  for (const [groups, extra] of [[basicFields, false], [extraFields, true]]) {
    for (const [target, fields] of Object.entries(groups)) {
      for (const field of fields) {
        const id = field[0], slider = createSlider(field, change, allow, baseline, () => all, hear);
        if (extra) {
          slider.element.setAttribute('data-extra', '');
          slider.element.hidden = true;
        }
        $(target).append(slider.element);
        if (!sliders.has(id)) sliders.set(id, []);
        sliders.get(id).push(slider);
      }
    }
  }
  for (const [id, description, terms, step] of helpTopics) {
    const heading = $(id);
    const label = heading.firstChild.textContent.trim(), english = heading.querySelector('small').textContent;
    const button = document.createElement('button');
    button.className = 'help-button';
    button.type = 'button';
    button.textContent = '?';
    button.title = label + ' 도움말';
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'help');
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => { if (allow()) openHelp(button, label, english, description, terms, step); });
    heading.after(button);
  }
  const extras = board.querySelectorAll('[data-extra]');
  let highlighted;
  return {
    drawings, sliders,
    showAll(show) {
      all = show;
      extras.forEach(element => { element.hidden = !all; });
      for (const slider of sliders.get(K.rate)) {
        slider.update();
        if (all) slider.hit.setAttribute('aria-describedby', 'lfo-fast-note');
        else slider.hit.removeAttribute('aria-describedby');
      }
    },
    cancelGestures() {
      for (const group of sliders.values()) for (const slider of group) slider.cancelGesture();
    },
    usesExtra(values) { return advancedIds.some(id => Math.abs(values[id] - defaults[id]) > 1e-6); },
    highlight(id, behavior) {
      const match = sliders.get(id)?.find(({ element }) => !element.closest('[hidden]'));
      if (!match) return;
      highlighted?.classList.remove('spotlight');
      highlighted = match.element;
      highlighted.classList.add('spotlight');
      match.hit.focus({ preventScroll: true });
      highlighted.scrollIntoView({ block: 'center', behavior });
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
  const guideBottom = $('play-guide').getBoundingClientRect().bottom;
  const top = Math.max(12, Math.ceil(guideBottom) + 8);
  dialog.style.maxHeight = (innerHeight - top - 12) + 'px';
  dialog.style.top = top + 'px';
  if (!dialog.open) dialog.show();
  const box = button.getBoundingClientRect();
  const bottom = innerHeight - dialog.offsetHeight - 12;
  const anchor = box.bottom + 8 <= bottom ? box.bottom + 8 : box.top - dialog.offsetHeight - 8;
  dialog.style.left = clamp(box.left - 12, 12, innerWidth - dialog.offsetWidth - 12) + 'px';
  dialog.style.top = clamp(anchor, top, bottom) + 'px';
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
  draw.querySelector('.signal').setAttribute('d', path(points) + ' L' + end + ' 77 H5 Z');
  if (progress && progress.stage !== 'idle') {
    const length = { attack:a, decay:d, sustain:9, release:r }[progress.stage];
    trace(draw, stageX[progress.stage] + length * progress.progress, y(progress.level));
  } else draw.querySelector('.trace').setAttribute('hidden','');
}

// Filter graph scale: 0 dB sits on the upper grid line. Cuts fall linearly to
// −48 dB at the floor; boosts rise on a compressed scale up to +24 dB at the
// top, so a resonant peak and the ladder's passband drop both stay readable.
const filterY = db => db >= 0 ? 21 - 15 * clamp(Math.log1p(db / 3) / Math.log1p(8)) : 21 + 56 * clamp(-db / 48);

// `idle` stands in for the LFO telemetry before any audio runs (a preview).
export function drawGraphs(drawings, p, live, idle = null) {
  const width = live ? live.pulse_width * 2 - 1 : p.oscillator_pulse_width;
  const duty = pulseDuty(width);
  const height = p.oscillator_pulse_amplitude * 27;
  const hi = 42 - height, lo = 42 + height;
  const variants = {
    pulse:'M4 '+hi+' H'+(4+76*duty)+' V'+lo+' H80 V'+hi+' H'+(80+76*duty)+' V'+lo+' H156',
    // Rising ramp, the same direction as the oscillator: −1 → +1, then a drop.
    saw:'M4 '+(42+27*p.oscillator_saw_amplitude)+' L80 '+(42-27*p.oscillator_saw_amplitude)
      +' V'+(42+27*p.oscillator_saw_amplitude)+' L156 '+(42-27*p.oscillator_saw_amplitude)
  };
  for (const [key, d] of Object.entries(variants)) drawings.get(key).querySelector('.signal').setAttribute('d',d);
  envelope(drawings.get('amp-env'), p, amp, live?.amp);
  const modGraph = drawings.get('mod-env');
  if (!modGraph.closest('[hidden]')) envelope(modGraph, p, mod, live?.mod);
  const cutoff = live ? denormalize('filter_frequency', live.filter_frequency) : p.filter_frequency;
  const resonance = live?.filter_resonance ?? p.filter_resonance;
  const filterGraph = drawings.get('filter');
  const response = [cutoff, resonance, live?.sample_rate].join('/');
  if (filterGraph.dataset.response !== response) {
    filterGraph.dataset.response = response;
    // One point per graph unit, so a narrow resonant peak is not skipped.
    const filter = Array.from({length:153}, (_,i) => {
      const hz = denormalize('filter_frequency',i/152);
      const db = 20 * Math.log10(filterMagnitude(hz,cutoff,resonance,live?.sample_rate));
      return [4 + i, filterY(db)];
    });
    filterGraph.querySelector('.signal').setAttribute('d', path(filter)+' V77 H4 Z');
  }
  const lfo = drawings.get('lfo');
  const shape = p.lfo_shape;
  const sample = live ? (live.lfo_shape === shape ? live : null) : idle;
  const heldY = 42 - 27*(sample?.lfo_value ?? -.4);
  const nextY = 42 - 27*(sample?.lfo_next ?? .65);
  const wave = shape === 1 ? 'M4 15 L80 69 V15 L156 69' : shape === 2 ? 'M4 15 H42 V69 H80 V15 H118 V69 H156'
    : shape === 3 ? `M4 ${heldY} H80 V${nextY} H156`
      : path(Array.from({length:101}, (_,i) => [4+i*1.52,42-27*lfoValue(0,i/50,0)]));
  lfo.querySelector('.signal').setAttribute('d', wave);
  if (sample) trace(lfo, 4 + 76*sample.lfo_phase, 42 - 27*sample.lfo_value);
  else lfo.querySelector('.trace').setAttribute('hidden','');
}
