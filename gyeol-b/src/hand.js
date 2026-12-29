// 손: 잡고 당긴다. 위아래 = 높이, 좌우 = 시간. 무엇을 잡았는지가 무엇이 바뀌는지를 정한다.
// 손을 대고 있는 동안에는 시간이 멈춰 손끝의 소리가 이어지고, 놓으면 음악이 바로 앞에서부터 다시 흐른다.
import * as M from './music.js';
import * as E from './edit.js';
import * as Say from './say.js';
const T = M.TICKS, TAP = 7;
export const over = L => (L.length ? ` ‘${L.join('·')}’ 조각이 덮였어요. 되돌리기로 살릴 수 있어요.` : '');

export function hands(A, cv) {
  const K = A.ink; let id = null, extra = null;
  const at = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return { x, y, t: M.clamp(K.T(x), 0, A.comp.end - .01), p: K.P(y) }; };
  const nearest = (p, y) => { let b = 0, d = 1e9; for (let j = -5; j < 8; j++) { const q = Math.abs(M.at3(p, j) - y); if (q < d) { d = q; b = j; } } return [b, d]; };
  const spanAt = t => A.comp.G.idx(Math.floor(t));
  const seam = q => {                                        // 이 칸으로 들어올 때 꺾이는 줄의 매듭
    const f = A.focus || A.hover; if (!f || !f.span || !A.comp.G.sp[f.span]) return null; const S = A.comp.G.sp[f.span], P = A.comp.G.b[f.span - 1], N = A.comp.G.b[f.span], l = S.c.late || [0, 0, 0]; let best = null, bd = 24;
    for (let j = -5; j < 8; j++) { const i = M.mod(j, 3); if (P[i] === N[i]) continue; const d = Math.hypot(K.X(S.t0 + l[i]) - q.x, K.Y((M.at3(P, j) + M.at3(N, j)) / 2) - q.y); if (d < bd) { bd = d; best = { span: f.span, j, i, l0: l[i] }; } } return best;
  };
  const line = q => { let best = null, bd = 1e9; for (const v of [0, 1]) for (const n of A.comp.lead[v]) { if (q.t < n.t - .4 || q.t > n.t + n.d + .4) continue; const d = Math.abs(K.Y(n.s) - q.y), lim = Math.max(20, K.thick(n.t) / 2 + 9); if (d < lim && d < bd) { bd = d; best = { v, n, i: A.song.parts.indexOf(n.p) }; } } return best; };
  A.hit = { line, seam, nearest };

  /* ---------- 시작 ---------- */
  function down(e) {
    if (e.button) return;
    if (id != null) { if (A.act && A.act.k === 'pull') { extra = e.pointerId; A.act.one = true; } return; }   // 다른 손가락으로 누르고 있으면 이웃 줄은 그대로
    e.preventDefault(); cv.focus({ preventScroll: true }); A.keys = false; document.body.classList.remove('keys'); A.touch(); A.leaveAB(); A.hn = (A.hn || 0) + 1; id = e.pointerId; try { cv.setPointerCapture(id); } catch (_) { /* 이미 놓음 */ }
    const q = at(e), base = A.song, D = { x: q.x, y: q.y, x0: q.x, y0: q.y, q0: q, base, moved: false, sel: A.sel };
    if (A.tool === 'pull') { { const k = spanAt(q.t), [j] = nearest(A.comp.G.b[k], q.p); Object.assign(D, { k: 'pull', span: k, j, s0: M.at3(A.comp.G.b[k], j), cur: M.at3(A.comp.G.b[k], j), c0: E.getCell(base, k), one: A.scope === 'one', seam: seam(q) }); } A.sel = null; }
    else if (A.tool === 'draw') {
      const b = K.box && A.sel != null && base.parts[A.sel], near = (h, r = 27) => h && Math.hypot(h[0] - q.x, h[1] - q.y) < r;
      if (b && near(K.tail)) Object.assign(D, { k: 'echo', i: A.sel }); else if (b && near(K.grip)) Object.assign(D, { k: 'move', i: A.sel });
      else { const l = line(q); if (l) Object.assign(D, { k: 'bow', i: l.i, was: A.sel === l.i, n: l.n, v: l.v }); else Object.assign(D, { k: 'draw', v: A.voice, map: new Map(), pts: [[q.t, q.p]], last: null }); }
    } else Object.assign(D, { k: 'breath', b: Math.floor(q.t / T), v0: M.dynAt(base, q.t), up: q.p > 2.8 ? 1 : -1 });
    if (D.k !== 'breath') A.freeze(); D.p = q.p; D.t = q.t; A.act = D; if (D.k === 'pull') { A.focus = { span: D.span, j: D.j }; } work(); sing(); A.wake();
  }
  // 줄을 잡고 처음 움직인 방향이 뜻을 정한다: 위아래면 높이, 옆이면 그 줄이 오는 때
  function turn(D, q) {
    if (Math.abs(q.x - D.x0) < Math.abs(q.y - D.y0) * 1.4) return; const G = A.comp.G; let s = D.seam;
    if (!s && D.span) { const i = M.mod(D.j, 3), l = G.sp[D.span].c.late || [0, 0, 0]; if (A.scope === 'all') s = { span: D.span, j: D.j, i, l0: l.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0) }; else if (G.b[D.span - 1][i] !== G.b[D.span][i]) s = { span: D.span, j: D.j, i, l0: l[i] }; }
    if (s) { Object.assign(D, { k: 'late' }, s); D.song = null; D.ok = false; D.tag = ''; A.field.bend(null); A.focus = { span: s.span, j: s.j }; } else D.flat = D.span ? '이 줄은 앞 화음과 자리가 같아요. 자리가 바뀌는 줄만 옆으로 당겨 늦거나 일찍 오게 할 수 있어요.' : '첫 화음은 앞에 남아 있을 소리가 없어서 때를 옮길 수 없어요.';
  }
  /* ---------- 움직이는 동안: 화면 한 장에 한 번만 계산한다 ---------- */
  function move(e) {
    if (e.pointerId !== id) { if (id == null && e.pointerType === 'mouse') hover(e); return; }
    const D = A.act; if (!D) return; const L = D.k === 'draw' && e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; if (!L.length) L.push(e);
    for (const x of L) { const q = at(x); if (!D.moved && Math.hypot(q.x - D.x0, q.y - D.y0) > TAP) { D.moved = true; if (D.k === 'pull') turn(D, q); } if (D.k === 'draw' && D.moved) trace(D, q); D.x = q.x; D.y = q.y; D.p = q.p; D.t = q.t; }
    D.dirty = true; A.wake();
  }
  function trace(D, q) {                                      // 지나간 자리마다 높이를 적는다. 되짚으면 고쳐 쓴다
    const G = A.base.G, put = (t, y) => D.map.set(t, M.phiIn(G.at(t).p, M.clamp(y, M.LO, M.HI))), k = Math.floor(q.t), a = D.last || [Math.floor(D.q0.t), D.q0.p]; const n = Math.abs(k - a[0]);
    if (!D.last) put(a[0], a[1]); for (let i = 1; i <= n; i++) put(a[0] + Math.sign(k - a[0]) * i, a[1] + (q.p - a[1]) * i / n); if (!n) put(k, q.p); D.last = [k, q.p]; D.pts.push([q.t, q.p]); if (D.pts.length > 900) D.pts.splice(1, 1);
  }
  const lineOf = D => { const K0 = [...D.map.keys()], a = Math.floor(Math.min(...K0) / 2) * 2, z = Math.min(A.comp.end, Math.max(a + T, Math.ceil((Math.max(...K0) + 1) / 2) * 2)), y = []; let v = null; for (let t = a; t < z; t++) { if (D.map.has(t)) v = D.map.get(t); y.push(v); } const f = y.find(x => x != null); return { t: a, m: { n: z - a, y: y.map(x => (x == null ? f : x)), cut: [0], r: 0 } }; };
  function work() {
    const D = A.act; if (!D) return; D.dirty = false; const s = E.copy(D.base); let ok = false;
    if (D.k === 'pull') {
      const d = D.p - D.q0.p, want = D.s0 + d, dir = Math.sign(d) || 1; let tg = D.cur; if (Math.abs(want - tg) > .62) tg = Math.round(want);
      const f = A.scope === 'all' && !D.one ? (c, j, g) => { const h = c.h + 3 * (g - M.strandAt(c, j)); return h < M.H_MIN || h > M.H_MAX ? null : { h }; } : D.one ? M.pullOne : M.pull; let c = tg === D.s0 ? D.c0 : null; for (let g = tg; !c && g !== D.s0; g -= Math.sign(tg - D.s0)) c = f(D.c0, D.j, g); if (!c) c = D.c0;
      const now = M.strandAt(c, D.j), left = want - now; D.far = Math.abs(left) > .75; D.dy = Math.sign(left) * Math.min(.62, Math.abs(left) * (D.far ? .5 : .8)); if (now !== D.cur) A.tick(); D.cur = now; D.c = c; ok = JSON.stringify(c) !== JSON.stringify(D.c0);
      E.setCell(s, D.span, ok ? c : D.c0); const n = M.chordName(c, s.mode); D.tag = `${M.solName(now, c, s.mode)} · ${n.rn}`; const S = A.comp.G.sp[D.span]; A.field.bend({ i: M.mod(D.j, 3), dy: D.dy, t0: S.t0, t1: S.t1 }); D.dir = dir;
    } else if (D.k === 'late') { const l = Math.round((D.t - D.q0.t + D.l0) / 2) * 2; ok = E.setLate(s, D.span, D.i, l, A.scope === 'all'); if (!ok) { D.tag = '더 갈 수 없어요'; return; } const L = E.getCell(s, D.span).late || [0, 0, 0], v = A.scope === 'all' ? L.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0) : L[D.i]; D.tag = v ? `${Say.beats(v)} ${v > 0 ? '늦게' : '일찍'}` : '제때'; ok = JSON.stringify(E.getCell(s, D.span)) !== JSON.stringify(E.getCell(D.base, D.span)); }
    else if (D.k === 'draw') { if (!D.map.size) return; const L = lineOf(D); D.part = E.add(s, L.m, D.v, L.t); ok = !!D.part; }
    else if (D.k === 'bow') { if (!D.moved) return; const G = A.base.G, p = s.parts[D.i], z = G.at(D.q0.t).p, off = p.dy || 0; ok = E.bow(s, p, D.q0.t, M.phiIn(z, D.p - off) - M.phiIn(z, D.q0.p - off)); D.part = p; }
    else if (D.k === 'move') { const p = s.parts[D.i], o = D.base.parts[D.i], dt = Math.round((D.t - D.q0.t) / 2) * 2, dy = Math.round(D.p - D.q0.p); E.move(s, p, o.t + dt, M.clamp((o.dy || 0) + dy, -14, 14)); ok = true; D.part = p; D.tag = [dt ? `${Say.beats(dt)} ${dt > 0 ? '뒤로' : '앞으로'}` : '', dy ? `${Math.abs(dy)}칸 ${dy > 0 ? '위로' : '아래로'}` : ''].filter(Boolean).join(', ') || '제자리'; }
    else if (D.k === 'echo') { const p = s.parts[D.i], gap = E.pitchOf(s, p), n = D.moved ? Math.max(0, Math.round((D.t - D.q0.t) / gap + .3)) : 0, dy = n ? Math.round((D.p - D.q0.p) / n) : 0; if (n) E.echo(s, p, n, dy); ok = n > 0; D.part = p; D.n = n; D.dy = dy; D.tag = n ? `${n}번 더${dy ? `, ${Math.abs(dy)}칸씩 ${dy > 0 ? '위로' : '아래로'}` : ''}` : '옆으로 끌면 이어 놓아요'; }
    else if (D.k === 'breath') { const b = M.clamp(Math.floor(D.t / T), 0, s.dyn.length - 1), v = M.clamp(D.v0 + D.up * (D.y0 - D.y) / Math.max(120, K.h * .34), 0, 1), q = Math.round(v * 20) / 20; D.set = D.set || new Map(); const o = D.lb == null ? b : D.lb; for (let i = Math.min(o, b); i <= Math.max(o, b); i++) D.set.set(i, q); D.lb = b; for (const [i, x] of D.set) s.dyn[i] = x; ok = D.moved; D.tag = Say.loud(q); }
    D.ok = ok; D.song = s; if (D.part) A.sel = s.parts.indexOf(D.part); A.show(s);
  }
  // 손끝의 소리
  function sing() {
    const D = A.act, S = A.sound; if (!D || !S.on || D.k === 'breath') return; const G = A.comp.G;
    if (D.k === 'pull') { S.chord(G.b[D.span], G.sp[D.span].c, { j: D.j, y: M.at3(G.b[D.span], D.j) + (D.dy || 0) }); return; }
    if (D.k === 'late') { const z = G.at(M.clamp(D.t, G.sp[D.span - 1].t0, G.sp[D.span].t1 - 1)); S.chord(z.p, z.c, null, z.src); return; }
    const v = D.k === 'draw' ? D.v : A.song.parts[A.sel] ? A.song.parts[A.sel].v : 0, t = D.k === 'bow' ? D.q0.t : D.t, z = G.at(t), n = A.comp.lead[v].find(n => n.t <= t && t < n.t + n.d); S.chord(z.p, z.c, null, z.src); S.tone(n ? n.m : M.midiAt(M.clamp(Math.round(D.p), M.LO, M.HI), z, A.song), v);
  }
  A.work = () => { if (A.act) { if (A.act.dirty) work(); sing(); } };
  /* ---------- 놓기 ---------- */
  function up(e) {
    if (e.pointerId === extra) { extra = null; return; } if (e.pointerId !== id) return; const D = A.act; id = extra = null; if (!D) return;
    if (D.dirty) work(); A.act = null; A.field.bend(null); A.sound.release(); const s = D.song || D.base, G = A.comp.G, tap = !D.moved, bt = M.barTicks(s);
    if (D.k === 'pull') { const S = G.sp[D.span]; if (D.ok) { A.commit(s, Say.pulled(D.c0, D.c, S.bar, s.mode, S.half)); A.hear(S.t0, S.t1); } else { A.show(D.base); if (D.flat && D.moved) A.say(D.flat); else A.sayCell(); if (tap) A.hear(S.t0, S.t1, true); else A.resume(S.t0); } }
    else if (D.k === 'late') { const S = G.sp[D.span]; if (D.ok) { A.commit(s, `${S.bar + 1}마디: ${Say.late(G.sp[D.span - 1].c, E.getCell(s, D.span), s.mode, A.lesson.exam)}`); A.focus = { span: D.span, j: D.j }; A.hear(S.t0, S.t1); } else { A.show(D.base); A.resume(S.t0); } }
    else if (D.k === 'draw' && tap) { const c = E.copy(D.base), t = Math.floor(D.q0.t / T) * T, p = E.dot(c, D.v, t, T, M.clamp(Math.round(D.q0.p), M.LO, M.HI)); if (p) { A.sel = c.parts.indexOf(p); A.hold = false; A.pick = null; A.commit(c, null, p); A.poke(t, D.v); } }
    else if (D.k === 'draw') { if (D.ok) { A.sel = s.parts.indexOf(D.part); A.hold = false; A.pick = null; A.commit(s, null, D.part); A.hear(D.part.t, E.endOf(s, D.part)); } else { A.show(D.base); A.sel = D.sel; } }
    else if (D.k === 'bow' && tap) { A.show(D.base); A.sel = D.i; A.hold = true; A.pick = { t: D.n.t, at: D.q0.t }; { const L = A.comp.lead[D.v], n = L.find(n => n.t <= D.q0.t && D.q0.t < n.t + n.d) || L.find(n => n.t === D.n.t); if (n) { A.pick.at = M.clamp(D.q0.t, n.t, n.t + n.d - .01); A.say(Say.note(n, L, A.comp.G, A.song.mode, A.lesson.exam ? A.song : null)); } } A.poke(D.n.t, D.v); }
    else if (tap && (D.k === 'echo' || D.k === 'move')) { A.show(D.base); A.say(D.k === 'echo' ? '옆으로 끌면 같은 조각을 이어 놓아요. 비스듬히 끌면 한 칸씩 옮겨 가요.' : '끌면 조각을 다른 때나 다른 높이로 옮겨요.'); A.resume(); }
    else if (D.k === 'bow' || D.k === 'move' || D.k === 'echo') {
      const p = D.part; if (!D.ok) { A.show(D.base); A.resume(); } else { A.sel = s.parts.indexOf(p); const L = E.names(s).find(x => x.p === p), n = s.parts.filter(q => q.m === p.m).length, gone = D.k === 'bow' ? [] : E.covered(D.base, s, D.base.parts[D.i]), g2 = E.pitchOf(s, p), to = s.parts.filter(q => q !== p && q.m === p.m && q.v === p.v && q.t > p.t && q.t <= p.t + g2 * D.n && (q.t - p.t) % g2 === 0); A.hold = true; A.commit(s, D.k === 'bow' ? (n > 1 ? `‘${L.c}’ 조각이 나오는 ${n}곳이 함께 휘었어요.` : null) : (D.k === 'echo' ? `‘${L.c}’ 조각을 ${D.n}번 더 이어 놓았어요${D.dy ? `(${Math.abs(D.dy)}칸씩 ${D.dy > 0 ? '위' : '아래'}로)` : ''}. ${A.lesson.exam ? '' : Say.echoed(M.compile(s), p, to)}` : `‘${L.c}’ 조각을 옮겼어요: ${D.tag}.`) + over(gone), p); A.hear(p.t, D.k === 'echo' ? p.t + E.pitchOf(s, p) * (D.n + 1) : E.endOf(s, p)); }
    } else if (D.k === 'breath') { if (D.ok) { const b = [...D.set.keys()].sort((x, y) => x - y), a = b[0], z = b[b.length - 1]; A.commit(s, `${Math.floor(a / s.beats) + 1}마디${Math.floor(z / s.beats) > Math.floor(a / s.beats) ? `부터 ${Math.floor(z / s.beats) + 1}마디까지` : ''}: ${Say.breath(b.map(i => D.set.get(i)))}`); if (!A.sound.playing) A.hear(a * T, (z + 1) * T); } else A.show(D.base); }
    A.refresh(); A.wake(); void bt;
  }
  function cancel(e) { if (e.pointerId !== id) return; const D = A.act; id = extra = null; A.act = null; A.field.bend(null); A.sound.release(); if (D) { A.sel = D.sel; A.show(D.base); A.resume(); } A.refresh(); A.wake(); }
  A.drop = () => { if (id != null) cancel({ pointerId: id }); };                             // 화면 크기가 바뀌면 잡고 있던 것을 놓는다
  function hover(e) { const q = at(e), o = A.hover; let c = ''; if (A.tool === 'pull') { const s = seam(q), k = spanAt(q.t), [j] = nearest(A.field.col(q.t), q.p); if (s) c = 'ew-resize'; else { A.hover = { span: k, j }; const i = M.mod(j, 3); c = k && (A.scope === 'all' || A.comp.G.b[k - 1][i] !== A.comp.G.b[k][i]) ? 'move' : 'ns-resize'; } } else if (A.tool === 'draw') { const near = h => h && A.sel != null && Math.hypot(h[0] - q.x, h[1] - q.y) < 27; c = near(K.tail) ? 'e-resize' : near(K.grip) ? 'move' : line(q) ? 'ns-resize' : 'crosshair'; } else c = 'ns-resize'; cv.style.cursor = c; if (A.tool === 'pull' && (!o || !A.hover || o.span !== A.hover.span || o.j !== A.hover.j)) A.wake(); }
  cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', cancel); cv.addEventListener('pointerleave', () => { if (A.hover) { A.hover = null; A.wake(); } });
  cv.addEventListener('contextmenu', e => e.preventDefault());

  /* ---------- 자판: 손으로 하는 일을 모두 화살표로 ---------- */
  cv.addEventListener('keydown', e => {
    const V = { ArrowUp: 1, ArrowDown: -1 }[e.key], H = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (e.ctrlKey || e.metaKey || e.altKey) return; let on = true; A.keys = true; document.body.classList.add('keys'); if ((A.ab || A.idea) && (V || /^(Enter|Backspace|Delete)$/.test(e.key))) A.leaveAB();
    if (A.tool === 'pull') { if (!A.focus) A.focus = { span: 0, j: 0 }; const n = A.comp.G.sp.length; if (H && e.shiftKey) A.do.late(H); else if (H) { A.focus = { ...A.focus, span: M.clamp(A.focus.span + H, 0, n - 1) }; A.reveal(A.comp.G.sp[A.focus.span].t0); A.sayCell(); } else if (V && e.shiftKey) { A.focus = { ...A.focus, j: M.clamp(A.focus.j + V, -2, 3) }; A.sayCell(); } else if (V) A.do.pull(V); else on = false; }
    else if (A.tool === 'draw') { const c = A.cur || (A.cur = { t: 0, d: T, y: 0 }), end = A.comp.end; if (e.shiftKey && H) c.d = M.clamp(c.d + 2 * H, 2, 16); else if (H) { c.t = M.clamp(c.t + (H > 0 ? c.d : -Math.min(c.d, T)), 0, end - 2); A.reveal(c.t); } else if (V) c.y = M.clamp(c.y + V * (e.shiftKey ? 7 : 1), M.LO, M.HI); else if (e.key === 'Enter' && e.shiftKey) { const n = A.comp.lead[A.voice].find(n => n.t <= c.t && c.t < n.t + n.d); if (n) { A.sel = A.song.parts.indexOf(n.p); A.hold = true; A.pick = { t: n.t, at: c.t }; A.refresh(); A.say(`${Say.note(n, A.comp.lead[A.voice], A.comp.G, A.song.mode, A.lesson.exam ? A.song : null)} 아래 단추로 올리거나 내리고, 끊거나 지울 수 있어요.`); A.poke(n.t, A.voice); } else A.say('이 자리에는 고를 음이 없어요.'); } else if (e.key === 'Enter') { const s = E.copy(A.song), p = E.dot(s, A.voice, c.t, c.d, c.y); if (p) { A.sel = s.parts.indexOf(p); A.hold = false; A.pick = null; A.commit(s, null, p); A.poke(c.t, A.voice); c.t = Math.min(end - 2, c.t + c.d); A.reveal(c.t); } } else if (e.key === 'Backspace' || e.key === 'Delete') { const s = E.copy(A.song), t = e.key === 'Delete' ? c.t : Math.max(0, c.t - c.d); if (E.rub(s, A.voice, t, t + c.d)) { A.sel = null; A.commit(s, '지웠어요.'); } c.t = t; } else if (e.key === 'Escape') { A.sel = A.pick = null; A.refresh(); } else on = false; if (on && (H || V)) { const z = A.comp.G.at(c.t); A.say(`${Math.floor(c.t / M.barTicks(A.song)) + 1}마디 ${Say.when(c.t, A.song)}, ${M.solAt(c.y, z, A.song.mode)}, 길이 ${Say.beats(c.d)}`); if (V) A.note(M.midiAt(c.y, z, A.song)); } }
    else { const c = A.cur || (A.cur = { t: 0, d: T, y: 0 }), b = Math.floor(c.t / T); if (H) { const k = M.clamp(b + H, 0, A.song.dyn.length - 1); c.t = k * T; A.reveal(c.t); A.say(`${Math.floor(k / A.song.beats) + 1}마디 ${Say.when(c.t, A.song)}: ${Say.loud(A.song.dyn[k])}`); } else if (V) { const s = E.copy(A.song); s.dyn[b] = Math.round(M.clamp(s.dyn[b] + V * .1, 0, 1) * 20) / 20; A.commit(s, `${Math.floor(b / s.beats) + 1}마디 ${Say.when(b * T, s)}: ${Say.loud(s.dyn[b])}(${Math.round(s.dyn[b] * 10)})`); } else on = false; }
    if (on) { e.preventDefault(); e.stopPropagation(); A.touch(); A.wake(); }
  });
  cv.addEventListener('focus', () => { if (document.body.classList.contains('keys')) A.say(A.help()); });
}
