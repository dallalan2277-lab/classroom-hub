// 소리 실험실 실시간 시각화 3종(Phase 3 4장): 오실로스코프 · 정직한 시간축 엔벨로프 막대 · 음높이 움직임 선.
// 모두 소리의 실제 모양을 보여 주는 기능 그래프다(장식 그림 없음).
//
// 공통
// - 색은 CSS 변수에서 읽는다. learn.css가 --viz-scope / --viz-env / --viz-pitch / --viz-target / --viz-grid /
//   --viz-text / --viz-muted 를 주면 그 값을, 없으면 styles.css의 --ink·--muted·--rail과 패널 진한 색을 쓴다.
//   밝기 판정은 --canvas(없으면 --card)의 실제 밝기로 하므로 어떤 테마 방식이든 따른다.
// - 화면 배율(devicePixelRatio)·캔버스 크기 변화(ResizeObserver)·테마 변화(prefers-color-scheme)에 맞춰 다시 그린다.
// - 캔버스에 role="img"와 바뀌는 aria-label을 단다.
// - reduced(또는 prefers-reduced-motion: reduce)면 연속 그리기(requestAnimationFrame)를 하지 않는다.
// - 시간 인자(startsAt 등)는 모두 performance.now() 기준 밀리초다.

import { denormalize } from '../audio/parameters.js';

const SCOPE_SAMPLES = 768;
const SCOPE_FFT = 2048;
const SILENT_PEAK = 0.001;
const ENV_SECONDS = 5;
const PITCH_WINDOW = 4000; // ms
const TAU = Math.PI * 2;

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
const raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : fn => setTimeout(() => fn(now()), 16);
const caf = typeof cancelAnimationFrame === 'function' ? cancelAnimationFrame : clearTimeout;
const media = query => (typeof matchMedia === 'function' ? matchMedia(query) : null);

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

function readPalette(canvas) {
  const style = typeof getComputedStyle === 'function' && canvas?.isConnected !== false
    ? getComputedStyle(canvas) : null;
  const css = name => style?.getPropertyValue(name)?.trim() || '';
  const backdrop = parseColor(css('--canvas')) || parseColor(css('--card'));
  const dark = backdrop ? luminance(backdrop) < 0.2 : !!media('(prefers-color-scheme: dark)')?.matches;
  // 패널 진한 색(styles.css .source/.level/.mod 의 --strong)과 같은 값: 흰 바탕에서 선 대비 3:1 이상.
  const strong = dark
    ? { scope: '#9edcff', env: '#74f4ca', pitch: '#ff9aa2' }
    : { scope: '#005784', env: '#006448', pitch: '#9c2834' };
  const text = css('--viz-text') || css('--ink') || (dark ? '#f3f2ff' : '#00004c');
  const muted = css('--viz-muted') || css('--muted') || (dark ? '#bfbed1' : '#53536e');
  return {
    dark,
    text, muted,
    grid: css('--viz-grid') || css('--rail') || (dark ? '#646577' : '#d6d7e0'),
    scope: css('--viz-scope') || strong.scope,
    env: css('--viz-env') || strong.env,
    envFill: withAlpha(css('--viz-env') || strong.env, dark ? 0.28 : 0.18),
    pitch: css('--viz-pitch') || strong.pitch,
    target: css('--viz-target') || muted,
    font: (style?.fontFamily || 'system-ui, sans-serif')
  };
}

// ------------------------------------------------------------------ 캔버스 바탕

function surface(canvas, redraw, label) {
  const ctx = canvas?.getContext?.('2d') ?? null;
  const state = { ctx, width: 0, height: 0, dpr: 1, palette: readPalette(canvas), label: '' };
  if (canvas?.setAttribute) {
    canvas.setAttribute('role', 'img');
    setLabel(label);
  }
  function setLabel(text) {
    if (!canvas?.setAttribute || text === state.label) return;
    state.label = text;
    canvas.setAttribute('aria-label', text);
  }
  function measure() {
    const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 0) ? devicePixelRatio : 1;
    const width = canvas?.clientWidth || Number(canvas?.getAttribute?.('width')) || canvas?.width || 0;
    const height = canvas?.clientHeight || Number(canvas?.getAttribute?.('height')) || canvas?.height || 0;
    const pw = Math.max(1, Math.round(width * dpr)), ph = Math.max(1, Math.round(height * dpr));
    if (canvas && (canvas.width !== pw || canvas.height !== ph)) { canvas.width = pw; canvas.height = ph; }
    state.width = width; state.height = height; state.dpr = dpr;
    ctx?.setTransform?.(dpr, 0, 0, dpr, 0, 0);
    return width > 0 && height > 0 && !!ctx;
  }
  function begin() {
    if (!measure()) return null;
    ctx.clearRect(0, 0, state.width, state.height);
    return ctx;
  }
  const refreshTheme = () => { state.palette = readPalette(canvas); redraw(); };
  const scheme = media('(prefers-color-scheme: dark)');
  scheme?.addEventListener?.('change', refreshTheme);
  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(() => redraw()) : null;
  if (resize && canvas instanceof Element) resize.observe(canvas);
  const themeWatch = typeof MutationObserver === 'function' && typeof document !== 'undefined'
    ? new MutationObserver(refreshTheme) : null;
  themeWatch?.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class', 'style'] });
  return {
    state, begin, setLabel, refreshTheme,
    destroy() {
      scheme?.removeEventListener?.('change', refreshTheme);
      resize?.disconnect();
      themeWatch?.disconnect();
    }
  };
}

function reducedMotion(reduced) {
  return !!reduced || !!media('(prefers-reduced-motion: reduce)')?.matches;
}

function text(ctx, palette, value, x, y, { size = 12, color, align = 'left', baseline = 'alphabetic', weight = '' } = {}) {
  ctx.font = `${weight ? weight + ' ' : ''}${size}px ${palette.font}`;
  ctx.fillStyle = color || palette.muted;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillText(value, x, y);
}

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

function correlation(a, b, n) {
  let ab = 0, aa = 0, bb = 0;
  for (let i = 0; i < n; i++) { ab += a[i] * b[i]; aa += a[i] * a[i]; bb += b[i] * b[i]; }
  return aa > 0 && bb > 0 ? ab / Math.sqrt(aa * bb) : 0;
}

export function createScope(canvas, { analyser = null, reduced = false } = {}) {
  let isReduced = reducedMotion(reduced);
  let buffer = null, view = new Float32Array(SCOPE_SAMPLES), last = new Float32Array(SCOPE_SAMPLES);
  let hasLast = false, gain = 1, likeness = 1, frame = 0, timer = 0, running = false, forcedSilent = false;
  let drawn = null; // 마지막으로 그린 것: { silent } 또는 { samples, gain, noisy }
  const previousFft = analyser?.fftSize;
  const s = surface(canvas, () => paint(), '파형: 소리를 내면 파형이 보여요');

  function ensureBuffer() {
    if (!analyser) return null;
    if (analyser.fftSize !== SCOPE_FFT) { try { analyser.fftSize = SCOPE_FFT; } catch { /* 고정 크기 분석기 */ } }
    const size = analyser.fftSize || SCOPE_FFT;
    if (!buffer || buffer.length !== size) buffer = new Float32Array(size);
    return buffer;
  }

  function capture() {
    const buf = forcedSilent ? null : ensureBuffer();
    if (!buf) { drawn = { silent: true }; return; }
    analyser.getFloatTimeDomainData(buf);
    let peak = 0;
    for (let i = 0; i < buf.length; i++) { const a = Math.abs(buf[i]); if (a > peak) peak = a; }
    if (peak < SILENT_PEAK) { drawn = { silent: true }; hasLast = false; gain = 1; likeness = 1; return; }
    const count = Math.min(SCOPE_SAMPLES, buf.length);
    let at = findTrigger(buf, buf.length - count);
    if (at < 0) at = 0;
    for (let i = 0; i < count; i++) view[i] = buf[at + i];
    // 비슷함(이어지는 두 화면의 상관)이 낮게 이어지면 잡음처럼 모양이 계속 바뀌는 소리다.
    if (hasLast) likeness = likeness * 0.8 + correlation(view, last, count) * 0.2;
    last.set(view.subarray(0, count)); hasLast = true;
    // 자동 세로 축척: 커질 때는 바로, 작아질 때는 천천히 따라감(최대 ×8).
    const wanted = Math.min(8, Math.max(1, 0.85 / peak));
    gain = wanted < gain ? wanted : gain + (wanted - gain) * (isReduced ? 1 : 0.08);
    drawn = { samples: view.subarray(0, count), gain, noisy: likeness < 0.5 };
  }

  function paint() {
    const ctx = s.begin();
    if (!ctx) return;
    const { width: w, height: h, palette: p } = s.state;
    const mid = h / 2;
    ctx.strokeStyle = p.grid; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, mid + 0.5); ctx.lineTo(w, mid + 0.5); ctx.stroke();
    if (!drawn || drawn.silent) {
      ctx.strokeStyle = p.scope; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(w, mid); ctx.stroke();
      text(ctx, p, '건반을 누르거나 ▶ 한 번 듣기를 누르면 파형이 보여요', w / 2, mid - 12, { align: 'center', size: 13 });
      s.setLabel('파형: 지금은 소리가 없어서 평평한 선이에요');
      return;
    }
    const { samples, gain: g, noisy } = drawn;
    ctx.strokeStyle = p.scope; ctx.lineWidth = 2; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < samples.length; i++) {
      const x = (i / (samples.length - 1)) * w;
      const y = mid - Math.max(-1.05, Math.min(1.05, samples[i] * g)) * (h / 2 - 6);
      if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    }
    ctx.stroke();
    const zoom = Math.round(g);
    if (zoom >= 2) text(ctx, p, '×' + zoom, w - 6, 16, { align: 'right', size: 12, color: p.text, weight: '700' });
    if (noisy) text(ctx, p, '잡음은 모양이 계속 바뀌어요', 6, h - 8, { size: 12 });
    s.setLabel(noisy
      ? '파형: 모양이 계속 바뀌어요(잡음처럼 반복되는 모양이 없어요)'
      : '파형: 같은 모양이 되풀이되고 있어요' + (zoom >= 2 ? `, 작은 소리라 ${zoom}배로 키워 보여 줘요` : ''));
  }

  function loop() {
    frame = 0;
    if (!running) return;
    capture(); paint();
    frame = raf(loop);
  }

  const api = {
    findTrigger,
    start() {
      isReduced = reducedMotion(reduced);
      running = true;
      if (frame) { caf(frame); frame = 0; }
      clearTimeout(timer);
      if (isReduced) timer = setTimeout(() => { timer = 0; if (running) api.snapshot(); }, 150);
      else frame = raf(loop);
    },
    stop() {
      running = false;
      if (frame) { caf(frame); frame = 0; }
      clearTimeout(timer); timer = 0;
    },
    snapshot() { capture(); paint(); return drawn; },
    setSilent(on) {
      forcedSilent = !!on;
      if (forcedSilent) { drawn = { silent: true }; hasLast = false; gain = 1; paint(); }
      else if (!running || isReduced) api.snapshot();
    },
    destroy() {
      api.stop();
      s.destroy();
      if (analyser && previousFft && analyser.fftSize !== previousFft) { try { analyser.fftSize = previousFft; } catch { /* 무시 */ } }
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

export function createEnvelopeBar(canvas, { reduced = false } = {}) {
  let isReduced = reducedMotion(reduced);
  let series = null, holdAt = 2, metrics = null, targets = null;
  let cursor = null; // { t0, off, level, idleSince }
  let frame = 0;
  const s = surface(canvas, () => paint(), '시간 막대: 가로는 실제 시간(0~5초)이에요. 소리를 내면 크기 모양이 그려져요');

  const layout = () => {
    const { width: w, height: h } = s.state;
    const left = 10, right = w - 12, top = 18, bottom = h - 40;
    return { left, right, top, bottom, x: t => left + (Math.min(ENV_SECONDS, Math.max(0, t)) / ENV_SECONDS) * (right - left), y: v => bottom - Math.max(0, Math.min(1, v)) * (bottom - top) };
  };

  function drawSeries(ctx, data, L, { fill, stroke, dash = null, width = 2 }) {
    const { values, dt } = data;
    const last = Math.min(values.length, Math.ceil(ENV_SECONDS / dt) + 1);
    if (last < 2) return;
    ctx.beginPath();
    ctx.moveTo(L.x(0), L.y(0));
    for (let i = 0; i < last; i++) ctx.lineTo(L.x(i * dt), L.y(values[i]));
    if (fill) {
      ctx.lineTo(L.x((last - 1) * dt), L.y(0));
      ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      ctx.beginPath();
      for (let i = 0; i < last; i++) { const x = L.x(i * dt), y = L.y(values[i]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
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
    if (!ctx) return;
    const { palette: p } = s.state;
    const L = layout();
    // 눈금: 0~5초, 1초 간격.
    ctx.strokeStyle = p.grid; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L.left, L.bottom + 0.5); ctx.lineTo(L.right, L.bottom + 0.5); ctx.stroke();
    for (let t = 0; t <= ENV_SECONDS; t++) {
      const x = Math.round(L.x(t)) + 0.5;
      ctx.beginPath(); ctx.moveTo(x, L.top); ctx.lineTo(x, L.bottom + 4); ctx.stroke();
      text(ctx, p, t + '초', x, L.bottom + 16, { align: t === 0 ? 'left' : t === ENV_SECONDS ? 'right' : 'center', size: 11 });
    }
    // 손 뗌 점선.
    const hx = Math.round(L.x(holdAt)) + 0.5;
    ctx.setLineDash([4, 4]); ctx.strokeStyle = p.muted; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(hx, L.top - 4); ctx.lineTo(hx, L.bottom); ctx.stroke(); ctx.setLineDash([]);
    text(ctx, p, '손 뗌', hx + 4, L.top + 2, { size: 11, baseline: 'middle' });
    // 비교 윤곽(점선).
    if (targets) targets.forEach((target, index) => {
      const data = toSeries(target.outline ?? target, target.dt);
      if (!data) return;
      const color = target.color || p.target;
      drawSeries(ctx, data, L, { stroke: color, dash: index ? [2, 4] : [7, 5], width: 1.75 });
      if (target.label) {
        let at = 0; for (let i = 1; i < data.values.length; i++) if (data.values[i] > data.values[at]) at = i;
        text(ctx, p, target.label, Math.min(L.right - 24, L.x(at * data.dt) + 4), L.y(data.values[at]) - 4, { size: 11, color: p.text, weight: '700' });
      }
    });
    // 학생 윤곽(채움).
    if (series) drawSeries(ctx, series, L, { fill: p.envFill, stroke: p.env, width: 2 });
    // 재생 커서.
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
    const caption = `가로 = 실제 시간(초) · ${holdAt}초 눌렀을 때`;
    text(ctx, p, caption, L.left, s.state.height - 6, { size: 11 });
    if (info) text(ctx, p, info, L.right, s.state.height - 6, { size: 13, color: p.text, align: 'right', weight: '700' });
    if (!series && !targets) text(ctx, p, '소리를 내면 크기 모양이 그려져요', (L.left + L.right) / 2, (L.top + L.bottom) / 2, { align: 'center', size: 13 });
    s.setLabel(`시간 막대: 가로는 실제 시간 0~5초, ${holdAt}초에 손을 뗐어요.` + (info ? ' ' + info + '.' : '') + (targets?.length ? ` 비교 윤곽 ${targets.length}개.` : ''));
  }

  function loop() {
    frame = 0;
    if (!cursor) return;
    paint();
    const elapsed = (now() - cursor.t0) / 1000;
    const quiet = cursor.off != null && cursor.level < 0.001;
    if (quiet && cursor.idleSince == null) cursor.idleSince = now();
    if (!quiet) cursor.idleSince = null;
    if (elapsed >= ENV_SECONDS || (cursor.idleSince != null && now() - cursor.idleSince > 300)) { cursor.done = true; paint(); return; }
    frame = raf(loop);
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
      if (frame) { caf(frame); frame = 0; }
      if (isReduced) paint(); else frame = raf(loop);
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
    clear() {
      if (frame) { caf(frame); frame = 0; }
      series = null; metrics = null; targets = null; cursor = null; holdAt = 2;
      paint();
    },
    destroy() {
      if (frame) { caf(frame); frame = 0; }
      cursor = null;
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

export function createPitchLine(canvas, { reduced = false, lfoValue = defaultLfo } = {}) {
  let isReduced = reducedMotion(reduced);
  const lfo = typeof lfoValue === 'function' ? lfoValue : defaultLfo;
  let points = [];            // { t, st }
  let frames = [];            // 최근 텔레메트리(회귀용): { t, st, v, phase, hz, shape, held, next }
  let fixedRange = null, autoRange = 3.5, lastNote = -Infinity, frame = 0, running = false;
  let staticTrace = null, targetTrace = null, lastLabelAt = 0;
  const s = surface(canvas, () => paint(), '음높이 움직임 선: 소리를 내면 음높이가 그려져요');

  const range = () => fixedRange ?? autoRange;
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
      ctx.strokeStyle = m === 0 ? p.muted : p.grid;
      ctx.setLineDash(m === 0 ? [] : [3, 4]);
      ctx.beginPath(); ctx.moveTo(L.left, y); ctx.lineTo(L.right, y); ctx.stroke();
      text(ctx, p, m === 0 ? '기준음' : (m > 0 ? '+' : '−') + Math.abs(m), L.left - 6, y, { align: 'right', baseline: 'middle', size: 11 });
    }
    ctx.setLineDash([]);
    text(ctx, p, `음높이(반음) · 위아래 ±${r > 4 ? 13 : 3.5}`, L.left, 12, { size: 11 });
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
    if (!points.length || t - lastNote > 300) { s.setLabel('음높이 움직임 선: 소리를 내면 음높이가 그려져요'); return; }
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
    const left = 52, right = w - 8, top = 22, bottom = h - 10;
    const L = { left, right, top, bottom, y: st => { const r = range(); return top + (1 - (Math.max(-r, Math.min(r, st)) + r) / (2 * r)) * (bottom - top); } };
    updateRange();
    axes(ctx, L, p);
    if (targetTrace) drawTrace(ctx, L, targetTrace, { color: p.target, dash: [7, 5], width: 1.75 });
    if (targetTrace) text(ctx, p, '목표', right - 4, top + 2, { align: 'right', size: 11, color: p.text, weight: '700', baseline: 'top' });
    if (staticTrace) {
      drawTrace(ctx, L, staticTrace, { color: p.pitch, width: 2 });
      text(ctx, p, '처음 4초 (정지 그림)', right - 4, bottom - 4, { align: 'right', size: 11 });
      describe(true);
      return;
    }
    const t = now();
    const visible = points.filter(pt => t - pt.t <= PITCH_WINDOW);
    if (visible.length > 1) {
      ctx.strokeStyle = p.pitch; ctx.lineWidth = 2; ctx.lineJoin = 'round';
      ctx.beginPath();
      let started = false, prev = null;
      for (const pt of visible) {
        const x = right - ((t - pt.t) / PITCH_WINDOW) * (right - left), y = L.y(pt.st);
        if (!started || (prev && pt.t - prev.t > 120)) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
        prev = pt;
      }
      ctx.stroke();
    }
    if (t - lastNote > 300) {
      if (!visible.length) {
        ctx.strokeStyle = p.pitch; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(left, L.y(0)); ctx.lineTo(right, L.y(0)); ctx.stroke();
      }
      text(ctx, p, '소리를 내면 음높이가 그려져요', (left + right) / 2, top + (bottom - top) * 0.28, { align: 'center', size: 13 });
    }
    describe();
  }

  function loop() {
    frame = 0;
    if (!running) return;
    // 마지막 텔레메트리 뒤를 LFO 모양으로 이어 그린다(최대 40 ms 앞까지).
    const f = frames.at(-1);
    const t = now();
    if (f && t - lastNote <= 60) {
      const fitted = fit();
      const lastPoint = points.at(-1);
      const from = lastPoint ? lastPoint.t : f.t;
      for (let at = from + 4; at <= Math.min(t, f.t + 40); at += 4) points.push({ t: at, st: model(f, fitted, at - f.t), guess: true });
    }
    trim(t);
    paint();
    frame = raf(loop);
  }

  function trim(t) {
    while (points.length && t - points[0].t > PITCH_WINDOW + 200) points.shift();
    while (frames.length > 60) frames.shift();
  }

  const api = {
    start() {
      isReduced = reducedMotion(reduced);
      running = true;
      if (frame) { caf(frame); frame = 0; }
      if (isReduced) paint(); else frame = raf(loop);
    },
    stop() {
      running = false;
      if (frame) { caf(frame); frame = 0; }
      paint();
    },
    telemetry(data) {
      if (!data || !Number.isFinite(data.pitch_offset)) return;
      const t = now();
      const sounding = data.note != null || (data.amp && data.amp.stage !== 'idle');
      if (!sounding) return;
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
    clear() {
      points = []; frames = []; staticTrace = null; targetTrace = null; lastNote = -Infinity; autoRange = 3.5;
      paint();
    },
    destroy() {
      running = false;
      if (frame) { caf(frame); frame = 0; }
      s.destroy();
    }
  };
  paint();
  return api;
}
