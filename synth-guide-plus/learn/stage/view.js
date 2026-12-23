// 빛 무대: '깎기'(a03) 한 단계를 다섯 장면으로 나눠 보여 준다.
//   1 A·B 듣고 예측 → 2 직접 깎기 → 3 벽 너머 소리 만들기(확인하기) → 4 같다·다르다 → 5 정리
// 흐름은 할 일(장면) → 소리(sound.js) → 빛(art.js·sky.js) 한쪽으로만 간다.
// 값·판정·저장·단계 이동은 학습 컨트롤러가 port로 준 것만 쓴다. 저장에는 새 칸을 만들지 않고, 하던 장면은 기록에서 되살린다.
import { STEPS, MAP_CELLS, PARAM_LABELS, PLAY, getStep } from '../curriculum.js';
import { Sky } from './sky.js';
import { Art, PAL, ycut, yhz } from './art.js';
import { StageSound } from './sound.js';
import { Ruler } from './dial.js';

const STEP = getStep('a03'), CUT = 'filter_frequency';
const CELL_STEP = { 1: 'a02', 2: 'a03', 3: 'a04', 4: 'a05' }, CELL_COLOR = ['blue', 'amber', 'mint', 'coral'];
const DEAF = getStep('a01').hints.filter((_, i) => i !== 1);      // 소리가 안 날 때: 음량·이어폰 → 그래도 안 나면 선생님
const TAGS = [['hi', '높은 성분'], ['lo', '낮은 성분']];
const LAST = 4;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const css = c => `rgb(${c.map(v => Math.round(v * 255))})`;
const bare = t => t.replace(/[✓✗▶]\s*/g, '');                      // 원문의 '✓ ' '✗ ' '▶ '는 선 아이콘으로 바꿔 그린다
const hertz = v => v >= 1000 ? (v / 1000).toFixed(1) + ' kHz' : Math.round(v) + ' Hz';
const cutLabel = label => { const i = label.indexOf(' '); return [label.slice(0, i), label.slice(i + 1)]; };
function el(tag, cls = '', html = '') { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; }
function button(cls, html, run) { const n = el('button', cls, html); n.type = 'button'; n.onclick = run; return n; }
// 바뀐 것만 고친다(매 프레임 불려도 화면을 다시 짜지 않게).
const flag = (n, k, on) => { if (n.classList.contains(k) !== !!on) n.classList.toggle(k, !!on); };
const attr = (n, k, v) => { v = String(v); if (n.getAttribute(k) !== v) n.setAttribute(k, v); };
const put = (n, t) => { if (n.textContent !== t) n.textContent = t; };

const icon = (d, cls = '') => `<svg class="ls-ic${cls && ' ' + cls}" viewBox="0 0 20 20" aria-hidden="true">${d}</svg>`;
const DRAW = {
  play: '<path d="M6.5 4v12L16 10z"/>', loop: '<path d="M3.5 9A6.6 6.6 0 0 1 15 5.6M16.5 11A6.6 6.6 0 0 1 5 14.4M15.4 2.4v3.4H12M4.6 17.6v-3.4H8"/>',
  undo: '<path d="M4 7.5h8a4.3 4.3 0 0 1 0 8.6H7.5M4 7.5 7.6 4M4 7.5 7.6 11"/>', check: '<path d="m4 10.6 4 4L16.2 6"/>', cross: '<path d="m5 5 10 10M15 5 5 15"/>',
  ring: '<circle cx="10" cy="10" r="6.4"/>', next: '<path d="M3.5 10h13M11.5 5l5 5-5 5"/>', prev: '<path d="M16.5 10h-13M8.500 5l-5 5 5 5"/>',
  hint: '<path d="M7.3 7.3a2.8 2.8 0 1 1 4.1 2.500c-1 .5-1.4 1.1-1.4 2.2M10 15.2v.3"/>', ear: '<path d="M3 8v4M6.5 5.500v9M10 3v14M13.500 6v8M17 8.500v3"/>',
  lock: '<path d="M4.500 9h11v7.500h-11zM7 9V6.500a3 3 0 0 1 6 0V9"/>'
};
const ICON = Object.fromEntries(Object.entries(DRAW).map(([k, d]) => [k, icon(d)]));
const MARK = icon(DRAW.check, 'ls-ok'), MISS = icon(DRAW.cross, 'ls-bad');
const NOTE = { ok: 'check', no: 'cross', info: 'hint', hint: 'hint', music: 'ear' };

export function createStage(port) {
  const { teacher } = port;

  // ------------------------------------------------------------ 뼈대(한 번만)
  const root = el('section', 'ls', `
    <canvas class="ls-sky" aria-hidden="true"></canvas>
    <div class="ls-top">
      <p class="ls-count"><b aria-hidden="true">03</b><span aria-hidden="true">/ 07</span><span class="sr-only">7단계 중 3단계</span></p>
      <nav class="ls-tabs" aria-label="소리 만들기 지도 네 칸"></nav>
      <nav class="ls-steps" aria-label="이 단계의 다섯 장면"></nav>
      <p class="ls-store" hidden>이 기기에는 진도가 저장되지 않아요. 창을 닫으면 처음부터 해요.</p>
    </div>
    <div class="ls-main">
      <div class="ls-say">
        <h2 class="ls-title" id="ls-title" tabindex="-1"></h2>
        <div class="ls-tell"><p class="ls-guide"></p><div class="ls-note" role="status"></div></div>
        <div class="ls-help"></div>
      </div>
      <div class="ls-field"></div>
    </div>
    <div class="ls-over"></div>
    <div class="ls-band" role="group" aria-labelledby="ls-band-text" hidden><p id="ls-band-text"></p></div>
    <div class="ls-deck"><div class="ls-panel"></div></div>
    <p class="ls-wake" hidden>화면을 한 번 톡 두드리면 소리가 켜져요</p>`);
  root.id = 'learn-stage'; root.hidden = true; root.setAttribute('aria-labelledby', 'ls-title');
  const $ = name => root.querySelector('.ls-' + name);
  const main = $('main'), say = $('say'), title = $('title'), tell = $('tell'), guide = $('guide'), noteBox = $('note'), help = $('help');
  const field = $('field'), over = $('over'), band = $('band'), deck = $('deck'), panel = $('panel'), wake = $('wake');
  const go = button('ls-key ls-go', '', () => { if (performance.now() - born < 600) return; press(); born = performance.now(); });
  deck.append(go);
  const stay = button('ls-key', '', () => { shut(); bandRun?.(); }), pass = button('ls-key ls-soft', '<span>넘어가기</span>', () => { shut(); passRun?.(); });
  band.append(stay, pass);
  port.place(root);

  const sky = new Sky(root.querySelector('canvas')), art = new Art(sky);
  const sound = new StageSound(port, () => { note('no', '소리를 켜지 못했어요. 한 번 더 눌러 보세요.'); const n = sound.stroke; nag = () => sound.stroke === n; });

  // ------------------------------------------------------------ 기억
  let A = null;                    // 이 단계에서 한 일. 새로 고치면 recall()이 저장된 기록에서 되살린다
  let scene = null, rulers = [], keys = [], spots = [], grips = [];
  let isOpen = false, stamp = 0;   // stamp = 차례로 들려주기·확인하기를 없던 일로 하는 번호
  let prize = null;                // 통과한 순간 필터가 열렸다 닫히는 연출
  let touch = .5, born = -1e4, idle = 0, tint = 'amber', aid = null, asked = 0;
  let nag = null;                  // '먼저 들어 보세요' 같은 안내는 그 까닭이 풀리면 저절로 사라진다
  let bandRun = null, passRun = null;

  function recall() {
    const { save } = port.view(), c = save.checks?.C02 ?? {}, told = save.predict?.A03;
    const done = c.render === true, tried = done || c.tries > 0, two = told ? ['A', 'B'] : [], same = c.ox === 'X' ? ['1', '2'] : [];
    const step = c.ok ? LAST : done ? 3 : tried || c.ox ? 2 : told ? 1 : 0;
    return {
      step, top: Math.max(step, c.ox ? 3 : 0), told: told ? Number(told) : null, heard: new Set(two), lit: new Set(two), low: tried, high: tried,
      fresh: false, same: false, busy: false, pass: done, tips: 0, ox: c.ox ?? null, cmp: new Set(same), bare: new Set(same)
    };
  }
  const whole = () => A.pass && A.ox === 'X';                       // 확인을 모두 마쳤는가

  // ------------------------------------------------------------ 소리 나는 일
  const hear = (label, patch, veil = false) => sound.play(patch, { label, veil, hold: PLAY.once });
  const refOn = label => sound.ref?.label === label || sound.pending === label;
  // 답을 하면 두 소리가 차례로 울리고, 검은 원은 저마다 제 소리와 함께 걷힌다. 중간에 다른 것을 누르면 거기서 멈춘다.
  async function inTurn(list) {
    const mine = ++stamp;
    await new Promise(f => setTimeout(f, 350));
    for (const [label, patch] of list) if (mine !== stamp || !await hear(label, patch)) return;
  }
  function settle() { if (prize) { prize = null; sound.sweep(null); for (const r of rulers) r.show(sound.cutoff); } }
  // 확인하는 동안 소리를 바꾸거나 다른 소리를 들으면 그 확인은 없던 일로 한다.
  function cancel() { if (A.busy) { stamp++; A.busy = false; note(); } }
  // 무엇이든 새로 누르면 차례로 들려주던 것과 확인은 그 자리에서 끝난다.
  function tapped() { if (A.busy) cancel(); else stamp++; if (nag) note(); shut(); }
  function own(run) { settle(); cancel(); A.fresh = true; run(); }
  const target = () => { settle(); cancel(); hear('B', STEP.ab.b.patch, !A.pass); };
  const KEY = {
    once: { label: '한 번 듣기', icon: 'play', tap: () => own(() => sound.once()), on: () => sound.held && sound.hands.has('once'), need: () => !A.fresh && !A.same && !A.pass && A.step === 2 },
    loop: { label: '계속 울리기', icon: 'loop', press: true, tap: () => { if (sound.hands.has('loop')) sound.drop('loop'); else own(() => sound.hold('loop')); }, on: () => sound.hands.has('loop') },
    home: { label: '처음 소리로', icon: 'undo', soft: true, tap: () => { prize = null; cancel(); sound.load(STEP.start); A.fresh = A.same = false; for (const r of rulers) r.show(sound.cutoff); sync(); } },
    goal: { label: 'B 다시 듣기', icon: 'ear', tap: target, on: () => refOn('B') }
  };

  // ------------------------------------------------------------ 깎는 손잡이: 눈금과 빛 위의 고리
  function turn(v) {
    if (!Number.isFinite(v)) return;
    prize = null; cancel(); sound.set({ [CUT]: v }); A.fresh = A.same = false;
    if (sound.held && A.step === 1) { if (v < 900) A.low = true; else if (A.low && v > 3000) A.high = true; }
  }
  // 손가락마다 다른 이름(hand)으로 잡아, 한 손가락을 떼도 남은 손가락의 소리는 이어진다.
  const keep = hand => { if (!sound.held || sound.left < 1) sound.hold(hand); };
  function dial() {
    return new Ruler({ param: CUT, label: PARAM_LABELS[CUT], graph: 'filter', min: 20, max: 20000, log: true, ends: ['많이 깎음', '그대로'], text: hertz }, {
      grab: r => { r.touched = true; settle(); tapped(); sound.hold('dial'); },
      move: r => { keep('dial'); turn(r.v); sync(); },
      drop: () => { sound.drop('dial'); sync(); },
      nudge: r => { r.touched = true; settle(); if (A.busy || nag) tapped(); sound.nudge(); turn(r.v); sync(); }
    });
  }
  // 빛을 직접 잡는 고리. 글쇠로는 눈금을 쓰므로 화면 읽기에서는 뺀다.
  function ring() {
    const n = el('div', 'ls-grip', '<i></i><span class="w0">그대로</span><span class="w1">많이 깎음</span>');
    n.setAttribute('aria-hidden', 'true');
    let id = null, y = 0, y0 = 0;
    const end = e => { if (e.pointerId !== id) return; id = null; n.classList.remove('held'); sound.drop('ring'); sync(); };
    n.addEventListener('pointerdown', e => {
      if (id !== null || e.button) return;
      e.preventDefault(); id = e.pointerId; n.setPointerCapture(id); n.classList.add('held'); n.classList.remove('show');
      y = e.clientY; settle(); y0 = ycut(sound.cutoff); touch = clamp((e.clientX - frameBox.left - box.x) / box.w);
      tapped(); sound.hold('ring');
    });
    n.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      if (!e.buttons) return end(e);
      keep('ring');
      turn(clamp(yhz(clamp(y0 - (e.clientY - y) / art.unit, -1.05, 1.08)), 20, 20000));
      for (const r of rulers) { r.touched = true; r.show(sound.cutoff); }
      sync();
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) n.addEventListener(type, end);
    over.append(n);
    return { n, wink: 0 };
  }

  // ------------------------------------------------------------ 장면
  const words = (text, small = '') => el('div', 'ls-lcd ls-words', `<p>${text}</p>${small ? `<small>${small}</small>` : ''}`);
  const listen = names => names.length ? `${names.join('·')} 듣기` : '';
  const missing = (list, seen) => list.filter(k => !seen.has(k));
  const [B0, B1] = [STEP.ab.a, STEP.ab.b].map(x => ({ patch: x.patch, name: cutLabel(x.label) }));
  const PAIR = STEP.compare.items.map((item, i) => { const [name, small] = item.label.split(' · '); return { key: String(i + 1), patch: item.patch, name, small }; });
  const CUTS = [[B0, B1], null, null, PAIR].map(l => l?.map(x => x.patch[CUT]));

  const SCENES = [{
    wide: true, layout: 'ask', title: 'A·B를 번갈아 들어 보세요', guide: '같은 소리를 문 앞과 닫힌 문 너머에서 들으면 어떻게 다를까요?', deaf: true,
    deck: () => [words('', '지도는 맨 위 네 칸, 답은 단추로 골라요')], sub: () => A.heard.size > 1,
    lcd: () => A.heard.size < 2 ? '먼저 A와 B를 들어 보세요' : STEP.predict.question,
    spots: () => [B0, B1].map(({ patch, name: [k, small] }, i) => ({
      at: 's' + i, over: 'v' + i, letter: k, big: k, small, covered: () => !A.lit.has(k), seen: () => A.heard.has(k), on: () => refOn(k),
      tap: () => hear(k, patch, !A.told)
    })),
    heard: k => { A.heard.add(k); if (A.told) A.lit.add(k); },
    keys: () => STEP.predict.options.map(o => ({
      label: o.label, choice: true, on: () => A.told !== null && o.value === STEP.predict.answer, miss: () => A.told === o.value && o.value !== STEP.predict.answer,
      off: () => A.heard.size < 2 ? 'A와 B를 먼저 들어 보세요' : A.told !== null ? 'done' : '',
      tap: () => {
        A.told = o.value; port.answer('A03', o.value);
        note(...o.value === STEP.predict.answer ? ['ok', '맞아요. 깎기 칸이에요. 이제 직접 깎아 보세요.'] : ['no', '정답은 깎기 칸이에요. 이제 직접 깎아 보며 확인해 보세요.']);
        paint(); sync(); inTurn([['A', B0.patch], ['B', B1.patch]]);
      }
    })),
    todo: () => A.told ? '' : listen(missing(['A', 'B'], A.heard)) || '답 고르기', next: { label: '직접 깎아 보기' }
  }, {
    title: '소리를 울리며 천천히 깎아 보세요', guide: STEP.cards[1].text, dial: true, tags: TAGS,
    keys: () => [KEY.loop, KEY.home], todo: () => !A.low ? '먹먹해질 때까지 내리기' : !A.high ? '다시 밝게 올리기' : '', next: { label: '다음' }
  }, {
    title: '벽 너머 소리를 만들어 보세요', guide: '목표는 B, 벽 너머 소리예요. 한 번 듣기로 들은 뒤 확인하기를 누르세요. 너무 내리면 거의 안 들려요.', dial: true, tags: [...TAGS, ['goal', 'B가 깎인 자리']],
    hints: ['목표 B는 높은 성분이 적어요. B 다시 듣기와 한 번 듣기를 번갈아 들어 보세요.', STEP.hints[2]],
    keys: () => [KEY.goal, KEY.once, KEY.home],
    spots: () => [{ at: 'v0', solo: true, letter: 'B', big: 'B', small: '목표 소리', say: '목표 소리 B 다시 듣기', covered: () => true, gone: () => A.pass || !refOn('B'), on: () => refOn('B'), tap: target }],
    todo: () => A.pass ? '' : A.busy ? '내 소리를 듣고 있어요' : A.same ? '손잡이 바꿔 보기' : !A.fresh ? '한 번 듣기' : '',
    next: () => A.pass ? { label: '다음' } : { label: '확인하기', run: check }
  }, {
    wide: true, layout: 'ask', title: '작아진 걸까요, 어두워진 걸까요?', guide: STEP.compare.prompt.split('? ')[1],
    deck: () => [words('')], lcd: () => A.cmp.size > 1 || A.ox === 'X' ? STEP.ox.statement : A.ox === 'O' ? '소리 1·2를 다시 들어 보세요' : '먼저 소리 1·2를 들어 보세요',
    spots: () => PAIR.map(({ key: k, patch, name, small }, i) => ({
      at: 's' + i, over: 'v' + i, letter: k, big: name, small, covered: () => !A.bare.has(k), seen: () => A.cmp.has(k), on: () => refOn(k),
      tap: () => hear(k, patch, A.ox !== 'X')
    })),
    heard: k => { A.cmp.add(k); if (A.ox === 'X') A.bare.add(k); },
    keys: () => [['O', '같다', 'ring'], ['X', '다르다', 'cross']].map(([value, label, mark]) => ({
      label, icon: mark, choice: true, on: () => A.ox === 'X' && value === 'X', miss: () => value === 'O' && A.ox === 'O',
      off: () => A.ox === 'X' ? 'done' : A.cmp.size < 2 ? '소리 1과 소리 2를 먼저 들어 보세요' : '',
      tap: () => {
        A.ox = value; port.answer('C02', value);
        if (value === STEP.ox.answer) { note('ok', STEP.ox.right, '맞음: '); inTurn(PAIR.map(p => [p.key, p.patch])); }
        else { A.cmp.clear(); note('no', STEP.ox.wrong, '아직: '); }
        sync();
      }
    })),
    todo: () => A.ox === 'X' ? '' : listen(missing(['1', '2'], A.cmp).map(k => '소리 ' + k)) || '같다·다르다 고르기', next: { label: '정리하기' }
  }, {
    // 정리 제목은 뜻이 이어지는 말끼리만 줄을 바꾼다.
    title: ['필터는 소리의', '높은 성분을 깎는', '칼이에요.'], small: true, dial: true, tags: TAGS,
    guide: STEP.principle.split('\n')[0].replace(/^.*?요\.\s*/, ''), intro: () => note('music', STEP.principle.split('\n')[1]),
    keys: () => [KEY.loop, KEY.home], todo: () => '', next: { label: '다음 단계', run: finish }
  }];

  // ------------------------------------------------------------ 확인하기: 맞든 틀리든 내 소리를 먼저 듣고, 그다음 판정을 듣는다
  async function check() {
    const mine = ++stamp;
    A.busy = true; note();
    const job = port.judge();
    sound.once(); sync();
    const [verdict] = await Promise.all([job, new Promise(f => setTimeout(f, 1500))]);
    if (mine !== stamp || !isOpen) return;
    // 기록은 끝까지 들은 확인만 남긴다. 너무 작아 판정할 수 없는 소리는 컨트롤러가 기록하지 않는다.
    A.busy = false; port.record(verdict);
    A.pass = A.pass || verdict.pass;
    note(verdict.pass ? 'ok' : 'no', [verdict.text, ...verdict.notes].join(' '), verdict.pass ? '맞음: ' : verdict.text.includes('아직') ? '' : '아직: ');
    if (verdict.pass) { prize = { home: sound.patch[CUT], at: performance.now() }; sound.once(2.6); }
    else { A.fresh = false; A.same = true; }
    sync();
  }
  // 통과: 문이 열리듯 필터가 열렸다 닫힌다. 학생이 만든 값은 그대로 둔다.
  function reward() {
    if (!prize) return;
    const t = (performance.now() - prize.at) / 1000, up = clamp((t - .25) / 1.0), down = clamp((t - 1.5) / .9);
    const open = up * up * (3 - 2 * up) * (1 - down * down * (3 - 2 * down));
    if (t > 2.45 || !sound.held && t > .5) return settle();
    sound.sweep(prize.home * (9000 / prize.home) ** open);
    for (const r of rulers) r.show(sound.cutoff);
  }

  // ------------------------------------------------------------ 알림·힌트·안내 띠
  // lead = 아이콘(✓·✗)이 뜻하는 말. 화면 읽기에만 들린다.
  function note(kind, text = '', lead = '') {
    nag = null; noteBox.className = 'ls-note' + (kind ? ' in ' + kind : '');
    noteBox.innerHTML = kind ? `${ICON[NOTE[kind]]}<p></p>` : '';
    if (kind) noteBox.lastChild.append(...lead ? [el('span', 'sr-only', lead)] : [], bare(text));
    share();
  }
  // 넓은 화면: 안내와 알림이 정해 둔 두 줄 자리에 함께 들어가면 같이 보이고, 넘치면 알림이 안내 자리를 잠시 쓴다(빛이 밀리지 않게).
  function share() {
    const room = parseFloat(getComputedStyle(tell).minHeight) || 0;
    guide.classList.remove('away');
    if (room && noteBox.classList.contains('in') && guide.offsetHeight + noteBox.offsetHeight + .2 * unit > room + 2) guide.classList.add('away');
  }
  function tip() {
    A.tips = Math.min(scene.hints.length, A.tips + 1);
    note('hint', scene.hints[A.tips - 1]); port.hint(A.tips); sync();
  }
  function deaf() { note('hint', DEAF[asked++ % DEAF.length]); nag = () => true; }
  // 마치지 않고 넘어가려 할 때: 막지 않고 한 번 물어본다.
  function ask(text, label, back, run) {
    band.firstChild.textContent = text; stay.innerHTML = `<span>${label}</span>`;
    bandRun = back; passRun = run; band.hidden = false; stay.focus({ preventScroll: true });
  }
  function shut() { if (!band.hidden) { const had = band.contains(document.activeElement); band.hidden = true; if (had) go.focus({ preventScroll: true }); } }

  // ------------------------------------------------------------ 이동
  function step(to) {
    if (to === A.step) return;
    if (to < 0) return port.go('prev');
    if (to > LAST) return finish();
    if (teacher || to <= A.top) return show(to);
    if (A.step < A.top || to > A.top + 1) {
      const n = A.top + (A.step === A.top && done() ? 2 : 1);
      note('info', `장면 ${n}${n === 1 || n === 3 ? '을' : '를'} 먼저 해 보세요.`); nag = () => true; return;
    }
    if (done()) return show(to);
    ask('아직 이 장면을 마치지 않았어요.', '계속 하기', null, () => show(to));
  }
  function finish() {
    if (teacher || whole()) return port.go('next');
    const back = A.pass ? 3 : Math.min(A.top, 2);                    // 아직 안 해 본 장면을 건너뛰어 보내지 않는다
    ask('아직 이 단계의 확인을 마치지 않았어요.', A.step === back ? '계속 하기' : '확인하러 가기', () => { if (A.step !== back) show(back); }, port.skip);
  }
  function tab(cell) {
    const id = CELL_STEP[cell];
    // 예측에 답하는 동안에는 위 칸을 답 단추로 잘못 누르기 쉽다. 네 칸이 똑같이 대답해야 답이 새지 않는다.
    if (hush() && (!teacher || A.heard.size > 1)) {
      const all = A.heard.size > 1;
      note('info', all ? '답은 아래 단추로 골라 주세요.' : 'A와 B를 먼저 들어 보세요.'); nag = () => A.told === null && all === A.heard.size > 1; return beckon();
    }
    if (id === STEP.id) return;
    if (port.view().canEnter(id)) return port.go(id);
    if (id === 'a04') return finish();
    note('info', '앞 단계를 끝내면 열려요.'); nag = () => true;
  }
  const hush = () => A.step === 0 && A.told === null;                 // 예측에 답하기 전에는 색·표시로 답이 새지 않게 한다
  const todo = () => scene.todo();
  const done = () => !todo() && (A.step !== 2 || A.pass);              // 3장면은 확인까지 해야 마친 것이다
  const next = () => typeof scene.next === 'function' ? scene.next() : scene.next;

  const tabs = MAP_CELLS.map((cell, i) => {
    const n = button('', `<i aria-hidden="true">${cell.id}</i><span>${cell.name}</span>${MARK}${icon(DRAW.lock, 'ls-lock')}<span class="sr-only"></span>`, () => tab(cell.id));
    n.style.setProperty('--tab', css(PAL[CELL_COLOR[i]][1])); $('tabs').append(n);
    return { n, id: CELL_STEP[cell.id], cell: cell.id, state: n.lastChild };
  });
  const back = button('ls-turn', ICON.prev, () => step(A.step - 1)), fore = button('ls-turn', ICON.next, () => step(A.step + 1));
  const nums = SCENES.map((_, i) => { const n = button('', `<span aria-hidden="true">${i + 1}</span>`, () => step(i)); return n; });
  $('steps').append(back, ...nums, fore);

  // ------------------------------------------------------------ 장면 바꾸기
  function show(to, first = false) {
    settle(); sound.stop(); stamp++; band.hidden = true;
    A.busy = false; A.step = to; A.top = Math.max(A.top, to); A.fresh = A.same = false;
    scene = SCENES[to]; root.dataset.scene = to + 1;
    title.replaceChildren(...[scene.title].flat().flatMap((t, i) => [i ? ' ' : '', el('span', '', t)]));
    flag(title, 'small', scene.small); guide.textContent = scene.guide; note();
    say.classList.remove('in'); void say.offsetWidth; say.classList.add('in');
    help.replaceChildren(); aid = null;
    if (scene.hints || scene.deaf) { aid = button('ls-text', `${ICON[scene.hints ? 'hint' : 'ear']}<span>${scene.hints ? '힌트 보기' : '소리가 안 나요?'}</span>`, scene.hints ? tip : deaf); help.append(aid); }
    flag(main, 'wide', scene.wide); panel.className = 'ls-panel ' + (scene.layout ?? 'one');

    const parts = scene.deck?.() ?? [];
    rulers = scene.dial ? [dial()] : [];
    if (rulers.length) { const n = el('div', 'ls-lcd ls-dials'); n.append(...rulers.map(r => r.el)); parts.unshift(n); }
    keys = scene.keys().map(k => {
      const n = button(`ls-key${k.soft ? ' ls-soft' : ''}${k.choice ? ' ls-choice' : ''}`, `<i class="ls-led"><b></b></i>${k.icon ? ICON[k.icon] : ''}<span>${k.label}</span>${k.choice ? MARK + MISS : ''}`, () => {
        const why = k.off?.();
        if (!why) { tapped(); return k.tap(); }
        if (why === 'done') return;
        note('info', why); nag = () => { const w = k.off(); return !!w && w !== 'done'; }; beckon();
      });
      return { ...k, n };
    });
    const row = el('div', 'ls-keys'); row.style.setProperty('--n', keys.length); row.append(...keys.map(k => k.n));
    panel.replaceChildren(...parts, row);
    if (scene.layout === 'ask') { panel.querySelector('.ls-words p').id = 'ls-ask'; attr(row, 'role', 'group'); attr(row, 'aria-labelledby', 'ls-ask'); }

    over.replaceChildren();
    spots = (scene.spots?.() ?? []).map(s => {
      const n = button('ls-spot' + (s.solo ? ' solo' : ''), `<i class="ls-hit"><em>${s.letter}</em>${ICON.play}</i><span class="ls-name"><b></b>${MARK}<small></small></span>`, e => {
        touch = e.clientX ? clamp((e.clientX - frameBox.left - box.x) / box.w) : .5; tapped(); s.tap();
      });
      over.append(n);
      put(n.querySelector('b'), s.big); put(n.querySelector('small'), s.small);
      return { ...s, n };
    });
    for (const [at, text] of scene.tags ?? []) { const n = el('span', 'ls-tag t-' + at, text); over.append(n); spots.push({ at, n, tag: true }); }
    grips = scene.dial ? [ring()] : [];
    for (const r of rulers) r.show(sound.cutoff);
    paint(); measure(); scene.intro?.(); idle = 0; sync(); measure();
    if (!first) title.focus({ preventScroll: true });
    born = first ? -1e4 : performance.now();
  }
  function paint() {
    tint = hush() ? 'moon' : 'amber';
    root.style.setProperty('--c', css(PAL[tint][1])); root.style.setProperty('--c2', css(PAL[tint][2]));
  }

  function sync() {
    if (!scene || !isOpen) return;
    if (nag && !nag()) note();
    for (const k of keys) {
      const on = k.on?.() ?? false, off = k.off?.();
      flag(k.n, 'on', on); if (k.miss) flag(k.n, 'miss', k.miss());
      if (k.press || k.choice) attr(k.n, 'aria-pressed', on || !!k.miss?.());
      if (k.choice) attr(k.n, 'aria-label', k.label + (on ? ', 정답' : k.miss() ? ', 내가 고른 답, 정답 아님' : ''));
      if (k.off) attr(k.n, 'aria-disabled', !!off);
    }
    for (const s of spots) if (!s.tag) {
      const dark = s.covered(), seen = !!s.seen?.();
      flag(s.n, 'on', s.on()); flag(s.n, 'seen', seen);
      if (s.n.classList.contains('covered') !== dark) { flag(s.n, 'covered', dark); s.tall = 0; s.r = s.foot = null; }
      s.n.hidden = !!s.gone?.();
      attr(s.n, 'aria-label', (s.say ?? `${s.big} ${s.small} 듣기`) + (seen ? ', 들었어요' : ''));
    }
    const lcd = panel.querySelector('.ls-words p');
    if (lcd) {
      const t = scene.lcd().replace(/\(/g, '\u2060(');
      if (lcd.textContent !== t) { lcd.textContent = t; lcd.classList.remove('type'); void lcd.offsetWidth; lcd.classList.add('type'); }
      if (scene.sub) lcd.nextElementSibling.hidden = !scene.sub();
    }
    // 오른쪽 큰 칸 = 지금 할 일. 다 했으면 흰 단추(ready), 눌러서 할 수 있는 일이면 재생 단추(do), 손으로 고르거나 돌려야 하는 일이면 글만(wait).
    const need = todo(), label = need || next().label, mode = !need ? 'ready' : !A.busy && job() ? 'do' : 'wait';
    if (go.dataset.label !== label || go.dataset.mode !== mode) {
      go.dataset.label = label; go.dataset.mode = mode;
      go.innerHTML = `<i class="ls-led"><b></b></i>${mode === 'do' ? ICON.play : ''}<span>${label}</span>${mode === 'ready' ? ICON.next : ''}`;
      for (const m of ['ready', 'do', 'wait']) flag(go, m, mode === m);
    }
    attr(go, 'aria-disabled', mode === 'wait');
    if (aid && scene.hints) { put(aid.lastChild, A.tips >= scene.hints.length ? '힌트 다시 보기' : A.tips ? `힌트 더 보기 ${A.tips}/${scene.hints.length}` : '힌트 보기'); aid.hidden = A.pass; }

    const v = port.view(), quiet = hush();
    $('store').hidden = !v.memoryOnly;
    for (const t of tabs) {
      // 답하기 전에는 네 칸을 똑같이 보인다(끝냄·잠김 표시만으로도 답이 드러난다).
      const here = t.id === STEP.id, open = quiet || v.canEnter(t.id), done = !quiet && v.cellDone(t.cell);
      attr(t.n, 'aria-current', here && !quiet ? 'step' : 'false'); flag(t.n, 'seen', done); flag(t.n, 'locked', !open);
      put(t.state, !open ? ' 잠김' : done ? ' 끝냄' : '');
    }
    nums.forEach((n, i) => {
      const far = !teacher && i > A.top;
      attr(n, 'aria-current', i === A.step ? 'step' : 'false'); flag(n, 'past', i <= A.top);
      attr(n, 'aria-label', `장면 ${i + 1}` + (i === A.step ? ', 지금' : far ? ', 아직 하지 않음' : ''));
    });
    attr(back, 'aria-label', A.step ? '이전 장면' : '이전 단계: 재료'); attr(fore, 'aria-label', A.step < LAST ? '다음 장면' : '다음 단계: 모양');
  }
  // 큰 칸에 적힌 일을 대신 눌러 줄 단추. 없으면 null.
  const unheard = () => spots.filter(s => s.seen && !s.seen() && !s.gone?.());
  const job = () => unheard()[0] ?? keys.find(k => k.need?.()) ?? null;
  // 큰 칸은 글자가 바뀌어도 늘 같은 자리라, 두 번 톡톡 누르면 바뀐 일까지 눌리지 않게 0.6초 쉰다(go의 born).
  // 정해진 소리가 울리는 동안에는 다음 것을 비추기만 한다.
  function press() {
    if (!todo()) { shut(); const { run } = next(); return run ? run() : show(A.step + 1); }
    if (A.busy) return;
    const o = job(), sounding = sound.pending || sound.ref && performance.now() < sound.offAt;
    if (o && (!sounding || o.need)) o.n.click(); else beckon();
  }
  // 지금 할 일이 있는 곳을 비춘다.
  function beckon() {
    let list = [...unheard().map(s => s.n), ...keys.filter(k => k.need?.()).map(k => k.n), ...rulers.filter(r => !r.touched).map(r => r.el)];
    if (!list.length) list = keys.filter(k => k.choice && !k.off?.()).map(k => k.n);
    if (!list.length) list = rulers.map(r => r.el);
    if (rulers.some(r => list.includes(r.el))) for (const g of grips) g.wink = performance.now() + 1500;
    for (const n of list) { n.classList.remove('beckon'); void n.offsetWidth; n.classList.add('beckon'); }
  }

  // ------------------------------------------------------------ 자리 재기와 한 장면 그리기
  let frameBox = { left: 0, top: 0 }, box = { x: 0, y: 0, w: 1, h: 1 }, text = { right: 0, bottom: 0 }, W = 1, H = 1, unit = 16, glow = -1;
  function measure() {
    if (!isOpen) return;
    const a = frameBox = root.getBoundingClientRect(), f = field.getBoundingClientRect(), d = deck.getBoundingClientRect(), q = say.getBoundingClientRect();
    W = Math.max(1, Math.round(a.width)); H = Math.max(1, Math.round(d.top - a.top));
    sky.canvas.style.height = over.style.height = H + 'px'; band.style.bottom = wake.style.bottom = Math.round(a.height - H) + 'px';
    box = { x: f.left - a.left, y: f.top - a.top, w: Math.max(40, f.width), h: Math.max(40, f.height) };
    text = { right: q.right - a.left, bottom: q.bottom - a.top };
    unit = parseFloat(getComputedStyle(root).fontSize) || 16; art.rem = unit;
    for (const r of rulers) r.dirty = true;
    for (const s of spots) s.tall = s.wide = 0;
    share();
  }
  const watcher = new ResizeObserver(measure);
  for (const n of [root, field, say]) watcher.observe(n);
  function place(n, x, y, w, h) {
    const t = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    if (n.dataset.t !== t) { n.dataset.t = t; n.style.transform = t; }
    if (w === undefined) return;
    const s = `${Math.round(w)}x${Math.round(h)}`;
    if (n.dataset.s !== s) { n.dataset.s = s; n.style.width = Math.round(w) + 'px'; n.style.height = Math.round(h) + 'px'; }
  }
  function placeSpot(s, at) {
    const p = at[s.at], o = at[s.over ?? s.at] ?? p;
    s.n.style.visibility = p || o ? '' : 'hidden';
    if (!p && !o) return;
    if (s.tag) return place(s.n, s.at === 'goal' ? p[0] : Math.max(p[0], 5.5 * unit), p[1]);
    // 검은 원(반지름 o[2]) 크기로 놓고, 이름표는 원이나 장막의 아래에 단다.
    const r = o[2] * 1.04, k = Math.round(r);
    place(s.n, o[0] - r, o[1] - r, r * 2, r * 2);
    if (s.r !== k) { s.r = k; s.n.style.setProperty('--r', k + 'px'); s.n.style.setProperty('--max', o[3] - 12 + 'px'); s.tall = 0; }
    s.tall ||= s.n.querySelector('.ls-name').offsetHeight;
    const below = p?.length > 2 ? 0 : (p?.[1] ?? 0) - o[1] - r, room = box.y + box.h - 14 - .25 * unit - s.tall - o[1] - r;
    const foot = Math.round(Math.min(Math.max(below, 0), room) + 6);
    if (s.foot !== foot) { s.foot = foot; s.n.style.setProperty('--foot', foot + 'px'); }
  }
  function placeGrip(g, at, quiet) {
    const p = at.blade; g.n.style.visibility = p ? '' : 'hidden';
    if (p) {
      place(g.n, clamp(p[0], 34, W - 34), clamp(p[1], 40, H - 34));
      flag(g.n, 'high', p[1] - 6.2 * unit < (p[0] < text.right ? text.bottom : 3.75 * unit));
    }
    const known = rulers.some(r => r.touched);
    flag(g.n, 'known', known); flag(g.n, 'show', !art.calm && (performance.now() < g.wink || quiet > 3 && !known));
  }
  let shown = null;
  function frame(dt) {
    reward();
    const snd = sound.state(), patch = { ...sound.patch, [CUT]: sound.cutoff };
    shown = art.frame(dt, { step: A.step, patch, touch, wait: sound.pending, hush: hush(), lit: A.step === 0 ? A.lit : A.bare, cutoffs: CUTS[A.step], goal: A.pass && A.step === 2, goalCut: B1.patch[CUT] }, snd, box, W, H);
    sky.draw(dt, shown);
    idle = snd.src !== 'idle' || sound.pending ? 0 : idle + dt;
    for (const s of spots) placeSpot(s, art.at);
    for (const g of grips) placeGrip(g, art.at, idle);
    const live = snd.src === 'live', lit = live ? Math.ceil(clamp(snd.level) * 6) : 0, color = css(PAL[tint][1]), pitch = W < 600 ? 3 : unit / 16 * (unit > 20 ? 3.4 : 4);
    for (const r of rulers) { const k = r.v + color + lit; if (r.dirty || r.last !== k) { r.last = k; r.dirty = false; r.lit = lit; r.draw(color, pitch); } }
    const part = snd.src === 'ref' ? clamp(snd.t / snd.hold) : live && sound.held ? clamp(1 - sound.left * 1000 / (sound.until - sound.onAt)) : 0;
    for (const k of keys) if (k.n.classList.contains('on')) k.n.style.setProperty('--p', part.toFixed(3));
    const g = Math.round(clamp(art.slow) * 40) / 40; if (g !== glow) { glow = g; deck.style.setProperty('--glow', g); }
    const asleep = sound.asleep && (sound.held || !!sound.pending || !!sound.ref); if (wake.hidden === asleep) wake.hidden = !asleep;
  }
  // 그리기 고리. 쉬는 동안에는 한 프레임씩 건너뛰고, 느린 기기에서는 그림을 한 단계씩 가볍게 한다.
  let run = 0, last = 0, skip = 0, pace = 16, hold = 0;
  function loop(now) {
    run = requestAnimationFrame(loop);
    if (document.hidden) { last = now; return; }
    if (idle > 6 && ++skip % 2) return;
    const dt = Math.max(0, now - last) / 1000; last = now;
    frame(Math.min(dt, .1));
    if (idle >= 5) return;
    pace += (Math.min(dt * 1000, 80) - pace) * .04;
    if (pace >= 21 && now >= hold && sky.quality && sky.ready) { hold = now + 2500; if (sky.cost(shown, 2) > 8) { sky.quality--; pace = 16; } }
  }

  // ------------------------------------------------------------ 바깥 일
  let lastRef = 0;
  sound.listeners.add(() => {
    if (sound.ref && sound.ref.token !== lastRef) { lastRef = sound.ref.token; if (isOpen) scene?.heard?.(sound.ref.label); }
    sync();
  });
  // 첫 소리: 손가락을 '떼는' 순간부터 브라우저가 소리를 허락한다. 자고 있으면 두드릴 때마다 다시 깨운다.
  for (const type of ['pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(type, () => { if (isOpen && sound.asleep) sound.engine.context.resume?.(); }, { passive: true, capture: true });
  root.addEventListener('contextmenu', e => { if (e.target.closest('.ls-grip, .ls-glass')) e.preventDefault(); });
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && !band.hidden) { e.preventDefault(); shut(); } });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  art.calm = calm.matches; calm.addEventListener('change', () => { art.calm = calm.matches; });

  // 정해진 소리는 누르기 전에 미리 만들어 둔다. 느린 기기에서 빛이 끊기지 않게 조용할 때 하나씩 만든다.
  async function stock() {
    for (const { patch } of [B0, B1, ...PAIR]) {
      do await new Promise(f => setTimeout(f, 500)); while (isOpen && sound.playing);
      if (!isOpen) return;
      await port.rendered(patch, PLAY.once);
    }
  }
  // 소리와 예약된 일(확인, 통과 연출, 이어 듣기)을 모두 멈춘다.
  function halt() {
    stamp++; prize = null; sound.over = null; if (A) A.busy = false;
    sound.stop();
    for (const r of rulers) r.show(sound.cutoff);
    sync();
  }

  return {
    root,
    get isOpen() { return isOpen; },
    open(focus) {
      const at = document.activeElement;
      isOpen = true; root.hidden = false; root.inert = !port.allow();
      A ??= recall(); show(A.step, true); stock();
      // 다른 단계에서 넘어왔을 때만 제목으로 옮긴다(로그인 창의 글쓰기를 빼앗지 않게).
      if (focus && !root.inert && (at === document.body || !at?.isConnected || at.closest?.('#learn, .ld-bar, #contents'))) title.focus({ preventScroll: true });
      last = performance.now(); cancelAnimationFrame(run); run = requestAnimationFrame(loop);
    },
    close() {
      if (!isOpen) return;
      halt(); isOpen = false;
      if (root.contains(document.activeElement)) document.activeElement.blur();   // 다음 단계가 제 제목으로 옮길 수 있게
      root.hidden = true; cancelAnimationFrame(run);
    },
    sync, halt,
    release() { if (sound.hands.size) sound.release(); },
    telemetry(data) { sound.tele = data; sound.teleAt = performance.now(); },
    // 학생이 바뀌었을 때: 앞 학생이 한 일을 지운다.
    clear() { halt(); A = null; if (isOpen) { A = recall(); show(0, true); } },
    // 교사 시범: 소리를 불러와 큰 장막으로 보여 준다. 이어서 once()로 들려준다.
    demo(patch) {
      if (!scene.dial) show(1);
      tapped(); settle(); sound.load(patch); A.fresh = A.same = false;
      for (const r of rulers) r.show(sound.cutoff);
      sync();
    },
    once(seconds) { if (!scene.dial) show(1); tapped(); own(() => sound.once(seconds)); }
  };
}
