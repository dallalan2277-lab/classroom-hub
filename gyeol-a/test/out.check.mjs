// 내보낸 MIDI·MusicXML을 여기서 따로 만든 작은 읽개로 다시 읽어, 원래 곡(comp)의 음이 하나도 달라지지 않았는지 본다.
import * as M from '../src/music.js'; import { clean } from '../src/store.js'; import { midiFile, musicXML } from '../src/out.js'; import * as T from './songs.mjs';
let bad = 0, checks = 0, where = ''; const ok = (c, m) => { checks++; if (!c) { bad++; if (bad < 12) console.log('✗', where, m); } return c; };
const seen = {}, hit = (k, n = 1) => { if (n) seen[k] = (seen[k] || 0) + n; };          // 어떤 경우를 실제로 지나갔는지
const same = (a, b, m) => { const x = a.map(String).sort(), y = b.map(String).sort(); ok(x.length === y.length, `${m}: 개수 ${x.length}≠${y.length}`); const i = x.findIndex((v, k) => v !== y[k]); ok(i < 0, `${m}: ${x[i]} ≠ ${y[i]}`); };

/* ---------- 아무렇게나 만든 곡 ---------- */
let seed = 20261227; const R = n => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return Math.floor(seed / 4294967296 * n); };
const TITLES = ['', '봄비 & <결> "따옴표" \'작은\'', '긴 제목 '.repeat(12), '노래\u0001\u000b끝', '🎵 음표', 'a]]>b', 'A&amp;B', '\ud83c짝 잃은 글자', '\u0001\u0002', '가'.repeat(39) + '🎵'];
const TITLE = s => s.title.replace(/[\u0000-\u001f]|[\ud800-\udfff]/gu, '').trim() || '이름 없는 곡';
function random(q) {
  const beats = 3 + Math.floor(q / 24) % 2, bars = 2 + R(9), s = M.blank({ title: TITLES[q % TITLES.length], beats, bars, tonic: q % 12 - 5, mode: Math.floor(q / 12) % 2, tempo: 50 + R(119), pull: R(11) / 10, feel: q % 5 ? R(4) : 0, drum: R(3), band: R(3), dyn: Array.from({ length: bars * beats }, () => R(21) / 20) });
  const cell = () => { const c = { h: R(3) ? R(9) - 4 : R(19) - 9 }; if (!R(4)) c.b = R(7); if (!R(3)) c.d = [R(3) - 1, R(3) - 1, R(3) - 1]; else if (!R(3)) { c.d = [0, 0, 0]; c.d[R(3)] = R(2) * 2 - 1; } if (!R(2)) c.late = [0, 0, 0].map(() => (R(2) ? R(17) - 8 : 0)); return c; };
  s.h = Array.from({ length: bars }, () => (R(3) ? [cell()] : [cell(), cell()]));
  for (let k = 0, K = R(7); k < K; k++) {
    const n = 1 + R(40), y = []; let v = R(12) - 3; while (y.length < n) { const w = 1 + R(7), rest = !R(5); if (R(3)) v = M.clamp(v + R(7) - 3, -8, 12); for (let i = 0; i < w && y.length < n; i++) y.push(rest ? null : v + R(5) / 10); }
    const m = s.motifs['a' + k] = { n, y, cut: Array.from({ length: R(5) }, () => R(n)), r: R(M.RHY.length) }; if (!R(3)) m.r = 0; if (!R(4)) m.abs = 1; if (!R(5)) m.dot = 1;
    for (let u = 0, U = 1 + R(2); u < U; u++) s.parts.push({ m: 'a' + k, v: R(3) ? 0 : 1, t: R(M.total(s)), dy: R(5) - 2, flip: !R(5), rev: !R(5) });
  }
  return clean(s);
}

/* ---------- MIDI 읽개 ---------- */
function readMidi(b) {
  let i = 0; const str = n => String.fromCharCode(...b.slice(i, i += n)), num = n => { let v = 0; while (n--) v = v * 256 + b[i++]; return v; };
  const vlq = () => { let v = 0, n = 0, x; const lead = b[i]; do { x = b[i++]; v = v * 128 + (x & 127); n++; } while (x & 128 && n < 5); ok(n < 5, '가변 길이 수가 너무 김'); ok(n === 1 || lead !== 128, '가변 길이 수 앞에 빈 자리'); return v; };
  ok(str(4) === 'MThd' && num(4) === 6, 'MThd'); const f = num(2), nt = num(2), ppq = num(2), tracks = [];
  while (i < b.length) {
    if (!ok(str(4) === 'MTrk', 'MTrk')) break; const len = num(4), end = i + len, tr = { notes: [], prog: {}, metas: {}, chans: new Set() }; let t = 0, eot = false; const on = new Map(); ok(end <= b.length, '토막 길이가 파일을 넘음');
    while (i < end && !eot) {
      t += vlq(); const st = b[i++], ch = st & 15;
      if (st === 255) { const k = b[i++], n = vlq(), d = b.slice(i, i += n); ok(i <= end, '메타 길이'); if (k === 47) { eot = true; ok(n === 0, '끝 표시 길이'); } else tr.metas[k] = k === 3 ? new TextDecoder('utf-8', { fatal: true }).decode(d) : [...d]; }
      else if (st >> 4 === 9 || st >> 4 === 8) { const m = b[i++], v = b[i++], key = ch * 128 + m; ok(m < 128 && v < 128, '7비트를 넘는 값'); tr.chans.add(ch);
        if (st >> 4 === 9 && v) { ok(!on.has(key), `울리는 음을 다시 켬 ${m}@${t}`); ok(ch === 9 || ch in tr.prog, '악기 번호보다 먼저 울림'); on.set(key, { t, m, v, ch }); } else { const n = on.get(key); if (ok(n, `켜지 않은 음을 끔 ${m}@${t}`)) { on.delete(key); tr.notes.push({ ...n, d: t - n.t }); } } }
      else if (st >> 4 === 12) tr.prog[ch] = b[i++]; else { ok(false, '모르는 신호 ' + st); return null; }
    }
    ok(eot && i === end, `토막 길이 ${i}≠${end}`); ok(!on.size, '끄지 않은 음'); tr.end = t; i = end; tracks.push(tr);
  }
  ok(tracks.length === nt, '트랙 수'); return { f, ppq, tracks };
}
const PROG = [{ '멜로디 1': 40, '멜로디 2': 42, 화음: 41, 베이스: [43, 45], 반주: 45 }, { '멜로디 1': 73, '멜로디 2': 71, 화음: 71, 베이스: [70, 46], 반주: 46 }, { '멜로디 1': 71, '멜로디 2': 40, 화음: 60, 베이스: [43, 45], 반주: 46 }];
function checkMidi(s, c) {
  const f = readMidi(midiFile(s, c)); if (!f) return; const by = {}, [head, ...rest] = f.tracks; ok(f.f === 1 && f.ppq === 480, '머리'); for (const t of rest) { ok(!by[t.metas[3]], '이름이 같은 트랙'); by[t.metas[3]] = t; }
  const want = { '멜로디 1': c.lead[0], 화음: c.pad.flat(), 베이스: s.feel ? c.low : c.bass }; if (c.lead[1].length) want['멜로디 2'] = c.lead[1]; if (s.feel) want['반주'] = c.pluck; if (c.drum.length) want['북'] = c.drum.map(n => ({ t: n.t, d: 1, m: { low: 36, high: s.drum === 1 ? 54 : 38, tick: 42 }[n.k] }));
  same(Object.keys(by), Object.keys(want), '트랙 이름');
  for (const k in want) { const t = by[k]; if (!t) continue; same(t.notes.map(n => [n.t, n.d, n.m]), want[k].map(n => [n.t * 120, n.d * 120, n.m]), 'MIDI ' + k); ok(k === '북' ? [...t.chans].every(x => x === 9) : !t.chans.has(9), '채널 10 ' + k); ok(t.end >= c.end * 120, '트랙 끝'); if (t.chans.size > 1) hit('겹쳐서 채널을 나눔');
    if (k !== '북') { const p = PROG[s.band][k]; ok(Object.values(t.prog).every(x => x === (Array.isArray(p) ? p[s.feel ? 1 : 0] : p)), '악기 번호 ' + k); } }
  for (const k in by) for (const j in by) if (k < j) ok(![...by[k].chans].some(x => by[j].chans.has(x)), `${k}·${j} 같은 채널`);
  const L = by['멜로디 1'].notes.map(n => [M.dynAt(s, n.t / 120), n.v]).sort((a, b) => a[0] - b[0]); for (let i = 1; i < L.length; i++) { ok(L[i][1] >= L[i - 1][1], '셈여림 순서'); if (L[i][0] - L[i - 1][0] > .03) ok(L[i][1] > L[i - 1][1], '셈여림 차이'); }
  const [a, b2, d] = head.metas[0x51]; ok(Math.abs(6e7 / (a * 65536 + b2 * 256 + d) - s.tempo) < .01, '빠르기'); same(head.metas[0x58], [s.beats, 2, 24, 8], '박자표'); ok((head.metas[0x59][0] << 24 >> 24) === FIFTHS[s.mode][s.tonic + 5] && head.metas[0x59][1] === s.mode, 'MIDI 조표'); ok(!head.notes.length && head.metas[3] === TITLE(s), `MIDI 제목 ${head.metas[3]}`);
}
// 으뜸음 -5…6(솔 … 파♯)의 조표. 사람이 아는 표를 그대로 적음
const FIFTHS = [[1, -4, 3, -2, 5, 0, -5, 2, -3, 4, -1, 6], [-2, 5, 0, -5, 2, -3, 4, -1, -6, 1, -4, 3]];

/* ---------- XML 읽개 ---------- */
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
function readXml(x) {
  const root = { k: '', c: [], text: '' }, st = [root], body = x.replace(/^<\?xml[^>]*\?>\s*<!DOCTYPE[^>]*>/, ''); ok(body !== x, 'XML 머리'); ok(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(x) && !/[\ud800-\udfff]/u.test(x), 'XML에 못 쓰는 글자');
  for (const [, tag, txt] of body.matchAll(/<([^<>]*)>|([^<>]+)|[<>]/g)) {
    const top = st[st.length - 1]; if (txt != null) { ok(!/&(?!(amp|lt|gt|quot|apos);)/.test(txt), '풀 수 없는 &'); top.text += txt.replace(/&(\w+);/g, (_, e) => ENT[e]); continue; }
    if (!ok(tag, '짝 없는 꺾쇠')) continue; if (tag[0] === '/') { ok(top.k === tag.slice(1), `닫는 이름 ${tag} ≠ ${top.k}`); st.pop(); if (!st.length) return null; continue; }
    const m = /^([\w-]+)((?:\s+[\w-]+="[^"<&]*")*)\s*(\/?)$/.exec(tag); if (!ok(m, '이상한 꼬리표 ' + tag)) continue; const n = { k: m[1], a: {}, c: [], text: '' }; for (const [, k, v] of m[2].matchAll(/([\w-]+)="([^"]*)"/g)) n.a[k] = v; top.c.push(n); if (!m[3]) st.push(n);
  }
  ok(st.length === 1 && root.c.length === 1, '닫히지 않은 꼬리표'); return root.c[0];
}
const kid = (n, k) => n.c.find(x => x.k === k), val = (n, k) => { const x = n && kid(n, k); return x ? x.text : null; }, all = (n, k) => n.c.filter(x => x.k === k);
// 안에 오는 것들의 차례(MusicXML 4.0 규격)
const ORDER = { note: 'chord pitch rest duration tie voice type dot accidental staff notations', attributes: 'divisions key time staves clef', harmony: 'root kind bass degree staff', pitch: 'step alter octave', clef: 'sign line clef-octave-change', degree: 'degree-value degree-alter degree-type', direction: 'direction-type sound', 'score-partwise': 'work identification part-list part', 'score-part': 'part-name score-instrument midi-instrument', key: 'fifths mode', time: 'beats beat-type', root: 'root-step root-alter', bass: 'bass-step bass-alter' };
for (const k in ORDER) ORDER[k] = ORDER[k].split(' ');
const order = n => { const O = ORDER[n.k]; if (O) { let p = 0; for (const c of n.c) { const i = O.indexOf(c.k); ok(i >= p, `${n.k} 안의 ${c.k} 차례`); p = Math.max(p, i); } } n.c.forEach(order); };
const NAT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, SH = 'FCGDAEB', SIZE = { whole: 16, half: 8, quarter: 4, eighth: 2, '16th': 1 }, ACC = { 'flat-flat': -2, flat: -1, natural: 0, sharp: 1, 'double-sharp': 2 };
const keyAlt = (f, l) => (f > 0 && SH.indexOf(l) < f ? 1 : f < 0 && SH.indexOf(l) > 6 + f ? -1 : 0);
// 파트 하나를 읽어 단(staff)마다 붙임줄을 이은 음과 화음 기호를 돌려준다
function readPart(part, s, fifths) {
  const bt = M.barTicks(s), out = { notes: {}, harm: [], tempo: null, clefs: [] }, open = {}, M1 = all(part, 'measure'); ok(M1.length === s.bars, '마디 수');
  M1.forEach((m, b) => {
    ok(m.a.number === String(b + 1), '마디 번호'); let x = 0, at = 0; const sum = {}, shown = {};
    for (const n of m.c) {
      if (n.k === 'attributes') { ok(b === 0 && val(n, 'divisions') === '4' && +val(kid(n, 'key'), 'fifths') === fifths && val(kid(n, 'key'), 'mode') === ['major', 'minor'][s.mode] && +val(kid(n, 'time'), 'beats') === s.beats && val(kid(n, 'time'), 'beat-type') === '4', '첫 마디 표'); out.clefs = all(n, 'clef'); ok(out.clefs.length === +(val(n, 'staves') || 1), '음자리표 수'); }
      else if (n.k === 'direction') { ok(b === 0 && x === 0, '빠르기표 자리'); out.tempo = [kid(n, 'sound').a.tempo, val(kid(kid(n, 'direction-type'), 'metronome'), 'per-minute')]; }
      else if (n.k === 'harmony') out.harm.push({ t: b * bt + x, n }); else if (n.k === 'backup') { x -= +val(n, 'duration'); ok(x === 0, '되돌아가는 길이'); }
      else if (n.k === 'note') {
        const d = +val(n, 'duration'), chord = kid(n, 'chord'), rest = kid(n, 'rest'), v = val(n, 'voice'), sf = val(n, 'staff') || '1', key = v + '/' + sf, L = out.notes[sf] = out.notes[sf] || [], O = open[key] = open[key] || new Map(); ok(d > 0 && Number.isInteger(d), '길이');
        if (!chord) { at = x; x += d; sum[key] = (sum[key] || 0) + d; } else ok(!rest && d === x - at, '화음의 길이'); const t = b * bt + at;
        if (rest && rest.a.measure) { ok(d === bt && at === 0 && !kid(n, 'type'), '온마디쉼표'); hit('온마디쉼표'); } else ok(SIZE[val(n, 'type')] * (kid(n, 'dot') ? 1.5 : 1) === d, `음표 모양 ${val(n, 'type')} ${d}`);
        ok(all(n, 'dot').length < 2 && (!rest || rest.a.measure || SIZE[val(n, 'type')] === d), '쉼표 모양');
        if (s.beats === 4 && !(rest && rest.a.measure)) ok(!(at < 8 && at + d > 8) || (!rest && (at === 0 || (at === 4 && d === 8))), `마디 한가운데가 가려짐 ${at}+${d}`);
        const ties = all(n, 'tie').map(z => z.a.type), nt = kid(n, 'notations'); same(nt ? all(nt, 'tied').map(z => z.a.type) : [], ties, '붙임줄 표시'); const stop = ties.includes('stop'), go = ties.includes('start');
        if (rest) { ok(!ties.length && !O.size, '붙임줄이 쉼표로 이어짐'); hit('쉼표'); continue; }
        const p = kid(n, 'pitch'), l = val(p, 'step'), a = +(val(p, 'alter') || 0), o = +val(p, 'octave'), m1 = 12 * (o + 1) + NAT[l] + a, id = l + o, acc = val(n, 'accidental'); ok(/^[A-G]$/.test(l) && Math.abs(a) < 3, '음이름');
        if (!chord) for (const [q, z] of O) ok(z.t + z.d >= t, `이어지지 않은 붙임줄 ${q}@${t}`);
        if (stop) { const z = O.get(m1); if (ok(z && z.t + z.d === t && z.id === id, `시작 없는 붙임줄 ${id}@${t}`)) { z.d += d; if (!go) O.delete(m1); } hit('붙임줄'); } else { ok(!O.has(m1), '열린 붙임줄 위에 새 음'); const z = { t, d, m: m1, l, a, o, id }; L.push(z); if (go) O.set(m1, z); }
        const cur = (shown[sf] = shown[sf] || {}); if (acc) { ok(ACC[acc] === a && !stop, '임시표 ' + acc); ok((id in cur ? cur[id] : keyAlt(fifths, l)) !== a, '없어도 되는 임시표 ' + id); cur[id] = a; hit('임시표'); if (acc === 'double-sharp') hit('겹올림표'); } if (!stop) ok((id in cur ? cur[id] : keyAlt(fifths, l)) === a, `보이는 임시표로는 다른 음 ${id}`);
      } else ok(n.k === 'barline' && b === s.bars - 1, '모르는 것 ' + n.k);
    }
    for (const k in sum) ok(sum[k] === bt, `마디 ${b + 1} 합 ${sum[k]}`); ok(Object.keys(sum).length === out.clefs.length, '빈 단');
  });
  for (const k in open) ok(!open[k].size, '끝나지 않은 붙임줄'); return out;
}
// 음이름은 음계의 칸 차례를 따른다: 으뜸음 글자에서 칸 수만큼, 조표에서 벗어나는 것은 단조의 올린 7음뿐
function spelled(L, src, s, f, name) {
  const at = new Map(src.map(n => [n.t + '/' + n.m, n])), Y = n => 7 * n.o + 'CDEFGAB'.indexOf(n.l); let base = null;
  for (const n of L) { const q = at.get(n.t + '/' + n.m); if (!q) continue; const b = Y(n) - q.s; if (base == null) base = b; ok(b === base, name + ' 글자 자리'); const up = n.a - keyAlt(f, n.l); ok(up === 0 || (up === 1 && s.mode === 1 && M.mod(q.s, 7) === 6), name + ' 임시표 까닭'); if (up) hit('단조의 올린 7음'); }
  if (base != null) { const m = 12 * (Math.floor(base / 7) + 1) + NAT['CDEFGAB'[M.mod(base, 7)]] + keyAlt(f, 'CDEFGAB'[M.mod(base, 7)]); ok(m === 60 + s.tonic, name + ' 으뜸음'); }
}
const KIND = { major: [0, 4, 7], minor: [0, 3, 7], diminished: [0, 3, 6], augmented: [0, 4, 8], dominant: [0, 4, 7, 10], 'major-seventh': [0, 4, 7, 11], 'minor-seventh': [0, 3, 7, 10], 'major-minor': [0, 3, 7, 11], 'half-diminished': [0, 3, 6, 10], 'diminished-seventh': [0, 3, 6, 9], 'augmented-seventh': [0, 4, 8, 10], 'major-sixth': [0, 4, 7, 9], 'minor-sixth': [0, 3, 7, 9], 'suspended-fourth': [0, 5, 7], 'suspended-second': [0, 2, 7] };
const DEG = { 2: 2, 4: 5, 5: 7, 6: 9, 7: 10, 9: 14, 11: 17, 13: 21 };
function checkHarmony(H, s, sp) {
  ok(H.length === sp.length, '화음 기호 수');
  H.forEach(({ t, n }, i) => {
    const { t0, c } = sp[i] || {}; if (!ok(t === t0, '화음 기호 자리')) return; const pc = (z, k) => M.mod(NAT[val(z, k + '-step')] + +(val(z, k + '-alter') || 0), 12), r = pc(kid(n, 'root'), 'root'), kind = val(n, 'kind'), set = (KIND[kind] || []).slice(); if (!ok(set.length, '모르는 화음 종류 ' + kind)) return; hit('화음 ' + kind);
    for (const g of all(n, 'degree')) { const v = +val(g, 'degree-value'), a = +val(g, 'degree-alter'), how = val(g, 'degree-type'); hit('덧붙인 음'); if (how === 'add') { ok(!set.includes(DEG[v] % 12), '이미 있는 음을 덧붙임'); set.push(DEG[v] + a); } else { const j = set.findIndex(x => Math.abs(x - DEG[v] % 12) < 1); if (ok(how === 'alter' && j >= 0 && a, '바꿀 음이 없음')) set[j] += a; } }
    const root = M.rootOf(c.h), real = [0, 1, 2].map(j => M.mod(M.midi(M.strandAt(c, j), c, s), 12)), have = new Set(set.map(x => (x + r) % 12)), low = M.mod(M.midi(M.bassStep(c), c, s), 12), B = kid(n, 'bass');
    ok(r === M.mod(M.midi(root, c, s), 12), '밑음'); ok(real.every(x => have.has(x)), `화음 기호에 없는 음 ${kind} ${JSON.stringify(c)}`); ok(!!B === (low !== r) && (!B || pc(B, 'bass') === low), '베이스 음'); if (B) hit('자리바꿈');
    // 당기지 않은 화음은 소리와 기호가 꼭 같고, 당긴 화음에서 소리 나지 않는 음은 밑음이나 5음뿐이다
    const extra = [...have].filter(x => !real.includes(x)).map(x => M.mod(x - r, 12)); ok(c.d ? extra.every(x => x === 0 || (x >= 6 && x <= 8)) : !extra.length, `소리 나지 않는 음 ${kind} ${extra}`);
    const x = M.chordName(c, s.mode).extra; if (x === '7') ok(['dominant', 'major-seventh', 'minor-seventh', 'half-diminished', 'major-minor'].includes(kind), '7화음 이름 ' + kind); if (x === 'sus4') ok(kind === 'suspended-fourth', 'sus4'); if (x === 'sus2') ok(kind === 'suspended-second', 'sus2'); if (x === '6') ok(/-sixth$/.test(kind), '6화음'); if (!x) ok(/^(major|minor|diminished)$/.test(kind), '3화음 ' + kind);
  });
}
function checkXml(s, c) {
  const x = readXml(musicXML(s, c)); if (!x) return; order(x); const f = FIFTHS[s.mode][s.tonic + 5], sp = M.spans(s), P = all(x, 'part'), ids = all(kid(x, 'part-list'), 'score-part').map(p => p.a.id); ok(x.k === 'score-partwise' && x.a.version === '4.0', '뿌리'); same(P.map(p => p.a.id), ids, '파트 번호');
  const title = val(kid(x, 'work'), 'work-title'); ok(title === TITLE(s), `제목 ${title}`);
  const two = c.lead[1].length > 0; if (!ok(P.length === (two ? 3 : 2), '파트 수')) return; const parts = P.map(p => readPart(p, s, f)), H = parts[parts.length - 1], tri = L => L.map(n => [n.t, n.d, n.m]); ok(parts[0].tempo && parts[0].tempo.every(v => +v === s.tempo), '빠르기');
  for (let v = 0; v < (two ? 2 : 1); v++) { const L = parts[v].notes[1] || []; same(tri(L), tri(c.lead[v]), 'XML 멜로디 ' + (v + 1)); spelled(L, c.lead[v], s, f, '멜로디'); ok(!parts[v].harm.length, '멜로디 파트의 화음 기호'); }
  // 화음과 베이스는 화음 칸마다 새로 치므로, 원래 음도 칸에서 잘라 견준다
  const cut = L => { const o = []; for (const n of L) for (const z of sp) { const a = Math.max(n.t, z.t0), b = Math.min(n.t + n.d, z.t1); if (b > a) o.push({ ...n, t: a, d: b - a }); } return o; }, bass = cut(c.bass);
  // 두 줄이 잠깐 같은 음에서 겹치면(한 줄은 늦고 한 줄은 이를 때) 악보에서는 이어진 음표 하나다
  const pad = []; cut(c.pad.flat()).sort((a, b) => a.m - b.m || a.t - b.t).forEach(n => { const q = pad[pad.length - 1]; if (q && q.m === n.m && n.t < q.t + q.d) { q.d = Math.max(q.d, n.t + n.d - q.t); hit('두 줄이 같은 음'); } else pad.push(n); });
  same(tri(H.notes[1]), tri(pad), 'XML 화음'); same(tri(H.notes[2]), tri(bass), 'XML 베이스'); spelled(H.notes[1], pad, s, f, '화음'); spelled(H.notes[2], bass, s, f, '베이스'); checkHarmony(H.harm, s, sp);
}

/* ---------- 돌리기 ---------- */
const N = 480, songs = Array.from({ length: N }, (_, q) => random(q)), ode = T.lay(T.song({ h: [0, -2, 0, -2].map(h => [{ h }]) }), 'a', 0, 0, T.ODE); songs.push(ode, M.blank(), M.blank({ beats: 3, bars: 2, mode: 1, tonic: 6 }), clean({}));
songs.forEach((s, q) => {
  where = `곡 ${q} (${s.beats}박 ${s.mode ? '단조' : '장조'} ${s.tonic})`; const c = M.compile(s), j = JSON.stringify([s, c.lead, c.pad, c.bass]);
  try { checkMidi(s, c); checkXml(s, c); } catch (e) { ok(false, e.stack.split('\n').slice(0, 2).join(' ')); }
  ok(JSON.stringify([s, c.lead, c.pad, c.bass]) === j, '원래 곡이 바뀜'); hit('늦거나 이른 줄', s.h.flat().some(x => x.late)); hit('나뉜 마디', s.h.some(b => b.length > 1)); hit('둘째 멜로디', c.lead[1].length > 0); hit('멜로디 음', c.lead[0].length + c.lead[1].length); hit(`조 ${s.tonic}/${s.mode}/${s.beats}`); hit('마디를 넘는 음', c.lead[0].filter(n => Math.floor(n.t / M.barTicks(s)) < Math.floor((n.t + n.d - 1) / M.barTicks(s))).length);
});
where = '골고루'; for (const k of ['늦거나 이른 줄', '나뉜 마디', '둘째 멜로디', '쉼표', '온마디쉼표', '붙임줄', '마디를 넘는 음', '임시표', '겹올림표', '단조의 올린 7음', '자리바꿈', '덧붙인 음', '겹쳐서 채널을 나눔', ...['suspended-fourth', 'suspended-second', 'major-sixth', 'minor-sixth', 'dominant', 'major-seventh', 'minor-seventh', 'half-diminished', 'diminished'].map(k => '화음 ' + k)]) ok(seen[k] > 3, '거의 시험하지 못함: ' + k);
for (let t = -5; t < 7; t++) for (const m of [0, 1]) for (const b of [3, 4]) ok(seen[`조 ${t}/${m}/${b}`] > 3, `시험하지 못한 조 ${t}/${m}/${b}`);
if (process.argv[2]) console.log(seen);
console.log(`${bad ? '실패 ' + bad : '통과'}: 곡 ${songs.length} · 멜로디 음 ${seen['멜로디 음']} · 붙임줄 ${seen['붙임줄']} · 늦거나 이른 줄 있는 곡 ${seen['늦거나 이른 줄']} · 확인 ${checks}번`); process.exit(bad ? 1 : 0);
