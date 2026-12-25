/* 유튜브: 카드 안에 보이는 플레이어로만 틀고, 재생 시각을 받아 끝에서 멈춘다. 화면을 음악에 맞출 때도 이 시각을 쓴다 */
import { h, mmss } from './util.js';
const live = new Set();
addEventListener('message', (e) => { if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return; let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; } for (const f of live) if (f.frame && f.frame.contentWindow === e.source) f.got(d); });
export function film({ id, start = 0, end = 0, title, by = '', note = '', onplay, ontime, onend, poster = true }) {
  const box = h('div.film', { 'data-id': id }), F = { el: box, frame: null, playing: false, at: 0, stamp: 0, time: () => (F.playing ? F.at + (performance.now() - F.stamp) / 1000 : F.at),
    /* 틀기는 했는데 아직 노래가 안 나옴(광고, 불러오는 중) */ get coming() { return !!F.frame && !F.playing && st !== 0 && st !== 2; }, /* 플레이어가 한 번이라도 대답했나 */ get awake() { return ready; } };
  const face = () => h('button.film-face', { type: 'button', 'aria-label': `${title} 영상 재생`, on: { click: () => F.play() } }, poster && navigator.onLine !== false ? h('img', { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: '', loading: 'lazy' }) : null, h('span.film-go', {}, '▶'), h('span.film-t', {}, h('b', {}, title), by ? h('span', {}, by) : null, h('small', {}, `${mmss(start)}${end ? '–' + mmss(end) : '부터'}`)));
  const cmd = (func, args = []) => { try { F.frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*'); } catch { /* 닫힌 뒤 */ } };
  /* st: 플레이어 상태, on: 노래가 시작됐나. 광고가 나오는 동안은 상태가 -1이고, 그때 오는 시각과 '끝남'은 광고의 것이라 버린다 */
  let hello = 0, over = false, ready = false, hold = false, st = -1, on = false; /* hold: 플레이어가 준비되기 전에 멈추라고 한 것을 기억한다 */
  F.got = (d) => { const i = d.info; if (d.event === 'initialDelivery' || d.event === 'onReady') { clearInterval(hello); ready = true; if (hold) { cmd('pauseVideo'); setTimeout(() => { hold = false; }, 1500); } } if (!i || typeof i !== 'object') return; if (typeof i.playerState === 'number') { st = i.playerState; const p = st === 1; on = p || (on && st !== -1); if (p && hold) { hold = false; cmd('pauseVideo'); return; } if (p) ready = true; if (p !== F.playing) { F.at = F.time(); F.stamp = performance.now(); F.playing = p; if (p) { if (F.at < (end || 1e9) - .3) { over = false; box.classList.remove('fin'); } onplay && onplay(); } } if (st === 0 && on) fin(); } if (typeof i.currentTime === 'number' && on) { F.at = i.currentTime; F.stamp = performance.now(); ontime && ontime(F.at); if (end && F.at >= end - .06 && !over) { cmd('pauseVideo'); fin(); } if (end && F.at < end - 1) over = false; } };
  function fin() { if (over) return; over = true; F.playing = false; box.classList.add('fin'); onend && onend(); }
  F.play = (from) => {
    for (const f of live) if (f !== F) f.stop(); hold = false;
    if (F.frame) { box.classList.remove('fin'); over = false; cmd('seekTo', [from ?? start, true]); cmd('playVideo'); return; }
    ready = on = false; st = -1; F.at = from ?? start; const q = new URLSearchParams({ autoplay: 1, start: Math.floor(from ?? start), playsinline: 1, rel: 0, enablejsapi: 1, cc_load_policy: 0 }); if (/^https?:/.test(location.origin)) q.set('origin', location.origin);
    F.frame = h('iframe', { src: `https://www.youtube-nocookie.com/embed/${id}?${q}`, title, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' });
    box.classList.remove('fin'); box.replaceChildren(F.frame); live.add(F); over = false; const listen = () => { try { F.frame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*'); } catch { /* 준비 전 */ } }; F.frame.onload = listen; clearInterval(hello); let n = 0; hello = setInterval(() => { listen(); if (++n > 40) clearInterval(hello); }, 250);
    if (F.onopen) F.onopen();
  };
  F.pause = () => { if (F.frame) { cmd('pauseVideo'); if (!ready) hold = true; } F.playing = false; };
  F.stop = () => { clearInterval(hello); live.delete(F); F.frame = null; F.playing = false; F.at = start; box.replaceChildren(face()); if (F.onclose) F.onclose(); };
  box.replaceChildren(face()); if (note) F.note = h('p.film-note', {}, note); return F;
}
export const stopFilms = () => { for (const f of [...live]) f.stop(); };
export const pauseFilms = () => { for (const f of live) f.pause(); };
export const filmOn = () => { for (const f of live) if (f.playing) return f; return null; };
