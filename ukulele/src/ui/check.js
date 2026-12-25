// 내 소리 확인: 한 줄씩 튕겨 어느 줄이 어떻게 났는지 알려 주고, 네 줄이 되면 한 번에 쳐서 세 번 이어 맞힌다.
import { h, icon, button, link, text, show, josa, cj, cro } from './dom.js';
import { STRINGS, FINGERS, FIRST, chordOf, hasChord, chordMidis, toneName, CHORDS } from '../data/music.js';
import { readString, solName } from '../sound/judge.js';
import { chordTemplate } from '../sound/pitch.js';
import { createNoteReader } from '../sound/listen.js';
import { MIC_SAY, MIC_NOTE } from './say.js';

const NEED = 3;

export default function create(app) {
  const { data, mic, stage, sound } = app;
  let c = null, si = 0, state = 'ready', ok = [], miss = 0, streak = 0, away = 0, temps = null, names = [], loose = [];
  const sol = (m) => toneName(c, m, solName(m));

  const big = h('p', { class: 'say' }), why = h('p', { class: 'why' });
  const rows = STRINGS.map((s, i) => {
    const st = h('span', { class: 'srow-say' }), b = h('button', { type: 'button', class: 'srow', style: { '--s': s.color }, onclick: () => tap(i) }, h('span', { class: 'srow-name' }, s.ko), h('span', { class: 'srow-want' }), st, h('span', { class: 'srow-ok' }, icon('check')));
    b.say = st; b.want = b.querySelector('.srow-want'); return b;
  });
  const start = button('마이크 켜기', { ic: 'mic', cls: 'main', onclick: open });
  const ear = button('마이크 없이 하기', { onclick: byEar });
  const hear = button('들어 보기', { ic: 'sound', onclick: () => stage.note(si, c.frets[si], 0.75) });
  const same = button('같아요', { ic: 'check', cls: 'main', onclick: () => { ok[si] = true; text(rows[si].say, '같아요'); earStep(si + 1); } });
  const diff = button('달라요', { onclick: () => { text(big, `${STRINGS[si].ko} 줄을 다시 봐요.`); text(why, c.frets[si] ? `${josa(finger(si), '이', '가')} ${c.frets[si]}프렛 쇠 바로 앞(줄감개 쪽)을 누르는지, 손끝이 서 있는지 봐요.` : '옆 손가락이 이 줄에 닿지 않게 세워요. 그래도 다르면 조율이 풀린 거예요.'); } });
  const skip = button('다음 줄', { ic: 'right', onclick: () => step(si + 1) });
  const again = button('한 줄씩 다시', { ic: 'redo', onclick: () => begin() });
  const eyes = button('치는 사람 눈으로 보기', { ic: 'eye', onclick: () => { stage.setView('player'); show(eyes, false); } });
  const tuneLink = link('조율부터 하기', '#tune', { cls: 'main' });
  const next = link('', '#chord', { ic: 'right', cls: 'main' }), song = link('', '#songs', { ic: 'right' });
  const level = h('i', { class: 'mic-dot', 'aria-hidden': 'true' });
  const note = h('p', { class: 'fine' }, MIC_NOTE);
  const el = h('section', { 'aria-label': '내 소리 확인' }, h('div', { class: 'say-row' }, level, h('div', { role: 'status' }, big, why)), h('div', { class: 'acts' }, tuneLink, next, start, song, same, diff, hear, ear, skip, eyes, again), h('div', { class: 'srows' }, rows), note);
  //#public
  el.prepend(h('h1', { class: 'sr' }, '내 소리 확인'));      // 화면을 읽어 주는 기기가 제목으로 찾아올 수 있게
  //#end

  const btns = { start, ear, skip, again, eyes, tuneLink, next, song, hear, same, diff };
  const only = (...on) => { for (const [k, b] of Object.entries(btns)) show(b, on.includes(k)); };
  const finger = (i) => FINGERS[c.fingers[i]];

  function paint() {
    rows.forEach((r, i) => {
      text(r.want, sol(STRINGS[i].midi + c.frets[i]));
      r.classList.toggle('is-now', (state === 'strings' || state === 'ear') && i === si); r.classList.toggle('is-ok', !!ok[i]);
      r.setAttribute('aria-label', `${STRINGS[i].ko} 줄, 나야 할 소리 ${sol(STRINGS[i].midi + c.frets[i])}${ok[i] ? ', 맞음' : ''}, 들어 보기`);
      if (!ok[i]) text(r.say, c.frets[i] ? `${finger(i)} ${c.frets[i]}프렛` : '누르지 않아요');
    });
    level.classList.toggle('is-on', mic.on);
  }
  function tap(i) {
    if (mic.on) mic.deafen(1.4);
    stage.note(i, c.frets[i], 0.75);
    if (state === 'strings' && !ok[i]) step(i);
    if (state === 'ear') earStep(i, true);
  }
  function begin() {
    state = mic.on ? 'strings' : 'ready'; ok = []; miss = 0; streak = 0; away = 0; si = 0; reader.reset();
    if (!mic.on) {
      text(big, `${c.name} 코드를 잡고 한 줄씩 튕겨요.`); text(why, '어느 줄이 잘 났는지 알려 줄게요. 줄을 누르면 나야 할 소리가 나요.');
      only('start', 'ear'); paint(); return;
    }
    step(0);
  }
  async function open() {
    text(why, '마이크를 켜는 중이에요. 허용을 물으면 눌러 주세요.');
    const r = await mic.open();
    if (r === 'off') return;
    if (r !== 'ok') { text(why, MIC_SAY[r]); only('start', 'ear'); return; }
    mic.handlers.level = (v, n) => { level.style.transform = `scale(${(0.5 + Math.min(1, Math.sqrt(Math.max(0, v - n)) * 4)).toFixed(2)})`; };
    mic.handlers.onset = (o) => { if (state === 'strings') reader.onset(o); else if (state === 'strum') mic.readChord(o.at, temps, judgeStrum); };
    mic.handlers.pitch = (p) => { if (state === 'strings') reader.pitch(p); };
    mic.handlers.stop = (w) => { begin(); text(why, MIC_SAY[w]); };
    begin();
  }
  function step(i) {
    let k = i % 4; for (let n = 0; n < 4 && ok[k]; n++) k = (k + 1) % 4;
    if (ok.filter(Boolean).length === 4) { toStrum(); return; }
    state = 'strings'; si = k; miss = 0; reader.next();
    text(big, `${STRINGS[si].ko} 줄만 튕겨요.`);
    text(why, c.frets[si] ? `${josa(finger(si), '이', '가')} ${c.frets[si]}프렛을 누르고 있어야 해요.` : '이 줄은 누르지 않아요.');
    only('skip'); paint();
  }
  const reader = createNoteReader(({ midi, clear }) => {
    if (state !== 'strings') return;
    const want = c.frets[si];
    if (!clear) { fail(want ? '소리가 막혔어요. 손끝을 세우고 프렛 쇠 바로 앞(줄감개 쪽)을 눌러요.' : '소리가 막혔어요. 옆 손가락이 이 줄에 닿지 않게 세워요.', '막힘'); return; }
    if (midi < 53 || midi > 84) return;
    const low = si === 0 && Math.abs(midi + 12 - (67 + want)) < 0.5;         // 낮은 솔 줄을 단 악기
    const r = low ? { kind: 'ok' } : readString(midi, si, c.frets);
    if (r.kind === 'ok') {
      ok[si] = true; miss = 0; text(rows[si].say, '맞아요'); stage.pluck(si, want, 0.8);
      const done = si; paint(); text(big, `${STRINGS[done].ko} 줄, 좋아요.`); text(why, '');
      setTimeout(() => { if (state === 'strings' && si === done && !el.hidden) step(done + 1); }, 650);
      return;
    }
    if (r.other >= 0 && r.kind !== 'open') { fail(`지금 튕긴 줄은 ${STRINGS[r.other].ko} 줄 같아요. ${STRINGS[si].ko} 줄을 튕겨요.`, '다른 줄', true); return; }
    if (r.kind === 'open') { fail(`누르지 않은 소리(${solName(midi)})예요. ${josa(finger(si), '을', '를')} ${want}프렛 쇠 바로 앞(줄감개 쪽)을 꾹 눌러요.`, '안 눌림'); return; }
    if (r.kind === 'fret' && want === 0) { fail(midi < STRINGS[si].midi ? '줄이 풀려 있어요.' : `${solName(midi)} 소리가 났어요. 이 줄에는 손가락이 닿지 않아야 해요.`, solName(midi)); if (midi < STRINGS[si].midi) only('tuneLink', 'skip'); return; }
    if (r.kind === 'fret') { fail(`${r.fret}프렛 소리(${solName(midi)})가 났어요. ${r.fret === want + 1 ? '쇠를 넘어갔어요. 줄감개 쪽으로 조금 옮겨요.' : `${want}프렛으로 옮겨요.`}`, `${r.fret}프렛`); return; }
    fail('음이 어중간해요. 조율이 풀렸는지 확인해 봐요.', '어긋남'); only('tuneLink', 'skip');
  });
  function fail(msg, short, soft) {
    if (!soft) miss++;
    text(big, `${STRINGS[si].ko} 줄을 한 번 더.`); text(why, msg); text(rows[si].say, short);
    only('skip', miss >= 3 && stage.view !== 'player' ? 'eyes' : 'skip');
  }
  function toStrum() {
    state = 'strum'; streak = 0; away = 0; mic.reset();
    text(big, '네 줄이 다 났어요. 이제 한 번에 쳐요.'); text(why, `손을 뗐다가 다시 잡으면서 ${NEED}번 이어서 해 봐요.`); only('again'); paint();
  }
  let lastAt = 0;
  function judgeStrum(score) {
    if (state !== 'strum' || performance.now() - lastAt < 500) return;
    lastAt = performance.now();
    let b = 0; names.forEach((_, i) => { if (score[i] > score[b]) b = i; });
    if (score[b] < 0.5) { text(big, '잘 안 들렸어요.'); text(why, '마이크를 조금 더 가까이 두고 다시 쳐 봐요.'); return; }
    // 이 코드로 들리면, 어느 한 줄만 안 눌린 소리에 더 가깝지는 않은지 한 번 더 견준다(실제 녹음으로 맞춘 여유값: test/sound.check.mjs)
    const near = b === 0 || score[0] > score[b] - 0.02; let w = -1; loose.forEach((_, k) => { if (w < 0 || score[names.length + k] > score[names.length + w]) w = k; });
    const gap = w < 0 ? 1 : score[0] - score[names.length + w];
    if (near && gap < -0.015) {
      if (gap > -0.03) { text(big, '한 번 더 쳐 봐요.'); text(why, '거의 맞게 들려요.'); return; }
      const i = loose[w]; streak = 0; away++;
      text(big, `${STRINGS[i].ko} 줄이 덜 눌린 것 같아요.`); text(why, `${josa(finger(i), '을', '를')} ${c.frets[i]}프렛 쇠 바로 앞(줄감개 쪽)에 세워 다시 눌러요.`);
      return;
    }
    if (near) {
      streak++; away = 0; c.frets.forEach((f, i) => stage.pluck(i, f, 0.8, sound.now() + i * 0.012));
      if (streak >= NEED) { passed(false); return; }
      text(big, `${cro(c)} 들려요. ${streak}번`); text(why, '손을 뗐다가 다시 잡고 쳐요.');
    } else {
      streak = 0; away++;
      text(big, names[b] === 'open' ? '누르지 않은 소리로 들려요.' : `아직 ${cro(c)} 안 들려요.`);
      text(why, away >= 2 ? '한 줄씩 다시 보면 어느 줄인지 찾을 수 있어요.' : '다시 잡고 쳐 봐요.');
    }
  }
  function passed(self) {
    state = 'done'; data.passed[c.id] = self ? 1 : 2; app.save(); mic.close();
    const n = FIRST.indexOf(c.id), to = n >= 0 ? FIRST.find((id) => !data.passed[id]) : null, all = FIRST.every((id) => data.passed[id]);
    text(big, `${c.name} 코드를 잡았어요.`);
    text(why, to ? `다음은 ${cj(chordOf(to), '이에요', '예요')}.` : all && n >= 0 ? '처음 네 코드를 모두 잡았어요. 이제 바꾸기를 연습해요.' : '이제 다른 코드와 바꿔 봐요.');
    next.lastChild.textContent = to ? `${to} 코드로` : '코드 바꾸기'; next.href = to ? `#check/${encodeURIComponent(to)}` : `#change/${encodeURIComponent(c.id)}-${c.id === 'C' ? 'Am' : 'C'}`;
    song.lastChild.textContent = c.id === 'C' && to ? 'C 하나로 치는 곡' : '확인한 코드로 치는 곡'; song.href = c.id === 'C' && to ? '#song/frere' : '#songs/can';
    only('next', 'song', 'again'); paint();
  }
  // 마이크 없이: 기준 소리와 내 소리를 번갈아 듣고 스스로 견준다
  function byEar() { state = 'ear'; ok = []; mic.close(); earStep(0); }
  function earStep(i, keep) {
    let k = i % 4; if (!keep) for (let n = 0; n < 4 && ok[k]; n++) k = (k + 1) % 4;
    if (ok.filter(Boolean).length === 4) { passed(true); return; }
    si = k; if (!keep) stage.note(si, c.frets[si], 0.75);
    text(big, `${STRINGS[si].ko} 줄 소리예요.`); text(why, '내 악기로 같은 줄을 튕겨 견줘 봐요.');
    only('same', 'diff', 'hear'); paint();
  }
  function update([id]) {
    c = chordOf(hasChord(id) ? id : data.chord); data.chord = c.id; app.save(); stage.setChord(c);
    // 이 코드(0번)와, 헷갈릴 만한 다른 코드들, 아무것도 안 누른 소리를 함께 견준다
    const others = CHORDS.filter((x) => x.id !== c.id && x.frets.join() !== c.frets.join() && x.level < 3);
    names = [c.id, 'open', ...others.map((x) => x.id)];
    loose = c.frets.map((f, i) => (f && c.frets.some((x, k) => k !== i && x) ? i : -1)).filter((i) => i >= 0);      // 누르는 줄이 둘 이상일 때, 그중 하나가 덜 눌린 경우들
    temps = [chordTemplate(chordMidis(c)), c.frets.some(Boolean) ? chordTemplate(STRINGS.map((s) => s.midi)) : new Float32Array(38), ...others.map((x) => chordTemplate(chordMidis(x))), ...loose.map((i) => chordTemplate(chordMidis(c).map((m, k) => (k === i ? STRINGS[i].midi : m))))];
    app.screen && app.retitle?.(); begin();
  }
  return {
    el, title: () => `${c?.name} 소리 확인`, update, back: () => `#chord/${encodeURIComponent(c.id)}`, backLabel: () => `${c.name} 코드`,
    enter(args) { stage.setActive(true); stage.setHands({ left: true, right: false }); stage.setView(data.view === 'chart' ? 'front' : data.view || 'front'); update(args); },
    leave() { state = 'ready'; },
    stop() { begin(); },
    onPluck() { if (mic.on) mic.deafen(1.4); },
  };
}
