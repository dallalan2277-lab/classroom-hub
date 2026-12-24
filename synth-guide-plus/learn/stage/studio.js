// 2차시의 네 단계(a08~a11)가 함께 쓰는 것: 학생의 음악을 읽고 고치기, 음악을 켜고 끄는 단추, 네 층이 흐르는 빛, 칸을 눌러 채우는 판, 하나 고르기.
// 여러 층을 함께 울리는 일은 band.js, 무엇을 만들 수 있는지는 piece.js가 맡는다.
import { BEATS, COLS, DEMO, PARTS, ROLES, count, partsOf, planOf } from '../piece.js';
import { PAL, clamp } from './art.js';
import { CYCLE } from './band.js';
import { lights } from './lights.js';
import { el, flag } from './parts.js';

export function studio(kit) {
  const { sound, art } = kit, L = lights(kit);
  const save = () => kit.port.view().save, piece = () => save().piece, kept = () => save().kept;
  let timer = 0, sheet = null, shape = {}, eye = '', bare = false;      // eye = 크게 그리고 있는 층, sheet = 빛이 그리는 네 층(고칠 때마다 다시 읽는다), shape = 층마다의 크기 모양(소리는 들고 있지 않는다)
  // 고치면 저장하고, 음악이 울리고 있으면 잠시 뒤 고친 층만 바꿔 끼운다(손잡이를 돌리는 동안 매번 다시 만들지 않게).
  function edit(change, wait = 90) { kit.port.compose(change); sheet = null; clearTimeout(timer); timer = setTimeout(() => { sound.band.refresh(); peek(); }, wait); kit.sync(); }
  // 음악이 꺼져 있어도 고친 소리의 모양이 그림에 보이게 그 층만 만들어 둔다.
  async function peek() { const id = eye; if (!id || sound.choir) return; const made = await sound.band.make(partsOf(mine(), kept()).find(part => part.id === id), () => id === eye && !sound.choir); if (made && id === eye) shape[id] = { outline: made.outline }; }
  const follow = id => { eye = id; peek(); };
  // 지금까지 만든 음악. 아직 짓지 않은 가락은 보기 가락이 대신한다(가락을 짓는 화면에서만 빈 채로 둔다: own(true)).
  const mine = () => { const now = piece(); return count(now) || bare ? now : { ...now, tune: DEMO.tune }; }, own = yes => { bare = yes; };
  const loop = (off = () => null) => () => ({ parts: partsOf(mine(), kept()), plan: null, off: off() });
  const whole = () => ({ parts: partsOf(mine(), kept()), plan: planOf(piece()), off: null });
  const others = id => new Set(ROLES.map(role => role.id).filter(one => one !== id));

  // 켜고 끄는 단추. label = 화면에 쓰는 말, name = 울리는 것의 이름
  const toggle = (label, name, read, extra = {}) => ({ label, icon: 'play', live: '멈추기', on: () => kit.refOn(name), tap: () => { if (kit.refOn(name)) sound.stop(); else kit.hear(name, null, { song: read }); }, ...extra });
  // '음악과 함께'와 '이 소리만'을 울리는 채로 오간다. A.did.solo = 혼자 듣는 층
  const solo = () => kit.A.did.solo ?? '';
  const blend = loop(() => solo() ? others(solo()) : null);
  const play = id => { kit.A.did.solo = id; if (kit.refOn('mix')) { sound.band.refresh(); kit.sync(); } else kit.hear('mix', null, { song: blend }); };
  const ways = (id, alone) => [['음악과 함께 듣기', '', 'beat'], [alone, id, 'ear']].map(([label, who, icon]) => ({
    label, icon, press: true, live: label, on: () => kit.refOn('mix') && solo() === who, tap: () => { if (kit.refOn('mix') && solo() === who) sound.stop(); else play(who); }
  }));

  // ---------------------------------------------------------------- 네 층이 흐르는 빛
  // 두 마디를 되풀이할 때는 음 하나하나를, 짜임이 있을 때는 토막마다의 크기 모양을 그린다. 가로는 시간, 위에서부터 리듬·낮은 소리·가락·배경.
  const [dim, pale, white] = PAL.moon;
  function score(snd, spec) {
    const g = art.g, band = snd.band, { parts, plan, off } = spec, left = -1 + 2 * Math.min(.22, 5.6 * art.rem / g.box.w), width = .985 - left, X = k => left + width * k;
    const at = !band ? -1 : plan ? band.time / CYCLE / PARTS : band.beat / BEATS, line = (pts, ...rest) => art.line(pts.map(([k, v]) => { const p = art.P(X(k), v); return [p.x, p.y]; }), ...rest);
    parts.forEach((part, r) => {
      const v = .69 - r * .46, h = .15, on = !off?.has(part.id), tall = plan ? .3 : .24;
      art.at['r' + r] = art.px(...Object.values(art.P(-1, v)));
      line([[0, v - h], [1, v - h]], 1, on ? .2 : .1, pale, { glow: 0 });
      if (plan) {
        if (band && sound.band.now[part.id]) shape[part.id] = { outline: sound.band.now[part.id].outline };
        const outline = shape[part.id]?.outline, row = plan[r];
        for (let n = 0; n < PARTS; n++) if (row[n]) {
          const pts = []; for (let i = 0; i <= 24; i++) { const o = outline ? outline[i / 24 * CYCLE * 50 | 0] ?? 0 : .1; pts.push([(n + .02 + i / 24 * .96) / PARTS, v - h + .03 + Math.min(1, o * 3.4) * tall]); }
          const here = band && band.n === n; line(pts, here ? 2.6 : 1.8, here ? 1.25 : band && n < band.n ? .34 : .6, here ? white : pale);
        }
        return;
      }
      const pitch = part.notes.map(note => note[1]), low = Math.min(...pitch), high = Math.max(...pitch), beat = part.id === 'beat';
      const glow = (from, length) => { if (!band || !on) return 0; const d = band.beat - from; return d < 0 ? 0 : d < length ? 1 : Math.exp(-(d - length) / .3); };
      for (const [from, note, length] of part.notes) {
        const b = glow(from, length), y = v - h + .05 + (beat ? .1 : (high > low ? (note - low) / (high - low) : .4) * tall * .85), power = on ? .5 + 1.1 * b : .09;
        line(beat ? [[(from + .06) / BEATS, y - .02], [(from + .06) / BEATS, y + .15]] : [[from / BEATS, y], [(from + length) / BEATS, y]], beat ? 3 : 2.6 + b, power, b > .4 ? white : pale);
      }
      for (const from of part.kicks) { const b = glow(from, .2); line([[from / BEATS, v - h + .02], [(from + .22) / BEATS, v - h + .02]], 5, on ? .45 + 1.1 * b : .09, b > .4 ? white : dim); }
    });
    if (at >= 0) line([[clamp(at), .86], [clamp(at), -.86]], 1.4, .55, pale);
  }
  // 한 층만 크게(넓은 화면의 오른쪽): 두 마디 동안 소리가 커지고 사라지는 모양. 아래 눈금은 박, 지나간 자리는 밝다.
  const FULL = { beat: .6, low: .4, tune: .6, back: .2 };
  function portrait(snd, id) {
    const g = art.g; if (innerWidth <= innerHeight || innerWidth <= 760) return;      // 소리 고르는 판이 전체 너비를 쓰는 화면
    const band = snd.band; if (band && sound.band.now[id]) shape[id] = { outline: sound.band.now[id].outline };
    const outline = shape[id]?.outline, X = k => .04 + .93 * k, at = band ? band.beat / BEATS : -1, on = !!band && band.levels[id] !== undefined && !sound.band.spec.off?.has(id);
    const line = (pts, ...rest) => art.line(pts.map(([k, v]) => { const p = art.P(X(k), v); return [p.x, p.y]; }), ...rest);
    art.at.cap = art.px(...Object.values(art.P(X(0), .74)));
    line([[0, -.5], [1, -.5]], 1, .3, pale, { glow: 0 });
    for (let i = 0; i <= BEATS; i++) line([[i / BEATS, -.5], [i / BEATS, i % 4 ? -.545 : -.6]], 1, i % 4 ? .3 : .6, pale, { glow: 0 });
    if (!outline) return;
    const N = CYCLE * 50 | 0, pts = Array.from({ length: N + 1 }, (_, i) => [i / N, -.47 + 1.02 * Math.min(1, Math.sqrt((outline[i] ?? 0) / FULL[id]))]);
    line(pts, 1.8, on ? .5 : .75, pale);
    if (on) { const to = Math.round(at * N), from = Math.max(0, to - 16); if (to - from > 1) line(pts.slice(from, to + 1), 3, 1.3, white); line([[at, .62], [at, -.62]], 1.4, .55, pale); }
  }
  const watch = id => (view, snd) => { art.after = () => portrait(snd, id); return { back: L.back('moon', snd, .3) }; };
  // 조용할 때 네 층을 하나씩 미리 만들어 둔다(켜자마자 울리고, 켜기 전에도 모양이 보이게).
  async function warm(read) {
    sheet = read(); shape = {};                      // 다른 단계에서 고치고 돌아왔을 수 있다
    const at = kit.A, step = at.step, here = () => kit.A === at && at.step === step && kit.port.view().save.at === kit.step().id;
    await new Promise(done => setTimeout(done, 700));
    for (const part of (sheet = read()).parts) { if (!here() || sound.playing) return; const made = await sound.band.make(part, here); if (made) shape[part.id] = { outline: made.outline }; }
  }
  const flow = read => (view, snd) => { art.after = () => score(snd, snd.band ? sound.band.spec : sheet ??= read()); return { back: L.back('moon', snd, .3) }; };
  const names = ROLES.map((role, r) => ['r' + r, role.name, 'row']);

  // ---------------------------------------------------------------- 판
  // 줄 × 칸의 단추. 초점은 한 칸만 받고, 방향키로 옮겨 Space·Enter로 누른다.
  // spec = { cls, label, names(줄 이름, 위에서부터), cols, bar(한 묶음의 칸 수), head(c)(칸 위의 글), jump(c)(칸 위를 누르면), say(r, c), on(r, c), tap(r, c) }
  function pad(spec) {
    const root = el('div', 'ls-pad ' + spec.cls), rows = spec.names.length, cells = [], cols = [];
    root.setAttribute('role', 'group'); root.setAttribute('aria-label', spec.label); root.style.setProperty('--rows', rows);
    let here = [0, 0], marked = -1;
    const focus = (r, c) => { cells[here[0]][here[1]].tabIndex = -1; here = [r, c]; const n = cells[r][c]; n.tabIndex = 0; n.focus(); };
    for (let r = 0; r < rows; r++) cells.push([]);
    for (let from = 0; from < spec.cols; from += spec.bar) {
      const bar = el('div', 'ls-pad-bar'), side = el('div', 'ls-pad-names', spec.names.map(name => `<span>${name}</span>`).join('')), box = el('div', 'ls-pad-cols');
      side.setAttribute('aria-hidden', 'true'); box.style.setProperty('--cols', spec.bar);
      for (let c = from; c < from + spec.bar; c++) {
        const col = el('div', 'ls-pad-col' + (spec.strong?.(c) ? ' strong' : '')), head = el(spec.jump ? 'button' : 'span', 'ls-pad-head', spec.head(c));
        if (spec.jump) { head.type = 'button'; head.setAttribute('aria-label', spec.jumpSay(c)); head.onclick = () => spec.jump(c); } else head.setAttribute('aria-hidden', 'true');
        col.append(head);
        for (let r = 0; r < rows; r++) {
          const n = el('button', 'ls-pad-cell', '<i></i>'); n.type = 'button'; n.tabIndex = -1; n.setAttribute('aria-label', spec.say(r, c));
          n.onclick = () => { cells[here[0]][here[1]].tabIndex = -1; here = [r, c]; n.tabIndex = 0; spec.tap(r, c); };
          cells[r][c] = n; col.append(n);
        }
        cols[c] = col; box.append(col);
      }
      bar.append(side, box); root.append(bar);
    }
    cells[0][0].tabIndex = 0;
    root.addEventListener('keydown', e => {
      const [r, c] = here, to = { ArrowLeft: [r, c - 1], ArrowRight: [r, c + 1], ArrowUp: [r - 1, c], ArrowDown: [r + 1, c], Home: [r, 0], End: [r, spec.cols - 1] }[e.key];
      if (!to || !e.target.classList.contains('ls-pad-cell')) return;
      e.preventDefault(); focus(clamp(to[0], 0, rows - 1), clamp(to[1], 0, spec.cols - 1));
    });
    const draw = () => cells.forEach((line, r) => line.forEach((n, c) => { const on = !!spec.on(r, c); flag(n, 'on', on); if (n.getAttribute('aria-pressed') !== String(on)) n.setAttribute('aria-pressed', on); }));
    draw();
    return { el: root, draw, mark(c) { if (c === marked) return; cols[marked]?.classList.remove('now'); cols[marked = c]?.classList.add('now'); } };
  }
  // 하나 고르기. list = [{ value, label, html }]
  let uid = 0;
  function choose({ title, list, value, pick, cls = '' }) {
    const set = el('fieldset', cls, '<legend></legend>'), name = 'ls-choose-' + ++uid; set.firstChild.textContent = title;
    for (const one of list) {
      const label = el('label', '', `<input type="radio" name="${name}"><span><b></b>${one.html ?? ''}</span>`), box = label.firstChild;
      label.querySelector('b').textContent = one.label; box.checked = value() === one.value; box.onchange = () => pick(one.value);
      set.append(label);
    }
    return set;
  }
  // 연주 모양을 작은 악보로: 막대의 왼쪽은 시작하는 때, 길이는 누르는 시간, 높이는 음의 높이
  function strip({ notes, kicks }) {
    const pitch = notes.map(note => note[1]), low = Math.min(...pitch), high = Math.max(...pitch), bar = (from, length, y, cls = '') => `<u class="${cls}" style="left:${(from / BEATS * 100).toFixed(2)}%;width:${(length / BEATS * 100).toFixed(2)}%;bottom:${y.toFixed(0)}%"></u>`;
    return `<i class="ls-strip" aria-hidden="true">${notes.map(([from, note, length]) => bar(from, Math.max(.22, length), kicks?.length ? 62 : high > low ? 12 + (note - low) / (high - low) * 62 : 42)).join('')}${(kicks ?? []).map(from => bar(from, .36, 10, 'kick')).join('')}</i>`;
  }
  // 들려주기에서 고치러 건너왔거나 끝까지 들어 본 음악이면, 들려주기로 바로 돌아갈 수 있다.
  const back = () => !!(kit.A.came || piece().heard);
  return { L, back, save, piece, kept, edit, own, mine, loop, whole, blend, others, toggle, play, ways, warm, flow, follow, watch, names, pad, choose, strip, COLS };
}
