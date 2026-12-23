// 화면의 진행. 할 일(장면) → 소리(sound.js) → 빛(director.js·sky.js) 순서로만 흐른다.
// 문구·시작값·목표·판정은 실제 학습지의 curriculum.js·audio-eval.js에서 가져온다. 여기서 새로 쓴 글은 단추 이름과 짧은 안내뿐이다.
import { Sky } from './sky.js';
import { Director, PAL, ycut, yhz, ypitch, stpitch } from './director.js';
import { Sound, rest } from './sound.js';
import { Lcd, Ruler, scope } from './lcd.js';
import { getStep, PLAY, PARAM_LABELS } from '../../../synth-guide/learn/curriculum.js';

let dots = null; const wave = new Float32Array(1024), $ = id => document.getElementById(id), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const el = (tag, cls = '', html = '') => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; };
const query = new URLSearchParams(location.search);
let seed = Number(query.get('seed')) || Date.now() % 2147483646 + 1; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// 원문의 '✓ ' '✗ ' '▶ '는 선 아이콘으로 바꿔 그린다.
const bare = t => t.replace(/[✓✗▶]\s*/g, '');
const icon = d => `<svg class="ic" viewBox="0 0 20 20" aria-hidden="true">${d}</svg>`;
const ICON = {
  play: icon('<path d="M6.5 4v12L16 10z"/>'), loop: icon('<path d="M3.5 9A6.6 6.6 0 0 1 15 5.6M16.5 11A6.6 6.6 0 0 1 5 14.4M15.4 2.4v3.4H12M4.6 17.6v-3.4H8"/>'),
  undo: icon('<path d="M4 7.5h8a4.3 4.3 0 0 1 0 8.6H7.5M4 7.5 7.6 4M4 7.5 7.6 11"/>'), check: icon('<path d="m4 10.6 4 4L16.2 6"/>'), cross: icon('<path d="m5 5 10 10M15 5 5 15"/>'),
  ring: icon('<circle cx="10" cy="10" r="6.4"/>'), next: icon('<path d="M3.5 10h13M11.5 5l5 5-5 5"/>'), hint: icon('<path d="M7.3 7.3a2.8 2.8 0 1 1 4.1 2.5c-1 .5-1.4 1.1-1.4 2.2M10 15.2v.3"/>'), ear: icon('<path d="M3 8v4M6.5 5.500v9M10 3v14M13.500 6v8M17 8.500v3"/>')
};
const ACTS = [['material', 'a02', '재료', 'blue'], ['cut', 'a03', '깎기', 'amber'], ['shape', 'a04', '모양', 'mint'], ['motion', 'a05', '움직임', 'coral']].map(([id, no, name, color]) => ({ id, name, color, c: getStep(no) }));
const C = Object.fromEntries(ACTS.map(a => [a.id, a.c])), MAT = Object.fromEntries(C.material.materials.map(m => [m.key, m])), KINDS = ['pulse', 'saw', 'noise'];
const sum = c => { const [a, b] = c.principle.split('\n'), i = a.indexOf('요.') + 2; return { title: a.slice(0, i), guide: a.slice(i).trim(), music: b }; };
const split = t => [t.split(' ')[0], t.slice(t.indexOf(' ') + 1)];
const css = c => `rgb(${c.map(v => Math.round(v * 255))})`;

const sky = new Sky($('sky')), director = new Director(sky), sound = new Sound();
// 처음 기록. '처음부터 다시 하기'를 누르면 이대로 되돌린다. lit·bare = 답한 뒤 소리와 함께 걷힌 원.
const blank = () => { const b = {
  done: new Set(), last: null,
  material: { step: 0, top: 0, order: shuffle(KINDS), heard: new Set(), pick: null, words: { X: [], Y: [], Z: [] }, tried: new Set(), solo: false, tips: 0, quiz: { items: shuffle(KINDS), i: 0, tries: 0, open: false, heard: false, again: false, wrong: null, hits: 0 } },
  cut: { step: 0, top: 0, heard: new Set(), told: null, lit: new Set(), low: false, high: false, fresh: false, pass: false, tips: 0, cmp: new Set(), ox: null, bare: new Set() },
  shape: { step: 0, top: 0, heard: new Set(), told: null, a: false, r: false, fresh: false, pass: false, tips: 0 },
  motion: { step: 0, top: 0, moved: false, told: null, miss: false, fresh: false, pass: false, tips: 0 }
}; for (const a of ACTS) b[a.id].patch = { ...a.c.start }; return b; };
const S = { act: 'cover', rise: null, ...blank() };
// 활동을 제대로 마쳤는가(위 탭의 ✓). 단계 숫자로 건너뛰기만 하면 붙지 않는다.
const WHOLE = { material: () => S.material.quiz.i === 2 && S.material.quiz.open, cut: () => S.cut.pass && S.cut.ox === 'X', shape: () => S.shape.pass, motion: () => S.motion.pass };
let A = null, scene = null, rulers = [], keys = [], spots = [], grips = [], stamp = 0, touch = .5, born = 0;

// ── 소리 나는 단추들
const hear = (label, patch, { hold = PLAY.once, match = true, veil = false } = {}) => sound.play(patch, { label, hold, match, veil });
// 답을 하면 소리가 차례로 울리고, 원은 저마다 제 소리와 함께 걷힌다. 중간에 다른 것을 누르면 거기서 멈춘다.
const inTurn = async list => { const mine = ++stamp; await new Promise(f => setTimeout(f, 350)); for (const play of list) if (mine !== stamp || !await play()) return; };
const both = list => inTurn(list.map(([label, patch]) => () => hear(label, patch)));
const refOn = label => () => sound.ref?.label === label || sound.pending === label;
// 통과 뒤 필터가 열리는 동안 다른 것을 누르면, 학생이 만든 값으로 먼저 돌려놓는다.
const settle = () => { if (S.prize) { sound.set({ filter_frequency: S.prize.home }); S.prize = null; } };
// 확인하는 동안 소리를 바꾸거나 다른 소리를 들으면 그 확인은 없던 일로 한다.
const cancel = () => { if (A?.busy) { stamp++; A.busy = false; note(); } };
const once = () => sound.once(S.act === 'motion' ? 4 : PLAY.once);
const K = {
  once: () => ({ label: '한 번 듣기', icon: 'play', tap: () => { settle(); cancel(); A.fresh = true; once(); }, on: () => sound.held && sound.hands.has('once'), need: () => !A.fresh && !A.same && scene.check && !A.pass }),
  loop: () => ({ label: '계속 울리기', icon: 'loop', tap: () => { if (sound.hands.has('loop')) sound.drop('loop'); else { settle(); cancel(); A.fresh = true; sound.hold('loop'); } }, on: () => sound.hands.has('loop'), press: true }),
  home: () => ({ label: '처음 소리로', icon: 'undo', soft: true, tap: () => { S.prize = null; cancel(); sound.load(C[S.act].start); A.fresh = A.same = false; for (const r of rulers) r.show(sound.patch[r.param]); sync(); } }),
  goal: () => ({ label: 'B 다시 듣기', icon: 'ear', tap: () => { settle(); cancel(); hear('B', C[S.act].ab.b.patch, { ...C[S.act].ab, veil: !A.pass }); }, on: refOn('B') })
};
// ── 눈금(LCD 안의 손잡이)
const hz = v => v >= 1000 ? (v / 1000).toFixed(1) + ' kHz' : Math.round(v) + ' Hz', sec = v => (v / 1000).toFixed(2) + ' 초';
const DIAL = {
  cut: { param: 'filter_frequency', graph: 'filter', min: 20, max: 20000, log: true, ends: ['많이 깎음', '그대로'], text: hz },
  attack: { param: 'amplitude_envelope_attack', graph: 'attack', min: 0, max: 3000, pow: 2, ends: ['바로', '천천히'], text: sec },
  release: { param: 'amplitude_envelope_release', graph: 'release', min: 1, max: 5000, pow: 2, ends: ['짧게', '오래'], text: sec },
  rate: { param: 'lfo_frequency', graph: 'rate', min: .1, max: 20, log: true, ends: ['느리게', '빠르게'], text: v => `1초에 ${v < 10 ? v.toFixed(1) : Math.round(v)}번` },
  depth: { param: 'oscillator_pitch_offset_lfo_amount', graph: 'depth', min: 0, max: 24, pow: 1.4, ends: ['그대로', '넓게'], text: v => v < .05 ? '0반음' : `위아래 ${v < 10 ? v.toFixed(1) : Math.round(v)}반음` },
  ...Object.fromEntries(KINDS.map(k => [k, { param: `oscillator_${k}_amplitude`, graph: 'amount', shape: k, min: 0, max: 1, ends: ['없음', '많이'], text: v => Math.round(v * 100) + '%' }]))
};
const strike = () => S.act === 'shape';   // 모양은 놓는 순간 한 번 들려준다(시작은 다시 눌러야 들린다)
const turn = (param, v) => { if (!Number.isFinite(v)) return; S.prize = null; cancel(); sound.set({ [param]: v }); A.fresh = A.same = false; scene.turned?.(param, v); };
// 손가락마다 다른 이름(key)으로 잡아, 한 손가락을 떼도 남은 손가락의 소리는 이어진다. cut = 화면 돌리기 등으로 끊긴 손가락.
const play = { grab: key => { if (!strike()) sound.hold(key); else sound.stop(); }, move: key => { if (!strike() && (!sound.held || sound.left < 1)) sound.hold(key); }, drop: (key, cut) => { if (!strike()) sound.drop(key); else if (!cut) { A.fresh = true; once(); } sync(); } };
let later = 0;
const dial = name => new Ruler({ ...DIAL[name], label: PARAM_LABELS[DIAL[name].param].replace('(재료 양)', '(재료\u00a0양)') }, {
  grab: r => { r.touched = true; scene.grab?.(r); play.grab('dial-' + r.param); }, move: r => { play.move('dial-' + r.param); turn(r.param, r.v); sync(); }, drop: (r, cut) => play.drop('dial-' + r.param, cut),
  nudge: r => { r.touched = true; scene.grab?.(r); turn(r.param, r.v); clearTimeout(later); if (strike()) later = setTimeout(() => { A.fresh = true; once(); }, 450); else sound.nudge(); sync(); }
});
// ── 빛을 직접 잡는 고리. 글쇠로는 눈금을 쓰므로 화면 읽기에서는 뺀다.
const GRIP = {
  cut: { at: 'blade', axis: 'y', param: 'filter_frequency', words: ['그대로', '많이 깎음'], from: v => ycut(v), to: (y0, dx, dy) => clamp(yhz(clamp(y0 - dy / director.unit, -1.05, 1.08)), 20, 20000) },
  attack: { at: 'peak', axis: 'x', param: 'amplitude_envelope_attack', words: ['어택(시작 시간)'], from: v => v, to: (v, dx) => clamp(v + dx / director.unit * 1000, 0, 3000) },
  release: { at: 'tail', axis: 'x', param: 'amplitude_envelope_release', words: ['릴리스(여운)'], from: v => v, to: (v, dx) => clamp(v + dx / director.unit * 1000, 1, 5000) },
  depth: { at: 'top', axis: 'y', param: 'oscillator_pitch_offset_lfo_amount', words: ['넓게'], from: v => ypitch(v), to: (y0, dx, dy) => { const v = stpitch(Math.max(0, y0 - dy / director.unit)); return v < 1 ? 0 : clamp(v, 0, 24); } }
};
function grip(name) {
  const g = GRIP[name], n = el('div', `grip ${g.axis}`, `<i></i>${g.words.map((w, i) => `<span class="w${i}">${w}</span>`).join('')}`); n.setAttribute('aria-hidden', 'true'); let id = null, x = 0, y = 0, v0 = 0;
  const end = e => { if (e.pointerId !== id) return; id = null; n.classList.remove('held'); play.drop('grip-' + name, e.type === 'pointercancel' || e.type === 'lostpointercapture'); };
  n.addEventListener('pointerdown', e => { if (id !== null || e.button) return; e.preventDefault(); id = e.pointerId; n.setPointerCapture(id); n.classList.add('held'); n.classList.remove('show'); x = e.clientX; y = e.clientY; v0 = g.from(sound.patch[g.param]); touch = clamp((e.clientX - box.x) / box.w); scene.grab?.(); play.grab('grip-' + name); });
  n.addEventListener('pointermove', e => { if (e.pointerId !== id) return; if (!e.buttons) return end(e); play.move('grip-' + name); turn(g.param, g.to(v0, e.clientX - x, e.clientY - y)); for (const r of rulers) if (r.param === g.param) { r.touched = true; r.show(sound.patch[g.param]); } sync(); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) n.addEventListener(t, end);
  $('over').append(n); return { n, at: g.at, param: g.param };
}
// ── 장면
const lcdText = (text, small = '') => { const n = el('div', 'lcd words', `<p>${text}</p>${small ? `<small>${small}</small>` : ''}`); return n; };
const left = (list, seen, name = k => k) => list.filter(k => !seen.has(k)).map(name);
const listen = names => names.length ? `${names.join('·')} 듣기` : '';
const long = (k, ms) => sound.patch['amplitude_envelope_' + k] >= ms;
const goTo = step => () => enter(S.act, step), finish = () => { if (WHOLE[S.act]()) S.done.add(S.act); const i = ACTS.findIndex(a => a.id === S.act); if (i < 3) enter(ACTS[i + 1].id); else enter('cover'); };
const REST = { material: () => 2, cut: () => S.cut.pass ? 3 : 2, shape: () => 3, motion: () => 1 };
const resume = () => { const id = S.done.has(S.last) ? ACTS.find(a => !S.done.has(a.id)).id : S.last; enter(id, S[id].step === SCENES[id].length - 1 && !WHOLE[id]() ? REST[id]() : undefined); };
const checkpoint = id => ({ check: id, todo: () => A.pass ? '' : A.busy ? '내 소리를 듣고 있어요' : A.same ? '손잡이 바꿔 보기' : !A.fresh ? '한 번 듣기' : '', next: () => A.pass ? { label: '다음', run: goTo(A.step + 1) } : { label: '확인하기', run: () => check(id) } });
const ask = (options, answered) => options.map(o => ({ label: o.label, icon: o.icon, choice: true, tap: o.tap, on: () => o.value === answered(), miss: o.miss, off: () => scene.locked?.() || (answered() !== null && !o.again || o.miss?.() ? 'done' : '') }));
const summary = (id, extra) => { const t = sum(C[id]), cut = PHRASE[id]; return { title: cut.join(' ') === t.title ? cut : t.title, small: true, guide: t.guide, intro: () => note('music', t.music), todo: () => '', next: () => ({ label: ACTS.at(-1).id === id ? '처음 화면으로' : '다음 활동', run: finish }), ...extra }; };
// 정리 제목은 뜻이 이어지는 말끼리만 줄을 바꾼다.
const PHRASE = { material: ['재료마다 함께 울리는', '높은 성분(배음)이 달라서', '색깔이 달라요.'], cut: ['필터는 소리의', '높은 성분을 깎는', '칼이에요.'], shape: ['어택(시작 시간) 값이 클수록', '천천히 커지고,', '릴리스(여운) 값이 클수록', '손을 뗀 뒤 오래 남아요.'], motion: ['LFO는 다른 손잡이를', '저절로 되풀이해 움직이는', '자동 손이에요.'] };
const tellMat = k => { const q = A.quiz; if (q.open || q.wrong === k) return; const item = q.items[q.i], t = C.material.abx; if (k === item) { q.open = true; q.hits++; note('ok', t.right[item]); hear('X', MAT[item].patch); } else if (++q.tries >= t.maxTries) { q.open = true; note('no', t.reveal.replace('{answer}예요', MAT[item].label + (item === 'noise' ? '이에요' : '예요')).replace('{clue}', t.clues[item])); hear('X', MAT[item].patch); } else { q.wrong = k; q.again = true; note('no', item === 'noise' ? t.wrong.noise : t.wrong.tonal); } sync(); };
const SCENES = {
  cover: [{
    title: '소리 실험실', guide: '먼저 귀로 듣고, 그다음 빛으로 확인해요.', layout: 'cover', deck: () => { const all = S.done.size === ACTS.length, n = lcdText(all ? '네 활동을 모두 마쳤어요' : S.last ? '하던 활동을 이어서 해요' : '소리를 켜고 시작해요', all || S.last ? '다른 활동은 위에서 골라요' : '이어폰이나 스피커를 먼저 확인해 주세요'), c = el('canvas'); c.setAttribute('aria-hidden', 'true'); n.append(c); dots = new Lcd(c); return [n]; },
    spots: () => ACTS.map((a, i) => ({ at: 's' + i, kind: 'foot', big: a.name, seen: () => S.done.has(a.id), tap: () => enter(a.id) })),
    todo: () => S.rise === null ? '' : '소리를 켜고 있어요', next: () => S.done.size === ACTS.length ? { label: '처음부터 다시 하기', run: again } : S.last ? { label: '이어서 하기', run: resume } : { label: '소리 켜고 시작하기', run: begin }, view: () => ({ lit: S.done.size ? new Set([...S.done].map(d => ACTS.findIndex(a => a.id === d))) : null, rise: S.rise })
  }],
  material: [{
    wide: true, title: '세 소리에 어울리는 낱말을 골라 보세요', guide: '세 소리는 높이도 크기도 같아요. 그런데 색깔이 달라요. 검은 원을 누르면 들려요.', layout: 'words',
    deck: () => [lcdText('')], keys: () => C.material.hidden.words.map(w => ({ label: w, choice: true, press: true, tap: () => { const l = A.words[A.pick], i = l.indexOf(w); if (i >= 0) l.splice(i, 1); else l.push(w); sync(); }, on: () => !!A.pick && A.words[A.pick].includes(w), off: () => !A.pick ? '먼저 소리를 하나 들어 보세요' : A.words[A.pick].length > 2 && !A.words[A.pick].includes(w) ? '낱말은 세 개까지 골라요. 켜진 낱말을 다시 누르면 꺼져요.' : '' })),
    spots: () => 'XYZ'.split('').map((k, i) => ({ at: 'v' + i, kind: 'veil', big: k, letter: k, covered: () => true, say: `가린 소리 ${k} 듣기`, small: () => A.words[k].join(', '), pick: () => A.pick === k, seen: () => A.heard.has(k), on: refOn(k), tap: () => { A.pick = k; hear(k, MAT[A.order[i]].patch, { veil: true }); } })),
    heard: k => A.heard.add(k), lcd: () => A.pick ? `소리 ${A.pick}에 어울리는 낱말은?` : '소리를 하나 눌러 들어 보세요',
    todo: () => listen(left([...'XYZ'], A.heard)) || (want() ? want() + (A.pick === want() ? '의 낱말 고르기' : ' 듣고 낱말 고르기') : ''), job: () => { const k = [...'XYZ'].find(k => !A.heard.has(k)) ?? (A.pick === want() ? null : want()); return k ? spots['XYZ'.indexOf(k)] : null; }, next: () => ({ label: '빛으로 보기', run: goTo(1) })
  }, {
    wide: true, title: '재료를 바꾸며 다시 들어 보세요', guide: C.material.cards[1].text, layout: 'three', dials: () => A.order,
    keys: (list = A.order) => list.map(k => ({ label: MAT[k].label, icon: 'play', on: refOn(k), seen: () => A.tried.has(k), tap: () => SCENES.material[1].hit(k) })),
    hit: k => { A.solo = false; sound.load(MAT[k].patch); for (const r of rulers) r.show(sound.patch[r.param]); return hear(k, MAT[k].patch); }, grab: () => { A.solo = true; sync(); },
    intro: () => { if (!A.tried.size) inTurn(A.order.map(k => () => SCENES.material[1].hit(k))); },
    spots: () => A.order.map((k, i) => { const L = 'XYZ'[i], words = () => A.words[L].length ? '내 말: ' + A.words[L].join(', ') : ''; return { at: () => (A.tried.has(k) ? 's' : 'v') + i, kind: 'sheet', big: MAT[k].label, letter: L, covered: () => !A.tried.has(k), say: () => A.tried.has(k) ? '' : `가린 소리 ${L} 듣기`, small: words, gone: () => A.solo, on: refOn(k), tap: () => SCENES.material[1].hit(k) }; }).concat(MIX()), group: '재료 바꾸기', tags: [['hi', '높은 성분'], ['lo', '낮은 성분']],
    heard: k => A.tried.add(k), view: () => ({ order: A.order, solo: A.solo, tried: A.tried }), todo: () => listen(left(A.order, A.tried, k => MAT[k].label)), next: () => ({ label: '맞히기', run: goTo(2) })
  }, {
    wide: true, title: '가린 소리 X는 어떤 재료일까요?', guide: C.material.abx.prompt, layout: 'ask', deck: () => [lcdText('')], lcd: () => !A.quiz.heard ? `${A.quiz.i + 1}/3 새로 가린 X를 들어 보세요` : A.quiz.open ? `이 소리는 ${MAT[A.quiz.items[A.quiz.i]].label}!` : A.quiz.tries ? '두 번째 기회예요' : '어떤 재료로 들리나요?',
    replay: true, tips: true, hints: [C.material.hints[0]], tipsOff: () => A.quiz.open, way: { icon: 'undo', label: '재료 바꾸기로 비교', on: () => !A.quiz.open && !!A.quiz.wrong, run: goTo(1) },
    keys: () => KINDS.map(k => ({ label: MAT[k].label, choice: true, tap: () => tellMat(k), on: () => A.quiz.open && A.quiz.items[A.quiz.i] === k, miss: () => A.quiz.wrong === k, off: () => A.quiz.open || A.quiz.wrong === k ? 'done' : A.quiz.heard ? '' : '가린 소리 X를 먼저 들어 보세요' })),
    spots: () => [refSpot('pulse', 's0'), { at: () => A.quiz.open && director.at.s2 ? 's2' : 'v0', over: 'v0', kind: 'veil plain', letter: 'X', covered: () => !A.quiz.open, big: () => A.quiz.open ? MAT[A.quiz.items[A.quiz.i]].label : 'X', say: '가린 소리 X 듣기', seen: () => A.quiz.heard, on: refOn('X'), tap: () => hear('X', MAT[A.quiz.items[A.quiz.i]].patch, { veil: true }) }, refSpot('saw', 's1')],
    heard: k => { if (k === 'X') { A.quiz.heard = true; A.quiz.again = false; } }, job: () => A.quiz.heard && !A.quiz.again ? null : spots.find(s => s.letter === 'X'), view: () => ({ quiz: { item: A.quiz.items[A.quiz.i], open: A.quiz.open } }),
    todo: () => A.quiz.open ? '' : !A.quiz.heard ? 'X 듣기' : A.quiz.again ? 'X 다시 듣기' : '재료 고르기', next: () => A.quiz.i < 2 ? { label: '다음 문항', run: () => { const q = A.quiz; sound.stop(); Object.assign(q, { i: q.i + 1, tries: 0, open: false, heard: false, again: false, wrong: null }); note(); born = performance.now(); sync(); } } : { label: '정리하기', run: goTo(3) }
  }, summary('material', { layout: 'three', dials: KINDS, keys: () => SCENES.material[1].keys(KINDS), group: '재료 바꾸기', view: () => ({ order: KINDS, solo: A.solo }), grab: () => { A.solo = true; sync(); }, tags: [['hi', '높은 성분'], ['lo', '낮은 성분']], lead: () => A.quiz.open && A.quiz.i === 2 ? `세 문항을 모두 마쳤어요. 맞힌 문항 ${A.quiz.hits} / 3` : '', spots: () => KINDS.map((k, i) => ({ at: 's' + i, kind: 'sheet', big: MAT[k].label, gone: () => A.solo, on: refOn(k), tap: () => SCENES.material[1].hit(k) })).concat(MIX()) })],
  cut: [{
    wide: true, title: 'A·B를 번갈아 들어 보세요', guide: '같은 소리를 문 앞과 닫힌 문 너머에서 들으면 어떻게 다를까요?', layout: 'ask', deck: () => [lcdText('', '지도는 맨 위 네 칸, 답은 단추로 골라요')], sub: () => A.heard.size > 1, lcd: () => A.heard.size < 2 ? '먼저 A와 B를 들어 보세요' : C.cut.predict.question,
    spots: () => ['a', 'b'].map((k, i) => { const [big, small] = split(C.cut.ab[k].label), K = big; return { at: 's' + i, over: 'v' + i, kind: 'veil', big, letter: big, covered: () => !A.lit.has(K), small: () => small, seen: () => A.heard.has(K), on: refOn(K), tap: () => hear(K, C.cut.ab[k].patch, { veil: !A.told }) }; }),
    heard: k => { A.heard.add(k); if (A.told) A.lit.add(k); }, locked: () => A.heard.size < 2 ? 'A와 B를 먼저 들어 보세요' : '',
    keys: () => ask(C.cut.predict.options.map(o => ({ ...o, miss: () => A.told === o.value && o.value !== 2, tap: () => { A.told = o.value; note(o.value === 2 ? 'ok' : 'no', o.value === 2 ? '맞아요. 깎기 칸이에요. 이제 직접 깎아 보세요.' : '정답은 깎기 칸이에요. 이제 직접 깎아 보며 확인해 보세요.'); paint(); sync(); both(['a', 'b'].map(k => ['AB'['ab'.indexOf(k)], C.cut.ab[k].patch])); } })), () => A.told === null ? null : 2),
    view: () => ({ told: !!A.told, lit: A.lit }), todo: () => A.told ? '' : listen(left(['A', 'B'], A.heard)) || '답 고르기', next: () => ({ label: '직접 깎아 보기', run: goTo(1) })
  }, {
    title: '소리를 울리며 천천히 깎아 보세요', guide: C.cut.cards[1].text, dials: ['cut'], grips: ['cut'], keys: () => [K.loop(), K.home()], tags: [['hi', '높은 성분'], ['lo', '낮은 성분']],
    turned: (p, v) => { if (!sound.held) return; if (v < 900) A.low = true; else if (A.low && v > 3000) A.high = true; }, todo: () => !A.low ? '먹먹해질 때까지 내리기' : !A.high ? '다시 밝게 올리기' : '', next: () => ({ label: '다음', run: goTo(2) })
  }, {
    title: '벽 너머 소리를 만들어 보세요', guide: '목표는 B, 벽 너머 소리예요. 한 번 듣기로 들은 뒤 확인하기를 누르세요. 너무 내리면 거의 안 들려요.', hints: ['목표 B는 높은 성분이 적어요. B 다시 듣기와 한 번 듣기를 번갈아 들어 보세요.', C.cut.hints[2]], dials: ['cut'], grips: ['cut'], keys: () => [K.goal(), K.once(), K.home()], tips: true, spots: () => [GOAL()], tags: [['hi', '높은 성분'], ['lo', '낮은 성분'], ['goal', 'B가 깎인 자리']], view: () => ({ goal: A.pass }), ...checkpoint('C02')
  }, {
    wide: true, title: '작아진 걸까요, 어두워진 걸까요?', guide: C.cut.compare.prompt.split('? ')[1], layout: 'ask', deck: () => [lcdText('')], lcd: () => A.cmp.size < 2 ? A.ox === 'O' ? '소리 1·2를 다시 들어 보세요' : '먼저 소리 1·2를 들어 보세요' : C.cut.ox.statement,
    spots: () => C.cut.compare.items.map((it, i) => { const [big, small] = it.label.split(' · '), k = String(i + 1); return { at: 's' + i, over: 'v' + i, kind: 'veil', big, letter: k, covered: () => !A.bare.has(k), small: () => small, seen: () => A.cmp.has(k), on: refOn(k), tap: () => hear(k, it.patch, { veil: A.ox !== 'X' }) }; }),
    heard: k => { A.cmp.add(k); if (A.ox === 'X') A.bare.add(k); }, locked: () => A.cmp.size < 2 ? '소리 1과 소리 2를 먼저 들어 보세요' : A.ox === 'X' ? 'done' : '',
    keys: () => ask([['O', '같다', 'ring'], ['X', '다르다', 'cross']].map(([value, label, icon]) => ({ value, label, icon, miss: () => value === 'O' && A.ox === 'O', tap: () => { A.ox = value; const t = C.cut.ox; if (value === t.answer) { note('ok', t.right); both(C.cut.compare.items.map((it, i) => [String(i + 1), it.patch])); } else { A.cmp.clear(); note('no', t.wrong); } sync(); } })), () => A.ox === 'X' ? 'X' : null),
    view: () => ({ oxDone: A.ox === 'X', lit: A.bare }), todo: () => A.ox === 'X' ? '' : listen(left(['1', '2'], A.cmp, k => '소리 ' + k)) || '같다·다르다 고르기', next: () => ({ label: '정리하기', run: goTo(4) })
  }, summary('cut', { dials: ['cut'], grips: ['cut'], keys: () => [K.loop(), K.home()], tags: [['hi', '높은 성분'], ['lo', '낮은 성분']] })],
  shape: [{
    wide: true, title: '언제 커지고 언제 사라지나요?', guide: '두 소리는 재료도 높이도 같아요. A·B를 들으며 아래 시간 막대도 보세요.', layout: 'ask', deck: () => [lcdText('')], lcd: () => A.heard.size < 2 ? '먼저 A와 B를 들어 보세요' : C.shape.predict.question,
    spots: () => ['a', 'b'].map((k, i) => { const [big, small] = split(C.shape.ab[k].label); return { at: 's' + i, end: 'e' + i, kind: 'row', big, small: () => small, seen: () => A.heard.has(big), on: refOn(big), tap: () => hear(big, C.shape.ab[k].patch, { match: false }) }; }), tags: SEC(['0', '2', '4'], 'sec near'),
    heard: k => A.heard.add(k), locked: () => A.heard.size < 2 ? 'A와 B를 먼저 들어 보세요' : '',
    keys: () => ask(C.shape.predict.options.map(o => ({ ...o, tap: () => { A.told = o.value; note('info', C.shape.predict.after); sync(); } })), () => A.told), todo: () => A.told ? '' : listen(left(['A', 'B'], A.heard)) || '예측 고르기', next: () => ({ label: '직접 바꿔 보기', run: goTo(1) })
  }, {
    wide: true, title: '천천히 시작하게 해 보세요', guide: bare(C.shape.cards[1].text).replace('한 번 떼고 다시 눌러야 시작이 들려요.', '한\u00a0번\u00a0듣기는 2초\u00a0누르고\u00a0떼는\u00a0소리예요.'), dials: ['attack'], grips: ['attack'], keys: () => [K.once(), K.home()], tags: SEC(['0', '1', '2', '3']), played: () => { if (sound.patch.amplitude_envelope_attack >= 300) A.a = true; }, todo: () => A.a ? '' : long('attack', 300) ? '한 번 듣기' : rulers[0]?.touched ? '더 오른쪽으로 늘려 듣기' : '시작 시간 늘려 듣기', job: () => long('attack', 300) ? keys[0] : null, next: () => ({ label: '다음', run: goTo(2) })
  }, {
    wide: true, title: '손을 뗀 뒤 오래 남게 해 보세요', guide: C.shape.cards[2].text.replace('값을 키우고 손을 뗀 뒤를', '값을 키우고, 2초에 손을 뗀 뒤를'), dials: ['release'], grips: ['release'], keys: () => [K.once(), K.home()], tags: SEC(), faded: () => { if (sound.patch.amplitude_envelope_release >= 600) A.r = true; }, todo: () => A.r ? '' : long('release', 600) ? sound.held ? '끝까지 듣기' : '한 번 듣기' : rulers[0]?.touched ? '더 오른쪽으로 늘려 듣기' : '여운 늘려 듣기', job: () => long('release', 600) && !sound.held ? keys[0] : null, next: () => ({ label: '다음', run: goTo(3) })
  }, {
    wide: true, title: '서서히 피어나 오래 남는 소리를 만들어 보세요', guide: '목표는 B예요. 어택(시작 시간)과 릴리스(여운)를 바꾸고, 한 번 듣기로 들은 뒤 확인하기를 누르세요.', layout: 'two', dials: ['attack', 'release'], grips: ['attack', 'release'], keys: () => [K.goal(), K.once(), K.home()], tips: true, hints: [C.shape.hints[0], C.shape.hints[2]], clean: true, spots: () => [GOAL()], tags: [...SEC(), ['goal', 'B의 모양']], view: () => ({ goal: A.pass ? C.shape.ab.b.patch : null }), ...checkpoint('C03')
  }, summary('shape', { layout: 'two', dials: ['attack', 'release'], grips: ['attack', 'release'], keys: () => [K.once(), K.home()], tags: SEC() })],
  motion: [{
    wide: true, title: '빠르기만 먼저 돌려 보세요', guide: [C.motion.cards[0].text, C.motion.cards[1].text], dials: ['rate'], layout: 'dialask', tags: [['base', '원래 음높이'], ['hand', '자동 손', 'auto']],
    turned: () => { if (sound.held) { A.moved = true; A.miss = false; } }, locked: () => A.moved ? '' : A.miss ? '빠르기를 다시 돌려 들어 보세요' : '먼저 빠르기를 돌려 보세요', keys: () => [K.loop(), ...ask([['yes', '소리가 달라졌어요'], ['no', '소리는 그대로예요']].map(([value, label]) => ({ value, label, miss: () => value === 'yes' && A.miss, tap: () => { if (value === 'yes') { A.miss = true; A.moved = false; note('no', '다시 들어 보세요. 빠르기를 양 끝으로 옮겨도 소리가 달라지나요?'); } else { A.told = value; note('info', C.motion.feedback.siren_none); } sync(); } })), () => A.told)],
    todo: () => A.told ? '' : A.moved ? '소리가 달라졌나요?' : A.miss ? '빠르기 다시 돌려 듣기' : '빠르기 돌려 듣기', next: () => ({ label: '폭 올려 보기', run: goTo(1) })
  }, {
    wide: true, title: '사이렌을 만들어 보세요', guide: C.motion.cards[2].text, layout: 'two', dials: ['rate', 'depth'], grips: ['depth'], keys: () => [K.once(), K.loop(), K.home()], tips: true, tags: [['base', '원래 음높이'], ['hand', '자동 손', 'auto']], ...checkpoint('C04')
  }, summary('motion', { layout: 'two', dials: ['rate', 'depth'], grips: ['depth'], keys: () => [K.once(), K.loop(), K.home()], tags: [['base', '원래 음높이'], ['hand', '자동 손', 'auto']], tail: () => bare(C.motion.feedback.explore) })]
};
function refSpot(k, at) { return { at, kind: 'side', big: `기준 ${MAT[k].label}`, say: `기준 소리 ${MAT[k].label} 듣기`, on: refOn('ref-' + k), tap: () => hear('ref-' + k, MAT[k].patch) }; }
function MIX() { return [{ at: 'mix', kind: 'side', big: '섞은 소리', gone: () => !A.solo, on: () => sound.held && sound.hands.has('once'), tap: once }]; }
// 목표 B는 통과하기 전까지 귀로만 듣는다. 울리는 동안에는 내 빛 대신 검은 원이 뜬다.
function GOAL() { return { at: 'v0', kind: 'veil solo', big: 'B', letter: 'B', small: () => '목표 소리', covered: () => true, gone: () => A.pass || !refOn('B')(), say: '목표 소리 B 다시 듣기', on: refOn('B'), tap: () => keys[0].tap() }; }
// '한 번 듣기'는 건반을 0초에 누르고 2초에 떼는 것과 같다.
function SEC(list = ['0', '2', '4', '6'], cls = 'sec') { return list.map(s => ['sec' + s, { 0: '0초, 건반 누름', 2: '2초, 손 뗌' }[s] ?? s + '초', cls]); }
// 지금 낱말을 고를 소리: 방금 들은 소리가 비어 있으면 그것부터.
function want() { const { words, pick } = S.material; return pick && !words[pick].length ? pick : [...'XYZ'].find(k => !words[k].length); }

// ── 확인하기: 맞든 틀리든 내 소리를 먼저 듣고, 그다음 판정을 듣는다.
async function check(id) {
  const mine = ++stamp; A.busy = true; note(); const job = sound.judge(id, C[S.act].start); once(); sync();
  const [r] = await Promise.all([job, new Promise(f => setTimeout(f, id === 'C04' ? 2600 : id === 'C03' ? 2900 : 1500))]); if (mine !== stamp) return; A.busy = false;
  if (r.result.pass) { A.pass = true; note('ok', [r.feedback.text, ...r.feedback.notes].join(' ')); prize(id); } else { A.fresh = false; A.same = true; note('no', [r.feedback.text, ...r.feedback.notes].join(' ')); } sync();
}
// 통과: 내가 만든 소리가 음악이 되는 순간. 깎기는 문이 열리듯 필터가 열렸다 닫히고, 모양은 내 소리로 세 음을 천천히 울린다.
function prize(id) { S.prize = null; if (id === 'C02') { const home = sound.patch.filter_frequency; S.prize = { home, at: performance.now() }; sound.once(2.6); } else if (id === 'C03') sound.riff([[55, 1.1, .35], [59, 1.1, .35], [62, 1.5, .1]]); else director.burst(); }
function open() { const p = S.prize; if (!p) return; const t = (performance.now() - p.at) / 1000, up = clamp((t - .25) / 1.0), down = clamp((t - 1.5) / .9), e = up * up * (3 - 2 * up) * (1 - down * down * (3 - 2 * down)); if (t > 2.45 || !sound.held && t > .5) { S.prize = null; sound.set({ filter_frequency: p.home }); } else sound.set({ filter_frequency: p.home * (9000 / p.home) ** e }); for (const r of rulers) r.show(sound.patch[r.param]); }
const DEAF = getStep('a01').hints; let asked = 0;
function deaf() { note('hint', bare(DEAF[asked++ % 2 * 2])); nag = () => true; }   // 소리가 안 날 때: 음량·이어폰 → 그래도 안 나면 선생님
function tip() { const list = scene.hints ?? C[S.act].hints; A.tips = Math.min(list.length, A.tips + 1); note('hint', bare(list[A.tips - 1])); sync(); }
const NOTE = { ok: 'check', no: 'cross', info: 'hint', hint: 'hint', music: 'ear' };
let nag = null;   // '먼저 들어 보세요' 같은 안내는 그 까닭이 풀리면 저절로 사라진다
function note(kind, text) { nag = null; const n = $('note'); n.className = 'note' + (kind ? ' in ' + kind : ''); n.innerHTML = kind ? `${ICON[NOTE[kind]]}<p>${bare(text)}</p>` : ''; share(); }
// 넓은 화면: 안내와 알림이 정해 둔 두 줄 자리에 함께 들어가면 같이 보이고, 넘치면 알림이 안내 자리를 잠시 쓴다(빛이 밀리지 않게).
function share() { const g = $('guide'), n = $('note'), room = parseFloat(getComputedStyle(g.parentNode).minHeight) || 0; g.classList.remove('away'); if (room && n.classList.contains('in') && g.offsetHeight + n.offsetHeight + .2 * rem > room + 2) g.classList.add('away'); }

// ── 장면 바꾸기
function enter(act, step) {
  settle(); const from = S.act; if (A && from !== 'cover') S[from].patch = { ...sound.patch }; sound.stop(); stamp++; S.rise = null; clearTimeout(later);
  if (act !== S.act && act !== 'cover') sound.load(S[act].patch); if (act !== 'cover') S.last = act; S.act = act; A = act === 'cover' ? { step: 0, top: 0 } : S[act]; A.busy = false; A.step = step ?? A.step; const first = A.step > A.top; A.top = Math.max(A.top, A.step); A.fresh = A.same = A.solo = false;
  scene = SCENES[act][A.step]; if (first && scene.clean) sound.load(C[act].start); $('app').dataset.act = act; $('app').dataset.step = A.step; $('title').replaceChildren(...[scene.title].flat().flatMap((t, i) => [i ? ' ' : '', el('span', '', t)])); $('title').classList.toggle('small', !!scene.small); $('guide').replaceChildren(...[scene.guide].flat().map(t => el('span', '', t.replace(/ → /g, '\u00a0→\u00a0')))); note();
  const lead = scene.lead?.(); if (lead) $('guide').prepend(el('strong', '', lead)); const tail = scene.tail?.(); if (tail) $('guide').append(el('strong', '', tail)); const say = document.querySelector('.say'); say.classList.remove('in'); void say.offsetWidth; say.classList.add('in');
  $('help').replaceChildren(); const link = (icon, text, run) => { const b = el('button', 'text', `${ICON[icon]}<span>${text}</span>`); b.type = 'button'; b.onclick = run; $('help').append(b); return b; };
  way = scene.way ? link(scene.way.icon, scene.way.label, scene.way.run) : null; aid = scene.tips ? link('hint', '힌트 보기', tip) : scene.wide && !A.step ? link('ear', '소리가 안 나요?', deaf) : null; if (aid && !scene.tips) aid.classList.add('deaf');
  $('stage').classList.toggle('wide', !!scene.wide); const panel = $('panel'); panel.className = 'panel ' + (scene.layout || 'one'); rulers = [typeof scene.dials === 'function' ? scene.dials() : scene.dials ?? []].flat().map(dial);  const parts = scene.deck?.() ?? [];
  if (rulers.length) { const n = el('div', 'lcd dials'); n.append(...rulers.map(r => r.el)); parts.unshift(n); }
  keys = (scene.keys?.() ?? []).map(k => { const n = el('button', `key${k.soft ? ' soft' : ''}${k.choice ? ' choice' : ''}`, `<i class="led"><b></b></i>${k.icon ? ICON[k.icon] : ''}<span>${k.label}</span>${ICON.check.replace('"ic"', '"ic ok"')}${k.miss ? ICON.cross.replace('"ic"', '"ic bad"') : ''}`); n.type = 'button'; n.onclick = () => { const why = k.off?.(); if (why) { if (why !== 'done') { note('info', why); nag = () => { const w = k.off(); return !!w && w !== 'done'; }; beckon(); } return; } tapped(); k.tap(); }; return { ...k, n }; });
  if (keys.length) { const n = el('div', 'keys'); n.style.setProperty('--n', keys.length); if (scene.group) { n.dataset.group = scene.group; n.setAttribute('role', 'group'); n.setAttribute('aria-label', scene.group); } n.append(...keys.map(k => k.n)); parts.push(n); } panel.replaceChildren(...parts);
  $('over').replaceChildren(); spots = (scene.spots?.() ?? []).map(s => { const n = el('button', 'spot ' + s.kind, `<i class="hit">${s.letter ? `<em>${s.letter}</em>` : ''}${ICON.play}</i><span class="name"><b></b>${ICON.check.replace('"ic"', '"ic ok"')}<small></small>${s.kind === 'row' ? ICON.play.replace('"ic"', '"ic again"') : ''}</span>`); n.type = 'button'; n.onclick = e => { touch = e.clientX ? clamp((e.clientX - box.x) / box.w) : .5; tapped(); s.tap(); }; $('over').append(n); return { ...s, n, b: n.querySelector('b'), sm: n.querySelector('small') }; });
  for (const [at, text, cls = ''] of scene.tags ?? []) { const n = el('span', `tag t-${at.replace(/\d/, '')} ${cls}`, text); $('over').append(n); spots.push({ at, n, kind: 'tag' }); } grips = (scene.grips ?? []).map(grip);
  for (const r of rulers) r.show(sound.patch[r.param]); paint(); measure(); scene.intro?.(); idle = 0; sync(); measure(); if (document.activeElement !== document.body || act !== 'cover') $('title').focus({ preventScroll: true }); born = performance.now(); if (from !== act || !stocked) { stocked = true; stock(act); }
}
let stocked = false;
// 정해진 소리는 누르기 전에 미리 만들어 둔다. 느린 기기에서 빛이 끊기지 않게, 이 활동 것과 다음 활동 것만 조용할 때 하나씩 만든다.
const AB = id => [C[id].ab.a.patch, C[id].ab.b.patch], BASE = () => S.material.order.map(k => MAT[k].patch), STOCK = { cover: BASE, material: () => [...BASE(), ...AB('cut')], cut: () => [...AB('cut'), ...C.cut.compare.items.map(i => i.patch), ...AB('shape')], shape: () => AB('shape'), motion: () => [] };
async function stock(act) { for (const p of STOCK[act]()) { if (sound.has(p)) continue; do await rest(act === 'cover' ? 250 : 600); while (act !== 'cover' && sound.playing && S.act === act); if (S.act !== act) return; await sound.entry(p); } }
// 무엇이든 새로 누르면 차례로 들려주던 것과 확인은 그 자리에서 끝난다.
function tapped() { if (A?.busy) cancel(); else stamp++; if (nag) note(); }
let aid = null, way = null;
const steps = [];
function paint() {   // 칸의 색. 예측에 답하기 전에는 색으로 답이 새지 않게 은백색으로 둔다.
  const hide = S.act === 'cut' && A.step === 0 && !A.told, c = hide ? 'moon' : ACTS.find(a => a.id === S.act)?.color ?? 'moon'; const st = $('app').style; tint = c; st.setProperty('--c', css(PAL[c][1])); st.setProperty('--c2', css(PAL[c][2])); $('app').classList.toggle('hush', hide);
}
let tint = 'moon', idle = 0;
const flag = (n, k, v) => { if (n.classList.contains(k) !== !!v) n.classList.toggle(k, !!v); }, attr = (n, k, v) => { v = String(v); if (n.getAttribute(k) !== v) n.setAttribute(k, v); }, put = (n, t) => { if (n.textContent !== t) n.textContent = t; };
function sync() {
  if (!scene) return; const now = scene; if (nag && !nag()) note();
  for (const k of keys) { const on = k.on?.() ?? false; flag(k.n, 'on', on); flag(k.n, 'seen', k.seen?.()); flag(k.n, 'need', k.need?.()); if (k.miss) flag(k.n, 'miss', k.miss()); if (k.press || k.choice) attr(k.n, 'aria-pressed', on); if (k.off) attr(k.n, 'aria-disabled', !!k.off()); }
  for (const s of spots) if (s.kind !== 'tag') { const big = typeof s.big === 'function' ? s.big() : s.big; const was = s.n.textContent; put(s.b, big); put(s.sm, s.small?.() ?? ''); if (s.n.textContent !== was) s.tall = 0; flag(s.n, 'on', s.on?.()); flag(s.n, 'seen', s.seen?.()); flag(s.n, 'pick', s.pick?.()); const dark = !!s.letter && s.covered(); if (s.n.classList.contains('covered') !== dark) { flag(s.n, 'covered', dark); s.tall = 0; s.r = s.foot = null; } s.n.hidden = !!s.gone?.(); attr(s.n, 'aria-label', ((typeof s.say === 'function' ? s.say() : s.say) || `${big} ${s.small?.() ?? ''} ${S.act === 'cover' ? '활동 열기' : '듣기'}`).replace(/\s+/g, ' ') + (s.seen?.() ? ', 들었어요' : '')); }
  const lcd = $('panel').querySelector('.lcd.words p'); if (lcd && scene.lcd) { const t = scene.lcd().replace(/\(/g, '\u2060('); if (lcd.textContent !== t) { lcd.textContent = t; lcd.classList.remove('type'); void lcd.offsetWidth; lcd.classList.add('type'); } if (scene.sub) lcd.nextElementSibling.hidden = !scene.sub(); }
  // 오른쪽 큰 칸 = 지금 할 일. 다 했으면 흰 단추(ready), 눌러서 할 수 있는 일이면 재생 단추(do), 손으로 고르거나 돌려야 하는 일이면 글만(wait).
  const todo = now.todo(), next = now.next(), go = $('go'), label = todo || next.label, mode = !todo ? 'ready' : !A.busy && job() ? 'do' : 'wait'; if (go.dataset.label !== label || go.dataset.mode !== mode) { go.dataset.label = label; go.dataset.mode = mode; go.innerHTML = `<i class="led"><b></b></i>${mode === 'do' ? ICON.play : ''}<span>${label}</span>${mode === 'ready' ? ICON.next : ''}`; } for (const m of ['ready', 'do', 'wait']) flag(go, m, mode === m); attr(go, 'aria-disabled', mode === 'wait');
  if (aid) { const all = (now.hints ?? C[S.act].hints).length; if (now.tips) put(aid.lastChild, A.tips && all > 1 ? `힌트 더 보기 ${A.tips}/${all}` : '힌트 보기'); aid.hidden = !!(A.pass || now.tipsOff?.()); } if (way) way.hidden = !now.way.on();
  const hush = $('app').classList.contains('hush'); tabs.forEach((t, i) => { const a = ACTS[i]; attr(t, 'aria-current', a.id === S.act && !hush ? 'page' : 'false'); flag(t, 'seen', S.done.has(a.id)); });
  const n = S.act === 'cover' ? 0 : SCENES[S.act].length; while (steps.length < n) { const i = steps.length, b = el('button', '', `<span>${i + 1}</span>`); b.type = 'button'; b.setAttribute('aria-label', `${i + 1}단계`); b.onclick = () => enter(S.act, i); $('steps').append(b); steps.push(b); }
  steps.forEach((b, i) => { b.hidden = i >= n; attr(b, 'aria-current', i === A.step ? 'step' : 'false'); flag(b, 'past', i <= A.top); });
}
// 큰 칸에 적힌 일을 대신 눌러 줄 단추. 없으면 null.
function job() { if (S.act === 'cover') return null; if (scene.job) return scene.job() ?? null; return spots.find(s => s.kind !== 'tag' && s.seen && !s.seen() && !s.gone?.()) ?? keys.find(k => k.need?.() || k.seen && !k.seen()) ?? null; }
function beckon() { let t = [...spots.filter(s => s.kind !== 'tag' && s.seen && !s.seen() && !s.gone?.()).map(s => s.n), ...keys.filter(k => k.need?.() || k.seen && !k.seen()).map(k => k.n), ...rulers.filter(r => !r.touched).map(r => r.el)]; if (!t.length) t = keys.filter(k => k.choice && !k.off?.()).map(k => k.n); if (!t.length) t = rulers.map(r => r.el); if (rulers.some(r => t.includes(r.el))) for (const g of grips) g.wink = performance.now() + 1500; for (const n of t) { n.classList.remove('beckon'); void n.offsetWidth; n.classList.add('beckon'); } }
const tabs = ACTS.map((a, i) => { const b = el('button', '', `<i>${i + 1}</i><span>${a.name}</span>${ICON.check.replace('"ic"', '"ic ok"')}`); b.type = 'button'; b.style.setProperty('--tab', css(PAL[a.color][1])); b.onclick = () => enter(a.id); $('tabs').append(b); return b; });
$('home').onclick = () => enter('cover');
// 큰 칸은 글자가 바뀌어도 늘 같은 자리라, 두 번 톡톡 누르면 바뀐 일까지 눌리지 않게 0.6초 쉰다. 정해진 소리가 울리는 동안에는 다음 것을 비추기만 한다.
const press = () => { if (!scene.todo()) return scene.next().run(); if (A.busy || S.act === 'cover' || scene.faded && sound.held) return; const o = job(), on = sound.pending || sound.ref && performance.now() < sound.offAt; if (o && (!on || o.need || scene.replay)) o.n.click(); else beckon(); };
$('go').onclick = () => { if (performance.now() - born < 600) return; press(); born = performance.now(); };
$('app').addEventListener('contextmenu', e => { if (e.target.closest('.grip, .glass')) e.preventDefault(); });
// 시작: 실제 소리가 어두운 데서 밝게 열리며 네 장막이 솟는다.
async function begin() { const mine = ++stamp; sound.load({ ...C.cut.start, amplitude_envelope_attack: 250, amplitude_envelope_release: 900, filter_frequency: 180, global_slew_time: 20 }); S.rise = 180; sync(); try { await sound.once(2.1); } catch { S.rise = null; note('no', '소리를 켜지 못했어요. 한 번 더 눌러 보세요.'); return sync(); } setTimeout(() => { if (mine === stamp) { S.rise = null; enter('material', 0); } }, 2700); }
// 한 일을 모두 지우는 단추라 두 번 눌러야 한다.
let sure = -1e9;
function again() { if (performance.now() - sure > 5000) { sure = performance.now(); return note('info', '한 번 더 누르면 지금까지 한 일이 모두 지워지고 처음부터 시작해요.'); } sure = -1e9; note(); Object.assign(S, blank()); director.forget(); begin(); }

// ── 자리 재기와 한 장면 그리기
let box = { x: 0, y: 0, w: 1, h: 1 }, say = { right: 0, bottom: 0 }, W = 1, H = 1, glow = -1;
function measure() { const f = $('field').getBoundingClientRect(), d = $('deck').getBoundingClientRect(), a = $('app').getBoundingClientRect(); W = Math.round(a.width); H = Math.round(d.top - a.top); $('sky').style.height = $('over').style.height = H + 'px'; box = S.act === 'cover' ? { x: 0, y: 0, w: W, h: H } : { x: f.left - a.left, y: f.top - a.top, w: Math.max(40, f.width), h: Math.max(40, f.height) }; $('wake').style.bottom = Math.round(a.height - H + 20) + 'px'; for (const r of rulers) r.dirty = true; for (const s of spots) s.tall = s.wide = 0; rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16; share(); const q = $('stage').querySelector('.say').getBoundingClientRect(); say = { right: S.act === 'cover' ? 0 : q.right - a.left, bottom: q.bottom - a.top }; }
new ResizeObserver(measure).observe($('app')); new ResizeObserver(measure).observe($('field')); new ResizeObserver(measure).observe($('stage').querySelector('.say'));
function place(n, x, y, w, h) { const t = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; if (n.dataset.t !== t) { n.dataset.t = t; n.style.transform = t; } if (w !== undefined) { const s = `${Math.round(w)}x${Math.round(h)}`; if (n.dataset.s !== s) { n.dataset.s = s; n.style.width = Math.round(w) + 'px'; n.style.height = Math.round(h) + 'px'; } } }
let rem = 16;
function frame(dt) {
  const snd = sound.state(); if (S.rise !== null && snd.t > 0) { S.rise = 180 * (9000 / 180) ** clamp(snd.t / 1.7); sound.set({ filter_frequency: S.rise }); }
  open(); const view = { act: S.act, step: A.step, patch: sound.patch, touch, mix: snd, wait: sound.pending, ...scene.view?.() }, d = (director.rem = rem, director.frame(dt, view, snd, box, W, H)), at = director.at; shown = d; sky.draw(dt, d);
  for (const s of spots) {
    const p = at[typeof s.at === 'function' ? s.at() : s.at], o = at[s.over ?? s.at] ?? p; if (!p && !o) { s.n.style.visibility = 'hidden'; continue; } s.n.style.visibility = '';
    if (s.kind === 'tag') { s.wide ||= s.n.offsetWidth + 12; place(s.n, s.at === 'hand' && p[0] + s.wide + 1.3 * rem > W ? p[0] - s.wide - 2.4 * rem : s.at === 'hi' || s.at === 'lo' ? Math.max(p[0], 5.5 * rem) : p[0], p[1]); continue; }
    if (s.kind === 'row') { const e = at[s.end], v = at['v' + s.at[1]]; place(s.n, p[0], p[1], e[0] - p[0], e[1] - p[1]); if (v) { const hx = `${Math.round(v[0] - p[0])}px`; if (s.hx !== hx) { s.hx = hx; s.n.style.setProperty('--hx', hx); } } continue; }
    if (o.length > 2) { const r = o[2] * 1.04, k = Math.round(r); place(s.n, o[0] - r, o[1] - r, r * 2, r * 2); if (s.r !== k) { s.r = k; s.n.style.setProperty('--r', k + 'px'); if (o[3]) s.n.style.setProperty('--max', o[3] - 12 + 'px'); s.tall = 0; } s.tall ||= s.n.querySelector('.name').offsetHeight; const foot = Math.round(Math.min(Math.max(p?.length > 2 ? 0 : (p?.[1] ?? 0) - o[1] - r, 0), box.y + box.h - 14 - .25 * rem - s.tall - o[1] - r) + 6); if (s.foot !== foot) { s.foot = foot; s.n.style.setProperty('--foot', foot + 'px'); } }
    else { const w = s.kind === 'side' ? Math.min(9 * rem, box.w * .3) : s.kind === 'foot' ? W / 4.4 : at.wide?.[(typeof s.at === 'function' ? s.at() : s.at)[1]] ?? box.w / 3.1, h = s.kind === 'side' ? box.h * .36 : box.h * .55; place(s.n, p[0] - w / 2, p[1] - h, w, h); if (s.foot !== 6) { s.foot = 6; s.n.style.setProperty('--foot', '6px'); } }
  }
  for (const g of grips) { const p = at[g.at]; g.n.style.visibility = p ? '' : 'hidden'; if (p) { place(g.n, clamp(p[0], 34, W - 34), clamp(p[1], 40, H - 34)); flag(g.n, 'high', p[1] - 6.2 * rem < (p[0] < say.right ? say.bottom : 3.75 * rem)); flag(g.n, 'edge', p[0] < box.x + 3.8 * rem); flag(g.n, 'far', p[0] > W - 3.8 * rem); } }
  idle += dt; if (snd.src !== 'idle' || sound.pending) idle = 0; for (const g of grips) { flag(g.n, 'known', rulers.find(r => r.param === g.param)?.touched); flag(g.n, 'show', !director.calm && (performance.now() < (g.wink ?? 0) || idle > 3 && !rulers.find(r => r.param === g.param)?.touched)); }
  const color = css(PAL[tint][1]), lit = snd.src === 'live' ? Math.ceil(clamp(snd.level) * 6) : 0, pitch = W < 600 ? 3 : rem / 16 * (rem > 20 ? 3.4 : 4); for (const r of rulers) { const k = r.v + color + lit; if (r.dirty || r.last !== k) { r.last = k; r.dirty = false; r.lit = lit; r.draw(color, pitch); } }
  if (S.act === 'cover' && dots) { sound.analyser?.getFloatTimeDomainData?.(wave); scope(dots, ACTS.map(a => css(PAL[a.color][1])), pitch, sound.analyser ? wave : null, snd.src === 'idle' ? 0 : snd.level); }
  const live = snd.src === 'live', part = snd.src === 'ref' ? clamp(snd.t / snd.hold) : live && sound.held ? clamp(1 - sound.left * 1000 / (sound.until - sound.onAt)) : 0; for (const k of [...keys, ...spots]) if (k.on && k.n.classList.contains('on')) k.n.style.setProperty('--p', part.toFixed(3));
  const g = Math.round(clamp(director.slow) * 40) / 40; if (g !== glow) { glow = g; $('deck').style.setProperty('--glow', g); }
  const deaf = sound.asleep && (sound.held || !!sound.pending || !!sound.ref); if ($('wake').hidden === deaf) $('wake').hidden = !deaf;
}
let lastRef = 0, lastOn = 0, lastOff = 0;
sound.listeners.add(() => { if (sound.ref && sound.ref.token !== lastRef) { lastRef = sound.ref.token; scene?.heard?.(sound.ref.label); } if (sound.held && sound.sent && sound.token !== lastOn) { lastOn = sound.token; scene?.played?.(); } if (sound.tail && sound.token !== lastOff) { lastOff = sound.token; scene?.faded?.(); } sync(); });
// 첫 소리: 손가락을 '떼는' 순간부터 브라우저가 소리를 허락한다. 자고 있으면 두드릴 때마다 다시 깨운다.
for (const t of ['pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(t, () => { if (sound.asleep) sound.engine.context.resume?.(); }, { passive: true, capture: true });
addEventListener('blur', () => { if (sound.hands.size) sound.release(); });
// 화면을 떠나면 소리와 예약된 일(확인, 통과 가락, 이어 듣기)을 모두 멈춘다.
function leave() { stamp++; clearTimeout(later); settle(); S.rise = null; if (A) A.busy = false; sound.stop(); sync(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) leave(); }); addEventListener('pagehide', leave);
const calm = matchMedia('(prefers-reduced-motion: reduce)'); director.calm = calm.matches; calm.addEventListener('change', () => { director.calm = calm.matches; });
enter('cover'); born = -1e4;
let last = performance.now(), auto = true, skip = 0;
let shown = null, pace = 16, wait = 0;
const ease = now => { if (pace < 21 || now < wait || !sky.quality || !sky.ready || idle > 5) return; wait = now + 2500; if (sky.cost(shown, 2) > 8) { sky.quality--; pace = 16; } };
const loop = now => { requestAnimationFrame(loop); if (!auto || document.hidden) { last = now; return; } if (idle > 6 && ++skip % 2) return; const dt = Math.max(0, now - last) / 1000; last = now; frame(Math.min(dt, .1)); if (idle < 5) pace += (Math.min(dt * 1000, 80) - pace) * .04; ease(now); };
requestAnimationFrame(loop);
Object.assign(window, { __run: n => { for (let i = 0; i < n; i++) frame(1 / 60); }, __lab: { S, sound, director, sky, enter, sync, turn, tellMat, once, get scene() { return scene; }, get rulers() { return rulers; }, freeze: v => { auto = !v; } } });
