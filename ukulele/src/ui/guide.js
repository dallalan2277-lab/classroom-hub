// 처음 온 학생에게 한 번만 보이는 안내: 돌리기 → 크게 보기 → 줄 쓸기 → 보는 모습 고르기.
// 악기는 가리지 않고 아래 내용 자리에만 뜬다. 악기가 먼저 스스로 움직여 보이고, 학생이 따라 하면 다음으로 넘어간다.
import { h, icon, button, text, show, put, choice, toggle } from './dom.js';
import { VIEW_NAMES } from './stageview.js';

const TOUCH = matchMedia('(pointer: coarse)'), CALM = matchMedia('(prefers-reduced-motion: reduce)');
const STEPS = [
  { id: 'turn', title: '우쿨렐레를 돌려 보세요', say: () => '줄이 없는 곳을 누른 채 옆으로 밀어요. 뒤쪽까지 볼 수 있어요.', ok: '잘했어요. ‘제자리’를 누르면 처음 모습으로 돌아와요.' },
  { id: 'zoom', title: '크게 보세요', say: () => (TOUCH.matches ? '줄이 없는 곳에 두 손가락을 대고 벌리면 커지고, 모으면 작아져요.' : '악기 위에서 마우스 휠을 굴리면 커지고 작아져요.'), ok: '잘했어요. 손가락 자리도 가까이 볼 수 있어요.' },
  { id: 'pluck', title: '줄을 쓸어 보세요', say: () => '위에서 아래로 쓸어 내려요. 진짜 우쿨렐레 소리가 나요.', ok: '소리가 났어요. 줄마다 소리가 달라요.' },
  // 고른 모습 그대로 시작하므로 맨 끝에 둔다(앞 걸음의 말은 '앞에서' 본 모습에 맞춰져 있다)
  { id: 'look', title: '보는 모습을 골라 보세요', say: () => '나중에는 ‘보기’에서 바꿔요.', ok: '나중에는 ‘보기’에서 바꿔요.' },
];

export function createGuide(app, { host, panel }) {
  const { data, stage } = app;
  let k = -1, done = false, timer = 0, hold = 0, base = [0, 0], plucks = 0, opener = null, view = 'front';

  const count = h('span', { class: 'guide-count' }), title = h('h2', { class: 'guide-title', id: 'guideTitle' }), say = h('p', { class: 'guide-say', role: 'status' });
  const next = button('다음', { cls: 'main', onclick: () => { if (performance.now() > hold) go(k + 1); } }), skip = button('건너뛰기', { cls: 'plain', onclick: () => close() });
  const views = choice('보는 모습', VIEW_NAMES, 'front', (v) => pick(v), { hideLegend: true }), see = toggle('손 비춰 보기', false, (on) => { stage.setSee(on); keep(); }), nums = toggle('손가락 번호', true, (on) => { stage.setLabels({ fingers: on }); keep(); });
  // 시범이 이미 표시해 둔 이름을 눌러도 고른 것으로 친다(라디오는 바뀔 때만 change를 보낸다)
  views.addEventListener('click', (e) => { if (e.target.matches('input')) pick(e.target.value); });
  const looks = h('div', { class: 'guide-looks', hidden: true }, views, h('div', { class: 'guide-switches' }, see, nums));
  const card = h('div', { class: 'guide-card', role: 'dialog', 'aria-labelledby': 'guideTitle', tabindex: '-1' }, title, say, looks, h('div', { class: 'guide-foot' }, count, skip, next));
  const el = h('div', { class: 'guide', hidden: true }, card);
  // 손가락이 갈 자리를 악기 위에 보여 주는 점(두 손가락은 점 두 개)
  const dots = [h('i', {}), h('i', {})], finger = h('div', { class: 'guide-dots', 'aria-hidden': 'true', hidden: true }, dots);
  host.append(el); stage.el.append(finger);
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  const spot = (d, x, y) => { d.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`; };
  // 악기가 움직이는 만큼(-1~1) 점도 함께 움직인다. null이면 학생이 만지기 시작한 것이라 점을 치운다
  function follow(v) {
    if (v == null) { show(finger, false); return; }
    const w = stage.el.clientWidth, hh = stage.el.clientHeight, id = STEPS[k]?.id; show(finger, true); show(dots[1], id === 'zoom');
    if (id === 'zoom') { const r = 26 + 46 * v; spot(dots[0], w * 0.3 - r, hh * 0.84 + r * 0.3); spot(dots[1], w * 0.3 + r, hh * 0.84 - r * 0.3); } else spot(dots[0], w * 0.3 + v * Math.min(90, w * 0.2), hh * 0.86);
  }
  function go(n) {
    clearTimeout(timer); if (n >= STEPS.length) { close(); return; }
    k = n; done = false; plucks = 0; base = [...stage.moved]; const s = STEPS[k];
    text(title, s.title); text(say, s.say()); text(count, `${k + 1} / ${STEPS.length}`); next.set(k === STEPS.length - 1 ? '시작하기' : '다음'); show(skip, k < STEPS.length - 1);
    const look = s.id === 'look'; show(looks, look); card.classList.toggle('is-look', look); stage.showEye(look); if (look) { see.set(stage.see); nums.set(stage.fingers); }
    show(finger, false); if (look) turnTo(view); else stage.setView(stage.view);
    // 다음 걸음으로 옮겨 앉은 뒤에 시범을 보인다
    timer = setTimeout(() => { if (s.id === 'pluck') sweep(); else if (look) tour(); else stage.demo(s.id, follow); }, 700);
  }
  // 보는 모습 시범: 이름을 하나씩 짚으며 돌아보고 처음 모습으로 돌아온다
  const turnTo = (v) => { views.set(v); stage.setView(v); };
  function tour() {
    if (CALM.matches) return;
    const list = [...VIEW_NAMES.map(([v]) => v).filter((v) => v !== view), view]; let i = 0;
    const step = () => { turnTo(list[i++]); if (i < list.length) timer = setTimeout(step, 1700); }; step();
  }
  function pick(v) { view = v; views.set(v); stage.pickView(v); did(); }
  // 시범을 보던 중에 다른 것을 만지면 지금 보이는 모습을 고른 것으로 둔다
  function keep() { if (stage.view !== view) pick(stage.view); else did(); }
  // 줄 튕기기 시범: 소리 없이 줄만 차례로 떤다
  function sweep() { for (let i = 0; i < 4; i++) setTimeout(() => { if (STEPS[k]?.id === 'pluck' && !done) stage.pluck(i, stage.chord?.frets[i] ?? 0, 0.6); }, i * 90); }
  function did() {
    const s = STEPS[k];
    if (!done) { done = true; put(say, icon('check'), s.ok); }
    clearTimeout(timer);
    // 더 만지는 동안에는 기다린다. 저절로 넘어간 바로 뒤에 온 누름은 앞 걸음의 '다음'이므로 넘기지 않는다. 마지막 걸음은 학생이 '시작하기'로 닫는다
    if (k < STEPS.length - 1) timer = setTimeout(() => { hold = performance.now() + 800; go(k + 1); }, 3000);
  }
  stage.onMoved = (turn, zoom) => {
    if (k < 0) return; const id = STEPS[k].id;
    if ((id === 'turn' && turn - base[0] > 45) || (id === 'zoom' && zoom - base[1] > 0.12)) did(); else if (id === 'look') { if (stage.view !== view) { clearTimeout(timer); app.data.view = view = stage.view; app.save(); } } else if (done) did();
  };
  stage.onPlucked = () => {
    if (k < 0) return; const id = STEPS[k].id;
    if (id === 'pluck') { if (app.sound.ready) did(); else if (!done) text(say, '소리를 불러오는 중이에요. 잠시 뒤 다시 쓸어 보세요.'); return; }
    // 줄 위에 댄 손가락은 돌리기·크게 보기가 아니라 줄을 울린다
    if (++plucks === 3 && !done && (id === 'turn' || (id === 'zoom' && TOUCH.matches))) text(say, id === 'turn' ? '줄을 만지면 소리가 나요. 돌리려면 줄이 없는 곳을 밀어요.' : '줄을 만지면 소리가 나요. 두 손가락 모두 줄 아래 빈 곳에 놓고 벌려요.');
  };
  stage.onEye = () => close();   // 안내하는 동안 '보기'를 누르면 안내를 마치고 진짜 메뉴를 연다
  //#public
  const every = [...STEPS];
  //#end
  function open(from) {
    if (k >= 0 || stage.dead || !app.stageReady) return;
    //#public
    STEPS.splice(0, 9, ...every.filter((s) => from || !data.plucked || s.id !== 'pluck'));      // 첫 화면에서 이미 쓸어 본 사람에게 줄 쓸기를 또 시키지 않는다
    //#end
    // 점과 말이 '앞에서' 본 모습에 맞춰져 있어서 안내하는 동안만 앞모습으로 두고, 닫으면 보던 모습으로 돌려놓는다
    opener = from || null; view = stage.view; panel.inert = true; show(el, true); stage.guiding(true); stage.setView('front'); go(0); card.focus({ preventScroll: true });
  }
  function close() {
    if (k < 0) return;
    clearTimeout(timer); k = -1; show(finger, false); panel.inert = false; stage.demo(null); stage.setView(view); stage.guiding(false);
    const had = el.contains(document.activeElement); show(el, false); if (had) (opener?.getClientRects().length ? opener : panel).focus({ preventScroll: true });
    data.guided = true; app.save();
  }
  // 로그인이 끝나고 악기가 다 그려진 뒤, 코드 화면에 있을 때 한 번만
  function maybe() { if (!data.guided && k < 0 && app.screenId === 'chord' && app.stageReady && !stage.dead && app.signed) open(); }
  return { open, close, maybe, get on() { return k >= 0; } };
}
