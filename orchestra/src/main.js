// 오케스트라는 무슨 색일까 — 시작점: 3D·소리·기록을 잇고 차례를 넘겨요
import { World } from './world.js';
import { Sound } from './audio.js';
import { INST, IDS, FAMILY } from './data.js';
import { WAVE } from './sound.js';
import { $, $$, esc, ko, josa, store, Labels, still } from './ui.js';
import { STATIONS } from './stations.js';
import { retry } from './kit.js';
import { SOLO, CREDITS } from './solo.js';
import { Playground } from './play.js';

const TEACH = !!(window.Classroom && window.Classroom.teacher), Q = new URLSearchParams(location.search), ROOT = document.documentElement, GUARD = 350;
class App {
  constructor() {
    this.D = store.load(); this.T = TEACH; this.S = new Sound('assets/'); this.off = []; this.lv = {}; this.el = $('#sheet'); this.st = 0; this.step = 0; this.gen = 0; this.lw = []; this.sq = [];
    try { const Z = sessionStorage; if (Z.orchestra_gl === 'starting') Z.orchestra_crash = +(Z.orchestra_crash || 0) + 1; if (!Q.has('tier')) this.crash = +(Z.orchestra_crash || 0); Z.orchestra_gl = 'starting'; addEventListener('pagehide', () => { if (Z.orchestra_gl === 'starting') Z.orchestra_gl = 'left'; }); } catch (e) { /* */ }
    this.W = new World($('#gl'), 'assets/', this.crash || 0); this.S.lite = this.W.tier === 0; this.W.setWaves(WAVE); this.L = new Labels($('#labels'), this.W); this.L.onset = () => this.tint(); store.on = () => this.tint(); this.W.setHouse(0); this.W.house = 0; this.skin(true); this.play = new Playground(this); this.bind(); this.pump();
  }
  // ---- 화면 상태. 글자색은 누를 때가 아니라 3D의 밝기가 정말 절반을 넘는 순간에 바꿔요
  house(v) { this.W.setHouse(v); }
  skin(dark) { if (this.dk === dark) return; this.dk = dark; document.body.dataset.house = dark ? 'dark' : 'light'; $('meta[name=theme-color]').content = dark ? '#0b0d14' : '#e7eaef'; }
  fam(f) { document.body.dataset.f = f || ''; }
  get short() { return !this.port && innerHeight <= 560; }
  // 글을 아래에 쌓는 화면: 세로이거나, 좁으면서 뚜렷하게 가로로 길지 않을 때(style.css의 조건과 같아요)
  get port() { const r = innerWidth / innerHeight; return r <= 1 || (innerWidth <= 760 && r <= 1.25); }
  get board() { return ROOT.hasAttribute('data-board'); }
  // 글이 덮는 칸을 뺀 나머지 한가운데에 3D가 오게
  lay(mode = 'side') { this.mode = mode; document.body.dataset.lay = mode; const w = innerWidth, h = innerHeight; let fx = 1, fy = 1, ox = 0, oy = 0; if (mode !== 'none') { if (this.port) { this.hh = $('#hud').offsetHeight || 76; const sh = Math.min(h * (mode === 'film' ? .66 : .45), this.el.scrollHeight || h * .4) + this.hh + 6; document.body.style.setProperty('--sh', `${Math.round(sh)}px`); fy = Math.max(.26, 1 - (sh + 58) / h); oy = (sh - 58) / h; fx = .92; } else if (mode === 'stage') { fx = .94; fy = .62; oy = this.short ? -.2 : -.13; } else if (mode === 'low') { fx = .92; fy = .56; ox = .06; oy = .3; } else { const r = this.el.getBoundingClientRect(), sw = (r.right || w * .4) + 12; fx = 1 - sw / w; ox = sw / w; fy = .76; if (this.short) { fy = Math.max(.42, 1 - 168 / h); oy = 44 / h; } else if (this.board) { fy = Math.min(.76, 1 - 270 / h); oy = .04; } } } else { fx = .92; fy = .7; } this.fx = fx * .94; this.fy = fy * .9; this.W.setOffset(ox, oy); const glv = !this.port && !['none', 'low', 'stage'].includes(mode); document.body.toggleAttribute('data-glv', this.W.setVeil(glv) && glv); return this; }
  sheet(html, { mode = 'side', keep } = {}) { const a = document.activeElement, had = a !== this.el && this.el.contains(a); this.el.className = mode === 'film' ? 'film' : ''; this.el.innerHTML = html; if (!keep) { this.el.scrollTop = 0; void this.el.offsetWidth; this.el.classList.add('in'); } if (had) this.el.focus({ preventScroll: true }); this.tint(); this.lay(html ? mode : 'none'); return this.el; }
  // 들어 본 악기의 파형만 제 색이에요(.heard)
  tint() { if (this.tt) return; this.tt = requestAnimationFrame(() => { this.tt = 0; const H = this.D.heard; $$('.who,.lb').forEach((b) => b.classList.toggle('heard', !!H[b.dataset.id || b.dataset.k])); }); }
  // 화면 낭독: 잇달아 부르면 한 문장으로 이어 읽어요
  say(t) { if (!t) return; this.sq.push(String(t)); const l = $('#live'); l.textContent = ''; clearTimeout(this.sk); this.sk = setTimeout(() => { l.textContent = this.sq.splice(0).join(' '); }, 60); }
  put(t, live) { const w = $('#where'); w.setAttribute('aria-live', live ? 'polite' : 'off'); if (w.textContent !== t) w.textContent = t; }
  where(t) { this.wt = t || ''; this.put(this.wt, true); }
  caption(t) { this.wt = t || ''; this.put(this.wt, false); this.say(t); }
  // 이름이 바뀐 단추는 잠깐(0.35초) 안 눌려요 → 두 번 두드려도 한 단계만 가요
  btn(q, label, on = true) { const b = $(q), had = document.activeElement === b, k = q + 'At'; if (b.textContent !== (label || '')) this[k] = performance.now(); b.hidden = !label; b.textContent = label || ''; b.disabled = !on; if (had && (!label || !on)) this.el.focus({ preventScroll: true }); }
  hit(q, fn) { $(q).onclick = (e) => { if (performance.now() - (this[q + 'At'] || 0) <= GUARD) return; const key = e.detail === 0 && document.activeElement === $(q), old = key && new Set($$('.opt', this.el)); fn(); /* 키보드로 눌러 새 보기가 나오면 그 첫 보기로 */ if (key) this.later(160, () => { if (document.activeElement !== $(q)) return; const o = $$('.opt', this.el).find((b) => !old.has(b) && !b.disabled && b.offsetParent); o && o.focus({ preventScroll: true }); }); }; }
  main(label, fn, on = true) { this.btn('#btDo', label, on); this.doFn = fn; }
  skip(label, fn) { this.btn('#btSkip', label); this.skFn = fn; }
  // 첫 화면에서는 자유 연주 단추가 아래로 내려와 크게 보이고, 나머지 화면에서는 머리줄에 있어요(같은 단추)
  home(on) { const b = $('#btPlay'), h = $('#hud'); if (on === (b.parentNode === h)) return; const f = document.activeElement === b; if (on) h.insertBefore(b, $('#btDo')); else $('.tools').prepend(b); document.body.toggleAttribute('data-home', on); if (f) b.focus({ preventScroll: true }); }
  // 아래 막대 바로 위의 한 줄 알림(글자 단추 두 개까지). 단추를 누르거나 장을 떠나면 사라져요
  strip(t, acts = []) {
    const s = $('#strip'), had = s.contains(document.activeElement); s.textContent = ''; this.sq0 = false;
    if (t) { const p = document.createElement('p'); p.textContent = t; s.append(p); acts.slice(0, 2).forEach(([l, f]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'tx'; b.textContent = l; b.onclick = () => { this.strip(); f && f(); }; s.append(b); }); }
    document.body.style.setProperty('--strip', `${t ? s.offsetHeight : 0}px`); if (had && !t) { const b = $('#btDo'); (b.hidden || b.disabled ? this.el : b).focus({ preventScroll: true }); } return s;
  }
  // 소리를 꺼 둔 채 무언가 틀면 까닭을 알려 줘요
  hush() { if (!this.S.muted || this.okq || $('#strip').childElementCount || !(this.tb || [...this.S.v.values()].some((v) => !v.dead))) return; this.strip('소리가 꺼져 있어요.', [['소리 켜기', () => this.mute(false)], ['끈 채로 하기', () => { this.okq = true; }]]); this.sq0 = true; }
  mute(m) { this.S.mute(m); this.okq = false; this.tb && this.tb.mute(m); const b = $('#btMute'); b.textContent = m ? '소리 켜기' : '소리 끄기'; b.classList.toggle('on', m); if (!m && this.sq0) this.strip(); if (m) this.hush(); }
  get tube() { return this.tb; }
  set tube(t) { this.tb = t; if (t && this.S.muted) { t.m = true; this.later(400, () => this.hush()); } }
  soon(ms, fn) { const c = this.cg; return this.later(ms, () => { if (c === this.cg && !document.hidden) fn(); }); } // 조금 뒤 소리 내기: 그사이 자리를 비우면 내지 않아요
  later(ms, fn) { const t = setTimeout(fn, ms); this.off.push(() => clearTimeout(t)); return t; }
  on(t, e, f, o) { t.addEventListener(e, f, o); this.off.push(() => t.removeEventListener(e, f, o)); }
  every(fn) { this.tick = fn; }
  // ---- 차례
  count(s) { return STATIONS[s].steps.length; }
  name(s) { return STATIONS[s].name; }
  part(s, k) { const n = STATIONS[s].names; return (n && this.count(s) > 1 && n[k]) || ''; }
  leave() { this.gen++; this.oncut = null; this.off.splice(0).forEach((f) => { try { f(); } catch (e) { console.warn(e); } }); this.tick = null; this.map = null; this.W.only = null; this.W.setGhost(0); this.S.stopAll(); this.W.closeClose(); this.L.set([]); this.W.setLevels({}); this.lv = {}; this.skip(); this.strip(); }
  go(s, k = 0, { silent } = {}) {
    s = Math.max(0, Math.min(STATIONS.length - 1, s)); this.leave(); this.reals(); const b = $('#boot'); if (b) b.remove(); if (s || k) this.back = null; this.st = s; this.step = Math.max(0, Math.min(this.count(s) - 1, k)); const X = STATIONS[s], n = this.part(s, this.step); if (!this.back) this.D.at = [this.st, this.step]; this.D.seen[X.id] = Math.max(this.D.seen[X.id] || 0, this.step + 1); store.save();
    $('#stNo').textContent = s + 1; $('#stName').innerHTML = `<span class="nm">${X.name}</span>${n ? `<span class="sp">${n}</span>` : ''}`; $('#btPrev').hidden = !s && !this.step; this['#btPrevAt'] = performance.now(); this.fam(X.f); this.where(''); this.main(''); this.addr();
    if (this.lighter && !silent && !this.play.on) { location.reload(); return; } // 느린 기기: 장을 넘길 때 가벼운 화면으로 다시 열어요(주소와 기록에 자리가 남아 있어요)
    if (!silent) this.say(`${s + 1}. ${X.name}${n ? ', ' + n : ''}.`); X.steps[this.step](this);
    if (!silent) { const h = !n && $('h1,h2', this.el), t = h ? h.innerText.replace(/\s+/g, ' ').trim() : ''; if (t && t !== X.name) this.say(`${t}.`); this.el.focus({ preventScroll: true }); }
  }
  // 주소 끝에 지금 자리를 적어요(자유 연주 중에는 그대로 둬요)
  addr() { if (!this.play.on) try { history.replaceState(null, '', `#${STATIONS[this.st].id}${this.step ? '-' + (this.step + 1) : ''}`); } catch (e) { /* */ } }
  next() { if (this.step + 1 < this.count(this.st)) this.go(this.st, this.step + 1); else this.go(this.st + 1); }
  prev() { if (this.step) this.go(this.st, this.step - 1); else if (this.st) this.go(this.st - 1, this.count(this.st - 1) - 1); }
  // 화면이 가려지거나 전화가 와서 소리가 끊기면 소리·빛·영상을 함께 멈추고, 그 장도 처음 상태로 맞춰요
  cut(own) { this.cg = (this.cg || 0) + 1; this.S.stopAll(.03); this.lv = {}; this.W.setLevels({}); this.W.setGhost(0); /* 페이지 소리만 끊긴 것(영상이 소리를 가져간 때)이면 영상은 그대로 둬요 */ if (own !== 'audio' || document.hidden) this.tb && this.tb.pause(); this.oncut && this.oncut(); if (this.play.on) this.play.cut(); }
  // ---- 소리 크기 → 빛·물결 (매 화면)
  pump() {
    const f = (n) => { requestAnimationFrame(f); if (document.hidden || this.play.on) return; if (this.S.on && (this.S.v.size || this.live)) { this.S.levels(this.lv); this.live = this.S.v.size > 0; if (this.map) this.map(this.lv); else { const o = {}; for (const k in this.lv) if (INST[k]) { o[k] = this.lv[k]; if (this.lv[k] > .02) { const p = this.W.anchor(k); if (p) this.S.place(k, (p.x / innerWidth - .5) * 1.5, 1); } } this.W.setLevels(o); } } if (this.W.liveWave && !still) this.ripple(n); if (this.tick) this.tick(); }; requestAnimationFrame(f);
  }
  // 지금 울리는 소리의 한 주기가 그대로 바닥 물결이 돼요(1초에 스무 번쯤, 큰 소리 셋까지). 멈추면 재 둔 평균으로
  ripple(n) { if (n - (this.rt || 0) < (this.S.lite ? 120 : 47)) return; this.rt = n; const on = this.S.on ? this.S.loud(this.S.lite ? 1 : 3) : []; if (!on.length && !this.lw.length) return; on.forEach((i) => { const w = this.S.wave(i); if (w) this.W.liveWave(i, w); }); this.lw.forEach((i) => { if (!on.includes(i)) this.W.liveWave(i, null); }); this.lw = on; }
  reals(now) { IDS.forEach((i) => this.W.setReal(i, this.D.awake[i] ? 1 : 0, now)); }
  awake(id) { if (!this.D.awake[id]) { this.D.awake[id] = Date.now(); store.save(); } this.W.setReal(id, 1); }
  get nAwake() { return IDS.filter((i) => this.D.awake[i]).length; }
  // 귀 기록: 한 번에 알아들었으면 ok, 아니면 miss와 무엇으로 들었는지
  mark(id, ok, other) { const e = this.D.ear[id] = this.D.ear[id] || { ok: 0, miss: 0, with: {} }; if (ok) e.ok++; else { e.miss++; if (other && INST[other]) e.with[other] = (e.with[other] || 0) + 1; } store.save(); if (ok) this.awake(id); return e; }
  // 다시 들어야 할 악기: 맞힌 것보다 틀린 것이 많은 순서로
  get again() { return retry(this.D); }
  // 전체 오케스트라를 바라보는 자리
  wide(o = {}) { this.W.seats(); this.W.frameBox(this.port ? 9.6 : 10.2, 5, [0, .7, -2.7], { fx: this.fx * (this.port ? 1.06 : 1.12), fy: this.fy, el: this.port ? 26 : 26, ...o }); }
  setBoard(on) { const b = $('#btBoard'); ROOT.toggleAttribute('data-board', on); b.classList.toggle('on', on); b.textContent = on ? '수업 모드 끄기' : '수업 모드'; if (on && ROOT.requestFullscreen) ROOT.requestFullscreen().catch(() => {}); if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {}); if (!$('#index').hidden) { this.index(true); b.focus(); } setTimeout(() => { this.onboard && this.onboard(); this.relay(); }, 60); }
  bind() {
    this.hit('#btDo', () => this.doFn && this.doFn()); this.hit('#btSkip', () => this.skFn && this.skFn()); this.hit('#btPrev', () => this.prev()); $('#btMute').onclick = () => { this.S.unlock(); this.mute(!this.S.muted); };
    $('#btBoard').onclick = () => this.setBoard(!this.board); $('#btPrint').onclick = () => window.print(); $('#btQR').onclick = () => window.QrDock && window.QrDock.toggle(); $('#btIndex').onclick = () => this.index(true); $('#btPlay').onclick = () => { this.S.unlock(); this.play.open(); };
    // 기기의 뒤로·앞으로 가기로도 자유 연주를 드나들어요
    addEventListener('popstate', () => { const on = location.hash === '#play'; if (on && !this.play.on) { this.play.open({ push: false }); this.play.pushed = true; } else if (!on && this.play.on) this.play.close({ back: false }); });
    let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => this.relay(), 160); });
    addEventListener('keydown', (e) => { if (e.key !== 'Escape' || this.play.on) return; const q = $('#qdPop'); if (q && !q.hidden) return; if (!$('#index').hidden) this.index(false); else if ($('#strip').childElementCount) this.strip(); else if (this.cur && this.skFn) this.skFn(); }, true);
    document.addEventListener('classroom:away', () => this.cut()); document.addEventListener('visibilitychange', () => { if (document.hidden) this.cut(); }); this.S.addEventListener('halt', () => this.cut('audio')); this.S.addEventListener('change', () => this.hush());
    // 끊긴 소리는 다음에 화면을 만지거나 키를 누를 때 되살려요
    const wake = () => { const C = this.S.ctx; if (C && C.state !== 'running') this.S.unlock(); }; ['pointerup', 'touchend', 'keydown'].forEach((t) => addEventListener(t, wake, { capture: true, passive: true }));
    document.addEventListener('classroom:switch', () => { store.wipe(); this.D = store.d; this.back = null; this.play.wipe(); try { if (!this.play.on) history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* */ } });
    this.W.addEventListener('house', (e) => this.skin(!!e.detail)); this.W.addEventListener('drawn', () => this.skin(this.W.house < .5));
    this.W.addEventListener('tap', (e) => this.tap && this.tap(e.detail.id)); this.W.addEventListener('lost', () => this.lost()); this.W.addEventListener('heavy', (e) => this.heavy(e.detail)); this.W.addEventListener('back', () => { clearTimeout(this.lt); if (this.told) { this.told = false; this.where(''); } });
    if (window.ResizeObserver) new ResizeObserver(() => this.bar()).observe($('#hud')); const chip = () => { const c = $('body > .cr-chip'); if (c) $('.ext').append(c); }; chip(); new MutationObserver(chip).observe(document.body, { childList: true });
    addEventListener('beforeprint', () => this.print());
  }
  // 아래 막대는 좁은 화면에서 두세 줄이 되기도 해서, 실제 높이만큼 글을 올려요
  bar() { const s = document.body.style, h = $('#hud').offsetHeight; if (this.port && Math.abs(h - (this.hh || h)) > 12) { this.hh = h; clearTimeout(this.rb); this.rb = setTimeout(() => this.relay(), 30); } if (this.port) s.setProperty('--hud', `${h}px`); else s.removeProperty('--hud'); }
  relay() { this.bar(); this.lay(this.mode); this.L.fresh(); this.fit && this.fit(); this.W.dirty = 2; }
  // 너무 느리면 한 단계 가볍게(3D → 가벼운 3D → 그림). 첫 화면이면 바로, 활동 중이면 물어보고 다음 장으로 갈 때 바꿔요
  heavy(very) {
    try { sessionStorage.orchestra_crash = this.W.tier > 0 && !very ? 1 : 2; } catch (e) { return; } const re = () => location.reload();
    if (!this.st && !this.step && !this.S.on) { const typing = [...document.querySelectorAll('.cr-card select, .cr-card input')].some((e) => e.value); if (typing && window.Classroom && window.Classroom.ready) window.Classroom.ready.then(re); else re(); return; }
    this.lighter = true; this.strip('화면이 느린가요? 가벼운 화면으로 바꿀 수 있어요.', [['가볍게 바꾸기', re]]);
  }
  // 그래픽이 끊기면 3초쯤 기다렸다가(대개 저절로 돌아와요), 안 돌아오면 가벼운 모드로 다시 열게 안내해요
  lost() { clearTimeout(this.lt); this.lt = setTimeout(() => { if (document.hidden) { this.lost(); return; } try { sessionStorage.orchestra_crash = +(sessionStorage.orchestra_crash || 0) + 1; } catch (e) { /* */ } this.told = true; this.where('그림이 잠시 멈췄어요. 새로고침하면 이어서 할 수 있어요.'); }, 3000); }
  // ---- 차례 화면: 차시 → 장 → 단계. 열려 있는 동안 뒤 화면은 잠가요
  index(open, { back = true } = {}) {
    const box = $('#index'), b = $('#btIndex'), ext = $('.ext'); $('.tools').append(ext); ['#stage', '#labels', '#top', '#sheet', '#strip', '#hud', '#title'].forEach((q) => { const e = $(q); if (e) e.inert = open; }); b.setAttribute('aria-expanded', open); if (!open) { box.hidden = true; box.innerHTML = ''; if (back) b.focus(); return; }
    const woke = (l) => { const I = IDS.filter((i) => ['wood', 'strings'].includes(INST[i].f) === (l === 1)); return `${I.filter((i) => this.D.awake[i]).length} / ${I.length}`; }, L = STATIONS.some((s) => s.lesson) ? [1, 2] : [0], row = (s, i) => { const me = i === this.st, n = this.count(i), d = (s.done && s.done(this)) || (this.D.seen[s.id] ? '봤어요' : ''); return `<li${s.f ? ` data-f="${s.f}"` : ''}${me ? ' class="me"' : ''}><button type="button" class="ib" data-i="${i}"${me ? ' aria-current="step"' : ''}><b>${i + 1}</b><span>${s.name}</span><i>${d}</i></button>${n > 1 && s.names ? `<div class="ik">${s.names.slice(0, n).map((t, k) => `<button type="button" data-i="${i}" data-k="${k}"${me && k === this.step ? ' aria-current="step"' : ''}>${t}</button>`).join('')}</div>` : ''}</li>`; };
    box.innerHTML = `<button type="button" class="x tx">닫기</button><div class="il">${L.map((l) => `<section>${l ? `<h2>${l}차시 <small>깨운 악기 ${woke(l)}</small></h2>` : ''}<ol>${STATIONS.map((s, i) => (!l || (s.lesson || 1) === l ? row(s, i) : '')).join('')}</ol></section>`).join('')}</div><button type="button" class="ip"><b>내가 연주하기</b><span>모든 악기를 지금 바로 마음껏 연주할 수 있어요</span></button><div class="it">${this.T || this.board ? '<button type="button" class="in" aria-live="polite">다음 반 준비하기</button>' : ''}</div><details class="more cred"><summary>소리와 영상의 출처</summary>${CREDITS.map(([a, b]) => `<p><b>${a}</b> ${b}</p>`).join('')}${Object.keys(SOLO).length ? `<p><b>진짜 연주</b> ${IDS.filter((i) => SOLO[i]).map((i) => `${ko(i)}: ${esc(SOLO[i].t)}, ${esc(SOLO[i].by)}${SOLO[i].arr ? `, 화성 ${esc(SOLO[i].arr)}` : ''} (${/* 학생이 누르면 자리 비움이 되므로 선생님에게만 링크로 */ this.T || this.board ? `<a href="${SOLO[i].url}" target="_blank" rel="noopener">원본</a>, <a href="${SOLO[i].lurl}" target="_blank" rel="noopener">${esc(SOLO[i].lic)}</a>` : esc(SOLO[i].lic)})`).join(' · ')}. 일부를 잘라 소리를 다듬었어요. CC BY-SA 녹음을 자른 소리 파일은 같은 조건으로 나눠요. 원본 주소는 ${this.T || this.board ? '<a href="assets/a/CREDITS.txt" target="_blank" rel="noopener">출처 파일</a>' : '출처 파일(assets/a/CREDITS.txt)'}에 모두 적어 두었어요.</p>` : ''}</details>`; $('.it', box).append(ext); box.hidden = false; box.scrollTop = 0;
    $('.x', box).onclick = () => this.index(false); $('.ip', box).onclick = () => { this.index(false, { back: false }); this.S.unlock(); this.play.open(); }; $$('li button', box).forEach((x) => { x.onclick = () => { this.index(false, { back: false }); this.S.unlock(); this.go(+x.dataset.i, +(x.dataset.k || 0)); }; });
    // 칠판을 다음 반에게: 두 번 눌러야 기록을 지우고 모두 석고로
    const nx = $('.in', box); if (nx) { let sure = 0; nx.onclick = () => { if (!sure) { nx.textContent = '한 번 더 누르면 기록을 지우고 모두 하얀 석고로 돌아가요'; nx.classList.add('sure'); sure = performance.now(); setTimeout(() => { if (nx.isConnected && sure) { sure = 0; nx.classList.remove('sure'); nx.textContent = '다음 반 준비하기'; } }, 7000); return; } if (performance.now() - sure < GUARD) return; sure = 0; store.wipe(); this.play.wipe(); this.D = store.d; this.back = null; this.reals(true); this.index(false, { back: false }); this.go(0, 0); }; }
    $('.x', box).focus();
  }
  print() {
    const d = this.D, s = !this.T && window.Classroom && window.Classroom.student, E = d.ear, top = (e) => Object.entries(e.with).sort((a, b) => b[1] - a[1])[0]; const again = this.again.map((i) => { const t = top(E[i]); return `${ko(i)}(${E[i].miss}번 틀림${t ? `, ${josa(ko(t[0]), '으로/로')} 들음` : ''})`; });
    $('#print').innerHTML = `<h1>오케스트라는 무슨 색일까</h1><p>브리튼 〈청소년을 위한 관현악 입문〉 · ${s ? esc(s.num + ' ' + s.name) : '학번 __________ 이름 __________'}</p><table><tr><th>악기군</th><th>소리만 듣고 알아맞힌 악기</th><th>아직 모르는 악기</th></tr>${Object.keys(FAMILY).map((f) => `<tr><td>${FAMILY[f].name}</td><td>${IDS.filter((i) => INST[i].f === f && d.awake[i]).map(ko).join(', ') || '-'}</td><td>${IDS.filter((i) => INST[i].f === f && !d.awake[i]).map(ko).join(', ') || '-'}</td></tr>`).join('')}</table><p><b>다시 들어야 할 악기</b> ${again.join(', ') || (Object.keys(E).length ? '없어요' : '아직 귀로 깨우기를 하지 않았어요')}</p><p><b>가장 마음에 남은 음색</b> ${esc(d.note.pick ? ko(d.note.pick) : '')} ${esc(d.note.words.join(', '))}</p><p><b>지금 생각하는 오케스트라의 색</b></p><p class="wr">${esc(d.note.why)}</p>`;
  }
  // 첫 화면에서 아직 누르기 전일 때만 아래 줄에 알려 줘요
  progress(p) { this.loaded = p; this.play.grow(); if (!this.st && !this.step && !$('#btDo').hidden) this.put(p < 1 ? `악기를 자리에 놓는 중이에요 · ${Math.round(p * IDS.length)} / ${IDS.length}` : this.wt, false); this.onload && this.onload(p); }
  async start() {
    const h = location.hash.slice(1).split('?')[0].split('-'); let at = STATIONS.findIndex((s) => s.id === h[0]), k = +h[1] - 1 || 0; const o = this.D.at, free = h[0] === 'play'; if (free && STATIONS[o[0]]) { at = o[0]; k = o[1] || 0; } if (at < 0) { at = 0; k = 0; } this.reals(true); this.back = !at && !k && (o[0] || o[1]) && STATIONS[o[0]] ? o.slice() : null; this.go(at, k, { silent: true }); if (free) this.play.open({ push: false }); // 주소로 바로 들어온 자유 연주
    if (!at && !k && !free) await this.S.preload(); // 첫 소리를 먼저, 악기 모형은 그다음
    this.progress(0); try { await this.W.loadStage((p) => this.progress(p)); } catch (e) { console.warn(e); this.progress(1); this.strip('악기 모형을 불러오지 못했어요. 인터넷을 확인해 주세요.', [['다시 불러오기', () => location.reload()]]); return; }
    this.ready = true; try { sessionStorage.orchestra_gl = 'ok'; } catch (e) { /* */ } this.progress(1); this.fit && this.fit(); this.W.dirty = 3; if (!this.W.flat && !Q.has('tier')) setTimeout(() => { this.W.last = performance.now(); this.W.guard = true; }, 1000); if (Q.has('lab')) document.title = 'ready';
  }
}
const A = window.A = new App();
document.body.classList.toggle('still', still);
(window.Classroom && window.Classroom.ready ? Promise.race([window.Classroom.ready, new Promise((r) => { if (Q.has('lab')) r(); })]) : Promise.resolve()).then(() => { if (A.play.on) A.late = true; else A.go(A.st, A.step, { silent: true }); }).catch(() => {}); // 자유 연주 중이면 나올 때 다시 그려요
A.start();
