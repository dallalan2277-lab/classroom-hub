import { P } from '../inst.js';
import { svgEl } from '../stage.js';
import { stacked } from '../util.js';
import { follow, wide } from './backbeats.js';
const BPM = 118, H8 = [0, 2, 4, 6, 8, 10, 12, 14], near8 = (i) => (((Math.round(i.pos / 2) * 2) % 16) + 16) % 16;
// 두 비트의 부품 셋. [0] 록, [1] 하우스. 가루 수를 같게 두어(겹쳐 두어) 하나가 다른 하나로 옮겨 가게 한다
const PART = { kick: [['kick', [0, 0, 8, 8]], ['kick', [0, 4, 8, 12]]], acc: [['snare', [4, 12]], ['clap', [4, 12]]], hat: [['closedHat', H8], ['openHat', [2, 2, 6, 6, 10, 10, 14, 14]]] };
const NAME = { kick: ['쿵 두 번', '쿵 네 번'], acc: ['딱 스네어', '짝 박수'], hat: ['츠 고르게', '치이 박 사이'] }, KEYS = ['kick', 'acc', 'hat'], ROCK = { kick: 0, acc: 0, hat: 0 }, HOUSE = { kick: 1, acc: 1, hat: 1 };
const mix = (w, only) => P(Object.fromEntries(KEYS.filter((k) => !only || k === only).map((k) => { const [inst, at] = PART[k][w[k]]; return [inst, k === 'acc' ? { 4: 2, 12: 2 } : at]; })));

// 가루가 원을 따라 미끄러져 옮겨 가는 북. show(부품 상태, 초점)만 부르면 된다
function drum(c, w0, { mid = false } = {}) {
  const { stage } = c, list = KEYS.flatMap((k) => PART[k][0][1].map((_, i) => ({ k, i, id: k + i }))); let w = w0, focus = null, moving = true;
  const aim = (p, snap) => { const [inst, at] = PART[p.k][w[p.k]]; p.inst = inst; p.to = at[p.i]; p.ro = mid && p.k === 'acc' ? .49 : c.INST[inst].lane; if (snap) { p.s = p.to; p.r = p.ro; } };
  const draw = () => { for (const p of list) { const q = stage.at(p.s, p.r), I = c.INST[p.inst]; stage.grains.put(p.id, { x: q.x, y: q.y, r: q.r, s: I.size, a: focus && focus !== p.k ? .1 : 1, color: I.color, shape: I.shape, snap: true }); }
    for (const k of ['kick', 'hat']) { const m = list.filter((p) => p.k === k); stage.poly(k, focus && focus !== k ? null : m.map((p) => p.s), { color: c.INST[m[0].inst].color, r: m[0].r, width: 3, fill: k === 'kick' }); } stage.wakeup(); };
  c.every((t, dt) => { if (!moving) return; moving = false; const q = 1 - Math.exp(-dt * 9); for (const p of list) { p.s += (p.to - p.s) * q; p.r += (p.ro - p.r) * q; if (Math.abs(p.to - p.s) + Math.abs(p.ro - p.r) > .004) moving = true; else { p.s = p.to; p.r = p.ro; } } draw(); });
  list.forEach((p) => aim(p, true)); stage.onfit = draw; draw();
  return { get w() { return w; }, show(v, f = focus) { w = { ...w, ...v }; focus = f; list.forEach((p) => aim(p)); moving = true; }, hit(ev, t) { for (const q of ev.hits) for (const p of list) if (p.inst === q.inst && p.to === ev.step % 16) stage.grains.hit(p.id, .32 + q.vel * .85, t); } };
}
// 귀로만 듣는 어둠. 무엇이 났는지 눈으로 알 수 없게 흰 가루 하나만 둔다
const dim = (c) => { c.stage.free({ light: 'dim' }); c.light('dim'); c.stage.grains.put('me', { x: 0, y: 0, s: .22, a: 1, color: '#E9EAEB', shape: 'disc', snap: true }); };
const ringOf = (p) => (p.r < .35 ? 'kick' : p.r < .62 ? 'acc' : p.r < 1.1 ? 'hat' : null);
const LANES = ['openHat', 'closedHat', 'clap', 'snare', 'kick'];
const parts = (c, w, fn) => { const segs = {}, el = c.h('div.rh-parts', {}, ...KEYS.map((k) => (segs[k] = c.seg([0, 1].map((v) => [v, [c.h('i.rh-t', { style: { background: c.INST[PART[k][v][0]].color } }), NAME[k][v]]]), w[k], (v) => fn(k, v), NAME[k].join(' 또는 '))))); return { el, segs }; };
const head = (c) => c.h('div.rh-head', {}, c.h('span', {}, '록'), c.h('span', {}, '하우스'));

export default {
  id: 'rock-and-house', label: '두 가지 대표 비트: 록 vs 하우스', title: '록과 하우스', minutes: 10,
  goal: '두 비트를 한 가지씩 바꿔 보며 같은 점과 다른 점을 찾아요', motif: { p: { kick: [0, 4, 8, 12], clap: [4, 12], openHat: [2, 6, 10, 14] } },
  tip: '<b>10분.</b> 첫 장면은 발로 바닥을 밟으며 하면 좋아요. 부품을 바꾸는 장면에서는 “느낌을 가장 크게 바꾼 것”을 서로 다르게 골라도 괜찮아요. 까닭을 말하게 해 주세요. 록도 하우스도 곡마다 꼴이 많이 달라요. 여기 나온 것은 그중 대표적인 한 가지예요. 마지막 장면은 더 해 보기예요. 낮은 ‘쿵’은 태블릿 스피커에서 작게 들리니 이어폰이나 칠판 스피커로 들려주세요. 영상에는 앞 광고가 나올 수 있어요.',
  scenes: [
    { id: 'blind', name: '발로 따라가기', enter(c) {
      const { stage } = c, B = { a: ROCK, b: HOUSE }, need = { a: [0, 8], b: [0, 4, 8, 12] }, got = {}, used = new Set(); let bars = 0, D = null; c.bpm = BPM;
      dim(c);
      c.say('낮은 ‘쿵’에만 발을 굴러 보세요', '두 비트가 있어요. 하나씩 틀고, ‘쿵’이 날 때마다 발을 구르듯 화면을 두드려요.');
      const g = c.goals([['a', '‘가’를 틀고, 쿵이 날 때마다 화면을 두드려요'], ['b', '이번에는 ‘나’를 틀고, 쿵이 날 때마다 두드려요'], ['q', '물음에 답해요']]);
      c.add(c.compare(['a', 'b'].map((k) => ({ key: k, t: k === 'a' ? '가' : '나', play: () => ({ pattern: mix(B[k]), bpm: BPM }) })), { swap: 'bar', onpick: (k) => { bars = 0; got[k] = []; used.clear(); msg.textContent = ''; if (D) name(k); } }).el); const msg = c.add(c.p(''));
      const name = (k) => { D.show(B[k]); tag(c, k === 'a' ? 0 : 1); };
      c.tap({ sound: null, mark: false, onTap(i) {
        if (D) return; const k = (c.audio.tag || '').slice(4); if (!k || i.pos == null) { c.toast('먼저 ‘가’를 눌러요'); return; } stage.grains.hit('me', .9, performance.now() / 1000); const at = near8(i), ok = need[k].includes(at), other = at % 8 === 4 ? (k === 'a' ? '딱' : '짝') : '하이햇'; c.pop(ok ? '쿵' : other, .5, 0, { color: '#fff', size: .17 }); if (g.has(k)) return;
        // 하나 틀렸다고 처음부터 다시 하지 않는다. 최근에 두드린 것 대부분이 맞고, 쿵 자리를 모두 두 번씩 짚었으면 됐다
        const id = k + Math.round(i.abs / 2); if (ok && used.has(id)) return; used.add(id); got[k].push(ok ? at : -1); if (!ok) { msg.textContent = at % 8 === 4 ? '방금은 높고 날카로운 소리였어요. 가장 낮은 소리만 따라가요.' : '박과 박 사이를 두드렸어요. 가장 낮은 소리만 따라가요.'; return; }
        const near = got[k].slice(-(need[k].length * 2 + 2)); if (near.filter((x) => x < 0).length > 2 || need[k].some((x) => near.filter((y) => y === x).length < 2)) return; if (k === 'b' && !g.has('a')) { c.toast('‘가’도 따라가 보세요'); return; }
        msg.textContent = ''; g.ok(k); if (k === 'a') { msg.textContent = '좋아요. 이제 ‘나’를 틀고 똑같이 해 보세요.'; } else { c.text('두 비트를 모두 따라갔어요. 발이 몇 번씩 움직였는지 떠올려 보세요.'); c.add(q); }
      } });
      wide(c, () => D);
      c.onbeat = (ev, t) => { if (D) { D.hit(ev, t); return; } if (!ev.loop && !ev.step) used.clear(); /* 비트가 바뀌면 마디를 0부터 다시 센다 */ if (ev.step === 15 && ++bars >= 5) { bars = 2; const k = (c.audio.tag || '').slice(4), h = got[k] || []; if (!g.has(k) && h.length > 3 && need[k].some((x) => !h.includes(x))) msg.textContent = '아직 빠뜨린 쿵이 있어요. 다른 소리와 함께 나는 쿵도 들어 보세요.'; } };
      const q = c.ask({ id: 'count', concept: '듣기', q: '하나, 둘, 셋, 넷을 세는 동안 쿵은 몇 번 났나요?', options: [
        { t: '가는 두 번, 나는 네 번', ok: true, why: '‘가’는 록, ‘나’는 하우스의 대표적인 꼴이에요. 하우스는 박이 뛸 때마다 쿵을 쳐요.' }, { t: '가와 나 모두 네 번', why: '‘가’를 다시 틀어요. 쿵과 쿵 사이에 다른 소리가 끼어 있지 않나요?' }, { t: '가는 네 번, 나는 두 번', why: '한 번씩 다시 틀고, 발이 더 바쁜 쪽을 찾아보세요.' } ], done: () => { if (D) return; stage.ring({ lanes: LANES }); D = drum(c, HOUSE); c.light('lit'); stage.host.classList.remove('tappable'); name((c.audio.tag || '').slice(4) || 'b'); c.say('쿵을 이으면 모양이 달라요', '가와 나를 번갈아 눌러 보세요. 빨간 줄이 어떻게 바뀌나요?'); g.ok('a'); g.ok('b'); g.ok('q'); } });
      if (c.store.q('rock-and-house.count@듣기')?.ok) c.add(q);
    } },

    { id: 'switch', name: '록에서 하우스로', enter(c) {
      const { stage } = c, w = { ...ROCK }, tried = new Set(); let n = 0, last = null;
      stage.ring({ lanes: LANES }); const D = drum(c, w); c.transport({ bpm: BPM, pulse: false, get: () => ({ getPattern: () => mix(w) }) });
      c.say('부품을 하나씩 바꿔 보세요', '지금은 록이에요. 북에서 소리 하나를 누르면 그 소리만 하우스로 바뀌어요. 빠르기는 그대로예요.');
      const g = c.goals([['flip', '듣기를 누르고, 부품 셋을 하나씩 바꿔 들어요 0/3'], ['pick', '느낌을 가장 크게 바꾼 것을 골라요']]);
      const U = parts(c, w, (k, v) => flip(k, v)), msg = c.p(''); c.add(head(c), U.el, msg);
      const SAY = { kick: ['쿵이 다시 두 번이에요. 두 점을 이으면 줄 하나가 돼요.', '쿵이 박마다 와요. 줄 하나가 정사각형으로 벌어졌어요. 빠르기는 그대로예요.'], acc: ['다시 드럼으로 치는 ‘딱’이에요.', '‘딱’이 손뼉 소리 ‘짝’으로 바뀌었어요. 어느 박에서 나는지도 들어 보세요.'], hat: ['하이햇이 다시 한 바퀴를 고르게 채워요.', '박과 박 사이에서만 ‘치이’ 하고 열려요. 쿵의 정사각형을 비스듬히 돌린 모양이에요.'] };
      const flip = (k, v = 1 - w[k]) => { if (v === w[k]) return; w[k] = v; U.segs[k].set(v); D.show(w); n = 0; last = k; msg.textContent = SAY[k][v]; if (!c.audio.playing) { c.audio.unlock().then((ok) => ok && !c.dead && c.audio.hit(PART[k][v][0])); if (!g.has('flip')) c.toast('듣기를 누르고 바꾸면 차이가 바로 들려요'); } };
      stage.host.classList.add('tappable'); stage.onpointer = (type, p, e) => { const k = type === 'down' && ringOf(p); if (k) { e.preventDefault(); flip(k); } };
      c.onbeat = (ev, t) => { D.hit(ev, t); if (++n < 16 || !last || !w[last] || g.has('flip')) return; tried.add(last); if (tried.size < 3) { g.text('flip', `부품을 하나씩 바꿔 들어요 ${tried.size}/3`); return; } g.ok('flip'); c.say(KEYS.every((k) => w[k]) ? '록이 하우스가 됐어요' : '세 부품을 모두 바꿔 봤어요', '되돌렸다가 다시 바꾸면서 들어 보세요. 부품 하나로 느낌이 가장 크게 달라진 때는 언제였나요?'); c.reveal(c.add(ask)); };
      const said = c.p(''), choose = (k) => { c.keep('pick', k); said.innerHTML = '정답은 없어요. 왜 그렇게 느꼈는지 옆 사람과 견주어 보세요.'; g.ok('pick'); }, mine = c.mem('pick', null);
      const ask = c.h('div.rh-pick', {}, c.p('<b>느낌을 가장 크게 바꾼 것은?</b>'), c.seg([['kick', '쿵의 수'], ['acc', '딱과 짝'], ['hat', '하이햇 자리']], mine, choose, '느낌을 가장 크게 바꾼 것'), said);
    } },

    { id: 'sort', name: '같다, 다르다', enter(c) {
      const { stage } = c, heard = {}, both = new Set(); let solo = null, from = -1; stage.ring({ lanes: LANES }); const D = drum(c, ROCK, { mid: true }); // 딱과 짝을 같은 고리에 놓아 자리만 견주게 한다
      const two = () => { const a = mix(ROCK, solo), b = mix(HOUSE, solo); return Object.fromEntries(LANES.map((k) => [k, [...a[k], ...b[k]]])); };
      c.transport({ bpm: BPM, get: () => ({ getPattern: two, steps: 32 }) }); tag(c, 0);
      c.say('무엇이 그대로일까요?', '록 한 마디, 하우스 한 마디가 번갈아 나와요. 북의 고리를 누르면 그 소리만 남아요. 움직이지 않는 자리를 찾아보세요.');
      const g = c.goals([['sort', '듣기를 누르고, 소리마다 자리가 같은지 골라요 0/3'], ['q', '물음에 답해요']]), rows = {}, right = { kick: 0, acc: 1, hat: 0 }, tries = {};
      const TXT = { kick: ['쿵', '하우스에는 둘째 박과 넷째 박에도 쿵이 있어요.', '록과 하우스에서 쿵이 몇 번씩 나는지 세어 보세요.', '북을 보세요. 하우스 차례가 되면 쿵이 둘째 박과 넷째 박에도 생겨요.'], acc: ['딱·짝', '소리는 다르지만 둘 다 둘째 박과 넷째 박이에요.', '소리의 이름이 아니라, 몇째 박에서 나는지 들어 보세요.', '북을 보세요. 록과 하우스가 바뀌어도 가루가 놓인 박은 그대로예요.'], hat: ['츠·치이', '록은 고르게 채우고, 하우스는 박과 박 사이에서만 열려요.', '하우스 차례에 큰 나사 위에서도 소리가 나는지 들어 보세요.', '북을 보세요. 하우스 차례가 되면 박 위의 하이햇이 사라져요.'] };
      const focus = (k) => { solo = solo === k ? null : k; both.clear(); from = -1; D.show({}, solo); for (const x of KEYS) rows[x].b.setAttribute('aria-pressed', String(x === solo)); if (!c.audio.playing) c.audio.unlock().then((ok) => ok && !c.dead && c.start()); };
      const judge = (k, v) => { const r = rows[k]; if (!heard[k]) { r.seg.set(null); if (solo !== k) focus(k); c.toast('록과 하우스에서 이 소리를 한 마디씩 들어 보고 골라요'); return; } if (r.ok) { r.seg.set(right[k]); return; } const ok = v === right[k]; c.store.answer(`rock-and-house.sort-${k}@장르`, ok); tries[k] = (tries[k] || 0) + 1; r.p.dataset.r = ok ? 'ok' : 'no'; r.p.textContent = ok ? TXT[k][1] : TXT[k][Math.min(3, 1 + tries[k])]; if (!ok) { r.seg.set(null); if (solo !== k) focus(k); return; }
        r.ok = true; const left = KEYS.filter((x) => !rows[x].ok).length; if (left) { g.text('sort', `소리마다 자리가 같은지 골라요 ${3 - left}/3`); return; } g.ok('sort'); if (see) see.remove(); if (solo) focus(solo); c.add(q); };
      for (const k of KEYS) { const p = c.p(''), b = c.btn([c.h('i.rh-t', { style: { background: c.INST[PART[k][0][0]].color } }), TXT[k][0]], () => focus(k), { pressed: false, aria: `${TXT[k][0]} 소리만 듣기` }), seg = c.seg([[1, '자리가 같다'], [0, '다르다']], null, (v) => judge(k, v), TXT[k][0]); rows[k] = { b, seg, p }; c.add(c.h('div.rh-row', {}, b, seg, p)); }
      let see = null; if (c.teacher) c.add(see = c.row(c.h('button.see', { type: 'button', on: { click: (e) => { e.currentTarget.remove(); for (const k of KEYS) if (!rows[k].ok) { heard[k] = true; rows[k].seg.set(right[k]); judge(k, right[k]); } } } }, '답 보기')));
      stage.host.classList.add('tappable'); stage.onpointer = (type, p, e) => { const k = type === 'down' && ringOf(p); if (k) { e.preventDefault(); focus(k); } };
      c.onbeat = (ev, t) => { D.hit(ev, t); if (ev.step % 16 === 15) { const h = ev.step === 15; D.show(h ? HOUSE : ROCK); tag(c, h ? 1 : 0); } const h = ev.step >> 4; if (ev.step % 16 === 0) from = h; if (ev.step % 16 === 15 && from === h && solo) { both.add(h); if (both.size > 1) heard[solo] = true; } }; // 록 한 마디와 하우스 한 마디를 모두 처음부터 끝까지 들어야 고를 수 있다
      const q = c.ask({ id: 'both', concept: '백비트', q: '“하우스에는 백비트가 없다.” 이 말은 맞을까요?', options: [
        { t: '맞다. 스네어가 아니라 박수니까', why: '백비트는 악기 이름이 아니에요. 어느 박을 세게 치는지를 가리키는 말이에요.' }, { t: '맞다. 쿵이 박마다 나니까', why: '쿵이 늘어도 ‘짝’은 사라지지 않았어요. ‘딱·짝’만 눌러 다시 들어 보세요.', act: () => { if (solo !== 'acc') focus('acc'); } },
        { t: '아니다. 둘째 박과 넷째 박을 똑같이 세게 친다', ok: true, why: '두 비트는 쿵과 하이햇이 다르지만 [[백비트]]는 같이 써요. 그래서 몇 칸만 바꿔도 서로 바뀔 수 있었어요.' } ], done: () => g.ok('q') });
    } },

    { id: 'mystery', name: '수수께끼 비트', enter(c) {
      const { stage } = c, W = { kick: 1, acc: 0, hat: 0 }, my = { kick: null, acc: null, hat: null }, tries = {}, DISCO = P({ kick: [0, 4, 8, 12], snare: { 4: 2, 12: 2 }, openHat: [2, 6, 10, 14], closedHat: Object.fromEntries([0, 1, 3, 4, 5, 7, 8, 9, 11, 12, 13, 15].map((i) => [i, 3])) }); let n = 0, D = null, whole = false; dim(c);
      const g = c.goals([['parts', '수수께끼 비트를 듣고, 부품 셋을 골라요'], ['last', '마지막 비트를 듣고 어느 쪽에 가까운지 골라요']]);
      c.say('어느 쪽 부품일까요?', '두 비트의 부품을 섞어 만든 비트예요. 귀로 듣고 똑같이 맞춰 보세요.');
      const full = () => KEYS.every((k) => my[k] != null), cmp = c.compare([{ key: 'q', t: '수수께끼 비트', play: () => ({ pattern: mix(W), bpm: BPM }) }, { key: 'me', t: '내가 고른 비트', play: () => ({ getPattern: () => P(Object.assign({}, ...KEYS.filter((k) => my[k] != null).map((k) => ({ [PART[k][my[k]][0]]: k === 'acc' ? { 4: 2, 12: 2 } : PART[k][my[k]][1] })))), bpm: BPM }) }], { swap: 'bar', onpick: (k) => { if (k === 'me' && KEYS.every((x) => my[x] == null)) c.toast('아래에서 부품을 먼저 골라요'); } });
      const U = parts(c, my, (k, v) => { my[k] = v; ok.disabled = !full(); if (!c.audio.playing) cmp.pick('me'); }), // 고르면 바로 들린다(수수께끼 비트가 나오는 동안에는 그대로 둔다)
        msg = c.p(''), ok = c.btn('두 비트가 똑같아요', () => check(), { primary: true }); ok.disabled = true; const box = c.h('div.rh-parts', {}, cmp.el, head(c), U.el, ok, msg); c.add(box);
      const HINT = { kick: ['쿵에만 발을 굴러 보세요. 두 비트에서 발이 똑같이 움직이나요?', '하나-둘-셋-넷을 세는 동안 수수께끼 비트의 쿵은 박마다 나요.'], acc: ['날카로운 소리만 견주어 보세요. 북을 치는 소리인가요, 손뼉 소리인가요?', '손뼉보다 짧고 단단한 소리예요. 북을 치는 ‘딱’이에요.'], hat: ['얇은 쇳소리만 견주어 보세요. 박 위에서도 나나요, 사이에서만 나나요?', '짧은 ‘츠’가 박 위와 사이를 모두 채우고 있어요.'] };
      const check = () => { if (!cmp.heard.has('q')) { c.toast('수수께끼 비트를 먼저 들어 보세요'); return; } const bad = KEYS.find((k) => my[k] !== W[k]); c.store.answer('rock-and-house.parts@듣기', !bad); if (!bad) { open(); return; } tries[bad] = (tries[bad] || 0) + 1; msg.innerHTML = `<b>아직 다른 소리가 있어요.</b> ${HINT[bad][Math.min(1, tries[bad] - 1)]}`; };
      const open = () => { box.remove(); stage.ring({ lanes: LANES }); D = drum(c, W); c.light('lit'); c.transport({ bpm: BPM, get: () => ({ pattern: mix(W) }) }); g.ok('parts'); c.say('쿵은 하우스에서, 나머지는 록에서 왔어요', '정사각형으로 놓인 쿵에 ‘딱’과 ‘츠’가 얹혔죠? 비트는 이렇게 부품을 섞어 새로 만들 수 있어요.'); c.add(more); };
      const more = c.btn('마지막 비트', () => { more.remove(); c.audio.stop(); D = null; last(); }, { primary: true });
      if (c.teacher) box.append(c.h('button.see', { type: 'button', on: { click: () => { KEYS.forEach((k) => { my[k] = W[k]; U.segs[k].set(W[k]); }); open(); } } }, '답 보기'));
      const last = () => { n = 0; whole = false; dim(c); c.transport({ bpm: 114, get: () => ({ pattern: DISCO }) }); c.say('처음 듣는 비트예요', '듣기를 누르고, 록과 하우스 가운데 어느 쪽에 더 가까운지 귀로 가려 보세요.');
        c.add(c.ask({ id: 'near', concept: '장르', q: '어느 쪽에 더 가깝고, 까닭은 무엇인가요?', before: () => whole || (c.toast('먼저 듣기를 눌러 한 마디를 끝까지 들어요'), false), options: [
          { t: '하우스. 쿵이 박마다 나고 그 사이에서 ‘치이’가 열린다', ok: true, why: '박마다 밟는 쿵은 1970년대 디스코에서 크고 또렷해졌고, 하우스가 이어받았어요.' }, { t: '록. 스네어 ‘딱’이 들린다', why: '‘딱’이 들리는 건 맞아요. 그런데 쿵은 한 마디에 몇 번 나나요? 발로 따라가 보세요.' }, { t: '하우스. 박이 훨씬 빠르다', why: '빠르기는 앞에서 들은 비트들과 비슷해요. 쿵과 하이햇이 어디에서 나는지 들어 보세요.' } ],
          done: () => { stage.ring({ lanes: ['openHat', 'closedHat', 'snare', 'kick'] }); stage.pattern(DISCO); const f = () => { stage.poly('kick', [0, 4, 8, 12], { color: c.INST.kick.color, r: .27, width: 3 }); stage.poly('hat', [2, 6, 10, 14], { color: c.INST.openHat.color, r: .835, width: 3, fill: false }); }; stage.onfit = f; f(); c.light('lit'); c.say('이 비트의 이름은 디스코예요', '쿵은 정사각형으로, ‘치이’는 그 사이에 놓였어요. 북을 보면서 한 번 더 들어 보세요.'); g.ok('last'); c.add(c.fold('박마다 밟는 쿵은 디스코가 처음일까요?', c.p('더 오래됐어요. 1940년대에 비밥이라는 재즈가 나오기 전에도, 재즈 드러머들은 쿵을 박마다 여리게 밟았어요.'))); } })); };
      c.onbeat = (ev, t) => { if (!ev.loop && !ev.step) n = 0; if (++n >= 16) whole = true; if (D) D.hit(ev, t); else if (ev.hits.length) stage.grains.hit('me', .6, t); };
      if (c.store.q('rock-and-house.near@장르')?.ok) { box.remove(); g.ok('parts'); last(); }
    } },
    { id: 'song', name: '진짜 노래에서', extra: true, enter(c) {
      // 두 노래의 ‘쿵’을 두드리면 두드린 자리가 한 북 위에 모인다. 안쪽 고리는 록, 바깥 고리는 하우스. 첫 박의 시각과 빠르기는 곡을 재어 얻은 값이다
      const { stage } = c, RED = c.INST.kick.color, KICK4 = P({ clap: [4, 12], openHat: [2, 6, 10, 14] }), long = Object.fromEntries(['kick', 'clap', 'openHat'].map((k) => [k, Array.from({ length: 256 }, (_, i) => (k === 'kick' ? (i >= 48 && i % 4 === 0 ? 1 : 0) : KICK4[k][i % 16]))]));
      const R = [ { key: 'rock', name: 'Back In Black', at: [0, 2], r: .36, need: 8, o: { id: 'pAgnJDJN4VA', t0: 5.78, bpm: 91.7, start: 1, end: 26, title: 'Back In Black', by: 'AC/DC (1980)', pattern: P({ kick: [0, 8], snare: { 4: 2, 12: 2 }, closedHat: H8 }) } },
        { key: 'house', name: '4 Walls', at: [0, 1, 2, 3], r: .68, need: 12, o: { id: '4j7Umwfx60Q', t0: 30.81, bpm: 126, start: 24, end: 45, title: '4 Walls', by: '에프엑스 (2015)', from: -14, pattern: long, steps: 256, lead: 12, loops: 1 } } ];
      let i = 0, n = 0, S = null, skip = null, extra = 0, open = [false, false], hush = null, view = null; const got = [[], []], NAMES = R.map((r) => r.name), msg = c.p('');
      stage.ring({ lanes: [], needle: false }); c.auto = false; tag(c, 0, NAMES); const g = c.goals([['rock', '영상을 틀고, 드럼의 낮은 ‘쿵’이 날 때마다 북을 두드려요'], ['house', '‘다음 노래’를 눌러요'], ['q', '물음에 답해요']]);
      const rings = stage.layer(), spot = (v) => v.s ?? S.spot(v.q);
      const draw = (hit) => { rings.replaceChildren(); R.forEach((r, j) => { const dim = j !== i; svgEl('circle', { cx: stage.cx, cy: stage.cy, r: r.r * stage.U, class: 'rh-orbit' + (dim ? ' off' : '') }, rings); got[j].forEach((v) => { const p = stage.at(spot(v), r.r + (v.n % 4 - 1.5) * .03); stage.grains.put('me' + v.n, { x: p.x, y: p.y, s: .03, a: dim ? .25 : 1, color: '#23262E', shape: 'dot', snap: v.n === hit }); });
        if (!open[j]) return; for (const b of r.at) { const p = stage.at(b * 4, r.r); stage.grains.put(r.key + b, { x: p.x, y: p.y, s: .08, a: dim ? .3 : 1, color: RED, shape: 'disc' }); } const y = stage.poly(r.key, r.at.map((b) => b * 4), { color: RED, r: r.r, width: 4, fill: j === 1 }); y.style.strokeOpacity = dim ? .3 : 1; }); stage.wakeup(); }; stage.onfit = () => draw();
      const drop = (j) => { got[j].forEach((v) => stage.grains.drop('me' + v.n)); got[j] = []; };
      const HINT = { rock: ['지금은 높은 ‘딱’을 따라가고 있어요. 그보다 낮은 소리를 찾아요.', '박마다 두드리고 있어요. ‘쿵’은 그보다 적게 나요.', '여러 소리가 섞여 들리죠? 드럼에서 가장 낮은 소리 하나만 골라요.'], house: ['그 사이에도 같은 소리가 또 나요. 더 이어서 두드려 보세요.', '박과 박 사이를 두드리고 있어요. 더 낮은 소리를 찾아요.', '새로 들어온 소리만 골라요. 몸으로 느껴질 만큼 낮은 소리예요.'] };
      const judge = () => { const r = R[i], L = got[i].slice(-r.need), b = L.map((v) => S.beat(v.q)), cnt = [0, 1, 2, 3].map((x) => b.filter((y) => y === x).length), need = r.at.length > 2 ? 2 : 3, tell = (m) => { c.set(msg, m); g.text(r.key, `${i ? '새로 들어온 소리' : '낮은 ‘쿵’'}에만 두드려요${m ? '' : ` ${Math.min(L.length, r.need - 1)}/${r.need}`}`); }; if (L.length < 6) { tell(msg.textContent); return; } // 도움말이 떠 있을 때는 수를 보이지 않는다(다 채운 것처럼 보여서)
        if (S.steady() && L.length >= r.need && r.at.every((x) => cnt[x] >= need) && r.at.reduce((a, x) => a + cnt[x], 0) >= r.need - 1) { c.set(msg, ''); got[i].splice(0, got[i].length - r.need).forEach((v) => stage.grains.drop('me' + v.n)); ok(); return; }
        const last = b.slice(-6), odd = last.filter((x) => x % 2).length; if (!S.steady()) tell(HINT[r.key][i ? 1 : 2]); else if (!i) tell(odd > 4 ? HINT.rock[0] : odd > 1 ? HINT.rock[1] : cnt[0] < 2 || cnt[2] < 2 ? '한 마디에 한 번만 두드리고 있어요. ‘쿵’이 한 번 더 나요.' : ''); else tell(odd < 2 || odd > 4 ? HINT.house[0] : ''); };
      const seal = (j) => got[j].forEach((v) => { v.s ??= +S.spot(v.q).toFixed(2); });
      const ok = () => { const r = R[i]; seal(i); if (skip) skip.remove(); g.ok(r.key); if (!i) { open[0] = true; draw(); c.say('‘쿵’이 첫째 박과 셋째 박에 모였어요', `${got[0].length ? '검은 점이 내가 두드린 자리예요. 이으면' : '빨간 가루가 노래에서 재어 찾은 자리예요. 이으면'} 줄 하나가 돼요. 이제 다른 노래로 가 볼까요?`); c.add(go); } else { c.say('새 소리는 무엇이었나요?', '한 번 더 들어 봐도 좋아요. 새 소리는 한 마디에 몇 번 나나요?'); c.add(q); } };
      const go = c.btn('다음 노래', () => { go.remove(); play(1); if (stacked()) scrollTo(0, 0); }, { primary: true });
      // 노래를 바꾼다. 이미 푼 노래는 다시 틀면 북이 함께 뛴다
      const play = (j) => { i = j; if (S) S.film.stop(); if (hush) hush(); view && view.remove(); c.audio.stop(); const r = R[j]; tag(c, j, NAMES); c.set(msg, '');
        S = follow(c, { ...r.o, onswap: () => { if (!open[j] && !g.has(r.key)) drop(j); }, ontime: () => { again.hidden = true; }, onend: () => { again.hidden = false; if (!g.has(r.key) && ++tries > 1) skip.hidden = false; } }); let tries = 0;
        const only = c.spare(S.film, S.alt('영상이 안 열리면 비트로 하기', 'rh-low')), again = c.btn('처음부터 다시 듣기', () => S.film.play()); skip = c.btn('두드리지 않고 넘어가기', () => { drop(i); c.set(msg, ''); ok(); }, { cls: 'rh-low' }); again.hidden = skip.hidden = true;
        hush = S.run((s, b, t) => { if (!open[j] || s % 4 || (j && b < -.1)) return; const k = s / 4; if (r.at.includes(k)) stage.grains.hit(r.key + k, .9, t); }, () => open[j]); draw(); if (j) g.text('house', '영상을 틀고, 새로 들어온 소리가 날 때마다 두드려요');
        view = c.h('div.rh-song', {}, S.film.el, msg, again, only, skip); if (seg.isConnected) seg.after(view); else c.app.el.panel.prepend(view);
        if (!g.has(r.key)) c.say(...(j ? ['노래 가운데서 새 소리를 찾아요', '에프엑스의 〈4 Walls〉예요. 먼저 듣기만 해요. 조금 지나 새 소리가 들어오면 그 소리마다 두드려요.'] : ['‘쿵’만 따라 두드려 보세요', 'AC/DC의 〈Back In Black〉이에요. 처음 몇 초는 박만 세어 줘요. 드럼이 들어오면 낮은 ‘쿵’에만 북을 두드려요.'])); };
      const seg = c.seg(R.map((r, j) => [j, r.name]), 1, (j) => play(j), '노래 고르기');
      c.tap({ sound: 'rim', vel: .4, mark: false, onTap(e) { const r = R[i]; if (open[i] || g.has(r.key)) return; const t = S.hear(e.e); if (t == null) { c.toast(S.film.playing || S.film.coming ? '노래가 나오면 두드려요' : '먼저 영상을 틀어요'); return; } if (i && t < -.6) { S.forget(); c.set(msg, '아직이에요. 지금은 어떤 소리들이 나는지 듣기만 해요.'); return; } got[i].push({ q: t, n: ++n }); if (got[i].length > r.need + 4) stage.grains.drop('me' + got[i].shift().n); draw(n); stage.grains.hit('me' + n, .7, performance.now() / 1000); if (got[i].length > r.need && skip.hidden && ++extra > 20) skip.hidden = false; judge(); } });
      const q = c.ask({ id: 'song', concept: '장르', q: '〈4 Walls〉에서 도중에 새로 들어온 소리는 무엇인가요?', options: [
        { t: '둘째 박과 넷째 박의 손뼉 ‘짝’', why: '다시 들려줄게요. 도중에 들어온 새 소리는 한 마디에 두 번뿐인가요?', act: () => S.replay(28) }, { t: '박과 박 사이의 ‘치이’', why: '두드린 점을 보세요. 큰 나사 위에 모였나요, 그 사이에 모였나요?', act: () => S.replay(28) }, { t: '박마다 나는 낮은 ‘쿵’', ok: true, why: '이 ‘쿵’이 들어오면 발이 박마다 움직여요. 〈Back In Black〉에서는 같은 네 박에 ‘쿵’이 두 번이었어요.' } ],
        done: () => { if (open[1]) return; const old = c.mem('song', null); if (old && !n) old.forEach((l, j) => { got[j] = l.map((s) => ({ s, n: ++n })); }); else { seal(i); if (n) c.keep('song', got.map((l) => l.map((v) => v.s))); } open = [true, true]; go.remove(); for (const r of R) g.ok(r.key); view.before(seg); if (i !== 1) play(1); draw(); c.say('줄 하나와 정사각형', '안쪽은 〈Back In Black〉, 바깥쪽은 〈4 Walls〉예요. 노래를 골라 다시 틀면 북이 함께 뛰어요.'); g.ok('q'); } });
      play(0); if (c.store.q('rock-and-house.song@장르')?.ok) c.add(q);
    } },
  ],
};
// 지금 나오는 쪽 이름을 북 왼쪽 위에
function tag(c, i, names = ['록', '하우스']) { let e = c.stage.on.querySelector('.rh-tag'); if (!e) { e = c.h('div.rh-tag', {}, ...names.map((t) => c.h('b', {}, t))); c.stage.on.append(e); } [...e.children].forEach((b, k) => b.classList.toggle('on', k === i)); }
