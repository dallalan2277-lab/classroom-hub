/*
 * learn/session.js — 소리 실험실 학습 진도 저장 · 진도 규칙 · 제출 묶음 · 가져오기 백업
 *
 * - 저장 키는 'synth_plus_learn_v1' 하나. 교사 모드(?교사)에서는 classroom.js가 localStorage 이름 앞에
 *   'teacher:'를 자동으로 붙이므로 여기서는 따로 처리하지 않는다.
 * - 자유 연주 공간의 'synth_plus_state'·'synth_plus_state_original'은 이 파일에서 절대 읽거나 쓰지 않는다.
 * - 쓰기는 update()만 한다(300 ms 디바운스, 최대 1.5초 안에는 반드시 씀). 손잡이를 움직일 때마다 쓰지 않는다.
 * - 학생 교대(classroom:switch) 때 clear()를 부르면 대기 중인 쓰기를 취소하고 쓰기 잠금을 건다(REV-07 라).
 *   잠금은 새로 고침 전까지 풀리지 않으므로, 교대 직후 다른 코드가 update()/flush()를 불러도 키가 되살아나지 않는다.
 * - localStorage가 막힌 환경(시크릿 모드·저장 차단)에서도 예외 없이 메모리만으로 동작한다.
 * - 자동 확인 결과(missions[id].auto)와 자기 점검(missions[id].self)은 칸이 따로이고 어디서도 합치지 않는다.
 *
 * 쓰는 법(controller.js):
 *   import * as session from './session.js';
 *   const save = session.load();
 *   session.update(s => session.recordCheck(s, 'C03', judgeResult));
 *   session.update(s => session.markDone(s, 'a04'));
 *   const res = await Classroom.submit(session.submitPayload(session.current()));
 */

export const STORAGE_KEY = 'synth_plus_learn_v1';
export const VERSION = 1;
export const CORE_ORDER = ['a01', 'a02', 'a03', 'a04', 'a05', 'a06', 'a07'];
export const RECIPE_IDS = ['r1', 'r2', 'r3', 'r4'];
export const MISSION_IDS = ['M1', 'M2', 'M3'];
/** 자동 확인 10개의 순서(wrong 목록도 이 순서). */
export const CHECK_ORDER = ['C01-1', 'C01-2', 'C01-3', 'C02', 'C03', 'C04', 'M1', 'M2', 'M3', 'MAP'];
export const TOTAL = 10;
export const DEBOUNCE_MS = 300;
export const MAX_WAIT_MS = 1500;
export const SENTENCE_MAX = 200;
/** C01 문항당 시도 한도(그 뒤 정답과 단서 공개 → 그 문항은 끝난 것으로 봄, Phase 2 C01). */
export const C01_MAX_TRIES = 2;

/** 확인 → 그 확인이 속한 단계. */
const CHECK_STEP = { C01: 'a02', C02: 'a03', C03: 'a04', C04: 'a05', M1: 'a06', M2: 'a06', M3: 'a06', MAP: 'a07' };
const ALL_STEPS = CORE_ORDER.concat(RECIPE_IDS);
const MISSION_NAME = { M1: '목표 1', M2: '목표 2', M3: '목표 3' };

/* ---------- 한국어 표시 이름 (제출 칸용, 모르는 값은 그대로 보임) ---------- */
const SOURCE_KO = { pulse: '사각파', square: '사각파', saw: '톱니파', sawtooth: '톱니파', noise: '잡음' };
const DIAG_KO = { bright: '밝기', tonal: '음높이 또렷함', attack: '시작', tail: '여운', move: '움직임' };
const TRAIT_KO = {
  dark: '어두움', pitched: '음높이 또렷', noisy: '쉬익(음높이 없음)', home: '기준음 유지',
  slow: '서서히 시작', longTail: '긴 여운', tail: '긴 여운', attack: '서서히 시작',
  siren: '사이렌 움직임', tremble: '빠른 떨림', vibrato: '빠른 떨림', move: '움직임', bright: '밝음',
  base: '기준음 근처', held: '누르는 동안 유지', quiet: '너무 작음',
};
const PREDICT_KO = { slower: '느려진다', slow: '느려진다', faster: '빨라진다', fast: '빨라진다', same: '그대로다' };
const SELF_KO = ['아직 달라요', '비슷해요', '거의 같아요'];

/* ---------- 내부 상태 ---------- */
let current = null;          // 메모리 속 LearnSave
let timer = null;            // 디바운스 타이머
let firstPendingAt = 0;      // 이번 묶음의 첫 변경 시각(최대 대기용)
let lockedForSwitch = false; // REV-07(라): clear() 뒤 새로 고침 전까지 쓰기 금지
let memoryOnly = false;      // localStorage를 쓸 수 없으면 true

/* ---------- 저장소 안전 접근 ---------- */
function store() {
  try {
    const ls = globalThis.localStorage;
    return ls && typeof ls.getItem === 'function' ? ls : null;
  } catch (e) { return null; }
}
function readRaw() {
  const ls = store();
  if (!ls) { memoryOnly = true; return null; }
  try { return ls.getItem(STORAGE_KEY); } catch (e) { memoryOnly = true; return null; }
}
function writeRaw(text) {
  const ls = store();
  if (!ls) { memoryOnly = true; return false; }
  try { ls.setItem(STORAGE_KEY, text); return true; } catch (e) { memoryOnly = true; return false; }
}
function removeRaw() {
  const ls = store();
  if (!ls) return false;
  try { ls.removeItem(STORAGE_KEY); return true; } catch (e) { return false; }
}
function now() { return Date.now(); }
function clone(v) {
  if (v === undefined) return undefined;
  try { return JSON.parse(JSON.stringify(v)); } catch (e) { return null; }
}
function isObj(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
function isStep(id) { return typeof id === 'string' && ALL_STEPS.includes(id); }
function coreIndex(id) { return CORE_ORDER.indexOf(id); }

/* ---------- 모양 ---------- */
function emptyMission() {
  return { diag: [], auto: null, self: null, tries: 0, hints: 0, ab: 0, patch: null };
}

/** 깨끗한 초기 LearnSave. */
export function initialSave() {
  return {
    version: VERSION,
    step: 'a01',          // 가장 멀리 간 단계
    at: 'a01',            // 지금 보고 있는 단계
    started: now(),
    done: {},
    checks: {},           // C01 · C02 · C03 · C04
    predict: {},          // { A04: 'slower' } 첫 예측(비채점)
    missions: {},         // M1 · M2 · M3
    map: null,            // { ok, tries }
    sentence: '',
    hints: {},            // { a02: 1, … } 단계 힌트 사용 수(선택, 미션 힌트는 missions[id].hints)
    recipesOpen: false,   // 선택 심화 r1~r4를 교사가 명시적으로 열었을 때
    submitted: null,      // 마지막 제출 시각(다시 제출 가능)
    importBackup: null,   // 1.7절 D7: 가져오기 전 자유 연주 상태
  };
}

/** 깨진 칸은 버리고 알맞은 칸만 남긴다(모르는 칸은 버림). */
function normalize(raw) {
  const s = initialSave();
  if (!isObj(raw) || raw.version !== VERSION) return s;
  if (isStep(raw.step) && coreIndex(raw.step) >= 0) s.step = raw.step;
  if (isStep(raw.at)) s.at = raw.at;
  if (typeof raw.started === 'number' && isFinite(raw.started)) s.started = raw.started;
  if (isObj(raw.done)) for (const k of ALL_STEPS) if (raw.done[k] === true) s.done[k] = true;
  if (isObj(raw.checks)) for (const k of ['C01', 'C02', 'C03', 'C04']) if (isObj(raw.checks[k])) s.checks[k] = raw.checks[k];
  if (isObj(raw.predict)) for (const k of Object.keys(raw.predict)) {
    if (typeof raw.predict[k] === 'string') s.predict[k] = raw.predict[k].slice(0, 40);
  }
  if (isObj(raw.missions)) for (const m of MISSION_IDS) {
    const r = raw.missions[m];
    if (!isObj(r)) continue;
    const e = emptyMission();
    if (Array.isArray(r.diag)) e.diag = r.diag.filter(x => typeof x === 'string').slice(0, 10);
    if (isObj(r.auto)) e.auto = r.auto;
    if (r.self === 0 || r.self === 1 || r.self === 2) e.self = r.self;
    for (const k of ['tries', 'hints', 'ab']) if (Number.isFinite(r[k]) && r[k] >= 0) e[k] = Math.floor(r[k]);
    if (isObj(r.patch)) e.patch = r.patch;
    s.missions[m] = e;
  }
  if (isObj(raw.map)) s.map = { ok: raw.map.ok === true, tries: Number.isFinite(raw.map.tries) ? raw.map.tries : 0 };
  if (typeof raw.sentence === 'string') s.sentence = raw.sentence.slice(0, SENTENCE_MAX);
  if (isObj(raw.hints)) for (const k of Object.keys(raw.hints)) {
    if (Number.isFinite(raw.hints[k]) && raw.hints[k] >= 0) s.hints[k] = Math.floor(raw.hints[k]);
  }
  s.recipesOpen = raw.recipesOpen === true;
  if (typeof raw.submitted === 'number') s.submitted = raw.submitted;
  if (isObj(raw.importBackup)) s.importBackup = raw.importBackup;
  // 가장 멀리 간 단계는 끝낸 단계보다 뒤일 수 없다.
  const f = furthestStep(s);
  if (coreIndex(f) > coreIndex(s.step)) s.step = f;
  return s;
}

/* ---------- 읽기 · 쓰기 ---------- */

/** localStorage에서 복원한다. 없거나 깨졌거나 version이 다르면 initialSave(). 메모리 save도 이것으로 바꾼다. */
export function load() {
  const text = readRaw();
  let raw = null;
  if (text) { try { raw = JSON.parse(text); } catch (e) { raw = null; } }
  current = normalize(raw);
  return current;
}

/** 지금 메모리 속 save(아직 안 읽었으면 load()). */
function current_() { return current || load(); }
export { current_ as current };

function writeNow() {
  if (timer !== null) { clearTimeout(timer); timer = null; }
  firstPendingAt = 0;
  if (lockedForSwitch || !current) return false;
  let text;
  try { text = JSON.stringify(current); } catch (e) { return false; }
  return writeRaw(text);
}

/**
 * 메모리 save를 고치고(fn(save)) 300 ms 디바운스로 저장한다.
 * clear() 뒤 쓰기 잠금 상태면 아무것도 하지 않는다(메모리도 고치지 않음).
 * @returns 지금 save (잠금이면 null)
 */
export function update(fn) {
  if (lockedForSwitch) return null;
  const s = current_();
  if (typeof fn === 'function') fn(s);
  if (lockedForSwitch) return null; // fn 안에서 clear()를 부른 경우
  const t = now();
  if (!firstPendingAt) firstPendingAt = t;
  if (timer !== null) clearTimeout(timer);
  const wait = Math.max(0, Math.min(DEBOUNCE_MS, firstPendingAt + MAX_WAIT_MS - t));
  timer = setTimeout(writeNow, wait);
  return s;
}

/** 대기 중인 쓰기를 바로 한다(잠금 상태면 무시). @returns 실제로 썼으면 true */
export function flush() {
  if (lockedForSwitch) {
    if (timer !== null) { clearTimeout(timer); timer = null; }
    return false;
  }
  if (timer === null) return false;
  return writeNow();
}

/** 대기 쓰기가 있는지(시험·화면 표시용). */
export function pending() { return timer !== null; }
/** localStorage를 못 써서 메모리로만 동작 중인지(화면에 "이 기기에 저장되지 않아요" 안내용). */
export function isMemoryOnly() { return memoryOnly; }
/** 쓰기 잠금 상태인지. */
export function isLocked() { return lockedForSwitch; }

/**
 * 학생 교대(classroom:switch): 대기 타이머 즉시 취소 → 쓰기 잠금 → 키 삭제 → 메모리 초기화.
 * 잠금은 새로 고침 전까지 유지된다(REV-07 라).
 */
export function clear() {
  if (timer !== null) { clearTimeout(timer); timer = null; }
  firstPendingAt = 0;
  lockedForSwitch = true;
  removeRaw();
  current = initialSave();
}

/** 단위 시험 전용: 잠금·타이머·메모리를 처음 상태로. */
export function unlockWriteForTest() {
  if (timer !== null) { clearTimeout(timer); timer = null; }
  firstPendingAt = 0;
  lockedForSwitch = false;
  memoryOnly = false;
  current = null;
}

/* ---------- 진도 규칙 ---------- */

/** 가장 멀리 도달한 필수 단계 ID(끝낸 단계의 다음 단계까지 포함, a07을 넘지 않음). */
export function furthestStep(save) {
  if (!isObj(save)) return CORE_ORDER[0];
  let i = Math.max(0, coreIndex(save.step));
  const done = isObj(save.done) ? save.done : {};
  for (let k = 0; k < CORE_ORDER.length; k++) {
    if (done[CORE_ORDER[k]] === true) i = Math.max(i, Math.min(k + 1, CORE_ORDER.length - 1));
  }
  return CORE_ORDER[i];
}

/** 선택 심화 r1~r4를 학생이 열 수 있는지(a06 끝냄 · a07 끝냄 · 교사가 명시적으로 열어 줌). */
export function recipesOpen(save, opts) {
  if (opts && opts.allowRecipes === true) return true;
  if (!isObj(save)) return false;
  const done = isObj(save.done) ? save.done : {};
  return done.a06 === true || done.a07 === true || save.recipesOpen === true;
}

/**
 * 이 단계에 들어갈 수 있는지.
 * - 교사: 알려진 모든 단계.
 * - 학생 필수 단계: 끝낸 단계 + 바로 다음 1단계(= furthestStep까지).
 * - 학생 선택 심화 r1~r4: a06을 끝냈거나(a07 포함) save.recipesOpen 또는 opts.allowRecipes일 때.
 */
export function canEnter(stepId, save, teacher = false, opts) {
  if (!isStep(stepId)) return false;
  if (teacher === true) return true;
  if (RECIPE_IDS.includes(stepId)) return recipesOpen(save, opts);
  return coreIndex(stepId) <= coreIndex(furthestStep(save));
}

/** 단계를 끝낸 것으로 표시하고 가장 멀리 간 단계를 다음 단계로 민다. 'next'로 넘어가기·확인 통과 때. */
export function markDone(save, stepId) {
  if (!isObj(save) || !isStep(stepId)) return save;
  if (!isObj(save.done)) save.done = {};
  save.done[stepId] = true;
  const f = furthestStep(save);
  if (coreIndex(f) > coreIndex(save.step)) save.step = f;
  return save;
}

/** 지금 보는 단계를 바꾼다(들어갈 수 있는지는 canEnter로 먼저 확인할 것). */
export function setAt(save, stepId) {
  if (!isObj(save) || !isStep(stepId)) return save;
  save.at = stepId;
  if (coreIndex(stepId) > coreIndex(save.step)) save.step = stepId;
  return save;
}

/* ---------- 확인 기록 ---------- */

function passOf(payload) {
  if (payload === true) return true;
  if (!isObj(payload)) return false;
  if (typeof payload.pass === 'boolean') return payload.pass;
  if (typeof payload.ok === 'boolean') return payload.ok;
  if (isObj(payload.result) && typeof payload.result.pass === 'boolean') return payload.result.pass;
  return false;
}
/** 판정할 수 없는 결과(너무 작음·렌더 실패)는 ✗가 아니라 기록하지 않는다(Phase 3 3.6). */
function unavailable(payload) {
  if (payload === null || payload === undefined) return true;
  if (!isObj(payload)) return false;
  return payload.unavailable === true || (isObj(payload.result) && payload.result.unavailable === true);
}
function resultOf(payload) {
  if (!isObj(payload)) return { pass: payload === true };
  return isObj(payload.result) ? payload.result : payload;
}
function c01Index(payload) {
  if (Number.isInteger(payload.index) && payload.index >= 0 && payload.index < 3) return payload.index;
  if (Number.isInteger(payload.item) && payload.item >= 1 && payload.item <= 3) return payload.item - 1;
  const m = typeof payload.id === 'string' && /^C01-([123])$/.exec(payload.id);
  return m ? Number(m[1]) - 1 : -1;
}
function ensureC01(save) {
  let c = save.checks.C01;
  if (!isObj(c)) c = save.checks.C01 = {};
  for (const k of ['first', 'final', 'items', 'tries']) {
    if (!Array.isArray(c[k]) || c[k].length !== 3) c[k] = [null, null, null];
  }
  for (let i = 0; i < 3; i++) {
    if (typeof c.items[i] !== 'boolean') c.items[i] = false;
    if (!Number.isFinite(c.tries[i])) c.tries[i] = 0;
  }
  return c;
}
function c01Finished(c) {
  for (let i = 0; i < 3; i++) if (!(c.items[i] === true || (c.final[i] !== null && c.tries[i] >= C01_MAX_TRIES))) return false;
  return true;
}

/**
 * 확인 결과를 save에 기록하고(save를 직접 고침) 단계 끝냄(done)을 갱신한다. 저장은 update()가 한다.
 *
 * payload 모양
 * - C01  한 문항: { index: 0..2 | item: 1..3 | id: 'C01-2', answer: 'saw', ok?: boolean, correct?: 'saw' }
 *        세 문항 한꺼번에: { answers: [..3], correct: [..3] }  (ok가 없으면 answer === correct로 계산)
 * - C02  { render: boolean | 판정 결과 }  와/또는  { ox: 'O' | 'X' }  — 따로 와도 된다. 통과 = render && ox === 'X'
 * - C03 · C04  판정 결과 { pass, traits, why, … } (또는 { ok })
 * - M1 · M2 · M3  판정 결과 { pass, traits, extras, star, … } (+ 선택 { patch } 통과한 소리)
 * - MAP  { ok: boolean }
 * - 판정할 수 없음({ unavailable: true } 또는 null)은 기록하지 않는다(시도 횟수에도 넣지 않음).
 *
 * 한 번 통과한 확인은 뒤에 실패해도 통과로 남는다(비평가성 학습 기록, 마지막 결과는 last에 따로).
 * missions[id].auto는 판정 결과만 담고 self(자기 점검)와는 절대 합치지 않는다.
 * @returns save
 */
export function recordCheck(save, checkId, payload) {
  if (!isObj(save)) return save;
  if (!isObj(save.checks)) save.checks = {};
  if (!isObj(save.missions)) save.missions = {};
  const step = CHECK_STEP[checkId];
  if (!step) return save;

  if (checkId === 'C01') {
    if (!isObj(payload)) return save;
    const c = ensureC01(save);
    const one = (i, answer, ok) => {
      if (typeof answer !== 'string' || !answer) return;
      if (c.first[i] === null) c.first[i] = answer;
      c.final[i] = answer;
      c.tries[i] += 1;
      if (ok) c.items[i] = true; // 맞힌 문항은 맞힌 것으로 남음
    };
    if (Array.isArray(payload.answers)) {
      for (let i = 0; i < 3; i++) {
        const a = payload.answers[i];
        const ok = Array.isArray(payload.ok) ? payload.ok[i] === true
          : Array.isArray(payload.correct) ? a === payload.correct[i] : false;
        one(i, a, ok);
      }
    } else {
      const i = c01Index(payload);
      if (i < 0) return save;
      const ok = typeof payload.ok === 'boolean' ? payload.ok
        : typeof payload.correct === 'string' ? payload.answer === payload.correct : false;
      one(i, payload.answer, ok);
    }
    c.ok = c.items.filter(Boolean).length;
    if (c01Finished(c)) markDone(save, step);
    return save;
  }

  if (checkId === 'C02') {
    if (!isObj(payload)) return save;
    let c = save.checks.C02;
    if (!isObj(c)) c = save.checks.C02 = { render: false, ox: null, oxFirst: null, ok: false, tries: 0 };
    if ('render' in payload && !unavailable(payload.render)) {
      const r = payload.render;
      const pass = typeof r === 'boolean' ? r : passOf(r);
      c.tries = (Number.isFinite(c.tries) ? c.tries : 0) + 1;
      if (pass) c.render = true;
      c.last = typeof r === 'boolean' ? { pass: r } : clone(r);
    }
    if (payload.ox === 'O' || payload.ox === 'X') {
      if (c.oxFirst === null || c.oxFirst === undefined) c.oxFirst = payload.ox;
      c.ox = payload.ox;
    }
    c.ok = c.render === true && c.ox === 'X';
    if (c.ok) markDone(save, step);
    return save;
  }

  if (checkId === 'C03' || checkId === 'C04') {
    if (unavailable(payload)) return save;
    let c = save.checks[checkId];
    if (!isObj(c)) c = save.checks[checkId] = { ok: false, tries: 0 };
    const res = resultOf(payload);
    const pass = passOf(payload);
    c.tries = (Number.isFinite(c.tries) ? c.tries : 0) + 1;
    if (pass) c.ok = true;
    if (!c.ok || pass) {
      if (isObj(res.traits)) c.traits = clone(res.traits);
      c.why = pass ? null : (res.why ?? null);
    }
    c.last = clone(res);
    if (c.ok) markDone(save, step);
    return save;
  }

  if (MISSION_IDS.includes(checkId)) {
    if (unavailable(payload)) return save;
    const m = mission(save, checkId);
    const res = resultOf(payload);
    const pass = passOf(payload);
    m.tries += 1;
    const auto = {
      pass,
      traits: isObj(res.traits) ? clone(res.traits) : {},
      extras: Array.isArray(res.extras) ? res.extras.slice(0, 10) : [],
      star: res.star === true,
      why: pass ? null : (res.why ?? null),
    };
    const hadPass = isObj(m.auto) && m.auto.pass === true;
    if (!hadPass || pass) {
      // 이미 통과했으면 도전 별은 한 번이라도 딴 것으로 남긴다.
      if (hadPass && m.auto.star === true) auto.star = true;
      m.auto = auto;
      if (pass && isObj(payload.patch)) m.patch = clone(payload.patch);
    }
    if (MISSION_IDS.every(id => isObj(save.missions[id]) && isObj(save.missions[id].auto) && save.missions[id].auto.pass === true)) {
      markDone(save, step);
    }
    return save;
  }

  if (checkId === 'MAP') {
    if (unavailable(payload)) return save;
    const prev = isObj(save.map) ? save.map : { ok: false, tries: 0 };
    const pass = passOf(payload);
    save.map = { ok: prev.ok === true || pass, tries: (Number.isFinite(prev.tries) ? prev.tries : 0) + 1 };
    if (save.map.ok) markDone(save, step);
    return save;
  }
  return save;
}

/** 미션 칸을 꺼낸다(없으면 만듦). */
export function mission(save, missionId) {
  if (!isObj(save.missions)) save.missions = {};
  let m = save.missions[missionId];
  if (!isObj(m)) m = save.missions[missionId] = emptyMission();
  for (const [k, v] of Object.entries(emptyMission())) if (!(k in m)) m[k] = v;
  return m;
}

/** 미션 진단 선택(기록만, 채점 안 함). */
export function setDiag(save, missionId, list) {
  if (!MISSION_IDS.includes(missionId)) return save;
  mission(save, missionId).diag = Array.isArray(list) ? list.filter(x => typeof x === 'string').slice(0, 10) : [];
  return save;
}
/** 자기 점검 0 아직 달라요 / 1 비슷해요 / 2 거의 같아요 / null 안 함. auto와 따로 저장. */
export function setSelf(save, missionId, value) {
  if (!MISSION_IDS.includes(missionId)) return save;
  mission(save, missionId).self = (value === 0 || value === 1 || value === 2) ? value : null;
  return save;
}
/** 미션 A/B 들은 횟수 +1. */
export function addListen(save, missionId) {
  if (!MISSION_IDS.includes(missionId)) return save;
  mission(save, missionId).ab += 1;
  return save;
}
/** 힌트 사용(미션 ID면 그 미션, 단계 ID면 save.hints[단계]). level을 주면 최댓값으로 기록. */
export function addHint(save, id, level) {
  if (MISSION_IDS.includes(id)) {
    const m = mission(save, id);
    m.hints = Number.isFinite(level) ? Math.max(m.hints, level) : m.hints + 1;
  } else if (isStep(id)) {
    if (!isObj(save.hints)) save.hints = {};
    const cur = save.hints[id] || 0;
    save.hints[id] = Number.isFinite(level) ? Math.max(cur, level) : cur + 1;
  }
  return save;
}
/** 예측 질문 첫 답만 남긴다(A04 오개념 확인용, 비채점). */
export function setPredict(save, key, value) {
  if (!isObj(save.predict)) save.predict = {};
  if (typeof value === 'string' && value && !(key in save.predict)) save.predict[key] = value.slice(0, 40);
  return save;
}
/** 오늘의 한 문장(200자까지). */
export function setSentence(save, text) {
  save.sentence = typeof text === 'string' ? text.slice(0, SENTENCE_MAX) : '';
  return save;
}
/** 제출 성공 뒤 시각을 남긴다(다시 제출 가능). */
export function markSubmitted(save, at) {
  save.submitted = Number.isFinite(at) ? at : now();
  return save;
}

/** 편의: 지금 save에 확인을 기록하고 저장 예약. */
export function record(checkId, payload) {
  return update(s => recordCheck(s, checkId, payload));
}

/* ---------- 집계 · 제출 ---------- */

/** 10개 확인 집계(REV-01). → { score, total: 10, wrong: ['C01-2', 'C02', …] } */
export function computeScore(save) {
  const s = isObj(save) ? save : {};
  const checks = isObj(s.checks) ? s.checks : {};
  const missions = isObj(s.missions) ? s.missions : {};
  const passed = {};
  const c01 = isObj(checks.C01) ? checks.C01 : {};
  for (let i = 0; i < 3; i++) passed['C01-' + (i + 1)] = Array.isArray(c01.items) && c01.items[i] === true;
  const c02 = isObj(checks.C02) ? checks.C02 : {};
  passed.C02 = c02.render === true && c02.ox === 'X';
  passed.C03 = isObj(checks.C03) && checks.C03.ok === true;
  passed.C04 = isObj(checks.C04) && checks.C04.ok === true;
  for (const m of MISSION_IDS) passed[m] = isObj(missions[m]) && isObj(missions[m].auto) && missions[m].auto.pass === true;
  passed.MAP = isObj(s.map) && s.map.ok === true;
  const wrong = CHECK_ORDER.filter(id => !passed[id]);
  return { score: TOTAL - wrong.length, total: TOTAL, wrong };
}

const dash = v => (typeof v === 'string' && v.trim() ? v.trim() : '-');
const ko = (map, v) => (typeof v === 'string' && map[v]) || v;

function c01Text(save) {
  const c = isObj(save.checks) && isObj(save.checks.C01) ? save.checks.C01 : null;
  if (!c || !Array.isArray(c.final) || c.final.every(v => v === null)) return '-';
  const parts = [];
  for (let i = 0; i < 3; i++) {
    const fin = c.final[i];
    if (fin === null || fin === undefined) { parts.push(`${i + 1} -`); continue; }
    let t = `${i + 1} ${ko(SOURCE_KO, fin)} ${c.items && c.items[i] ? '✓' : '✗'}`;
    const first = c.first && c.first[i];
    if (first && first !== fin) t += `(첫 답 ${ko(SOURCE_KO, first)})`;
    parts.push(t);
  }
  return parts.join(' · ');
}
function c02Text(save) {
  const c = isObj(save.checks) && isObj(save.checks.C02) ? save.checks.C02 : null;
  if (!c || (!c.ox && !c.tries)) return '-';
  const ox = c.ox ? c.ox + (c.oxFirst && c.oxFirst !== c.ox ? `(첫 답 ${c.oxFirst})` : '') : '-';
  const render = c.tries ? `어둡게 만들기 ${c.render ? '✓' : '✗'}` : '어둡게 만들기 -';
  return `${ox} · ${render}`;
}
function predictText(save) {
  const p = isObj(save.predict) ? save.predict.A04 : null;
  return typeof p === 'string' && p ? ko(PREDICT_KO, p) : '-';
}
function diagText(save, m) {
  const r = isObj(save.missions) ? save.missions[m] : null;
  if (!isObj(r) || !Array.isArray(r.diag) || !r.diag.length) return '-';
  return r.diag.map(d => ko(DIAG_KO, d)).join(', ');
}
function traitsText(save) {
  const parts = [];
  for (const m of MISSION_IDS) {
    const r = isObj(save.missions) ? save.missions[m] : null;
    if (!isObj(r) || !isObj(r.auto)) continue;
    const t = Object.entries(r.auto.traits || {}).map(([k, v]) => `${ko(TRAIT_KO, k)} ${v ? '✓' : '✗'}`).join(' ');
    parts.push(`${MISSION_NAME[m]} ${r.auto.pass ? '통과' : '아직'}${t ? ': ' + t : ''}`);
  }
  return parts.length ? parts.join(' / ') : '-';
}
function starText(save) {
  const r = isObj(save.missions) ? save.missions.M3 : null;
  if (!isObj(r) || !isObj(r.auto)) return '-';
  return r.auto.star === true ? '★ 땀' : '못 땀';
}
function selfText(save) {
  const parts = [];
  for (const m of MISSION_IDS) {
    const r = isObj(save.missions) ? save.missions[m] : null;
    if (!isObj(r) || !(r.self === 0 || r.self === 1 || r.self === 2)) continue;
    parts.push(`${MISSION_NAME[m]} ${SELF_KO[r.self]}`);
  }
  return parts.length ? parts.join(' · ') : '-';
}
function hintText(save) {
  let total = 0;
  const parts = [];
  for (const m of MISSION_IDS) {
    const r = isObj(save.missions) ? save.missions[m] : null;
    const n = isObj(r) && Number.isFinite(r.hints) ? r.hints : 0;
    if (n > 0) { total += n; parts.push(`${MISSION_NAME[m]} ${n}`); }
  }
  if (isObj(save.hints)) for (const id of ALL_STEPS) {
    const n = Number.isFinite(save.hints[id]) ? save.hints[id] : 0;
    if (n > 0) { total += n; parts.push(`${id.toUpperCase()} ${n}`); }
  }
  return total ? `${total} (${parts.join(', ')})` : '0';
}

/**
 * Classroom.submit에 그대로 넘길 묶음. 허브 무수정, 1차시 단일 제출('제출 차시'·'차시별 점수' 칸 없음).
 * → { score, total: 10, wrong, answers: { 한국어 칸: 문자열 } }  (빈 값은 '-')
 */
export function submitPayload(save) {
  const s = isObj(save) ? save : initialSave();
  const { score, total, wrong } = computeScore(s);
  const answers = {
    '재료 듣기(C01)': c01Text(s),
    '작아짐/어두워짐(C02 O/X)': c02Text(s),
    '시작 시간 예측(A04)': predictText(s),
    '목표 1 진단': diagText(s, 'M1'),
    '목표 2 진단': diagText(s, 'M2'),
    '목표 3 진단': diagText(s, 'M3'),
    '미션 통과 특성': traitsText(s),
    '목표 3 도전 별': starText(s),
    '미션 자기 점검': selfText(s),
    '힌트 사용 수': hintText(s),
    '오늘의 한 문장': dash(typeof s.sentence === 'string' ? s.sentence.slice(0, SENTENCE_MAX) : ''),
  };
  for (const k of Object.keys(answers)) answers[k] = dash(String(answers[k]));
  return { score, total, wrong: wrong.slice(), answers };
}

/* ---------- D7 가져오기 백업 ---------- */
const BACKUP_FIELDS = ['base', 'baseline', 'values', 'xy', 'unmapped', 'changed', 'custom', 'pattern'];

/** 자유 공간으로 가져가기 전의 자유 연주 상태를 save.importBackup에 넣고 바로 저장한다. 잠금이면 false. */
export function setImportBackup(freeState) {
  if (lockedForSwitch || !isObj(freeState)) return false;
  const b = {};
  for (const k of BACKUP_FIELDS) if (k in freeState) b[k] = clone(freeState[k]);
  b.savedAt = now();
  update(s => { s.importBackup = b; });
  flush();
  return true;
}

/** 백업을 돌려주고 비운다(되돌리기). 없으면 null. */
export function takeImportBackup() {
  const s = current_();
  const b = isObj(s.importBackup) ? s.importBackup : null;
  if (!b) return null;
  if (lockedForSwitch) { s.importBackup = null; return null; }
  update(x => { x.importBackup = null; });
  flush();
  const out = clone(b);
  if (out) delete out.savedAt;
  return out;
}

/* ---------- 페이지를 떠날 때 대기 쓰기 마무리 (잠금이면 flush가 무시) ---------- */
try {
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('pagehide', () => { flush(); });
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
    }
  }
} catch (e) { /* 저장 마무리는 덤 */ }
