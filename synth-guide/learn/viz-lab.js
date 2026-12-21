// 소리 실험실 새 그래프: 높은 성분 + 필터 곡선 · 재료 모양 표 · 크기 등불.
// 바탕 규칙(색 변수·배율·ResizeObserver·aria-label·30fps 낮춤·reduced)은 visualizers.js와 같다(vizCore).
// 그림자·글로우·그라데이션 없음. 면 채움은 단색 + 알파.

import { normalize, denormalize, formatValue } from '../audio/parameters.js';
import { filterMagnitude, pulseDuty, noiseGenerator } from '../audio/synth-dsp.js';
import { vizCore } from './visualizers.js';

const { surface, withAlpha, reducedMotion, createTicker, createDragPoint, text, textWidth, tag, drawMask, pointMark, HANDLE_NAMES } = vizCore;

const CUT = 'filter_frequency';
const DB_FLOOR = -80;   // 세로축 바닥(dB)
const DB_BOOST = 24;    // 공명 봉우리가 올라갈 수 있는 위 끝(압축 눈금, ui/panels.js 필터 그래프와 같은 법칙)
const FFT_GAIN = 12;    // 분석기 FFT(블랙만 창, 1/N)의 크기 손실을 되돌려 전체 크기 사인 ≈ 0 dB
const ZERO_AT = 0.2;    // 0 dB 선: 그리기 영역 위에서 20 %
const COLUMN = 3;       // 성분 면의 가로 칸 폭(px)
const FALL_DB = 60;     // 성분 면이 내려오는 빠르기(dB/초)
const QUIET = DB_FLOOR - 10; // 소리 없음(바닥 아래)
const FREQ_TICKS = [[100, '100Hz'], [1000, '1kHz'], [10000, '10kHz']];
const MINOR_TICKS = [50, 200, 500, 2000, 5000];
const clamp01 = v => Math.min(1, Math.max(0, v));

// 작은 이름표: 바탕을 깔아 성분 면 위에서도 읽힌다.
function chip(ctx, p, value, x, y, align = 'left') {
  const w = Math.ceil(textWidth(ctx, p, value, { size: 11, weight: '700' })) + 8, h = 16;
  const left = Math.round(align === 'right' ? x - w : x);
  ctx.fillStyle = p.bg; ctx.fillRect(left, Math.round(y - h / 2), w, h);
  text(ctx, p, value, left + 4, y + 1, { size: 11, weight: '700', color: p.text, baseline: 'middle' });
}

// ------------------------------------------------------------------ 1. 높은 성분 + 필터 곡선

export function createSpectrum(canvas, {
  analyser = null, reduced = false, values = null, curve = true, editable = false,
  onCutoff = null, limits = null, padX = 0, axisWords = ['낮은 소리', '높은 소리']
} = {}) {
  let isReduced = reducedMotion(reduced);
  let source = analyser;
  const read = typeof values === 'function' ? values : null;
  const [minHz, maxHz] = Array.isArray(limits) && limits.length === 2 ? limits : [20, 20000];
  let running = false, timer = 0, masked = null, marks = [], grabOn = false;
  let freq = null, levels = null, lo = null, hi = null, frac = null, mapKey = '';
  let sounding = false, idlePainted = false, lastT = 0;
  const node = () => (typeof source === 'function' ? source() : source);
  const s = surface(canvas, () => paint(), '높은 성분: 소리를 내면 성분이 보여요');
  const ticker = createTicker(t => {
    if (!running) return false;
    const dt = lastT ? Math.min(100, t - lastT) : 16;
    lastT = t;
    capture(dt);
    // 소리가 없는 동안에는 같은 그림(곡선·눈금)을 다시 그리지 않는다.
    if (sounding || !idlePainted) paint();
    return true;
  });

  // 가로축 = filter_frequency 파라미터의 정규화 축(같은 폭의 손잡이 위치와 꺾이는 점 x가 같다).
  const layout = () => {
    const { width: w, height: h } = s.state;
    const left = padX, right = Math.max(padX + 1, w - padX), top = 6, bottom = h - 20;
    const zero = top + (bottom - top) * ZERO_AT;
    return {
      left, right, top, bottom, zero,
      x: hz => left + normalize(CUT, hz) * (right - left),
      hz: x => denormalize(CUT, (x - left) / (right - left)),
      y: db => (db >= 0
        ? zero - (zero - top) * clamp01(Math.log1p(db / 3) / Math.log1p(DB_BOOST / 3))
        : zero + (bottom - zero) * clamp01(db / DB_FLOOR))
    };
  };

  const point = editable && read ? createDragPoint(s, canvas, {
    label: HANDLE_NAMES[CUT], min: minHz, max: maxHz,
    value: () => read()?.filter_frequency ?? NaN,
    toPos: hz => normalize(CUT, hz), fromPos: q => denormalize(CUT, q),
    toX: hz => layout().x(hz), fromX: x => layout().hz(x),
    format: hz => formatValue(CUT, hz),
    emit: (hz, phase) => onCutoff?.(hz, phase),
    changed: () => { idlePainted = false; if (!ticker.running) paint(); }
  }) : null;

  // 로그 축의 칸마다 FFT 칸(bin) 범위: 칸 안에 bin이 있으면 그 최댓값, 없으면(낮은 쪽) 이웃 두 bin 사이 보간.
  function buildMap(cols, n, rate, key) {
    const binHz = rate / (2 * n);
    const bin = b => Math.max(1, Math.min(n - 1, b));
    lo = new Int32Array(cols); hi = new Int32Array(cols); frac = new Float32Array(cols);
    levels = new Float32Array(cols).fill(QUIET);
    for (let c = 0; c < cols; c++) {
      const b0 = Math.ceil(denormalize(CUT, c / cols) / binHz), b1 = Math.floor(denormalize(CUT, (c + 1) / cols) / binHz);
      if (b1 >= b0) { lo[c] = bin(b0); hi[c] = bin(b1); frac[c] = -1; }
      else {
        const b = denormalize(CUT, (c + 0.5) / cols) / binHz, f = Math.floor(b);
        lo[c] = bin(f); hi[c] = bin(f + 1); frac[c] = b - f;
      }
    }
    mapKey = key;
  }

  function capture(dt, instant = isReduced) {
    const a = node();
    if (!a || masked != null) { sounding = false; return; } // 가린 동안에는 분석기를 읽지 않는다.
    const n = a.frequencyBinCount || (a.fftSize >> 1) || 0;
    if (!n) { sounding = false; return; }
    if (!freq || freq.length !== n) freq = new Float32Array(n);
    a.getFloatFrequencyData(freq); // fftSize는 바꾸지 않고 읽기만
    const L = layout();
    const cols = Math.max(16, Math.round((L.right - L.left) / COLUMN));
    const rate = a.context?.sampleRate || 48000;
    const key = cols + '|' + n + '|' + rate;
    if (key !== mapKey) buildMap(cols, n, rate, key);
    const fall = instant ? Infinity : FALL_DB * dt / 1000;
    let any = false;
    for (let c = 0; c < cols; c++) {
      let raw;
      if (frac[c] < 0) { raw = -Infinity; for (let b = lo[c]; b <= hi[c]; b++) if (freq[b] > raw) raw = freq[b]; }
      else raw = freq[lo[c]] + (freq[hi[c]] - freq[lo[c]]) * frac[c];
      raw = Number.isFinite(raw) ? raw + FFT_GAIN : QUIET;
      const prev = levels[c];
      levels[c] = raw >= prev ? prev + (raw - prev) * (instant ? 1 : 0.6) : Math.max(raw, prev - fall);
      if (levels[c] > DB_FLOOR + 2) any = true;
    }
    sounding = any;
  }

  function grid(ctx, L, p) {
    ctx.lineWidth = 1; ctx.strokeStyle = p.grid; ctx.setLineDash([]);
    ctx.beginPath();
    for (const [hz] of FREQ_TICKS) { const x = Math.round(L.x(hz)) + 0.5; ctx.moveTo(x, L.top); ctx.lineTo(x, L.bottom); }
    const z = Math.round(L.zero) + 0.5;
    ctx.moveTo(L.left, z); ctx.lineTo(L.right, z);
    ctx.stroke();
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    for (const hz of MINOR_TICKS) { const x = Math.round(L.x(hz)) + 0.5; ctx.moveTo(x, L.top); ctx.lineTo(x, L.bottom); }
    const y40 = Math.round(L.y(-40)) + 0.5;
    ctx.moveTo(L.left, y40); ctx.lineTo(L.right, y40);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = p.line;
    ctx.beginPath(); ctx.moveTo(L.left, Math.round(L.bottom) + 0.5); ctx.lineTo(L.right, Math.round(L.bottom) + 0.5); ctx.stroke();
  }

  function axisLabels(ctx, L, p, h) {
    const y = h - 6;
    const taken = [];
    if (axisWords?.[0]) { const tw = textWidth(ctx, p, axisWords[0], { size: 11 }); text(ctx, p, axisWords[0], L.left, y, { size: 11 }); taken.push([L.left, L.left + tw]); }
    if (axisWords?.[1]) { const tw = textWidth(ctx, p, axisWords[1], { size: 11 }); text(ctx, p, axisWords[1], L.right, y, { size: 11, align: 'right' }); taken.push([L.right - tw, L.right]); }
    for (const [hz, label] of FREQ_TICKS) {
      const x = L.x(hz), tw = textWidth(ctx, p, label, { size: 11, mono: true });
      const a = x - tw / 2 - 6, b = x + tw / 2 + 6;
      if (taken.some(([l, r]) => a < r && b > l)) continue;
      text(ctx, p, label, x, y, { size: 11, align: 'center', mono: true });
    }
  }

  function paint() {
    const ctx = s.begin();
    if (!ctx) { point?.hide(); return; }
    const { height: h, palette: p } = s.state;
    if (masked != null) {
      drawMask(ctx, s, masked);
      point?.hide();
      s.setLabel(`높은 성분: ${masked}라서 그래프를 가렸어요`);
      idlePainted = true;
      return;
    }
    const L = layout();
    grid(ctx, L, p);
    const v = read?.();
    const cutoff = point?.value ?? v?.filter_frequency;
    const res = Number.isFinite(v?.filter_resonance) ? v.filter_resonance : 0;
    const hasCurve = curve && Number.isFinite(cutoff);
    const rate = node()?.context?.sampleRate || 48000;
    const grabbed = grabOn || !!point?.engaged;
    let pts = null;
    if (hasCurve) {
      pts = [];
      for (let x = L.left; x <= L.right + 0.01; x += 2) pts.push(x, L.y(20 * Math.log10(filterMagnitude(L.hz(x), cutoff, res, rate))));
      // 지나가는 쪽(곡선 아래)은 깎기 색으로 옅게.
      ctx.beginPath(); ctx.moveTo(L.left, L.bottom);
      for (let i = 0; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.lineTo(L.right, L.bottom); ctx.closePath();
      ctx.fillStyle = withAlpha(p.filter, 0.08); ctx.fill();
    }
    // 재료가 만든 성분(실시간 FFT, 시간 평활).
    if (sounding && levels) {
      const cols = levels.length, cw = (L.right - L.left) / cols;
      ctx.beginPath(); ctx.moveTo(L.left, L.bottom);
      for (let c = 0; c < cols; c++) ctx.lineTo(L.left + (c + 0.5) * cw, L.y(Math.max(DB_FLOOR, Math.min(DB_BOOST, levels[c]))));
      ctx.lineTo(L.right, L.bottom); ctx.closePath();
      ctx.fillStyle = withAlpha(p.scope, 0.32); ctx.fill();
      ctx.beginPath();
      for (let c = 0; c < cols; c++) { const x = L.left + (c + 0.5) * cw, y = L.y(Math.max(DB_FLOOR, Math.min(DB_BOOST, levels[c]))); if (c) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.strokeStyle = p.scope; ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.stroke();
    }
    let xc = 0, yc = 0;
    if (hasCurve) {
      xc = L.x(cutoff);
      yc = L.y(20 * Math.log10(filterMagnitude(cutoff, cutoff, res, rate)));
      // 깎이는 쪽(꺾이는 점 오른쪽, 곡선 위)은 어둡게 덮는다.
      ctx.beginPath(); ctx.moveTo(xc, L.top); ctx.lineTo(xc, yc);
      for (let i = 0; i < pts.length; i += 2) if (pts[i] > xc) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.lineTo(L.right, L.top); ctx.closePath();
      ctx.fillStyle = withAlpha(p.bg, 0.62); ctx.fill();
    }
    // 표(A/B·목표 위치): 세로 점선.
    for (const m of marks) {
      const x = Math.round(L.x(m.hz)) + 0.5;
      ctx.setLineDash(m.kind === 'b' ? [2, 3] : m.kind === 'target' ? [9, 4] : [6, 4]);
      ctx.strokeStyle = p.target; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x, L.top); ctx.lineTo(x, L.bottom); ctx.stroke();
      ctx.setLineDash([]);
      if (m.label) chip(ctx, p, String(m.label), x > L.right - 60 ? x - 3 : x + 3, L.top + 9, x > L.right - 60 ? 'right' : 'left');
    }
    if (hasCurve) {
      ctx.strokeStyle = p.filter; ctx.lineWidth = grabbed ? 4 : 2; ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i < pts.length; i += 2) { if (i) ctx.lineTo(pts[i], pts[i + 1]); else ctx.moveTo(pts[i], pts[i + 1]); }
      ctx.stroke();
      pointMark(ctx, p, xc, yc, p.filter, grabbed);
      if (grabbed) tag(ctx, s, formatValue(CUT, cutoff), xc, yc - 22, { color: p.filter });
      point?.place(xc, yc);
    } else point?.hide();
    axisLabels(ctx, L, p, h);
    const parts = ['높은 성분'];
    if (hasCurve) parts.push(`깎는 위치 ${formatValue(CUT, cutoff)}, 그보다 높은 소리는 줄어들어요`);
    parts.push(sounding ? '지금 나는 소리의 성분이 보여요' : '지금은 소리가 없어요');
    const named = marks.map(m => m.label).filter(Boolean);
    if (named.length) parts.push('표 ' + named.join(', '));
    s.setLabel(parts.join('. '));
    idlePainted = !sounding;
  }

  const api = {
    start() {
      isReduced = reducedMotion(reduced);
      running = true;
      lastT = 0;
      clearTimeout(timer); timer = 0;
      if (isReduced) { ticker.stop(); timer = setTimeout(() => { timer = 0; if (running) api.snapshot(); }, 150); }
      else ticker.start();
    },
    stop() {
      running = false;
      ticker.stop();
      clearTimeout(timer); timer = 0;
      sounding = false;
      levels?.fill(QUIET);
      paint();
    },
    snapshot() { capture(16, true); paint(); return sounding; },
    setMask(on, label = '가린 소리') {
      masked = on ? String(label || '가린 소리') : null;
      sounding = false;
      levels?.fill(QUIET);
      paint();
      if (!masked && running && isReduced) api.snapshot();
    },
    // [{ hz, label, kind: 'a'|'b'|'target' }]
    setMarks(list) {
      marks = Array.isArray(list) ? list.filter(m => m && Number.isFinite(m.hz)) : [];
      idlePainted = false;
      if (!ticker.running) paint();
    },
    setGrab(on) { grabOn = !!on; idlePainted = false; if (!ticker.running) paint(); },
    sync() { idlePainted = false; if (!ticker.running) paint(); },
    // 실제 그리기 영역의 좌우 x(CSS px, 캔버스 왼쪽 기준): 손잡이 트랙을 여기에 맞춘다.
    axis() { const L = layout(); return { left: L.left, right: L.right }; },
    setAnalyser(node2) { source = node2 || null; freq = null; mapKey = ''; },
    destroy() {
      running = false;
      ticker.stop();
      clearTimeout(timer); timer = 0;
      point?.destroy();
      s.destroy();
    }
  };
  paint();
  return api;
}

// ------------------------------------------------------------------ 2. 재료 모양 표(정지 그림)

const GLYPH_NAMES = { pulse: '사각파', saw: '톱니파', noise: '잡음' };

// shape: 'pulse' | 'saw' | 'noise', width: 펄스 폭 0..1(0.5 = 반반, 엔진 펄스 폭 −1..1을 0..1로), cycles: 되풀이 수.
// 꺼진 색은 --viz-muted, 켜진 색은 --viz-scope. 밝은 면 위에 놓을 때는 장면 CSS가 캔버스에 --viz-muted를 다시 준다.
export function createWaveGlyph(canvas, { shape = 'pulse', width = 0.5, cycles = 2, active = false } = {}) {
  let kind = GLYPH_NAMES[shape] ? shape : 'pulse';
  let pw = Number.isFinite(width) ? clamp01(width) : 0.5;
  let on = !!active;
  const count = Math.max(1, Math.round(cycles) || 1);
  const s = surface(canvas, () => paint(), GLYPH_NAMES[kind] + ' 모양');

  function paint() {
    const ctx = s.begin();
    if (!ctx) return;
    const { width: w, height: h, palette: p } = s.state;
    const lw = on ? 2.5 : 1.5;
    const pad = Math.ceil(lw);
    const x0 = pad, x1 = w - pad, mid = h / 2, amp = Math.max(2, h / 2 - pad - 1);
    const hiY = mid - amp, loY = mid + amp, cw = (x1 - x0) / count;
    ctx.strokeStyle = on ? p.scope : p.muted; ctx.lineWidth = lw;
    ctx.lineJoin = 'miter'; ctx.lineCap = 'square'; ctx.setLineDash([]);
    ctx.beginPath();
    if (kind === 'pulse') {
      const duty = pulseDuty(pw * 2 - 1);
      ctx.moveTo(x0, loY);
      for (let k = 0; k < count; k++) {
        const xs = x0 + k * cw;
        ctx.lineTo(xs, hiY); ctx.lineTo(xs + duty * cw, hiY); ctx.lineTo(xs + duty * cw, loY); ctx.lineTo(xs + cw, loY);
      }
    } else if (kind === 'saw') {
      // 엔진과 같은 방향: −1에서 +1로 오르고 끝에서 떨어진다.
      ctx.moveTo(x0, loY);
      for (let k = 0; k < count; k++) { const xe = x0 + (k + 1) * cw; ctx.lineTo(xe, hiY); ctx.lineTo(xe, loY); }
    } else {
      const rng = noiseGenerator(0x2545f491); // 고정 시드: 매번 같은 그림
      const step = 2.5;
      for (let x = x0, i = 0; x <= x1 + 0.01; x += step, i++) {
        const y = mid - rng() * amp * 0.92;
        if (i) ctx.lineTo(Math.min(x, x1), y); else ctx.moveTo(x, y);
      }
    }
    ctx.stroke();
    const duty = Math.round(pulseDuty(pw * 2 - 1) * 100);
    s.setLabel(GLYPH_NAMES[kind] + ' 모양' + (kind === 'pulse' && Math.abs(pw - 0.5) > 0.005 ? `, 위쪽에 머무는 비율 ${duty}%` : '') + (on ? ', 지금 쓰는 재료' : ''));
  }

  const api = {
    setActive(v) { const next = !!v; if (next !== on) { on = next; paint(); } },
    setWidth(x) { const next = Number.isFinite(x) ? clamp01(x) : 0.5; if (next !== pw) { pw = next; paint(); } },
    setShape(name) { if (GLYPH_NAMES[name] && name !== kind) { kind = name; paint(); } },
    redraw() { paint(); },
    destroy() { s.destroy(); }
  };
  paint();
  return api;
}

// ------------------------------------------------------------------ 3. 크기 등불

// container(div)에 count개의 <span class="lamp">를 만들고, 재생 중 분석기 최고값(dBFS)을 켜진 칸 수로 바꿔 data-on을 단다.
// floor dBFS 이하 = 0칸, 0 dBFS = 모두. 켜진 칸 수가 바뀔 때만 DOM을 건드린다. 스타일은 장면 CSS(.lamp[data-on]).
export function createLevelLamps(container, { analyser = null, count = 12, reduced = false, floor = -48 } = {}) {
  const doc = container?.ownerDocument;
  const lamps = [];
  if (doc?.createElement) for (let i = 0; i < count; i++) { const el = doc.createElement('span'); el.className = 'lamp'; lamps.push(el); }
  if (lamps.length) container.append(...lamps);
  if (container?.setAttribute && !container.hasAttribute?.('role')) container.setAttribute('aria-hidden', 'true');
  let source = analyser, buf = null, lit = 0, level = -Infinity, lastT = 0, interval = 0, running = false;
  let isReduced = reducedMotion(reduced);
  const ticker = createTicker(t => { if (!running) return false; update(t); return true; });

  function peakDb() {
    const a = typeof source === 'function' ? source() : source;
    if (!a) return -Infinity;
    const n = a.fftSize || 2048;
    if (!buf || buf.length !== n) buf = new Float32Array(n);
    a.getFloatTimeDomainData(buf);
    let peak = 0;
    for (let i = 0; i < n; i++) { const v = Math.abs(buf[i]); if (v > peak) peak = v; }
    return peak > 0 ? 20 * Math.log10(peak) : -Infinity;
  }
  function show(n) {
    if (n === lit) return;
    const from = Math.min(n, lit), to = Math.max(n, lit);
    for (let i = from; i < to; i++) lamps[i]?.toggleAttribute('data-on', i < n);
    lit = n;
  }
  function update(t) {
    const dt = lastT ? Math.min(250, t - lastT) : 16;
    lastT = t;
    const db = peakDb();
    // 오를 때는 바로, 내릴 때는 30 dB/초로(깜빡임 방지). reduced는 그대로.
    level = db >= level || isReduced ? db : Math.max(db, level - 30 * dt / 1000);
    show(Number.isFinite(level) ? Math.max(0, Math.min(count, Math.round((level - floor) / -floor * count))) : 0);
  }

  const api = {
    start() {
      isReduced = reducedMotion(reduced);
      running = true;
      if (isReduced) {
        ticker.stop();
        if (!interval) interval = setInterval(() => { if (running) update(typeof performance !== 'undefined' ? performance.now() : Date.now()); }, 250);
      } else {
        clearInterval(interval); interval = 0;
        ticker.start();
      }
    },
    stop() {
      running = false;
      ticker.stop();
      clearInterval(interval); interval = 0;
      level = -Infinity; lastT = 0;
      show(0);
    },
    get lit() { return lit; },
    setAnalyser(node) { source = node || null; buf = null; },
    destroy() {
      api.stop();
      for (const el of lamps) el.remove();
      lamps.length = 0;
    }
  };
  return api;
}
