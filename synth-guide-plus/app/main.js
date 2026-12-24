import { AudioEngine, pcm16Wave } from '../audio/output.js';
import { clamp } from '../audio/parameters.js';
import { lfoValue } from '../audio/synth-dsp.js';
import { keptSound, padPosition, patterns, presets, suggestedPattern, xyValue } from './library.js';
import * as storage from './storage.js';
import { createGuess } from './guess.js';
import { closeHelp, controlName, drawGraphs, makeBoard, readableValue } from '../ui/panels.js';
import { loadFonts } from '../ui/fonts.js';
import { makeGlow } from '../ui/glow.js';
import { makeGuide } from '../ui/guide.js';
import { noteLabel, useKeyboard } from '../ui/keyboard.js';
import { createLearn } from '../learn/controller.js';
import { K } from '../learn/curriculum.js';

const $ = id => document.getElementById(id);
const board = $('board'), status = $('app-status'), contents = $('contents');
const hub = window.Classroom;
let ready = Boolean(hub?.teacher);
let state = storage.restore(), saveTimer, switching = false, audioEpoch = 0;
let focusedXY = false, xyPointer = null, live = null, graphFrame = 0;
let sequence = null, generation = 0, pendingSequence = false, clockFrame = 0;
let capture = null, pendingRecord = false, recordId = 0, lastURL = '', listening;
const defaultNote = 55, auditionId = 'listen-once';
let currentNote = null, lastKeyboardNote = defaultNote, audition = null;
// 실험실에 있는 동안 자유 연주의 상태는 freeState에 보관한다.
let learn = null, freeState = null, keptSounds = [];
let ring = null, ringShown = 0;
let lastTelemetry = -Infinity, previewWatch = 0, previewFrame = 0, previewClock = 0;
const preview = { lfo_phase:0, lfo_value:0, lfo_next:.65, held:-.4 };
const held = new Map();
function allow() {
  return ready && !document.hidden && !document.querySelector('.cr-veil') && !contents.open && !switching;
}
const freeAllowed = () => allow() && !learn?.active;
function blockedFocus(target) {
  const selector = 'input,select,textarea,[contenteditable]:not([contenteditable=false]),[role=dialog],[role=alertdialog],dialog';
  return document.body.dataset.stage || document.querySelector('.qd-pop:not([hidden])')
    || target?.closest?.(selector) || document.activeElement?.closest(selector);
}
const kit = makeBoard(board, setControl, freeAllowed, key => state.baseline[key], {
  begin() { if (audition && !audition.sent) stopAudition(); },
  end: listenOnce
}, () => releaseHeld());
const recToggle = $('record-toggle');
const keyboard = useKeyboard(startNote, stopNote, freeAllowed, blockedFocus);
const presetMenu = $('presets'), patternMenu = $('patterns'), pad = $('xy');
const padSurface = pad.querySelector('.xy-surface');
const glow = makeGlow($('lights'), $('xy-light'), redraw), padEdge = 12;      // 패드 가장자리에서 점이 잘리지 않게 두는 여백
const padView = { x: state.xy[0], y: 1 - state.xy[1], rx: 0, ry: 0 };
let padFrame = 0;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const engine = new AudioEngine(updateTelemetry, recordMessage);
const guide = makeGuide({
  read: () => state, allow: freeAllowed, save,
  hasKept: () => keptSounds.length > 0, melodyPlaying: () => Boolean(sequence?.hasTones),
  focusFilter, focusSound() {
    presetMenu.focus({ preventScroll: true });
    presetMenu.scrollIntoView({ block: 'center', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }
});

function refreshAccess() {
  const chip = document.querySelector('body > .cr-chip');
  if (chip) $('session-state').append(chip);
  const permitted = allow();
  const lostAccess = !permitted && !board.inert;
  board.inert = $('play-guide').inert = !permitted;
  if (lostAccess) stopAll();
  const dock = $('learn');
  if (dock) dock.inert = board.inert;
  const stage = $('learn-stage');
  if (stage) stage.inert = board.inert;
  if (switching) return;
  if (!ready) status.textContent = '연주를 시작하려면 먼저 학생 정보를 확인해요.';
  else if (learn?.active) status.textContent = learn.status();
  else status.textContent = '';
}
if (hub?.ready) hub.ready.then(() => { ready = true; refreshAccess(); });
else status.textContent = '학습지 모음에서 이 화면을 다시 열어 주세요.';
const accessObserver = new MutationObserver(refreshAccess);
accessObserver.observe(document.body, { childList: true });
accessObserver.observe(contents, { attributes: true, attributeFilter: ['open'] });

// 빛 무대가 열려 있으면 보드가 보이지 않으니 그리지 않는다.
function redraw() {
  if (graphFrame || document.body.dataset.stage) return;
  graphFrame = requestAnimationFrame(() => {
    graphFrame = 0;
    const calm = reducedMotion.matches;
    drawGraphs(kit.drawings, state.values, live, previewFrame ? preview : null, calm);
    glow.paint(state.values, live, currentNote ?? lastKeyboardNote, padEdge, calm);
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
  if (!document.body.dataset.stage) for (const [id, source] of [
    ['oscillator_pulse_width','pulse_width'], ['oscillator_pitch_offset','pitch_offset'],
    ['filter_frequency','filter_frequency'], ['amplitude','amplitude'], ['lfo_frequency','lfo_frequency']
  ]) {
    kit.sliders.get(id).modulate(data[source]);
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
  if (switching || learn?.active) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = 0;
    storage.write(state);
  },500);
}
function findSound(id) { return keptSounds.find(sound => sound.id === id) ?? presets.find(sound => sound.id === id); }
function activePreset() { return findSound(state.base) ?? presets[0]; }
// The preset's pad mapping, minus the parameters the student set by hand.
function activeMapping() {
  const { mapping } = activePreset();
  const keep = axis => axis.filter(([id]) => !state.unmapped.includes(id));
  return { x:keep(mapping.x), y:keep(mapping.y) };
}
// 점과 빛은 손가락을 조금 늦게 따라오고, 누르고 있는 동안 판이 그쪽으로 기운다.
function paintPad() {
  padFrame = 0;
  const x = state.xy[0], y = 1 - state.xy[1], still = reducedMotion.matches;
  const tilt = !still && (xyPointer !== null || focusedXY) ? 8.5 : 0;
  const target = { x, y, rx: (y * 2 - 1) * tilt, ry: (1 - x * 2) * tilt };
  let moving = false;
  for (const key of Object.keys(target)) {
    const delta = target[key] - padView[key];
    if (still || Math.abs(delta) < (key.length === 1 ? .0005 : .02)) padView[key] = target[key];
    else {
      padView[key] += delta / 5;
      moving = true;
    }
  }
  padSurface.style.setProperty('--point-x', padEdge + padView.x * (pad.clientWidth - 2 * padEdge) + 'px');
  padSurface.style.setProperty('--point-y', padEdge + padView.y * (pad.clientHeight - 2 * padEdge) + 'px');
  padSurface.style.setProperty('--rx', padView.rx + 'deg');
  padSurface.style.setProperty('--ry', padView.ry + 'deg');
  if (moving) requestPad();
}
function requestPad() { if (!padFrame && !document.body.dataset.stage) padFrame = requestAnimationFrame(paintPad); }
new ResizeObserver(requestPad).observe(pad);

function updatePad() {
  requestPad();
  const mapping = activeMapping();
  const label = (axis, id, direction) => direction + ' · ' + controlName(id) + (axis.length ? '' : ' 연결 없음');
  const x = label(mapping.x, K.cut, '가로'), y = label(mapping.y, K.res, '세로');
  $('xy-x').textContent = x;
  $('xy-y').textContent = y;
  pad.title = 'XY 패드. ' + x + ', ' + y + '. 방향키로 옮기고 스페이스바로 연주해요.';
  pad.setAttribute('aria-label', pad.title);
  const disconnected = !mapping.x.length || !mapping.y.length;
  $('xy-reconnect').hidden = !disconnected;
  if (disconnected) pad.setAttribute('aria-describedby', 'xy-reconnect');
  else pad.removeAttribute('aria-describedby');
}

function refreshSoundList() {
  keptSounds = (learn?.kept() ?? []).map(keptSound);
  presetMenu.replaceChildren();
  if (keptSounds.length) {
    const mine = document.createElement('optgroup');
    mine.label = '내가 만든 소리';
    mine.append(...keptSounds.map(sound => new Option(sound.name, sound.id)));
    presetMenu.append(mine);
  }
  for (const sound of presets) presetMenu.add(new Option(sound.name, sound.id));
  if (state.custom && !findSound(state.custom.base)) {
    state.custom = null;
    state.showCustom = false;
  }
  const latest = !state.soundTouched && keptSounds.at(-1);
  if (latest && (latest.id !== state.base || Object.keys(latest.params).some(id => latest.params[id] !== state.baseline[id]))) {
    applyPreset(latest.id);
  } else if (!findSound(state.base)) {
    applyPreset(presets[0].id);
  }
}
function syncPresetOptions() {
  const option = presetMenu.querySelector('option[value=custom]');
  if (state.custom && !option) presetMenu.add(new Option('내가 바꾼 소리','custom'));
  if (!state.custom) option?.remove();
  presetMenu.value = state.showCustom && state.custom ? 'custom' : state.base;
  const reset = $('preset-reset');
  reset.disabled = !state.changed && !state.unmapped.length;
  reset.title = activePreset().name + '의 처음 소리로 돌아가요.';
}
function changedControls() {
  return Object.keys(state.values).filter(id => Math.abs(state.values[id] - state.baseline[id]) > 1e-9);
}
function showSoundInfo() {
  const sound = activePreset();
  $('sound-part').textContent = sound.part;
  $('sound-part').dataset.part = sound.part;
  $('sound-how').textContent = sound.how;
  $('sound-try-text').textContent = sound.tryText;
  showChanges(changedControls());
}
function showChanges(changes) {
  const edited = changes.length > 0;
  $('sound-how-title').textContent = edited ? '처음엔 이렇게 만들었어요' : '이 소리는 이렇게 만들었어요';
  const summary = $('sound-changes');
  summary.hidden = !edited;
  if (edited) {
    const details = changes.slice(0, 3).map(id =>
      controlName(id) + ' ' + readableValue(id, state.baseline[id]) + ' → ' + readableValue(id, state.values[id]));
    summary.textContent = '내가 바꾼 것: ' + details.join(', ')
      + (changes.length > 3 ? ' 외 ' + (changes.length - 3) + '개' : '');
  } else summary.textContent = '';
}
function refreshValues(values) {
  for (const [id,value] of Object.entries(values)) {
    kit.sliders.get(id)?.update(value);
  }
  kit.link(state.values);
  engine.send({ type:'params', values });
  redraw();
}
function edit(values, byHand = false) {
  for (const [id, value] of Object.entries(values)) {
    const previous = state.values[id];
    state.values[id] = value;
    if (Math.abs(previous - value) > 1e-9) state.soundTouched = true;
    guide.adjusted(id, previous, value, byHand);
  }
  const changes = changedControls();
  state.changed = changes.length > 0;
  state.custom = state.changed
    ? { base:state.base, values:{ ...state.values }, xy:[...state.xy], unmapped:[...state.unmapped] }
    : state.custom?.base === state.base ? null : state.custom;
  if (!state.custom) state.showCustom = false;
  syncPresetOptions();
  showChanges(changes);
  refreshValues(values);
  save();
}
// A slider moved by hand (drag, click, keys, double-click) leaves the XY pad,
// so a later pad touch cannot overwrite what the student set.
function setControl(id,value) {
  if (!freeAllowed() || Math.abs(state.values[id] - value) < 1e-9) return;
  const { x, y } = activeMapping();
  if ([...x, ...y].some(([mapped]) => mapped === id)) {
    state.unmapped = [...state.unmapped, id];
    updatePad();
  }
  edit({ [id]:value }, true);
}
function applyPreset(id, reset = false) {
  if (learn?.active) return;
  stopAudition();
  if (id === 'custom' && state.custom) {
    const previousBase = state.base;
    state.base = state.custom.base;
    if (state.base !== previousBase) state.baseline = { ...activePreset().params };
    state.values = { ...state.custom.values };
    state.xy = [...state.custom.xy];
    state.unmapped = [...(state.custom.unmapped ?? [])];
    state.changed = changedControls().length > 0;
    state.showCustom = true;
  } else {
    const patch = findSound(id) ?? presets[0];
    if (!reset || patch.id !== state.base) state.baseline = { ...patch.params };
    state.base = patch.id;
    state.values = { ...state.baseline };
    state.xy = padPosition(state.values);
    state.unmapped = [];
    state.changed = false;
    state.showCustom = false;
    if (reset && state.custom?.base === patch.id) state.custom = null;
  }
  live = null;
  if (!reset && !state.patternTouched) setPattern(suggestedPattern(state.base));
  guide.resetSound();
  updatePad();
  syncPresetOptions();
  showSoundInfo();
  refreshValues(state.values);
  if (!switching) save();
}
function movePad(x,y) {
  state.xy = [clamp(x),clamp(y)];
  requestPad();
  const mapping = activeMapping();
  const patch = {};
  for (const [coordinate, axis] of [[state.xy[0],mapping.x],[state.xy[1],mapping.y]]) {
    for (const [id,low,high] of axis) {
      patch[id] = xyValue(id,low,high,coordinate);
    }
  }
  edit(patch);
}

// iPad: 손가락을 '떼는' 순간부터 소리가 허락된다. 자고 있으면 두드릴 때마다 다시 깨우고, 무음 스위치와 관계없이 들리게 한다.
function rouse() {
  const context = engine.context;
  if (context && context.state !== 'running' && allow()) context.resume?.().catch(() => {});
}
for (const type of ['pointerup','touchend','click','keydown']) document.addEventListener(type,rouse,{ passive:true,capture:true });
async function awaken(epoch) {
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* 지원하지 않는 기기는 그대로 */ }
  await engine.start();
  if (epoch !== audioEpoch || !allow()) return false;
  engine.enable();
  refreshAccess();
  return true;
}
function audioError() { status.textContent = '소리를 시작할 수 없어요. 페이지를 다시 열고 한 번 더 눌러 보세요.'; }
function canListen() {
  return freeAllowed() && !sequence && !pendingSequence && !held.size && currentNote === null
    && !capture && !pendingRecord && (!listening || listening.paused);
}
function stopAudition() {
  if (!audition) return;
  clearTimeout(audition.timer);
  if (audition.sent) engine.send({ type: 'off', id: auditionId });
  audition = null;
}
// 실험실에서 만든 소리를 들었다고 놀이 안내에 알린다.
function heardKept() { if (keptSounds.some(sound => sound.id === state.base)) guide.heardKept(); }
async function listenOnce(delay = 0) {
  if (audition?.sent || !canListen()) return;
  stopAudition();
  const sample = audition = { sent: false, timer: 0 };
  const startAt = performance.now() + delay;
  try {
    // Unlock audio inside the gesture, then wait for keyboard adjustments to settle.
    const awake = await awaken(audioEpoch);
    if (audition !== sample) return;
    if (!awake) { stopAudition(); return; }
    const play = () => {
      if (audition !== sample) return;
      if (!canListen()) { stopAudition(); return; }
      engine.send({ type: 'params', values: state.values });
      engine.send({ type: 'on', id: auditionId, note: defaultNote });
      sample.sent = true;
      heardKept();
      sample.timer = setTimeout(stopAudition, 2000);
    };
    if (delay) sample.timer = setTimeout(play, Math.max(0, startAt - performance.now()));
    else play();
  } catch {
    if (audition === sample) {
      stopAudition();
      if (freeAllowed()) audioError();
    }
  }
}

const xyKey = 'xy:key';
async function startNote(id,note) {
  if (!freeAllowed()) return;
  stopAudition();
  const fromKeyboard = !id.startsWith('xy:');
  // A key played over a held pad takes the voice and remembers that pitch for the next pad touch.
  if (fromKeyboard) {
    lastKeyboardNote = note;
    for (const padId of ['xy:pointer', xyKey]) if (held.has(padId)) stopNote(padId);
  }
  const intent = { note, sent:held.get(id)?.sent ?? false };
  held.set(id,intent);
  const epoch = audioEpoch;
  try {
    if (!await awaken(epoch)) return;
    // The very first tap can be over before the sound is ready: play it short.
    const late = held.get(id) !== intent;
    if (late && (!intent.ended || held.size)) return;
    if (!live) engine.send({ type:'params', values:state.values });
    engine.send({ type:'on', id, note });
    if (fromKeyboard) heardKept();
    if (late) {
      setTimeout(() => { if (epoch === audioEpoch && !held.has(id)) engine.send({ type:'off', id }); }, 180);
      return;
    }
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
  else if (entry) entry.ended = true;
}
function updatePadEngagement() {
  const engaged = xyPointer !== null || focusedXY;
  pad.classList.toggle('engaged',engaged);
  pad.classList.toggle('playing',engaged || currentNote !== null);
  requestPad();
}
pad.addEventListener('pointerdown', event => {
  if (!freeAllowed() || event.button !== 0 || xyPointer !== null) return;
  pad.setPointerCapture(event.pointerId);
  xyPointer = event.pointerId;
  updatePadEngagement();
  pointerPad(event);
  startNote('xy:pointer', lastKeyboardNote);
});
function pointerPad(event) {
  if (event.pointerId !== xyPointer || !freeAllowed()) return;
  const box = pad.getBoundingClientRect();
  movePad((event.clientX-box.left-padEdge)/(box.width-2*padEdge),1-(event.clientY-box.top-padEdge)/(box.height-2*padEdge));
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
  if (!freeAllowed()) return;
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
    startNote(xyKey, lastKeyboardNote);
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
  button.title = running ? '가락 멈추기' : '가락 재생';
  button.setAttribute('aria-label', button.title);
  $('sequence-icon').querySelector('path').setAttribute('d', running ? 'M7 7h10v10H7z' : 'M8 5v14l12-7z');
  if (!running) {
    ring = null;
    ringShown = 0;
    $('sequence-ring').setAttribute('stroke-dashoffset','1');
  }
  if (!freeState && !learn?.active) guide.render();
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
  if (!freeAllowed()) return;
  stopAudition();
  pendingSequence = true;
  const token = ++generation;
  try {
    if (!await awaken(audioEpoch) || token !== generation) return;
    engine.send({ type:'params',values:state.values });
    const pattern = selectedPattern();
    sequence = { start:null, duration:pattern.beats*60/pattern.bpm, hasTones:pattern.notes.length > 0 };
    ring = null;
    ringShown = 0;
    engine.send({ type:'sequence', pattern, token });
    sequenceState(true);
    if (sequence.hasTones) heardKept();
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
    return true;
  } catch { if (token === generation) stopSequence(); audioError(); }
  finally { if (token === generation) pendingSequence = false; }
}

function recordState(running, seconds = 0) {
  recToggle.setAttribute('aria-pressed',String(running));
  $('listen-once').disabled = $('guess-listen').disabled = running;
  recToggle.title = running ? '녹음 끝내기' : '녹음 시작';
  recToggle.setAttribute('aria-label', recToggle.title);
  $('record-time').textContent = running ? Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2,'0') : '';
}
function pausePreview() {
  listening?.pause();
  $('record-preview').setAttribute('aria-pressed','false');
  $('record-preview').textContent = '미리 듣기';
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
  if (!freeAllowed()) return;
  stopAudition();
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
  if (capture?.id === id) {
    // Give the audio thread time to flush its last block. It never answers when
    // the sink has stalled or was suspended, and recording must not stay locked.
    capture.timer = setTimeout(() => {
      if (capture?.id === id) finishRecording(capped ? engine.context.sampleRate * 60 : capture.chunks.reduce((sum,chunk) => sum + chunk.length,0));
    }, capped ? 180 : 700);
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
  if (recording.download && allow()) {
    if (recording.chunks.some(chunk => chunk.some(sample => Math.abs(sample) > .0001))) guide.recorded();
    download.click();
  }
}

function stopAll() {
  audioEpoch++;
  stopAudition();
  kit.cancelGestures();
  keyboard.releaseAll();
  if (xyPointer !== null && pad.hasPointerCapture(xyPointer)) pad.releasePointerCapture(xyPointer);
  xyPointer = null;
  focusedXY = false;
  pad.classList.remove('playing','engaged');
  requestPad();
  held.clear();
  stopSequence();
  stopRecord(false);
  pausePreview();
  learn?.stop();
  engine.silence();
  live = null;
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
  if (freeState) freeState = storage.initial();
  else state = storage.initial();
  keyboard.reset();
  lastKeyboardNote = defaultNote;
  if (!learn?.active) {
    restoreBoard();
    guide.resetSound();
  }
  refreshAccess();
});
document.addEventListener('visibilitychange', refreshAccess);
// Lets go of every note a hand is holding: keys, screen keys and the pad.
function releaseHeld() {
  stopAudition();
  kit.cancelGestures();
  keyboard.releaseAll();
  for (const id of [...held.keys()]) stopNote(id);
  if (xyPointer !== null && pad.hasPointerCapture(xyPointer)) pad.releasePointerCapture(xyPointer);
  xyPointer = null;
  focusedXY = false;
  pad.classList.remove('playing','engaged');
  requestPad();
}
window.addEventListener('blur', () => { releaseHeld(); learn?.release(); });
window.addEventListener('pagehide', () => {
  if (!switching && saveTimer && !learn?.active) {
    clearTimeout(saveTimer);
    storage.write(state);
  }
  stopAll();
});

const hasDrums = pattern => pattern.drums.some(hits => hits.length);
patterns.forEach(pattern => patternMenu.add(new Option(pattern.name, pattern.id)));
function selectedPattern() { return patterns.find(pattern => pattern.id === state.pattern) ?? patterns[0]; }
function showTempo() {
  const pattern = selectedPattern();
  const hasTones = pattern.notes.length > 0;
  $('pattern-tempo').textContent = '1분에 ' + pattern.bpm + '박' + (!hasTones ? ' · 손잡이를 옮겨도 드럼 소리는 그대로예요' : hasDrums(pattern) ? ' · 드럼도 나와요' : '');
}
function setPattern(id) {
  if (state.pattern === id) return;
  state.pattern = patternMenu.value = id;
  showTempo();
  if (sequence || pendingSequence) { stopSequence(); startSequence(); }
}
async function focusFilter() {
  if (!sequence?.hasTones) {
    if (sequence || pendingSequence) stopSequence();
    if (!selectedPattern().notes.length) {
      setPattern(suggestedPattern(state.base));
      save();
    }
    if (!await startSequence()) return;
  }
  if (freeAllowed()) focusControl(K.cut);
}
function focusControl(id) {
  kit.highlight(id, reducedMotion.matches ? 'instant' : 'smooth');
}
function restoreBoard() {
  refreshSoundList();
  guess.reset();
  state.changed = changedControls().length > 0;
  patternMenu.value = state.pattern;
  showTempo();
  updatePad();
  syncPresetOptions();
  showSoundInfo();
  guide.render();
  refreshValues(state.values);
}
$('sound-try').addEventListener('click', () => {
  if (!allow()) return;
  const { tryParam } = activePreset();
  guide.tryControl(tryParam);
  focusControl(tryParam);
});
presetMenu.addEventListener('change', () => {
  if (!freeAllowed()) return;
  state.soundTouched = true;
  applyPreset(presetMenu.value);
  guess.chosen(state.showCustom);
});
const guess = createGuess({
  $, sound: activePreset, isOn: () => state.guess, turn: on => { state.guess = on; save(); }, listen: hearOnce, allowed: freeAllowed
});
$('preset-reset').addEventListener('click',() => { if (allow()) applyPreset(state.base,true); });
patternMenu.addEventListener('change', () => {
  if (!freeAllowed()) return;
  state.patternTouched = true;
  setPattern(patternMenu.value);
  save();
});
// 가락이나 녹음한 소리가 나오는 중이면 그것을 멈추고 들려준다(녹음하는 동안에는 단추를 쉬게 한다).
// 가락이나 녹음이 울리고 있으면 멈추고 한 번 들려준다.
function hearOnce() {
  if (!freeAllowed()) return;
  if (listening && !listening.paused) pausePreview();
  // 멈춘 가락의 음이 가라앉은 다음에 들려준다(그 전에는 아직 울리는 음이 있다고 여겨 듣기가 취소된다).
  if (sequence || pendingSequence) { stopSequence(); setTimeout(listenOnce, 120); }
  else listenOnce();
}
$('listen-once').addEventListener('click', hearOnce);
$('sequence-toggle').addEventListener('click',() => {
  if (sequence || pendingSequence) stopSequence();
  else startSequence();
});
recToggle.addEventListener('click',() => {
  if (pendingRecord || capture) stopRecord();
  else startRecord();
});
$('record-preview').addEventListener('click',async () => {
  if (!freeAllowed() || !lastURL || capture) return;
  if (listening && !listening.paused) { pausePreview(); return; }
  stopAudition();
  if (!listening) {
    listening = new Audio(lastURL);
    listening.addEventListener('ended',pausePreview);
  }
  try {
    await listening.play();
    $('record-preview').setAttribute('aria-pressed','true');
    $('record-preview').textContent = '미리 듣기 멈추기';
  } catch { status.textContent = '녹음을 재생하지 못했어요. WAV 파일을 저장해 열어 보세요.'; }
});
$('menu-button').addEventListener('click',() => {
  closeHelp(false);
  contents.showModal();
  refreshAccess();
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
    freeState ??= state;
    state = session;
  } else if (freeState) {
    state = freeState;
    freeState = null;
  }
  live = null;
  refreshValues(state.values);
}
// 실험실에서 만든 소리를 자유 연주 공간으로 가져온다.
function importPatch(id) {
  if (learn?.active) {
    history.replaceState(null,'',location.pathname + location.search + '#/ko/playground');
    route();
  }
  if (keptSounds.some(sound => sound.id === id)) {
    state.soundTouched = true;
    applyPreset(id);
  }
}
// 주소에 화면이 적혀 있지 않으면 소리 실험실(하던 단계)로 연다. 옛 주소 #/ko/learn/r1~r4는 자유 연주로 보낸다.
function route() {
  const free = /^#\/ko\/(?:playground|learn\/r\d+)$/i.test(location.hash);
  closeHelp();
  if (contents.open) contents.close();
  if (!free && learn) {
    if (!learn.active) swap(learn.session());
    learn.enter(/^#\/ko\/learn\/(a\d{1,2})$/i.exec(location.hash)?.[1].toLowerCase() ?? null);
  } else {
    if (learn?.active) { learn.leave(); swap(null); }
    if (location.hash !== '#/ko/playground') history.replaceState(null,'',location.pathname + location.search + '#/ko/playground');
    restoreBoard();
  }
  document.body.dataset.mode = learn?.active ? 'learn' : 'playground';
  learn?.syncChrome();
  refreshAccess();
}
// 실험실은 자유 연주 화면 초기화가 다 끝난 뒤에 만든다(REV-07).
learn = createLearn({
  engine, hub, allow, stopAll, importPatch, startPreview,
  awaken: () => awaken(audioEpoch),
  apply: values => refreshValues(values)
});
window.addEventListener('hashchange',route);
route();
refreshAccess();
startPreview();
reducedMotion.addEventListener('change', () => { if (!live) startPreview(); requestPad(); redraw(); });
loadFonts();
