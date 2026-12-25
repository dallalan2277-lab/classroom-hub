// 오른손이 지나가는 길. 가운데 선이 줄이고, 손은 늘 고르게 오르내린다.
// 선을 지나는 순간이 치는 순간이다: 굵은 화살표 = 줄을 친다, 작은 고리 = 헛치기(지나가기만 한다)
import { h, s, icon, put, text } from './dom.js';
import { slotsOf } from '../data/patterns.js';

const H = 116, MID = 50, AMP = 27;

export function createWave({ onflip } = {}) {
  let pat = null, slots = [], beats = 4, W = 360;
  const svg = s('svg', { class: 'wave-svg', 'aria-hidden': 'true', preserveAspectRatio: 'none' });
  const road = s('path', { class: 'wave-road' }), line = s('line', { class: 'wave-line' });
  const dots = h('div', { class: 'wave-dots' }), nums = h('div', { class: 'wave-nums', 'aria-hidden': 'true' }), marks = h('div', { class: 'wave-marks', 'aria-hidden': 'true' });
  const hand = h('i', { class: 'wave-hand' });
  const el = h('div', { class: 'wave' }, svg, marks, dots, nums, hand);
  svg.append(line, road);
  const X = (b) => (b + 0.25) / (beats + 0) * 100 * (beats / (beats + 0.12));      // 박 → 가로 자리(%)
  // 박 자리에서 손의 높이(-1 위 ~ 1 아래)
  function yAt(b) {
    const n = slots.length; if (!n) return 0;
    let k = n - 1; b = ((b % beats) + beats) % beats;
    for (let i = 0; i < n; i++) if (slots[i].beat <= b + 1e-6) k = i; else break;
    const a = slots[k], u = Math.min(1, (b - a.beat) / a.len);
    return (a.down ? 1 : -1) * Math.sin(Math.PI * u);
  }
  function set(p) {
    pat = p; slots = slotsOf(p); beats = p.beats; drop();
    svg.setAttribute('viewBox', `0 0 100 ${H}`);
    let d = ''; const N = beats * 24;
    for (let i = -6; i <= N; i++) { const b = i / 24; d += `${d ? 'L' : 'M'}${X(b).toFixed(2)} ${(MID + yAt(b) * AMP).toFixed(2)}`; }
    road.setAttribute('d', d);
    for (const [k, v] of Object.entries({ x1: 0, x2: 100, y1: MID, y2: MID })) line.setAttribute(k, v);
    const tight = slots.length > 10;
    el.classList.toggle('is-tight', tight);
    put(dots, slots.map((sl, k) => {
      const kind = sl.cut ? '컷' : sl.hit ? (sl.down ? '내려치기' : '올려치기') : '헛치기';
      const b = h('button', { type: 'button', class: `hit ${sl.hit ? 'is-hit' : 'is-air'} ${sl.cut ? 'is-cut' : ''} ${sl.down ? 'is-down' : 'is-up'}`, style: { left: `${X(sl.beat)}%`, top: `${MID}px` }, 'aria-label': `${Math.floor(sl.beat) + 1}박${sl.beat % 1 ? ' 뒤' : ''} ${kind}`, onclick: () => onflip?.(k) }, sl.hit ? icon(sl.cut ? 'close' : sl.down ? 'down' : 'up') : h('i', { class: 'ring' }));
      return b;
    }));
    put(nums, Array.from({ length: beats }, (_, i) => h('span', { style: { left: `${X(i)}%` } }, i + 1)));
    put(marks);
    at(null);
  }
  // 손 점은 한 마디 길을 통째로 맡겨 움직인다(3D가 밀리는 기기에서도 고르게). 소리 시계와 벌어지면 다시 맞춘다
  let run = null;
  const where = (b) => `translate(${(X(b) / 100 * W).toFixed(1)}px, ${(MID + yAt(b) * AMP).toFixed(1)}px)`;
  const drop = () => { run?.cancel(); run = null; };
  function ride(b, bpm) {
    if (!hand.animate || !bpm) { hand.style.transform = where(b); return; }
    if (!run) run = hand.animate(Array.from({ length: beats * 24 + 1 }, (_, i) => ({ transform: where(i / 24) })), { duration: beats * 1000, iterations: Infinity });
    if (run.playbackRate !== bpm / 60) run.playbackRate = bpm / 60;
    const len = beats * 1000; let off = (b * 1000 - (run.currentTime || 0)) % len; if (off > len / 2) off -= len; else if (off < -len / 2) off += len;
    if (Math.abs(off) > 20 * bpm / 60) run.currentTime = (((b % beats) + beats) % beats) * 1000;
  }
  let lit = -1;
  function at(b, bpm) {
    if (b == null) { drop(); hand.style.opacity = 0; if (lit >= 0) dots.children[lit]?.classList.remove('is-lit'); lit = -1; return; }
    b = ((b % beats) + beats) % beats; hand.style.opacity = 1;
    ride(b, bpm);
    let k = slots.length - 1; for (let i = 0; i < slots.length; i++) if (slots[i].beat <= b) k = i; else break;
    if (k !== lit) { dots.children[lit]?.classList.remove('is-lit'); lit = k; dots.children[k]?.classList.add('is-lit'); }
  }
  // 내가 친 자리: hits [{ slot(칸 번호), d(초, 음수 빠름) }]
  function scatter(hits, bpm) { put(marks, hits.map((m) => h('i', { class: 'mark', style: { left: `${X(slots[m.k].beat + m.d * bpm / 60)}%`, top: `${MID + 34}px` } }))); }
  new ResizeObserver(() => { if (el.clientWidth && el.clientWidth !== W) { W = el.clientWidth; drop(); } }).observe(el);
  return { el, set, at, scatter, get slots() { return slots; }, get beats() { return beats; }, get pattern() { return pat; }, setEditable(on) { for (const b of dots.children) b.disabled = !on; el.classList.toggle('is-edit', on); } };
}
// 목록에 쓰는 작은 표기
export function miniPattern(p) {
  return h('span', { class: 'mini', 'aria-hidden': 'true' }, slotsOf(p).map((sl) => h('i', { class: `${sl.hit ? 'on' : 'off'} ${Number.isInteger(sl.beat) ? 'beat' : ''}` }, sl.hit ? icon(sl.cut ? 'close' : sl.down ? 'down' : 'up') : null)));
}
