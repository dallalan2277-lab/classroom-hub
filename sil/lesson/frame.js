// 틀: 위쪽 줄과 차례, 수업 모드, 인쇄, QR, 학생이 바뀔 때와 자리를 비울 때. 엔진(js/main.js)이 처음 한 번 불러요
import { $, $$, esc, store } from './ui.js';
import { report, plan, mark, did, stale, LESSON, NOTE } from './submit.js';
import { ORDER } from '../js/order.js';
import { before, modules } from './gate.js';
import { CREDITS } from './credits.js';

const ROOT = document.documentElement, C = window.Classroom, T = !!(C && C.teacher), GUARD = 320;
// 차례에 넣는 줄: 만든 자리만. 프롤로그의 여섯 장면은 한 줄로 묶어요
const rows = () => { const L = [], pro = ORDER.filter((r) => /^프롤로그/.test(r.name) && r.file); if (pro.length) L.push({ ...pro[0], name: '프롤로그', pro: pro.map((r) => r.id) }); return L.concat(ORDER.filter((r) => r.file && !/^프롤로그/.test(r.name))); }; // [S12] 차시 이름은 제출 화면과 같은 것(submit.js의 LESSON)을 써요. '반대쪽 끝'의 답을 차례가 먼저 말하지 않게

export function frame(E) {
  store.load(); const { S } = E, box = $('#index'), acts = ORDER.filter((r) => r.file && r.kind !== 'scene'); let mods = {};
  const D = () => store.d, here = () => (E.c.step ? E.c.step.row.id : '');
  // ---- 차례: 어두운 바탕에 실 한 가닥이 세로로 서고, 지나온 자리마다 그 곡의 색으로 물들어요
  const draw = () => {
    const me = here(), L = rows(); $('.il', box).innerHTML = LESSON.map((l, i) => {
      const R = L.filter((r) => r.lesson === i + 1); if (!R.length) return ''; return `<section><h2><b>${i + 1}차시</b> ${l.slice(4)}</h2><ol>${R.map((r) => {
        const on = r.id === me || (r.pro && r.pro.includes(me)), m = mods[r.id], ok = did(D(), r), col = r.color && r.kind === 'act' ? r.color : before(r) || '#ffedcc', seen = T ? 99 : D().seen[r.id] || 0; // 색은 끝까지 한 자리만 차올라요
        return `<li class="${on ? 'me ' : ''}${ok ? 'did' : ''}" style="--c:${col}"><button type="button" class="ib" data-go="${r.id}"${on ? ' aria-current="step"' : ''}><span>${esc(r.name)}</span>${ok ? `<i>${r.kind === 'send' ? '보냈어요' : '했어요'}</i>` : stale(D(), r) ? '<i>다시 보내 주세요</i>' : on ? '<i>지금 여기</i>' : ''}</button>${m && seen && m.steps.length > 1 ? `<div class="ik">${m.steps.map((s, k) => (k < seen ? `<button type="button" data-go="${r.id}" data-k="${k}">${esc(s.name)}${!T && mark({ D: D() }, r.id, k) ? '<i>했어요</i>' : ''}</button>` : '')).join('')}</div>` : ''}</li>`; }).join('')}</ol></section>`; }).join('');
    $$('[data-go]', box).forEach((b) => { b.onclick = () => { show(false, false); S.unlock(); E.open(b.dataset.go, b.dataset.k != null ? +b.dataset.k : null); }; });
  };
  const btn = $('#btIndex'), app = () => (window.sil && window.sil.app) || null; let back = null;
  const show = (on, ret = true) => {
    if (on === !box.hidden) return; box.hidden = !on; btn.setAttribute('aria-expanded', on); document.body.classList.toggle('list', on); if (on) { E.away(); back = document.activeElement; draw(); lite(); box.scrollTop = 0; const m = $('.me', box); if (m) m.scrollIntoView({ block: 'center' }); $('.x', box).focus({ preventScroll: true }); modules(acts).then((x) => { mods = x; if (!box.hidden) draw(); }); } else if (ret && back && back.isConnected) back.focus({ preventScroll: true });
  };
  btn.onclick = () => show(true); $('.x', box).onclick = () => show(false);
  box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); show(false); return; } if (e.key !== 'Tab') return; const F = $$('button,summary,a', box).filter((x) => x.offsetParent), a = F[0], z = F[F.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } });
  // ---- 시대 장면의 수업 메모(notes.js). 활동의 메모는 활동이 띄워요(host.js). 단추 하나를 나눠 써요
  const bm = $('#btMemo'), strip = $('#strip'), body = document.body; let notes = {}, row = null; const live = () => !!(app() && app().live), noted = T ? import('./notes.js').then((m) => { notes = m.default; if (row) hang(row); }).catch(() => {}) : null;
  const tuck = () => { if (!body.classList.contains('noted')) return; const had = strip.contains(document.activeElement); body.classList.remove('noted'); strip.textContent = strip.style.top = ''; if (had && !bm.hidden) bm.focus({ preventScroll: true }); };
  const hang = (r) => { if (!row || row.id !== r.id) tuck(); row = r; if (!live()) bm.hidden = r.kind !== 'scene' || !notes[r.id]; };
  bm.addEventListener('click', () => { if (live() || !row || !notes[row.id]) return; if (body.classList.contains('noted')) return tuck(); strip.innerHTML = `<p class="memo" tabindex="0">${notes[row.id].map((t, i) => (t ? `<span><b>${NOTE[i]}</b> ${esc(t)}</span>` : '')).join('')}</p><button type="button">닫기</button>`; $('button', strip).onclick = tuck; strip.style.top = `${$('#top').offsetHeight}px`; body.classList.add('noted'); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.hidden) tuck(); });
  // ---- 수업 모드, 인쇄, 출처, 가벼운 화면, 다음 반
  const bb = $('#btBoard'); bb.hidden = !T; bb.onclick = () => { const on = !ROOT.hasAttribute('data-board'); ROOT.toggleAttribute('data-board', on); bb.setAttribute('aria-pressed', on); bb.textContent = on ? '수업 모드 끄기' : '수업 모드'; tuck(); if ($('#strip .memo') && app()) app().strip(); if (on && ROOT.requestFullscreen) ROOT.requestFullscreen().catch(() => {}); if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {}); setTimeout(() => { const A = app(); if (A) A.relay(); E.c.poke(1); }, 80); };
  $('#btPrint').onclick = () => { const go = () => window.print(); if (T) Promise.all([modules(acts), noted]).then(([x]) => { mods = x; go(); }); else go(); };
  if (T) setTimeout(() => modules(acts).then((x) => { mods = x; }).catch(() => {}), 5000); // 자판으로 바로 인쇄해도 메모가 나오게 미리 받아 둬요
  addEventListener('beforeprint', () => { const n = Math.max(1, ...ORDER.map((r) => (D().seen[r.id] && r.lesson) || 0)); $('#print').innerHTML = T ? plan(ORDER.filter((r) => r.file && (mods[r.id] || notes[r.id])).map((r) => ({ name: r.name, lesson: r.lesson, steps: mods[r.id] ? mods[r.id].steps : [{ memo: notes[r.id] }] }))) : report({ D: D(), T }, n); });
  $('#credit2').innerHTML = CREDITS.map(([a, t]) => `<dt>${esc(a)}</dt><dd>${esc(t).replace(/\[([^\]]+)\]\((https:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')}</dd>`).join('');
  const lt = $('#btLite'), lite = () => { let on = false; try { on = app() ? app().lite : localStorage.getItem('sil_lite') === '1'; } catch (e) { /* */ } lt.setAttribute('aria-pressed', on); lt.textContent = on ? '가벼운 화면 끄기' : '가벼운 화면 켜기'; return on; };
  lt.onclick = () => { const on = !lite(); try { localStorage.setItem('sil_lite', on ? '1' : '0'); } catch (e) { /* */ } E.app().then((A) => { A.setLite(on, true); lite(); }).catch(() => {}); };
  const nx = $('#btNext'); nx.hidden = !T; let at = 0; nx.onclick = () => { if (!at) { at = performance.now(); nx.textContent = '한 번 더 누르면 이 기기의 기록을 지우고 처음으로 가요'; setTimeout(() => { at = 0; nx.textContent = '다음 반 준비하기'; }, 7000); return; } if (performance.now() - at < GUARD) return; at = 0; nx.textContent = '다음 반 준비하기'; wipe(); show(false, false); E.open(ORDER[0].id); };
  // ---- 학생. 공용 classroom.js가 학번 창, 자리 비움, 보내기를 맡아요
  const wipe = () => { store.wipe(); if (app()) app().D = store.d; };
  // [S12] 자리 비움 창이 닫히면 자판의 초점을 있던 자리로 돌려줘요. 창은 classroom.js의 것이라 여기서는 닫힌 것만 봐요
  let left = null; document.addEventListener('classroom:away', () => { const a = document.activeElement; if (a && a !== document.body && !a.closest('.cr-veil')) left = a; E.away(); });
  const home = () => { if (!left || $('.cr-veil')) return; const a = left; left = null; if (document.activeElement !== document.body) return; const b = [a, $('#read .next'), $('#lsay h2') && $('#lsay'), $('#hit')].find((e) => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'); if (b) b.focus({ preventScroll: true }); };
  document.addEventListener('classroom:switch', () => { wipe(); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* */ } });
  const chip = () => { const k = $('body > .cr-chip'); if (k) $('#chip').append(k); home(); }; chip(); new MutationObserver(chip).observe(document.body, { childList: true });
  // 엔진이 걸음을 옮길 때마다: 어디까지 왔는지와 끝까지 본 장면을 적어요
  return { show, at(r) { hang(r); if (D().at[0] !== r.id) { D().at = [r.id, 0]; store.save(); } }, done(id) { if (!D().done[id]) { D().done[id] = 1; store.save(); } } };
}
