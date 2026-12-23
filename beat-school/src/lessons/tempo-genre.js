import { P } from '../inst.js';
import { svgEl } from '../stage.js';
import { clamp, stacked } from '../util.js';
import { filmTop, zoom } from './tempo.js';
const E8 = [0, 2, 4, 6, 8, 10, 12, 14], OFF = [2, 6, 10, 14], LATE = { swing: .5, swingUnit: 16 }; // LATE: 뒤 칸이 조금 늦는 힙합의 스윙(58%)
// lo~hi: 자주 쓰이는 빠르기, row: 지도에서 놓이는 줄
const G = {
  hiphop: { t: '힙합', lo: 60, hi: 100, rep: 88, row: 0, kit: 'studio', more: LATE, p: P({ kick: [0, 7, 10], snare: [4, 12], closedHat: E8 }), key: '묵직한 ‘쿵’ 뒤에 ‘딱’. 뒤쪽 ‘쿵’이 제자리에서 살짝 비켜나요.' },
  reggaeton: { t: '레게톤', lo: 90, hi: 100, rep: 95, row: 1, kit: 'electro', p: P({ kick: [0, 4, 8, 12], snare: [3, 6, 11, 14], closedHat: E8 }), key: '‘쿵’은 네 박 모두, ‘딱’은 박에서 비켜난 자리에 와요.' },
  house: { t: '하우스', lo: 115, hi: 130, rep: 124, row: 0, kit: 'electro', p: P({ kick: [0, 4, 8, 12], clap: [4, 12], openHat: OFF }), key: '네 박 모두 ‘쿵’, 박과 박 사이마다 ‘치이’.' },
  disco: { t: '디스코', lo: 110, hi: 130, rep: 114, row: 1, kit: 'studio', p: P({ kick: [0, 4, 8, 12], snare: [4, 12], closedHat: [0, 1, 3, 4, 5, 7, 8, 9, 11, 12, 13, 15], openHat: OFF }), key: '네 박 모두 ‘쿵’, 촘촘한 ‘츠’ 사이로 ‘치이’가 열려요.' },
  dnb: { t: '드럼앤베이스', lo: 160, hi: 180, rep: 174, row: 0, kit: 'studio', p: P({ kick: [0, 10], snare: [4, 12], closedHat: E8 }), key: '아주 빠르고, 두 번째 ‘쿵’이 셋째 박보다 반 박 늦어요.' },
};
const IDS = Object.keys(G), LO = 60, HI = 180, pct = (v) => (v - LO) / (HI - LO) * 100;

export default {
  id: 'tempo-genre', label: '빠르기에 따라 달라지는 음악 장르', title: '템포와 장르', minutes: 8,
  goal: '무늬와 빠르기를 따로 바꿔 장르의 느낌을 찾아요', motif: { p: { kick: [0, 4, 8, 12], clap: [4, 12], openHat: OFF } },
  tip: '<b>8분.</b> 장르는 빠르기 하나로 정해지지 않아요. 둘째 장면에서는 듣기 전에 꼭 예상을 먼저 고르게 해 주세요. ‘숫자는 그대로인데’는 시간이 남을 때 하는 ‘더 해 보기’예요. 느껴지는 빠르기는 사람마다 달라서 옆 친구와 다르게 두드려도 괜찮아요. 지도의 범위는 “자주 쓰이는 빠르기”이고, 벗어나는 곡도 많아요. 마지막 ‘노래를 지도에 올리기’도 더 해 보기예요. 〈Right Now〉를 86으로 두드린 친구와 172로 두드린 친구가 함께 나오면, 둘 다 맞게 센 것이라고 짚어 주세요.',
  scenes: [
    { id: 'map', name: '빠르기 지도', enter(c) {
      const { stage, h } = c, found = new Set(['hiphop']), heard = new Set(); let cur = 'hiphop', bpm = 70, run = 0; stage.ring(); stage.pattern(G[cur].p); stage.ball({ group: 4 });
      c.say('바늘을 끌어 장르를 찾아보세요', '회색 띠마다 장르가 하나씩 숨어 있어요. 띠가 놓인 곳이 그 장르가 자주 쓰는 빠르기예요.');
      const g = c.goals([['find', '아래 바늘을 끌어 장르가 둘 겹치는 자리를 찾아요'], ['both', '바늘은 그대로 두고 겹친 장르를 번갈아 들어요'], ['q', '물음에 답해요']]), now = c.p('', 'big'), key = c.p('');
      const at = () => IDS.filter((k) => bpm >= G[k].lo && bpm <= G[k].hi), bs = {}, out = h('output', {}), needle = h('div.tg-needle', {}, out), field = h('div.tg-field');
      const map = h('div.tg-map', { role: 'group', 'aria-label': '빠르기 지도' }, field, h('div.tg-ax', { 'aria-hidden': 'true' }, ...[60, 80, 100, 120, 140, 160, 180].map((v) => h('i', { style: { left: pct(v) + '%' } }, v))));
      for (const k of IDS) { bs[k] = h('button.tg-band', { type: 'button', style: { left: pct(G[k].lo) + '%', width: (G[k].hi - G[k].lo) / (HI - LO) * 100 + '%', '--row': G[k].row }, on: { click: () => { if (moved) return; if (!at().includes(k)) go(G[k].rep); pick(k); } } }, h('b'), h('i', { 'aria-hidden': 'true' })); field.append(bs[k]); } field.append(needle);
      const paint = () => { const on = at(); on.forEach((k) => found.add(k)); needle.style.left = pct(bpm) + '%'; out.textContent = `${bpm} BPM`; for (const k of IDS) { const b = bs[k], show = found.has(k), hit = on.includes(k); b.firstChild.textContent = show ? (hit ? '▶ ' : '') + G[k].t : '?'; b.dataset.on = hit ? '1' : '0'; b.setAttribute('aria-pressed', String(k === cur)); b.setAttribute('aria-label', show ? `${G[k].t} ${G[k].lo}~${G[k].hi} BPM` : '아직 찾지 못한 장르'); }
        now.textContent = on.length ? `지금 빠르기에서는 ${on.map((k) => G[k].t).join(', ')}` : '이 빠르기에 놓인 띠는 없어요'; key.textContent = `${G[cur].t}: ${G[cur].key}`; };
      const go = (v) => { v = clamp(Math.round(v), LO, HI); if (v === bpm) return; bpm = v; c.setBpm(bpm); heard.clear(); run = 0; const on = at(); if (on.length && !on.includes(cur)) swap(on[0]); paint(); };
      const swap = (k) => { cur = k; run = 0; stage.pattern(G[k].p); if (c.audio.playing) c.start({ at: 'step' }); };
      const pick = async (k) => { swap(k); paint(); if (!c.audio.playing && await c.audio.unlock() && !c.dead) c.start(); };
      let down = null, moved = false; const X = (e) => { const r = field.getBoundingClientRect(); return LO + (e.clientX - r.left) / r.width * (HI - LO); };
      map.addEventListener('pointerdown', (e) => { down = { x: e.clientX, d: e.target.closest('.tg-needle') ? bpm - X(e) : 0 }; moved = false; });
      map.addEventListener('pointermove', (e) => { if (!down) return; if (!moved && Math.abs(e.clientX - down.x) < 7) return; if (!moved) { moved = true; try { map.setPointerCapture(e.pointerId); } catch { /* 옛 기기 */ } } go(X(e) + down.d); });
      const up = (e) => { if (!down) return; if (!moved && !e.target.closest('.tg-band,.tg-needle') && e.type === 'pointerup') go(X(e)); down = null; if (at().length > 1 && g.ok('find')) c.text('찾았어요. 바늘은 그대로 두고, ▶가 붙은 이름을 번갈아 눌러 들어 보세요.'); setTimeout(() => { moved = false; }, 0); }; map.addEventListener('pointerup', up); map.addEventListener('pointercancel', up);
      needle.tabIndex = 0; needle.setAttribute('role', 'slider'); needle.setAttribute('aria-label', '빠르기 바늘'); needle.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]; if (d) { e.preventDefault(); go(bpm + d); if (at().length > 1) g.ok('find'); } });
      c.under(map, c.p('자주 쓰이는 빠르기를 모은 지도예요. 벗어나는 곡도 많고, 디스코의 범위는 대략이에요.', 'hint')); c.add(now, key); c.transport({ bpm, get: () => ({ pattern: G[cur].p, bpm, kit: G[cur].kit, ...G[cur].more }) }); paint();
      c.onbeat = () => { if (++run < 18 || heard.has(cur)) return; heard.add(cur); if (g.has('find') && heard.size > 1 && g.ok('both')) { now.hidden = key.hidden = true; c.add(q); } };
      const q = c.ask({ id: 'overlap', concept: '장르', q: '빠르기가 똑같은데 왜 다른 장르로 들릴까요?', options: [{ t: '한쪽이 사실은 조금 더 빨라서', why: '바늘은 한자리에 있었어요. 두 장르를 똑같은 BPM으로 틀었어요.' }, { t: '한쪽 소리가 더 커서', why: '크기를 맞춰도 다르게 들려요. 북 위에서 가루가 놓인 자리를 견줘 보세요.' }, { t: '무늬와 드럼 소리가 달라서', ok: true, why: '소리가 놓인 자리도, 드럼의 소리도 달라요. 빠르기는 장르를 알아보는 여러 단서 가운데 하나예요.' }], done: () => g.ok('q') });
    } },

    { id: 'swap', name: '무늬와 빠르기 바꿔 끼우기', enter(c) {
      const { stage, h } = c, PAT = { h: ['힙합', G.hiphop], u: ['하우스', G.house] }, cells = [['h', 88], ['h', 124], ['u', 88], ['u', 124]], own = new Set(); stage.ring(); stage.pattern(G.hiphop.p); stage.ball({ group: 4 });
      c.say('하우스를 느리게 틀면 힙합이 될까요?', '먼저 원래 짝 두 개를 들어요. 드럼은 네 칸 모두 똑같은 것을 써요.');
      const g = c.goals([['own', '열려 있는 두 칸을 한 마디씩 들어요 0/2'], ['guess', '하우스 무늬를 88로 늦추면 어떨지 예상해요'], ['four', '새로 열린 두 칸도 한 마디씩 들어요 0/2'], ['q', '물음에 답해요']]);
      const cmp = c.compare(cells.map(([k, v]) => ({ key: k + v, t: `${PAT[k][0]} 무늬`, sub: `${v} BPM`, need: 18, play: () => { stage.pattern(PAT[k][1].p); return { pattern: PAT[k][1].p, bpm: v, kit: 'studio', ...PAT[k][1].more }; }, onheard: () => { own.add(k + v); if (g.has('own')) g.text('four', `새로 열린 두 칸도 한 마디씩 들어요 ${own.size - 2}/2`); else if (own.size < 2) g.text('own', '열려 있는 두 칸을 한 마디씩 들어요 1/2'); else { g.ok('own'); c.reveal(c.add(guess)); } } })), { need: () => { g.ok('four'); told.remove(); c.add(q, q.solved() ? fold : null); } });
      const [, b2, b3] = cmp.el.children; b2.disabled = b3.disabled = true; cmp.el.classList.add('tg-pad'); c.add(cmp.el);
      const told = c.p(''), guess = h('div.tg-guess', {}, c.p('하우스 무늬를 88 BPM으로 늦추면?', 'big'), c.row(...['힙합이 된다', '하우스 느낌이 남는다', '모르겠어요'].map((t) => c.btn(t, () => { c.keep('guess', t); g.ok('guess'); guess.remove(); b2.disabled = b3.disabled = false; c.set(told, `예상: ${t}. 이제 직접 들어 보세요.`); c.add(told); }))));
      const q = c.ask({ id: 'm11', concept: '장르', q: '하우스 무늬를 88로 늦췄더니 어떻게 들렸나요?', options: [
        { t: '느려졌지만 하우스의 무늬가 남아 있다', ok: true, why: '박마다 오는 ‘쿵’과 박 사이의 ‘치이’가 그대로라서예요. 장르의 느낌은 무늬와 빠르기, 드럼 소리가 함께 만들어요.' },
        { t: '무늬도 힙합처럼 바뀌었다', why: '힙합 88과 번갈아 들어 보세요. 북 위에서 ‘쿵’이 놓인 자리가 같은가요?', act: () => cmp.pick('h88') },
        { t: '빠르기를 바꿔도 느낌은 똑같다', why: '하우스 124와 번갈아 들어 보세요. 고개를 끄덕이는 빠르기도 똑같은가요?', act: () => cmp.pick('u124') }], done: () => { g.ok('q'); if (q.isConnected) c.add(fold); } });
      const fold = c.fold('늦춘 하우스에서 태어난 장르', c.p('하우스를 128에서 108 BPM으로 늦춰 튼 것이 ‘뭄바톤’이라는 새 장르의 시작이 됐어요. 힙합이 된 게 아니라 새로운 음악이 된 거예요.'));
    } },

    { id: 'name', name: '무엇을 듣고 알았나', enter(c) {
      const { stage } = c, R = [ // 처음 듣는 비트. 까닭까지 고른 뒤에 북이 보인다
        { a: '하우스', bpm: 121, o: { kit: 'electro' }, p: P({ kick: [0, 4, 8, 12], clap: [4, 12], openHat: OFF, closedHat: [0, 3, 7, 8, 11] }), wrong: { 힙합: '‘쿵’만 따라 세어 보세요. 한 마디에 띄엄띄엄 오나요, 박마다 고르게 오나요?', 드럼앤베이스: '드럼앤베이스는 이보다 훨씬 빨라요. 이 비트는 1초에 두 박쯤 가요.' }, why: [['박마다 고르게 나오는 ‘쿵’', true], ['박과 박 사이에 열리는 ‘치이’', true], ['제자리에서 뒤로 밀린 ‘쿵’', false, '‘쿵’에 맞춰 두드려 보세요. 늘 박과 함께 와요.']], end: '박마다 오는 ‘쿵’과 박 사이의 ‘치이’가 맞물려요. 그래서 하우스에 가까워요.' },
        { a: '힙합', bpm: 84, o: { kit: 'studio', ...LATE }, p: P({ kick: [0, 3, 10], snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12], openHat: [14] }), wrong: { 하우스: '하우스는 ‘쿵’이 박마다 고르게 와요. 이 비트의 ‘쿵’도 그런가요?', 드럼앤베이스: '드럼앤베이스는 1초에 거의 세 박이 지나갈 만큼 빨라요. 이 비트는 어떤가요?' }, why: [['느긋한 빠르기', true], ['박에서 비켜난 ‘쿵’', true], ['박마다 고르게 나오는 ‘쿵’', false, '‘쿵’만 따라가 보세요. 박과 박 사이에 오는 ‘쿵’이 있어요.']], end: '느긋한 빠르기에 ‘쿵’이 박에서 비켜나요. 그래서 힙합에 가까워요.' } ]; let i = 0, n = 0; c.onbeat = () => { n++; };
      const g = c.goals([['a', '듣기를 누르고 어느 장르에 가까운지 골라요'], ['b', '무엇을 듣고 알았는지 모두 골라요']]);
      const show = () => { const r = R[i]; let was = false; n = 0; stage.ball(null); g.text('a', '듣기를 누르고 어느 장르에 가까운지 골라요'); c.dark(Object.keys(r.p).filter((k) => r.p[k].some(Boolean)), { plain: true }); c.say(`어느 장르에 가까울까요? ${i + 1}/2`, '북을 가렸어요. ‘쿵’의 자리와 빠르기를 귀로 찾아보세요.'); c.transport({ bpm: r.bpm, get: () => ({ pattern: r.p, bpm: r.bpm, ...r.o }) }); if (c.audio.playing) c.start({ at: 'now' });
        const more = c.btn('다음 비트', () => { i++; box.remove(); why.remove(); more.remove(); show(); }, { primary: true });
        const why = c.ask({ id: 'why' + i, concept: '듣기', multi: true, q: '무엇을 듣고 알았나요? 들은 것을 모두 골라요.', options: r.why.map(([t, ok, w]) => ({ t, ok, why: w })), after: r.end, done: () => { stage.ring(); stage.pattern(r.p); stage.ball({ group: 4 }); c.light('lit'); c.text('북에서 확인해 보세요. 들은 것이 보이나요?'); if (i < R.length - 1) { g.text('a', '북에서 확인하고 다음 비트로 넘어가요'); if (was) c.app.el.panel.append(more); else c.add(more); } else { g.ok('a'); g.ok('b'); } } });
        const box = c.ask({ id: 'name' + i, concept: '장르', q: '이 비트는 어느 장르에 가깝나요?', before: () => n >= 16 || (c.toast(c.audio.playing ? '한 마디를 다 듣고 골라요' : '먼저 듣기를 눌러 한 마디를 들어요'), false), options: ['힙합', '하우스', '드럼앤베이스'].map((t) => ({ t, ok: t === r.a, why: t === r.a ? '귀로 잘 찾았어요. 무엇을 듣고 알았나요?' : r.wrong[t] })), done: () => { if (was) return; ask2(); c.add(why); } }), ask2 = () => (i === R.length - 1 ? g.ok('a') : g.text('a', '무엇을 듣고 알았는지 모두 골라요')); was = box.solved(); c.add(box, was ? why : null); if (was) ask2(); };
      show();
    } },

    { id: 'half', name: '숫자는 그대로인데', extra: true, enter(c) {
      const { stage } = c, BPM = 140, sn = [4, 12]; let phase = 0, grab = -1, first = 0, since = 0; const pat = (skip = -1) => P({ kick: [0], snare: sn.filter((_, i) => i !== skip), closedHat: E8 }), draw = (skip) => stage.pattern(pat(skip)); stage.ring({ lanes: ['closedHat', 'snare', 'kick'] }); draw();
      c.say('고개를 끄덕이듯 두드려 보세요', '듣기를 누르고, 몸이 저절로 느끼는 박에 맞춰 북을 두드려요. 사람마다 달라도 괜찮아요.'); c.transport({ bpm: BPM, get: () => ({ getPattern: () => pat() }) });
      const g = c.goals([['one', '듣기를 누르고, 느끼는 대로 북을 여덟 번 두드려요'], ['move', '노란 ‘딱’ 두 개를 끌어 셋째 박(3)에 모아요'], ['two', '다시 느끼는 대로 여덟 번 두드려요'], ['q', '물음에 답해요']]), msg = c.p('');
      const num = (k, v) => c.h('div.tg-row', {}, c.h('span', {}, k), c.h('b', {}, v)), sheet = c.h('div.tg-sheet', {}, num('비트의 빠르기', '140 BPM')); c.add(sheet, msg);
      const T = c.tap({ sound: 'rim', onTap(i, T) {
        const k = phase === 0 ? 'one' : 'two'; if (!c.audio.playing) { T.clear(); c.toast('듣기를 먼저 눌러요'); return; } if (phase === 1) { T.clear(); if (performance.now() - since > 1600) c.toast('먼저 노란 ‘딱’ 두 개를 3으로 모아요'); return; } if (g.has(k)) return; const n = T.list.length, s = T.steady(); g.text(k, `느끼는 대로 고르게 두드려요${n > 8 ? '' : ` ${n}/8`}`); if (n < 8) return; if (s.wobble > .2 && n < 20) { c.set(msg, '간격이 조금 들쭉날쭉해요. 편한 빠르기로 고르게 두드려 봐요.'); return; }
        const v = Math.round(s.bpm); sheet.append(num(k === 'one' ? '옮기기 전에 두드린 빠르기' : '옮긴 뒤에 두드린 빠르기', `약 ${v}`)); g.ok(k); if (k === 'one') { first = v; phase = 1; since = performance.now(); c.set(msg, ''); c.say('노란 ‘딱’을 옮겨 보세요', '빠르기는 그대로 두고, ‘딱’ 두 개를 아래쪽 3번 큰 나사 자리로 모아요.'); T.clear(); } else after(v);
      } });
      const after = (v) => { const r = v / first; c.set(msg, r < .4 ? '훨씬 드문드문 두드렸네요. 비트는 그대로 140인데도요. ‘딱’이 날 때만 고개도 끄덕여 보세요.' : r < .62 ? '두드리는 빠르기가 절반쯤으로 줄었어요. 비트는 그대로 140인데도요.' : r < .85 ? '두드리는 빠르기가 조금 줄었네요. 비트는 그대로 140인데도요. ‘딱’이 날 때만 고개도 끄덕여 보세요.' : r > 1.18 ? '이번에는 더 촘촘히 두드렸네요. 느끼는 박은 사람마다 달라요. ‘딱’이 날 때만 고개도 끄덕여 보세요.' : '같은 빠르기로 두드렸네요. 그렇게 느껴도 괜찮아요. 이번에는 ‘딱’이 날 때만 고개를 끄덕여 보세요.'); c.later(() => c.add(c.seg([['a', '옮기기 전'], ['b', '옮긴 뒤']], 'b', (x) => { sn.splice(0, 2, ...(x === 'a' ? [4, 12] : [8, 8])); draw(); }, '견주어 듣기'), q, q.solved() ? mic : null), 1100); };
      const near = (p) => { let b = -1, best = .24; sn.forEach((s, i) => { const a = stage.at(s, .425), d = Math.hypot(a.x - p.x, a.y - p.y); if (d < best) { best = d; b = i; } }); return b; };
      stage.onpointer = (type, p, e) => {
        if (type === 'down') { const i = phase === 1 ? near(p) : -1; if (i < 0) { e.preventDefault(); if (phase !== 1) c.tapFrom(e); else if (performance.now() - since > 1600) c.toast('노란 ‘딱’을 잡고 3으로 끌어요'); return; } grab = i; e.preventDefault(); try { stage.host.setPointerCapture(e.pointerId); } catch { /* 옛 기기 */ } draw(i); drag(p, true); }
        else if (type === 'move' && grab >= 0) drag(p); else if (type !== 'move' && grab >= 0) drop(p);
      };
      const drag = (p, snap) => { const q = stage.at(p.stepf, .425); stage.grains.put('drag', { x: q.x, y: q.y, s: .095, a: 1, color: c.INST.snare.color, shape: 'burst', ease: 40, snap }); };
      const drop = (p) => { const i = grab; grab = -1; stage.grains.drop('drag', true); land(i, p.step); }; // 글쇠 ←→로는 아직 안 모은 ‘딱’이 한 칸씩 움직인다
      c.onkey = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || phase !== 1 || grab >= 0) return false; const i = sn.findIndex((s) => s !== 8); land(i, (sn[i] + d + 16) % 16); return true; };
      const land = (i, s) => { sn[i] = s; draw(); if (!c.audio.playing) c.audio.hit('snare'); stage.strike('snare', s, .9, performance.now() / 1000); const on = sn.filter((s) => s === 8).length; if (on === 2) { phase = 2; T.clear(); c.set(msg, ''); g.ok('move'); c.say('다시 두드려 보세요', 'BPM은 그대로 140이에요. 이번에는 몸이 어떤 빠르기를 느끼나요?'); } else c.set(msg, on ? '하나 더 모아요. 두 ‘딱’이 한자리에서 만나야 해요.' : '3이라고 적힌 큰 나사 자리까지 끌어요.'); };
      const q = c.ask({ id: 'half', concept: '템포', q: 'BPM은 그대로인데 왜 느려진 것처럼 느끼기 쉬울까요?', options: [{ t: '드럼이 실제로 느려져서', why: '‘츠’의 간격을 들어 보세요. 옮기기 전과 똑같아요.' }, { t: '소리가 모두 작아져서', why: '크기는 그대로예요. 노란 ‘딱’이 북 한 바퀴에 몇 번 나오나요?' }, { t: '센 ‘딱’이 돌아오는 간격이 두 배로 길어져서', ok: true, why: '두 박마다 오던 ‘딱’이 네 박마다 와요. 그래서 느껴지는 빠르기가 절반이 되기 쉬워요. 이런 방식을 하프타임이라고 해요.' }], done: () => { g.ok('q'); if (q.isConnected) { c.add(mic); c.reveal(mic); } } }), mic = c.p('BTS의 〈MIC Drop〉은 170 BPM인데, 느껴지는 빠르기는 절반인 85쯤이에요.', 'hint');
    } },

    { id: 'song', name: '노래를 지도에 올리기', extra: true, enter(c) {
      // 곡에 맞춰 두드린 빠르기로 지도에 곡이 놓인다. 두 박에 한 번 두드려 절반이 나온 것도 그대로 둔다(그 자리가 마지막 물음의 재료다)
      const { stage, h } = c, A = 40, B = 200, NEED = 10, SONGS = { h: { t: 'HEYA', by: '아이브', id: '07EzMbVH3QE', a: 22.5, b: 42, bpm: 92, beat: G.hiphop }, r: { t: 'Right Now', by: '뉴진스', id: 'm6pTbEz4w3o', a: 26, b: 50, bpm: 172, beat: G.dnb } };
      let k = 'h', live = 0, wait = 0, open = false, drum = false, val = {}; stage.free(); const F = filmTop(c, 262), K = {}, back = stage.layer(), pins = stage.layer(), tags = stage.layer(), S = () => SONGS[k];
      const X = (v) => K.x0 + (clamp(v, A, B) - A) / (B - A) * (K.x1 - K.x0), txt = (x, y, t, cls, g2) => svgEl('text', { x, y, class: cls }, g2, t), near = (v, bpm) => { const o = Math.log2(v / bpm), n = Math.round(o); return Math.abs(n) < 2 && Math.abs(o - n) < .12 ? n : null; }; // n: 0 박마다, -1 두 박에 한 번, 1 한 박에 두 번
      c.say('노래를 두드려 지도에 올려 보세요', '영상 아래를 박에 맞춰 두드리면, 두드린 빠르기의 자리에 노래가 놓여요. 몇 박마다 두드릴지는 자유예요.');
      const g = c.goals([['h', '영상을 틀고, 그 아래를 박에 맞춰 두드려요'], ['r', '두 번째 노래도 박에 맞춰 두드려요'], ['q', '물음에 답해요']]), msg = c.p('', 'big');
      const guess = h('div.tg-guess', {}, c.p('두 노래 가운데 박이 더 빠른 쪽은?', 'big'), c.row(...['HEYA', 'Right Now', '비슷해요'].map((t) => c.btn(t, () => { c.keep('songguess', t); guess.remove(); c.set(msg, `예상: ${t}. 〈HEYA〉부터 두드려 볼까요?`); }))));
      const base = () => { const z = zoom(); F.fit(); Object.assign(K, { z, x0: 34 * z, x1: stage.w - 34 * z, top: F.y + 22 * z, ax: stage.h - 36 * z }); draw(); };
      const pill = (v, t, y, cls) => { const w = (t.length * 9.5 + 26) * K.z, x = clamp(X(v), w / 2 + 2, stage.w - w / 2 - 2); svgEl('path', { d: `M${X(v)} ${y}V${K.ax}`, class: 'tg-pin' + cls }, pins); svgEl('rect', { x: x - w / 2, y: y - 16 * K.z, width: w, height: 32 * K.z, rx: 16 * K.z, class: 'tg-pill' + cls }, pins); txt(x, y, t, 'tg-pt' + cls, pins); return [x, w]; };
      const draw = () => { const v0 = live || val[k] || 0; for (const l of [back, pins, tags]) l.replaceChildren(); for (const i of IDS) { const b = G[i], y = K.ax - (b.row ? 14 : 60) * K.z, on = v0 >= b.lo && v0 <= b.hi, x = X(b.lo), w = X(b.hi) - x; svgEl('rect', { x, y: y - 13 * K.z, width: w, height: 13 * K.z, rx: 4, class: 'tg-b' + (on ? ' on' : '') }, back); txt(x + w / 2, y - 27 * K.z, b.t, 'tg-bt' + (on ? ' on' : ''), tags); }
        svgEl('path', { d: `M${K.x0} ${K.ax}H${K.x1}`, class: 'tg-base' }, back); for (let v = A; v <= B; v += 40) txt(X(v), K.ax + 18 * K.z, v === A ? '40 BPM' : v, 'tg-num', back);
        for (const i of ['h', 'r']) { const v = i === k && live ? live : val[i], y = K.top + (i === 'r' ? 38 * K.z : 0); if (!v) continue; if (open && i === 'r') { const o = v > 120 ? v / 2 : v * 2, [x2, w2] = pill(o, `${v > 120 ? '두 박에 한 번' : '박마다'} ${Math.round(o)}`, y, ' gh'), x1 = X(v), d = Math.sign(x1 - x2); svgEl('path', { d: `M${x2 + d * w2 / 2} ${y}H${x1}`, class: 'tg-link' }, pins); } pill(v, `${SONGS[i].t} ${v}`, y, ''); }
        if (!v0) { const p = k === 'r' ? val.h : 0, m = 112 * K.z; txt(p ? clamp(X(p) + (p < 120 ? m : -m), m, stage.w - m) : stage.w / 2, K.top + (p ? 40 : 14) * K.z, '여기를 박에 맞춰 두드려요', 'tg-here', pins); } }; // 먼저 놓인 노래의 이름표를 비켜서
      const T = c.tap({ sound: 'rim', vel: .3, onTap(i, T) {
        F.free(); if (wait) rest(); const t = F.f.playing ? F.f.time() : null; if (!c.audio.playing && (t == null || t < S().a - 1 || t > S().b + 1)) { T.clear(); c.toast(F.f.playing || F.f.coming ? '노래가 나오면 두드려요' : '영상을 틀고 두드려요'); return; }
        const beep = () => { stage.grains.put('me', { x: (X(live || val[k] || S().bpm) - stage.cx) / stage.U, y: (stage.cy - K.ax) / stage.U, s: .04, a: live || val[k] ? 1 : 0, color: c.INST.rim.color, shape: 'dot', snap: true }); stage.grains.hit('me', .7, performance.now() / 1000); }; if (open) { beep(); return; }
        const n = T.list.length, s = T.steady(), v = s && Math.round(s.bpm), fit = v >= A && v <= B, ok = fit && s.wobble < .16 && near(s.bpm, S().bpm) != null; if (n > 3 && fit) live = v; draw(); beep();
        if (n >= NEED && ok) { put(live); return; } if (!val[k]) g.text(k, `박에 맞춰 고르게 두드려요${n > NEED ? '' : ` ${n}/${NEED}`}`); if (n > 15 && !val[k]) { c.set(msg, '간격이 조금 들쭉날쭉해요. 도드라지는 ‘딱’ 소리에만 맞춰 두드려 보세요.'); if (n > 26) help.hidden = false; }
      } });
      const names = (v) => IDS.filter((i) => v >= G[i].lo && v <= G[i].hi).map((i) => G[i].t), how = (v) => ['두 박에 한 번씩 두드렸어요. ', '', '한 박에 두 번씩 두드렸어요. '][near(v, S().bpm) + 1] || '';
      const put = (v) => { val[k] = v; const first = g.ok(k), on = names(v); help.hidden = true; alt.hidden = !drum; if (first || k === 'h') c.set(msg, `〈${S().t}〉는 약 ${v} BPM이에요. ${how(v)}${on.length ? `${on.join(', ')} 띠에 걸려요.` : '걸리는 띠가 없는 자리예요.'}`); draw(); if (first) rest(); };
      const rest = () => { c.cancel(wait); wait = c.later(() => { wait = 0; if (k === 'r') show(); else c.add(more); }, 1200); }; // 손이 멎은 뒤에 다음 것을 내놓는다(두드리던 손가락이 새로 나온 단추를 누르지 않게)
      const again = c.btn('처음부터 다시 듣기', () => F.again()), load = (x) => { again.hidden = true; alt.hidden = false; if (c.audio.playing) c.audio.stop(); k = x; live = 0; T.clear(); F.put({ id: S().id, start: S().a, end: S().b, title: S().t, by: S().by, onplay: () => { again.hidden = true; if (!val[k]) c.set(msg, ''); T.clear(); live = 0; guess.remove(); if (c.audio.playing) c.audio.stop(); draw(); }, onend: () => over() }); draw(); };
      const over = () => { again.hidden = false; live = 0; T.clear(); draw(); if (!val[k]) { c.set(msg, '노래가 끝났어요. 다시 틀고 이어서 두드려 보세요.'); g.text(k, '다시 틀고, 영상 아래를 박에 맞춰 두드려요'); help.hidden = false; } };
      const more = c.btn('다음 노래 두드리기', () => { more.remove(); help.hidden = !c.teacher; load('r'); if (stacked()) stage.host.scrollIntoView({ block: 'start' }); c.set(msg, '이번 노래는 어디에 놓일까요?'); }, { primary: true });
      const help = c.btn('두드리지 않고 올려놓기', () => { live = 0; put(S().bpm); }), alt = c.btn('영상이 안 열리면 드럼으로 하기', () => { if (c.audio.playing) { c.audio.stop(); return; } F.f.stop(); guess.remove(); T.clear(); live = 0; drum = true; const b = S().beat; c.play({ pattern: b.p, bpm: S().bpm, kit: b.kit, ...b.more }); alt.textContent = '드럼 멈추기'; }); help.hidden = !c.teacher; const bar = c.row(again, help, alt);
      c.onstop = () => { alt.textContent = '영상이 안 열리면 드럼으로 하기'; if (!open) { live = 0; T.clear(); draw(); } };
      const pick = c.seg([['h', '〈HEYA〉'], ['r', '〈Right Now〉']], 'r', (x) => { const d = drum; load(x); if (d) alt.click(); else F.f.play(); }, '노래 고르기');
      const show = (quiet) => { if (open) return; open = true; live = 0; help.remove(); bar.remove(); alt.hidden = !drum && !quiet; const v = val.r, gs = c.mem('songguess', ''); c.say(v > 120 ? '두드리는 방법이 바뀌면 자리도 바뀌어요' : '같은 노래가 두 자리에 놓일 수 있어요', v > 120 ? `〈Right Now〉를 두 박에 한 번씩 두드리면 약 ${Math.round(v / 2)} BPM이에요. 지도에서는 힙합 띠 안이에요.` : `〈Right Now〉가 힙합 띠에 놓였죠? 박마다 두드리면 두 배인 약 ${v * 2} BPM이에요.`); c.set(msg, gs && !quiet ? `처음 예상은 ‘${gs}’였어요.` : ''); msg.className = 'hint'; if (!c.teacher) c.keep('songs', val); draw(); c.add(pick, bar, q); };
      const q = c.ask({ id: 'song', concept: '장르', q: '〈Right Now〉는 86으로 세면 힙합 띠에 놓여요. 그러면 힙합에 가까운 노래일까요?', options: [
        { t: '그렇다. 빠르기가 힙합 띠 안에 있다', why: '〈HEYA〉와 번갈아 들어 보세요. 빠르기가 비슷하다고 드럼도 똑같이 들리나요?' }, { t: '아니다. 86은 잘못 잰 숫자다', why: '고르게 두드렸다면 잘못 잰 게 아니에요. 두 박을 하나로 묶어 센 거예요.' }, { t: '아니다. 세는 방법만 바뀌고 드럼은 그대로다', ok: true, why: '몇 박마다 세느냐에 따라 숫자는 절반이나 두 배가 될 수 있어요. 무늬와 소리까지 들어야 장르가 보여요. 이 노래는 드럼앤베이스로 알려져 있어요.' } ], done: () => g.ok('q') });
      stage.onfit = base; base(); load('h'); const old = !c.teacher && q.solved() ? c.mem('songs', null) : null;
      if (old) { val = old; load('r'); g.ok('h'); g.ok('r'); c.add(msg); show(true); } else c.add(guess, msg, bar);
    } },
  ],
};
