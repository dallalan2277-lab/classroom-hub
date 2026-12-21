// 소리 실험실 실시간 그래프: 오실로스코프 · 정직한 시간축 엔벨로프 막대 · 음높이 움직임 선.
// 모두 소리의 실제 모양을 보여 주는 기능 그래프다(장식 그림 없음). 새 그래프(높은 성분·재료 모양·크기 등불)는 viz-lab.js.
//
// 공통
// - 색은 캔버스의 CSS 변수에서 읽는다: --viz-bg --viz-grid --viz-text --viz-muted --viz-scope --viz-env --viz-pitch
//   --viz-filter --viz-target, 화면 테두리 --screen-line(값은 hex). 없으면 styles.css의 --ink·--muted·--rail과
//   패널 진한 색으로 떨어진다. 밝기 판정은 --viz-bg(없으면 --canvas·--card)의 실제 밝기로 한다.
// - 캔버스 바탕은 칠하지 않는다(투명). 부모 화면(--screen)이 바탕이다.
// - 캔버스 크기는 CSS가 정한다(width·height). ResizeObserver로 크기를 저장하고, 그리는 중에는 레이아웃을 읽지 않는다.
//   배율은 min(devicePixelRatio, 2). 테마(prefers-color-scheme·data-theme) 변화에 맞춰 다시 그린다.
// - 캔버스에 role="img"와 바뀌는 aria-label을 단다. 끄는 점은 캔버스 부모에 넣는 role="slider" 요소(.viz-handle)다.
// - 소리가 없으면 연속 그리기를 멈춘다(start()/stop()). 프레임이 계속 24ms를 넘으면 30fps로 낮춘다.
//   reduced(또는 prefers-reduced-motion: reduce)면 연속 그리기 없이 상태가 바뀔 때만 한 번 그린다.
// - 그림자·글로우·그라데이션 없음. 면 채움은 단색 + 알파. 목표·기준 = 점선 --viz-target, 내 소리 = 실선.
// - 시간 인자(startsAt 등)는 모두 performance.now() 기준 밀리초다.

import { denormalize, normalize, formatValue } from '../audio/parameters.js';
import { Envelope } from '../audio/synth-dsp.js';

const SCOPE_SAMPLES = 768;
const SCOPE_FFT = 2048;
const SILENT_PEAK = 0.001;
const ENV_SECONDS = 5;
const PITCH_WINDOW = 4000; // ms
const TAU = Math.PI * 2;
const MAX_DPR = 2;
const SLOW_FRAME = 24;     // ms: 이보다 긴 프레임이 이어지면 30fps로
const HALF_RATE = 30;      // ms: 30fps일 때 그리기 간격(약간의 여유)
const DEFAULT_HINT = '건반을 누르거나 ▶ 한 번 듣기를 누르면 파형이 보여요';
// curriculum.js PARAM_LABELS와 같은 겹 이름(끄는 점의 접근성 이름).
const HANDLE_NAMES = {
  amplitude_envelope_attack: '어택(시작 시간)',
  amplitude_envelope_release: '릴리스(여운)',
  filter_frequency: '필터 주파수(깎는 위치)'
};

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
const raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : fn => setTimeout(() => fn(now()), 16);
const caf = typeof cancelAnimationFrame === 'function' ? cancelAnimationFrame : clearTimeout;
const media = query => (typeof matchMedia === 'function' ? matchMedia(query) : null);
const clamp01 = v => Math.min(1, Math.max(0, v));

// ------------------------------------------------------------------ 색

function parseColor(text) {
  const s = String(text || '').trim();
  let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s);
  if (m) {
    const h = m[1].length === 3 ? m[1].replace(/./g, c => c + c) : m[1];
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
  }
  m = /^rgba?\(([^)]+)\)$/i.exec(s);
  if (m) return m[1].split(/[ ,/]+/).slice(0, 3).map(Number);
  return null;
}
const luminance = rgb => {
  const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
};
function withAlpha(color, alpha) {
  const rgb = parseColor(color);
  return rgb ? `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})` : color;
}

function styleOf(canvas) {
  if (typeof getComputedStyle !== 'function' || !canvas || canvas.isConnected === false) return null;
  try { return getComputedStyle(canvas); } catch { return null; }
}
function readVar(canvas, name) {
  return styleOf(canvas)?.getPropertyValue(name)?.trim() || '';
}

function readPalette(canvas) {
  const style = styleOf(canvas);
  const css = name => style?.getPropertyValue(name)?.trim() || '';
  const bg = css('--viz-bg');
  const backdrop = parseColor(bg) || parseColor(css('--canvas')) || parseColor(css('--card'));
  const dark = backdrop ? luminance(backdrop) < 0.2 : !!media('(prefers-color-scheme: dark)')?.matches;
  // 패널 진한 색(styles.css .source/.level/.mod 의 --strong)과 같은 값: 흰 바탕에서 선 대비 3:1 이상.
  const strong = dark
    ? { scope: '#9edcff', env: '#74f4ca', pitch: '#ff9aa2', filter: '#ffda85' }
    : { scope: '#005784', env: '#006448', pitch: '#9c2834', filter: '#785100' };
  const text = css('--viz-text') || css('--ink') || (dark ? '#f3f2ff' : '#00004c');
  const muted = css('--viz-muted') || css('--muted') || (dark ? '#bfbed1' : '#53536e');
  const grid = css('--viz-grid') || css('--rail') || (dark ? '#646577' : '#d6d7e0');
  const env = css('--viz-env') || strong.env;
  const font = style?.fontFamily || 'system-ui, sans-serif';
  return {
    dark,
    text, muted, grid,
    line: css('--screen-line') || grid,
    bg: bg || (dark ? '#0c0f1f' : '#ffffff'),
    scope: css('--viz-scope') || strong.scope,
    env,
    envFill: withAlpha(env, dark ? 0.28 : 0.18),
    pitch: css('--viz-pitch') || strong.pitch,
    filter: css('--viz-filter') || strong.filter,
    target: css('--viz-target') || muted,
    font,
    readout: css('--font-readout') || font,
    live: !!style
  };
}

// ------------------------------------------------------------------ 캔버스 바탕

function surface(canvas, redraw, label, { onTheme = null } = {}) {
  const ctx = canvas?.getContext?.('2d') ?? null;
  const state = { ctx, width: 0, height: 0, dpr: 1, left: 0, top: 0, palette: readPalette(canvas), label: '' };
  const boxWatchers = new Set();
  let destroyed = false;
  if (canvas?.setAttribute) {
    canvas.setAttribute('role', 'img');
    setLabel(label);
  }
  function setLabel(text) {
    if (!canvas?.setAttribute || text === state.label) return;
    state.label = text;
    canvas.setAttribute('aria-label', text);
  }
  // 크기·위치 읽기는 여기(만들 때 한 번, 이후 ResizeObserver 안)에서만 한다.
  function readBox() {
    state.width = canvas?.clientWidth || Number(canvas?.getAttribute?.('width')) || canvas?.width || 0;
    state.height = canvas?.clientHeight || Number(canvas?.getAttribute?.('height')) || canvas?.height || 0;
    state.left = canvas?.offsetLeft || 0;
    state.top = canvas?.offsetTop || 0;
  }
  readBox();
  function begin() {
    const { width, height } = state;
    if (!ctx || !(width > 0) || !(height > 0)) return null;
    const dpr = Math.min(MAX_DPR, (typeof devicePixelRatio === 'number' && devicePixelRatio > 0) ? devicePixelRatio : 1);
    const pw = Math.max(1, Math.round(width * dpr)), ph = Math.max(1, Math.round(height * dpr));
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    state.dpr = dpr;
    ctx.setTransform?.(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    return ctx;
  }
  function loadFonts() {
    const fonts = typeof document !== 'undefined' ? document.fonts : null;
    if (!fonts?.load || !state.palette.live) return;
    try {
      fonts.load(`11px ${state.palette.readout}`).then(() => { if (!destroyed) redraw(); }, () => {});
    } catch { /* 글꼴 목록을 못 읽는 환경 */ }
  }
  const refreshTheme = () => {
    if (destroyed) return;
    state.palette = readPalette(canvas);
    onTheme?.();
    redraw();
  };
  const scheme = media('(prefers-color-scheme: dark)');
  scheme?.addEventListener?.('change', refreshTheme);
  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
    if (destroyed) return;
    for (const entry of entries) {
      if (entry.target !== canvas) continue;
      state.width = entry.contentRect.width;
      state.height = entry.contentRect.height;
    }
    state.left = canvas.offsetLeft || 0;
    state.top = canvas.offsetTop || 0;
    if (!state.palette.live && canvas.isConnected) { state.palette = readPalette(canvas); onTheme?.(); loadFonts(); }
    for (const fn of boxWatchers) fn();
    redraw();
  }) : null;
  if (resize && typeof Element === 'function' && canvas instanceof Element) {
    resize.observe(canvas);
    if (canvas.parentElement) resize.observe(canvas.parentElement);
  }
  const themeWatch = typeof MutationObserver === 'function' && typeof document !== 'undefined'
    ? new MutationObserver(refreshTheme) : null;
  themeWatch?.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class', 'style'] });
  if (themeWatch && document.body) themeWatch.observe(document.body, { attributes: true, attributeFilter: ['data-mode', 'data-theme'] });
  loadFonts();
  return {
    state, begin, setLabel, refreshTheme,
    watchBox(fn) { boxWatchers.add(fn); return () => boxWatchers.delete(fn); },
    get destroyed() { return destroyed; },
    destroy() {
      destroyed = true;
      boxWatchers.clear();
      scheme?.removeEventListener?.('change', refreshTheme);
      resize?.disconnect();
      themeWatch?.disconnect();
    }
  };
}

function reducedMotion(reduced) {
  return !!reduced || !!media('(prefers-reduced-motion: reduce)')?.matches;
}

// 소리가 날 때만 도는 그리기 루프. tick(t)이 false를 돌려주면 멈춘다.
// 프레임 간격이 연속 6번 24ms를 넘으면 30fps로 낮추고, 3초(다시 느려지면 그 두 배) 동안 빠르면 되돌린다.
function createTicker(tick) {
  let frame = 0, running = false, last = 0, lastPaint = 0, slow = 0, fast = 0, half = false, recover = 180;
  function run(t) {
    frame = 0;
    if (!running) return;
    const dt = last ? t - last : 0;
    last = t;
    if (dt > SLOW_FRAME) {
      fast = 0;
      if (++slow >= 6 && !half) { half = true; slow = 0; }
    } else if (dt > 0) {
      slow = 0;
      if (half && ++fast >= recover) { half = false; fast = 0; recover = Math.min(recover * 2, 3600); }
    }
    if (half && t - lastPaint < HALF_RATE) { frame = raf(run); return; }
    lastPaint = t;
    const keep = tick(t) !== false;
    if (keep && running && !frame) frame = raf(run);
    else if (!keep) running = false;
  }
  return {
    start() {
      running = true;
      if (frame) return;
      last = 0;
      frame = raf(run);
    },
    stop() {
      running = false;
      if (frame) { caf(frame); frame = 0; }
    },
    get running() { return running; },
    get halved() { return half; }
  };
}

function text(ctx, palette, value, x, y, { size = 12, color, align = 'left', baseline = 'alphabetic', weight = '', mono = false } = {}) {
  ctx.font = `${weight ? weight + ' ' : ''}${size}px ${mono ? palette.readout : palette.font}`;
  ctx.fillStyle = color || palette.muted;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillText(value, mono ? Math.round(x) : x, mono ? Math.round(y) : y);
}
const textWidth = (ctx, palette, value, { size = 12, weight = '', mono = false } = {}) => {
  ctx.font = `${weight ? weight + ' ' : ''}${size}px ${mono ? palette.readout : palette.font}`;
  return ctx.measureText(value).width;
};

// 값 꼬리표: 잡고 있는 손잡이 값을 그 요소 옆에 작게(측정값 글꼴 11px, 테두리는 그 칸의 색).
function tag(ctx, s, value, x, y, { align = 'center', color } = {}) {
  const { palette: p, width: W, height: H } = s.state;
  const w = Math.ceil(textWidth(ctx, p, value, { size: 11, mono: true })) + 10, h = 18;
  let left = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  left = Math.round(Math.max(1, Math.min(W - w - 1, left)));
  const top = Math.round(Math.max(1, Math.min(H - h - 1, y - h / 2)));
  ctx.fillStyle = p.bg;
  ctx.fillRect(left, top, w, h);
  ctx.strokeStyle = color || p.text; ctx.lineWidth = 1;
  ctx.strokeRect(left + 0.5, top + 0.5, w - 1, h - 1);
  text(ctx, p, value, left + w / 2, top + h / 2 + 1, { size: 11, color: p.text, align: 'center', baseline: 'middle', mono: true });
}

// 치수선: 양 끝에 직각 눈금이 있는 가는 선.
function dimension(ctx, x0, y0, x1, y1, color, width = 1.5) {
  const vertical = Math.abs(x1 - x0) < Math.abs(y1 - y0);
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
  if (vertical) { ctx.moveTo(x0 - 5, y0); ctx.lineTo(x0 + 5, y0); ctx.moveTo(x1 - 5, y1); ctx.lineTo(x1 + 5, y1); }
  else { ctx.moveTo(x0, y0 - 5); ctx.lineTo(x0, y0 + 5); ctx.moveTo(x1, y1 - 5); ctx.lineTo(x1, y1 + 5); }
  ctx.stroke();
}

// 가림: 빗금 면 + 가운데 글자. 이 상태에서는 소리 데이터를 읽지도 그리지도 않는다.
function drawMask(ctx, s, label) {
  const { width: w, height: h, palette: p } = s.state;
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
  ctx.strokeStyle = p.line; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = -h; x < w; x += 10) { ctx.moveTo(x, h); ctx.lineTo(x + h, 0); }
  ctx.stroke();
  ctx.restore();
  const tw = textWidth(ctx, p, label, { size: 15, weight: '600' });
  const bw = Math.ceil(tw) + 28, bh = 34;
  const bx = Math.round(w / 2 - bw / 2), by = Math.round(h / 2 - bh / 2);
  ctx.fillStyle = p.bg; ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = p.line; ctx.lineWidth = 1; ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
  text(ctx, p, label, w / 2, h / 2 + 1, { size: 15, weight: '600', color: p.text, align: 'center', baseline: 'middle' });
}

// 끄는 점: 그래프 위의 점을 키보드·포인터로 움직이는 role="slider" 요소. 캔버스 부모에 들어간다.
// 값 공간: min~max(실제 단위). 키보드 걸음은 정규화 위치(toPos/fromPos) 0.02, Shift·PageUp/Down 0.1.
function createDragPoint(s, canvas, { label, min, max, value, toPos, fromPos, toX, fromX, format, emit, changed }) {
  const doc = canvas?.ownerDocument;
  if (!doc?.createElement) return null;
  const el = doc.createElement('div');
  el.className = 'viz-handle';
  el.setAttribute('role', 'slider');
  el.tabIndex = 0;
  el.setAttribute('aria-label', label);
  el.setAttribute('aria-orientation', 'horizontal');
  el.setAttribute('aria-valuemin', String(Math.round(min)));
  el.setAttribute('aria-valuemax', String(Math.round(max)));
  Object.assign(el.style, {
    position: 'absolute', left: '0px', top: '0px', width: '44px', height: '44px', margin: '-22px 0 0 -22px',
    touchAction: 'none', cursor: 'grab', borderRadius: 'var(--radius-1, 3px)', outline: 'none',
    background: 'transparent', zIndex: '1', display: 'none', webkitTapHighlightColor: 'transparent'
  });
  let mounted = false, active = null, live = null, offset = 0, rect = null, focusRing = false, shownAt = '', aria = '';
  const clampValue = v => Math.min(max, Math.max(min, v));
  function mount() {
    if (mounted || s.destroyed) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    try { if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative'; } catch { /* 무시 */ }
    // 같은 캔버스의 앞선 점들 뒤에(만든 순서 = Tab 순서 = 왼쪽에서 오른쪽).
    let ref = canvas;
    while (ref.nextElementSibling?.vizCanvas === canvas) ref = ref.nextElementSibling;
    el.vizCanvas = canvas;
    if (ref.parentElement === parent && ref.after) ref.after(el); else parent.append(el);
    mounted = true;
  }
  mount();
  const unwatch = s.watchBox(mount);
  const current = () => live ?? value();
  function syncAria() {
    const v = current();
    if (!Number.isFinite(v)) return;
    const key = Math.round(v * 100) / 100;
    if (key === aria) return;
    aria = key;
    el.setAttribute('aria-valuenow', String(Math.round(v)));
    el.setAttribute('aria-valuetext', format(v));
  }
  function set(v, phase) {
    live = clampValue(v);
    syncAria();
    emit?.(live, phase);
    changed?.();
  }
  function finish() {
    if (!active) return;
    active = null;
    el.style.cursor = 'grab';
    const v = live;
    live = null;
    if (Number.isFinite(v)) emit?.(v, 'end');
    syncAria();
    changed?.();
  }
  const onDown = e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    try { el.setPointerCapture?.(e.pointerId); } catch { /* 무시 */ }
    rect = canvas.getBoundingClientRect();
    offset = (e.clientX - rect.left) - toX(current());
    active = 'pointer';
    el.style.cursor = 'grabbing';
    el.focus?.({ preventScroll: true });
    set(current(), 'start');
  };
  const onMove = e => {
    if (active !== 'pointer' || !rect) return;
    set(fromX(e.clientX - rect.left - offset), 'move');
  };
  const onKey = e => {
    const p = toPos(current());
    const step = e.shiftKey ? 0.1 : 0.02;
    let next;
    switch (e.key) {
      case 'ArrowRight': case 'ArrowUp': next = fromPos(Math.min(1, p + step)); break;
      case 'ArrowLeft': case 'ArrowDown': next = fromPos(Math.max(0, p - step)); break;
      case 'PageUp': next = fromPos(Math.min(1, p + 0.1)); break;
      case 'PageDown': next = fromPos(Math.max(0, p - 0.1)); break;
      case 'Home': next = min; break;
      case 'End': next = max; break;
      default: return;
    }
    e.preventDefault();
    if (active !== 'key') { active = 'key'; set(current(), 'start'); }
    set(next, 'move');
  };
  const onKeyUp = () => { if (active === 'key') finish(); };
  const onFocus = () => {
    let visible = true;
    try { visible = el.matches(':focus-visible'); } catch { /* 옛 브라우저 */ }
    focusRing = visible && active !== 'pointer';
    el.style.outline = focusRing ? '2px solid var(--screen-ink, #eef0ff)' : 'none';
    el.style.outlineOffset = '-6px';
    changed?.();
  };
  const onBlur = () => { focusRing = false; el.style.outline = 'none'; if (active === 'key') finish(); changed?.(); };
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerup', finish);
  el.addEventListener('pointercancel', finish);
  el.addEventListener('lostpointercapture', finish);
  el.addEventListener('keydown', onKey);
  el.addEventListener('keyup', onKeyUp);
  el.addEventListener('focus', onFocus);
  el.addEventListener('blur', onBlur);
  return {
    el,
    get value() { return live; },
    get engaged() { return active != null || focusRing; },
    // 그리기 중에 불러도 되도록 쓰기만 한다(캔버스 위치는 ResizeObserver가 저장한 값).
    place(x, y) {
      if (!mounted) return;
      const at = `translate(${Math.round(s.state.left + x)}px, ${Math.round(s.state.top + y)}px)`;
      if (at !== shownAt) { shownAt = at; el.style.transform = at; }
      if (el.style.display === 'none') el.style.display = 'block';
      syncAria();
    },
    hide() {
      if (el.style.display !== 'none') el.style.display = 'none';
      if (active) finish();
    },
    destroy() {
      unwatch();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', finish);
      el.removeEventListener('pointercancel', finish);
      el.removeEventListener('lostpointercapture', finish);
      el.removeEventListener('keydown', onKey);
      el.removeEventListener('keyup', onKeyUp);
      el.removeEventListener('focus', onFocus);
      el.removeEventListener('blur', onBlur);
      el.remove();
    }
  };
}

// 끄는 점의 모양: 직각 점. 잡으면 커진다.
function pointMark(ctx, p, x, y, color, big) {
  const r = big ? 6.5 : 4.5;
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x - r), Math.round(y - r), Math.round(r * 2), Math.round(r * 2));
  ctx.strokeStyle = p.bg; ctx.lineWidth = 1.5;
  ctx.strokeRect(Math.round(x - r) - 0.75, Math.round(y - r) - 0.75, Math.round(r * 2) + 1.5, Math.round(r * 2) + 1.5);
}

// viz-lab.js가 같이 쓰는 바탕 도구(장면 코드에서는 쓰지 않는다).
export const vizCore = Object.freeze({
  surface, readPalette, readVar, withAlpha, reducedMotion, createTicker, createDragPoint,
  text, textWidth, tag, dimension, drawMask, pointMark, HANDLE_NAMES
});

// ------------------------------------------------------------------ 1. 오실로스코프

// 트리거(Phase 3 4.1): 검색 구간 [1, limit)에서 −0.1×피크 아래로 내려갔다가 0을 올라 지나는 점을 모으고,
// 그 가운데 직전 골이 가장 깊은 골의 90 % 이상인 첫 점을 고른다. 못 찾으면 −1.
function findTrigger(buf, limit = (buf?.length ?? 0) - SCOPE_SAMPLES) {
  const n = buf?.length ?? 0;
  const end = Math.min(n, Math.max(0, Math.floor(limit)));
  if (end < 2) return -1;
  let peak = 0;
  for (let i = 0; i < n; i++) { const a = Math.abs(buf[i]); if (a > peak) peak = a; }
  if (!(peak > 0)) return -1;
  const threshold = -0.1 * peak;
  const hits = [];
  let armed = false, trough = 0, deepest = 0;
  for (let i = 1; i < end; i++) {
    const v = buf[i];
    if (v < threshold) { armed = true; if (v < trough) trough = v; }
    if (armed && buf[i - 1] < 0 && v >= 0) {
      hits.push(i, trough);
      if (trough < deepest) deepest = trough;
      armed = false; trough = 0;
    }
  }
  for (let k = 0; k < hits.length; k += 2) if (hits[k + 1] <= 0.9 * deepest) return hits[k];
  return -1;
}

// 주기(표본 수): 트리거 다음의 같은 조건 상승 영점으로 대략 잡고, 그 ±15 % 안에서 자기상관이 가장 큰 지연을
// 포물선 보간으로 다듬는다. 되풀이되는 모양이 아니면(상관 < 0.75) 0.
function measurePeriod(buf, at, peak) {
  const n = buf.length;
  const threshold = -0.1 * peak;
  const hits = [];
  let armed = false, trough = 0, deepest = 0;
  for (let i = at + 1; i < n; i++) {
    const v = buf[i];
    if (v < threshold) { armed = true; if (v < trough) trough = v; }
    if (armed && buf[i - 1] < 0 && v >= 0) {
      hits.push(i, trough);
      if (trough < deepest) deepest = trough;
      armed = false; trough = 0;
    }
  }
  let guess = 0;
  for (let k = 0; k < hits.length; k += 2) if (hits[k + 1] <= 0.9 * deepest && hits[k] - at > 4) { guess = hits[k] - at; break; }
  if (!guess) return 0;
  const lo = Math.max(4, Math.floor(guess * 0.85)), hi = Math.ceil(guess * 1.15);
  const win = Math.min(512, n - at - hi - 1);
  if (win < 48) return 0;
  const scores = new Float32Array(hi - lo + 1);
  let best = -2, bestAt = 0;
  for (let lag = lo; lag <= hi; lag++) {
    let ab = 0, aa = 0, bb = 0;
    for (let i = 0; i < win; i++) { const a = buf[at + i], b = buf[at + lag + i]; ab += a * b; aa += a * a; bb += b * b; }
    const r = aa > 0 && bb > 0 ? ab / Math.sqrt(aa * bb) : 0;
    scores[lag - lo] = r;
    if (r > best) { best = r; bestAt = lag - lo; }
  }
  if (best < 0.75) return 0;
  if (bestAt > 0 && bestAt < scores.length - 1) {
    const a = scores[bestAt - 1], b = scores[bestAt], c = scores[bestAt + 1], d = a - 2 * b + c;
    if (d < 0) return lo + bestAt + 0.5 * (a - c) / d;
  }
  return lo + bestAt;
}

function correlation(a, b, n) {
  let ab = 0, aa = 0, bb = 0;
  for (let i = 0; i < n; i++) { ab += a[i] * b[i]; aa += a[i] * a[i]; bb += b[i] * b[i]; }
  return aa > 0 && bb > 0 ? ab / Math.sqrt(aa * bb) : 0;
}

export function createScope(canvas, { analyser = null, reduced = false, color = '--viz-scope', hint = DEFAULT_HINT, autoGain = true, captions = true } = {}) {
  let isReduced = reducedMotion(reduced);
  let source = analyser;
  let buffer = null;
  const view = new Float32Array(SCOPE_SAMPLES), last = new Float32Array(SCOPE_SAMPLES);
  let hasLast = false, gain = 1, likeness = 1, timer = 0, running = false, forcedSilent = false;
  let masked = null, measure = null, measureTag = null, hintText = hint, gainOn = autoGain;
  let colorVar = color, lineColor = '';
  let drawn = null, paintedSilent = false; // drawn: 마지막으로 그린 것 { silent } 또는 { samples, gain, noisy, period }
  let reading = { periodMs: null, hz: null, peak: 0 };
  let previousFft = source?.fftSize;
  const resolveColor = () => { lineColor = colorVar && colorVar !== '--viz-scope' ? readVar(canvas, colorVar) : ''; };
  const s = surface(canvas, () => paint(), '파형: 소리를 내면 파형이 보여요', { onTheme: resolveColor });
  resolveColor();
  const ticker = createTicker(() => {
    if (!running) return false;
    capture();
    // 소리가 없는 동안에는 같은 평평한 선을 다시 그리지 않는다.
    if (!(drawn?.silent && paintedSilent)) paint();
    return true;
  });

  function ensureBuffer() {
    if (!source) return null;
    if (source.fftSize !== SCOPE_FFT) { try { source.fftSize = SCOPE_FFT; } catch { /* 고정 크기 분석기 */ } }
    const size = source.fftSize || SCOPE_FFT;
    if (!buffer || buffer.length !== size) buffer = new Float32Array(size);
    return buffer;
  }

  function quiet() {
    drawn = { silent: true }; hasLast = false; gain = 1; likeness = 1;
    reading = { periodMs: null, hz: null, peak: 0 };
  }

  function capture() {
    if (masked != null) { quiet(); return; } // 가린 동안에는 분석기를 읽지 않는다.
    const buf = forcedSilent ? null : ensureBuffer();
    if (!buf) { quiet(); return; }
    source.getFloatTimeDomainData(buf);
    let peak = 0;
    for (let i = 0; i < buf.length; i++) { const a = Math.abs(buf[i]); if (a > peak) peak = a; }
    if (peak < SILENT_PEAK) { quiet(); return; }
    const count = Math.min(SCOPE_SAMPLES, buf.length);
    let at = findTrigger(buf, buf.length - count);
    if (at < 0) at = 0;
    for (let i = 0; i < count; i++) view[i] = buf[at + i];
    // 비슷함(이어지는 두 화면의 상관)이 낮게 이어지면 잡음처럼 모양이 계속 바뀌는 소리다.
    if (hasLast) likeness = likeness * 0.8 + correlation(view, last, count) * 0.2;
    last.set(view.subarray(0, count)); hasLast = true;
    // 자동 세로 축척: 커질 때는 바로, 작아질 때는 천천히 따라감(최대 ×8). 높이를 재는 동안은 ×1 고정(정직한 크기).
    if (!gainOn || measure === 'height') gain = 1;
    else {
      const wanted = Math.min(8, Math.max(1, 0.85 / peak));
      gain = wanted < gain ? wanted : gain + (wanted - gain) * (isReduced ? 1 : 0.08);
    }
    let period = 0;
    const rate = source.context?.sampleRate || 48000;
    if (measure === 'period') period = measurePeriod(buf, at, peak);
    let shown = 0;
    for (let i = 0; i < count; i++) { const a = Math.abs(view[i]); if (a > shown) shown = a; }
    reading = { periodMs: period ? period / rate * 1000 : null, hz: period ? rate / period : null, peak: shown };
    drawn = { samples: view.subarray(0, count), gain, noisy: likeness < 0.5, period };
  }

  function grid(ctx, w, h, amp, p) {
    const mid = Math.round(h / 2) + 0.5;
    ctx.lineWidth = 1; ctx.strokeStyle = p.grid; ctx.setLineDash([]);
    ctx.beginPath();
    for (let i = 1; i < 8; i++) { const x = Math.round(w * i / 8) + 0.5; ctx.moveTo(x, mid - amp); ctx.lineTo(x, mid + amp); }
    ctx.moveTo(0, mid); ctx.lineTo(w, mid);
    ctx.stroke();
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(0, Math.round(mid - amp) + 0.5); ctx.lineTo(w, Math.round(mid - amp) + 0.5);
    ctx.moveTo(0, Math.round(mid + amp) - 0.5); ctx.lineTo(w, Math.round(mid + amp) - 0.5);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function paint() {
    const ctx = s.begin();
    if (!ctx) return;
    const { width: w, height: h, palette: p } = s.state;
    const mid = h / 2, amp = Math.max(4, h / 2 - 10);
    if (masked != null) {
      drawMask(ctx, s, masked);
      s.setLabel(`파형: ${masked}라서 모양을 가렸어요`);
      paintedSilent = true; // 가림 그림은 바뀌지 않으니 루프가 다시 그리지 않는다.
      return;
    }
    grid(ctx, w, h, amp, p);
    const color = lineColor || p.scope;
    if (!drawn || drawn.silent) {
      ctx.strokeStyle = color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(w, mid); ctx.stroke();
      if (hintText) text(ctx, p, hintText, w / 2, mid - 16, { align: 'center', size: 13 });
      s.setLabel('파형: 지금은 소리가 없어서 평평한 선이에요');
      paintedSilent = true;
      return;
    }
    paintedSilent = false;
    const { samples, gain: g, noisy, period } = drawn;
    const n = samples.length;
    const X = i => (i / (n - 1)) * w;
    const Y = v => mid - Math.max(-1.05, Math.min(1.05, v * g)) * amp;
    const trace = (from, to, width) => {
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.beginPath();
      for (let i = from; i <= to; i++) { const x = X(i), y = Y(samples[i]); if (i === from) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke();
    };
    trace(0, n - 1, measure === 'height' ? 4 : 2);
    let hi = -Infinity, lo = Infinity;
    for (let i = 0; i < n; i++) { const v = samples[i]; if (v > hi) hi = v; if (v < lo) lo = v; }
    const yHi = Y(hi), yLo = Y(lo);
    if (measure === 'period' && period > 4 && period < n - 1) {
      // 물결 한 개: 두 번째 물결이 다 보이면 그것을, 아니면 첫 물결을 잰다(가장자리에 붙지 않게).
      const from = 2 * period < n - 1 ? period : 0, to = from + period;
      trace(Math.floor(from), Math.min(n - 1, Math.ceil(to)), 4);
      const x0 = X(from), x1 = X(to);
      const yd = Math.min(h - 12, Math.max(yLo, yHi) + 14);
      ctx.setLineDash([2, 3]); ctx.strokeStyle = withAlpha(p.text, 0.55); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, mid); ctx.lineTo(x0, yd); ctx.moveTo(x1, mid); ctx.lineTo(x1, yd); ctx.stroke();
      ctx.setLineDash([]);
      dimension(ctx, x0, yd, x1, yd, p.text);
      const ms = reading.periodMs;
      tag(ctx, s, measureTag ?? (ms == null ? '' : `${ms < 10 ? ms.toFixed(1) : Math.round(ms)} ms`), (x0 + x1) / 2, yd, { color });
    } else if (measure === 'height') {
      ctx.setLineDash([2, 3]); ctx.strokeStyle = withAlpha(p.text, 0.55); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, yHi); ctx.lineTo(w, yHi); ctx.moveTo(0, yLo); ctx.lineTo(w, yLo); ctx.stroke();
      ctx.setLineDash([]);
      const xd = w - 16;
      dimension(ctx, xd, yHi, xd, yLo, p.text);
      tag(ctx, s, measureTag ?? `${Math.round(Math.max(Math.abs(hi), Math.abs(lo)) * 100)}%`, xd - 8, (yHi + yLo) / 2, { align: 'right', color });
    }
    const zoom = Math.round(g);
    if (captions && zoom >= 2) text(ctx, p, '×' + zoom, w - 6, 14, { align: 'right', size: 11, color: p.text, mono: true });
    if (captions && noisy) text(ctx, p, '잡음은 모양이 계속 바뀌어요', 6, h - 8, { size: 12 });
    s.setLabel(noisy
      ? '파형: 모양이 계속 바뀌어요(잡음처럼 반복되는 모양이 없어요)'
      : '파형: 같은 모양이 되풀이되고 있어요' + (zoom >= 2 ? `, 작은 소리라 ${zoom}배로 키워 보여 줘요` : '')
        + (measure === 'period' && reading.periodMs ? `. 물결 한 개의 길이는 약 ${reading.periodMs.toFixed(1)}밀리초예요` : '')
        + (measure === 'height' ? `. 물결 높이는 전체의 약 ${Math.round(reading.peak * 100)}%예요` : ''));
  }

  function redrawIdle() { paintedSilent = false; if (!running || isReduced) paint(); }

  const api = {
    findTrigger,
    start() {
      isReduced = reducedMotion(reduced);
      running = true;
      clearTimeout(timer); timer = 0;
      if (isReduced) { ticker.stop(); timer = setTimeout(() => { timer = 0; if (running) api.snapshot(); }, 150); }
      else ticker.start();
    },
    stop() {
      running = false;
      ticker.stop();
      clearTimeout(timer); timer = 0;
    },
    snapshot() { capture(); paint(); return drawn; },
    setSilent(on) {
      forcedSilent = !!on;
      if (forcedSilent) { quiet(); paint(); }
      else if (!running || isReduced) api.snapshot();
    },
    // 가린 소리: 켜진 동안 파형 데이터를 읽지도 그리지도 않는다(빗금 + 가운데 글자).
    setMask(on, label = '가린 소리') {
      masked = on ? String(label || '가린 소리') : null;
      quiet();
      paint();
      if (!masked && running && isReduced) api.snapshot();
    },
    // 'period'(물결 한 개의 가로 폭) | 'height'(물결 높이) | null. tag를 주면 꼬리표 글자를 그것으로 바꾼다.
    setMeasure(kind, { tag: label = null } = {}) {
      measure = kind === 'period' || kind === 'height' ? kind : null;
      measureTag = label == null ? null : String(label);
      paintedSilent = false;
      if (running && !isReduced) return;
      if (running) api.snapshot(); else paint();
    },
    reading() { return { ...reading }; },
    setColor(cssVarName = '--viz-scope') { colorVar = cssVarName || '--viz-scope'; resolveColor(); redrawIdle(); },
    setHint(textOrNull) { hintText = textOrNull || ''; redrawIdle(); },
    setAutoGain(on) { gainOn = !!on; if (!gainOn) gain = 1; },
    setAnalyser(node) {
      if (node === source) return;
      if (source && previousFft && source.fftSize !== previousFft) { try { source.fftSize = previousFft; } catch { /* 무시 */ } }
      source = node || null; previousFft = source?.fftSize; buffer = null;
    },
    destroy() {
      api.stop();
      s.destroy();
      if (source && previousFft && source.fftSize !== previousFft) { try { source.fftSize = previousFft; } catch { /* 무시 */ } }
    }
  };
  drawn = { silent: true };
  paint();
  return api;
}

// ------------------------------------------------------------------ 2. 시간축 엔벨로프 막대

function toSeries(outline, dt = 0.01) {
  if (!outline) return null;
  if (Array.isArray(outline) || ArrayBuffer.isView(outline)) return { values: outline, dt };
  if (outline.values) return { values: outline.values, dt: outline.dt ?? dt };
  return null;
}
const seconds = v => (v == null || !Number.isFinite(v) ? null : v);
const fmtSec = v => v.toFixed(2).replace(/\.00$/, '');
const fmtMs = ms => (ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`);
const ATTACK = 'amplitude_envelope_attack', RELEASE = 'amplitude_envelope_release';

export function createEnvelopeBar(canvas, { reduced = false, handles = null, values = null, hold = 2, onHandle = null, captions = true, limits = null } = {}) {
  let isReduced = reducedMotion(reduced);
  const baseHold = Number.isFinite(hold) ? hold : 2;
  let series = null, holdAt = baseHold, metrics = null, targets = null;
  let cursor = null; // { t0, off, level, idleSince }
  let grabId = null, shapeKey = '', shape = null;
  const read = typeof values === 'function' ? values : null;
  const s = surface(canvas, () => paint(), '시간 막대: 가로는 실제 시간(0~5초)이에요. 소리를 내면 크기 모양이 그려져요');
  const ticker = createTicker(() => loop());
  const limit = id => limits?.[id] ?? (id === ATTACK ? [0, 5000] : [1, 20000]);

  const layout = () => {
    const { width: w, height: h } = s.state;
    const bandH = h >= 150 ? 14 : 6;
    // 손잡이 값이 있으면 위 여백에 시간 치수선(꼬리표)이 들어갈 자리를 둔다.
    const left = 10, right = w - 12, top = read && h >= 150 ? 32 : 18;
    const bottom = h - (4 + bandH + 16 + (captions ? 14 : 0));
    return {
      left, right, top, bottom, bandH, band: bottom + 4,
      x: t => left + (Math.min(ENV_SECONDS, Math.max(0, t)) / ENV_SECONDS) * (right - left),
      t: x => ((x - left) / Math.max(1, right - left)) * ENV_SECONDS,
      y: v => bottom - Math.max(0, Math.min(1, v)) * (bottom - top)
    };
  };

  // 손잡이 값(끄는 중이면 그 값)
  function knobs() {
    const v = read?.();
    if (!v) return null;
    return {
      attack: attackPoint?.value ?? v.attack, decay: v.decay ?? 200,
      sustain: v.sustain ?? 1, release: releasePoint?.value ?? v.release
    };
  }
  // 예상 모양: 엔진과 같은 Envelope를 400 Hz로 돌린다(누름 holdAt초 → 뗌).
  function predicted(v) {
    if (!v || ![v.attack, v.decay, v.sustain, v.release].every(Number.isFinite)) return null;
    const key = [v.attack, v.decay, v.sustain, v.release, holdAt].join('|');
    if (key === shapeKey) return shape;
    const rate = 400, n = Math.round(ENV_SECONDS * rate) + 1, out = new Float32Array(n);
    const env = new Envelope(rate, 2, 6); // 엔진 진폭 엔벨로프와 같은 최소 어택·릴리스
    env.gate(true);
    const off = Math.round(holdAt * rate);
    for (let i = 1; i < n; i++) {
      if (i === off) env.gate(false);
      out[i] = env.step(v.attack, v.decay, v.sustain, v.release);
    }
    shapeKey = key;
    shape = { values: out, dt: 1 / rate };
    return shape;
  }

  const handleOpts = id => {
    const [min, max] = limit(id);
    const fromT = id === ATTACK ? t => t * 1000 : t => (t - holdAt) * 1000;
    const toT = id === ATTACK ? ms => ms / 1000 : ms => holdAt + ms / 1000;
    return {
      label: HANDLE_NAMES[id], min, max,
      value: () => { const v = read?.(); return v ? (id === ATTACK ? v.attack : v.release) : NaN; },
      toPos: v => normalize(id, v), fromPos: p => denormalize(id, p),
      toX: ms => layout().x(toT(ms)),
      fromX: x => fromT(layout().t(x)),
      format: v => formatValue(id, v),
      emit: (ms, phase) => onHandle?.(id, ms, phase),
      changed: () => { if (!ticker.running) paint(); }
    };
  };
  const attackPoint = handles?.attack && read ? createDragPoint(s, canvas, handleOpts(ATTACK)) : null;
  const releasePoint = handles?.release && read ? createDragPoint(s, canvas, handleOpts(RELEASE)) : null;
  const grabbing = () => grabId ?? (attackPoint?.engaged ? ATTACK : releasePoint?.engaged ? RELEASE : null);

  function drawSeries(ctx, data, L, { fill, stroke, dash = null, width = 2, from = 0, to = ENV_SECONDS }) {
    const { values, dt } = data;
    // 다 사라진 뒤의 0 줄은 바닥선과 겹치니 그리지 않는다.
    let end = values.length;
    while (end > 1 && !(values[end - 1] > 0.002)) end--;
    const first = Math.max(0, Math.floor(from / dt));
    const last = Math.min(values.length, end + 1, Math.ceil(Math.min(to, ENV_SECONDS) / dt) + 1);
    if (last - first < 2) return;
    ctx.beginPath();
    if (fill) ctx.moveTo(L.x(first * dt), L.y(0));
    for (let i = first; i < last; i++) { const x = L.x(i * dt), y = L.y(values[i]); if (i === first && !fill) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    if (fill) {
      ctx.lineTo(L.x((last - 1) * dt), L.y(0));
      ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      ctx.beginPath();
      for (let i = first; i < last; i++) { const x = L.x(i * dt), y = L.y(values[i]); if (i === first) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    }
    ctx.setLineDash(dash || []);
    ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function metricsText() {
    if (!metrics) return '';
    const attack = seconds(metrics.attack);
    const tail = seconds(metrics.tail);
    const held = metrics.held ?? metrics.heldAtOff ?? true;
    const a = attack == null ? '시작 —' : `시작 ${fmtSec(attack)}초`;
    const b = !held ? '손 떼기 전에 사라짐' : tail == null ? '여운 —' : `여운 ${fmtSec(tail)}초`;
    return `${a} · ${b}`;
  }

  function paint() {
    const ctx = s.begin();
    if (!ctx) { attackPoint?.hide(); releasePoint?.hide(); return; }
    const { palette: p, height: h } = s.state;
    const L = layout();
    const grabbed = grabbing();
    // 눈금: 0~5초, 1초 간격.
    ctx.strokeStyle = p.grid; ctx.lineWidth = 1; ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(L.left, Math.round(L.bottom) + 0.5); ctx.lineTo(L.right, Math.round(L.bottom) + 0.5);
    for (let t = 0; t <= ENV_SECONDS; t++) { const x = Math.round(L.x(t)) + 0.5; ctx.moveTo(x, L.top); ctx.lineTo(x, L.bottom); }
    ctx.stroke();
    // 바닥 띠: 누르는 동안(채움) / 뗀 뒤(테두리).
    const hx = L.x(holdAt);
    ctx.fillStyle = withAlpha(p.env, 0.32);
    ctx.fillRect(L.left, L.band, hx - L.left, L.bandH);
    ctx.strokeStyle = p.line; ctx.lineWidth = 1;
    ctx.strokeRect(Math.round(hx) + 0.5, L.band + 0.5, Math.max(0, L.right - hx - 1), L.bandH - 1);
    if (L.bandH >= 14) {
      if (hx - L.left > 40) text(ctx, p, '누름', (L.left + hx) / 2, L.band + L.bandH / 2 + 1, { size: 11, color: p.text, align: 'center', baseline: 'middle' });
      if (L.right - hx > 40) text(ctx, p, '뗀 뒤', (hx + L.right) / 2, L.band + L.bandH / 2 + 1, { size: 11, align: 'center', baseline: 'middle' });
    }
    const tickY = L.band + L.bandH + 12;
    for (let t = 0; t <= ENV_SECONDS; t++) {
      text(ctx, p, t === ENV_SECONDS ? t + '초' : String(t), L.x(t), tickY, { align: t === 0 ? 'left' : t === ENV_SECONDS ? 'right' : 'center', size: 11, mono: true });
    }
    // 손 뗌 점선.
    ctx.setLineDash([4, 4]); ctx.strokeStyle = p.muted; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(Math.round(hx) + 0.5, L.top - 4); ctx.lineTo(Math.round(hx) + 0.5, L.bottom); ctx.stroke(); ctx.setLineDash([]);
    if (L.bandH < 14) text(ctx, p, '손 뗌', hx + 4, L.top - 6, { size: 11, baseline: 'middle' });
    // 비교 윤곽(점선).
    if (targets) targets.forEach((target, index) => {
      const data = toSeries(target.outline ?? target, target.dt);
      if (!data) return;
      const color = target.color || p.target;
      drawSeries(ctx, data, L, { stroke: color, dash: index ? [2, 4] : [7, 5], width: 1.75 });
      if (target.label) {
        // 이름표는 가장 큰 구간(봉우리·평평한 꼭대기)의 가운데 위에.
        const vals = data.values;
        let at = 0; for (let i = 1; i < vals.length; i++) if (vals[i] > vals[at]) at = i;
        let until = at; while (until + 1 < vals.length && vals[until + 1] >= vals[at] * 0.98) until++;
        const x = L.x(((at + until) / 2) * data.dt);
        // 선 바로 아래 안쪽(위 여백은 치수선 자리).
        text(ctx, p, target.label, Math.max(L.left + 4, Math.min(L.right - 24, x + 4)), L.y(vals[at]) + 13, { size: 11, color: p.text, weight: '700' });
      }
    });
    // 학생 윤곽(채움).
    if (series) drawSeries(ctx, series, L, { fill: p.envFill, stroke: p.env, width: 2 });
    // 손잡이 값으로 계산한 예상 모양(가는 실선) + 끄는 점.
    const v = knobs();
    const guess = predicted(v);
    if (guess) {
      drawSeries(ctx, guess, L, { stroke: p.env, width: 1.5 });
      const attackT = v.attack / 1000, tailT = holdAt + v.release / 1000;
      if (grabbed === ATTACK) drawSeries(ctx, guess, L, { stroke: p.env, width: 3, from: 0, to: Math.min(attackT, holdAt) + 0.005 });
      if (grabbed === RELEASE) drawSeries(ctx, guess, L, { stroke: p.env, width: 3, from: holdAt, to: tailT + 0.005 });
      const ax = L.x(attackT), ay = L.y(1);
      const tx = L.x(tailT), ty = L.y(0);
      if (attackPoint || grabbed === ATTACK) {
        if (attackT > holdAt) { // 누르는 시간 안에 다 커지지 못함: 끝점까지 점선 안내
          ctx.setLineDash([2, 3]); ctx.strokeStyle = withAlpha(p.env, 0.7); ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, L.bottom); ctx.stroke(); ctx.setLineDash([]);
        }
        pointMark(ctx, p, ax, ay, p.env, grabbed === ATTACK);
      }
      if (releasePoint || grabbed === RELEASE) pointMark(ctx, p, tx, ty, p.env, grabbed === RELEASE);
      // 창(5초)을 넘는 꼬리: 가장자리에 … 표시.
      if (tailT > ENV_SECONDS) text(ctx, p, '…', L.right - 12, L.bottom - 5, { size: 13, color: p.text, align: 'right', weight: '700' });
      // 잡은 손잡이의 시간 = 가로 길이: 위 여백의 치수선 + 값 꼬리표.
      const yd = Math.max(9, L.top - 16);
      if (grabbed === ATTACK) {
        dimension(ctx, L.x(0), yd, ax, yd, p.text);
        tag(ctx, s, fmtMs(v.attack), Math.max(L.left + 30, (L.x(0) + ax) / 2), yd, { color: p.env });
      }
      if (grabbed === RELEASE) {
        dimension(ctx, hx, yd, Math.min(tx, L.right), yd, p.text);
        tag(ctx, s, fmtMs(v.release), (hx + Math.min(tx, L.right)) / 2, yd, { color: p.env });
        if (tailT > ENV_SECONDS) text(ctx, p, '…', L.right + 2, yd, { size: 13, color: p.text, baseline: 'middle', weight: '700' });
      }
      attackPoint?.place(ax, ay);
      releasePoint?.place(tx, ty);
    } else { attackPoint?.hide(); releasePoint?.hide(); }
    // 재생 머리.
    if (cursor) {
      const t = Math.min(ENV_SECONDS, (now() - cursor.t0) / 1000);
      const x = Math.round(L.x(t)) + 0.5;
      ctx.strokeStyle = p.text; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x, L.top); ctx.lineTo(x, L.bottom); ctx.stroke();
      ctx.fillStyle = p.env;
      ctx.beginPath(); ctx.arc(x, L.y(cursor.level), 5, 0, TAU); ctx.fill();
      ctx.strokeStyle = p.text; ctx.lineWidth = 1; ctx.stroke();
    }
    const info = metricsText();
    if (captions) {
      text(ctx, p, `가로 = 실제 시간(초) · ${holdAt}초 눌렀을 때`, L.left, h - 4, { size: 11 });
      if (info) text(ctx, p, info, L.right, h - 4, { size: 12, color: p.text, align: 'right', weight: '700' });
    }
    if (!series && !targets && !guess) text(ctx, p, '소리를 내면 크기 모양이 그려져요', (L.left + L.right) / 2, (L.top + L.bottom) / 2, { align: 'center', size: 13 });
    const knobText = v ? ` 손잡이 값: 어택 ${fmtMs(v.attack)}, 릴리스 ${fmtMs(v.release)}.` : '';
    s.setLabel(`시간 막대: 가로는 실제 시간 0~5초, ${holdAt}초에 손을 뗐어요.` + (info ? ' ' + info + '.' : '') + knobText + (targets?.length ? ` 비교 윤곽 ${targets.length}개.` : ''));
  }

  function loop() {
    if (!cursor) return false;
    paint();
    const elapsed = (now() - cursor.t0) / 1000;
    const quiet = cursor.off != null && cursor.level < 0.001;
    if (quiet && cursor.idleSince == null) cursor.idleSince = now();
    if (!quiet) cursor.idleSince = null;
    if (elapsed >= ENV_SECONDS || (cursor.idleSince != null && now() - cursor.idleSince > 300)) { cursor.done = true; paint(); return false; }
    return true;
  }

  const api = {
    setOutline(outline, hold = 2, m = null) {
      series = toSeries(outline);
      holdAt = Number.isFinite(hold) ? hold : 2;
      metrics = m;
      paint();
    },
    setTargets(list) {
      targets = Array.isArray(list) && list.length ? list : null;
      paint();
    },
    noteOn(startsAt = now()) {
      isReduced = reducedMotion(reduced);
      cursor = { t0: startsAt, off: null, level: 0, idleSince: null };
      ticker.stop();
      if (isReduced) paint(); else ticker.start();
    },
    noteOff(at = now()) {
      if (!cursor) return;
      cursor.off = at;
      if (isReduced) paint();
    },
    telemetry(data) {
      if (!cursor || !data) return;
      const level = data.amp?.level;
      if (Number.isFinite(level)) cursor.level = Math.max(0, Math.min(1, level));
      if (data.amp?.stage === 'idle' && cursor.off == null && data.note == null) cursor.off = now();
    },
    // 잡고 있는 손잡이: 'amplitude_envelope_attack' | 'amplitude_envelope_release' | null
    setGrab(id) {
      grabId = id === ATTACK || id === RELEASE ? id : null;
      if (!ticker.running) paint();
    },
    // 누르는 길이(초)를 바꾼다(예상 모양·바닥 띠).
    setHold(sec) { if (Number.isFinite(sec) && sec > 0) { holdAt = sec; if (!ticker.running) paint(); } },
    // 손잡이 값이 바뀌었을 때 예상 모양을 다시 그린다.
    sync() { if (!ticker.running) paint(); },
    clear() {
      ticker.stop();
      series = null; metrics = null; targets = null; cursor = null; holdAt = baseHold;
      paint();
    },
    destroy() {
      ticker.stop();
      cursor = null;
      attackPoint?.destroy(); releasePoint?.destroy();
      s.destroy();
    }
  };
  paint();
  return api;
}

// ------------------------------------------------------------------ 3. 음높이 움직임 선

const defaultLfo = (shape, phase, held) => {
  switch (shape) {
    case 1: return 1 - phase * 2;
    case 2: return phase < 0.5 ? 1 : -1;
    case 3: return held;
    default: return Math.sin(phase * TAU);
  }
};
function toTrace(trace) {
  if (!trace) return null;
  if (Array.isArray(trace) || ArrayBuffer.isView(trace)) return { values: trace, dt: 0.001 };
  if (trace.values) return { values: trace.values, dt: trace.dt ?? 0.001 };
  if (trace.trace) return { values: trace.trace, dt: trace.dt ?? 0.001 };
  return null;
}
// 무작위 계단 모양(shape 3)의 예상 그림용 고정 값: 매번 같은 그림.
const heldAt = k => { let x = (k * 2654435761 + 0x9e3779b9) >>> 0; x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) / 2147483648) - 1; };

export function createPitchLine(canvas, { reduced = false, lfoValue = defaultLfo, hand = false, values = null, captions = true } = {}) {
  let isReduced = reducedMotion(reduced);
  const lfo = typeof lfoValue === 'function' ? lfoValue : defaultLfo;
  const read = typeof values === 'function' ? values : null;
  let points = [];            // { t, st }
  let frames = [];            // 최근 텔레메트리(회귀용): { t, st, v, phase, hz, shape, held, next }
  let fixedRange = null, autoRange = 3.5, lastNote = -Infinity, running = false;
  let staticTrace = null, targetTrace = null, lastLabelAt = 0;
  let grab = null, previewAt = 0;
  const s = surface(canvas, () => paint(), '음높이 움직임 선: 소리를 내면 음높이가 그려져요');
  const ticker = createTicker(() => loop());

  const range = () => fixedRange ?? autoRange;
  const sounding = (t = now()) => t - lastNote <= 300;
  const previewing = () => !!grab && !!read && !isReduced && !running;
  const fit = () => {
    // 음높이 = c + k × LFO 값 (최근 0.5초 최소제곱). k가 곧 변조량(반음).
    const recent = frames.slice(-25);
    if (recent.length < 3) return { c: recent.at(-1)?.st ?? 0, k: 0 };
    let sv = 0, ss = 0, svv = 0, svs = 0;
    for (const f of recent) { sv += f.v; ss += f.st; svv += f.v * f.v; svs += f.v * f.st; }
    const n = recent.length, den = n * svv - sv * sv;
    if (Math.abs(den) < 1e-6) return { c: ss / n, k: 0 };
    const k = (n * svs - sv * ss) / den;
    return { c: (ss - k * sv) / n, k };
  };
  const model = (f, fitted, ms) => {
    let phase = f.phase + f.hz * (ms / 1000);
    let held = f.held;
    if (phase >= 1) { held = f.next ?? f.held; phase -= Math.floor(phase); }
    return fitted.c + fitted.k * lfo(f.shape, phase, held);
  };
  // 손잡이 값으로 계산한 음높이(반음): sec초 뒤.
  const knobAt = (v, sec) => {
    const cycles = Math.max(0, v.rate) * sec;
    const k = Math.floor(cycles);
    return v.depth * lfo(v.shape ?? 0, cycles - k, heldAt(k));
  };

  function updateRange() {
    if (fixedRange != null) return;
    let peak = 0;
    for (const pt of points) peak = Math.max(peak, Math.abs(pt.st));
    if (staticTrace) for (const v of staticTrace.values) peak = Math.max(peak, Math.abs(v));
    if (peak > 3.4) autoRange = 13;
    else if (peak < 3.0) autoRange = 3.5;
  }

  function axes(ctx, L, p) {
    const r = range();
    const marks = r > 4 ? [-12, 0, 12] : [-3, 0, 3];
    ctx.lineWidth = 1;
    for (const m of marks) {
      const y = Math.round(L.y(m)) + 0.5;
      ctx.strokeStyle = m === 0 ? p.line : p.grid;
      ctx.setLineDash(m === 0 ? [] : [3, 4]);
      ctx.beginPath(); ctx.moveTo(L.left, y); ctx.lineTo(L.right, y); ctx.stroke();
      if (m === 0) text(ctx, p, '기준음', L.left - 6, y, { align: 'right', baseline: 'middle', size: 11 });
      else text(ctx, p, (m > 0 ? '+' : '−') + Math.abs(m), L.left - 6, y, { align: 'right', baseline: 'middle', size: 11, mono: true });
    }
    ctx.setLineDash([]);
    if (captions) text(ctx, p, `음높이(반음) · 위아래 ±${r > 4 ? 13 : 3.5}`, L.left, 12, { size: 11 });
  }

  function drawTrace(ctx, L, data, { color, dash = null, width = 2 }) {
    const span = PITCH_WINDOW / 1000;
    const last = Math.min(data.values.length, Math.floor(span / data.dt) + 1);
    const step = Math.max(1, Math.floor(last / Math.max(200, (L.right - L.left) * 2)));
    ctx.setLineDash(dash || []);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < last; i += step) {
      const x = L.left + (i * data.dt / span) * (L.right - L.left), y = L.y(data.values[i]);
      if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    }
    ctx.stroke(); ctx.setLineDash([]);
  }

  // 예상 궤적: 손잡이 값(빠르기·폭·모양)으로 한 창(4초). 오른쪽 끝 = tEnd초.
  function drawKnobTrace(ctx, L, p, v, tEnd, { width = 1.5, from = null } = {}) {
    const span = PITCH_WINDOW / 1000, W = L.right - L.left;
    const t = x => tEnd - (L.right - x) / W * span;
    const dense = Math.max(0, v.rate) * span / W > 0.25; // 한 물결이 4px보다 좁으면 범위 띠로
    if (dense && from == null) {
      const a = L.y(Math.abs(v.depth)), b = L.y(-Math.abs(v.depth));
      ctx.fillStyle = withAlpha(p.pitch, 0.3);
      ctx.fillRect(L.left, Math.min(a, b), W, Math.abs(b - a));
      return;
    }
    const start = from == null ? L.left : Math.max(L.left, from);
    ctx.strokeStyle = p.pitch; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.setLineDash([]);
    ctx.beginPath();
    for (let x = start; x <= L.right + 0.01; x += 0.5) {
      const y = L.y(knobAt(v, t(x)));
      if (x === start) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function describe(force = false) {
    const t = now();
    if (!force && t - lastLabelAt < 1000) return;
    lastLabelAt = t;
    if (staticTrace) {
      let lo = Infinity, hi = -Infinity;
      for (const v of staticTrace.values) { if (v < lo) lo = v; if (v > hi) hi = v; }
      const width = Number.isFinite(hi - lo) ? hi - lo : 0;
      s.setLabel(width < 0.05 ? '음높이 움직임 선(정지 그림): 음높이가 움직이지 않아요'
        : `음높이 움직임 선(정지 그림): 처음 4초 동안 약 ${width.toFixed(1)}반음 폭으로 움직여요`);
      return;
    }
    if (!points.length || !sounding(t)) {
      const v = read?.();
      if (v && Number.isFinite(v.rate) && Number.isFinite(v.depth)) {
        s.setLabel(Math.abs(v.depth) < 0.05 ? '음높이 움직임 선(예상): 폭이 0이라 음높이가 움직이지 않아요'
          : `음높이 움직임 선(예상): 1초에 ${v.rate.toFixed(1)}번, 위아래로 ${Math.abs(v.depth).toFixed(1)}반음씩 움직여요`);
      } else s.setLabel('음높이 움직임 선: 소리를 내면 음높이가 그려져요');
      return;
    }
    const { k } = fit();
    const f = frames.at(-1);
    const width = Math.abs(k) * 2;
    s.setLabel(width < 0.05 ? '음높이 움직임 선: 음높이가 움직이지 않아요'
      : `음높이 움직임 선: 위아래로 약 ${width.toFixed(1)}반음 폭, 1초에 약 ${(f?.hz ?? 0).toFixed(1)}번 오르내려요`);
  }

  function paint() {
    const ctx = s.begin();
    if (!ctx) return;
    const { width: w, height: h, palette: p } = s.state;
    const handW = hand ? 52 : 0;
    const left = 52, right = w - 8 - handW, top = 22, bottom = h - 10;
    const L = { left, right, top, bottom, y: st => { const r = range(); return top + (1 - (Math.max(-r, Math.min(r, st)) + r) / (2 * r)) * (bottom - top); } };
    updateRange();
    axes(ctx, L, p);
    const t = now();
    const live = sounding(t);
    const v = read?.();
    const knobOk = v && Number.isFinite(v.rate) && Number.isFinite(v.depth);
    let current = null;      // 자동 손이 가리키는 지금 음높이(반음)
    let tEnd = PITCH_WINDOW / 1000;
    const xs = right + 26;   // 자동 손 눈금의 x
    if (hand) {
      const r = range();
      ctx.strokeStyle = p.line; ctx.lineWidth = 1; ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(Math.round(xs) + 0.5, top); ctx.lineTo(Math.round(xs) + 0.5, bottom);
      for (const m of [-r, 0, r]) { const y = Math.round(L.y(m)) + 0.5; const half = m === 0 ? 9 : 6; ctx.moveTo(xs - half, y); ctx.lineTo(xs + half, y); }
      ctx.stroke();
    }
    if (targetTrace) drawTrace(ctx, L, targetTrace, { color: p.target, dash: [7, 5], width: 1.75 });
    if (targetTrace) text(ctx, p, '목표', right - 4, top + 2, { align: 'right', size: 11, color: p.text, weight: '700', baseline: 'top' });
    if (staticTrace) {
      drawTrace(ctx, L, staticTrace, { color: p.pitch, width: 2 });
      text(ctx, p, '처음 4초 (정지 그림)', right - 4, bottom - 4, { align: 'right', size: 11 });
    } else {
      const visible = points.filter(pt => t - pt.t <= PITCH_WINDOW);
      if (live && visible.length > 1) {
        ctx.strokeStyle = p.pitch; ctx.lineWidth = 2; ctx.lineJoin = 'round';
        ctx.beginPath();
        let started = false, prev = null;
        for (const pt of visible) {
          const x = right - ((t - pt.t) / PITCH_WINDOW) * (right - left), y = L.y(pt.st);
          if (!started || (prev && pt.t - prev.t > 120)) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
          prev = pt;
        }
        ctx.stroke();
        current = visible.at(-1).st;
      } else if (knobOk) {
        // 소리가 없을 때: 지금 손잡이 값으로 예상 궤적(가는 선). 잡고 있으면 흘러가며 미리 보여 준다.
        if (previewing()) tEnd = (t - previewAt) / 1000 + PITCH_WINDOW / 1000;
        drawKnobTrace(ctx, L, p, v, tEnd);
        if (previewing()) current = knobAt(v, tEnd);
      } else {
        if (visible.length > 1) {
          ctx.strokeStyle = p.pitch; ctx.lineWidth = 2; ctx.lineJoin = 'round';
          ctx.beginPath();
          visible.forEach((pt, i) => { const x = right - ((t - pt.t) / PITCH_WINDOW) * (right - left), y = L.y(pt.st); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
          ctx.stroke();
        } else {
          ctx.strokeStyle = p.pitch; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(left, L.y(0)); ctx.lineTo(right, L.y(0)); ctx.stroke();
        }
        text(ctx, p, '소리를 내면 음높이가 그려져요', (left + right) / 2, top + (bottom - top) * 0.28, { align: 'center', size: 13 });
      }
      // 잡고 있는 손잡이: 빠르기 = 한 번 오르내리는 가로 길이, 폭 = 위아래 범위.
      if (grab && knobOk) {
        const W = right - left, span = PITCH_WINDOW / 1000;
        if (grab === 'rate' && v.rate > 0) {
          const cyc = 1 / v.rate, x0 = Math.max(left, right - cyc / span * W);
          if (!live) drawKnobTrace(ctx, L, p, v, tEnd, { width: 3, from: x0 });
          const yd = Math.min(bottom - 4, L.y(-Math.abs(v.depth)) + 12);
          dimension(ctx, x0, yd, right, yd, p.text);
          tag(ctx, s, formatValue('lfo_frequency', v.rate), (x0 + right) / 2, Math.max(top + 9, yd - 14), { color: p.pitch });
          if (x0 <= left) text(ctx, p, '…', left - 3, yd, { size: 13, color: p.text, align: 'right', baseline: 'middle', weight: '700' }); // 한 물결이 창보다 김
        }
        if (grab === 'depth') {
          const xd = hand ? xs : right - 12;
          const y0 = L.y(Math.abs(v.depth)), y1 = L.y(-Math.abs(v.depth));
          if (hand) { ctx.strokeStyle = p.pitch; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xd, y0); ctx.lineTo(xd, y1); ctx.stroke(); }
          else dimension(ctx, xd, y0, xd, y1, p.text);
          tag(ctx, s, formatValue('oscillator_pitch_offset_lfo_amount', v.depth), hand ? right - 6 : xd - 10, (y0 + y1) / 2, { align: 'right', color: p.pitch });
        }
      }
    }
    // 자동 손: 오른쪽 끝의 세로 음높이 눈금 위를 지금 음높이에 따라 오르내리는 표.
    if (hand) {
      const st = current ?? 0;
      const y = L.y(st);
      if (current != null) {
        ctx.setLineDash([2, 3]); ctx.strokeStyle = withAlpha(p.pitch, 0.7); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(right, y); ctx.lineTo(xs - 15, y); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = p.pitch;
        ctx.fillRect(Math.round(xs - 14), Math.round(y - 4), 28, 8);
      } else {
        ctx.strokeStyle = p.muted; ctx.lineWidth = 1.5;
        ctx.strokeRect(Math.round(xs - 14) + 0.5, Math.round(y - 4) + 0.5, 27, 7);
      }
    }
    describe(!!staticTrace);
  }

  function loop() {
    // 마지막 텔레메트리 뒤를 LFO 모양으로 이어 그린다(최대 40 ms 앞까지).
    const f = frames.at(-1);
    const t = now();
    if (running && f && t - lastNote <= 60) {
      const fitted = fit();
      const lastPoint = points.at(-1);
      const from = lastPoint ? lastPoint.t : f.t;
      for (let at = from + 4; at <= Math.min(t, f.t + 40); at += 4) points.push({ t: at, st: model(f, fitted, at - f.t), guess: true });
    }
    trim(t);
    paint();
    return running || previewing();
  }

  function trim(t) {
    while (points.length && t - points[0].t > PITCH_WINDOW + 200) points.shift();
    while (frames.length > 60) frames.shift();
  }

  // 소리가 날 때(start) 또는 손잡이를 잡고 있는 동안(미리보기)만 연속으로 그린다.
  function schedule() {
    if (!isReduced && (running || previewing())) ticker.start();
    else { ticker.stop(); paint(); }
  }

  const api = {
    start() {
      isReduced = reducedMotion(reduced);
      running = true;
      schedule();
    },
    stop() {
      running = false;
      schedule();
    },
    telemetry(data) {
      if (!data || !Number.isFinite(data.pitch_offset)) return;
      const t = now();
      const isSounding = data.note != null || (data.amp && data.amp.stage !== 'idle');
      if (!isSounding) return;
      const st = data.pitch_offset * 96 - 48;
      const hzDial = Number.isFinite(data.lfo_frequency) ? data.lfo_frequency : 0;
      const f = {
        t, st,
        v: Number.isFinite(data.lfo_value) ? data.lfo_value : 0,
        phase: Number.isFinite(data.lfo_phase) ? data.lfo_phase : 0,
        hz: denormalize('lfo_frequency', hzDial),
        shape: data.lfo_shape ?? 0,
        held: Number.isFinite(data.lfo_value) ? data.lfo_value : 0,
        next: data.lfo_next
      };
      const prev = frames.at(-1);
      // 앞 프레임에서 이번 프레임까지: 모양대로 잇고, 끝이 실제 값과 맞게 서서히 보정.
      if (prev && t - prev.t < 120) {
        const fitted = fit();
        const end = model(prev, fitted, t - prev.t);
        while (points.length && points.at(-1).guess) points.pop();
        for (let at = prev.t + 4; at < t; at += 4) {
          const ratio = (at - prev.t) / (t - prev.t);
          points.push({ t: at, st: model(prev, fitted, at - prev.t) + (st - end) * ratio });
        }
      }
      points.push({ t, st });
      frames.push(f);
      lastNote = t;
      trim(t);
      if (isReduced || !running) describe();
    },
    setRange(st) {
      fixedRange = st == null ? null : (Math.abs(st) <= 3.5 ? 3.5 : 13);
      paint();
    },
    setStatic(trace) {
      staticTrace = toTrace(trace);
      if (staticTrace && staticTrace.values.length) {
        // 판정 렌더의 음높이 기록(1 ms 간격)에서 처음 4초.
        const count = Math.min(staticTrace.values.length, Math.round(PITCH_WINDOW / 1000 / staticTrace.dt) + 1);
        staticTrace = { values: Array.from(staticTrace.values.slice(0, count)), dt: staticTrace.dt };
      } else staticTrace = null;
      paint();
    },
    setTargetTrace(trace) {
      targetTrace = toTrace(trace);
      paint();
    },
    // 잡고 있는 손잡이: 'rate'(빠르기) | 'depth'(폭) | null. 소리가 없을 때 잡으면 예상 궤적이 흘러가며 자동 손이 움직인다.
    setGrab(kind) {
      const next = kind === 'rate' || kind === 'depth' ? kind : null;
      if (next && !grab) previewAt = now();
      grab = next;
      isReduced = reducedMotion(reduced);
      schedule();
    },
    // 손잡이 값(values)이 바뀌었을 때 예상 궤적을 다시 그린다.
    sync() { if (!ticker.running) paint(); },
    clear() {
      points = []; frames = []; staticTrace = null; targetTrace = null; lastNote = -Infinity; autoRange = 3.5;
      paint();
    },
    destroy() {
      running = false; grab = null;
      ticker.stop();
      s.destroy();
    }
  };
  paint();
  return api;
}
