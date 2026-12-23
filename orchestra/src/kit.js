// 활동에서 함께 쓰는 것: 악기 묶음, 이름표, 세우기, 실마리, 파형 겹치기, 귀 연습 한 판
import { INST, IDS, FAMILY } from './data.js';
import { FACTS } from './facts.js';
import { CLIPS, REAL } from './sound.js';
import { $, $$, esc, ko, fam, josa, pick, shuffle, still, store, waveSVG, wavePath, famName } from './ui.js';

export const FS = ['wood', 'strings', 'brass', 'perc'];
export const F = Object.fromEntries(FS.map((f) => [f, IDS.filter((i) => fam(i) === f)]));
export const TUNE = [...F.wood, ...F.strings, ...F.brass, 'xylophone'];
export const has = (id) => CLIPS[id] > 0; // 소리가 준비된 악기만 활동에 써요
export const kind = (id) => (TUNE.includes(id) ? 't' : 'b');
export const L1 = [...F.wood, ...F.strings], L2 = [...F.brass, ...F.perc]; // 1차시·2차시 악기
export const who = (id, on, heard) => `<button type="button" class="who${on ? ' on' : ''}${heard ? ' heard' : ''}" data-id="${id}" data-f="${fam(id)}" aria-pressed="${!!on}">${ko(id)}${waveSVG(id, 78, 20)}</button>`;
export const board = () => document.documentElement.hasAttribute('data-board') || document.body.hasAttribute('data-board');
export const free = (A) => A.T || board(); // 교사 모드·수업 모드에서는 묻거나 막지 않아요
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const yes = (id) => josa(ko(id), '이에요/예요');
const tim2 = (id) => esc(FACTS[id].tim.slice(0, 2).join(', '));
export const praise = (id) => `맞아요, <span class="fam">${yes(id)}</span>. ${tim2(id)} 소리였지요.`;

// ---- 기록: 처음 누른 답이 맞았을 때만 '알아본 소리'로 남겨요
export function mark(A, id, ok, other) { if (A.mark) return A.mark(id, ok, other); const E = A.D.ear = A.D.ear || {}, e = E[id] = E[id] || { ok: 0, miss: 0, with: {} }; if (ok) { e.ok++; A.awake(id); } else { e.miss++; if (other) e.with[other] = (e.with[other] || 0) + 1; } store.save(); }
// 다시 들어야 할 소리: 첫 답에서 놓친 횟수가 맞힌 횟수보다 많은 악기(많이 놓친 것부터). 화면·인쇄·선생님 기록이 모두 이 규칙을 써요
const gap = (e) => e.miss - (e.ok || 0);
export const retry = (D, l = IDS) => l.filter((i) => D.ear[i] && gap(D.ear[i]) > 0).sort((a, b) => gap(D.ear[b]) - gap(D.ear[a]));

// ---- 연습 소리: 앞쪽은 모든 악기가 똑같이 연주하는 짧은 가락, 뒤쪽 REAL개는 진짜 연주자의 토막이에요
export const live = (i, c) => c >= CLIPS[i] - (REAL[i] || 0);
// 어디서부터 들려줄지: 진짜 연주가 있으면 셋 중 둘은 거기서부터
export const start = (i) => { const r = REAL[i] || 0, s = CLIPS[i] - r; return r && Math.random() < 2 / 3 ? s + Math.floor(Math.random() * r) : Math.floor(Math.random() * s); };
// 견줘 들을 소리: 답(q)이 진짜 연주였으면 고른 악기(k)도 진짜 연주로, 가락이었으면 같은 가락으로
export const peer = (k, q, c) => { const r = REAL[k] || 0, s = CLIPS[k] - r, s0 = CLIPS[q] - (REAL[q] || 0); return c >= s0 ? (r ? s + (c - s0) % r : 0) : Math.min(c, s - 1); };

// ---- 실마리: 고른 악기(a)와 견줘 진짜 답(b)이 어떻게 다른지
// 연습 소리(0~4번)마다 실제로 낸 높이(반음). audio/render.py practice()와 같아요. 높낮이 실마리는 두 소리가 정말 다를 때만 말해요
const n5 = (v) => [v, v, v, v, v], REG = { piccolo: [24, 24, 12, 12, 24], flute: [12, 12, 0, 0, 12], oboe: [0, -12, 0, 0, 0], trumpet: [0, -12, 0, 0, 0], clarinet: [0, -12, -12, -12, 0], harp: [0, -12, -12, -12, 0], violin: n5(0), viola: n5(-12), bassoon: [-12, -24, -24, -24, -12], trombone: [-12, -24, -24, -24, -12], horn: [-12, -24, -12, -12, -12], cello: n5(-24), bass: n5(-24), tuba: [-24, -36, -24, -24, -24], xylophone: n5(12) };
export const HIT = { timpani: '두구두구 울리면서도 음높이가 또렷해요.', bassdrum: '음높이 없이 아주 낮게 쿵 울려요.', cymbals: '챙 하고 부딪친 소리가 넓게 퍼져 남아요.', tambourine: '치는 소리에 찰랑거리는 소리가 섞여 있어요.', triangle: '맑고 높은 쇳소리가 길게 남아요.', snare: '차르르 떨리는 소리가 함께 나요.', xylophone: '나무 막대로 음높이가 또렷한 가락을 쳐요.', woodblock: '단단한 나무 소리가 톡 하고 바로 끝나요.', castanets: '작은 나무 두 짝이 딱딱 부딪쳐요.', tamtam: '깊고 어두운 쇳소리가 아주 길게 남아요.', whip: '찰싹 한 번 치고 바로 끝나요.' };
const SAME = { 'oboe>flute': '콧소리 없이 맑고, 숨소리가 살짝 섞여 있어요.', 'flute>oboe': '콧소리가 섞인 또렷한 소리예요.', 'viola>harp': '줄을 퉁겨서 울린 뒤 천천히 사라져요.', 'harp>viola': '활로 문질러서 소리가 끊기지 않고 이어져요.', 'tuba>trombone': '더 곧고 힘차게 뻗는 소리예요.', 'trombone>tuba': '더 둥글고 묵직하게 깔리는 소리예요.' }; // 높이가 같을 때
const LINE = { 'bass>cello': '더블베이스보다 가볍고, 노래하듯 또렷해요.', 'harp>violin': '퉁기지 않고 활로 문질러서 소리가 끊기지 않고 이어져요.' }; // 고른 것>정답
export function clue(a, b, c = 0) {
  if (LINE[`${a}>${b}`]) return LINE[`${a}>${b}`]; const m = FACTS[b].mix; if (m && m[0] === a) return m[1]; if (HIT[b] && (HIT[a] || !REG[a] || !REG[b])) return HIT[b];
  const rl = live(b, c), d = REG[a] && REG[b] && !rl ? REG[b][c % 5] - REG[a][c % 5] : 0; /* 진짜 연주는 곡이 저마다 달라서 높이로 견주지 않아요 */ if (!d && !rl && SAME[`${a}>${b}`]) return `높이는 같아요. ${SAME[`${a}>${b}`]}`; if (d) return `지금 소리는 ${josa(ko(a), '이/가')} 내는 소리보다 ${d > 0 ? '높아요' : '낮아요'}.`;
  const w = FACTS[b].tim.filter((t) => !FACTS[a].tim.includes(t)).slice(0, 2); return `지금 소리는 ${w.join(', ')} 소리예요.`;
}

// ---- 눈으로도 듣기: 들은 소리의 파형(흰 선) 위에 고른 악기의 파형(색 선)이 포개져요
const NOISE = (i) => i && fam(i) === 'perc' && !['timpani', 'xylophone'].includes(i); // 음높이가 없는 소리는 파형이 되풀이되지 않아 견줄 것이 없어요
export function duel(box, q, a) {
  if (NOISE(q) || NOISE(a)) { box.hidden = true; return; }
  const W = 320, H = 84, same = q === a; box.hidden = false; box.className = 'duel' + (same ? ' same' : ''); box.dataset.f = a ? fam(a) : '';
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="m" d="${wavePath(q, W, H)}"/>${a ? `<path class="g" d="${wavePath(a, W, H)}"/>` : ''}</svg><p class="sub">${!a ? '이 선이 지금 소리의 모양이에요.' : same ? '두 선이 하나로 겹쳤어요.' : `흰 선은 지금 소리, 색 선은 ${ko(a)} 소리예요.`}</p>`;
}

// ---- 3D 이름표
export function nameLabels(A, ids, { click, mark: mk, small, cls } = {}) {
  A.L.set(ids.map((id) => ({ key: id, f: fam(id), cls: [small ? 'sm' : '', A.cur === id ? 'on' : '', A.D.heard[id] ? 'heard' : '', cls ? cls(id) : ''].join(' ').trim(), hw: 34, at: () => foot(A, id), html: `<span>${INST[id].short || ko(id)}</span>${ids.length > 6 ? '' : waveSVG(id, small || A.port ? 46 : 60, 16)}${mk ? mk(id) : ''}`, click: click ? () => click(id) : null })));
}
export function foot(A, id) { if (A.W.foot) return A.W.foot(id); const it = A.W.items[id], p = it && it.line; return p ? A.W.project(new A.W.V3(p.x, -.03, p.z + .12)) : null; }
// 한 악기군을 나란히: 이름표가 서로 닿지 않을 만큼 벌려 세워요. 악기군마다 보는 각도가 달라요
const VIEW = { wood: [5, 0], strings: [8, -13], brass: [14, 9], perc: [9, 0] };
export function stand(A, ids, up = 0) {
  if (!ids.length) return null; const W = A.W, f = fam(ids[0]), many = ids.length > 6; if (many && W.percStage && !A.short) { W.percStage({ fx: A.fx, fy: A.fy * (A.port && innerHeight < 700 ? .84 : 1), port: A.port }); /* 낮은 폰에서는 맨 앞줄 이름 자리를 남겨요 */ return null; }
  const o = many ? { real: false, minW: A.port ? .66 : .62 } : A.port ? { minW: 'auto' } : {}; let r = W.lineup(ids, o); const bh = () => (r.rows > 1 ? r.rows * (r.H * .84 + .85) + (A.port ? .5 : 0) : r.H * 1.24 + .2);
  for (let k = 0, per = Math.ceil(ids.length / r.rows); k < 3; k++) { const pw = A.fx * W.w, u = Math.min(pw / (r.W * 1.08), A.fy * W.h / bh()), need = Math.min(many || A.short ? 80 : 92, pw / (per * 1.16)) / u; if (r.L >= need * .985) break; r = W.lineup(ids, { ...o, minW: need, sep: 1 }); }
  const [el, az] = VIEW[f]; W.frameBox(r.W * 1.08, bh(), [0, r.rows > 1 ? r.H * .3 : r.H * .38, r.rows > 1 ? (A.port ? .95 : .5) : .45], { fx: A.fx, fy: A.fy, el: r.rows > 1 ? 33 : el + up, az: r.rows > 1 || A.port ? 0 : az, depth: r.dz * (r.rows - 1) * .3 }); return r;
}
// 글이 늘거나 줄면 무대가 쓸 자리를 다시 재요(폰에서는 글판이 악기 이름을 덮지 않게 악기를 다시 세워요). 이름 단추는 그대로 둬요
export function relay(A) { const y = A.fy; A.lay(A.mode); if (A.port && A.frame && !A.near && Math.abs(A.fy - y) > .012) A.frame(); }
// 무대 속 연주자에게 다가가기
export function dive(A, id, { own, ...o } = {}) { if (!A.W.focus) return A.wide(); A.W.focus(id, { fx: A.fx, fy: A.fy, ...o }); if (own) IDS.forEach((i) => A.W.setShow(i, fam(i) === fam(id) ? 1 : 0)); } // own: 다른 악기군이 글을 덮지 않게 그 악기군만
export const above = (A, id, cls = 'on') => ({ key: id, f: fam(id), cls, at: () => { const W = A.W, r = W.rect(id, W.foc && W.foc.id === id ? W.foc.k : 0); return r ? { x: (r.l + r.r) / 2, y: Math.max(r.t, 104), z: r.z } : W.anchor(id); }, html: ko(id), hw: 50, dy: '-112%' });
// 무대 전체를 화면 가득: 글은 위 가운데(화면 틀의 'stage' 배치)
export function stage(A, o = {}) { A.W.seats(); const g = { az: -14, el: 12, dist: 12.4, tgt: [.2, 1.05, -2.8], ...o }; if (A.port) g.dist *= 1.12; A.W.go(g); }

// ---- 귀 연습 한 판: 정해진 소리들을 하나씩 듣고 골라요
//  c = { h, p, ids, opts(id), judge(맞고 틀림을 바로 알려 줄지), saved, pick(id, 답, 맞음), end(결과), none('모르겠어요' 보기) }
export function ear(A, c) {
  const W = A.W; let n = -1, q = null, clip = 0, lock = false; const R = []; A.house(0); A.reals(); A.sheet(`<h1>${c.h}</h1><div class="say">${c.p}</div><p class="fb" aria-live="polite"></p><div class="opts ch"></div>`); const Y = A.el, fb = $('.fb', Y), ch = $('.ch', Y);
  A.fit = () => A.wide({ el: 12 }); A.fit(); A.map = (lv) => { const o = {}; let g = 0; for (const k in lv) { if (k === 'x') g = lv[k]; else if (INST[k]) o[k] = lv[k]; } W.setLevels(o); W.setGhost(g, q || 'oboe', 0, -2.6); };
  const st = () => A.where(n < 0 ? `소리 ${c.ids.length}개` : `${Math.min(n + 1, c.ids.length)} / ${c.ids.length}`);
  const hear = async () => { const g = A.gen; try { await A.S.clip(q, clip, { key: 'x' }); } catch (e) { if (g === A.gen) say('소리를 불러오지 못했어요. 다시 눌러 주세요.'); } };
  const say = (t) => { fb.innerHTML = t; };
  let kb = false; /* 키보드로 고르던 사람의 자리를 잃지 않게 */ const next = (hush) => { n++; lock = false; say(''); A.L.set([]); A.reals(); if (n >= c.ids.length) { q = null; ch.innerHTML = ''; A.where(''); W.setGhost(0); A.S.stopAll(); c.end(R, { say, Y }); return; } if (n === 0) { const s = $('.say', Y); s.hidden = !A.T; } if (c.judge) { A.fam(''); A.fit(); }
    q = c.ids[n]; clip = (n * 2 + (c.saved || 0)) % CLIPS[q]; const o = c.opts(q); ch.innerHTML = o.map((k) => `<button type="button" class="opt" data-k="${k}" data-f="${fam(k)}">${ko(k)}</button>`).join('') + (c.none ? '<button type="button" class="opt soft" data-k="">모르겠어요</button>' : ''); $$('.opt', ch).forEach((b) => { b.onclick = () => ans(b); }); st(); A.main('다시 듣기', hear); if (kb) { kb = false; $('.opt', ch).focus({ preventScroll: true }); } if (hush !== true) hear(); A.lay(A.mode); };
  const ans = async (b) => { if (lock) return; lock = true; kb = ch.contains(document.activeElement); const k = b.dataset.k, ok = k === q; R.push({ id: q, k, ok }); c.pick && c.pick(q, k, ok); $$('.opt', ch).forEach((x) => { x.disabled = true; }); b.classList.add(!c.judge || ok ? 'yes' : 'nope'); const last = n + 1 >= c.ids.length;
    if (!c.judge) { A.S.stopAll(.2); const g = A.gen, cg = A.cg; await wait(420); if (g === A.gen) next(cg !== A.cg || document.hidden); return; }
    const y = $(`.opt[data-k="${q}"]`, ch); y && y.classList.add('yes'); A.fam(fam(q)); say(ok ? praise(q) : `${k ? '아쉬워요. ' : ''}정답은 <span class="fam">${yes(q)}</span>. ${esc(k ? clue(k, q, clip) : tim2(q) + ' 소리예요.')}`); if (ok) W.setReal(q, 1); A.L.set([above(A, q)]); dive(A, q, { own: 1 }); A.S.clip(q, clip).catch(() => {}); A.main(last ? '다 들었어요' : '다음 소리', next); A.lay(A.mode); };
  st(); A.main('첫 소리 듣기', next); return { next };
}
// 보기 넷: 답 + 헷갈리는 짝 + 같은 무리 + 다른 무리
export function four(id, pool) { const m = FACTS[id].mix, o = [id]; const add = (l, n) => { for (const x of shuffle(l)) { if (o.length >= n) break; if (!o.includes(x)) o.push(x); } }; if (m && pool.includes(m[0])) o.push(m[0]); add(pool.filter((i) => fam(i) === fam(id)), 3); add(pool, 4); return shuffle(o); }
export { pick, shuffle, still, famName };
