// 소리 실험실의 진도와 답을 이 기기에 적어 두고, 선생님께 보낼 묶음을 만든다.
//
// - 저장 이름은 synth_plus_learn_v2 하나. 교사 모드에서는 classroom.js가 이름 앞에 'teacher:'를 붙인다.
// - 자유 연주의 저장 칸(synth_plus_state)은 읽지도 쓰지도 않는다.
// - 쓰기는 update()만 한다(마지막 변경 0.3초 뒤, 길어도 1.5초 안에).
// - 학생을 바꾸면(classroom:switch) clear(): 기다리던 쓰기를 취소하고, 지우고, 다시 열 때까지 쓰지 않는다.
// - 저장이 막힌 기기에서는 메모리만으로 움직인다.

import { STEPS, CHECKS, STAR, GROUPS, QUESTIONS, feedbackFor } from './curriculum.js';

export const STORAGE_KEY = 'synth_plus_learn_v2';
const OLD_KEYS = ['synth_plus_learn_v1'];        // 개편 전 기록. 학생을 바꿀 때 함께 지운다.
const VERSION = 2, WAIT = 300, WAIT_MAX = 1500, SENTENCE_MAX = 200;
const ORDER = STEPS.map(step => step.id);
const CHECK = new Map([...CHECKS, STAR].map(check => [check.id, check]));

let current_ = null, timer = null, waitingSince = 0, locked = false, memoryOnly = false;

// ------------------------------------------------------------------ 저장소
function store() {
  try { const box = globalThis.localStorage; return typeof box?.getItem === 'function' ? box : null; } catch { return null; }
}
function attempt(work) {
  const box = store();
  if (!box) { memoryOnly = true; return null; }
  try { return work(box); } catch { memoryOnly = true; return null; }
}
const isMap = value => value !== null && typeof value === 'object' && !Array.isArray(value);

function blank() {
  return {
    version: VERSION, at: ORDER[0], started: Date.now(),
    done: {}, skipped: {},          // 끝까지 한 단계, 다 하지 않고 넘어간 단계
    checks: {},                     // 점수에 넣는 문항 { ok, tries, first, last }
    picks: {},                      // 점수에 넣지 않는 물음(같은 모양)
    kept: {},                       // 만든 소리 { F2: 값 묶음 }
    order: {},                      // 가린 소리의 순서 번호
    reached: {},                    // 단계마다 가장 멀리 간 장면(0부터). 새로 고쳐도 하던 곳에서 이어 간다
    hints: {}, sentence: { sound: '', part: '', how: '' },
    submitted: null, importBackup: null
  };
}

// 깨졌거나 모르는 칸은 버린다.
function tidy(raw) {
  const save = blank();
  if (!isMap(raw) || raw.version !== VERSION) return save;
  if (ORDER.includes(raw.at)) save.at = raw.at;
  if (Number.isFinite(raw.started)) save.started = raw.started;
  for (const id of ORDER) {
    if (raw.done?.[id] === true) save.done[id] = true;
    else if (raw.skipped?.[id] === true) save.skipped[id] = true;
    if (raw.hints?.[id] > 0) save.hints[id] = Math.floor(raw.hints[id]);
    if (Number.isInteger(raw.reached?.[id]) && raw.reached[id] > 0) save.reached[id] = raw.reached[id];
  }
  for (const box of ['checks', 'picks']) if (isMap(raw[box])) for (const [id, entry] of Object.entries(raw[box])) {
    if (!isMap(entry) || !(box === 'checks' ? CHECK.has(id) : QUESTIONS[id])) continue;
    save[box][id] = { ok: entry.ok === true, tries: Math.max(1, Math.floor(entry.tries) || 1), first: String(entry.first ?? ''), last: String(entry.last ?? '') };
  }
  if (isMap(raw.kept)) for (const [id, values] of Object.entries(raw.kept)) if (CHECK.has(id) && isMap(values)) save.kept[id] = values;
  for (const name of ['wave', 'place']) if (Number.isInteger(raw.order?.[name])) save.order[name] = raw.order[name];
  for (const key of ['sound', 'part', 'how']) if (typeof raw.sentence?.[key] === 'string') save.sentence[key] = raw.sentence[key].slice(0, SENTENCE_MAX);
  if (Number.isFinite(raw.submitted)) save.submitted = raw.submitted;
  if (isMap(raw.importBackup)) save.importBackup = raw.importBackup;
  return save;
}

export function load() {
  const text = attempt(box => box.getItem(STORAGE_KEY));
  let raw = null;
  try { raw = text ? JSON.parse(text) : null; } catch { /* 깨진 기록은 새로 시작한다 */ }
  return current_ = tidy(raw);
}
export const current = () => current_ ?? load();

function write() {
  clearTimeout(timer); timer = null; waitingSince = 0;
  if (locked || !current_) return false;
  return attempt(box => { box.setItem(STORAGE_KEY, JSON.stringify(current_)); return true; }) ?? false;
}
export function update(change) {
  if (locked) return null;
  const save = current(), now = Date.now();
  change(save);
  if (locked) return null;
  waitingSince ||= now;
  clearTimeout(timer);
  timer = setTimeout(write, Math.max(0, Math.min(WAIT, waitingSince + WAIT_MAX - now)));
  return save;
}
export const flush = () => timer === null ? false : write();
export const isMemoryOnly = () => memoryOnly;
export const isLocked = () => locked;
export function clear() {
  clearTimeout(timer); timer = null; waitingSince = 0; locked = true;
  for (const key of [STORAGE_KEY, ...OLD_KEYS]) attempt(box => box.removeItem(key));
  current_ = blank();
}

// ------------------------------------------------------------------ 진도
const passed = (save, id) => save.done[id] === true || save.skipped[id] === true;
export function furthest(save) {
  let at = 0;
  while (at < ORDER.length - 1 && passed(save, ORDER[at])) at++;
  return ORDER[at];
}
export const canEnter = (id, save, teacher = false) => ORDER.includes(id) && (teacher || ORDER.indexOf(id) <= ORDER.indexOf(furthest(save)));
export function finish(save, id, whole) {
  if (!ORDER.includes(id)) return;
  if (whole) { save.done[id] = true; delete save.skipped[id]; } else if (!save.done[id]) save.skipped[id] = true;
}

// 한참 뒤 단계로 바로 간다. 사이의 단계는 '덜 했음'으로 적는다.
export function leap(save, id) { for (const one of ORDER.slice(0, ORDER.indexOf(id))) finish(save, one, false); }
export function reach(save, id, scene) { if (scene > (save.reached[id] ?? 0)) save.reached[id] = scene; }

// ------------------------------------------------------------------ 답
// 한 번 맞히면 맞힌 것으로 남고, 처음 답과 마지막 답을 따로 적는다.
export function answer(save, id, value, ok) {
  const box = CHECK.has(id) ? save.checks : save.picks, was = box[id];
  box[id] = { ok: !!was?.ok || ok, tries: (was?.tries ?? 0) + 1, first: was?.first ?? String(value), last: was?.ok && !ok ? was.last : String(value) };
}
export function made(save, id, result, values) {
  answer(save, id, result.pass ? 'pass' : result.why, result.pass);
  if (result.pass) save.kept[id] = { ...values };
}
export function setSentence(save, part, text) { if (part in save.sentence) save.sentence[part] = String(text ?? '').slice(0, SENTENCE_MAX); }
// 고른 부분의 이름으로 다시 시작한 글('LFO가 음높이를…')은 주어가 두 번 나오지 않게 학생의 글을 그대로 잇는다.
export function sentenceText({ sentence }) {
  const { sound, part, how } = sentence, names = part.split('와 ').filter(Boolean).join('|');
  const end = how.trim().replace(/[.。]+$/, ''), own = names && end.match(new RegExp(`^((?:${names})(?:[와과] (?:${names}))?)(?:가|이|는|은)\\s+(.*)$`));
  if (!sound && !part && !end) return '';
  return `${sound || '(소리)'} 소리는 ${own ? `${own[1]}가 ${own[2]}` : `${part || '(부분)'}가 ${end || '…'}`}${end ? '.' : ''}`;
}

// 끝낸 것은 '한 것', 답이 남지 않은 것은 '안 한 것'으로 센다.
export function tally(save) {
  const right = CHECKS.filter(check => save.checks[check.id]?.ok), open = CHECKS.filter(check => !save.checks[check.id]);
  return {
    score: right.length, total: CHECKS.length, open: open.length, wrong: CHECKS.filter(check => save.checks[check.id]?.ok === false).map(check => nameOf(check.id)), left: open.map(check => nameOf(check.id)),
    groups: GROUPS.map(group => {
      const all = CHECKS.filter(check => check.group === group.id);
      return { ...group, total: all.length, right: all.filter(check => save.checks[check.id]?.ok).length, done: all.filter(check => save.checks[check.id]).length };
    })
  };
}
const nameOf = id => CHECK.get(id)?.label ?? QUESTIONS[id]?.label ?? id;
const PART = { osc: '발진기', filter: '필터', env: '엔벨로프', lfo: 'LFO' };
function said(id, value) {
  if (!value) return '-';
  const label = QUESTIONS[id]?.options?.find(option => option.value === value)?.label;
  return label ?? value.split('+').map(one => PART[one] ?? one).join('+');
}
function line(save, id) {
  const entry = save.checks[id] ?? save.picks[id];
  if (!entry) return '-';
  if (CHECK.get(id)?.make) {
    if (entry.ok) return `만들었음(${entry.tries}번째 확인)`;
    return `아직(${entry.tries}번 확인, 마지막 도움말: ${feedbackFor(id, { pass: false, why: entry.last })})`;
  }
  const last = `${said(id, entry.last)} ${entry.ok ? '○' : '×'}`;
  return entry.first !== entry.last ? `${last} (처음 답: ${said(id, entry.first)})` : last;
}

// Classroom.submit에 그대로 넘기는 묶음. answers는 { 한국어 칸: 글 }.
export function payload(save) {
  const { score, total, wrong, left, groups } = tally(save), answers = {};
  const pick = CHECKS.filter(check => !check.make), first = pick.filter(check => save.checks[check.id]?.ok && save.checks[check.id].tries === 1);
  answers['묶음별'] = groups.map(group => `${group.name} ${group.right}/${group.total}`).join(' · ');
  answers['처음 답에 맞힌 문항'] = `고르기 ${pick.length}문항 가운데 ${first.length}문항`;
  answers['오늘의 한 문장'] = sentenceText(save) || '-';
  answers['아직 안 한 문항'] = left.length ? `${left.length}개: ${left.join(', ')}` : '없음';
  for (const check of CHECKS) answers[nameOf(check.id)] = line(save, check.id);
  for (const id of ['M1a', 'M2a', 'Q1', 'Q2', 'Q3', 'Q4']) answers['(점수 없음) ' + nameOf(id)] = line(save, id);
  answers[nameOf(STAR.id)] = line(save, STAR.id);
  const steps = ids => STEPS.filter(step => ids(step.id)).map(step => step.no + '단계').join(', ') || '없음';
  answers['끝까지 한 단계'] = steps(id => save.done[id]);
  answers['다 하지 않고 넘어간 단계'] = steps(id => save.skipped[id]);
  answers['힌트를 본 단계'] = Object.entries(save.hints).map(([id, count]) => `${ORDER.indexOf(id) + 1}단계 ${count}번`).join(', ') || '없음';
  answers['걸린 시간(분)'] = String(Math.min(999, Math.max(0, Math.round((Date.now() - save.started) / 60000))));
  return { score, total, wrong, answers };
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
}
