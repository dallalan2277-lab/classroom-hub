// 코드·리듬·한 음 듣기 확인: node test/sound.check.mjs  (ffmpeg 필요. rec 의 실제 녹음을 이어 연주를 만들고, listen.js와 같은 차례로 듣는다)
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs'; import path from 'node:path';
import { detectPitch, createOnset, hzToMidi, FFT_N, chordTemplate, scoreChords } from '../src/sound/pitch.js';
import { readString, readTiming, OPEN } from '../src/sound/judge.js';
import { createNoteReader } from '../src/sound/listen.js';
import { CHORDS, STRINGS, chordOf, chordMidis } from '../src/data/music.js';

const SR = 48000, dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../rec/');
let bad = 0, seed = 5; const check = (name, ok, more = '') => { if (!ok) bad++; console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${more ? `  ${more}` : ''}`); };
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
const memo = {}, dec = (n) => memo[n] ||= new Float32Array(new Uint8Array(execFileSync('ffmpeg', ['-v', 'error', '-i', dir + n + '.mp3', '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 })).buffer);
const notes = {}; function note(s, f, cents = 0) {                 // 가장 가까운 녹음을 늘이거나 줄여 그 프렛 소리를 만든다
  const key = `${s}.${f}.${cents}`; if (notes[key]) return notes[key];
  let g = f; while (!fs.existsSync(`${dir}${'gcea'[s]}${g}.mp3`)) g--; const x = dec('gcea'[s] + g), r = 2 ** ((f - g + cents / 100) / 12);
  const y = new Float32Array(Math.floor(x.length / r) - 2); for (let i = 0; i < y.length; i++) { const p = i * r, k = p | 0; y[i] = x[k] + (x[k + 1] - x[k]) * (p - k); } return notes[key] = y;
}
// hits: [{ t, s, f, g, cents }]. 같은 줄을 다시 치면 앞 소리는 끊긴다
function play(sec, hits, noise) {
  const y = new Float32Array(Math.ceil(sec * SR)); let b = 0; for (let i = 0; i < y.length; i++) { b = 0.97 * b + 0.25 * gauss(); y[i] = b * noise * 1.7; }
  hits.sort((a, c) => a.t - c.t).forEach((h, k) => { const x = note(h.s, h.f, h.cents || 0), o = Math.round(h.t * SR), nx = hits.slice(k + 1).find((q) => q.s === h.s)?.t ?? 1e9, end = nx * SR - o; for (let i = 0; i < x.length && i < end && o + i < y.length; i++) y[o + i] += x[i] * h.g * Math.min(1, (end - i) / 1200); });
  return y;
}
const strum = (t, frets, { g = 0.3, up = false, cents = 0 } = {}) => frets.map((f, s) => (f < 0 ? null : { t: t + (up ? 3 - s : s) * 0.012, s, f, g: g * (0.8 + rnd() * 0.4), cents })).filter(Boolean);
function listen(x, { onset, pitch }) {
  const on = createOnset({ sr: SR }); let noise = 0.002; const buf = new Float32Array(2048);
  for (let p = 0; p + 1024 <= x.length; p += 1024) {
    let e = 0; for (let i = 0; i < 1024; i++) e += x[p + i] ** 2; const lv = Math.sqrt(e / 1024); noise += (lv - noise) * (lv < noise ? 0.05 : 0.0008);
    for (let i = 0; i < 1024; i += 256) { const r = on.push(x.subarray(p + i, p + i + 256), (p + i) / SR); if (r) onset?.(r); }
    if (!pitch) continue; const a = p + 1024 - 2048; for (let i = 0; i < 2048; i++) buf[i] = x[a + i] || 0; const r = detectPitch(buf, SR);
    pitch({ midi: r.hz ? hzToMidi(r.hz) : 0, clarity: r.clarity, rms: r.rms, t: (p + 1024 - 1024) / SR, noise });
  }
}

// ── 코드: check.js의 judgeStrum과 같은 규칙(이 코드가 가장 높거나 0.02 안이고, 한 줄만 안 눌린 소리에 더 가깝지 않다) ──
const easy = CHORDS.filter((c) => c.level < 3), same = (a, b) => a.frets.join() === b.frets.join();
function judge(want, x, at) {
  const loose = want.frets.map((f, i) => (f && want.frets.some((x, k) => k !== i && x) ? i : -1)).filter((i) => i >= 0), list = [want, null, ...easy.filter((c) => !same(c, want))], T = list.map((c) => (c ? chordTemplate(chordMidis(c)) : want.frets.some(Boolean) ? chordTemplate(STRINGS.map((s) => s.midi)) : new Float32Array(38)));
  const L = loose.map((i) => chordTemplate(chordMidis(want).map((m, k) => (k === i ? STRINGS[i].midi : m))));
  const o = Math.round((at + 0.06) * SR), all = scoreChords(x.subarray(o, o + FFT_N), SR, [...T, ...L]), sc = all.slice(0, T.length); let b = 0; sc.forEach((v, i) => { if (v > sc[b]) b = i; }); return sc[b] >= 0.5 && sc[0] > sc[b] - 0.02 && L.every((_, k) => sc[0] - all[T.length + k] > -0.015);
}
for (const [name, noise, off] of [['조용한 방', 0.0015, 0], ['조금 시끄러운 방', 0.012, 0], ['악기 전체가 15센트 낮을 때', 0.003, -15]]) {
  let right = 0, n = 0; const miss = [];
  for (const c of easy) for (let k = 0; k < 3; k++) { n++; if (judge(c, play(0.8, strum(0.2, c.frets, { up: k === 2, cents: off }), noise), 0.2)) right++; else miss.push(c.id); }
  check(`바르게 친 코드를 알아봄 · ${name}`, right / n > 0.95, `${right}/${n}${miss.length ? ` · 놓침 ${[...new Set(miss)]}` : ''}`);
}
{ // 다른 코드나 손가락 하나가 빠진 소리를 맞다고 하면 안 된다(구성음이 거의 같은 짝은 따로 센다)
  const first = easy.filter((c) => c.level === 1); let wrong = 0, n = 0; const list = [];
  for (const c of first) for (const d of first) { if (c === d) continue; n++; if (judge(c, play(0.8, strum(0.2, d.frets), 0.003), 0.2)) { wrong++; list.push(`${d.id}→${c.id}`); } }
  check('다른 코드를 맞다고 하지 않음', wrong / n < 0.03, `착각 ${wrong}/${n} ${list.join(' ')}`);
  let w2 = 0, m = 0; const l2 = []; for (const c of first) c.frets.forEach((f, i) => { if (!f) return; m++; const fr = [...c.frets]; fr[i] = 0; if (judge(c, play(0.8, strum(0.2, fr), 0.003), 0.2)) { w2++; l2.push(`${c.id}의 ${STRINGS[i].ko} 줄`); } });
  check('손가락 하나를 안 누른 코드를 맞다고 하지 않음', w2 / m < 0.05, `착각 ${w2}/${m} ${l2.join(', ')}`);
}
// ── 한 줄씩: 줄·프렛을 바로 읽는지, 앞 줄 울림을 새 소리로 착각하지 않는지 ──
{
  let n = 0, right = 0, ghost = 0; for (const c of easy) {
    const hits = c.frets.map((f, s) => ({ t: 0.4 + s * 1.3, s, f, g: 0.5 })), got = []; let cur = 0;
    const r = createNoteReader((e) => { got.push([cur, e]); if (e.clear && cur < 4 && readString(e.midi, cur, c.frets).kind === 'ok') { cur++; r.next(); } });
    listen(play(6, hits, 0.003), { onset: (o) => r.onset(o), pitch: (p) => r.pitch(p) }); n += 4; right += cur; ghost += got.length - cur;
  }
  check('한 줄씩 튕긴 소리를 차례대로 알아봄', right === n, `${right}/${n}`); check('앞 줄의 남은 울림을 새 소리로 치지 않음', ghost === 0, `헛들음 ${ghost}`);
}
// ── 친 순간과 고르기 ──
for (const [bpm, noise] of [[60, 0.003], [90, 0.003], [120, 0.012]]) {
  const step = 30 / bpm, N = 32, hits = [], times = []; for (let k = 0; k < N; k++) { const t = 0.6 + k * step; times.push(t); hits.push(...strum(t, chordOf(['C', 'Am', 'F', 'G7'][(k >> 3) % 4]).frets, { up: k % 2 === 1, g: k % 2 ? 0.2 : 0.3 })); }
  const got = []; listen(play(0.6 + N * step + 0.5, hits, noise), { onset: (o) => got.push(o.at) }); const used = times.filter((t) => got.some((q) => q > t - 0.03 && q < t + 0.08)).length;
  const r = readTiming(times.map((t, i) => ({ t, hit: true, i })), got, step);
  check(`내리고 올리는 손 ${bpm}빠르기, 친 순간`, used >= N - 1 && got.length - used <= 1 && r.spread < 0.012, `${used}/${N} · 덤 ${got.length - used} · 재는 오차 ${(r.spread * 1000).toFixed(1)}ms`);
}
{ const sim = (n, sd, slow) => { const q = 60 / 70, log = [], taps = []; for (let i = 0; i < n; i++) { log.push({ t: 5 + i * q, hit: true, i: i % 4 }); taps.push(5.2 + i * q * (1 + slow) + gauss() * sd); } return readTiming(log, taps, q / 2).drift; };
  let f = 0, n = 0; for (const c of [8, 12, 16, 32]) for (const sd of [0.02, 0.045, 0.07]) for (let k = 0; k < 250; k++) { n++; if (sim(c, sd, 0)) f++; } let s = 0; for (let k = 0; k < 250; k++) if (sim(32, 0.045, 0.012) > 0) s++;
  check("고르게 친 학생에게 '빨라졌다·느려졌다'고 하지 않음", f / n < 0.02, `헛말 ${(f / n * 100).toFixed(1)}%`); check('정말 느려지면 알아챔', s / 250 > 0.95, `${(s / 2.5).toFixed(0)}%`); }
console.log(bad ? `\n${bad}가지 실패` : '\n모두 통과'); process.exitCode = bad ? 1 : 0;
