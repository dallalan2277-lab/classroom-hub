import { P } from '../inst.js';
import { svgEl } from '../stage.js';
import { stacked } from '../util.js';
import { swap, night, marks, at, j } from './ear-missing.js';
const E8 = [0, 2, 4, 6, 8, 10, 12, 14], TH = ['첫째', '둘째', '셋째', '넷째'], ID = 'ear-copy';
// 세 비트는 둘째 ‘쿵’의 자리만 다르다: 셋째 박 위 → 반 박 뒤 → 반 박 앞
const ROUNDS = [
  { bpm: 84, p: P({ kick: [0, 8], snare: [4, 12], closedHat: [0, 4, 8, 12] }), given: [], title: '똑같이 만들어 보세요', text: '한 소리만 골라 틀고, 그 소리가 날 때마다 북을 두드려요. 두드린 자리에 가루가 놓여요. 칸을 눌러 고쳐도 돼요.', why: '‘쿵’은 첫째·셋째 박, ‘딱’은 둘째·넷째 박, ‘츠’는 네 박 모두에 있어요. 모든 소리가 박 위에 놓인 비트예요.' },
  { bpm: 90, p: P({ kick: [0, 10], snare: [4, 12], closedHat: E8 }), given: ['closedHat'], title: '이번에는 ‘쿵’\u2060이 박을 비켜 가요', text: '‘츠’는 미리 놓아 두었어요. ‘쿵’과 ‘딱’만 찾으면 돼요.', why: '둘째 ‘쿵’이 셋째 박보다 반 박 늦게 나와요. 셋째 박에는 ‘츠’만 있고요.' },
  { bpm: 90, p: P({ kick: [0, 6], snare: [4, 12], closedHat: E8 }), given: ['closedHat'], title: '‘쿵’이 또 다른 데로 갔어요', text: '앞 비트와 거의 같은데 ‘쿵’ 하나의 자리가 달라요. 어디로 갔는지 귀로 따라가 보세요.', why: '이번에도 ‘쿵’ 하나의 자리만 달랐어요. 북에서 그 ‘쿵’과 셋째 박을 견주어 보세요.', q: true },
];

const round = (i) => ({ id: 'c' + i, name: `따라 만들기 ${i + 1}`, enter(c) {
  const r = ROUNDS[i], { stage, audio, INST } = c, lanes = ['closedHat', 'snare', 'kick'], free = lanes.filter((k) => !r.given.includes(k)), empty = P(Object.fromEntries(r.given.map((k) => [k, r.p[k].flatMap((v, s) => (v ? [s] : []))]))), done = c.mem('done' + i); let tries = c.mem('tries' + i, 0), first = c.mem('first' + i), solved = false, level = 0;
  c.auto = false; night(c, { lanes }); stage.look.hide = false; c.say(r.title, r.text);
  const goals = c.goals([['same', '목표 비트를 듣고, 칸 판에 똑같이 만들어 확인해요'], r.q && ['q', '물음에 답해요']].filter(Boolean));
  const grid = c.grid({ lanes, pattern: done ? r.p : c.mem('mine' + i, empty), lockOn: (k) => solved || r.given.includes(k), onChange(k, s, v) { stage.pattern(grid.pattern); sw.refresh(); c.keep('mine' + i, grid.pattern); send.disabled = false; clear(k); } }), diff = (k) => r.p[k].flatMap((v, s) => (!!v === !!grid.pattern[k][s] ? [] : [s]));
  const sw = swap(c, { names: ['목표 비트', '내가 만든 비트'], bpm: r.bpm, mode: 0, lens: true, pats: () => [r.p, grid.pattern] }); stage.pattern(grid.pattern, { snap: true });
  // 귀 돋보기: 목표에서 한 소리만 남긴다
  const lens = c.seg([['', '모두'], ...free.map((k) => [k, `‘${INST[k].say}’만`])], '', (v) => { sw.solo(v ? [v] : null); if (!audio.playing) sw.set(0); }, '한 소리만 듣기'); sw.onsolo = (l) => lens.set(l ? l[0] : '');
  const msg = c.p(''), send = c.btn('똑같은지 확인', check, { primary: true }), tools = c.h('div.ec-tools', {}, lens, send); c.add(sw.el, tools, msg);
  // 목표가 나올 때는 내 가루가 움직이지 않는다(자리가 눈으로 새지 않게)
  c.onbeat = (ev, t) => { const s = ev.step % 16; stage.lamp(s); grid.play(s); if (solved || sw.side === 1) for (const q of ev.hits) stage.strike(q.inst, s, q.vel, t); };
  // 들으면서 북을 두드리면 반 박 단위로 그 자리에 놓인다
  c.tap({ sound: null, mark: false, onTap(e) {
    if (solved) return; audio.hit('rim', { vel: .5 }); const k = sw.only && sw.only[0]; if (!audio.playing) { c.toast('목표 비트를 틀어 놓고 두드려요'); return; } if (!k || !free.includes(k)) { c.toast(`먼저 ‘${INST[free[free.length - 1]].say}’만 골라 놓고, 그 소리에 맞춰 두드려요`); lens.classList.remove('nudge'); void lens.offsetWidth; lens.classList.add('nudge'); return; }
    const s = Math.round(e.pos / 2) * 2 % 16; if (!grid.pattern[k][s]) grid.toggle(k, s, 1); stage.strike(k, s, .85, performance.now() / 1000); } });

  const mark = marks(c), look = {}; // look: 줄마다 지금까지 알려 준 도움
  function clear(k) { for (const q of k ? [k] : lanes) { delete look[q]; const el = grid.row(q); delete el.dataset.ec; el.querySelectorAll('[data-ecb]').forEach((x) => delete x.dataset.ecb); } spots(k); if (!Object.keys(look).length) msg.innerHTML = ''; }
  function spots(k) { if (level < 3) return; const m = {}; for (const q of free) if (look[q] || q === k) { m[q] = {}; for (const s of diff(q)) m[q][s] = grid.pattern[q][s] ? 'extra' : 'miss'; } grid.mark(m); }
  // 확인할 때마다 한 걸음씩: 줄이 같은가 → 어느 박인가 → 어느 칸인가
  function check() {
    if (!sw.has(0)) { c.toast('목표 비트를 먼저 끝까지 한 번 들어요'); if (sw.side !== 0 || !audio.playing) sw.set(0); return; }
    if (free.every((k) => !grid.pattern[k].some(Boolean))) { c.toast('아직 비어 있어요. 들은 소리를 먼저 놓아 보세요'); return; }
    c.keep('tries' + i, ++tries); const bad = free.filter((k) => diff(k).length); if (tries === 1) { first = JSON.parse(JSON.stringify(grid.pattern)); c.keep('first' + i, first); c.store.answer(`${ID}.copy${i}@듣기`, !bad.length); } else if (!bad.length) c.store.answer(`${ID}.copy${i}@듣기`, true);
    if (!bad.length) return finish(); level++; send.disabled = true; for (const k of free) { grid.row(k).dataset.ec = bad.includes(k) ? 'no' : 'ok'; look[k] = 1; } const k = bad.includes('kick') ? 'kick' : bad[0], say = `‘${INST[k].say}’`;
    if (level === 1) { msg.innerHTML = `${bad.map((q) => `‘${INST[q].say}’`).join(', ')} 줄이 목표와 달라요. ${say}만 남겨 번갈아 들려줄게요. 어디가 다른가요?`; sw.focus([k]); return; }
    const beats = [...new Set(diff(k).map((s) => s >> 2))]; if (level === 2) { for (const q of bad) for (const b of new Set(diff(q).map((s) => s >> 2))) for (let s = 0; s < 4; s++) grid.cell(q, b * 4 + s).dataset.ecb = s; msg.innerHTML = beats.length > 2 ? `${say}${j(INST[k].say, '이', '가')} 나는 때가 많이 달라요. ${say}만 들으면서 북을 두드려 다시 놓아 보세요.` : `${say}${j(INST[k].say, '은', '는')} ${beats.map((b) => TH[b]).join('·')} 박 쪽이 달라요. 테두리 친 칸 안을 살펴보세요.`; sw.focus([k]); return; }
    spots(); msg.innerHTML = '✕는 빼고, ?는 채워 보세요. 고친 다음 목표와 번갈아 들어 보세요.';
  }
  function finish(quiet) {
    solved = true; c.tapping = false; c.auto = true; c.onbeat = null; sw.solo(null); sw.el.remove(); tools.remove(); msg.remove(); see && see.remove(); clear(); grid.mark({}); grid.set(r.p); grid.editable(false); sw.refresh(); stage.ring({ lanes }); c.light('lit'); stage.host.classList.remove('tappable'); stage.pattern(r.p); stage.ball({ group: 4 });
    const old = first ? free.flatMap((k) => first[k].flatMap((v, s) => (v && !r.p[k][s] ? [{ k, step: s, dash: true }] : []))) : []; marks(c)(old); c.say(quiet ? '목표 비트예요' : '똑같아요', r.why, ...(old.length ? [c.p('점선 동그라미는 처음 확인했을 때 놓았던 자리예요.', 'hint')] : []));
    if (stacked()) scrollTo({ top: 0, behavior: 'smooth' }); c.keep('done' + i, 1); const all = ROUNDS.map((_, n) => c.mem('tries' + n, 0)); if (!c.store.ear.copy && ROUNDS.every((_, n) => c.mem('done' + n))) c.store.setEar('copy', { tries: all });
    if (r.q) { c.app.el.deck.hidden = true; c.add(where()); } goals.ok('same');
  }
  // 셋째 비트 뒤: 둘째 ‘쿵’의 세 자리를 견줘 당김음으로 넘어간다
  function where() {
    return c.ask({ id: 'where', concept: '당김음', q: '셋째 박에 올 줄 알았던 ‘쿵’은 어디로 갔나요?', options: [{ t: '셋째 박보다 앞으로 당겨졌다', ok: true, why: '셋째 박을 기다리던 귀에는 ‘쿵’이 먼저 튀어나온 것처럼 들려요. 이렇게 당겨진 소리를 [[당김음]]이라고 해요.' }, { t: '셋째 박보다 뒤로 밀렸다', why: '뒤로 밀린 것은 앞에서 만든 비트예요. 북에서 큰 나사 3과 ‘쿵’ 가운데 바늘이 어디를 먼저 지나가나요?' }, { t: '아예 사라졌다', why: '‘쿵’은 여전히 한 마디에 두 번 나와요. ‘쿵’만 들려줄 테니 세어 보세요.', act: () => sw.focus(['kick']) }],
      done: () => { sw.solo(null); goals.ok('q'); const v = (s) => P({ kick: [0, s], snare: [4, 12], closedHat: E8 }); let now = r.p; c.transport({ bpm: r.bpm, get: () => ({ pattern: now }) }); const one = (s) => () => { stage.pattern(now = v(s)); return { pattern: v(s), bpm: 90 }; }; const cmp = c.compare([{ key: 'c', t: '반 박 앞으로', play: one(6) }, { key: 'a', t: '셋째 박에', play: one(8) }, { key: 'b', t: '반 박 뒤로', play: one(10) }]); cmp.el.classList.add('ec-3'); c.add(c.p('<b>둘째 ‘쿵’의 자리만 바꿔 견줘 보세요.</b>'), cmp.el); } });
  }
  const see = c.teacher && !done ? c.add(c.h('button.see', { type: 'button', on: { click: () => finish(true) } }, '답 보기')) : null; if (done) finish(true);
} });

// 실제 곡 따라 치기: 낮은 ‘쿵’마다 북을 두드리면 한 마디가 한 바퀴로 접혀, 같은 자리를 칠수록 점이 바깥으로 줄을 짓는다
// 〈Ditto〉 29.0초부터 여덟 마디의 낮은 소리(약 100Hz 아래)를 재어 얻은 빠르기와 자리
const DITTO = { a: 27, t0: 29, b: 43.4, bpm: 134, low: [0, 4, 8, 11, 14], bars: 8 }, CELL = 15 / DITTO.bpm, LOW = (l) => P({ kick: l, clap: [4, 12], closedHat: E8 });
const song = { id: 'song', name: '노래 따라 치기', extra: true, enter(c) {
  const { stage, audio, INST } = c, I = INST.kick, R = (b) => .4 + b * .066; let taps = [], src = 'film', open = false, film, shift = 0, moved = 0, idle = 0;
  stage.ring({ lanes: ['kick'], needle: false }); c.auto = false; const ask = () => c.say('노래의 ‘쿵’을 따라 쳐요', '영상을 틀고, 낮은 ‘쿵’이 날 때마다 북을 두드려요. 북 한 바퀴가 한 마디예요.'); ask();
  const g = c.goals([['tap', '영상을 틀고, ‘쿵’마다 북을 두드려요'], ['cmp', '두 비트를 번갈아 들어 보세요']]), msg = c.p(''), hand = stage.layer(), lay = stage.layer();
  const again = c.btn('다시 따라 치기', () => begin(src)), peek = c.btn('그냥 자리 보기', () => finish(true)), enough = c.btn('여기까지로 확인하기', () => finish(), { primary: true }), mix = c.btn('영상이 안 열리면 비트로 하기', () => begin('mix')); again.hidden = peek.hidden = enough.hidden = true;
  const cellNow = () => { if (film.playing) return src === 'film' ? (film.time() - DITTO.t0) / CELL : null; const p = src === 'mix' && !open && audio.playing ? audio.pos() : null; return p ? p.loop * 16 + p.step : null; };
  // 두드린 점: 마디가 지날수록 바깥 고리에 놓인다
  const dots = () => { lay.replaceChildren(); for (const x of taps) { const p = stage.at((x + shift * moved + 160) % 16, R(Math.floor(Math.max(0, x + .5) / 16))), [px, py] = stage.px(p.x, p.y); svgEl('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: Math.max(5, stage.U * .026), class: 'ec-dot' }, lay); } if (open) for (const s of DITTO.low) { const a = stage.at(s, .37), b = stage.at(s, .9), p = stage.px(a.x, a.y), q = stage.px(b.x, b.y); svgEl('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], class: 'ec-ray' }, lay); } };
  stage.onfit = dots;
  c.tap({ sound: null, mark: false, onTap() { const x = cellNow(); if (open) { audio.hit('kick', { vel: .6 }); return; } if (x == null) { c.toast(film.coming ? '노래가 나오면 두드려요' : '먼저 영상을 틀어요'); return; } if (x < -.7 || x > DITTO.bars * 16 - .5 || taps.length > 90) return; taps.push(x); dots(); } });
  c.every((t, dt) => { hand.replaceChildren(); const x = cellNow(); idle = x == null ? idle + dt : 0; const stuck = !open && idle > 1.5 && taps.length > 7; if (enough.hidden === stuck) { enough.hidden = !stuck; if (stuck) c.reveal(enough); } if (x != null && x > -8 && x < DITTO.bars * 16) { const p = stage.at((x + 160) % 16, .925), [px, py] = stage.px(p.x, p.y); svgEl('path', { d: `M${stage.cx} ${stage.cy}L${px.toFixed(1)} ${py.toFixed(1)}`, class: 'needle' }, hand); } if (open && moved < 1) { moved = Math.min(1, moved + dt * 1.6); dots(); } });
  function begin(from) { ask(); src = from; taps = []; open = false; shift = moved = 0; stage.needle = false; c.auto = false; again.hidden = peek.hidden = true; msg.innerHTML = ''; cmp.el.hidden = true; stage.pattern(P({})); dots(); audio.stop(); if (from === 'film') film.play(); else { film.stop(); c.play({ pattern: LOW(DITTO.low), bpm: DITTO.bpm, loops: DITTO.bars }); } }
  // 손과 기기의 늦음은 모든 점에 똑같이 들어 있다: 전체를 같은 만큼만 밀어 가장 잘 겹치는 데를 찾는다
  const gap = (x) => Math.min(...DITTO.low.map((k) => { const d = Math.abs(((x - k) % 16 + 16) % 16); return Math.min(d, 16 - d); })), fit = () => { let best = [1e9, 0]; for (let s = -1.5; s <= 1.5; s += .05) { const e = taps.reduce((a, x) => a + Math.min(1.2, gap(x + s)) ** 2, 0) / taps.length + s * s * .02; if (e < best[0]) best = [e, s]; } return best[1]; };
  function finish(only) {
    if (open) return; if (!only && taps.length < 8) { again.hidden = peek.hidden = false; msg.innerHTML = taps.length ? '점이 아직 적어요. 다시 틀고, ‘쿵’이 날 때마다 두드려 보세요.' : '두드린 점이 없어요. 다시 틀고 ‘쿵’마다 두드리거나, 자리를 바로 볼 수 있어요.'; return; }
    open = true; peek.hidden = true; again.hidden = false; mix.remove(); if (film.playing) film.pause(); audio.stop(); shift = taps.length ? fit() : 0; moved = 0; dots(); c.auto = true; stage.needle = true; stage.pattern(P({ kick: DITTO.low }));
    const bars = new Set(taps.map((x) => Math.floor((x + shift + .5) / 16))).size, got = DITTO.low.filter((k) => taps.filter((x) => { const d = Math.abs(((x + shift - k) % 16 + 16) % 16); return Math.min(d, 16 - d) < .75; }).length >= Math.max(2, bars / 2)), miss = DITTO.low.filter((k) => !got.includes(k)); c.keep('song', taps.length ? { taps: taps.map((x) => +x.toFixed(2)), src } : null);
    c.say('넷째 박에는 ‘쿵’이 없어요', '빨간 가루는 낮은 소리를 재어 찾은 ‘쿵’의 자리예요. 앞의 셋은 박 위에 있고, 뒤의 둘은 넷째 박을 피해 그 앞과 뒤에 있어요.', ...(taps.length ? [c.p(miss.length ? `검은 점이 줄을 지은 데가 내가 잡은 ‘쿵’이에요. 다섯 자리 가운데 ${got.length ? `${['한', '두', '세', '네'][got.length - 1]} 자리를 잡았어요` : '아직 잡은 자리가 없어요'}.` : '검은 점이 다섯 자리에 모두 줄을 지었어요. ‘쿵’을 다 잡았어요.')] : []));
    msg.innerHTML = '<b>뒤의 둘 대신 넷째 박에 하나만 놓으면 어떻게 달라질까요?</b>'; cmp.el.hidden = false; g.ok('tap'); if (stacked()) scrollTo({ top: 0, behavior: 'smooth' });
  }
  const one = (l) => () => { stage.pattern(P({ kick: l })); return { pattern: LOW(l), bpm: DITTO.bpm }; }, cmp = c.compare([{ key: 'a', t: '노래의 ‘쿵’', play: one(DITTO.low), need: 16 }, { key: 'b', t: '박 위의 ‘쿵’', play: one([0, 4, 8, 12]), need: 16 }], { need: () => g.ok('cmp') }); cmp.el.hidden = true;
  film = c.film({ id: 'Km71Rr9K-Bw', start: DITTO.a, end: DITTO.b, title: 'Ditto', by: '뉴진스 (2022)', onplay: () => { if (src !== 'film' && !open) { src = 'film'; taps = []; dots(); } }, onend: () => finish() }); c.onstop = () => { if (src === 'mix' && !open) finish(); }; c.add(msg, enough, cmp.el, again, peek, mix); c.transport(null);
  const old = c.mem('song'); if (old) { taps = old.taps; src = old.src; finish(); if (c.store.seen(ID, 'song')) g.ok('cmp'); }
} };

export default {
  id: ID, label: '귀로 비트 따라 만들기', title: '듣고 따라 만들기', minutes: 11,
  goal: '들은 소리를 북 위의 자리로 옮겨요', motif: { p: { kick: [0, 6], snare: [4, 12], closedHat: E8 } },
  tip: '<b>11분.</b> 한꺼번에 듣지 말고 한 소리만 골라 듣게 해 주세요. ‘쿵’을 다 놓은 다음 ‘딱’으로 가면 쉬워요. 북을 두드려 놓은 소리는 반 박 단위로 자리가 맞춰져요. 확인을 누를 때마다 도움이 줄 → 박 → 칸 차례로 늘어나니, 확인하기 전에 ‘번갈아’로 스스로 견줘 보게 하면 좋아요. 시간이 모자라면 둘째 비트를 건너뛰어도 셋째 비트를 할 수 있어요. 끝의 ‘노래 따라 치기’는 더 해 보기예요.',
  scenes: [...[0, 1, 2].map(round), song],
};
