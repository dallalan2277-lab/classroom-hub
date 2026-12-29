// 결 위의 먹선: 멜로디, 재생 자리, 손이 잡은 곳. 결(field.js) 위에 얹은 얇은 2D 화면 하나에 그린다.
import * as M from './music.js';
import { CREAM } from './field.js';
import { picked } from './panel.js';
export const INK = '#16120d';
const TAU = Math.PI * 2;

export class Ink {
  constructor(canvas, A) { this.cv = canvas; this.g = canvas.getContext('2d'); this.A = A; }
  size(w, h, dpr) { this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * dpr); this.w = w; this.h = h; this.dpr = dpr; }
  X(t) { const v = this.A.view; return (t - v.t0) / (v.t1 - v.t0) * this.w; }
  Y(y) { const v = this.A.view; return this.h - (y - v.y0) / (v.y1 - v.y0) * this.h; }
  T(x) { const v = this.A.view; return v.t0 + x / this.w * (v.t1 - v.t0); }
  P(y) { const v = this.A.view; return v.y0 + (this.h - y) / this.h * (v.y1 - v.y0); }
  get step() { const v = this.A.view; return this.h / (v.y1 - v.y0); }      // 한 칸의 높이(px)
  thick(t) { return M.clamp(this.step * (.42 + .42 * M.dynAt(this.A.song, t)), 9, 30) * (this.fat || 1); }

  // 이어진 음 하나하나를 붓 자국처럼. v 0 = 먹색, 1 = 밝은색. 화음 밖에 있는 동안은 속이 빈다(소리 나는 중에 화음이 바뀌면 거기서부터)
  ribbon(L, v, { ghost = 0, head = null, raw = false } = {}) {
    const g = this.g, main = v ? CREAM : INK, edge = v ? INK : CREAM, w = this.w; if (!L.length) return;
    g.lineCap = 'round'; g.lineJoin = 'round';
    const seg = [];                                            // 끊기지 않고 이어지는 덩어리로 나눈다
    L.forEach((n, i) => { const p = L[i - 1], join = p && p.t + p.d === n.t && !n.hard; if (!join) seg.push([]); seg[seg.length - 1].push(n); });
    const path = (S, q) => {
      g.beginPath(); S.forEach((n, i) => { const x0 = this.X(n.t), x1 = this.X(n.t + n.d), y = this.Y(n.s), r = Math.min(this.thick(n.t) / 2, (x1 - x0) * .4), nx = S[i + 1], b = Math.min(12, (x1 - x0) * .4);
        if (!i) g.moveTo(x0 + r + 1, y); if (nx) { const X2 = this.X(nx.t + nx.d), c = Math.min(b, (X2 - x1) * .4), y2 = this.Y(nx.s); g.lineTo(x1 - b, y); g.bezierCurveTo(x1, y, x1, y2, x1 + c, y2); } else g.lineTo(Math.max(x0 + r + 1.01, x1 - r - 1.5), y); });
      g.stroke();
    };
    g.globalAlpha = ghost ? .5 : 1;
    for (const S of seg) { const z = S[S.length - 1]; if (this.X(z.t + z.d) < -30 || this.X(S[0].t) > w + 30) continue;
      const th = Math.min(this.thick(S[0].t), Math.max(7, Math.min(...S.map(n => this.X(n.d) - this.X(0))) * .92)); g.strokeStyle = edge; g.lineWidth = th + 5; path(S); g.strokeStyle = main; g.lineWidth = th; path(S);
      for (const n of S) { const x0 = this.X(n.t), x1 = this.X(n.t + n.d), y = this.Y(n.s), on = head != null && head >= n.t && head < n.t + n.d;
        if (on) { g.strokeStyle = edge; g.lineWidth = th + 11; g.beginPath(); g.moveTo(x0 + th / 2, y); g.lineTo(Math.max(x0 + th / 2 + .01, x1 - th / 2 - 1), y); g.stroke(); g.strokeStyle = main; g.lineWidth = th + 3; g.stroke(); }
        if (!this.A.lesson?.exam && (!n.ct || n.off != null)) { const a = n.off == null ? x0 + th * .62 : this.X(n.off) + th * .2, z = n.on == null ? x1 - th * .62 : this.X(n.on) - th * .2; g.strokeStyle = edge; g.lineWidth = Math.max(2.5, th * .42); g.beginPath(); g.moveTo(a, y); g.lineTo(Math.max(a + .01, z), y); g.stroke(); }
        if (this.A.opt.names && x1 - x0 > 16) { const s = M.solAt(n.s, this.A.comp.G.at(n.t), this.A.song.mode), f = M.clamp(th * .78, 12, 14), H = Math.max(th, f + 4); g.font = `700 ${f}px Wanted, sans-serif`; const tw = g.measureText(s).width, lx = x0 + Math.min(th * .5, Math.max(3, (x1 - x0 - tw) / 2)); if (!n.ct || H > th) { g.fillStyle = main; g.beginPath(); g.roundRect ? g.roundRect(lx - 4, y - H / 2, tw + 8, H, H / 2) : g.rect(lx - 4, y - H / 2, tw + 8, H); g.fill(); } g.fillStyle = edge; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, lx, y + f * .06); } }
    }
    g.globalAlpha = 1;
  }
  label(x, y, s, { size = 15, pad = 8, dark = true } = {}) {
    const g = this.g; g.font = `700 ${size}px Wanted, sans-serif`; const w = g.measureText(s).width + pad * 2, h = size + 12; x = M.clamp(x, w / 2 + 4, this.w - w / 2 - 4); y = M.clamp(y, h / 2 + 4, this.h - h / 2 - 4);
    g.fillStyle = dark ? INK : CREAM; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, y - h / 2, w, h, 7) : g.rect(x - w / 2, y - h / 2, w, h); g.fill(); g.fillStyle = dark ? CREAM : INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 1);
  }
  draw(head) {
    const g = this.g, A = this.A, s = A.song, c = A.comp, bt = M.barTicks(s), w = this.w, h = this.h; g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.clearRect(0, 0, w, h);
    // 마디 선과 박 눈금
    const a = Math.max(0, Math.floor(A.view.t0 / bt)), z = Math.min(s.bars, Math.ceil(A.view.t1 / bt));
    for (let b = a; b <= z && !this.plain; b++) { const x = Math.round(this.X(b * bt)) + .5; g.strokeStyle = 'rgba(22,18,13,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); if (b < z) for (let k = 1; k < s.beats; k++) { const q = this.X(b * bt + k * M.TICKS); g.strokeStyle = 'rgba(22,18,13,.55)'; g.beginPath(); g.moveTo(q, h); g.lineTo(q, h - 7); g.stroke(); } }
    this.box = this.grip = this.tail = null; const D = A.act; const active = A.sel != null && s.parts[A.sel];
    if (A.tool === 'pull') this.strands(D);
    // 멜로디: 둘째 성부 먼저
    const dim = A.tool === 'breath';
    for (const v of [1, 0]) this.ribbon(c.lead[v], v, { head, ghost: dim ? 1 : 0 });
    if (active && A.tool === 'draw' && !(D && (D.k === 'draw' || D.k === 'bow'))) this.mark(active);
    if (D && D.k === 'draw' && D.pts) { g.strokeStyle = CREAM; g.lineWidth = 2; g.setLineDash([1, 5]); g.lineCap = 'round'; g.beginPath(); D.pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](this.X(p[0]), this.Y(p[1]))); g.stroke(); g.setLineDash([]); }
    if (A.tool === 'draw' && A.cur && A.keys) { const x = this.X(A.cur.t), y = this.Y(A.cur.y); g.strokeStyle = CREAM; g.lineWidth = 5; g.strokeRect(x, y - 13, this.X(A.cur.t + A.cur.d) - x, 26); g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(x, y - 13, this.X(A.cur.t + A.cur.d) - x, 26); }
    if (A.tool === 'breath') this.edges();
    if (head != null) { const x = this.X(head); g.strokeStyle = CREAM; g.lineWidth = 5; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); }
    if (A.invite && A.tool === 'pull' && !D && head == null) { const t = A.invite.t, j = A.invite.j, k = c.G.idx(t), S = c.G.sp[k], q = A.focus; A.focus = null; const p = A.field.col(t), y = this.Y(M.at3(p, j)); g.beginPath(); for (let x = S.t0; x <= S.t1; x++) g[x === S.t0 ? 'moveTo' : 'lineTo'](this.X(x), this.Y(M.at3(A.field.col(x), j))); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 11; g.stroke(); g.strokeStyle = CREAM; g.lineWidth = 6; g.stroke(); this.label(this.X((S.t0 + S.t1) / 2), y - 34, M.solName(M.at3(c.G.b[k], j), S.c, s.mode) + ' 줄을 당겨요', { size: 17 }); A.focus = q; }
    // 지금 견주어 듣는 곡에서 달라진 곳
    if (A.mark && !this.plain) A.mark.forEach(([t0, t1], i) => { const x0 = this.X(t0) + 5, x1 = this.X(t1) - 5; if (x1 < 0 || x0 > w) return; g.beginPath(); g.moveTo(x0, 22); g.lineTo(x0, 9); g.lineTo(x1, 9); g.lineTo(x1, 22); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = CREAM; g.lineWidth = 9; g.stroke(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); if (!i || t0 >= A.view.t0) if (x1 - x0 > 76) this.label((Math.max(0, x0) + Math.min(w, x1)) / 2, 12, '달라진 곳', { size: 14 }); });
    if (D && D.tag) this.label(D.x, D.y - 46, D.tag, { size: 17 });
  }
  // 잡았거나 고른 줄
  strands(D) {
    const A = this.A, g = this.g, f = D && D.k === 'pull' ? D : A.focus || A.hover; if (!f || f.span == null) return; const S = A.comp.G.sp[f.span]; if (!S) return;
    const live = D && D.k === 'pull';
    for (let o = -2; o <= 3; o++) { const j = M.mod(f.j, 3) + o * 3, main = j === f.j; if (!main && !live) continue; g.beginPath(); for (let t = S.t0; t <= S.t1; t += 1) { const p = A.field.col(t); g[t === S.t0 ? 'moveTo' : 'lineTo'](this.X(t), this.Y(M.at3(p, j))); } g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = main ? 10 : 6; g.stroke(); g.strokeStyle = CREAM; g.lineWidth = main ? 5.5 : 3; g.stroke(); }
    // 이 칸으로 들어올 때 꺾이는 줄: 옆으로 끌면 늦게·일찍 오게 할 수 있다
    if (f.span && !(D && D.k === 'pull')) { const P = A.comp.G.b[f.span - 1], Q = A.comp.G.b[f.span], l = S.c.late || [0, 0, 0]; for (let j = -2; j < 5; j++) { const i = M.mod(j, 3); if (P[i] === Q[i]) continue; const x = this.X(S.t0 + l[i]), y = this.Y((M.at3(P, j) + M.at3(Q, j)) / 2); g.fillStyle = CREAM; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 6.5, 0, TAU); g.fill(); g.stroke(); } }
    if (!live && A.focus) { const t = (S.t0 + S.t1) / 2, y = this.Y(M.at3(A.field.col(t), f.j)); this.label(this.X(t), y, M.solName(M.at3(A.comp.G.b[f.span], f.j), S.c, A.song.mode), { size: 15 }); }
  }
  // 고른 조각: 테두리와 이어 놓기 손잡이, 같은 조각들은 점선
  mark(p) {
    const A = this.A, g = this.g, box = q => { const L = A.comp.lead[q.v].filter(n => n.p === q); if (!L.length) return null; const y = L.map(n => this.Y(n.s)), z = L[L.length - 1]; return { x0: this.X(q.t), x1: this.X(z.t + z.d), y0: Math.min(...y) - 24, y1: Math.max(...y) + 24, ye: this.Y(z.s) }; };
    const dash = (b, on) => { g.beginPath(); g.roundRect ? g.roundRect(b.x0 + 3, b.y0, b.x1 - b.x0 - 6, b.y1 - b.y0, 10) : g.rect(b.x0 + 3, b.y0, b.x1 - b.x0 - 6, b.y1 - b.y0); g.setLineDash([]); g.strokeStyle = INK; g.lineWidth = on ? 5 : 4; g.stroke(); g.setLineDash(on ? [] : [6, 7]); g.strokeStyle = CREAM; g.lineWidth = 2; g.stroke(); g.setLineDash([]); };
    for (const q of A.song.parts) if (q !== p && q.m === p.m) { const b = box(q); if (b) dash(b, false); }
    const b = box(p); if (!b) return; dash(b, true); this.box = b;
    const n = picked(A); if (n) { const x0 = this.X(n.t), x1 = this.X(n.t + n.d), y = this.Y(n.s), r = this.thick(n.t) / 2 + 6; g.beginPath(); g.roundRect ? g.roundRect(x0, y - r, x1 - x0, r * 2, r) : g.rect(x0, y - r, x1 - x0, r * 2); g.strokeStyle = CREAM; g.lineWidth = 6; g.stroke(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); }
    // 손잡이는 조각을 '고른' 다음에만, 그 끝이 화면에 보일 때만. 좁은 조각이면 음을 가리지 않게 위나 아래로 비킨다
    if (!A.hold) return; const small = b.x1 - b.x0 < 120, up = b.y0 > 46, gy = small ? (up ? b.y0 - 22 : b.y1 + 22) : (b.y0 + b.y1) / 2, mid = (b.x0 + b.x1) / 2, lone = b.x1 > 0 && b.x0 < this.w;
    if (small ? lone : b.x0 > -10 && b.x0 < this.w - 60) this.grab(this.grip = [M.clamp(small ? mid - 24 : b.x0 - 5, 24, this.w - 72), gy], 0);
    if (small ? lone : b.x1 > 60 && b.x1 < this.w + 10) this.grab(this.tail = [M.clamp(small ? mid + 24 : b.x1 + 5, 72, this.w - 24), gy], 1);
  }
  // 손잡이 그림: 0 옮기기(세 줄) · 1 이어 놓기(화살표)
  grab([x, y], tail) {
    const g = this.g; g.fillStyle = CREAM; g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, 19, 0, TAU); g.fill(); g.stroke(); g.lineWidth = 3; g.lineCap = g.lineJoin = 'round'; g.beginPath();
    if (!tail) { for (const d of [-5, 0, 5]) { g.moveTo(x - 7, y + d); g.lineTo(x + 7, y + d); } g.stroke(); return; }
    g.moveTo(x - 7, y); g.lineTo(x + 7, y); g.moveTo(x + 2, y - 6); g.lineTo(x + 8, y); g.lineTo(x + 2, y + 6); g.stroke();
  }
  edges() { const A = this.A, g = this.g, c = A.field.cur; for (const k of [10, 11]) { g.beginPath(); for (let q = 0; q < A.field.n; q += 2) { const x = this.X(q / 2), y = this.Y(c[q * 12 + k]); g[q ? 'lineTo' : 'moveTo'](x, y); } g.strokeStyle = CREAM; g.lineWidth = 7; g.stroke(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
    if (A.keys && A.cur) { const b = Math.floor(A.cur.t / M.TICKS) * M.TICKS, x = this.X(b), w = this.X(b + M.TICKS) - x; g.strokeStyle = CREAM; g.lineWidth = 7; g.strokeRect(x + 3, 4, w - 6, this.h - 8); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x + 3, 4, w - 6, this.h - 8); } }   // 자판으로 고른 박
}
