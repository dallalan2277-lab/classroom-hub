// 곡을 고치는 일들(화면과 무관, node로 시험한다). 모두 받은 곡을 그 자리에서 고치고, 바꿀 것이 없으면 false를 돌려준다.
import * as M from './music.js';
export const copy = s => JSON.parse(JSON.stringify(s));
const T = M.TICKS;
export const newId = s => { let n = 1; while (s.motifs['m' + n]) n++; return 'm' + n; };
export const lenOf = (s, p) => s.motifs[p.m].n;
export const endOf = (s, p) => p.t + lenOf(s, p);
export const cellAt = (s, k) => { let n = 0; for (let b = 0; b < s.h.length; b++) for (let q = 0; q < s.h[b].length; q++) if (n++ === k) return [b, q]; return [0, 0]; };
export const getCell = (s, k) => { const [b, q] = cellAt(s, k); return s.h[b][q]; };
export function setCell(s, k, c) { const [b, q] = cellAt(s, k); s.h[b][q] = c; fixLate(s); return s; }
// 이웃 화음이 바뀌어 더는 쓸 수 없게 된 늦은 줄은 제때로 돌린다
export function fixLate(s) { let prev = null, n = 0; for (const b of s.h) for (const c of b) { if (c.late) { if (!prev || !M.lateOk(prev, c)) { delete c.late; n++; } else { const A = [0, 1, 2].map(i => M.strandAt(prev, i)), B = [0, 1, 2].map(i => M.strandAt(c, i)); c.late = c.late.map((l, i) => (A[i] === B[i] ? 0 : l)); if (!c.late.some(x => x)) delete c.late; } } prev = c; } return n; }
export function split(s, b) { if (s.h[b].length === 2) return false; const c = s.h[b][0], d = { h: c.h }; if (c.b != null) d.b = c.b; if (c.d) d.d = c.d.slice(); s.h[b] = [c, d]; return true; }
export function merge(s, b) { if (s.h[b].length === 1) return false; s.h[b] = [s.h[b][0]]; fixLate(s); return true; }
// 늦게(+)·일찍(-): i번 줄 하나, 또는 lean이면 세 줄을 아래부터 차례로
export function setLate(s, k, i, l, lean) {
  const c = getCell(s, k), sp = M.spans(s), S = sp[k], P = sp[k - 1]; if (!P) return false;
  const far = Math.min(S.t1 - S.t0, P.t1 - P.t0) - 2, q = v => M.clamp(Math.round(v), -far, far), L = (c.late || [0, 0, 0]).slice();
  if (lean) { for (const O of [[1, 2, 0], [0, 2, 1]]) { const c2 = { ...c, late: [0, 0, 0] }; O.forEach((x, n) => { c2.late[x] = M.strandAt(P.c, x) === M.strandAt(c, x) ? 0 : q(l * (l > 0 ? n : 2 - n) / 2); }); if (!c2.late.some(x => x)) { delete c2.late; if (l) continue; } if (c2.late && !M.lateOk(P.c, c2)) continue; setCell(s, k, c2); return true; } return false; }   // 아래 줄부터 차례로, 서로 부딪히면 위 줄부터
  L[i] = q(l);
  const A = [0, 1, 2].map(x => M.strandAt(P.c, x)), B = [0, 1, 2].map(x => M.strandAt(c, x)); L.forEach((_, x) => { if (A[x] === B[x]) L[x] = 0; });
  const n = { ...c, late: L }; if (!L.some(x => x)) delete n.late; else if (!M.lateOk(P.c, n)) return false; setCell(s, k, n); return true;
}
/* ----- 멜로디 조각 ----- */
export function gc(s) { const on = new Set(s.parts.map(p => p.m)); for (const id in s.motifs) if (!on.has(id)) delete s.motifs[id]; s.parts.sort((a, b) => a.t - b.t || a.v - b.v); return s; }
// 조각의 [a, b) 만 잘라 새 조각으로(뒤집기·거꾸로는 이미 넣은 모양으로 굳힌다)
function slice(s, p, a, b) {
  const m = s.motifs[p.m], y = M.contour(s, p).slice(a, b), cut = [...M.cutsOf(s, p)].filter(c => c >= a && c < b).map(c => c - a).sort((x, z) => x - z); if (!y.some(v => v != null)) return null;
  const id = newId(s), q = { n: b - a, y, cut: cut.includes(0) ? cut : [0, ...cut], r: m.r || 0 }; if (m.dot) q.dot = 1; if (m.abs) q.abs = 1; if (m.g != null) q.g = m.g; s.motifs[id] = q; const r = { m: id, v: p.v, t: p.t + a }; if (p.dy) r.dy = p.dy; return r;
}
// 성부 v의 [t0, t1)을 비운다. 걸친 조각은 남는 쪽만 남긴다
export function carve(s, v, t0, t1, keep) {
  const out = []; for (const p of s.parts) { const e = endOf(s, p); if (p === keep || p.v !== v || e <= t0 || p.t >= t1) { out.push(p); continue; } if (t0 - p.t >= 2) { const q = slice(s, p, 0, t0 - p.t); if (q) out.push(q); } if (e - t1 >= 2 && t1 < M.total(s)) { const q = slice(s, p, t1 - p.t, e - p.t); if (q) out.push(q); } }
  s.parts = out; return s;
}
export function add(s, m, v, t, dy = 0) { const end = M.total(s); if (t >= end) return null; const id = newId(s); s.motifs[id] = m; const p = { m: id, v, t }; if (dy) p.dy = dy; carve(s, v, t, Math.min(end, t + m.n)); s.parts.push(p); gc(s); return p; }
export function unlink(s, p) { if (s.parts.filter(q => q.m === p.m).length < 2) return false; const id = newId(s); s.motifs[id] = JSON.parse(JSON.stringify(s.motifs[p.m])); p.m = id; return true; }
export function remove(s, p) { s.parts = s.parts.filter(q => q !== p); gc(s); return s; }
export function move(s, p, t, dy) { const end = M.total(s), n = lenOf(s, p); t = M.clamp(t, 0, Math.max(0, end - Math.min(n, 2))); if (t === p.t && (dy || 0) === (p.dy || 0)) return false; p.t = t; if (dy) p.dy = dy; else delete p.dy; carve(s, p.v, t, t + n, p); gc(s); return true; }
// 이어 놓기(메아리): 바로 뒤에 같은 조각을 count번, 한 번에 dy칸씩 옮겨서. 놓을 간격은 박에 맞춘다
export const pitchOf = (s, p) => { const n = lenOf(s, p); return n % T ? Math.ceil(n / T) * T : n; };
export function echo(s, p, count, dy = 0) { const gap = pitchOf(s, p), end = M.total(s), out = []; for (let i = 1; i <= count; i++) { const t = p.t + gap * i; if (t >= end) break; const q = { ...p, t }; const d = M.clamp((p.dy || 0) + dy * i, -14, 14); if (d) q.dy = d; else delete q.dy; carve(s, p.v, t, Math.min(end, t + lenOf(s, p)), p); s.parts.push(q); out.push(q); } gc(s); return out; }
// 한 번 더: 뒤에 다른 조각이 있으면 덮지 않고 그다음 빈자리에 놓는다(ㄱ ㄴ ㄱ). 놓을 곳이 없으면 null
export function again(s, p) {
  const gap = pitchOf(s, p), n = lenOf(s, p), end = M.total(s), free = (a, b) => !s.parts.some(q => q.v === p.v && q !== p && q.t < b && endOf(s, q) > a);
  for (let t = p.t + gap; t < end; t += gap) if (free(t, Math.min(end, t + n)) && (t === p.t + gap || t + n <= end)) { const q = { ...p, t }; s.parts.push(q); gc(s); return q; } return null;
}
// 이 일로 덮여 사라지거나 잘린 다른 조각의 이름들
export function covered(a, b, skip) { return [...new Set(names(a).filter(({ p }) => p !== skip && !b.parts.some(q => q.m === p.m && q.v === p.v && q.t === p.t)).map(x => x.c))]; }
// 음 하나를 비운다(쉼이 된다). 같은 조각이 나오는 곳은 함께 비고, 남는 음이 없으면 조각을 뺀다
export function hush(s, p, t0, t1) { const m = s.motifs[p.m]; for (let t = Math.max(t0, p.t); t < Math.min(t1, endOf(s, p)); t++) m.y[inner(s, p, t)] = null; if (!m.y.some(v => v != null)) s.parts = s.parts.filter(q => q.m !== p.m); gc(s); return true; }
// 음 하나([t0, t1), 지금 높이 h)를 d칸 옮긴다. 화음 구성음에 끌려 제자리로 돌아오지 않을 만큼 옮겨 보고, 바뀐 음을 돌려준다
export function nudge(s, p, n, d) {
  const m = s.motifs[p.m], sg = p.flip ? -1 : 1, find = () => M.compile(s).lead[p.v].find(x => x.p === p && x.t <= n.t && n.t < x.t + x.d), C0 = M.contour(s, p), y0 = m.y.slice(), G = new M.Ground(s);
  for (const e of [d, d * 1.6, d * 2.2]) { m.y = y0.slice(); for (let t = n.t; t < Math.min(n.t + n.d, endOf(s, p)); t++) { const k = t - p.t, v = M.clamp(n.s + e, M.LO, M.HI) - (p.dy || 0), w = m.abs ? v : M.phiIn(G.at(t).p, v), i = inner(s, p, t); if (y0[i] != null) m.y[i] = M.clamp(y0[i] + (w - C0[k]) * sg, -12, 14); } const x = find(); if (x && Math.sign(x.s - n.s) === Math.sign(d)) return x; }
  m.y = y0; return null;
}
export function voice(s, p) { p.v = p.v ? 0 : 1; carve(s, p.v, p.t, endOf(s, p), p); gc(s); return true; }
export function flag(s, p, k) { if (p[k]) delete p[k]; else p[k] = 1; return true; }
// 놓인 자리의 틱(결 위) ↔ 조각 안 자리
const inner = (s, p, t) => { const n = lenOf(s, p), k = M.clamp(t - p.t, 0, n - 1); return p.rev ? n - 1 - k : k; };
export function cutAt(s, p, t) { const m = s.motifs[p.m]; t = Math.round(t / 2) * 2; if (t <= p.t || t >= endOf(s, p)) return false; let k = inner(s, p, t); if (p.rev) k = m.n - (t - p.t); const L = new Set(m.cut || []); if (L.has(k)) L.delete(k); else L.add(k); m.cut = [...L].filter(x => x > 0 && x < m.n).sort((a, b) => a - b); return true; }
// 고른 선의 한 곳을 잡아 휘기: 손이 닿은 곳을 가운데로 wide틱까지 부드럽게 따라온다(두드려 만든 조각은 그 음만)
export function bow(s, p, t, dphi, wide = 5) {
  const m = s.motifs[p.m], c = inner(s, p, Math.floor(t)), sg = p.flip ? -1 : 1; if (m.y[c] == null) return false; const y = m.y.slice();
  if (m.dot) { const cuts = [0, ...(m.cut || []), m.n].filter((x, i, a) => a.indexOf(x) === i).sort((a, b) => a - b); let a = 0, b = m.n; for (let i = 0; i + 1 < cuts.length; i++) if (cuts[i] <= c && c < cuts[i + 1]) { a = cuts[i]; b = cuts[i + 1]; } for (let k = a; k < b; k++) if (y[k] != null) y[k] += dphi * sg; }
  else for (let k = 0; k < m.n; k++) if (y[k] != null) { const d = (k - c) / wide; y[k] += dphi * sg * Math.exp(-d * d * 1.6); }
  m.y = y.map(v => (v == null ? null : M.clamp(v, -12, 14))); return true;
}
export function stretch(s, p, n) { const m = s.motifs[p.m]; n = M.clamp(n, 2, M.total(s) - p.t); if (n === m.n) return false; const last = m.y[m.n - 1]; if (n > m.n) while (m.y.length < n) m.y.push(last); else m.y.length = n; m.n = n; m.cut = (m.cut || []).filter(c => c < n); return true; }
/* ----- 음 하나 놓기: 앞뒤로 붙은 '두드려 만든 조각'이 있으면 거기에 잇는다 ----- */
export function dot(s, v, t, d, y, G = new M.Ground(s)) {
  const end = M.total(s); d = Math.min(d, end - t); if (d < 1) return null; const phi = M.phiIn(G.at(t).p, y), seg = new Array(d).fill(phi);
  const lone = p => p && s.motifs[p.m].dot && !p.flip && !p.rev && s.parts.filter(q => q.m === p.m).length === 1, shift = p => (p.dy ? M.phiIn(G.at(t).p, y - p.dy) : phi);
  const L = s.parts.find(p => p.v === v && lone(p) && p.t <= t && endOf(s, p) >= t);
  if (L) { const m = s.motifs[L.m], k = t - L.t, f = shift(L); carve(s, v, t, t + d, L); while (m.y.length < k + d) m.y.push(null); for (let q = 0; q < d; q++) m.y[k + q] = f; m.n = m.y.length; const C = new Set(m.cut || []); for (let q = k + 1; q < k + d; q++) C.delete(q); C.add(k); if (k + d < m.n) C.add(k + d); m.cut = [...C].sort((a, b) => a - b); gc(s); return L; }
  const R = s.parts.find(p => p.v === v && lone(p) && p.t === t + d);
  if (R) { const m = s.motifs[R.m], f = shift(R); carve(s, v, t, t + d, R); m.y = [...new Array(d).fill(f), ...m.y]; m.cut = [...new Set([0, d, ...(m.cut || []).map(c => c + d)])].sort((a, b) => a - b); m.n += d; R.t = t; gc(s); return R; }
  return add(s, { n: d, y: seg, cut: [0], r: 0, dot: 1 }, v, t);
}
export function rub(s, v, t0, t1) { const j = JSON.stringify(s.parts); carve(s, v, t0, t1); gc(s); return j !== JSON.stringify(s.parts); }
/* ----- 두드린 리듬: 두드린 간격만 재서(기기의 소리 지연과 무관) 가장 잘 맞는 빠르기로 읽는다 ----- */
export function readTaps(ms, beatMs) {
  if (ms.length < 2) return null; const g = ms.slice(1).map((x, i) => x - ms[i]), last = g[g.length - 1]; let best = null;
  for (let u = beatMs * .62; u <= beatMs * 1.6; u *= 1.02) { let e = 0; const q = g.map(x => { const r = x / (u / 2), n = Math.max(1, Math.round(r)); e += (r - n) * (r - n) + (n === 3 || n === 5 || n > 6 ? .06 : 0); return n; }); e = e / g.length + Math.abs(Math.log(u / beatMs)) * .22; if (!best || e < best.e) best = { e, q, u }; }
  const d = best.q.map(n => n * 2); d.push(M.clamp(Math.round(last / best.u) * T || T, T, 2 * T)); return { d, tempo: Math.round(60000 / best.u) };
}
// 읽은 리듬을 조각에 입힌다: 길이는 리듬에 맞추고 선의 모양은 그대로 늘이거나 줄인다
export function tapped(s, p, d) { const m = s.motifs[p.m], n = Math.min(d.reduce((a, b) => a + b, 0), M.total(s) - p.t), old = m.y.map((v, i) => (v == null ? m.y[Math.max(0, i - 1)] : v)); let k = 0; const y = [], cut = []; for (const x of d) { if (k >= n) break; cut.push(k); const c = Math.min(old.length - 1, Math.floor((k + x / 2) / n * old.length)), v = old[c] == null ? 0 : old[c]; for (let q = 0; q < x && k < n; q++, k++) y.push(v); } m.y = y; m.n = n; m.cut = cut; m.r = 0; m.dot = 1; carve(s, p.v, p.t, p.t + n, p); gc(s); return true; }
/* ----- 곡 길이 ----- */
export function resize(s, bars, how = 'blank') {
  bars = M.clamp(bars, 2, 32); const bt = M.barTicks(s), old = s.bars; if (bars === old) return false;
  if (bars < old) { s.h.length = bars; s.dyn.length = bars * s.beats; s.bars = bars; s.parts = s.parts.filter(p => p.t < bars * bt); gc(s); return true; }
  const src = Math.min(old, bars - old), from = old - src; s.bars = bars;
  for (let b = old; b < bars; b++) { const q = from + (b - old) % src; s.h.push(how === 'same' ? copy(s.h[q]) : [{ h: 0 }]); for (let k = 0; k < s.beats; k++) s.dyn.push(how === 'same' ? s.dyn[q * s.beats + k] : .6); }
  if (how === 'same') { const id = {}; for (const p of s.parts.slice()) if (p.t >= from * bt && p.t < old * bt) { if (!id[p.m]) s.motifs[id[p.m] = newId(s)] = copy(s.motifs[p.m]); s.parts.push({ ...p, m: id[p.m], t: p.t + src * bt }); } }   // 뒤쪽은 따로 바꿀 수 있게 제 조각을 갖는다
  fixLate(s); gc(s); return true;
}
export function meter(s, beats) {                               // 박자를 바꾸면 화음은 마디 그대로, 멜로디는 마디 안 자리를 지킨다
  if (beats === s.beats) return false; const a = M.barTicks(s), b = beats * T, D = []; for (let q = 0; q < s.bars; q++) for (let k = 0; k < beats; k++) D.push(s.dyn[q * s.beats + Math.min(k, s.beats - 1)]);
  const keep = s.parts.slice(); s.beats = beats; s.dyn = D; s.parts = []; for (const p of keep) { const q = { ...p, t: Math.floor(p.t / a) * b + Math.min(p.t % a, b - 2) }; carve(s, q.v, q.t, q.t + s.motifs[q.m].n); s.parts.push(q); } fixLate(s); gc(s); return true;
}
// 조각 이름: 나온 차례대로 ㄱ ㄴ ㄷ …. 모양이 같으면 같은 이름, 옮기거나 뒤집은 것은 ′
export function names(s) { const L = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ', id = {}; let n = 0; const same = {}; for (const k in s.motifs) same[k] = JSON.stringify([s.motifs[k].n, s.motifs[k].y, s.motifs[k].cut || [0], s.motifs[k].r || 0]); return s.parts.slice().sort((a, b) => a.t - b.t || a.v - b.v).map(p => { const k = same[p.m]; if (id[k] == null) id[k] = n++; return { p, c: L[id[k] % 14], mark: (p.dy || 0) !== 0 || !!p.flip || !!p.rev }; }); }
