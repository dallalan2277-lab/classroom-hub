// 튜닝기 시험.  node test/tuner.check.mjs [sound|student]   (ukulele 폴더에서, ffmpeg가 있으면 실제 녹음으로도 잰다)
// 마이크로 들어온 소리가 거치는 길(친 순간 찾기 → 음정 재기 → 길잡이 판단)을 그대로 흉내 낸다.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { tunePitch, TUNE_N, createOnset, hzToMidi, midiToHz } from '../src/sound/pitch.js';
import { createCoach, TARGET, OK } from '../src/tuner/coach.js';
import { knobFace, postTurn } from '../src/tuner/turn.js';

const SR = 48000, here = path.dirname(fileURLToPath(import.meta.url));
const PART = process.argv[2] || '', part = (k) => !PART || PART === k;   // pitch 1~2 · strings 3~4 · room 5 · student 6~7, 없으면 모두(넷을 함께 돌리면 1분 안에 끝난다)
let bad = 0; const check = (name, ok, more = '') => { if (!ok) bad++; console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${more ? `  ${more}` : ''}`); };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());

// ── 소리 만들기 ──
export function synth(midi, sec = 2, gain = 0.2) {       // 배음이 차례로 잦아드는 줄 소리(정확한 음높이를 안다)
  const x = new Float32Array(sec * SR), f = midiToHz(midi);
  for (let h = 1; h <= 8; h++) { const a = gain / h ** 1.2, d = 1.1 / (0.6 + h * 0.5), w = 2 * Math.PI * f * h / SR, ph = rnd() * 6.28; for (let i = 0; i < x.length; i++) x[i] += a * Math.exp(-i / SR / d) * Math.sin(w * i + ph); }
  for (let i = 0; i < 240; i++) x[i] *= i / 240;
  return x;
}
const load = (f) => { try { return new Float32Array(new Uint8Array(execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 })).buffer); } catch { return null; } };
const bend = (x, cents) => { const r = 2 ** (cents / 1200), y = new Float32Array(Math.floor(x.length / r) - 2); for (let i = 0; i < y.length; i++) { const p = i * r, k = p | 0, u = p - k; y[i] = x[k] + (x[k + 1] - x[k]) * u; } return y; };
const level = (x) => { let e = 0, n = Math.min(x.length, SR / 2); for (let i = 0; i < n; i++) e += x[i] * x[i]; return Math.sqrt(e / n); };
const mix = (len, list) => { const y = new Float32Array(len * SR); for (const [x, at, g] of list) { const o = Math.round(at * SR); for (let i = 0; i < x.length && o + i < y.length; i++) y[o + i] += x[i] * g; } return y; };
const hiss = (sec, rms) => { const x = new Float32Array(sec * SR); let b = 0; for (let i = 0; i < x.length; i++) { b = 0.97 * b + 0.25 * gauss(); x[i] = b * rms; } return x; };

// ── listen.js의 feed()와 같은 순서 ──
export function listen(x, { onset, pitch }, sr = SR) {
  const on = createOnset({ sr }); let noise = 0.002; const buf = new Float32Array(TUNE_N);
  for (let p = 0; p + 1024 <= x.length; p += 1024) {
    let e = 0; for (let i = 0; i < 1024; i++) e += x[p + i] ** 2; const lv = Math.sqrt(e / 1024);
    noise += (lv - noise) * (lv < noise ? 0.05 : 0.0008);
    for (let i = 0; i < 1024; i += 256) { const r = on.push(x.subarray(p + i, p + i + 256), (p + i) / sr); if (r) onset(r); }
    buf.fill(0); const a = p + 1024 - TUNE_N; for (let i = Math.max(0, -a); i < TUNE_N; i++) buf[i] = x[a + i];
    pitch({ ...tunePitch(buf, sr), t: (p + 1024 - TUNE_N / 2) / sr, noise });
  }
}
const hearAll = (coach, x, each) => listen(x, { onset: (o) => coach.onset(o), pitch: (p) => { if (coach.hear(p)) each?.(coach.s, p.t); } });

const REC = [['g0', -0], ['c0', 0], ['e0', 0], ['a0', 0]].map(([n]) => load(path.join(here, `../rec/${n}.mp3`)));
const tone = REC.every(Boolean) ? (si, off) => bend(REC[si], off) : (si, off) => synth(TARGET[si] + off / 100);

if (part('pitch')) {
// ── 1. 정확도 ──
const stat = (e) => { const a = e.map(Math.abs).sort((x, y) => x - y); return `평균 ${(a.reduce((x, y) => x + y, 0) / a.length).toFixed(2)} · 95% ${a[Math.floor(a.length * 0.95)].toFixed(2)} · 최대 ${a[a.length - 1].toFixed(2)}센트 (${a.length}번)`; };
function accuracy(name, make, noiseRms, limit) {
  const err = []; let none = 0;
  for (let si = 0; si < 4; si++) for (let k = 0; k < 14; k++) {
    const off = -260 + k * 30 + rnd() * 10, x = make(si, off), y = mix(2.4, [[x, 0.3, 0.1 / level(x)], [hiss(2.4, noiseRms), 0, 1]]);
    const c = createCoach(); c.pick(si); c.sure(); const got = []; hearAll(c, y, (s, t) => { if (s.cents != null && t > 0.5 && t < 1.3) got.push(s.cents); });
    if (!got.length) { none++; continue; }
    got.sort((a, b) => a - b); err.push(got[got.length >> 1] - off);
  }
  check(name, err.length && Math.max(...err.map(Math.abs)) < limit && none === 0, `${stat(err)}${none ? ` · 못 들음 ${none}` : ''}`);
}
accuracy('음높이를 아는 합성음, 조용한 방', (si, off) => synth(TARGET[si] + off / 100), 0.0005, 1);
accuracy('음높이를 아는 합성음, 잡음 20dB 아래', (si, off) => synth(TARGET[si] + off / 100), 0.01, 3);
if (REC.every(Boolean)) {
  // 녹음 자체의 높이는 0.2초짜리 긴 창으로 따로 잰다
  const base = REC.map((x, si) => { let on = 0; while (Math.abs(x[on]) < 0.05) on++; const a = on + 0.35 * SR, f = midiToHz(TARGET[si]); let best = 0, bl = 0; const v = {}; for (let l = Math.floor(SR / f / 1.06); l <= SR / f * 1.06 + 1; l++) { let r = 0, m = 0; for (let i = a | 0, e = i + 9600; i < e; i++) { r += x[i] * x[i + l]; m += x[i] ** 2 + x[i + l] ** 2; } v[l] = 2 * r / m; if (v[l] > best) { best = v[l]; bl = l; } } const d = (v[bl - 1] - v[bl + 1]) / (2 * (v[bl - 1] - 2 * v[bl] + v[bl + 1])); return (hzToMidi(SR / (bl + d)) - TARGET[si]) * 100; });
  accuracy('실제 우쿨렐레 녹음, 조용한 방', (si, off) => bend(REC[si], off - base[si]), 0.0005, 4);
  accuracy('실제 우쿨렐레 녹음, 잡음 20dB 아래', (si, off) => bend(REC[si], off - base[si]), 0.01, 5);
} else console.log('--   ffmpeg가 없어 실제 녹음은 건너뜀');

// ── 화살표 방향표: 앞면을 보고 머리를 위로 세웠을 때(두 갈래 조사가 따로 같은 답을 낸 것) ──
{ const up = 1, down = -1, ccw = 1, cw = -1, L = true, R = false;
  check('옆 손잡이: 조이기는 왼쪽 앞면 위로, 오른쪽 앞면 아래로', knobFace(L, true) === up && knobFace(R, true) === down && knobFace(L, false) === down && knobFace(R, false) === up);
  check('뒤 손잡이: 조이기는 왼쪽 시계 반대, 오른쪽 시계 방향', postTurn(L, true) === ccw && postTurn(R, true) === cw && postTurn(L, false) === cw && postTurn(R, false) === ccw);
  // 줄이 기둥에 닿은 면이 너트에서 멀어져야 조여진다: 안쪽 면의 자리(왼쪽 기둥은 오른쪽 면)에서 회전 속도를 직접 셈한다
  const ok = [[L, false], [L, true], [R, false], [R, true]].every(([left, outer]) => { const inner = left ? 1 : -1, x = (outer ? -1 : 1) * inner, vy = postTurn(left, true, outer) * x; return vy > 0; });
  check('감긴 면이 머리 끝 쪽으로 움직이는지(바깥으로 감긴 줄 포함)', ok); }

// ── 2. 방향: 낮으면 조이기, 높으면 풀기. 한 번이라도 거꾸로면 실패 ──
{ let wrong = 0, silent = 0, n = 0, tight = 0;
  for (let si = 0; si < 4; si++) for (let off = -900; off <= 500; off += 35) {
    if (Math.abs(off) < 15) continue; n++;
    const x = tone(si, off), c = createCoach(); c.pick(si); let any = false;
    hearAll(c, mix(2, [[x, 0.2, 0.1 / level(x)], [hiss(2, 0.002), 0, 1]]), (s) => { if (!s.dir) return; any = true; if (Math.sign(off) !== -s.dir) wrong++; if (s.dir > 0 && off > 0) tight++; });
    if (!any && !['other', 'again', 'lowG'].includes(c.s.kind)) silent++;
  }
  check('조이기·풀기 방향', wrong === 0 && tight === 0, `${n}가지 높이 · 거꾸로 ${wrong} · 높은데 조이라고 함 ${tight} · 아무 말 없음 ${silent}`); }

// 높고 밝은 소리(휴대폰 마이크처럼 낮은 소리가 깎인 것)를 한 옥타브 낮게 듣지 않는다
{ let wrong = 0, n = 0; for (let m = 67; m <= 76; m += 0.37) for (const w of [[1, 1, 1, 1, 1, 1], [0.15, 1, 0.8, 0.9, 1, 0.6], [0.1, 0.3, 1, 0.3, 1, 0.3], [0.05, 1, 0.1, 1, 0.1, 0.8]]) { n++;
    const x = new Float32Array(TUNE_N), f = midiToHz(m); w.forEach((a, h) => { const p = rnd() * 6.28; for (let i = 0; i < x.length; i++) x[i] += 0.05 * a * Math.sin(2 * Math.PI * f * (h + 1) * i / SR + p); });
    const r = tunePitch(x, SR); if (r.midi && r.midi < m - 0.5) wrong++; }
  check('높고 밝은 소리를 낮게 듣지 않음', wrong === 0, `${n}가지 · 낮게 들음 ${wrong}`); }

}
if (part('strings')) { seed = 7;
// ── 3. 다른 줄을 튕기면 조이라고 하지 않는다 ──
{ let n = 0, wrong = 0; for (let si = 0; si < 4; si++) for (let o = 0; o < 4; o++) if (o !== si) for (const off of [-30, 0, 30]) { n++; const x = tone(o, off), c = createCoach(); c.pick(si); hearAll(c, mix(2, [[x, 0.2, 0.1 / level(x)]]), (s) => { if (s.dir) wrong++; }); }
  check('다른 줄을 튕겼을 때 돌리라고 하지 않음', wrong === 0, `${n}가지 · 잘못 ${wrong}`); }
// 옆 줄까지 함께 튕기면 두 음이 함께 되풀이되는 훨씬 낮은 음으로 들린다. 그 소리로 조이라고 하지 않는다
// (맞은 줄을 '살짝만'이라고 하는 정도, 28센트 안쪽은 다음에 한 줄만 튕기면 바로잡히므로 따로 센다)
{ let n = 0, up = 0, told = 0, tiny = 0; for (const [p, q] of [[0, 1], [1, 2], [2, 3]]) for (const si of [p, q]) for (const db of [0, -6, -10, -14]) for (const off of [0, 40, 90]) { n++;
    const o = si === p ? q : p, x = tone(si, off), y = tone(o, 0), g = 0.1 / level(x), h = 0.1 / level(y) * 10 ** (db / 20), c = createCoach(); c.pick(si); let bad1 = false, small = false;
    hearAll(c, mix(6, [0.2, 2.2, 4.2].flatMap((t) => [[x, t, g], [y, t + 0.02, h]])), (s) => { if (s.dir > 0 && s.cents < -28) bad1 = true; else if (s.dir > 0 && s.cents < -12) small = true; if (s.kind === 'two') told++; }); if (bad1) up++; else if (small) tiny++; }
  check('옆 줄을 같이 건드려도 조이라고 하지 않음', up === 0, `${n}가지 · 조이라고 함 ${up}(‘살짝만’ ${tiny}) · 두 줄이라고 알려 준 적 ${told > 0 ? '있음' : '없음'}`); }

{ let n = 0, moved = 0; for (let si = 0; si < 4; si++) for (const g of [[1, 1, 1, 1], [1, 0.7, 0.5, 0.35], [0.35, 0.5, 0.7, 1], [0.6, 1, 1, 0.6]]) for (const off of [0, 60]) { n++;   // 네 줄을 한꺼번에 쓸었을 때
    const c = createCoach(); c.pick(si); let hit = false; hearAll(c, mix(6, [0.2, 2.2, 4.2].flatMap((t) => [0, 1, 2, 3].map((k) => { const x = tone(k, k === si ? off : 0); return [x, t + k * 0.012, 0.1 / level(x) * g[k]]; }))), (s) => { if (s.dir > 0 || s.kind === 'ok' && off) hit = true; }); if (hit) moved++; }
  check('네 줄을 한꺼번에 쓸면 조이라고도 맞았다고도 하지 않음', moved === 0, `${n}가지 · 잘못 ${moved}`); }
{ let n = 0, no = 0; for (let si = 0; si < 4; si++) for (const off of [-500, -700, -850, -1000, -1300]) for (const cut of [0, 250]) { n++;   // 새 줄처럼 많이 풀린 줄(휴대폰 마이크는 낮은 소리가 깎인다)
    const x = tone(si, off).slice(); if (cut) for (let q = 0; q < 2; q++) { const k = Math.exp(-2 * Math.PI * cut / SR); let h = 0, pr = 0; for (let i = 0; i < x.length; i++) { h = k * (h + x[i] - pr); pr = x[i]; x[i] = h; } }
    const c = createCoach(); c.pick(si); let up = false, g = 0.1 / level(x); hearAll(c, mix(8, [0.2, 2.2, 4.2, 6.2].map((t) => [x, t, g])), (s) => { if (s.ask === 'gauge') c.thick(false); if (s.dir > 0) up = true; }); if (!up && c.s.kind !== 'other') no++; }
  check('정말 많이 풀린 줄은 조이라고 함', no === 0, `${n}가지 · 못 알아봄 ${no}(다른 줄 높이와 똑같을 때는 '이 줄이 맞아요' 단추로 묻는다)`); }

// ── 4. 솔 줄이 한 옥타브 낮게 들릴 때: 스스로 정하지 않고 굵기를 묻는다 ──
{ let wrong = 0, asked = 0, low = 0, high = 0; for (const off of [-150, -60, 0, 60]) for (const thick of [true, false]) { const x = tone(0, off - 1200), c = createCoach(); c.pick(0); const g = 0.1 / level(x);
    hearAll(c, mix(8, [[x, 0.2, g], [x, 2.2, g], [x, 4.2, g], [x, 6.2, g]]), (s) => { if (s.ask === 'gauge') { asked++; c.thick(thick); return; } if (!s.dir) return; if (thick ? Math.sign(off) === s.dir : s.dir < 0) wrong++; if (thick) low++; else high++; }); }
  check('낮은 솔 줄인지 물어보고 답대로 안내', wrong === 0 && asked === 8 && low > 0 && high > 0, `물음 ${asked}/8 · 잘못 ${wrong}`);
  const c = createCoach(); c.thick(true); c.reset(); check("'다음 우쿨렐레'는 보통 솔로 시작", !c.s.lowG && c.goal(0) === 67); }

}
if (part('room')) { seed = 7;
// ── 5. 옆자리 우쿨렐레 ──
{ let falseOk = 0, n = 0; for (let si = 0; si < 4; si++) for (const db of [-14, -18, -24]) { n++;
    const own = tone(si, -120), near = tone(si, 0), g = 0.1 / level(own), h = 0.1 / level(near) * 10 ** (db / 20), c = createCoach(); c.pick(si);
    hearAll(c, mix(24, [[own, 0.2, g], [own, 2.4, g], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => [near, 4.8 + k * 2, h]), [hiss(24, 0.0012), 0, 1]])); if (c.s.done[si]) falseOk++; }
  check('돌리는 동안 옆자리가 아홉 번 쳐도 맞았다고 하지 않음', falseOk === 0, `${n}가지 · 착각 ${falseOk}`); }
{ let stuck = 0, n = 0; for (let si = 0; si < 4; si++) for (const db of [-14, -18, -24]) { n++;   // 내가 치기 전에 옆자리 소리부터 들어온 때
    const own = tone(si, -120), near = tone(si, 0), g = 0.1 / level(own), h = 0.1 / level(near) * 10 ** (db / 20), c = createCoach(); c.pick(si); let hop = 0;
    listen(mix(14, [[near, 0.2, h], [near, 2.4, h], [own, 6, g], [own, 8.4, g], [own, 11, g], [hiss(14, 0.0008), 0, 1]]), { onset: (o) => c.onset(o), pitch: (p) => { if (c.s.kind === 'ok') { if (++hop > 45) { hop = 0; c.advance(); } } c.hear(p); } });
    if (c.s.done[si] || c.s.si !== si || c.s.dir !== 1) stuck++; }
  check('옆자리 소리로 먼저 통과한 줄은 내 소리가 들어오면 되돌림', stuck === 0, `${n}가지 · 못 되돌림 ${stuck}`); }
{ let ok = 0, n = 0; for (let si = 0; si < 4; si++) for (const db of [-10, -14, -20]) { n++;
    const own = tone(si, 0), near = tone((si + 1) % 4, 25), g = 0.1 / level(own), h = 0.1 / level(near) * 10 ** (db / 20), c = createCoach(); c.pick(si);
    hearAll(c, mix(8, [[own, 0.4, g], [near, 0.9, h], [own, 2.9, g], [near, 3.2, h], [own, 5.4, g]])); if (c.s.done[si]) ok++; }
  check('옆에서 다른 줄을 치는 동안에도 내 줄이 맞은 것을 알아봄', ok >= n - 1, `${ok}/${n}`); }

}
if (part('student')) { seed = 7;
// ── 6. 학생이 안내대로 네 줄을 맞추는 과정 전체 ──
// wind: 줄마다 반대로 감겼는지, truth: 묻는 말에 사실대로 답하는 비율, small: 아주 조금씩만 돌리는 학생, drag: 울리는 동안 계속 돌리는 학생
function student({ start, wind = [0, 0, 0, 0], wrongPeg = 0, sloppy = 0.35, truth = 1, small = 0, drag = false, slip = 0, lazy = 0 }) {
  const c = createCoach(), s = c.s, cents = [...start], told = new Set(); let t = 0, turns = 0, plucks = 0, over = 0, wrong = 0, lastReal = 0, lastObey = true;
  const frame = (si, k, sr = 0) => { t += 1024 / SR; cents[si] += sr * 1024 / SR; if (k > 3) { const had = s.kind; if (c.hear({ midi: TARGET[si] + (cents[si] + gauss() * 0.8) / 100, clarity: 0.98, rms: 0.1 * Math.exp(-k / 40), t, noise: 0.002 }) && s.kind !== had) told.add(s.kind); } };
  const pluck = (si, rate = 0) => { plucks++; t += 1.4 + rnd() * 3; c.onset({ at: t, level: 0.1 }); for (let k = 0; k < 40; k++) frame(si, k, k > 12 ? rate : 0); };
  const real = (dir) => dir * (s.reversed[s.si] ? -1 : 1) * (wind[s.si] ? -1 : 1);       // 화살표대로 돌렸을 때 실제로 일어나는 일
  for (let k = 0; k < 420 && s.phase !== 'done'; k++) {
    if (s.kind === 'ok') { t += 1; c.advance(); continue; }
    if (s.ask === 'sure') { c.sure(); continue; }
    if (s.ask === 'gauge') { c.thick(false); continue; }
    if (s.ask === 'arrow') { const say = rnd() < truth ? lastObey : !lastObey; if (say) c.flip(); else c.keep(); continue; }
    if (!s.dir) { pluck(s.si); continue; }
    if (s.kind === 'same') wrongPeg = 0;                        // '다른 줄감개' 안내를 보고 바로잡는다
    if (wrongPeg) { pluck(s.si); continue; }
    const si = s.si, dir = s.dir, goalSide = -Math.sign(cents[si]); if (dir !== goalSide && Math.abs(cents[si]) > 12) wrong++;
    lastObey = rnd() >= lazy; const way = real(dir) * (lastObey ? 1 : -1); turns++;
    const want = Math.abs(s.cents ?? 60), amt = small ? small * (0.7 + rnd() * 0.6) : Math.max(3, Math.min(want, { first: 80, far: 220, much: 120, some: 60, tiny: 25 }[s.size]) * (1 + gauss() * sloppy));
    if (drag) pluck(si, way * Math.min(45, Math.abs(cents[si]) * 1.2 + 4)); else { cents[si] += way * amt; if (slip && rnd() < 0.3) cents[si] -= slip * rnd(); pluck(si); }
    over = Math.max(over, cents[si] - Math.max(start[si], 0)); lastReal = way;
  }
  return { ok: s.phase === 'done' && cents.every((x) => Math.abs(x) <= 14), slack: s.phase !== 'done' && cents.some((x) => x < -1200), cents, over, turns, plucks, told, wrong, rev: [...s.reversed] };
}
const start = () => [0, 1, 2, 3].map(() => -650 + rnd() * 800);
{ const run = (o, n = 160) => { let ok = 0, slack = 0, over = 0, turns = 0, told = 0, wrong = 0; for (let k = 0; k < n; k++) { const r = student({ start: start(), ...(typeof o === 'function' ? o(k) : o) }); if (r.ok) ok++; if (r.slack) slack++; over = Math.max(over, r.over); turns += r.turns; wrong += r.wrong; if (r.told.has(o.expect)) told++; } return { ok, n, slack, over, turns: turns / n / 4, told, wrong }; };
  const line = (r) => `${r.ok}/${r.n} · 한 줄에 ${r.turns.toFixed(1)}번 돌림 · 처음보다 더 조여진 가장 큰 값 ${r.over.toFixed(0)}센트`;
  let r = run({}); check('안내대로 돌리면 네 줄이 모두 맞춰짐', r.ok === r.n && r.wrong === 0, line(r));
  r = run((k) => ({ wind: [k & 1, k & 2, k & 4, k & 8] })); check('감긴 방향 16가지를 모두 맞춤', r.ok === r.n && r.over < 260, line(r));
  r = run((k) => ({ wind: [k & 1, k & 2, k & 4, k & 8], truth: 0.7 })); check('묻는 말에 열 번에 세 번은 틀리게 답해도 맞춤', r.ok === r.n && r.over < 420, line(r));
  // 아는 한계: 거꾸로 돌리기를 여러 번 잇달아 하면 화살표를 잘못 뒤집고, 줄이 완전히 풀려 소리로는 더 도울 수 없는 때가 아주 드물게 있다(이때 화면은 팽팽하게 감으라고 말한다).
  // 틀린 채로 '다 맞았어요'가 되는 일은 하나도 없어야 하고, 풀려서 멈추는 일은 160명에 하나까지만 봐준다
  r = run({ lazy: 0.15 }); check('가끔 반대로 돌리는 학생: 틀린 채로 끝나지 않음', r.ok + r.slack === r.n && r.slack <= 1, `${line(r)} · 줄이 풀려 멈춤 ${r.slack}`);
  r = run((k) => ({ wind: k % 2 ? [1, 1, 1, 1] : [0, 1, 0, 0], small: 8 + k % 8, start: [40, 40, -40, 40] }), 60); check('조금씩만 돌리는 학생: 거꾸로 감긴 줄도 오래 두지 않음', r.ok === r.n && r.over < 90, line(r));
  r = run((k) => ({ wind: [k & 1, k & 2, k & 4, k & 8], drag: true, start: [60, 60, -60, 60] }), 64); check('울리는 동안 계속 돌리는 학생', r.ok === r.n && r.over < 200, line(r));
  r = run({ slip: 12 }); check('돌린 뒤 조금 풀리는 줄감개', r.ok === r.n, line(r));
  r = run({ wrongPeg: 1, expect: 'same' }); check('다른 줄감개를 돌리고 있으면 알려 줌', r.ok === r.n && r.told >= r.n * 0.9, `${r.ok}/${r.n} · 알려 줌 ${r.told}`); }

// ── 7. 마지막 확인: 앞서 맞춘 줄이 크게 어긋났어도 한 줄씩 찾아내고 막히지 않는다 ──
{ let n = 0, bad1 = 0, dead = 0; for (let si = 0; si < 4; si++) for (const off of [-300, -180, -130, -30, 30, 120, 170, 200, 280]) { n++;
    const c = createCoach(), s = c.s, cents = [0, 0, 0, 0]; let t = 0, hurt = false, moved = false;
    for (let k = 0; k < 120 && s.phase !== 'done'; k++) {
      if (s.phase === 'check' && !moved) { cents[si] = off; moved = true; }
      if (s.kind === 'ok') { c.advance(); continue; } if (s.ask === 'sure') { c.sure(); continue; } if (s.ask === 'arrow') { c.flip(); continue; }
      if (s.dir) { if (Math.abs(cents[s.si]) < 5 || s.dir === Math.sign(cents[s.si])) hurt = true; cents[s.si] += s.dir * Math.min(120, Math.abs(cents[s.si])); }
      t += 2.8; c.onset({ at: t }); const m = TARGET[s.si] + cents[s.si] / 100; for (let q = 0; q < 40; q++) { t += 1024 / SR; if (q > 3) c.hear({ midi: m, clarity: 0.98, rms: 0.1 * Math.exp(-q / 40), t, noise: 0.002 }); }
    }
    if (hurt) bad1++; if (s.phase !== 'done' || cents.some((x) => Math.abs(x) > 12)) dead++; }
  check('마지막 확인에서 어긋난 줄을 바르게 찾음', bad1 === 0 && dead === 0, `${n}가지 · 엉뚱한 줄이나 방향 ${bad1} · 막힘 ${dead}`); }
{ let wrong = 0, n = 0; for (let si = 0; si < 3; si++) { n++; const c = createCoach(); c.pick(si); const x = tone(si, 0), g = 0.1 / level(x); let hop = 0, after = 0;   // 맞춘 줄의 남은 울림
    listen(mix(6, [[x, 0.3, g], [x, 2.2, g]]), { onset: (o) => c.onset(o), pitch: (p) => { if (c.s.kind === 'ok' && ++hop > 12) { c.advance(); after = 1; } if (c.hear(p) && after && c.s.si === si + 1) wrong++; } }); }
  check('다음 줄로 넘어간 뒤 앞 줄의 남은 울림에 반응하지 않음', wrong === 0, `${n}가지 · 반응 ${wrong}`); }

// ── 8. 대답·다시 시작·줄감개 바꾸기 뒤에도 틀리게 안내하지 않는다 ──
{ let t = 0; const hit = (c, midi, o = {}) => { t += 2.8; c.onset({ at: t }); const out = []; for (let q = 0; q < 40; q++) { t += 1024 / SR; if (q > 3 && c.hear({ midi, clarity: 0.98, rms: (o.rms || 0.1) * Math.exp(-q / 40), t, noise: 0.002, mixed: !!o.mixed })) out.push({ ...c.s }); } return out; };
  let n = 0, wrong = 0; for (let si = 0; si < 4; si++) for (const off of [12, 25, 60, 95]) for (const m of [45, 48]) for (const early of [true, false]) { n++; const c = createCoach(); c.pick(si); const at = TARGET[si] + off / 100;
    hit(c, at); hit(c, m, { mixed: true }); if (early) { c.sure(); hit(c, at); } else { hit(c, at); c.sure(); hit(c, at); } if (c.s.dir !== -1) wrong++;
    for (let k = 0; k < 3; k++) if (hit(c, m, { mixed: true }).some((s) => s.dir > 0)) wrong++; hit(c, at); if (c.s.dir !== -1 || c.s.known[si]) wrong++; }
  check("'이 줄만 튕겼어요' 뒤에 두 줄을 함께 건드려도 높은 줄을 조이라고 하지 않음", wrong === 0, `${n}가지 · 잘못 ${wrong}`);
  n = wrong = 0; let asked = 0, stuck = 0; for (let off = -700; off <= 60; off += 20) for (const step of [40, 90, 130]) for (const rev of [0, 1]) { n++; const c = createCoach(), s = c.s; c.pick(0); let x = off, q = 0;   // 낮은 솔(Low G) 줄
    for (let k = 0; k < 90 && !s.done[0]; k++) { hit(c, 55 + x / 100); if (s.ask === 'gauge') { q = 1; c.thick(true); continue; } if (s.ask === 'sure') { c.sure(); continue; } if (s.ask === 'arrow') { c.flip(); continue; } if (s.dir) x += (s.reversed[0] === !!rev ? 1 : -1) * s.dir * Math.min(step, Math.max(6, Math.abs(s.cents) * 0.9)); if (x > 180) wrong++; }
    asked += q; if (!s.done[0] || Math.abs(x) > 8) stuck++; }
  check('많이 풀린 낮은 솔 줄을 한 옥타브 더 조이게 하지 않음', wrong === 0 && stuck === 0 && asked === n, `${n}가지 · 물음 ${asked} · 지나침 ${wrong} · 못 맞춤 ${stuck}`);
  const c = createCoach(); c.pick(0); c.s.reversed[0] = c.s.known[0] = true; c.unlearn(); const a = !c.s.reversed[0] && !c.s.known[0]; c.s.reversed[1] = c.s.known[1] = true; c.thick(true); c.reset(); const b = !c.s.reversed[1] && !c.s.known[1] && !c.s.lowG; c.thick(false); c.pick(0);
  check('다시 시작하거나 줄감개 모양을 바꾸면 앞 악기의 방향을 잊음', a && b && !c.s.gauge);
  c.reset(); hit(c, 65.5); c.unlearn(); hit(c, 64.95); check('줄감개 모양을 바꾼 뒤 새 화살표가 반대면 한 번 만에 묻는다', c.s.ask === 'arrow', `${c.s.kind} ${c.s.ask}`);
  c.reset(); c.say(0); c.advance(); c.pick(0); c.say(-1); check('귀로 맞출 때 낮다고 한 줄은 맞음 표시가 풀림', !c.s.done[0]);
  const d = createCoach(); d.pick(0); hit(d, 67, { rms: 0.01 }); hit(d, 67, { rms: 0.01 }); const soft = d.s.done[0]; d.advance(); hit(d, 60, { rms: 0.12 }); check('옆자리 소리로 통과한 줄로 돌아갈 때 까닭이 화면에 남음', soft && d.s.kind === 'redo' && d.s.si === 0, `${d.s.kind} ${d.s.si}`); hit(d, 67); hit(d, 67); check('그다음 내 소리로 다시 통과', d.s.done[0]); }

}
console.log(bad ? `\n실패 ${bad}` : '\n모두 통과'); process.exit(bad ? 1 : 0);
