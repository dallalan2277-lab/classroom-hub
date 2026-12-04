// 2차: 코드 바꾸기 · 박자(스트럼) 연습
// 소리는 AudioContext 시계로 미리 예약하고(박이 흔들리지 않게), 화면은 그 시각이 되면 바꾼다.
import { CHORDS, audio, strumAt, clickAt, brushAt, silencePractice, warmChords, strumSlot, strumStop } from './app.js';

const byId = Object.fromEntries(CHORDS.map((c) => [c.id, c]));
export const PROGRESSIONS = [
  { id: 'basic', name: '기본 네 코드', chords: ['C', 'Am', 'F', 'G7'] },
  { id: 'three', name: '세 코드', chords: ['C', 'F', 'G7', 'C'] },
  { id: 'pop', name: '팝 진행', chords: ['C', 'G', 'Am', 'F'] },
  { id: 'canon', name: '캐논 진행', chords: ['C', 'G', 'Am', 'Em', 'F', 'C', 'F', 'G'] },
  { id: 'gmaj', name: '사장조', chords: ['G', 'Em', 'C', 'D'] },
  { id: 'minor', name: '가단조', chords: ['Am', 'Dm', 'E7', 'Am'] },
  { id: 'custom', name: '직접 만들기', chords: [] },
];
// 한 마디 = 8칸(8분음표). D 내려치기, U 올려치기, '' 쉼
export const PATTERNS = [
  { id: 'four', name: '내려치기만', say: '쿵 쿵 쿵 쿵', slots: ['D', '', 'D', '', 'D', '', 'D', ''] },
  { id: 'du', name: '쿵 쿵짝', say: '쿵 쿵짝 쿵 쿵짝', slots: ['D', '', 'D', 'U', 'D', '', 'D', 'U'] },
  { id: 'eight', name: '계속 내리고 올리기', say: '쿵짝 쿵짝 쿵짝 쿵짝', slots: ['D', 'U', 'D', 'U', 'D', 'U', 'D', 'U'] },
  { id: 'calypso', name: '칼립소', say: '쿵 쿵짝 짝 쿵짝', slots: ['D', '', 'D', 'U', '', 'U', 'D', 'U'] },
];
const COUNT = ['1', '', '2', '', '3', '', '4', ''];
const SAY = ['하나', '둘', '셋', '넷'];
const KEY = 'ukulele-practice-v1';
const MAX_CUSTOM = 8;

export function initPractice({ render, onStart }) {
  const $ = (id) => document.getElementById(id);
  const title = document.querySelector('.chord-title');
  const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
  const st = {
    prog: PROGRESSIONS.some((p) => p.id === saved.prog) ? saved.prog : 'basic',
    pat: PATTERNS.some((p) => p.id === saved.pat) ? saved.pat : 'du',
    bpm: clampBpm(saved.bpm ?? 70),
    bars: saved.bars === 2 ? 2 : 1,
    chordSound: saved.chordSound ?? true,
    click: saved.click ?? true,
    swing: saved.swing ?? false, // 통통 튀게(앞 칸 길게, 뒤 칸 짧게)
    air: saved.air ?? false,     // 헛치기 칸에 '스윽' 소리
    custom: Array.isArray(saved.custom) ? saved.custom.filter((id) => byId[id]).slice(0, MAX_CUSTOM) : ['C', 'Am', 'F', 'G7'],
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* 저장 못 해도 연습은 됨 */ } };
  function clampBpm(v) { return Math.max(40, Math.min(140, Math.round(Number(v) || 70))); }
  const progChords = () => (st.prog === 'custom' ? st.custom : PROGRESSIONS.find((p) => p.id === st.prog).chords).map((id) => byId[id]);
  const pattern = () => PATTERNS.find((p) => p.id === st.pat);

  // ── 고르기 버튼 ──
  const progBox = $('progs');
  PROGRESSIONS.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.id = p.id;
    b.innerHTML = p.id === 'custom' ? `<b>${p.name}</b>` : `<b>${p.name}</b><small>${p.chords.join(' – ')}</small>`;
    b.addEventListener('click', () => { st.prog = p.id; save(); stop(); paint(); });
    progBox.appendChild(b);
  });
  const patBox = $('pats');
  PATTERNS.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.id = p.id;
    b.setAttribute('aria-label', `${p.name}: ${p.slots.map((s, i) => (s === 'D' ? '내려' : s === 'U' ? '올려' : '헛')).join(' ')}`);
    b.innerHTML = `<b>${p.name}</b><span class="mini" aria-hidden="true">${p.slots.map((s) => (s === 'D' ? '↓' : s === 'U' ? '↑' : '·')).join('')}</span>`;
    b.addEventListener('click', () => { st.pat = p.id; save(); paintPattern(); });
    patBox.appendChild(b);
  });
  // 직접 만들기
  const addBox = $('customAdd');
  CHORDS.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = `+ ${c.name}`;
    b.setAttribute('aria-label', `${c.name} 넣기`);
    b.addEventListener('click', () => {
      if (st.custom.length >= MAX_CUSTOM) { $('prStatus').textContent = `코드는 ${MAX_CUSTOM}개까지 넣을 수 있어요.`; return; }
      st.custom.push(c.id); save(); stop(); paint();
    });
    addBox.appendChild(b);
  });
  $('customBack').addEventListener('click', () => { st.custom.pop(); save(); stop(); paint(); });
  $('customClear').addEventListener('click', () => { st.custom = []; save(); stop(); paint(); });

  // 빠르기
  const bpmIn = $('bpm');
  const setBpm = (v, keep = true) => { st.bpm = clampBpm(v); bpmIn.value = st.bpm; $('bpmOut').textContent = st.bpm; if (keep) save(); };
  bpmIn.addEventListener('input', () => setBpm(bpmIn.value, false));
  bpmIn.addEventListener('change', () => setBpm(bpmIn.value));
  $('bpmDown').addEventListener('click', () => setBpm(st.bpm - 5));
  $('bpmUp').addEventListener('click', () => setBpm(st.bpm + 5));
  const bind = (id, k, conv = (x) => x) => {
    const el = $(id);
    el.checked = k === 'bars' ? st.bars === 2 : st[k];
    el.addEventListener('change', () => { st[k] = conv(el.checked); save(); if (k === 'bars') { stop(); paint(); } });
  };
  bind('optChord', 'chordSound');
  bind('optClick', 'click');
  bind('optBars', 'bars', (on) => (on ? 2 : 1));
  bind('optSwing', 'swing');
  bind('optAir', 'air');

  // ── 리듬 줄(8칸) ──
  const row = $('strumRow');
  function paintPattern() {
    row.innerHTML = '';
    pattern().slots.forEach((s, i) => {
      const cell = document.createElement('div');
      cell.className = `cell ${s ? s.toLowerCase() : 'rest'}${i % 2 ? ' off' : ''}`;
      // 쉬는 칸도 손은 흔들기 때문에(헛치기) 흐린 화살표와 '헛'을 보여 줌
      const arrow = s === 'D' ? '↓' : s === 'U' ? '↑' : (i % 2 ? '↑' : '↓');
      cell.innerHTML = `<span class="arrow" aria-hidden="true">${arrow}</span>${s ? '' : '<span class="air">헛</span>'}<span class="cnt">${COUNT[i] || '+'}</span>`;
      row.appendChild(cell);
    });
    $('patSay').textContent = `입으로: ${pattern().say}`;
    patBox.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === st.pat)));
  }

  // ── 진행 줄 ──
  const track = $('track');
  function paint() {
    progBox.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === st.prog)));
    $('custom').hidden = st.prog !== 'custom';
    const list = progChords();
    track.innerHTML = '';
    if (!list.length) {
      track.innerHTML = '<li class="empty">연습 칸의 「직접 만들기」에서 코드를 눌러 넣어요(8개까지)</li>';
    }
    list.forEach((c, i) => {
      const li = document.createElement('li');
      li.dataset.i = i;
      li.innerHTML = `<b>${c.name}</b>${st.bars === 2 ? '<small>2마디</small>' : ''}`;
      track.appendChild(li);
    });
    $('playBtn').disabled = !list.length;
    $('customBack').disabled = $('customClear').disabled = !st.custom.length;
    addBox.querySelectorAll('button').forEach((b) => { b.disabled = st.custom.length >= MAX_CUSTOM; });
    if (!playing) $('nowNext').innerHTML = list.length ? `처음 코드 <b>${list[0].name}</b>` : '';
  }

  // ── 재생(예약 방식) ──
  let playing = false, timer = 0, raf = 0;
  let nextTime = 0, step = 0; // step: 준비 칸(-8~-1) → 0부터 연주 칸
  const queue = []; // 화면 바꿀 일 {t, fn}
  const LOOK = 0.12;
  function eighth() { return 60 / st.bpm / 2; }
  const slotLen = (s) => eighth() * (st.swing ? (((s % 2) + 2) % 2 === 0 ? 1.25 : 0.75) : 1);
  function schedule() {
    const ac = audio();
    const list = progChords();
    const slotsPerChord = 8 * st.bars;
    if (nextTime < ac.currentTime - 0.05) {
      const behind = 2 * Math.ceil((ac.currentTime - nextTime) / (2 * eighth())); // 두 칸씩 건너뛰어 내려·올려 순서 유지
      nextTime += behind * eighth(); step += behind;
      strumStop(); // 밀린 동안 예약된 손 동작은 버림
    }
    while (nextTime < ac.currentTime + LOOK) {
      const t = nextTime, s = step;
      if (s < 0) { // 준비: 한 마디 동안 박마다 똑
        const k = s + 8;
        strumSlot(t, k % 2 === 0, false, slotLen(s), s === -1 && !!pattern().slots[0]); // 준비 동안 오른손은 줄에 안 닿게 흔들기만
        if (k % 2 === 0) {
          clickAt(t, k === 0);
          queue.push({ t, fn: () => { $('nowNext').innerHTML = `<span class="ready">준비 · ${SAY[k / 2]}</span>`; markCell(-1); } });
        }
      } else {
        const ci = Math.floor(s / slotsPerChord) % list.length;
        const inChord = s % slotsPerChord, slot = s % 8;
        const chord = list[ci], next = list[(ci + 1) % list.length];
        const dir = pattern().slots[slot];
        if (st.click && slot % 2 === 0) clickAt(t, slot === 0);
        if (st.chordSound && dir) strumAt(chord, t, dir === 'U' ? 'up' : 'down', slot === 0);
        if (st.air && !dir) brushAt(t, slot % 2 === 0);
        strumSlot(t, slot % 2 === 0, !!dir, slotLen(s), !!pattern().slots[(slot + 1) % 8]); // 오른손: 박마다 흔들고, 치는 칸에서만 줄에 닿음
        queue.push({ t, fn: () => {
          markCell(slot);
          if (inChord === 0) {
            markTrack(ci);
            $('nowNext').innerHTML = `지금 <b>${chord.name}</b> <span class="nx">다음 ${next.name}</span>`;
          }
        } });
        // 마디 마지막 반 박: 다음 코드로 손을 미리 옮김
        if (inChord === slotsPerChord - 1 && next !== chord) {
          const dur = Math.max(160, Math.min(450, slotLen(s) * 1000 * 0.95));
          queue.push({ t, fn: () => render(next, dur) });
        }
      }
      nextTime += slotLen(s);
      step++;
    }
  }
  function markCell(i) { row.querySelectorAll('.cell').forEach((c, k) => c.classList.toggle('on', k === i)); }
  function markTrack(i) { track.querySelectorAll('li').forEach((li, k) => li.classList.toggle('on', k === i)); }
  function tick() {
    const now = audio().currentTime;
    while (queue.length && queue[0].t <= now) queue.shift().fn();
    raf = requestAnimationFrame(tick);
  }
  async function start() {
    const list = progChords();
    if (!list.length || playing) return;
    onStart?.();
    const ac = audio();
    playing = true;
    title.setAttribute('aria-live', 'off'); // 연주 중에는 마디마다 읽어 주지 않음
    render(list[0]);
    warmChords(list); // 소리를 미리 만들어 두어 첫 박이 늦지 않게
    try { await ac.resume(); } catch { /* 소리 없이도 화면은 돎 */ }
    if (!playing) return;
    step = -8;
    strumStop(); // 바로 전 '소리 듣기'로 예약된 손 동작 지우기
    nextTime = ac.currentTime + 0.15;
    queue.length = 0;
    schedule();
    timer = setInterval(schedule, 25);
    raf = requestAnimationFrame(tick);
    const b = $('playBtn');
    b.textContent = '■ 멈추기';
    $('prStatus').textContent = `${st.bpm} 빠르기로 시작해요. 한 마디 똑딱 소리 뒤에 같이 쳐요.`;
  }
  function stop() {
    if (!playing) return;
    playing = false;
    clearInterval(timer); cancelAnimationFrame(raf);
    queue.length = 0;
    silencePractice();
    strumStop();
    title.setAttribute('aria-live', 'polite');
    markCell(-1); markTrack(-1);
    const b = $('playBtn');
    b.textContent = '▶ 시작';
    $('prStatus').textContent = '멈췄어요.';
    paint();
  }
  $('playBtn').addEventListener('click', () => (playing ? stop() : start()));
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

  setBpm(st.bpm);
  paintPattern();
  paint();
  return { stop, isPlaying: () => playing };
}
