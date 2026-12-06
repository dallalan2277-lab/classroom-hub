import catalog from './songs.json';
import {
  CHORDS,
  STRINGS,
  FINGER_NAMES,
  FINGER_COLORS,
  setChord,
  setView,
  strum,
  silencePreview,
  setMarkers,
  setHandSeeThrough,
  webglAvailable,
  ready,
  debug,
} from './app.js';
import { initPractice } from './practice.js';
import { drawChordSvg, initSongsModule } from './songs-ui.js';

const $ = (id) => document.getElementById(id);
const box = $('chords');
const chordFilters = [...$('chordFilters').querySelectorAll('button')];
const chordGroups = [...box.querySelectorAll('[data-chord-group]')];
const viewer = document.querySelector('.viewer');
const openStringsCue = $('openStringsCue');
const classroom = window.Classroom;
if (classroom && !classroom.teacher) {
  const content = document.querySelectorAll('body > header, body > main, body > footer');
  content.forEach((section) => { section.inert = true; });
  classroom.ready.then(() => {
    content.forEach((section) => { section.inert = false; });
  });
}
let current = CHORDS[0];
let chordFilter = 'basic';

function groupFor(chord) {
  if (chord.barre) return 'barre';
  return chord.extended ? 'ext' : 'basic';
}

function selectChordFilter(nextFilter) {
  chordFilter = nextFilter;
  chordFilters.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.chordFilter === nextFilter));
  });
  chordGroups.forEach((group) => {
    group.hidden = nextFilter !== 'all' && group.dataset.chordGroup !== nextFilter;
    group.querySelector('h2').hidden = nextFilter !== 'all';
  });
}

$('practiceCountPill').textContent = `${CHORDS.length}코드`;
$('songsCountPill').textContent = `${catalog.meta.songCount}곡 · 특강 ${catalog.meta.techniqueTabCount}편`;

function drawMiniDiagram(chord) {
  const svg = $('miniSvg');
  $('miniTitle').textContent = chord.name;
  svg.setAttribute('aria-label', `${chord.name} 코드표`);
  drawChordSvg(svg, chord);
}

function render(chord, dur) {
  current = chord;
  paintOpenStringsCue();
  $('chordName').textContent = chord.name;
  $('chordKo').textContent = chord.ko;
  box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === chord.id)));
  const how = $('how');
  how.replaceChildren();
  if (chord.barre) {
    const { fret, from, to } = chord.barre;
    const li = document.createElement('li');
    li.innerHTML = `<i aria-hidden="true" style="background:${FINGER_COLORS[1]}">1</i><span><b>검지</b>로 <b>${fret}프렛</b> ${STRINGS[from].no}~${STRINGS[to].no}번 줄 함께 누르기 (바레)</span>`;
    how.appendChild(li);
  }
  const open = [];
  STRINGS.forEach((s, i) => {
    const fret = chord.frets[i], finger = chord.fingers[i];
    if (!finger) {
      open.push(`${s.no}번`);
      return;
    }
    if (chord.barre && i >= chord.barre.from && i <= chord.barre.to && finger === 1) return;
    const li = document.createElement('li');
    li.innerHTML = `<i aria-hidden="true" style="background:${FINGER_COLORS[finger]}">${finger}</i><span><b>${FINGER_NAMES[finger]}</b>로 ${s.no}번 줄(${s.ko}) <b>${fret}프렛</b></span>`;
    how.appendChild(li);
  });
  $('openNote').hidden = !open.length;
  $('openNote').textContent = `○ 누르지 않는 줄: ${open.join('·')} 줄`;
  drawMiniDiagram(chord);
  setChord(chord, dur);
}

const topTabs = [$('topTabPractice'), $('topTabSongs')];
const subTabs = [$('chordTab'), $('practiceTab')];
const viewButtons = [...document.querySelectorAll('[data-view]')];
let topMode = 'practice3d';
let mode = 'chord';
let view = 'front';
let practicePhase = '';
let songs;

function paintOpenStringsCue() {
  const text = mode === 'chord' && current.id === 'Am7' ? '왼손으로 줄을 누르지 않아요' : '';
  if (openStringsCue.textContent !== text) openStringsCue.textContent = text;
}

function paintBadge() {
  const badge = $('viewBadge');
  const context = mode === 'chord' ? '왼손 중심' : '오른손 스트럼';
  badge.textContent = practicePhase || (webglAvailable ? `${$('viewName').textContent} · ${context}` : '코드표 · 소리 모드');
  badge.classList.toggle('playing', Boolean(practicePhase));
}

function chooseView(name) {
  view = name;
  viewer.dataset.camera = name;
  viewButtons.forEach((button) => {
    const selected = button.dataset.view === name;
    button.setAttribute('aria-pressed', String(selected));
    if (selected) {
      $('viewName').textContent = button.textContent;
      $('viewBtn').setAttribute('aria-label', `시점 선택 · ${button.textContent}`);
    }
  });
  setView(name);
  paintBadge();
}

function bindTabKeyboard(tabList, onSelect) {
  tabList.forEach((tab, i) => {
    tab.addEventListener('click', () => onSelect(tab));
    tab.addEventListener('keydown', (event) => {
      const target = {
        ArrowLeft: tabList[(i - 1 + tabList.length) % tabList.length],
        ArrowRight: tabList[(i + 1) % tabList.length],
        Home: tabList[0],
        End: tabList[tabList.length - 1],
      }[event.key];
      if (!target) return;
      event.preventDefault();
      onSelect(target);
      target.focus();
    });
  });
}

const practice = initPractice({
  render,
  onPhase: (phase) => {
    practicePhase = phase;
    paintBadge();
  },
  onStart: () => {
    songs?.stopVideo();
  },
  onSessionChange: (session) => {
    const banner = $('songSessionBanner');
    if (!session) {
      banner.hidden = true;
      return;
    }
    const label = session.songTitle || session.songId;
    $('songSessionTitle').textContent = `곡 연습 중 · ${label}`;
    $('songSessionNote').textContent = session.note
      ? `${session.note} (내 연습 설정은 그대로 보존됩니다)`
      : '곡 연습 중에는 내 연습 설정이 그대로 보존됩니다.';
    const backBtn = $('songSessionBack');
    backBtn.textContent = `← ${label}으로 돌아가기`;
    backBtn.dataset.songId = session.songId;
    banner.hidden = false;
  },
});

songs = initSongsModule({
  root: $('songsModule'),
  onOpenChord3D: (chordId) => {
    const fromSong = songs.getCurrentSong();
    const chord = CHORDS.find((c) => c.id === chordId || c.id.toLowerCase() === chordId.toLowerCase());
    if (!chord) return;
    practice.stop();
    silencePreview();
    switchTopMode('practice3d');
    selectSubTab($('chordTab'));
    const group = groupFor(chord);
    if (chordFilter !== 'all' && chordFilter !== group) selectChordFilter(group);
    render(chord);
    if (fromSong) {
      $('chordReturnText').textContent = `'${fromSong.songTitle}'에서 선택한 코드: ${chord.name}`;
      const returnBtn = $('chordReturnBtn');
      returnBtn.textContent = `← ${fromSong.songTitle}으로 돌아가기`;
      returnBtn.dataset.songId = fromSong.id;
      $('chordReturnBanner').hidden = false;
    }
    window.scrollTo({ top: 0 });
    box.querySelector(`[data-id="${chord.id}"]`)?.focus();
  },
  onLoadSongPractice: (request) => {
    if (!practice.loadSong(request)) return;
    switchTopMode('practice3d');
    selectSubTab($('practiceTab'));
    window.scrollTo({ top: 0 });
    $('playBtn').focus();
  },
  onVideoPlayStart: () => {
    practice.stop();
    silencePreview();
  },
});

function stopClassroomPlayback() {
  practice.stop();
  silencePreview();
  songs.stopVideo();
}
document.addEventListener('classroom:switch', stopClassroomPlayback);
document.addEventListener('classroom:away', () => {
  stopClassroomPlayback();
  if (document.fullscreenElement === viewer) document.exitFullscreen().catch(() => {});
});

function switchTopMode(nextTopMode) {
  if (nextTopMode === topMode) return;
  closePopover();
  if (nextTopMode === 'songs') {
    practice.stop();
    silencePreview();
    $('chordReturnBanner').hidden = true;
  } else {
    songs.stopVideo();
    silencePreview();
  }
  topMode = nextTopMode;
  const activeTab = nextTopMode === 'practice3d' ? $('topTabPractice') : $('topTabSongs');
  topTabs.forEach((button) => {
    const selected = button === activeTab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
    $(button.getAttribute('aria-controls')).hidden = !selected;
  });
}

function selectSubTab(tab) {
  const nextMode = tab.id === 'chordTab' ? 'chord' : 'practice';
  if (nextMode === mode) return;
  mode = nextMode;
  paintOpenStringsCue();
  if (mode === 'chord') {
    practice.stop();
    silencePreview();
  }
  subTabs.forEach((button) => {
    const selected = button === tab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
    $(button.getAttribute('aria-controls')).hidden = !selected;
  });
  chooseView(mode === 'chord' ? 'front' : 'both');
}

bindTabKeyboard(topTabs, (tab) => switchTopMode(tab.id === 'topTabPractice' ? 'practice3d' : 'songs'));
bindTabKeyboard(subTabs, selectSubTab);
bindTabKeyboard(chordFilters, (button) => selectChordFilter(button.dataset.chordFilter));

$('chordReturnBtn').addEventListener('click', () => {
  const songId = $('chordReturnBtn').dataset.songId;
  $('chordReturnBanner').hidden = true;
  switchTopMode('songs');
  if (songId) songs.openSong(songId);
});
$('chordReturnClose').addEventListener('click', () => {
  $('chordReturnBanner').hidden = true;
  const selectedChord = box.querySelector('[data-chord-group]:not([hidden]) [aria-pressed="true"]');
  (selectedChord || chordFilters.find((button) => button.dataset.chordFilter === chordFilter)).focus();
});

$('songSessionBack').addEventListener('click', () => {
  const songId = $('songSessionBack').dataset.songId;
  practice.stop();
  silencePreview();
  switchTopMode('songs');
  if (songId) songs.openSong(songId);
});
$('songSessionClear').addEventListener('click', () => {
  practice.clearSongSession();
  $('progs').focus();
});

CHORDS.forEach((chord) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.id = chord.id;
  button.textContent = chord.name;
  button.classList.toggle('is-barre', Boolean(chord.barre));
  const typeLabel = chord.barre ? ' (바레 코드)' : chord.extended ? ' (추가 코드)' : '';
  button.setAttribute('aria-label', `${chord.name} ${chord.ko}${typeLabel}`);
  button.addEventListener('click', () => {
    practice.stop();
    songs.stopVideo();
    render(chord);
  });
  box.querySelector(`[data-chord-group="${groupFor(chord)}"] .chord-grid`).appendChild(button);
});

let openPopover = null;
function closePopover(restoreFocus = false) {
  if (!openPopover) return;
  const { panel, button } = openPopover;
  panel.hidden = true;
  button.setAttribute('aria-expanded', 'false');
  openPopover = null;
  if (restoreFocus) button.focus();
}

function bindPopover(button, panel, firstControl) {
  button.addEventListener('click', () => {
    if (button.disabled) return;
    const shouldOpen = panel.hidden;
    closePopover();
    if (!shouldOpen) return;
    panel.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    openPopover = { panel, button };
    firstControl().focus();
  });
}

bindPopover($('viewBtn'), $('viewChoices'), () => $('viewChoices').querySelector('[aria-pressed="true"]'));
bindPopover($('settingsBtn'), $('settings'), () => (webglAvailable ? $('markers') : $('optChord')));
viewButtons.forEach((button) => button.addEventListener('click', () => {
  chooseView(button.dataset.view);
  closePopover(true);
}));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && openPopover) {
    event.preventDefault();
    closePopover(true);
  }
});
document.addEventListener('click', (event) => {
  if (openPopover && !openPopover.panel.contains(event.target) && !openPopover.button.contains(event.target)) {
    closePopover(openPopover.panel.contains(document.activeElement));
  }
});
document.addEventListener('focusin', (event) => {
  if (openPopover && !openPopover.panel.contains(event.target) && event.target !== openPopover.button) closePopover();
});

const fullscreen = $('fullscreen');
const syncFullscreen = () => {
  const active = document.fullscreenElement === viewer;
  fullscreen.setAttribute('aria-pressed', String(active));
  fullscreen.title = active ? '전체화면 닫기' : '전체화면';
};
if (document.fullscreenEnabled && viewer.requestFullscreen && document.exitFullscreen) {
  fullscreen.addEventListener('click', async () => {
    const notice = $('viewerNotice');
    notice.hidden = true;
    try {
      if (document.fullscreenElement === viewer) await document.exitFullscreen();
      else await viewer.requestFullscreen();
    } catch {
      notice.textContent = '이 브라우저에서 전체화면을 열거나 닫지 못했어요.';
      notice.hidden = false;
    }
  });
  document.addEventListener('fullscreenchange', syncFullscreen);
} else {
  fullscreen.disabled = true;
  fullscreen.title = '이 브라우저에서는 전체화면을 사용할 수 없어요.';
}

async function listen() {
  songs.stopVideo();
  practice.stop();
  const notice = $('viewerNotice');
  notice.hidden = true;
  try {
    await strum(current);
  } catch {
    notice.textContent = '소리를 시작하지 못했어요. 다시 눌러 보세요.';
    notice.hidden = false;
  }
}
$('viewerSound').addEventListener('click', listen);
$('strum').addEventListener('click', listen);
$('markers').addEventListener('change', (event) => setMarkers(event.target.checked));
$('seethrough').addEventListener('change', (event) => setHandSeeThrough(event.target.checked));
if (new URLSearchParams(location.search).has('dev')) window.__uke = debug;

if (!webglAvailable) {
  $('viewBtn').disabled = true;
  $('markers').disabled = true;
  $('seethrough').disabled = true;
  document.querySelector('.stage-hint')?.setAttribute('hidden', '');
  paintBadge();
}

render(current);
ready.then(() => {
  $('loading').hidden = true;
  // 모델 로딩이 먼저 선택한 시점을 초기화하지 않게 한다.
  if (webglAvailable && view !== 'front') setView(view);
}).catch(() => {
  $('loading').textContent = '손 모양을 불러오지 못했어요. 새로고침해 주세요.';
});
