import { P, copy } from '../inst.js';
import { svgEl } from '../stage.js';
import { josa, stacked } from '../util.js';
// 아래 다섯 도구는 ear-copy와 차시 확인(check-1~3)도 같이 쓴다
export const j = (w, a, b) => josa(w, a, b).slice(w.length); // 조사만: j('쿵','이','가') → '이'
const TH = ['첫째', '둘째', '셋째', '넷째'];
export const at = (s) => { const b = s >> 2, n = b === 3 ? '다음 첫째' : TH[b + 1]; return [`${TH[b]} 박`, `${TH[b]} 박 바로 다음 칸`, `${TH[b]} 박과 ${n} 박의 한가운데`, `${n} 박 바로 앞 칸`][s % 4]; };
// 어두운 북: 바늘과 박만 보이고, 소리의 자리는 알려 주지 않는다
export const night = (c, o = {}) => { c.stage.ring({ light: 'dim', ...o }); c.stage.look.hide = true; c.light('dim'); };
// 북 위의 동그라미 표시와 가린 반쪽: 데이터에서 나온 자리만 그린다
export function marks(c) {
  const { stage } = c, lay = stage.layer(); let list = [];
  const draw = () => { lay.replaceChildren(); for (const m of list) { if (m.half != null) { let d = ''; for (let i = 0; i <= 32; i++) { const p = stage.at(m.half * 8 - .5 + i / 4, .925), q = stage.px(p.x, p.y); d += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); } svgEl('path', { d: d + 'Z', class: 'em-half' }, lay); continue; } const I = c.INST[m.k], p = stage.at(m.step, I.lane), [x, y] = stage.px(p.x, p.y); svgEl('circle', { cx: x, cy: y, r: Math.max(13, stage.U * (I.size + .035)), class: 'em-ring' + (m.dash ? ' dash' : '') }, lay); } };
  stage.onfit = draw; return (l) => { list = l; draw(); };
}
// 두 비트를 같은 마디 안에서 갈아타며 듣는다. '번갈아'는 한 마디씩 주고받고, 한쪽을 누르면 그 비트만 이어진다
export function swap(c, { names, pats, bpm, mode = 'both', more = {}, onside, lens = false }) {
  let k = 1, side = -1, only = null, loop, mute = {}, who = -1; const heard = new Set(), bar = new Set(); // bar: 지금 듣는 쪽에서 이어서 들은 칸
  const mix = () => { const p = pats(), [a, b] = mode === 'both' ? p : [p[mode], p[mode]]; loop = {}; for (const q in a) loop[q] = [...a[q], ...b[q]]; mute = {}; if (only) for (const q in a) mute[q] = !only.includes(q); };
  const now = () => (mode === 'both' ? side : side < 0 ? -1 : mode);
  const paint = () => { bs.forEach((b, i) => b.setAttribute('aria-pressed', String(c.audio.playing && now() === i))); both.setAttribute('aria-pressed', String(mode === 'both')); all.hidden = lens || !only; el.dataset.mode = mode; };
  const play = async () => { if (c.audio.playing) return; if (await c.audio.unlock() && !c.dead) c.start(); };
  const set = (m) => { mode = m; mix(); if (side >= 0 && m !== 'both') { side = m; onside && onside(m); } paint(); return play(); };
  const bs = names.map((t, i) => c.h('button.cmp-b', { type: 'button', on: { click: () => (mode === i && c.audio.playing ? c.audio.stop() : set(i)) } }, c.h('i', { 'aria-hidden': 'true' }), c.h('b', {}, t)));
  const both = c.btn('번갈아', () => set('both'), { pressed: true, aria: '한 마디씩 번갈아 듣기' }), slow = c.btn('느리게', () => { k = k === 1 ? .7 : 1; slow.setAttribute('aria-pressed', String(k < 1)); if (c.audio.playing) c.audio.set({ bpm: bpm * k }); }, { pressed: false }), all = c.btn('모두 듣기', () => solo(null));
  const solo = (l) => { only = l; mix(); paint(); R.onsolo && R.onsolo(l); };
  const el = c.h('div.em-swap', {}, ...bs, c.h('div.row', {}, both, slow, all));
  c.beats.add((ev) => { const s = mode === 'both' ? ev.step >> 4 : mode; if (s !== who) { who = s; bar.clear(); } bar.add(ev.step % 16); if (bar.size > 14) heard.add(s); if (s === side) return; side = s; paint(); onside && onside(s); }); c.stops.add(() => { side = who = -1; paint(); onside && onside(-1); });
  const R = { el, set, solo, refresh: mix, name: (i, t) => { bs[i].querySelector('b').textContent = t; }, focus: (l) => { solo(l); return set('both'); }, has: (s) => heard.has(s), get heard() { return heard.size > 1; }, get side() { return now(); }, get only() { return only; } };
  c.transport({ bpm, get: () => ({ getPattern: () => loop, getMuted: () => mute, steps: 32, bpm: bpm * k, ...more }) }); mix(); paint(); return R;
}
export const chip = (I) => `<em class="em-d" style="--k:${I.color}"></em><b>${I.say}</b> <span>${I.short}</span>`;

const E8 = [0, 2, 4, 6, 8, 10, 12, 14], but = (p, k, s, v = 0) => { const q = copy(p); q[k][s] = v; return q; };
// 바탕 비트가 저마다 다르고, 사라지는 소리는 센 것 → 박 위 → 박 사이 → 여린 것 차례
const ROUNDS = [
  { bpm: 96, p: P({ kick: [0, 8], snare: [4, 12], closedHat: E8 }), k: 'snare', at: 12, keys: ['closedHat', 'snare', 'kick'], why: '둘째 박과 넷째 박이 짝을 이루던 센 소리가 하나만 남았어요. 하나가 비니 마디의 뒤쪽이 허전하죠?' },
  { bpm: 120, p: P({ kick: [0, 4, 8, 12], clap: [4, 12], openHat: [2, 6, 10, 14] }), k: 'kick', at: 8, snap: 4, keys: ['openHat', 'clap', 'kick'], why: '네 박을 고르게 받치던 ‘쿵’에 구멍이 하나 났어요. 박은 그대로 가는데 바닥만 잠깐 비어요.' },
  { bpm: 88, p: P({ kick: [0, 7, 10], snare: [4, 12], closedHat: E8 }), more: { swing: .45, swingUnit: 16 }, k: 'kick', at: 10, snap: 1, keys: ['closedHat', 'snare', 'kick'], why: '이번 ‘쿵’은 박 위가 아니라 박과 박 사이에 있었어요. 그래서 박만 세면 놓치기 쉬워요.' },
  { bpm: 90, p: P({ kick: [0, 2, 10], snare: { 4: 2, 7: 3, 9: 3, 12: 2 }, closedHat: E8 }), k: 'snare', at: 7, snap: 1, keys: ['closedHat', 'snare', 'kick'], role: true, why: '센 ‘딱’ 둘은 그대로 있고, 아주 여린 ‘딱’ 하나가 사라졌어요. 북에서 작고 옅은 노란 가루가 여린 소리예요.' },
];
const ID = 'ear-missing';

const round = (i) => ({ id: 'r' + i, name: `사라진 소리 ${i + 1}`, enter(c) {
  const r = ROUNDS[i], { stage, store } = c, I = c.INST[r.k], S = `‘${I.say}’\u2060`, ga = j(I.say, '이', '가'), miss = but(r.p, r.k, r.at), v = r.p[r.k][r.at]; let me = null, solved = false, tries = 0;
  night(c); c.say(i ? `하나가 사라졌어요 ${i + 1}/4` : '하나가 사라졌어요. 어떤 소리일까요?', i ? ['', '이번에는 바탕 비트가 달라요. 먼저 어떤 소리인지, 다음에 어느 자리인지 찾아요.', '‘쿵’이 박을 비켜 다니는 비트예요. 고개로 박을 세면서 들어 보세요.', '마지막은 아주 여린 소리까지 들어야 해요. 숨을 죽이고 들어 보세요.'][i] : '‘듣기’를 누르면 원래 비트와 소리 하나가 빠진 비트가 한 마디씩 번갈아 나와요.');
  const g = c.goals([['inst', '듣기를 누르고, 사라진 소리를 골라요'], r.snap && ['place', `${S}${ga} 사라진 자리를 북에서 눌러요`], r.role && ['role', '물음에 답해요']].filter(Boolean));
  const show = (s) => { if (solved) stage.pattern(s === 0 ? r.p : miss, { ghost: r.p }); }, sw = swap(c, { names: ['원래 비트', '하나가 사라진 비트'], bpm: r.bpm, more: r.more, onside: show, pats: () => [r.p, me == null || solved ? miss : but(miss, r.k, me, v)] }); c.add(sw.el);
  // ① 어떤 소리인가: 틀리면 고른 소리만 남겨 두 비트에서 똑같다는 것을 귀로 확인한다
  const ask = c.add(c.ask({ id: 'inst' + i, concept: '악기', q: '어떤 소리가 한 번 사라졌나요?', before: () => sw.heard || (c.toast('두 비트를 한 번씩 끝까지 듣고 골라요'), false), options: r.keys.map((k) => { const K = c.INST[k]; return { t: chip(K), ok: k === r.k, why: k === r.k ? '사라진 자리를 북에서 확인해 보세요.' : `‘${K.say}’만 남겼어요. 두 비트에서 똑같이 들리죠? 사라진 것은 다른 소리예요.`, act: () => sw.focus([k]) }; }), done: () => { sw.solo(null); if (r.snap && !c.mem('done' + i)) locate(); else reveal(); } })); ask.classList.add('em-in');
  // ② 어디인가: 북을 누르면 그 소리가 거기 놓이고, 원래 비트와 번갈아 들으며 스스로 맞춰 본다
  function locate() {
    g.ok('inst'); ask.remove(); c.say(`${S}${ga} 사라졌어요. 어디일까요?`, `비었다고 느낄 때 바늘이 가리키는 곳을 북에서 눌러요. 누르면 거기에 ${S}${ga} 놓여요.`, '원래 비트와 똑같이 들리면 제자리예요.'); if (stacked()) scrollTo({ top: 0, behavior: 'smooth' });
    const mark = marks(c), msg = c.p(''), send = c.btn('이 자리예요', commit, { primary: true }); let half = null, hold = false; send.disabled = true;
    const paint = () => mark([half != null && { half: 1 - half }, me != null && { step: me, k: r.k }].filter(Boolean));
    const put = (s) => { if (s === me) return; me = s; const p = stage.at(s, I.lane); stage.grains.put('me', { x: p.x, y: p.y, r: p.r, s: I.size, a: 1, color: I.color, shape: I.shape, ease: 16 }); stage.wakeup(); paint(); sw.refresh(); sw.name(1, `${S}${j(I.say, '을', '를')} 놓은 비트`); send.disabled = false; c.reveal(send); if (!c.audio.playing) c.audio.hit(r.k, { vel: v === 3 ? .4 : .85 }); c.sr(`${at(s)}에 놓았어요`); };
    stage.host.classList.add('tappable'); c.onleave = () => stage.host.classList.remove('tappable');
    stage.onpointer = (type, p, e) => { if (type === 'down' && p.r < 1.2) { hold = true; e.preventDefault(); } else if (type === 'up' || type === 'leave') hold = false; if (hold && p.r > .12) put(Math.round(p.stepf / r.snap) * r.snap % 16); };
    c.onkey = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || solved || e.target.closest?.('input')) return false; put(((me ?? 0) + (me == null ? 0 : d * r.snap) + 16) % 16); return true; };
    const drift = c.every((t, dt, pos) => { if (me != null) drift(); else mark(pos ? [{ step: pos.step % 16, k: r.k, dash: true }] : []); }); // 놓기 전에는 빈 동그라미가 바늘을 따라 돌며 어느 줄에 놓이는지 알려 준다
    c.beats.add((ev, t) => { if (!solved && sw.side === 1 && ev.step % 16 === me) stage.grains.hit('me', .8, t); });
    c.add(msg, send); c.onlocate = () => { drift(); msg.remove(); send.remove(); }; if (c.teacher) { const b = c.h('button.see', { type: 'button', on: { click: () => reveal() } }, '답 보기'); c.add(b); const off = c.onlocate; c.onlocate = () => { off(); b.remove(); }; }
    function commit() {
      const ok = me === r.at; store.answer(`${ID}.place${i}@듣기`, ok); if (!tries++ && c.mem('me' + i) == null) c.keep('me' + i, me); if (ok) return reveal(); send.disabled = true;
      if (tries === 1) { sw.focus([r.k]); msg.innerHTML = `${miss[r.k][me] ? `거기에는 이미 ${S}${ga} 있어요.` : '아직 원래와 달라요.'} ${S}만 남겼으니, 원래 비트에서 ${S}${ga} 날 때마다 바늘이 어디 있는지 보고 옮겨 보세요.`; } else { half = r.at < 8 ? 0 : 1; paint(); msg.innerHTML = tries === 2 ? `밝은 반쪽 안에 있어요. ${half ? '셋째 박과 넷째 박' : '첫째 박과 둘째 박'} 쪽이에요.` : tries === 3 && r.snap < 4 ? `${TH[r.at >> 2]} 박에서 그다음 박까지, 네 칸 안에 있어요. 한 칸씩 옮기며 원래 비트와 번갈아 들어 보세요.` : `${at(r.at)}에 놓고 원래 비트와 번갈아 들어 보세요. 똑같이 들리면 ‘이 자리예요’를 눌러요.`; }
    }
  }
  // 불을 켜고 원래 비트와 내 답을 겹쳐 본다
  function reveal() {
    solved = true; if (r.snap) ask.remove(); c.onlocate && c.onlocate(); c.onkey = null; stage.host.classList.remove('tappable'); sw.solo(null); sw.name(1, '하나가 사라진 비트'); stage.ring(); c.light('lit'); show(sw.side); const first = r.snap ? c.mem('me' + i) : null, off = first != null && first !== r.at; marks(c)([{ step: r.at, k: r.k }, off && { step: first, k: r.k, dash: true }].filter(Boolean));
    c.say(`${at(r.at)}에 있던 ${S}${ga} 사라졌어요`, r.why, ...(off ? [c.p('실선 동그라미가 사라진 자리, 점선 동그라미가 처음에 고른 자리예요.', 'hint')] : [])); if (stacked()) scrollTo({ top: 0, behavior: 'smooth' });
    c.keep('done' + i, 1); const q = (id) => (store.q(`${ID}.${id}`)?.first ? 1 : 0); if (!store.ear.missing && ROUNDS.every((_, n) => c.mem('done' + n))) store.setEar('missing', { score: ROUNDS.filter((x, n) => q(`inst${n}@악기`) && (!x.snap || q(`place${n}@듣기`))).length, total: ROUNDS.length }); // 첫 시도 점수, 다시 풀어도 그대로
    if (r.role) c.add(c.ask({ id: 'role', concept: '악기', q: '사라진 여린 ‘딱’은 무슨 일을 하고 있었을까요?', options: [{ t: '둘째 박과 넷째 박을 세게 치는 일', why: '그 일을 하는 센 ‘딱’ 둘은 그대로 있어요. 노란 가루의 크기를 견줘 보세요.' }, { t: '가장 낮은 소리로 바닥을 잡는 일', why: '그 일은 ‘쿵’이 맡아요. ‘하나가 사라진 비트’에서도 ‘쿵’은 그대로예요.', act: () => sw.focus(['kick']) }, { t: '센 ‘딱’과 센 ‘딱’ 사이를 여리게 채우는 일', ok: true, why: '들릴 듯 말 듯 치는 이런 소리를 유령음이라고 불러요. 같은 스네어도 세기에 따라 하는 일이 달라요.' }], done: () => { sw.solo(null); g.ok('role'); } }));
    g.ok('inst'); g.ok('place');
  }
} });

// 실제 곡에서: 낮은 ‘쿵’이 들리는 동안만 누르고 있으면, 누른 때가 영상 아래 띠에 칠해진다. 끝나면 낮은 소리를 잰 띠를 겹쳐 보고, 띠를 눌러 그 자리부터 다시 듣는다
// low: 낮은 소리(약 100Hz 아래)의 크기를 재어 보니 ‘쿵’이 이어지던 때(초). 영상 시계가 조금 어긋날 수 있어 끝의 1초는 셈에서 뺀다
const SONG = { a: 33, b: 58, low: [[33, 38.6], [53.2, 58]] }, MIX = { a: 0, b: 19.2, low: [[0, 7.2], [12, 19.2]] }, DT = .2;
const MIXP = (() => { const p = {}; for (const [k, l] of Object.entries({ kick: [0, 6, 10], clap: [4, 12], closedHat: E8 })) p[k] = Array.from({ length: 128 }, (_, i) => (l.includes(i % 16) && !(k === 'kick' && i >= 48 && i < 80) ? 1 : 0)); return p; })();
const song = { id: 'song', name: '노래에서 찾기', extra: true, enter(c) {
  const { stage, audio, h } = c, I = c.INST.kick; let T = SONG, N = 0, run, was = null, down = false, last = -9, look = false, film, box, geo = {}, pad = null, word = null, idle = 0;
  const fresh = (t) => { T = t; N = Math.round((T.b - T.a) / DT); run = Array(N).fill(0); last = -9; }; fresh(SONG); // 0 못 들음 · 1 뗌 · 2 누름
  stage.free(); c.auto = false; const ask = () => c.say('노래에서 ‘쿵’이 사라지는 곳을 찾아요', '낮은 ‘쿵’이 들리는 동안만 북을 꾹 누르고 있어요. 사라지면 손을 떼요.'); ask();
  const g = c.goals([['hold', '영상을 틀고, ‘쿵’이 들리는 동안 꾹 눌러요']]), msg = c.p(''), again = c.btn('다시 해 보기', () => begin(T)), peek = c.btn('그냥 자리 보기', () => finish(false, true)), enough = c.btn('여기까지로 확인하기', () => finish(), { primary: true }), mix = c.btn('영상이 안 열리면 비트로 하기', () => begin(MIX)); again.hidden = enough.hidden = peek.hidden = true;
  const lay = stage.layer(), cur = stage.layer(), clock = () => { if (film.playing) return T === SONG ? film.time() : null; const p = T === MIX && audio.playing ? audio.pos() : null; return p ? p.step * 60 / 400 : null; };
  const X = (t) => geo.x + (t - T.a) / (T.b - T.a) * geo.w, spans = (r) => { const out = []; for (let i = 0; i < N; i++) if (r[i] === 2) { const s = i; while (r[i + 1] === 2) i++; out.push([T.a + s * DT, T.a + (i + 1) * DT]); } return out; };
  const bar = (l, y, H, cls) => l.forEach(([a, b]) => svgEl('rect', { x: X(a).toFixed(1), y, width: Math.max(1.5, X(b) - X(a)).toFixed(1), height: H, rx: 3, class: cls }, lay));
  function draw() {
    const { w } = stage, small = w < 520, flat = stacked(), H = flat ? Math.min(540, innerHeight * .64) : stage.h, foot = small ? 210 : 250, fw = Math.min(w, 940, Math.max(200, H - foot) * 16 / 9), fh = Math.max(200, fw * 9 / 16), x = (w - fw) / 2, RH = look ? (small ? 34 : 44) : small ? 24 : 28, y = fh + 16; box.style.cssText = `left:${x}px;width:${fw}px;height:${fh}px`; const lab = small ? 46 : 58;
    geo = { x: x + lab, w: fw - lab, y, RH, y2: y + RH + 6, end: y + RH * 2 + 6 }; lay.replaceChildren(); const tx = (s, yy) => svgEl('text', { x, y: yy, class: 'em-t' }, lay, s);
    tx('내 손', y + RH / 2); svgEl('rect', { x: geo.x, y, width: geo.w, height: RH, rx: 5, class: 'em-bed' }, lay); if (was) bar(spans(was), y + RH - 6, 6, 'em-was'); bar(spans(run), y, was ? RH - 8 : RH, 'em-me');
    if (look) { tx('‘쿵’', geo.y2 + RH / 2); svgEl('rect', { x: geo.x, y: geo.y2, width: geo.w, height: RH, rx: 5, class: 'em-bed' }, lay); bar(T.low, geo.y2, RH, 'em-low'); }
    stage.host.style.height = look && flat ? geo.end + 10 + 'px' : ''; if (look) { pad = word = null; stage.grains.drop('pad'); stage.wakeup(); return; } const top = geo.end + 12, R = Math.max(40, Math.min(small ? 64 : 92, (H - top) / 2 - 6)), cx = w / 2, cy = top + R + Math.max(0, (H - top - R * 2) / 2 - 4), [ux, uy] = stage.un(cx, cy); pad = svgEl('circle', { cx, cy, r: R, class: 'em-pad' + (down ? ' on' : '') }, lay); word = svgEl('text', { x: cx + R + (small ? 12 : 18), y: cy, class: 'em-t em-w' }, lay); say(); stage.grains.put('pad', { x: ux, y: uy, s: R * (down ? .66 : .8) / stage.U, a: 1, color: I.color, shape: 'disc', ease: 22 }); stage.wakeup();
  }
  const say = () => { if (word) word.textContent = down ? '‘쿵’이 들려요' : run.some(Boolean) ? '안 들려요' : '꾹 누르기'; };
  const hold = (v) => { if (down === v) return; down = v; say(); if (!pad) return; pad.classList.toggle('on', v); stage.grains.put('pad', { s: +pad.getAttribute('r') * (v ? .66 : .8) / stage.U }); if (v) { stage.grains.hit('pad', .8, performance.now() / 1000); if (clock() == null) c.toast('먼저 영상을 틀어요'); } stage.wakeup(); };
  const beat = () => ({ getPattern: () => MIXP, steps: 128, bpm: 100, loops: 1 });
  stage.host.classList.add('tappable'); c.onleave = () => { stage.host.classList.remove('tappable'); stage.host.style.height = ''; };
  stage.onpointer = (type, p, e) => { if (type === 'down') { const [px, py] = stage.px(p.x, p.y); e.preventDefault(); if (look && T === SONG && py > geo.y - 8 && py < geo.end + 8 && px > geo.x - 6) return film.play(Math.max(T.a, T.a + (px - geo.x) / geo.w * (T.b - T.a) - 1.5)); try { stage.host.setPointerCapture(e.pointerId); } catch { /* 옛 브라우저 */ } hold(true); } else if (type === 'up') hold(false); };
  c.tapping = true; c.tapFrom = () => hold(true); c.on(document, 'keyup', (e) => { if (e.code === 'Space' || e.key === 'Enter') hold(false); }); c.on(window, 'blur', () => hold(false)); c.on(stage.host, 'contextmenu', (e) => e.preventDefault());
  c.every((_, dt) => {
    const t = clock(); cur.replaceChildren(); idle = t == null ? idle + dt : 0; const stuck = !look && idle > 1.5 && run.filter(Boolean).length >= N * .7; if (enough.hidden === stuck) { enough.hidden = !stuck; if (stuck) c.reveal(enough); } if (t == null) { last = -9; return; } const i = Math.floor((t - T.a) / DT); if (i < 0) return; if (i >= N) return; svgEl('path', { d: `M${X(t).toFixed(1)} ${geo.y - 5}V${look ? geo.end + 5 : geo.y + geo.RH + 5}`, class: 'em-cur' }, cur);
    if (look || i === last) return; for (let k = i - last < 9 && i > last ? last + 1 : i; k <= i; k++) run[k] = down ? 2 : 1; last = i; draw();
  });
  function begin(t) { ask(); if (look) was = T === t ? run : null; look = false; again.hidden = peek.hidden = true; msg.innerHTML = ''; fresh(t); draw(); if (t === SONG) film.play(); else { film.stop(); c.play(beat()); } }
  const low = (t) => T.low.some(([a, b]) => t >= a && t < b), edge = (t) => T.low.some(([a, b]) => Math.abs(t - a) < 1 || Math.abs(t - b) < 1);
  function finish(quiet, only) {
    if (look) return; if (!quiet && !only && run.filter(Boolean).length < N * .7) { again.hidden = false; msg.innerHTML = '아직 못 들은 곳이 있어요. 처음부터 이어서 들어 보세요.'; return; }
    if (!quiet && !only && run.filter((v) => v === 2).length < 5) { again.hidden = peek.hidden = false; msg.innerHTML = '누르고 있던 때가 거의 없어요. ‘쿵’은 가장 낮은 소리예요. 그 소리가 들리면 북을 꾹 눌러 보세요.'; return; }
    const n = [[0, 0], [0, 0]]; run.forEach((v, i) => { const t = T.a + (i + .5) * DT; if (v && !edge(t)) { const q = n[low(t) ? 1 : 0]; q[1]++; if (v === 2) q[0]++; } }); const on = n[1][0] / (n[1][1] || 1), gap = n[0][0] / (n[0][1] || 1);
    look = true; again.hidden = false; peek.hidden = true; mix.remove(); draw(); if (!quiet) c.keep('song', { mix: T === MIX, run: run.join('') });
    c.say(on < .3 ? '‘쿵’이 빠진 곳은 여기예요' : gap > .35 ? '‘쿵’이 빠진 줄 모르고 지나갔어요' : on > .7 ? '‘쿵’이 빠진 곳을 찾았어요' : '‘쿵’이 빠진 곳에서 손을 뗐어요', T === SONG ? '아래 빨간 띠는 낮은 소리의 크기를 재어 그린 거예요. 빈 데가 ‘쿵’이 빠진 때예요.' : '아래 빨간 띠는 ‘쿵’이 나온 때예요. 빈 데가 ‘쿵’이 빠진 때예요.');
    msg.innerHTML = T === SONG ? '<b>띠를 누르면 그 자리부터 다시 들려요.</b> ‘쿵’이 빠질 때와 돌아올 때, 노래의 느낌은 어떻게 달라지나요?' : '<b>‘쿵’만 빠져도 박은 그대로 가요.</b> 빠질 때와 돌아올 때, 느낌은 어떻게 달라지나요?'; g.ok('hold');
  }
  film = c.film({ id: '11cta61wi0g', start: SONG.a, end: SONG.b, title: 'Hype Boy', by: '뉴진스 (2022)', onplay: () => { if (T !== SONG) fresh(SONG), was = null, look = false, draw(); }, onend: () => finish() }, null); box = h('div.em-film', {}, film.el); stage.on.append(box); stage.onfit = draw;
  c.onstop = () => { if (T === MIX && run.slice(N - 12).some(Boolean)) finish(); }; c.add(msg, enough, again, peek, mix); c.transport(null);
  const old = c.mem('song'); draw(); if (old) { fresh(old.mix ? MIX : SONG); run = [...old.run].map(Number); finish(true); }
} };

export default {
  id: ID, label: '귀로 찾기: 사라진 소리', title: '사라진 소리', minutes: 10,
  goal: '여러 소리 가운데 하나를 가려 들어요', motif: { p: { kick: [0, 7, 10], snare: [4], closedHat: E8 } },
  tip: '<b>10분.</b> 첫 비트는 다 같이 고개로 박을 세며 풀어 보세요. 사라진 자리를 찾을 때는 “바늘을 보지 말고 먼저 귀로, 그다음에 바늘로”라고 말해 주면 좋아요. 둘째 비트부터는 북에 소리를 직접 놓아 보고 원래 비트와 같은지 귀로 확인해요. 먼저 끝낸 학생에게는 “그 소리는 무슨 일을 하고 있었나요?”를 물어보세요. 끝의 ‘노래에서 찾기’는 더 해 보기예요. 칠판에 띄우고, ‘쿵’이 들리는 동안 다 같이 손을 들고 있어도 좋아요.',
  scenes: [...[0, 1, 2, 3].map(round), song],
};
