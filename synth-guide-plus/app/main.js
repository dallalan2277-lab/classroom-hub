import { AudioEngine, pcm16Wave } from '../audio/output.js';
import { clamp } from '../audio/parameters.js';
import { lfoValue } from '../audio/synth-dsp.js';
import { patterns, presets, xyValue } from './library.js';
import * as storage from './storage.js';
import { closeHelp, drawGraphs, makeBoard, playPath } from '../ui/panels.js';
import { noteLabel, useKeyboard } from '../ui/keyboard.js';
import { createLearn } from '../learn/controller.js';

const $ = id => document.getElementById(id);
const board = $('board'), status = $('app-status'), contents = $('contents');
const hub = window.Classroom;
let ready = Boolean(hub?.teacher);
let state = storage.restore(), saveTimer, switching = false, audioEpoch = 0;
let focusedXY = false, xyPointer = null, live = null, graphFrame = 0;
let sequence = null, generation = 0, pendingSequence = false, clockFrame = 0;
let capture = null, pendingRecord = false, recordId = 0, lastURL = '', listening;
let currentNote = null, lastXYNote = null;
// 소리 실험실(#/ko/learn)에 있는 동안 state는 실험실 세션이고, 자유 연주 상태는 freeState에 그대로 보관한다.
let learn = null, freeState = null, freeShowCustom = false;
// Shown as '사용자 지정' only when the student picked it or it came back after a reload.
// While editing, the menu keeps the name of the preset being changed.
let showCustom = false;
let ring = null, ringShown = 0;
let lastTelemetry = -Infinity, previewWatch = 0, previewFrame = 0, previewClock = 0;
const preview = { lfo_phase:0, lfo_value:0, lfo_next:.65, held:-.4 };
const held = new Map();
// XY notes are drawn from a D minor chord: D2, F2, A2, D3, A3.
const xyNotes = [50, 53, 57, 62, 69];

function allow() {
  return ready && !document.querySelector('.cr-veil') && !contents.open && !switching;
}
function blockedFocus(target) {
  const selector = 'input,select,textarea,[contenteditable]:not([contenteditable=false]),[role=dialog],[role=alertdialog],dialog';
  return document.body.dataset.stage || document.querySelector('.qd-pop:not([hidden])')
    || target?.closest?.(selector) || document.activeElement?.closest(selector);
}
const kit = makeBoard(board, setControl, allow, key => state.baseline[key]);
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
  const dock = $('learn');
  if (dock) dock.inert = board.inert;
  const stage = $('learn-stage');
  if (stage) stage.inert = board.inert;
  if (switching) return;
  if (!ready) status.textContent = '연주를 시작하려면 먼저 학생 정보를 확인해요.';
  else if (learn?.active) status.textContent = learn.status();
  else if (engine.context && engine.context.state === 'running') status.textContent = '건반과 XY 패드로 연주하면서 소리를 바꿔 보세요.';
  else status.textContent = 'XY 패드를 누르거나 키보드로 첫 음을 연주해 보세요.';
}
if (hub?.ready) hub.ready.then(() => { ready = true; refreshAccess(); });
else status.textContent = '학습지 모음에서 이 화면을 다시 열어 주세요.';
new MutationObserver(refreshAccess).observe(document.body, { childList:true });

// 빛 무대(깎기 단계)가 열려 있으면 보드가 보이지 않으니 그리지 않는다.
function redraw() {
  if (graphFrame || document.body.dataset.stage) return;
  graphFrame = requestAnimationFrame(() => {
    graphFrame = 0;
    drawGraphs(kit.drawings, state.values, live, previewFrame ? preview : null);
  });
}
// Before the audio runs (or if its messages stop), the LFO graph keeps moving
// on a local clock at the slider's rate, so the panel never looks frozen.
function previewTick(now) {
  previewFrame = 0;
  if (document.body.dataset.stage) return;
  if (performance.now() - lastTelemetry < 300 || reducedMotion.matches) { redraw(); return; }
  const seconds = previewClock ? Math.min(.1, (now - previewClock) / 1000) : 0;
  previewClock = now;
  preview.lfo_phase += seconds * state.values.lfo_frequency;
  if (preview.lfo_phase >= 1) {
    preview.lfo_phase -= Math.floor(preview.lfo_phase);
    preview.held = preview.lfo_next;
    preview.lfo_next = Math.random() * 2 - 1;
  }
  preview.lfo_value = lfoValue(state.values.lfo_shape, preview.lfo_phase, preview.held);
  previewFrame = requestAnimationFrame(previewTick);
  redraw();
}
function startPreview() {
  if (previewFrame || reducedMotion.matches) return;
  // Telemetry that stopped arriving is no longer the truth for the graphs.
  if (performance.now() - lastTelemetry >= 300) live = null;
  previewClock = 0;
  previewFrame = requestAnimationFrame(previewTick);
}
function updateTelemetry(data) {
  if (data.type === 'sequenceStart') {
    if (sequence && data.token === generation) sequence.start = data.start;
    return;
  }
  if (data.type !== 'telemetry') return;
  live = data;
  lastTelemetry = performance.now();
  clearTimeout(previewWatch);
  previewWatch = setTimeout(startPreview, 350);
  // The render clock reports where the pattern is; the ring follows it.
  if (sequence?.start != null && data.sequence_progress != null && engine.context) {
    ring = { progress:data.sequence_progress, time:engine.context.currentTime };
  }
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
  learn?.telemetry(data);
}
function save() {
  if (learn?.active) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = 0;
    storage.write(state);
  },500);
}
function activePreset() { return presets.find(preset => preset.id === state.base) ?? presets[0]; }
// The preset's pad mapping, minus the parameters the student set by hand.
function activeMapping() {
  const { mapping } = activePreset();
  const keep = axis => axis.filter(([id]) => !state.unmapped.includes(id));
  return { x:keep(mapping.x), y:keep(mapping.y) };
}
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
  const mapping = activeMapping();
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
  presetMenu.value = showCustom && state.custom ? 'custom' : state.base;
  const reset = $('preset-reset');
  reset.disabled = !state.changed && !state.unmapped.length;
  reset.title = reset.disabled ? '' : '"' + activePreset().name + '" 처음 소리로 되돌리기';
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
  state.custom = state.changed
    ? { base:state.base, values:{ ...state.values }, xy:[...state.xy], unmapped:[...state.unmapped] }
    : state.custom?.base === state.base ? null : state.custom;
  if (!state.custom) showCustom = false;
  syncPresetOptions();
  refreshValues(values);
  save();
}
// A slider moved by hand (drag, click, keys, double-click) leaves the XY pad,
// so a later pad touch cannot overwrite what the student set.
function setControl(id,value) {
  if (learn?.active) return learn.setControl(id, value);
  const { x, y } = activeMapping();
  if ([...x, ...y].some(([mapped]) => mapped === id)) {
    state.unmapped = [...state.unmapped, id];
    updatePad();
  }
  edit({ [id]:value });
}
function applyPreset(id, reset = false) {
  if (id === 'custom' && state.custom) {
    const previousBase = state.base;
    state.base = state.custom.base;
    if (state.base !== previousBase) state.baseline = { ...activePreset().params };
    state.values = { ...state.custom.values };
    state.xy = [...state.custom.xy];
    state.unmapped = [...(state.custom.unmapped ?? [])];
    state.changed = presetEdited();
    showCustom = true;
  } else {
    const patch = presets.find(preset => preset.id === id) ?? presets[0];
    if (!reset || patch.id !== state.base) state.baseline = { ...patch.params };
    state.base = patch.id;
    state.values = { ...state.baseline };
    state.xy = [.5,.5];
    state.unmapped = [];
    state.changed = false;
    showCustom = false;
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
  const mapping = activeMapping();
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
const xyKey = 'xy:key';
function nextXYNote() {
  const choices = xyNotes.filter(note => note !== lastXYNote);
  return lastXYNote = choices[Math.floor(Math.random() * choices.length)];
}
async function startNote(id,note) {
  if (!allow()) return;
  // A key played over a held pad takes the voice; letting go of the key then
  // ends the sound instead of falling back to the pad note.
  if (!id.startsWith('xy:')) for (const padId of ['xy:pointer', xyKey]) if (held.has(padId)) stopNote(padId);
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
  startNote('xy:pointer',nextXYNote());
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
    startNote(xyKey,nextXYNote());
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
  if (!running) {
    ring = null;
    ringShown = 0;
    $('sequence-ring').setAttribute('stroke-dashoffset','1');
  }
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
    ring = null;
    ringShown = 0;
    engine.send({ type:'sequence', pattern, token });
    sequenceState(true);
    // The ring follows `sequence_progress` from the render clock (50 times a
    // second) and moves on the audio clock in between, so it cannot drift.
    const tick = () => {
      if (!sequence || token !== generation) return;
      const now = engine.context.currentTime;
      let progress = 0;
      if (ring) progress = ring.progress + (now - ring.time) / sequence.duration;
      else if (sequence.start !== null) progress = Math.max(0, now - sequence.start) / sequence.duration;
      progress -= Math.floor(progress);
      // Hide tiny backward jitter between two reports; a real wrap goes through.
      if (progress < ringShown && ringShown - progress < .02) progress = ringShown;
      ringShown = progress;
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
  listening?.pause();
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
  listening = null;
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
  learn?.stop();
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
  learn?.clear();
  if (freeState) { freeState = storage.initial(); freeShowCustom = false; }
  else state = storage.initial();
  keyboard.reset();
  patternMenu.selectedIndex = 0;
  showTempo();
  applyPreset('basic');
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopAll();
});
// Lets go of every note a hand is holding: keys, screen keys and the pad.
function releaseHeld() {
  keyboard.releaseAll();
  for (const id of [...held.keys()]) stopNote(id);
  if (xyPointer !== null && pad.hasPointerCapture(xyPointer)) pad.releasePointerCapture(xyPointer);
  xyPointer = null;
  focusedXY = false;
  pad.classList.remove('playing','engaged');
  requestPadPaint();
}
window.addEventListener('blur', () => { releaseHeld(); learn?.release(); });
window.addEventListener('pagehide', () => {
  if (!switching && saveTimer && !learn?.active) {
    clearTimeout(saveTimer);
    storage.write(state);
  }
  stopAll();
});

presets.forEach(preset => presetMenu.add(new Option(preset.name,preset.id)));
const hasDrums = pattern => pattern.drums.some(hits => hits.length);
patterns.forEach(pattern => patternMenu.add(new Option(pattern.name + (hasDrums(pattern) ? ' (드럼)' : ''),pattern.id)));
function showTempo() {
  const pattern = patterns[patternMenu.selectedIndex] ?? patterns[0];
  $('pattern-tempo').textContent = pattern.bpm + ' BPM · ' + (hasDrums(pattern) ? '드럼 포함' : '신스만');
}
patternMenu.selectedIndex = state.pattern;
showTempo();
presetMenu.addEventListener('change',() => applyPreset(presetMenu.value));
$('preset-reset').addEventListener('click',() => applyPreset(state.base,true));
patternMenu.addEventListener('change',() => {
  state.pattern = patternMenu.selectedIndex;
  showTempo();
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
  if (listening && !listening.paused) { pausePreview(); return; }
  if (!listening) {
    listening = new Audio(lastURL);
    listening.addEventListener('ended',pausePreview);
  }
  try {
    await listening.play();
    $('record-preview').setAttribute('aria-pressed','true');
    $('record-preview').textContent = '미리듣기 정지';
  } catch { status.textContent = '미리듣기를 시작하지 못했어요. WAV 파일을 저장해 열어 보세요.'; }
});
$('menu-button').addEventListener('click',() => {
  closeHelp(false);
  releaseHeld();
  if (document.body.dataset.stage) learn.stop();
  contents.showModal();
  $('contents-close').focus();
});
$('contents-close').addEventListener('click',() => contents.close());
$('student-qr').addEventListener('click',() => window.QrDock?.toggle());
contents.addEventListener('click',event => {
  if (event.target.closest('a[href]') || event.target === contents && event.clientX > contents.getBoundingClientRect().right) {
    contents.close();
  }
});
contents.addEventListener('close', () => { refreshAccess(); $('menu-button').focus({ preventScroll:true }); });
// 실험실에 들어가면 자유 연주 상태를 보관하고 실험실 세션으로 바꾸고, 나오면 그대로 되돌린다.
function swap(session) {
  stopAll();
  if (session) {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = 0; storage.write(state); }
    if (!freeState) { freeState = state; freeShowCustom = showCustom; }
    state = session;
  } else if (freeState) {
    state = freeState;
    freeState = null;
    showCustom = freeShowCustom;
    updatePad();
    syncPresetOptions();
    patternMenu.selectedIndex = state.pattern;
    showTempo();
  }
  live = null;
  refreshValues(state.values);
}
// 실험실에서 만든 소리를 자유 연주 공간으로 가져온다(curriculum의 allowImport가 켜졌을 때만 쓰임).
function importPatch(values) {
  if (learn?.active) {
    history.replaceState(null,'',location.pathname + location.search + '#/ko/playground');
    route();
  }
  applyPreset('basic');
  edit({ ...values });
}
function route() {
  const match = /^#\/ko\/learn(?:\/([ar]\d{1,2}))?$/i.exec(location.hash);
  closeHelp();
  if (contents.open) contents.close();
  if (match && learn) {
    if (!learn.active) swap(learn.session());
    learn.enter(match[1]?.toLowerCase() ?? null);
  } else {
    if (learn?.active) { learn.leave(); swap(null); }
    if (location.hash !== '#/ko/playground') history.replaceState(null,'',location.pathname + location.search + '#/ko/playground');
  }
  document.body.dataset.mode = learn?.active ? 'learn' : 'playground';
  learn?.syncChrome();
  refreshAccess();
}
updatePad();
state.changed = presetEdited();
showCustom = state.changed && Boolean(state.custom);
syncPresetOptions();
refreshValues(state.values);
// 실험실은 자유 연주 화면 초기화가 다 끝난 뒤에 만든다(REV-07).
learn = createLearn({
  engine, kit, board, hub, allow, reducedMotion, lfoValue, swap, startNote, stopNote, stopAll, stopSequence, startSequence, importPatch,
  awaken: () => awaken(audioEpoch), startPreview,
  apply: values => refreshValues(values),
  noteSent: id => Boolean(held.get(id)?.sent),
  heldCount: () => held.size,
  sequenceRunning: () => Boolean(sequence || pendingSequence),
  selectPattern(id) {
    const i = patterns.findIndex(pattern => pattern.id === id);
    if (i >= 0) { patternMenu.selectedIndex = i; state.pattern = i; showTempo(); }
  },
  getFreeState: () => freeState
});
window.addEventListener('hashchange',route);
route();
refreshAccess();
startPreview();
reducedMotion.addEventListener('change', () => { if (!live) startPreview(); redraw(); });
