// 1장 문 열기: 소리를 켜고 들어가기 → 무슨 색일까 → 처음 귀 / 2장 멜로디와 음색: 이어받기 → 견줘 듣기
import { IDS, INST } from './data.js';
import { SAME } from './sound.js';
import { $, $$, ko, fam, josa, pick, still, store, Contour, waveSVG } from './ui.js';
import { F, FS, has, who, wait, ear, free, above, dive, famName } from './kit.js';

export const COLORS = ['금색', '갈색', '흰색', '무지개색', '아직 모르겠어요'];
export const FIVE = ['cello', 'flute', 'timpani', 'clarinet', 'horn']; // 처음 귀·지금 귀에서 견주는 다섯 소리
export const EAR = [{ cello: 1, flute: 1, timpani: 0, clarinet: 1, horn: 1 }, { cello: 5, flute: 2, timpani: 3, clarinet: 2, horn: 4 }]; // 처음 귀와 지금 귀에 쓰는 토막 번호(서로 다른 연주)

// 네 색으로 갈라진 큰 글자가 모이면 하얘져요(1장 제목, 7장 흰빛)
export function prism(html, sr = '') {
  const T = document.createElement('div'); T.id = 'title'; T.innerHTML = `${sr ? `<h1 class="sr">${sr}</h1>` : ''}${['w', 's', 'b', 'p'].map((c) => `<span class="${c}" aria-hidden="true">${html}</span>`).join('')}`; document.body.append(T);
  const L = $$('span', T), away = [[-7, -9], [8, -5], [-5, 10], [7, 8]], near = [[-1, -.5], [.95, -.62], [-.62, .66], [.8, .58]];
  return { T, L, put: (k) => L.forEach((s, i) => { s.style.transform = `translate(${away[i][0] * k}vw,${away[i][1] * k}vh)`; }), pre: (k) => L.forEach((s, i) => { s.style.transform = `translate(${(near[i][0] * k * .036).toFixed(4)}em,${(near[i][1] * k * .034).toFixed(4)}em)`; }) };
}

export function opening(A) {
  const W = A.W; A.house(0); W.seats(); A.sheet('', { mode: 'none' }); A.reals(true); W.go({ az: -20, el: 5, dist: 15, tgt: [0, 1.1, -3.4] }, true);
  const { T, L, put, pre } = prism('오케스트라는<br>무슨 색일까', '오케스트라는 무슨 색일까'); A.off.push(() => T.remove()); const D2R = Math.PI / 180; if (still || A.seenOpen) { T.classList.add('pre'); pre(0); } else { put(.4); requestAnimationFrame(() => requestAnimationFrame(() => { T.classList.add('meet'); put(0); })); } A.seenOpen = true; L.forEach((s) => { s.style.opacity = 1; }); let t0 = 0;
  W.setOffset(0, -.3); A.where('브리튼 〈청소년을 위한 관현악 입문〉 · 소리를 켜고 들어요'); let run = false; A.every(() => { t0 += 1 / 60; W.setGhost(.85 + (still ? 0 : .15 * Math.sin(t0 * .9)), 'horn', .6, -5.6); });
  const begin = async () => {
    if (run) return; run = true; const g = A.gen; A.main('여는 중', null, false); A.skip(''); A.where('소리를 가져오는 중이에요'); let I; try { I = await A.S.intro(); } catch (e) { if (g !== A.gen) return; run = false; A.main('다시 켜기', begin); A.where('소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'); return; }
    if (g !== A.gen || !I) return; T.classList.remove('pre', 'meet'); L.forEach((s) => { s.style.opacity = 0; }); put(1.25); W.setGhost(0); A.main(''); A.where('퍼셀의 멜로디로 새로 엮은 연습용 합주예요'); A.say('악기군이 하나씩 나온 뒤 모두 함께 연주해요.'); A.skip('건너뛰기', () => A.next()); const seen = {}; let lit = false, one = false;
    W.go({ az: 10, el: 9, dist: 15.5, tgt: [0, 1, -3.4] });
    A.map = (lv) => { const t = I.time(), o = {}; FS.forEach((f, j) => { const v = lv['F' + j] || 0; F[f].forEach((i) => { let k = v; if (t < 10.2) { if (f === 'wood') k = i === 'oboe' ? v : t > 5.3 ? v * .8 : 0; if (f === 'perc') k = i === 'timpani' ? v : 0; if (i === 'harp') k = 0; } o[i] = Math.min(1, k * 1.15); }); if (v > .06 && !seen[f]) { seen[f] = 1; L[j].style.opacity = 1; if (!one) A.put(Object.keys(seen).map(famName).join(' · '), false); } }); W.setLevels(o);
      if (t > 10.2 && !one) { one = true; A.put('네 악기군이 함께 연주해요', false); T.classList.add('one'); L.forEach((s) => { s.style.opacity = 1; }); put(0); W.go({ az: 0, el: 13, dist: 14, tgt: [0, .9, -3.4] }); }
      if (t > 19.6 && !lit) { lit = true; T.classList.add('out'); A.house(1); } if (t > 21.6 && A.map) { A.map = null; A.next(); } };
    document.body.dataset.glow = 1; A.off.push(() => { delete document.body.dataset.glow; }); A.every(still ? null : () => { const t = I.time(); if (!one) put(1.25 - Math.max(0, Math.min(1, t / 10.2)) * .55); else if (t > 11.4) { const p = Math.min(1, (t - 11.4) / 9), e = p * p * (3 - 2 * p); W.goal.dist = 14 - 2.6 * e; W.goal.el = (13 - 2 * e) * D2R; } });
  };
  A.oncut = () => { if (run) A.go(0, 0, { silent: true }); }; A.main('소리 켜고 들어가기', begin);
  // 전에 하던 곳이 있으면 거기로 바로 갈 수 있게
  const b = A.back; if (b) { A.skip(`이어서 하기: ${A.name(b[0])}`, () => { A.S.unlock(); A.go(b[0], b[1]); }); }
}

const SPOT = { strings: [0, 0, 1.1], brass: [-2.4, 2.35, -5.6], wood: [.75, 2.3, -5], perc: [3.6, 2.3, -6.8] }; // 악기군 이름 자리: 현은 맨 앞, 금관은 호른 위, 목관은 바순 위, 타악기는 큰북 위(m)
const LEAD = { wood: 'oboe', strings: 'viola', brass: 'trumpet', perc: 'timpani' };
export function ground(A) {
  const D = A.D; A.house(1); A.sheet(`<h1>지금은 모두<br>하얀 석고예요</h1><p>소리가 나면 악기마다 제 빛깔이 켜져요. 소리만 듣고 <strong>누구인지 알아맞히면</strong> 진짜 나무와 금속으로 깨어나요.</p><div class="ask"><h2>오케스트라는 무슨 색일까요?</h2><p class="sub">지금 떠오르는 색을 골라요. 정답은 없어요.</p><div class="opts col">${COLORS.map((c) => `<button type="button" class="opt" aria-pressed="${D.ans.color === c}">${c}</button>`).join('')}</div></div>`);
  let t, on = ''; // 이름은 그 악기군이 앉은 자리에 붙어요
  const spot = (f) => A.W.project(new A.W.V3(...SPOT[f]));
  const fams = () => { on = ''; IDS.forEach((i) => A.W.setShow(i, 1)); A.L.set(['strings', 'wood', 'brass', 'perc'].map((f, n) => ({ key: f, f, cls: 'fam4', at: () => spot(f), html: `<span>${famName(f)}</span>`, hw: 46, click: () => { fams(); on = f; IDS.forEach((i) => A.W.setShow(i, fam(i) === f ? 1 : 0)); A.L.get(f).el.classList.add('on'); A.S.clip(LEAD[f], 0).catch(() => {}); clearTimeout(t); t = setTimeout(fams, 10500); } }))); };
  A.map = (lv) => { const o = {}; if (on) { const v = lv[LEAD[on]] || 0; F[on].forEach((i) => { o[i] = v; }); } else for (const k in lv) if (INST[k]) o[k] = lv[k]; A.W.setLevels(o); };
  A.fit = () => A.wide({ el: A.port ? 26 : 18 }); A.fit(); fams(); A.tap = (id) => { if (!id) return; on = ''; IDS.forEach((i) => A.W.setShow(i, 1)); A.L.set([{ key: id, f: fam(id), at: () => A.W.anchor(id), html: ko(id) + waveSVG(id, 70, 18), hw: 50, dy: '-150%' }]); A.say(ko(id)); if (has(id)) A.S.clip(id, 0).catch(() => {}); clearTimeout(t); t = setTimeout(fams, 10500); }; A.off.push(() => { clearTimeout(t); IDS.forEach((i) => A.W.setShow(i, 1)); });
  const st = () => { $$('.col .opt', A.el).forEach((b) => { const o = b.textContent === D.ans.color; b.classList.toggle('yes', o); b.setAttribute('aria-pressed', o); }); if (D.ans.color || free(A)) { A.main('다음', () => A.next()); A.skip(''); A.where(D.ans.color ? '골라 두었어요. 맨 끝에서 다시 물어볼게요.' : '밀면 둘러볼 수 있고, 악기나 이름을 누르면 소리가 나요'); } else { A.main(''); A.where('밀면 둘러볼 수 있고, 악기나 이름을 누르면 소리가 나요'); A.skip('고르지 않고 가기', () => A.next()); } };
  $$('.col .opt', A.el).forEach((b) => { b.onclick = () => { D.ans.color = b.textContent; store.save(); st(); }; }); st();
}

// 처음 귀: 배우기 전에 다섯 소리를 듣고 짐작만 해 둬요(맞고 틀림은 맨 끝에서)
export function firstEar(A) {
  const D = A.D, done = Object.keys(D.first).length >= FIVE.length;
  const end = () => { A.sheet(`<h1>처음 귀를<br>담아 두었어요</h1><p>다 배운 뒤에 같은 악기들의 소리를 한 번 더 들어요. 그때 귀가 얼마나 자랐는지 견줘 볼게요.</p>`); A.wide({ el: 12 }); A.where(''); A.main('멜로디 하나를 따라가기', () => A.next()); /* 배운 뒤에는 처음 기록을 지우지 않게 */ A.skip(IDS.some((i) => D.awake[i]) || Object.keys(D.last).length ? '' : '처음부터 다시 듣기', () => { D.first = {}; store.save(); start(); }); };
  const start = () => { A.skip('나중에 할래요', () => A.next()); ear(A, { h: '배우기 전,<br>내 귀는 어떨까', p: '<p>다섯 소리를 듣고 누구 같은지 골라요. 틀려도 괜찮아요. 답은 맨 끝에서 알려 줄게요.</p>', ids: FIVE, opts: () => ['flute', 'clarinet', 'cello', 'horn', 'timpani', 'violin'], none: true, at: EAR[0], pick: (id, k) => { D.first[id] = k; store.save(); }, end }); };
  if (done) { A.house(0); end(); } else start();
}

// ================================================================= 2 멜로디와 음색
// 열 사람이 저마다 자기 악기로 연주한 같은 멜로디(바흐 〈푸가의 기법〉 주제). 한 사람이 끝까지 연주하면 다음 악기가 이어받아요
export function relay(A) {
  A.house(0); const H = A.D.heard, GOAL = 5, TEN = IDS.filter((i) => SAME[i]), n = () => TEN.filter((i) => H[i]).length; let cur = null, C, tm, tw; const far = () => { clearTimeout(tw); A.L.set([]); A.wide(); };
  A.sheet(`<h1>멜로디 하나를<br>넘겨줘요</h1><p>약 280년 전에 바흐가 쓴 〈푸가의 기법〉의 멜로디예요. 열 사람이 저마다 자기 악기로 연주했어요. <strong>아무 악기나 눌러</strong> 멜로디를 넘겨줘 보세요.</p><canvas class="contour" aria-hidden="true"></canvas><div class="crowd">${TEN.map((i) => who(i, 0, H[i])).join('')}</div>`);
  A.fit = () => A.wide(); A.fit(); C = new Contour($('.contour', A.el), A.S); A.off.push(() => { C.on = false; clearTimeout(tm); clearTimeout(tw); });
  const mark = () => { $$('.who', A.el).forEach((b) => { const on = b.dataset.id === cur; b.classList.toggle('on', on); b.classList.toggle('heard', !!H[b.dataset.id]); b.setAttribute('aria-pressed', on); }); const k = n(); A.where(cur ? `${josa(ko(cur), '이/가')} 이어받았어요 · 들어 본 악기 ${Math.min(k, GOAL)} / ${GOAL}` : k ? `들어 본 악기 ${Math.min(k, GOAL)} / ${GOAL}` : ''); if (k >= GOAL) A.main('무엇이 달라졌을까?', () => A.next()); else A.main(cur ? '다른 악기에게 넘기기' : '바이올린부터 듣기', cur ? auto : () => play('violin')); };
  const auto = () => { const L = TEN.filter((i) => i !== cur), o = (l) => pick(l.filter((i) => !cur || fam(i) !== fam(cur))) || pick(l); play(o(L.filter((i) => !H[i])) || o(L)); }; // 되도록 다른 악기군으로 넘겨서 달라진 소리가 잘 들리게
  const play = async (id) => {
    if (!SAME[id]) return; clearTimeout(tm); if (id === cur && A.S.has('p', id + '0')) { cur = null; A.S.stopAll(); C.who = null; A.fam(''); mark(); far(); return; } cur = id; mark(); A.fam(fam(id)); const g = A.gen; let v; try { v = await A.S.clip(id, 0); } catch (e) { if (g !== A.gen || cur !== id) return; cur = null; C.who = null; A.S.stopAll(); A.fam(''); mark(); far(); A.where('소리를 불러오지 못했어요. 다시 눌러 주세요.'); return; }
    if (g !== A.gen || !v || cur !== id) return; C.who = id; tm = setTimeout(() => { if (cur === id && g === A.gen) { H[id] = 1; store.save(); mark(); } }, 3000); mark(); A.L.set([above(A, id)]); dive(A, id); clearTimeout(tw); tw = setTimeout(() => { if (g === A.gen && cur === id) A.wide(); }, 7000);
    // 끝까지 연주했으면 아직 못 들은 악기에게 저절로 넘겨요. 열 악기를 다 들었으면 멈춰요
    if (!(await v.done) || g !== A.gen || cur !== id || document.hidden) return; if (n() < TEN.length) auto(); else { cur = null; C.who = null; A.fam(''); mark(); far(); } };
  $$('.who', A.el).forEach((b) => { b.onclick = () => play(b.dataset.id); }); A.tap = (id) => { if (id && !SAME[id]) A.where(`${josa(ko(id), '은/는')} 여기서 이 멜로디를 연주하지 않아요. 나중에 만나요.`); else play(id); }; mark(); A.oncut = () => { cur = null; C.who = null; A.fam(''); mark(); far(); };
  A.skip(free(A) ? '넘어가기' : '', () => A.next());
}

const SORT = [['멜로디', 0, '음이 오르내리는 모양을 따라가 보세요. 플루트는 더 높은 자리에서 불지만, 네 악기가 모두 같은 노래를 연주해요.'], ['박자', 0, '손으로 짚으며 들어 보세요. 빠르기와 박자는 그대로예요.'], ['소리의 느낌', 1, '플루트와 오보에를 이어서 들려줄게요. 정말 같은 느낌인가요?']];
// 네 연주자가 같은 지휘 영상을 보고 연주한 찬송 선율(크뤼거, 1번 소리). 플루트만 한 옥타브 위예요
export function timbre(A) {
  const D = A.D, set = ['flute', 'clarinet', 'oboe', 'trumpet'], ans = {}, hd = new Set(); let cur = null, last = -1, ok = !!D.ans.timbre;
  A.house(1); A.sheet(`<h1>무엇이 그대로이고<br>무엇이 달라졌나요</h1><p class="lead">네 악기를 번갈아 들어 보세요. 이름 아래 선은 그 소리의 <strong>파형</strong>이에요. 소리는 공기의 떨림인데, 떨리는 모양을 그린 선이 파형이에요.</p><p class="fb" aria-live="polite"></p><div class="sort">${SORT.map(([k], i) => `<div class="so" data-i="${i}" role="group" aria-label="${k}"><b>${k}</b><button type="button" class="opt" data-v="0" aria-pressed="false">그대로예요</button><button type="button" class="opt" data-v="1" aria-pressed="false">달라졌어요</button></div>`).join('')}</div>${A.T ? '<p><button type="button" class="tx key">정답 보기</button></p>' : ''}`); const Y = A.el, fb = $('.fb', Y);
  const lab = () => A.L.set(set.map((id) => ({ key: id, f: fam(id), cls: `big${cur === id ? ' on' : ''}${hd.has(id) || ok ? ' heard' : ''}`, at: () => { const p = A.W.items[id] && A.W.items[id].line; return p ? A.W.project(new A.W.V3(p.x, -.02, p.z + .1)) : null; }, html: `<span>${ko(id)}</span>${waveSVG(id, A.port ? 66 : 112, A.port ? 26 : 44)}`, hw: A.port ? 36 : 60, click: () => hear(id) })));
  A.fit = () => { const r = A.W.lineup(set, { real: false, lift: .06, minW: .42 }); A.W.frameBox(r.W * 1.1, r.H * 1.3 + .5, [0, r.H * .32, .4], { fx: A.fx, fy: A.fy, el: 6 }); lab(); };
  const paint = () => $$('.lb').forEach((b) => { b.classList.toggle('on', b.dataset.k === cur); b.classList.toggle('heard', ok || hd.has(b.dataset.k)); });
  const hear = async (id) => { cur = id; last = set.indexOf(id); paint(); if (!ok) st(); const g = A.gen; try { const v = await A.S.clip(id, 1); if (g !== A.gen || !v) return false; A.fam(fam(id)); A.later(1800, () => { if (cur === id) { hd.add(id); D.heard[id] = 1; store.save(); paint(); st(); } }); const end = await v.done; if (end && g === A.gen && cur === id) { cur = null; paint(); } return end; } catch (e) { if (g === A.gen && cur === id) { cur = null; A.S.stopAll(); paint(); A.where('소리를 불러오지 못했어요. 다시 눌러 주세요.'); } return false; } };
  const tell = () => { $('.lead', Y).hidden = true; Y.scrollTop = 0; }; // 결과 글이 좁은 화면에서도 바로 보이게 위에 둬요
  const st = () => { const lock = !ok && !free(A) && hd.size < 2; $$('.so', Y).forEach((r) => { const i = +r.dataset.i; $$('.opt', r).forEach((b) => { const v = +b.dataset.v, on = ok ? v === SORT[i][1] : ans[i] === v; b.disabled = lock || ok; b.classList.toggle('yes', on); b.setAttribute('aria-pressed', on); }); });
    if (ok) { fb.innerHTML = '<strong>멜로디는 하나, 색은 여럿이에요.</strong> 멜로디와 박자가 같아도 다르게 들리는 소리의 느낌을 <strong>음색</strong>이라고 해요. 음색이 다르면 파형도 달라요. (플루트는 한 옥타브 위에서 불었어요.)'; tell(); A.where(''); A.main('브리튼은 어떻게 썼을까', () => A.next()); A.skip(''); return; }
    A.where(lock ? `먼저 두 악기를 들어 보세요 · ${hd.size} / 2` : ''); if (Object.keys(ans).length === 3) A.main('확인하기', check); else A.main(last < 0 ? '플루트부터 들어 보기' : '다른 악기 듣기', () => hear(set[(last + 1) % set.length])); A.skip(free(A) ? '넘어가기' : '', () => A.next()); };
  const check = async () => { const bad = SORT.findIndex((s, i) => ans[i] !== s[1]); if (bad < 0) { ok = true; D.ans.timbre = 1; store.save(); paint(); st(); A.lay(A.mode); return; } delete ans[bad]; st(); fb.textContent = SORT[bad][2]; tell(); A.lay(A.mode); const g = A.gen; if (bad === 2) { if (await hear('flute') && g === A.gen) hear('oboe'); } };
  $$('.so .opt', Y).forEach((b) => { b.onclick = () => { ans[+b.closest('.so').dataset.i] = +b.dataset.v; st(); }; }); if (A.T) $('.key', Y).onclick = () => { ok = true; paint(); st(); };
  A.tap = (id) => id && set.includes(id) && hear(id); A.fit(); st(); A.oncut = () => { cur = null; paint(); };
}
export { wait, IDS, INST };
