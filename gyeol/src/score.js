// 오선 악보. plan()은 '무엇을 적을지'만 정하고(화면과 무관, 시험은 node test/score.check.mjs), draw()가 VexFlow로 그린다.
//
// plan(song, comp) → { beats, bars, ticks(한 마디 틱), time:'4/4', staves(1|2),
//   key: { name:'Eb', vf:'Ebm', sig(올림표 +n · 내림표 -n), alters[도레미파솔라시 글자 7개], ko:'내림마단조' },
//   measures: [ { n(1부터), t0,
//     voices: [ [ { keys:['c/4'], accidentals:['#'|'n'|'b'|'##'|'bb'|null], courtesy, duration:'w|h|q|8|16', dots, ticks,
//                   ties:{ start, stop }, rest, whole(온마디 쉼표), tick(곡 처음부터 센 틱), i(comp.lead[v]의 몇 번째 음), lyric } ] ],
//     beams: [ [ [음 번호들] ] ],                       한 박 안에서만 묶는다
//     chords: [ { tick, rn:'V', letter:'G', text:'V  G' } ],
//     form: 'A' | "A'" | null } ] }                     그 마디에서 시작하는 조각(모양을 바꿔 놓은 것은 ')
import * as M from './music.js';

/* ---------- 조와 음 이름 ---------- */
const NAT = [0, 2, 4, 5, 7, 9, 11], ABC = 'CDEFGAB', KO = '다라마바사가나';
const KEYS = [                                                          // 으뜸음(도에서 반음 0…11)마다 이름과 조표 수. 조표는 여섯 개까지만 쓴다
  [['C', 0], ['Db', -5], ['D', 2], ['Eb', -3], ['E', 4], ['F', -1], ['F#', 6], ['G', 1], ['Ab', -4], ['A', 3], ['Bb', -2], ['B', 5]],
  [['C', -3], ['C#', 4], ['D', -1], ['Eb', -6], ['E', 1], ['F', -4], ['F#', 3], ['G', -2], ['G#', 5], ['A', 0], ['Bb', -5], ['B', 2]]];
const FIFTHS = [3, 0, 4, 1, 5, 2, 6];                                   // 올림표가 붙는 차례(파 도 솔 …), 내림표는 거꾸로
const SIGN = { '-2': 'bb', '-1': 'b', 0: 'n', 1: '#', 2: '##' }, MARK = { '-2': '♭♭', '-1': '♭', 0: '', 1: '♯', 2: '♯♯' };
export function keyOf(song) {
  const minor = song.mode === 1, [name, sig] = KEYS[minor ? 1 : 0][M.mod(song.tonic || 0, 12)], alters = [0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < Math.abs(sig); i++) alters[sig > 0 ? FIFTHS[i] : FIFTHS[6 - i]] = sig > 0 ? 1 : -1;
  const L = ABC.indexOf(name[0]), a = name[1] === '#' ? 1 : name[1] === 'b' ? -1 : 0;
  return { name, vf: name + (minor ? 'm' : ''), sig, alters, ko: (a > 0 ? '올림' : a < 0 ? '내림' : '') + KO[L] + (minor ? '단조' : '장조'), home: L + 7 * Math.round((60 + (song.tonic || 0) - a - NAT[L]) / 12 - 1) };
}
// 음계 칸 + 실제 높이 → 글자·옥타브·변화(글자는 칸이 정하고, 변화는 실제 높이와의 차이)
function spell(key, step, midi) {
  const k = key.home + step, l = M.mod(k, 7), oct = Math.floor(k / 7);
  return { l, oct, a: midi - 12 * (oct + 1) - NAT[l] };
}

/* ---------- 화음 이름 ---------- */
function letterName(key, c, song) {
  const r = M.rootOf(c.h), d = [0, 0, 0], iv = [0, 0, 0], at = st => M.midi(st, c, song), nm = st => { const p = spell(key, st, at(st)); return ABC[p.l] + MARK[p.a]; };
  for (let j = 0; j < 3; j++) { const deg = M.mod(M.strand(c.h, j) - r, 7) / 2; d[deg] = c.d ? c.d[j] : 0; iv[deg] = M.mod(at(M.strandAt(c, j)) - at(r), 12); }
  const [R, T, F] = d, seven = R < 0 ? (iv[0] === 11 ? 'maj7' : '7') : '', dim = !F && iv[2] === 6;
  let q = T || iv[1] !== 3 ? '' : dim ? (seven ? 'm7♭5' : 'dim') : 'm';
  if (F > 0 && !seven && iv[2] === 9) q += '6';
  if (q !== 'm7♭5') q += seven;
  if (T) q += T > 0 ? (iv[1] === 5 ? 'sus4' : 'sus(♯4)') : iv[1] === 2 ? 'sus2' : 'sus(♭2)';
  if (T && dim) q += '(♭5)';                                            // 감5도 위의 sus: 그냥 sus4라고 적으면 5음을 완전5도로 읽는다
  if (F > 0 && (seven || iv[2] !== 9)) q += iv[2] === 9 ? '(6)' : '(♭6)';
  if (F < 0) q += iv[2] === 6 ? '(♯11)' : '(11)';
  if (R > 0) q += iv[0] === 2 ? 'add9' : '(♭9)';
  return nm(r) + q + (c.b != null && c.b !== r ? '/' + nm(c.b) : '');
}

/* ---------- 길이 나누기 ---------- */
const VAL = { 1: ['16', 0], 2: ['8', 0], 3: ['8', 1], 4: ['q', 0], 6: ['q', 1], 8: ['h', 0], 12: ['h', 1], 16: ['w', 0] };
// 마디 안 k에서 시작하는 길이 d를 음표 하나로 적어도 박이 보이는지
function single(k, d, bt) {
  const o = k % 4, mid = bt === 16 && k < 8 && k + d > 8;                 // 4박자의 가운데(셋째 박)를 가리는지
  if (o + d <= 4) return true;                                          // 한 박 안
  if (o === 0) return d === 4 || (d === 6 && !mid) || d === 8 || d === 12 || d === 16;
  return o === 2 && (d === 4 || d === 6) && !mid;                        // 엇박 4분음표
}
function split(k, d, bt) {
  if (single(k, d, bt)) return [d];
  const e = k + d; let c = k % 4 ? k + 4 - (k % 4) : e - (e % 4 || 4);
  if (bt === 16 && k < 8 && e > 8) c = 8;
  return [...split(k, c - k, bt), ...split(c, e - c, bt)];
}
function rests(k, d, bt) {                                              // 쉼표는 점 없이, 박에 맞춰
  if (k === 0 && d === bt) return [d];
  const out = [];
  while (d) { const v = bt === 16 && k % 8 === 0 && d >= 8 ? 8 : k % 4 === 0 && d >= 4 ? 4 : k % 2 === 0 && d >= 2 ? 2 : 1; out.push(v); k += v; d -= v; }
  return out;
}

/* ---------- 적을 것 ---------- */
export function plan(song, comp) {
  const key = keyOf(song), bt = M.barTicks(song), end = M.total(song), staves = comp.lead[1] && comp.lead[1].length ? 2 : 1;
  const measures = Array.from({ length: song.bars }, (_, b) => ({ n: b + 1, t0: b * bt, voices: [], beams: [], chords: [], form: null }));
  for (let v = 0; v < staves; v++) {
    measures.forEach(m => { m.voices.push([]); m.beams.push([]); });
    const put = (t, d, note, i) => {                                    // 마디마다 자르고, 마디 안에서 다시 나눈다
      const t1 = t + d;
      for (let a = t; a < t1;) {
        const b = Math.floor(a / bt), k = a - b * bt, len = Math.min(t1 - a, bt - k);
        for (const x of (note ? split : rests)(k, len, bt)) {
          const whole = !note && x === bt, [duration, dots] = whole ? ['w', 0] : VAL[x];
          measures[b].voices[v].push({ keys: [note ? ABC[note.l].toLowerCase() + '/' + note.oct : whole ? 'd/5' : 'b/4'], accidentals: [null], courtesy: false, duration, dots, ticks: x, ties: { start: !!note && a + x < t1, stop: !!note && a > t }, rest: !note, whole, tick: a, i: note ? i : -1, lyric: null, note });
          a += x;
        }
      }
    };
    let t = 0;
    comp.lead[v].forEach((n, i) => {
      const a = Math.max(t, n.t), z = Math.min(end, n.t + n.d); if (z <= a) return;
      if (a > t) put(t, a - t, null);
      put(a, z - a, spell(key, n.s, n.m), i); t = z;
    });
    if (t < end) put(t, end - t, null);
    // 임시표: 조표와 그 마디에서 이미 나온 것을 따른다. 바로 앞에서 다르게 울린 글자가 제자리로 오면 괄호 임시표로 알려 준다
    const heard = {};
    measures.forEach((m, b) => {
      const now = {};
      m.voices[v].forEach(x => {
        const p = x.note; delete x.note; if (!p) return;
        const k = p.l + '/' + p.oct, cur = k in now ? now[k] : key.alters[p.l], h = heard[p.l];
        if (!x.ties.stop) {                                             // 이어진 음에는 다시 붙이지 않는다(그 마디의 다음 음에는 효력이 없다)
          if (p.a !== cur) { x.accidentals[0] = SIGN[p.a]; now[k] = p.a; }
          else if (h && h.a !== p.a && b - h.b <= 1) { x.accidentals[0] = SIGN[p.a]; x.courtesy = true; }
        }
        heard[p.l] = { a: p.a, b };
      });
      let g = [], beat = -1; const L = m.voices[v], shut = () => { if (g.length > 1) m.beams[v].push(g); g = []; };
      L.forEach((x, i) => { const q = Math.floor((x.tick - m.t0) / M.TICKS); if (q !== beat) shut(); beat = q; if (!x.rest && x.ticks < M.TICKS) g.push(i); else shut(); }); shut();
    });
  }
  for (const s of M.spans(song)) {
    const rn = M.chordName(s.c, song.mode).rn, letter = letterName(key, s.c, song), L = measures[s.bar].chords;
    if (!L.length || L[0].rn !== rn || L[0].letter !== letter) L.push({ tick: s.t0, rn, letter, text: rn + '  ' + letter });
  }
  const names = {}; let nn = 0;
  (song.parts || []).filter(p => !p.v).sort((a, b) => a.t - b.t).forEach(p => {
    if (!names[p.m]) names[p.m] = String.fromCharCode(65 + (nn++ % 26));
    const m = measures[Math.floor(p.t / bt)]; if (m && !m.form) m.form = names[p.m] + (p.flip || p.rev || p.dy ? "'" : '');
  });
  return { beats: song.beats, bars: song.bars, ticks: bt, time: song.beats + '/4', staves, key, measures };
}

/* ---------- 라이브러리 ---------- */
let loading = null;
export function loadVex(base = './') {
  if (window.Vex && window.Vex.Flow) return Promise.resolve(window.Vex);
  return loading || (loading = new Promise((ok, no) => {
    const s = document.createElement('script'), fail = () => { loading = null; s.remove(); no(new Error('악보 도구를 불러오지 못했어요')); };
    s.src = base + 'lib/vexflow.js'; s.async = true; s.onerror = fail; s.onload = () => (window.Vex && window.Vex.Flow ? ok(window.Vex) : fail());
    document.head.appendChild(s);
  }));
}

/* ---------- 그리기 ---------- */
const HEAD = 11.75, PAD = 6, FS = 14, NS = 'http://www.w3.org/2000/svg';   // VexFlow 기본 크기의 음표 머리 너비 · 양옆 여백 · 화음 글자 크기
const wide = (t, f = FS) => [...t].reduce((w, c) => w + (/[iIl°()/ .]/.test(c) ? .36 : /[mMVD]/.test(c) ? .82 : .64), 0) * f;
const labelW = (c, two) => (two ? Math.max(wide(c.rn), wide(c.letter)) : wide(c.rn) + 6 + wide(c.letter)) + 10;
function inner(host) {
  const cs = window.getComputedStyle ? window.getComputedStyle(host) : null, p = cs ? (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0) : 0;
  return (host.clientWidth || 640) - p;
}
// opt: { width(px, 없으면 host 너비), per(한 줄 마디 수), form(조각 글자 보이기), font, ink }
export function draw(host, song, comp, opt = {}) {
  const V = window.Vex.Flow, P = plan(song, comp), ink = opt.ink || '#16120d', px = Math.max(240, opt.width || inner(host)), per = opt.per || (px >= 900 ? 4 : 2), MINS = 9.1 / HEAD;
  const el = (tag, at, up, text) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; if (up) up.appendChild(e); return e; };
  // 1) 마디마다 음표를 만들고 가장 좁은 너비를 잰다
  const cells = P.measures.map(m => {
    const f = new V.Formatter(), beams = [], notes = [], voices = m.voices.map((L, v) => {
      const N = L.map(x => {
        const n = new V.StaveNote({ keys: x.keys, duration: x.duration + (x.rest ? 'r' : ''), dots: x.dots, auto_stem: !x.rest, align_center: x.whole });
        if (x.accidentals[0]) { const a = new V.Accidental(x.accidentals[0]); if (x.courtesy) a.setAsCautionary(); n.addModifier(a, 0); }
        if (x.dots) V.Dot.buildAndAttach([n], { all: true });
        n.setLedgerLineStyle({ strokeStyle: ink, lineWidth: 1.2 });
        return n;
      });
      notes.push(N); beams.push(m.beams[v].map(g => new V.Beam(g.map(i => N[i]), true)));
      const o = new V.Voice({ num_beats: P.beats, beat_value: 4 }).setMode(V.Voice.Mode.SOFT).addTickables(N); f.joinVoices([o]); return o;
    });
    // VexFlow의 어림은 두 성부의 리듬이 다르면 지나치게 넓어서, 소리 나는 자리 수로 센 너비와 견주어 작은 쪽을 쓴다
    const need = {}; m.voices.forEach(L => L.forEach(x => { if (!x.whole) need[x.tick] = Math.max(need[x.tick] || 0, 20 + (x.accidentals[0] ? (x.courtesy ? 18 : 11) : 0) + (x.dots ? 7 : 0) + (x.ties.start ? 8 : 0)); }));
    const own = Object.keys(need).reduce((w, k) => w + need[k], 14);
    return { m, f, notes, beams, voices, min: Math.max(56, Math.min(own, f.preCalculateMinTotalWidth(voices) * .92 + 6)) };
  });
  // 2) 줄 나누기: 넓으면 4마디, 좁으면 2마디. 음표 머리가 9px보다 작아져야만 들어가는 줄은 반으로 나눈다(좁은 화면에서는 조금 조여서라도 2마디를 지킨다)
  const stave = (x, w, first, time) => { const s = new V.Stave(x, -40, w, { fill_style: ink }); s.setBegBarType(V.Barline.type.NONE); if (first) { s.addClef('treble'); if (P.key.sig) s.addKeySignature(P.key.vf); if (time) s.addTimeSignature(P.time); } return s; };
  const tail = V.Stave.defaultPadding + 4, lead = (first, time) => stave(0, 600, first, time).getNoteStartX() + tail, L0 = lead(false), L1 = lead(true, false), LT = lead(true, true);
  const base = []; for (let b = 0; b < P.bars; b += per) base.push([b, Math.min(P.bars, b + per)]);
  const layout = two => {
    const need = cells.map(c => { const C = c.m.chords, k = C.length > 1 ? (C[1].tick - c.m.t0) / P.ticks : 1; return Math.max(c.min, C.length > 1 ? Math.max(labelW(C[0], two) / k, labelW(C[1], two) / (1 - k)) : C.length ? labelW(C[0], two) - 20 : 0); });
    const sum = ([a, z]) => { let w = 2 * PAD; for (let b = a; b < z; b++) w += need[b] + (b > a ? L0 : a ? L1 : LT); return w; };
    const cut = l => { const n = l[1] - l[0]; if (n < 2 || sum(l) * (per > 2 ? .95 : .9) <= px / MINS) return [l]; const h = l[0] + Math.ceil(n / 2); return [...cut([l[0], h]), ...cut([h, l[1]])]; };
    const lines = base.reduce((o, l) => o.concat(cut(l)), []);
    return { two, need, sum, lines, max: Math.max(...lines.map(sum)) };
  };
  const best = per > 2 ? M.clamp(px / 1000, 1, 1.3) : M.clamp(px / 560, 1, 1.35), one = layout(false), two = layout(true);
  const lay = one.lines.length > two.lines.length || one.max > Math.max(px / best, two.max * 1.05) ? two : one;
  const s = M.clamp(px / lay.max, MINS, best), W = Math.max(px / s, lay.max * .82);           // 아주 좁은 화면의 빽빽한 마디: 조금 조이고, 그래도 넘치면 옆으로 넓어진다
  // 3) 줄마다 그린다. 보표는 저마다 0에서 그린 뒤 실제로 차지한 높이만큼 내려 놓는다
  const box = document.createElement('div'), R = new V.Renderer(box, V.Renderer.Backends.SVG); R.resize(W, 100);
  const ctx = R.getContext(), svg = box.querySelector('svg'), text = (g, x, y, t, at) => el('text', { x: x.toFixed(1), y: y.toFixed(1), 'font-size': FS, fill: ink, stroke: 'none', ...(opt.font ? { 'font-family': opt.font } : {}), ...at }, g, t);
  let Y = 2;
  lay.lines.forEach(([a, z], li) => {
    const last = z === P.bars, sum = lay.sum([a, z]), full = W - 2 * PAD, short = last && z - a < per, line = short ? Math.min(full, Math.max(sum * 1.12, full * (z - a) / per + (a ? L1 : LT) * .5)) : full;
    const extra = line + 2 * PAD - sum, mean = lay.need.slice(a, z).reduce((x, y) => x + y, 0) / (z - a);
    const w = []; for (let b = a; b < z; b++) w.push(lay.need[b] + (b > a ? L0 : a ? L1 : LT) + extra * (1 + lay.need[b] / mean) / 2 / (z - a));
    const sys = ctx.openGroup('system'), at = [], lab = []; let y = 0;
    for (let v = 0; v < P.staves; v++) {
      const g = ctx.openGroup('staff'), seq = []; let x = PAD, top = -15, bot = 57;       // 높은음자리표가 차지하는 높이
      for (let b = a; b < z; b++) {
        const c = cells[b], st = stave(x, w[b - a], b === a, !b); if (last && b === z - 1) st.setEndBarType(V.Barline.type.END);
        st.setContext(ctx).draw(); (at[b - a] = at[b - a] || []).push(st); x += w[b - a];
        c.notes[v].forEach((n, i) => { n.setStave(st); seq.push({ n, x: c.m.voices[v][i] }); });
      }
      for (let b = a; b < z; b++) {                                     // 같은 마디의 두 성부는 함께 줄을 맞춘다
        const c = cells[b], st = at[b - a][v]; if (!v) c.f.formatToStave(c.voices, st);
        c.voices[v].draw(ctx, st); c.beams[v].forEach(q => q.setContext(ctx).draw());
      }
      seq.forEach(({ n, x: q }, i) => {
        if (q.ties.stop && !i) new V.StaveTie({ first_note: null, last_note: n, first_indices: [0], last_indices: [0] }).setContext(ctx).draw();
        if (q.ties.start) new V.StaveTie({ first_note: n, last_note: seq[i + 1] ? seq[i + 1].n : null, first_indices: [0], last_indices: [0] }).setContext(ctx).draw();
        if (q.rest) return;
        const m = q.accidentals[0] ? 17 : q.ties.start || q.ties.stop ? 15 : 7, E = n.hasStem() ? n.getStemExtents() : { topY: 20, baseY: 20 }, ys = [n.getYs()[0] - m, n.getYs()[0] + m, E.topY, E.baseY];
        top = Math.min(top, ...ys); bot = Math.max(bot, ...ys);
      });
      Array.from(g.querySelectorAll('.vf-stavenote')).forEach((e, i) => { const q = seq[i] && seq[i].x; if (q) { e.setAttribute('data-t', q.tick); e.setAttribute('data-d', q.ticks); e.setAttribute('data-v', v); } });   // 소리에 맞춰 짚을 수 있게
      if (seq.some(q => q.x.lyric)) { bot += 16; seq.forEach(q => { if (q.x.lyric) text(g, q.n.getAbsoluteX() + 6, bot, q.x.lyric, { 'text-anchor': 'middle' }); }); bot += 4; }
      ctx.closeGroup();
      if (!v) {                                                          // 화음 이름은 첫 보표 위, 줄마다 같은 높이
        const h = lay.two ? FS + 2 : 0, cy = Math.min(-12, top - 7) - h;
        for (let b = a; b < z; b++) {
          const c = cells[b], st = at[b - a][0], x0 = st.getNoteStartX() + 12, pts = [[0, x0]], xe = st.getX() + st.getWidth();
          c.m.voices.forEach((L, u) => L.forEach((q, i) => { if (!q.whole && !u) pts.push([q.tick - c.m.t0, c.notes[u][i].getAbsoluteX()]); })); pts.push([P.ticks, xe]);
          c.m.chords.forEach(k => { const t = k.tick - c.m.t0; let i = pts.length - 1; while (i > 0 && pts[i][0] > t) i--; const p = pts[i], q = pts[i + 1] || p; lab.push({ k, x: q[0] > p[0] ? p[1] + (q[1] - p[1]) * (t - p[0]) / (q[0] - p[0]) : p[1] }); });
          if (b === a) text(g, PAD, cy + h, c.m.n, { 'font-size': 11, class: 'bar-no' });
          if (opt.form && c.m.form) text(g, b === a ? PAD : st.getX() + 2, cy - FS - 3, c.m.form, { class: 'form', 'font-weight': 700 });
        }
        lab.forEach(({ k, x: lx }, i) => {
          const room = (lab[i + 1] ? lab[i + 1].x : PAD + line + 14) - lx, f = Math.max(.6, Math.min(1, room / labelW(k, lay.two))) * FS, e = text(g, lx, cy, null, { class: 'chord', 'font-size': f.toFixed(1), 'data-t': k.tick });
          el('tspan', { class: 'rn', 'font-weight': 700 }, e, k.rn); el('tspan', lay.two ? { class: 'letter', x: lx.toFixed(1), dy: (f + 2).toFixed(1) } : { class: 'letter', dx: 6 }, e, k.letter);
        });
        top = cy - FS - (opt.form ? FS + 4 : 0);
      }
      const dy = y - top; g.setAttribute('transform', `translate(0 ${dy.toFixed(1)})`); at.dy = (at.dy || []).concat(dy); y = dy + bot + 10;
    }
    if (P.staves > 1) el('path', { d: `M${PAD} ${at.dy[0].toFixed(1)}V${(at.dy[1] + 40).toFixed(1)}`, stroke: ink, 'stroke-width': 1.4, fill: 'none' }, sys);
    ctx.closeGroup(); sys.setAttribute('transform', `translate(0 ${Y.toFixed(1)})`); Y += y + (li < lay.lines.length - 1 ? 10 : 0);
  });
  // 4) 색을 하나로 모으고 크기를 맞춘다
  [svg, ...Array.from(svg.querySelectorAll('*'))].forEach(e => ['fill', 'stroke'].forEach(k => { const c = e.getAttribute(k); if (c && c !== 'none') e.setAttribute(k, ink); }));
  const height = Math.ceil(Y * s);
  svg.setAttribute('viewBox', `0 0 ${W.toFixed(1)} ${Y.toFixed(1)}`); svg.setAttribute('width', Math.round(W * s)); svg.setAttribute('height', height); svg.style.cssText = 'display:block' + (W * s > px + 1 ? '' : ';max-width:100%;height:auto');   // 인쇄처럼 자리가 좁아지면 함께 줄어든다
  ['font-family', 'font-size', 'font-weight', 'font-style'].forEach(k => svg.removeAttribute(k));   // 글꼴은 페이지를 따른다
  svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', `악보: ${P.key.ko}, ${P.beats}박자, ${P.bars}마디`);
  host.textContent = ''; host.appendChild(svg);
  return { height, svg };
}
