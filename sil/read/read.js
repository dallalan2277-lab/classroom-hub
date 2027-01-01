// 활동과 활동 사이에서 배우는 글: 실 한 가닥을 당기면 옛 판화로 만든 인형이 끌려 올라오고, 그 곁에서 두 문단에서 네 문단을 읽어요(글은 text.js).
// 인형은 지금 읽는 문단의 뜻을 연기해요. 다 읽으면 인형이 내려가고 다시 실 한 가닥이 남아 다음 활동으로 이어져요.
//   read(id, cast)  장면 파일(js/scenes/when.js 같은 것)이 부르는 것. id는 순서 파일의 id, cast는 인형을 만드는 함수
// 그림 장치와 실은 엔진의 것을 같이 써요(한 화면에서 이어 그려요). 글은 여기서 만드는 #read에 있고, 읽는 동안 body에 reading이 붙어요.
import { cl, ez, mix, sm } from '../js/gl.js'; import { thread, dyed } from '../js/shape.js';
import { state as G, app, before, lit, onward, plain, rest, tellSaid, wrap, still as flat, hide } from '../lesson/gate.js';
import { Stage } from './stage.js'; import { Paper, load } from './paper.js'; import { PLACES } from './text.js'; import { ORDER } from '../js/order.js';

const $ = (s, r = document) => r.querySelector(s), body = document.body, HAIR = Array.from({ length: 10 }, (_, j) => (((j * .7548) % 1) - .5) * .7); // 한 가닥처럼 겹친 실 열 올이 벌어진 정도. 활동의 문(gate.js)과 같아요
const RISE = .68, OPEN = .62, reach = (c) => .34 * c.span(); // 끝까지 당겼을 때 인형이 올라온 정도, 놓으면 열리는 정도, 끝까지 당기는 거리
let css = null; const style = () => { if (css) return; css = document.createElement('link'); css.rel = 'stylesheet'; css.href = new URL('./read.css', import.meta.url).href; css.onload = () => { for (const f of ['400 40px ReadTitle', '500 20px Read']) document.fonts.load(f, '바로크').catch(() => {}); }; css.onerror = () => { css.remove(); css = null; }; document.head.append(css); };

export function read(id, cast) {
  const P = PLACES.find((p) => p.id === id), GO = P.go || ((ORDER[ORDER.findIndex((r) => r.id === id) + 1] || {}).kind === 'act' ? '다음 활동으로' : '다음으로'), END = P.paras.length - 1, c0 = before({ id }); let who = cast(); // END 마지막 문단
  // ph gate 실 한 가닥, read 읽는 중, out 인형이 내려가는 중. q 당긴 정도, n 지금 문단, far 읽은 데까지, main 엔진의 실, hand 여기서 그리는 실
  const R = { ph: 'gate', q: 0, n: 0, far: 0, main: 1, hand: 0, vib: 0, cut: null, knot: null, keep: false, stage: null, on: null, man: null, T: 0, acc: 0, busy: 0, idle: 3, go: true, force: true, W: 0, Z: 0, turned: 0 }; let el = null, bye = false, ctx = null;

  // ---- 당기기: 실의 아무 데나 잡고 어느 쪽으로든. 당긴 만큼 인형이 올라오고, 놓으면 다 올라와요
  const haul = {
    home: (c) => (c.st.held && R.at) || rest(c).at, tie(c) { c.lead = []; },
    down(c, x, y) { const r = rest(c); R.at = r.at; if (!c.grab.key) { const v = cl(y, c.h * .1, c.h * .9), t = (v - r.lo[1]) / (r.hi[1] - r.lo[1]); R.at = [mix(r.lo[0], r.hi[0], t), v]; } c.hand.x = R.at[0]; c.hand.y = R.at[1]; R.b = 0; unmark(); c.note(P.chord[0], .4, { dur: 2 }); },
    move(c, dx, dy) { c.hand.fx = dx; c.hand.fy = dy; c.st.tp = cl(Math.hypot(dx, dy) / reach(c)); },
    press(c, dt) { const { st, hand, grab } = c, all = grab.key === 'full'; st.tp = Math.min(1, st.tp + dt * (all ? .95 : .7)); hand.fx = .16 * c.span() * st.tp; hand.fy = -.05 * c.span() * st.tp; if (all && st.tp >= 1) c.up(); },
    up(c, cut) { const { st, hand } = c, far = cl(st.tp); if (!cut && far <= OPEN && c.grab.key === 'hold') return 'on'; hand.fx = hand.fy = 0; st.tp = 0; if (!cut && far > OPEN) return open(c); if (!c.calm) R.vib = .03 + .05 * far; c.note(P.chord[0], .35, { dur: 1.6 }); },
    run(c, dt) { const to = c.st.held ? c.st.tp : 0; R.q += (to - R.q) * (1 - Math.exp(-dt * (c.st.held ? 10 : 6))); if (Math.abs(R.q - to) > .002 || R.vib > .002) c.poke(); },
    beat(c) { const k = Math.round(R.q * 6); if (k !== R.b) { R.b = k; if (!c.calm) R.vib = Math.max(R.vib, .012); } return k; }, far: () => R.q > .16,
    knot(c, x, y, on) { const { world, st, hand } = c; if (R.ph === 'gate') world.knot = [hand.x / c.w, hand.y / c.h, (st.held ? 46 : 40 + 5 * Math.sin(c.T * 2)) * c.q, (st.held ? .9 : .75) * R.hand * on * hand.a]; },
    tipAt: (c, w) => (c.hand.x + 24 + w < c.w - 10 ? [c.hand.x + (c.port() ? 24 : 34) + w / 2, c.hand.y - 14] : [c.hand.x, c.hand.y + 34]),
    path: (c) => ({ dx: reach(c) * .97, dy: reach(c) * .3 }),
  };
  const unmark = () => { const A = app(); if (A) A.unmark(/^my$/); };

  // ---- 글
  const line = (t) => t.map((x) => `<span>${x}</span>`).join(' ');
  function build(c) {
    el = document.createElement('section'); el.id = 'read'; el.setAttribute('aria-label', '배우는 글'); el.style.setProperty('--th', `rgb(${lit(c0).map((v) => Math.round(v * 255))})`);
    el.innerHTML = `<button type="button" class="pup"></button><img class="pic" alt="" hidden>${who.tag ? '<p class="tag" aria-hidden="true"><span>바로크</span></p>' : ''}${(who.names || []).map((q) => `<p class="tag sm" aria-hidden="true"><span${q[3] ? ` style="animation-delay:${q[3]}s"` : ''}>${q[0]}</span></p>`).join('')}<div class="page"><h2 tabindex="-1">${line(P.title)}</h2><div class="col"><ol>${P.paras.map((p) => `<li>${p.t.replace(/([’〉》])(?=[가-힣])/g, '$1&#8288;')}</li>`).join('')}</ol></div><div class="turn"><button type="button" class="back">앞 글</button><button type="button" class="next">다음</button></div></div><p class="from">${P.from}</p><p class="vh" aria-live="polite"></p>`;
    body.append(el); $('.next', el).onclick = () => next(c, true); $('.back', el).onclick = () => { if (R.n) turn(c, R.n - 1); else if (performance.now() - R.turned > 450) $('#back').click(); }; /* [S12] 첫 문단에서는 앞 장면으로. 두 번 빠르게 누른 것은 빼요 */ $('ol', el).onclick = (e) => { const li = e.target.closest('li.read'); if (li) turn(c, [...li.parentNode.children].indexOf(li)); };
    // 인형 건드리기
    const pup = $('.pup', el); let held = null; const touch = (x, y) => { sing(c); if (!c.world || c.calm || !R.man || !R.man.ready || R.ph !== 'read') return; const u = x / c.w, v = y / c.h; R.man.shake = Math.min(.09, R.man.shake + .025); brush(u, v, c.port() ? .10 : .13, .05); who.poke(R.stage.plane(u, v)); R.busy = 2.5; c.poke(); };
    pup.onpointerdown = (e) => { if (e.button) return; held = e.pointerId; try { pup.setPointerCapture(e.pointerId); } catch (_) { /* */ } touch(e.clientX, e.clientY); }; pup.onpointermove = (e) => { if (e.pointerId === held && R.man) { R.man.shake = Math.min(.06, R.man.shake + .006); if (!c.calm) brush(e.clientX / c.w, e.clientY / c.h, .045, .035); R.busy = Math.max(R.busy, 1); } }; pup.onpointerup = pup.onpointercancel = () => { held = null; };
    pup.onclick = (e) => { if (e.detail) return; if (R.stage && R.stage.C) { const p = R.stage.spot(who.spot()); touch(p[0] * c.w, p[1] * c.h); } else sing(c); }; // 자판으로 눌렀을 때
    // 글 쪽을 쓸면 넘어가요. 마지막 문단에서는 단추로만 다음 활동에 가요
    let sw = null; const page = $('.page', el); page.onpointerdown = (e) => { sw = [e.clientX, e.clientY]; }; page.onpointerup = (e) => { if (!sw) return; const x = e.clientX - sw[0], y = e.clientY - sw[1]; sw = null; if (Math.max(Math.abs(x), Math.abs(y)) < 48 || e.target.closest('button')) return; (Math.abs(x) > Math.abs(y) ? x : y) < 0 ? next(c) : turn(c, R.n - 1); };
    // 빠르게 쓸고 나면 크롬이 바로 다음 누르기를 삼켜서, 쓸기가 화면 밀기로 여겨지지 않게 막아요
    el.addEventListener('touchmove', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false }); el.oncontextmenu = (e) => e.preventDefault();
    let wl = -999; el.addEventListener('wheel', (e) => { const t = performance.now(); if (Math.abs(e.deltaY) < 8 || t - wl < 650) return; wl = t; e.deltaY > 0 ? next(c) : turn(c, R.n - 1); }, { passive: true });
    addEventListener('keydown', key, true); addEventListener('resize', fit); if (window.ResizeObserver) { R.eye = new ResizeObserver(() => fit()); R.eye.observe($('ol', el)); } // 글꼴이 늦게 오거나 수업 모드로 글자가 커져도 다시 맞춰요
  }
  const brush = (u, v, r, a) => { if (who.air && who.air.on > 0 && R.stage && R.stage.C) who.air.strum(R.stage.C, u, v, r, a); }; // 손이 스친 실이 떨려요
  let tapped = 0; const sing = (c) => { const L = (who.notes && who.notes()) || P.notes; c.note(L[tapped++ % L.length], .42, { dur: 1.6 }); };
  // 차례나 학번 창이 위에 떠 있거나 수업 메모(#strip)에 초점이 있으면 그쪽 자판이에요
  function key(e) {
    if (e.ctrlKey || e.altKey || e.metaKey || !el || (e.target.closest && e.target.closest('dialog,.cr-veil,textarea,input,#index,header,#strip')) || $('#index:not([hidden]),.cr-veil,dialog[open]')) return; const k = e.key, b = e.target.closest && e.target.closest('#read button'), on = [' ', 'Enter'].includes(k), f = ['ArrowRight', 'ArrowDown', 'PageDown'].includes(k), r = ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k); if (!on && !f && !r) return;
    e.stopPropagation(); if (on && b) { if (e.repeat) e.preventDefault(); return; } e.preventDefault(); if (e.repeat) return; if (r) turn(ctx, R.n - 1); else next(ctx, on);
  }
  // 글이 자리보다 길어지면 읽은 글부터 위로 물러나요
  function fit() { R.force = true; if (!el) return; const ol = $('ol', el), col = $('.col', el), li = ol.children[R.n], up = innerWidth / innerHeight < .95, bot = (q) => $(q, el).getBoundingClientRect().top - 8; el.classList.remove('bare'); for (const q of ol.children) q.style.fontSize = '';
    // 긴 글이 넘치면 글자를 조금 줄이고, 그래도 넘치면 이 문단에서만 그림 이름(세운 화면)이나 제목(눕힌 화면)을 비켜 줘요
    for (const k of [1, .96, .92, 0, .96, .92, .88]) { if (!k) el.classList.add('bare'); li.style.fontSize = k && k < 1 ? k + 'em' : ''; const y = li.getBoundingClientRect(); if (up ? y.bottom <= bot(el.classList.contains('bare') ? '.turn button.next' : '.from') : li.offsetHeight <= col.clientHeight) break; }
    if (up) { ol.style.transform = ''; col.classList.remove('over'); return; } const over = li.offsetTop + li.offsetHeight - col.clientHeight; ol.style.transform = `translateY(${-Math.max(0, over)}px)`; col.classList.toggle('over', over > 0); col.style.setProperty('--fade', Math.max(0, col.clientHeight - li.offsetHeight) + 'px'); }
  function turn(c, n, first) {
    if (R.ph !== 'read' || n < 0 || n > END || (n === R.n && !first)) return; R.n = n; R.far = Math.max(R.far, n); R.turned = performance.now(); [...$('ol', el).children].forEach((li, i) => { li.className = i === n ? 'now' : i <= R.far ? 'read' : 'yet'; if (i === n) li.setAttribute('aria-current', 'true'); else li.removeAttribute('aria-current'); });
    $('.next', el).textContent = n === END ? GO : '다음'; const back = $('.back', el); el.classList.toggle('own', !!P.paras[n].own); if (!n && document.activeElement === back) $('.next', el).focus({ preventScroll: true }); back.textContent = n ? '앞 글' : '이전 장면'; back.hidden = !n && $('#back').hidden; $('.pup', el).setAttribute('aria-label', '인형 건드리기. ' + P.paras[n].pic); if (!first) $('.vh', el).textContent = P.paras[n].t; fit(); who.say(n); R.busy = 2.5; c.poke(1);
  }
  // 앞 문단에서 두 번 빠르게 누른 것이 다음 활동으로 넘기지 않게 조금 기다려요
  function next(c, on) { if (R.ph !== 'read') return; if (R.n < END) turn(c, R.n + 1); else if (on && performance.now() - R.turned > 450) close(c); }

  // ---- 열고 닫기
  function open(c) {
    ctx = c; style(); if (R.man && R.man.fail) { R.man.fail = false; R.on = null; } c.st.mode = 'wait'; R.ph = 'read'; R.n = R.far = 0; c.text(''); unmark(); hide(); R.cut = null; shut(); build(c); el.classList.add('in'); body.classList.add('reading'); turn(c, 0, true); $('h2', el).focus({ preventScroll: true }); P.chord.slice(1).forEach((n, k) => c.note(n, .5, { t: c.S.now + k * .045, dur: 2.6 })); c.poke(3);
  }
  function close(c) { R.ph = 'out'; el.classList.remove('in'); el.classList.add('out'); [...P.chord].reverse().forEach((n, j) => c.note(n, .32 - j * .02, { t: c.S.now + .1 + j * .16, dur: 2.4 })); R.busy = 3; c.poke(3); if (!c.world || !R.man || !R.man.ready || c.calm) leave(c); }
  function leave(c) { shut(); R.ph = 'gone'; free(); G.keep = R.keep && !!c.world; G.from = null; onward(); } // 뒤에 자리가 없으면 '지금까지 내 실'로 끝나요
  function shut() { if (!el) return; removeEventListener('keydown', key, true); removeEventListener('resize', fit); if (R.eye) { R.eye.disconnect(); R.eye = null; } el.remove(); el = null; body.classList.remove('reading'); }
  function free() { if (R.man) R.man.drop(); if (R.stage && !R.stage.gl.isContextLost()) R.stage.free(); R.stage = R.on = null; } // 인형(R.man)의 자세와 그물은 두었다가 다시 올 때 써요

  // ---- 그림. 화면이 새로 만들어졌으면(가벼운 화면, 돌아온 그림 장치) 자세는 그대로 두고 다시 올려요
  function set(c) { const { world } = c; if (R.on === world) return; if (R.stage && !R.stage.gl.isContextLost()) R.stage.free(); R.on = world; R.stage = new Stage(world.gl); if (!R.man) { R.man = new Paper(who); who.say(R.n, R.ph === 'gate'); } R.man.take(R.stage, world.W, world.N < 1500, () => c.poke(1)); R.force = true; }
  function frame(c, dt) {
    ctx = c; const { st, world } = c; R.main = Math.max(0, R.main - dt * 2.2); R.hand = Math.min(1, R.hand + dt * 3); if (R.hand < 1) c.poke(); if (el) still(c); const A = app(); if (!world) { if (c.still && R.ph === 'gate') { flat(c, c0, R.cut); R.knot = G.knot; if (A && R.cut) { if (st.held) A.unmark(/my/); A.pin(); } } return; } /* [S12] 3D가 안 되는 기기의 문: 활동의 문처럼 물든 실과 매듭을 멈춘 그림 위에 */ if (A && R.cut) A.pin();
    if (R.ph === 'gate') { R.go = true; R.idle -= dt; if (!st.held && !c.calm && R.idle < 0) { R.idle = 3.4; R.vib = Math.max(R.vib, .012); c.poke(1); } } R.vib *= Math.exp(-dt * 2.1);
    if (R.ph === 'gone') return; plain(world.gl); set(c); const { man } = R; R.acc += dt; R.busy -= dt; // 가만히 숨 쉬는 동안은 1초에 30장이면 충분해요
    if (R.ph !== 'gate') { if (!c.calm) c.poke(); R.go = R.force || c.calm || R.busy > 0 || man.p < 1 || R.acc > .029; if (!R.go) return; } const d = Math.min(.05, R.acc); R.acc = 0; R.T += d; man.tied = R.ph === 'gate'; man.want = man.tied ? RISE * cl(R.q) ** .75 : R.ph === 'read' ? 1 : 0; if (man.p > 0 || man.want > 0) man.step(d, c.calm ? 0 : R.T, c.calm); const ring = who.ring && who.ring(); if (ring) c.note(ring, .24, { dur: 2.4 }); if (R.ph === 'out' && man.p <= 0) leave(c);
  }
  function draw(c, W, Z) {
    const { world, st, hand, w, h } = c; if (R.ph === 'gone' || !R.stage) { world.fade = st.fade; world.hand = 0; return world.draw(W, Z); } if (R.on !== world) { plain(world.gl); set(c); } /* 이 장에 막 실의 수가 바뀌었어요 */ if (!R.go && !R.force && W === R.W && Z === R.Z) return; R.W = W; R.Z = Z; R.force = false;
    const gl = world.gl, { stage, man } = R, r = rest(c), p = man.p, e = ez(p), D = world.depth([0, 0, 0]), at = (q) => world.at(q[0] / w, q[1] / h, D), col = lit(c0), X = world.W; plain(gl); if (c.port()) stage.room(.05, Math.max(.155, (64 + 2.32 * (w <= 600 ? cl(Math.min(w * .09, h * .042), 27, 40) : cl(Math.min(w * .074, h * .04), 27, 56))) / h), .95, h <= 620 ? .525 : .575); // 작은 휴대폰에서도 제목(read.css의 h2) 아래에 서요
    else stage.room(.43, .09, .985, h <= 560 ? .87 : .95); const C = who.cam(c.port()); stage.look(C, W, Z);
    stage.clear(W, Z, [.010, .008, .007].map((v) => v * (1 - e)), world.spot([0, .05, 0]), C.bg.map((v) => v * e));
    // 실 한 가닥: 잡은 자리에서 꺾여 팽팽해요. 인형을 매단 실들이 갈라져 나오면 옅어져요
    const a = (1 - sm(.35, .92, p)) * st.fade, H = [hand.x, hand.y], lx = r.hi[0] - r.lo[0], ly = r.hi[1] - r.lo[1], l = Math.hypot(lx, ly) || 1, ux = lx / l, uy = ly / l; let n = 0;
    if (a > .003) { for (const o of HAIR) { const ox = -uy * o, oy = ux * o, N = at([H[0] + ox, H[1] + oy]); X.lead(n++, N, at([r.hi[0] + ox, r.hi[1] + oy]), .75, col, 0, R.vib); X.lead(n++, N, at([r.lo[0] + ox, r.lo[1] + oy]), .75, col, 0, R.vib); }
      if (R.cut) { const q = R.knot = [H[0] + ux * R.cut.d * h, H[1] + uy * R.cut.d * h]; n = wrap(X, n, at, q, Math.max(7, h * .0105), [1, .86, .52]); }
      X.ln = n; world.fade = R.main * a; world.hand = R.hand * a; if (R.ph !== 'gate') world.knot = null; world.threads(W, Z); }
    if (p > 0) { const q = (v) => stage.plane((r.lo[0] + (v * h - r.lo[1]) / ly * lx) / w, v), A = q(.95), B = q(.05); man.draw((y) => A[0] + (B[0] - A[0]) * (y - A[1]) / (B[1] - A[1] || 1), col); }
    if (el && (who.tag || who.names)) [...(who.tag ? [[3, who.tag]] : []), ...(who.names || []).map((q) => [q[2] || 0, q[1]])].forEach(([n, at], i) => { const t = el.querySelectorAll('.tag')[i], on = R.n === n && R.ph === 'read' && man.ready; t.classList.toggle('on', on); if (on) { const s = stage.spot(at()); t.style.transform = `translate(${(s[0] * w).toFixed(1)}px,${(s[1] * h).toFixed(1)}px)`; } });
  }
  // 3D가 안 되는 기기와 인형 그림을 못 받았을 때: 문단마다 멈춘 그림 한 장
  function still(c) { const im = $('.pic', el), on = !c.world || !!(R.man && R.man.fail); im.hidden = !on; if (!on) return; const src = new URL(`./still/${PLACES.indexOf(P) + 1}${R.n + 1}.webp`, import.meta.url).href; if (im.src !== src) im.src = src; }

  const scene = {
    shapes: { in: c0 ? dyed(c0) : thread }, 
    // 그림과 글꼴은 미리 받되, 아직 먼 자리면 지금 화면에 쓸 것이 먼저 오게 조금 기다려요
    need(c) { const get = () => { style(); load(who.src).catch(() => {}); }; c.step.row.id === id ? get() : setTimeout(get, 9000); },
    // 다른 자리로 갈 때도, 자리를 비울 때도 불려요. 정말 떠났을 때만 치워요
    hush(c) { bye = true; setTimeout(() => { bye = false; if (c.step.scene !== scene) { shut(); unmark(); free(); } }, 0); },
    steps: [{ id, from: 'in', hand: haul, stay: true, tip: '실을 잡고 당겨 보세요', label: '실 당기기', chord: P.chord, now: P.now, press: (c) => next(c, true), frame, draw,
      enter(c, jump) {
        ctx = c; style(); R.force = true; if (el && !bye && R.ph === 'read') { c.st.mode = 'wait'; c.text(''); return; } // 그림 장치가 끊겼다 돌아왔어요. 읽던 문단에서 이어요
        shut(); const A = app(), keep = !jump && G.keep; Object.assign(R, { ph: 'gate', q: 0, n: 0, far: 0, main: keep ? 0 : 1, hand: keep ? 1 : 0, vib: 0, at: null, keep, cut: keep ? G.cut : null, knot: null, acc: 0 }); if (R.man) { free(); R.man = null; who = cast(); } /* 다시 들어오면 새 인형으로. 마지막 문단의 모습이 먼저 올라오지 않게 */ who.say(0, true);
        if (keep && P.after && (!A || A.D.done[G.from])) tellSaid(c, G.from, id, P.after, P.sent); /* 제출 뒤라면 아직 안 보냈다는 말도 함께 */ G.keep = false; G.cut = null; G.how = ''; if (A) { A.unmark(); A.paint(G.dark, true); if (R.cut) A.mark('my', R.cut.t, { cls: 'my', at: () => ({ px: R.knot || [-99, -99] }) }); }
      } }],
  };
  return scene;
}
