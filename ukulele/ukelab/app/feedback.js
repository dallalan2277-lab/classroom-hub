// 의견 보내기: 만든 사람의 구글 폼으로 이름 없이 보낸다(송드로워와 같은 폼, 앱 이름으로 구분). 공개용에만 들어간다.
// 보내는 것은 고른 종류, 적은 글, 보던 화면뿐이다. 보안 규칙(_headers)의 connect-src도 이 주소 하나만 연다. 주소를 바꾸면 거기도 함께 바꾼다(check.cjs가 견준다).
import { h, button, choice, show, text } from '../../src/ui/dom.js';
import { infoLink } from '../../src/ui/info.js';

const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf07_5FLrLFPxVUX9WXDc8O0X-5hgqAgqwGP_tSBBcKiPeNvA/formResponse';
const APP = 'entry.1757344239', MSG = 'entry.1903161291', MAX = 500, MIN = 5, REST = 30000;
const KINDS = [['오류', '오류 신고'], ['건의', '이런 기능이 있으면'], ['한마디', '그냥 한마디']];

function createFeedback(app) {
  let opener = null, kind = '한마디', busy = false, sentAt = -REST, down = null;
  const pick = choice('의견 종류', KINDS, kind, (v) => { kind = v; }, { hideLegend: true });
  const count = h('span', { class: 'fb-count' }), note = h('p', { class: 'fb-note', role: 'status' });
  const msg = h('textarea', { id: 'fbMsg', rows: 5, maxlength: MAX, 'aria-describedby': 'fbCare', placeholder: '오류라면 어느 화면에서 무엇을 눌렀는지 적어 주세요.', oninput: () => { tally(); text(note, ''); } });
  const tally = () => text(count, `${msg.value.length}/${MAX}`);
  const send = button('보내기', { cls: 'main', onclick: submit }), shut = button('닫기', { cls: 'plain', onclick: close });
  const form = h('div', {}, h('p', { class: 'fb-lead' }, '이름 없이 만든 사람에게만 전해져요. 답장은 보낼 수 없어요.'), pick,
    h('label', { class: 'sr', for: 'fbMsg' }, '보낼 내용'), msg, h('p', { class: 'fb-care' }, h('span', { id: 'fbCare' }, '이름, 학교, 연락처는 적지 마세요. 지금 보던 화면의 주소도 함께 보내요.'), count));
  const card = h('div', { class: 'share-card fb-card', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'fbTitle', tabindex: '-1' }, h('h2', { class: 'share-title', id: 'fbTitle' }, '의견 보내기'), form, note, h('div', { class: 'acts share-acts' }, send, shut));
  // 글을 끌어 고르다가 창 밖에서 손을 떼도 닫히지 않게, 누른 자리와 뗀 자리가 모두 바깥일 때만 닫는다
  const el = h('div', { class: 'share', hidden: true, onpointerdown: (e) => { down = e.target; }, onclick: (e) => { if (e.target === el && down === el) close(); } }, card);
  document.body.append(el);
  el.addEventListener('keydown', (e) => {
    e.stopPropagation(); if (e.key === 'Escape') { close(); return; } if (e.key !== 'Tab') return;
    const f = [...card.querySelectorAll('button:not(:disabled), textarea, input:checked')].filter((x) => x.getClientRects().length), a = f[0], z = f[f.length - 1], at = document.activeElement;
    if (e.shiftKey ? at === a || at === card : at === z) { e.preventDefault(); (e.shiftKey ? z : a).focus(); }
  });
  function where() { const u = app.solo ? 'tuner/' : app.here() || '#home'; try { return decodeURIComponent(u); } catch { return u; } }
  async function submit() {
    if (busy) return;
    const t = msg.value.trim();
    if (t.length < MIN) { text(note, `${MIN}글자 이상 적어 주세요.`); msg.focus(); return; }
    if (performance.now() - sentAt < REST) { text(note, '방금 보냈어요. 30초 뒤에 다시 보내 주세요.'); return; }
    busy = true; send.set('보내는 중'); text(note, '');
    const stop = new AbortController(), late = setTimeout(() => stop.abort(), 15000);
    try {
      // 구글 폼은 답을 읽게 해 주지 않아, 전해진 것까지만 안다. 쿠키는 보내지 않는다
      await fetch(FORM, { method: 'POST', mode: 'no-cors', credentials: 'omit', signal: stop.signal, body: new URLSearchParams({ [APP]: '우쿨랩 (UkeLab)', [MSG]: `[${kind}] ${t}\n(화면: ${where()})` }) });
      sentAt = performance.now(); msg.value = ''; tally(); text(note, '보냈어요. 고마워요!'); shut.focus({ preventScroll: true }); show(form, false); show(send, false);
    } catch { text(note, '보내지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요. 학교 인터넷에서는 막혀 있을 수도 있어요.'); }
    clearTimeout(late); busy = false; send.set('보내기');
  }
  function open(from) {
    opener = from; if (!busy) { show(form, true); show(send, true); text(note, ''); } tally();      // 쓰다가 닫은 글은 그대로 남아 있다
    document.getElementById('app').inert = true; show(el, true); card.focus({ preventScroll: true });
  }
  function close() { if (el.hidden) return; document.getElementById('app').inert = false; el.hidden = true; if (opener?.isConnected) opener.focus({ preventScroll: true }); }
  addEventListener('hashchange', close);
  return open;
}

// 어느 화면에서나 맨 아래에 놓이는 줄: 의견 보내기 · 이용 안내와 개인정보
export function createFoot(app) {
  const open = createFeedback(app);
  return h('div', { class: 'foot' }, h('button', { type: 'button', class: 'info-link', onclick: (e) => open(e.currentTarget) }, '의견 보내기'), infoLink());
}
