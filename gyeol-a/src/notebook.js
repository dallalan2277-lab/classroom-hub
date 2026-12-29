import { earTask, playback } from './listening.js';
import { pack } from './store.js';

const id = v => document.getElementById(v);
const saveKey = 'gyeol-a-listen-v1';
const number = i => Number.isInteger(i) && i >= 0 && i < 4;
const entry = x => x.book || x.n;
const earKey = s => JSON.stringify([s.mode, s.tonic, s.band, ...s.h.slice(0, 4).map(bar => bar[0])]);
// 제목을 고치거나 원래 음악으로 돌아온 경우에는 다시 확인할 필요가 없다.
const musicKey = s => pack({ ...s, title: '' });

// 한 곡의 여러 편집 이력은 기록을 공유한다. 새 곡·예시·곡 주소에는 별도의 기록을 둔다.
export function notebook(A) {
  let records = {}, page, songId, problem, heard = false, saved = true;
  try {
    const data = JSON.parse(localStorage.getItem(saveKey));
    if (data && typeof data === 'object' && !Array.isArray(data)) records = data;
  } catch { saved = false; }
  const box = id('book'), play = id('examPlay'), retry = id('retry'), why = id('why');
  const answers = [...id('guess').children];
  const select = () => {
    const n = entry(A.store.log[A.store.i]);
    if (n === songId) return false;
    songId = n;
    const data = records[songId] || {};
    page = records[songId] = {
      step: number(data.step) ? data.step : 0,
      text: typeof data.text === 'string' ? data.text.slice(0, 320) : '',
      confirmed: typeof data.confirmed === 'string' ? data.confirmed : '',
      result: number(data.result?.index) && number(data.result?.pick) ? data.result : null,
    };
    problem = null;
    return true;
  };
  const status = () => {
    const changed = page.text.trim() && page.confirmed !== musicKey(A.song);
    id('acceptReason').hidden = !changed;
    id('toReason').textContent = changed ? '까닭 다시 확인하기' : page.text.trim() ? '내 글 보기' : '까닭 쓰기';
    const msg = !saved || A.store.none ? '기기 저장이 막혀 있어요. 창을 닫기 전에 따로 적어 두세요.'
      : changed ? '글을 쓴 뒤 곡이 바뀌었어요. 지금 곡과 맞는지 확인하거나 글을 고쳐 주세요.'
      : page.text.trim() ? '한 문장을 이 기기에 저장했어요.' : '입력하면 이 기기에 자동으로 저장돼요.';
    if (id('saveNote').textContent !== msg) id('saveNote').textContent = msg;
  };
  const save = () => {
    const keep = new Set(A.store.log.map(x => String(entry(x))));
    for (const k of Object.keys(records)) if (!keep.has(k)) delete records[k];
    if (A.store.log.length === 1) A.store.save();
    try { localStorage.setItem(saveKey, JSON.stringify(records)); saved = true; }
    catch { saved = false; }
    status();
  };
  const setStep = v => { page.step = v; save(); };
  const checks = state => {
    const { left, home, notes, pair, varied, length } = state;
    const pairs = items => items.map(i => (i + 1) + '·' + (i + 5) + '마디').join(', ');
    const list = [
      [left && home, '떠났다 돌아오기', !left ? '2·3마디 중 한 곳의 화음을 바꿔 봐요.' : !home ? '4마디 끝을 처음 화음으로 돌려 봐요.' : '가운데서 달라졌다가 4마디 끝에 처음 화음으로 돌아왔어요.'],
      [notes >= 2, '멜로디', notes >= 2 ? '앞 네 마디에서 음 ' + notes + '개가 들려요.' : '앞 네 마디에 음 두 개 이상을 놓아 봐요.'],
      [pair.length > 0, '되풀이', pair.length ? pairs(pair) + '가 같아요.' : length < 8 ? '4단계에서 뒤에 네 마디를 더 붙여 봐요.' : '앞에서 만든 한 마디를 뒤에 그대로 남겨 봐요.'],
      [varied.length > 0, '바꾼 되풀이', varied.length ? pairs(varied) + '에 차이가 있어요.' : '되풀이한 뒤쪽에서 한 줄이나 멜로디를 바꿔 봐요.'],
    ];
    id('checks').replaceChildren(...list.map(([done, what, text]) => {
      const li = document.createElement('li'), title = document.createElement('b'), body = document.createElement('span');
      title.textContent = what;
      body.textContent = text;
      const label = document.createElement('strong');
      label.textContent = done ? '확인' : '제안';
      if (done) li.className = 'met';
      li.append(label, title, body);
      return li;
    }));
  };
  const tell = text => { id('count').textContent = text; };
  const result = () => page.result?.key === earKey(A.song) ? page.result : null;
  const display = () => {
    const r = result();
    answers.forEach((b, i) => {
      b.disabled = !heard || !!r || audio.active;
      if (r) b.setAttribute('aria-pressed', String(r.pick === i));
      else b.removeAttribute('aria-pressed');
    });
    retry.hidden = !r;
    if (!r) { id('answer').textContent = ''; return; }
    const first = r.pick === r.index ? '맞았어요. ' : '고른 곳은 ' + (r.pick + 1) + '마디예요. ';
    id('answer').textContent = first + (r.index + 1) + '마디의 화음이 달랐어요.' +
      (saved && !A.store.none ? ' 기기에 기록했어요.' : ' 기기에 저장할 수 없어요.');
  };
  const audio = playback(A.sound, (event, g, j) => {
    if (event === 'loading') {
      play.textContent = '그만 듣기';
      tell('화음을 준비하고 있어요.');
      retry.disabled = true;
      answers.forEach(b => { b.disabled = true; });
    } else if (event === 'playing') {
      play.textContent = '멈추기';
      tell((g ? '두 번째' : '첫 번째') + ' · ' + (j + 1) + '마디');
    } else {
      play.textContent = '다시 듣기';
      retry.disabled = false;
      if (event === 'error') tell('소리를 불러오지 못했어요. 다시 눌러 주세요.');
      else if (event === 'stop') tell('멈췄어요. 처음부터 다시 들을 수 있어요.');
      else tell(result() ? '다 들었어요.' : '달라진 마디를 골라요.');
    }
  });
  function listen() {
    if (audio.active) { audio.stop(); display(); return; }
    if (!problem) {
      // 정답의 위치만 섞는다. 창작 중인 곡이나 저장된 소리에는 영향이 없다.
      const idx = result()?.index ?? (window.crypto.getRandomValues(new Uint8Array(1))[0] % 4);
      problem = earTask(A.song, idx);
    }
    audio.play(A.song, [problem.base, problem.changed], () => { heard = true; display(); })
      .then(() => { if (!audio.active) display(); });
  }
  play.onclick = listen;
  retry.onclick = () => {
    const old = result()?.index;
    page.result = null;
    save();
    heard = false;
    problem = earTask(A.song, (old + 1 + Math.floor(Math.random() * 3)) % 4);
    display();
    play.focus();
    listen();
  };
  answers.forEach((b, pick) => {
    b.onclick = () => {
      if (!heard || audio.active || !problem || result()) return;
      page.result = { key: earKey(A.song), index: problem.index, pick };
      save();
      display();
      id('toReason').focus({ preventScroll: true });
      id('toReason').scrollIntoView({ block: 'nearest' });
    };
  });
  const confirmReason = () => {
    page.text = why.value;
    page.confirmed = page.text.trim() ? musicKey(A.song) : '';
    save();
  };
  why.addEventListener('input', confirmReason);
  id('acceptReason').onclick = () => { confirmReason(); id('backWork').focus({ preventScroll: true }); };
  // 휴대폰 자판으로 보이는 높이가 바뀌면 문서 대신 기록 창 안에서 입력칸만 보이게 한다.
  let frame;
  const reveal = () => {
    if (document.activeElement !== why) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (!box.open || document.activeElement !== why) return;
      const view = window.visualViewport;
      box.style.setProperty('--key-room', Math.max(185, (view?.height || innerHeight) - 24) + 'px');
      const area = why.getBoundingClientRect(), rect = box.getBoundingClientRect();
      const top = Math.max(box.querySelector('.lessonHead').getBoundingClientRect().bottom, view?.offsetTop || 0) + 8;
      const bottom = Math.min(rect.bottom, view ? view.offsetTop + view.height : innerHeight) - 12;
      box.scrollTop += area.top - Math.max(top, (top + bottom - area.height) / 2);
    });
  };
  id('toReason').onclick = () => { why.focus({ preventScroll: true }); reveal(); };
  why.addEventListener('focus', reveal);
  window.addEventListener('resize', reveal);
  window.visualViewport?.addEventListener('resize', reveal);
  const open = state => {
    select();
    why.value = page.text;
    status();
    checks(state);
    id('where').textContent = (A.song.title || '제목 없는 곡') + ' · ' + A.song.bars + '마디';
    heard = false;
    problem = null;
    tell(result() ? '이 곡에서 푼 문제예요.' : '끝까지 듣고 고를 수 있어요.');
    play.textContent = result() ? '다시 듣기' : '두 번 듣기';
    display();
    box.showModal();
    box.scrollTop = 0;
  };
  const stop = () => { audio.stop(); if (box.open) display(); };
  box.addEventListener('close', stop);
  return { select, open, stop, setStep, get step() { return page.step; } };
}
