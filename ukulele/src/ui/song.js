// 곡 하나: 악보를 따라 반주하거나 멜로디를 친다. 멜로디는 한 음씩 기다려 주는 방법도 있다.
import { h, icon, button, text, put, show, choice, toggle, josa, toTop } from './dom.js';
import { SONGS, readSong } from '../data/songs.js';
import { STRINGS, FINGERS, chordOf } from '../data/music.js';
import { solName } from '../sound/judge.js';
import { createNoteReader } from '../sound/listen.js';
import { slotsOf } from '../data/patterns.js';
import { MIC_SAY } from './say.js';

const DENS = { 4: { one: 'D.......', beat: 'D.D.D.D.', du: 'D.DUD.DU' }, 3: { one: 'D.....', beat: 'D.D.D.', du: 'D.DUDU' } };
const SAY = ['하나', '둘', '셋', '넷'];
const poses = new Map();
// 멜로디 한 음을 누르는 손
function notePose(n) {
  const k = `${n.si}:${n.fret}`;
  if (!poses.has(k)) { const frets = [0, 0, 0, 0], fingers = [0, 0, 0, 0]; frets[n.si] = n.fret; fingers[n.si] = n.fret ? Math.min(4, n.fret) : 0; poses.set(k, { id: `n${k}`, name: solName(n.midi), frets, fingers }); }
  return poses.get(k);
}

export default function create(app) {
  const { data, sound, mic, stage, clock } = app, st = data.song;
  let song = null, role = 'chord', from = 0, loop = false, shown = '', step = -1, cells = [], pickCell = null, turn = 0, nowBar = -1, hop = 0, away = 0;     // away: 학생이 스스로 화면을 밀어 악보를 떠난 때
  st.speed = st.speed === 'full' ? 'full' : 'slow'; if (!DENS[4][st.density]) st.density = 'one';

  const title = h('h1', { class: 'song-name' }), meta = h('p', { class: 'why' }), chords = h('div', { class: 'chords mini-chords' });
  const big = h('p', { class: 'beat-now' }), after = h('p', { class: 'beat-next' }), say = h('p', { class: 'beat-say', role: 'status' }), now = h('p', { class: 'sr', role: 'status' });   // now: 한 음씩 칠 때 지금 음을 읽어 주는 말
  const go = button('시작', { ic: 'play', cls: 'main', onclick: () => { away = 0; if (clock.on || step >= 0) stop(); else begin(); } });
  const wait = button('한 음씩 따라 치기', { ic: 'mic', onclick: () => startStep() });
  const hearIt = button('들어 보기', { ic: 'sound', hidden: true, onclick: () => { const n = song.notes[step]; if (mic.on) mic.deafen(1.3); stage.note(n.si, n.fret, 0.75); } });
  const pass = button('넘어가기', { ic: 'right', hidden: true, onclick: () => advance(false) });
  // 끝까지 친 뒤에 바로 이어서 할 것 하나
  let moreDo = null; const more = button('', { ic: 'redo', hidden: true, onclick: () => { moreDo?.(); app.save(); away = 0; begin(); } });
  function offer() {
    const x = st.speed === 'slow' ? ['원래 빠르기로 다시', () => { st.speed = 'full'; speed.set('full'); }] : role === 'chord' && st.density === 'one' ? ['박마다 쳐 보기', () => { st.density = 'beat'; dens.set('beat'); }] : null;
    show(more, !!x); if (x) { more.set(x[0]); moreDo = x[1]; }
  }
  const roles = choice('내가 칠 것', [['chord', '코드로 반주'], ['tune', '멜로디']], role, (v) => { role = v; stop(); paint(); }, { hideLegend: true });
  const speed = choice('빠르기', [['slow', '느리게'], ['full', '원래 빠르기']], st.speed, (v) => { st.speed = v; app.save(); clock.setBpm(bpm()); show(more, false); });
  const dens = choice('치는 횟수', [['one', '첫 박과 바뀔 때'], ['beat', '박마다'], ['du', '쿵 쿵짝']], st.density, (v) => { st.density = v; app.save(); if (clock.on) { stop(); begin(); } else if (step < 0) { show(more, false); rest(); } });
  const guide = toggle('', true, (v) => { st.guide = v; app.save(); }), tick = toggle('박자 소리', false, (v) => { st.tick = v; app.save(); }), again = toggle('이 부분만 되풀이', false, (v) => { loop = v; if (clock.on) { if (v && nowBar >= 0) from = nowBar; stop(); begin(); } else if (step < 0) { shown = ''; rest(); } });
  const sheet = h('ol', { class: 'sheet', 'aria-label': '악보. 마디를 누르면 거기부터 시작해요' });
  const rh = h('a', { class: 'btn plain', href: '#rhythm', onclick: () => { app.session = { title: song.title, chords: song.flat.slice(0, 8).map((c) => c.id), pat: song.beats === 3 ? 'waltz' : 'four', bars: 1, back: `#song/${song.id}` }; } }, icon('right'), h('span', {}, '이 코드로 리듬 연습'));
  const el = h('section', { 'aria-label': '곡 연습' }, h('div', { class: 'song-head' }, title, chords), meta, roles, h('div', { class: 'beat-top' }, h('div', { class: 'beat-head' }, big, after, go), say, h('div', { class: 'acts step-acts' }, more, wait, hearIt, pass)), now, sheet, h('p', { class: 'why sheet-note' }, '작은 칸은 멜로디예요. 마디를 누르면 거기부터 시작해요.'), h('div', { class: 'cols' }, h('div', {}, speed), h('div', {}, dens, h('div', { class: 'switches' }, guide, tick, again))), h('div', { class: 'acts end' }, rh));

  const bpm = () => Math.round(song.bpm * (st.speed === 'slow' ? 0.65 : 1));
  const chordAt = (b) => { const bar = song.bars[Math.max(0, Math.min(song.bars.length - 1, Math.floor(b / song.beats)))]; return bar.chords.reduce((x, c) => (c.t <= b + 1e-6 ? c : x), bar.chords[0]); };
  // 되풀이하는 줄: 화면에 보이는 한 줄(휴대폰은 두 마디, 넓은 화면은 네 마디)
  function span() { if (!loop) return [from, song.bars.length]; const row = getComputedStyle(sheet).gridTemplateColumns.split(' ').filter((x) => /px$/.test(x)).length || 4, a = Math.floor(from / row) * row; return [a, Math.min(song.bars.length, a + row)]; }
  let part = [0, 0];
  function nextChord(c) {
    const all = loop ? song.flat.filter((x) => x.t >= part[0] * song.beats - 1e-6 && x.t < part[1] * song.beats - 1e-6) : song.flat, i = all.indexOf(c);
    return [...all.slice(i + 1), ...(loop ? all.slice(0, Math.max(0, i)) : [])].find((x) => x.id !== c.id);
  }

  function draw() {
    cells = song.bars.map((bar, i) => {
      const notes = song.notes.filter((n) => n.bar === i);
      return h('li', { class: 'bar' }, h('button', { type: 'button', class: 'bar-in', 'aria-label': `${i + 1}째 마디 ${bar.chords.map((c) => c.id).join(', ')}`, onclick: () => { from = i; const was = clock.on; stop(); mark(); if (was) begin(); else { shown = ''; rest(); if (role === 'chord') stage.strum(); } } },
        h('span', { class: 'bar-chords' }, bar.chords.map((c) => h('span', { style: { '--x': `${(c.t - bar.t) / song.beats * 100}%` } }, chordOf(c.id).name))),
        h('span', { class: 'bar-notes', 'aria-hidden': 'true' }, notes.map((n) => block(n, bar.t))), h('i', { class: 'bar-head' })));
    });
    // 못갖춘마디(첫 마디 앞에 먼저 나오는 음)는 첫 줄 위에 따로 둔다
    pickCell = song.pick ? h('li', { class: 'bar is-pick' }, h('button', { type: 'button', class: 'bar-in', 'aria-label': '처음부터', onclick: () => cells[0].firstChild.click() }, h('span', { class: 'bar-chords' }, h('span', { style: { '--x': '0%' } }, '첫 마디 앞')), h('span', { class: 'bar-notes', 'aria-hidden': 'true' }, song.notes.filter((n) => n.bar < 0).map((n) => block(n, -song.beats))))) : null;
    put(sheet, pickCell, cells); sheet.dataset.beats = song.beats;
  }
  function block(n, t0) { n.el = h('i', { style: { '--x': `${(n.t - t0) / song.beats * 100}%`, '--w': `${Math.min(n.len, t0 + song.beats - n.t) / song.beats * 100}%`, '--s': STRINGS[n.si].color } }, solName(n.midi)); return n.el; }
  function mark() { cells.forEach((c, i) => { c.classList.toggle('is-from', i === from); c.classList.remove('is-now'); }); pickCell?.classList.remove('is-now'); }
  function reveal(li) {
    const p = document.getElementById('panel'), head = el.querySelector('.beat-top').offsetHeight, top = p.scrollTop, a = li.getBoundingClientRect().top - p.getBoundingClientRect().top + top;
    if (a >= top + head + 4 && a + li.offsetHeight <= top + p.clientHeight - 12) { if (performance.now() - away > 1500) away = 0; return; }
    if (!away) p.scrollTo({ top: Math.max(0, a - head - 10), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });       // 설정을 바꾸러 내려간 학생을 도로 끌어올리지 않는다
  }
  for (const t of ['touchmove', 'wheel']) el.addEventListener(t, () => { away = performance.now(); }, { passive: true });
  el.addEventListener('focusin', (e) => { if (e.target.closest('.cols, .end')) away = performance.now(); });

  function paint() {
    text(title, song.title); text(meta, song.note);
    // 이 곡에 나오는 코드: 누르면 그 자리에서 손 모양과 소리를 보여 준다
    put(chords, song.chords.map((id) => h('button', { type: 'button', class: 'chord-pick small', 'aria-label': `${id} 코드 손 모양과 소리`, onclick: () => peek(chordOf(id)) }, chordOf(id).name)));
    show(dens, role === 'chord'); show(wait, role === 'tune' && step < 0);
    guide.lastChild.textContent = role === 'chord' ? '멜로디 소리' : '코드 소리'; guide.set(st.guide); tick.set(st.tick);
    el.dataset.role = role; mark(); rest();
  }
  // 코드 하나만 가까이 보기. 시작하거나 마디를 고르면 원래 모습으로 돌아간다
  let peeked = false;
  function peek(c) {
    if (clock.on || step >= 0) return; peeked = true; shown = ''; stage.setHands({ left: true, right: false }); stage.setView('front'); stage.setChord(c); stage.setNext(null); stage.strum(c);
    text(big, c.name); text(after, ''); text(say, '손 모양을 가까이 봐요. 시작을 누르면 악보로 돌아가요.');
  }
  function rest() {
    peeked = false; part = span();
    const c = chordAt(from * song.beats);
    if (role === 'chord') { show2(c); stage.setChord(chordOf(c.id)); stage.setHands({ left: true, right: true }); stage.setView('both'); text(say, { one: '시작하면 코드가 적힌 곳에서 한 번씩 내려쳐요.', beat: '시작하면 박마다 한 번씩 내려쳐요.', du: '시작하면 쿵 쿵짝 리듬으로 쳐요.' }[st.density]); } else { const n = song.notes.find((x) => x.t >= from * song.beats - (from ? 0 : song.pick)); showNote(n); stage.setHands({ left: true, right: false }); stage.setView('front'); text(say, '손이 짚는 자리를 보며 한 줄씩 튕겨요.'); }
  }
  function show2(c) { const k = `c${c.id}@${c.t}`; if (k === shown) return; shown = k; text(big, chordOf(c.id).name); const n = nextChord(c); text(after, n ? `다음 ${chordOf(n.id).name}` : ''); stage.setNext(null); }
  function showNote(n) { if (!n) return; const k = `n${n.t}`; if (k === shown) return; shown = k; text(big, solName(n.midi)); text(after, n.fret ? `${STRINGS[n.si].ko} 줄 ${n.fret}프렛` : `${STRINGS[n.si].ko} 줄 안 눌러요`); stage.setChord(notePose(n), Math.max(90, Math.min(260, n.len * 60000 / bpm() * 0.5))); }

  async function begin() {
    endStep(); show(more, false); const me = ++turn; sound.unlock();
    if (!sound.ready) { text(say, '소리를 불러오는 중이에요.'); const ok = await sound.load(); if (me !== turn) return; if (!ok) { text(say, '소리 파일을 못 읽었어요. 인터넷을 확인하고 다시 눌러 주세요.'); return; } }
    part = span(); nowBar = -1;
    const B = song.beats, [a, b] = part, L0 = a * B, L1 = b * B, len = L1 - L0;
    const pick = a === 0 ? song.pick : 0, start = L0 - (pick ? 2 * B : B), first = L0 - pick;
    const dn = role === 'chord' ? st.density : 'one', sl = slotsOf({ beats: B, sub: 2, steps: DENS[B][dn] }), ev = [];
    // 못갖춘마디로 시작한 곡은 마지막 마디가 그만큼 짧다. 노래가 끝난 뒤에 더 치지 않는다
    const fin = b === song.bars.length && !loop ? L1 - song.pick : L1;
    for (let bar = a; bar < b; bar++) sl.forEach((x, i) => { const t = bar * B + x.beat, at = song.bars[bar].chords.some((c) => c.t === t); ev.push({ b: t, slot: x, i, hit: t < fin - 1e-6 && (dn === 'one' ? at : x.hit || at) }); });
    for (const n of song.notes) if (n.t >= first - 1e-6 && n.t < L1 - 1e-6) ev.push({ b: n.t, note: n });
    ev.sort((x, y) => x.b - y.b || (x.note ? 1 : -1));
    const count = []; for (let t = start; t < L0; t += 0.5) count.push({ b: t, slot: { down: t % 1 === 0, len: 0.5, beat: ((t % B) + B) % B }, count: t < first });
    if (role === 'chord') { stage.setHands({ left: true, right: true }); } else stage.setHands({ left: true, right: false });
    if (peeked) { peeked = false; stage.setView(role === 'chord' ? 'both' : 'front'); }
    stage.setMode({ play: true, turn: false, tools: false }); shown = '';
    const wrap = (t) => (loop && t >= L0 ? L0 + (t - L0) % len : t);
    let lastCell = null, lastCount = '', lastNote = null;
    clock.start({
      bpm: bpm(), from: start, to: loop ? null : L1, tail: 0.7, delay: 0.15,
      steps(b0, b1) {
        const out = [];
        for (const e of count) if (e.b >= b0 - 1e-9 && e.b < b1 - 1e-9) out.push({ b: e.b, run: (t) => play(e, t) });
        const n0 = loop ? Math.max(0, Math.floor((b0 - L0) / len)) : 0, n1 = loop ? Math.max(0, Math.floor((b1 - L0) / len)) : 0;
        for (let n = n0; n <= n1; n++) for (const e of ev) { if (n && e.b < L0 - 1e-6) continue; const t = e.b + n * len; if (t >= b0 - 1e-9 && t < b1 - 1e-9) out.push({ b: t, run: (w) => play(e, w) }); }
        return out.sort((x, y) => x.b - y.b);
      },
      frame(t) {
        if (t < start) return;                          // 첫 박을 기다리는 짧은 틈
        if (t < first) { const k = SAY[Math.floor(((t % B) + B) % B)]; if (k !== lastCount) { lastCount = k; text(say, k); } } else if (lastCount) { lastCount = ''; text(say, ''); }
        const p = wrap(t), i = Math.max(0, Math.min(song.bars.length - 1, Math.floor(p / B)));
        if (pickCell) pickCell.classList.toggle('is-now', t >= first && t < L0);
        if (t >= L0) { if (lastCell !== i) { cells[lastCell]?.classList.remove('is-now'); cells[i].classList.add('is-now'); lastCell = nowBar = i; reveal(cells[i]); } cells[i].firstChild.lastChild.style.transform = `translateX(${((p - i * B) / B * 100).toFixed(1)}%)`; }
        if (role === 'chord') { const c = chordAt(Math.max(L0, p)); show2(c); stage.setChord(chordOf(c.id), 220); } else { let n = null, q = p + 0.12; if (loop && q >= L1) q -= len; for (const x of song.notes) { if (x.t <= q) n = x; else break; } if (n && n.t >= first - 1e-6) { showNote(n); if (n !== lastNote) { lastNote?.el?.classList.remove('is-now'); n.el?.classList.add('is-now'); lastNote = n; } } }
      },
      end() { finish(); offer(); text(say, st.speed === 'slow' ? '끝까지 왔어요. 이번에는 원래 빠르기로 해 봐요.' : role === 'chord' && st.density === 'one' ? '끝까지 왔어요. 치는 횟수를 늘려 봐요.' : '끝까지 왔어요.'); },
    });
    function play(e, t) {
      const q = 60 / clock.bpm;
      if (e.note) { const n = e.note; if (role === 'chord' && !st.guide) return; if (role === 'tune' && e.note) { sound.pluck(n.si, n.fret, accent(n) * 0.72, t, 1.35); stage.pluck(n.si, n.fret, 0.6, t); return; } melody(n, t, n.len * q); return; }
      const x = e.slot, whole = Number.isInteger(x.beat);
      if (role === 'chord') stage.swing(t, x.down, !!e.hit, x.len * q, false);
      if (whole && (e.count || st.tick)) sound.hit('tap', { when: t, gain: x.beat === 0 ? 0.52 : 0.32, rate: x.beat === 0 ? 1.25 : 1 });
      if (!e.hit || e.count) return;
      const c = chordOf(chordAt(e.b).id);
      if (role === 'chord') sound.strum(c.frets, { when: t, down: x.down, gain: x.beat === 0 ? 0.6 : 0.46, onString: (k, tt, g) => stage.pluck(k, c.frets[k], g, tt) });
      // 멜로디가 울리고 있는 줄은 비워 두고 나머지 줄로만 받쳐 준다(같은 줄이 두 소리를 낼 수는 없다)
      else if (st.guide) { const n = song.notes.find((y) => y.t <= e.b + 1e-6 && y.t + y.len > e.b + 1e-6); sound.strum(c.frets.map((f, k) => (n && k === n.si ? null : f)), { when: t, down: x.down, gain: 0.3 }); }
    }
    go.set('멈추기', 'stop'); el.classList.add('is-playing'); show(wait, false);
  }
  // 반주할 때 들려주는 멜로디는 코드와 줄이 겹치지 않게 따로 울린다
  function melody(n, t, dur) { sound.lead(n.midi, 0.62 * accent(n), t, dur); }
  // 첫 박은 조금 세게, 사이 음은 조금 여리게. 같은 음이 이어져도 기계처럼 들리지 않는다
  function accent(n) { const x = ((n.t % song.beats) + song.beats) % song.beats; return (x < 1e-6 ? 1 : Number.isInteger(x) ? 0.9 : 0.8) * (0.96 + Math.random() * 0.08); }
  function finish() { stage.clear(); go.set('시작', 'play'); el.classList.remove('is-playing'); stage.setMode({ play: true, turn: true, tools: false }); [pickCell, ...cells].forEach((c) => c?.classList.remove('is-now')); song.notes.forEach((n) => n.el?.classList.remove('is-now')); shown = ''; show(wait, role === 'tune'); }
  function stop() { turn++; show(more, false); const was = step >= 0; endStep(); if (!clock.on) { if (was) rest(); return; } clock.stop(); sound.hush(0.05); finish(); rest(); }

  // ── 한 음씩: 맞는 음이 날 때까지 기다린다 ──
  const reader = createNoteReader(({ midi, clear }) => {
    if (step < 0) return; const n = song.notes[step];
    if (!clear) { text(say, n.fret ? '소리가 막혔어요. 프렛 쇠 바로 앞(줄감개 쪽)을 눌러요.' : '소리가 막혔어요. 이 줄에는 손가락이 닿지 않게 해요.'); return; }
    if (Math.abs(midi - n.midi) < 0.6 || (n.si === 0 && Math.abs(midi + 12 - n.midi) < 0.6)) { stage.pluck(n.si, n.fret, 0.8); advance(true); return; }
    if (midi > 53 && midi < 84) text(say, `방금은 ${solName(midi)}, 지금 칠 음은 ${josa(solName(n.midi), '이에요', '예요')}.`);
  });
  async function startStep() {
    stop(); step = Math.max(0, song.notes.findIndex((n) => n.t >= from * song.beats - (from ? 0 : song.pick)));
    go.set('그만하기', 'stop'); show(wait, false); show(hearIt, true); show(pass, true); stage.setView('front');
    text(say, '마이크를 켜는 중이에요. 화면의 줄을 튕겨도 돼요.'); point();
    const r = await mic.open(); if (r === 'off' || step < 0) return;
    if (r === 'ok') { reader.reset(); mic.handlers.onset = (o) => reader.onset(o); mic.handlers.pitch = (p) => reader.pitch(p); mic.handlers.stop = (w) => text(say, `${MIC_SAY[w]} 화면의 줄로는 이어서 칠 수 있어요.`); text(say, '맞는 음이 나면 다음 음으로 넘어가요.'); } else text(say, `${MIC_SAY[r]} 화면의 줄을 튕겨서 할 수 있어요.`);
  }
  function point() { const n = song.notes[step]; shown = ''; showNote(n); song.notes.forEach((x, i) => x.el?.classList.toggle('is-now', i === step)); const c = n.bar < 0 ? pickCell : cells[n.bar]; [pickCell, ...cells].forEach((x) => x?.classList.toggle('is-now', x === c)); reveal(c); text(now, `${big.textContent}, ${after.textContent}`); }
  function advance(hit) { if (step < 0) return; if (hit) text(say, ''); step++; if (step >= song.notes.length) { endStep(); rest(); text(say, '멜로디를 끝까지 쳤어요. 이제 코드 소리에 맞춰 이어서 쳐 봐요.'); return; } point(); }
  function endStep() { if (step < 0) return; step = -1; mic.close(); go.set('시작', 'play'); show(hearIt, false); show(pass, false); show(wait, role === 'tune'); song.notes.forEach((x) => x.el?.classList.remove('is-now')); [pickCell, ...cells].forEach((x) => x?.classList.remove('is-now')); shown = ''; text(now, ''); }

  function update([id]) {
    stop(); const s = SONGS.find((x) => x.id === id) || SONGS[0];
    if (song?.id !== s.id) { toTop(); song = readSong(s); song.flat = song.bars.flatMap((b) => b.chords); from = 0; draw(); }
    shown = ''; paint(); app.screen && app.retitle?.();
  }
  return {
    el, title: () => song?.title || '곡', update, back: () => '#songs', backLabel: () => '곡 목록', stop,
    enter(args) { stage.setActive(true); stage.setLabels({ frets: false }); stage.setMode({ tools: false }); update(args); },
    leave() { stop(); stage.setHands({ right: false }); stage.setLabels({ frets: true }); },
    onPluck(si) { if (step >= 0) { const n = song.notes[step]; if (mic.on) mic.deafen(0.9); if (si === n.si && !hop) hop = setTimeout(() => { hop = 0; if (song.notes[step] === n) advance(true); }, 160); } },
  };
}
