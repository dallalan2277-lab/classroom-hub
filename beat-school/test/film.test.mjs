import assert from 'node:assert/strict';

// 화면이 없는 곳에서 돌리려고 꼭 쓰는 것만 흉내 낸다
const heard = {}, el = () => ({ className: '', style: { setProperty() {} }, set innerHTML(v) {}, classList: { set: new Set(), add(c) { this.set.add(c); }, remove(c) { this.set.delete(c); } }, attrs: {}, setAttribute(k, v) { this.attrs[k] = v; }, addEventListener() {}, append() {}, replaceChildren() {}, nodeType: 1, contentWindow: { sent: [], postMessage(m) { this.sent.push(JSON.parse(m)); } } });
globalThis.document = { createElement: el, createElementNS: el, createTextNode: () => ({ nodeType: 3 }) };
globalThis.location = { origin: 'http://localhost' };
globalThis.addEventListener = (n, f) => { heard[n] = f; };
Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });
const { film } = await import('../src/film.js');

function open(o = {}) {
  const log = [], F = film({ id: 'x', start: 6, end: 20, title: '노래', ontime: (t) => log.push(t), onplay: () => log.push('play'), onend: () => log.push('end'), ...o });
  F.play();
  const say = (info, event = 'infoDelivery') => heard.message({ origin: 'https://www.youtube-nocookie.com', source: F.frame.contentWindow, data: JSON.stringify({ event, info }) });
  return { F, log, say, asked: () => F.frame.contentWindow.sent.filter((m) => m.event === 'command').map((m) => m.func) };
}
{ // 앞 광고: 광고의 시각이 구간 끝을 넘어도 멈추지 않고, 노래가 나오면 이어진다
  const { F, log, say, asked } = open();
  say({ playerState: 3 }); say({ playerState: -1, currentTime: 0 });
  for (let t = 1; t < 30; t++) say({ currentTime: t });
  assert.deepEqual(log, []); assert.deepEqual(asked(), []);
  assert.equal(F.playing, false); assert.equal(F.coming, true); assert.equal(F.time(), 6);
  say({ playerState: 3 }); say({ playerState: 1 }); assert.ok(Math.abs(F.time() - 6) < .1);
  say({ currentTime: 6.4 }); assert.deepEqual(log, ['play', 6.4]); assert.equal(F.coming, false);
  say({ playerState: 2 }); assert.equal(F.coming, false);
  say({ playerState: 1 }); say({ currentTime: 20 });
  assert.equal(log.at(-1), 'end'); assert.deepEqual(asked(), ['pauseVideo']); F.stop();
}
{ // 광고가 '끝남'을 보내도 노래가 끝난 것이 아니다
  const { F, log, say } = open(); say({ playerState: -1 }); say({ playerState: 0 }); assert.deepEqual(log, []); F.stop();
}
{ // 광고 없이: 준비되자마자 재생
  const { F, log, say } = open(); say({ playerState: 1, currentTime: 6 }, 'initialDelivery'); assert.deepEqual(log, ['play', 6]); assert.equal(F.playing, true); F.stop(); assert.equal(F.coming, false);
}
{ // 다 본 뒤 다시 틀 때 광고가 또 붙는 경우
  const { F, log, say, asked } = open(); say({ playerState: 1, currentTime: 6 }); say({ currentTime: 20 }); F.play();
  say({ playerState: -1 }); say({ currentTime: 25 }); assert.equal(asked().filter((x) => x === 'pauseVideo').length, 1);
  say({ playerState: 1, currentTime: 6 }); assert.equal(log.filter((x) => x === 'end').length, 1); assert.equal(F.playing, true); F.stop();
}
