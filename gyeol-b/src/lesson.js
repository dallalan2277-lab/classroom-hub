import * as M from './music.js';
import { LEVELS, EXAM, assess } from './rules.js';
import { coach } from './guide.js';
import { hearing } from './hearing.js';

const KEY = 'gyeol-b-lesson-v1';
const $ = id => document.getElementById(id);
const blank = () => ({ level: 0, bar: 1 + Math.floor(Math.random() * 4), answer: 0, why: '' });
function read() {
  const data = blank();
  try {
    const old = JSON.parse(localStorage.getItem(KEY));
    if (old && Number.isInteger(old.level) && old.level >= 0 && old.level <= EXAM &&
      [1, 2, 3, 4].includes(old.bar) && [0, 1, 2, 3, 4].includes(old.answer)) {
      Object.assign(data, { level: old.level, bar: old.bar, answer: old.answer,
        why: typeof old.why === 'string' ? old.why.slice(0, 240) : '' });
    }
  } catch (_) { /* 기기 저장이 차단된 경우 현재 화면에서 계속한다 */ }
  return data;
}

export function lesson(A) {
  const data = read(), book = $('report'), map = $('syllabus');
  let lastSong, r, actions = [], saved = true;
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); saved = true; }
    catch (_) { saved = false; }
    $('keep').textContent = saved ? '이 기기에만 기록해요. 선생님께 화면을 보여 주세요.' : '저장할 수 없는 기기예요. 창을 닫기 전에 선생님께 보여 주세요.';
    $('whySaved').textContent = !data.why.trim() ? '아직 쓰지 않았어요.' : saved ? '이 기기에 문장을 저장했어요.' : '문장이 이 화면에만 남아 있어요.';
  };
  const ear = hearing(A.sound, book, data, save);
  const scale = $('noteRow');
  for (let y = 0; y < 7; y++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.onclick = () => {
      const z = A.comp.G.at(solfaTick());
      const label = M.solAt(y, z, A.song.mode);
      if (A.sound.playing) A.sound.stop();
      A.note(M.midiAt(y, z, A.song), 0);
      A.say(label + ' 소리예요. ' + (z.pcs.includes(y) ? '지금 이 화음에서 함께 울리는 음이에요.' : '이 화음과는 다른 음이에요.'));
    };
    scale.append(b);
  }
  function solfaTick() {
    const x = A.focus ? A.comp.G.sp[A.focus.span] : A.comp.G.sp.find(s => s.bar === 1);
    return Math.floor((x.t0 + x.t1) / 2);
  }
  function solfa() {
    const hide = data.level !== 0 || A.song.parts.length > 0 || A.tool !== 'pull' || !!A.idea || !!A.ab;
    $('solfa').hidden = hide;
    if (hide) return;
    const t = solfaTick(), z = A.comp.G.at(t);
    $('solfaInfo').textContent = '밑줄은 ' + (1 + Math.floor(t / M.barTicks(A.song))) + '마디에서 함께 울리는 음이에요.';
    [...scale.children].forEach((b, y) => {
      const name = M.solAt(y, z, A.song.mode), on = z.pcs.includes(y);
      b.textContent = name;
      b.classList.toggle('member', on);
      b.setAttribute('aria-label', name + ' 듣기' + (on ? ', 화음을 이루는 음' : ''));
    });
  }
  $('why').addEventListener('input', e => { data.why = e.target.value; save(); });
  $('moreTools').addEventListener('click', () => {
    const open = document.body.classList.toggle('showTools');
    $('moreTools').setAttribute('aria-expanded', open);
  });
  // 작은 화면에서도 같은 단추를 그대로 옮겨 비교·반주·내보내기를 유지한다.
  const compact = matchMedia('(max-height:740px) and (min-height:481px) and (max-width:610px)');
  const small = matchMedia('(max-width:610px), (max-height:480px) and (max-width:960px)');
  const extra = document.querySelector('#dock .end'), tools = [...extra.children];
  const compare = document.querySelector('[data-do=ab]'), history = compare.parentElement;
  function moveTools() {
    (compact.matches ? $('songTools') : extra).append(...tools);
    (small.matches ? $('songTools') : history).append(compare);
  }
  for (const q of [small, compact]) q.addEventListener('change', moveTools);
  moveTools();
  function closeTools() {
    if (!document.body.classList.contains('showTools')) return;
    document.body.classList.remove('showTools');
    $('moreTools').setAttribute('aria-expanded', 'false');
  }
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('#songTools,#moreTools,#pop')) closeTools();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('pop').hidden && document.body.classList.contains('showTools')) {
      closeTools(); $('moreTools').focus();
    }
  });
  function quiet() {
    A.do.close(); A.leaveAB();
    if (A.act) A.drop();
    A.hn = (A.hn || 0) + 1; A.wait = 0; A.was = false;
    A.sound.stop(); A.sound.release(.07);
  }
  for (const d of [map, book]) {
    d.querySelectorAll('[data-close]').forEach(b => b.onclick = () => d.close());
    d.addEventListener('keydown', ev => ev.stopPropagation());
  }
  function report() {
    quiet();
    save();
    $('checkTitle').textContent = '내 곡의 조건  ' + r.flags.filter(Boolean).length + ' / ' + EXAM;
    $('evidence').replaceChildren(...LEVELS.map(([name, rule], i) => {
      const li = document.createElement('li'), condition = document.createElement('strong'), proof = document.createElement('span');
      condition.textContent = rule;
      proof.textContent = (r.flags[i] ? '충족' : '미충족') + ' · ' + r.proof[i];
      li.append(condition, proof);
      return li;
    }));
    $('why').value = data.why;
    $('checkList').open = true;
    book.showModal();
    book.scrollTop = 0;
  }
  function route() {
    quiet();
    const exam = data.level === EXAM;
    $('mapHelp').textContent = exam ? '평가판에서는 결과를 확인하기 전에 연습 안내가 나오지 않아요. 단계를 고르면 연습으로 돌아가요.'
      : '한 곡을 이어 가며 규칙을 하나씩 더해요. 내 곡에서 확인한 결과예요.';
    $('route').replaceChildren(...[...LEVELS, ['힌트 없는 평가판', '내 곡의 조건 확인 · 귀로 찾기 · 까닭 한 문장', 10]].map(([title, rule, time], i) => {
      const b = document.createElement('button');
      b.type = 'button';
      if (i === data.level) b.setAttribute('aria-current', 'step');
      const head = document.createElement('strong'), note = document.createElement('span'), duration = document.createElement('small');
      head.textContent = (i === EXAM ? '' : i + '단계 ') + title;
      duration.textContent = time + '분';
      note.textContent = (!exam && i !== EXAM ? (r.flags[i] ? '충족' : '연습 중') + ' · ' : '') + rule;
      if (!exam && i !== EXAM) {
        const evidence = document.createElement('span');
        evidence.textContent = r.proof[i];
        note.append(evidence);
      }
      b.append(head, duration, note);
      b.onclick = () => { map.close(); go(i); };
      return b;
    }));
    map.showModal();
    map.scrollTop = 0;
  }
  function prepare(i) {
    if (i === EXAM) {
      A.invite = null;
      A.opt.names = false;
      A.say('내 곡을 다듬고 ‘평가 열기’에서 조건과 듣기, 까닭을 확인하세요.');
    } else if (i < 2) {
      A.do.tool('pull');
      const bar = i + 1, k = A.comp.G.sp.findIndex(x => x.bar === bar);
      A.jump(bar * M.barTicks(A.song));
      if (i === 0 && !r.flags[0]) {
        A.focus = null;
        A.invite = { t: (bar + .5) * M.barTicks(A.song), j: 2 };
        A.say('밝은 줄은 함께 울리는 음이에요. 줄을 잡고 움직이거나 위의 단추를 눌러요.');
      } else {
        A.invite = null; A.focus = { span: k, j: 0 }; A.sayCell();
      }
    } else {
      A.invite = null;
      A.do.tool('draw'); A.opt.names = true;
      const item = i === 3 ? r.melody : i === 4 ? r.repeat?.[1] : null;
      const t = i === 5 ? A.comp.end - M.barTicks(A.song) : item?.p.t || 0;
      A.jump(t);
      A.cur = { t, d: M.TICKS, y: 0 };
      if (item) { A.sel = A.song.parts.indexOf(item.p); A.pick = null; }
      if (i === 2) A.say('한 줄로 이어 그은 멜로디가 조각 하나예요. 아래에 ㄱ, ㄴ처럼 이름이 붙어요.');
      if (i === 5) A.say('어디에서 멈추고 이어 갈지 정하세요. 끝 마디는 지금 오른쪽에 있어요.');
    }
    A.refresh();
  }
  function go(i) {
    A.do.close(); A.leaveAB();
    data.level = i;
    save(); render();
    const missing = r.flags.slice(0, i + 1).indexOf(false);
    prepare(i === EXAM || missing < 0 ? i : missing);
    $('lessonMap').focus({ preventScroll: true });
  }
  $('lessonMap').onclick = route;
  $('enterExam').onclick = () => go(EXAM);
  $('advance').onclick = () => data.level === EXAM ? report() : go(data.level + 1);
  $('practice').onclick = e => {
    const b = e.target.closest('button');
    if (!b || A.act) return;
    const action = actions[Number(b.dataset.action)];
    if (action) { A.do.close(); action[1](); }
  };
  function setButtons(list) {
    actions = list;
    const el = $('practice'), key = list.map(x => x[0]).join('|');
    if (el.dataset.labels === key) return;
    const old = el.contains(document.activeElement) ? Number(document.activeElement.dataset.action) : -1;
    el.dataset.labels = key;
    el.replaceChildren(...list.map(([label], i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label; b.dataset.action = i;
      return b;
    }));
    if (old >= 0) (el.children[old] || (!$('advance').disabled && $('advance')) || el.firstElementChild || $('lessonMap')).focus({ preventScroll: true });
  }
  function render() {
    if (!A.song || A.act) return;
    const i = data.level, exam = i === EXAM, preview = A.idea || A.ab;
    if (lastSong !== A.song && !preview) {
      r = assess(A.song, A.comp);
      lastSong = A.song;
    }
    if (!r) return;
    solfa();
    const flags = r.flags.slice(0, i + 1), pending = flags.indexOf(false), all = pending < 0;
    document.body.classList.toggle('exam', exam);
    $('levelName').textContent = exam ? '힌트 없는 평가판' : i + '단계 ' + LEVELS[i][0];
    $('levelCount').textContent = exam ? '연습 단계 보기' : '단계 보기 · 규칙 ' + flags.filter(Boolean).length + '/' + flags.length;
    $('enterExam').hidden = exam || i === 5;
    $('advance').textContent = exam ? '평가 열기' : i === 5 ? '평가판으로' : '다음 단계';
    $('advance').disabled = !exam && (!all || !!preview);
    let prompt;
    if (exam) {
      A.invite = null;
      prompt = { goal: '내 곡을 혼자 완성해요.', tip: '곡의 조건 · 귀로 찾기 · 까닭 한 문장', buttons: [['조건 보기', route]] };
    } else if (preview) {
      prompt = { goal: '지금은 비교해서 듣고 있어요.', tip: '내 곡으로 돌아오면 규칙을 확인해요.', buttons: [['내 곡으로', () => { A.leaveAB(); A.refresh(); }]] };
    } else {
      const k = all ? i : pending;
      prompt = coach(A, r, k);
      if (pending >= 0 && pending < i) prompt.tip = pending + '단계부터 채워요. ' + LEVELS[pending][1];
    }
    $('goal').textContent = prompt.goal;
    $('earTip').textContent = prompt.tip;
    setButtons(prompt.buttons);
  }
  function reset() {
    if (book.open) book.close();
    if (map.open) map.close();
    Object.assign(data, blank());
    $('why').value = '';
    ear.reset();
    save(); render();
  }
  return { render, reset, start() {
    render();
    if (data.level || !r.flags[0]) prepare(data.level);
  } };
}
