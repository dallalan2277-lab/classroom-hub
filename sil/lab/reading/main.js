// 바로크를 배우는 글: 글 넘기기, 시안과 자리 바꾸기, 캐릭터 건드리기, 느린 기기 맞추기
import { PLACES } from './text.js'; import { Stage } from './stage.js'; import { Threads } from './threads.js'; import { Paper } from './paper.js'; import { A, B } from './cast.js'; import { Sound } from '../../js/sound.js';
const $ = (s) => document.querySelector(s), Q = new URLSearchParams(location.search), body = document.body, cv = $('#cv'), mq = matchMedia('(prefers-reduced-motion: reduce)');
const calm = () => Q.has('calm') || mq.matches;
let way = location.hash.includes('b') ? 'b' : 'a', at = Math.max(0, Math.min(2, (parseInt(location.hash.replace(/\D/g, '')) || 1) - 1)), n = 0, far = 0, done = false;
const snd = new Sound('../../'); let stage = null, troupe = null, who = null, level = Q.has('level') ? +Q.get('level') : (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3 ? 1 : 0;
const LV = [{ n: 2800, px: 2 }, { n: 1700, px: 1.25 }, { n: 1000, px: .8 }], port = () => innerWidth / innerHeight < .95;

// ---- 글
const paras = $('#paras'), col = $('#col'), title = $('#title');
function write() {
  const P = PLACES[at]; title.innerHTML = P.title.map((t) => `<span>${t}</span>`).join(' '); document.documentElement.style.setProperty('--th', P.thread); $('#from').textContent = way === 'b' ? P.from : '';
  paras.innerHTML = P.paras.map((p, i) => `<li data-i="${i}">${p.t}</li>`).join('') + `<li class="end" data-i="4"><b>실 한 가닥이 남았어요.</b> 여기서 다음 활동 ‘${P.next}’${/[가-힣]$/.test(P.next) && (P.next.charCodeAt(P.next.length - 1) - 44032) % 28 ? '이' : '가'} 이어져요.</li>`;
  for (const b of document.querySelectorAll('[data-way]')) b.setAttribute('aria-pressed', b.dataset.way === way); for (const b of document.querySelectorAll('[data-at]')) b.setAttribute('aria-pressed', +b.dataset.at === at);
}
function turn(k, quiet) {
  k = Math.max(0, Math.min(4, k)); n = k; far = Math.max(far, k); done = k === 4; body.classList.toggle('done', done); body.dataset.way = way;
  for (const li of paras.children) { const i = +li.dataset.i; li.className = (i === 4 ? 'end ' : '') + (i === n ? 'now' : i <= far && (i < 4) ? 'read' : 'yet'); li.toggleAttribute('aria-hidden', false); if (i === n) li.setAttribute('aria-current', 'true'); else li.removeAttribute('aria-current'); }
  $('#btNext').textContent = done ? (at < 2 ? '다음 자리 보기' : '처음 자리 보기') : n === 3 ? '다음 활동으로' : '다음'; $('#btBack').hidden = n === 0; $('#btBack').textContent = done ? '다시 읽기' : '앞 글';
  place(); cv.setAttribute('aria-label', done ? '실 한 가닥' : '캐릭터 건드리기. ' + PLACES[at].paras[n].pic[way === 'a' ? 0 : 1]); if (!quiet) $('#live').textContent = paras.children[n].textContent;
  if (who) { if (!done) who.say(n); troupe.open(!done); wake(); } pic();
}
// 글이 자리보다 길어지면 읽은 글부터 위로 물러나요
function place() { if (port()) { paras.style.transform = ''; return; } const li = paras.children[n], room = col.clientHeight, need = li.offsetTop + li.offsetHeight; paras.style.transform = `translateY(${-Math.max(0, need - room)}px)`; col.classList.toggle('over', need > room); }
const next = () => { if (done) go(way, (at + 1) % 3); else turn(n + 1); }, back = () => { if (n) turn(done ? 0 : n - 1); };
function go(w, a) { const same = a === at; way = w; at = a; if (!same) { n = 0; far = 0; } try { history.replaceState(null, '', location.pathname + location.search + '#' + way + (at + 1)); } catch (e) { /* 주소를 못 바꾸는 틀 안 */ } write(); summon(); turn(same && !done ? n : 0, true); if (!same) title.focus({ preventScroll: true }); }

// ---- 캐릭터
function summon() {
  if (!stage) return; if (troupe) troupe.free(); size(); const nn = LV[level].n; troupe = way === 'a' ? new Threads(stage, nn) : new Paper(stage, nn); troupe.onready = wake; who = (way === 'a' ? A : B)[PLACES[at].id](nn); troupe.cast(who, PLACES[at].thread, port()); who.say(n); wake();
}
function size() { const w = innerWidth, h = innerHeight, r = Math.min(devicePixelRatio || 1, LV[level].px), W = Math.round(w * r), H = Math.round(h * r); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } if (stage) { if (port()) stage.room(.05, .155, .95, .575); else stage.room(.43, .09, .985, .95); } }
let raf = 0, last = 0, T = 0, busy = 0, slow = 0, count = 0, cost = 0, gap = 16;
const wake = () => { busy = 2.5; if (!raf && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
function frame(now) {
  raf = 0; if (!stage || document.hidden) return; const c = calm(), dt0 = last ? now - last : 16; if (!c) raf = requestAnimationFrame(frame); else if (busy > 0) { busy = 0; }
  // 가만히 숨 쉬는 동안은 1초에 30장이면 충분해요
  // 한 장 짓는 데 품이 많이 드는 기기에서도 30장으로
  if (last && (busy <= 0 || cost > 5.5) && dt0 < 30) return; last = now; const dt = Math.min(.05, dt0 / 1000); busy -= dt; T += dt; const t0 = performance.now(); paint(dt, c); cost += (Math.min(40, performance.now() - t0) - cost) * .12;
  if (!c && Q.get('level') == null) { // 아주 느린 기기는 열 장쯤 보고 곧바로 가장 가볍게, 조금 느린 기기는 천천히 한 단계씩
    if (++count > 3) gap += (Math.min(200, dt0) - gap) * .06; const bad = gap > 62 && count > 12; if ((bad || count > 45 && gap > (busy > 0 && cost <= 5.5 ? 34 : 46)) && level < 2) { level = bad ? 2 : level + 1; count = 0; gap = 16; const p = troupe.p; summon(); troupe.p = p; if (done) troupe.open(false); else troupe.open(true); } }
}
function paint(dt, still) { troupe.step(dt, still ? 0 : T, still); const C = who.cam(port()); stage.look(C); stage.clear(C.bg, Math.min(1, troupe.p * 1.2)); troupe.draw(); name(); }
// 자리 1의 마지막 문단: 훨씬 뒤에야 이름표가 실에 매달려 내려와요
const tagEl = $('#tag'); function name() { const on = !!who.tag && n === 3 && !done; tagEl.classList.toggle('on', on); if (on) { const p = stage.spot(who.tag()); tagEl.style.transform = `translate(${(p[0] * innerWidth).toFixed(1)}px,${(p[1] * innerHeight).toFixed(1)}px)`; } }
function pic() { const s = $('#still'); if (stage) { s.hidden = true; return; } s.hidden = false; s.firstChild.src = `still/${way}${at + 1}${done ? 0 : n + 1}.webp`; }

// ---- 건드리기
let held = null, tapped = 0;
async function touch(e) {
  const u = e.clientX / innerWidth, v = e.clientY / innerHeight; sing(v); if (!stage || calm() || done && troupe.p < .1) return; troupe.strum(u, v, port() ? .10 : .13, .05); who.poke(hitAt(u, v)); wake();
}
// 화면의 점을 캐릭터가 선 평면으로
function hitAt(u, v) { const c = stage.C, a = (u * 2 - 1 - c.shift[0]) / c.f * c.asp, b = (1 - v * 2 - c.shift[1]) / c.f, d = [0, 1, 2].map((i) => c.x[i] * a + c.y[i] * b - c.z[i]), t = (0 - c.eye[2]) / d[2]; return [c.eye[0] + d[0] * t, c.eye[1] + d[1] * t, 0]; }
const NOTES = { when: [50, 57, 62, 66, 69, 74], bass: [38, 42, 45, 50, 54, 57], heart: [43, 50, 55, 58, 62, 67] };
async function sing(v) { try { if (!snd.ready('hf')) { await snd.unlock(); await snd.bank('hf'); } const L = who && who.notes ? who.notes() : NOTES[PLACES[at].id]; snd.play('hf', L[tapped++ % L.length], { v: .42, dur: 1.6 }); } catch (e) { /* 소리 없이도 돼요 */ } }
cv.addEventListener('pointerdown', (e) => { held = e.pointerId; cv.setPointerCapture(e.pointerId); touch(e); });
cv.addEventListener('pointermove', (e) => { if (!stage || calm() || !troupe || held !== null && e.pointerId !== held) return; const u = e.clientX / innerWidth, v = e.clientY / innerHeight; if (troupe.strum(u, v, .045, held === null ? .012 : .035)) busy = Math.max(busy, 1); });
for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, () => { held = null; });
cv.addEventListener('keydown', (e) => { if (e.key !== 'Enter' && e.key !== ' ' || e.repeat) return; e.preventDefault(); e.stopPropagation(); if (stage) { const p = stage.spot(who.spot()); touch({ clientX: p[0] * innerWidth, clientY: p[1] * innerHeight }); } else sing(.5); });

// ---- 넘기기: 단추, 글 누르기, 쓸기, 바퀴, 자판
$('#btNext').onclick = next; $('#btBack').onclick = back; paras.onclick = (e) => { const li = e.target.closest('li.read'); if (li) turn(+li.dataset.i); };
// 빠르게 쓸고 나면 크롬이 바로 다음 누르기를 삼켜서, 쓸기가 화면 밀기로 여겨지지 않게 막아요
addEventListener('touchmove', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
let sw = null; const page = $('#page'); page.addEventListener('pointerdown', (e) => { sw = [e.clientX, e.clientY]; }); page.addEventListener('pointerup', (e) => { if (!sw) return; const x = e.clientX - sw[0], y = e.clientY - sw[1]; sw = null; if (Math.max(Math.abs(x), Math.abs(y)) < 48 || e.target.closest('button')) return; (Math.abs(x) > Math.abs(y) ? x : y) < 0 ? !done && next() : back(); });
let wl = -999; addEventListener('wheel', (e) => { const t = performance.now(); if (Math.abs(e.deltaY) < 8 || t - wl < 650) return; wl = t; e.deltaY > 0 ? !done && next() : back(); }, { passive: true });
addEventListener('keydown', (e) => { if (e.ctrlKey || e.altKey || e.metaKey) return; const k = e.key, b = e.target.closest && e.target.closest('button'); if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ' && !b) { e.preventDefault(); if (!done) next(); } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') { e.preventDefault(); back(); } });
$('#spots').innerHTML = PLACES.map((p, i) => `<button type="button" data-at="${i}">${p.at}</button>`).join(''); $('#lab').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.way) go(b.dataset.way, at); else if (b.dataset.at) go(way, +b.dataset.at); };
$('#btMute').onclick = () => { const m = !snd.muted; snd.mute(m); $('#btMute').setAttribute('aria-pressed', m); $('#btMute').textContent = m ? '소리 켜기' : '소리 끄기'; };
let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { size(); place(); wake(); }, 60); }); document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); else snd.hush(); }); mq.addEventListener && mq.addEventListener('change', wake);
cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stage = null; pic(); }); cv.addEventListener('webglcontextrestored', () => { try { stage = new Stage(cv); summon(); turn(n, true); } catch (x) { stage = null; } });

if (!Q.has('nogl')) try { stage = new Stage(cv); } catch (e) { stage = null; } write(); summon(); turn(Q.has('n') ? +Q.get('n') - 1 : 0, true); (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
window.read = { turn, go, paint, get way() { return way; }, get at() { return at; }, get who() { return who; }, get troupe() { return troupe; }, get level() { return level; }, stage, PLACES, hold() { cancelAnimationFrame(raf); raf = 1; }, run(sec, still) { for (let t = 0; t < sec; t += 1 / 30) { T += 1 / 30; troupe.step(1 / 30, T, still); } const C = who.cam(port()); stage.look(C); stage.clear(C.bg); troupe.draw(); name(); } };
