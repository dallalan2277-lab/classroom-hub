// 자유 연주의 손과 되풀이. 손짓은 '누르기 down · 옮기기 move · 떼기 up · 흔들기 shake' 네 가지뿐이고,
// 되풀이는 소리를 녹음하는 대신 이 손짓을 기억했다가 같은 손(Hand)으로 다시 연주해요 → 나중에 악기를 바꾸거나 더할 수 있어요
import { how, tuned, mid, fold, chord, parts, kettle, strum, LONG, BREATH, SPAN } from './tune.js';
import { WAY } from './band.js';

const STRUCK = { pluck: 1, bar: 1, drum: 1 };
export class Hand {
  constructor(B, { log = null, soft = 0, no = 0 } = {}) { this.B = B; this.log = log; this.soft = soft; this.no = no; this.ids = []; this.tune = []; this.beat = []; this.T = new Map(); this.V = new Map(); this.style = 'same'; this.pizz = false; this.ref = 60; this.lead = null; this.was = {}; this.ch = null; this.seq = 0; }
  // 연주할 악기. 첫째 악기가 멜로디를 이끌어요. solo가 붙은 음은 타악기가 따라 치지 않아요(옆에 제 자리가 있을 때)
  set(ids) {
    const at = this.B.on ? this.B.now : 0; for (const i of this.ids) if (!ids.includes(i)) this.B.hush(i, this.no); this.ids = ids.slice(); this.tune = this.ids.filter(tuned).sort((a, b) => mid(a) - mid(b)); this.beat = this.ids.filter((i) => !tuned(i)); if (!this.fixed) { this.lead = this.ids.find(tuned) || null; this.ref = this.lead ? mid(this.lead) : 60; }
    for (const [k, v] of this.V) if (!this.ids.includes(v.id)) { v.end(at); this.V.delete(k); } for (const t of this.T.values()) if (t.r) for (const id in t.r) if (!this.ids.includes(id)) { t.r[id].end && t.r[id].end(at); delete t.r[id]; } this.was = {};
  }
  plucks(id) { const h = how(id); return STRUCK[h] || (this.pizz && h === 'bow'); }
  force(s) { return Math.max(.05, Math.min(1, s - this.soft)); }
  note(type, key, o, at) { if (this.log) this.log([at, type, key, { ...o }]); }
  fingers() { return [...this.T.entries()].filter(([, t]) => !t.g); }
  // 이 악기가 지금 따라갈 손가락들
  who(id) {
    const F = this.fingers(); if (!F.length) return []; const n = this.tune.length, last = F.slice().sort((a, b) => b[1].seq - a[1].seq);
    if (n === 1) return last.slice(0, how(id) === 'bow' ? 2 : 1).map((q) => q[0]); if (F.length === 1 || this.style === 'chord') return [last[0][0]];
    const S = F.sort((a, b) => a[1].m - b[1].m), k = S.length, r = this.tune.indexOf(id); return [S[Math.min(k - 1, Math.floor((r + .5) * k / n))][0]]; // 여럿이면 낮은 악기가 낮은 음을
  }
  // 그 손가락에서 이 악기가 낼 음
  pitch(id, t) {
    if (this.style === 'chord' && this.tune.length > 1 && id !== this.lead && this.ch) { if (id in this.was) return this.was[id]; }
    if (id === 'timpani' && id !== this.lead) return kettle(t.m, chord(t.m, this.ch)); if (id === this.lead) return t.m; return fold(id, Math.round(t.m), this.ref) + (t.m - Math.round(t.m));
  }
  // 멜로디 음이 바뀌면 화음을 다시 정해요. 아주 빠르게 지나가는 음에서는 이끄는 악기만 움직여요
  harmony(at) {
    if (this.style !== 'chord' || this.tune.length < 2) { this.ch = null; return; } const F = this.fingers(); if (!F.length) return; const t = F.sort((a, b) => b[1].seq - a[1].seq)[0][1], low = this.tune[0] === this.lead, c = chord(t.m, this.ch, low), fast = at - (this.chAt || -9) < .16 && this.ch; if (fast && c) return; this.chAt = at; this.ch = c; if (!c) { this.was = {}; return; }
    const o = parts(this.tune.filter((i) => i !== this.lead), t.m, c, this.was, low); for (const k in o) if (o[k] == null) delete o[k]; this.was = o;
  }
  // ---- 손짓
  down(key, o, at) {
    at = at || this.B.now; this.note('down', key, o, at); const t = { ...o, b: 0, t0: at, seq: ++this.seq, n: at }; this.T.set(key, t); if (o.g) { this.strike(key, t, at); return; }
    this.harmony(at); for (const id of this.tune) if (this.plucks(id) && this.who(id).includes(key)) this.pluck(id, t, at); for (const id of this.beat) if (!o.solo || this.rhythm) this.tap(id, o.s, at, t); this.arrange(at, key);
  }
  move(key, o, at) {
    const t = this.T.get(key); if (!t) return; at = at || this.B.now; this.note('move', key, o, at); if (o.s != null) t.s = o.s; if (o.b != null) t.b = o.b; const was = t.m; if (o.m != null) t.m = o.m;
    if (t.g) { if (t.r) for (const id in t.r) t.r[id].press && t.r[id].press(this.force(t.s), at); return; }
    if (o.m != null && Math.round(o.m) !== Math.round(was)) { this.harmony(at); for (const id of this.tune) if (this.plucks(id) && this.who(id).includes(key)) { this.pluck(id, t, at); if (t.r && t.r[id]) { t.r[id].end && t.r[id].end(at); delete t.r[id]; t.n = at; } } for (const id of this.beat) if (!t.solo || this.rhythm) this.tap(id, t.s, at, t); }
    if (t.r) for (const id in t.r) t.r[id].press && t.r[id].press(this.force(t.s), at); this.arrange(at, null, o);
  }
  up(key, o, at) { const t = this.T.get(key); if (!t) return; at = at || this.B.now; this.note('up', key, {}, at); this.T.delete(key); if (t.r) for (const id in t.r) t.r[id].end && t.r[id].end(at); if (!t.g) this.arrange(at); }
  // 활을 바꾸거나(문지르다 방향이 바뀔 때) 숨을 다시 들이쉬지 않고 새로 소리 내기
  again(key, o, at) { const t = this.T.get(key); if (!t) return; at = at || this.B.now; this.note('again', key, o, at); if (o && o.s != null) t.s = o.s; for (const v of this.V.values()) if (v.key === key && how(v.id) === 'bow') v.to(v.base, at, .05, true); }
  shake(key, o, at) { at = at || this.B.now; this.note('shake', key, o, at); const t = this.T.get(key); for (const id of this.hits(o.id)) this.mark(this.B.ping(id, id === 'tambourine' ? 'shake' : 'hit', null, this.force(o.s), at, {}), t || o, id); }
  // 음높이 없는 타악기 자리: 그 악기가 자리에 있으면 그 악기가, 다른 악기로 바꿔 두었으면 그 악기들이 같은 리듬을 쳐요
  hits(id) { return this.ids.includes(id) ? [id] : this.fixed ? (this.beat.length ? this.beat : this.tune) : [id]; }
  strike(key, t, at) { for (const id of this.hits(t.id)) { if (tuned(id)) { const T = { ...t, m: mid(id) - 5 }; if (this.plucks(id)) this.pluck(id, T, at); else { const v = this.B.hold(id, T.m, this.force(t.s), at); if (v) { v.pm = T.m; v.no = this.no; v.end(at + .22); } } continue; } if (id === t.id && t.g === 'damp') { this.B.damp(id, null, at, .16); continue; } this.tap(id, t.s, at, t, id === t.id ? t.g : 'hit'); } }
  tap(id, s, at, t, g = 'hit') { this.mark(this.B.ping(id, g, null, this.force(s), at, {}), t, id); }
  mark(v, t, id) { if (!v) return v; v.pm = t && t.m != null ? t.m : null; v.no = this.no; v.pad = t && t.g ? t.id : null; this.hot = this.hot || {}; this.hot[id] = Math.max(v.t0, this.hot[id] || 0); return v; }
  pluck(id, t, at) {
    const B = this.B, g = how(id) === 'bow' ? 'pizz' : 'hit', s = this.force(t.s); if (id === 'harp' && this.style === 'chord' && id !== this.lead && this.ch) { strum(this.ch).forEach((m, i) => { B.damp(id, m, at + i * .035); this.mark(B.ping(id, g, m, s * .85, at + i * .035, { seat: m }), t, id); }); return; }
    const m = this.pitch(id, t); if (m == null) return; const k = Math.round(m); B.damp(id, k, at, id === 'timpani' ? .1 : .05); this.mark(B.ping(id, g, m, s, at, { seat: k }), t, id);
  }
  // 이어지는 소리(활·숨)를 지금 손가락에 맞게 다시 나눠요: 같은 손가락이면 그대로, 옮겨 갔으면 이어서, 없으면 끝내요
  arrange(at, fresh, o = {}) {
    for (const id of this.tune) {
      if (this.plucks(id)) continue; const want = this.who(id), mine = [...this.V.entries()].filter(([, v]) => v.id === id), free = [];
      for (const [k, v] of mine) { if (v.over) this.V.delete(k); else if (want.includes(v.key)) this.follow(v, this.T.get(v.key), at, o); else free.push([k, v]); }
      for (const key of want) { if ([...this.V.values()].some((v) => v.id === id && v.key === key && !v.over)) continue; const t = this.T.get(key), f = free.shift(); if (f && !f[1].dry && !(fresh === key && how(id) === 'bow')) { f[1].key = key; this.follow(f[1], t, at, o); } else { if (f) { f[1].end(at, .05); this.V.delete(f[0]); } this.sound(id, key, t, at); } }
      for (const [k, v] of free) { v.end(Math.max(at, v.t0 + .1)); this.V.delete(k); } // 톡 건드려도 음은 들려요
    }
  }
  sound(id, key, t, at) { const m = this.pitch(id, t); if (m == null) return; const v = this.B.hold(id, m + t.b, this.force(t.s), at); if (!v) return; Object.assign(v, { key, base: m, bent: t.b, from: m, pm: t.m, no: this.no, air: at }); this.V.set(id + '|' + ++this.seq, v); }
  follow(v, t, at, o) {
    const m = this.pitch(v.id, t); if (m == null) return; v.pm = t.m; const slide = WAY[v.id].slide && o.sl && v.id === this.lead;
    if (slide && Math.abs(m - v.from) <= 6.2) { if (m !== v.base) { v.base = m; v.bend(m + t.b, at); v.bent = t.b; } } else if (Math.round(m) !== Math.round(v.base)) { v.base = v.from = m; v.to(m + t.b, at, how(v.id) === 'air' ? .035 : .05); v.bent = t.b; } else if (t.b !== v.bent) { v.bent = t.b; v.bend(m + t.b, at, .025); }
    if (!v.dry) v.press(this.force(t.s), at);
  }
  // 시간이 지나야 일어나는 일: 굴려 치기, 잇달아 치기, 숨이 다함. until초까지 미리 예약해요
  tick(until) {
    for (const [, t] of this.T) {
      const L = t.g ? (t.g === 'damp' || t.g === 'mute' || t.g === 'short' || t.g === 'shake' ? [] : this.hits(t.id).filter((i) => !tuned(i))) : this.tune.filter((i) => this.plucks(i));
      for (const id of L) {
        const w = LONG[id]; if (!w || until < t.t0 + .26) continue; t.r = t.r || {}; if (!t.r[id]) { const at = Math.max(t.n, t.t0) + .26; if (until < at) continue; if (w === 'roll') { const m = tuned(id) ? this.pitch(id, t) : 0; const v = m == null ? null : this.B.hold(id, m, this.force(t.s), at, { grp: 'roll', soft: .16 }); if (!v) continue; v.pm = t.m; v.no = this.no; v.pad = t.g ? t.id : null; t.r[id] = v; } else t.r[id] = { at, k: 0 }; }
        if (w === 'rep') { const r = t.r[id]; while (r.at <= until) { const s = this.force(t.s) * (r.k++ % 2 ? .72 : .86); if (tuned(id)) { const m = Math.round(this.pitch(id, t)); this.B.damp(id, m, r.at, .03); this.mark(this.B.ping(id, 'hit', m, s, r.at, { seat: m }), t, id); } else this.tap(id, s, r.at, t); r.at += id === 'xylophone' ? .088 : .1; } }
      }
    }
    for (const v of this.V.values()) { const b = BREATH[v.id]; if (b && !v.dry && !v.over && until > v.air + b * (1.25 - .55 * v.s)) { v.press(0, until, .55); v.dry = until; this.onbreath && this.onbreath(v.id); } }
  }
  get busy() { return this.T.size > 0; }
  stop(f = .08) { const at = this.B.on ? this.B.now : 0; for (const t of this.T.values()) if (t.r) for (const id in t.r) t.r[id].end && t.r[id].end(at, f); for (const v of this.V.values()) v.end(at, f); if (this.fixed) this.B.hush(null, this.no, f); this.V.clear(); this.T.clear(); this.ch = null; }
}

// ---- 되풀이: 방금 연주한 구절을 잘라 같은 길이로 돌려요(최대 세 겹)
export const LAYERS = 3; const AHEAD = .32, REST = 1.2, LONGEST = 12;
export class Loops {
  constructor(B) { this.B = B; this.L = []; this.log = []; this.t0 = 0; this.len = 0; }
  push(e) { this.log.push(e); if (this.log.length > 6000) { const C = this.log.splice(0, 1500), st = new Map(); for (const [, y, k, o] of C) if (y === 'down') st.set(k, { ...o }); else if (y === 'up') st.delete(k); else if (y === 'move' && st.has(k)) Object.assign(st.get(k), o); this.log.unshift(...[...st].map(([k, o]) => [C[C.length - 1][0], 'down', k, o])); } } // 오래 연주하면 앞부분은 잊되, 누르고 있던 손가락은 이어서 기억해요
  // 마지막으로 이어서 연주한 구절. 없으면 null
  phrase() {
    const G = this.log; if (!G.length) return null; let i = G.length - 1, on = 0; const open = new Set(), S = []; // 소리가 하나도 없던 때가 1.2초를 넘으면 거기서 잘라요
    let start = 0, quiet = null; for (let k = 0; k < G.length; k++) { const [t, y, key] = G[k]; if (y === 'down') { if (!open.size && (quiet == null || t - quiet > REST)) start = k; open.add(key); } else if (y === 'up') { open.delete(key); if (!open.size) quiet = t; } else if (y === 'shake') quiet = t; }
    let ops = G.slice(start); const now = this.B.now, end = open.size ? now : quiet; if (end == null) return null; let a = ops[0][0]; if (end - a > LONGEST) { const cut = end - LONGEST; const st = new Map(); const keep = []; for (const e of ops) { if (e[0] >= cut) { keep.push(e); continue; } if (e[1] === 'down') st.set(e[2], [e[0], 'down', e[2], { ...e[3] }]); else if (e[1] === 'up') st.delete(e[2]); else if (e[1] === 'move' && st.has(e[2])) Object.assign(st.get(e[2])[3], e[3]); } for (const e of st.values()) S.push([cut, 'down', e[2], e[3]]); ops = S.concat(keep); while (ops.length && ops[0][1] !== 'down') ops.shift(); if (!ops.length) return null; a = ops[0][0]; }
    const hit = []; let last = {}; for (const [t, y, key, o] of ops) { if (y === 'down' || y === 'shake') { hit.push(t); last[key] = o.m; } else if (y === 'move' && o.m != null && last[key] != null && Math.round(o.m) !== Math.round(last[key])) { hit.push(t); last[key] = o.m; } else if (y === 'again') hit.push(t); }
    on = hit.length; i = end - a; if (!on || (on < 2 && i < 1.2)) return null; if (open.size) ops = ops.concat([...open].map((k) => [now, 'up', k, {}])); return { ops, a, end, hit, sum: ops.length + ':' + a };
  }
  get fresh() { if (this.L.length >= LAYERS) return null; const p = this.phrase(); return p && p.a !== this.used ? p : null; }
  // 구절 하나를 되풀이로. 박자가 뚜렷하면 마디에 맞추고, 아니면 연주한 그대로의 간격으로
  add(hand) {
    const p = this.fresh; if (!p) return null; this.used = p.a; const first = !this.L.length, G = beat(p.hit), now = this.B.now, dur = p.end - p.a; let ops = p.ops, len, off = 0;
    if (first) { if (G) { ops = warp(ops, p.hit, p.a, G / 2, .5); const lastOn = p.hit[p.hit.length - 1] - p.a; len = Math.max(1, Math.ceil((Math.max(lastOn + G * .5, dur - G * .45)) / (G * 4) - .02)) * G * 4; if (len > 14) len = Math.ceil(dur / G) * G; } else { const d = p.hit.slice(1).map((t, i) => t - p.hit[i]).sort((x, y) => x - y), md = d.length ? d[d.length >> 1] : .4; len = Math.max(dur + .02, p.hit[p.hit.length - 1] - p.a + Math.min(1.2, md)); } this.len = len; this.gr = G; this.t0 = now + .1; }
    else { off = (((p.a - this.t0) % this.len) + this.len) % this.len; if (this.gr) { const e = this.gr / 2, k = Math.round(off / e) * e, d = (k - off) * .6; ops = warp(ops, p.hit, p.a - off, e, .6); off = Math.max(0, off + d); } if (off > this.len - .12) off = 0; len = Math.ceil((off + dur - .12) / this.len) * this.len || this.len; }
    const b0 = ops[0][0], E = ops.map(([t, y, k, o]) => [Math.min(len - .015, Math.max(0, t - b0 + off)), y, k, o]).sort((x, y) => x[0] - y[0]), h = new Hand(this.B, { soft: first ? .04 : .16, no: this.nx = (this.nx || 0) + 1 }); h.fixed = true; h.lead = hand.lead; h.ref = hand.ref; h.style = hand.style; h.pizz = hand.pizz; h.set(hand.ids);
    const l = { ops: E, len, hand: h, i: 0, base: 0, n: 0, span: dur, has: { m: E.some((e) => e[1] === 'down' && !e[3].g), g: E.some((e) => e[1] === 'down' && e[3].g) } }; this.fit(l);
    let base = this.t0; while (base + E[0][0] < now + .04) base += this.len; l.base = base; this.L.push(l); this.paused = false; return l;
  }
  // 되풀이의 악기를 바꾼 뒤: 북 자리에서 친 것이 없으면 타악기가 멜로디의 리듬을 따라 쳐요
  fit(l) { l.hand.rhythm = !l.has.g || !l.hand.tune.length; }
  cast(l, ids) { l.hand.set(ids); this.fit(l); }
  tick() {
    if (!this.L.length || this.paused || !this.B.on) return; const now = this.B.now, to = now + AHEAD;
    for (const l of this.L) { let guard = 0; const next = () => { if (l.i >= l.ops.length) { l.i = 0; l.base += l.len; l.n++; } return l.base + l.ops[l.i][0]; };
      if (next() < now - .25) { l.hand.stop(.05); const k = Math.floor((now - l.base) / l.len); if (k > 0) { l.base += k * l.len; l.i = 0; l.n += k; } while (next() < now) l.i++; } // 화면이 멈칫한 사이 지나간 음은 몰아 치지 않고 건너뛰어요. 겹끼리의 박자는 그대로예요
      while (guard++ < 900) { if (l.i >= l.ops.length) { l.i = 0; l.base += l.len; l.n++; } const e = l.ops[l.i], at = l.base + e[0]; if (at > to) break; const t = Math.max(at, now + .005); l.hand.tick(t); l.hand[e[1]](e[2] + '#' + l.n, e[3], t); l.i++; } l.hand.tick(to); }
  }
  // 바퀴에서 지금 어디쯤인지 0~1
  where(l) { const t = this.B.now - l.base; return (((t / l.len) % 1) + 1) % 1; }
  drop(l) { l.hand.stop(.2); this.L = this.L.filter((x) => x !== l); if (!this.L.length) this.len = 0; }
  clear() { this.L.forEach((l) => l.hand.stop(.25)); this.L = []; this.len = 0; this.paused = false; }
  pause() { if (!this.L.length) return; this.paused = true; this.L.forEach((l) => l.hand.stop(.03)); }
  resume() { if (!this.paused) return; this.paused = false; this.t0 = this.B.now + .1; this.L.forEach((l) => { l.base = this.t0; l.i = 0; l.n++; }); }
}
// 누른 간격에서 박(초)을 찾아요. 한 박 72~132번 사이에서 여덟째음 자리에 가장 잘 앉는 빠르기, 뚜렷하지 않으면 0
export function beat(H) {
  if (H.length < 6) return 0; let best = 0, B = 0; for (let q = 72; q <= 132; q += 1) { const b = 60 / q; let e = 0, f = 0; for (const t of H) { const x = t - H[0]; e += Math.cos(4 * Math.PI * x / b); f += Math.cos(2 * Math.PI * x / b); } const s = (e + f * .16) / H.length - Math.abs(q - 100) * .0006; if (s > best && e / H.length > .72) { best = s; B = b; } } return B;
}
// 누른 순간을 가까운 자리로 k만큼 당기고, 그 사이의 손짓도 함께 밀어요
function warp(ops, H, a, e, k) { const S = H.map((t) => [t, ((Math.round((t - a) / e) * e + a) - t) * k]), f = (t) => { let i = 0; while (i < S.length && S[i][0] <= t) i++; if (!i) return S[0][1]; if (i === S.length) return S[i - 1][1]; const [x, p] = S[i - 1], [y, q] = S[i]; return y - x < 1e-6 ? q : p + (q - p) * (t - x) / (y - x); }; let last = -1e9; return ops.map(([t, y, key, o]) => { last = Math.max(last, t + f(t)); return [last, y, key, o]; }); }
export { SPAN };
