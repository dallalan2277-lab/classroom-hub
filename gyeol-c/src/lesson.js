import * as M from './music.js';
import * as E from './edit.js';
import { $ } from './panel.js';
import { pack } from './store.js';
import { puzzle, inspect, excerpt } from './lesson-model.js';
import { listener } from './listen.js';
import { pulled } from './say.js';

const KEY = 'gyeol-c-lesson-v1';
const steps = [...document.querySelectorAll('#steps button')];
const ea = $('#ear'), record = $('#record'), compare = $('#compare'), change = $('#change');
const reason = $('#reason'), saveState = $('#saveState'), playPair = $('#playPair');
const answer = $('#answer'), status = $('#listenState'), result = $('#verdict');
const choices = [...answer.querySelectorAll('button')];
const beats = [...document.querySelectorAll('#passes span')];
const show = (e, text) => { if (e.textContent !== text) e.textContent = text; };
const pairName = p => p[0] + '·' + p[1] + '마디';
const name = (s, c, j) => M.solName(M.strandAt(c, j), c, s.mode);
// 이 단추로는 고른 한 줄만 옮긴다. 앞뒤 마디와 다른 두 줄의 들어오는 때도 지킨다.
function stepOne(s, f) {
  const c = E.getCell(s, f.span);
  for (const dir of [1, -1]) {
    const v = M.pullOne(c, f.j, M.strandAt(c, f.j) + dir);
    if (!v) continue;
    if (c.late) v.late = [...c.late];
    const next = E.copy(s);
    E.setCell(next, f.span, v);
    if (JSON.stringify(s.h.map(b => b.map(x => x.late))) !== JSON.stringify(next.h.map(b => b.map(x => x.late)))) continue;
    return { next, c, v, dir };
  }
  return null;
}
const changedBar = (a, b) => {
  if (!a || a.bars !== b.bars || a.beats !== b.beats) return -1;
  const changed = b.h.map((x, i) => JSON.stringify(a.h[i]) === JSON.stringify(x) ? -1 : i).filter(i => i >= 0);
  return changed.length === 1 ? changed[0] : -1;
};

export function lesson(A) {
  let state = {}, mode = 1, active = false, challenge, done, answered, latest, older, previousBar;
  const sound = listener(A);
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* 메모리에서만 */ }
  if (!state || typeof state !== 'object' || Array.isArray(state)) state = {};
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch { return false; }
  };
  const setLabel = n => steps.forEach(b => {
    if (+b.dataset.step === n) b.setAttribute('aria-current', 'step');
    else b.removeAttribute('aria-current');
  });
  function close() {
    sound.stop();
    if (ea.open) ea.close();
    if (record.open) record.close();
    setLabel(mode);
  }
  function select(bar, j = -1) {
    const k = A.comp.G.sp.findIndex(x => x.bar === bar);
    A.focus = { span: Math.max(0, k), j };
    A.reveal(A.comp.G.sp[A.focus.span].t0);
  }
  function move(n, resume = false) {
    if (A.act) A.drop();
    close();
    A.leaveAB();
    if (n === 2 || n === 4) {
      A.hn = (A.hn || 0) + 1;
      A.wait = 0;
      A.sound.stop(.08);
      A.sound.release(.08);
      setLabel(n);
      if (n === 2) openEar();
      else openRecord();
      return;
    }
    mode = n;
    A.guided = !!mode;
    document.body.dataset.lesson = String(mode);
    setLabel(mode);
    if (!resume) { state.mode = mode; save(); }
    if (mode) {
      A.invite = null;
      A.tool = 'pull';
      A.scope = 'flow';
      A.sel = A.pick = A.hover = null;
      select(mode === 3 && A.song.bars >= 8 ? 7 : 0);
      if (A.sound.mute.pad) {
        A.sound.mute = {};
        $('[data-do=solo]').setAttribute('aria-pressed', 'false');
      }
      if (mode === 1) A.say('밝은 줄은 함께 울리는 음이에요. 굵은 검은 선은 멜로디예요.');
      else A.say(A.song.bars < 8 ? '지금 만든 소리가 뒤에서도 들리게 이어 붙이세요.' : '마디를 고르고 밝은 줄을 위나 아래로 당겨 보세요.');
    }
    show($('#studio'), mode ? '모든 도구' : '수업으로');
    A.refresh();
    A.resize();
  }
  function sync() {
    if (!active || !mode || A.act || A.ab || A.idea) return;
    const s = A.song;
    if (latest !== s) {
      if (latest && sound.button === compare) sound.stop();
      latest = s;
      older = A.store.can(-1) ? JSON.parse(A.store.log[A.store.i - 1].j) : null;
      previousBar = changedBar(older, s);
    }
    const intro = mode === 1, back = previousBar >= 0;
    const f = A.focus || { span: 0, j: -1 }, cell = A.comp.G.sp[f.span] || A.comp.G.sp[0];
    const label = name(s, cell.c, f.j), bar = cell.bar + 1;
    change.disabled = false;
    let title, hint, action, other;
    if (intro) {
      if (back) {
        title = (previousBar + 1) + '마디가 어떻게 들리나요?';
        hint = '바꾸기 전과 후를 이어 들어요. 그대로 남은 음과 움직인 음에 귀 기울이세요.';
        other = '전후 이어 듣기';
        action = '귀로 찾기';
      } else {
        title = bar + '마디의 ‘' + label + '’ 줄을 위로 당겨 보세요';
        hint = '세 음이 함께 울리면 화음이에요. 한 줄을 올리면 멜로디도 따라갈까요?';
        other = bar + '마디 먼저 듣기';
        action = label + ' 올려 듣기';
      }
    } else {
      const checks = inspect(s, A.comp);
      if (s.bars < 8) {
        title = '내가 바꾼 곡을 이어 볼까요?';
        hint = '앞의 멜로디를 되풀이하고, 네 마디 뒤 한 곳만 높이를 바꿔요.';
        action = s.bars + '마디 더 잇기';
      } else if (!checks.met) {
        title = checks.same.length ? '한 마디에만 변화를 주세요' : '같은 멜로디를 한 번 더 들려주세요';
        hint = checks.same.length
          ? '네 마디 뒤 한 곳은 그대로, 한 곳은 같은 리듬에 다른 높이로 들리게 해 보세요.'
          : '1마디와 5마디처럼 네 마디 차이로 멜로디가 같은 곳을 남겨요.';
        const step = stepOne(s, f);
        change.disabled = !step;
        action = step ? bar + '마디 ' + label + ' 줄만 ' + (step.dir > 0 ? '올리기' : '내리기') : '다른 줄을 고르세요';
      } else {
        title = '되풀이한 곳과 바꾼 곳이 들리나요?';
        hint = pairName(checks.same[0]) + '는 같은 멜로디예요. ' + pairName(checks.changed[0]) + '는 리듬이 같고 높이가 달라요.';
        action = '두 마디 비교';
      }
      other = s.bars < 8 ? '지금 곡 듣기' : '고른 마디 듣기';
    }
    show($('#question'), title);
    show($('#listenFor'), hint);
    show(change, action);
    if (sound.button !== compare) show(compare, other);
    show($('#next'), intro ? (back ? '내 곡 만들기' : '귀로 찾기') : '조건과 기록');
    $('#next').hidden = intro && back;
    compare.classList.toggle('strong', intro && back);
    change.classList.toggle('strong', !intro || !back);
  }
  function compareClips(clips, labels) {
    sound.play(compare, clips, (kind, i) => {
      compare.setAttribute('aria-busy', String(kind === 'load'));
      if (kind === 'load') show(compare, '소리 준비 중 · 취소');
      else if (kind === 'playing') {
        show(compare, labels[i] + ' · 멈춤');
        A.live(labels[i]);
      } else {
        sync();
        if (kind === 'error') A.say('소리를 준비하지 못했어요. 연결을 확인하고 다시 눌러 주세요.');
      }
    });
  }
  function selectedBar() { return A.comp.G.sp[A.focus?.span || 0].bar; }
  function playBar() {
    if (mode === 1 && previousBar >= 0) {
      compareClips([excerpt(older, previousBar), excerpt(A.song, previousBar)], ['바꾸기 전', '바꾼 뒤']);
    } else if (mode === 3 && A.song.bars < 8) A.do.play();
    else compareClips([excerpt(A.song, selectedBar())], [(selectedBar() + 1) + '마디']);
  }
  function act() {
    sound.stop();
    if (mode === 1 && previousBar >= 0) { move(2); return; }
    if (mode === 3 && A.song.bars < 8) {
      A.do.longer('same');
      select(A.song.bars - 1);
      A.refresh();
      return;
    }
    if (mode === 3) {
      const checks = inspect(A.song, A.comp);
      if (checks.met) {
        const pair = checks.changed[0];
        compareClips(pair.map(n => excerpt(A.song, n - 1)), pair.map(n => n + '마디'));
        return;
      }
      if (!A.focus) select(0);
      const step = stepOne(A.song, A.focus);
      if (!step) { A.say('다른 줄을 고르세요.'); return; }
      const x = A.comp.G.sp[A.focus.span];
      A.commit(step.next, pulled(step.c, step.v, x.bar, A.song.mode, x.half));
      if (!A.sound.playing) A.hear(x.t0, x.t1);
      return;
    }
    if (!A.focus) select(0);
    A.do.pull(1);
    if (mode === 1 && previousBar >= 0) playBar();
  }

  function openEar() {
    done = answered = false;
    challenge = puzzle(Math.floor(Math.random() * 4));
    answer.disabled = true;
    choices.forEach(b => { b.removeAttribute('aria-pressed'); b.removeAttribute('data-correct'); });
    beats.forEach(b => b.classList.remove('playing'));
    show(result, '');
    show(status, '두 연주를 끝까지 들은 다음 마디를 고르세요.');
    show(playPair, '두 연주 이어 듣기');
    $('#again').hidden = true;
    show($('#toSong'), '지금은 건너뛰기');
    if (!ea.open) ea.showModal();
    playPair.focus({ preventScroll: true });
  }
  function earPlayback() {
    sound.play(playPair, challenge.clips, (kind, i, bar) => {
      beats.forEach((b, k) => b.classList.toggle('playing', kind === 'playing' && k === i * 4 + bar));
      playPair.setAttribute('aria-busy', String(kind === 'load'));
      if (kind === 'load') {
        show(playPair, '소리 준비 중 · 취소');
        show(status, '바이올린 소리를 준비하고 있어요.');
        answer.disabled = true;
        return;
      }
      if (kind === 'playing') {
        show(playPair, '멈춤');
        show(status, (i === 0 ? '처음 연주' : '두 번째 연주') + ' · ' + (bar + 1) + '마디');
        return;
      }
      if (kind === 'complete') done = true;
      show(playPair, kind === 'error' ? '다시 시도' : '다시 이어 듣기');
      answer.disabled = !done || answered;
      show(status, kind === 'error' ? '소리가 준비되지 않았어요. 인터넷 연결을 확인한 뒤 다시 시도하세요.'
        : !done ? '듣기를 멈췄어요. 두 연주를 끝까지 들어 보세요.'
        : answered ? '답을 확인했어요.' : '두 번째 연주에서 높아진 곳을 고르세요.');
    }, challenge.answer);
  }
  function judge(choice) {
    if (!done || answered || answer.disabled) return;
    answered = true;
    const actual = challenge.answer, ok = actual === choice;
    state.ear = { choice, actual, count: (Number(state.ear?.count) || 0) + 1 };
    const saved = save();
    choices[choice - 1].setAttribute('aria-pressed', 'true');
    choices[actual - 1].dataset.correct = 'true';
    answer.disabled = true;
    show(result, (ok ? '맞아요. ' : choice + '마디를 골랐어요. ') + '두 번째 연주의 ' + actual + '마디가 더 높아요.' +
      (!saved ? ' 이 기기에서는 저장할 수 없어요.' : ''));
    show(status, '다시 들을 때는 ' + actual + '마디의 첫 음을 비교해 보세요.');
    $('#again').hidden = false;
    show($('#toSong'), '내 곡 만들기');
    (ok ? $('#toSong') : $('#again')).focus({ preventScroll: true });
  }

  function noteId() { return pack({ ...A.song, title: '' }); }
  const saveNote = $('#saveNote');
  function noteStatus() {
    const stale = !!reason.value.trim() && state.piece !== noteId();
    saveNote.disabled = !reason.value.trim() || (!stale && state.confirmed && !A.store.none);
    show(saveNote, stale ? '이 곡에 기록하기' : '기록 남기기');
    show(saveState, !reason.value.trim() ? '내용은 이 기기에만 남아요.' : stale ? '곡이 바뀌었어요. 이 문장이 여전히 맞나요?'
      : state.confirmed ? '이 기기에 기록했어요. 선생님께 이 화면을 보여 주세요.' : '이 기기에 쓰던 문장을 저장했어요.');
  }
  function write(confirm) {
    state.text = reason.value;
    state.piece = noteId();
    state.confirmed = confirm;
    const ok = save();
    A.store.save();
    noteStatus();
    if (!ok || A.store.none) {
      state.confirmed = false;
      show(saveState, '저장하지 못했어요. 닫기 전에 문장을 복사해 두세요.');
      saveNote.disabled = !reason.value.trim();
    }
  }
  function openRecord() {
    const c = inspect(A.song, A.comp), list = $('#evidence');
    show($('#pieceName'), (A.song.title || '제목 없는 곡') + ' · ' + c.bars + '마디');
    list.replaceChildren();
    function row(ok, txt) {
      const li = document.createElement('li'), label = document.createElement('b');
      label.textContent = ok ? '확인' : '할 일';
      li.append(label, document.createTextNode(txt));
      list.append(li);
    }
    row(c.bars >= 8, c.bars >= 8 ? c.bars + '마디 곡을 만들었어요.' : '여덟 마디 이상으로 이어 보세요.');
    row(!!c.same.length, c.same.length ? pairName(c.same[0]) + '에 같은 멜로디가 들려요.' : '네 마디 뒤에 멜로디를 그대로 되풀이하세요.');
    row(!!c.changed.length, c.changed.length ? pairName(c.changed[0]) + '는 리듬이 같고 높이가 달라요.' : '또 한 곳은 네 마디 뒤에 리듬을 두고 높이만 바꾸세요.');
    const r = state.ear;
    show($('#earResult'), r ? '최근 문제에서 ' + r.choice + '마디를 골랐어요. ' +
      (r.choice === r.actual ? '달라진 마디를 찾았어요.' : '달라진 곳은 ' + r.actual + '마디예요.') : '아직 두 연주를 듣고 마디를 고르지 않았어요.');
    reason.value = typeof state.text === 'string' ? state.text.slice(0, 280) : '';
    noteStatus();
    record.showModal();
    record.scrollTop = 0;
  }
  reason.addEventListener('input', () => write(false));
  function keepWritingVisible() {
    if (!record.open || document.activeElement !== reason) return;
    requestAnimationFrame(() => {
      if (!record.open || document.activeElement !== reason) return;
      const rect = reason.getBoundingClientRect(), view = window.visualViewport;
      const height = view?.height || innerHeight;
      const top = Math.max(record.getBoundingClientRect().top, view?.offsetTop || 0);
      const bottom = Math.min(record.getBoundingClientRect().bottom, (view?.offsetTop || 0) + height);
      if (rect.top < top + 8 || rect.bottom > bottom - 8)
        record.scrollTop += rect.top - top - Math.max(8, (bottom - top - rect.height) / 2);
    });
  }
  reason.addEventListener('focus', keepWritingVisible);
  window.addEventListener('resize', keepWritingVisible);
  window.visualViewport?.addEventListener('resize', keepWritingVisible);
  saveNote.onclick = () => write(true);
  for (const dialog of [ea, record]) {
    dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
    dialog.querySelector('[data-dismiss]').onclick = close;
    dialog.addEventListener('click', e => {
      if (e.target === dialog) {
        const box = dialog.getBoundingClientRect();
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) close();
      }
    });
  }
  document.querySelectorAll('[data-step]').forEach(b => b.onclick = () => move(+b.dataset.step));
  $('#again').onclick = () => { sound.stop(); openEar(); earPlayback(); };
  $('#studio').onclick = () => move(mode ? 0 : A.song.bars >= 8 ? 3 : 1);
  $('#next').onclick = () => move(mode === 1 ? 2 : 4);
  compare.onclick = playBar;
  change.onclick = act;
  playPair.onclick = earPlayback;
  choices.forEach(b => b.onclick = () => judge(+b.dataset.answer));
  return {
    sync,
    start(external, mine) {
      active = true;
      const saved = [0, 1, 3].includes(state.mode) ? state.mode : A.song.bars >= 8 ? 3 : 1;
      move(external ? 0 : mine ? saved : 1, true);
    }
  };
}
