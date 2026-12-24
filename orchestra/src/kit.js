// 활동에서 함께 쓰는 것: 악기 묶음, 이름표, 세우기, 실마리, 파형 겹치기, 귀 연습 한 판
import { INST, IDS, FAMILY } from './data.js';
import { FACTS } from './facts.js';
import { CLIPS, REAL, SAME, HYMN } from './sound.js';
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

// ---- 연습 소리: 뒤쪽 REAL개가 진짜 연주자의 토막이에요. 대부분의 악기는 모두 진짜 연주이고, 앞쪽에 이어 만든 소리가 남은 것은 피콜로·더블베이스·실로폰과 타악기뿐이에요
// SAME(열 악기): 0번이 같은 멜로디(바흐 〈푸가의 기법〉 주제). HYMN(네 악기): 1번이 같은 찬송 선율(크뤼거)
export const full = (i) => REAL[i] === CLIPS[i];
export const twin = (a, b, c) => (c === 0 && SAME[a] && SAME[b]) || (c === 1 && HYMN.includes(a) && HYMN.includes(b)); // 두 악기의 c번이 같은 멜로디인지
export const live = (i, c) => c >= CLIPS[i] - (REAL[i] || 0);
// 바흐 멜로디(0번)은 이 네 악기가 모두 낮은 자리에서 켜거나 불어 서로 닮게 들려요. 견줘 들을 때만 쓰고, 맞히기의 첫 소리로는 내지 않아요
const SHY = ['violin', 'viola', 'cello', 'bassoon'];
export const nth = (i, k) => (SHY.includes(i) ? 1 + k % (CLIPS[i] - 1) : k % CLIPS[i]);
export const turn = (i, c) => nth(i, SHY.includes(i) ? c : c + 1); // 그다음 토막
// 어디서부터 들려줄지: 진짜 연주가 있으면 셋 중 둘은 거기서부터
export const start = (i) => { if (SHY.includes(i)) return nth(i, Math.floor(Math.random() * 60)); const r = REAL[i] || 0, s = CLIPS[i] - r; return r && (!s || Math.random() < 2 / 3) ? s + Math.floor(Math.random() * r) : Math.floor(Math.random() * s); };
// 견줘 들을 소리: 답(q)과 고른 악기(k)가 같은 멜로디를 가졌으면 그것으로, 아니면 고른 악기의 진짜 연주로(없으면 이어 만든 소리로)
export const peer = (k, q, c) => { if (k === 'cello' && q === 'bass') return 0; /* 더블베이스보다 낮게 내려가지 않는 토막으로 */ const r = REAL[k] || 0, s = CLIPS[k] - r; return twin(k, q, c) ? c : r ? s + c % r : Math.min(c, s - 1); };

// ---- 실마리: 고른 악기(a)와 견줘 진짜 답(b)이 어떻게 다른지
// 이어 만든 소리(0~4번)마다 실제로 낸 높이(반음). audio/render.py practice()와 같아요. 높낮이 실마리는 두 소리가 정말 다를 때만 말해요
const n5 = (v) => [v, v, v, v, v], REG = { piccolo: n5(24), bass: n5(-24), xylophone: n5(12) };
export const HIT = { timpani: '두구두구 울리면서도 음높이가 또렷해요.', bassdrum: '음높이 없이 아주 낮게 쿵 울려요.', cymbals: '챙 하고 부딪친 소리가 넓게 퍼져 남아요.', tambourine: '치는 소리에 찰랑거리는 소리가 섞여 있어요.', triangle: '맑고 높은 쇳소리가 길게 남아요.', snare: '차르르 떨리는 소리가 함께 나요.', xylophone: '나무 막대로 음높이가 또렷한 멜로디를 쳐요.', woodblock: '단단한 나무 소리가 톡 하고 바로 끝나요.', castanets: '작은 나무 두 짝이 딱딱 부딪쳐요.', tamtam: '깊고 어두운 쇳소리가 아주 길게 남아요.', whip: '찰싹 한 번 치고 바로 끝나요.' };
const LINE = { 'oboe>flute': '콧소리 없이 맑고, 숨소리가 살짝 섞여 있어요.', 'flute>oboe': '콧소리가 섞인 또렷한 소리예요.', 'viola>violin': '비올라보다 밝고 화려하게 뻗는 소리예요.', 'violin>viola': '바이올린보다 어둡고 그윽한 소리예요.', 'viola>harp': '줄을 퉁겨서 울린 뒤 천천히 사라져요.', 'harp>viola': '활로 문질러서 소리가 끊기지 않고 이어져요.', 'tuba>trombone': '더 곧고 힘차게 뻗는 소리예요.', 'trombone>tuba': '더 둥글고 묵직하게 깔리는 소리예요.', 'cello>bass': '더 굵고 무거운 소리예요. 음이 시작될 때 줄이 긁히는 느낌이 나요.', 'bass>cello': '더블베이스보다 가볍고, 노래하듯 또렷해요.', 'harp>violin': '퉁기지 않고 활로 문질러서 소리가 끊기지 않고 이어져요.' }; // 고른 것>정답
// 같은 멜로디(0번)을 실제로 낸 높이(첫 음, 미디 번호). 비올라·호른·클라리넷은 푸가의 응답꼴이라 첫 도약만 달라요
export const TONIC = { flute: 74, oboe: 67, clarinet: 62, trumpet: 62, violin: 62, viola: 57, horn: 57, bassoon: 55, cello: 50, trombone: 50 };
// 악기가 낼 수 있는 가장 낮은 음(미디 번호). 녹음마다 조가 달라서, 음역 차이와 어긋나는 높낮이는 말하지 않아요
const LOW = { flute: 60, oboe: 58, clarinet: 50, trumpet: 52, violin: 55, viola: 48, horn: 35, bassoon: 34, cello: 36, trombone: 40 };
const hi = (a, b) => { const d = TONIC[b] - TONIC[a], r = LOW[b] - LOW[a]; return d * r > 0 && Math.abs(r) > 4 ? d : 0; };
// c가 -1이면 견줄 소리를 들려주지 않는 자리예요
export function clue(a, b, c = 0) {
  if (LINE[`${a}>${b}`]) return LINE[`${a}>${b}`]; const m = FACTS[b].mix; if (m && m[0] === a) return m[1]; if (HIT[b] && (HIT[a] || !REG[a] || !REG[b])) return HIT[b];
  const d = twin(a, b, c) ? (c ? (b === 'flute') - (a === 'flute') : hi(a, b)) : c >= 0 && !live(b, c) && !live(a, peer(a, b, c)) && REG[a] && REG[b] ? REG[b][c % 5] - REG[a][c % 5] : 0; /* 곡이 다르면 높이로 견주지 않아요 */ if (d) return `지금 소리는 ${josa(ko(a), '이/가')} 내는 소리보다 ${d > 0 ? '높아요' : '낮아요'}.`;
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
//  c = { h, p, ids, opts(id), judge(맞고 틀림을 바로 알려 줄지), saved(몇 번 토막부터) 또는 at({악기: 토막}), pick(id, 답, 맞음), end(결과), none('모르겠어요' 보기) }
export function ear(A, c) {
  const W = A.W; let n = -1, q = null, clip = 0, lock = false; const R = []; A.house(0); A.reals(); A.sheet(`<h1>${c.h}</h1><div class="say">${c.p}</div><p class="fb" aria-live="polite"></p><div class="opts ch"></div>`); const Y = A.el, fb = $('.fb', Y), ch = $('.ch', Y);
  A.fit = () => A.wide({ el: 12 }); A.fit(); A.map = (lv) => { const o = {}; let g = 0; for (const k in lv) { if (k === 'x') g = lv[k]; else if (INST[k]) o[k] = lv[k]; } W.setLevels(o); W.setGhost(g, q || 'oboe', 0, -2.6); };
  const st = () => A.where(n < 0 ? `소리 ${c.ids.length}개` : `${Math.min(n + 1, c.ids.length)} / ${c.ids.length}`);
  const hear = async () => { const g = A.gen; try { await A.S.clip(q, clip, { key: 'x' }); } catch (e) { if (g === A.gen) say('소리를 불러오지 못했어요. 다시 눌러 주세요.'); } };
  const say = (t) => { fb.innerHTML = t; };
  let kb = false; /* 키보드로 고르던 사람의 자리를 잃지 않게 */ const next = (hush) => { n++; lock = false; say(''); A.L.set([]); A.reals(); if (n >= c.ids.length) { q = null; ch.innerHTML = ''; A.where(''); W.setGhost(0); A.S.stopAll(); c.end(R, { say, Y }); return; } if (n === 0) { const s = $('.say', Y); s.hidden = !A.T; } if (c.judge) { A.fam(''); A.fit(); }
    q = c.ids[n]; clip = c.at ? c.at[q] : nth(q, n * 2 + (c.saved || 0)); const o = c.opts(q); ch.innerHTML = o.map((k) => `<button type="button" class="opt" data-k="${k}" data-f="${fam(k)}">${ko(k)}</button>`).join('') + (c.none ? '<button type="button" class="opt soft" data-k="">모르겠어요</button>' : ''); $$('.opt', ch).forEach((b) => { b.onclick = () => ans(b); }); st(); A.main('다시 듣기', hear); if (kb) { kb = false; $('.opt', ch).focus({ preventScroll: true }); } if (hush !== true) hear(); A.lay(A.mode); };
  const ans = async (b) => { if (lock) return; lock = true; kb = ch.contains(document.activeElement); const k = b.dataset.k, ok = k === q; R.push({ id: q, k, ok }); c.pick && c.pick(q, k, ok); $$('.opt', ch).forEach((x) => { x.disabled = true; }); b.classList.add(!c.judge || ok ? 'yes' : 'nope'); const last = n + 1 >= c.ids.length;
    if (!c.judge) { A.S.stopAll(.2); const g = A.gen, cg = A.cg; await wait(420); if (g === A.gen) next(cg !== A.cg || document.hidden); return; }
    const y = $(`.opt[data-k="${q}"]`, ch); y && y.classList.add('yes'); A.fam(fam(q)); say(ok ? praise(q) : `${k ? '아쉬워요. ' : ''}정답은 <span class="fam">${yes(q)}</span>. ${esc(k ? clue(k, q, -1) : tim2(q) + ' 소리예요.')}`); if (ok) W.setReal(q, 1); A.L.set([above(A, q)]); dive(A, q, { own: 1 }); A.S.clip(q, clip).catch(() => {}); A.main(last ? '다 들었어요' : '다음 소리', next); A.lay(A.mode); };
  st(); A.main('첫 소리 듣기', next); return { next };
}
// 보기 넷: 답 + 헷갈리는 짝 + 같은 무리 + 다른 무리
export function four(id, pool) { const m = FACTS[id].mix, o = [id]; const add = (l, n) => { for (const x of shuffle(l)) { if (o.length >= n) break; if (!o.includes(x)) o.push(x); } }; if (m && pool.includes(m[0])) o.push(m[0]); add(pool.filter((i) => fam(i) === fam(id)), 3); add(pool, 4); return shuffle(o); }
export { pick, shuffle, still, famName };
