import { CHORDS, STRINGS, FINGER_NAMES, FINGER_COLORS, setChord, setView, strum, setMarkers, setHandSeeThrough, ready, debug } from './app.js';
import { initPractice } from './practice.js';

const $ = (id) => document.getElementById(id);
const box = $('chords');
let current = CHORDS[0];

function render(chord, dur) {
  current = chord;
  $('chordName').textContent = chord.name;
  $('chordKo').textContent = chord.ko;
  box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === chord.id)));
  const how = $('how');
  how.innerHTML = '';
  STRINGS.forEach((s, i) => {
    const li = document.createElement('li');
    const f = chord.frets[i], fg = chord.fingers[i];
    if (fg) {
      li.innerHTML = `<i style="background:${FINGER_COLORS[fg]}">${fg}</i><span><b>${FINGER_NAMES[fg]}</b>로 ${s.no}번 줄(${s.ko}) <b>${f}프렛</b></span>`;
    } else {
      li.innerHTML = `<i class="open">○</i><span>${s.no}번 줄(${s.ko})은 누르지 않아요</span>`;
    }
    how.appendChild(li);
  });
  setChord(chord, dur);
}

CHORDS.forEach((c) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.id = c.id;
  b.textContent = c.name;
  b.setAttribute('aria-label', `${c.name} ${c.ko}`);
  b.addEventListener('click', () => { practice.stop(); render(c); });
  box.appendChild(b);
});
document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('[data-view]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  setView(b.dataset.view);
}));
$('strum').addEventListener('click', () => { practice.stop(); strum(current); });
$('markers').addEventListener('change', (e) => setMarkers(e.target.checked));
$('seethrough').addEventListener('change', (e) => setHandSeeThrough(e.target.checked));
if (new URLSearchParams(location.search).has('dev')) window.__uke = debug; // 개발용: 손 자세 조절값 만지기

render(CHORDS[0]);
const practice = initPractice({ render });
ready.then(() => { $('loading').hidden = true; })
  .catch(() => { $('loading').textContent = '손 모양을 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.'; });
