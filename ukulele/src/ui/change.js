// 코드 바꾸기: 두 코드 사이에서 손가락마다 할 일을 보여 주고, 30초 동안 몇 번 바꾸는지 센다.
import { h, icon, button, text, put, show, choice, cj, toTop } from './dom.js';
import { STRINGS, FINGERS, CHORDS, chordOf, hasChord, chordMidis } from '../data/music.js';
import { moves } from '../sound/judge.js';
import { chordTemplate } from '../sound/pitch.js';
import { MIC_SAY, MIC_NOTE } from './say.js';
import { PARTNER } from './chord.js';

const SEC = 30, READY = 10;
const PAIRS = [['C', 'Am'], ['Am', 'F'], ['F', 'G7'], ['G7', 'C'], ['C', 'F'], ['C', 'G7'], ['G', 'C'], ['G', 'Em'], ['Am', 'G']];
const at = (list) => `${list.map((x) => STRINGS[x.si].ko).join('·')} 줄 ${list[0].fret}프렛`;

export default function create(app) {
  const { data, mic, stage, sound } = app;
  let a = null, b = null, cur = 0, running = false, count = 0, t0 = 0, timer = 0, how = 'tap', temps = null, lastAt = 0;

  const nameA = h('button', { type: 'button', class: 'chord-name mid', onclick: () => { if (!running) face(0, true); } }), nameB = h('button', { type: 'button', class: 'chord-name mid', onclick: () => { if (!running) face(1, true); } });
  const plan = h('ul', { class: 'plan' });
  const num = h('p', { class: 'count-num', 'aria-hidden': 'true' }), left = h('p', { class: 'count-left', role: 'status' }), bar = h('i', { class: 'count-bar' });
  const pad = h('button', { type: 'button', class: 'count-pad' }, num, h('span', { class: 'count-ask' }));
  const ask = pad.lastChild;
  pad.addEventListener('pointerdown', (e) => { if (e.button === 0) hit(); });
  pad.addEventListener('click', (e) => { if (e.detail === 0) hit(); });
  const go = button('30초 세기', { ic: 'play', cls: 'main', onclick: () => (running ? finish(true) : begin()) });
  const seeBtn = button('바꿔 보기', { ic: 'swap', onclick: () => face(1 - cur, true) });
  const mode = choice('세는 방법', [['mic', '마이크가 세기'], ['tap', '내가 눌러서 세기']], how, (v) => { how = v; mic.close(); });
  const best = h('p', { class: 'why' }), read = h('p', { class: 'sr', role: 'status' });      // read: 결과를 소리로 읽어 주는 자리(늘 떠 있어야 읽힌다)
  const note = (t) => { text(best, t); text(read, t); };
  const pairs = h('div', { class: 'chords pairs' });
  const sel = [0, 1].map((k) => h('select', { class: 'select', 'aria-label': k ? '뒤 코드' : '앞 코드', onchange: () => { if (sel[0].value !== sel[1].value) app.go(`#change/${encodeURIComponent(sel[0].value)}-${encodeURIComponent(sel[1].value)}`, { replace: true }), toTop(); } }, CHORDS.map((c) => h('option', { value: c.id }, c.name))));
  const idle = h('div', { class: 'change-idle' }, plan, best, h('div', { class: 'acts' }, go, seeBtn), mode, h('section', { class: 'group' }, h('h2', { class: 'group-name' }, '다른 짝'), pairs, h('p', { class: 'pick-name' }, '직접 고르기'), h('div', { class: 'pick-two' }, sel[0], icon('swap'), sel[1])), h('p', { class: 'fine' }, MIC_NOTE));
  const live = h('div', { class: 'change-live', hidden: true }, h('div', { class: 'count-rail', 'aria-hidden': 'true' }, bar), pad, left);
  const el = h('section', { 'aria-label': '코드 바꾸기' }, h('h1', { class: 'pair' }, nameA, icon('swap'), nameB), read, live, idle);
  const stopRow = h('div', { class: 'acts' }, button('그만하기', { ic: 'stop', onclick: () => finish(true) })); live.append(stopRow);
  put(pairs, PAIRS.map(([x, y]) => h('a', { class: 'chord-pick pair-pick', href: `#change/${x}-${y}`, 'data-pair': `${x}-${y}`, onclick: (e) => { e.preventDefault(); app.go(`#change/${x}-${y}`, { replace: true }); toTop(); } }, `${x} ${y}`)));

  const key = () => [a.id, b.id].sort().join('-');
  function face(k, ring) {
    cur = k; const c = k ? b : a, n = k ? a : b;
    stage.setChord(c, 420); stage.setNext(n);
    nameA.setAttribute('aria-pressed', String(!k)); nameB.setAttribute('aria-pressed', String(!!k));
    // 다음에 할 일: 지금 코드에서 다른 코드로
    const list = moves(c, n), order = ['stay', 'slide', 'move', 'press', 'lift']; list.sort((x, y) => order.indexOf(x.kind) - order.indexOf(y.kind));
    put(plan, !list.length ? h('li', {}, '손가락을 옮기지 않아요.') : list.map((m) => h('li', { class: `is-${m.kind}` }, h('b', {}, FINGERS[m.f]), h('span', {}, ` ${m.kind === 'stay' ? '그대로 둬요' : m.kind === 'lift' ? '떼요' : m.kind === 'slide' ? `줄을 따라 ${m.from[0].fret}프렛에서 ${m.to[0].fret}프렛으로 밀어요` : m.kind === 'move' ? `${at(m.to)}으로 옮겨요` : `${at(m.to)}을 눌러요`}`))));
    if (ring) stage.strum(c);
  }
  function tell() {
    const r = data.change[key()];
    text(best, r ? `지난번에는 30초에 ${r.last}번 바꿨어요.${r.last >= READY ? ' 곡에 맞춰 칠 만해요.' : ` ${READY}번이 되면 느린 곡에 맞춰 칠 수 있어요.`}` : '30초 동안 두 코드를 몇 번 바꾸는지 세요. 빠르기보다 네 줄이 다 나는 게 먼저예요.');
  }
  async function begin() {
    if (how === 'mic') {
      text(best, '마이크를 켜는 중이에요. 허용을 물으면 눌러 주세요.');
      const r = await mic.open(); if (r === 'off') { tell(); return; }
      if (r !== 'ok') { note(MIC_SAY[r]); how = 'tap'; mode.set('tap'); return; }
      const others = CHORDS.filter((x) => x.level < 3 && x.id !== a.id && x.id !== b.id);
      temps = [a, b, ...others].map((x) => chordTemplate(chordMidis(x)));
      mic.handlers.onset = (o) => mic.readChord(o.at, temps, heard);
      mic.handlers.stop = (w) => { finish(true); note(MIC_SAY[w]); };
    }
    toTop(); running = true; count = 0; lastAt = 0; show(idle, false); show(live, true); face(0); pad.classList.toggle('is-tap', how === 'tap'); pad.disabled = how === 'mic';
    // 셋을 세고 시작한다
    let n = 3; text(num, n); text(ask, `${cj(a, '을', '를')} 잡고 준비`); text(left, ''); bar.style.transform = 'scaleX(1)';
    clearInterval(timer); t0 = 0;
    timer = setInterval(() => { if (--n > 0) { text(num, n); return; } clearInterval(timer); start(); }, 700);
    pad.focus({ preventScroll: true });
  }
  function start() {
    t0 = performance.now(); text(num, 0); prompt();
    timer = setInterval(() => {
      const s = SEC - (performance.now() - t0) / 1000;
      text(left, s > 0 ? `${Math.ceil(s)}초 남음` : ''); bar.style.transform = `scaleX(${Math.max(0, s / SEC).toFixed(3)})`;
      if (s <= 0) finish(false);
    }, 200);
  }
  const prompt = () => text(ask, how === 'tap' ? `${cj(cur ? b : a, '을', '를')} 치고 눌러요` : `${cj(cur ? b : a, '을', '를')} 쳐요`);
  function land() { count++; text(num, count); face(1 - cur); prompt(); }
  function hit() { if (!running || !t0 || how !== 'tap') return; const n = performance.now(); if (n - lastAt < 350) return; lastAt = n; land(); }
  function heard(score) {
    if (!running || !t0) return;
    let top = 0; score.forEach((v, i) => { if (v > score[top]) top = i; });
    if (score[top] < 0.45 || score[cur] < score[top] - 0.02 || score[cur] <= score[1 - cur]) return;
    const n = performance.now(); if (n - lastAt < 350) return; lastAt = n;
    (cur ? b : a).frets.forEach((f, i) => stage.pluck(i, f, 0.7, sound.now() + i * 0.01)); land();
  }
  function finish(early) {
    clearInterval(timer); mic.close(); if (!running) return; running = false; show(live, false); show(idle, true);
    if (early || !t0) { tell(); go.focus({ preventScroll: true }); return; }
    const old = data.change[key()]?.last;
    data.change[key()] = { last: count, best: Math.max(count, data.change[key()]?.best || 0) }; app.save();
    note(`30초에 ${count}번 바꿨어요.${old == null ? '' : count > old ? ` 지난번보다 ${count - old}번 늘었어요.` : count === old ? ' 지난번과 같아요.' : ` 지난번은 ${old}번이었어요.`}${count >= READY ? ' 이제 곡에 맞춰 칠 만해요.' : ' 옮기는 손가락을 하나씩 천천히 다시 봐요.'}`);
    go.focus({ preventScroll: true });
  }
  function update([p = '']) {
    finish(true);                                     // 재는 중이거나 마이크를 켜는 중이면 그만둔다
    let [x, y] = p.split('-'); if (!hasChord(x)) x = data.chord; if (!hasChord(y) || y === x) y = PARTNER[x] || (x === 'C' ? 'Am' : 'C');
    a = chordOf(x); b = chordOf(y); text(nameA, a.name); text(nameB, b.name);
    nameA.setAttribute('aria-label', `${a.name} 듣기`); nameB.setAttribute('aria-label', `${b.name} 듣기`);
    sel[0].value = a.id; sel[1].value = b.id;
    for (const n of pairs.children) n.setAttribute('aria-current', String(n.dataset.pair === `${a.id}-${b.id}`));
    face(0); tell(); app.screen && app.retitle?.();
  }
  return {
    el, title: () => `${a?.name} ${b?.name} 바꾸기`, update, back: () => app.from?.hash || `#chord/${encodeURIComponent(a.id)}`, backLabel: () => app.from?.label || '코드',
    enter(args) { stage.setActive(true); stage.setHands({ left: true, right: false }); stage.setView('front'); update(args); },
    leave() { finish(true); app.from = null; }, stop() { finish(true); },
    onPluck() { if (mic.on) mic.deafen(1.4); },
  };
}
