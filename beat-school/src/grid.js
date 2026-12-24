// 칸 격자: 손가락·마우스로 문지르기, 방향키, 화면읽기, 표시(맞음·빠짐·남음), 큰 칸
import { h, lift } from './util.js';
import { INST, ORDER, blank, copy } from './inst.js';

export function createGrid({ audio, steps = 16, perBeat = 4, beatsPerBar = 4, lanes = ORDER, pattern, edit = true, mute = false, preview = true, accents = false, lockOn = null, names = 'both', onChange, onPick }) {
  let pat = copy(pattern || blank(steps), steps), marks = {}, now = -1, sel = null; const cells = {}, rows = {}, muted = new Set(), hidden = new Map();
  const el = h('div.grid', { role: 'group', 'aria-label': '비트 칸. 방향키로 옮기고 스페이스로 켜고 꺼요', 'data-steps': steps });
  // pattern·muted는 여기 둔다. 아래 Object.assign에 넣으면 그 순간의 값만 베껴져, set·clear 뒤에 소리와 북이 옛 무늬를 읽는다
  const S = { get pattern() { return pat; }, get muted() { return Object.fromEntries([...muted].map((k) => [k, true])); } };
  const label = (k, i) => `${INST[k].name} ${steps > perBeat * beatsPerBar ? Math.floor(i / (perBeat * beatsPerBar)) + 1 + '마디 ' : ''}${['첫째', '둘째', '셋째', '넷째'][Math.floor(i / perBeat) % beatsPerBar] || Math.floor(i / perBeat) % beatsPerBar + 1 + '번째'} 박의 ${i % perBeat + 1}번째 칸`;
  const locked = (k, i) => !edit || (typeof lockOn === 'function' ? lockOn(k, i) : false) || hidden.has(k);
  function build() {
    el.replaceChildren(); el.dataset.steps = steps; el.style.setProperty('--n', steps); el.style.setProperty('--b', perBeat);
    const head = h('div.grow.ghead', { 'aria-hidden': 'true' }, h('span.glabel')); const hc = h('span.gcells');
    for (let i = 0; i < steps; i++) hc.append(h('i' + (i % perBeat ? '' : '.bt'), { 'data-i': i, style: { '--c': i } }, i % perBeat ? '' : String(Math.floor(i / perBeat) % beatsPerBar + 1))); head.append(hc); el.append(head);
    for (const k of lanes) {
      const I = INST[k], r = h('div.grow', { 'data-k': k, style: { '--k': I.color, '--ki': I.ink } }); cells[k] = [];
      const lab = h('span.glabel', {}, h('button.gname', { type: 'button', 'aria-label': `${I.name} 소리 듣기`, on: { click: () => { audio.unlock().then(() => audio.hit(k)); onPick && onPick(k); } } }, h('b', {}, I.say), names === 'both' ? h('span', {}, I.name) : null));
      if (mute) lab.append(h('button.gmute', { type: 'button', 'aria-label': `${I.name} 끄기`, on: { click: (e) => S.mute(k, !muted.has(k)) } }, '끔'));
      const cs = h('span.gcells'); for (let i = 0; i < steps; i++) { const b = h('button.cell' + (i % perBeat ? '' : '.bt'), { type: 'button', tabindex: -1, 'data-k': k, 'data-i': i, style: { '--c': i } }); cells[k].push(b); cs.append(b); } r.append(lab, cs); rows[k] = r; el.append(r);
    }
    cells[lanes[0]][0].tabIndex = 0; S.paint();
  }
  S.paint = () => { for (const k of lanes) for (let i = 0; i < steps; i++) { const b = cells[k][i], v = pat[k]?.[i] || 0, hid = hidden.has(k), m = marks[k]?.[i]; b.classList.toggle('on', !!v && !hid); b.dataset.v = v; if (m) b.dataset.m = m; else delete b.dataset.m; b.classList.toggle('lock', locked(k, i)); b.setAttribute('aria-pressed', hid ? 'mixed' : v ? 'true' : 'false'); b.setAttribute('aria-disabled', locked(k, i) ? 'true' : 'false'); b.setAttribute('aria-label', label(k, i) + (m ? { ok: ' 맞음', miss: ' 빠짐', extra: ' 남음', gone: ' 사라진 자리' }[m] : '') + (v === 2 ? ' 강하게' : v === 3 ? ' 여리게' : '')); } for (const k of lanes) { rows[k].classList.toggle('hid', hidden.has(k)); rows[k].dataset.why = hidden.get(k) || ''; rows[k].classList.toggle('mut', muted.has(k)); } };
  function put(k, i, v, from) { if (locked(k, i) || (pat[k][i] || 0) === v) return; pat[k][i] = v; marks = {}; S.paint(); if (v && preview && !audio.playing && from !== 'code') audio.hit(k, { vel: v === 2 ? 1 : v === 3 ? .36 : .85 }); onChange && onChange(k, i, v); }
  const next = (v) => (accents ? (v === 0 ? 1 : v === 1 ? 2 : v === 2 ? 3 : 0) : v ? 0 : 1);
  // 손가락 하나만 문지르기를 맡고, 다른 손가락은 누른 칸 하나만 바꾼다. 손을 뗀 바로 뒤의 click은 같은 누름이라 넘기고, 그 밖의 click(글쇠는 detail이 0)은 글쇠나 보조기기가 보낸 것이다
  let paint = null, upAt = -1e9;
  const reach = (b) => { el.querySelectorAll('.cell[tabindex="0"]').forEach((x) => { x.tabIndex = -1; }); b.tabIndex = 0; };
  el.addEventListener('pointerdown', (e) => { const b = e.target.closest('.cell'); if (!b || e.button) return; const k = b.dataset.k, i = +b.dataset.i; if (locked(k, i)) { nudge(b); return; } e.preventDefault(); reach(b); b.focus({ preventScroll: true }); audio.unlock(); const v = next(pat[k][i] || 0), second = paint && paint.id !== e.pointerId; put(k, i, v); lift(e.pointerId, (t) => { upAt = t; if (paint && paint.id === e.pointerId) paint = null; }); if (second) return; paint = { v, k, id: e.pointerId }; try { el.setPointerCapture(e.pointerId); } catch { /* 옛 기기 */ } });
  el.addEventListener('pointermove', (e) => { if (!paint || paint.id !== e.pointerId) return; const b = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.cell'); if (!b || !el.contains(b) || b.dataset.k !== paint.k) return; put(b.dataset.k, +b.dataset.i, accents && paint.v > 1 ? paint.v : paint.v ? 1 : 0); });
  el.addEventListener('click', (e) => { const b = e.target.closest('.cell'); if (b && (!e.detail || Math.abs(e.timeStamp - upAt) > 500)) { const k = b.dataset.k, i = +b.dataset.i; if (locked(k, i)) nudge(b); else { audio.unlock(); put(k, i, next(pat[k][i] || 0)); } } }); // 키보드·보조기기
  el.addEventListener('keydown', (e) => { const b = e.target.closest('.cell'); if (!b) return; const r = lanes.indexOf(b.dataset.k), i = +b.dataset.i, d = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowUp: [-1, 0], ArrowDown: [1, 0], Home: [0, -i], End: [0, steps - 1 - i] }[e.key]; if (!d) return; e.preventDefault(); const t = cells[lanes[Math.min(lanes.length - 1, Math.max(0, r + d[0]))]][Math.min(steps - 1, Math.max(0, i + d[1]))]; reach(t); t.focus(); });
  function nudge(b) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); }
  Object.assign(S, {
    el,
    set(p, n) { if (n && n !== steps) { steps = n; pat = copy(p, n); marks = {}; build(); } else { pat = copy(p, steps); S.paint(); } },
    toggle: (k, i, v) => put(k, i, v ?? next(pat[k][i] || 0)),
    mark(m) { marks = m || {}; S.paint(); }, clear() { pat = blank(steps); marks = {}; S.paint(); onChange && onChange(null); },
    mute(k, v) { if (v) muted.add(k); else muted.delete(k); const b = rows[k].querySelector('.gmute'); if (b) { b.classList.toggle('on', v); b.textContent = v ? '켬' : '끔'; b.setAttribute('aria-label', `${INST[k].name} ${v ? '켜기' : '끄기'}`); } S.paint(); if (S.onmute) S.onmute(k, v); },
    hide(k, why = '') { if (k) hidden.set(k, why); S.paint(); }, show(k) { if (k) hidden.delete(k); else hidden.clear(); S.paint(); },
    editable(v) { edit = v; S.paint(); },
    play(i) { if (i === now) return; now = i; el.querySelectorAll('.now').forEach((x) => x.classList.remove('now')); if (i == null || i < 0) return; el.querySelectorAll(`[data-i="${i}"]`).forEach((x) => x.classList.add('now')); },
    pick(k) { sel = k; for (const q of lanes) rows[q].classList.toggle('pick', q === sel); },
    row: (k) => rows[k], cell: (k, i) => cells[k][i],
  });
  build(); return S;
}
