// 15초 소개 영상. 처음 온 사람에게는 멈춘 첫 장면과 함께 '영상 보기'와 '바로 시작하기' 가운데 고르게 한다(ask). 그 뒤로는 첫 화면의 입구를 눌러 연다. 누르면 하늘색 종이 전체가 영상이 되고, 끝나면 마지막 이름이 무대에 인쇄된 '우쿨랩' 위로 내려앉으면서 진짜 악기가 돌아온다. 공개용에만 들어간다.
// 누르기 전에는 영상을 받지 않는다. Cloudflare Pages는 파일을 토막 내어 주지 못해서(Range 요청에도 200) 사파리가 주소를 바로 틀지 못한다. 그래서 통째로 받아 기기 안에서 튼다.
import { h, button, show, text } from '../../src/ui/dom.js';

const LOGO = { x: 0.1922, w: 0.6162, y: 0.4042 };                                    // 마지막 장면에서 이름이 놓인 자리(왼쪽 끝, 너비, 가운데 높이. 영상 너비·높이를 1로)
const url = (name) => globalThis.UKE_FILES[name], calm = matchMedia('(prefers-reduced-motion: reduce)');
const SLOW = '영상을 가져오는 중이에요.', LOST = '영상을 못 가져왔어요. 인터넷을 확인하고 다시 해 보세요.', STUCK = '이 기기에서는 영상이 안 나와요.';

// 휴대폰과 느린 망, 큰 영상을 못 푼 기기에는 가벼운 것
let light = false;
function pick() {
  const net = navigator.connection, w = Math.min(innerWidth, innerHeight * 16 / 9) * devicePixelRatio;
  const phone = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600;
  return url(light || phone || w < 1400 || net?.saveData || /2g|3g/.test(net?.effectiveType || '') ? 'film-s.mp4' : 'film.mp4');
}
async function fetchAll(at, signal, again, part) {
  const r = await fetch(at, { signal, cache: again ? 'reload' : 'default' });      // 다시 받을 때는 기기에 남은 실패를 또 읽지 않는다
  if (!r.ok) throw new Error(`${r.status}`);
  const all = +r.headers.get('content-length'), read = r.body?.getReader?.(); if (!all || !read) return r.blob();
  const bits = []; let got = 0;
  for (;;) { const { done, value } = await read.read(); if (done) break; bits.push(value); got += value.length; part(got / all); }
  return new Blob(bits, { type: 'video/mp4' });
}

// before: 첫 화면이 하던 일을 멈춘다. after: 다시 잇는다
export function createFilm(app, { before, after }) {
  const { sound, stage } = app, wake = sound.unlock, page = document.getElementById('app');
  const still = h('img', { class: 'film-still', alt: '' }), video = h('video', { class: 'film-video', playsinline: true, preload: 'none', width: '1920', height: '1080', 'aria-hidden': 'true', tabindex: '-1' });
  const say = h('p', { class: 'film-say', role: 'status', hidden: true }), veil = h('i', { class: 'film-veil' }), hem = h('i', { class: 'film-hem', hidden: true });
  const view = h('div', { class: 'film-view' }, still, video, veil, say);
  const hold = button('멈추기', { ic: 'stop', cls: 'film-hold', onclick: () => flip() }), loud = button('소리 끄기', { ic: 'sound', cls: 'film-loud', onclick: () => { video.muted = !video.muted; paint(); } }), out = button('닫기', { ic: 'close', cls: 'film-out', onclick: () => close() });
  const see = button('영상 보기', { ic: 'play', cls: 'main', onclick: () => open() }), skip = button('바로 시작하기', { onclick: () => close() });
  const box = h('div', { class: 'film', role: 'dialog', 'aria-modal': 'true', tabindex: '-1', hidden: true },
    h('h2', { class: 'sr', id: 'filmName' }, '우쿨랩 소개 영상'),
    h('p', { class: 'sr', id: 'filmAbout' }, '15초이고, 말소리 없이 우쿨렐레 음악만 나와요. 손가락이 줄을 튕기면 줄마다 이름과 색이 생기고, 그 줄이 우쿨랩의 조율, 코드, 리듬, 곡 화면으로 이어져요. 끝에 나오는 글: 우쿨랩, 음악을 배우는 새로운 방법, 가입 없이 브라우저에서 바로.'),
    view, h('div', { class: 'film-hi' }, h('h2', { class: 'home-title', id: 'filmHi' }, '반가워요, 우쿨랩이에요'), h('p', { class: 'home-what', id: 'filmWhich' }, h('span', {}, '브라우저로 배우는 우쿨렐레예요. '), h('span', {}, '15초 영상으로 먼저 보거나, 바로 쳐 볼 수 있어요.')), h('div', { class: 'acts home-acts' }, see, skip)), hem,
    h('div', { class: 'film-bar' }, hold, loud, out), h('p', { class: 'film-turn' }, '휴대폰을 가로로 돌리면 더 크게 보여요.'));
  document.body.append(box);

  let on = false, asking = null, opener = null, stop = null, blob = '', wait = 0, broken = false, going = false, moves = [];
  const tell = (t) => { clearTimeout(wait); text(say, t); show(say, !!t); };
  function paint() {
    if (broken) hold.set('다시 해 보기', 'redo'); else if (video.paused && blob) hold.set('이어서 보기', 'play'); else hold.set('멈추기', 'stop');
    const off = !blob && !broken; if (off && document.activeElement === hold) box.focus({ preventScroll: true });      // 초점이 있는 단추가 꺼지면 Esc를 들을 곳이 없어진다
    hold.disabled = off; loud.set(video.muted ? '소리 켜기' : '소리 끄기', 'sound');
  }
  const flip = () => { if (asking) open(); else if (broken) load(true); else if (blob) { if (video.paused) play(); else video.pause(); } };
  function play() {      // 소리까지 켠 재생을 막는 기기에서는 소리 없이라도 튼다. '소리 켜기'가 남는다
    video.play().catch((e) => { if (!on || e.name !== 'NotAllowedError' || video.muted) return; video.muted = true; paint(); video.play().catch(() => {}); });
  }
  async function load(again) {
    const mine = stop = new AbortController(); broken = false; let now = 0;
    clearTimeout(wait); show(say, false); wait = setTimeout(() => { text(say, SLOW); show(say, true); }, 700); paint();
    try {
      const b = await fetchAll(pick(), mine.signal, again, (x) => { const n = Math.floor(x * 10) * 10; if (n > now && !say.hidden) text(say, `${SLOW} ${now = n}%`); });
      if (mine !== stop || !on) return;
      blob = URL.createObjectURL(b); video.src = blob; tell(''); if (document.hidden) paint(); else play();      // 받는 동안 다른 탭으로 갔으면 돌아와서 직접 누르게 둔다
    } catch (e) { if (mine !== stop || !on) return; broken = true; tell(LOST); paint(); }
  }
  // 첫 2초는 악기를 바짝 당겨 찍은 장면이라 가장자리에서 손가락과 나무가 끊긴다. 그동안은 무대처럼 가장자리를 종이색으로 넓게 풀어 준다. 화면 끝에 닿은 쪽(값 0)은 그대로 둔다
  const near = () => view.classList.toggle('is-near', video.currentTime < 1.9), size = () => { if (!on) return; const r = view.getBoundingClientRect(); for (const [k, gap] of [['--t', r.y], ['--b', innerHeight - r.bottom], ['--s', r.x], ['--e', innerWidth - r.right]]) view.style.setProperty(k, gap > 2 ? 1 : 0); };
  video.addEventListener('timeupdate', near); addEventListener('resize', size);
  for (const t of ['play', 'pause', 'volumechange']) video.addEventListener(t, () => on && paint());
  video.addEventListener('playing', () => view.classList.add('is-on'));
  video.addEventListener('error', () => { if (!on || !blob) return; const big = pick() === url('film.mp4'); drop(); light = true; if (big) load(); else { broken = true; tell(STUCK); paint(); } });
  video.addEventListener('ended', () => close(true));
  view.addEventListener('click', flip);
  document.addEventListener('visibilitychange', () => { if (on && document.hidden) video.pause(); });
  // 휴대폰의 '뒤로'는 첫 화면을 떠나지 않고 영상만 닫는다
  addEventListener('popstate', () => { if (on && !history.state?.film) close(); });
  box.addEventListener('keydown', (e) => {
    e.stopPropagation(); if (e.key === 'Escape') { close(); return; } if (e.key === ' ' && e.target === box) { e.preventDefault(); if (!e.repeat && !asking) flip(); return; } if (e.key !== 'Tab') return;
    const f = asking ? [see, skip] : [hold, loud, out].filter((x) => !x.disabled), a = f[0], z = f[f.length - 1], at = document.activeElement;
    if (e.shiftKey ? at === a || at === box : at === z) { e.preventDefault(); (e.shiftKey ? z : a).focus(); }
  });

  function drop() { stop?.abort(); stop = null; clearTimeout(wait); view.classList.remove('is-on'); video.pause(); if (blob) { video.removeAttribute('src'); video.load(); URL.revokeObjectURL(blob); blob = ''; } }
  const run = (el, frames, o) => { const m = el.animate(frames, { fill: 'both', ...o }); moves.push(m); return m; };
  const settle = () => { moves.forEach((m) => m.cancel()); moves = []; show(hem, false); };

  const name = (a, b) => { box.setAttribute('aria-labelledby', a); box.setAttribute('aria-describedby', b); };
  // 처음 온 사람에게 한 번 묻는다. 고르는 동안 뒤에서 악기를 불러온다. 영상은 '영상 보기'를 눌러야 받는다. chosen: 무엇이든 고르면 부른다
  function ask(chosen) {
    if (on || going) return;
    on = true; asking = chosen; opener = document.getElementById('panel'); before(); name('filmHi', 'filmWhich');
    still.classList.remove('is-here'); still.onload = () => still.classList.add('is-here'); still.src = url('film.jpg');
    box.classList.add('is-ask'); page.inert = true; show(box, true); near(); size(); box.focus({ preventScroll: true });
  }
  // 고른 뒤 0.4초 동안은 누름을 받지 않는다. 빠르게 두 번 누른 손가락이 바로 뒤에 나타난 메뉴나 영상을 누르지 않게
  const eat = (e) => { e.preventDefault(); e.stopImmediatePropagation(); }, TAPS = ['pointerdown', 'mousedown', 'click'];
  function picked() { asking(); asking = null; for (const t of TAPS) addEventListener(t, eat, true); setTimeout(() => { for (const t of TAPS) removeEventListener(t, eat, true); }, 400); }
  // 고르는 화면에서는 첫 장면이 화면에 맞게 잘려 있다. 잘린 그 자리에서 영상 크기로 이어지게 그림 전체가 놓인 자리를 재고, 글이 있던 종이는 같은 모양의 가림막(hem)으로 남겼다가 걷는다
  function cut() {
    const r = view.getBoundingClientRect(), [px, py] = getComputedStyle(still).objectPosition.split(' ').map((x) => parseFloat(x) / 100), u = Math.max(r.width / 16, r.height / 9), w = 16 * u, t = 9 * u, b = innerHeight - r.bottom, e = innerWidth - r.right;
    const side = (deg, gap, soft) => (gap > 2 ? [`linear-gradient(${deg}deg, rgb(188 220 242) ${gap}px, rgb(188 220 242 / 0) ${gap + soft}px)`] : []);
    hem.style.background = [...side(0, b, r.height * 0.09), ...side(270, e, r.width * 0.05)].join(', ');
    return { x: r.x + (r.width - w) * px, y: r.y + (r.height - t) * py, width: w, height: t };
  }

  function open(e) {
    if (going || (on && !asking)) return;
    const was = asking && cut(); if (was) { picked(); box.classList.remove('is-ask'); } else opener = e?.currentTarget || document.activeElement;
    on = true; broken = false; before(); name('filmName', 'filmAbout');
    sound.unlock = () => false; sound.rest();                                         // 영상이 나오는 동안 악기의 소리 장치는 쉰다
    video.muted = false; video.load();                                                // 누른 바로 그 순간에 불러 두어야 아이폰이 나중에 소리를 켜 준다
    const from = was ? null : opener.querySelector?.('img'), r = was || from?.getBoundingClientRect(); if (!was) still.src = from?.currentSrc || url('film-s.jpg');
    const first = new Image(); first.src = url('film.jpg'); (first.decode ? first.decode() : Promise.reject()).then(() => { if (on) still.src = first.src; }, () => {});
    page.inert = true; show(box, true); near(); size(); box.focus({ preventScroll: true }); if (!history.state?.film) history.pushState({ film: 1 }, ''); load();
    if (calm.matches) return;
    // 무대에 놓인 작은 장면이 그대로 커진다. 단추로 열었으면 가운데에서 살짝 다가온다
    const v = view.getBoundingClientRect(), grow = r?.width > 0;
    if (was) { show(hem, true); run(hem, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' }); } else run(box, [{ backgroundColor: 'rgb(188 220 242 / 0)' }, { backgroundColor: 'rgb(188 220 242)' }], { duration: 380, easing: 'ease-out' });
    run(view, [grow ? { transform: `translate(${r.x + r.width / 2 - v.x - v.width / 2}px, ${r.y + r.height / 2 - v.y - v.height / 2}px) scale(${r.width / v.width})` } : { transform: 'scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: grow ? 560 : 420, easing: 'cubic-bezier(.16, 1, .3, 1)' });
    for (const x of box.querySelectorAll('.film-bar, .film-turn')) run(x, [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 260 });
    Promise.all(moves.map((m) => m.finished)).then(settle, () => {});
  }
  function close(ended) {
    if (!on) return; let land = 0;
    on = false; going = true; settle(); tell(''); if (asking) picked(); sound.unlock = wake;
    if (history.state?.film) history.back();
    page.inert = false; if (sound.ctx) sound.unlock();
    if (opener?.isConnected && opener !== document.body) opener.focus({ preventScroll: true });
    const mark = ended && !calm.matches && !matchMedia('(forced-colors: active)').matches && !stage.dead && stage.raw?.mark?.(), done = () => { settle(); clearTimeout(land); if (mark) stage.raw.blank(false); show(box, false); box.classList.remove('is-out', 'is-ink', 'is-ask'); drop(); going = false; after(); };
    box.classList.add('is-out');
    if (calm.matches) { done(); return; }
    if (!mark) { video.pause(); run(box, [{ opacity: 1 }, { opacity: 0 }], { duration: ended ? 600 : 260, easing: 'ease-out' }).finished.then(done, done); return; }
    // 이름만 종이에 남긴다: 하늘색을 흰색으로 바꾼 뒤 '곱하기'로 겹치면(extra.css의 is-ink) 바탕은 사라지고 글자만 남는다. 그사이 화면은 같은 종이 위에 다시 떠오르고, 이름이 앉으면 인쇄된 색으로 바뀐다
    const s = stage.el.getBoundingClientRect(), v = view.getBoundingClientRect(), k = mark.w / (LOGO.w * v.width);
    box.classList.add('is-ink'); stage.raw.blank(true); land = setTimeout(() => stage.raw.blank(false), 760);
    run(page, [{ opacity: 0 }, { opacity: 1 }], { duration: 620, delay: 160, easing: 'ease-out' });
    run(veil, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    run(view, [{ transform: 'none' }, { transform: `translate(${s.x + mark.x - v.x - LOGO.x * v.width * k}px, ${s.y + mark.y - v.y - LOGO.y * v.height * k}px) scale(${k})` }], { duration: 760, delay: 60, easing: 'cubic-bezier(.65, 0, .2, 1)' });
    run(box, [{ opacity: 1 }, { opacity: 0 }], { duration: 320, delay: 780 }).finished.then(done, done);
  }
  paint();
  return { open, close, ask, get on() { return on || going; } };
}
