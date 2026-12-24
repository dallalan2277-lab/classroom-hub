/* 국악기 전시실의 무대: 3D 모형 렌더를 돌려 보고, 단서 자리를 가까이 보고, 무엇이 떨리는지 보여 줘요.
 * 저장·채점과는 상관없는 화면 부품이에요. 모형 정보는 obj.js(window.OBJ), 그림은 obj/<번호>/.
 * 실시간 3D 대신 미리 렌더한 사진을 넘겨서, 느린 태블릿에서도 가벼워요.
 */
window.Stage = (function () {
  'use strict';
  var OBJ = window.OBJ || {}, stages = [];
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  function reduce() { return mqReduce.matches; }
  var conn = navigator.connection || {};
  var LITE = !!conn.saveData || /(^|-)2g/.test(conn.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory < 2);
  // 최근에 돌려 본 악기의 회전 사진은 들고 있다가 다시 써요. 방에 들어올 때마다 새로 만들면 같은 사진이 그래픽 메모리에 겹쳐 쌓여요
  var kept = [], LOW = LITE || navigator.deviceMemory <= 4;
  function frames(id) { var k = kept.filter(function (x) { return x.id === id; })[0] || { id: id, im: [] }; kept = kept.filter(function (x) { return x !== k; }).concat(k).slice(LOW || !navigator.deviceMemory ? -2 : -3); return k.im; }   // 메모리를 알려 주지 않는 사파리도 적게
  function src(id, f) { return 'obj/' + id + '/' + f + '.webp'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function html(id, name, o) {
    var m = OBJ[id]; if (!m) return '';
    o = o || {};
    return '<div class="stage" data-obj="' + id + '" style="--ar:' + (m.w / m.h).toFixed(4) + '">' +
      '<div class="st-cam"><img class="st-hero" src="' + src(id, 'h') + '" width="' + m.w + '" height="' + m.h + '" alt="' + name + ' 모형" decoding="async"' + (o.lazy ? ' loading="lazy"' : ' fetchpriority="high"') + ' draggable="false">' +
      '<canvas class="st-spin" aria-hidden="true"></canvas><canvas class="st-fx" aria-hidden="true"></canvas><span class="st-mark" aria-hidden="true" hidden></span></div></div>';
  }
  // 악기 작은 그림. 들어갈 칸(W × H, CSS px)을 알려 주면 그 크기에 맞는 것을 받아요: s = 긴 변 320px, t = 620px
  function thumb(id, W, H) {
    var m = OBJ[id]; if (!m) return ''; var a = m.t[0] / m.t[1], w = W ? Math.min(W, H * a) : 0, big = !w || Math.max(w, w / a) * (window.devicePixelRatio || 1) > 340;
    return '<img class="thumb" src="' + src(id, big ? 't' : 's') + '" width="' + m.t[0] + '" height="' + m.t[1] + '" alt="" loading="lazy" decoding="async" draggable="false">';
  }
  function controls(id, name, vib, hear) {
    var m = OBJ[id]; if (!m) return ''; if (!m.dyn || !m.dyn.kind) vib = '';
    return '<div class="st-ui" data-for="' + id + '">' +
      (m.n ? '<label class="st-turn"><span>돌려 보기</span><input type="range" min="0" max="' + m.n + '" value="0" step="1" aria-label="' + name + ' 돌려 보기" data-turn></label>' : '') +
      (hear ? '<button type="button" class="st-btn" data-hear>소리 듣기</button>' : '') +
      (vib ? '<button type="button" class="st-btn" data-vib aria-pressed="false">무엇이 떨리나</button><p class="st-cap" role="status" data-cap hidden>' + vib + '</p>' : '') + '<button type="button" class="st-btn st-whole" data-whole hidden>전체 보기</button></div>';
  }

  function Stage(room) {
    this.room = room; this.el = room.querySelector('.stage'); this.id = this.el.getAttribute('data-obj'); this.m = OBJ[this.id];
    this.cam = this.el.querySelector('.st-cam'); this.hero = this.el.querySelector('.st-hero'); this.cv = this.el.querySelector('.st-spin'); this.fx = this.el.querySelector('.st-fx'); this.mark = this.el.querySelector('.st-mark');
    this.turn = room.querySelector('[data-turn]'); this.vb = room.querySelector('[data-vib]'); this.wb = room.querySelector('[data-whole]'); this.cap = room.querySelector('[data-cap]');
    this.f = 0; this.want = 0; this.im = []; this.vib = false; this.raf = 0; this.t0 = 0; this.focus = null; this.dead = false;
    this.fit(); this.bind(); this.el.classList.add('is-set'); this.place(); void this.cam.offsetWidth; this.el.classList.remove('is-set');
  }
  // 자리 하나([x, y])든 여러 개([[x, y], …])든 목록으로
  function pts(v) { return !v || !v.length ? [] : Array.isArray(v[0]) ? v : [v]; }
  var CQ = !!(window.CSS && CSS.supports && CSS.supports('width', '1cqw'));
  var P = Stage.prototype;
  // 컨테이너 단위를 모르는 오래된 브라우저에서는 무대 크기를 직접 계산해요
  P.fit = function () { if (CQ) return; var c = getComputedStyle(this.el), w = this.el.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), h = this.el.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom), a = this.m.w / this.m.h, W = Math.min(w, h * a); if (W > 0) { this.cam.style.width = W + 'px'; this.cam.style.height = W / a + 'px'; } };
  P.on = function (t, ev, fn, opt) { var s = this; t.addEventListener(ev, fn, opt); (this.off = this.off || []).push(function () { t.removeEventListener(ev, fn, opt); }); return s; };
  P.bind = function () {
    var s = this, n = this.m.n || 0, drag = null;
    if (n) {
      this.el.classList.add('can-turn');
      this.on(this.el, 'pointerdown', function (e) {
        if (e.button || (drag && drag.go)) return;                  // 한 손가락으로 돌리는 중이면 다른 손가락은 무시
        drag = { x: e.clientX, y: e.clientY, f: s.f, go: false, id: e.pointerId };
      });
      this.on(this.el, 'pointermove', function (e) {
        if (!drag || e.pointerId !== drag.id || !s.el.clientWidth) return;
        if (e.pointerType === 'mouse' && !(e.buttons & 1)) { up(); return; }
        var dx = e.clientX - drag.x;
        if (!drag.go) { if (Math.abs(dx) < 6) return; drag.go = true; cancelAnimationFrame(s.sp); drag.f = s.f; s.load(); s.setVib(false); try { s.el.setPointerCapture(e.pointerId); } catch (x) {} s.el.classList.add('is-drag'); }
        s.show(drag.f + dx / s.el.clientWidth * n * .9, true);
      });
      var up = function (e) { if (e && drag && e.pointerId !== undefined && e.pointerId !== drag.id) return; var go = drag && drag.go; drag = null; if (go) { s.el.classList.remove('is-drag'); s.place(); } };
      this.on(window, 'pointerup', up); this.on(window, 'pointercancel', up); this.on(window, 'blur', up);
      if (this.turn) { this.on(this.turn, 'input', function () { cancelAnimationFrame(s.sp); s.setVib(false); s.load(); s.show(+s.turn.value); }); this.on(this.turn, 'pointerdown', function () { s.load(); }); }
    }
    if (this.vb) this.on(this.vb, 'click', function () { s.setVib(!s.vib); });
    if (this.wb) this.on(this.wb, 'click', function () { s.whole(); });
    if (typeof ResizeObserver === 'function') { this.ro = new ResizeObserver(function () { s.fit(); s.place(); if (s.vib) s.fxSize(); }); this.ro.observe(this.el); }
    if (typeof IntersectionObserver === 'function') {
      this.io = new IntersectionObserver(function (en) { s.seen = en[en.length - 1].isIntersecting; if (s.vib && s.seen && !s.raf) s.tick(); }, { rootMargin: '80px' }); this.io.observe(this.el);
    }
  };
  // 회전 사진: 4장 간격으로 먼저, 나머지를 채워요. 돌리려고 할 때만 받아요
  P.load = function () {
    if (this.loading || !this.m.n) return; this.loading = true;
    var s = this, n = this.m.n, order = [], k, step = LITE ? 3 : 1; this.im = frames(this.id);
    [4, 2, 1].forEach(function (g) { for (k = 0; k < n; k += g) if (!s.im[k] && order.indexOf(k) < 0 && (step === 1 || k % step === 0)) order.push(k); });
    var next = function () {
      if (s.dead || !order.length) return; var i = order.shift(), im = new Image(); im.decoding = 'async'; im.src = src(s.id, pad(i));
      var done = function () { if (s.dead) return; if (im.naturalWidth) { s.im[i] = im; if (s.f !== 0) s.draw(); } next(); };
      if (im.decode) im.decode().then(done, done); else { im.onload = done; im.onerror = done; }
    };
    for (k = 0; k < 4; k++) next();
  };
  P.near = function (f) {
    var n = this.m.n, d; for (d = 0; d <= n / 2; d++) { if (this.im[(f + d) % n]) return this.im[(f + d) % n]; if (this.im[(f - d + n) % n]) return this.im[(f - d + n) % n]; } return null;
  };
  P.show = function (f, sync) {
    var n = this.m.n; if (!n) return; f = ((Math.round(f) % n) + n) % n; if (this.turn && (sync || document.activeElement !== this.turn)) this.turn.value = f; if (f === this.f && f !== 0) return;
    this.f = f; this.draw(); this.place();
  };
  P.draw = function () {
    if (this.f === 0) { this.el.classList.remove('is-turned'); return; }
    var im = this.near(this.f); if (!im) return;
    if (this.cv.width !== im.naturalWidth) { this.cv.width = im.naturalWidth; this.cv.height = im.naturalHeight; }
    var c = this.cv.getContext('2d', LOW ? { willReadFrequently: true } : undefined); c.clearRect(0, 0, this.cv.width, this.cv.height); c.drawImage(im, 0, 0); this.el.classList.add('is-turned');
  };
  P.spinTo = function (f, done) {
    var s = this, n = this.m.n || 1, a = this.f, d = ((f - a) % n + n) % n; if (d > n / 2) d -= n;
    cancelAnimationFrame(this.sp); if (f) this.load(); if (!d || reduce()) { this.show(f, true); if (done) done(); return; }
    this.load(); var t0 = 0, dur = 380 + Math.abs(d) * 26;
    var step = function (t) { if (s.dead) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - q, 3); s.show(a + d * e, true); if (q < 1) s.sp = requestAnimationFrame(step); else if (done) done(); };
    this.sp = requestAnimationFrame(step);
  };
  // 단서 자리 가까이 보기. 정면에서 안 보이는 자리면 보이는 각도까지 돌려요
  P.look = function (key, label) {
    var a = this.m.a && this.m.a[key]; if (!a || !a.length) return false; var f = 0, n = this.m.n || 1, d;
    if (a.length > 1 && !a[0][2]) for (d = 1; d <= n / 2; d++) { if (a[d] && a[d][2]) { f = d; break; } if (a[n - d] && a[n - d][2]) { f = n - d; break; } }
    cancelAnimationFrame(this.sp); this.setVib(false); this.focus = { a: a, label: label, z: f ? 1.7 : 2.3 }; this.el.classList.add('is-near'); if (this.wb) this.wb.hidden = false;
    if (f !== this.f) this.spinTo(f); this.place(); return true;
  };
  // 정면으로 볼 때는 악기가 무대를 채우게 키워요(그림에는 돌릴 때 쓸 여백이 있어서). 돌리는 동안은 전체 크기로
  P.home = function (any) {
    var b = this.m.b, w = this.cam.offsetWidth, h = this.cam.offsetHeight, W = this.el.clientWidth, H = this.el.clientHeight; if (!b || !w || !h || (!any && (this.f || this.el.classList.contains('is-drag')))) return null;
    var top = this.vib && this.cap ? this.cap.getBoundingClientRect().top - this.el.getBoundingClientRect().top : H, low = top < H - 24; if (low) H = Math.max(H * .5, top - 6);      // 떨림 설명이 악기를 가리지 않게 자리를 내줘요
    var s = Math.min(W * .94 / ((b[2] - b[0]) * w), H * .9 / ((b[3] - b[1]) * h), 2.2); return s < 1.04 && !low ? null : { s: s, x: W / 2 - this.cam.offsetLeft - (b[0] + b[2]) / 2 * w * s, y: H / 2 - this.cam.offsetTop - (b[1] + b[3]) / 2 * h * s };
  };
  P.place = function () {
    var F = this.focus, o = this.home(!!F); this.k = o ? o.s : 1;
    if (!F) { this.cam.style.transform = o ? 'translate(' + o.x.toFixed(1) + 'px,' + o.y.toFixed(1) + 'px) scale(' + o.s.toFixed(3) + ')' : ''; return; }
    var p = F.a[Math.min(this.f, F.a.length - 1)] || F.a[0], w = this.cam.offsetWidth, h = this.cam.offsetHeight, W = this.el.clientWidth, H = this.el.clientHeight;
    var z = Math.min(3.2, Math.max(F.z, this.k * 1.6)), cx = this.cam.offsetLeft, cy = this.cam.offsetTop, x = W / 2 - (cx + p[0] * w * z), y = H / 2 - (cy + p[1] * h * z);
    this.cam.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + z + ')';
    this.mark.hidden = false; this.mark.style.left = p[0] * 100 + '%'; this.mark.style.top = p[1] * 100 + '%'; this.mark.style.setProperty('--z', 1 / z);
  };
  P.whole = function () { cancelAnimationFrame(this.sp); if (this.wb && document.activeElement === this.wb) { var to = this.turn || this.vb; if (to) to.focus({ preventScroll: true }); } this.focus = null; this.mark.hidden = true; this.el.classList.remove('is-near'); if (this.wb) this.wb.hidden = true; if (this.f) this.spinTo(0); this.place(); };

  /* ---------- 무엇이 떨리나 ---------- */
  P.setVib = function (on) {
    on = !!on && !!(this.m.dyn && this.m.dyn.kind); if (on === this.vib) return; this.vib = on;
    if (this.vb) this.vb.setAttribute('aria-pressed', String(on)); if (this.cap) this.cap.hidden = !on; this.el.classList.toggle('is-vib', on); if (!this.focus) this.place();
    cancelAnimationFrame(this.raf); this.raf = 0;
    if (!on) { var c = this.fx.getContext('2d'); c.clearRect(0, 0, this.fx.width, this.fx.height); return; }
    if (this.focus) this.whole();
    var s = this, go = function () { if (!s.vib || s.dead) return; cancelAnimationFrame(s.raf); s.raf = 0; s.fxSize(); s.t0 = 0; s.tick(); };
    if (this.f) this.spinTo(0, go); else go();                    // 정면으로 다 돌아온 뒤에 떨림을 그려요
  };
  P.fxSize = function () { var d = Math.min(1.5, window.devicePixelRatio || 1) * Math.min(1.8, this.k || 1); this.fx.width = Math.round(this.cam.offsetWidth * d); this.fx.height = Math.round(this.cam.offsetHeight * d); if (reduce() && !this.f) this.paint(.32); };
  P.tick = function () {
    var s = this; if (!this.vib || this.dead || this.f) { this.raf = 0; return; } if (this.seen === false) { this.raf = 0; return; }
    if (reduce()) { this.paint(.32); return; }
    this.raf = requestAnimationFrame(function (t) { s.t0 = s.t0 || t; if (!s.last || t - s.last > 24) { s.last = t; s.paint((t - s.t0) / 1000); } s.tick(); });
  };
  var INK = '255,226,138';
  function poly(c, pts, close) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); if (close) c.closePath(); }
  function along(pts, q) { var L = [0], i, d; for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); d = q * L[L.length - 1]; for (i = 1; i < pts.length - 1 && L[i] < d; i++); var k = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1), a = pts[i - 1], b = pts[i], l = (L[i] - L[i - 1]) || 1; return { p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], n: [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], len: L[L.length - 1] }; }
  P.paint = function (t) {
    var c = this.fx.getContext('2d'), w = this.fx.width, h = this.fx.height, D = this.m.dyn, u = Math.max(w, h) / 900, px = function (p) { return [p[0] * w, p[1] * h]; };
    c.clearRect(0, 0, w, h); c.lineCap = 'round'; c.lineJoin = 'round';
    if (D.kind === 'strings') D.strings.forEach(function (s, i) {
      var on = (t * 1.6 - i * (4 / D.strings.length)) % 4.4, e = reduce() ? 1 : on < 0 ? 0 : Math.exp(-on * 1.1), pts = s.p.map(px); if (e < .04) return;
      for (var k = 0; k + 1 < pts.length; k++) {
        var a = pts[k], b = pts[k + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 30 * u) continue; var nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, A = Math.min(13 * u, L * .03) * e;
        for (var g = -3; g <= 3; g++) { var ph = g / 3; c.beginPath(); for (var j = 0; j <= 28; j++) { var q = j / 28, v = Math.sin(Math.PI * q) * A * ph * (1 + .15 * Math.sin(t * 40 + g)); c[j ? 'lineTo' : 'moveTo'](a[0] + (b[0] - a[0]) * q + nx * v, a[1] + (b[1] - a[1]) * q + ny * v); } c.strokeStyle = 'rgba(' + INK + ',' + (.24 + .5 * (1 - Math.abs(ph))) * Math.min(1, e * 1.5) + ')'; c.lineWidth = 1.5 * u; c.stroke(); }
      }
    });
    else if (D.kind === 'air' && D.rp > .15) {                       // 훈처럼 둥근 그릇: 몸체 안 공기 덩어리가 통째로 부풀었다 줄어요
      var B = this.m.b, ox = (B[0] + B[2]) / 2 * w, oy = (B[1] * .44 + B[3] * .56) * h, rx = (B[2] - B[0]) * .42 * w, ry = (B[3] - B[1]) * .38 * h, m0 = px(D.path[0]);
      for (var y0 = 1; y0 <= 8; y0++) { var qy = y0 / 8, wv = Math.sin(t * 7 - qy * 6), ry1 = qy * (1 + .05 * wv); c.beginPath(); c.ellipse(ox, oy, rx * ry1, ry * ry1, 0, 0, 7); c.strokeStyle = 'rgba(' + INK + ',' + (.3 + .5 * Math.max(0, wv)) + ')'; c.lineWidth = 2.2 * u; c.stroke(); }
      for (var z0 = 0; z0 < 3; z0++) { var zz = (t * .8 + z0 / 3) % 1; c.beginPath(); c.ellipse(m0[0], m0[1], (22 + zz * 46) * u, (9 + zz * 20) * u, 0, 0, 7); c.strokeStyle = 'rgba(' + INK + ',' + .85 * (1 - zz) + ')'; c.lineWidth = 2.2 * u; c.stroke(); }
    } else if (D.kind === 'air' && D.rp > .08) {                      // 나각처럼 소라 껍데기: 취구에서 넓은 입구로 갈수록 고리가 커져요
      var S = px(D.path[0]), E = px(D.path[D.path.length - 1]), M = [0, 0]; D.path.forEach(function (p) { var q = px(p); M[0] += q[0] / D.path.length; M[1] += q[1] / D.path.length; });
      for (var i1 = 0; i1 < 11; i1++) { var v = (i1 / 11 + (reduce() ? 0 : t * .16)) % 1, k1 = 1 - v, gx = k1 * k1 * S[0] + 2 * k1 * v * M[0] + v * v * E[0], gy = k1 * k1 * S[1] + 2 * k1 * v * M[1] + v * v * E[1], gr = D.rp * w * (.1 + .95 * v); c.beginPath(); c.ellipse(gx, gy, gr * .46, gr, Math.atan2(k1 * (M[1] - S[1]) + v * (E[1] - M[1]), k1 * (M[0] - S[0]) + v * (E[0] - M[0])), 0, 7); c.strokeStyle = 'rgba(' + INK + ',' + .9 * Math.min(1, v * 6, (1 - v) * 4) + ')'; c.lineWidth = 2.4 * u; c.stroke(); }
    } else if (D.kind === 'air') {
      var path = D.path.map(px), n = 58, R = Math.max(6 * u, (D.rp || .012) * w);
      for (var i = 0; i < n; i++) {                                   // 공기가 촘촘해졌다 성글어졌다 해요(소밀파)
        var q0 = i / n, q = q0 + Math.sin(q0 * Math.PI * 5 - t * 7) * .017, o = along(path, Math.max(0, Math.min(1, q))), al = .34 + .5 * Math.max(0, Math.cos(q0 * Math.PI * 5 - t * 7));
        c.beginPath(); c.moveTo(o.p[0] - o.n[0] * R, o.p[1] - o.n[1] * R); c.lineTo(o.p[0] + o.n[0] * R, o.p[1] + o.n[1] * R); c.strokeStyle = 'rgba(' + INK + ',' + al + ')'; c.lineWidth = 2.1 * u; c.stroke();
      }
      var en = along(path, 1), dir = [en.n[1], -en.n[0]];
      for (var r = 0; r < 3; r++) { var rr = ((t * .8 + r / 3) % 1); c.beginPath(); c.arc(en.p[0] + dir[0] * 10 * u, en.p[1] + dir[1] * 10 * u, (14 + rr * 74) * u, Math.atan2(dir[1], dir[0]) - .7, Math.atan2(dir[1], dir[0]) + .7); c.strokeStyle = 'rgba(' + INK + ',' + .8 * (1 - rr) + ')'; c.lineWidth = 2.4 * u; c.stroke(); }
      [].concat(pts(D.reed), pts(D.membrane)).forEach(function (p0) { var p = px(p0); for (var g = 0; g < 3; g++) { c.beginPath(); c.arc(p[0], p[1], (9 + g * 7 + 3 * Math.sin(t * 34 + g)) * u, 0, 7); c.strokeStyle = 'rgba(' + INK + ',' + (.95 - g * .28) + ')'; c.lineWidth = 2 * u; c.stroke(); } });
    } else if (D.kind === 'reeds') D.tubes.forEach(function (tb, i) {
      if ([2, 6, 12].indexOf(i) < 0) return; var a = px(tb.b), b = px(tb.t), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
      for (var k = 0; k < 26; k++) { var q0 = k / 26, q = q0 + Math.sin(q0 * 12 - t * 7 + i) * .014, W = 7 * u; var x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q; c.beginPath(); c.moveTo(x - nx * W, y - ny * W); c.lineTo(x + nx * W, y + ny * W); c.strokeStyle = 'rgba(' + INK + ',' + (.3 + .5 * Math.max(0, Math.cos(q0 * 12 - t * 7 + i))) + ')'; c.lineWidth = 2 * u; c.stroke(); }
      for (var g = 0; g < 3; g++) { c.beginPath(); c.arc(a[0], a[1], (8 + g * 6 + 2.5 * Math.sin(t * 34 + g)) * u, 0, 7); c.strokeStyle = 'rgba(' + INK + ',' + (.95 - g * .28) + ')'; c.lineWidth = 2 * u; c.stroke(); }
    });
    else if (D.kind === 'skins') D.skins.forEach(function (s, i) {
      var ct = px(s.p), rim = s.rim.map(px), on = (t * 1.3 - i * .7) % 1.9, e = reduce() ? .8 : on < 0 ? 0 : Math.exp(-on * 1.7);
      for (var g = 1; g <= 5; g++) { var q = (g / 5 + (reduce() ? 0 : on * .35)) % 1, z = q * .94; poly(c, rim.map(function (p) { return [ct[0] + (p[0] - ct[0]) * z, ct[1] + (p[1] - ct[1]) * z]; }), true); c.strokeStyle = 'rgba(' + INK + ',' + .95 * e * (1 - q * .5) + ')'; c.lineWidth = (1.5 + 3 * e) * u; c.stroke(); }
    });
    else if (D.kind === 'items') D.items.forEach(function (s, i) {
      var on = (t * 2.2 - i * .55) % (D.items.length * .55 + 1.2), e = reduce() ? (i % 5 === 0 ? .8 : 0) : on < 0 ? 0 : Math.exp(-on * 1.3); if (e < .05) return; var ct = px(s.p), rim = (s.rim || []).map(px);
      for (var g = 0; g < 3; g++) { var z = 1 + (reduce() ? .1 : on * .16) + g * .09 + .025 * Math.sin(t * 46 + g); if (rim.length) poly(c, rim.map(function (p) { return [ct[0] + (p[0] - ct[0]) * z, ct[1] + (p[1] - ct[1]) * z]; }), true); else { c.beginPath(); c.arc(ct[0], ct[1], 26 * u * z, 0, 7); } c.strokeStyle = 'rgba(' + INK + ',' + e * (.95 - g * .28) + ')'; c.lineWidth = (3 - g * .7) * u; c.stroke(); }
    });
    else (D.hit || (D.strike ? [D.strike] : [])).concat(D.teeth ? D.teeth.filter(function (_, i) { return i === Math.floor(t * 14) % (D.teeth.length + 12); }) : []).forEach(function (p0, i) {
      var p = px(p0), on = (t * 1.1 + (D.teeth ? 0 : i * .4)) % 1.6, e = reduce() ? .8 : Math.exp(-on * 1.5);
      for (var g = 0; g < 4; g++) { c.beginPath(); c.arc(p[0], p[1], (12 + g * 13 + (reduce() ? 0 : on * 34)) * u, 0, 7); c.strokeStyle = 'rgba(' + INK + ',' + e * (.95 - g * .2) + ')'; c.lineWidth = (3.2 - g * .5) * u; c.stroke(); }
    });
  };
  P.destroy = function () { this.dead = true; cancelAnimationFrame(this.raf); cancelAnimationFrame(this.sp); (this.off || []).forEach(function (f) { f(); }); if (this.ro) this.ro.disconnect(); if (this.io) this.io.disconnect(); this.im = []; this.cv.width = this.cv.height = this.fx.width = this.fx.height = 0; };

  // 방(room) = .stage와 조작 단추를 함께 담은 칸. 보이는 방만 살려 둬요
  function mount(room) { if (!room || !room.querySelector('.stage')) return null; if (room._stage) return room._stage; if (!OBJ[room.querySelector('.stage').getAttribute('data-obj')]) return null; var s = new Stage(room); room._stage = s; stages.push(s); return s; }
  function clear() { stages.forEach(function (s) { s.destroy(); s.room._stage = null; }); stages = []; }
  return { html: html, controls: controls, mount: mount, clear: clear, has: function (id) { return !!OBJ[id]; }, info: function (id) { return OBJ[id]; }, thumb: thumb, reduce: reduce };
})();
