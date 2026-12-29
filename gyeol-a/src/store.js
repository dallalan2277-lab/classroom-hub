// 곡 보관: 지나온 길(되돌리기·견주기), 기기 저장, 주소에 담기. 서버로 보내는 것은 없다.
import * as M from './music.js';
const GRID = M.GRID;
const KEY = 'gyeol-a-v1', MAX = 120;
export class Store {
  constructor() { this.log = []; this.i = -1; }
  start(song, say) { this.log = [{ j: JSON.stringify(song), say, n: Date.now() }]; this.i = 0; }
  get song() { return JSON.parse(this.log[this.i].j); }
  // 바뀐 것이 없으면 남기지 않는다
  // 되돌리기로 온 자리에서 고치면 되돌린 것을 버리고, '자라온 길'에서 고른 옛 자리에서 고치면 뒤의 것도 모두 두고 맨 끝에 잇는다
  commit(song, say, fresh = false) { const j = JSON.stringify(song), o = this.log[this.i]; if (!fresh && o && o.j === j) return false; if (this.back && this.i < this.log.length - 1) this.log.push({ book: o.book || o.n, j: o.j, say: `이때로 돌아와서 다시: ${String(o.say || '').replace(/^이때로 돌아와서 다시: /, '')}`, n: Date.now() }); else this.log.length = this.i + 1; this.back = false; this.log.push({ book: fresh ? Date.now() : (o?.book || o?.n), j, say, n: Date.now() }); while (this.log.length > MAX) this.log.splice(1, 1); this.i = this.log.length - 1; this.save(); return true; }
  can(d) { return this.i + d >= 0 && this.i + d < this.log.length; }
  go(d) { if (!this.can(d)) return null; this.i += d; this.save(); return this.song; }
  to(i) { this.i = M.clamp(i, 0, this.log.length - 1); this.back = this.i < this.log.length - 1; this.save(); return this.song; }
  save() { const L = this.log.length, keep = this.log.map((x, k) => k).filter(k => !k || k === this.i || k >= L - 60);   // 처음, 지금, 마지막 60개
    try { localStorage.setItem(KEY, JSON.stringify({ i: keep.indexOf(this.i), back: this.back ? 1 : 0, log: keep.map(k => this.log[k]) })); this.full = false; } catch (e) { this.full = true; try { localStorage.setItem(KEY, JSON.stringify({ i: 0, log: [this.log[this.i]] })); } catch (_) { this.none = true; /* 저장이 막힌 기기 */ } } }
  load() { try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (!d || !Array.isArray(d.log) || !d.log.length) return null; const L = d.log.map(x => ({ j: JSON.stringify(clean(JSON.parse(x.j))), say: String(x.say || ''), n: +x.n || 0, book: +x.book || +x.n || 0 })); this.log = L; this.i = M.clamp(d.i | 0, 0, L.length - 1); this.back = !!d.back; return this.song; } catch (e) { return null; } }
}
/* 밖에서 온 곡(저장·주소)은 모양과 범위를 다시 확인한다 */
const int = (v, a, b, d) => (Number.isFinite(+v) ? M.clamp(Math.round(+v), a, b) : d);
export function clean(o) {
  const beats = o.beats === 3 ? 3 : 4, bars = int(o.bars, 2, 32, 8), s = M.blank({ beats, bars });
  s.title = String(o.title || '').slice(0, 40); s.tonic = int(o.tonic, -5, 6, 0); s.mode = o.mode ? 1 : 0; s.tempo = int(o.tempo, 50, 168, 92); s.pull = Number.isFinite(+o.pull) ? M.clamp(+o.pull, 0, 1) : .3; s.feel = int(o.feel, 0, 3, 0); s.drum = int(o.drum, 0, 3, 0); s.band = int(o.band, 0, 2, 0);
  const far = M.barTicks(s) - 2, cell = c => { const r = { h: int(c && c.h, M.H_MIN, M.H_MAX, 0) }; if (c && c.b != null) r.b = int(c.b, 0, 6, 0); if (c && Array.isArray(c.d) && c.d.length === 3) { const d = c.d.map(x => int(x, -1, 1, 0)), q = { h: r.h, d }; if (d.some(x => x) && [0, 1, 2].every(j => M.strandAt(q, j) < M.strandAt(q, j + 1))) r.d = d; } if (c && Array.isArray(c.late) && c.late.length === 3) { const l = c.late.map(x => int(x, -far, far, 0)); if (l.some(x => x)) r.late = l; } return r; };
  s.h = Array.from({ length: bars }, (_, b) => { const k = o.h && o.h[b]; return Array.isArray(k) && k.length ? k.slice(0, 2).map(cell) : [{ h: 0 }]; });
  { const L = M.spans(s); L.forEach(({ t0, t1, c }, k) => { if (!c.late) return; const P = L[k - 1], f = P ? Math.min(t1 - t0, P.t1 - P.t0) - 2 : 0; c.late = c.late.map(x => M.clamp(x, -f, f)); if (!P || !c.late.some(x => x) || !M.lateOk(P.c, c)) delete c.late; }); }   // 늦출 수 있는 가장 긴 길이는 edit.js의 setLate와 같다
  const end = M.total(s), ids = {};
  for (const [id, m] of Object.entries(o.motifs || {}).slice(0, 600)) { const n = int(m.n, 1, end, 0); if (!n || !Array.isArray(m.y)) continue; const y = Array.from({ length: n }, (_, k) => { const v = m.y[k]; return v == null || !Number.isFinite(+v) ? null : Math.round(M.clamp(+v, -12, 14) * GRID) / GRID; }); if (!y.some(v => v != null)) continue; const q = ids[id] = { n, y, cut: [...new Set((m.cut || []).map(x => int(x, 0, n - 1, 0)))].sort((a, b) => a - b), r: int(m.r, 0, M.RHY.length - 1, 0) }; if (m.dot) q.dot = 1; if (m.abs) q.abs = 1; if (m.g != null && Number.isFinite(+m.g)) q.g = M.clamp(+m.g, 0, 1); }
  s.parts = (Array.isArray(o.parts) ? o.parts : []).filter(p => p && ids[p.m] && p.t >= 0 && p.t < end).slice(0, 600).map(p => { const r = { m: p.m, v: p.v ? 1 : 0, t: int(p.t, 0, end - 1, 0) }; const d = int(p.dy, -14, 14, 0); if (d) r.dy = d; if (p.flip) r.flip = 1; if (p.rev) r.rev = 1; return r; });
  for (const p of s.parts) s.motifs[p.m] = ids[p.m];
  s.dyn = s.dyn.map((d, i) => { const v = o.dyn && +o.dyn[i]; return Number.isFinite(v) ? Math.round(M.clamp(v, 0, 1) * 20) / 20 : d; });
  return s;
}

/* ----- 주소에 담기: 비트를 모아 짧은 글로. 맨 앞은 판 번호, 맨 뒤는 검사 숫자 ----- */
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
class Out { constructor() { this.b = []; } w(v, n) { for (let i = n - 1; i >= 0; i--) this.b.push(v >> i & 1); return this; } u(v) { do { const c = v & 7; v >>= 3; this.w(v ? 1 : 0, 1).w(c, 3); } while (v); return this; } z(v) { return this.u(v < 0 ? -2 * v - 1 : 2 * v); } }
class In { constructor(b) { this.b = b; this.i = 0; } r(n) { let v = 0; while (n--) { if (this.i >= this.b.length) throw new Error('끊긴 주소'); v = v * 2 + this.b[this.i++]; } return v; } u() { let v = 0, k = 0, m; do { m = this.r(1); v += this.r(3) * 2 ** k; k += 3; } while (m && k < 24); return v; } z() { const v = this.u(); return v & 1 ? -(v + 1) / 2 : v / 2; } }
export function pack(s) {
  const o = new Out(); o.w(1, 4).w(s.beats === 3 ? 1 : 0, 1).w(s.bars, 6).w(s.tonic + 5, 4).w(s.mode, 1).w(s.tempo, 8).w(Math.round(s.pull * 10), 4).w(s.feel, 2).w(s.drum, 2).w(s.band, 2);
  const T = new TextEncoder().encode(s.title || '').slice(0, 120); o.w(T.length, 7); T.forEach(x => o.w(x, 8));
  let ph = 0; for (const b of s.h) { o.w(b.length - 1, 1); for (const c of b) { o.z(c.h - ph); ph = c.h; const x = (c.b != null) | (c.d ? 2 : 0) | (c.late ? 4 : 0); o.w(x ? 1 : 0, 1); if (x) { o.w(x, 3); if (x & 1) o.w(c.b, 3); if (x & 2) c.d.forEach(d => o.w(d + 1, 2)); if (x & 4) c.late.forEach(l => o.z(l)); } } }
  const ids = [...new Set(s.parts.map(p => p.m))]; o.u(ids.length);
  // 선은 1/8 줄 눈금으로 반올림해 앞 값과의 차이만 적는다(같은 값이 이어지면 이어진 개수)
  for (const id of ids) { const m = s.motifs[id]; o.u(m.n); o.w(m.r || 0, 4).w(m.dot ? 1 : 0, 1).w(m.abs ? 1 : 0, 1).w(m.g == null ? 15 : Math.round(m.g * 10), 4); const C = m.cut || []; o.u(C.length); let a = 0; for (const c of C) { o.u(c - a); a = c; } const q = m.y.map(v => (v == null ? null : Math.round(v * GRID))); let p = 0, k = 0; while (k < m.n) { let e = k + 1; while (e < m.n && q[e] === q[k]) e++; o.u(e - k - 1); if (q[k] == null) o.w(1, 1); else { o.w(0, 1).z(q[k] - p); p = q[k]; } k = e; } }
  o.u(s.parts.length); for (const p of s.parts) { o.u(ids.indexOf(p.m)).w(p.v, 1).u(p.t).z(p.dy || 0).w(p.flip ? 1 : 0, 1).w(p.rev ? 1 : 0, 1); }
  const D = s.dyn.map(d => Math.round(d * 20)); let k = 0, p = 12; while (k < D.length) { let e = k + 1; while (e < D.length && D[e] === D[k]) e++; o.u(e - k - 1).z(D[k] - p); p = D[k]; k = e; }
  while (o.b.length % 6) o.b.push(0); let t = '', h = 7; for (let i = 0; i < o.b.length; i += 6) { let v = 0; for (let j = 0; j < 6; j++) v = v * 2 + o.b[i + j]; t += B64[v]; h = (h * 31 + v) % 4096; } return t + B64[h >> 6] + B64[h & 63];
}
export function unpack(t) {
  const V = [...t].map(c => B64.indexOf(c)); if (V.length < 8 || V.some(v => v < 0)) throw new Error('읽을 수 없는 주소'); const chk = V.pop() + V.pop() * 64; let h = 7; for (const v of V) h = (h * 31 + v) % 4096; if (h !== chk) throw new Error('주소 일부가 빠졌어요');
  const b = []; for (const v of V) for (let i = 5; i >= 0; i--) b.push(v >> i & 1); const r = new In(b); if (r.r(4) !== 1) throw new Error('모르는 판');
  const s = { beats: r.r(1) ? 3 : 4, bars: r.r(6), tonic: r.r(4) - 5, mode: r.r(1), tempo: r.r(8), pull: r.r(4) / 10, feel: r.r(2), drum: r.r(2), band: r.r(2), motifs: {}, parts: [], h: [], dyn: [] }; const T = new Uint8Array(r.r(7)); for (let i = 0; i < T.length; i++) T[i] = r.r(8); s.title = new TextDecoder().decode(T);
  let ph = 0; for (let i = 0; i < s.bars; i++) { const n = r.r(1) + 1, L = []; for (let k = 0; k < n; k++) { const c = { h: ph += r.z() }; if (r.r(1)) { const x = r.r(3); if (x & 1) c.b = r.r(3); if (x & 2) c.d = [r.r(2) - 1, r.r(2) - 1, r.r(2) - 1]; if (x & 4) c.late = [r.z(), r.z(), r.z()]; } L.push(c); } s.h.push(L); }
  const n = r.u(); if (n > 600) throw new Error('너무 큰 곡'); for (let i = 0; i < n; i++) { const m = { n: r.u() }; if (m.n > 2048) throw new Error('너무 큰 곡'); m.r = r.r(4); if (r.r(1)) m.dot = 1; if (r.r(1)) m.abs = 1; const g = r.r(4); if (g < 15) m.g = g / 10; m.cut = []; let a = 0; for (let k = r.u(); k > 0; k--) m.cut.push(a += r.u()); m.y = []; let p = 0; while (m.y.length < m.n) { let e = r.u() + 1; let v = null; if (!r.r(1)) { p += r.z(); v = p / GRID; } while (e-- && m.y.length < m.n) m.y.push(v); } s.motifs['m' + i] = m; }
  for (let k = r.u(); k > 0; k--) { const p = { m: 'm' + r.u(), v: r.r(1), t: r.u(), dy: r.z() }; if (r.r(1)) p.flip = 1; if (r.r(1)) p.rev = 1; s.parts.push(p); }
  let p = 12; const N = s.bars * s.beats; while (s.dyn.length < N) { let e = r.u() + 1; p += r.z(); while (e-- && s.dyn.length < N) s.dyn.push(p / 20); }
  return clean(s);
}
