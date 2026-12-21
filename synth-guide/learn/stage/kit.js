// 소리 실험실 조작 부품(kit): 모든 장면이 함께 쓰는 손잡이·고르기·재생 단추·측정값·아이콘.
// 표준 웹 조작(슬라이더·단추·토글)으로 읽히게 만들고, 그림은 그리지 않는다.
// 값은 controller api에서 읽고(api.view()), 바꿀 때는 api.setControl(id, value)만 부른다.
// 모양은 kit.css. 색·글자·간격·움직임 값은 learn/tokens.css의 변수만 쓴다.

import * as C from '../curriculum.js';
import { normalize, denormalize, formatValue, parameters } from '../../audio/parameters.js';

// ------------------------------------------------------------------ 요소 만들기

// 기존 learn/ui.js의 h와 같은 규칙: class, text, k → data-k, on* → 이벤트, 나머지는 attribute.
export function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value == null || value === false) continue;
    if (key === 'class') el.className = value;
    else if (key === 'text') el.textContent = value;
    else if (key === 'k') el.dataset.k = value;
    else if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : String(kid));
  return el;
}

export function btn(props, ...kids) {
  return h('button', { type: 'button', ...props }, ...kids);
}

const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
const reducedQuery = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
const reduced = () => Boolean(reducedQuery?.matches);

// ------------------------------------------------------------------ 아이콘

// Lucide(lucide-static 1.94.0, ISC) 아이콘의 SVG 원본 그대로. 직접 그린 것이 없다.
// 출처: https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/<name>.svg
const ICONS = {
  'play': '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',
  'square': '<rect width="18" height="18" x="3" y="3" rx="2" />',
  'repeat': '<path d="m17 2 4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14" /><path d="m7 22-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" />',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />',
  'check': '<path d="M20 6 9 17l-5-5" />',
  'circle-dashed': '<path d="M10.1 2.182a10 10 0 0 1 3.8 0" /><path d="M13.9 21.818a10 10 0 0 1-3.8 0" /><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" /><path d="M2.182 13.9a10 10 0 0 1 0-3.8" /><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" /><path d="M21.818 10.1a10 10 0 0 1 0 3.8" /><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" /><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" />',
  'x': '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',
  'lightbulb': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" />',
  'chevron-left': '<path d="m15 18-6-6 6-6" />',
  'chevron-right': '<path d="m9 18 6-6-6-6" />',
  'chevron-down': '<path d="m6 9 6 6 6-6" />',
  'minus': '<path d="M5 12h14" />',
  'plus': '<path d="M5 12h14" /><path d="M12 5v14" />',
  'ear': '<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" /><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />',
  'send': '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" /><path d="M20.7 3.3 9.34 14.66" />',
  'book-open': '<path d="M12 5v16" /><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />',
  'eye-off': '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" />',
  'arrow-right': '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  'pause': '<rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" />',
  'volume-2': '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /><path d="M16 9a5 5 0 0 1 0 6" /><path d="M19.364 18.364a9 9 0 0 0 0-12.728" />',
  'circle': '<circle cx="12" cy="12" r="10" />',
  'star': '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />'
};
export const ICON_NAMES = Object.freeze(Object.keys(ICONS));

const SVG_NS = 'http://www.w3.org/2000/svg';

// 인라인 SVG 하나. label이 없으면 장식(aria-hidden), 있으면 그 이름을 가진 그림(role="img").
export function icon(name, { size = 20, label } = {}) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  const attrs = {
    class: 'k-icon', 'data-icon': name, viewBox: '0 0 24 24', width: size, height: size, fill: 'none',
    stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', focusable: 'false'
  };
  for (const [key, value] of Object.entries(attrs)) svg.setAttribute(key, String(value));
  if (label) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label); }
  else svg.setAttribute('aria-hidden', 'true');
  if (ICONS[name]) svg.innerHTML = ICONS[name];
  else console.warn('kit.icon: 표에 없는 아이콘 이름 "' + name + '"');
  return svg;
}

// ------------------------------------------------------------------ 한 번 깜빡

// 초점을 옮긴 자리를 알려 주는 한 번의 깜빡임. 움직임 줄이기 설정이면 아무것도 하지 않는다.
export function pulse(el) {
  if (!el || reduced()) return;
  el.classList.remove('k-pulse');
  void el.offsetWidth;   // 같은 애니메이션을 처음부터 다시(누를 때 한 번뿐인 읽기)
  el.classList.add('k-pulse');
  const done = event => {
    if (event.target !== el) return;
    el.classList.remove('k-pulse');
    el.removeEventListener('animationend', done);
    el.removeEventListener('animationcancel', done);
  };
  el.addEventListener('animationend', done);
  el.addEventListener('animationcancel', done);
}

// ------------------------------------------------------------------ 재생 단추

// data-play="<kind>"를 단 단추. 재생 상태(aria-pressed · .is-playing · --play-ms: '2000ms')는 뼈대(ui.js)가
// root 안의 모든 [data-play]를 찾아 갱신한다. 여기서는 구조와 누름만 맡는다.
export function playButton({ kind, label, icon: name = 'play', variant = 'aux', onPlay, k, iconOnly = false } = {}) {
  return btn({
    class: 'k-play', 'data-play': kind, 'data-variant': variant, 'data-icon-only': iconOnly, k,
    'aria-pressed': 'false', onclick: () => onPlay?.(kind)
  }, icon(name), h('span', { class: 'k-play-label', text: label ?? '' }), h('span', { class: 'k-play-bar', 'aria-hidden': 'true' }));
}

// ------------------------------------------------------------------ 손잡이(fader)

const NUM = /^(-?[\d.]+)\s*(.*)$/;
const THUMB_REACH = 22;   // 손잡이 머리를 잡았다고 보는 거리(px). 이 안에서 잡으면 값이 튀지 않는다.
const ZERO_SNAP = 3;      // 0을 지나는 손잡이가 0 자리에 걸리는 거리(px)
const GRAB_TAIL = 450;    // 글쇠·미세 조절 단추로 움직인 뒤 '잡힌 모양'이 남는 시간(ms)

export function fader(opts) {
  const { id, api, orient = 'h', cell, ends, compact = false, onGrab, track: pads } = opts;
  const p = parameters[id];
  if (!p) throw new Error('kit.fader: 모르는 파라미터 "' + id + '"');
  const label = opts.label ?? C.PARAM_LABELS[id] ?? id;
  const vertical = orient === 'v';
  const withNudge = (opts.nudge ?? true) && !compact;
  const steps = p.curve === 'steps';

  // 학습 범위(LEARN_LIMITS)가 있으면 그 범위가 트랙 전체다.
  const limit = C.LEARN_LIMITS[id];
  const lo = limit ? Math.max(p.min, limit[0]) : p.min;
  const hi = limit ? Math.min(p.max, limit[1]) : p.max;
  const nLo = normalize(id, lo), span = (normalize(id, hi) - nLo) || 1;
  const bipolar = lo < 0 && hi > 0;
  const toX = value => clamp((normalize(id, clamp(value, lo, hi)) - nLo) / span);
  const x0 = bipolar ? toX(0) : 0;
  const toValue = x => {
    if (x <= 0) return lo;
    if (x >= 1) return hi;
    if (bipolar && x === x0) return 0;
    const value = denormalize(id, nLo + x * span);
    return clamp(steps ? Math.round(value) : value, lo, hi);
  };
  const text = value => {
    if (steps) return String(Math.round(value));
    const out = formatValue(id, value).trim();
    return /^-0(\.0+)?(?![\d.])/.test(out) ? out.slice(1) : out;   // '-0.00 st' → '0.00 st'
  };

  // ---- 뼈대(클래스 이름은 장면 CSS가 자리 배치에 쓰므로 바꾸지 않는다)
  const num = h('b'), unit = h('small');
  const value = h('output', { class: 'k-fader-value', 'aria-live': 'off' }, num, unit);
  const name = h('span', { class: 'k-fader-name' },
    h('span', { class: 'k-fader-lock', 'aria-hidden': 'true' }, icon('lock', { size: 16 })), h('span', { text: label }));
  const thumb = h('span', { class: 'k-fader-thumb' });
  const lane = h('span', { class: 'k-fader-lane' },
    h('span', { class: 'k-fader-rail' }, h('span', { class: 'k-fader-fill' })),
    bipolar ? h('span', { class: 'k-fader-zero' }) : null,
    h('span', { class: 'k-fader-carrier' }, thumb));
  const track = h('div', {
    class: 'k-fader-track', role: 'slider', tabindex: '0', k: 'fader-' + id, 'aria-label': label,
    'aria-orientation': vertical ? 'vertical' : 'horizontal',
    'aria-valuemin': String(lo), 'aria-valuemax': String(hi)
  }, lane);
  const minus = withNudge ? btn({ class: 'k-nudge', k: 'minus-' + id, 'aria-label': label + ' 조금 내리기' }, icon('minus')) : null;
  const plus = withNudge ? btn({ class: 'k-nudge', k: 'plus-' + id, 'aria-label': label + ' 조금 올리기' }, icon('plus')) : null;
  const el = h('div', {
    class: 'k-fader', 'data-param': id, 'data-orient': vertical ? 'v' : 'h', 'data-rule': 'available', 'data-cell': cell,
    'data-compact': compact, 'data-nudge': withNudge, 'data-ends': Boolean(ends), 'data-bipolar': bipolar
  },
    h('div', { class: 'k-fader-head' }, name, value),
    h('div', { class: 'k-fader-row' }, minus, track, plus),
    ends ? h('div', { class: 'k-fader-ends' }, h('span', { text: ends[0] }), h('span', { text: ends[1] })) : null);
  if (pads?.padStart != null) el.style.setProperty('--k-pad-a', Number(pads.padStart) + 'px');
  if (pads?.padEnd != null) el.style.setProperty('--k-pad-b', Number(pads.padEnd) + 'px');
  if (bipolar) el.style.setProperty('--x0', x0.toFixed(4));

  // ---- 상태
  const listeners = new AbortController();
  const on = (target, type, fn) => target?.addEventListener(type, fn, { signal: listeners.signal });
  let shown = { value: NaN, rule: '' };
  let x = 0, drag = null, raf = 0, pendingX = null, tail = 0;
  let ownGrab = false, outerGrab = false, dead = false, syncs = 0;

  // api.view()는 가볍지 않다(저장·점수까지 모은다). 끄는 동안 한 프레임에 한 번만 읽게 아낀다.
  const read = view => {
    const v = view ?? api.view();
    const now = Number(v?.values?.[id]);
    return { value: Number.isFinite(now) ? now : p.initial, rule: v?.rules?.[id] ?? 'available' };
  };
  // 마지막에 그린 규칙이 잠김일 때만 다시 확인한다. 그 밖에는 컨트롤러가 스스로 막는다.
  const locked = () => shown.rule === 'locked' && read().rule === 'locked';

  // 값·규칙을 다시 읽어 그린다. 레이아웃을 읽지 않고 CSS 변수(--x, --f0, --fw)만 바꾼다.
  // 이미 가진 view가 있으면 sync(view)로 넘겨 다시 읽지 않게 할 수 있다.
  function sync(view) {
    if (dead) return;
    syncs += 1;
    const now = read(view);
    if (now.value !== shown.value) {
      x = toX(now.value);
      el.style.setProperty('--x', x.toFixed(4));
      el.style.setProperty('--f0', Math.min(x, x0).toFixed(4));
      el.style.setProperty('--fw', Math.abs(x - x0).toFixed(4));
      const readable = text(now.value);
      const parts = NUM.exec(readable);
      num.textContent = parts ? parts[1] : readable;
      unit.textContent = parts ? parts[2] : '';
      track.setAttribute('aria-valuenow', String(+now.value.toFixed(4)));
      track.setAttribute('aria-valuetext', readable);
    }
    if (now.rule !== shown.rule) {
      el.dataset.rule = now.rule;
      for (const part of [track, minus, plus]) {
        if (!part) continue;
        if (now.rule === 'locked') part.setAttribute('aria-disabled', 'true');
        else part.removeAttribute('aria-disabled');
      }
    }
    shown = now;
  }

  function paintGrab() { el.toggleAttribute('data-grab', ownGrab || outerGrab); }
  function grab(next) {
    if (ownGrab === next) return;
    ownGrab = next;
    paintGrab();
    onGrab?.(next, id);
  }
  // 밖에서 잡힌 모양만 켜고 끈다(그래프에서 점을 끌 때 손잡이도 함께 반응). onGrab은 부르지 않는다.
  function setGrab(next) { outerGrab = Boolean(next); paintGrab(); }
  function grabBriefly() {
    grab(true);
    clearTimeout(tail);
    tail = setTimeout(() => { if (!drag?.live) grab(false); }, GRAB_TAIL);
  }

  // 잠긴 손잡이: 값은 그대로 두고 컨트롤러에 그대로 알린다(controller.setControl이 ui.refused와 알림을 낸다).
  function refuse() {
    api.setControl(id, shown.value);
    if (reduced()) return;
    el.classList.remove('is-refused');
    void el.offsetWidth;
    el.classList.add('is-refused');
  }
  on(el, 'animationend', event => { if (event.animationName === 'k-refuse') el.classList.remove('is-refused'); });

  function commit(next) {
    if (dead) return;
    if (locked()) {
      refuse();
      sync();
      if (drag) { drag = null; pendingX = null; grab(false); }   // 끄는 중에 잠기면 놓는다
      return;
    }
    const before = syncs;
    api.setControl(id, clamp(next, lo, hi));
    if (syncs === before) sync();   // 장면이 ui.values → sync()로 이미 그렸으면 다시 읽지 않는다
  }
  // 기존 ui.js의 nudge와 같은 걸음: 정수 걸음 ±1, 반음 0.5, 센트 5, 그 밖은 정규화 0.02.
  function step(dir, times = 1) {
    const now = read().value;
    if (steps) return commit(Math.round(now) + dir * times);
    if (p.unit === 'st') return commit(Math.round((now + dir * 0.5 * times) * 2) / 2);
    if (p.unit === 'ct') return commit(now + dir * 5 * times);
    commit(denormalize(id, clamp(normalize(id, now) + dir * 0.02 * times)));
  }

  // ---- 끌기. 이동은 rAF로 묶어 한 프레임에 한 번만 값을 보낸다.
  function flush() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (pendingX == null) return;
    const next = pendingX;
    pendingX = null;
    commit(toValue(next));
  }
  function queue(next) {
    pendingX = next;
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; flush(); });
  }
  const along = event => vertical ? drag.rect.bottom - event.clientY : event.clientX - drag.rect.left;
  function xAt(event) {
    const next = clamp((along(event) - drag.offset) / drag.length);
    return bipolar && Math.abs(next - x0) * drag.length <= ZERO_SNAP ? x0 : next;
  }
  function begin(event) {
    drag.live = true;
    try { track.setPointerCapture(event.pointerId); } catch { /* 이미 끝난 포인터 */ }
    track.focus({ preventScroll: true });
    clearTimeout(tail);
    grab(true);
    queue(xAt(event));
  }
  function end(event) {
    if (!drag || (event && event.pointerId !== drag.pid)) return;
    const wasLive = drag.live;
    drag = null;
    flush();
    if (wasLive) grab(false);
  }
  on(track, 'pointerdown', event => {
    if (drag || (event.pointerType === 'mouse' && event.button !== 0)) return;
    if (locked()) { refuse(); return; }
    const rect = lane.getBoundingClientRect();   // 잡는 순간 한 번만 읽는다
    const length = vertical ? rect.height : rect.width;
    if (!(length > 0)) return;
    drag = { pid: event.pointerId, rect, length, offset: 0, live: false, sx: event.clientX, sy: event.clientY };
    const gap = along(event) - x * length;
    if (Math.abs(gap) <= THUMB_REACH) drag.offset = gap;   // 머리를 잡으면 그 자리에서 이어 끈다
    // 가로 손잡이를 손가락으로 건드렸을 때는 방향이 정해질 때까지 기다린다(세로 스크롤 중 실수 방지).
    if (event.pointerType === 'touch' && !vertical) return;
    begin(event);
  });
  on(track, 'pointermove', event => {
    if (!drag || event.pointerId !== drag.pid) return;
    if (!drag.live) {
      const dx = Math.abs(event.clientX - drag.sx), dy = Math.abs(event.clientY - drag.sy);
      if (dx >= 6 && dx > dy) begin(event);
      else if (dy >= 10) drag = null;   // 세로로 가는 손가락: 스크롤에 맡긴다
      return;
    }
    queue(xAt(event));
  });
  on(track, 'pointerup', event => {
    if (!drag || event.pointerId !== drag.pid) return;
    if (!drag.live) {   // 톡 한 번: 그 자리로(머리를 톡 친 것이면 그대로)
      pendingX = xAt(event);
      drag = null;
      track.focus({ preventScroll: true });
      flush();
      grabBriefly();
      return;
    }
    pendingX = xAt(event);
    end(event);
  });
  on(track, 'pointercancel', end);
  // 손가락은 처음 닿은 안쪽 요소에 저절로 붙잡혀 있다가 트랙으로 옮겨 온다. 그때 안쪽 요소가 내는
  // lostpointercapture(위로 올라온다)는 끌기의 끝이 아니므로 트랙 자신의 것만 듣는다.
  on(track, 'lostpointercapture', event => { if (event.target === track) end(event); });

  // ---- 글쇠: ←/→(세로형은 ↑/↓도) 한 걸음, Shift·PageUp/Down 다섯 걸음, Home/End 끝으로.
  on(track, 'keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key;
    const dir = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1
      : vertical && key === 'ArrowUp' ? 1 : vertical && key === 'ArrowDown' ? -1 : 0;
    const page = key === 'PageUp' ? 1 : key === 'PageDown' ? -1 : 0;
    if (!dir && !page && key !== 'Home' && key !== 'End') return;
    event.preventDefault();
    if (locked()) { if (!event.repeat) refuse(); return; }
    grabBriefly();
    if (key === 'Home') commit(lo);
    else if (key === 'End') commit(hi);
    else step(dir || page, page || event.shiftKey ? 5 : 1);
  });
  on(track, 'blur', () => { if (!drag?.live) { clearTimeout(tail); grab(false); } });
  on(minus, 'click', () => { if (!locked()) grabBriefly(); step(-1); });
  on(plus, 'click', () => { if (!locked()) grabBriefly(); step(1); });

  sync();
  return {
    el, id, sync, setGrab,
    pulse: () => pulse(el),
    focus: ({ scroll = true } = {}) => {
      if (scroll) el.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' });
      track.focus({ preventScroll: true });
    },
    destroy() {
      if (dead) return;
      listeners.abort();
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(tail);
      raf = 0; pendingX = null; drag = null;
      grab(false);
      dead = true;
    }
  };
}

// ------------------------------------------------------------------ 하나 고르기 / 여러 개 고르기

const same = (a, b) => a != null && b != null && String(a) === String(b);

// 하나만 고르는 묶음(role="group" + aria-pressed 단추들). 단추의 data-k는 k + '-' + value.
// 누르면 곧바로 켜진 모양이 되고 onPick(value)를 부른다. 컨트롤러 상태와 맞추려면 render에서 set(value).
export function segmented({ label, options, value = null, onPick, k, wrap = false }) {
  const buttons = options.map(o => btn({
    class: 'k-seg-opt', k: o.k ?? (k != null ? k + '-' + o.value : null), 'aria-pressed': 'false', disabled: o.disabled === true,
    onclick: () => { set(o.value); onPick?.(o.value); }
  }, o.icon ? icon(o.icon, { size: 18 }) : null, h('span', { text: o.label })));
  const el = h('div', { class: 'k-seg', role: 'group', 'aria-label': label, 'data-wrap': wrap }, buttons);
  function set(next) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(same(options[i].value, next))));
  }
  set(value);
  return { el, set };
}

// 여러 개 토글(낱말 고르기). data-k는 옵션이 준 k 그대로(없고 묶음 k가 있으면 k + '-' + value).
// 누르면 곧바로 바뀌고 onToggle(value, on, values)를 부른다. multi=false면 하나만 켜진다.
export function chips({ label, options, values = [], multi = true, onToggle, k }) {
  const chosen = new Set();
  const buttons = options.map(o => btn({
    class: 'k-chip', k: o.k ?? (k != null ? k + '-' + o.value : null), 'aria-pressed': 'false', disabled: o.disabled === true,
    onclick: () => {
      const key = String(o.value), next = !chosen.has(key);
      if (!multi) chosen.clear();
      if (next) chosen.add(key); else chosen.delete(key);
      paint();
      onToggle?.(o.value, next, options.filter(item => chosen.has(String(item.value))).map(item => item.value));
    }
  }, h('span', { class: 'k-chip-mark', 'aria-hidden': 'true' }, icon('check', { size: 16 })), h('span', { class: 'k-chip-label', text: o.label })));
  const el = h('div', { class: 'k-chips', role: 'group', 'aria-label': label }, buttons);
  function paint() {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(chosen.has(String(options[i].value)))));
  }
  function set(next) {
    chosen.clear();
    const list = next == null ? [] : typeof next === 'string' || typeof next[Symbol.iterator] !== 'function' ? [next] : [...next];
    for (const item of list) if (item != null) chosen.add(String(item));
    paint();
  }
  set(values);
  return { el, set };
}

// ------------------------------------------------------------------ 측정값

// 이름표 + 숫자·단위. 숫자는 측정값 글꼴(22px), 단위는 11px. cell을 주면 그 칸의 색.
export function readout({ label, cell } = {}) {
  const num = h('b'), unit = h('small');
  const el = h('div', { class: 'k-readout', 'data-cell': cell },
    label ? h('span', { class: 'k-readout-label', text: label }) : null,
    h('output', { class: 'k-readout-value', 'aria-live': 'off' }, num, unit));
  function set(valueText, unitText = '') {
    const a = String(valueText ?? ''), b = String(unitText ?? '');
    if (num.textContent !== a) num.textContent = a;
    if (unit.textContent !== b) unit.textContent = b;
  }
  return { el, set };
}
