// 소리 실험실(1차시) 학습 컨트롤러.
// main.js가 createLearn(bridge)로 만들고, 학습 모드(#/ko/learn)일 때만 active가 된다.
// - 손잡이 값은 bridge가 넘겨준 같은 모양의 학습 상태(session 객체)에만 쓴다. 자유 연주 공간의 synth_plus_state는 건드리지 않는다.
// - 재생은 모두 awaken → cutLive(깨끗한 시작) → 재생 순서(REV-08·12). 오래된 재생은 playToken으로 버린다.
// - 판정은 audio-eval.js(judge)가 하고, 문장은 curriculum.js(feedbackFor)가 고른다. 기록은 session.js.

import * as C from './curriculum.js';
import * as S from './session.js';
import { EVAL, renderPatchAsync, extractFeatures, judge, abGain } from './audio-eval.js';
import { createLearnUI } from './ui.js';

const STAGE_STEPS = ['a02', 'a03', 'a04', 'a05'];   // 도크 대신 빛 무대(stage/)에서 하는 단계
const RENDER_CHECKS = { a03: 'C02', a04: 'C03', a05: 'C04' };
const CELL_STEP = { 1: 'a02', 2: 'a03', 3: 'a04', 4: 'a05' };
const ORDER = S.CORE_ORDER.concat(S.RECIPE_IDS);
const LABEL = { pulse: '사각파', saw: '톱니파', noise: '잡음' };
const idle = typeof requestIdleCallback === 'function'
  ? fn => requestIdleCallback(fn, { timeout: 1500 }) : fn => setTimeout(fn, 250);

function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
const copy = patch => ({ ...patch });

export function createLearn(bridge) {
  const { engine } = bridge;
  const teacher = Boolean(bridge.hub?.teacher);
  let save = S.load();
  const sess = {
    base: 'learn', baseline: copy(C.L0), values: copy(C.L0), xy: [.5, .5], unmapped: [],
    changed: false, custom: null, pattern: 0
  };
  const st = {
    active: false, step: null, rules: {}, tempUnlock: [],
    playing: null,          // { kind, phase:'loading'|'on'|'tail', capped }
    busy: null,             // 'check' | null
    listened: false,        // REV-18: 마지막 손잡이 조작 뒤 들었는지
    notice: '',
    missionId: 'M1',
    m3Optional: false,
    submit: null            // { state, text }
  };
  const stepValues = new Map(), missionValues = new Map();
  const memo = {};          // 단계별 화면 기억(새로 고침하면 사라져도 되는 것)
  const cache = new Map(), inflight = new Map();
  const timers = { release: 0, fade: 0, seq: 0, outline: 0 };
  let playToken = 0, checkToken = 0, playingNote = null;

  const m = id => (memo[id] ??= { heardA: false, heardB: false, result: null, msg: null, hint: 0 });

  // ---------------------------------------------------------------- 렌더 캐시
  const PARAM_KEYS = Object.keys(C.L0);
  const keyOf = (patch, hold) => hold + '|' + PARAM_KEYS.map(k => patch[k]).join(',');
  function rendered(patch, hold = EVAL.hold) {
    const key = keyOf(patch, hold);
    if (cache.has(key)) {
      const hit = cache.get(key);
      cache.delete(key); cache.set(key, hit);
      return Promise.resolve(hit);
    }
    if (inflight.has(key)) return inflight.get(key);
    const job = renderPatchAsync(copy(patch), { ...EVAL, hold }).then(render => {
      inflight.delete(key);
      if (!render) return null;
      const entry = { render, features: extractFeatures(render), gain: null };
      cache.set(key, entry);
      while (cache.size > 14) cache.delete(cache.keys().next().value);
      return entry;
    }, () => { inflight.delete(key); return null; });
    inflight.set(key, job);
    return job;
  }
  const gainOf = entry => entry.gain ??= abGain(entry.render.x, entry.render.rate);

  // ---------------------------------------------------------------- 알림
  function emit(type, detail = {}) {
    document.dispatchEvent(new CustomEvent('learn:' + type, { detail }));
  }
  function update() {
    if (!st.active) return;
    if (onStage()) { stage.sync(); ui.chrome(true, view()); } else ui.render();
    emit('update', { step: st.step?.id });
  }
  function setPlaying(next) {
    st.playing = next;
    ui.playState();
    emit('play', { ...(next ?? { kind: null }) });
  }

  // ---------------------------------------------------------------- 단계·값
  const step = () => st.step;
  const mission = () => C.MISSIONS[st.missionId];
  function isMission() { return st.step?.id === 'a06'; }
  function startPatch() { return isMission() ? mission().start : st.step.start; }
  function storeValues() {
    if (!st.step) return;
    if (isMission()) missionValues.set(st.missionId, copy(sess.values));
    else stepValues.set(st.step.id, copy(sess.values));
  }
  function loadValues(values, baseline) {
    Object.assign(sess.values, values);
    Object.assign(sess.baseline, baseline);
    bridge.apply(copy(sess.values));
    ui.values();
    scheduleOutline();
  }
  function rulesFor(s) { return C.stepRules(s, { extraUnlock: st.tempUnlock }); }

  function resolveStep(stepId) {
    save = S.current();
    let id = stepId && C.getStep(stepId) ? stepId.toLowerCase() : null;
    if (!id) id = C.getStep(save.at) ? save.at : 'a01';
    if (!S.canEnter(id, save, teacher)) {
      st.notice = '앞 단계를 끝내면 열려요. 지금 할 수 있는 단계로 왔어요.';
      id = S.canEnter(save.at, save, teacher) && !S.RECIPE_IDS.includes(id) ? save.at : S.furthestStep(save);
    }
    return id;
  }

  function enter(stepId) {
    const id = resolveStep(stepId);
    const target = location.pathname + location.search + '#/ko/learn/' + id;
    if (location.hash !== '#/ko/learn/' + id) history.replaceState(null, '', target);
    const first = !st.active;
    st.active = true;
    if (!first && st.step?.id === id) { update(); return; }
    if (!first) { storeValues(); bridge.stopAll(); }
    const s = C.getStep(id), lit = STAGE_STEPS.includes(id);
    closeStage(lit);                       // 앞 단계의 무대는 그 단계의 내용이 남아 있을 때 닫는다
    st.step = s;
    st.rules = rulesFor(s);
    st.listened = false;
    st.busy = null;
    S.update(x => S.setAt(x, id));
    save = S.current();
    document.body.dataset.learnShow = (s.show ?? []).join(' ');
    if (lit) dim(true);
    if (id === 'r1') bridge.selectPattern(s.sequence);
    ui.enterStep(s);
    if (isMission()) loadValues(missionValues.get(st.missionId) ?? copy(mission().start), mission().start);
    else loadValues(stepValues.get(id) ?? copy(s.start), s.start);
    update();
    if (st.notice) { ui.notice(st.notice); st.notice = ''; }
    emit('step', { id, teacher });
    if (lit) openStage(s, !first);
    else idle(() => prerender(s));
    if (id === 'a01') idle(() => fetchStage().catch(() => {}));
  }

  function leave() {
    if (!st.active) return;
    storeValues();
    closeStage();
    clearTimers();
    clearTimeout(timers.seq);
    st.active = false;
    st.playing = null;
    delete document.body.dataset.learnShow;
    ui.leave();
    S.flush();
  }

  // ---------------------------------------------------------------- 빛 무대(재료·깎기·모양·움직임)
  // 무대는 화면과 흐름만 맡는다. 값·판정·기록·단계 이동은 아래 port로 이 컨트롤러의 것을 쓴다.
  // 무대를 불러오지 못하면(오래된 기기, 끊긴 인터넷) 원래 도크 화면이 그대로 나온다.
  let stage = null, stageFiles = null, stageTurn = 0;
  const onStage = () => Boolean(stage?.isOpen);
  const sheet = href => new Promise((ok, no) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = href; link.onload = ok;
    link.onerror = () => { link.remove(); no(new Error(href)); };
    document.head.append(link);
  });
  function fetchStage() {
    if (stageFiles) return stageFiles;
    // 글꼴은 늦거나 막혀도 기다리지 않는다(기기 글꼴로 보인다).
    for (const href of [
      'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@200;300;400;500&display=swap',
      'https://cdn.jsdelivr.net/npm/galmuri@2.40.0/dist/galmuri.css'
    ]) sheet(href).catch(() => {});
    stageFiles = Promise.all([import('./stage/view.js'), sheet('learn/stage/stage.css')]).then(([module]) => module);
    stageFiles.catch(() => { stageFiles = null; });
    return stageFiles;
  }
  const port = {
    engine, teacher, values: sess.values, rendered, gainOf,
    allow: bridge.allow, wake: bridge.awaken,
    place: root => document.getElementById('learn').after(root),
    write(values) { Object.assign(sess.values, values); bridge.apply(values); storeValues(); },
    load(patch) { port.write(copy(patch)); },
    // abx·hidden = 재료 단계의 가린 소리 순서와 지금까지의 답
    view: () => ({
      ...st.step?.id === 'a02' && { abx: abxState(), hidden: hiddenOrder() }, extra: st.tempUnlock, save: S.current(), memoryOnly: S.isMemoryOnly(), canEnter: id => S.canEnter(id, S.current(), teacher), cellDone: cell => stepDone(CELL_STEP[cell])
    }),
    judge: () => assess(RENDER_CHECKS[st.step.id], copy(sess.values), st.step.eval?.hold ?? 2),
    record: verdict => { keep(verdict, st.step.id); update(); },
    answer, go, skip,
    hint(level) { S.update(x => S.addHint(x, st.step.id, level)); }
  };
  // 바깥 화면(위 막대·도크·보드)을 무대에 맞춘다. 학생 이름표는 위 막대로 옮겨 계속 보이게 한다.
  function dim(on) {
    const who = document.getElementById('session-state');
    if (on) {
      document.body.dataset.stage = 'wait';
      if (teacher) document.getElementById('learn').dataset.tools = '';   // 교사 도구만 무대 위에 남는다
      document.querySelector('.mode-switch').before(who);
    } else if (document.body.dataset.stage) {
      delete document.body.dataset.stage;
      document.querySelector('.page-heading').append(who);
      bridge.startPreview();
    }
  }
  async function openStage(s, moved) {
    const turn = ++stageTurn;
    if (!stage) {
      const files = await Promise.race([fetchStage().catch(() => null), new Promise(done => setTimeout(done, 8000))]);
      if (turn !== stageTurn) return;   // 그 사이 다른 단계로 갔거나 다시 들어왔다
      try { stage ??= files?.createStage(port) ?? null; } catch { stage = null; }
      if (!stage) {
        dim(false); bridge.apply(copy(sess.values)); update(); scheduleOutline(); idle(() => prerender(s));
        if (moved && document.activeElement === document.body) document.querySelector('#learn .ld-title')?.focus({ preventScroll: true });
        return;
      }
    }
    document.body.dataset.stage = 'on';
    stage.open(s.id, moved);
    update();
  }
  // stay = 무대에서 무대로 옮기는 중이라 바깥 화면을 그대로 둔다.
  function closeStage(stay = false) { stageTurn++; stage?.close(); if (!stay) dim(false); }

  function prerender(s) {
    if (!st.active || st.step !== s) return;
    const jobs = [];
    if (s.ab?.a?.patch && s.ab.a.patch !== 'target') jobs.push([s.ab.a.patch, s.ab.hold ?? 2]);
    if (s.ab?.b?.patch) jobs.push([s.ab.b.patch, s.ab.hold ?? 2]);
    if (s.id === 'a06') jobs.push([mission().target, s.eval?.hold ?? 2]);
    Promise.all(jobs.map(([patch, hold]) => rendered(patch, hold))).then(entries => {
      if (!st.active || st.step !== s) return;
      if (s.ab?.outlines && entries[0] && entries[1]) {
        ui.targets([
          { outline: entries[0].features.outline, label: 'A' },
          { outline: entries[1].features.outline, label: 'B' }
        ]);
      }
      // A06 미션의 목표 윤곽·음높이 선은 학생에게 정답을 노출하므로 그리지 않는다.
      // (교사 모드에서는 teacher.js '목표 특성 보기' 토글로만 별도 표시)
    });
  }

  // 손잡이 그림(엔벨로프 막대)을 마지막 조작 300 ms 뒤에 미리 그린다.
  function scheduleOutline() {
    clearTimeout(timers.outline);
    if (!st.active || document.body.dataset.stage || !ui.wantsOutline()) return;
    const s = st.step, values = copy(sess.values), hold = s.eval?.hold ?? 2;
    timers.outline = setTimeout(() => {
      rendered(values, hold).then(entry => {
        if (!entry || !st.active || st.step !== s) return;
        const f = entry.features;
        ui.outline(f.outline, hold, { attack: f.attack, tail: f.tail, heldAtOff: f.heldAtOff });
        emit('outline', { attack: f.attack, tail: f.tail });
      });
    }, 300);
  }

  // ---------------------------------------------------------------- 조작
  function setControl(id, value, { force = false } = {}) {
    if (!st.active) return;
    const rule = st.rules[id] ?? 'available';
    if (rule === 'locked' && !force) {
      ui.refused(id);
      emit('value', { id, refused: true });
      return;
    }
    let next = value, clamped = false;
    const limit = C.LEARN_LIMITS[id];
    if (limit && !force) {
      next = Math.min(limit[1], Math.max(limit[0], value));
      clamped = next !== value;
    }
    sess.values[id] = next;
    bridge.apply({ [id]: next });
    if (clamped) ui.notice('학습 모드에서는 이 손잡이를 여기까지만 움직여요.');
    // 계속 울리는 중이면 바뀐 소리를 바로 듣고 있는 것이다.
    st.listened = st.playing?.kind === 'hold' && st.playing.phase === 'on';
    storeValues();
    ui.values(id);
    scheduleOutline();
    emit('value', { id, value: next, clamped });
    ui.soft();
  }

  // ---------------------------------------------------------------- 재생
  function clearTimers() {
    clearTimeout(timers.release); clearTimeout(timers.fade);
    timers.release = timers.fade = 0;
  }
  // 학습 재생을 멈춘다(오디오 무음은 부르는 쪽이 정한다).
  function halt() {
    playToken++;
    clearTimers();
    if (playingNote) { bridge.stopNote(playingNote); playingNote = null; }
    engine.stopReference?.(0.02);
    if (st.playing) setPlaying(null);
  }

  async function prepare(token) {
    if (!await bridge.awaken() || token !== playToken || !st.active) return false;
    if (bridge.sequenceRunning()) bridge.stopSequence();
    engine.stopReference();
    if (!await engine.cutLive() || token !== playToken || !st.active) return false;
    return true;
  }

  async function playLive(kind, { hold } = {}) {
    if (!bridge.allow()) return;
    if (kind === 'hold' && st.playing?.kind === 'hold' && st.playing.phase === 'on') { releaseNote(playToken); return; }
    halt();
    const token = playToken;
    setPlaying({ kind, phase: 'loading' });
    try {
      if (!await prepare(token)) { if (token === playToken) setPlaying(null); return; }
      engine.send({ type: 'params', values: copy(sess.values) });
      const id = 'learn:' + kind;
      await bridge.startNote(id, C.PLAY.note);
      if (token !== playToken || !bridge.noteSent(id)) { bridge.stopNote(id); if (token === playToken) setPlaying(null); return; }
      playingNote = id;
      st.listened = true;
      m(st.step.id).played = true;
      setPlaying({ kind, phase: 'on' });
      ui.soft();
      const seconds = hold ?? (kind === 'once' ? (st.step.eval?.hold ?? C.PLAY.once) : (st.step.holdMax ?? C.PLAY.holdMax));
      timers.release = setTimeout(() => releaseNote(token), seconds * 1000);
    } catch {
      if (token === playToken) setPlaying(null);
      ui.notice('소리를 시작할 수 없어요. 페이지를 다시 열고 한 번 더 눌러 보세요.');
    }
  }
  function releaseNote(token) {
    if (token !== playToken) return;
    clearTimeout(timers.release);
    if (playingNote) { bridge.stopNote(playingNote); playingNote = null; }
    setPlaying({ kind: st.playing?.kind ?? 'once', phase: 'tail' });
    // 여운은 최대 6초 뒤 딸깍 없이 끊는다(REV-12). 건반을 누르고 있으면 그대로 둔다.
    timers.fade = setTimeout(async () => {
      if (token !== playToken) return;
      if (!bridge.heldCount()) await engine.cutLive();
      if (token === playToken) setPlaying(null);
    }, C.PLAY.tailFade * 1000);
  }

  async function playPatch(kind, patch, { hold = 2, match = true, mine = false, onPlay } = {}) {
    if (!bridge.allow()) return;
    halt();
    const token = playToken;
    setPlaying({ kind, phase: 'loading' });
    try {
      if (!await bridge.awaken() || token !== playToken) { if (token === playToken) setPlaying(null); return; }
      const entry = await rendered(patch, hold);
      if (!entry || token !== playToken || !st.active) { if (token === playToken) setPlaying(null); return; }
      const g = match ? gainOf(entry) : { gain: 1, capped: false };
      if (!await prepare(token)) { if (token === playToken) setPlaying(null); return; }
      const at = engine.playReference(entry.render.x, entry.render.rate, {
        gain: g.gain,
        onended: () => { if (token === playToken) setPlaying(null); }
      });
      if (at == null) { setPlaying(null); return; }
      if (mine) st.listened = true;
      setPlaying({ kind, phase: 'on', capped: Boolean(g.capped) });
      ui.reference(entry, hold);
      onPlay?.();
      ui.soft();
    } catch {
      if (token === playToken) setPlaying(null);
    }
  }

  function playAB(which) {
    const s = st.step;
    if (!s.ab) return;
    const hold = s.ab.hold ?? s.eval?.hold ?? 2;
    const side = which === 'A' ? s.ab.a : s.ab.b;
    const mine = side === 'mine';
    const patch = mine ? copy(sess.values) : side.patch === 'target' ? mission().target : side.patch;
    const memoKey = isMission() ? st.missionId : s.id;
    playPatch(which, patch, {
      hold, match: s.ab.match !== false, mine,
      onPlay: () => {
        m(memoKey)[which === 'A' ? 'heardA' : 'heardB'] = true;
        if (isMission()) S.update(x => S.addListen(x, st.missionId));
        update();
      }
    });
  }

  function refPatch(key) {
    const s = st.step;
    if (s.id === 'a02') {
      const hidden = hiddenOrder();
      const label = s.hidden.labels.indexOf(key);
      if (label >= 0) return { patch: materialPatch(hidden[label]), hold: s.hidden.seconds ?? 2 };
      if (key === 'x') {
        const item = abxItem();
        return item ? { patch: materialPatch(item.answer), hold: 2 } : null;
      }
      if (LABEL[key]) return { patch: materialPatch(key), hold: 2 };
    }
    if (s.id === 'a03') {
      const item = s.compare.items.find(i => i.key === key);
      if (item) return { patch: item.patch, hold: s.compare.hold ?? 2, match: s.compare.match !== false };
    }
    if (s.id === 'a07') {
      const card = s.map.cards.find(c => c.id === key);
      if (card) return { patch: card.replay.patch, hold: card.replay.hold ?? 2 };
    }
    return null;
  }

  function play(kind, opts = {}) {
    if (!st.active) return;
    if (kind === 'once' || kind === 'hold') return playLive(kind, opts);
    if (kind === 'A' || kind === 'B') return playAB(kind);
    const ref = refPatch(kind);
    if (!ref) return;
    return playPatch(kind, ref.patch, {
      hold: ref.hold, match: ref.match ?? true,
      onPlay: () => {
        const mm = m(st.step.id);
        (mm.heard ??= {})[kind] = true;
        update();
      }
    });
  }
  function stopPlay() {
    if (st.playing?.kind === 'hold' && st.playing.phase === 'on') { releaseNote(playToken); return; }
    halt();
    engine.cutLive();
  }

  // ---------------------------------------------------------------- A02 재료
  function materialPatch(key) { return C.STEPS[1].materials.find(item => item.key === key)?.patch ?? C.L0; }
  function hiddenOrder() {
    const mm = m('a02');
    mm.hidden ??= C.STEPS[1].hidden.shuffle ? shuffle(C.STEPS[1].hidden.pool) : [...C.STEPS[1].hidden.pool];
    return mm.hidden;
  }
  function abxOrder() {
    save = S.current();
    const order = save.checks?.C01?.order;
    if (Array.isArray(order) && order.length === 3) return order;
    const fresh = C.STEPS[1].abx.shuffle ? shuffle(C.STEPS[1].abx.items) : [...C.STEPS[1].abx.items];
    S.update(x => { x.checks.C01 = { ...(x.checks.C01 ?? {}), order: fresh }; });
    save = S.current();
    return fresh;
  }
  function abxState() {
    save = S.current();
    const c = save.checks?.C01 ?? {};
    const order = abxOrder();
    const items = order.map((answer, index) => {
      const ok = Array.isArray(c.items) && c.items[index] === true;
      const tries = Array.isArray(c.tries) ? (c.tries[index] ?? 0) : 0;
      return { index, answer, ok, tries, finished: ok || tries >= S.C01_MAX_TRIES };
    });
    return { items, current: items.find(item => !item.finished) ?? null, done: items.every(item => item.finished) };
  }
  function abxItem() { return abxState().current; }

  function answerABX(choice) {
    const item = abxItem();
    if (!item) return;
    const ok = choice === item.answer;
    S.update(x => S.recordCheck(x, 'C01', { index: item.index, answer: choice, ok }));
    save = S.current();
    const abx = C.STEPS[1].abx;
    let text;
    if (ok) text = abx.right[item.answer];
    else if (item.tries + 1 >= abx.maxTries) {
      text = abx.reveal.replace('{answer}', LABEL[item.answer]).replace('{clue}', abx.clues[item.answer]);
    } else text = item.answer === 'noise' ? abx.wrong.noise : abx.wrong.tonal;
    m('a02').msg = { ok, text, index: item.index };
    if (m('a02').heard) delete m('a02').heard.x;
    emit('result', { checkId: 'C01-' + (item.index + 1), pass: ok });
    update();
  }

  // ---------------------------------------------------------------- 확인하기
  function checkId() {
    if (!st.step) return null;
    if (isMission()) return st.missionId;
    return RENDER_CHECKS[st.step.id] ?? null;
  }
  function checkBlock() {
    if (teacher) return '';
    if (isMission()) {
      const mm = m(st.missionId);
      if (!mm.heardA || !mm.heardB) return 'A 목표 소리와 B 내 소리를 먼저 번갈아 들어 보세요.';
      const diag = S.current().missions?.[st.missionId]?.diag ?? [];
      if (!diag.length) return '무엇이 다르게 들렸는지 하나 이상 먼저 골라 주세요.';
    }
    if (!st.listened) return '손잡이를 바꾼 뒤에는 ▶ 한 번 듣기로 내 소리를 먼저 들어 보세요.';
    return '';
  }

  // 판정만 한다(기록은 keep). 무대는 내 소리를 끝까지 들려준 뒤에 기록한다.
  async function assess(id, values, hold) {
    const entry = await rendered(values, hold);
    if (!entry) return { id, pass: false, unavailable: true, failed: true, text: C.feedbackFor(id, null).text, notes: [] };
    const result = judge(id, entry.features);
    const diag = S.current().missions?.[id]?.diag ?? [];
    const fb = C.feedbackFor(id, result, { values, start: startPatch(), features: entry.features, diag });
    return { id, values, result, pass: result.pass, unavailable: result.why === 'quiet', text: fb.text, notes: fb.notes };
  }
  function keep(verdict, key) {
    const { id, values, result, pass, unavailable, text, notes } = verdict;
    if (verdict.failed) { m(key).result = { unavailable, text }; return; }
    if (!unavailable) {
      if (id === 'C02') S.update(x => S.recordCheck(x, 'C02', { render: result }));
      else if (C.MISSIONS[id]) S.update(x => S.recordCheck(x, id, { ...result, patch: values }));
      else S.update(x => S.recordCheck(x, id, result));
      if (C.MISSIONS[id]) maybeOptionalDone();
    }
    save = S.current();
    m(key).result = { checkId: id, pass, unavailable, star: result.star, text, notes, traits: result.traits, at: Date.now() };
    emit('result', { checkId: id, pass, unavailable, star: result.star, why: result.why });
  }

  async function check() {
    const id = checkId();
    if (!id || st.busy) return;
    const blocked = checkBlock();
    const key = isMission() ? st.missionId : st.step.id;
    if (blocked) { m(key).result = { pending: true, text: blocked }; update(); return; }
    if (st.playing) halt();
    const token = ++checkToken, s = st.step, missionId = st.missionId;
    const values = copy(sess.values);
    const hold = s.eval?.hold ?? 2;
    st.busy = 'check';
    emit('busy', { busy: true });
    update();
    try {
      const verdict = await assess(id, values, hold);
      if (token !== checkToken || !st.active || st.step !== s || st.missionId !== missionId) return;
      keep(verdict, key);
    } finally {
      if (token === checkToken) {
        st.busy = null;
        emit('busy', { busy: false });
        update();
        ui.focusResult();
      }
    }
  }

  function maybeOptionalDone() {
    if (!st.m3Optional) return;
    const ms = S.current().missions ?? {};
    if (ms.M1?.auto?.pass && ms.M2?.auto?.pass) S.update(x => S.markDone(x, 'a06'));
  }

  // ---------------------------------------------------------------- 답하기
  function answer(kind, value) {
    if (!st.active) return;
    const s = st.step;
    if (kind === 'C01') return answerABX(value);
    if (kind === 'C02') {
      S.update(x => S.recordCheck(x, 'C02', { ox: value }));
      save = S.current();
      m('a03').ox = value;
      emit('result', { checkId: 'C02', ox: value });
      return update();
    }
    if (kind === 'A03' || kind === 'MC01') {
      const key = kind === 'A03' ? 'A03' : 'A04';
      S.update(x => S.setPredict(x, key, String(value)));
      m(s.id).predict = String(value);
      return update();
    }
    if (kind === 'word') {
      const words = (m('a02').words ??= {});
      const list = words[value.label] ??= [];
      const at = list.indexOf(value.word);
      if (at >= 0) list.splice(at, 1); else list.push(value.word);
      return update();
    }
    if (kind === 'diag') {
      const current = [...(S.current().missions?.[st.missionId]?.diag ?? [])];
      const at = current.indexOf(value);
      if (at >= 0) current.splice(at, 1); else current.push(value);
      S.update(x => S.setDiag(x, st.missionId, current));
      return update();
    }
    if (kind === 'map-card') { m('a07').selected = value; m('a07').msg = null; return update(); }
    if (kind === 'map-cell') return placeCard(value);
    if (kind === 'sentence') { S.update(x => S.setSentence(x, value)); return; }
  }

  function placeCard(cell) {
    const map = C.STEPS[6].map, mm = m('a07');
    const placed = (mm.placed ??= new Set(S.current().map?.ok ? map.cards.map(c => c.id) : []));
    const card = map.cards.find(c => c.id === mm.selected);
    if (!card || placed.has(card.id)) return;
    if (card.cell === Number(cell)) {
      placed.add(card.id);
      mm.msg = { ok: true, text: map.right.replace('{why}', card.why) };
      mm.selected = map.cards.find(c => !placed.has(c.id))?.id ?? null;
      if (placed.size === map.cards.length) S.update(x => S.recordCheck(x, 'MAP', { ok: true }));
    } else {
      mm.msg = { ok: false, text: map.wrong };
      S.update(x => S.recordCheck(x, 'MAP', { ok: false }));
    }
    save = S.current();
    emit('result', { checkId: 'MAP', pass: placed.size === map.cards.length });
    update();
  }

  function selfCheck(missionId, value) {
    S.update(x => S.setSelf(x, missionId, value));
    save = S.current();
    update();
  }

  function hint() {
    const s = st.step;
    const key = isMission() ? st.missionId : s.id;
    const list = isMission() ? mission().hints : s.hints;
    const mm = m(key);
    if (mm.hint >= list.length) return;
    mm.hint++;
    S.update(x => S.addHint(x, key, mm.hint));
    update();
  }

  function reset() {
    const patch = startPatch();
    halt();
    loadValues(copy(patch), patch);
    st.listened = false;
    storeValues();
    update();
  }

  function material(key) {
    const patch = materialPatch(key);
    for (const id of ['oscillator_pulse_amplitude', 'oscillator_saw_amplitude', 'oscillator_noise_amplitude', 'amplitude']) {
      sess.values[id] = patch[id];
    }
    bridge.apply(copy(sess.values));
    st.listened = false;
    storeValues();
    ui.values();
    m('a02').material = key;
    update();
    playLive('once');
  }

  function selectMission(id) {
    if (!C.MISSIONS[id] || id === st.missionId || !isMission()) return;
    storeValues();
    halt();
    st.missionId = id;
    st.listened = false;
    ui.enterStep(st.step);
    loadValues(missionValues.get(id) ?? copy(C.MISSIONS[id].start), C.MISSIONS[id].start);
    update();
    idle(() => prerender(st.step));
  }

  // ---------------------------------------------------------------- 진행
  function stepDone(id) {
    save = S.current();
    return save.done?.[id] === true;
  }
  function neighbour(dir) {
    const i = ORDER.indexOf(st.step.id);
    const next = ORDER[i + dir];
    if (!next) return null;
    return next;
  }
  function go(target) {
    if (!st.active) return;
    let id = target;
    if (target === 'next' || target === 'prev') id = neighbour(target === 'next' ? 1 : -1);
    if (!id) { if (target === 'next') location.hash = '#/ko/playground'; return; }
    if (target === 'next' && !teacher && !S.canEnter(id, S.current(), false)) {
      // 다음 단계가 아직 닫혀 있으면 지금 단계를 끝낸 것으로 친 뒤에만 연다(넘어가기).
      S.update(x => S.markDone(x, st.step.id));
    }
    location.hash = '#/ko/learn/' + id;
  }
  // 확인 없이 다음 단계로(인라인 띠의 '넘어가기').
  function skip() {
    S.update(x => S.markDone(x, st.step.id));
    if (st.step.id === 'a06' && !st.m3Optional) { /* 끝낸 것으로만 표시 */ }
    S.flush();
    go('next');
  }
  function finished() {
    const s = st.step;
    if (!s) return false;
    if (s.kind === 'recipe') return true;
    if (s.id === 'a01') return st.listened || stepDone('a01') || Boolean(m('a01').played);
    return stepDone(s.id);
  }

  async function submit() {
    if (st.submit?.state === 'sending' || !C.SUBMIT_ENABLED) return;
    const texts = C.STEPS[6].submit;
    st.submit = { state: 'sending', text: '보내는 중이에요…' };
    update();
    S.flush();
    let res;
    try { res = await window.Classroom?.submit?.(S.submitPayload(S.current())); }
    catch { res = null; }
    if (!res) res = { ok: false };
    if (res.teacher) st.submit = { state: 'teacher', text: texts.teacher };
    else if (res.ok && res.offline) st.submit = { state: 'offline', text: texts.offline };
    else if (res.ok) st.submit = { state: 'ok', text: texts.ok };
    else st.submit = { state: 'fail', text: res.error ? texts.fail + ' (' + res.error + ')' : texts.fail };
    if (res.ok && !res.teacher) S.update(x => S.markSubmitted(x));
    save = S.current();
    update();
  }

  function importToPlayground() {
    if (!C.allowImport) return;
    S.setImportBackup(bridge.getFreeState());
    bridge.importPatch(copy(sess.values));
  }

  // R1: 시퀀스는 30초 뒤 저절로 멈춘다(REV-03).
  const sequenceButton = document.getElementById('sequence-toggle');
  if (sequenceButton) {
    new MutationObserver(() => {
      clearTimeout(timers.seq);
      if (!st.active || sequenceButton.getAttribute('aria-pressed') !== 'true') return;
      const max = (st.step?.seqMax ?? 30) * 1000;
      timers.seq = setTimeout(() => {
        if (bridge.sequenceRunning()) { bridge.stopSequence(); ui.notice('시퀀스는 30초 뒤 저절로 멈춰요. 다시 누르면 또 들을 수 있어요.'); }
      }, max);
    }).observe(sequenceButton, { attributes: true, attributeFilter: ['aria-pressed'] });
  }

  // ---------------------------------------------------------------- 보기(화면이 읽는 상태)
  function view() {
    save = S.current();
    const s = st.step;
    const key = s ? (isMission() ? st.missionId : s.id) : null;
    return {
      teacher, step: s, save, rules: st.rules, values: sess.values, playing: st.playing, busy: st.busy,
      listened: st.listened, missionId: st.missionId, mission: isMission() ? mission() : null,
      memo: key ? m(key) : null, stepMemo: s ? m(s.id) : null, m3Optional: st.m3Optional,
      checkId: checkId(), checkBlock: checkBlock(), finished: finished(), submit: st.submit,
      abx: s?.id === 'a02' ? abxState() : null, hidden: s?.id === 'a02' ? hiddenOrder() : null,
      placed: s?.id === 'a07' ? (m('a07').placed ??= new Set(save.map?.ok ? s.map.cards.map(c => c.id) : [])) : null,
      score: S.computeScore(save), memoryOnly: S.isMemoryOnly(), notice: st.notice,
      canEnter: id => S.canEnter(id, save, teacher), recipesOpen: S.recipesOpen(save),
      cellDone: cell => stepDone(CELL_STEP[cell]),
      reduced: bridge.reducedMotion?.matches ?? false
    };
  }

  const api = {
    // 교사 시범은 무대가 열려 있으면 무대에서 울린다.
    play: (kind, opts) => onStage() ? stage.once(opts?.hold) : play(kind, opts),
    stopPlay: () => onStage() ? stage.halt() : stopPlay(),
    check, reset, hint, answer, go, skip, submit, importToPlayground,
    self: selfCheck, material, mission: selectMission,
    setControl: (id, value) => setControl(id, value),
    view,
    // 교사용(학생 화면에는 노출하는 단추가 없다)
    loadDemoPatch(patch) {
      if (!teacher || !st.active || !patch) return;
      if (onStage()) return stage.demo(copy(patch));
      halt();
      Object.assign(sess.values, copy(patch));
      bridge.apply(copy(sess.values));
      st.listened = false;
      storeValues();
      ui.values();
      scheduleOutline();
      update();
    },
    setTempUnlock(ids) {
      if (!teacher) return;
      st.tempUnlock = Array.isArray(ids) ? ids.filter(id => id in C.PARAM_LABELS) : [];
      if (st.step) { st.rules = rulesFor(st.step); ui.board(); update(); }
      if (onStage()) stage.unlock();
    },
    getMissionTarget(id) { return C.MISSIONS[id] ? copy(C.MISSIONS[id].target) : null; },
    setMissionOptional(on) {
      if (!teacher) return;
      st.m3Optional = Boolean(on);
      maybeOptionalDone();
      update();
    }
  };

  const ui = createLearnUI({
    root: document.getElementById('learn'), board: bridge.board, api, teacher,
    analyser: () => engine.analyser, lfoValue: bridge.lfoValue
  });

  return {
    get active() { return st.active; },
    session() { return sess; },
    enter, leave,
    setControl: (id, value) => setControl(id, value),
    telemetry(data) { if (onStage()) stage.telemetry(data); else if (st.active) ui.telemetry(data); },
    stop() {
      if (onStage()) stage.halt();
      playToken++; checkToken++;
      clearTimers();
      playingNote = null;
      const changed = Boolean(st.busy || st.playing);
      st.busy = null;
      st.playing = null;
      if (changed && st.active) ui.render();
    },
    release() {
      if (onStage()) return stage.release();
      if (!st.playing || st.playing.kind !== 'once' && st.playing.kind !== 'hold') return;
      if (playingNote) { playingNote = null; }
      if (st.playing.phase === 'on') releaseNote(playToken);
    },
    clear() {
      S.clear();
      save = S.current();
      stepValues.clear(); missionValues.clear();
      for (const k of Object.keys(memo)) delete memo[k];
      st.submit = null; st.missionId = 'M1';
      stage?.clear();
    },
    status() {
      if (!st.active || !st.step) return '';
      if (document.body.dataset.stage) return '소리 실험실 · ' + st.step.no + '단계예요.';
      const running = engine.context?.state === 'running';
      if (!running) return '▶ 한 번 듣기를 눌러 첫 소리를 내 보세요. 소리가 안 나면 기기 음량을 확인해요.';
      return '소리 실험실 · ' + st.step.shortTitle + ' 단계예요. 강조된 손잡이를 바꾸며 들어 보세요.';
    },
    syncChrome() { ui.chrome(st.active, view()); },
    api
  };
}
