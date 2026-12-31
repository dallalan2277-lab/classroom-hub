// 활동이 기대는 자리(App). baroque/src/main.js의 것을 옮겨 와(커밋 4c05e02) 엔진(js/main.js)의 캔버스와 소리와 시계를 받아 쓰게 했어요.
// 활동 파일(lesson/<차시>/<file>.js)은 { name, work, pal, hi, then, steps: [{ name, memo, keys, run(A, S) }] }를 내보내요. 여는 일과 닫는 일은 gate.js가 해요.
import { Loom, Cam, FX, hex, chip } from './loom.js';
import { $, $$, esc, store, still, cl } from './ui.js';
import { NOTE, bare } from './submit.js';

const Q = new URLSearchParams(location.search), ROOT = document.documentElement; export const GUARD = 320;
export const TEACH = !!(window.Classroom && window.Classroom.teacher);
// 처음부터 가벼운 화면으로 여는 그림 장치(값싼 태블릿·크롬북과 그림 장치가 없는 기기)
const SLOW = /Mali-(T|G31|G51|G52)|PowerVR|Adreno[^0-9]*(3|4|50|51|60|61[0-2])\d*\b|SwiftShader|llvmpipe|Basic Render|UHD Graphics (600|605)|HD Graphics (4|5)0\d\b|\(JSL\)/i;
const lum = (c) => c.slice(0, 3).map((v) => (v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
// 어두운 화면의 글과 단추 색(style.css의 :root와 같은 것)
export const DARK = { wall: '#0b0a0a', ink: '#fbf2e0', soft: '#cfe6de', a: '#f6e2b8', on: '#2a1a0c' };

export class App {
  // up: 틀에서 받는 것 { S 소리, finish(how) 활동을 마침(done)이나 실로 돌아가기(back)나 실에 잠깐 나갔다 오기(between), open(id, k) 다른 자리로 }
  constructor(S, up) {
    Object.assign(this, { S, up, D: store.d, T: TEACH, hot: 0, L: new Loom(null), cam: new Cam(), off: [], ch: '', st: 0, t: 0, wall: hex('#0b0a0a'), wallTo: hex('#0b0a0a'), store, marks: new Map(), lift: 0, el: $('#lsay'), pl: $('#play'), still, gen: 0, live: false });
    FX.lite = S.lite = this.weak(); this.L.q = FX.lite ? 1.25 : 2; this.bind();
  }
  // 엔진의 캔버스와 그림 장치를 받아요. two면 활동만 따로 얹은 평면 캔버스에 그려요(WebGL2가 없는 기기)
  take(cv, gl) { const L = this.L; if (L.cv === cv && L.gl === (gl || null) && L.P) return; L.use(cv, gl); this.know(gl); }
  // [S12] 이름만 보아도 느린 그림 장치면 가벼운 화면으로. 첫 활동의 문에서 초상이 모이기 전에도 불러요(gate.js의 ready)
  know(gl) { if (gl && !FX.lite && this.lp == null && SLOW.test(chip(gl))) { FX.lite = this.S.lite = true; this.L.q = 1.25; } }
  // 조각을 바꾸면 앞 조각이 쓰던 그림 기억을 돌려줘요
  get scene() { return this._sc || null; }
  set scene(x) { const o = this._sc; if (o && o !== x) for (const b of [...this.L.VA.keys()]) this.L.free(b); this._sc = x; }
  // 가벼운 화면으로 열지: 주소의 ?lite(끄려면 ?lite=0) → 이 기기에서 고른 것 → 기기의 기억 용량과 셈 장치 수 → 그림 장치 이름 → 그려 보고 느리면(gauge)
  weak() { this.lp = Q.has('lite') ? Q.get('lite') !== '0' : null; try { const v = localStorage.getItem('sil_lite'); if (this.lp == null && v) this.lp = v === '1'; if (this.lp == null && sessionStorage.getItem('sil_lite')) return true; } catch (e) { /* */ } if (this.lp != null) return this.lp; return (navigator.deviceMemory || 8) <= 3 || (navigator.hardwareConcurrency || 8) <= 4; }
  setLite(on, mine) { FX.lite = this.S.lite = on; FX.bare = false; this.L.q = on ? 1.25 : 2; this.gz = false; this.gb = null; this.gs = 0; this.fresh(); this.stir(); try { if (mine) { this.lp = on; localStorage.setItem('sil_lite', on ? '1' : '0'); } else sessionStorage.setItem('sil_lite', '1'); } catch (e) { /* */ } }
  get lite() { return FX.lite; }
  // 무언가 움직이기 시작하면 잠깐은 매끄럽게 그려요. 만지지도 소리가 나지도 않을 때는 덜 그려서 기기가 뜨거워지지 않게 해요
  stir(ms = 1800) { this.hot = Math.max(this.hot, performance.now() + ms); }
  gap(n) { const Q = this.seq, c = this.clip; if (n > this.hot && !this.mv && !(Q && Q.run) && !(c && c.st === 1) && !this.S.live.size) return FX.lite ? 45 : 28; return FX.lite && c && c.st === 1 ? 28 : 0; }
  // ---- 화면 크기와 자리
  get port() { const r = innerWidth / innerHeight; return r <= 1 || (innerWidth <= 760 && r <= 1.25); }
  get short() { return !this.port && innerHeight <= 560; }
  get board() { return ROOT.hasAttribute('data-board'); }
  // 글과 단추가 덮지 않는 네모(조각이 놓일 자리)
  free() { const W = innerWidth, H = innerHeight, t = $('#top').offsetHeight, on = this.el.childElementCount > 0, s = this.el.getBoundingClientRect(), p = this.pl.childElementCount ? this.pl.getBoundingClientRect() : null, h = $('#hud').getBoundingClientRect(), b = p && p.height ? p.top : h.top - this.lift; /* [S12] 아래에 알리는 띠가 떠 있으면 그 위까지만 */ const v = $('#vid').hidden ? null : $('#vid').getBoundingClientRect(); if (this.el.classList.contains('form') && !this.port && !this.short) { const q = $('#lsay p').getBoundingClientRect(), z = $('#lsay h2').getBoundingClientRect(); return { l: 0, r: q.left - 10, t: z.bottom + 6, b }; } if (this.short) return this.el.classList.contains('form') ? { l: W * 1.5, r: W * 2.5, t, b } : { l: v ? v.right + 8 : on ? s.right + 16 : 0, r: W, t, b }; return { l: v && !this.port ? v.right + 10 : 0, r: W, t: on ? s.bottom + (this.port && this.el.classList.contains('form') ? 40 : 4) : t, b: v && this.port ? v.top - 6 : b }; }
  // 연주 영상: 왼쪽 큰 문장 아래를 가득(화면 폭의 절반까지). 유튜브 재생기가 356×200보다 작아지지 않게
  screen() { const v = $('#vid'); if (v.hidden || this.port) return; const h = $('#lsay h2'), p = this.pl.childElementCount && !this.short ? this.pl.getBoundingClientRect().top : $('#hud').getBoundingClientRect().top - this.lift, t = (this.short || !h ? $('#top').offsetHeight : h.getBoundingClientRect().bottom) + 12, b = $('.opt', v), H = p - 14 - t - (b && !b.hidden ? b.offsetHeight + 10 : 0); v.style.setProperty('--vw', `${Math.round(Math.max(356, Math.min(innerWidth * .46, H * 16 / 9)))}px`); }
  // 시간이 흐르는 조각을 화면 폭 가득(all: 끝난 조각의 길이. 좁은 화면에서도 처음부터 끝까지 보이게 촘촘히 짜요): 지금(x=0)은 오른쪽에서 right만큼 안쪽, 높이 h가 꼭 차게
  wide(W, { h = 4.6, y = 0, right = 1.5, yaw = .1, pitch = .05, snap, lead = 0, all = 0 } = {}) { this.wd = [W, { h, y, right, yaw, pitch, lead, all }]; const F = this.free(), a = Math.max(.5, (F.r - F.l) / Math.max(80, F.b - F.t)), w = cl(h * a, 3.4, 26); if (W && all) { if (W.s0 == null) W.s0 = W.sx; W.sx = Math.min(W.s0, (w - right - .15) / all); } if (W && !W.fix) { const n = (w - right + .5) / W.sx; if (W.back != null) W.back = n; else W.span = n; } const o = this.view({ at: [-(w / 2 - right), y, 0], w: w * .92, h: h, yaw, pitch, snap }); this.ww = w; return o; }
  // 조각이 빈 자리에 꼭 맞게: at을 가운데 두고 너비 w·높이 h가 들어오는 거리에 카메라를 놓아요. yaw·pitch는 보는 방향(라디안)
  view({ at = [0, 0, 0], w = 8, h = 4, yaw = 0, pitch = 0, fov = .82, snap = false, k, near = 0 } = {}) {
    this.vw = { at, w, h, yaw, pitch, fov, k, near }; const F = this.free(), W = innerWidth, H = innerHeight, fw = Math.max(80, F.r - F.l) / W, fh = Math.max(80, F.b - F.t) / H, X = this.scene;
    // 좁고 긴 자리에서는 음높이를 더 벌려 그려요(세로 화면에서도 조각이 자리를 채우게)
    if (X && X.grow) { if (X.k0 == null) X.k0 = X.ky; const n = this.wd ? 1 : cl(w / h * (fh * H) / (fw * W) * .92, 1, X.grow); X.kt = X.k0 * n; if (snap || X.ks == null) { X.ky = X.kt; X.ks = 1; } h *= n; at = [at[0], at[1] * n, at[2]]; } const f = Math.tan(fov / 2), asp = W / H, d = Math.max(h / 2 / (f * fh * .9), w / 2 / (f * asp * fw * .92)) + near;
    const o = { eye: [at[0] + d * Math.sin(yaw) * Math.cos(pitch), at[1] + d * Math.sin(pitch), at[2] + d * Math.cos(yaw) * Math.cos(pitch)], at: at.slice(), fov, off: [(F.l + F.r) / W - 1, 1 - (F.t + F.b) / H] }; if (snap || !this.seen0) { this.cam.set(o); this.seen0 = true; } else this.cam.go(o); return o;
  }
  // ---- 색: 곡마다 물들인 벽 하나. css만 바꿀 때는(어두운 화면) 벽은 그대로 둬요
  paint(p, css) { if (!css) { this.pal = p; this.wallTo = hex(p.wall); } const s = document.body.style; for (const [k, v] of [['--wall', p.wall], ['--ink', p.ink], ['--soft', p.soft || p.ink], ['--a', p.a], ['--on', p.on || p.wall]]) s.setProperty(k, v); document.body.dataset.tone = lum(hex(p.wall)) > .32 ? 'light' : 'dark'; $('meta[name=theme-color]').content = p.wall; }
  // ---- 글
  say(html, { keep, cls = '' } = {}) { const a = document.activeElement, had = a !== this.el && this.el.contains(a); this.el.className = cls; this.el.innerHTML = html.replace(/([가-힣])([♭♯])/g, '$1\u2060\u200A\u2060$2').replace(/([♭♯](?:<\/b>)?)(?=[가-힣])/g, '$1\u2060'); if (!keep) { this.el.scrollTop = 0; this.show(); } if (had) this.el.focus({ preventScroll: true }); this.relay(); return this.el; }
  show() { this.el.classList.remove('in'); void this.el.offsetWidth; this.el.classList.add('in'); }
  // 아래쪽 조작 칸(고르기 단추들). 새로 나온 단추는 잠깐(GUARD) 받지 않아요: 손을 놓은 바로 그 자리에 나온 단추가 눌리지 않게
  play(html = '') { const p = this.pl, had = p.contains(document.activeElement); p.innerHTML = html; p.className = ''; this.pt = performance.now(); if (had) this.el.focus({ preventScroll: true }); this.relay(); return p; }
  tell(t) { if (!t) return; (this.sq = this.sq || []).push(String(t)); const l = $('#live'); l.textContent = ''; clearTimeout(this.tm); this.tm = setTimeout(() => { l.textContent = this.sq.splice(0).join(' '); }, 60); }
  where(t = '', live = true) { if (/그림으로 보여 줘요/.test(t)) this.fold(); /* [S12] 소리 대신 볼 그림이 나오면 띠를 걷어요 */ const w = $('#where'), l = live ? 'polite' : 'off'; if (w.getAttribute('aria-live') !== l) w.setAttribute('aria-live', l); if (this.wt !== t) { w.textContent = this.wt = t; if (this.port && $('#hud').offsetHeight !== this.hh) this.relay(); } }
  btn(q, label, on = true) { const b = $(q); if (b._l === label && b._n === on) return; b._l = label; b._n = on; const had = document.activeElement === b; if (b.textContent !== (label || '')) this[q] = performance.now(); b.hidden = !label; b.textContent = label || ''; b.disabled = !on; b.classList.toggle('soft', on === 'soft' || on === 'say'); b.classList.toggle('say', on === 'say'); if (had && (!label || !on)) this.el.focus({ preventScroll: true }); }
  main(label, fn, on = true) { this.btn('#btDo', label, on); this.doFn = fn; const c = on && /^(다음|누구의 곡|이어서 하기|선생님께|다시 보내기|처음으로|시작하기)/.test(label); if (c !== this.clear) { this.clear = c; this.side(); } }
  // 엉뚱한 데를 만졌을 때: 지금 누를 단추가 한 번 튀어요
  poke() { const b = $('#btDo'); if (b.hidden || b.disabled) return; b.classList.remove('poke'); void b.offsetWidth; b.classList.add('poke'); }
  skip(label, fn) { this.sk = label ? [label, fn] : null; this.side(); }
  // 한참 머물렀거나 소리가 안 나올 때만: 막힌 학생이 다음으로 갈 수 있게(채점은 '안 함'으로 남아요)
  side() { const s = this.sk, p = !s && this.pass && !this.clear && !this.calm; this.btn('#btSkip', s ? s[0] : p ? '그냥 넘어가기' : ''); this.skFn = s ? s[1] : p ? () => this.strip('이 활동을 하지 않고 넘어갈까요?', [['계속 하기', null], ['넘어가기', () => { if (!this.D.done[this.ch]) this.D.skip[`${this.ch} ${this.st}`] = 1; (this.passFn || (() => this.next()))(); }]]) : null; }
  strip(t, acts = []) { const s = $('#strip'), had = s.contains(document.activeElement); s.textContent = ''; this.sq0 = this.sx0 = false; if (t) { const p = document.createElement('p'); p.textContent = t; s.append(p); acts.slice(0, 2).forEach(([l, f]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = l; b.onclick = () => { this.strip(); f && f(); }; s.append(b); }); } this.lift = t && t !== ' ' /* 수업 메모는 그림 위에 겹쳐요 */ ? s.offsetHeight : 0; document.body.style.setProperty('--strip', `${t ? s.offsetHeight : 0}px`); if (had && !t) this.el.focus({ preventScroll: true }); if (this.live) this.relay(); }
  // ---- 조각 위에 붙는 이름표: at(){ return [x,y,z] } 자리를 따라다녀요. { px: [x, y] }를 돌려주면 화면의 점에 붙어요
  mark(key, html, { cls = '', at, dx = 0, dy = 0, fs } = {}) { let m = this.marks.get(key); if (html == null) { if (m) { m.el.remove(); this.marks.delete(key); } return null; } if (!m) { m = { el: document.createElement('span') }; if (at) { m.on = 0; m.el.style.visibility = 'hidden'; } /* [S4] 제자리를 찾기 전에는 숨겨요. 느린 기기에서 왼쪽 위 구석에 한 순간 보였어요 */ $('#marks').append(m.el); this.marks.set(key, m); this.stir(); } if (m.html !== html) m.el.innerHTML = m.html = html; m.el.className = 'mk ' + cls; if (at) m.at = at; m.dx = dx; m.dy = dy; m.fs = fs; return m; }
  unmark(re) { for (const k of [...this.marks.keys()]) if (!re || re.test(k)) this.mark(k, null); }
  // ---- 시간과 정리
  // 소리 파일 미리 받기: 첫째는 지금, 나머지는 첫 화면이 뜬 뒤에. 그 전에 실을 잡으면 load가 바로 받아요(프롤로그를 지나왔으면 hf는 이미 있어요)
  pre(a, ...rest) { const go = (l) => this.S.warm(...l.filter((k) => !this.S.ready(k))); go([a]); this.later(4000, () => go(rest)); }
  later(ms, fn) { const t = setTimeout(() => { this.stir(); fn(); }, ms); this.off.push(() => clearTimeout(t)); return t; }
  on(t, e, f, o) { t.addEventListener(e, f, o); this.off.push(() => t.removeEventListener(e, f, o)); }
  leave() { this.gen++; this.eyed = false; if (this.shut === 'step') this.shut = false; this.oncut = null; this.onsize = null; this.keyUp = null; this.fit = null; this.off.splice(0).forEach((f) => { try { f(); } catch (e) { console.warn(e); } }); this.tick = null; this.ptr = null; this.keyFn = null; this.S.hush(); this.S.stopTape(.2); this.seq && this.seq.stop(); this.seq = null; this.S.level1(); this.pass = this.calm = false; this.passFn = null; this.clear = false; this.vw = null; this.wd = null; this.unmark(); this.skip(); this.strip(); this.play(); this.where(''); document.body.classList.remove('held'); }
  // 활동 하나를 열어요. row: 순서 파일의 줄, mod: 활동 파일
  open(row, mod, k) { this.row = row; this.cur = mod; this.ch = row.id; this.pal2 = mod.pal; this.scene = null; this.S.trim(); this.fresh(); this.gs = this.warm = 0; this.seen0 = false; this.wall = hex(mod.pal.wall); this.live = true; this.go(row.id, k); this.seen0 = false; this.relay(); }
  close() { this.leave(); this.live = false; this.main(''); this.btn('#btPrev', ''); this.scene = null; this.heard = ''; this.nth = 0; /* [S14] 답을 고른 곡과, 작곡가를 만난 뒤 이어 할 문제(listen.js) */ $('#btMemo').hidden = true; }
  go(ch, k = 0) {
    if (ch !== this.ch) { this.up.open(ch, k); return; } this.leave(); $('#hit').setAttribute('aria-label', '실로 만든 조각'); this.stir(4000); const X = this.cur, s = X.steps[this.st = k = cl(k, 0, X.steps.length - 1)]; this.paint(X.pal); this.main(''); this.btn('#btPrev', k ? '이전' : '실로 돌아가기'); this['#btPrev'] = performance.now();
    this.D.at = [ch, k]; this.D.seen[ch] = Math.max(this.D.seen[ch] || 0, k + 1); store.save(); this.memo = s.memo; $('#btMemo').hidden = !(this.T && s.memo && s.memo.length); this.kh = s.keys || ''; this.tell(`${X.name}. ${this.kh}`); s.run(this, this.S); if (!document.body.classList.contains('wait')) this.el.focus({ preventScroll: true }); this.later(60000, () => { this.pass = true; this.side(); });
  }
  next() { if (this.st + 1 < this.cur.steps.length) this.go(this.ch, this.st + 1); else { if (this.T || !bare(this, this.ch)) this.D.done[this.ch] = 1; store.save(); this.up.finish('done'); } }
  prev() { this.rev = true; if (this.st) this.go(this.ch, this.st - 1); else this.up.finish('back'); this.rev = false; } // [S4] rev: 이전 단추로 돌아온 것이라, 다 해 본 활동은 결과부터 보여 줘요(세어 걸기, 사이 채우기)
  // 자리를 비우거나 전화가 오면 소리와 움직임을 함께 멈춰요
  cut() { this.cuts = (this.cuts || 0) + 1; this.S.hush(); this.S.stopTape(.03); this.seq && this.seq.stop(); this.oncut && this.oncut(); this.clip && this.clip.pause(); }
  // 귀로 확인: 처음 고른 답이 기록에 남아요. eye 1: 답이 보이는 그림을 보고 고름(eyed), 2: 고를 때 소리가 꺼져 있었음
  ear(id, ok, pick, x) { const e = this.D.ear[id]; if (!e) this.D.ear[id] = { ok: ok ? 1 : 0, a: pick, n: 1, ...(x ? { x } : {}), ...(this.eyed ? { eye: 1 } : this.mutely ? { eye: 2 } : {}) }; else e.n++; store.save(); }
  // 소리가 나지 않는 상태인지: 껐거나, 소리 장치가 없거나
  get mutely() { return this.S.muted || !!this.S.deaf; }
  // ---- 한 장. keep: 먼저 칠한 바탕 위에, bg: 안개 색, fade: 조각의 진하기
  step(dt) { this.t += dt; let mv = false; for (let i = 0; i < 3; i++) { const d = this.wallTo[i] - this.wall[i]; if (Math.abs(d) > .002) { this.wall[i] += d * (1 - Math.exp(-dt * 4)); mv = true; } } const c = this.cam.step(still ? 1 : dt, (this.vw && this.vw.k) || 2.6); this.mv = c || mv; }
  draw(dt, { keep = false, bg = this.wall, fade = 1, run = true } = {}) { const X = this.scene, L = this.L; L.keep = keep; L.fade = fade; if (run && this.tick) this.tick(dt, this.t); if (X) { if (X.kt && Math.abs(X.kt - X.ky) > 1e-4) X.ky += (X.kt - X.ky) * (1 - Math.exp(-dt * 4)); X.frame && X.frame(dt, this.t); L.begin(this.cam, bg, X.fog || [60, .02], this.t); X.draw(L); } else L.begin(this.cam, bg, [60, .02], this.t); }
  // 화면 가장자리에서 16px은 떨어지게
  inside(m, x) { if (!/tip/.test(m.el.className)) return x; const W = innerWidth; if (m.wh !== m.html + W) { m.wh = m.html + W; m.hw = m.el.offsetWidth / 2; } return Math.max(m.hw + 16, Math.min(W - m.hw - 16, x)); }
  // 바뀐 것만 고쳐 써요. 글자 크기가 조금씩 숨쉬는 동안에는 글자를 다시 그리지 않고 늘이기만 해요
  pin() { for (const m of this.marks.values()) { if (!m.at) continue; const w = m.at(), p = w && (w.px ? { x: w.px[0], y: w.px[1], w: 1 } : this.L.spot(w[0], w[1], w[2])), s = m.el.style; if (!p) { if (m.on !== 0) { s.visibility = 'hidden'; m.on = 0; } continue; } if (m.on !== 1) { s.visibility = ''; m.on = 1; } if (w.length > 3) { const o = w[3].toFixed(2); if (o !== m.op) s.opacity = m.op = o; } let k = ''; if (m.fs) { const z = m.fs * this.L.st.px / this.L.st.d / p.w; m.zn = Math.abs(z - m.z) < .02 ? m.zn + 1 : 0; m.z = z; if (!m.z0 || Math.abs(z / m.z0 - 1) > .1 || (m.zn > 5 && Math.abs(z - m.z0) > .05)) { m.z0 = z; s.fontSize = `${z.toFixed(1)}px`; } if (Math.abs(z / m.z0 - 1) > .004) k = ` scale(${(z / m.z0).toFixed(3)})`; } const t = `translate3d(${this.inside(m, p.x + m.dx).toFixed(1)}px,${(p.y + m.dy).toFixed(1)}px,0) translate(${w.px ? '0' : '-50%'},-50%)${k}`; if (t !== m.tf) s.transform = m.tf = t; } }
  // 느린 기기: 쉬지 않고 이어 그린 장 사이의 시간(가운데 값)을 보고, 두 번 잇따라 느리면 가벼운 화면으로, 그래도 느리면 선명도 → 그림자 → 선명도 차례로 하나씩 덜어요.
  // [S12] 1초 20장이 안 되면(far) 반 초만 보고 선명도와 그림자를 함께 덜어요. 시간은 화면의 시계(beat)로 재요. 셈에 쓰는 dt는 50ms에서 끊겨서, 그것으로 재면 1초 17장도 20장으로 보여 덜고도 나아지지 않았다며 되돌렸어요
  // 낮춰도 빨라지지 않으면(전지 아끼기로 1초 30장에 묶인 기기 등) 되돌려요. 그 뒤로는 아주 느릴 때만 다시 덜어요
  beat(n) { this.bn = n; this.bk = (this.bk || 0) + 1; }
  fresh() { this.gw = []; this.gt = 0; this.gl = 500; }
  gauge() {
    const n = this.bn, g = n - this.bl, on = this.bk - this.bd === 1; this.bl = n; this.bd = this.bk; if (!on || !this.scene || g > 1000) return this.fresh(); /* 쉬엄쉬엄 그리는 동안은 재지 않아요 */ if (this.warm < 500) { this.warm += g; return; }
    this.gw.push(g); this.gt += g; if (this.gt < this.gl || this.gw.length < 6) return; const m = this.gw.sort((a, b) => a - b)[this.gw.length >> 1], far = m > 50; if (!far && this.gl < 1400) { this.gl = 1400; return; } this.fresh();
    if (m < 25) { this.gs = 0; return; } if ((++this.gs < 2 && !(FX.lite && m > 45)) || (this.gz && !far)) return; this.gs = 0; this.warm = 250; const L = this.L, d = Math.min(L.q, window.devicePixelRatio || 1);
    if (!FX.lite) { if (this.lp !== false) { this.setLite(true); this.gb = m; if (far) L.q = 1; } else if (d > 1.25) L.q = 1.25; else this.gz = true; }
    else if (d > 1 || !FX.bare || L.q > .8) { if (this.gb == null) this.gb = m; if (d > 1 && !far) L.q = 1; else if (!FX.bare) { L.q = Math.min(L.q, 1); FX.bare = true; } else L.q = .75; }
    else { if (m > this.gb / 1.12 && m < 46) { L.q = 1.25; FX.bare = false; } this.gz = true; }
  }
  relay() { if (!this.live) return; const s = document.body.style; if (this.lift) { this.lift = $('#strip').offsetHeight; s.setProperty('--strip', `${this.lift}px`); } this.hh = $('#hud').offsetHeight; this.el.classList.toggle('more', this.el.scrollHeight > this.el.clientHeight + 3); s.setProperty('--hud', `${this.hh}px`); s.setProperty('--top', `${$('#top').offsetHeight}px`); s.setProperty('--play', `${this.pl.childElementCount ? this.pl.offsetHeight : 0}px`); this.screen(); if (this.sq0 && this.port && !$('#vid').hidden) { const q = this.free(); if (q.b - q.t < 70) { const n = this.sqt + 5000 - performance.now(); if (n <= 0) return this.fold(); this.later(n + 50, () => this.relay()); } } /* 세운 휴대폰에서 영상까지 열려 그림 자리가 없으면 띠가 비켜요. 까닭을 읽을 수 있게 5초는 보여 줘요 */ const F = this.short && !/open|form/.test(this.el.className) ? this.free().l : 0; document.body.classList.toggle('fold', F > 0); s.setProperty('--fold', `${Math.max(0, F - 4)}px`); if (this.wd) { this.wide(this.wd[0], this.wd[1]); this.fit && this.fit(); } else if (this.vw) this.view(this.vw); this.onsize && this.onsize(); }
  // ---- 소리가 안 날 때: 알리고, 켜 보거나 소리 없이 이어 갈 길을 줘요
  // [S12] 닫으면(shut) 소리를 다시 켰다 끌 때까지, 저절로 걷으면(fold) 이 단계에서만 다시 띄우지 않아요
  fold() { this.shut = this.shut || 'step'; if (this.sq0) this.strip(); }
  quiet() { if (this.S.muted && !this.sq0 && !this.shut) { this.strip('소리가 꺼져 있어요.', [['소리 켜기', () => this.S.mute(false)], ['닫기', () => { this.shut = true; }]]); this.sq0 = true; this.sqt = performance.now(); if (this.live && !$('#vid').hidden) this.relay(); } }
  nosound() { if (!this.live || this.sx0 || this.S.deaf) return; this.cut(); this.where(''); this.pass = true; this.calm = false; this.side(); this.strip('소리가 준비되지 않았어요. 기기 소리와 인터넷을 확인해 주세요.', [['다시 해 보기', () => { this.S.unlock(); this.go(this.ch, this.st); }], ['소리 없이 하기', () => { this.S.deafen(true); this.go(this.ch, this.st); }]]); this.sx0 = true; }
  bind() {
    const hit = (q, fn) => { $(q).onclick = () => { if (performance.now() - (this[q] || 0) > GUARD) fn(); }; }; hit('#btDo', () => { this.S.unlock(); if (this.clear) delete this.D.skip[`${this.ch} ${this.st}`]; /* 제대로 마친 단계는 건너뛴 것이 아니에요 */ this.doFn && this.doFn(); }); hit('#btSkip', () => this.skFn && this.skFn()); hit('#btPrev', () => this.prev());
    this.pl.addEventListener('click', (e) => { if (performance.now() - (this.pt || 0) < GUARD) { e.preventDefault(); e.stopPropagation(); } }, true);
    $('#btMemo').onclick = () => { if (!this.live) return; /* 장면의 메모는 frame.js가 띄워요 */ if ($('#strip').childElementCount) this.strip(); else { this.strip(' ', [['닫기', null]]); const p = $('#strip p'); p.className = 'memo'; p.tabIndex = 0; p.innerHTML = (this.board ? [...this.memo.map((t, i) => (i < 2 || i === 3 ? t : '')), '답은 칠판에서 가려요. 수업 모드를 끄거나, 미리 인쇄하거나, 휴대폰에서 주소 끝에 ?교사를 붙여 열어 보세요.'].map((t, i, a) => [t, i === a.length - 1 ? '나올 대답' : NOTE[i]]) : this.memo.map((t, i) => [t, NOTE[i]])).map(([t, k]) => (t ? `<span><b>${k}</b> ${esc(t)}</span>` : '')).join(''); this.relayStrip(); } };
    let rz; const re = (ms) => () => { clearTimeout(rz); rz = setTimeout(() => this.relay(), ms); }; addEventListener('resize', re(120)); if (window.ResizeObserver) { const o = new ResizeObserver(re(60)); o.observe($('#hud')); o.observe(this.el); }
    for (const t of ['pointerdown', 'pointermove', 'pointerup', 'keydown', 'resize']) addEventListener(t, () => this.stir(), { capture: true, passive: true });
    this.S.addEventListener('halt', () => this.live && this.cut()); this.S.addEventListener('fail', () => this.nosound()); this.S.addEventListener('mute', () => { this.clip && this.clip.mute(this.S.muted); this.shut = false; if (!this.S.muted && this.sq0) this.strip(); });
  }
  relayStrip() { document.body.style.setProperty('--strip', `${$('#strip').offsetHeight}px`); }
  // 자판. 활동이 쓰지 않은 글쇠는 false를 돌려주지 않아요
  key(e) { if (e.key === 'Escape') { if ($('#strip').childElementCount) this.strip(); return; } if (this.kh && (e.key === 'Tab' || /^Arrow/.test(e.key))) { this.where(this.kh, false); this.kh = ''; } const a = document.activeElement; if (!this.keyFn || (a && /^(INPUT|TEXTAREA|SELECT|BUTTON|SUMMARY)$/.test(a.tagName) && (e.key === 'Enter' || e.key === ' ' || a.tagName !== 'BUTTON')) || e.ctrlKey || e.metaKey || e.altKey) return; if (this.keyFn(e.key, e) === false) e.preventDefault(); }
  ev(t, x) { const p = this.ptr; if (p && p[t]) p[t]({ x: x.clientX, y: x.clientY, u: x.clientX / innerWidth, v: x.clientY / innerHeight, touch: x.pointerType === 'touch', t: x.timeStamp }); }
}
