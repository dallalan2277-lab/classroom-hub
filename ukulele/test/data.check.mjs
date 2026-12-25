// 자료 확인: node test/data.check.mjs  (코드 구성음·운지, 리듬 글자, 곡의 마디 길이와 자리, 영상 목록)
import { STRINGS, CHORDS, GROUPS, FIRST, chordOf, hasChord, chordMidis } from '../src/data/music.js';
import { PATTERNS, PROGRESSIONS, slotsOf } from '../src/data/patterns.js';
import { SONGS, readSong } from '../src/data/songs.js';
import '../src/data/videos.js';

let bad = 0; const err = (m) => { bad++; console.log('틀림 ', m); }, ok = (m) => console.log('OK   ', m);
const part = (name, fn) => { const b = bad; const n = fn(); if (bad === b) ok(`${name}${n ? ` · ${n}` : ''}`); };

// 화음 이름에서 구성음을 따로 계산한다(자료를 만든 곳과 다른 길)
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, KIND = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], sus4: [0, 5, 7] };
const SOL = { 도: 0, 레: 2, 미: 4, 파: 5, 솔: 7, 라: 9, 시: 11 };
const solPc = (s) => (SOL[s[0]] + (s[1] === '♯' ? 1 : s[1] === '♭' ? 11 : 0)) % 12;
part('코드 구성음과 운지', () => {
  for (const c of CHORDS) {
    const m = /^([A-G])([#b]?)(.*)$/.exec(c.id), root = PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? 11 : 0), want = KIND[m[3]].map((x) => (root + x) % 12);
    const got = [...new Set(chordMidis(c).map((x) => x % 12))];
    if (got.some((x) => !want.includes(x)) || want.some((x) => !got.includes(x))) err(`${c.id} 소리 ${got} ≠ ${want}`);
    if (c.tones.split(' ').map(solPc).join() !== want.join()) err(`${c.id} 적힌 음 ${c.tones}`);
    c.frets.forEach((f, i) => { if (!!f !== !!c.fingers[i]) err(`${c.id} ${i}번째 줄 손가락`); c.frets.forEach((g, k) => { if (f && g && f < g && c.fingers[i] > c.fingers[k]) err(`${c.id} 손가락이 엇갈림`); if (k > i && f && c.fingers[i] === c.fingers[k] && f !== g) err(`${c.id} 한 손가락이 두 프렛`); }); });
    const many = [1, 2, 3, 4].some((f) => c.fingers.filter((x) => x === f).length > 1); if (many !== !!c.barre) err(`${c.id} 바레 표시`);
  }
  const all = GROUPS.flatMap((g) => g.ids); if (new Set(all).size !== CHORDS.length || all.some((x) => !hasChord(x)) || FIRST.some((x) => !hasChord(x))) err('묶음에 빠지거나 겹친 코드');
  return `${CHORDS.length}개`;
});
part('리듬 글자', () => {
  for (const p of PATTERNS) {
    if (p.steps.length !== p.beats * p.sub) err(`${p.id} 칸 수`);
    for (const x of slotsOf(p)) { const ch = p.steps[x.i]; if (ch !== '.' && (ch === 'U') === x.down) err(`${p.id} ${x.i}칸 손 방향`); }
    if ((p.say.match(/[쿵짝착]/g) || []).length !== [...p.steps].filter((x) => x !== '.').length) err(`${p.id} 말리듬 글자 수`);
  }
  PROGRESSIONS.forEach((p) => p.chords.forEach((c) => hasChord(c) || err(`${p.id} 없는 코드 ${c}`)));
  return `${PATTERNS.length}개`;
});
part('곡의 마디·음·자리', () => {
  for (const s of SONGS) {
    const r = readSong(s), last = r.bars.length - 1;
    r.bars.forEach((b, i) => { const len = b.end - b.t; if (Math.abs(len - s.beats) > 1e-6 && !(i === last && Math.abs(len + r.pick - s.beats) < 1e-6)) err(`${s.title} ${i + 1}마디 ${len}박`); b.chords.forEach((c) => hasChord(c.id) || err(`${s.title} 없는 코드 ${c.id}`)); });
    let strong = 0, inside = 0;
    for (const n of r.notes) {
      if (!(n.midi >= 60) || STRINGS[n.si].midi + n.fret !== n.midi || n.fret < 0 || n.fret > 7) err(`${s.title} 음 ${n.midi} 자리`);
      if (n.t < 0 || (n.t - r.bars[n.bar].t) % 2) continue; strong++;
      const c = [...r.bars[n.bar].chords].reverse().find((x) => x.t <= n.t); if (chordMidis(chordOf(c.id)).some((m) => m % 12 === n.midi % 12)) inside++;
    }
    if (inside / strong < 0.7) err(`${s.title} 센박 멜로디가 코드와 안 맞음 ${inside}/${strong}`);
  }
  return `${SONGS.length}곡`;
});
part('영상 목록', () => {
  const V = globalThis.UKE_VIDEOS, ids = new Set();
  for (const v of V) {
    if (ids.has(v.id)) err(`${v.id} 겹침`); ids.add(v.id);
    if (!/^[\w-]{11}$/.test(v.yt)) err(`${v.title} 주소`); if (!(v.sec > 20)) err(`${v.title} 길이`);
    [...v.chords, ...(v.prog || [])].forEach((c) => hasChord(c) || err(`${v.title} 없는 코드 ${c}`)); if (v.pat && !PATTERNS.some((p) => p.id === v.pat)) err(`${v.title} 리듬 ${v.pat}`);
    v.chapters.forEach(([t], i) => { if (t >= v.sec || (i && t <= v.chapters[i - 1][0])) err(`${v.title} 바로 가기 ${t}초`); });
  }
  return `${V.length}편`;
});
console.log(bad ? `\n${bad}곳 틀림` : '\n모두 통과'); process.exitCode = bad ? 1 : 0;
