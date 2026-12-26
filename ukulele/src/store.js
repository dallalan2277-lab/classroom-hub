// 이 기기에만 두는 기록(허브로 보내지 않는다). 학생이 바뀌면 지운다.
const KEY = 'ukulele-v2', OLD = 'ukulele-practice-v1';
const base = () => ({ chord: 'C', view: 'front', passed: {}, change: {}, tuned: 0, plucked: false, guided: false, rhythm: { prog: 'basic', pat: 'four', bpm: 70, bars: 1, chords: true, tick: true, custom: ['C', 'Am', 'F', 'G7'] }, song: { speed: 'slow', density: 'one', guide: true } });
let wiped = false, timer = 0;
export const data = base();
try {
  const v = JSON.parse(localStorage.getItem(KEY));
  if (v) { Object.assign(data, v); data.rhythm = { ...base().rhythm, ...v.rhythm }; data.song = { ...base().song, ...v.song }; } else {
    // 예전 판에서 만든 코드 차례와 빠르기는 이어받는다
    const o = JSON.parse(localStorage.getItem(OLD));
    if (o) { if (Array.isArray(o.custom) && o.custom.length) data.rhythm.custom = o.custom.slice(0, 8); if (+o.bpm) data.rhythm.bpm = Math.max(40, Math.min(160, +o.bpm)); if (o.prog === 'custom') data.rhythm.prog = 'custom'; }
  }
} catch { /* 저장을 못 쓰는 기기에서도 연습은 된다 */ }
//#public
// 이 기기에 남은 기록이 하나도 없으면 처음 온 사람이다(첫 화면이 영상을 볼지 한 번 묻는다). 저장이 막힌 기기에서는 올 때마다 묻게 되므로 묻지 않는다
export const fresh = (() => { try { return !localStorage.getItem(KEY) && !localStorage.getItem(OLD); } catch { return false; } })();
//#end
// 공개용: 안내 페이지에 다녀온 뒤 '뒤로'로 옛 화면이 되살아나면 옛 기록이 새 기록을 덮는다. 그때는 다시 읽어 온다(수업용에는 이 길이 없다)
if (!inClassroom) addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
export function save() {
  if (wiped) return;
  clearTimeout(timer);
  timer = setTimeout(() => { if (wiped) return; try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* 가득 찼거나 막힘 */ } }, 150);
}
export function wipe() { wiped = true; clearTimeout(timer); try { localStorage.removeItem(KEY); localStorage.removeItem(OLD); } catch { /* 그대로 */ } }
