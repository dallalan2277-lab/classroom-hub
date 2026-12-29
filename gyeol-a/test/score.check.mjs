// 악보 시험: 만들어 낸 곡을 plan()으로 적고, 악보를 읽는 사람처럼 다시 읽어 원래 멜로디가 나오는지 본다(화면 없이).
import * as M from '../src/music.js';
import { clean } from '../src/store.js';
import { plan } from '../src/score.js';
let bad = 0; const ok = (c, m) => { if (!c && ++bad <= 12) console.log('✗', m); return c; };
const VALUE = { w: 16, h: 8, q: 4, 8: 2, 16: 1 }, SIGN = { bb: -2, b: -1, n: 0, '#': 1, '##': 2 }, PC = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, ORDER = 'fcgdaeb', ABC = 'cdefgab';

/* ---------- 곡 만들기(씨앗이 같으면 늘 같은 곡) ---------- */
export function make(seed) {
  let r = (seed * 7919 + 17) % 2147483647; const R = () => (r = (r * 16807) % 2147483647) / 2147483647, I = (a, b) => a + Math.floor(R() * (b - a + 1)), P = p => R() < p;
  const beats = P(.35) ? 3 : 4, bars = I(2, 12), bt = beats * 4, end = bars * bt;
  const cell = () => { const c = { h: P(.35) ? (P(.5) ? -2 : 5) : I(-9, 9) }; if (P(.2)) c.b = I(0, 6); if (P(.25)) c.d = [I(-1, 1), I(-1, 1), I(-1, 1)]; if (P(.15)) c.late = [I(-2, 4), 0, I(-2, 4)]; return c; };
  const o = { beats, bars, tonic: seed % 12 - 5, mode: Math.floor(seed / 12) % 2, pull: R(), h: Array.from({ length: bars }, () => (P(.35) ? [cell(), cell()] : [cell()])), motifs: {}, parts: [] };
  for (let k = I(1, 4); k > 0; k--) {
    const n = Math.min(end, I(1, bt * 3)), abs = P(.5) ? 1 : 0, y = [], cut = []; let v = I(-3, 9);
    for (let i = 0; i < n; i++) { if (P(.3)) { v = M.clamp(v + I(-3, 3), -7, 14); cut.push(i); } else if (P(.05)) cut.push(i); y.push(P(.05) ? null : abs ? v : v * 3 / 7 + R() * .5); }
    o.motifs['m' + k] = { n, y, cut, abs, r: P(.6) ? 0 : I(1, 7), dot: P(.2) ? 1 : 0 };
    for (let q = I(1, 3); q > 0; q--) o.parts.push({ m: 'm' + k, v: P(.3) ? 1 : 0, t: P(.5) ? I(0, bars - 1) * bt : I(0, end - 1), dy: P(.3) ? I(-3, 3) : 0, flip: P(.15), rev: P(.15) });
  }
  return clean(o);
}

/* ---------- 악보 읽기: 조표 + 마디 안 임시표 + 붙임줄 ---------- */
function read(P, v, id) {
  const sig = {}; for (const l of ABC) sig[l] = 0;
  for (let i = 0; i < Math.abs(P.key.sig); i++) sig[P.key.sig > 0 ? ORDER[i] : ORDER[6 - i]] = Math.sign(P.key.sig);
  ok([...ABC].every((l, i) => sig[l] === P.key.alters[i]), id + ' 조표 차례');
  const out = []; let held = null, t = 0; const last = {};
  P.measures.forEach((m, b) => {
    const L = m.voices[v], acc = {}; let sum = 0;
    L.forEach((x, i) => {
      const w = `${id} ${b + 1}마디 ${i + 1}번째`, len = x.whole ? P.ticks : VALUE[x.duration] * (x.dots ? 1.5 : 1);
      ok(len === x.ticks && x.tick === t, w + ' 길이·자리'); sum += x.ticks; t += x.ticks;
      const k = x.tick - m.t0; ok(k % 4 % 2 === 0 || Math.floor(k / 4) === Math.floor((k + x.ticks - 1) / 4), w + ' 박을 가림');
      ok(!(P.ticks === 16 && k < 8 && k + x.ticks > 8 && (k % 4 || x.ticks < 8)), w + ' 가운데 박을 가림');
      if (x.rest) { ok(!held && !x.ties.start && !x.ties.stop && !x.accidentals[0] && x.i === -1, w + ' 쉼표에 붙은 것'); return; }
      const [l, oc] = x.keys[0].split('/'), key = l + oc, sign = x.accidentals[0], base = key in acc ? acc[key] : sig[l]; let a = base;
      ok(!!held === x.ties.stop, w + ' 붙임줄 짝');
      if (x.ties.stop && held) { ok(held.key === key && !sign, w + ' 붙임줄 높이'); a = held.a; }
      else if (sign) { a = SIGN[sign]; ok(x.courtesy === (a === base), w + ' 군더더기 임시표'); acc[key] = a; }
      else ok(!(last[l] && b - last[l].b <= 1 && last[l].a !== a), w + ' 되돌아온 음에 알림표가 없음');
      last[l] = { a, b };
      const midi = 12 * (+oc + 1) + PC[l] + a, line = ABC.indexOf(l) + 7 * +oc;
      if (x.ties.stop && held) { const n = out[out.length - 1]; n.d += x.ticks; ok(n.i === x.i, w + ' 다른 음과 이어짐'); } else out.push({ t: x.tick, d: x.ticks, m: midi, line, i: x.i });
      held = x.ties.start ? { key, a } : null;
    });
    ok(sum === P.ticks, `${id} ${b + 1}마디 합 ${sum}`);
    // 기둥 묶기: 한 박 안에서 이어진 8분·16분음표는 모두, 그것만
    const want = []; let g = []; const shut = () => { if (g.length > 1) want.push(g); g = []; };
    L.forEach((x, i) => { if (g.length && Math.floor((L[g[0]].tick - m.t0) / 4) !== Math.floor((x.tick - m.t0) / 4)) shut(); if (x.rest || x.ticks > 3) shut(); else g.push(i); }); shut();
    ok(JSON.stringify(want) === JSON.stringify(m.beams[v]), `${id} ${b + 1}마디 묶기`);
  });
  ok(!held, id + ' 끝나지 않은 붙임줄'); return out;
}

/* ---------- 만들어 낸 곡 ---------- */
const N = 480; let notes = 0, signs = 0, kind = 0, ties = 0, bars = 0; const keys = new Set(), SC = [[0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]];
for (let q = 0; q < N; q++) {
  const s = make(q), c = M.compile(s), P = plan(s, c), id = `곡 ${q}`; keys.add(P.key.vf); bars += s.bars;
  ok(P.measures.length === s.bars && P.ticks === M.barTicks(s) && P.staves === (c.lead[1].length ? 2 : 1), id + ' 틀');
  const scale = SC[s.mode].map(x => M.mod(x + s.tonic, 12)).sort(), sig = [...ABC].map((l, i) => M.mod(PC[l] + P.key.alters[i], 12)).sort();
  ok(Math.abs(P.key.sig) <= 6 && '' + scale === '' + sig, id + ' 조표가 음계와 다름');
  for (let v = 0; v < P.staves; v++) {
    const got = read(P, v, id + (v ? ' 둘째' : '')), src = c.lead[v]; notes += src.length;
    ok(got.length === src.length && got.every((n, i) => n.t === src[i].t && n.d === src[i].d && n.m === src[i].m && n.i === i), id + ' 멜로디가 달라짐');
    ok(got.every((n, i) => src[i] && n.line - src[i].s === got[0].line - src[0].s), id + ' 글자가 칸을 따르지 않음');
    for (const m of P.measures) for (const x of m.voices[v]) { if (x.accidentals[0]) x.courtesy ? kind++ : signs++; if (x.ties.start) ties++; }
  }
  for (const x of M.spans(s)) {
    const L = P.measures[x.bar].chords, k = L.find(y => y.tick === x.t0) || L[0], r = M.rootOf(x.c.h), l = k.letter.match(/^([A-G])(♯♯|♭♭|♯|♭)?/), pc = PC[l[1].toLowerCase()] + ({ '♯♯': 2, '♭♭': -2, '♯': 1, '♭': -1 }[l[2]] || 0);
    ok(k.rn === M.chordName(x.c, s.mode).rn && k.text === k.rn + '  ' + k.letter && M.mod(pc - M.midi(r, x.c, s), 12) === 0, `${id} 화음 ${k.text}`);
  }
}
ok(keys.size === 24, '조 24개 ' + keys.size);

/* ---------- 손으로 정한 곡 ---------- */
const one = (h, o = {}) => plan(...(s => [s, M.compile(s)])(M.blank({ bars: 1, h: [[h]], ...o }))).measures[0].chords[0].text;
const row = (tonic, mode) => [0, 3, -1, 2, -2, 1, 4].map(h => one({ h }, { tonic, mode })).join(', ');
const eq = (a, b) => ok(a === b, `${a} ≠ ${b}`);
eq(row(0, 0), 'I  C, ii  Dm, iii  Em, IV  F, V  G, vi  Am, vii°  Bdim');
eq(row(-3, 1), 'i  Am, ii°  Bdim, ♭III  C, iv  Dm, V  E, ♭VI  F, ♭VII  G');
eq(row(3, 0), 'I  E♭, ii  Fm, iii  Gm, IV  A♭, V  B♭, vi  Cm, vii°  Ddim');
const bend = (h, deg, by) => ({ h, d: [0, 1, 2].map(j => (M.mod(M.strand(h, j) - M.rootOf(h), 7) === deg ? by : 0)) });
eq([bend(-2, 0, -1), bend(0, 0, -1), bend(3, 0, -1), bend(-2, 2, 1), bend(0, 4, 1), bend(4, 0, -1), bend(4, 2, 1), { h: 0, b: 2 }].map(c => one(c)).join(', '), 'V 7  G7, I 7  Cmaj7, ii 7  Dm7, V sus4  Gsus4, I 6  C6, vii° 7  Bm7♭5, vii° sus4  Bsus4(♭5), I  C/E');
// 칸과 길이를 그대로 적는 곡
const line = (h, list, o = {}) => { const y = [], cut = []; for (const [s, d] of list) { cut.push(y.length); for (let i = 0; i < d; i++) y.push(s); } const s = M.blank({ bars: h.length, h, motifs: { a: { n: y.length, y, cut, abs: 1 } }, parts: [{ m: 'a', v: 0, t: o.at || 0 }], ...o }); return plan(s, M.compile(s)); };
const show = P => P.measures.map(m => m.voices[0].map(x => (x.courtesy ? '(' + x.accidentals[0] + ')' : x.accidentals[0] || '') + (x.rest ? 'r' : x.keys[0]) + ':' + x.duration + '.'.repeat(x.dots) + (x.ties.start ? '~' : '')).join(' ')).join(' | ');
eq(show(line([[{ h: -2 }], [{ h: 0 }]], [[6, 8], [7, 8], [6, 8], [7, 8]], { tonic: -3, mode: 1 })), '#g/4:h a/4:h | (n)g/4:h a/4:h');          // 올린 7음이 다음 마디에서 제자리로
eq(show(line([[{ h: -2 }, { h: 0 }]], [[6, 8], [6, 8]], { tonic: -3, mode: 1 })), '#g/4:h ng/4:h');                                                // 같은 마디에서 제자리로
eq(show(line([[{ h: -2 }], [{ h: 0 }]], [[6, 20], [6, 4], [7, 8]], { tonic: 3, mode: 1 })), 'nd/5:w~ | d/5:q (b)d/5:q e/5:h');    // 이어 온 음 뒤
eq(show(line([[{ h: 0 }], [{ h: 0 }]], [[0, 2], [1, 4], [2, 5], [3, 5], [4, 7], [0, 9]])), 'c/4:8 d/4:q e/4:8~ e/4:8. f/4:16~ f/4:q | g/4:q~ g/4:8. c/4:16~ c/4:h');   // 박이 보이게 나누기
eq(show(line([[{ h: 0 }], [{ h: 0 }]], [[0, 4]], { at: 6, beats: 3 })), 'r:q r:8 c/4:q r:8 | r:w');
console.log(`${bad ? '실패 ' + bad : '통과'}: 곡 ${N}, 마디 ${bars}, 음 ${notes}, 붙임줄 ${ties}, 임시표 ${signs}, 알림표 ${kind}, 조 ${keys.size}`);
process.exitCode = bad ? 1 : 0;
