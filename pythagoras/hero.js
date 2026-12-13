// 시작 화면 그림 카메라: 넓은 화면은 띠 그림을 천천히 훑고, 좁은 화면은 세 사람을 차례로 비춰요.
// 단계 단추에 손가락·마우스·키보드가 닿으면 그 단계의 사람에게 다가가요. 움직임 줄이기 설정이면 멈춰 있어요.
(() => {
  const hero = document.getElementById('hero'), img = document.getElementById('heroImg');
  if (!hero || !img) return;
  const film = hero.querySelector('.hero-film');
  const btns = [...hero.querySelectorAll('[data-fig]')];
  const RATIO = 2172 / 724;
  const FIG = [[.14, .5], [.53, .5], [.87, .5]];        // 대장장이 · 피타고라스 · 리라 연주자 (그림 가로·세로 비율 위치)
  const TOUR = 5200;                                     // 좁은 화면에서 한 사람을 비추는 시간(ms)
  const mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : {matches: false};
  let W = 0, H = 0, bh = 0, bw = 0, focus = -1, tourI = 0, tourAt = 0, raf = 0, last = 0, on = false, vis = false;
  const cam = {x: .5, y: .5, s: 1.22};

  function measure() {
    if (!hero.getClientRects().length) return false;
    const top = hero.getBoundingClientRect().top + window.scrollY;
    document.documentElement.style.setProperty('--hero-top', Math.max(0, Math.round(top)) + 'px');
    W = film.clientWidth; H = film.clientHeight;
    if (!(W > 0 && H > 0)) return false;
    bh = Math.max(H, W / RATIO); bw = bh * RATIO;
    img.style.width = bw + 'px'; img.style.height = bh + 'px';
    hero.classList.add('is-live');
    return true;
  }
  const narrow = () => W / H < 1.7;
  function target(t) {
    const still = mq.matches;
    if (focus >= 0 && !still) return {x: FIG[focus][0], y: FIG[focus][1], s: narrow() ? 1.04 : 1.3, k: 3.2};
    if (narrow()) {
      if (!still && t - tourAt > TOUR) { tourI = (tourI + 1) % FIG.length; tourAt = t; }
      return {x: FIG[tourI][0], y: .5, s: 1.0, k: 1.7};
    }
    if (still) return {x: .5, y: .5, s: 1.0, k: 99};
    const room = Math.max(0, 1 - W / (bw * 1.08));       // 화면 밖으로 남는 폭 안에서만 움직여요
    return {x: .5 + .46 * room * Math.sin(t / 42000 * 2 * Math.PI), y: .5, s: 1.08 + .035 * Math.sin(t / 27000 * 2 * Math.PI), k: 1.1};
  }
  function draw() {
    const sw = bw * cam.s, sh = bh * cam.s;
    const tx = Math.min(0, Math.max(W - sw, W / 2 - cam.x * sw));
    const ty = Math.min(0, Math.max(H - sh, H / 2 - cam.y * sh));
    img.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) scale(' + cam.s.toFixed(4) + ')';
  }
  function mark() {
    const cur = focus >= 0 ? focus : narrow() && !mq.matches ? tourI : -1;  // 움직임 줄이기여도 단추 밑줄은 켜요
    btns.forEach((b, i) => b.classList.toggle('is-on', i === cur));
  }
  function frame(t) {
    raf = 0; if (!on) return;
    const dt = Math.min(.1, last ? (t - last) / 1000 : 0); last = t;
    const g = target(t), a = mq.matches ? 1 : 1 - Math.exp(-dt * g.k);
    cam.x += (g.x - cam.x) * a; cam.y += (g.y - cam.y) * a; cam.s += (g.s - cam.s) * a;
    draw(); mark();
    if (!mq.matches || Math.abs(g.x - cam.x) + Math.abs(g.s - cam.s) > .0005) raf = requestAnimationFrame(frame);
  }
  function wake() { if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); } }
  function start() {
    if (on || !measure()) return;
    on = true; tourAt = performance.now();
    if (mq.matches) { cam.s = 1; cam.x = narrow() ? FIG[tourI][0] : .5; }
    wake();
  }
  function stop() { on = false; focus = -1; if (raf) cancelAnimationFrame(raf); raf = 0; }

  btns.forEach((b, i) => {
    const enter = () => { focus = i; wake(); };
    const leave = () => { if (focus !== i) return; focus = -1; tourAt = performance.now(); if (narrow()) tourI = i; wake(); };
    const mouse = f => e => { if (e.pointerType === 'mouse') f(); };   // 터치는 누르면 바로 다음 단계로 가니 카메라는 그대로
    b.addEventListener('pointerenter', mouse(enter)); b.addEventListener('focus', enter);
    b.addEventListener('pointerleave', mouse(leave)); b.addEventListener('blur', leave);
  });
  if (mq.addEventListener) mq.addEventListener('change', wake);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { es.forEach(e => { vis = e.isIntersecting; vis ? start() : stop(); }); }).observe(hero);
  } else { vis = true; start(); }
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (on) { if (measure()) { draw(); wake(); } } else if (vis) start(); }).observe(film);
})();
