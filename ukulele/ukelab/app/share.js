// 공유: 지금 화면(이 곡, 이 코드)이나 첫 화면, 조율기의 QR과 주소. QR은 이 기기에서 그 자리에 만든다. 공개용에만 들어간다.
import { h, s, button, choice, put, show, text } from '../../src/ui/dom.js';

export async function qrOf(app, url) {
  if (!globalThis.UkeQr) await app.loadScript('qrcode.js');
  const { n, d } = globalThis.UkeQr(url);
  return s('svg', { viewBox: `-3 -3 ${n + 6} ${n + 6}`, role: 'img', 'aria-label': 'QR 코드', 'shape-rendering': 'crispEdges' }, s('path', { d }));
}
export function createShare(app, solo) {
  let opener = null, which = 'here', back = 0;
  const pic = h('div', { class: 'share-qr' }), addr = h('p', { class: 'share-url' }), note = h('p', { class: 'sr', role: 'status' });
  const what = choice('공유할 화면', [['here', '이 화면'], ['home', '첫 화면'], ['tuner', '조율기']], 'here', (v) => { which = v; paint(); }, { hideLegend: true });
  const copy = button('주소 복사', { cls: 'main share-copy', onclick: async () => {
    let ok = true; try { await navigator.clipboard.writeText(url()); } catch { ok = false; const r = document.createRange(); r.selectNodeContents(addr); const g = getSelection(); g.removeAllRanges(); g.addRange(r); }
    if (ok) copy.set('복사했어요'); text(note, ok ? '주소를 복사했어요' : '위 주소를 길게 눌러 복사해 주세요'); note.classList.toggle('sr', ok); clearTimeout(back); back = setTimeout(plain, 2500);
  } });
  const plain = () => { clearTimeout(back); copy.set('주소 복사'); text(note, ''); note.classList.add('sr'); };
  const send = button('보내기', { onclick: () => navigator.share({ title: { home: '우쿨랩 · 브라우저로 배우는 우쿨렐레', tuner: '우쿨랩 조율기' }[which] || document.title, url: url() }).catch(() => {}) });
  const card = h('div', { class: 'share-card', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'shareTitle', tabindex: '-1' },
    h('h2', { class: 'share-title', id: 'shareTitle' }, '공유'), pic, h('div', { class: 'share-side' }, what, addr, h('div', { class: 'acts share-acts' }, copy, send, button('닫기', { cls: 'plain', onclick: close })), note));
  const el = h('div', { class: 'share', hidden: true, onclick: (e) => { if (e.target === el) close(); } }, card);
  document.body.append(el); show(send, !!navigator.share);
  el.addEventListener('keydown', (e) => {
    e.stopPropagation(); if (e.key === 'Escape') { close(); return; } if (e.key !== 'Tab') return;
    const f = [...card.querySelectorAll('button, input:checked')].filter((x) => x.getClientRects().length), a = f[0], z = f[f.length - 1], at = document.activeElement;
    if (e.shiftKey ? at === a || at === card : at === z) { e.preventDefault(); (e.shiftKey ? z : a).focus(); }
  });
  const atHome = () => app.screenId === 'home', root = () => new URL('/', location.href).href;
  const url = () => (which === 'home' ? root() : which === 'tuner' ? `${root()}tuner/` : `${root()}${atHome() ? '' : app.here()}`);
  async function paint() {
    const u = url(); let t = u; try { t = decodeURI(u); } catch { /* 깨진 주소는 있는 그대로 */ } plain(); text(addr, t.replace(/^https?:\/\//, ''));
    const x = await qrOf(app, u).catch(() => h('p', { class: 'share-sorry' }, 'QR을 못 만들었어요. 아래 주소를 보내 주세요.')); if (u === url()) put(pic, x);
  }
  // 첫 화면과 조율기에서는 '이 화면'이 곧 그 화면이라 고르는 줄을 접는다
  function open(w, from) {
    opener = from || document.activeElement; which = w || (solo ? 'tuner' : atHome() ? 'home' : 'here'); what.set(which); show(what, !solo && !atHome());
    document.getElementById('app').inert = true; show(el, true); card.focus({ preventScroll: true }); paint();
  }
  function close() { if (el.hidden) return; document.getElementById('app').inert = false; plain(); el.hidden = true; if (opener?.isConnected && opener !== document.body) opener.focus({ preventScroll: true }); }
  addEventListener('hashchange', close);
  return open;
}
