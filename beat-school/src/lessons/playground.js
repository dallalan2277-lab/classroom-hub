import { blank, copy, INST, ORDER } from '../inst.js';
import { svgEl } from '../stage.js';
import { clamp, median } from '../util.js';
import { starts, barOf, variation, describeBeat } from '../studio/patterns.js';
import { sane } from '../share.js';
import { studioGrid } from '../studio/grid.js';
import { storagePanel } from '../studio/files.js';

export default {
  id: 'playground', title: '내 비트 작업실', label: '내 비트 작업실', mission: false, minutes: 12,
  goal: '박과 쉼, 악기의 역할을 살려 내 비트를 만들고 그 까닭을 말해요.',
  motif: { n: 16, p: { kick: [0, 7, 10], snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14] } },
  tip: '<b>12분.</b> 어떤 느낌을 낼지 먼저 떠올려요. 한 줄을 잠그고 나머지를 바꿔 들어 보세요. 설명서에서 달라진 자리를 짚고, 왜 그 소리를 골랐는지 짝에게 들려줘요. 시간이 모자라면 멈춰도 돼요. 만들던 비트는 그 기기에 남아 있어서 다음에 이어 만들 수 있어요.',
  scenes: [{ id: 'studio', name: '내 비트 만들기', enter }],
};

const fresh = () => ({ steps: 16, pattern: blank(), bpm: 100, kit: 'studio', swing: 0,
  words: [], line: '', edited: false, heard: false });
const reason = beat => [...beat.words, beat.line.trim()].filter(Boolean).join(' · ');
const narrow = () => matchMedia('(max-width: 899px)').matches;

// 예시마다 실제로 찍힐 칸을 축소해서 보여 준다.
function score(pattern) {
  const svg = svgEl('svg', { viewBox: '0 0 159 29', 'aria-hidden': 'true' });
  ORDER.forEach((k, r) => pattern[k].forEach((v, i) => {
    if (v || i % 4 === 0) svgEl('rect', { x: i * 10, y: r * 6, rx: 1, width: 8, height: 5,
      fill: v ? INST[k].color : '#D2D5D7', opacity: v === 3 ? .45 : 1 }, svg);
  }));
  return svg;
}

function enter(c) {
  const { h, btn, stage, audio, app } = c;
  const undo = [], redo = [], locked = new Set(), off = new Set();
  let beat = sane(c.mem('draft', null), fresh()), editBar = 0, liveBar = 0, now = -1, solo = null;
  let listened = 0, proof = null, proofTimer, big = false, started = false, currentKit = 'studio';
  const muted = () => Object.fromEntries(ORDER.map(k => [k, solo ? solo !== k : off.has(k)]));
  const viewBar = () => audio.playing ? liveBar : editBar;
  const snapshot = () => ({ ...beat, pattern: copy(beat.pattern) });
  const timing = () => ({ steps: beat.steps, kit: beat.kit, swing: beat.swing });
  const read = (k, i) => beat.pattern[k][editBar * 16 + i];
  async function preview(k, v) {
    if (audio.state !== 'running' && !await audio.unlock()) return;
    if (!c.dead) audio.hit(k, { kit: beat.kit, vel: [0, .85, 1, .36][v] });
  }

  stage.ring();
  c.auto = false;
  const layer = stage.layer();
  const grid = studioGrid(c, { read, preview, write(k, a, b, v, first) {
    if (first) remember();
    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) beat.pattern[k][editBar * 16 + i] = v;
    beat.edited = true;
    changed();
    if (v && !audio.playing && !muted()[k]) {
      preview(k, v);
      stage.strike(k, b, [0, .85, 1, .36][v], performance.now() / 1000);
    }
  } });
  function drawProof() {
    layer.replaceChildren();
    if (!proof || proof.bar !== viewBar()) return;
    for (const [k, i] of proof.cells) {
      const p = stage.at(i, INST[k].lane), [x, y] = stage.px(p.x, p.y);
      svgEl('circle', { cx: x, cy: y, r: .066 * stage.U, fill: 'none',
        stroke: '#17191E', 'stroke-width': Math.max(1.5, stage.U * .011) }, layer);
    }
  }
  stage.onfit = drawProof;
  function endProof() {
    if (!proof) return;
    c.cancel(proofTimer);
    proof = null;
    grid.mark();
    drawProof();
  }
  function reveal(fact) {
    endProof();
    if (narrow()) closePane();
    selectBar(fact.bar);
    proof = fact;
    grid.mark(fact.cells);
    drawProof();
    proofTimer = c.later(endProof, beat.steps === 32 && audio.playing ? 480000 / beat.bpm + 800 : 3200);
    c.sr(fact.text);
    if (narrow()) stage.host.scrollIntoView({ block: 'start' });
  }
  const indicator = h('span.pg-indicator');
  stage.on.append(indicator);
  function drum(bar = viewBar()) {
    const silent = muted();
    indicator.textContent = beat.steps === 32 ? (bar ? '둘째 마디' : '첫 마디') : '';
    stage.pattern(barOf(beat.pattern, bar), { only: ORDER.filter(k => !silent[k]) });
    drawProof();
  }
  c.onbeat = (ev, t) => {
    if (!audio.playing || ev.step >= beat.steps) return;
    const bar = ev.step >> 4, i = ev.step % 16;
    if (bar !== liveBar || now === -1) { liveBar = bar; drum(); }
    now = ev.step;
    grid.play(bar === editBar ? i : -1);
    stage.lamp(i);
    for (const hit of ev.hits) if (INST[hit.inst]) stage.strike(hit.inst, i, hit.vel, t);
    if (!beat.heard && ++listened >= beat.steps) {
      const silent = muted();
      if (ORDER.some(k => !silent[k] && beat.pattern[k].some(Boolean))) {
        beat.heard = true;
        save();
      }
    }
  };
  c.onstop = () => {
    now = -1;
    listened = 0;
    grid.play(-1);
    drum();
  };
  c.transport({ bpm: { value: beat.bpm, min: 60, max: 180, input: v => adjust('bpm', v) },
    pulse: false, get: () => {
      liveBar = 0;
      drum(0);
      return { ...timing(), getPattern: () => beat.pattern, getMuted: muted };
    } });

  const back = btn('되돌리기', () => restore(undo, redo));
  const forward = btn('다시 하기', () => restore(redo, undo));
  const bars = c.seg([[0, '첫 마디'], [1, '둘째 마디']], 0, selectBar, '편집할 마디');
  const length = btn('+ 두 마디로', () => {
    remember();
    const p = barOf(beat.pattern, 0);
    beat.steps = beat.steps === 16 ? 32 : 16;
    for (const k of ORDER) beat.pattern[k] = beat.steps === 32 ? p[k].concat(p[k]) : p[k];
    editBar = beat.steps === 32 ? 1 : 0;
    changed(true);
    c.toast(editBar ? '첫 마디를 복사했어요. 둘째 마디를 바꿔 보세요.' : '첫 마디만 남겼어요. 되돌릴 수 있어요.');
  });
  function selectBar(i) {
    endProof();
    editBar = i;
    bars.set(i);
    grid.play(now >= 0 && (now >> 4) === i ? now % 16 : -1);
    grid.paint(editBar, muted(), locked);
    drum();
  }
  c.under(h('div.pg-tools', {},
    h('div.pg-pen', {}, h('b', {}, '세기'), grid.strength, c.p('한 번 더 누르면 지워요.', 'hint')),
    h('div.pg-undo', {}, back, forward), h('div.pg-length', {}, bars, length)), grid.el);

  // 작업대 위쪽은 한 번에 한 가지 도구만 펼친다.
  const tabs = h('div.pg-tabs', { role: 'group', 'aria-label': '작업 도구' });
  const panels = new Map();
  function panel(id, label, ...items) {
    const b = h('button', { type: 'button', 'aria-controls': 'pg-' + id,
      on: { click: () => tab(narrow() && !body.hidden ? null : id) } }, label);
    const body = h('section.pg-pane', { id: 'pg-' + id, 'aria-label': label, hidden: true }, items);
    tabs.append(b);
    panels.set(id, { b, body });
    c.add(body);
  }
  function tab(id) {
    for (const [key, { b, body }] of panels) {
      body.hidden = key !== id;
      b.setAttribute('aria-expanded', String(!body.hidden));
    }
    app.el.panel.hidden = !id;
  }
  function closePane() {
    tabs.querySelector('[aria-expanded=true]')?.focus({ preventScroll: true });
    tab(null);
  }
  const enlarge = btn('크게 연주', () => concert(!big), { cls: 'pg-large' });
  c.say('내 비트 작업실', tabs, enlarge);
  function concert(value) {
    big = value;
    document.body.classList.toggle('pg-concert', big);
    enlarge.textContent = big ? '닫기' : '크게 연주';
    if (big) {
      started = !audio.playing;
      endProof();
      if (started) app.toggle();
    } else if (started && audio.playing) audio.stop();
    stage.fit();
    enlarge.focus({ preventScroll: true });
  }
  c.on(document, 'keydown', e => {
    if (e.key !== 'Escape' || document.querySelector('.cr-veil, #map[data-open="1"]')) return;
    if (big) concert(false);
    else if (narrow() && !app.el.panel.hidden) closePane();
  });

  panel('start', '시작 무늬',
    h('h2', {}, '빈칸에 소리를 찍어 보세요'),
    h('div.pg-scores', {}, starts.map(s => h('button', {
      type: 'button', on: { click: () => {
        remember(true);
        beat = { ...fresh(), pattern: copy(s.pattern), bpm: s.bpm || beat.bpm, kit: beat.kit, swing: s.swing || 0 };
        loadBeat();
        if (narrow()) closePane();
        c.sr(s.name + (s.bpm ? ' 무늬를 열었어요. 한 칸을 바꿔 보세요.' : '으로 시작해요.'));
      } },
    }, h('b', {}, s.name), s.bpm ? h('small', {}, s.bpm) : null, score(s.pattern)))),
    c.p('각 장르의 대표적인 꼴이에요. 펑크(funk)의 여린 스네어는 유령음이에요.', 'hint'));

  const mix = {}, random = btn('다른 무늬 뽑기', () => {
    const p = barOf(beat.pattern, editBar), next = variation(p, locked);
    if (ORDER.every(k => next[k].every((v, i) => v === p[k][i]))) {
      c.toast('바꿀 수 있는 줄을 하나 더 풀어 주세요.');
      return;
    }
    remember();
    for (const k of ORDER) beat.pattern[k].splice(editBar * 16, 16, ...next[k]);
    changed();
  }, { primary: true });
  function paintMix() {
    for (const k of ORDER) {
      const [mute, alone, lock] = mix[k];
      mute.setAttribute('aria-pressed', String(off.has(k) && solo !== k));
      alone.setAttribute('aria-pressed', String(solo === k));
      lock.setAttribute('aria-pressed', String(locked.has(k)));
    }
    random.disabled = locked.size === ORDER.length;
    grid.paint(editBar, muted(), locked);
    drum();
  }
  panel('mix', '악기별 조절',
    h('div.pg-mixhead', {}, c.p('잠근 줄은 그대로 두고 다른 줄만 바꿔요.', 'hint'), random),
    h('div.pg-mix', {}, ORDER.map(k => {
      const inst = INST[k];
      const toggle = (text, action) => btn(text, () => { action(); paintMix(); guide(); }, { aria: inst.name + ' ' + text });
      const flip = set => set.has(k) ? set.delete(k) : set.add(k);
      mix[k] = [toggle('끄기', () => { if (solo === k) off.add(k); else flip(off); solo = null; files.clear(); }),
        toggle('혼자 듣기', () => { solo = solo === k ? null : k; files.clear(); }),
        toggle('잠금', () => flip(locked))];
      return h('div.pg-track', {}, h('b', { style: { color: inst.ink } }, inst.name), ...mix[k]);
    })));

  const kits = c.seg([['studio', '드럼 세트'], ['electro', '전자 드럼'], ['body', '몸 소리']], beat.kit, kit => {
    if (kit !== beat.kit) { remember(); beat.kit = kit; beat.edited = true; changed(true); }
    if (!audio.playing) preview('snare', 1);
  }, '음색');
  const swing = c.slider({ label: '스윙', min: 0, max: 100, value: Math.round(100 * beat.swing),
    format: v => v + '%', input: v => adjust('swing', v / 100) });
  let adjusting = null;
  function adjust(key, value) {
    if (adjusting !== key) { remember(); adjusting = key; }
    beat[key] = value;
    beat.edited = true;
    changed(key === 'swing');
  }
  for (const slider of [swing, c.tempo]) c.on(slider.input, 'change', () => { adjusting = null; });
  let taps = [];
  const tap = btn('두드려 맞추기', () => {
    const t = performance.now();
    if (t - taps[taps.length - 1] > 1500) taps = [];
    taps = taps.slice(-7).concat(t);
    if (!audio.playing) preview('rim', 1);
    if (taps.length < 4) { tapOut.textContent = (4 - taps.length) + '번 더 두드려요.'; return; }
    const gap = median(taps.slice(1).map((x, i) => x - taps[i]));
    const bpm = clamp(Math.round(60000 / gap), 60, 180);
    if (bpm !== beat.bpm) {
      adjust('bpm', bpm);
      adjusting = null;
      c.setBpm(bpm);
    }
    tapOut.textContent = bpm + ' BPM';
  });
  const tapOut = h('output', {}, '네 번 이상 두드려요.');
  panel('sound', '음색·스윙', kits, swing, c.p('스윙을 올리면 한 박의 뒤쪽 두 칸이 늦게 나와요.', 'hint'),
    c.row(tap, tapOut), c.p('BPM은 1분 동안 뛰는 박의 수예요.', 'hint'));

  const lines = h('div.pg-facts');
  panel('facts', '비트 설명서', c.p('문장을 누르면 칸과 북에서 그 자리를 짚어 줘요.', 'hint'), lines);
  const words = ['걷는 느낌', '통통 튀는 느낌', '숨 쉴 틈', '점점 몰아치는 느낌'];
  const chips = words.map(word => btn(word, () => {
    beat.words = beat.words.includes(word) ? beat.words.filter(w => w !== word) : [...beat.words, word];
    paintReason();
    save();
  }));
  const line = h('input.pg-line-input', { type: 'text', maxlength: 240, autocomplete: 'off',
    placeholder: '어느 소리를 왜 바꿨나요?', 'aria-label': '비트를 이렇게 만든 까닭 한 줄',
    on: { input: () => { beat.line = line.value; save(); } } });
  function paintReason() {
    chips.forEach((b, i) => b.setAttribute('aria-pressed', String(beat.words.includes(words[i]))));
    line.value = beat.line;
  }
  panel('why', '만든 까닭', h('h2', {}, '어떤 느낌을 내고 싶었나요?'),
    c.row(chips), line, c.p('말을 고르거나 한 줄로 써요. 이름이나 학번은 쓰지 마세요.', 'hint'));
  const files = storagePanel(c, snapshot, saved => {
    remember(true);
    beat = { ...saved, pattern: copy(saved.pattern) };
    loadBeat();
  }, muted, fresh);
  panel('save', '저장·공유', files.el);

  let completed = false;
  function save() {
    c.keep('draft', beat);
    const why = reason(beat);
    if (c.store.get('why') !== why) c.store.set('why', why);
    guide();
  }
  function guide() {
    const silent = muted();
    const filled = ORDER.some(k => beat.pattern[k].some(Boolean));
    if (!filled) c.todo('빈칸을 눌러 소리를 찍어요');
    else if (!ORDER.some(k => !silent[k] && beat.pattern[k].some(Boolean))) c.todo('‘악기별 조절’에서 소리 있는 줄을 켜요');
    else if (!beat.edited) c.todo('듣고 마음에 드는 칸을 바꿔 봐요');
    else if (!beat.heard) c.todo('만든 비트를 한 바퀴 들어요');
    else if (!reason(beat)) c.todo('‘만든 까닭’에서 내 생각을 남겨요');
    else {
      if (!completed) { c.done('비트와 까닭을 함께 들려줘요'); completed = true; }
      else c.todo('비트와 까닭을 함께 들려줘요', true);
    }
  }
  function remember(replace = false) {
    undo.push({ beat: snapshot(), editBar, replace });
    if (undo.length > 80) undo.shift();
    redo.length = 0;
    adjusting = null;
  }
  function restore(from, to) {
    if (!from.length) return;
    const previous = from.pop();
    const replace = previous.replace;
    to.push({ beat: snapshot(), editBar, replace });
    // 칸과 소리만 되돌릴 때는 방금 쓴 까닭을 보존한다.
    if (!replace) Object.assign(previous.beat, { words: beat.words, line: beat.line });
    beat = previous.beat;
    loadBeat(previous.editBar, replace);
  }
  function loadBeat(bar = 0, resetMix = true) {
    editBar = bar;
    if (resetMix) { off.clear(); solo = null; }
    adjusting = null;
    taps = [];
    tapOut.textContent = '네 번 이상 두드려요.';
    paintReason();
    kits.set(beat.kit);
    swing.set(Math.round(100 * beat.swing));
    c.setBpm(beat.bpm);
    changed(true, true);
  }
  function changed(sync = false, restoring = false) {
    endProof();
    files.clear();
    listened = 0;
    if (!restoring) beat.heard = false;
    if (sync) {
      if (currentKit !== beat.kit) {
        currentKit = beat.kit;
        audio.setKit(currentKit);
      }
      if (audio.playing) audio.set(timing());
      if (beat.steps === 16) { liveBar = 0; now %= 16; }
      bars.hidden = beat.steps === 16;
      bars.set(editBar);
      length.textContent = bars.hidden ? '+ 두 마디로' : '한 마디로';
      grid.play(now >= 0 && (now >> 4) === editBar ? now % 16 : -1);
    }
    back.disabled = !undo.length;
    forward.disabled = !redo.length;
    paintMix();
    const facts = describeBeat(beat.pattern), text = facts.map(f => f.text).join(' ');
    if (text !== c.store.get('beatText')) c.store.set('beatText', text);
    lines.replaceChildren(...facts.map(f => btn(f.text, () => reveal(f))));
    save();
  }
  c.onleave = () => {
    files.clear();
    if (currentKit !== 'studio') audio.setKit('studio');
    document.body.classList.remove('pg-concert');
    app.el.panel.hidden = false;
  };
  tab(narrow() ? null : 'start');
  c.on(window, 'resize', () => { if (!narrow() && app.el.panel.hidden) tab('start'); });
  if (app.shared) {
    remember(true);
    beat = { ...fresh(), ...app.shared };
    app.shared = null;
    if (location.hash.startsWith('#beat=')) history.replaceState(history.state, '', location.pathname + location.search);
    c.toast('공유 비트를 열었어요. 되돌리면 이전 비트가 나와요.');
  }
  loadBeat();
}
