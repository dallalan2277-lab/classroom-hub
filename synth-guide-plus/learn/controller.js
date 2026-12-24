// 소리 실험실(#/ko/learn)을 움직이는 곳. main.js가 createLearn(bridge)로 만든다.
// 화면은 빛 무대(stage/), 목차와 알림은 shell.js, 내용은 curriculum.js, 판정은 audio-eval.js, 기록은 session.js가 맡는다.
// 손잡이 값은 이 파일의 sess에만 쓴다. 자유 연주의 상태는 건드리지 않는다.

import * as C from './curriculum.js';
import * as S from './session.js';
import { EVAL, renderPatchAsync, extractFeatures, judge, abGain } from './audio-eval.js';
import { createShell } from './shell.js';

const copy = patch => ({ ...patch });

export function createLearn(bridge) {
  const { engine } = bridge, teacher = Boolean(bridge.hub?.teacher), shell = createShell({ teacher, submit: () => submit(), leap: id => leap(id) });
  S.load();
  // main.js의 화면 상태와 같은 모양(실험실에 있는 동안 자유 연주 상태 대신 쓰인다)
  const sess = { base: 'learn', baseline: copy(C.L0), values: copy(C.L0), xy: [.5, .5], unmapped: [], changed: false, custom: null, pattern: 0 };
  let active = false, step = null, sending = null;
  const stepValues = new Map();

  // ---------------------------------------------------------------- 정해진 소리와 판정에 쓸 소리를 미리 만든다
  const cache = new Map(), inflight = new Map(), names = Object.keys(C.L0);
  function rendered(patch, hold = EVAL.hold) {
    const key = hold + '|' + names.map(name => patch[name]).join(), hit = cache.get(key);
    if (hit) { cache.delete(key); cache.set(key, hit); return Promise.resolve(hit); }
    if (inflight.has(key)) return inflight.get(key);
    const job = renderPatchAsync(copy(patch), { ...EVAL, hold }).then(render => {
      const entry = render && { render, features: extractFeatures(render), gain: null };
      if (entry) { cache.set(key, entry); while (cache.size > 14) cache.delete(cache.keys().next().value); }
      return entry;
    }, () => null).finally(() => inflight.delete(key));
    inflight.set(key, job);
    return job;
  }
  const gainOf = entry => entry.gain ??= abGain(entry.render.x, entry.render.rate);

  // ---------------------------------------------------------------- 무대
  let stage = null, files = null, turn = 0;
  const sheet = href => new Promise((ok, no) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = href; link.onload = ok;
    link.onerror = () => { link.remove(); no(new Error(href)); };
    document.head.append(link);
  });
  function fetchStage() {
    if (files) return files;
    // 글꼴은 늦거나 막혀도 기다리지 않는다(기기 글꼴로 보인다).
    for (const href of [
      'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@200;300;400;500&display=swap',
      'https://cdn.jsdelivr.net/npm/galmuri@2.40.0/dist/galmuri.css'
    ]) sheet(href).catch(() => {});
    files = Promise.all([import('./stage/view.js'), sheet('learn/stage/stage.css')]).then(([module]) => module);
    files.catch(() => { files = null; });
    return files;
  }
  const saved = () => S.current();
  // 걸린 시간은 이름을 적은 때부터 잰다(앞 학생이 바꾸고 간 화면이 한참 열려 있을 수 있다).
  bridge.hub?.ready?.then(() => { const save = saved(); if (![save.done, save.skipped, save.checks, save.picks].some(box => Object.keys(box).length)) S.update(now => { now.started = Date.now(); }); if (save.started2 && !S.begun(save, 2)) S.update(now => { now.started2 = Date.now(); }); });
  const port = {
    engine, teacher, get values() { return sess.values; }, rendered, gainOf,
    allow: bridge.allow, wake: bridge.awaken,
    place: root => document.getElementById('learn').after(root),
    write(values) { Object.assign(sess.values, values); bridge.apply(values); if (step) stepValues.set(step.id, copy(sess.values)); },
    load: patch => port.write(copy(patch)),
    view: () => ({
      save: saved(), tally: S.tally(saved()), sending, memoryOnly: S.isMemoryOnly(),
      canEnter: id => S.canEnter(id, saved(), teacher), stepDone: id => saved().done[id] === true
    }),
    // 지금 손잡이 값으로 만든 소리를 살펴본다. 기록은 화면이 소리를 끝까지 들려준 뒤에 record로 한다.
    async judge(id, hold = EVAL.hold) {
      const values = copy(sess.values), entry = await rendered(values, hold);
      if (!entry) return { id, pass: false, failed: true, text: '소리를 살펴보지 못했어요. 한 번 더 눌러 보세요.' };
      const result = judge(id, entry.features), again = !result.pass && saved().checks[id]?.last === result.why;   // 같은 까닭으로 또 틀렸다
      return { id, values, result, pass: result.pass, again, text: C.feedbackFor(id, result, again) };
    },
    record(verdict) { if (!verdict.failed) { S.update(save => S.made(save, verdict.id, verdict.result, verdict.values)); changed(); } },
    // 2차시에 만드는 음악을 고친다. change(작품)
    compose(change) { S.update(save => change(save.piece)); retouched(); },
    answer(id, value, ok) { S.update(save => S.answer(save, id, value, ok)); changed(); },
    // 가린 소리의 순서. 학생마다 다르게 정하고, 새로 고쳐도 그대로 둔다.
    order(name) {
      const list = C.ORDERS[name];
      if (!list[saved().order[name]]) S.update(save => { save.order[name] = Math.floor(Math.random() * list.length); });
      return list[saved().order[name] ?? 0];
    },
    sentence(part, text) { S.update(save => S.setSentence(save, part, text)); retouched(); },
    hint() { S.update(save => { save.hints[step.id] = (save.hints[step.id] ?? 0) + 1; }); },
    go, submit, play: importKept,
    // 다 하지 않고 다음 단계로 넘어간다('끝냄'과 따로 적는다). leap = 몇 단계를 건너뛰어 간다.
    skip() { S.update(save => S.finish(save, step.id, false)); go('next'); },
    leap(id) { S.update(save => S.leap(save, id)); go(id); },
    reach(scene) { if (scene > (saved().reached[step.id] ?? 0)) S.update(save => S.reach(save, step.id, scene)); },
    finish(id = step.id) { if (!saved().done[id]) { S.update(save => S.finish(save, id, true)); changed(); } }
  };
  // 보낸 뒤에 고쳤으면 '선생님께 보내기'가 다시 나오게 한다.
  let dirty = false;                               // 보내는 동안 고쳤다
  function retouched() { if (sending?.state === 'busy') dirty = true; else if (sending) { sending = null; changed(); } }
  function changed() { document.dispatchEvent(new CustomEvent('learn:update')); shell.contents(active ? step?.id : null, port.view()); stage?.sync(); }

  // 바깥 화면(위 막대)을 무대에 맞춘다. 학생 이름표는 위 막대로 옮겨 계속 보이게 한다.
  function dim(on) {
    const who = document.getElementById('session-state');
    document.querySelector('.page-heading h1').textContent = on ? '소리 실험실' : '자유 연주 공간';
    if (on) {
      if (!document.body.dataset.stage) document.body.dataset.stage = 'wait';
      document.querySelector('.mode-switch').before(who);
    } else if (document.body.dataset.stage) {
      delete document.body.dataset.stage;
      document.querySelector('.page-heading').append(who);
      bridge.startPreview();
    }
  }
  async function openStage(moved) {
    const mine = ++turn, late = setTimeout(() => { if (mine === turn) shell.wait('화면을 불러오고 있어요…'); }, 900);
    if (!stage) {
      const module = await Promise.race([fetchStage().catch(() => null), new Promise(done => setTimeout(done, 15000))]);
      clearTimeout(late);
      if (mine !== turn) return;                     // 그 사이 다른 단계나 자유 연주로 갔다
      try { stage ??= module?.createStage(port) ?? null; } catch (error) { console.error(error); }
      if (!stage) return shell.wait('화면을 불러오지 못했어요. 인터넷 연결을 확인한 뒤 다시 열어 보세요.', () => location.reload());
    }
    clearTimeout(late); shell.wait('');
    document.body.dataset.stage = 'on';
    stage.open(step.id, moved);
    if (later) { const id = later; later = ''; if (!S.canEnter(id, saved(), teacher)) stage.leap(id); }
  }

  // ---------------------------------------------------------------- 단계 옮기기
  function enter(wanted) {
    let id = wanted ?? saved().at, blocked = false;
    if (!C.getStep(id)) id = S.furthest(saved());
    if (!S.canEnter(id, saved(), teacher)) { blocked = true; id = S.furthest(saved(), S.lessonOf(id)); }
    if (location.hash !== '#/ko/learn/' + id) history.replaceState(null, '', location.pathname + location.search + '#/ko/learn/' + id);
    const first = !active;
    active = true;
    if (!first && step?.id === id) return;
    if (!first) bridge.stopAll();
    turn++; stage?.close();                          // 앞 단계의 무대는 그 단계의 내용이 남아 있을 때 닫는다
    step = C.getStep(id); sending = null;
    S.update(save => { save.at = id; if (step.lesson > 1) save.started2 ??= Date.now(); });
    dim(true);
    port.write(copy(stepValues.get(id) ?? step.start));
    shell.contents(id, port.view());
    if (blocked) shell.toast('앞 단계가 남아 있어서, 지금 할 수 있는 단계로 왔어요.');
    document.dispatchEvent(new CustomEvent('learn:step', { detail: { id } }));
    openStage(!first);
  }
  function leave() {
    if (!active) return;
    turn++; stage?.close(); active = false; dim(false); shell.wait(''); shell.contents(null, port.view()); S.flush();
    document.dispatchEvent(new CustomEvent('learn:leave'));
  }
  function go(target) {
    if (!active) return;
    // 앞뒤는 같은 차시 안에서만 간다. 차시의 마지막 단계 다음은 자유 연주다.
    const near = C.STEPS[C.STEPS.indexOf(step) + (target === 'prev' ? -1 : 1)], next = target === 'next' || target === 'prev' ? near?.lesson === step.lesson ? near.id : null : target;
    if (target === 'next' && !next) { location.hash = '#/ko/playground'; return; }
    if (next) location.hash = '#/ko/learn/' + next;
  }

  // 목차에서 아직 열리지 않은 단계를 눌렀다. 막지 않고 한 번 물어본 다음 보낸다.
  // 자유 연주에서 눌렀으면 하던 단계를 연 다음에 묻는다.
  let later = '';
  function leap(id) { if (active && stage?.isOpen) stage.leap(id); else { later = id; location.hash = '#/ko/learn/' + saved().at; } }

  // ---------------------------------------------------------------- 보내기와 자유 연주로 가져가기
  const lesson = () => step?.lesson ?? S.lessonOf(saved().at);
  async function submit() {
    if (sending?.state === 'busy' || !C.SUBMIT_ENABLED) return sending;
    const part = lesson();                          // 지금 하고 있는 차시까지 보낸다
    sending = { state: 'busy', text: '보내고 있어요…' }; dirty = false; changed(); S.flush();
    let answer = null;
    try { answer = await window.Classroom?.submit?.(S.payload(saved(), part)); } catch { /* 아래에서 다시 보내기를 안내한다 */ }
    if (answer?.teacher) sending = { state: 'done', text: '교사 화면이라 실제로 보내지는 않았어요.' };
    else if (answer?.ok && answer.offline) sending = { state: 'done', text: '연습용 화면이라 선생님께 보내지는 않았어요.' };
    else if (answer?.ok && dirty) sending = { state: 'again', text: '보내는 동안 고친 것이 있어요. 한 번 더 보내 주세요.' };
    else if (answer?.ok) sending = { state: 'done', text: '선생님께 보냈어요. 더 하고 나서 다시 보내도 돼요.' };
    else sending = { state: 'fail', text: '아직 보내지 못했어요. 인터넷을 확인하고 다시 눌러 보세요.' };
    if (answer?.ok && !answer.teacher) S.update(save => { save[part > 1 ? 'submitted2' : 'submitted'] = Date.now(); });
    changed();
    return sending;
  }
  // 수업에서 만든 소리(자유 연주의 '내가 만든 소리' 목록)
  const kept = () => [...C.CHECKS, C.STAR].filter(check => saved().kept[check.id]).map(check => ({ id: 'my-' + check.id, name: check.label, values: { ...C.L0, ...saved().kept[check.id] } }));
  function importKept(id) { if (kept().some(sound => sound.id === 'my-' + id)) bridge.importPatch('my-' + id); else location.hash = '#/ko/playground'; }

  const api = {
    teacher, go, step: () => step, view: port.view,
    goal: () => stage?.isOpen ? stage.goal() : null,       // 지금 장면의 목표 소리(교사 시범용)
    demo: () => stage?.isOpen && stage.demo()
  };
  if (teacher) sheet('learn/teacher.css').then(() => import('./teacher.js')).then(module => module.mountTeacher({ host: shell.tools, api })).catch(() => shell.toast('교사 도구를 불러오지 못했어요. 페이지를 새로 고쳐 보세요.'));

  return {
    api, kept, enter, leave,
    get active() { return active; },
    session: () => sess,
    telemetry(data) { if (stage?.isOpen) stage.telemetry(data); },
    stop() { if (stage?.isOpen) stage.halt(); },
    release() { if (stage?.isOpen) stage.release(); },
    status: () => step ? `소리 실험실 ${C.stepName(step)}, ${step.title}` : '',
    syncChrome() { shell.mode(active); shell.contents(active ? step?.id : null, port.view()); },
    clear() { S.clear(); stepValues.clear(); sending = null; Object.assign(sess.values, copy(C.L0)); stage?.clear(); shell.contents(active ? step?.id : null, port.view()); }
  };
}
