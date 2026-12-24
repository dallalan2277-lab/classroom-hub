/* 시작 화면의 책가도. 폭(bay)마다 렌더한 그림 위에 칸(cell)을 링크로 얹어요.
 * 칸마다 '불 켠' 그림(lit)이 겹쳐 있고, 가리킨 자리나 화면 가운데에 가까운 칸부터 등불을 비춘 듯 밝아져요.
 * 칸 자리는 shelf-data.js(window.SHELF)에 있어요.
 */
window.Shelf = (function () {
  'use strict';
  var D = window.SHELF && Array.isArray(window.SHELF.bays) && window.SHELF.bays.length ? window.SHELF : null, live = null;
  // 화면이 작거나 기기가 약하면 작은 그림을 받아요
  function pick(u) { var h = Math.min(window.innerHeight - 172, window.innerWidth * 1.39) * Math.min(2, window.devicePixelRatio || 1); return D.small && (h <= D.small * 1.25 || navigator.deviceMemory <= 2) ? u.replace('.webp', 's.webp') : u; }
  function pc(v) { return (v * 100).toFixed(3) + '%'; }
  function at(r) { return 'left:' + pc(r[0]) + ';top:' + pc(r[1]) + ';width:' + pc(r[2]) + ';height:' + pc(r[3]); }
  function html(title, link) {
    if (!D) return '<section class="hero">' + title + '</section>';
    return '<section class="shelf" aria-label="책가도 전시관"><div class="shelf-run" tabindex="0" role="group" aria-label="책가도. 옆으로 밀어 악기 22종을 볼 수 있어요">' + D.bays.map(function (b, i) {
      return '<div class="bay" style="--ar:' + b.ar + '"><img src="' + pick(b.img) + '" alt="" width="' + b.w + '" height="' + b.h + '" decoding="async"' + (i > 1 ? ' loading="lazy"' : ' fetchpriority="high"') + ' draggable="false">' +
        (b.plate ? '<div class="plate" style="' + at(b.plate) + '">' + title + '</div>' : '') +
        b.cells.map(function (c) {
          var l = link(c[0]), w = c[3], h = c[4];
          return '<a class="cell" href="' + l.href + '" draggable="false" style="left:' + pc(c[1]) + ';top:' + pc(c[2]) + ';width:' + pc(w) + ';height:' + pc(h) + '"><i class="lit" data-lit="' + pick(b.lit) + '" style="background-size:' + pc(1 / w) + ' ' + pc(1 / h) + ';background-position:' + pc(w < 1 ? c[1] / (1 - w) : 0) + ' ' + pc(h < 1 ? c[2] / (1 - h) : 0) + '"></i><span class="cn"><b>' + l.name + '</b></span></a>';
        }).join('') + '</div>';
    }).join('') + '</div><div class="shelf-nav" role="group" aria-label="책가도에서 볼 자리">' + D.bays.map(function (b, i) { return '<button type="button" data-room="' + ['wind', 'strings', 'perc'][i] + '" data-bay="' + i + '" aria-pressed="' + !i + '">' + b.name + '</button>'; }).join('') + '</div></section>';
  }
  function mount(root) {
    clear(); var run = root.querySelector('.shelf-run'); if (!run) return;
    var cells = Array.prototype.slice.call(run.querySelectorAll('.cell')), lits = cells.map(function (c) { return c.querySelector('.lit'); }), box = [], was = [], off = [], raf = 0, calm = 0, raf2 = 0, P = { x: -1, y: 0 }, drag = null;
    var grow = 1, red = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function on(t, e, f, o) { t.addEventListener(e, f, o); off.push(function () { t.removeEventListener(e, f, o); }); }
    function measure() { var r = run.getBoundingClientRect(); box = cells.map(function (c) { var b = c.getBoundingClientRect(); return [b.left - r.left + run.scrollLeft + b.width / 2, b.top - r.top + b.height / 2]; }); ask(); }
    function light() {
      raf = 0; var W = run.clientWidth, H = run.clientHeight, x = (P.x < 0 ? W * .5 : P.x) + run.scrollLeft, y = P.x < 0 ? H * .5 : P.y, R = Math.max(H * .62, 260) * Math.max(.02, grow);
      box.forEach(function (b, i) {
        var near = b[0] > run.scrollLeft - W * .4 && b[0] < run.scrollLeft + W * 1.4; if (near && !lits[i].style.backgroundImage) lits[i].style.backgroundImage = 'url(' + lits[i].getAttribute('data-lit') + ')';
        var d = Math.hypot(b[0] - x, (b[1] - y) * .8) / R, v = near ? Math.round(Math.max(0, Math.min(1, 1.25 - d * d)) * 50) / 50 : 0;
        if (v !== was[i]) { was[i] = v; lits[i].style.opacity = v; }          // 달라진 칸만 고쳐요
      });
    }
    // 책가도가 움직이는 동안은 칸마다 따로 번지는 효과를 꺼요. 프레임마다 22칸이 다시 시작하면 느린 태블릿에서 끊겨요
    function moving() { if (!calm) run.classList.add('is-moving'); clearTimeout(calm); calm = setTimeout(function () { calm = 0; run.classList.remove('is-moving'); }, 180); }
    function ask() { if (!raf) raf = requestAnimationFrame(light); }
    on(run, 'scroll', function () { moving(); ask(); }, { passive: true });
    on(run, 'pointermove', function (e) {
      if (e.pointerType !== 'touch') { var r = run.getBoundingClientRect(); P.x = e.clientX - r.left; P.y = e.clientY - r.top; ask(); }
      if (drag) { var dx = e.clientX - drag.x; if (!drag.go && Math.abs(dx) > 6) { drag.go = true; run.classList.add('is-drag'); } if (drag.go) run.scrollLeft = drag.s - dx; }
    });
    on(run, 'pointerleave', function () { P.x = -1; ask(); });
    on(run, 'pointerdown', function (e) { if (e.pointerType === 'mouse' && !e.button) drag = { x: e.clientX, s: run.scrollLeft, go: false }; });
    function drop() { if (drag && drag.go) setTimeout(function () { run.classList.remove('is-drag'); }, 0); drag = null; }
    on(window, 'pointerup', drop); on(window, 'pointercancel', drop); on(window, 'blur', drop);
    on(run, 'keydown', function (e) { if (e.target !== run || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return; e.preventDefault(); e.stopPropagation(); step(e.key === 'ArrowRight' ? 1 : -1); });
    function step(d) { run.scrollBy({ left: d * run.clientWidth * .7, behavior: red ? 'auto' : 'smooth' }); }
    var bays = Array.prototype.slice.call(run.querySelectorAll('.bay')), nav = Array.prototype.slice.call(root.querySelectorAll('[data-bay]'));
    nav.forEach(function (b, i) { on(b, 'click', function () { run.scrollTo({ left: Math.min(bays[i].offsetLeft - bays[0].offsetLeft, run.scrollWidth - run.clientWidth), behavior: red ? 'auto' : 'smooth' }); }); });
    function here() { var x = run.scrollLeft + run.clientWidth * .5, k = 0; if (run.scrollLeft >= run.scrollWidth - run.clientWidth - 2) k = bays.length - 1; else bays.forEach(function (b, i) { if (b.offsetLeft - bays[0].offsetLeft <= x) k = i; }); nav.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === k)); }); }
    // 다른 화면에 다녀와도 보던 자리에서 이어 봐요
    run.scrollLeft = mount.x || 0; on(run, 'scroll', function () { mount.x = run.scrollLeft; here(); }, { passive: true }); here();
    on(window, 'resize', measure);
    // 처음 들어오면 가운데부터 칸마다 불이 번져 켜져요
    if (!red && !mount.seen) { grow = 0; var g0 = 0, up = function (t) { g0 = g0 || t; moving(); var q = Math.min(1, Math.max(0, (t - g0 - 500) / 1600)); grow = 2.4 * (1 - Math.pow(1 - q, 3)) - 1.4 * q * q; light(); if (q < 1 && live) raf2 = requestAnimationFrame(up); else grow = 1; }; raf2 = requestAnimationFrame(up); }
    mount.seen = true; measure();
    live = function () { cancelAnimationFrame(raf); cancelAnimationFrame(raf2); clearTimeout(calm); off.forEach(function (f) { f(); }); };
  }
  function clear() { if (live) live(); live = null; }
  return { html: html, mount: mount, clear: clear };
})();
