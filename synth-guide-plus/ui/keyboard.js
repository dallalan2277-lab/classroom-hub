import { clamp } from '../audio/parameters.js';

const pianoCharacters = "awsedftgyhujkolp;'";
const lowerNotes = ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const physicalCode = char => {
  if (/^[a-z]$/.test(char)) return 'Key' + char.toUpperCase();
  if (/^\d$/.test(char)) return 'Digit' + char;
  return { ',':'Comma','.':'Period','/':'Slash',';':'Semicolon',"'":'Quote','[':'BracketLeft',']':'BracketRight','\\':'Backslash','-':'Minus','=':'Equal' }[char];
};
const isoRows = ['1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'];
const piano = [...pianoCharacters].map((char,index) => ({ char, note:60+index }));
const iso = isoRows.map((row,i) => [...row].map((char,j) => ({ char, note:57 - i*3 + j*2 })));
const solfa = ['도','도♯','레','레♯','미','파','파♯','솔','솔♯','라','라♯','시'];
// Middle C is C4 (MIDI 60), as in most music textbooks.
export const noteLabel = midi => solfa[((midi % 12) + 12) % 12] + ' ' + lowerNotes[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1);

const $ = id => document.getElementById(id);
export function useKeyboard(on, off, allow, blockedFocus) {
  const select = $('keyboard-layout'), keys = $('screen-keys'), toggle = $('keyboard-toggle');
  const held = new Map();
  const touch = matchMedia('(pointer: coarse)').matches;      // no computer keys to play with: the keys on the screen are open from the start
  let octave = 0, byCode;

  function updateLayout() {
    for (const id of held.keys()) off(id);
    held.clear();
    const isPiano = select.value === 'piano';
    $('panel-keyboard').classList.toggle('piano', isPiano);
    $('octave-down').disabled = !isPiano || octave === -4;
    $('octave-up').disabled = !isPiano || octave === 3;
    $('octave').textContent = octave > 0 ? '+' + octave : String(octave);
    const rows = isPiano ? [piano] : iso;
    byCode = new Map(rows.flat().map(({char,note}) => [physicalCode(char), note + (isPiano ? octave*12 : 0)]));
    keys.replaceChildren(...rows.map(row => {
      const line = document.createElement('div');
      line.className = isPiano ? 'piano-row' : 'iso-row';
      for (const { char, note } of row) {
        const key = document.createElement('button');
        const pitch = note + (isPiano ? octave*12 : 0);
        key.type = 'button';
        key.dataset.code = physicalCode(char);
        key.dataset.note = pitch;
        key.setAttribute('aria-label', noteLabel(pitch) + ', 글쇠 ' + char.toUpperCase());
        key.title = key.getAttribute('aria-label');
        key.setAttribute('aria-pressed','false');
        const name = document.createElement('b'), letter = document.createElement('small');
        name.textContent = solfa[pitch % 12];
        letter.textContent = char.toUpperCase();
        key.append(name, letter);
        if (isPiano) {
          const index = note - 60;
          const position = [0,1,1,2,2,3,4,4,5,5,6,6,7,8,8,9,9,10][index];
          key.className = lowerNotes[note % 12].includes('♯') ? 'black-key' : 'white-key';
          if (index > 12) key.classList.add('high-key');      // a phone shows one octave, wide enough for fingers
          key.style.setProperty('--key', position);
        }
        key.addEventListener('keydown', event => {
          if ((event.code === 'Space' || event.code === 'Enter') && allow()) {
            event.preventDefault();
            if (!event.repeat) press('screen:' + key.dataset.code, pitch, key);
          }
        });
        line.append(key);
      }
      return line;
    }));
  }
  function press(id, note, key) {
    if (held.has(id)) return;
    held.set(id, key);
    key?.setAttribute('aria-pressed','true');
    on(id, note);
  }
  function markReleased(key) {
    if (key && ![...held.values()].includes(key)) key.setAttribute('aria-pressed','false');
  }
  function release(id) {
    if (!held.has(id)) return;
    const key = held.get(id);
    held.delete(id);
    markReleased(key);
    off(id);
  }
  keys.addEventListener('pointerdown', event => {
    const key = event.target.closest('button[data-note]');
    if (!key || event.button !== 0 || !allow()) return;
    event.preventDefault();
    keys.setPointerCapture(event.pointerId);
    press('touch:' + event.pointerId, Number(key.dataset.note), key);
  });
  keys.addEventListener('pointermove', event => {
    if (!keys.hasPointerCapture(event.pointerId) || !allow()) return;
    const id = 'touch:' + event.pointerId;
    const key = document.elementFromPoint(event.clientX,event.clientY)?.closest('#screen-keys button[data-note]');
    if (!key) { release(id); return; }
    const prior = held.get(id);
    if (prior === key) return;
    held.set(id, key);
    markReleased(prior);
    key.setAttribute('aria-pressed','true');
    on(id, Number(key.dataset.note));
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    keys.addEventListener(type, event => release('touch:' + event.pointerId));
  }
  function shift(amount) {
    octave = clamp(octave + amount, -4, 3);
    updateLayout();
  }
  function showKeys(show) {
    keys.hidden = !show;
    toggle.setAttribute('aria-expanded', String(show));
    toggle.textContent = show ? '건반 닫기' : '건반 열기';
    toggle.setAttribute('aria-label', '화면 ' + toggle.textContent);
  }
  $('octave-down').addEventListener('click', () => { if (allow()) shift(-1); });
  $('octave-up').addEventListener('click', () => { if (allow()) shift(1); });
  select.addEventListener('change', () => { if (allow()) updateLayout(); });
  toggle.addEventListener('click', event => {
    if (!allow()) return;
    if (!keys.hidden) for (const id of [...held.keys()]) if (!id.startsWith('key:')) release(id);
    showKeys(keys.hidden);
    if (!keys.hidden) {
      keys.scrollIntoView({ block:'nearest' });
      if (event.detail === 0) keys.querySelector('button')?.focus({ preventScroll:true });
    }
  });
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.repeat || event.ctrlKey || event.altKey || event.metaKey || event.isComposing
      || !allow() || blockedFocus(event.target)) return;
    const code = event.code;
    if (select.value === 'piano' && (code === 'KeyZ' || code === 'KeyX')) {
      event.preventDefault();
      shift(code === 'KeyZ' ? -1 : 1);
      return;
    }
    if (byCode.has(code)) {
      event.preventDefault();
      press('key:' + code, byCode.get(code), keys.querySelector('[data-code="' + code + '"]'));
    }
  });
  document.addEventListener('keyup', event => {
    release('key:' + event.code);
    if (event.code === 'Space' || event.code === 'Enter') {
      for (const id of [...held.keys()]) if (id.startsWith('screen:')) release(id);
    }
  });
  updateLayout();
  showKeys(touch);
  return {
    releaseAll() { for (const id of [...held.keys()]) release(id); },
    reset() {
      select.value = 'piano';
      octave = 0;
      showKeys(touch);
      updateLayout();
    }
  };
}
