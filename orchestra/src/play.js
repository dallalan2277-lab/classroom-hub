// 자유 연주: 배운 만큼과 상관없이 누구나 바로 들어와 악기를 직접 울려 보는 곳.
// 학습 화면은 그대로 얼려 두고(3D 무대도 하나 더 써요) 나가면 하던 자리에서 이어져요. 점수·기록·제출에는 아무것도 쓰지 않아요
import * as THREE from 'three';
import { World } from './world.js';
import { Band } from './band.js';
import { Hand, Loops, LAYERS } from './hand.js';
import { Lines, rgb } from './lines.js';
import { SPAN, ARTS, LOW, TOP, tuned, scale, nameOf, pc, natural, how, hands } from './tune.js';
import { INST, IDS, FAMILY, TILT } from './data.js';
import { WAVE } from './sound.js';
import { $, $$, ko, josa, waveSVG, still } from './ui.js';

const KEY = 'orchestra-play', HOLD = ['#labels', '#top', '#sheet', '#strip', '#hud', '#title', '#index'], KEYS = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote', 'Enter'], MOST = 4, GUARD = 350;
// 처음 온 기기는 현악기 넷의 화음으로 시작해요(12-25 선생님). 한 줄만 눌러도 바이올린이 멜로디를, 나머지가 어울리는 음을 맡아요
const START = { ids: ['violin', 'viola', 'cello', 'bass'], chord: true };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), D = Math.PI / 180, FAMS = ['wood', 'strings', 'brass', 'perc'];
const ease = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

export class Playground {
  constructor(A) { this.A = A; this.on = false; this.view = 'play'; this.lv = {}; this.P = new Map(); this.woke = {}; this.told = {}; this.lost = new Set(); this.read(); }
  // ---- 기기에 남기는 것은 마지막에 고른 악기와 켜 둔 설정뿐이에요
  read() { let j = null; try { j = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { /* */ } j = j && typeof j === 'object' ? j : {}; const ids = Array.isArray(j.ids) ? j.ids.filter((i) => INST[i]).slice(0, MOST) : []; this.s = { ids: ids.length ? ids : START.ids.slice(), chord: ids.length ? !!j.chord : START.chord, pizz: !!j.pizz, half: !!j.half }; }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.s)); } catch (e) { /* */ } }
  wipe() { try { localStorage.removeItem(KEY); } catch (e) { /* */ } this.read(); this.woke = {}; this.told = {}; if (this.loops) { this.loops.clear(); this.loops.log = []; } if (this.W) IDS.forEach((i) => this.W.setReal(i, 0, true)); this.many = false; if (this.hand) { this.hand.style = this.s.chord ? 'chord' : 'same'; this.hand.pizz = false; } if (this.on) { this.release(); this.go('play'); this.cast(this.s.ids); } }

  // ---- 드나들기
  open({ push = true } = {}) {
    if (this.on) return; const A = this.A; if (!$('#index').hidden) A.index(false, { back: false }); A.cut(); this.on = true; this.from = document.activeElement; A.S.shut = true; A.S.flush(); if (!this.el) this.build(); document.body.dataset.play = '1'; HOLD.forEach((q) => { const e = $(q); if (e) e.inert = true; }); this.el.hidden = false; A.W.sleep();
    if (!this.W) this.stage(); this.grow(); this.W.wake(); A.skin(true); if (push) try { history.pushState({ play: 1 }, '', '#play'); this.pushed = true; } catch (e) { this.pushed = false; } else if (location.hash !== '#play') try { history.replaceState(null, '', '#play'); } catch (e) { /* */ } $('.pback', this.el).textContent = A.st || A.step ? '공부하던 곳으로' : '처음 화면으로'; this.mute(); this.hand.style = this.s.chord ? 'chord' : 'same'; this.hand.pizz = this.s.pizz; this.first = true; this.go('play'); this.cast(this.s.ids);
    this.last = performance.now(); this.idle = this.last; const f = (n) => { if (!this.on) return; this.raf = requestAnimationFrame(f); if (!document.hidden) this.frame(n); }; this.raf = requestAnimationFrame(f); this.wake(); A.say(`자유 연주. ${this.s.ids.map(ko).join(', ')}.`); this.surf.focus({ preventScroll: true });
  }
  close({ back = true } = {}) {
    if (!this.on) return; const A = this.A; this.release(); this.loops.clear(); this.loops.log = []; this.band.silence(.1); this.band.flush(); this.W.closeClose(); this.on = false; cancelAnimationFrame(this.raf); this.el.hidden = true; delete document.body.dataset.play; HOLD.forEach((q) => { const e = $(q); if (e) e.inert = false; }); this.W.sleep(); A.S.shut = false; A.W.wake(); if (A.late) { A.late = false; A.go(A.st, A.step, { silent: true }); } A.dk = null; A.skin(A.W.house < .5); A.mute(A.S.muted);
    if (back) { if (this.pushed) { try { history.back(); } catch (e) { /* */ } } else A.addr(); } this.pushed = false; const b = this.from; (b && b.isConnected && b.offsetParent ? b : A.el).focus({ preventScroll: true }); A.bar();
  }
  // 소리 켜기: 손가락을 떼는 순간(누르는 순간에는 브라우저가 막아요)에도 다시 불려요
  async wake() { const ok = await this.A.S.unlock(); if (!this.on) return; if (ok) { this.loops.resume(); this.pull(); } this.bar(); }
  // 자리 비움·전화·화면 가림: 모두 놓고 멈춰요. 되풀이는 지우지 않고 기다려요
  cut() { this.release(); this.loops.pause(); this.band.silence(.03); this.bar(); }

  // ---- 무대
  stage() {
    const A = this.A, W = this.W = new World($('#gl'), 'assets/', 0, A.W); W.setWaves(WAVE); W.setHouse(0); W.house = 0; W.lit.set('#454a59'); W.pace = W.tier ? 10.4 : 30; W.moon = [.3, .012]; W.addEventListener('tap', (e) => { if (this.view === 'crew' && e.detail.id) this.pick(e.detail.id); }); W.addEventListener('lost', () => this.note('그림이 잠시 멈췄어요. 소리는 그대로 나요.', 6000)); this.ink = new Lines($('.pk', this.el), W.tier);
  }
  // 학습 무대가 악기를 다 읽어 오는 대로 빌려 와요
  grow() { if (!this.W) return; let n = 0; IDS.forEach((i) => { if (!this.W.items[i] && this.A.W.items[i]) { this.W.adopt(i); n++; } }); this.W.ids = IDS.filter((i) => this.W.items[i]); this.W.missing = this.A.W.missing; if (n && this.on) { this.stand(); if (!this.W.warmed) this.W.warm(); } }

  build() {
    const el = this.el = document.createElement('section'); el.id = 'play'; el.setAttribute('aria-label', '자유 연주'); el.hidden = true;
    el.innerHTML = `<canvas class="pk" aria-hidden="true"></canvas><header class="ph"><button type="button" class="pback"></button><button type="button" class="pmute"></button></header><div class="pv"><div class="plo"></div><div class="pnm" aria-hidden="true"></div></div><div class="pop"></div><div class="ps" tabindex="0" role="group"><div class="pl" aria-hidden="true"></div><p class="pg" role="status"></p></div><div class="pc" hidden></div><div class="pr"><div class="pt" tabindex="0" role="slider" aria-label="연주할 음높이 옮기기"><i class="pa"></i><i class="pw"></i></div><button type="button" class="tx phalf" aria-pressed="false">반음까지</button></div><footer class="pb"><button type="button" class="bt pcrew">악기 고르기</button><button type="button" class="tx pstop" hidden>모두 멈추기</button><button type="button" class="go pgo"></button></footer>`;
    $('#stage').after(el); this.surf = $('.ps', el); this.band = new Band(this.A.S); this.loops = new Loops(this.band); this.hand = new Hand(this.band, { log: (e) => this.loops.push(e) }); this.hand.onbreath = () => { if (!this.told.air) { this.told.air = 1; this.note('숨이 다했어요. 다시 누르면 새로 불어요.', 3600); } }; this.band.keep = (id) => this.s.ids.includes(id) || this.loops.L.some((l) => l.hand.ids.includes(id));
    $('.pback', el).onclick = () => this.close(); $('.pmute', el).onclick = () => { this.A.S.unlock(); this.A.S.mute(!this.A.S.muted); this.mute(); }; $('.pcrew', el).onclick = () => this.go(this.view === 'crew' ? 'play' : 'crew'); $('.phalf', el).onclick = () => { this.s.half = !this.s.half; this.save(); this.start(); this.lay(); this.bar(); };
    $('.pstop', el).onclick = () => { this.loops.clear(); this.loops.used = (this.loops.phrase() || {}).a; if (this.at0 !== 'me') this.at0 = 'me'; this.redo(); }; $('.pgo', el).onclick = () => { if (performance.now() - (this.gt || 0) > GUARD) this.main(); };
    this.touch(); this.slide(); this.keys(); const up = () => this.on && !this.A.S.on && !document.hidden && this.wake(); for (const t of ['pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(t, up, { capture: true, passive: true });
    addEventListener('resize', () => { if (!this.on) return; clearTimeout(this.rz); this.rz = setTimeout(() => { this.release(); this.start(); this.lay0(); this.stand(true); }, 140); }); if (window.ResizeObserver) new ResizeObserver(() => { if (this.on && this.view === 'play') this.lay(); }).observe(this.surf);
  }
  mute() { $('.pmute', this.el).textContent = this.A.S.muted ? '소리 켜기' : '소리 끄기'; $('.pmute', this.el).classList.toggle('on', this.A.S.muted); }
  note(t, ms = 3000) { const p = $('.pg', this.el); if (p.textContent !== t) p.textContent = t; p.classList.toggle('in', !!t); this.stay = !!t && !ms; this.tipped = false; clearTimeout(this.nt); if (t && ms) this.nt = setTimeout(() => this.note(''), ms); }
  get port() { return this.A.port; }
  get lead() { return this.hand.lead || this.s.ids[0]; }
  get reel() { return this.at0 && this.at0 !== 'me' && this.loops.L.includes(this.at0) ? this.at0 : null; } // 악기 고르기에서 보고 있는 되풀이

  // ---- 연주할 악기 정하기
  cast(ids) { this.release(); this.s.ids = ids.slice(0, MOST); this.save(); this.hand.set(this.s.ids); this.el.dataset.f = INST[this.lead].f; if (this.key !== this.lead) { this.key = this.lead; this.wi = null; } this.start(); this.pull(); this.opts(); this.lay(); this.stand(); this.bar(); }
  // 느린 인터넷에서도 첫 소리가 빨리 나게, 멜로디를 이끄는 악기부터 받고 나머지는 뒤이어 받아요
  async pull() { await this.fetch(this.lead); if (this.on) this.s.ids.forEach((i) => this.fetch(i)); }
  async fetch(id) { if (!this.A.S.on || this.band.ready(id)) return; this.lost.delete(id); this.bar(); try { await this.band.load(id); if (this.on && this.hand.T.size) this.hand.arrange(this.band.now); } catch (e) { this.lost.add(id); if (this.on) this.note(`${ko(id)} 소리를 가져오지 못했어요. 인터넷을 확인해 주세요.`, 6000); } if (this.on) this.bar(); }
  // 줄에 놓을 음의 처음 자리
  start(shift) { const id = this.hand.lead; if (!id) { this.list = []; this.n = 0; return; } const L = this.list = scale(id, this.s.half), w = innerWidth * (this.hand.beat.length && !this.port ? .74 : 1), n = this.n = Math.min(L.length, w < 480 ? 8 : w < 720 ? 10 : w < 960 ? 12 : 15), keep = this.wm, i0 = L.findIndex((m) => m >= SPAN[id][2]); let i; if (shift != null) i = shift; else if (this.wi == null || keep == null) i = n >= 15 && !this.s.half ? i0 - 7 : i0; else { i = L.findIndex((m) => m >= keep); if (i < 0) i = L.length; } this.wi = clamp(i, 0, L.length - n); this.wm = L[this.wi]; }

  // ---- 화면 자리 재기
  lay() {
    if (!this.on || !this.ink || this.view !== 'play') return; const w = innerWidth, h = innerHeight; if (this.ink.w !== w || this.ink.h !== h) this.ink.size(w, h); const r = this.surf.getBoundingClientRect(), H = this.hand, beat = H.beat, any = !!H.lead, X0 = r.left, X1 = r.right, y0 = r.top, y1 = r.bottom; let L0 = X0, L1 = X1, ly1 = y1; const pads = []; this.box = { y0, y1, x0: X0, x1: X1 }; this.fy0 = this.floor; const nb = document.documentElement.hasAttribute('data-board') ? 46 : 30; // 계이름이 놓일 띠
    const cells = (x, y, W, Hh) => { const one = beat.length === 1, C = beat.length; if (any && !this.port) { const all = beat.flatMap((id) => ARTS[id].map(([name, g]) => ({ id, g, name }))); if (all.length < 4) { all.forEach((o, i) => pads.push({ ...o, x, y: y + Hh / all.length * i, w: W, h: Hh / all.length })); return; } } beat.forEach((id, i) => { const a = ARTS[id]; a.forEach(([name, g], j) => pads.push(one && (W > Hh * .9 || a.length === 1) ? { id, g, name, x: x + W / a.length * j, y, w: W / a.length, h: Hh } : W < Hh && any ? { id, g, name, x: x + W / a.length * j, y: y + Hh / C * i, w: W / a.length, h: Hh / C } : { id, g, name, x: x + W / C * i, y: y + Hh / a.length * j, w: W / C, h: Hh / a.length })); }); };
    if (beat.length) { if (!any) cells(X0, y0, X1 - X0, y1 - y0); else if (this.port) { const ph = clamp((y1 - y0) * .34, Math.max(74, 46 * Math.max(...beat.map((i) => ARTS[i].length))), 150); ly1 = y1 - ph - 6; cells(X0, y1 - ph, X1 - X0, ph); } else { const pw = clamp((X1 - X0) * .25, 170, 360); L1 = X1 - pw - 14; cells(X1 - pw, y0, pw, y1 - y0); } }
    const n = this.n || 1, lw = this.lw = (L1 - L0) / n; this.X0 = L0; this.X1 = L1; this.pads = pads; this.lanes = any ? this.list.slice(this.wi, this.wi + this.n).map((m, i) => ({ m, x: L0 + lw * (i + .5), c: pc(m) === 0, half: !natural(m) })) : [];
    const T = $('.pl', this.el); T.innerHTML = this.lanes.map((l) => `<span class="${l.c ? 'c' : ''}${l.half ? ' h' : ''}" style="left:${(l.x - X0).toFixed(1)}px;top:${(ly1 - y0 - nb).toFixed(1)}px">${nameOf(l.m)}</span>`).join('') + pads.map((p) => `<b style="left:${(p.x - X0).toFixed(1)}px;top:${(p.y - y0 + p.h / 2).toFixed(1)}px;width:${p.w.toFixed(1)}px" data-f="perc">${beat.length > 1 || any ? `${ko(p.id)}${ARTS[p.id].length > 1 ? `<small>${p.name}</small>` : ''}` : p.name}</b>`).join(''); this.surf.classList.toggle('thin', lw < 34); const ys = [...new Set(pads.map((p) => Math.round(p.y + p.h / 2)))].sort((a, b) => a - b), mid = !any && ys.length > 1; /* 치는 자리만 있을 때는 말풍선을 두 줄 사이에 */ $('.pg', this.el).style.cssText = mid ? `top:${((ys[0] + ys[1]) / 2 - y0).toFixed(0)}px;translate:0 -50%` : '';
    this.surf.setAttribute('aria-label', any ? `${ko(this.lead)} 줄 ${n}개, ${nameOf(this.lanes[0].m)}부터 ${nameOf(this.lanes[n - 1].m)}까지. 글쇠 A S D F로도 연주해요` : `${beat.map(ko).join(', ')} 치는 자리 ${pads.length}개. 글쇠 A S D F로도 쳐요`); this.F = { y0: y0 + 4, y1: ly1 - nb - 2, lw, lanes: this.lanes, pads, lead: this.hand.lead, hub: null, hubs: (id) => this.hub(id), voices: [], touch: [], ghost: null }; this.ink.stale = true; this.range(); this.region();
  }
  // 음역 띠: 오케스트라 전체 가운데 이 악기가 내는 곳
  range() {
    const T = $('.pt', this.el), id = this.hand.lead, pr = $('.pr', this.el); pr.classList.toggle('off', !id || id === 'timpani' || this.view === 'crew'); if (!id) return; const at = (m) => (m - LOW) / (TOP - LOW) * 100, [lo, hi] = SPAN[id], a = this.lanes[0].m, b = this.lanes[this.lanes.length - 1].m; $('.pa', T).style.cssText = `left:${at(lo - .5)}%;width:${at(hi + .5) - at(lo - .5)}%`; $('.pw', T).style.cssText = `left:${at(a - .5)}%;width:${at(b + .5) - at(a - .5)}%`;
    if (T.dataset.k !== this.s.ids.join()) { T.dataset.k = this.s.ids.join(); $$('.po,.pd', T).forEach((e) => e.remove()); for (let m = 24; m <= TOP; m += 12) { const e = document.createElement('i'); e.className = 'pd'; e.style.left = at(m) + '%'; T.prepend(e); } this.hand.tune.filter((i) => i !== id).forEach((i, k) => { const e = document.createElement('i'); e.className = 'po'; e.dataset.f = INST[i].f; e.style.cssText = `left:${at(SPAN[i][0])}%;width:${at(SPAN[i][1]) - at(SPAN[i][0])}%;top:${k * 5 + 3}px`; T.append(e); }); }
    T.setAttribute('aria-valuemin', 0); T.setAttribute('aria-valuemax', this.list.length - this.n); T.setAttribute('aria-valuenow', this.wi); T.setAttribute('aria-valuetext', `${nameOf(a)}부터 ${nameOf(b)}까지`); $('.phalf', this.el).setAttribute('aria-pressed', this.s.half); $('.phalf', this.el).classList.toggle('on', this.s.half);
  }
  shift(i) { i = clamp(i, 0, this.list.length - this.n); if (i === this.wi) return; this.release(); this.start(i); this.lay(); }
  slide() {
    const T = $('.pt', this.el); let on = null; const at = (e) => { const r = T.getBoundingClientRect(); return LOW + (e.clientX - r.left) / r.width * (TOP - LOW); }, to = (m) => { const a = this.list; let i = 0; while (i < a.length - 1 && a[i] < m) i++; this.shift(i); };
    T.addEventListener('pointerdown', (e) => { if (!this.hand.lead) return; e.preventDefault(); T.setPointerCapture(e.pointerId); const m = at(e), a = this.lanes[0].m, b = this.lanes[this.lanes.length - 1].m; on = m >= a - 1 && m <= b + 1 ? m - a : (b - a) / 2; to(m - on); }); T.addEventListener('pointermove', (e) => { if (on != null) to(at(e) - on); }); const up = () => { on = null; }; T.addEventListener('pointerup', up); T.addEventListener('pointercancel', up);
  }

  // ---- 앞줄: 연주할 악기가 앞으로 나오고, 오케스트라는 뒤 어둠 속에 앉아 있어요
  stand(now) {
    const W = this.W; if (!W || !Object.keys(W.items).length) return; const ids = this.s.ids.filter((i) => W.items[i]), n = ids.length, back = W.tier > 0; if (this.view === 'crew') { this.region(); return; } if (!n) { IDS.forEach((i) => W.setShow(i, back ? 1 : 0)); return; } // 세울 악기를 아직 못 읽었으면 다음에
    for (const it of W.pick) if (it.line && !ids.includes(it.id)) { it.line = it.lc = null; W.show[it.id] = 0; } IDS.forEach((i) => W.setShow(i, back || ids.includes(i) ? 1 : 0)); const E = new THREE.Euler(), L = ids.map((id) => { const it = W.items[id], I = it.I, t = TILT[id], r = t && n < 3 ? [t[0], t[1], n === 1 && !this.port ? t[2] : t[2] * .8] : I.lr || [0, I.r[1] * .5, 0], q = new THREE.Quaternion().setFromEuler(E.set(r[0] * D, r[1] * D, r[2] * D)); let x = 0, X = 0, y = 0, Y = 0; for (const p of it.ex) { const v = p.clone().applyQuaternion(q); x = Math.min(x, v.x); X = Math.max(X, v.x); y = Math.min(y, v.y); Y = Math.max(Y, v.y); } const w = X - x, h = Y - y, s = Math.pow(1 / Math.max(h, w * .62), n > 1 ? .8 : 1); return { it, r, s, w: w * s, h: h * s, lo: -y * s, cx: (X + x) / 2 * s }; });
    const BIG = 1.7, Z = 3.4; L.forEach((o) => { for (const k of ['s', 'w', 'h', 'lo', 'cx']) o[k] *= BIG; }); const Hh = Math.max(...L.map((o) => o.h)), sum = L.reduce((a, o) => a + o.w, 0), room = this.port && this.box ? this.room() : 0; /* 세로 화면은 악기가 작으니 너비만큼 벌려야 이름이 제 악기 아래에 놓여요 */ const gap = n > 1 ? room ? clamp((innerWidth * .74 * Hh / (room[1] * .92) - sum) / (n - 1), .26, 1.6) : .26 : 0, Wd = sum + gap * (n - 1); let x = -Wd / 2; L.forEach((o) => { const seen = o.it.line; W.put(o.it, { x: x + o.w / 2 - o.cx, y: o.lo + .05, z: Z, s: o.s, r: o.r, h: o.h, w: o.w }, now || !seen); if (!seen && W.mix > .5) W.show[o.it.id] = 0; x += o.w + gap; }); W.foc = null; W.lineIds = null; W.mixT = 1; if (now || this.first) { W.mix = 1; } W.moving = 1; this.span = [Wd, Hh]; this.region(now || this.first); this.first = false; this.openLead();
  }
  // 3D가 보이는 칸: [위 끝, 높이]
  room() { const h = innerHeight, t = this.port || this.view === 'crew' ? $('.ph', this.el).offsetHeight * (this.port ? .8 : .5) + (this.port && this.view === 'play' && this.loops.L.length ? 48 : 0) : 8, y0 = this.floor - (this.view === 'crew' ? 0 : h < 560 && !this.port ? 28 : 50); return [t, y0 - t]; }
  // 3D가 보이는 칸(머리줄과 줄 사이)에 카메라를 맞춰요
  region(now) {
    const W = this.W; if (!W || !this.box) return; const h = innerHeight, [t, H] = this.room(), y0 = t + H; const fy = clamp(H / h, .1, 1); W.setOffset(0, 1 - (t + y0) / h); // 악기 이름이 놓일 자리는 비워 둬요
    if (this.view === 'crew') { W.frameBox(this.port ? 9.8 : 11, 3.2, [0, .55, -2.7], { fx: .96, fy: fy * .92, el: this.port ? 30 : 24, now }); return; } if (!this.span) return; const [a, b] = this.span, p = this.port; W.frameBox(a, b, [0, b / 2 + .02, 3.4], { fx: this.s.ids.length > 1 || p ? .8 : .5, fy: fy * .92, az: -7, el: 8, now, depth: .3 });
  }
  // 무대가 끝나는 높이(세로 화면에서는 고르는 단추 줄 위까지)
  get floor() { const o = $('.pop', this.el); return this.port && this.view === 'play' && o.childElementCount ? o.getBoundingClientRect().top : this.box.y0; }
  hub(id) { const W = this.W, y0 = this.fy0; if (!W || !W.items[id]) return null; const p = this.s.ids.includes(id) && this.view === 'play' ? W.foot(id) : W.anchor(id); return p && p.z < 1 ? { x: p.x, y: Math.min(p.y, y0 - 14) } : null; }
  // 이끄는 악기는 가까이 보기 모형으로 바꿔 끼워요(활·밸브·슬라이드가 따로 움직여요). 손을 쉴 때만
  openLead() { clearTimeout(this.ot); const id = this.lead, W = this.W; if (W.flat || (W.close && W.close.id !== id)) W.closeClose(); if (W.flat || !W.items[id]) return; const go = () => { if (!this.on || this.view !== 'play' || this.lead !== id || W.closeReady(id)) return; if (this.P.size || performance.now() - (this.tp || 0) < 500) { this.ot = setTimeout(go, 300); return; } W.openClose(id).then((c) => { if (c && c.id === id) { c.drive = {}; W.dirty = 3; } }).catch(() => {}); }; this.ot = setTimeout(go, 420); }

  // ---- 손짓
  touch() {
    const S = this.surf, stop = (e) => { if (e.cancelable) e.preventDefault(); }; S.addEventListener('touchstart', stop, { passive: false }); S.addEventListener('touchmove', stop, { passive: false }); S.addEventListener('contextmenu', stop); S.addEventListener('gesturestart', stop);
    S.addEventListener('pointerdown', (e) => { if (e.button > 0) return; this.press('p' + e.pointerId, e.clientX, e.clientY, e.timeStamp); try { S.setPointerCapture(e.pointerId); } catch (x) { /* */ } }); S.addEventListener('pointermove', (e) => { const k = 'p' + e.pointerId; if (!this.P.has(k)) return; if (e.pointerType === 'mouse' && !(e.buttons & 1)) { this.lift(k); return; } this.drag(k, e.clientX, e.clientY, e.timeStamp); });
    const up = (e) => this.lift('p' + e.pointerId); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) S.addEventListener(t, up); for (const t of ['touchend', 'touchcancel']) S.addEventListener(t, (e) => { if (!e.touches.length) this.release('p'); }); addEventListener('blur', () => this.on && this.release());
  }
  force(y, p) { const c = p.cell, a = c ? c.y : this.F.y0, h = c ? c.h : this.F.y1 - this.F.y0, u = clamp((y - a) / h, 0, 1); return c ? .97 - .42 * u : (p.bow ? .8 : .9) - (p.bow ? .42 : .46) * u; }
  lane(x) { return clamp(Math.floor((x - this.X0) / this.lw), 0, this.n - 1); }
  // 줄 사이를 미끄러질 때의 음높이(트롬본): 줄 가까이에서는 제 음에 머물러요
  glide(x) { const u = clamp((x - this.X0) / this.lw - .5, 0, this.n - 1), i = Math.min(this.n - 2, Math.floor(u)), f = clamp((u - i - .2) / .6, 0, 1), a = this.lanes[i].m, b = this.lanes[i + 1].m; return a + (b - a) * f * f * (3 - 2 * f); }
  press(k, x, y, ts, fix) {
    if (this.view !== 'play' || !this.F || this.P.has(k) || this.P.size >= 5) return; const t = this.now(); if (!this.A.S.on) this.heard = false; const cell = this.pads.find((c) => x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h), id = this.hand.lead; if (!cell && !id) return; const p = { k, x, y, x0: x, sx: x, sy: y, vy: 0, dir: 0, cell, bow: !cell && how(id) === 'bow' && !this.s.pizz, wave: !cell && (how(id) === 'bow' ? !this.s.pizz : how(id) === 'air') && id !== 'trombone', sl: !cell && id === 'trombone', ts: performance.now(), b: 0 }; this.P.set(k, p); p.s = p.f = fix != null ? fix : this.force(y, p);
    if (cell) this.hand.down(k, { id: cell.id, g: cell.g, s: p.s }); else { p.i = this.lane(x); p.m = this.lanes[p.i].m; this.hand.down(k, { m: p.m, s: p.s, ...(this.pads.length ? { solo: 1 } : 0) }); } this.lag = [ts, t]; this.tp = this.idle = p.ts; if (this.A.S.on) { if (!this.touched) { this.touched = true; this.F.ghost = null; } if (this.stay || this.tipped) this.note(''); } const c = cell || !id ? cell.id : id; if (cell || this.hand.plucks(c)) this.ink.ring(x, y, rgb(c), p.s, cell ? Math.min(cell.w, cell.h) * .55 : 40); this.strike(c); if (this.A.S.muted && !this.told.mute) { this.told.mute = 1; this.note('소리가 꺼져 있어요. 오른쪽 위에서 켤 수 있어요.', 4500); }
  }
  drag(k, x, y) {
    const p = this.P.get(k); if (!p) return; const n = performance.now(), dt = Math.max(4, n - p.ts); this.tp = n;
    if (p.cell) { if (p.cell.g === 'shake') { const dx = x - p.x, d = Math.sign(dx); p.run = (d === p.dir ? p.run || 0 : 0) + Math.abs(dx); if (d && d !== p.dir && Math.abs(dx) > 1) { p.dir = d; } if (p.run > 26 && p.hitd !== p.dir) { p.hitd = p.dir; const s = clamp(.35 + Math.abs(dx) / dt * .5, .35, 1); this.hand.shake(k, { id: p.cell.id, s }); this.ink.ring(x, y, rgb(p.cell.id), s, 50); } } p.f = this.force(y, p); p.x = x; p.y = y; p.ts = n; return; }
    const v = (y - p.y) / dt; p.vy = p.vy * .55 + v * .45; if (p.bow) { const d = Math.abs(p.vy) > .12 ? Math.sign(p.vy) : 0; if (d && p.dir && d !== p.dir && n - (p.turn || 0) > 110) { p.turn = n; p.s = clamp(p.f + .3, .4, 1); this.hand.again(k, { s: p.s }); } if (d) p.dir = d; }
    p.f = this.force(y, p); p.x = x; p.y = y; p.ts = n;
    if (p.sl) { const m = Math.round(this.glide(x) * 50) / 50; if (m !== p.m) { p.m = m; this.hand.move(k, { m, sl: 1 }); } p.i = this.lane(x); return; }
    let i = this.lane(x); const edge = this.X0 + this.lw * (i > p.i ? i : i + 1); if (i !== p.i && Math.abs(x - edge) < this.lw * .12 && Math.abs(i - p.i) === 1) i = p.i; // 줄 경계에서 떨리지 않게
    if (i !== p.i) { const d = Math.sign(i - p.i), L = Math.abs(i - p.i), at = this.now(), struck = this.hand.plucks(this.hand.lead); for (let q = p.i + d, j = 1; ; q += d, j++) { if (struck || q === i) { p.m = this.lanes[q].m; p.b = 0; this.hand.move(k, { m: p.m, b: 0, s: p.f }, at + (struck ? (j - 1) * Math.min(.03, dt / 1000 / L) : 0)); if (struck) this.ink.ring(this.lanes[q].x, y, rgb(this.hand.lead), p.f, 30); } if (q === i) break; } p.i = i; p.sx = x; }
  }
  lift(k) { const p = this.P.get(k); if (!p) return; this.P.delete(k); this.hand.up(k, {}); this.tp = this.idle = performance.now(); this.bar(); }
  // 놓침 막기: 창을 옮기거나 손가락 끝남을 못 받았을 때도 소리가 남지 않아요
  release(w = '') { for (const k of [...this.P.keys()]) if (k.startsWith(w)) this.lift(k); }
  now() { return this.A.S.ctx ? this.band.now : 0; }
  keys() {
    const lay = () => (this.lanes.length ? this.lanes.map((l) => [l.x, (this.F.y0 + this.F.y1) / 2]) : this.pads.map((c) => [c.x + c.w / 2, c.y + c.h / 2])); this.kf = .7; addEventListener('keydown', (e) => {
      if (!this.on || e.ctrlKey || e.metaKey || e.altKey) return; const q = $('#qdPop'), a = document.activeElement; if (/^(INPUT|SELECT|TEXTAREA)$/.test(a && a.tagName) || (q && !q.hidden) || $('.cr-card')) return;
      if (e.key === 'Escape') { e.stopPropagation(); if (this.view === 'crew') this.go('play'); else this.close(); return; } if (a && a.classList.contains('pt') && /^Arrow/.test(e.key)) { e.preventDefault(); this.shift(this.wi + (/Right|Up/.test(e.key) ? 1 : -1)); return; } if (this.view !== 'play') return; const btn = a && a.tagName === 'BUTTON';
      if (e.key === 'Enter' && !btn) { e.preventDefault(); if (!e.repeat) this.main(); return; } if (/^Arrow/.test(e.key)) { e.preventDefault(); if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { this.kf = clamp(this.kf + (e.key === 'ArrowUp' ? .12 : -.12), .2, 1); for (const p of this.P.values()) if (p.key) p.f = this.kf; } else if (this.hand.lead) this.shift(this.wi + (e.key === 'ArrowRight' ? 1 : -1) * (this.s.half ? 12 : 7)); return; }
      const i = KEYS.indexOf(e.code); if (i < 0 || e.repeat || e.code === 'Enter') return; const L = lay(), extra = this.lanes.length ? this.pads : []; if (e.shiftKey && extra[i]) { const c = extra[i]; this.press('k' + e.code, c.x + c.w / 2, c.y + c.h / 2, e.timeStamp, this.kf); } else if (L[i]) { this.press('k' + e.code, L[i][0], L[i][1], e.timeStamp, this.kf); const p = this.P.get('k' + e.code); if (p) p.key = 1; }
    }, true); addEventListener('keyup', (e) => { if (this.on) this.lift('k' + e.code); }, true);
  }

  // ---- 매 화면
  // 느린 기기: 묻지 않고 3D만 가볍게(선명함과 장수를 줄여요). 손끝의 줄과 소리는 그대로 빨라요. 달라지는 것이 없으면(절전으로 30장만 그리는 기기) 되돌려요
  lighten(gap) {
    if (this.lsX || gap > 250 || this.view !== 'play' || !this.W.warmed || !(this.P.size || this.loops.L.length)) return; this.lsG = (this.lsG || 0) + gap; this.lsN = (this.lsN || 0) + 1; if (this.lsG < 2400) return; const m = this.lsG / this.lsN, W = this.W; this.lsG = this.lsN = 0;
    const set = (k) => { this.lsK = k; W.scale = [1, .72, .56][k]; W.pace = Math.max(W.tier ? 10.4 : 30, [0, 34, 62][k]); this.ink.max = Math.min([1.25, 1.6, 2][W.tier], [9, 1.5, 1.2][k]); W.resize(); W.frame(performance.now()); this.lay(); };
    if (this.lsM && m > this.lsM * .93) { this.lsX = 1; if (m > 45) return; set(this.lsK - 1); return; } if (m < 26) { this.lsM = 0; return; } if ((this.lsK || 0) >= 2) { this.lsX = 1; return; } this.lsM = m; set((this.lsK || 0) + 1);
  }
  frame(n) {
    this.lighten(n - this.last); const dt = Math.min(.1, (n - this.last) / 1000), W = this.W, B = this.band, F = this.F; this.last = n; if (!F) return; if (this.A.S.on) { this.hand.tick(B.now + .05); this.loops.tick(); }
    for (const p of this.P.values()) { // 활의 빠르기는 세기, 옆으로 잘게 흔들면 떨리는 소리
      if (n - p.ts > 40) p.vy *= Math.exp(-dt * 9); const s = p.key ? p.f : clamp(p.f + (p.bow ? Math.min(.45, Math.abs(p.vy) * .42) : 0), .05, 1); let b = 0; if (p.wave) { p.sx = ease(p.sx, p.x, 4.5, dt); const d = (p.x - p.sx) / this.lw; b = Math.abs(d) < .03 ? 0 : clamp(d * 1.1, -.45, .45); } const o = {}; if (Math.abs(s - p.s) > .025) o.s = p.s = s; if (Math.abs(b - p.b) > .03 || (!b && p.b)) o.b = p.b = b; if (o.s != null || o.b != null) this.hand.move(p.k, o);
    }
    B.levels(this.lv); for (const k in this.lv) if (this.lv[k] > .05 && !this.woke[k]) { this.woke[k] = 1; W.setReal(k, 1); } W.setLevels(this.lv); const all = FAMS.every((f) => IDS.some((i) => INST[i].f === f && this.lv[i] > .12)); if (all) this.wt = n; const wh = all || n - (this.wt || -1e9) < 1200; W.setHouse(wh ? .2 : 0); if (wh !== !!this.wh || (!wh && this.wo && n > this.wo)) { if (wh) { this.wo = 0; this.el.dataset.white = ''; } else if (this.wh) this.wo = n + 1500; else { this.wo = 0; delete this.el.dataset.white; } this.wh = wh; } // 네 악기군이 함께 울리면 무대에 흰빛이 고여요
    if (n - (this.pt || 0) > 350) { this.pt = n; for (const k in this.lv) if (this.lv[k] > .02) { const p = W.anchor(k); if (p) B.pan(k, (p.x / innerWidth - .5) * 1.3); } this.bar(); }
    this.drive(dt); this.names(); F.touch = [...this.P.values()].map((p) => ({ x: p.x, y: p.y, s: p.s, id: p.cell ? p.cell.id : this.hand.lead })); const held = new Map([...this.P.values()].filter((p) => !p.cell).map((p) => [p.k, p])), V = []; if (this.A.S.on) for (const v of B.V) { const lv = v.level(B.now); if (lv < .015) continue; const o = { id: v.id, lv, pm: v.m || 60, x: null, pad: null, t: v.no ? null : held.get(v.key) || null }; if (v.pad) o.pad = this.pads.find((c) => c.id === v.pad) || null; else if (v.pm != null) { const j = this.lanes.findIndex((l) => l.m === Math.round(v.pm)); if (o.t && o.t.sl) o.x = clamp(o.t.x, this.X0, this.X1); else if (j >= 0) o.x = this.lanes[j].x; } if (o.pad || o.x != null) V.push(o); }
    F.voices = this.view === 'play' ? V.sort((a, b) => a.lv - b.lv).slice(-14) : []; F.hub = this.view === 'play' && this.hand.lead ? this.hub(this.lead) : null; const rest = n - this.idle; if (!this.touched && this.view === 'play' && rest > 1100 && B.ready(this.lead)) { const u = ((rest - 1100) / 2600) % 1, l = this.lanes[Math.min(4, this.n - 1)]; if (l) F.ghost = { id: this.lead, x: l.x, y: F.y1 - (F.y1 - F.y0) * (still ? .4 : .22 + .34 * u), a: still ? .7 : Math.sin(Math.PI * u) }; if (!this.told.go) { this.told.go = 1; this.note(l ? '줄을 만져 보세요' : '눌러서 쳐 보세요', 0); } } else F.ghost = null;
    if (this.touched && !this.P.size && !this.s.ids.some((i) => this.lost.has(i)) && rest > 4200 && this.view === 'play') this.hint(); this.ink.draw(F, dt); this.reelbar(n);
  }
  // 손을 쉬고 있을 때, 아직 안 해 본 연주법을 하나씩만 알려 줘요
  hint() { if (this.loops.L.length) { if (!this.told.cast && !this.told.chip) { this.told.chip = 1; this.idle = performance.now() + 2500; this.note('왼쪽 위 되풀이를 누르면 다른 악기에게 맡길 수 있어요', 5600); } return; } const id = this.hand.lead, h = id ? (this.s.pizz && how(id) === 'bow' ? 'pluck' : id === 'trombone' ? 'slide' : how(id)) : 'pad', T = { bow: ['위아래로 문지르면 활이 빨라져요', '옆 줄로 밀면 이어서 연주해요'], air: ['누른 채 위로 밀면 세게 불어요', '옆 줄로 밀면 한 숨에 이어져요'], slide: ['누른 채 옆으로 밀면 미끄러져요'], pluck: ['옆으로 쓸면 줄이 차례로 울려요'], bar: ['누르고 있으면 잇달아 쳐요'], drum: ['누르고 있으면 굴려 쳐요'], pad: [this.pads.some((c) => c.g === 'shake') ? '흔들기 자리를 누른 채 좌우로 흔들어 보세요' : ['bassdrum', 'snare', 'triangle'].includes(this.s.ids[0]) ? '누르고 있으면 굴려 쳐요' : ''] }[h] || []; const i = this.told[h] || 0; if (T[i]) { this.told[h] = i + 1; this.idle = performance.now() + 2500; this.note(T[i], 5200); this.tipped = true; } }
  // 치는 악기는 채가 바로 내려와요
  strike(id) { if (!tuned(id) || how(id) === 'bar' || how(id) === 'drum') this.hitT = performance.now(); }
  drive(dt) {
    const c = this.W.close; if (!c || !c.ready || !c.drive || c.id !== this.lead) return; const id = c.id, h = how(id), o = c.drive, lv = this.lv[id] || 0, mv = this.names0 && this.names0.id === id ? this.names0.k : (this.names0 = { id, k: Object.keys(this.W.meta[id].mv) }).k; const v = [...this.hand.V.values()].find((q) => q.id === id && !q.over);
    if (h === 'bow') { if (this.s.pizz) { c.drive = {}; return; } if (this.bp == null) { this.bp = .5; this.bd = 1; } if (lv > .04) { let p = null; for (const q of this.P.values()) if (q.bow) p = q; const sp = .28 + lv * .75 + (p ? Math.min(1.6, Math.abs(p.vy) * 1.4) : 0); if (p && Math.abs(p.vy) > .15) this.bd = p.vy > 0 ? 1 : -1; this.bp += this.bd * sp * dt; if (this.bp > .98) this.bd = -1; else if (this.bp < .02) this.bd = 1; this.bp = clamp(this.bp, 0, 1); } o.bow = this.bp; return; }
    if (h === 'air') { if (v || lv > .1) { const m = v ? v.m : this.lm; if (m !== this.lm || !this.hd) { this.lm = m; this.hd = hands(id, m, mv); } c.drive = this.hd; } else { c.drive = id === 'trombone' && this.hd ? { slide: this.hd.slide } : {}; } return; }
    const k = performance.now() - (this.hitT || -1e9), roll = lv > .2 && this.P.size && k > 260 ? .5 + .5 * Math.sin(performance.now() / 26) : 0, x = k < 260 ? Math.exp(-k / 70) : roll; for (const q of mv) if (/beater|clap|cymbal|jingles/.test(q)) o[q] = x; if (x > .01) this.W.dirty = 2;
  }
  // 악기 이름은 악기 발치에, 그 악기의 파형 밑줄과 함께
  names() { const N = $('.pnm', this.el), ids = this.view === 'play' ? this.s.ids : [], k = ids.join(); if (N.dataset.k !== k) { N.dataset.k = k; N.innerHTML = ids.map((i) => `<span data-f="${INST[i].f}"><b>${ko(i)}</b>${waveSVG(i, 64, 14)}</span>`).join(''); this.nw = null; } const E = [...N.children]; if (!E.length) return; if (!this.nw) this.nw = E.map((e) => e.offsetWidth); const y = this.fy0 - N.getBoundingClientRect().top; const X = ids.map((i) => { const p = this.W.items[i] && this.W.foot(i); return p ? p.x : null; }); const O = $('.pop', this.el), top = y + N.getBoundingClientRect().top - E[0].offsetHeight - 6, or = O.childElementCount ? O.getBoundingClientRect() : null, R = or && !this.port && or.bottom > top ? or.left : innerWidth, G = [], w = this.nw; let last = 0, end = R - 8; X.forEach((x, j) => { if (x == null) return; G[j] = Math.max(x, last + w[j] / 2 + 8); last = G[j] + w[j] / 2; }); for (let j = X.length - 1; j >= 0; j--) if (X[j] != null) { G[j] = Math.max(w[j] / 2 + 4, Math.min(G[j], end - w[j] / 2)); end = G[j] - w[j] / 2 - 8; } { const J = X.map((x, j) => j).filter((j) => X[j] != null), a = J[0], z = J[J.length - 1]; if (J.length > 1) { const s = clamp(J.reduce((q, j) => q + X[j] - G[j], 0) / J.length, 4 - G[a] + w[a] / 2, Math.max(4 - G[a] + w[a] / 2, R - 8 - G[z] - w[z] / 2)); J.forEach((j) => { G[j] += s; }); } } /* 밀린 만큼 고르게 나눠 가운데로 */ E.forEach((e, j) => { if (X[j] == null) { e.style.visibility = 'hidden'; return; } const x = G[j]; e.style.visibility = ''; e.style.transform = `translate(${(x - this.nw[j] / 2).toFixed(1)}px,${(y - E[0].offsetHeight - 6).toFixed(1)}px)`; e.classList.toggle('on', (this.lv[ids[j]] || 0) > .06); }); }

  // ---- 고르는 단추
  opts() {
    const O = $('.pop', this.el), H = this.hand, bow = H.tune.some((i) => how(i) === 'bow'), two = H.tune.length > 1, seg = (n, a, b, on) => `<div class="sg" role="group" aria-label="${n}"><button type="button" aria-pressed="${!on}" data-a="${n}" data-v="">${a}</button><button type="button" aria-pressed="${on}" data-a="${n}" data-v="1">${b}</button></div>`; O.innerHTML = (bow ? seg('소리 내기', '활로', '손으로', this.s.pizz) : '') + (two ? seg('함께 연주하기', '같은 음', '화음으로', this.s.chord) : '');
    $$('button', O).forEach((b) => { b.onclick = () => { const v = !!b.dataset.v; this.release(); if (b.dataset.a === '소리 내기') { this.s.pizz = H.pizz = v; } else { this.s.chord = v; H.style = v ? 'chord' : 'same'; } this.save(); $$(`[data-a="${b.dataset.a}"]`, O).forEach((q) => q.setAttribute('aria-pressed', !!q.dataset.v === v)); if (this.W.close && this.W.close.drive) this.W.close.drive = {}; this.W.dirty = 2; }; });
  }
  set go0(v) { const b = $('.pgo', this.el); if (b.textContent !== v[0]) { b.textContent = v[0]; this.gt = performance.now(); } if (b.disabled !== !v[1]) { if (!v[1] && document.activeElement === b) this.surf.focus({ preventScroll: true }); b.disabled = !v[1]; } this.gf = v[2]; }
  main() { if (this.gf && !$('.pgo', this.el).disabled) this.gf(); }
  // 큰 단추는 하나: 소리 켜기 → 방금 연주 되풀이. 악기를 고르는 동안에는 연주하기
  bar() {
    if (!this.on) return; const S = this.A.S, L = this.loops, wait = this.s.ids.filter((i) => !this.band.ready(i)); $('.pstop', this.el).hidden = !L.L.length; $('.pcrew', this.el).hidden = this.view === 'crew'; this.surf.classList.toggle('wait', wait.includes(this.lead));
    if (this.view === 'crew') this.go0 = ['연주하기', true, () => this.go('play')]; else if (!S.on) this.go0 = ['소리 켜기', true, () => this.wake()]; else if (wait.some((i) => this.lost.has(i))) this.go0 = ['소리 다시 받기', true, () => wait.forEach((i) => this.fetch(i))]; else if (wait.includes(this.lead)) this.go0 = ['소리 가져오는 중', false]; else if (L.paused) this.go0 = ['되풀이 다시 켜기', true, () => { L.resume(); this.bar(); }]; else if (L.L.length >= LAYERS) this.go0 = ['세 겹이 다 찼어요', false]; else this.go0 = ['방금 연주 되풀이', !this.P.size && !!L.fresh, () => this.keep()];
  }
  keep() { this.release(); const l = this.loops.add(this.hand); if (!l) return; if (!this.told.loop) { this.told.loop = 1; this.note('되풀이 위에 이어서 연주해 보세요', 4200); } this.A.say(`되풀이 ${this.loops.L.length}`); this.redo(); this.surf.focus({ preventScroll: true }); }
  redo() { this.bar(); this.chips(); if (this.view === 'crew') this.crew(); else this.region(); }
  // 되풀이 표시: 누르면 그 되풀이를 연주할 악기를 바꿔요
  chips() { const B = $('.plo', this.el), L = this.loops.L; B.innerHTML = L.map((l, i) => `<button type="button" data-i="${i}"><b>되풀이 ${i + 1}</b><span>${l.hand.ids.map((d) => `<em data-f="${INST[d].f}">${ko(d)}</em>`).join(' ')}</span><i></i></button>`).join(''); $$('button', B).forEach((b) => { b.onclick = () => { this.at0 = this.loops.L[+b.dataset.i]; this.go('crew'); }; }); }
  reelbar() { const L = this.loops.L; if (!L.length || !this.A.S.on) return; $$('.plo i', this.el).forEach((e, i) => { if (L[i]) e.style.transform = `scaleX(${this.loops.paused ? 0 : this.loops.where(L[i]).toFixed(3)})`; }); }

  // ---- 악기 고르기: 오케스트라 전체가 보여요. 되풀이를 골라 두면 그 멜로디를 다른 악기에게 넘기거나 더해요
  go(v) { this.release(); const was = this.view; this.view = v; if (this.W) this.W.moon = v === 'crew' ? [.34, .1] : [.3, .012]; if (v === 'play') this.at0 = 'me'; this.el.dataset.v = v; $('.pc', this.el).hidden = v !== 'crew'; this.surf.hidden = v === 'crew'; this.note(''); const W = this.W; if (v === 'crew') { clearTimeout(this.ot); W.closeClose(); W.seats(); this.crew(); } else if (W) W.lit1 = null; this.lay0(); this.stand(); this.range(); this.bar(); this.chips(); if (was !== v) { const b = v === 'crew' ? $('.pc button[aria-pressed=true]', this.el) : this.surf; b && b.focus({ preventScroll: true }); } }
  lay0() { if (this.view === 'play') this.lay(); else { const r = $('.pc', this.el).getBoundingClientRect(); this.box = { y0: r.top, y1: r.bottom, x0: r.left, x1: r.right }; if (this.ink) { this.F = this.F || { lanes: [], pads: [], voices: [], touch: [], hubs: () => null, y0: r.top, y1: r.bottom, lw: 40 }; this.F.lanes = []; this.F.pads = []; this.F.hub = null; this.ink.stale = true; this.ink.live = 2; } } }
  crew() {
    const C = $('.pc', this.el), L = this.loops.L, R = this.reel, ids = R ? R.hand.ids : this.s.ids, many = R || this.many || ids.length > 1, a = document.activeElement, k = C.contains(a) && a.dataset.k; this.many = R ? this.many : many;
    C.innerHTML = `<div class="ct">${L.length ? `<div class="tb" role="group" aria-label="누구의 악기를 고를까요"><button type="button" data-k="me" aria-pressed="${!R}">내 손</button>${L.map((l, i) => `<button type="button" data-k="l${i}" aria-pressed="${R === l}">되풀이 ${i + 1}</button>`).join('')}</div>` : ''}${R ? '<button type="button" class="tx del" data-k="del">이 되풀이 지우기</button>' : `<div class="sg" role="group" aria-label="고르는 방법"><button type="button" data-k="one" aria-pressed="${!many}">한 악기</button><button type="button" data-k="many" aria-pressed="${!!many}">여럿이 함께</button></div>`}<p role="status">${R ? '누르면 이 멜로디에 들어오고, 다시 누르면 빠져요' : many ? `${MOST}대까지 함께 연주해요` : '눌러서 소리를 들어 보세요'}</p></div><div class="cr">${FAMS.map((f) => `<div data-f="${f}" role="group" aria-label="${FAMILY[f].name}">${IDS.filter((i) => INST[i].f === f).map((i) => `<button type="button" data-k="${i}" data-id="${i}" aria-pressed="${ids.includes(i)}">${INST[i].short || ko(i)}</button>`).join('')}</div>`).join('')}</div>`;
    $$('button', C).forEach((b) => { const q = b.dataset.k; b.onclick = () => { if (b.dataset.id) this.pick(q); else if (q === 'me') { this.at0 = 'me'; this.told.cast = 1; this.crew(); } else if (q === 'del') { this.loops.drop(R); this.at0 = 'me'; this.redo(); const f = $('[data-k="me"],[data-k="one"]', C); f && f.focus({ preventScroll: true }); } else if (q === 'one') { this.many = false; if (this.s.ids.length > 1) this.cast([this.lead]); this.crew(); } else if (q === 'many') { this.many = true; this.crew(); } else { this.at0 = L[+q.slice(1)]; this.crew(); } }; }); if (k) { const b = $(`[data-k="${k}"]`, C); b && b.focus({ preventScroll: true }); } this.chosen(); this.lay0(); this.region();
  }
  chosen() { const ids = this.reel ? this.reel.hand.ids : this.s.ids; if (this.W) { this.W.lit1 = this.view === 'crew' ? ids : null; this.W.dirty = 2; } $$('.cr button', this.el).forEach((b) => b.setAttribute('aria-pressed', ids.includes(b.dataset.id))); }
  async pick(id) {
    const R = this.reel; let ids = R ? R.hand.ids.slice() : this.s.ids.slice(); const has = ids.includes(id); if (R || this.many) { if (has) { if (ids.length === 1) { this.taste(id); return; } ids = ids.filter((i) => i !== id); } else { if (!R && ids.length >= MOST) { this.tip(`${MOST}대까지 함께할 수 있어요. 한 악기를 먼저 눌러 빼 주세요`); return; } ids.push(id); } } else ids = [id];
    if (R) { this.told.cast = 1; this.loops.cast(R, ids); this.chips(); this.chosen(); this.A.say(`${ko(id)} ${has ? '빠짐' : '들어옴'}`); if (!has) this.fetch(id); } else { this.cast(ids); this.chosen(); if (!has || !this.many) this.taste(id); }
  }
  tip(t) { const p = $('.ct p', this.el); if (p) p.textContent = t; }
  // 고른 악기의 소리를 바로 들려줘요
  async taste(id) { const no = this.tn = (this.tn || 0) + 1; await this.wakeUp(); await this.fetch(id); if (!this.on || no !== this.tn || !this.band.ready(id) || this.view !== 'crew') return; const B = this.band, t = B.now + .01; if (!tuned(id)) { const g = ARTS[id][0][1]; B.ping(id, g, null, .75, t, {}); return; } const m = SPAN[id][2], N = id === 'timpani' ? [41, 48] : [m, m + 4, m + 7]; const h = how(id); N.forEach((q, i) => { if (h === 'pluck' || h === 'bar' || h === 'drum') B.ping(id, 'hit', q, .75, t + i * .2, { seat: q }); }); if (h === 'bow' || h === 'air') { const v = B.hold(id, N[0], .72, t); if (v) { v.to(N[1], t + .3); v.to(N[2], t + .6); v.end(t + 1.35); } } }
  async wakeUp() { if (!this.A.S.on) await this.A.S.unlock(); }
}
