// 다른 음악 프로그램으로 내보내기: 표준 MIDI 파일과 악보(MusicXML 4.0). 화면·소리와 무관하고 글자와 바이트만 만든다. 시험: node test/out.check.mjs
import * as M from './music.js';

/* ---------- 조표와 음이름 ---------- */
const NAT = [0, 2, 4, 5, 7, 9, 11], ABC = 'CDEFGAB', SHARPS = [3, 0, 4, 1, 5, 2, 6];      // SHARPS: 조표에 ♯이 붙는 차례(파 도 솔 레 라 미 시)
// 조표(♯은 +, ♭은 -)와 으뜸음의 글자 자리(가온 도 = 0). 조표는 6개까지: 장조 꼭대기는 F♯, 단조는 E♭(D♯단조면 이끎음이 겹올림표가 된다)
function keyOf(s) {
  const t = s.tonic || 0, minor = s.mode === 1, pc = M.mod(t + (minor ? 3 : 0), 12);
  let f = (pc * 7 + 5) % 12 - 5; if (f === 6 && minor) f = -6;
  const L = M.mod(f * 4 + (minor ? 5 : 0), 7);
  return { f, minor, t: t < 0 ? L - 7 : L, alt: l => { const i = SHARPS.indexOf(l); return f > 0 && i < f ? 1 : f < 0 && 6 - i < -f ? -1 : 0; } };
}
// 음 하나를 적는 법: 글자는 음계의 칸이 정하고, 임시표는 제자리 음과의 차이
function spell(K, s, m) { const y = K.t + s, l = M.mod(y, 7), o = 4 + Math.floor(y / 7); return { l, o, a: m - 12 * (o + 1) - NAT[l] }; }
// 제목에서 XML에 쓸 수 없는 글자(제어 문자, 짝 잃은 반쪽 글자)를 버린다. 남는 것이 없으면 이름 없는 곡
const titleOf = s => String(s.title || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]|[\ud800-\udfff]/gu, '').trim() || '이름 없는 곡';

/* ---------- MIDI ---------- */
const PPQ = 480, Q = PPQ / M.TICKS;
const GM = [                                                  // sound.js의 SETS와 같은 악기(GM 번호, 0부터)
  { lead: [40, 42], pad: 41, bass: 43, pluck: 45, low: 45 },
  { lead: [73, 71], pad: 71, bass: 70, pluck: 46, low: 46 },
  { lead: [71, 40], pad: 60, bass: 43, pluck: 46, low: 45 },
];
const DRUM = { low: 36, high: 38, tick: 42 }, LIGHT = { ...DRUM, high: 54 };   // '가볍게'의 높은 북은 탬버린
const be = (v, n) => Array.from({ length: n }, (_, i) => Math.floor(v / 256 ** (n - 1 - i)) % 256);
const vlq = v => { const o = [v % 128]; while ((v = Math.floor(v / 128)) > 0) o.unshift(v % 128 + 128); return o; };
const meta = (k, b) => [255, k, ...vlq(b.length), ...b];
const text = (k, t) => meta(k, [...new TextEncoder().encode(t)]);
const vel = x => M.clamp(Math.round(x * 127), 1, 127);
// ev: [때, 차례(0 설정 · 1 끔 · 2 켬), 바이트]. 같은 때에는 끄는 것이 먼저다
function chunk(ev, end) {
  const b = []; let t = 0;
  ev.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  for (const [at, , x] of ev) { b.push(...vlq(at - t), ...x); t = at; }
  b.push(...vlq(Math.max(0, end - t)), 255, 47, 0);
  return [77, 84, 114, 107, ...be(b.length, 4), ...b];
}
// 음을 채널에 나눠 싣는다: 같은 높이가 아직 울리고 있으면 다음 채널을 써서 서로 끊지 않게 한다
function track(name, notes, chs, prog, v, end) {
  const ev = [[0, 0, text(3, name)]], busy = chs.map(() => new Map()), used = new Set([chs[0]]);
  for (const n of notes.slice().sort((a, b) => a.t - b.t || a.m - b.m)) {
    const free = busy.findIndex(b => !(b.get(n.m) > n.t)), i = free < 0 ? chs.length - 1 : free, c = chs[i];
    busy[i].set(n.m, n.t + n.d); used.add(c);
    ev.push([n.t * Q, 2, [0x90 + c, n.m, vel(v(n))]], [(n.t + n.d) * Q, 1, [0x80 + c, n.m, 0]]);
  }
  used.forEach(c => ev.push([0, 0, [0xC0 + c, prog]]));
  return chunk(ev, end);
}
export function midiFile(song, comp = M.compile(song)) {
  const K = keyOf(song), P = GM[song.band] || GM[0], end = comp.end * Q, out = [], dyn = n => M.dynAt(song, n.t), lv = n => .3 + .62 * dyn(n);
  out.push(chunk([[0, 0, text(3, titleOf(song))], [0, 0, meta(0x51, be(Math.round(6e7 / song.tempo), 3))], [0, 0, meta(0x58, [song.beats, 2, 24, 8])], [0, 0, meta(0x59, [M.mod(K.f, 256), K.minor ? 1 : 0])]], end));
  const add = (...a) => out.push(track(...a, end));
  add('멜로디 1', comp.lead[0], [0], P.lead[0], n => lv(n) + .08);
  if (comp.lead[1].length) add('멜로디 2', comp.lead[1], [1], P.lead[1], n => lv(n) + .08);
  add('화음', [].concat(...comp.pad), [2, 3, 4], P.pad, n => lv(n) * (song.feel ? .5 : .75));
  if (song.feel) {
    add('반주', comp.pluck, [6, 7, 8], P.pluck, n => n.v * (.55 + .8 * dyn(n)));
    add('베이스', comp.low, [5, 10], P.low, n => n.v * (.6 + .8 * dyn(n)));
  } else add('베이스', comp.bass, [5], P.bass, n => lv(n) * .85);
  if (comp.drum.length) add('북', comp.drum.map(n => ({ t: n.t, d: 1, m: (song.drum === 1 ? LIGHT : DRUM)[n.k], v: n.v })), [9], 0, n => n.v * (.4 + .7 * dyn(n)));
  return Uint8Array.from([].concat([77, 84, 104, 100], be(6, 4), be(1, 2), be(out.length, 2), be(PPQ, 2), ...out));
}

/* ---------- 음표 길이 나누기 ---------- */
const TYPE = { 1: ['16th'], 2: ['eighth'], 3: ['eighth', 1], 4: ['quarter'], 6: ['quarter', 1], 8: ['half'], 12: ['half', 1], 16: ['whole'] };
const LEN = [16, 12, 8, 6, 4, 3, 2, 1];
// 마디 안 a에서 시작하는 길이 d를 음표 하나로 적어도 박이 보이는가. solo: 이 마디에서 이 음이 이것뿐(당김음은 이때만 한 음표로)
function fits(a, d, bar, solo, rest) {
  const q = a % 4, four = bar === 16, mid = four && a < 8 && a + d > 8;       // mid: 4박자 마디의 한가운데를 가로지름
  if (rest) return d === 1 || (d === 2 && q % 2 === 0) || (d === 4 && !q) || (d === 8 && four && a % 8 === 0);
  if (d >= 12) return a === 0;
  if (d === 8) return four ? a % 8 === 0 || (solo && a === 4) : !q;
  if (d === 6) return !q && !mid;
  if (d === 4) return !q || (q === 2 && solo && !mid);
  return d === 3 ? q < 2 : d === 2 ? q !== 3 : d === 1;
}
// 끊는 자리의 값: 마디 한가운데 < 박 < 반 박 < 그 사이
const seam = (x, bar) => (bar === 16 && x === 8 ? 0 : x % 4 === 0 ? .1 : x % 2 === 0 ? .3 : .5);
// [a, e)를 음표 길이들로: 조각이 가장 적고, 같으면 박에서 끊는 쪽
function pieces(a, e, bar, rest) {
  if (TYPE[e - a] && fits(a, e - a, bar, true, rest)) return [e - a];
  const best = []; best[e] = [0, []];
  for (let x = e - 1; x >= a; x--) for (const d of LEN) {
    const n = best[x + d]; if (x + d > e || !fits(x, d, bar, false, rest)) continue;
    const c = 1 + n[0] + (x + d < e ? seam(x + d, bar) : 0);
    if (!best[x] || c < best[x][0]) best[x] = [c, [d, ...n[1]]];
  }
  return best[a][1];
}

/* ---------- 악보(MusicXML) ---------- */
const esc = t => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
const ACC = { '-2': 'flat-flat', '-1': 'flat', 0: 'natural', 1: 'sharp', 2: 'double-sharp' };
const el = (k, v) => `<${k}>${v}</${k}>`;
// 한 줄(성부)을 마디마다 적는다. items: 빈틈없이 이어진 [{ t, d, n: null(쉼) | [{ s, m, i: 앞에서 이어짐, o: 뒤로 이어짐 }], pre: 앞에 붙일 글 }]
function staff(items, song, K, voice, no) {
  const bt = M.barTicks(song), bars = Array.from({ length: song.bars }, () => ''), tail = el('voice', voice), st = no ? el('staff', no) : ''; let shown = new Map(), cur = -1;
  for (const it of items) {
    const end = it.t + it.d; let x = it.t, pre = it.pre || '';
    while (x < end) {
      const b = Math.floor(x / bt), a = x - b * bt, e = Math.min(end - b * bt, bt); if (b !== cur) { cur = b; shown = new Map(); }
      if (!it.n && !a && e === bt) { bars[b] += pre + el('note', '<rest measure="yes"/>' + el('duration', bt) + tail + st); pre = ''; x += bt; continue; }
      for (const d of pieces(a, e, bt, !it.n)) {
        const type = el('type', TYPE[d][0]) + (TYPE[d][1] ? '<dot/>' : ''); bars[b] += pre; pre = '';
        if (!it.n) bars[b] += el('note', '<rest/>' + el('duration', d) + tail + type + st);
        else it.n.forEach((n, i) => {
          const p = spell(K, n.s, n.m), stop = x > it.t || n.i, go = x + d < end || n.o, key = p.l + 7 * p.o; let acc = '';
          if (!stop && (shown.has(key) ? shown.get(key) : K.alt(p.l)) !== p.a) { shown.set(key, p.a); acc = el('accidental', ACC[p.a]); }
          bars[b] += el('note', (i ? '<chord/>' : '') + el('pitch', el('step', ABC[p.l]) + (p.a ? el('alter', p.a) : '') + el('octave', p.o)) + el('duration', d)
            + (stop ? '<tie type="stop"/>' : '') + (go ? '<tie type="start"/>' : '') + tail + type + acc + st
            + (stop || go ? el('notations', (stop ? '<tied type="stop"/>' : '') + (go ? '<tied type="start"/>' : '')) : ''));
        });
        x += d;
      }
    }
  }
  return bars;
}
// 멜로디: 음 사이의 빈틈을 쉼으로 채운다
function melody(L, end) {
  const out = []; let t = 0;
  for (const n of L) { if (n.t > t) out.push({ t, d: n.t - t, n: null }); out.push({ t: n.t, d: n.d, n: [n] }); t = n.t + n.d; }
  if (t < end) out.push({ t, d: end - t, n: null });
  return out;
}
// 화음: 화음 칸마다 새로 치고, 칸 안에서 늦게·일찍 움직이는 줄이 있으면 그때 나누어 그대로인 줄은 붙임줄로 잇는다
function blocks(pad, cells) {
  const heads = new Set(cells.map(c => c.t0)), last = cells[cells.length - 1].t1, cuts = new Set([...heads, last]);
  for (const L of pad) for (const n of L) cuts.add(n.t);
  const T = [...cuts].sort((a, b) => a - b);
  return T.slice(0, -1).map((t, k) => {
    const e = T[k + 1], n = [];
    for (const L of pad) {
      const x = L.find(x => x.t <= t && t < x.t + x.d); if (!x) continue;
      const i = x.t < t && !heads.has(t), o = x.t + x.d > e && e < last && !heads.has(e), twin = n.find(y => y.m === x.m);
      if (twin) { twin.i = twin.i || i; twin.o = twin.o || o; } else n.push({ s: x.s, m: x.m, i, o });       // 늦은 줄과 이른 줄이 잠깐 같은 음에서 만나면 음표는 하나
    }
    return { t, d: e - t, n: n.sort((a, b) => a.m - b.m) };
  });
}
/* 화음 기호: 세 구성음(밑음·3음·5음)이 저마다 제자리인지, 당겨졌는지를 실제 반음 수로 재서 고른다 */
const TRIAD = { '4,7': 'major', '3,7': 'minor', '3,6': 'diminished', '4,8': 'augmented' };
const SEVEN = { '4,7,10': 'dominant', '4,7,11': 'major-seventh', '3,7,10': 'minor-seventh', '3,7,11': 'major-minor', '3,6,10': 'half-diminished', '3,6,9': 'diminished-seventh', '4,8,10': 'augmented-seventh' };
function harmony(c, song, K) {
  const r = M.rootOf(c.h), h = k => M.midi(r + k, c, song) - M.midi(r, c, song), d = [0, 0, 0], deg = [], add = (v, alter, how) => deg.push([v, alter, how]);   // h(k): 밑음에서 k칸 위까지의 반음 수
  if (c.d) c.d.forEach((x, i) => { d[M.mod(M.strand(c.h, i) - r, 7) / 2] = x; });      // d: [밑음, 3음, 5음]이 움직인 칸
  const third = h(2), fifth = d[2] ? 7 : h(4), sev = d[0] < 0 ? h(6) : 0; let kind;
  if (d[1]) {
    const up = d[1] > 0, x = h(up ? 3 : 1) - (up ? 5 : 2); kind = up ? 'suspended-fourth' : 'suspended-second';
    if (x) add(up ? 4 : 2, x, 'alter'); if (fifth !== 7) add(5, fifth - 7, 'alter'); if (sev) add(7, sev - 10, 'add');
  } else {
    kind = sev && SEVEN[[third, fifth, sev]];
    if (!kind) { kind = TRIAD[[third, fifth]] || (third < 4 ? 'minor' : 'major'); if (!TRIAD[[third, fifth]]) add(5, fifth - 7, 'alter'); if (sev) add(7, sev - 10, 'add'); }
  }
  if (d[2] > 0) { const x = h(5) - 9; if (sev) add(13, x, 'add'); else if (d[1]) add(6, x, 'add'); else { kind = third < 4 ? 'minor-sixth' : 'major-sixth'; if (x) add(6, x, 'alter'); } }
  if (d[2] < 0) add(11, h(3) - 5, 'add');
  if (d[0] > 0) add(9, h(1) - 2, 'add');
  const note = (k, s) => { const p = spell(K, s, M.midi(s, c, song)); return el(k, el(k + '-step', ABC[p.l]) + (p.a ? el(k + '-alter', p.a) : '')); };
  return el('harmony', note('root', r) + el('kind', kind) + (M.chordName(c, song.mode).inv ? note('bass', M.bassStep(c)) : '')
    + deg.map(([v, x, how]) => el('degree', el('degree-value', v) + el('degree-alter', x) + el('degree-type', how))).join('') + el('staff', 1));
}
const INST = [[['바이올린', 41], ['첼로', 43]], [['플루트', 74], ['클라리넷', 72]], [['클라리넷', 72], ['바이올린', 41]]];   // MusicXML은 악기 번호를 1부터 센다
const mean = L => { let a = 0, b = 0; for (const n of L) { a += n.m * n.d; b += n.d; } return b ? a / b : 72; };
const clef = (L, no = '') => `<clef${no && ` number="${no}"`}>${mean(L) < 57 ? '<sign>F</sign><line>4</line>' : '<sign>G</sign><line>2</line>'}</clef>`;
export function musicXML(song, comp = M.compile(song)) {
  const K = keyOf(song), cells = M.spans(song), bt = M.barTicks(song), I = INST[song.band] || INST[0], pad = [].concat(...comp.pad), parts = [];
  comp.lead.forEach((L, i) => { if (!i || L.length) parts.push({ name: i ? '멜로디 2' : comp.lead[1].length ? '멜로디 1' : '멜로디', inst: I[i], head: clef(L), bars: staff(melody(L, comp.end), song, K, 1) }); });
  // 화음 파트는 피아노 두 단: 위는 뭉친 화음과 화음 기호, 아래는 베이스(많이 낮으면 한 옥타브 낮은 낮은음자리표)
  const sign = new Map(cells.map(x => [x.t0, harmony(x.c, song, K)])), up = staff(blocks(comp.pad, cells).map(x => ({ ...x, pre: sign.get(x.t) })), song, K, 1, 1);
  const down = staff(cells.map(x => ({ t: x.t0, d: x.t1 - x.t0, n: [comp.bass.find(n => n.t <= x.t0 && x.t0 < n.t + n.d)] })), song, K, 5, 2);
  parts.push({ name: '화음', inst: ['피아노', 1], head: '<staves>2</staves>' + clef(pad, 1) + `<clef number="2"><sign>F</sign><line>4</line>${comp.bass.some(n => n.m < 36) ? '<clef-octave-change>-1</clef-octave-change>' : ''}</clef>`, bars: up.map((x, b) => x + el('backup', el('duration', bt)) + down[b]) });
  const key = el('key', el('fifths', K.f) + el('mode', K.minor ? 'minor' : 'major')), time = el('time', el('beats', song.beats) + el('beat-type', 4));
  const tempo = `<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>${song.tempo}</per-minute></metronome></direction-type><sound tempo="${song.tempo}"/></direction>`;
  const list = parts.map((p, i) => `<score-part id="P${i + 1}">${el('part-name', p.name)}<score-instrument id="P${i + 1}-I1">${el('instrument-name', p.inst[0])}</score-instrument><midi-instrument id="P${i + 1}-I1">${el('midi-channel', i + 1)}${el('midi-program', p.inst[1])}</midi-instrument></score-part>`);
  const body = parts.map((p, i) => `<part id="P${i + 1}">\n` + p.bars.map((x, b) => `<measure number="${b + 1}">${b ? '' : el('attributes', el('divisions', M.TICKS) + key + time + p.head) + (i ? '' : tempo)}${x}${b === song.bars - 1 ? '<barline location="right"><bar-style>light-heavy</bar-style></barline>' : ''}</measure>`).join('\n') + '\n</part>');
  return '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n'
    + `<score-partwise version="4.0">\n${el('work', el('work-title', esc(titleOf(song))))}\n<identification><encoding><software>결</software><supports element="accidental" type="yes"/></encoding></identification>\n${el('part-list', list.join(''))}\n${body.join('\n')}\n</score-partwise>\n`;
}
