// 도트 화면(LCD)과 '살아 있는 눈금'. 눈금 = 그래프 = 손잡이: 가로 자리마다 그 값의 모습이 그려져 있고, 꺾이는 점을 손가락으로 끈다.
import { filterMagnitude } from '../../../synth-guide/audio/synth-dsp.js';
const SHADE = [.16, .34, .62, 1];
export class Lcd {
  constructor(canvas) { this.canvas = canvas; this.g = canvas.getContext('2d'); this.w = 0; }
  begin(color, pitch) {
    const c = this.canvas, dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr), P = Math.max(2, Math.round(pitch * dpr));
    if (!W || !H) return false;
    if (W !== this.w || H !== this.h || P !== this.p) {
      this.w = c.width = W; this.h = c.height = H; this.p = P; this.cols = Math.floor(W / P); this.rows = Math.floor(H / P); this.s = Math.max(1, P - Math.max(1, Math.round(P / 3.2)));
      this.off = document.createElement('canvas'); this.off.width = W; this.off.height = H; const g = this.off.getContext('2d'); g.fillStyle = '#08080a'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.055)';
      for (let y = 0; y < this.rows; y++) for (let x = 0; x < this.cols; x++) g.fillRect(x * P, y * P, this.s, this.s);
      this.lit = new Uint8Array(this.cols * this.rows);
    }
    this.lit.fill(0); this.color = color; return true;
  }
  dot(x, y, a = 4) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.cols && y < this.rows) { const i = y * this.cols + x; if (this.lit[i] < a) this.lit[i] = a; } }
  span(x, a, b, s = 4) { if (a > b) [a, b] = [b, a]; for (let y = Math.round(a); y <= Math.round(b); y++) this.dot(x, y, s); }
  // color가 여럿이면 가로로 나눠 칠한다.
  end() {
    const { g, p, s, cols, lit } = this, inks = [this.color].flat(); g.globalAlpha = 1; g.drawImage(this.off, 0, 0);
    for (let c = 0; c < inks.length; c++) { g.fillStyle = inks[c]; for (let k = 1; k <= 4; k++) { g.globalAlpha = SHADE[k - 1]; for (let i = 0; i < lit.length; i++) if (lit[i] === k && (inks.length === 1 || (i % cols * inks.length / cols | 0) === c)) g.fillRect(i % cols * p, (i / cols | 0) * p, s, s); } }
    g.globalAlpha = 1;
  }
}
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), hash = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
// 그림마다: x = 가로 자리(0..1), on = 손잡이 왼쪽(지금 값 안쪽)인지
export const GRAPH = {
  // 필터 곡선 + 이 소리의 배음 막대. 꺾이는 점이 손잡이다.
  filter(l, pos, r) {
    const cut = r.value(pos), top = 5, H = l.rows - 6, Y = db => top + clamp(-db / 48) * H, at = x => r.value(x / (l.cols - 1)); let last = null;
    for (let n = 1; n < 60; n++) { const x = r.pos(196 * n) * (l.cols - 1); if (x > l.cols) break; const db = 20 * Math.log10(filterMagnitude(196 * n, cut, 0) / n ** .5 + 1e-6); if (db > -46) for (let y = l.rows - 1; y >= Y(db); y -= 1) l.dot(x, y, y % 2 ? r.lit ? 4 : 3 : r.lit > 2 ? 3 : 2); }
    for (let x = 0; x < l.cols; x++) { const y = Y(20 * Math.log10(filterMagnitude(at(x), cut, 0) + 1e-6)); if (last !== null) l.span(x, last, y, 4); else l.dot(x, y, 4); l.dot(x, y + 1, 3); last = y; }
  },
  // 시작 시간: 0부터 가장 커질 때까지 올라가는 길
  attack(l, pos) {
    const X = Math.max(0, pos * (l.cols - 1)), top = 5, bot = l.rows - 2; let last = bot;
    for (let x = 0; x < l.cols; x++) { const v = x >= X ? 1 : (x / X) ** .75, y = bot - v * (bot - top); l.span(x, last, y, 4); for (let k = Math.ceil(y) + 1; k <= bot; k++) if ((k + x) % (x <= X ? 2 : 4) === 0) l.dot(x, k, x <= X ? 3 : 1); last = y; }
  },
  // 여운: 손을 뗀 뒤 사라질 때까지 내려가는 길
  release(l, pos) {
    const X = Math.max(1, pos * (l.cols - 1)), top = 5, bot = l.rows - 2; let last = top;
    for (let x = 0; x < l.cols; x++) { const v = x >= X ? 0 : (Math.exp(-3.4 * x / X) - Math.exp(-3.4)) / (1 - Math.exp(-3.4)), y = bot - v * (bot - top); l.span(x, last, y, x <= X ? 4 : 2); for (let k = Math.ceil(y) + 1; k < bot; k++) if ((k + x) % 2 === 0) l.dot(x, k, 3); last = y; }
  },
  // 빠르기: 오른쪽으로 갈수록 촘촘한 물결
  rate(l, pos) {
    const X = pos * (l.cols - 1), mid = (l.rows - 1) / 2, A = l.rows * .34; const f0 = 1.1 / l.cols, f1 = 1 / 5; let ph = 0, last = mid;
    for (let x = 0; x < l.cols; x++) { ph += 2 * Math.PI * f0 * (f1 / f0) ** (x / l.cols); const y = mid - Math.sin(ph) * A, on = x <= X; if (ph < 1e4) l.span(x, last, y, on ? 4 : 1); last = y; }
  },
  // 움직이는 폭: 오른쪽으로 갈수록 위아래로 벌어지는 쐐기
  depth(l, pos) {
    const X = pos * (l.cols - 1), mid = (l.rows - 1) / 2;
    for (let x = 0; x < l.cols; x++) { const h = x / (l.cols - 1) * (mid - 3), on = x <= X; if (x % 3 === 0) l.span(x, mid - h, mid + h, on ? 3 : 1); l.dot(x, mid - h, on ? 4 : 2); l.dot(x, mid + h, on ? 4 : 2); }
  },
  amount(l, pos, r) {
    const X = pos * (l.cols - 1), mid = (l.rows - 1) / 2, P = Math.max(8, Math.round(l.cols / 5)); let last = mid;
    for (let x = 0; x < l.cols; x++) {
      const A = x / (l.cols - 1) * (mid - 3), on = x <= X ? 4 : 1, f = x % P / P;
      if (r.shape === 'noise') { for (let n = 0; n < 5; n++) l.dot(x, mid + (hash(x * 7 + n * 31) * 2 - 1) * A, on); continue; }
      const y = mid - (r.shape === 'pulse' ? f < .5 ? 1 : -1 : 2 * f - 1) * A; l.span(x, last, y, on); last = y;
    }
  }
};
// 지금 나는 소리의 실제 파형. 소리가 없으면 곧은 점선 하나로 쉰다.
export function scope(lcd, colors, pitch, wave, level) {
  if (!lcd.begin(colors, pitch)) return; const mid = (lcd.rows - 1) / 2; let from = 0, last = mid;
  if (wave && level > .004) for (let i = 1; i < wave.length / 2; i++) if (wave[i - 1] <= 0 && wave[i] > 0) { from = i; break; }
  for (let x = 0; x < lcd.cols; x++) { const v = wave && level > .004 ? wave[Math.min(wave.length - 1, from + Math.round(x / lcd.cols * wave.length * .5))] : 0, y = mid - Math.max(-1, Math.min(1, v * 3.2)) * (mid - 1); if (v) lcd.span(x, last, y, 4); else if (x % 2 === 0) lcd.dot(x, mid, 3); last = y; }
  lcd.end();
}
let uid = 0;
export class Ruler {
  // spec: { param, label, graph, min, max, log, pow, ends:[왼, 오], text(v), step, shape }
  constructor(spec, on) {
    Object.assign(this, spec); const id = 'r' + ++uid, el = this.el = document.createElement('div'); el.className = 'ruler';
    el.innerHTML = `<div class="cap"><label for="${id}">${spec.label}</label><output for="${id}"></output></div><div class="glass"><canvas aria-hidden="true"></canvas><i class="hand" aria-hidden="true"></i><input id="${id}" type="range" min="0" max="1000" step="20"></div><div class="ends" aria-hidden="true"><span>${spec.ends[0]}</span><span>${spec.ends[1]}</span></div>`;
    this.lcd = new Lcd(el.querySelector('canvas')); this.glass = el.querySelector('.glass'); this.hand = el.querySelector('.hand'); this.input = el.querySelector('input'); this.out = el.querySelector('output'); this.at = 0;
    const move = e => { const b = this.glass.getBoundingClientRect(); this.put(clamp((e.clientX - b.left) / b.width)); on.move?.(this); }; let mine = null;
    const end = e => { if (e.pointerId !== mine) return; mine = null; el.classList.remove('held'); on.drop?.(this, e.type === 'pointercancel' || e.type === 'lostpointercapture'); };
    this.glass.addEventListener('pointerdown', e => { if (mine !== null || e.button) return; e.preventDefault(); mine = e.pointerId; this.glass.setPointerCapture(mine); el.classList.add('held'); this.input.focus({ preventScroll: true }); on.grab?.(this); move(e); });
    this.glass.addEventListener('pointermove', e => { if (e.pointerId !== mine) return; if (!e.buttons) return end(e); move(e); });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) this.glass.addEventListener(n, end);
    this.input.addEventListener('input', () => { this.put(this.input.value / 1000); on.nudge?.(this); });
  }
  value(pos) { return this.log ? this.min * (this.max / this.min) ** pos : this.min + (this.max - this.min) * pos ** (this.pow || 1); }
  pos(v) { return this.log ? Math.log(Math.max(1e-6, v) / this.min) / Math.log(this.max / this.min) : Math.max(0, (v - this.min) / (this.max - this.min)) ** (1 / (this.pow || 1)); }
  put(pos) { this.at = clamp(pos); const v = this.v = this.step ? Math.round(this.value(this.at) / this.step) * this.step : this.value(this.at), t = this.text(v); this.input.value = Math.round(this.at * 1000); this.input.setAttribute('aria-valuetext', t); if (this.out.textContent !== t) this.out.textContent = t; }
  show(v) { if (Math.abs(v - this.v) > 1e-6 || this.v === undefined) this.put(this.pos(v)); }
  draw(color, pitch) { if (!this.lcd.begin(color, pitch)) return; GRAPH[this.graph](this.lcd, this.at, this); this.lcd.end(); this.hand.style.left = this.at * 100 + '%'; }
}
