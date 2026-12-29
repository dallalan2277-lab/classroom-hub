// 결 — 줄을 당기면 화음이 바뀌고, 그 위에 그은 멜로디가 함께 움직인다.
import * as M from './music.js';
import * as E from './edit.js';
import * as Say from './say.js';
import * as P from './panel.js';
import { Field, INKS, PAPER } from './field.js';
import { Ink } from './ink.js';
import { hands, over } from './hand.js';
import { Sound, wav, SETS, KO } from './sound.js';
import { Store, clean, pack, unpack } from './store.js';
import { ideas, diff } from './ideas.js';
import { SONGS } from './songs.js';
import { midiFile, musicXML } from './out.js';
import { poster } from './poster.js';
import { lesson } from './lesson.js';
import { Fly } from './fly.js';

const $ = P.$, Q = new URLSearchParams(location.search), T = M.TICKS;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const A = window.gyeol = { tool: 'pull', scope: 'flow', voice: 0, sel: null, focus: null, hover: null, act: null, idea: null, ab: false, keys: false, cur: null, was: false, opt: { names: false }, songs: SONGS, lite: Q.has('lite'), view: { t0: 0, t1: 128, y0: -9.4, y1: 15 } };
A.store = new Store(); A.sound = new Sound('./'); A.sound.lite = A.lite;
A.field = new Field($('#field'), { force2d: Q.has('2d') }); A.field.view = A.view; A.ink = new Ink($('#ink'), A); A.calm = () => calm.matches; A.field.onfresh = () => A.wake();

/* ---------- 한 장씩 그리기: 바뀐 것이 없으면 쉰다 ---------- */
let raf = 0, before = 0, slow = 0;
A.wake = () => { if (!raf) { raf = requestAnimationFrame(frame); } };
function frame(now) {
  raf = 0; const raw = before ? (now - before) / 1000 : .016, dt = Math.min(.05, raw); before = now; const S = A.sound, F = A.field; if (A.act) A.work();
  if (S.playing || F.moving || A.act) { slow = raw > .045 ? slow + 1 : Math.max(0, slow - .5); if (slow > 14 && F.dpr > 1) { slow = 0; A.lite = true; size(); } } else before = 0;
  F.step(dt); const head = S.playing || S.q.length ? S.head() : null, v = A.view;
  if (A.fly && A.fly.on) { A.fly.draw(now / 1000, head); if (S.playing || S.q.length) A.wake(); return; }
  if (head != null && S.playing && A.song.bars * M.barTicks(A.song) > v.t1 - v.t0 + 1 && !A.act && !A.mapping && (S.till == null || !A.manualView)) follow(head);
  if (A.glide != null) { const d = A.glide - v.t0, w = v.t1 - v.t0; if (Math.abs(d) < .2 || calm.matches) { v.t0 = A.glide; A.glide = null; } else v.t0 += d * Math.min(1, dt * 9); v.t1 = v.t0 + w; P.place(A); F.dirty = true; }
  F.playT = head == null ? -99 : head; const amp = S.playing && !calm.matches && F.gl && !A.lite ? 1 : 0; if (amp !== F.amp || amp) { F.amp = amp; F.dirty = true; } if (F.dirty || F.up) F.draw(now / 1000);
  A.ink.draw(head); if (S.playing || F.moving || A.act || A.glide != null || S.q.length) A.wake(); else before = 0;
}
function follow(h) { const v = A.view, bt = M.barTicks(A.song), w = v.t1 - v.t0, goal = A.glide == null ? v.t0 : A.glide; if (h >= goal + w - bt * .5 || h < goal) A.glide = M.clamp(Math.floor(h / bt) * bt, 0, Math.max(0, A.comp.end - w)); }
A.jump = t => { A.reveal(t); if (A.glide != null) { const v = A.view, w = v.t1 - v.t0; v.t0 = A.glide; v.t1 = A.glide + w; A.glide = null; A.field.dirty = true; P.place(A); } };   // 미끄러지지 않고 바로
A.reveal = t => { const v = A.view, bt = M.barTicks(A.song), w = v.t1 - v.t0; if (t < v.t0 || t >= v.t1 - 1) { A.glide = M.clamp(Math.floor(t / bt) * bt - (t < v.t0 ? 0 : w - bt), 0, Math.max(0, A.comp.end - w)); A.wake(); } };
A.resize = () => size();
function size() {
  if (A.act && A.drop) A.drop();
  const r = $('#stage').getBoundingClientRect(); if (!r.width || !r.height) return; let d = Math.min(A.lite ? 1 : 2, devicePixelRatio || 1); if (r.width * r.height * d * d > 2.6e6) d = Math.max(1, Math.sqrt(2.6e6 / (r.width * r.height)));
  A.field.size(r.width, r.height, d); A.ink.size(r.width, r.height, Math.min(2, devicePixelRatio || 1)); frameView(r); A.wake();
}
function frameView(r) { const s = A.song; if (!s) return; const bt = M.barTicks(s), n = Math.min(s.bars, r.width < 620 ? 3 : r.width < 900 ? 4 : r.width < 1500 ? 8 : s.bars <= 12 ? 12 : 8), v = A.view, a = Math.min(v.t0, Math.max(0, (s.bars - n) * bt)); v.t0 = Math.max(0, Math.round(a / bt) * bt); v.t1 = v.t0 + n * bt; const low = r.height < 330; v.y0 = low ? -8 : -9.4; v.y1 = low ? 13.4 : 15; A.glide = null; P.place(A); more(); }
const more = () => { const v = A.view; document.body.classList.toggle('long', A.comp && v.t1 - v.t0 < A.comp.end - .5); };

/* ---------- 곡을 보여 주기 · 남기기 ---------- */
A.show = (s, still) => { const len = A.song && (A.song.bars !== s.bars || A.song.beats !== s.beats); A.song = s; A.comp = M.compile(s); { const n = A.comp.G.sp.length - 1; if (A.focus && A.focus.span > n) A.focus = { ...A.focus, span: n }; if (A.hover && A.hover.span > n) A.hover = null; if (!s.parts[A.sel]) A.sel = A.pick = null; if (A.cur && A.cur.t >= A.comp.end) A.cur.t = 0; } A.sound.set(s, A.comp); if (!A.act && A.sound.ctx && !A.sound.loaded(s)) A.sound.ready(s); A.field.set(s, A.comp, still || calm.matches); if (len) frameView($('#stage').getBoundingClientRect()); A.wake(); if (!A.act) A.refresh(); else { clearTimeout(A.rt); A.rt = setTimeout(() => P.cells(A), 60); } };
const under = s => JSON.stringify([s.h, s.feel, s.drum, s.band]);                            // 멜로디 말고 반주에 들리는 것
A.commit = (s, say, part) => { E.gc(s); const sel = A.sel; A.base = null; if (A.sound.mute.pad && under(s) !== under(A.store.song)) full(); if (A.store.commit(s, say || (part ? lineSay(s, part, true) : '고쳤어요'))) A.edits = (A.edits || 0) + 1; A.show(s); A.sel = sel != null && s.parts[sel] ? sel : null; const told = say || (part ? lineSay(s, part) : ''); A.say(A.store.none && !A.warned ? `${told} 이 기기에는 저장되지 않아요. 끝내기 전에 ‘내보내기’에서 주소로 남겨 두세요.` : told); if (A.store.none) A.warned = true; A.invite = null; A.refresh(); };
const full = () => { A.sound.mute = {}; $('[data-do=solo]').setAttribute('aria-pressed', false); };   // 멜로디만 듣기를 끈다
const lineSay = (s, p, short) => {
  if (A.lesson.exam) return Say.location(s, p.t) + ' · ' + (p.v ? '둘째' : '첫째') + ' 목소리 멜로디 조각';
  const c = M.compile(s), t = Say.line(c.lead[p.v], p, s.mode, c.G); return short ? `${Math.floor(p.t / M.barTicks(s)) + 1}마디 멜로디: ${t.split(' · ')[0]}` : t; };
A.say = t => { const e = $('#say'); if (t != null) { e.textContent = e.title = t; A.live(t); } }; let lt = 0; A.live = t => { clearTimeout(lt); $('#live').textContent = ''; lt = setTimeout(() => { $('#live').textContent = t; }, 120); };   // 비웠다 채워야 같은 말도 다시 읽는다
A.sayCell = () => { const f = A.focus; if (!f) return; const S = A.comp.G.sp[f.span], w = M.solName(M.at3(A.comp.G.b[f.span], f.j), S.c, A.song.mode); A.say(`${S.bar + 1}마디${S.half ? ' 뒤쪽' : ''} ${Say.cell(S.c, A.song.mode)}. 잡은 줄: ${w}`); };
A.refresh = () => { if (pop && /rhythm|shape/.test(pop.name) && !A.song.parts[A.sel]) closePop(); P.cells(A); P.parts(A); P.place(A); P.strip(A); const st = A.store; $('[data-do=undo]').disabled = !st.can(-1); $('[data-do=redo]').disabled = !st.can(1); const ab = $('[data-do=ab]'); ab.disabled = !st.can(-1) && !A.ab; ab.setAttribute('aria-pressed', !!A.ab); if (document.activeElement !== $('#title')) $('#title').value = A.song.title || ''; document.body.dataset.tool = A.tool; for (const b of document.querySelectorAll('.tools button')) b.setAttribute('aria-pressed', b.dataset.v === A.tool); more(); cue(); A.lesson?.render(); A.wake(); };
// 띠가 화면보다 길면 이어지는 쪽 끝을 흐리게 해 더 있음을 알린다
function cue() { const e = $('#acts'), r = e.scrollWidth - e.clientWidth; e.classList.toggle('l', e.scrollLeft > 4); e.classList.toggle('r', r - e.scrollLeft > 4); }
$('#acts').addEventListener('scroll', cue, { passive: true });

/* ---------- 듣기 ---------- */
let touched = 0; A.touch = () => { touched = performance.now(); A.wraps = 0; const S = A.sound; return S.unlock().then(on => (on ? S.ready(A.song).then(() => { A.wake(); return true; }) : false)); };
A.freeze = () => { A.was = A.sound.playing && A.sound.till == null; A.base = A.comp; if (A.sound.playing || A.sound.q.length) A.sound.stop(.07); };
const barOf = t => Math.floor(t / M.barTicks(A.song)) * M.barTicks(A.song);
A.resume = t => { if (!A.was) return; A.was = false; A.sound.play(t == null ? A.sound.pos : Math.max(0, barOf(t) - M.barTicks(A.song))); };
// 바꾼 곳을 앞뒤와 함께 들려준다. 흐르던 중이었으면 한 마디 앞에서부터 계속 흐른다
A.hear = async (t0, t1, short) => { A.manualView = false; const n = A.hn = (A.hn || 0) + 1; if (!A.sound.loaded()) await A.touch(); if (n !== A.hn || A.act || !A.sound.on) return; if (A.was) { A.resume(t0); return; } if (A.sound.playing && A.sound.till == null) return; const bt = M.barTicks(A.song); A.sound.play(short ? t0 : Math.max(0, barOf(t0) - bt), Math.min(A.comp.end, short ? t1 : Math.ceil(t1 / bt) * bt + (t1 < A.comp.end ? bt / 2 : 0))); };
A.poke = (t, v) => { const z = A.comp.G.at(t), n = A.comp.lead[v].find(n => n.t <= t && t < n.t + n.d); if (n) A.note(n.m, v, z); if (A.was) A.resume(t); };
A.note = async (m, v = A.voice, z) => { const S = A.sound, n = A.hn = (A.hn || 0) + 1; if (!S.loaded()) await A.touch(); if (n !== A.hn || S.playing || A.act) return; if (z) S.chord(z.p, z.c); S.tone(m, v); clearTimeout(A.nt); A.nt = setTimeout(() => { if (!A.act) S.release(.3); }, 420); };
A.tick = () => { if (navigator.vibrate && !calm.matches) try { navigator.vibrate(6); } catch (e) { /* 떨림이 없는 기기 */ } };
A.leaveAB = () => { A.mark = null; if (A.ab) { A.ab = false; A.show(A.store.song); } if (A.idea) dropIdea(true); };
const face = () => { const on = A.sound.playing && A.sound.till == null, b = $('#play'); b.classList.toggle('on', on || !!A.wait); b.toggleAttribute('aria-busy', !!A.wait); b.lastElementChild.textContent = A.wait ? '소리 받는 중' : on ? '멈춤' : '들어 보기'; };
A.sound.addEventListener('state', () => { face(); A.wake(); });
A.sound.addEventListener('wrap', () => { if (++A.wraps >= 4) { A.sound.stop(1.2); A.say('네 번 돌고 쉬어요. 다시 들으려면 ‘들어 보기’를 누르세요.'); } });
A.sound.addEventListener('halt', () => { if (A.sound.playing) A.sound.stop(); });
A.sound.addEventListener('lost', () => missing());
document.addEventListener('visibilitychange', () => { if (!document.hidden) { A.field.dirty = true; A.wake(); } else if (A.act) A.drop(); else if (A.sound.playing) A.sound.stop(.1); });

/* ---------- 단추 ---------- */
const edit = (f, say, hear = true) => { A.leaveAB(); const s = E.copy(A.song), p = A.sel != null ? s.parts[A.sel] : null, r = f(s, p); if (r === false) return false; E.gc(s); if (p) A.sel = s.parts.includes(p) ? s.parts.indexOf(p) : null; const t = typeof say === 'function' ? say(r, s, p) : say; A.commit(s, t, t ? null : p); if (hear && !A.sound.playing) { if (p && s.parts.includes(p)) A.hear(p.t, E.endOf(s, p)); else if (A.focus && A.tool === 'pull') { const S = A.comp.G.sp[M.clamp(A.focus.span, 0, A.comp.G.sp.length - 1)]; A.hear(S.t0, S.t1); } } return true; };
const many = (s, p) => { const n = s.parts.includes(p) ? s.parts.filter(q => q.m === p.m).length : 1; return n > 1 ? ` 이 조각이 나오는 ${n}곳이 함께 바뀌었어요.` : ''; }, refill = () => { if (pop) fillPop(); };
const HELP = { pull: '옆 화살표로 마디를 고르고 위아래 화살표로 당겨요. 시프트를 함께 누르면 다른 줄을 고르거나, 줄을 일찍·늦게 오게 해요.', draw: '화살표로 자리를 고르고 엔터로 음을 놓아요. 시프트와 옆 화살표는 길이, 시프트와 엔터는 놓인 음 고르기, 딜리트는 지우기예요.', breath: '옆 화살표로 박을 고르고, 위아래 화살표로 세게 하거나 여리게 해요.' };
A.help = () => HELP[A.tool];
const setTool = t => { if (t !== 'draw' || A.tool === 'draw') A.sel = A.pick = null; A.tool = t; closePop(); if (t !== 'pull') A.hover = null; if (t === 'draw' || t === 'breath') A.cur = A.cur || { t: Math.floor(A.view.t0), d: T, y: 0 }; A.say({ pull: '한 줄을 잡아 위나 아래로 당겨 보세요. 자리가 바뀐 줄은 옆으로 당기면 그 줄만 늦게 와요.', draw: A.song.parts.length ? '선을 잡아당기면 휘어요. 빈 곳에 그으면 새 멜로디가 생겨요.' : '결 위에 선을 그어 보세요. 그은 대로 악기가 따라 불러요. 톡 누르면 음 하나가 놓여요.', breath: '위쪽 끝을 바깥으로 밀면 커지고, 안으로 밀면 작아져요.' }[t]); A.refresh(); };
const first = () => barOf((A.glide == null ? A.view.t0 : A.glide) + .5);                    // 언제나 지금 보이는 첫 마디부터 들려준다
let pop = null, tapTo = 0; function closePop() { if (!pop) return; $('#pop').hidden = true; clearTimeout(tapTo); const b = opener(), lost = $('#pop').contains(document.activeElement) || (A.keys && document.activeElement === document.body); if (b) b.setAttribute('aria-expanded', 'false'); pop = null; if (lost) (b || $('#ink')).focus({ preventScroll: true }); }
const opener = () => (pop ? (pop.btn && pop.btn.isConnected ? pop.btn : (pop.btn = $(`[data-do=pop][data-v=${pop.name}]`))) : null);   // 띠를 다시 그려도 창을 연 단추를 찾는다
function openPop(name, btn) { if (pop && pop.name === name) { closePop(); return; } closePop(); const e = $('#pop'); pop = { name, btn }; fillPop(); e.hidden = false; if (btn) btn.setAttribute('aria-expanded', 'true'); placePop(); const f = e.querySelector('button,input'); if (f && A.keys) f.focus(); }
function fillPop() { const e = $('#pop'), y = e.scrollTop, f = document.activeElement && e.contains(document.activeElement) ? [document.activeElement.dataset.do, document.activeElement.dataset.v, document.activeElement.id] : null; e.innerHTML = P.POPS[pop.name](A) + '<button type="button" class="x" data-do="close">닫기</button>'; const h = e.querySelector('h2'); if (h) e.setAttribute('aria-label', h.textContent); e.scrollTop = y; if (f) { const b = [...e.querySelectorAll('button,input')].find(x => (f[2] && x.id === f[2]) || (x.dataset.do === f[0] && x.dataset.v === f[1])); if (b) b.focus(); } if (pop.name === 'rhythm') tapPad(); }
function placePop() { const e = $('#pop'), b = opener() ? pop.btn.getBoundingClientRect() : { left: innerWidth / 2, right: innerWidth / 2, top: innerHeight / 2, bottom: innerHeight / 2 }, w = e.offsetWidth, up = b.top > innerHeight / 2; e.style.left = M.clamp((b.left + b.right) / 2 - w / 2, 10, innerWidth - w - 10) + 'px'; e.style.top = up ? 'auto' : b.bottom + 8 + 'px'; e.style.bottom = up ? innerHeight - b.top + 8 + 'px' : 'auto'; e.style.maxHeight = (up ? b.top : innerHeight - b.bottom) - 18 + 'px'; }
let ideaN = 0; const dropIdea = quiet => { A.idea = A.mark = null; A.show(A.store.song); if (!quiet) { A.say('원래 곡으로 돌아왔어요.'); A.refresh(); } };
const showIdea = () => { const L = A.idea.list, x = L[ideaN % L.length]; A.mark = diff(A.store.song, x.song); A.show(x.song); const t = A.mark && A.mark.length ? A.mark[0][0] : 0, bt = M.barTicks(x.song); A.reveal(t); A.say(`${x.ask} ${x.why}`); A.refresh(); if (!A.sound.playing) A.hear(Math.max(0, Math.floor(t / bt) * bt - bt), A.comp.end, true); };
function flat(k) { const n = A.comp.G.sp.length; A.focus = { span: M.clamp(k, 0, n - 1), j: A.focus ? A.focus.j : 0 }; }
// 마디를 고르는 일과 도구를 바꾸는 일을 구분한다. 화음 도구로 바꾸면 고른 마디를 그대로 쓴다.
function chooseBar(k, activate) {
  flat(k);
  const s = A.comp.G.sp[A.focus.span], draw = A.tool === 'draw';
  A.manualView = true;
  A.jump(s.t0);
  if (A.tool !== 'pull') {
    A.sel = A.pick = null; A.hold = false;
    A.cur = { d: T, y: 0, ...A.cur, t: s.t0 };
  }
  A.refresh();
  if (A.tool === 'pull') A.sayCell();
  else {
    if (activate && A.keys) $('#ink').focus({ preventScroll: true });
    const place = (s.bar + 1) + '마디' + (s.half ? ' 뒤쪽' : '');
    A.say(place + ' · ' + (draw ? '멜로디 긋기' : '셈여림') + ' 중이에요. 화음은 ‘결 당기기’로 바꿔요.');
  }
  if (activate && (!A.sound.playing || A.sound.till != null)) A.hear(s.t0, s.t1, true);
}
A.do = {
  tool: v => setTool(v), play: async () => { if (A.sound.playing && A.sound.till == null) { A.sound.stop(); return; } const n = A.hn = (A.hn || 0) + 1; if (A.wait) { A.wait = 0; face(); A.say('듣기를 그만두었어요.'); return; } if (!A.sound.loaded()) { const to = setTimeout(() => { if (n === A.hn) { A.wait = n; face(); A.say('악기 소리를 받고 있어요. 다 받으면 바로 들려줄게요.'); } }, 250); await A.touch(); clearTimeout(to); const told = A.wait; A.wait = 0; face(); if (n !== A.hn || A.act) return; if (told) A.say(''); } else A.wraps = 0; if (!A.sound.on) { A.say('소리가 아직 켜지지 않았어요. 한 번 더 눌러 주세요.'); return; } A.sound.play(first()); },
  undo: () => { A.leaveAB(); const s = A.store.go(-1); if (s) { A.sel = null; A.show(s); A.say('되돌렸어요.'); if (pop) fillPop(); } }, redo: () => { A.leaveAB(); const s = A.store.go(1); if (s) { A.sel = null; A.show(s); A.say('다시 했어요.'); if (pop) fillPop(); } },
  ab: async () => { if (A.idea) dropIdea(true); if (A.ab) { A.ab = false; A.mark = null; A.show(A.store.song); A.say('바꾼 뒤예요.'); } else if (A.store.can(-1)) { A.ab = true; A.sel = null; { const o = JSON.parse(A.store.log[A.store.i - 1].j); A.mark = diff(A.store.song, o); A.show(o); } A.say('바꾸기 전이에요. 한 번 더 누르면 바꾼 뒤로 돌아와요.'); } A.refresh(); if (!A.sound.playing || A.sound.till != null) { await A.touch(); const m = A.mark && A.mark[0]; if (m) A.reveal(m[0]); A.sound.play(m ? Math.max(0, barOf(m[0]) - M.barTicks(A.song)) : first()); } },
  pop: (v, b) => openPop(v, b), close: () => closePop(),
  cell: v => chooseBar(+v, true),
  scope: v => { A.scope = v; A.say({ flow: '한 줄을 당기면 이웃 줄이 가장 조금 움직여 새 화음이 돼요.', one: '잡은 줄만 움직여요. 나머지 두 줄은 그대로 있어요.', all: '세 줄이 함께 움직여요. 옆으로 당기면 바뀌는 줄이 하나씩 차례로 와요.' }[v]); A.refresh(); }, strand: v => { const i = +v; A.focus.j = { 1: -2, 2: -1, 0: 0 }[i]; A.sayCell(); A.refresh(); },
  pull: v => { const f = A.focus || (A.focus = { span: 0, j: 0 }), c0 = E.getCell(A.song, f.span), S = A.comp.G.sp[f.span]; let c; if (A.scope === 'all') { const h = c0.h + 3 * v; c = h < M.H_MIN || h > M.H_MAX ? null : { h }; } else { const now = M.strandAt(c0, f.j); c = (A.scope === 'one' ? M.pullOne : M.pull)(c0, f.j, now + +v); } if (!c) { A.say('이쪽으로는 더 당길 수 없어요.'); return; } edit(s => { E.setCell(s, f.span, c); }, Say.pulled(c0, c, S.bar, A.song.mode, S.half)); },
  late: v => { const f = A.focus; if (!f || !f.span) return; const i = M.mod(f.j, 3), S = A.comp.G.sp[f.span], P0 = A.comp.G.b[f.span - 1], N = A.comp.G.b[f.span]; if (A.scope !== 'all' && P0[i] === N[i]) { A.say('이 줄은 앞 화음과 자리가 같아요. 자리가 바뀌는 줄만 늦거나 일찍 올 수 있어요.'); return; } const l0 = A.scope === 'all' ? Math.max(...(S.c.late || [0]), 0) + Math.min(...(S.c.late || [0]), 0) : (S.c.late || [0, 0, 0])[i], l = l0 + 2 * v; const ok = edit(s => E.setLate(s, f.span, i, l, A.scope === 'all'), (r, s) => `${S.bar + 1}마디: ${Say.late(A.comp.G.sp[f.span - 1].c, E.getCell(s, f.span), s.mode, A.lesson.exam)}`); if (!ok) A.say(Math.abs(l) > 2 ? '더 늦추거나 당길 수 없어요.' : '이 줄의 때만 옮기면 옆 줄과 엇갈려요. 다른 줄을 골라 해 보세요.'); },
  split: () => { const S = A.comp.G.sp[A.focus.span], b = S.bar, two = A.song.h[b].length === 2; edit(s => (two ? E.merge(s, b) : E.split(s, b)), two ? `${b + 1}마디를 다시 하나로 합쳤어요.` : `${b + 1}마디를 둘로 나눴어요. 앞쪽과 뒤쪽에 다른 화음을 둘 수 있어요.`, false); A.focus.span = Math.min(A.focus.span, A.comp.G.sp.length - 1); if (two) flat(A.comp.G.sp.findIndex(x => x.bar === b)); A.refresh(); },
  bass: () => { const k = A.focus.span; edit(s => { const c = E.getCell(s, k), L = [...new Set([M.rootOf(c.h), ...M.chordTones({ h: c.h })])].sort((a, b) => M.mod(a - M.rootOf(c.h), 7) - M.mod(b - M.rootOf(c.h), 7)), i = L.indexOf(M.bassPc(c)), n = L[(i + 1) % 3]; const q = { ...c }; if (n === M.rootOf(c.h)) delete q.b; else q.b = n; E.setCell(s, k, q); }, (r, s) => { const c = E.getCell(s, k); return `${A.comp.G.sp[k].bar + 1}마디 베이스가 ${M.solName(M.bassPc(c), c, s.mode)}${c.b == null ? ' (밑음)' : '. 같은 화음도 바닥이 달라지면 느낌이 달라져요(자리바꿈)'}`; }); },
  part: v => { if (A.tool !== 'draw') { A.tool = 'draw'; } A.sel = A.sel === +v ? null : +v; A.hold = true; A.pick = null; const p = A.song.parts[A.sel]; if (p) { A.reveal(p.t); A.say(lineSay(A.song, p)); if (!A.sound.playing) A.hear(p.t, E.endOf(A.song, p), true); } A.refresh(); },
  shift: v => edit((s, p) => E.move(s, p, p.t, M.clamp((p.dy || 0) + +v, -14, 14))), slide: v => edit((s, p) => E.move(s, p, p.t + 2 * v, p.dy || 0), (r, s, p) => `${Math.floor(p.t / M.barTicks(s)) + 1}마디 ${Say.when(p.t, s)}에서 시작해요.${over(E.covered(A.song, s, A.song.parts[A.sel]))}`), echo: () => { let q = null; if (!edit((s, p) => { q = E.again(s, p); if (!q) return false; }, (r, s, p) => `${Math.floor(q.t / M.barTicks(s)) + 1}마디에 한 번 더 놓았어요. ${A.lesson.exam ? '' : Say.echoed(M.compile(s), p, [q])}`, false)) A.say('뒤에 빈자리가 없어요. ‘곡의 틀’에서 길이를 늘리거나 다른 조각을 지워 보세요.'); else { A.sel = A.song.parts.findIndex(p => p.t === q.t && p.v === q.v); A.refresh(); A.hear(q.t, E.endOf(A.song, A.song.parts[A.sel])); } },
  erase: () => { const n = P.picked(A); if (!n) return; edit((s, p) => { E.hush(s, p, n.t, n.t + n.d); }, (r, s, p) => `음 하나를 지웠어요. 그 자리는 쉼이 돼요.${many(s, p)}`, false); A.pick = null; A.refresh(); if (A.song.parts[A.sel]) A.hear(A.song.parts[A.sel].t, E.endOf(A.song, A.song.parts[A.sel])); },
  bend: v => { const n = P.picked(A); if (!n) return; let x = null; if (!edit((s, p) => { x = E.nudge(s, p, n, +v); if (!x) return false; }, (r, s, p) => `${M.solAt(n.s, A.comp.G.at(n.t), s.mode)}에서 ${Say.ro(M.solAt(x.s, new M.Ground(s).at(x.t), s.mode))} 옮겼어요.${many(s, p)}`)) A.say('이 음은 이쪽으로 더 옮길 수 없어요.'); },
  cut: () => { const n = P.picked(A); if (!n) return; const j = P.joint(A, n), at = M.clamp(Math.round(A.pick.at / 2) * 2, n.t + 2, n.t + n.d - 2); if (!edit((s, p) => E.cutAt(s, p, j ? n.t : at), (r, s, p) => (j ? '앞 음과 이어서 하나로 길게 소리 내요.' : '그 자리에서 끊어 다시 소리 내요.') + many(s, p))) A.say('이 음은 더 끊을 수 없어요.'); },
  del: () => { edit((s, p) => { E.remove(s, p); }, '조각을 지웠어요. 되돌리기로 살릴 수 있어요.', false); A.sel = null; A.refresh(); back(); },
  rhy: v => { edit((s, p) => { s.motifs[p.m].r = +v; }, (r, s, p) => `리듬: ${M.RHY[v].name}. 선은 그대로예요.${many(s, p)}`); refill(); }, flag: v => { edit((s, p) => E.flag(s, p, v), (r, s, p) => (v === 'flip' ? (p.flip ? '위아래를 뒤집었어요. 올라가던 곳이 내려가요(전위).' : '위아래를 처음대로 돌려놓았어요.') : p.rev ? '끝에서부터 거꾸로 나와요(역행).' : '처음 차례대로 돌려놓았어요.')); refill(); },
  grip: v => { edit((s, p) => { const m = s.motifs[p.m]; if (v === 'abs') { if (m.abs) return false; const G = new M.Ground(s), y = M.contour(s, p); m.y = y.map((x, k) => (x == null ? null : M.yIn(G.at(p.t + k).p, x))); if (p.rev) m.y.reverse(); if (p.flip) delete p.flip; m.abs = 1; delete m.g; } else { if (m.abs) { const G = new M.Ground(s), y = p.rev ? m.y.slice().reverse() : m.y; m.y = y.map((x, k) => (x == null ? null : M.phiIn(G.at(p.t + k).p, x))); if (p.rev) m.y.reverse(); delete m.abs; } m.g = +v; } }, (r, s, p) => A.lesson.exam ? '멜로디 위치 설정을 바꿨어요.' + many(s, p) : ({ 0: '손이 간 높이 그대로 음계 위에 놓여요.', '0.3': '화음 구성음에 살짝 붙어요.', 1: '거의 언제나 화음 구성음 위에 앉아요.', abs: '이제 화음이 바뀌어도 이 멜로디는 제자리를 지켜요.' }[v]) + many(s, p)); refill(); },
  voiceSwap: () => { edit((s, p) => E.voice(s, p), (r, s, p) => `${p.v ? '둘째' : '첫째'} 목소리로 옮겼어요.`); closePop(); }, unlink: () => { edit((s, p) => E.unlink(s, p), '따로 떼었어요. 이제 이곳만 바뀌어요.', false); refill(); }, voice: v => { A.voice = +v; A.refresh(); }, names: () => { A.opt.names = !A.opt.names; A.refresh(); },
  swell: v => edit(s => { const n = s.dyn.length; s.dyn = s.dyn.map((_, i) => { const x = n > 1 ? i / (n - 1) : 0, y = { 1: .2 + .75 * x, '-1': .95 - .75 * x, 2: .25 + .7 * Math.sin(Math.PI * Math.min(1, x * 1.02)), 0: .6 }[v]; return Math.round(y * 20) / 20; }); }, { 1: '처음엔 여리게, 끝으로 갈수록 세게(크레셴도)', '-1': '처음엔 세게, 끝으로 갈수록 여리게(데크레셴도)', 2: '한가운데가 가장 크고 앞뒤는 여려요.', 0: '처음부터 끝까지 고르게' }[v]),
  feel: v => band(s => { s.feel = +v; }, `반주: ${P.FEEL[v][1]}`), drum: v => band(s => { s.drum = +v; }, +v ? `북: ${P.DRUM[v][1]}` : '북을 뺐어요.'), band: v => band(s => { s.band = +v; }, `악기: ${SETS[v].name}`), key: v => band(s => { s.tonic = +v; }, `${P.KEYNAME(+v, A.song.mode).replace('(', '로 옮겼어요(')}. 결의 모양은 그대로예요.`), mode: v => band(s => { s.mode = +v; }, +v ? '단조예요. 이제 으뜸음을 ‘라’로 불러요. 딸림화음에서는 ‘솔’을 반음 올려요(솔♯).' : '장조예요. 으뜸음을 ‘도’로 불러요.'), meter: v => band(s => E.meter(s, +v), `${v}/4박자로 바꿨어요.`),
  longer: v => { const was = A.comp.end; edit(s => E.resize(s, v === 'cut' ? s.bars - 4 : v === 'same' ? s.bars + Math.min(8, s.bars, 32 - s.bars) : Math.min(32, s.bars + 4), v), v === 'cut' ? '뒤 네 마디를 뗐어요.' : v === 'same' ? '똑같이 한 번 더 이어 붙였어요. 뒤쪽은 따로 바뀌니 마음껏 고쳐 보세요.' : '빈 마디를 더했어요.', false); refill(); if (v !== 'cut' && A.comp.end > was) { A.glide = M.clamp(was, 0, Math.max(0, A.comp.end - (A.view.t1 - A.view.t0))); A.wake(); if (!A.sound.playing) A.hear(was, Math.min(A.comp.end, was + 2 * M.barTicks(A.song)), true); } },
  idea: () => { if (A.lesson.exam) return; closePop(); if (A.ab) { A.ab = false; A.mark = null; A.show(A.store.song); } const L = ideas(A.store.song, A.sel); if (!L.length) { A.say('먼저 줄을 당기거나 선을 그어 보세요. 그다음에 한 가지씩 바꿔 들려줄게요.'); return; } ideaN = 0; A.idea = { list: L }; showIdea(); }, nextIdea: () => { ideaN++; showIdea(); }, dropIdea: () => dropIdea(), take: () => { const x = A.idea.list[ideaN % A.idea.list.length]; A.idea = A.mark = null; A.commit(E.copy(x.song), x.ask.replace('면?', '면 → 받았어요')); back(); },
  solo: (v, b) => { const on = !A.sound.mute.pad; if (on && !A.comp.lead.some(L => L.length)) { A.say('아직 멜로디가 없어요. ‘멜로디 긋기’로 먼저 선을 그어 보세요.'); return; } A.sound.mute = on ? { pad: 1, drum: 1 } : {}; b.setAttribute('aria-pressed', on); A.say(on ? (A.lesson.exam ? '멜로디만 들려요.' : '반주를 비웠어요. 멜로디만으로도 노래가 되나요?') : '반주가 돌아왔어요.'); if (!A.sound.playing || A.sound.till != null) A.do.play(); },
  open: async v => { if (A.lesson.exam) return; closePop(); A.leaveAB(); full(); const s = v === 'new' ? start() : clean(SONGS[+v].make()); A.sel = A.focus = null; A.sound.stop(); A.sound.pos = 0; A.lesson.reset(); A.commit(s, v === 'new' ? '빈 결에서 시작했어요.' : `${Say.J(`‘${SONGS[+v].name}’`, '을', '를')} 열었어요. ${SONGS[+v].try}`); if (v !== 'new') { await A.touch(); A.sound.play(0); } else A.invite = { t: 1.5 * M.barTicks(s), j: 2 }; A.wake(); },
  back: v => { const s = A.store.to(+v); A.sel = null; A.show(s); A.say(`그때로 돌아왔어요: ${Say.logText(A, A.store.i)}`); fillPop(); },
  fly: () => { closePop(); A.leaveAB(); if (!A.fly) A.fly = new Fly(A); A.fly.open(); },
  link: async () => { const u = `${location.origin}${location.pathname}#g=${pack(A.song)}`; const box = $('#linkbox'); box.innerHTML = `<label>곡 주소<input readonly id="url" value="${P.esc(u)}"></label><div id="qr"></div>`; $('#url').select(); let ok = false; try { await navigator.clipboard.writeText(u); ok = true; } catch (e) { try { ok = document.execCommand('copy'); } catch (_) { /* 손으로 복사 */ } } A.say(ok ? '주소를 복사했어요. 이 주소를 열면 곡이 그대로 나와요.' : '주소를 길게 눌러 복사해 주세요.'); qr(u); },
  wav: async () => { A.say('소리 파일을 만들고 있어요…'); await A.touch(); try { const b = await A.sound.render(A.song, A.comp), no = gone(); save(wav(b), 'wav'); A.say(no ? `소리 파일을 만들었어요. 받지 못한 악기(${no})는 빠졌어요.` : '소리 파일을 만들었어요.'); } catch (e) { A.say('이 기기에서는 소리 파일을 만들지 못했어요.'); } },
  poster: async () => { try { save(await poster(A.song, A.comp), 'png'); A.say('포스터를 만들었어요.'); } catch (e) { A.say('포스터를 만들지 못했어요.'); } }, mid: () => { save(new Blob([midiFile(A.song, A.comp)], { type: 'audio/midi' }), 'mid'); A.say('MIDI 파일을 만들었어요.'); }, xml: () => { save(new Blob([musicXML(A.song, A.comp)], { type: 'application/vnd.recordare.musicxml+xml' }), 'musicxml'); A.say('악보 파일을 만들었어요.'); },
  staff: async () => { closePop(); const S = await import('./score.js'), d = $('#staff') || document.body.appendChild(Object.assign(document.createElement('dialog'), { id: 'staff' })); d.innerHTML = `<div class="head"><h2>${P.esc(A.song.title || '제목 없는 곡')}</h2><button type="button" onclick="print()">인쇄</button><button type="button" onclick="this.closest('dialog').close()">닫기</button></div><div id="sheet"></div>`; d.showModal(); try { await S.loadVex('./'); S.draw($('#sheet'), A.song, A.comp, {}); } catch (e) { $('#sheet').textContent = '악보를 그리지 못했어요.'; } },
};
// 미리 듣기나 견주기를 하던 중이면 먼저 지금 곡으로 돌아온 뒤에 한다(듣던 곡이 저장되지 않게)
for (const k of ['pop', 'pull', 'late', 'split', 'bass', 'part', 'shift', 'slide', 'echo', 'erase', 'bend', 'cut', 'del', 'rhy', 'flag', 'grip', 'voiceSwap', 'unlink', 'swell', 'longer', 'back', 'link', 'wav', 'poster', 'mid', 'xml', 'staff', 'solo']) { const f = A.do[k]; A.do[k] = (...a) => { if (A.ab || A.idea) A.leaveAB(); return f(...a); }; }
const back = () => { if (A.keys) $('#ink').focus({ preventScroll: true }); };                    // 누른 단추가 사라졌을 때 자판이 갈 곳
const band = (f, say, again = true) => { if (edit(f, say, false) === false) return; if (pop && again) fillPop(); else if (pop) fillPop(); if (!A.sound.playing) A.hear(0, Math.min(A.comp.end, 2 * M.barTicks(A.song)), true); };
function save(blob, ext) { const a = document.createElement('a'), n = (A.song.title || '내 곡').replace(/[\\/:*?"<>|]/g, ' ').trim() || '내 곡'; a.href = URL.createObjectURL(blob); a.download = `${n}.${ext}`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
function qr(u) { const go = () => { const e = $('#qr'); if (!e) return; e.innerHTML = ''; try { new QRCode(e, { text: u, width: 200, height: 200, colorDark: '#16120d', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.L }); e.removeAttribute('title'); } catch (x) { e.innerHTML = '<p>곡이 길어서 QR에 다 들어가지 않아요. 주소를 복사해 주세요.</p>'; } }; if (window.QRCode) go(); else { const s = document.createElement('script'); s.src = 'lib/qrcode.min.js'; s.onload = go; document.head.append(s); } }

/* 두드려 넣기: 화면이 아니라 '손이 두드린 간격'만 잰다 */
function tapPad() { const e = $('#tap'); if (!e) return; let L = []; const done = () => { if (!pop || !A.song.parts[A.sel]) return; const r = E.readTaps(L, 60000 / A.song.tempo); L = []; if (!r) { $('#tapsay').textContent = '두 번보다 많이 두드려 주세요.'; return; } edit((s, p) => E.tapped(s, p, r.d), `두드린 리듬을 넣었어요: ${r.d.map(x => (x / T === 1 ? '한 박' : x === 2 ? '반 박' : `${x / T}박`)).join(', ')}`); fillPop(); };
  const hit = () => { L.push(performance.now()); e.classList.remove('hit'); void e.offsetWidth; e.classList.add('hit'); $('#tapsay').textContent = `${L.length}번`; if (A.sound.on) { A.sound.hit('low', .7, A.sound.now); } else A.touch(); clearTimeout(tapTo); tapTo = setTimeout(done, 1300); };
  e.addEventListener('pointerdown', x => { x.preventDefault(); hit(); }); e.addEventListener('keydown', x => { if (x.key === ' ' || x.key === 'Enter') { x.preventDefault(); x.stopPropagation(); if (!x.repeat) hit(); } }); }

document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (!b) { if (pop && !e.target.closest('#pop')) closePop(); return; } if (pop && !b.closest('#pop') && b.dataset.do !== 'pop') closePop(); A.keys = e.detail === 0; touched = performance.now(); A.wraps = 0; const f = A.do[b.dataset.do]; if (f) f(b.dataset.v != null && /^-?[\d.]+$/.test(b.dataset.v) ? +b.dataset.v : b.dataset.v, b); });
document.addEventListener('pointerdown', () => document.body.classList.remove('keys'), true);
document.addEventListener('keydown', e => {
  if (e.key === 'Tab') document.body.classList.add('keys'); if (e.target.closest('dialog[open]')) return; if (A.fly && A.fly.on) { if (e.key === 'Escape') A.fly.close(); else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); A.fly.toggle(); } return; }
  const typing = /INPUT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range'; if (e.key === 'Escape') { if (pop) { closePop(); e.preventDefault(); return; } if (A.idea) { dropIdea(); return; } }
  if ((e.ctrlKey || e.metaKey) && !typing && /^[zyZY]$/.test(e.key)) { e.preventDefault(); A.do[e.key.toLowerCase() === 'y' || e.shiftKey ? 'redo' : 'undo'](); return; } if (typing || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
  if (e.key === ' ' && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); A.do.play(); } else if ('123'.includes(e.key) && e.key) { document.body.classList.add('keys'); setTool(['pull', 'draw', 'breath'][e.key - 1]); $('#ink').focus({ preventScroll: true }); A.say(A.help()); }
  const c = e.target.closest && e.target.closest('#cells button'), p = e.target.closest && e.target.closest('#parts button'), V = { ArrowUp: 1, ArrowDown: -1 }[e.key], H = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (c && (V || H)) { e.preventDefault(); A.keys = true;
    if (A.tool !== 'pull') {
      chooseBar(+c.dataset.v + (H || 0), false);
      const target = H ? $('#cells [data-v="' + A.focus.span + '"]') : $('#ink');
      target?.focus({ preventScroll: true });
      return;
    }
    if (H && e.shiftKey) { flat(+c.dataset.v); A.do.late(H); } else if (H) { flat(+c.dataset.v + H); A.refresh(); A.jump(A.comp.G.sp[A.focus.span].t0); A.sayCell(); const n = $(`#cells [data-v="${A.focus.span}"]`); if (n) n.focus({ preventScroll: true }); } else { flat(+c.dataset.v); if (e.shiftKey) { A.focus.j = M.clamp(A.focus.j + V, -2, 0); A.sayCell(); A.refresh(); } else A.do.pull(V); } }
  if (p && (V || H || e.key === 'Delete')) { e.preventDefault(); A.keys = true; A.tool = 'draw'; A.sel = +p.dataset.v; if (V) A.do.shift(V); else if (H) A.do.slide(H); else A.do.del(); const n = $(`#parts [data-v="${A.sel}"]`); if (n) n.focus({ preventScroll: true }); }
});
// 펼침 창: 자판이 창 밖으로 나가면 닫는다
$('#pop').addEventListener('focusout', e => { if (pop && e.relatedTarget && !$('#pop').contains(e.relatedTarget) && e.relatedTarget !== pop.btn) closePop(); });
$('#pop').addEventListener('keydown', e => { if (e.key !== 'Tab') return; const L = [...$('#pop').querySelectorAll('button:not(:disabled),input')], x = document.activeElement; if (x === L[e.shiftKey ? 0 : L.length - 1]) { e.preventDefault(); closePop(); } });
document.addEventListener('input', e => { if (e.target.id === 'tempo') { const v = +e.target.value; $('#tempoOut').textContent = v; if (A.ab || A.idea) A.leaveAB(); const s = E.copy(A.song); s.tempo = v; A.show(s); } });
document.addEventListener('change', e => { if (e.target.id === 'tempo') { if (A.ab || A.idea) A.leaveAB(); const s = E.copy(A.song); s.tempo = +e.target.value; A.commit(s, `빠르기 ${s.tempo}`); } if (e.target.id === 'title') { const t = e.target.value; A.leaveAB(); e.target.value = t; const s = E.copy(A.song); s.title = e.target.value.trim().slice(0, 40); A.commit(s, `제목: ${s.title || '없음'}`); } });
$('#title').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
{ // 곡 지도: 전체 화음 띠에서 보는 창을 끌어 옮긴다
  const mp = $('#map'), go = b => { A.manualView = true; const bt = M.barTicks(A.song), v = A.view, w = v.t1 - v.t0; A.glide = M.clamp(b * bt, 0, Math.max(0, A.comp.end - w)); A.wake(); }, at = e => { const r = mp.getBoundingClientRect(), v = A.view, bt = M.barTicks(A.song); go(Math.round(((e.clientX - r.left) / r.width * A.comp.end - (v.t1 - v.t0) / 2) / bt)); }; let on = false; const jump = () => { if (A.sound.playing && A.sound.till == null) A.sound.play(first()); };   // 흐르는 중에 옮기면 그 마디부터 흐른다
  mp.addEventListener('pointerdown', e => { on = A.mapping = true; try { mp.setPointerCapture(e.pointerId); } catch (_) { /* 이미 놓음 */ } at(e); }); mp.addEventListener('pointermove', e => { if (on) at(e); }); for (const k of ['pointerup', 'pointercancel']) mp.addEventListener(k, () => { if (!on) return; on = A.mapping = false; jump(); });
  mp.addEventListener('keydown', e => { const n = Math.round((A.view.t1 - A.view.t0) / M.barTicks(A.song)), d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: n, PageUp: -n, Home: -99, End: 99 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); go(Math.round((A.glide == null ? A.view.t0 : A.glide) / M.barTicks(A.song)) + d); jump(); });
}
$('#parts').addEventListener('wheel', e => { if (document.body.classList.contains('long')) { e.preventDefault(); scroll(e.deltaY + e.deltaX > 0 ? 1 : -1); } }, { passive: false });
const scroll = d => { A.manualView = true; const v = A.view, bt = M.barTicks(A.song), w = v.t1 - v.t0; A.glide = M.clamp((A.glide == null ? v.t0 : A.glide) + d * bt * Math.max(1, Math.floor(w / bt / 2)), 0, Math.max(0, A.comp.end - w)); A.wake(); }; A.do.page = d => scroll(d);
const gone = () => [...A.sound.lost].map(k => KO[k] || k).join(', ');
// 받지 못한 악기가 있으면 위쪽에 한 줄로 알린다. 그 악기만 빼고 음악은 이어진다. 다시 받아지면 저절로 사라진다
function missing() {
  const f = $('#fail'), L = gone(); if (!L) { f.hidden = true; f.innerHTML = ''; return; }
  f.innerHTML = `<p>악기 소리를 받지 못했어요: ${L}. 인터넷을 확인해 주세요. 그동안 이 악기는 빼고 들려줘요.</p><button type="button">다시 받기</button><button type="button">닫기</button>`; f.hidden = false; const [a, b] = f.querySelectorAll('button');
  a.onclick = async () => { f.firstElementChild.textContent = '다시 받고 있어요…'; await A.touch(); missing(); }; b.onclick = () => { f.hidden = true; };
}

/* ---------- 시작 ---------- */
const start = () => M.blank({ feel: 1, drum: 2, tempo: 100 });
function begin() {
  const had = A.store.log.length > 0; if (had) { if (A.fly && A.fly.on) A.fly.close(); closePop(); if (A.act) A.drop(); A.leaveAB(); A.sound.stop(); A.sound.pos = 0; A.sel = A.pick = A.focus = A.hover = null; }
  const mine = had || !!A.store.load(), h = /[#&]g=([\w-]+)/.exec(location.hash); let s = null, msg = '';
  // 다른 곡을 열어도 만들던 곡은 '자라온 길'에 그대로 남는다
  const over = (x, say) => { if (mine) { A.store.back = A.store.i < A.store.log.length - 1; A.store.commit(x, say); } else { A.store.start(x, say); if (h) A.store.save(); } return x; };
  if (h) { try { s = over(unpack(h[1]), '주소에 담긴 곡을 열었어요.'); msg = `주소에 담긴 곡을 열었어요.${mine ? ' 만들던 곡은 ‘자라온 길’에 있어요.' : ''}`; } catch (e) { msg = `곡 주소를 읽지 못했어요(${e.message}). `; } history.replaceState(null, '', location.pathname + location.search); }
  if (!s && mine && !(Q.has('new') && !had)) { s = A.store.song; msg = had ? `${msg}만들던 곡은 그대로 있어요.` : msg ? `${msg}지난번에 만들던 곡을 열었어요.` : '지난번에 만들던 곡이에요.'; }
  if (!s) { s = over(start(), '평평한 여덟 마디에서 시작'); if (msg) msg += '새 곡으로 시작할게요.'; A.invite = { t: 1.5 * M.barTicks(s), j: 2 }; }
  A.show(s, true); size(); A.refresh(); if (h || Q.has('new') && !had) A.lesson.reset(); A.say(msg || '한 줄을 잡아 위나 아래로 당겨 보세요. 화음이 바뀌어요.');
}
// 처음 온 사람에게: 한 줄이 살짝 들렸다 내려앉아 '잡아당길 수 있는 것'임을 보여 준다
function nudge(n = 0) { const v = A.invite; if (!v || A.act || n > 5 || A.tool !== 'pull') return; const S = A.comp.G.sp[A.comp.G.idx(v.t)]; A.field.bend({ i: M.mod(v.j, 3), dy: .55, t0: S.t0, t1: S.t1 }); A.wake(); setTimeout(() => { if (!A.act) A.field.bend(null); A.wake(); setTimeout(() => nudge(n + 1), 2300); }, 420); }
A.lesson = lesson(A); hands(A, $('#ink')); begin(); A.lesson.start(); if (A.invite && !calm.matches) setTimeout(nudge, 900); new ResizeObserver(() => { size(); if (pop) placePop(); }).observe($('#stage')); addEventListener('hashchange', () => { if (/[#&]g=/.test(location.hash)) { A.lesson.practice(); begin(); } });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => A.wake());
const later = window.requestIdleCallback || (f => setTimeout(f, 300)); later(() => A.sound.warm(['viola', 'bass'])); setTimeout(() => A.sound.warm(['violin']), 1500);
document.documentElement.classList.add('ready'); void INKS; void PAPER;
