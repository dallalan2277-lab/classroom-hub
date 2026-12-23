import { ORDER } from '../inst.js';
import { makeShare, sane } from '../share.js';

export function storagePanel(c, snapshot, load, muted, fresh) {
  const { h, btn } = c;
  const kept = c.mem('slots', []);
  const slots = [0, 1, 2].map(i => kept?.[i]?.beat ? { name: String(kept[i].name ?? ''), beat: sane(kept[i].beat, fresh()) } : null);
  const rows = slots.map((slot, i) => {
    const n = i + 1;
    const title = h('input', { type: 'text', 'aria-label': n + '번 비트 제목', maxlength: 24,
      value: slot?.name ?? '', placeholder: '비트 제목', autocomplete: 'off' });
    const open = btn('열기', () => {
      load(slots[i].beat);
      c.toast(n + '번 비트를 열었어요.');
    }, { aria: n + '번 비트 열기' });
    open.disabled = !slot;
    let confirm = false;
    const save = btn('저장', () => {
      if (slots[i] && !confirm) {
        confirm = true;
        save.textContent = '덮어쓰기';
        save.setAttribute('aria-label', n + '번에 덮어쓰기');
        c.toast('한 번 더 누르면 ' + n + '번에 있던 비트가 바뀌어요.');
        return;
      }
      const name = title.value.trim() || '내 비트 ' + n;
      slots[i] = { name, beat: snapshot() };
      title.value = name;
      c.keep('slots', slots);
      open.disabled = false;
      reset();
      c.toast(n + '번에 저장했어요.');
    }, { aria: n + '번에 저장' });
    function reset() { confirm = false; save.textContent = '저장'; save.setAttribute('aria-label', n + '번에 저장'); }
    save.addEventListener('blur', reset);
    return h('div.pg-slot', {}, h('b', {}, n), title, save, open);
  });
  const fallback = h('input.pg-url', { type: 'text', 'aria-label': '복사할 공유 주소', readonly: true, hidden: true });
  const copy = btn('공유 주소 복사', async () => {
    const url = makeShare(snapshot());
    try {
      await navigator.clipboard.writeText(url);
      if (!c.dead) c.toast('공유 주소를 복사했어요. 제목과 까닭은 빠져요.');
    } catch {
      if (c.dead) return;
      fallback.value = url;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      c.toast('선택된 주소를 직접 복사해 주세요.');
    }
  });
  const link = h('a.pg-download', { hidden: true });
  const progress = h('span.pg-progress', { role: 'status' });
  let version = 0;
  function clear() {
    version++;
    if (link.hasAttribute('href')) URL.revokeObjectURL(link.href);
    link.removeAttribute('href');
    link.hidden = fallback.hidden = true;
    progress.textContent = '';
  }
  const wav = btn('WAV 저장', async () => {
    if (wav.disabled) return;
    const beat = snapshot(), silent = muted();
    if (!ORDER.some(k => !silent[k] && beat.pattern[k].some(Boolean))) {
      c.toast('소리가 나는 칸을 하나 이상 켜 주세요.');
      return;
    }
    clear();
    const current = version;
    wav.disabled = true;
    progress.textContent = '네 번 이어서 만드는 중…';
    try {
      const { pattern, steps, kit, bpm, swing } = beat;
      const blob = await c.audio.render({ pattern, steps, kit, bpm, swing, muted: silent, loops: 4 });
      if (c.dead) return;
      if (current !== version) {
        c.toast('비트가 바뀌었어요. WAV 저장을 다시 눌러 주세요.');
        return;
      }
      link.download = `나만의_비트_${bpm}BPM.wav`;
      link.href = URL.createObjectURL(blob);
      link.textContent = '파일 받기';
      link.hidden = false;
      progress.textContent = '';
      // 터치 기기는 비동기 작업이 끝난 뒤 직접 누를 수 있는 다운로드 링크를 둔다.
      if (navigator.maxTouchPoints) c.toast('‘파일 받기’를 눌러 저장해요.');
      else link.click();
    } catch {
      if (!c.dead) c.toast('파일을 만들지 못했어요. 잠시 뒤에 다시 눌러 주세요.');
    } finally {
      wav.disabled = false;
      progress.textContent = '';
    }
  });
  const el = h('div.pg-files', {}, c.p('이 기기에 자동 저장돼요. 제목에는 이름이나 학번을 쓰지 마세요.', 'hint'),
    rows, c.row(copy, wav, link, progress, fallback),
    c.p('공유 주소에는 모든 줄이, WAV에는 켜 둔 줄만 들어가요.', 'hint'));
  return { el, clear };
}
