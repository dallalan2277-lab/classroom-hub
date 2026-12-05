import { CHORDS, STRINGS, FINGER_NAMES, FINGER_COLORS, setChord, setView, strum, setMarkers, setHandSeeThrough, ready, debug } from './app.js';
import { initPractice } from './practice.js';

const $ = (id) => document.getElementById(id);
const box = $('chords');
const viewer = document.querySelector('.viewer');
let current = CHORDS[0];

function drawMiniDiagram(chord) {
  const svg = $('miniSvg');
  $('miniTitle').textContent = chord.name;
  svg.setAttribute('aria-label', `${chord.name} 코드표`);
  svg.innerHTML = `
    <path d="M8 11H52" stroke="currentColor" stroke-width="2.5"/>
    <path d="M8 11V53 M22.67 11V53 M37.33 11V53 M52 11V53
             M8 21.5H52 M8 32H52 M8 42.5H52 M8 53H52" stroke="#72766f" fill="none"/>
    ${STRINGS.map((string, i) => {
      const x = 8 + i * 44 / 3;
      const fret = chord.frets[i], finger = chord.fingers[i];
      const y = 11 + (fret - 0.5) * 10.5;
      const mark = fret ? `
        <circle cx="${x}" cy="${y}" r="4.7" fill="${FINGER_COLORS[finger]}"/>
        <text x="${x}" y="${y}" dy=".34em" font-size="7" font-weight="800" fill="white">${finger}</text>
      ` : `<circle cx="${x}" cy="5" r="2.6" fill="none" stroke="currentColor"/>`;
      return `<g text-anchor="middle">${mark}<text x="${x}" y="63" font-size="8" fill="currentColor">${string.en}</text></g>`;
    }).join('')}
  `;
}

function render(chord, dur) {
  current = chord;
  $('chordName').textContent = chord.name;
  $('chordKo').textContent = chord.ko;
  box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === chord.id)));
  const how = $('how');
  how.replaceChildren();
  const open = [];
  STRINGS.forEach((s, i) => {
    const fret = chord.frets[i], finger = chord.fingers[i];
    if (!finger) {
      open.push(`${s.no}번`);
      return;
    }
    const li = document.createElement('li');
    li.innerHTML = `<i aria-hidden="true" style="background:${FINGER_COLORS[finger]}">${finger}</i><span><b>${FINGER_NAMES[finger]}</b>로 ${s.no}번 줄(${s.ko}) <b>${fret}프렛</b></span>`;
    how.appendChild(li);
  });
  $('openNote').hidden = !open.length;
  $('openNote').textContent = `○ 누르지 않는 줄: ${open.join('·')} 줄`;
  drawMiniDiagram(chord);
  setChord(chord, dur);
}

const tabs = [...document.querySelectorAll('[role="tab"]')];
const viewButtons = [...document.querySelectorAll('[data-view]')];
let mode = 'chord', view = 'front', practicePhase = '';

function paintBadge() {
  const badge = $('viewBadge');
  const context = mode === 'chord' ? '왼손 중심' : '오른손 스트럼';
  badge.textContent = practicePhase || `${$('viewName').textContent} · ${context}`;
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

const practice = initPractice({
  render,
  onPhase: (phase) => {
    practicePhase = phase;
    paintBadge();
  },
});

CHORDS.forEach((chord) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.id = chord.id;
  button.textContent = chord.name;
  button.setAttribute('aria-label', `${chord.name} ${chord.ko}`);
  button.addEventListener('click', () => { practice.stop(); render(chord); });
  box.appendChild(button);
});

function selectTab(tab) {
  const nextMode = tab.id === 'chordTab' ? 'chord' : 'practice';
  if (nextMode === mode) return;
  mode = nextMode;
  if (mode === 'chord') practice.stop();
  tabs.forEach((button) => {
    const selected = button === tab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
    $(button.getAttribute('aria-controls')).hidden = !selected;
  });
  chooseView(mode === 'chord' ? 'front' : 'both');
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    const target = {
      ArrowLeft: tabs[(i - 1 + tabs.length) % tabs.length],
      ArrowRight: tabs[(i + 1) % tabs.length],
      Home: tabs[0],
      End: tabs[tabs.length - 1],
    }[event.key];
    if (!target) return;
    event.preventDefault();
    selectTab(target);
    target.focus();
  });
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
bindPopover($('settingsBtn'), $('settings'), () => $('markers'));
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

function listen() {
  practice.stop();
  strum(current);
}
$('viewerSound').addEventListener('click', listen);
$('strum').addEventListener('click', listen);
$('markers').addEventListener('change', (event) => setMarkers(event.target.checked));
$('seethrough').addEventListener('change', (event) => setHandSeeThrough(event.target.checked));
if (new URLSearchParams(location.search).has('dev')) window.__uke = debug;

render(current);
ready.then(() => {
  $('loading').hidden = true;
  // 모델 로딩이 먼저 선택한 시점을 초기화하지 않게 한다.
  if (view !== 'front') setView(view);
}).catch(() => {
  $('loading').textContent = '손 모양을 불러오지 못했어요. 새로고침해 주세요.';
});
