/* 나의 판. 열한 시대의 연주자를 네 자리에 모은다. mix 벌은 모두 108 BPM 여덟 마디라 서로 바꿔 끼워도 박이 맞는다.
   학생의 판은 LOOK.mine이라는 이름의 포스터가 된다: 연주자마다 제 시대의 잉크로, 고른 시대의 종이에 겹쳐 찍힌다 */
import { h, wait, josa, shuffled } from '../util.js';
import { LAYERS, info, sample, now, wake } from '../sound.js';
import { plate, onStock } from '../poster.js';
import { LOOK, STOPS, BLANK } from '../eras.js';
import { NAME } from '../strip.js';
import { store } from '../store.js';
const ERA = STOPS.filter((s) => s.id), of = (id) => ERA.find((e) => e.id === id), yr = (id) => (of(id) ? `${of(id).y}년` : '쉼'), SEC = 8 * 4 * 60 / 108;
/* 아직 108 BPM 벌이 없는 시대는 앉힐 수 없다(빠르기가 달라 박이 어긋난다) */
const ready = (id, k) => { const I = info(id, 'mix'); return !!I && Math.abs(I.sec - SEC) < .01 && !!I.lay[k]; };
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
export const mine = () => { const m = obj(store.pick('my-pan')); return Object.fromEntries([...LAYERS, 'paper'].map((k) => [k, of(m[k]) ? m[k] : null])); };
const seats = (m = mine()) => LAYERS.filter((k) => m[k]), eras = (m = mine()) => [...new Set(seats(m).map((k) => m[k]))].sort((a, b) => of(a).y - of(b).y);

/* ── 포스터 ── 자리는 연주자의 맡은 일로 정한다: 뒤에 반주와 저음, 앞에 리듬, 가장 크게 멜로디 */
const PUT = { chord: [.29, .68, .62], bass: [.76, .78, .64], drum: [.27, 1, .56], mel: [.64, 1.01, .7] }, WIDE = { drum: [.14, 1, .96], bass: [.38, 1.02, .98], chord: [.63, 1.02, .98], mel: [.86, 1.03, 1.02] }, ORDER = ['chord', 'bass', 'drum', 'mel'], ratio = {}, stand = {};
/* 색판이 없거나 못 불러오면 그 자리에 연도를 활자로 찍는다. 자리가 비어 보이지 않게 */
function digits(y) { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 620; c.height = 700; g.font = `900 430px ${FONT}`; g.textAlign = 'center'; [String(y).slice(0, 2), String(y).slice(2)].forEach((t, i) => g.fillText(t, 310, 335 + i * 345)); return c.toDataURL(); }
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), far = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
/* 같은 색이 둘이면 겹쳤을 때 한 덩어리가 된다. 그때는 그 시대의 다른 잉크를 쓴다 */
function inks(m, stock) { const got = {}; for (const k of ['mel', 'bass', 'drum', 'chord']) { if (!m[k]) continue; const I = LOOK[m[k]].ink, all = [I[k], ...LAYERS.map((q) => I[q])], used = Object.values(got); got[k] = all.find((c) => used.every((u) => far(onStock(c, stock), onStock(u, stock)) > 62)) || I[k]; } return got; }
/* 자리가 넓적하면 넷이 나란히, 아니면 앞뒤로 겹쳐 선다 */
const flat = (box) => box.clientWidth > box.clientHeight * 1.25;
function press(m = mine(), title, row) {
  const P = LOOK[m.paper] || BLANK, ks = seats(m), art = Object.fromEntries(ks.map((k) => { const s = LOOK[m[k]].art[k]; return [k, stand[s] || s]; })), ink = { ...Object.fromEntries(LAYERS.map((k) => [k, P.dark])), ...inks(m, P.stock) }, slim = (T) => Object.fromEntries(ks.map((k) => [k, [T[k][0], title ? 1 - (1 - T[k][1]) * .8 : T[k][1], T[k][2] * Math.min(1, Math.sqrt(.68 / (ratio[art[k]] || .6))) * (title ? .82 : 1)]]));
  return (LOOK.mine = { stock: P.stock, dark: P.dark, ink, art, put: slim(PUT), wide: row ? slim(WIDE) : null, order: ORDER, title });
}
press();
function dress(cx, title = cx.title) {
  const S = cx.stage; cx.title = title; press(mine(), title, flat(S.poster.el)); S.look = ''; S.dress('mine'); const m = mine(), art = LOOK.mine.art, A = seats(m).filter((k) => !ratio[art[k]]); if (!A.length) return;
  Promise.all(A.map((k) => plate(art[k]).then((i) => { ratio[art[k]] = i.width / i.height; return ratio[art[k]] > .68; }, async () => { await document.fonts?.ready; stand[art[k]] = digits(of(m[k]).y); return true; }))).then((w) => { if (w.some(Boolean) && S.cx === cx) dress(cx); });
}
/* 네 자리를 소리 장치에 앉힌다 */
function sit(cx) { const D = cx.deck, m = mine(); cx.stage.sig = ''; D.set(ERA[0].id, 'mix', Object.fromEntries(LAYERS.map((k) => [k, m[k] && ready(m[k], k) ? [m[k], 'mix'] : null]))); D.machine('clean'); if (D.rate !== 1) D.speed(1); for (const k of LAYERS) D.on[k] = true; D.load().catch(() => {}); queueMicrotask(() => { D.rest = 0; }); const turn = () => { if (cx.stage.look.startsWith('mine')) (cx.redo || dress)(cx); }; addEventListener('resize', turn); cx.bye = () => { cx.stage.sig = ''; removeEventListener('resize', turn); }; }
/* 다음 박까지 남은 초 */
const toBeat = (D) => { const b = D.len / D.bars / D.beats, t = now() + .05 - D.T0; return Math.ceil(t / b) * b - t + .05; };

/* ── 1. 누가 어디서 들을 노래인가 ── */
const W = () => { const w = store.pick('my-want'); return Array.isArray(w) ? w.map((x) => String(x || '')) : ['', '', '']; };
const bits = () => { const [a, b, c] = W().map((x) => x.trim()); return [a, b.replace(/에서$/, ''), c]; };
export const wantSay = () => { const [a, b, c] = bits(); return a || b ? `${a ? josa(a, '이', '가') + ' ' : ''}${b ? b + '에서 ' : ''}들을${c ? ', ' + c : ''} 노래` : ''; };
export function wantWall(cx) { const gap = () => h('i', { class: 'wt-0' }), el = h('p.wt-big', { 'aria-hidden': 'true' }); cx.big = () => { const [a, b, c] = bits(); el.replaceChildren(h('span', {}, a ? h('b', {}, josa(a, '이', '가')) : [gap(), '가']), h('span', {}, b ? h('b', {}, b + '에서') : [gap(), '에서'], ' 들을'), h('span', {}, c ? h('b', {}, c) : gap(), ' 노래')); }; cx.big(); return el; }
export function want(cx) {
  const v = W(), face = () => { cx.big(); const [a, b] = bits(); if (a && b) cx.done(true); }, one = (i, q, hint, tail) => h('label.wt-r', {}, h('span', {}, q), h('div', {}, h('input', { type: 'text', maxlength: '18', placeholder: hint, value: v[i], autocomplete: 'off', on: { input: (e) => { v[i] = e.target.value; store.choose('my-want', v.slice()); face(); } } }), tail ? h('b', {}, tail) : null)); queueMicrotask(face);
  return h('div.wt', {}, one(0, '누가 들을까요?', '예: 시험을 마친 내 친구', '이/가'), one(1, '어디서 들을까요?', '예: 집에 가는 버스', '에서'), one(2, '어떤 노래였으면 하나요?', '예: 어깨가 가벼워지는', '노래'));
}

/* ── 2. 짜기 ── 자리 넷 × 시대 열하나를 한 장에. 누르면 다음 박에서 그 사람이 들어오고, 들어오는 순간 포스터에 찍힌다 */
function stamp(b, src, ink) { const cv = b.firstChild; plate(src).then((i) => { const draw = () => { const w = cv.clientWidth, H = cv.clientHeight, d = Math.min(2, window.devicePixelRatio || 1); if (!w || !H) return; cv.width = w * d; cv.height = H * d; const g = cv.getContext('2d'), s = Math.min(cv.width / i.width, cv.height / i.height); g.imageSmoothingQuality = 'high'; g.drawImage(i, (cv.width - i.width * s) / 2, cv.height - i.height * s, i.width * s, i.height * s); g.globalCompositeOperation = 'source-in'; g.fillStyle = ink; g.fillRect(0, 0, cv.width, cv.height); }; new ResizeObserver(draw).observe(cv); draw(); }, () => b.classList.add('none')); }
export function board(cx) {
  const D = cx.deck, S = cx.stage, go = { ...mine() }, at = { ...go }; let paper = go.paper, busy = false, want = D.turn; const say = h('p.bd-say', { role: 'status' }), rows = {};
  const keep = () => { const ks = LAYERS.filter((k) => go[k]).map((k) => go[k]); if (!ks.includes(paper)) paper = ks[0] || null; store.choose('my-pan', { ...go, paper }); };
  /* 바꾸라는 말이 몰려도 한 번에 한 묶음씩, 소리가 다 온 뒤에 다음 박에서 갈아 끼운다. 그래서 박이 비거나 겹치지 않는다 */
  /* want: 자리를 누른 때의 차례. 그 뒤에 멈췄거나 자리를 비웠거나 서랍을 열었으면 소리를 새로 켜지 않는다. 여기서 켜고 끈 것은 내 차례로 친다 */
  const own = (f) => { const ok = want === D.turn, r = f(); if (ok) want = D.turn; return r; };
  async function run() {
    if (busy) return; busy = true; try {
      for (;;) {
        const ks = LAYERS.filter((k) => go[k] !== at[k]), to = ks.map((k) => go[k]); if (!ks.length || S.cx !== cx) return;
        await Promise.all(ks.map((k, i) => to[i] && Promise.all([sample(`${to[i]}-mix-${k}`), plate(LOOK[to[i]].art[k]).catch(() => 0)]))).catch(() => { S.app.toast('소리를 불러오지 못했어요. 인터넷을 확인해 주세요.'); ks.forEach((k) => { go[k] = at[k]; }); keep(); face(); }); if (S.cx !== cx) return;
        const now1 = ks.filter((k, i) => go[k] === to[i] && go[k] !== at[k]), on = D.playing, left = on ? toBeat(D) : 0; if (!now1.length) continue;
        await Promise.all(now1.map((k) => { at[k] = go[k]; if (at[k]) { D.on[k] = true; return D.swap(k, at[k], 'mix'); } delete D.slot[k]; if (on) D.end(k, now() + left); D.say('swap'); return null; })); if (S.cx !== cx) return;
        if (on) await wait(left * 1000); else if (want === D.turn && LAYERS.some((k) => at[k])) await own(() => S.play(D.rest || 0)); if (S.cx !== cx) return; if (!LAYERS.some((k) => at[k])) { own(() => D.stop()); D.rest = 0; } now1.forEach((k) => { S.poster.vis[k] = at[k] ? 0 : 1; }); dress(cx); cx.tray();
      }
    } finally { busy = false; }
  }
  function choose(k, id) { wake(); want = D.turn; go[k] = go[k] === id ? null : id; keep(); face(); run(); }
  cx.paper = (id) => { paper = id; keep(); dress(cx); cx.tray(); };
  function face() { const n = LAYERS.filter((k) => go[k]).length, e = new Set(LAYERS.map((k) => go[k]).filter(Boolean)).size; for (const k of LAYERS) { rows[k].b.forEach((b, i) => { const on = ERA[i].id === go[k]; b.setAttribute('aria-pressed', String(on)); b.tabIndex = on || !go[k] && !i ? 0 : -1; }); rows[k].n.lastChild.textContent = go[k] ? '' : '쉼'; } say.textContent = n < 2 ? '한 사람씩 앉혀 보세요. 빈자리를 남겨도 됩니다.' : e < 2 ? '지금은 모두 같은 시대 사람입니다. 다른 시대에서도 데려와 보세요.' : `${e}개 시대에서 ${n}명이 모였습니다. 한 번 더 누르면 자리에서 일어납니다.`; if (n > 1 && e > 1) cx.done(cx.sat); cx.sat = n > 1 && e > 1; }
  const move = (e, k, i) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); rows[k].b[(i + d + ERA.length) % ERA.length].focus(); } };
  for (const k of LAYERS) { const n = h('span.bd-n', {}, h('b', {}, NAME[k]), h('small')), b = ERA.map((e, i) => { const L = LOOK[e.id], ok = ready(e.id, k), x = h('button.bd-s', { type: 'button', disabled: !ok, 'aria-label': `${e.y}년 ${NAME[k]}${ok ? '' : ', 아직 없음'}`, style: { '--p': L.stock, '--d': L.dark }, on: { click: () => choose(k, e.id), keydown: (ev) => move(ev, k, i) } }, h('canvas', { 'aria-hidden': 'true' }), h('b', { 'aria-hidden': 'true' }, String(e.y))); stamp(x, L.art[k], onStock(L.ink[k], L.stock)); return x; }); rows[k] = { n, b, el: h('div.bd-r', { role: 'group', 'aria-label': NAME[k] }, n, b) }; }
  const M = mate(), miss = M ? LAYERS.filter((k) => M.s[k] && M.g[k] !== M.s[k] && M.s[k] === go[k]) : []; cx.sat = LAYERS.filter((k) => go[k]).length > 1 && eras().length > 1; queueMicrotask(face);
  return [h('p.bd-w', {}, miss.length ? `짝이 다른 시대로 들은 사람: ${miss.map((k) => `${NAME[k]}(${yr(M.g[k])}으로 들음)`).join(', ')}. 그대로 둘지 바꿀지 정하세요.` : wantSay() ? `‘${wantSay()}’에 어울리게 골라 보세요.` : '누구를 먼저 부르고 싶나요?'), h('div.bd-x', { tabindex: '-1' }, h('div.bd', { style: { '--n': String(ERA.length) } }, h('div.bd-r.bd-y', { 'aria-hidden': 'true' }, h('span'), ERA.map((e) => h('span', {}, String(e.y)))), LAYERS.map((k) => rows[k].el))), h('p.bd-more', {}, '표를 옆으로 밀면 2023년까지 있습니다.'), say];
}
/* 포스터 아래: 듣기와 종이 고르기. 종이는 지금 앉아 있는 사람들의 시대에서만 고른다 */
export function tray(cx) {
  sit(cx); dress(cx); const S = cx.stage, D = cx.deck, play = h('button.tr-go', { type: 'button', on: { click: () => S.flip() } }, h('i', { 'aria-hidden': 'true' }), h('span', {}, '듣기')), sw = h('div.tr-p', { role: 'group', 'aria-label': '종이색 고르기' }), open = h('p.tr-w', {}, wantSay() || '빈 종이입니다. 네\u00a0사람까지 찍을 수 있습니다.'), face = () => { open.hidden = !!seats().length; play.dataset.on = D.playing ? 1 : 0; play.lastChild.textContent = D.playing ? '멈추기' : '듣기'; play.disabled = !seats().length; };
  cx.tray = () => { const m = mine(), E = eras(m); sw.replaceChildren(...(E.length ? [h('span', {}, '종이'), ...E.map((id) => h('button', { type: 'button', 'aria-pressed': String(id === m.paper), 'aria-label': `${yr(id)} 종이`, style: { '--p': LOOK[id].stock, '--d': LOOK[id].dark }, on: { click: () => cx.paper(id) } }, String(of(id).y)))] : [])); face(); };
  cx.hook(face); cx.tray(); return h('div.tr', {}, open, play, sw);
}

/* ── 3. 짝이 맞히기 ── 화면 전체의 색이 뒤집히는 두 번이 화면을 건네고 돌려받는 순간이다 */
LOOK.dusk = { ...BLANK, stock: '#141B3C', dark: '#EAF0F4', ink: { drum: '#EAF0F4', bass: '#EAF0F4', chord: '#EAF0F4', mel: '#EAF0F4' } };
/* 보기 셋은 이른 때, 가운데, 가까운 때에서 하나씩 나온다 */
const G = [['p30', 'p36', 'p55'], ['p71', 'p74', 'p80', 'p87'], ['p92', 'p08', 'p13', 'p22']];
function mate() { const v = obj(store.pick('my-mate')); return v.s && v.g ? v : null; }
export const mateSay = () => { const M = mate(); if (!M) return ''; const ks = LAYERS.filter((k) => M.s[k]); return `${ks.length}명 가운데 ${ks.filter((k) => M.g[k] === M.s[k]).length}명 맞힘. ` + ks.map((k) => `${NAME[k]} ${yr(M.s[k])}${M.g[k] === M.s[k] ? '' : `(짝은 ${yr(M.g[k])}으로 들음)`}`).join(', '); };
export const fixSay = () => { const M = mate(), m = mine(); if (!M) return ''; const d = LAYERS.filter((k) => (M.s[k] || null) !== m[k]); return d.length ? d.map((k) => `${NAME[k]} ${yr(M.s[k])} → ${yr(m[k])}`).join(', ') : '그대로 둠'; };
export const panSay = () => { const m = mine(); return seats(m).length ? LAYERS.map((k) => `${NAME[k]} ${yr(m[k])}`).join(', ') + ` / 종이 ${yr(m.paper)}` : ''; };
export function relay(cx) {
  sit(cx); const S = cx.stage, D = cx.deck, el = h('div.rl'), R = S.el.classList, m = mine(), ks = seats(m).filter((k) => ready(m[k], k)), old = mate(), same = old && LAYERS.every((k) => (old.s[k] || null) === m[k]), btn = (t, f, c = '') => h('button.btn', { type: 'button', class: c, on: { click: f } }, t); let faces = []; cx.hook(() => faces.forEach((f) => f()));
  const sub = h('p.rl-sub'), say = (t, s) => { cx.ask.textContent = t; sub.textContent = s || ''; sub.hidden = !s; }, turn = (name, look) => { R.remove('give', 'guess', 'back', 'show', 'open'); R.add('relay', name); faces = []; D.stop(); D.rest = 0; D.solo(LAYERS); S.look = '?'; S.dress(look); S.bench.scrollTop = 0; };
  function give() { turn('give', 'dusk'); say('화면을 짝에게 건네주세요.', '짝은 그림도 색도 없이 귀로만 맞힙니다. 판의 주인은 답을 말하지 않습니다.'); const b = btn('받았어요', guess, 'big'); el.replaceChildren(h('div.row', {}, b, btn('아직 더 고칠래요', () => S.app.go('make', 1), 'line'))); b.focus({ preventScroll: true }); }
  function guess() {
    turn('guess', 'dusk'); say('어느 시대에서 온 사람일까요?', `친구가 ${ks.length === 1 ? '한' : ['', '', '두', '세', '네'][ks.length]} 사람을 몰래 앉혔습니다. 한 사람씩 듣고 고르세요.`); const g = {}, end = btn('다 골랐어요', () => { store.choose('my-mate', { s: Object.fromEntries(LAYERS.map((k) => [k, m[k]])), g: { ...g } }); back(); }); end.disabled = true;
    const listen = (on, t) => { const b = h('button.rl-p', { type: 'button', 'aria-pressed': 'false', on: { click: () => { const mineNow = D.playing && LAYERS.every((k) => D.on[k] === on.includes(k)); if (mineNow) return D.stop(); D.solo(on); if (!D.playing) S.play(0); else faces.forEach((f) => f()); } } }, h('i', { 'aria-hidden': 'true' }), h('span', {}, t)); let tm = 0; const f = () => { const on1 = D.playing && LAYERS.every((k) => D.on[k] === on.includes(k)); b.setAttribute('aria-pressed', String(on1)); clearTimeout(tm); if (on1) tm = setTimeout(() => b.heard?.(), 1000); }; faces.push(f); return b; };
    const row = (k) => { const i = G.findIndex((x) => x.includes(m[k])), pick = G.map((x, j) => (j === i ? m[k] : shuffled(x.filter((q) => ready(q, k) || x.every((z) => !ready(z, k))), k + m[k] + (m.paper || '') + j)[0])), p = listen([k], NAME[k]), o = h('div.rl-o', { role: 'radiogroup', 'aria-label': `${NAME[k]}의 시대` }, pick.map((id) => h('button', { type: 'button', role: 'radio', 'aria-checked': 'false', disabled: !window.Classroom?.teacher, on: { click: (e) => { g[k] = id; [...o.children].forEach((b) => b.setAttribute('aria-checked', String(b === e.currentTarget))); end.disabled = ks.some((q) => !g[q]); } } }, yr(id)))); p.heard = () => [...o.children].forEach((b) => { b.disabled = false; }); return h('div.rl-r', {}, p, o); };
    el.replaceChildren(h('div.rl-l', {}, ks.map(row)), h('div.row', {}, listen(ks, '모두 함께'), end)); S.bench.focus({ preventScroll: true });
  }
  function back() { turn('back', null); say('화면을 주인에게 돌려주세요.', '짝은 화면이 넘어간 뒤에 어느 사람이 가장 어려웠는지 말해 주세요.'); const b = btn('돌려받았어요', () => show(), 'big'); el.replaceChildren(h('div.row', {}, b)); b.focus({ preventScroll: true }); }
  function show(quiet) {
    const M = mate(), L = LAYERS.filter((k) => M.s[k]), miss = L.filter((k) => M.g[k] !== M.s[k]); turn('show', 'mine'); R.add('open'); S.under.hidden = false; S.strip.el.hidden = false; S.strip.face(); dress(cx); S.poster.fit(true); say(miss.length ? `짝이 ${L.length}명 가운데 ${L.length - miss.length}명을 알아들었습니다.` : `짝이 ${L.length}명을 모두 알아들었습니다.`, '');
    el.replaceChildren(h('ul.rl-e', {}, L.map((k) => h('li', { class: M.g[k] === M.s[k] ? '' : 'miss' }, h('b', {}, NAME[k]), h('span', {}, `${yr(M.s[k])} ${of(M.s[k]).n}`), h('em', {}, M.g[k] === M.s[k] ? '알아들음' : `${yr(M.g[k])}으로 들음`)))), h('p', {}, miss.length ? `${josa(NAME[miss[0]], '을', '를')} 왜 다른 시대로 들었는지 짝에게 물어보세요. 헷갈리게 둔 것이 마음에 들면 그대로 두어도 됩니다.` : '무엇을 듣고 알아챘는지 짝에게 물어보세요. 더 헷갈리게 바꾸고 싶은 사람이 있나요?'), h('div.row', {}, btn('연주자 바꾸러 가기', () => S.app.go('make', 1), 'line'), btn('다시 들려주기', give, 'line'))); cx.done(quiet);
  }
  queueMicrotask(() => { if (S.cx !== cx) return; if (ks.length < 2) { say('먼저 두 사람 이상 앉혀 주세요.'); el.replaceChildren(h('div.row', {}, btn('연주자 고르러 가기', () => S.app.go('make', 1)))); } else if (same) show(true); else give(); }); return [sub, el];
}

/* ── 4. 이름 붙이고 인쇄 ── */
const FONT = '"Pan","PanK","Noto Sans KR","Malgun Gothic",sans-serif', type = (t) => Promise.all([500, 700, 900].map((w) => document.fonts?.load?.(`${w} 40px ${FONT}`, t))).catch(() => 0);
/* 이름을 한 줄이나 두 줄로 나누어 가장 크게 들어가는 크기를 찾는다 */
function lines(g, t, w, max, one) { const cut = (one ? '' : t).split(' ').flatMap((_, i, a) => (i ? [[a.slice(0, i).join(' '), a.slice(i).join(' ')]] : [])), size = (L) => { g.font = `900 100px ${FONT}`; return Math.min(max / (L.length > 1 ? 1.25 : 1), 100 * w / Math.max(...L.map((x) => g.measureText(x).width))); }; return [[t], ...cut].map((L) => [L, size(L), size(L) * (L.length > 1 ? .9 - Math.abs(L[0].length - L[1].length) * .004 : 1)]).sort((a, b) => b[2] - a[2])[0]; }
function letter(t, box) { const c = document.createElement('canvas'), g = c.getContext('2d'), w = 1000, r = box.clientWidth / Math.max(1, box.clientHeight), row = flat(box), [L, s] = lines(g, t, w, 260, row); c.width = w; c.height = Math.ceil(L.length * s * 1.04 + s * .12); g.font = `900 ${s}px ${FONT}`; g.textBaseline = 'top'; L.forEach((x, i) => g.fillText(x, 0, s * .08 + i * s * 1.04)); const k = Math.min(.92, (row ? .17 : .23) * (w / c.height) / Math.max(.1, r)); return { src: c.toDataURL(), x: .03 + k / 2, y: .02, w: k, ink: LOOK[mine().paper]?.dark || BLANK.dark }; }
const wrap = (g, t, w) => { const out = []; for (const par of String(t).split('\n')) { let s = ''; for (const q of par.split(' ')) { const n = s ? s + ' ' + q : q; if (g.measureText(n).width > w && s) { out.push(s); s = q; } else s = n; } if (s) out.push(s); } return out; };
/* A4 한 장: 이름, 겹쳐 찍은 포스터, 누가 어느 시대에서 왔는지, 까닭 */
export async function sheet(who) {
  await type(store.say('my-name') + store.say('my-why') + wantSay() + (who || '')); const m = mine(), L = press(m), Wd = 1240, H = 1754, P = 76, c = document.createElement('canvas'); c.width = Wd; c.height = H; const g = c.getContext('2d'), ks = seats(m), name = store.say('my-name') || '나의 판', why = store.say('my-why'), T = (s, x, y, w, sz, max = 9) => { g.font = `${w} ${sz}px ${FONT}`; const R = wrap(g, s, Wd - P - x).slice(0, max); R.forEach((r, i) => g.fillText(r, x, y + i * sz * 1.42)); return y + R.length * sz * 1.42; };
  g.fillStyle = L.stock; g.fillRect(0, 0, Wd, H); g.fillStyle = L.dark; g.textBaseline = 'top'; const [N, s] = lines(g, name, Wd - P * 2, 210); g.font = `900 ${s}px ${FONT}`; N.forEach((x, i) => g.fillText(x, P - s * .04, P - s * .1 + i * s * 1.02)); let top = P + N.length * s * 1.02 + 6; if (wantSay()) top = T(wantSay(), P, top, 700, 33, 2) + 4;
  g.font = `500 27px ${FONT}`; const foot = why ? Math.min(5, wrap(g, why, Wd - P * 2).length) * 27 * 1.42 + 26 : 0, bot = H - P - foot - 128, bh = bot - top, bw = Wd;
  const imgs = await Promise.all(ORDER.map((k) => (m[k] ? plate(L.art[k]).catch(() => null) : null))); ORDER.forEach((k, n) => { const i = imgs[n]; if (!i) return; const p = L.put[k], ih = p[2] * bh * 1.06, iw = ih * i.width / i.height, t = document.createElement('canvas'); t.width = Math.round(iw); t.height = Math.round(ih); const q = t.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(i, 0, 0, t.width, t.height); q.globalCompositeOperation = 'source-in'; q.fillStyle = L.ink[k]; q.fillRect(0, 0, t.width, t.height); g.globalCompositeOperation = 'multiply'; g.drawImage(t, p[0] * bw - iw / 2, top + Math.min(1, p[1]) * bh - ih); g.globalCompositeOperation = 'source-over'; });
  g.fillStyle = L.dark; g.fillRect(P, bot + 8, Wd - P * 2, 5); const cw = (Wd - P * 2) / Math.max(1, ks.length); ks.forEach((k, i) => { const x = P + i * cw; g.fillStyle = onStock(L.ink[k], L.stock); g.fillRect(x, bot + 30, 22, 62); g.fillStyle = L.dark; g.font = `900 34px ${FONT}`; g.fillText(`${of(m[k]).y}`, x + 34, bot + 27); g.font = `700 25px ${FONT}`; g.fillText(`${NAME[k]}, ${of(m[k]).n}`, x + 34, bot + 66); }); if (why) T(why, P, bot + 122, 500, 27, 5);
  g.font = `700 21px ${FONT}`; g.fillText(`아리랑을 새로 짠 판, 2026년${who ? `. 편곡 ${who}` : ''}`, P, H - P + 18); return c;
}
const blob = (c) => new Promise((r) => c.toBlob(r, 'image/png'));
export function finish(cx) {
  sit(cx); const S = cx.stage; let t = 0; const name = async () => { const v = store.say('my-name'); if (v) await type(v); if (S.cx === cx) dress(cx, v && seats().length ? letter(v, S.poster.el) : null); }, ok = () => { if (store.say('my-name') && store.say('my-why').length > 9) cx.done(true); };
  const inp = h('input', { type: 'text', maxlength: '16', placeholder: '예: 막차 버스 아리랑', autocomplete: 'off', value: store.say('my-name'), on: { input: () => { store.write('my-name', inp.value.trim()); clearTimeout(t); t = setTimeout(name, 350); ok(); } } }), txt = h('textarea', { rows: 4, maxlength: 300, placeholder: '예: 버스에서 듣기 좋게 저음은 1936년의 걷는 저음을 골랐다. 목소리는 힘을 뺀 2023년에서 데려와 편안하게 했다.', on: { input: () => { store.write('my-why', txt.value.trim()); ok(); } } }); txt.value = store.say('my-why');
  const say = h('p.q-say', { role: 'status' }), print = h('button.btn', { type: 'button', on: { click: async () => { print.disabled = true; const c = await sheet(window.Classroom?.teacher ? '' : window.Classroom?.student?.name), url = URL.createObjectURL(await blob(c)), img = h('img', { alt: '', src: url }), box = h('div.sheet-print', {}, img); await img.decode().catch(() => {}); document.querySelector('.sheet-print')?.remove(); document.body.append(box); document.body.classList.add('sheet-on'); print.disabled = false; const out = () => { document.body.classList.remove('sheet-on'); box.remove(); URL.revokeObjectURL(url); }; addEventListener('afterprint', out, { once: true }); window.print(); } } }, '포스터 인쇄'), save = h('button.btn.line', { type: 'button', on: { click: async () => { const url = URL.createObjectURL(await blob(await sheet())), a = h('a', { href: url, download: `${store.say('my-name') || '나의 판'}.png` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); say.textContent = '그림 파일로 저장했어요.'; } } }, '그림으로 저장');
  const M = mate(); queueMicrotask(() => { if (S.cx !== cx) return; S.strip.face(); (document.fonts?.ready || Promise.resolve()).then(() => { if (S.cx === cx) name(); }); ok(); }); const old = cx.bye; cx.redo = name; cx.bye = () => { clearTimeout(t); press(); old(); document.body.classList.remove('sheet-on'); };
  return h('div.fn', {}, h('label.wt-r', {}, h('span', {}, '판 이름'), h('div', {}, inp)), h('label.write', {}, h('span', {}, '왜 이 사람들을 모았나요? 두 문장으로 적어 보세요.'), txt), M ? h('p', {}, fixSay() === '그대로 둠' ? '짝에게 들려준 뒤에도 연주자를 그대로 두었습니다.' : `짝에게 들려준 뒤 바꾼 것: ${fixSay()}`) : null, h('div.q-foot', {}, print, save, say));
}
