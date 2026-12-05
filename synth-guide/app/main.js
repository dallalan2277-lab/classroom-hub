import { AudioEngine, pcm16Wave } from '../audio/output.js';
import { clamp } from '../audio/parameters.js';
import { patterns, presets, xyValue } from './library.js';
import * as storage from './storage.js';
import { closeHelp, drawGraphs, makeBoard, playPath } from '../ui/panels.js';
import { noteLabel, useKeyboard } from '../ui/keyboard.js';

const $ = id => document.getElementById(id);
const board = $('board'), status = $('app-status'), contents = $('contents');
const hub = window.Classroom;
let ready = Boolean(hub?.teacher);
let state = storage.restore(), saveTimer, switching = false, audioEpoch = 0;
let focusedXY = false, xyPointer = null, live = null, graphFrame = 0;
let sequence = null, generation = 0, pendingSequence = false, clockFrame = 0;
let capture = null, pendingRecord = false, recordId = 0, lastURL = '', preview;
let currentNote = null;
const held = new Map();

function allow() {
  return ready && !document.querySelector('.cr-veil') && !contents.open && !switching;
}
function blockedFocus(target) {
  const selector = 'input,select,textarea,[contenteditable]:not([contenteditable=false]),[role=dialog],[role=alertdialog],dialog';
  return document.querySelector('.qd-pop:not([hidden])')
    || target?.closest?.(selector) || document.activeElement?.closest(selector);
}
const kit = makeBoard(board, setControl, allow);
const recToggle = $('record-toggle');
const keyboard = useKeyboard(startNote, stopNote, allow, blockedFocus);
const presetMenu = $('presets'), patternMenu = $('patterns'), pad = $('xy');
const padSurface = pad.querySelector('.xy-surface');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const padView = { x:state.xy[0], y:1-state.xy[1], rx:0, ry:0 };
let padFrame = 0;
const engine = new AudioEngine(updateTelemetry, recordMessage);

function refreshAccess() {
  const chip = document.querySelector('body > .cr-chip');
  if (chip) $('session-state').append(chip);
  board.inert = !allow();
  if (switching) return;
  if (!ready) status.textContent = '연주를 시작하려면 먼저 학생 정보를 확인해요.';
  else if (engine.context && engine.context.state === 'running') status.textContent = '건반과 XY 패드로 연주하면서 소리를 바꿔 보세요.';
  else status.textContent = 'XY 패드를 누르거나 키보드로 첫 음을 연주해 보세요.';
}
if (hub?.ready) hub.ready.then(() => { ready = true; refreshAccess(); });
else status.textContent = '학습지 모음에서 이 화면을 다시 열어 주세요.';
new MutationObserver(refreshAccess).observe(document.body, { childList:true });

function redraw() {
  if (graphFrame) return;
  graphFrame = requestAnimationFrame(() => {
    graphFrame = 0;
    drawGraphs(kit.drawings, state.values, live);
  });
}
function updateTelemetry(data) {
  if (data.type === 'sequenceStart') {
    if (sequence && data.token === generation) sequence.start = data.start;
    return;
  }
  if (data.type !== 'telemetry') return;
  live = data;
  for (const [id, source] of [
    ['oscillator_pulse_width','pulse_width'], ['oscillator_pitch_offset','pitch_offset'],
    ['filter_frequency','filter_frequency'], ['amplitude','amplitude'], ['lfo_frequency','lfo_frequency']
  ]) {
    board.querySelector('[data-param="'+id+'"]').style.setProperty('--mod', clamp(data[source])*100 + '%');
  }
  if (data.note !== currentNote) {
    currentNote = data.note;
    $('note').textContent = data.note === null ? '—' : noteLabel(data.note);
    pad.classList.toggle('playing', data.note !== null || xyPointer !== null || focusedXY);
  }
  redraw();
}
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = 0;
    storage.write(state);
  },500);
}
function activePreset() { return presets.find(preset => preset.id === state.base) ?? presets[0]; }
function paintPad() {
  padFrame = 0;
  const x = state.xy[0], y = 1 - state.xy[1];
  const tilt = !reducedMotion.matches && (xyPointer !== null || focusedXY);
  const target = { x, y, rx:tilt ? (y * 2 - 1) * 8.5 : 0, ry:tilt ? (1 - x * 2) * 8.5 : 0 };
  const easing = 5;
  let moving = false;
  for (const key of Object.keys(target)) {
    const delta = target[key] - padView[key];
    const threshold = key.length === 1 ? .0001 : .01;
    if (reducedMotion.matches || Math.abs(delta) < threshold) padView[key] = target[key];
    else {
      padView[key] += delta / easing;
      moving = true;
    }
  }
  padSurface.style.setProperty('--point-x', padView.x * pad.clientWidth + 'px');
  padSurface.style.setProperty('--point-y', padView.y * pad.clientHeight + 'px');
  padSurface.style.setProperty('--rx', padView.rx + 'deg');
  padSurface.style.setProperty('--ry', padView.ry + 'deg');
  if (moving) requestPadPaint();
}
function requestPadPaint() {
  if (!padFrame) padFrame = requestAnimationFrame(paintPad);
}
new ResizeObserver(requestPadPaint).observe(pad);
reducedMotion.addEventListener('change',requestPadPaint);

function updatePad() {
  requestPadPaint();
  const title = id => {
    const field = board.querySelector('[data-param="'+id+'"]');
    if (!field) return id;
    const label = field.querySelector('.slider-caption span').textContent;
    return label === '주파수' || label === '진폭' || label.endsWith('량') || label.endsWith('깊이')
      ? field.closest('.panel').querySelector('h2').textContent.split(' ')[0] + ' ' + label : label;
  };
  const mapping = activePreset().mapping;
  const label = axis => axis.map(([id]) => title(id));
  $('xy-x').textContent = '가로 · ' + (label(mapping.x)[0] ?? '연결 없음');
  $('xy-y').textContent = '세로 · ' + (label(mapping.y)[0] ?? '연결 없음');
  pad.title = [mapping.x,mapping.y].map((axis,i) =>
    (i ? '세로 · ' : '가로 · ') + (label(axis).join(' · ') || '연결 없음')).join(' / ');
}
function syncPresetOptions() {
  const option = presetMenu.querySelector('option[value=custom]');
  if (state.custom && !option) presetMenu.add(new Option('사용자 지정','custom'));
  if (!state.custom) option?.remove();
  presetMenu.value = state.changed && state.custom ? 'custom' : state.base;
  $('preset-reset').disabled = !state.changed;
}
function presetEdited() {
  return Object.keys(state.values).some(id => Math.abs(state.values[id] - state.baseline[id]) > 1e-9);
}
function refreshValues(values) {
  for (const [id,value] of Object.entries(values)) kit.sliders.get(id)?.(value);
  $('panel-lfo').querySelectorAll('.wave-choices button').forEach((button,i) =>
    button.setAttribute('aria-pressed', String(i === state.values.lfo_shape)));
  engine.send({ type:'params', values });
  redraw();
}
function edit(values) {
  Object.assign(state.values, values);
  state.changed = presetEdited();
  state.custom = state.changed ? { base:state.base, values:{ ...state.values }, xy:[...state.xy] }
    : state.custom?.base === state.base ? null : state.custom;
  syncPresetOptions();
  refreshValues(values);
  save();
}
function setControl(id,value) { edit({ [id]:value }); }
function applyPreset(id, reset = false) {
  if (id === 'custom' && state.custom) {
    const previousBase = state.base;
    state.base = state.custom.base;
    if (state.base !== previousBase) state.baseline = { ...activePreset().params };
    state.values = { ...state.custom.values };
    state.xy = [...state.custom.xy];
    state.changed = presetEdited();
  } else {
    const patch = presets.find(preset => preset.id === id) ?? presets[0];
    if (!reset || patch.id !== state.base) state.baseline = { ...patch.params };
    state.base = patch.id;
    state.values = { ...state.baseline };
    state.xy = [.5,.5];
    state.changed = false;
    if (reset && state.custom?.base === patch.id) state.custom = null;
  }
  live = null;
  updatePad();
  syncPresetOptions();
  refreshValues(state.values);
  if (!switching) save();
}
function movePad(x,y) {
  state.xy = [clamp(x),clamp(y)];
  requestPadPaint();
  const { mapping } = activePreset();
  const patch = {};
  for (const [coordinate, axis] of [[state.xy[0],mapping.x],[state.xy[1],mapping.y]]) {
    for (const [id,low,high] of axis) {
      patch[id] = xyValue(id,low,high,coordinate);
    }
  }
  edit(patch);
}

async function awaken(epoch) {
  await engine.start();
  if (epoch !== audioEpoch || !allow()) return false;
  engine.enable();
  refreshAccess();
  return true;
}
function audioError() { status.textContent = '소리를 시작할 수 없어요. 페이지를 다시 열고 한 번 더 눌러 보세요.'; }
async function startNote(id,note) {
  if (!allow()) return;
  const intent = { note, sent:held.get(id)?.sent ?? false };
  held.set(id,intent);
  try {
    if (!await awaken(audioEpoch) || held.get(id) !== intent) return;
    if (!live) engine.send({ type:'params', values:state.values });
    engine.send({ type:'on', id, note });
    intent.sent = true;
    $('note').textContent = noteLabel(note);
    currentNote = note;
    pad.classList.add('playing');
  } catch { if (held.get(id) === intent) stopNote(id); audioError(); }
}
function stopNote(id) {
  const entry = held.get(id);
  held.delete(id);
  if (entry?.sent) engine.send({ type:'off',id });
}
const xyKey = 'xy:key';
function updatePadEngagement() {
  const engaged = xyPointer !== null || focusedXY;
  pad.classList.toggle('engaged',engaged);
  pad.classList.toggle('playing',engaged || currentNote !== null);
  requestPadPaint();
}
pad.addEventListener('pointerdown', event => {
  if (!allow() || event.button !== 0 || xyPointer !== null) return;
  pad.setPointerCapture(event.pointerId);
  xyPointer = event.pointerId;
  updatePadEngagement();
  pointerPad(event);
  startNote('xy:pointer',60);
});
function pointerPad(event) {
  if (event.pointerId !== xyPointer || !allow()) return;
  const box = pad.getBoundingClientRect();
  movePad((event.clientX-box.left)/box.width,1-(event.clientY-box.top)/box.height);
}
pad.addEventListener('pointermove',pointerPad);
for (const type of ['pointerup','pointercancel','lostpointercapture']) {
  pad.addEventListener(type,event => {
    if (event.pointerId !== xyPointer) return;
    xyPointer = null;
    updatePadEngagement();
    stopNote('xy:pointer');
  });
}
pad.addEventListener('keydown',event => {
  if (!allow()) return;
  const [x,y] = state.xy;
  const moves = { ArrowLeft:[x-.025,y], ArrowRight:[x+.025,y], ArrowUp:[x,y+.025], ArrowDown:[x,y-.025] };
  if (moves[event.key]) {
    event.preventDefault();
    movePad(...moves[event.key]);
  } else if (event.code === 'Space' || event.code === 'Enter') {
    event.preventDefault();
    if (event.repeat) return;
    focusedXY = true;
    updatePadEngagement();
    startNote(xyKey,60);
  }
});
document.addEventListener('keyup',event => {
  if ((event.code === 'Space' || event.code === 'Enter') && focusedXY) {
    focusedXY = false;
    updatePadEngagement();
    stopNote(xyKey);
  }
});

function sequenceState(running) {
  const button = $('sequence-toggle');
  button.setAttribute('aria-pressed', String(running));
  button.setAttribute('aria-label', running ? '시퀀스 정지' : '시퀀스 재생');
  button.firstElementChild.innerHTML = running ? '<path fill="currentColor" d="M7 7h10v10H7z"/>' : playPath;
  if (!running) $('sequence-ring').setAttribute('stroke-dashoffset','1');
}
function stopSequence() {
  generation++;
  pendingSequence = false;
  sequence = null;
  cancelAnimationFrame(clockFrame);
  engine.send({ type:'stop' });
  sequenceState(false);
}
async function startSequence() {
  if (!allow()) return;
  pendingSequence = true;
  const token = ++generation;
  try {
    if (!await awaken(audioEpoch) || token !== generation) return;
    engine.send({ type:'params',values:state.values });
    const pattern = patterns[state.pattern];
    sequence = { start:null, duration:pattern.beats*60/pattern.bpm };
    engine.send({ type:'sequence', pattern, token });
    sequenceState(true);
    const tick = () => {
      if (!sequence || token !== generation) return;
      const elapsed = sequence.start === null ? 0 : Math.max(0,engine.context.currentTime-sequence.start);
      const progress = (elapsed % sequence.duration) / sequence.duration;
      $('sequence-ring').setAttribute('stroke-dashoffset',(1-progress).toFixed(4));
      clockFrame = requestAnimationFrame(tick);
    };
    tick();
  } catch { if (token === generation) stopSequence(); audioError(); }
  finally { if (token === generation) pendingSequence = false; }
}

function recordState(running, seconds = 0) {
  recToggle.setAttribute('aria-pressed',String(running));
  recToggle.setAttribute('aria-label',running ? '녹음 끝내기' : '녹음 시작');
  $('record-time').textContent = ':' + String(seconds).padStart(2,'0') + ' / :60';
}
function pausePreview() {
  preview?.pause();
  $('record-preview').setAttribute('aria-pressed','false');
  $('record-preview').textContent = '미리듣기';
}
function discardRecording() {
  clearTimeout(capture?.timer);
  engine.keepRecordingClock(false);
  capture = null;
  pausePreview();
  if (lastURL) URL.revokeObjectURL(lastURL);
  lastURL = '';
  preview = null;
  $('record-result').hidden = true;
  $('record-download').removeAttribute('href');
}
async function startRecord() {
  if (!allow()) return;
  pendingRecord = true;
  const epoch = audioEpoch;
  const id = ++recordId;
  try {
    if (!await awaken(epoch) || id !== recordId) return;
    pausePreview();
    capture = { id, chunks:[], download:true, ending:false, started:performance.now(), seconds:0 };
    engine.send({ type:'params',values:state.values });
    recordState(true);
    engine.keepRecordingClock(true);
    engine.capture({ type:'record',id });
    const tick = () => {
      if (capture?.id !== id || capture.ending) return;
      const elapsed = performance.now() - capture.started;
      if (elapsed >= 60000) {
        stopRecord(true, true);
        return;
      }
      const seconds = Math.floor(elapsed / 1000);
      if (seconds !== capture.seconds) recordState(true,capture.seconds = seconds);
      capture.timer = setTimeout(tick, Math.max(1,(seconds + 1)*1000 - elapsed));
    };
    tick();
  } catch { audioError(); }
  finally { if (id === recordId) pendingRecord = false; }
}
function stopRecord(download = true, capped = false) {
  if (!capture) {
    pendingRecord = false;
    recordId++;
    return;
  }
  capture.download &&= download;
  if (capture.ending) return;
  capture.ending = true;
  capture.capped = capped;
  clearTimeout(capture.timer);
  recordState(false);
  const { id } = capture;
  engine.capture({ type:'finish', id });
  if (capped) {
    // Give the audio thread time to flush its last block, even when the sink stalls.
    capture.timer = setTimeout(() => {
      if (capture?.id === id) finishRecording(engine.context.sampleRate * 60);
    }, 180);
  }
}
function recordMessage(data) {
  if (!capture || data.id !== capture.id) return;
  if (data.type === 'chunk') capture.chunks.push(data.data);
  else if (data.type === 'recordEnd') finishRecording(data.frames);
}
function finishRecording(frames) {
  const recording = capture;
  clearTimeout(recording.timer);
  capture = null;
  engine.keepRecordingClock(false);
  recordState(false);
  if ((!frames && !recording.capped) || switching) return;
  discardRecording();
  const rate = engine.context.sampleRate;
  const wav = pcm16Wave(recording.chunks,recording.capped ? rate * 60 : frames,rate);
  lastURL = URL.createObjectURL(new Blob([wav],{ type:'audio/wav' }));
  const download = $('record-download');
  download.href = lastURL;
  download.download = '신디사이저-' + new Date().toISOString().replace(/[:.]/g,'-') + '.wav';
  $('record-result').hidden = false;
  if (recording.download && allow()) download.click();
}

function stopAll() {
  audioEpoch++;
  keyboard.releaseAll();
  if (xyPointer !== null && pad.hasPointerCapture(xyPointer)) pad.releasePointerCapture(xyPointer);
  xyPointer = null;
  focusedXY = false;
  pad.classList.remove('playing','engaged');
  requestPadPaint();
  held.clear();
  stopSequence();
  stopRecord(false);
  pausePreview();
  engine.silence();
  $('note').textContent = '—';
  currentNote = null;
}
document.addEventListener('classroom:away', () => { stopAll(); closeHelp(false); refreshAccess(); });
document.addEventListener('classroom:switch', () => {
  switching = true;
  stopAll();
  discardRecording();
  clearTimeout(saveTimer);
  saveTimer = 0;
  storage.clear();
  state = storage.initial();
  keyboard.reset();
  patternMenu.selectedIndex = 0;
  applyPreset('basic');
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopAll();
});
window.addEventListener('blur', () => {
  keyboard.releaseAll();
  for (const id of [...held.keys()]) stopNote(id);
  if (xyPointer !== null && pad.hasPointerCapture(xyPointer)) pad.releasePointerCapture(xyPointer);
  xyPointer = null;
  focusedXY = false;
  pad.classList.remove('playing','engaged');
  requestPadPaint();
});
window.addEventListener('pagehide', () => {
  if (!switching && saveTimer) {
    clearTimeout(saveTimer);
    storage.write(state);
  }
  stopAll();
});

presets.forEach(preset => presetMenu.add(new Option(preset.name,preset.id)));
patterns.forEach(pattern => patternMenu.add(new Option(pattern.name+' · '+pattern.bpm+' BPM',pattern.id)));
patternMenu.selectedIndex = state.pattern;
presetMenu.addEventListener('change',() => applyPreset(presetMenu.value));
$('preset-reset').addEventListener('click',() => applyPreset(state.base,true));
patternMenu.addEventListener('change',() => {
  state.pattern = patternMenu.selectedIndex;
  save();
  if (sequence || pendingSequence) { stopSequence(); startSequence(); }
});
$('sequence-toggle').addEventListener('click',() => {
  if (sequence || pendingSequence) stopSequence();
  else startSequence();
});
recToggle.addEventListener('click',() => {
  if (pendingRecord || capture) stopRecord();
  else startRecord();
});
$('record-preview').addEventListener('click',async () => {
  if (!allow() || !lastURL || capture) return;
  if (preview && !preview.paused) { pausePreview(); return; }
  if (!preview) {
    preview = new Audio(lastURL);
    preview.addEventListener('ended',pausePreview);
  }
  try {
    await preview.play();
    $('record-preview').setAttribute('aria-pressed','true');
    $('record-preview').textContent = '미리듣기 정지';
  } catch { status.textContent = '미리듣기를 시작하지 못했어요. WAV 파일을 저장해 열어 보세요.'; }
});
$('menu-button').addEventListener('click',() => {
  closeHelp(false);
  contents.showModal();
  keyboard.releaseAll();
  $('contents-close').focus();
});
$('contents-close').addEventListener('click',() => contents.close());
$('student-qr').addEventListener('click',() => window.QrDock?.toggle());
contents.addEventListener('click',event => {
  if (event.target.closest('a[href]') || event.target === contents && event.clientX > contents.getBoundingClientRect().right) {
    contents.close();
  }
});
contents.addEventListener('close', () => $('menu-button').focus({ preventScroll:true }));
function route() {
  closeHelp();
  if (contents.open) contents.close();
  if (location.hash !== '#/ko/playground') history.replaceState(null,'',location.pathname + location.search + '#/ko/playground');
}
window.addEventListener('hashchange',route);
route();
updatePad();
state.changed = presetEdited();
syncPresetOptions();
refreshValues(state.values);
refreshAccess();
