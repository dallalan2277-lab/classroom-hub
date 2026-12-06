// 2차: 코드 바꾸기 · 박자(스트럼) 연습
// 소리는 AudioContext 시계로 미리 예약하고(박이 흔들리지 않게), 화면은 그 시각이 되면 바꾼다.
import { CHORDS, SAVED_FMAJ7, audio, strumAt, clickAt, brushAt, silencePractice, silencePreview, warmChords, strumSlot, strumStop } from './app.js';

const byId = new Map([...CHORDS, SAVED_FMAJ7].map((c) => [c.id, c]));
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
const SONG_PROGRESSION = 'song-session';

export function initPractice({ render, onPhase, onStart, onSessionChange }) {
  const $ = (id) => document.getElementById(id);
  const title = document.querySelector('.chord-title');
  const status = $('prStatus');
  const playButton = $('playBtn');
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
    custom: Array.isArray(saved.custom) ? saved.custom.filter((id) => byId.has(id)).slice(0, MAX_CUSTOM) : ['C', 'Am', 'F', 'G7'],
  };
  let songSession = null;
  const settings = () => songSession || st;
  const save = () => {
    if (songSession) return;
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* 저장 못 해도 연습은 됨 */ }
  };
  function clampBpm(v) { return Math.max(40, Math.min(140, Math.round(Number(v) || 70))); }
  const progChords = () => {
    const ids = songSession?.chordIds ?? (st.prog === 'custom' ? st.custom : PROGRESSIONS.find((p) => p.id === st.prog).chords);
    return ids.map((id) => byId.get(id));
  };
  const pattern = () => PATTERNS.find((p) => p.id === (songSession?.patternId ?? st.pat));

  // ── 진행과 리듬 고르기 ──
  const progSelect = $('progs');
  PROGRESSIONS.forEach((p) => {
    const preview = p.chords.slice(0, 4).join('–') + (p.chords.length > 4 ? '…' : '');
    progSelect.add(new Option(p.id === 'custom' ? `✏️ ${p.name}` : `${p.name} (${preview})`, p.id));
  });
  const songOption = new Option('', SONG_PROGRESSION);
  progSelect.value = st.prog;
  progSelect.addEventListener('change', () => {
    if (songSession) {
      if (progSelect.value !== SONG_PROGRESSION) clearSongSession();
      return;
    }
    st.prog = progSelect.value;
    save();
    stop();
    paint();
  });

  const patSelect = $('pats');
  PATTERNS.forEach((p) => patSelect.add(new Option(p.name, p.id)));
  patSelect.value = st.pat;
  patSelect.addEventListener('change', () => {
    if (songSession) songSession.patternId = patSelect.value;
    else st.pat = patSelect.value;
    save();
    paintPattern();
  });
  // 직접 만들기
  const addBox = $('customAdd');
  CHORDS.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = `+ ${c.name}`;
    b.setAttribute('aria-label', `${c.name} 넣기`);
    b.addEventListener('click', () => {
      if (songSession || st.custom.length >= MAX_CUSTOM) return;
      st.custom.push(c.id);
      save();
      stop();
      paint();
      if (b.disabled) $('customBack').focus();
    });
    addBox.appendChild(b);
  });
  function removeCustom(clear) {
    if (songSession) return;
    if (clear) st.custom.length = 0;
    else st.custom.pop();
    save();
    stop();
    paint();
    if (!st.custom.length) addBox.querySelector('button').focus();
  }
  $('customBack').addEventListener('click', () => removeCustom(false));
  $('customClear').addEventListener('click', () => removeCustom(true));

  // 빠르기
  const bpmIn = $('bpm');
  const paintBpm = () => { bpmIn.value = settings().bpm; $('bpmOut').textContent = settings().bpm; };
  const setBpm = (v, keep = true) => {
    settings().bpm = clampBpm(v);
    paintBpm();
    if (keep) save();
  };
  bpmIn.addEventListener('input', () => setBpm(bpmIn.value, false));
  bpmIn.addEventListener('change', () => setBpm(bpmIn.value));
  $('bpmDown').addEventListener('click', () => setBpm(settings().bpm - 5));
  $('bpmUp').addEventListener('click', () => setBpm(settings().bpm + 5));
  const bind = (id, k, conv = (x) => x) => {
    const el = $(id);
    el.addEventListener('change', () => { settings()[k] = conv(el.checked); save(); if (k === 'bars') { stop(); paint(); } });
  };
  bind('optChord', 'chordSound');
  bind('optClick', 'click');
  bind('optBars', 'bars', (on) => (on ? 2 : 1));
  function bindPill(id, key) {
    const button = $(id);
    button.addEventListener('click', () => {
      const active = settings();
      active[key] = !active[key];
      button.setAttribute('aria-pressed', String(active[key]));
      save();
    });
  }
  bindPill('optSwing', 'swing');
  bindPill('optAir', 'air');

  // ── 리듬 줄(8칸) ──
  const row = $('strumRow');
  function paintPattern() {
    const previousSlot = [...row.children].findIndex((cell) => cell.classList.contains('on'));
    const { slots, say } = pattern();
    row.replaceChildren();
    slots.forEach((s, i) => {
      const cell = document.createElement('div');
      cell.className = `cell ${s ? s.toLowerCase() : 'rest'}`;
      // 쉬는 칸도 손은 흔들기 때문에(헛치기) 흐린 화살표와 '헛'을 보여 줌
      const arrow = s === 'D' ? '↓' : s === 'U' ? '↑' : (i % 2 ? '↑' : '↓');
      const syllable = s === 'D' ? '쿵' : s === 'U' ? '짝' : '헛';
      cell.innerHTML = `<span class="arrow">${arrow}</span><span>${syllable}</span><span class="cnt">${COUNT[i] || '+'}</span>`;
      row.appendChild(cell);
    });
    markCell(previousSlot);
    row.setAttribute('aria-label', `8칸 리듬: ${slots.map((s) => s === 'D' ? '내려치기' : s === 'U' ? '올려치기' : '헛치기').join(', ')}`);
    $('patSay').textContent = `입으로: ${say}`;
  }

  // ── 진행 줄 ──
  const track = $('track');
  function paint() {
    $('custom').hidden = Boolean(songSession) || st.prog !== 'custom';
    const list = progChords();
    track.replaceChildren();
    if (!list.length) {
      track.innerHTML = '<li class="empty">아래에서 코드를 눌러 진행을 만들어요.</li>';
    }
    list.forEach((c, i) => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = `${c.name}${settings().bars === 2 ? '<small>2마디</small>' : ''}`;
      button.setAttribute('aria-label', `${i + 1}번째 코드 ${c.name} 미리 보기`);
      button.addEventListener('click', () => {
        if (playing) return;
        render(c);
        markTrack(i);
        status.textContent = `${c.name} 코드 모양을 보고 있어요.`;
      });
      li.appendChild(button);
      track.appendChild(li);
    });
    playButton.disabled = !list.length;
    $('customBack').disabled = $('customClear').disabled = !st.custom.length;
    addBox.querySelectorAll('button').forEach((b) => { b.disabled = st.custom.length >= MAX_CUSTOM; });
    status.textContent = !songSession && st.prog === 'custom'
      ? `코드 ${st.custom.length}/${MAX_CUSTOM}개`
      : `처음 코드 ${list[0].name}`;
  }

  function paintSettings() {
    const active = settings();
    patSelect.value = pattern().id;
    paintBpm();
    $('optBars').checked = active.bars === 2;
    $('optChord').checked = active.chordSound;
    $('optClick').checked = active.click;
    $('optSwing').setAttribute('aria-pressed', String(active.swing));
    $('optAir').setAttribute('aria-pressed', String(active.air));
    paintPattern();
    paint();
  }

  function getSongSession() {
    return songSession ? { ...songSession, chordIds: songSession.chordIds.slice() } : null;
  }

  function loadSong({ songId, songTitle, arrangementName, chordIds, patternId, bpm, bars, swing, isPrep, isWarmup, note } = {}) {
    const warmupOnly = isWarmup && (chordIds == null || (Array.isArray(chordIds) && chordIds.length === 0));
    const ids = warmupOnly ? PROGRESSIONS[0].chords : chordIds;
    if (!songId || !Array.isArray(ids) || !ids.length || ids.length > MAX_CUSTOM ||
        Array.from(ids).some((id) => !byId.has(id)) || (warmupOnly && !patternId) ||
        (patternId != null && !PATTERNS.some((p) => p.id === patternId)) ||
        (bpm != null && (!Number.isFinite(bpm) || bpm < 40 || bpm > 140)) ||
        (bars != null && bars !== 1 && bars !== 2)) return false;

    stop();
    songSession = {
      songId, songTitle, arrangementName, chordIds: ids.slice(), patternId: patternId ?? st.pat,
      bpm: bpm == null ? st.bpm : clampBpm(bpm), bars: bars ?? st.bars, swing: swing ?? st.swing,
      isPrep: Boolean(isPrep), isWarmup: Boolean(isWarmup), note, air: st.air, chordSound: st.chordSound, click: st.click,
    };
    songOption.textContent = `곡 연습 · ${songTitle || songId}`;
    if (!songOption.parentNode) progSelect.add(songOption);
    progSelect.value = SONG_PROGRESSION;
    paintSettings();
    render(byId.get(ids[0]));
    onSessionChange?.(getSongSession());
    return true;
  }

  function clearSongSession() {
    if (!songSession) return;
    stop();
    songSession = null;
    songOption.remove();
    progSelect.value = st.prog;
    paintSettings();
    const [first] = progChords();
    if (first) render(first);
    onSessionChange?.(null);
  }

  // ── 재생(예약 방식) ──
  let playing = false, timer = 0, raf = 0;
  let playRun = 0;
  let nextTime = 0, step = 0; // step: 준비 칸(-8~-1) → 0부터 연주 칸
  let queuedChordStep = -1, shownChord = null;
  const queue = []; // 화면 바꿀 일 {t, fn}
  const LOOK = 0.12;
  function eighth() { return 60 / settings().bpm / 2; }
  const slotLen = (s) => eighth() * (settings().swing ? (s % 2 === 0 ? 1.25 : 0.75) : 1);
  function showPlayingChord(chord, dur) {
    if (shownChord === chord) return;
    shownChord = chord;
    render(chord, dur);
  }
  function schedule() {
    const ac = audio();
    const list = progChords();
    const { bars, click, chordSound, air } = settings();
    const { slots } = pattern();
    const slotsPerChord = 8 * bars;
    if (nextTime < ac.currentTime - 0.05) {
      const behind = 2 * Math.ceil((ac.currentTime - nextTime) / (2 * eighth())); // 두 칸씩 건너뛰어 내려·올려 순서 유지
      nextTime += behind * eighth(); step += behind;
      strumStop(); // 밀린 동안 예약된 손 동작은 버림
    }
    while (nextTime < ac.currentTime + LOOK) {
      const t = nextTime, s = step;
      if (s < 0) { // 준비: 한 마디 동안 박마다 똑
        const k = s + 8;
        strumSlot(t, k % 2 === 0, false, slotLen(s), s === -1 && !!slots[0]); // 준비 동안 오른손은 줄에 안 닿게 흔들기만
        if (k % 2 === 0) {
          clickAt(t, k === 0);
          queue.push({ t, fn: () => showPhase(`준비 · ${SAY[k / 2]}`) });
        }
      } else {
        const chordStep = Math.floor(s / slotsPerChord);
        const ci = chordStep % list.length;
        const firstQueuedSlot = chordStep !== queuedChordStep;
        queuedChordStep = chordStep;
        const inChord = s % slotsPerChord, slot = s % 8;
        const chord = list[ci], next = list[(ci + 1) % list.length];
        const dir = slots[slot];
        if (click && slot % 2 === 0) clickAt(t, slot === 0);
        if (chordSound && dir) strumAt(chord, t, dir === 'U' ? 'up' : 'down', slot === 0);
        if (air && !dir) brushAt(t, slot % 2 === 0);
        strumSlot(t, slot % 2 === 0, !!dir, slotLen(s), !!slots[(slot + 1) % 8]); // 오른손: 박마다 흔들고, 치는 칸에서만 줄에 닿음
        queue.push({ t, fn: () => {
          markCell(slot);
          if (firstQueuedSlot) {
            markTrack(ci);
            showPhase(`지금 ${chord.name} · 다음 ${next.name}`);
            // 밀린 마지막 칸에서 다음 운지를 예약하지 못했으면 이 마디에서 따라잡는다.
            showPlayingChord(chord);
          }
        } });
        // 마디 마지막 반 박: 다음 코드로 손을 미리 옮김
        if (inChord === slotsPerChord - 1 && next !== chord) {
          const dur = Math.max(160, Math.min(450, slotLen(s) * 1000 * 0.95));
          queue.push({ t, fn: () => showPlayingChord(next, dur) });
        }
      }
      nextTime += slotLen(s);
      step++;
    }
  }
  function showPhase(text) {
    status.textContent = text;
    onPhase(text);
  }
  function markCell(i) { row.querySelectorAll('.cell').forEach((c, k) => c.classList.toggle('on', k === i)); }
  function markTrack(i) {
    track.querySelectorAll('li').forEach((li, k) => {
      li.classList.toggle('on', k === i);
      if (k === i) li.setAttribute('aria-current', 'true');
      else li.removeAttribute('aria-current');
    });
  }
  function tick() {
    const now = audio().currentTime;
    while (queue.length && queue[0].t <= now) queue.shift().fn();
    raf = requestAnimationFrame(tick);
  }
  async function start() {
    const list = progChords();
    if (!list.length || playing) return;
    const run = ++playRun;
    playing = true;
    markTrack(-1);
    track.querySelectorAll('button').forEach((button) => button.setAttribute('aria-disabled', 'true'));
    playButton.textContent = '■ 멈추기';
    showPhase('준비 중…');
    title.setAttribute('aria-live', 'off'); // 연주 중에는 마디마다 읽어 주지 않음
    let ac;
    try {
      onStart?.();
      silencePreview();
      ac = audio();
      shownChord = null;
      showPlayingChord(list[0]);
      warmChords(list); // 소리를 미리 만들어 두어 첫 박이 늦지 않게
      await ac.resume();
    } catch {
      if (playing && run === playRun) {
        stop();
        status.textContent = '소리를 시작하지 못했어요. 시작 버튼을 다시 눌러 보세요.';
      }
      return;
    }
    if (!playing || run !== playRun) return;
    step = -8;
    queuedChordStep = -1;
    strumStop(); // 바로 전 '소리 듣기'로 예약된 손 동작 지우기
    nextTime = ac.currentTime + 0.15;
    queue.length = 0;
    schedule();
    timer = setInterval(schedule, 25);
    raf = requestAnimationFrame(tick);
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
    track.querySelectorAll('button').forEach((button) => button.removeAttribute('aria-disabled'));
    playButton.textContent = '▶ 시작';
    status.textContent = '멈췄어요.';
    onPhase('');
  }
  playButton.addEventListener('click', () => (playing ? stop() : start()));
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  document.addEventListener('classroom:switch', () => {
    try { localStorage.removeItem(KEY); } catch { /* 저장소를 쓸 수 없는 경우 */ }
  });

  paintSettings();
  return { stop, isPlaying: () => playing, loadSong, clearSongSession, getSongSession };
}
