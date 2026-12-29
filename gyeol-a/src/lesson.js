import * as M from './music.js';
import { inspect, playback } from './listening.js';
import { notebook } from './notebook.js';

const id = v => document.getElementById(v);
const text = (v, t) => { const e = id(v); if (e.textContent !== t) e.textContent = t; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export function lesson(A, closePop, full) {
  const book = notebook(A), start = id('try'), steps = document.querySelectorAll('[data-step]');
  const plan = id('plan'), record = id('book');
  let action, focus, snapshot, status;
  const reset = () => {
    A.hn = (A.hn || 0) + 1;
    A.wait = 0;
    if (A.sound.playing || A.sound.q.length) A.sound.stop();
    A.sound.release();
  };
  const preview = playback(A.sound, (event, g) => {
    if (event === 'loading') { text('try', '그만 듣기'); A.say('바꾸기 전과 뒤를 준비하고 있어요.'); }
    else if (event === 'playing') {
      text('try', '멈추기');
      A.say(focus[g]);
    } else {
      text('try', '전후 듣기');
      if (event === 'error') A.say('악기 소리를 불러오지 못했어요. 전후 듣기를 다시 눌러 보세요.');
      else if (event === 'end') A.say('먼저 들린 화음과 나중 화음은 어떤 느낌이었나요?');
    }
  });
  const stop = () => { preview.stop(); book.stop(); };
  const compare = () => {
    if (preview.active) { preview.stop(); return; }
    const { before, after, bar } = lastPair();
    reset();
    focus = ['바꾸기 전 · ' + bar + '마디', '바꾼 뒤 · ' + bar + '마디'];
    preview.play(A.song, [[before], [after]]);
  };
  function lastPair() {
    const { i, log } = A.store, current = A.song;
    for (let a = i - 1; a >= 0; --a) {
      const old = log[a];
      if ((old.book || old.n) !== (log[i].book || log[i].n)) break;
      const s = JSON.parse(old.j);
      if (s.mode !== current.mode || s.tonic !== current.tonic || s.beats !== current.beats) break;
      for (let b = 0; b < Math.min(4, s.bars, current.bars); b++) {
        for (let j = 0; j < Math.min(s.h[b].length, current.h[b].length); j++) {
          const before = s.h[b][j], after = current.h[b][j];
          if (!same([before.h, before.d, before.b], [after.h, after.d, after.b])) return { before, after, bar: b + 1 };
        }
      }
    }
    return null;
  }
  const mark = (bar, j = 2) => {
    A.focus = { span: A.comp.G.idx(bar * M.barTicks(A.song)), j };
    A.jump(bar * M.barTicks(A.song));
    A.invite = null;
    A.refresh();
  };
  const prompt = (ask, hint, button, fn) => {
    text('ask', ask);
    text('hint', hint);
    if (!preview.active) text('try', button);
    action = fn;
  };
  const choose = (k, tool) => {
    closePop();
    if (plan.open) plan.close();
    A.leaveAB();
    book.setStep(k);
    A.invite = null;
    A.do.tool(tool || (k === 2 ? 'draw' : 'pull'));
    if (k === 0) {
      A.focus = null;
      if (!status.changed && !status.notes && A.song.mode === 0 && A.song.h[1][0].h === 0)
        A.invite = { t: 1.5 * M.barTicks(A.song), j: 2 };
      A.jump(0);
    } else if (k === 1) mark(status.left && !status.home ? 3 : 2);
    else if (k === 2) {
      A.cur = { t: 0, d: M.TICKS, y: 0 };
      A.jump(0);
    } else if (k === 3 && A.song.bars >= 8) mark(5);
    A.refresh();
    A.live(id('ask').textContent + ' ' + id('hint').textContent);
  };
  const hearFour = () => {
    full();
    reset();
    A.jump(0);
    A.hear(0, 4 * M.barTicks(A.song), true);
  };
  const extend = () => {
    const running = A.sound.playing && A.sound.till == null;
    if (!running) reset();
    A.do.longer('same');
    A.do.tool('pull');
    if (running) A.sound.play(4 * M.barTicks(A.song));
    A.jump(4 * M.barTicks(A.song));
    mark(5);
    A.say('5~8마디가 생겼어요. 여기서 한 줄을 당겨도 앞 네 마디는 그대로예요.');
  };
  const raise = bar => {
    A.do.tool('pull');
    A.scope = 'flow';
    const h = A.song.h[bar][0].h, up = h < M.H_MAX;
    // 사슬을 한 칸 옮길 때 실제로 소리가 변하는 줄을 고른다.
    mark(bar, M.mod((up ? 2 : 0) - h, 3));
    A.do.pull(up ? 1 : -1);
  };
  const openBook = () => {
    if (plan.open) plan.close();
    closePop();
    A.leaveAB();
    reset();
    update();
    book.open(status);
  };
  function sync() {
    if (book.select()) {
      stop();
      if (record.open) record.close();
      A.tool = book.step === 2 ? 'draw' : 'pull';
    }
    }
  function update() {
    sync();
    if (snapshot !== A.comp) {
      snapshot = A.comp;
      status = inspect(A.song, A.comp);
    }
    const k = book.step;
    for (const el of steps) {
      if (+el.dataset.step === k) el.setAttribute('aria-current', 'step');
      else el.removeAttribute('aria-current');
    }
    text('next', ['2단계로', '3단계로', '4단계로', '내 기록 열기'][k]);
    const { left, home, notes, pair, varied, length } = status;
    if (A.idea || A.ab) {
      prompt(A.idea ? '바뀐 한 곳을 들어 봐요.' : '바꾸기 전 곡을 듣고 있어요.', '내 기록은 지금 만든 곡을 기준으로 해요.', '내 곡으로', () => { A.leaveAB(); A.refresh(); });
    } else if (k === 0) {
      const changed = lastPair();
      if (changed) prompt('어떤 음은 그대로였나요?', changed.bar + '마디의 두 화음을 짧게 견줘 봐요. 두 번째가 바꾼 소리예요.', '전후 듣기', compare);
      else if (A.song.mode === 0 && A.song.h[1][0].h === 0 && !A.song.h[1][0].d) {
        prompt('솔을 라로 올리면 어떤 느낌일까요?', '2마디의 밝은 솔 줄을 위로 한 칸 당겨요.', '솔을 라로 올리기', () => raise(1));
      } else prompt('한 음을 바꾸면 어떤 느낌일까요?', '2마디에서 밝은 줄 하나를 위아래로 당겨요.', '한 줄 바꾸기', () => raise(1));
    } else if (k === 1) {
      const hint = !left ? '2·3마디에서 한 줄을 당겨 처음 화음을 떠나 봐요.' : !home ? '4마디 끝을 1마디와 같은 화음으로 바꿔 들어 봐요.' : '1마디와 4마디 끝이 같아요. 가운데 화음을 더 바꿔 봐도 좋아요.';
      prompt('마지막에 제자리로 돌아온 느낌이 나나요?', hint, '네 마디 듣기', hearFour);
    } else if (k === 2) {
      const solo = A.sound.mute.pad;
      if (A.tool !== 'draw') prompt('어떤 멜로디가 어울릴까요?', '멜로디를 긋고 다시 줄을 당겨도 돼요.', '멜로디 긋기', () => A.do.tool('draw'));
      else if (!notes) prompt('음이 줄 사이를 지나면 어떻게 들릴까요?', '첫 마디부터 위아래로 선을 그어 봐요. 톡 눌러도 음이 놓여요.', '화음 듣기', hearFour);
      else prompt('어디서 잠깐 긴장이 느껴지나요?', '속이 찬 선은 화음 안의 음, 빈 선은 화음 밖의 음이에요.', solo ? '함께 듣기' : '멜로디만 듣기', () => {
        A.do.solo(null, document.querySelector('[data-do="solo"]'));
        update();
      });
    } else if (length < 8) {
      prompt('내 네 마디를 한 번 더 들려줄까요?', '뒤에 붙인 네 마디는 따로 바꿀 수 있어요.', '한 번 더 붙이기', extend);
    } else if (!varied.length || !pair.length) {
      prompt('한 마디만 다르게 들려줄까요?', !varied.length ? '6마디의 줄 하나를 바꿔요. 나머지 마디는 그대로 두고 들어 봐요.' : '앞에서 만든 한 마디는 뒤에도 똑같이 남겨 봐요.',
        !varied.length ? '6마디 바꾸기' : '처음부터 듣기', !varied.length ? () => raise(5) : () => { A.jump(0); reset(); A.do.play(); });
    } else {
      const a = pair[0] + 1, b = varied[0] + 1;
      prompt('두 번째에 어떤 느낌이 달라졌나요?', a + '·' + (a + 4) + '마디는 같고 ' + b + '·' + (b + 4) + '마디는 달라요.', '처음부터 듣기', () => { A.jump(0); reset(); full(); A.do.play(); });
    }
  }
  steps.forEach(el => { el.onclick = () => choose(+el.dataset.step); });
  start.onclick = () => action();
  id('next').onclick = () => book.step < 3 ? choose(book.step + 1) : openBook();
  id('smallOrder').onclick = id('order').onclick = () => { closePop(); plan.showModal(); };
  id('record').onclick = id('goRecord').onclick = openBook;
  document.querySelectorAll('[data-close]').forEach(el => {
    el.onclick = () => { stop(); el.closest('dialog').close(); };
  });
  id('moreTools').onclick = () => {
    const show = document.body.classList.toggle('extras');
    id('moreTools').setAttribute('aria-expanded', String(show));
    text('moreTools', show ? '접기' : '더 보기');
  };
  document.addEventListener('click', e => {
    if (!e.target.closest('#try, #book')) preview.stop();
    if (e.target.closest('[data-do="solo"]')) update();
  });
  document.addEventListener('pointerdown', e => { if (e.target.closest('main')) preview.stop(); }, true);
  document.addEventListener('keydown', e => { if (!e.target.closest('dialog, #try') && !e.metaKey) preview.stop(); }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  A.sound.addEventListener('halt', stop);
  A.sound.addEventListener('state', () => { if (A.sound.playing) { if (record.open) A.sound.stop(); else preview.stop(); } });
  return { update, stop, sync };
}
