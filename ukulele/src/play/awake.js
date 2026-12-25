// 연주하는 동안 화면이 저절로 꺼지지 않게 잡아 둔다. 화면이 꺼지면 소리가 멈추고 자리 비움으로 잡힌다.
// 까닭(마이크·박자·귀로 맞추기)마다 켜고 끄며, 하나라도 켜져 있으면 잡고 있는다.
const why = new Set(); let lock = null, asking = false;
export function keepAwake(name, on) {
  if (on) why.add(name); else why.delete(name);
  if (!why.size) { lock?.release().catch(() => {}); lock = null; return; }
  if (lock || asking || !navigator.wakeLock) return;
  asking = true;
  navigator.wakeLock.request('screen').then((w) => { lock = w; w.addEventListener('release', () => { if (lock === w) lock = null; }); if (!why.size) { lock = null; w.release().catch(() => {}); } }).catch(() => {}).finally(() => { asking = false; });
}
