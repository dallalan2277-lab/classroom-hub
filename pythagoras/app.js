/*
 * 비율로 만드는 도레미파솔라시도 — 수업 화면 (pythagoras/)
 *
 * 가이드 영상(단계별 구간) → 체험 3종(대장간 · 비율 실험 · 음계 퍼즐) → 스스로 확인하는 과제 13개.
 * 허브에는 연결만 해요(학번·이름, 자리 비움). 제출은 없어요(Classroom.submit을 부르지 않음).
 * 체험 3종의 숫자·규칙·소리는 원본 아티팩트와 같아요. 문구·정답·영상 구간은 아래 STEPS·CH·TASKS만 고치면 돼요.
 * 기기 저장: localStorage 'pythagoras-v1' (교사 모드에서는 classroom.js가 'teacher:'를 붙여 따로 둬요).
 */
(function () {
'use strict';

const KEY = 'pythagoras-v1';
const CR = window.Classroom || null;
const TEACHER = !!(CR && CR.teacher);
const $ = id => document.getElementById(id);
const reduce = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const nw = s => String(s).replace(/\d[\d:\/]*/g, m => '<span class="num">' + m + '</span>');          // 숫자만 숫자용 글자로
const rt = s => String(s).replace(/(\d)\s*:\s*(\d)/g, '<span class="num rt">$1<i>:</i>$2</span>');   // 비율 2:1 → 2 : 1
function setHTML(el, html) { if (el && el.__h !== html) { el.__h = html; el.innerHTML = html; } }
function setText(el, t) { if (el && el.textContent !== t) el.textContent = t; }

/* ================= 원본 상수(숫자·규칙은 바꾸지 않아요) ================= */
const BASE = 261.63, SCALE = 1.7, MIN = 3 / 8, MAX = 1.5, BLOCK = new Set(['9/8', '9/16', '512/729', '1024/729']);
const COL = ['#b8321c', '#a9500b', '#7c6a0a', '#2f7a3c', '#0f7078', '#2c55a0', '#7b3f8c', '#b8321c'];   // 도레미파솔라시도 (디자인 문서의 음 7색)
const OFF = '#5c6664';                                                                                  // 여덟 음에 없는 음
const SLOTS = ['1/1', '8/9', '64/81', '3/4', '2/3', '16/27', '128/243', '1/2'];
const SLOTNAME = ['도', '레', '미', '파', '솔', '라', '시', '도'];
const OTHER = {'243/256': '레♭', '27/32': '미♭', '512/729': '파♯', '81/128': '라♭', '9/16': '시♭', '2048/2187': '도♯'};
const HINTS = ['도 막대를 고르고 3:2를 눌러 보세요. 어떤 음이 나오나요?', '막대가 구역보다 짧아지면 1:2를 눌러 구역 안으로 데려오세요. 이름은 같고 한 옥타브 낮아질 뿐이에요.', '3:2만 계속 쌓으면 파는 끝까지 나오지 않아요. 도에서 반대 방향 비율을 써 보세요.', '높은 도는 도 막대에 2:1을 하면 돼요.'];
const EXP = [
  {n: 1, d: 2, k: '1/2', nm: '높은 도', c: 0, L: '2:1', F: '2배', t: '막대를 2:1로 줄이면(절반) 진동수가 2배가 돼요. 같은 도인데 한 옥타브 높은 소리예요.'},
  {n: 2, d: 1, k: '2/1', nm: '낮은 도', c: 0, L: '1:2', F: '절반', t: '막대를 1:2로 늘리면(2배) 진동수가 절반이 돼요. 같은 도인데 한 옥타브 낮은 소리예요.'},
  {n: 2, d: 3, k: '2/3', nm: '솔', c: 4, L: '3:2', F: '1.5배', t: '막대를 3:2로 줄이면 진동수가 1.5배가 돼요. 도와 가장 잘 어울리는 솔, 도에서 5도 위 음이에요.'},
  {n: 3, d: 2, k: '3/2', nm: '낮은 파', c: 3, L: '2:3', F: '2/3배', t: '막대를 2:3으로 늘리면 진동수가 2/3배가 돼요. 도에서 5도 아래 음, 낮은 파예요.'}];

const gcd = (a, b) => b ? gcd(b, a % b) : a;
const K = (n, d) => { const g = gcd(n, d); return (n / g) + '/' + (d / g); };
const val = k => { const [n, d] = k.split('/').map(Number); return n / d; };
const inZone = k => { const v = val(k); return v >= 0.5 - 1e-9 && v <= 1 + 1e-9; };
const info = k => {
  const [n, d] = k.split('/').map(Number);
  let pre = '', b = k;
  if (n / d < 0.5 - 1e-9) { b = K(n * 2, d); pre = '높은 '; }
  else if (n / d > 1 + 1e-9) { b = K(n, d * 2); pre = '낮은 '; }
  const i = SLOTS.indexOf(b), out = !!pre;
  if (i >= 0) return {name: pre + (b === '1/2' ? '높은 도' : SLOTNAME[i]), color: COL[i], slot: out ? null : i, out};
  return {name: OTHER[b] ? pre + OTHER[b] : '이름 없는 음', color: OFF, out};
};
const frText = k => k === '1/1' ? '1' : k;

/* ================= 단계 · 영상 차례 · 과제 ================= */
const PAGES = ['start', 'step1', 'step2', 'step3', 'finish'];
const STEPS = {
  1: {no: '01', name: '대장간', title: '대장간의 두 소리', seg: [0, 87.03], len: '1분 27초', mmss: '1:27', poster: 'media/poster-1.jpg',
      lead: '영상을 보고, 두 칼을 두드려 소리를 비교해요.', stat: 'a1'},
  2: {no: '02', name: '비율 실험', title: '비율 실험', seg: [87.03, 222.2], len: '2분 15초', mmss: '2:15', poster: 'media/poster-2.jpg',
      lead: '막대 길이를 비율로 바꾸면 소리가 어떻게 달라지는지 들어 봐요.', stat: 'a2'},
  3: {no: '03', name: '음계 퍼즐', title: '음계 퍼즐', seg: [222.2, 318.3], len: '1분 36초', mmss: '1:36', poster: 'media/poster-3.jpg',
      lead: '두 비율만으로 도레미파솔라시도 여덟 음을 만들어요.', stat: 'a3'}
};
// [시작 초, 끝 초, 제목, 단계]
const CH = [
  [0, 15.47, '두 소리를 들어 보세요', 1], [15.47, 41.3, '피타고라스와 대장장이', 1], [41.3, 65.9, '망치가 하나면 소리도 같을까?', 1], [65.9, 87.03, '길이의 비밀', 1],
  [87.03, 124.43, '쇠막대의 끝을 톡!', 2], [124.43, 145.03, '떨림과 진동수', 2], [145.03, 169.3, '막대 길이의 비', 2], [169.3, 204.9, '도와 솔의 비밀', 2], [204.9, 222.2, '귀로 맞히는 퀴즈', 2],
  [222.2, 244.1, '여덟 음을 채우는 퍼즐', 3], [244.1, 278.83, '높은 레를 한 옥타브 내리려면?', 3], [278.83, 297.5, '마지막 한 음, 파', 3], [297.5, 305.17, '여덟 음 따라 부르기', 3], [305.17, 318.3, '오늘의 발견', 3]
];
const mmss = t => { const s = Math.round(t); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };

// type: act(체험을 하면 저절로 ✓) · pick(고르기) · match(짝 맞추기) · ear(귀로 맞히기). t = 영상에서 확인할 초, tl = 그 시각 글자
const TASKS = {
  1: [
    {id: 'a1', type: 'act', to: 'exp1', q: '긴 칼과 짧은 칼을 모두 두드려 소리를 들어 보세요.', ok: '두 소리가 높이는 달라도 잘 어울리죠?', t: 15, tl: '0:15'},
    {id: 'q1', type: 'pick', q: '영상에서 대장장이가 <b>망치 하나로</b> 두 막대를 쳤을 때, 소리는 어땠나요?', opts: ['같은 소리가 났다', '여전히 다른 소리가 났다'], a: 1,
      ok: '맞아요. 망치는 하나인데도 소리가 달랐어요.', help: '영상에서 피타고라스가 뭐라고 놀랐는지 다시 봐요.', t: 41.3, tl: '0:41'},
    {id: 'q2', type: 'pick', q: '그렇다면 소리의 높이를 다르게 만든 것은 무엇일까요?', opts: ['망치의 종류', '막대의 길이', '두드린 사람'], a: 1,
      ok: '맞아요. 비밀은 망치가 아니라 길이에 있었어요.', help: '두 막대에서 서로 다른 점을 찾아봐요.', t: 60, tl: '1:00'},
    {id: 'q3', type: 'pick', q: '긴 막대와 짧은 막대의 길이를 재 보니, 긴 막대 : 짧은 막대 = ?', opts: ['1:1', '2:1', '3:2'], a: 1,
      ok: '맞아요. 긴 막대 하나가 짧은 막대 두 개 길이예요.', help: '짧은 막대가 긴 막대에 몇 번 들어가는지 세어 봐요.', t: 65.9, tl: '1:06'}
  ],
  2: [
    {id: 'a2', type: 'act', to: 'exp2', q: '비율 버튼 네 개를 모두 눌러 소리를 들어 보세요.', ok: '네 가지를 다 들어 봤어요.', t: 145, tl: '2:25'},
    {id: 'q4', type: 'match', q: '도 막대에 비율을 쓰면 어떤 음이 될까요? (원래 막대 : 새 막대)', opts: ['높은 도', '낮은 도', '솔', '낮은 파'],
      rows: [{k: '2:1', a: 0}, {k: '1:2', a: 1}, {k: '3:2', a: 2}, {k: '2:3', a: 3}],
      ok: '네 가지 비율을 모두 맞혔어요.', help: '위 실험에서 그 버튼을 다시 눌러 봐요.', t: 145, tl: '2:25'},
    {id: 'q5', type: 'pick', q: '막대 길이가 <b>절반</b>이 되면 진동수(1초 동안 떨리는 횟수)는?', opts: ['절반이 된다', '그대로다', '2배가 된다'], a: 2,
      ok: '맞아요. 길이와 진동수는 거꾸로 가요.', help: '긴 막대가 한 번 떨릴 때 짧은 막대는 몇 번 떨렸나요?', t: 124.4, tl: '2:04'},
    {id: 'q6', type: 'pick', q: '막대가 짧아질수록 소리는?', opts: ['높아진다', '낮아진다', '변하지 않는다'], a: 0,
      ok: '맞아요. 짧을수록 더 빨리 떨려서 더 높은 소리가 나요.', help: '도 막대와 길이 1/2 막대 소리를 다시 비교해 봐요.', t: 105, tl: '1:45'},
    {id: 'e1', type: 'ear', to: 'ear', q: '도 다음에 들리는 소리는 어떤 음일까요? 소리만 듣고 맞혀 보세요. (4문제)', ok: '귀로 네 음을 모두 구별했어요.', help: '도와 얼마나 떨어져 있는지 들어 봐요.', t: 204.9, tl: '3:25'}
  ],
  3: [
    {id: 'a3', type: 'act', to: 'exp3', q: '1:2와 2:3, 두 비율만으로 여덟 칸(도레미파솔라시도)을 모두 채워 보세요.', ok: '여덟 음을 모두 만들었어요!', sub: '막히면 퍼즐의 힌트 버튼을 눌러 봐요.', t: 222.2, tl: '3:42'},
    {id: 'q7', type: 'pick', q: '솔에서 3:2로 한 번 더 줄이면 \'높은 레\'가 되어 구역 밖으로 나가요. 이름은 그대로 두고 구역 안으로 데려오려면?',
      opts: ['1:2 — 길이를 2배로 늘린다', '2:1 — 길이를 절반으로 줄인다', '3:2 — 한 번 더 줄인다'], a: 0,
      ok: '맞아요. 두 배 긴 막대는 이름은 같고 한 옥타브 낮아요.', help: '한 옥타브 \'아래\'는 막대가 길어질까요, 짧아질까요?', t: 244.1, tl: '4:04'},
    {id: 'q8', type: 'pick', q: '마지막 한 음 \'파\'는 어떻게 만들 수 있나요?',
      opts: ['도에서 2:3으로 \'낮은 파\'를 만든 뒤, 2:1로 절반으로 줄인다', '솔에서 3:2를 한 번 더 쓴다', '도에서 2:1을 두 번 쓴다'], a: 0,
      ok: '맞아요. 낮은 파(3/2)를 절반으로 줄이면 파(3/4)예요.', help: '3:2만 계속 쌓으면 파는 나오지 않아요. 반대 방향 비율을 떠올려 봐요.', t: 278.8, tl: '4:39'},
    {id: 'q9', type: 'pick', q: '오늘의 발견: 도레미파솔라시도 여덟 음은 어떤 두 비율만으로 만들 수 있나요?', opts: ['1:2와 2:3', '1:3과 3:4', '1:1과 4:5'], a: 0,
      ok: '맞아요. 두 가지 비율, 여덟 개의 음!', help: '퍼즐에서 쓴 버튼의 숫자를 떠올려 봐요.', t: 305.2, tl: '5:05'}
  ]
};
const KIND = {act: '해 보기', pick: '고르기', match: '고르기', ear: '귀로 맞히기'};
const ALL = [];
[1, 2, 3].forEach(n => TASKS[n].forEach((t, i) => { t.step = n; t.no = i + 1; ALL.push(t); }));
const BY = {}; ALL.forEach(t => { BY[t.id] = t; });

/* ================= 기기 저장 ================= */
function blank() {
  return {v: 1, step: 'start', watched: {1: false, 2: false, 3: false}, done: {a1: false, a2: false, a3: false, e1: false},
          ans: {}, lab: [], ear: {first: 0}, puzzle: {bars: ['1/1'], steps: 0}};
}
function load() {
  const s = blank();
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!o || typeof o !== 'object' || o.v !== 1) return s;
    if (/^(step[123]|finish)$/.test(o.step)) s.step = o.step;
    [1, 2, 3].forEach(n => { s.watched[n] = !!(o.watched && o.watched[n]); });
    ['a1', 'a2', 'a3', 'e1'].forEach(k => { s.done[k] = !!(o.done && o.done[k]); });
    const a = o.ans && typeof o.ans === 'object' ? o.ans : {};
    ALL.forEach(t => {
      if (t.type === 'pick') { const v = a[t.id]; if (Number.isInteger(v) && v >= 0 && v < t.opts.length) s.ans[t.id] = v; }
      if (t.type === 'match' && a[t.id] && typeof a[t.id] === 'object') {
        s.ans[t.id] = {};
        t.rows.forEach(r => { const v = a[t.id][r.k]; if (Number.isInteger(v) && v >= 0 && v < t.opts.length) s.ans[t.id][r.k] = v; });
      }
    });
    if (Array.isArray(o.lab)) s.lab = [0, 1, 2, 3].filter(i => o.lab.indexOf(i) >= 0);
    if (o.ear && Number.isInteger(o.ear.first)) s.ear.first = Math.max(0, Math.min(4, o.ear.first));
    if (o.puzzle && Array.isArray(o.puzzle.bars)) {
      const seen = ['1/1'];
      o.puzzle.bars.forEach(k => {
        if (typeof k !== 'string' || !/^\d{1,6}\/\d{1,6}$/.test(k) || seen.indexOf(k) >= 0) return;
        const p = k.split('/').map(Number);
        if (!p[0] || !p[1] || K(p[0], p[1]) !== k || BLOCK.has(k)) return;
        const v = p[0] / p[1];
        if (v <= MAX + 1e-9 && v >= MIN - 1e-9) seen.push(k);
      });
      s.puzzle.bars = seen;
      s.puzzle.steps = Number.isInteger(o.puzzle.steps) && o.puzzle.steps >= 0 ? o.puzzle.steps : seen.length - 1;
    }
  } catch (e) {}
  return s;
}
let state = load();
let wiped = false;   // 학생이 바뀌어 기록을 지운 뒤에는(곧 새로 열림) 다시 쓰지 않아요
function save() { if (wiped) return; try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

/* ================= 소리: iOS 무음 스위치 대응 (재생 세션 + 무음 루프) ================= */
let ctx = null, silent = null;
let gen = 0, muted = false;   // gen: 예약해 둔 동작을 끊는 표, muted: 자리 비움 뒤 다시 누를 때까지 소리 안 냄
function session() { try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) {} }
function silentUrl() {
  const L = 4000, b = new ArrayBuffer(44 + L), v = new DataView(b), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + L, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, L, true);
  for (let i = 0; i < L; i++) v.setUint8(44 + i, 128);
  return URL.createObjectURL(new Blob([b], {type: 'audio/wav'}));
}
function audio() {
  session();
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C();
    if (!silent) { try { silent = new Audio(silentUrl()); silent.loop = true; silent.setAttribute('playsinline', ''); } catch (e) {} }
  }
  if (silent && silent.paused) silent.play().catch(() => {});
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && silent && ctx) silent.play().catch(() => {}); });
// 예약된 소리까지 모두 끊어요(소리 장치를 닫고, 다음에 누를 때 새로 만들어요). lock이면 다시 누를 때까지 소리를 내지 않아요.
function hush(lock) {
  gen++;
  if (lock) muted = true;
  if (ctx) { const old = ctx; ctx = null; try { const p = old.close(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
  if (silent) { try { silent.pause(); } catch (e) {} }
}
['pointerdown', 'keydown'].forEach(t => window.addEventListener(t, () => { muted = false; }, {capture: true, passive: true}));
function later(fn, ms) { const g = gen; return setTimeout(() => { if (g === gen) fn(); }, ms); }
function quietVideo() { try { if (gv && !gv.paused) gv.pause(); } catch (e) {} }   // 체험 소리를 내면 영상은 멈춰요

function pluck(k, delay) {
  if (muted) return;
  quietVideo();
  const c = audio(); if (!c) return;
  const f = BASE / val(k), t = c.currentTime + (delay || 0) + 0.01;
  const g = c.createGain(), lp = c.createBiquadFilter();
  lp.type = 'lowpass'; lp.frequency.value = Math.min(9000, f * 7);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.45, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
  [[1, 'triangle', 1], [2, 'sine', .3], [3, 'sine', .12]].forEach(([m, type, a]) => { const o = c.createOscillator(), og = c.createGain(); o.type = type; o.frequency.value = f * m; og.gain.value = a; o.connect(og); og.connect(lp); o.start(t); o.stop(t + 1.6); });
  lp.connect(g); g.connect(c.destination);
}
function clang(f, delay) {
  if (muted) return;
  quietVideo();
  const c = audio(); if (!c) return; const t = c.currentTime + (delay || 0) + .01;
  [[1, .5, 2.4], [2, .18, 1.2], [2.76, .12, .8], [5.4, .06, .4]].forEach(([m, a, dur]) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f * m; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(a, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + .05); });
  const nb = c.createBuffer(1, c.sampleRate * .04 | 0, c.sampleRate), dd = nb.getChannelData(0);
  for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * (1 - i / dd.length);
  const sr = c.createBufferSource(), hp = c.createBiquadFilter(), ng = c.createGain(); hp.type = 'highpass'; hp.frequency.value = 2500; ng.gain.value = .25; sr.buffer = nb; sr.connect(hp); hp.connect(ng); ng.connect(c.destination); sr.start(t);
}

/* ================= 과제 상태 ================= */
function isDone(t) {
  if (t.type === 'act' || t.type === 'ear') return !!state.done[t.id];
  if (t.type === 'match') { const a = state.ans[t.id] || {}; return t.rows.every(r => a[r.k] === r.a); }
  return state.ans[t.id] === t.a;
}
const count = n => [TASKS[n].filter(isDone).length, TASKS[n].length];
const stepOf = p => { const m = /^step([123])$/.exec(p || ''); return m ? +m[1] : 0; };
function touched(n) {
  if (TASKS[n].some(t => isDone(t) || state.ans[t.id] != null)) return true;
  return n === 1 ? heard.size > 0 : n === 2 ? state.lab.length > 0 : bars.length > 1;
}
function hasProgress() {
  return state.step !== 'start' || [1, 2, 3].some(n => state.watched[n] || touched(n));
}
const slotN = () => SLOTS.filter(k => bars.indexOf(k) >= 0).length;
function progText(t) {
  if (t.id === 'a1') return '두드린 칼 ' + heard.size + '/2';
  if (t.id === 'a2') return '해 본 버튼 ' + state.lab.length + '/4';
  if (t.id === 'a3') { const f = slotN(); return state.done.a3 && f < 8 ? '한 번 완성했어요 · 지금 채운 칸 ' + f + '/8' : '채운 칸 ' + f + '/8'; }
  if (t.id === 'e1') return state.done.e1 && ear.fin ? '처음 고른 답으로 맞힌 문제 ' + state.ear.first + '/4' : '맞힌 소리 ' + (ear.i + (ear.solved ? 1 : 0)) + '/4';
  return '';
}

/* ---------- 과제 카드: 처음 한 번만 만들고, 그 뒤에는 해당 카드만 고쳐요 ---------- */
function optHTML(o, j) { return '<button type="button" class="opt" data-i="' + j + '" aria-pressed="false"><span class="mk"></span><span class="ot">' + rt(o) + '</span></button>'; }
function taskHTML(t) {
  let body = '';
  if (t.type === 'pick') {
    const short = t.opts.every(o => o.length <= 8);
    body = '<div class="opts' + (short ? ' row' : '') + '" role="group" aria-label="보기">' + t.opts.map(optHTML).join('') + '</div>';
  } else if (t.type === 'match') {
    body = '<div class="match">' + t.rows.map(r =>
      '<div class="mrow" data-k="' + r.k + '" role="group" aria-label="' + r.k + ' 은 어떤 음일까요">' +
      '<div class="mratio">' + rt(r.k) + '<span class="mmk"></span></div>' +
      '<div class="mopts">' + t.opts.map(optHTML).join('') + '</div></div>').join('') + '</div>';
  } else {
    body = (t.sub ? '<p class="task-sub">' + t.sub + '</p>' : '') + '<p class="task-prog" data-r="prog"></p>';
  }
  const foot = (t.to ? '<button type="button" class="btn-ghost" data-to="' + t.to + '">체험으로 ↑</button>' : '') +
    '<button type="button" class="btn-ghost vid-ref" data-t="' + t.t + '">▶ 영상에서 확인 <span class="num">' + t.tl + '</span></button>';
  return '<article class="task" id="task-' + t.id + '" data-id="' + t.id + '" data-state="todo" tabindex="-1" aria-labelledby="tq-' + t.id + '">' +
    '<header class="task-head"><span class="task-no">과제 <span class="num">' + t.no + '</span></span><span class="task-kind">' + KIND[t.type] + '</span><span class="task-chip" data-r="chip">아직</span></header>' +
    '<h3 class="task-q" id="tq-' + t.id + '">' + rt(t.q) + '</h3>' + body +
    '<div class="task-fb" data-r="fb" aria-live="polite"></div>' +
    '<div class="task-foot">' + foot + '</div></article>';
}
function paintOpts(box, picked, correct, lock) {
  box.querySelectorAll('.opt').forEach(b => {
    const j = +b.dataset.i, on = j === picked, ok = on && picked === correct, no = on && picked !== correct;
    b.classList.toggle('ok', ok); b.classList.toggle('no', no);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.disabled = lock && !on;
    setText(b.querySelector('.mk'), ok ? '✓' : no ? '✕' : '');
    let chip = b.querySelector('.ans-chip');
    const want = TEACHER && showAns && j === correct;
    if (want && !chip) { chip = document.createElement('span'); chip.className = 'ans-chip'; chip.textContent = '정답'; b.appendChild(chip); }
    if (!want && chip) chip.remove();
  });
}
function updateTask(t) {
  const el = $('task-' + t.id); if (!el) return;
  const done = isDone(t);
  let st = done ? 'ok' : 'todo';
  if (t.type === 'pick') {
    const a = state.ans[t.id];
    if (a != null && !done) st = 'retry';
    paintOpts(el.querySelector('.opts'), a == null ? -1 : a, t.a, done);
  } else if (t.type === 'match') {
    const a = state.ans[t.id] || {};
    t.rows.forEach(r => {
      const row = el.querySelector('.mrow[data-k="' + r.k + '"]'), v = a[r.k];
      if (v != null && v !== r.a) st = 'retry';
      paintOpts(row, v == null ? -1 : v, r.a, v === r.a);
      setText(row.querySelector('.mmk'), v === r.a ? '✓' : '');
    });
  } else {
    setHTML(el.querySelector('[data-r="prog"]'), nw(progText(t)));
  }
  el.dataset.state = st;
  setText(el.querySelector('[data-r="chip"]'), done ? '했어요 ✓' : '아직');
  const fb = el.querySelector('[data-r="fb"]');
  setHTML(fb, st === 'ok' ? '<p class="fb-ok">' + t.ok + '</p>' : st === 'retry' ? '<div class="fb-retry"><b>다시 생각해 봐요</b><span>' + t.help + '</span></div>' : '');
  const v = el.querySelector('.vid-ref');
  v.classList.toggle('btn', st === 'retry'); v.classList.toggle('btn-ghost', st !== 'retry');
}
function onTaskClick(e) {
  const card = e.target.closest('.task'); if (!card) return;
  const t = BY[card.dataset.id];
  const ref = e.target.closest('.vid-ref');
  if (ref) { if (!inView($('player'))) scrollToEl($('guideWrap'), null, true); playFrom(+ref.dataset.t); return; }
  const to = e.target.closest('[data-to]');
  if (to) { scrollToEl($(to.dataset.to)); return; }
  const b = e.target.closest('.opt'); if (!b || b.disabled) return;
  const j = +b.dataset.i;
  if (t.type === 'pick') { if (isDone(t)) return; state.ans[t.id] = j; }
  else if (t.type === 'match') {
    const row = b.closest('.mrow'), k = row.dataset.k, r = t.rows.filter(x => x.k === k)[0];
    const a = state.ans[t.id] || (state.ans[t.id] = {});
    if (a[k] === r.a) return;
    a[k] = j;
  } else return;
  save(); updateTask(t); refresh();
}

/* ================= 가이드 영상 ================= */
const gv = $('gv'), player = $('player');
let stage = 0, pstate = 'idle', lastT = 0, pendingT = null, raf = 0, curCh = -2, curPlaying = null, wantPlay = false;
function setP(s) {
  pstate = s; player.dataset.state = s;
  $('gvPoster').hidden = s !== 'idle'; $('gvEnd').hidden = s !== 'ended'; $('gvErr').hidden = s !== 'error';
  markChapter();
}
function seek(t) {
  lastT = t;
  if (gv.readyState < 1) { pendingT = t; return; }
  pendingT = null;
  try { gv.currentTime = t; } catch (e) { pendingT = t; }
}
function playFrom(t) {
  if (!stage) return;
  hush(false);
  if (gv.error) { retryVideo(t); return; }
  setP('active');
  seek(t);
  try { const p = gv.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
}
function retryVideo(t) {
  pendingT = t == null ? STEPS[stage].seg[0] : t;
  wantPlay = t != null;
  setP('idle');
  try { gv.load(); } catch (e) {}
}
function setStage(n) {
  stage = n;
  const S = STEPS[n];
  try { gv.pause(); } catch (e) {}
  gv.poster = S.poster;
  $('gvPosterImg').src = S.poster;
  setText($('gvLen'), S.mmss);
  $('chapters').innerHTML = CH.map((c, i) => c[3] !== n ? '' :
    '<li><button type="button" class="ch" data-i="' + i + '"><span class="ch-t num">' + mmss(c[0]) + '</span><span class="ch-n">' + c[2] + '</span><span class="ch-s"></span></button></li>').join('');
  curCh = -2; curPlaying = null;
  if (gv.error) setP('error'); else { setP('idle'); seek(S.seg[0]); }
}
// 지금 나오는 차례 표시(바뀔 때만 고쳐요)
function markChapter() {
  if (!stage) return;
  let idx = -1;
  if (pstate === 'active') { const t = gv.currentTime; for (let i = 0; i < CH.length; i++) if (CH[i][3] === stage && t >= CH[i][0] - 0.01 && t < CH[i][1]) idx = i; }
  const playing = idx >= 0 && !gv.paused;
  if (idx === curCh && playing === curPlaying) return;
  curCh = idx; curPlaying = playing;
  $('chapters').querySelectorAll('.ch').forEach(b => {
    const on = +b.dataset.i === idx;
    if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    setText(b.querySelector('.ch-s'), on ? (playing ? '나오는 중' : '멈춤') : '');
  });
}
// 정상 재생으로 이 단계의 끝 초를 '안에서 밖으로' 지날 때만 멈춰요(학생이 직접 찾아간 것은 막지 않아요)
function checkEnd() {
  if (!stage || pstate !== 'active') return;
  const t = gv.currentTime, end = STEPS[stage].seg[1];
  if (!gv.seeking && !gv.paused && lastT < end && t >= end && t - lastT < 2) { lastT = t; finishSeg(); return; }
  lastT = t;
  markChapter();
}
function tick() { raf = 0; if (gv.paused || gv.ended) return; checkEnd(); if (!gv.paused) raf = requestAnimationFrame(tick); }
function finishSeg() {
  if (pstate !== 'active') return;
  try { gv.pause(); } catch (e) {}
  try { if (document.fullscreenElement) document.exitFullscreen(); else if (gv.webkitDisplayingFullscreen && gv.webkitExitFullscreen) gv.webkitExitFullscreen(); } catch (e) {}
  const hadFocus = document.activeElement === gv || document.activeElement === document.body;
  setP('ended');
  if (!state.watched[stage]) { state.watched[stage] = true; save(); }
  refresh();
  if (hadFocus) { try { $('gvToExp').focus({preventScroll: true}); } catch (e) {} }
}
gv.addEventListener('loadedmetadata', () => { if (pendingT != null) { const t = pendingT; pendingT = null; try { gv.currentTime = t; } catch (e) {} lastT = t; } if (wantPlay) { wantPlay = false; if (stage) { setP('active'); try { const p = gv.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} } } });
gv.addEventListener('play', () => { hush(false); if (pstate !== 'active') setP('active'); lastT = gv.currentTime; markChapter(); if (!raf) raf = requestAnimationFrame(tick); });
gv.addEventListener('pause', markChapter);
gv.addEventListener('timeupdate', checkEnd);
gv.addEventListener('seeking', () => { lastT = gv.currentTime; });
gv.addEventListener('seeked', () => { lastT = gv.currentTime; markChapter(); });
gv.addEventListener('ended', () => { if (stage === 3) finishSeg(); else if (stage) { setP('idle'); seek(STEPS[stage].seg[0]); } });
gv.addEventListener('error', () => { if (gv.error && stage) setP('error'); });
$('gvPoster').addEventListener('click', () => playFrom(STEPS[stage].seg[0]));
$('gvReplay').addEventListener('click', () => playFrom(STEPS[stage].seg[0]));
$('gvToExp').addEventListener('click', () => scrollToEl($('exp' + stage)));
$('gvRetry').addEventListener('click', () => retryVideo());
$('chapters').addEventListener('click', e => { const b = e.target.closest('.ch'); if (b) playFrom(CH[+b.dataset.i][0]); });

/* ================= 1단계: 대장간 ================= */
const FX = {L: {h: 'h1', px: 420, sp: 'sp1', nm: 'n1', f: BASE, say: '낮은 도, 길이 2'}, S: {h: 'h2', px: 640, sp: 'sp2', nm: 'n2', f: BASE * 2, say: '높은 도, 길이 1'}};
const heard = new Set();
function forgeFinal() {
  $('bt').setAttribute('y', '70'); $('bt').textContent = '세상 모든 것은 숫자로 되어 있다!'; $('bt2').textContent = '1:2와 2:3은 가장 중요한 비율이다!';
  $('arms').style.display = ''; $('sayT').innerHTML = '세상 모든 것은 숫자로 되어 있다!<br>1:2와 2:3은 가장 중요한 비율이다!';
}
function forgeReset() {
  heard.clear(); ['n1', 'n2'].forEach(i => $(i).classList.remove('on'));
  $('bt').setAttribute('y', '82'); $('bt').textContent = '어? 망치 소리가 잘 어울리네?'; $('bt2').textContent = '';
  $('arms').style.display = 'none'; $('sayT').textContent = '어? 망치 소리가 잘 어울리네?';
}
function strike(w) {
  const x = FX[w]; clang(x.f, .12);
  const g = $(x.h), t0 = performance.now();
  if (!reduce()) {
    const anim = t => { const p = Math.min(1, (t - t0) / 450); const a = p < .27 ? 35 * (1 - (p / .27) ** 2) : 35 * (p - .27) / .73; g.setAttribute('transform', 'rotate(' + a + ' ' + x.px + ' 250)'); if (p < 1) requestAnimationFrame(anim); };
    requestAnimationFrame(anim);
  }
  setTimeout(() => { const s = $(x.sp); s.classList.remove('go'); s.getBoundingClientRect(); s.classList.add('go'); $(x.nm).classList.add('on'); }, 120);
  $('forgeLive').textContent = x.say;
  heard.add(w);
  if (heard.size === 2) { forgeFinal(); if (!state.done.a1) { state.done.a1 = true; save(); } }
  updateTask(BY.a1); refresh();
}
['L', 'S'].forEach(w => {
  const g = $('g' + w);
  g.addEventListener('click', () => strike(w));
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); strike(w); } });
  $('hit' + w).addEventListener('click', () => strike(w));
});
$('alt').addEventListener('click', () => { audio(); ['L', 'S', 'L', 'S'].forEach((w, i) => later(() => strike(w), i * 750)); });

/* ================= 2단계: 비율 실험 ================= */
let cur2 = null;
const PH2 = {b2t: '<span class="ph">더 긴 막대 자리 · 낮은 소리</span>', b2b: '<span class="ph">더 짧은 막대 자리 · 높은 소리</span>'};
function hear2(both) { if (!cur2) return; pluck('1/1'); pluck(cur2.k, both ? 0 : .7); }
function triedText() { return state.lab.length < 4 ? '해 본 버튼 ' + state.lab.length + '/4' : '네 가지를 다 들어 봤어요! 이제 이 버튼들로 도레미파솔라시도를 만들어 볼까요?'; }
function labPaint() {
  document.querySelectorAll('#r2 button').forEach(b => b.classList.toggle('done', state.lab.indexOf(+b.dataset.i) >= 0));
  setHTML($('tried'), nw(triedText()));
}
function labReset() { cur2 = null; $('b2t').innerHTML = PH2.b2t; $('b2b').innerHTML = PH2.b2b; $('exp').hidden = true; labPaint(); }
$('r2').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i, x = EXP[i]; cur2 = x;
  if (state.lab.indexOf(i) < 0) { state.lab.push(i); state.lab.sort(); }
  const row = x.n / x.d > 1 ? 'b2t' : 'b2b', oth = row === 'b2t' ? 'b2b' : 'b2t'; $(oth).innerHTML = PH2[oth];
  $(row).innerHTML = '<span class="fill" style="width:' + (x.n / x.d / 2.2 * 100) + '%;--c:' + COL[x.c] + '"><b>' + x.nm + '</b></span><span class="fr">길이 ' + (x.d === 1 ? x.n : x.n + '/' + x.d) + '</span>';
  $('ex1').textContent = '도 → ' + x.nm; $('ex2').textContent = '막대 길이 ' + x.L + ' · 진동수 ' + x.F; $('ex3').textContent = x.t; $('exp').hidden = false;
  if (state.lab.length === 4) state.done.a2 = true;
  save(); labPaint(); updateTask(BY.a2); refresh();
  hear2();
});
$('again').addEventListener('click', () => hear2());
$('both').addEventListener('click', () => hear2(true));

/* ---------- 귀로 맞히기: 네 음이 무작위 순서로 한 번씩 ---------- */
const ear = {order: [], i: 0, heard: false, clean: true, first: 0, solved: false, fin: false, wrong: -1, rest: false, last: 0};   // rest: 지난번에 끝낸 기록으로 연 모습
function shuffle4() { const a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.random() * (i + 1) | 0; const x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function earNew() { ear.order = shuffle4(); ear.i = 0; ear.first = 0; ear.fin = false; ear.rest = false; earQ(); }
function earQ() { ear.heard = false; ear.clean = true; ear.solved = false; ear.wrong = -1; }
function earPaint() {
  const q = ear.order[ear.i];
  setHTML($('earNo'), nw(ear.fin ? '문제 4/4' : '문제 ' + (ear.i + 1) + '/4'));
  $('earPlay').hidden = ear.fin;
  setText($('earPlay'), ear.heard ? '▶ 다시 듣기' : '▶ 소리 듣기');
  $('earTip').hidden = ear.fin || ear.heard;
  $('earOpts').querySelectorAll('.opt').forEach(b => {
    const j = +b.dataset.i, ok = ear.solved && !ear.rest && j === q, no = !ear.solved && j === ear.wrong;
    b.classList.toggle('ok', ok); b.classList.toggle('no', no);
    b.setAttribute('aria-pressed', ok || no ? 'true' : 'false');
    b.disabled = ear.fin ? !ok : !ear.heard || (ear.solved && !ok);
    setText(b.querySelector('.mk'), ok ? '✓' : no ? '✕' : '');
  });
  let fb = '';
  if (ear.solved && !ear.rest) { const x = EXP[q]; fb = '<div class="ear-right"><span class="nm">' + x.nm + '</span><span>막대 길이 <span class="num">' + (x.d === 1 ? x.n : x.n + '/' + x.d) + '</span></span>' + (ear.fin ? '' : '<button type="button" class="btn" id="earNext">다음 소리</button>') + '</div>'; }
  else if (ear.wrong >= 0) fb = '<p class="ear-wrong">다시 들어 봐요<span>' + BY.e1.help + '</span></p>';
  setHTML($('earFb'), fb);
  $('earEnd').hidden = !ear.fin;
  if (ear.fin) setHTML($('earScore'), nw('처음 고른 답으로 맞힌 문제 ' + state.ear.first + '/4'));
  const ans = $('earAns'), showA = TEACHER && showAns && !ear.fin && !ear.solved;
  ans.hidden = !showA; if (showA) setText(ans, '정답: ' + EXP[q].nm);
}
$('earPlay').addEventListener('click', () => {
  if (ear.fin) return;
  const now = Date.now(); if (now - ear.last < 1200) return; ear.last = now;   // 연달아 눌러도 소리가 겹쳐 쌓이지 않게
  pluck('1/1'); pluck(EXP[ear.order[ear.i]].k, .7);
  if (!ear.heard) { const at = ear.i, ord = ear.order; setTimeout(() => { if (ear.order === ord && ear.i === at && !ear.heard) { ear.heard = true; earPaint(); } }, 900); }
});
$('earOpts').addEventListener('click', e => {
  const b = e.target.closest('.opt'); if (!b || b.disabled || ear.fin || ear.solved || !ear.heard) return;
  const j = +b.dataset.i;
  if (j === ear.order[ear.i]) {
    ear.solved = true; if (ear.clean) ear.first++;
    if (ear.i === 3) { ear.fin = true; state.ear.first = ear.first; state.done.e1 = true; save(); }
  } else { ear.wrong = j; ear.clean = false; ear.heard = false; }   // 틀리면 다시 들은 뒤에 골라요
  earPaint(); updateTask(BY.e1); refresh();
  if (!ear.solved) { try { $('earPlay').focus({preventScroll: true}); } catch (err) {} }   // 틀린 보기는 잠기므로 초점을 '다시 듣기'로
});
$('earFb').addEventListener('click', e => {
  if (!e.target.closest('#earNext') || ear.fin) return;
  ear.i++; earQ(); earPaint(); updateTask(BY.e1);
  try { $('earPlay').focus({preventScroll: true}); } catch (err) {}
});
$('earAgain').addEventListener('click', () => { earNew(); earPaint(); updateTask(BY.e1); try { $('earPlay').focus({preventScroll: true}); } catch (err) {} });

/* ================= 3단계: 음계 퍼즐 ================= */
let bars = state.puzzle.bars.slice(), sel = '1/1', steps = state.puzzle.steps, hintI = 0, resetArm = false, doneShown = false, lastNew = null;
function msg(t, cls) { const m = $('msg'); m.textContent = t; m.className = cls || ''; }
function render() {
  const band = $('band'); band.style.left = (0.5 / SCALE * 100) + '%'; band.style.width = (0.5 / SCALE * 100) + '%';
  const box = $('bars'), hadFocus = box.contains(document.activeElement);
  const sorted = bars.slice().sort((a, b) => val(b) - val(a));
  box.innerHTML = sorted.map(k => {
    const i = info(k);
    return '<button type="button" class="bar' + (k === sel ? ' on' : '') + (k === lastNew ? ' new' : '') + '" data-k="' + k + '" aria-pressed="' + (k === sel) + '" aria-label="' + i.name + ' 막대, 길이 ' + frText(k) + (i.out ? ', 구역 밖' : '') + '">' +
      '<span class="fill' + (i.out ? ' out' : '') + '" style="width:' + (val(k) / SCALE * 100) + '%;--c:' + i.color + '"><b>' + i.name + '</b></span><span class="fr">' + frText(k) + '</span></button>';
  }).join('');
  $('slots').innerHTML = SLOTS.map((k, i) => { const ok = bars.indexOf(k) >= 0; return '<li class="slot' + (ok ? ' ok' : '') + '"' + (ok ? ' style="--c:' + COL[i] + '"' : '') + ' aria-label="' + SLOTNAME[i] + (i === 7 ? '(높은 도)' : '') + (ok ? ', 채움' : ', 빈칸') + '">' + SLOTNAME[i] + '</li>'; }).join('');
  setHTML($('slotCount'), nw('채운 칸 ' + slotN() + '/8'));
  const si = info(sel); $('selName').textContent = si.name; $('selFr').textContent = '길이 ' + frText(sel);
  $('steps').textContent = '만든 횟수 ' + steps;
  const [sn, sd] = sel.split('/').map(Number);
  let lost = false;
  document.querySelectorAll('#ratios button').forEach(b => {
    const v = sn * b.dataset.n / (sd * b.dataset.d);
    const off = v > MAX + 1e-9 || v < MIN - 1e-9 || BLOCK.has(K(sn * b.dataset.n, sd * b.dataset.d));
    if (off && b === document.activeElement) lost = true;
    b.disabled = off;
  });
  if (hadFocus || lost) { const on = box.querySelector('.bar.on'); if (on) { try { on.focus({preventScroll: true}); } catch (e) {} } }   // 다시 그려도 초점을 잃지 않게
  lastNew = null;
  state.puzzle.bars = bars.slice(); state.puzzle.steps = steps; save();
  updateTask(BY.a3);
}
// 고른 막대가 붙어 있는 조작 칸이나 위 띠에 가려지면 보이는 곳까지만 살짝 옮겨요
function revealSel() {
  const on = $('bars').querySelector('.bar.on'), c = document.querySelector('#exp3 .ctrl'); if (!on || !c) return;
  const r = on.getBoundingClientRect(), top = bandH() + 8, dockTop = document.querySelector('.dock').getBoundingClientRect().top;
  const bot = (getComputedStyle(c).position === 'sticky' ? dockTop - c.getBoundingClientRect().height : dockTop) - 8;   // 조작 칸이 붙는 자리의 위쪽
  const dy = r.bottom > bot ? r.bottom - bot : r.top < top ? r.top - top : 0;
  if (!dy) return;
  try { window.scrollBy({top: dy, left: 0, behavior: reduce() ? 'auto' : 'smooth'}); } catch (e) { window.scrollBy(0, dy); }
}
function apply(mn, md) {
  const [n, d] = sel.split('/').map(Number), k = K(n * mn, d * md), v = val(k);
  if (v > MAX + 1e-9) { msg('막대가 너무 길어져요. 다른 막대로 해 보세요.', 'warn'); return; }
  if (v < MIN - 1e-9) { msg('막대가 너무 짧아져요. 다른 막대로 해 보세요.', 'warn'); return; }
  if (BLOCK.has(k)) { msg('이 방향으로는 갈 수 없어요.', 'warn'); return; }
  if (bars.indexOf(k) >= 0) { sel = k; render(); pluck(k); msg('이미 있는 막대예요.'); revealSel(); return; }
  bars.push(k); sel = k; steps++; lastNew = k; render(); pluck(k);
  const i = info(k);
  if (!inZone(k)) msg(i.name + ' 막대예요. 구역 밖이라 칸에는 들어가지 않아요. 1:2나 2:1로 구역 안에 넣어 보세요.', 'warn');
  else if (i.slot != null) msg(i.name + ' 막대를 만들었어요!', 'good');
  else msg(i.name + '이(가) 나왔어요. 도레미파솔라시도에는 없는 음이에요.', 'warn');
  checkDone();
  refresh();
  revealSel();
}
function checkDone() {
  if (!SLOTS.every(k => bars.indexOf(k) >= 0)) return;
  if (!state.done.a3) { state.done.a3 = true; save(); updateTask(BY.a3); }
  if (doneShown) return;
  doneShown = true;
  setHTML($('doneSteps'), nw('만든 횟수: ' + steps + '번 (가장 짧은 길은 9번이에요)'));
  setTimeout(() => { if (page !== 'step3') return; if (document.querySelector('.cr-veil')) { openDoneAfterVeil(); return; } openDone(); playScale(); }, 500);
}
function playScale() {
  const have = SLOTS.filter(k => bars.indexOf(k) >= 0);
  if (!have.length) { msg('아직 만든 음이 없어요.'); return; }
  have.forEach((k, i) => pluck(k, i * 0.42));
}
function start() { bars = ['1/1']; sel = '1/1'; steps = 0; hintI = 0; doneShown = false; msg('도 막대를 눌러 소리를 들어 보세요.'); render(); }
function openDone() { const d = $('done'); if (d.open) return; try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } }
function openDoneAfterVeil() {
  if (!document.querySelector('.cr-veil')) { if (page === 'step3') openDone(); return; }
  const mo = new MutationObserver(() => { if (!document.querySelector('.cr-veil')) { mo.disconnect(); if (page === 'step3') openDone(); } });
  mo.observe(document.body, {childList: true});
}
function closeDone() { const d = $('done'); if (!d.open && !d.hasAttribute('open')) return; try { d.close(); } catch (e) { d.removeAttribute('open'); } }

$('bars').addEventListener('click', e => { const b = e.target.closest('.bar'); if (!b) return; sel = b.dataset.k; render(); pluck(sel); msg(''); });
$('ratios').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; apply(+b.dataset.n, +b.dataset.d); });
$('play').addEventListener('click', playScale);
$('hint').addEventListener('click', () => { msg('힌트 ' + (hintI + 1) + ': ' + HINTS[hintI]); hintI = (hintI + 1) % HINTS.length; });
$('del').addEventListener('click', () => { if (sel === '1/1') { msg('처음 도 막대는 지울 수 없어요.', 'warn'); return; } bars = bars.filter(k => k !== sel); sel = '1/1'; render(); msg('막대를 지웠어요.'); refresh(); revealSel(); });
$('reset').addEventListener('click', () => {
  if (!resetArm) { resetArm = true; $('reset').textContent = '한 번 더 누르면 처음부터'; setTimeout(() => { resetArm = false; $('reset').textContent = '처음부터'; }, 2500); return; }
  resetArm = false; $('reset').textContent = '처음부터'; start(); refresh();
});
$('donePlay').addEventListener('click', playScale);
$('doneKeep').addEventListener('click', closeDone);
$('doneEnd').addEventListener('click', () => { closeDone(); go('finish'); });

/* ================= 화면 이동 · 지금 할 일 ================= */
let page = null, pendingOpt = null, showAns = false, nowFn = null, noticeFn = null;
const bandBtn = {};
document.querySelectorAll('.stepband .sb').forEach(b => { bandBtn[b.dataset.go] = b; });

function bandH() { const b = document.querySelector('.stepband'); return b ? b.getBoundingClientRect().height : 0; }
function inView(el) {
  if (!el) return false;
  const r = el.getBoundingClientRect(), dock = document.querySelector('.dock').getBoundingClientRect();
  return r.top >= bandH() - 2 && r.bottom <= dock.top + 2;
}
function scrollToEl(el, focusEl, noFocus) {
  if (!el) return;
  try { el.scrollIntoView({behavior: reduce() ? 'auto' : 'smooth', block: 'start'}); } catch (e) { el.scrollIntoView(); }
  if (noFocus) return;
  try { (focusEl || el).focus({preventScroll: true}); } catch (e) {}
}
function toVideo() {
  const w = $('guideWrap');
  if (!inView(player)) scrollToEl(w, null, true);
  try { (pstate === 'idle' ? $('gvPoster') : pstate === 'ended' ? $('gvReplay') : pstate === 'error' ? $('gvRetry') : w).focus({preventScroll: true}); } catch (e) {}
}
function toTask(id) {
  const card = $('task-' + id); if (!card) return;
  const first = card.querySelector('.opt:not(:disabled)') || card.querySelector('[data-to]');
  scrollToEl(card, first || card);
}
function parseHash() { const m = /^#(start|step[123]|finish)$/.exec(location.hash); return m ? m[1] : 'start'; }
function go(p, opt) {
  pendingOpt = opt || null;
  if (p === page) { applyOpt(); return; }
  if (location.hash === '#' + p) show(p, true); else location.hash = '#' + p;
}
function applyOpt() { const o = pendingOpt; pendingOpt = null; if (o && o.task) setTimeout(() => toTask(o.task), 30); }
function resumeTarget() { return state.step !== 'start' ? state.step : 'step1'; }

function show(p, nav) {
  hideNotice(); hush(false); quietVideo(); closeDone();
  page = p;
  const n = stepOf(p);
  $('p-start').hidden = p !== 'start'; $('p-step').hidden = !n; $('p-finish').hidden = p !== 'finish';
  if (n) {
    const S = STEPS[n];
    setHTML($('stepEyebrow'), nw(n + '단계 · 영상 ' + S.len + ' · 과제 ' + TASKS[n].length + '개'));
    setText($('stepNo'), S.no); setText($('h-step'), S.title); setText($('stepLead'), S.lead);
    [1, 2, 3].forEach(i => { $('exp' + i).hidden = i !== n; $('tasks' + i).hidden = i !== n; });
    setStage(n);
    if (state.step !== p) { state.step = p; save(); }
  } else {
    stage = 0;
    if (p === 'finish') { renderFinish(); if (state.step !== p) { state.step = p; save(); } }
  }
  refresh();
  if (nav) {
    try { window.scrollTo({top: 0, left: 0, behavior: 'auto'}); } catch (e) { window.scrollTo(0, 0); }
    const h = $(n ? 'h-step' : p === 'finish' ? 'h-finish' : 'h-start');
    try { h.focus({preventScroll: true}); } catch (e) {}
  }
  applyOpt();
}

function nowInfo() {
  if (page === 'start') { const r = hasProgress(); return {t: (r ? '이어서 하기' : '시작하기') + ' →', fn: () => go(resumeTarget())}; }
  if (page === 'finish') {
    const left = ALL.filter(t => !isDone(t));
    if (left.length) return {t: '남은 과제 ' + left.length + '개 →', fn: () => go('step' + left[0].step, {task: left[0].id})};
    return {t: '처음 화면으로', fn: () => go('start')};
  }
  const n = stepOf(page), left = TASKS[n].filter(t => !isDone(t));
  if (!state.watched[n] && !touched(n)) return {t: '영상 보기', fn: toVideo};
  const act = left.filter(t => t.type === 'act' || t.type === 'ear')[0];
  if (act) return {t: '체험하기 ↓', fn: () => scrollToEl($(act.to))};
  if (left.length) return {t: '과제 ' + left.length + '개 남음 ↓', fn: () => toTask(left[0].id)};
  return {t: n < 3 ? '다음 단계 →' : '마무리 →', fn: () => go(PAGES[PAGES.indexOf(page) + 1])};
}
// 띠·이름표·아래 바의 글자만 고쳐요(영상과 과제 카드는 건드리지 않아요)
function refresh() {
  if (!page) return;
  [1, 2, 3].forEach(n => {
    const c = count(n), b = bandBtn['step' + n], all = c[0] === c[1];
    setText(b.querySelector('.sb-count'), c[0] + '/' + c[1]);
    b.classList.toggle('all', all);
    b.setAttribute('aria-label', n + '단계 ' + STEPS[n].name + ', 과제 ' + c[0] + '/' + c[1] + (all ? ', 다 했어요' : ''));
  });
  PAGES.forEach(p => {
    const b = bandBtn[p];
    if (p === page) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    b.parentNode.classList.toggle('cur', p === page);
  });
  const n = stepOf(page);
  if (n) {
    const S = STEPS[n], c = count(n);
    setHTML($('plStat1'), nw(S.len) + (state.watched[n] ? ' · 다 봤어요 ✓' : ''));
    setHTML($('plStat2'), nw(progText(BY[S.stat])));
    setHTML($('plStat3'), nw('과제 ' + c[0] + '/' + c[1]));
  }
  if (page === 'start') {
    const r = hasProgress(), tgt = resumeTarget(), tn = stepOf(tgt);
    setText($('startBtn'), r ? '이어서 하기' : '시작하기');
    const hint = $('resumeHint'); hint.hidden = !r;
    if (r) setHTML(hint, nw('지난번에 하던 곳: ' + (tn ? tn + '단계 ' + STEPS[tn].title : '마무리')));
  }
  const i = PAGES.indexOf(page);
  $('prevBtn').disabled = i <= 0; $('nextBtn').disabled = i >= PAGES.length - 1;
  if (!$('notice').hidden) { const left = n ? TASKS[n].filter(t => !isDone(t)).length : 0; if (left) setHTML($('noticeText'), nw('과제가 ' + left + '개 남았어요')); else hideNotice(); }
  const now = nowInfo(); nowFn = now.fn;
  setText($('nowT'), now.t);
  $('nowBtn').setAttribute('aria-label', '지금 할 일: ' + now.t);
}

function showNotice(n, fn) {
  noticeFn = fn;
  setHTML($('noticeText'), nw('과제가 ' + n + '개 남았어요'));
  $('notice').hidden = false;
  try { $('noticeBack').focus({preventScroll: true}); } catch (e) {}
}
function hideNotice() { $('notice').hidden = true; noticeFn = null; }
$('noticeBack').addEventListener('click', () => {
  const n = stepOf(page); hideNotice();
  if (n) { const left = TASKS[n].filter(t => !isDone(t)); if (left.length) toTask(left[0].id); }
});
$('noticeGo').addEventListener('click', () => { const fn = noticeFn; hideNotice(); if (fn) fn(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('notice').hidden) { hideNotice(); try { $('nextBtn').focus({preventScroll: true}); } catch (err) {} } });

$('prevBtn').addEventListener('click', () => { const i = PAGES.indexOf(page); if (i > 0) go(PAGES[i - 1]); });
$('nextBtn').addEventListener('click', () => {
  const i = PAGES.indexOf(page); if (i < 0 || i >= PAGES.length - 1) return;
  const n = stepOf(page), nextGo = () => go(PAGES[i + 1]);
  if (n && !TEACHER) { const left = TASKS[n].filter(t => !isDone(t)).length; if (left) { showNotice(left, nextGo); return; } }
  nextGo();
});
$('nowBtn').addEventListener('click', () => { hideNotice(); if (nowFn) nowFn(); });
$('startBtn').addEventListener('click', () => go(resumeTarget()));
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
window.addEventListener('hashchange', () => { if (location.hash.length > 1 && !/^#(start|step[123]|finish)$/.test(location.hash)) return; const p = parseHash(); if (p !== page) show(p, true); else applyOpt(); });
[1, 2, 3].forEach(n => $('tasks' + n).addEventListener('click', onTaskClick));

/* ---------- 마무리 ---------- */
const plain = s => String(s).replace(/<[^>]+>/g, '');
function renderFinish() {
  let d = 0;
  $('status').innerHTML = [1, 2, 3].map(n => {
    const c = count(n); d += c[0];
    return '<section class="st-col"><h3>' + nw(n + ' ' + STEPS[n].name + ' · ' + c[0] + '/' + c[1]) + '</h3><ul>' + TASKS[n].map(t => {
      const ok = isDone(t);
      return '<li><button type="button" class="st-row' + (ok ? ' ok' : '') + '" data-task="' + t.id + '"><span class="st-state">' + (ok ? '했어요 ✓' : '아직') + '</span><span class="st-q">' + plain(t.q) + '</span></button></li>';
    }).join('') + '</ul></section>';
  }).join('');
  setHTML($('plStatAll'), nw(d + '/' + ALL.length));
}
$('status').addEventListener('click', e => { const b = e.target.closest('[data-task]'); if (!b) return; const t = BY[b.dataset.task]; go('step' + t.step, {task: t.id}); });
$('finPlay').addEventListener('click', () => { SLOTS.forEach((k, i) => pluck(k, i * 0.42)); });
let finArm = false, finTimer = 0;
function finDisarm() { finArm = false; clearTimeout(finTimer); const b = $('finReset'); b.textContent = '처음부터 다시'; b.classList.remove('warn'); }
$('finReset').addEventListener('click', () => {
  const b = $('finReset');
  if (!finArm) { finArm = true; b.textContent = '한 번 더 누르면 지워요'; b.classList.add('warn'); finTimer = setTimeout(finDisarm, 2500); return; }
  finDisarm(); resetAll(); go('start');
});
function resetAll() {
  hush(false);
  try { localStorage.removeItem(KEY); } catch (e) {}
  state = blank();
  forgeReset(); labReset(); earNew(); earPaint(); start();
  ALL.forEach(updateTask);
  refresh();
}

/* ---------- 교사 모드: 정답 보기 ---------- */
if (TEACHER) {
  const tg = $('ansToggle'); tg.hidden = false;
  tg.addEventListener('click', () => {
    showAns = !showAns;
    tg.setAttribute('aria-pressed', showAns ? 'true' : 'false');
    setText($('ansOn'), showAns ? ' 켜짐' : '');
    ALL.forEach(updateTask); earPaint();
  });
}

/* ---------- 학습지 허브(classroom.js) 연결 ---------- */
document.addEventListener('classroom:away', () => {          // 자리를 비우면: 영상과 소리(예약된 것까지)를 멈춰요. 돌아와서 화면을 누르면 다시 소리가 나요
  hush(true); quietVideo();
  try { if (document.fullscreenElement) document.exitFullscreen(); else if (gv.webkitDisplayingFullscreen && gv.webkitExitFullscreen) gv.webkitExitFullscreen(); } catch (e) {}
  const d = $('done');
  if (d.open) {                                               // 완성 창이 경고 창을 가리지 않게 닫았다가, 경고를 닫으면 다시 열어요
    closeDone();
    setTimeout(openDoneAfterVeil, 0);
  }
});
document.addEventListener('classroom:switch', () => {        // 학생이 바뀌면: 이 기기에 남은 앞 학생의 기록을 지워요(화면은 classroom.js가 새로 열어요)
  wiped = true;
  try { localStorage.removeItem(KEY); } catch (e) {}
});

/* ================= 시작 ================= */
[1, 2, 3].forEach(n => { $('tasks' + n).innerHTML = TASKS[n].map(taskHTML).join(''); });
if (state.done.a1) { heard.add('L'); heard.add('S'); ['n1', 'n2'].forEach(i => $(i).classList.add('on')); forgeFinal(); }
labPaint();
earNew();
if (state.done.e1) { ear.fin = true; ear.i = 3; ear.solved = true; ear.heard = true; ear.rest = true; }   // 끝낸 기록이 있으면 끝난 모습으로(다시 하기로 새로 시작)
earPaint();
doneShown = SLOTS.every(k => bars.indexOf(k) >= 0);
msg(bars.length > 1 ? '지난번에 만든 막대가 그대로 있어요.' : '도 막대를 눌러 소리를 들어 보세요.');
render();
ALL.forEach(updateTask);
show(parseHash(), false);
})();
