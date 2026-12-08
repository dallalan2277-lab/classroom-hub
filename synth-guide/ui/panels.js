import { defaults, denormalize, formatValue, normalize, clamp, parameters } from '../audio/parameters.js';
import { filterMagnitude, lfoValue, pulseDuty } from '../audio/synth-dsp.js';
import { HELP_LINKS } from '../learn/curriculum.js';

const osc = 'oscillator_';
const amp = 'amplitude_envelope_';
const mod = 'modulation_envelope_';
const envControls = prefix => [['attack','어택'],['decay','디케이'],['sustain','서스테인'],['release','릴리스']]
  .map(([suffix, label]) => [prefix + suffix, label]);

export const definitions = [
  ['play','연주하기','XY Pad','두 방향으로 손가락을 움직여 여러 설정을 함께 바꿔 보세요. 누르고 있는 동안 소리가 나요.'],
  ['record','녹음','Recording','빨간 버튼을 눌러 연주를 담아 보세요. 최대 1분까지 신디사이저에서 나는 소리를 WAV 파일에 담아요.'],
  ['sequence','시퀀스','Sequence','미리 준비한 음과 리듬을 반복해서 연주해요. 재생 중에도 음색을 바꿀 수 있어요.'],
  ['preset','프리셋','Preset','미리 만들어 둔 음색이에요. 하나를 골라 연주하고 설정을 바꿔 새 음색을 만들어 보세요.'],
  ['keyboard','키보드','Keyboard','화면 건반을 누르거나 컴퓨터 키를 눌러 연주해요. 동시에 누르면 마지막에 누른 음이 들려요.'],
  ['pulse','사각파 발진기','Pulse Oscillator','위아래로 번갈아 움직이는 파형이에요. 펄스 폭을 바꾸면 한 주기에서 위쪽에 머무는 시간이 달라져요.','source',[
    [osc+'pulse_amplitude','진폭'],[osc+'pulse_width','펄스 폭',1],
    [osc+'pulse_width_lfo_amount','저주파 변조량'],[osc+'pulse_width_envelope_amount','엔벨로프 깊이']]],
  ['saw','톱니파 발진기','Saw Oscillator','천천히 올라가다가 한 번에 떨어지는 파형이에요. 여러 배음이 섞인 밝은 소리를 내고, 사각파와 따로 조율할 수 있어요.','source',[
    [osc+'saw_amplitude','진폭'],[osc+'saw_detune_fine','미세 조율'],[osc+'saw_detune_coarse','반음 조율']]],
  ['pitch','음높이','Pitch','두 발진기의 높이를 한 번에 바꿔요. 활주는 한 음에서 다음 음으로 미끄러지듯 이동하게 해요.','source',[
    [osc+'pitch_offset','음높이 이동',1],[osc+'pitch_offset_lfo_amount','저주파 변조량'],
    [osc+'pitch_offset_envelope_amount','엔벨로프 깊이'],['glide_time','활주 시간']]],
  ['noise','잡음','Noise','규칙 없이 흔들리는 소리예요. 바람이나 심벌즈 같은 음색을 만들 때 섞어 보세요.','source',[[osc+'noise_amplitude','진폭']]],
  ['amp-env','음량 엔벨로프','Amplitude Envelope','건반을 누른 뒤 소리가 커지고, 유지되고, 손을 뗀 뒤 사라지는 모양을 정해요.','level',envControls(amp)],
  ['amp','진폭','Amplitude','파형이 얼마나 크게 흔들리는지 정해요. 저주파 변조를 더하면 음량이 주기적으로 오르내려요.','level',[
    ['amplitude','진폭',1],['amplitude_lfo_amount','저주파 변조량']]],
  ['filter','저역 통과 필터','Low-pass Filter','낮은 성분은 통과시키고 높은 성분을 줄여요. 공명은 경계 주파수 주변을 강조해요.','filter',[
    ['filter_frequency','주파수',1],['filter_lfo_amount','저주파 변조량'],['filter_envelope_amount','엔벨로프 깊이'],['filter_resonance','공명']]],
  ['lfo','저주파 발진기','Low-frequency Oscillator','느린 파형을 만들어 다른 설정을 반복해서 움직여요. 모양을 바꿔 흔들리는 방식의 차이를 들어 보세요.','mod',[
    ['lfo_frequency','주파수',1],['lfo_frequency_envelope_amount','엔벨로프 깊이']]],
  ['mod-env','변조 엔벨로프','Modulation Envelope','음을 누른 뒤 다른 설정이 시간에 따라 얼마나 움직이는지 정해요. 각 패널의 엔벨로프 깊이를 올려 연결해 보세요.','mod',envControls(mod)]
];

const visuals = new Set(['pulse','saw','amp-env','amp','filter','lfo','mod-env']);
const waveChoices = [
  ['사인','M1 9 Q5 0 9 9 T17 9'],['하강 톱니','M1 4 L8 14 V4 L16 14'],
  ['사각','M1 13 V5 H8 V13 H16'],['샘플 앤 홀드','M1 11 H5 V5 H10 V14 H13 V8 H17']
];
const svg = (body, box = '0 0 24 24') => '<svg viewBox="' + box + '" fill="none" aria-hidden="true">' + body + '</svg>';
export const playPath = '<path fill="currentColor" d="M8 4v16l13-8z"/>';
const playIcon = svg(playPath);

const markup = {
  play: `<button id="xy" class="xy" type="button" aria-label="XY 패드, 화살표로 이동하고 스페이스바를 눌러 연주">
    <span class="xy-surface">
      <span class="xy-cross"></span>
      <span class="xy-frame"></span>
      <span class="xy-glow"></span>
      <span id="xy-point"></span>
      <span class="axis axis-x" id="xy-x"></span>
      <span class="axis axis-y" id="xy-y"></span>
    </span>
  </button>`,
  record: '<div class="inline record-line"><output id="record-time" aria-label="녹음 시간">:00 / :60</output><button class="icon-button record-button" id="record-toggle" type="button" aria-label="녹음 시작" aria-pressed="false"><span></span></button></div><div id="record-result" class="record-result" hidden><button type="button" id="record-preview" aria-pressed="false">미리듣기</button><a id="record-download" download>WAV 저장</a></div>',
  sequence: '<div class="inline"><button class="icon-button sequence-button" id="sequence-toggle" type="button" aria-label="시퀀스 재생" aria-pressed="false">'+ playIcon + svg('<circle class="ring-track" cx="12" cy="12" r="10"/><circle id="sequence-ring" cx="12" cy="12" r="10" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>') + '</button></div><select id="patterns" aria-label="연주 패턴" aria-describedby="pattern-tempo"></select><p id="pattern-tempo" class="pattern-tempo"></p>',
  preset: '<button class="icon-button" id="preset-reset" type="button" aria-label="프리셋 초기화">' + svg('<path d="M5 10a7 7 0 1 1 4 8 M5 5v6h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>') + '</button><select id="presets" aria-label="음색 프리셋"></select>',
  keyboard: '<output id="note" class="note" aria-label="현재 음표">—</output><label class="sr-only" for="keyboard-layout">건반 배열</label><select id="keyboard-layout"><option value="piano">피아노 배열</option><option value="iso">이소모픽 배열</option></select><div class="octave-line"><button id="octave-down" type="button" aria-label="옥타브 내리기">−</button><output id="octave" aria-label="옥타브 이동">0</output><button id="octave-up" type="button" aria-label="옥타브 올리기">+</button><span>Z / X</span></div><button id="keyboard-toggle" class="keyboard-toggle" type="button" aria-expanded="false" aria-controls="screen-keys">화면 건반</button><div id="screen-keys" hidden></div>'
};

function makeSlider(id, label, hasMarker, panel) {
  const el = document.createElement('div');
  el.className = 'slider';
  el.dataset.param = id;
  if (id.endsWith('_amount')) el.classList.add('depth');
  el.innerHTML = '<div class="slider-caption"><span id="' + id + '-label">' + label + '</span><output></output></div>'
    + '<div class="slider-hit" tabindex="0" role="slider" aria-label="' + panel + ' ' + label
    + '" aria-valuemin="0" aria-valuemax="100"><div class="rail"><span class="rail-fill"></span><span class="thumb"></span>'
    + (hasMarker ? '<span class="mod-point" aria-hidden="true"></span>' : '') + '</div></div>';
  return el;
}

// `baseline(key)` gives the value a double-click returns to (the active preset's own value).
export function makeBoard(board, change, allow, baseline = key => defaults[key]) {
  const cards = new Map(), sliders = new Map(), drawings = new Map();
  for (const [id, label, english, help, group = 'control', controls = []] of definitions) {
    const card = document.createElement('section');
    card.className = 'panel ' + group;
    card.id = 'panel-' + id;
    card.setAttribute('aria-labelledby', id + '-title');
    const heading = document.createElement('div');
    heading.className = 'panel-heading';
    heading.innerHTML = '<h2 id="' + id + '-title">' + label + '</h2><button type="button" class="help-button"'
      + ' aria-label="' + label + ' 도움말" aria-haspopup="dialog" aria-controls="help" aria-expanded="false">?</button>';
    const helpButton = heading.querySelector('button');
    helpButton.addEventListener('click', () => openHelp(helpButton, label, english, help));
    card.append(heading);
    if (markup[id]) {
      card.insertAdjacentHTML('beforeend', markup[id]);
      const action = { record:'.record-line', sequence:'.inline', preset:'#preset-reset', keyboard:'.note' }[id];
      if (action) heading.append(card.querySelector(action));
    }
    if (visuals.has(id)) {
      card.insertAdjacentHTML('beforeend', '<svg class="graph" viewBox="0 0 160 84" role="img" aria-label="' + label
        + ' 그래프"><path class="graph-grid" d="M0 21H160M0 42H160M0 63H160M40 0V84M80 0V84M120 0V84"/>'
        + '<path class="signal"/><circle class="trace" r="3.7" hidden/></svg>');
      drawings.set(id, card.querySelector('.graph'));
    }
    if (id === 'lfo') {
      card.insertAdjacentHTML('beforeend','<div class="wave-choices" aria-label="LFO 파형" role="group"></div>');
      waveChoices.forEach(([title, d], shape) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.title = title;
        btn.setAttribute('aria-label', title);
        btn.innerHTML = svg('<path d="' + d + '" stroke="currentColor" stroke-width="1.6"/>','0 0 18 18');
        btn.addEventListener('click', () => { if (allow()) change('lfo_shape', shape); });
        card.querySelector('.wave-choices').append(btn);
      });
    }
    controls.forEach(([key, title, marker]) => {
      const slider = makeSlider(key, title, marker, label);
      const hit = slider.querySelector('[role=slider]');
      const rail = slider.querySelector('.rail');
      let x = normalize(key, defaults[key]);
      const param = parameters[key];
      const step = param.min < 0 ? (param.unit === '%' ? .01 : 1) / (param.max - param.min) : .01;
      let drag;
      const commit = next => change(key, denormalize(key, clamp(next)));
      hit.addEventListener('pointerdown', event => {
        if (!allow() || event.button !== 0 || drag) return;
        hit.focus({ preventScroll:true });
        hit.setPointerCapture(event.pointerId);
        const rect = rail.getBoundingClientRect();
        const next = hit.querySelector('.thumb').contains(event.target) ? x : clamp((event.clientX - rect.left) / rect.width);
        drag = { id:event.pointerId, lastX:event.clientX, startY:event.clientY, width:rect.width, position:next };
        commit(next);
      });
      hit.addEventListener('pointermove', event => {
        if (!drag || drag.id !== event.pointerId) return;
        if (!allow()) { drag = null; return; }
        const distance = Math.abs(drag.startY - event.clientY);
        const sensitivity = 1 + distance / 19;
        drag.position = clamp(drag.position + (event.clientX - drag.lastX) / drag.width / sensitivity);
        drag.lastX = event.clientX;
        slider.classList.toggle('fine', distance > 16);
        commit(drag.position);
      });
      const end = event => {
        if (drag?.id === event.pointerId) drag = null;
        slider.classList.remove('fine');
      };
      ['pointerup','pointercancel','lostpointercapture'].forEach(type => hit.addEventListener(type, end));
      hit.addEventListener('dblclick', () => { if (allow()) change(key, baseline(key)); });
      hit.addEventListener('keydown', event => {
        const movements = { ArrowLeft:x-step, ArrowRight:x+step, ArrowDown:x-step, ArrowUp:x+step, Home:0, End:1 };
        if (!(event.key in movements) || !allow()) return;
        event.preventDefault();
        commit(movements[event.key]);
      });
      sliders.set(key, value => {
        x = normalize(key, value);
        const readable = formatValue(key, value);
        slider.style.setProperty('--position', (x * 100) + '%');
        slider.querySelector('output').textContent = readable;
        hit.setAttribute('aria-valuenow', String(+(x * 100).toFixed(3)));
        hit.setAttribute('aria-valuetext', readable);
      });
      card.append(slider);
    });
    cards.set(id, card);
  }
  const desktop = matchMedia('(min-width:1192px)');
  const tablet = matchMedia('(min-width:640px)');
  const screenKeys = cards.get('keyboard').querySelector('#screen-keys');
  function layout() {
    const groups = desktop.matches ? [
      ['play','record','sequence','preset','keyboard'], ['pulse','pitch'], ['saw','noise'],
      ['amp-env','amp'], ['filter'], ['lfo','mod-env']
    ] : tablet.matches ? [
      ['play','record','sequence','preset','keyboard','pitch','noise'], ['pulse','saw','amp-env','amp'],
      ['filter','lfo','mod-env']
    ] : [[...cards.keys()]];
    const focused = document.activeElement;
    const restore = board.contains(focused);
    board.replaceChildren(...groups.map(group => {
      const rack = document.createElement('div');
      rack.className = 'rack';
      rack.append(...group.map(id => cards.get(id)));
      return rack;
    }), screenKeys);
    if (restore) focused.focus({ preventScroll:true });
  }
  [desktop, tablet].forEach(query => query.addEventListener('change', layout));
  layout();
  return { sliders, drawings };
}

const dialog = document.getElementById('help');
let opener;
function openHelp(button, title, english, description) {
  if (dialog.open && opener === button) { closeHelp(); return; }
  opener?.setAttribute('aria-expanded', 'false');
  opener = button;
  opener.setAttribute('aria-expanded', 'true');
  document.getElementById('help-title').textContent = title;
  document.getElementById('help-english').textContent = english;
  document.getElementById('help-description').textContent = description;
  const future = dialog.querySelector('.future');
  const step = HELP_LINKS[button.closest('.panel')?.id.slice(6)];
  if (future) {
    future.hidden = !step;
    if (step && document.body.dataset.mode === 'learn') future.textContent = '지금 단계에서 해 보고 있어요';
    else if (step) {
      const link = document.createElement('a');
      link.href = '#/ko/learn/' + step;
      link.textContent = '소리 실험실에서 직접 해 보기 →';
      future.replaceChildren(link);
    }
  }
  if (!dialog.open) dialog.show();
  const box = button.getBoundingClientRect();
  const width = dialog.offsetWidth;
  const height = dialog.offsetHeight;
  dialog.style.left = clamp(box.left - 12, 12, innerWidth - width - 12) + 'px';
  dialog.style.top = (box.bottom + height + 12 < innerHeight ? box.bottom + 8 : Math.max(12, box.top - height - 8)) + 'px';
  document.getElementById('help-close').focus({ preventScroll:true });
}
export function closeHelp(restore = true) {
  if (!dialog.open) return;
  dialog.close();
  opener.setAttribute('aria-expanded','false');
  if (restore) opener.focus({ preventScroll:true });
  opener = null;
}
document.getElementById('help-close').addEventListener('click', () => closeHelp());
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
window.addEventListener('scroll', () => closeHelp(), { passive:true });
window.addEventListener('resize', () => closeHelp(), { passive:true });

function path(points) {
  return points.map(([x,y], i) => (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2)).join(' ');
}
function trace(draw, x, y) {
  const mark = draw.querySelector('.trace');
  mark.removeAttribute('hidden');
  mark.setAttribute('cx', x);
  mark.setAttribute('cy', y);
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
      +' V'+(42+27*p.oscillator_saw_amplitude)+' L156 '+(42-27*p.oscillator_saw_amplitude),
    amp:'M5 77 L155 '+(77-68*(live?.amplitude ?? p.amplitude))+' V77 Z'
  };
  for (const [key, d] of Object.entries(variants)) drawings.get(key).querySelector('.signal').setAttribute('d',d);
  envelope(drawings.get('amp-env'), p, amp, live?.amp);
  envelope(drawings.get('mod-env'), p, mod, live?.mod);
  const cutoff = live ? denormalize('filter_frequency', live.filter_frequency) : p.filter_frequency;
  const resonance = live?.filter_resonance ?? p.filter_resonance;
  // One point per graph unit, so a narrow resonant peak is not skipped.
  const filter = Array.from({length:153}, (_,i) => {
    const hz = denormalize('filter_frequency',i/152);
    const db = 20 * Math.log10(filterMagnitude(hz,cutoff,resonance,live?.sample_rate));
    return [4 + i, filterY(db)];
  });
  drawings.get('filter').querySelector('.signal').setAttribute('d', path(filter)+' V77 H4 Z');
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
