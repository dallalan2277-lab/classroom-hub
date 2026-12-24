// 도트 화면(LCD)과 '살아 있는 눈금'. 눈금 = 그래프 = 손잡이:
// 가로 자리마다 그 값의 모습이 그려져 있고, 꺾이는 점을 손가락으로 끈다. 글쇠로는 안에 든 range 입력을 쓴다.
import { filterMagnitude } from '../../audio/synth-dsp.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const SHADE = [.16, .34, .62, 1];   // 점의 밝기 네 단계
const hash = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };   // 늘 같은 자리에 흩어진 점(잡음)

class Lcd {
  constructor(canvas) { this.canvas = canvas; this.g = canvas.getContext('2d'); this.w = 0; }
  // 그릴 준비. 자리가 아직 없으면(숨은 화면) false.
  begin(color, pitch) {
    const c = this.canvas, dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr), P = Math.max(2, Math.round(pitch * dpr));
    if (!W || !H) return false;
    if (W !== this.w || H !== this.h || P !== this.p) {
      this.w = c.width = W; this.h = c.height = H; this.p = P;
      this.cols = Math.floor(W / P); this.rows = Math.floor(H / P);
      this.s = Math.max(1, P - Math.max(1, Math.round(P / 3.2)));
      // 꺼진 점들의 바탕은 한 번만 그려 둔다.
      this.off = document.createElement('canvas'); this.off.width = W; this.off.height = H;
      const g = this.off.getContext('2d');
      g.fillStyle = '#08080a'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.055)';
      for (let y = 0; y < this.rows; y++) for (let x = 0; x < this.cols; x++) g.fillRect(x * P, y * P, this.s, this.s);
      this.lit = new Uint8Array(this.cols * this.rows);
    }
    this.lit.fill(0); this.color = color;
    return true;
  }
  dot(x, y, shade = 4) {
    x |= 0; y |= 0;
    if (x < 0 || y < 0 || x >= this.cols || y >= this.rows) return;
    const i = y * this.cols + x;
    if (this.lit[i] < shade) this.lit[i] = shade;
  }
  span(x, a, b, shade = 4) {
    if (a > b) [a, b] = [b, a];
    for (let y = Math.round(a); y <= Math.round(b); y++) this.dot(x, y, shade);
  }
  end() {
    const { g, p, s, cols, lit } = this;
    g.globalAlpha = 1; g.drawImage(this.off, 0, 0); g.fillStyle = this.color;
    for (let k = 1; k <= 4; k++) {
      g.globalAlpha = SHADE[k - 1];
      for (let i = 0; i < lit.length; i++) if (lit[i] === k) g.fillRect(i % cols * p, (i / cols | 0) * p, s, s);
    }
    g.globalAlpha = 1;
  }
}

export const GRAPH = {
  // 필터 곡선 + 이 소리의 배음 막대. 꺾이는 점이 손잡이다.
  filter(lcd, pos, ruler) {
    const cut = ruler.value(pos), top = 5, H = lcd.rows - 6;
    const Y = db => top + clamp(-db / 48) * H, hzAt = x => ruler.value(x / (lcd.cols - 1));
    for (let n = 1; n < 60; n++) {
      const x = ruler.pos(196 * n) * (lcd.cols - 1);
      if (x > lcd.cols) break;
      const db = 20 * Math.log10(filterMagnitude(196 * n, cut, 0) / n ** .5 + 1e-6);
      if (db > -46) for (let y = lcd.rows - 1; y >= Y(db); y--) lcd.dot(x, y, y % 2 ? (ruler.lit ? 4 : 3) : ruler.lit > 2 ? 3 : 2);
    }
    let last = null;
    for (let x = 0; x < lcd.cols; x++) {
      const y = Y(20 * Math.log10(filterMagnitude(hzAt(x), cut, 0) + 1e-6));
      if (last !== null) lcd.span(x, last, y, 4); else lcd.dot(x, y, 4);
      lcd.dot(x, y + 1, 3); last = y;
    }
  },
  // 시작 시간: 0에서 가장 커질 때까지 올라가는 길
  attack(lcd, pos) {
    const X = pos * (lcd.cols - 1), top = 5, bot = lcd.rows - 2;
    let last = bot;
    for (let x = 0; x < lcd.cols; x++) {
      const y = bot - (x >= X ? 1 : (x / X) ** .75) * (bot - top), on = x <= X;
      lcd.span(x, last, y, 4); last = y;
      for (let k = Math.ceil(y) + 1; k <= bot; k++) if ((k + x) % (on ? 2 : 4) === 0) lcd.dot(x, k, on ? 3 : 1);
    }
  },
  // 디케이: 꼭대기에서 누르고 있는 동안의 크기까지 줄어든다. 서스테인: 그 크기 자체.
  decay(lcd, pos) {
    const X = Math.max(1, pos * (lcd.cols - 1)), top = 5, bot = lcd.rows - 2, rest = .58, end = Math.exp(-3.4);
    let last = top;
    for (let x = 0; x < lcd.cols; x++) {
      const fall = x >= X ? 0 : (Math.exp(-3.4 * x / X) - end) / (1 - end), y = top + (1 - fall) * rest * (bot - top), on = x <= X;
      lcd.span(x, last, y, on ? 4 : 2); last = y;
      for (let k = Math.ceil(y) + 1; k <= bot; k++) if ((k + x) % (on ? 2 : 4) === 0) lcd.dot(x, k, on ? 3 : 1);
    }
  },
  sustain(lcd, pos) {
    const X = pos * (lcd.cols - 1), top = 5, bot = lcd.rows - 2;
    for (let x = 0; x < lcd.cols; x++) {
      const y = Math.round(bot - x / (lcd.cols - 1) * (bot - top)), on = x <= X;
      lcd.dot(x, y, on ? 4 : 2);
      for (let k = y + 1; k <= bot; k++) if ((k + x) % (on ? 2 : 4) === 0) lcd.dot(x, k, on ? 3 : 1);
    }
  },
  // 여운: 손을 뗀 뒤 사라질 때까지 내려가는 길
  release(lcd, pos) {
    const X = Math.max(1, pos * (lcd.cols - 1)), top = 5, bot = lcd.rows - 2, end = Math.exp(-3.4);
    let last = top;
    for (let x = 0; x < lcd.cols; x++) {
      const y = bot - (x >= X ? 0 : (Math.exp(-3.4 * x / X) - end) / (1 - end)) * (bot - top);
      lcd.span(x, last, y, x <= X ? 4 : 2); last = y;
      for (let k = Math.ceil(y) + 1; k < bot; k++) if ((k + x) % 2 === 0) lcd.dot(x, k, 3);
    }
  },
  // 빠르기: 오른쪽으로 갈수록 촘촘한 물결
  rate(lcd, pos) {
    const X = pos * (lcd.cols - 1), mid = (lcd.rows - 1) / 2, A = lcd.rows * .34, f0 = 1.1 / lcd.cols, f1 = 1 / 5;
    let turn = 0, last = mid;
    for (let x = 0; x < lcd.cols; x++) {
      turn += 2 * Math.PI * f0 * (f1 / f0) ** (x / lcd.cols);
      const y = mid - Math.sin(turn) * A;
      lcd.span(x, last, y, x <= X ? 4 : 1); last = y;
    }
  },
  // 움직이는 폭: 오른쪽으로 갈수록 위아래로 벌어지는 쐐기
  depth(lcd, pos) {
    const X = pos * (lcd.cols - 1), mid = (lcd.rows - 1) / 2;
    for (let x = 0; x < lcd.cols; x++) {
      const h = x / (lcd.cols - 1) * (mid - 3), on = x <= X;
      if (x % 3 === 0) lcd.span(x, mid - h, mid + h, on ? 3 : 1);
      lcd.dot(x, mid - h, on ? 4 : 2); lcd.dot(x, mid + h, on ? 4 : 2);
    }
  },
  // 음높이: 왼쪽 아래에서 오른쪽 위로 올라가는 길. 가운데가 원래 음이다
  slope(lcd, pos) {
    const X = pos * (lcd.cols - 1), top = 5, bot = lcd.rows - 3, mid = (top + bot) / 2, C = (lcd.cols - 1) / 2;
    for (let x = 0; x < lcd.cols; x++) {
      const y = bot - x / (lcd.cols - 1) * (bot - top), on = x >= Math.min(X, C) && x <= Math.max(X, C);
      if (x % 4 === 0) lcd.dot(x, mid, 2);
      lcd.span(x, y, y + 1, on ? 4 : 2);
      if (on) for (let k = Math.min(y, mid); k <= Math.max(y, mid); k++) if ((Math.round(k) + x) % 2 === 0) lcd.dot(x, k, 3);
    }
  },
  // 재료의 양: 그 재료의 물결(shape)이 오른쪽으로 갈수록 커진다
  amount(lcd, pos, { shape }) {
    const X = pos * (lcd.cols - 1), mid = (lcd.rows - 1) / 2, wave = Math.max(8, Math.round(lcd.cols / 5));
    let last = mid;
    for (let x = 0; x < lcd.cols; x++) {
      const A = x / (lcd.cols - 1) * (mid - 3), on = x <= X ? 4 : 1, f = x % wave / wave;
      if (shape === 'noise') { for (let n = 0; n < 5; n++) lcd.dot(x, mid + (hash(x * 7 + n * 31) * 2 - 1) * A, on); continue; }
      const y = mid - (shape === 'pulse' ? f < .5 ? 1 : -1 : 2 * f - 1) * A;
      lcd.span(x, last, y, on); last = y;
    }
  }
};

let uid = 0;
export class Ruler {
  // spec: { param, label, graph, shape, min, max, log, pow, ends:[왼쪽, 오른쪽], text(값) }
  // on: { grab(손가락으로 잡음), move, drop(ruler, 끊겼는지), nudge(글쇠) }
  constructor(spec, on) {
    Object.assign(this, spec);
    const id = 'ls-dial-' + ++uid, el = this.el = document.createElement('div');
    el.className = 'ls-ruler';
    el.innerHTML = `<div class="ls-cap"><label for="${id}"></label><output for="${id}"></output></div>`
      + `<div class="ls-glass"><canvas aria-hidden="true"></canvas><i class="ls-hand" aria-hidden="true"></i><input id="${id}" type="range" min="0" max="1000" step="20"></div>`
      + '<div class="ls-ends" aria-hidden="true"><span></span><span></span></div>';
    el.querySelector('label').textContent = spec.label;
    el.querySelectorAll('.ls-ends span').forEach((span, i) => { span.textContent = spec.ends[i]; });
    this.lcd = new Lcd(el.querySelector('canvas'));
    this.glass = el.querySelector('.ls-glass'); this.hand = el.querySelector('.ls-hand');
    this.input = el.querySelector('input'); this.out = el.querySelector('output');
    this.at = 0;

    let mine = null;
    const move = e => {
      const box = this.glass.getBoundingClientRect();
      this.put(clamp((e.clientX - box.left) / box.width)); on.move?.(this);
    };
    const end = e => {
      if (e.pointerId !== mine) return;
      mine = null; el.classList.remove('held');
      on.drop?.(this, e.type === 'pointercancel' || e.type === 'lostpointercapture');
    };
    this.glass.addEventListener('pointerdown', e => {
      if (mine !== null || e.button) return;
      e.preventDefault(); mine = e.pointerId; this.glass.setPointerCapture(mine);
      el.classList.add('held'); this.input.focus({ preventScroll: true });
      on.grab?.(this); move(e);
    });
    this.glass.addEventListener('pointermove', e => {
      if (e.pointerId !== mine) return;
      if (!e.buttons) return end(e);
      move(e);
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) this.glass.addEventListener(type, end);
    this.input.addEventListener('input', () => { this.put(this.input.value / 1000); on.nudge?.(this); });
  }
  value(pos) { return this.log ? this.min * (this.max / this.min) ** pos : this.min + (this.max - this.min) * pos ** (this.pow || 1); }
  pos(v) { return this.log ? Math.log(Math.max(1e-6, v) / this.min) / Math.log(this.max / this.min) : Math.max(0, (v - this.min) / (this.max - this.min)) ** (1 / (this.pow || 1)); }
  put(pos) {
    this.at = clamp(pos); const v = this.v = this.value(this.at), text = this.text(v);
    this.input.value = Math.round(this.at * 1000); this.input.setAttribute('aria-valuetext', text);
    if (this.out.textContent !== text) this.out.textContent = text;
  }
  show(v) { if (this.v === undefined || Math.abs(v - this.v) > 1e-6) this.put(this.pos(v)); }
  draw(color, pitch) {
    if (!this.lcd.begin(color, pitch)) return;
    GRAPH[this.graph](this.lcd, this.at, this); this.lcd.end();
    this.hand.style.left = this.at * 100 + '%';
  }
}
