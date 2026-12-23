import { P } from '../inst.js';
import { mountKit, SAY, PART } from '../kit.js';
const BASE = P({ kick: [0, 8], snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14] }), BPM = 96;
const dot = (id) => `<i style="--k:${SAY[id][2]}"></i>`;
export default {
  id: 'sounds', label: '이 소리들은 무슨 악기일까요?', title: '악기가 맡은 일', minutes: 9,
  goal: '소리로 악기를 알아듣고, 비트 안에서 맡은 일을 말해요', motif: { p: { kick: [0, 8], snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14] } },
  tip: '<b>9분.</b> 화면은 드러머가 앉아서 내려다보는 모습이에요. 관객 자리에서 보면 왼쪽과 오른쪽이 바뀌어요. 세 번째 장면에서 한 악기를 뺄 때마다 “무엇이 허전해졌나요?”를 말로 먼저 물어봐 주세요. 이름을 외우는 것보다 맡은 일을 말하는 것이 목표예요. 여기서 말하는 역할은 록과 팝 비트에서 흔히 그렇다는 뜻이에요.',
  scenes: [
    { id: 'sit', name: '드러머 자리', enter(c) {
      c.transport(null); c.say('드러머 자리에 앉았어요. 아무거나 쳐 보세요', '북과 심벌을 눌러 소리를 들어 보세요. 왼쪽 아래 발판을 누르면 하이햇 두 장이 붙었다 떨어졌다 해요.');
      const FIND = [['kick', 'kick'], ['closedHat', 'hat'], ['floorTom', 'floorTom'], ['snare', 'snare'], ['openHat', 'hat']], g = c.goals([['play', '서로 다른 악기를 다섯 개 쳐요 0/5'], ['find', '소리를 듣고 그 악기를 찾아요']]);
      const met = new Set(); let n = 0, tries = 0, on = false, hear; const got = h2(c, 'div.so-found'), line = c.p('', 'big');
      const T = mountKit(c, { piles: ['hat', 'snare', 'kick', 'tomHigh', 'tomMid', 'floorTom', 'crash'], onHit(id, when) { if (when === 'before') return true; T.tag(id); if (!g.has('play')) { if (id === 'pedal') return; met.add(id); g.text('play', `서로 다른 악기를 다섯 개 쳐요 ${met.size}/5`); if (met.size >= 5 && g.ok('play')) c.later(quiz, 700); } else if (on) guess(id); } });
      let asked = false, due = 0; const ring = async () => { if (!FIND[n]) return; c.cancel(due); const q = n; if (!(await c.audio.unlock()) || c.dead || q !== n) return; c.audio.hit(FIND[n][0], { vel: .9 }); asked = true; };
      const quiz = () => { on = true; for (const k in SAY) T.tag(k, false); c.say('이번에는 소리만 듣고 주인을 찾아요', '‘소리 듣기’를 누르고, 그 소리를 낸 악기를 세트에서 눌러요. 몇 번이든 다시 들어도 돼요.'); hear = c.btn('▶ 소리 듣기', ring, { primary: true }); c.add(c.row(hear, got), line); next(); };
      const next = () => { tries = 0; asked = false; c.cancel(due); g.text('find', `소리를 듣고 그 악기를 찾아요 ${n}/${FIND.length}`); due = c.later(ring, 500); };
      const guess = (id) => { const [s, want] = FIND[n], ok = id === want && !(id === 'hat' && T.sound('hat') !== s); if (id === 'pedal' || !asked) return; if (!tries++) c.store.answer(`sounds.find${n}@음색`, ok); if (!ok) { line.textContent = id === want ? (s === 'openHat' ? '하이햇은 맞아요. 이번 소리는 길게 퍼져요. 발판을 눌러 하이햇을 열고 다시 쳐 보세요. 실제 드럼에서는 발판에서 발을 떼면 열려요.' : '하이햇은 맞아요. 이번 소리는 짧게 끊겨요. 발판을 눌러 하이햇을 닫고 다시 쳐 보세요. 실제 드럼에서는 발판을 밟고 있으면 닫혀요.') : tries < 3 ? `방금 친 소리는 ‘${SAY[id][0]}’이에요. 찾는 소리와 견주어 다시 들어 보세요.` : hint(s); if (tries >= 3 && id !== want) T.hit(want, .5); c.cancel(due); due = c.later(ring, 900); return; }
        T.tag(want); got.insertAdjacentHTML('beforeend', `<span>${dot(want)}${s === 'openHat' ? '열린 하이햇' : s === 'closedHat' ? '닫힌 하이햇' : SAY[want][1]}</span>`); line.textContent = ''; if (++n >= FIND.length) { on = false; hear.remove(); g.ok('find'); c.text('귀로 다섯 소리의 주인을 모두 찾았어요. 하이햇은 악기 하나지만, 두 장을 붙이고 떼는 것만으로 소리가 둘이 돼요.'); } else next(); };
      const hint = (s) => ({ kick: '가장 낮은 소리예요. 발로 밟아서 치는 큰 북을 보세요.', floorTom: '손으로 치는 북 가운데 가장 낮아요. 오른쪽에 서 있는 큰 북을 보세요.', snare: '바로 앞에 있는 북이에요. 아래에 쇠줄이 붙어 있어서 ‘찰’ 하는 소리가 섞여요.', closedHat: '쇠로 된 악기예요. 왼쪽에 두 장이 겹쳐 있어요.', openHat: '쇠로 된 악기예요. 왼쪽에 두 장이 겹쳐 있어요.' })[s];
      c.add(c.row(c.seg([['player', '드러머 자리'], ['audience', '관객 자리']], 'player', (v) => T.look(v), '보는 자리')));
    } },
    { id: 'skin', name: '낮은 소리, 높은 소리', enter(c) {
      const HZ = { kick: 56, floorTom: 82, tomMid: 121, tomHigh: 163 }, SLOW = 60, order = ['kick', 'floorTom', 'tomMid', 'tomHigh']; c.transport(null);
      c.say('어느 북이 가장 낮은 소리를 낼까요?', '치기 전에 눈으로만 골라 보세요. 네 북 가운데 하나를 눌러요.');
      const g = c.goals([['guess', '가장 낮은 소리가 날 북을 하나 눌러요'], ['hit', '네 북을 모두 치고 떨림을 견주어요'], ['q', '물음에 답해요']]); const seen = new Set(), tr = []; let first = c.mem('guess', null), cur = null;
      const T = mountKit(c, { parts: order.concat('snare', 'hat', 'crash', 'pedal'), piles: order, onHit(id, when) {
        if (when === 'before') { if (!order.includes(id)) return false; return true; } T.tag(id); if (first == null) { first = id; c.keep('guess', id); c.store.answer('sounds.lowest@음색', id === 'kick'); g.ok('guess'); fig.hidden = false; c.text('북을 치면 막이 떨려요. 진짜로는 너무 빨라서 안 보이니, 예순 배 느리게 보여 줄게요. 다른 북도 쳐서 견주어 보세요.'); }
        T.K && T.K.slow(id, HZ[id], SLOW, id === 'kick' ? .16 : .2); cur = { id, t: performance.now() / 1000 }; tr.unshift(cur); if (tr.length > 2) tr.pop(); seen.add(id); if (!g.has('hit')) { g.text('hit', `네 북을 모두 치고 떨림을 견주어요 ${seen.size}/4`); if (seen.size === 4) c.later(() => { if (!g.ok('hit')) return; c.say(first === 'kick' ? '처음 고른 대로 킥이 가장 낮아요' : '가장 낮은 소리는 킥이었어요', `${first === 'kick' ? '' : `처음에는 ${SAY[first][1]}을 골랐죠? `}두 자취를 견주면 까닭이 보여요. 같은 시간 동안 몇 번 오르내렸는지 세어 보세요. 킥과 높은 탐을 다시 쳐도 좋아요.`); c.add(q); }, 1600); } } });
      const cv = c.h('canvas'), x = cv.getContext('2d'), cap = c.h('figcaption', {}, c.h('span', {}, '막이 오르내린 자취'), c.h('b', {}, '60배 느리게')), fig = c.add(c.h('figure.so-trace', {}, cv, cap)); fig.hidden = first == null; if (first != null) g.ok('guess');
      c.every((t) => { if (!tr.length || fig.hidden) return; const w = cv.clientWidth, hh = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * d)) { cv.width = w * d; cv.height = hh * d; } x.setTransform(d, 0, 0, d, 0, 0); if (t - cur.t > 5.4) return; x.clearRect(0, 0, w, hh); const rows = tr.slice().sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)); rows.forEach((r, i) => { const y0 = hh * (rows.length > 1 ? (i ? .72 : .28) : .5), A = hh * (rows.length > 1 ? .2 : .36), q = Math.min(5, r === cur ? t - r.t : 5), f = HZ[r.id] / SLOW; x.strokeStyle = 'rgba(120,126,136,.35)'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, y0); x.lineTo(w, y0); x.stroke(); x.strokeStyle = SAY[r.id][2]; x.lineWidth = 3; x.lineJoin = 'round'; x.beginPath(); for (let s = 0; s <= q; s += .02) { const X = 8 + s / 5 * (w - 16), Y = y0 - A * Math.exp(-s * .34) * Math.sin(6.2832 * f * s); s ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); x.fillStyle = getComputedStyle(document.body).color; x.font = `700 14px Asta,sans-serif`; x.textAlign = 'right'; x.fillText(SAY[r.id][1], w - 6, y0 - A - 5 < 12 ? 13 : y0 - A - 5); }); });
      const q = c.ask({ id: 'slow', concept: '음색', q: '킥의 막은 높은 탐과 견주어 어떻게 떨렸나요?', options: [
        { t: '더 빨리 떨렸고, 소리가 낮았다', why: '킥과 높은 탐을 한 번씩 쳐 보세요. 같은 시간 동안 어느 쪽 자취가 더 촘촘한가요?' },
        { t: '더 천천히 떨렸고, 소리가 낮았다', ok: true, why: '막이 크고 느슨할수록 천천히 떨리고, 천천히 떨릴수록 낮은 소리가 나요. 그래서 비트의 바닥은 가장 큰 북이 맡아요.' },
        { t: '빠르기는 같고, 크게 떨렸을 뿐이다', why: '두 자취에서 오르내린 횟수를 세어 보세요. 킥은 몇 번, 높은 탐은 몇 번인가요?' } ], done: () => g.ok('q') });
    } },
    { id: 'job', name: '하나를 빼면', enter(c) {
      const off = {}, KEY = { hat: 'closedHat', snare: 'snare', kick: 'kick' }; c.transport({ bpm: BPM, get: () => ({ pattern: BASE, steps: 16, stepsPerBeat: 4, getMuted: () => off }) });
      c.say('하나를 빼면 비트가 어떻게 달라질까요?', '듣기를 누르고, 치고 있는 악기를 하나씩 눌러 빼 보세요. 다시 누르면 돌아와요.');
      const g = c.goals([['out', '듣기를 누르고, 세 악기를 한 번씩 빼 봐요 0/3'], ['job', '맡은 일에 맞는 악기를 세트에서 눌러요']]), out = new Set(); let now = null, since = 0, job = -1;
      const T = mountKit(c, { parts: ['hat', 'snare', 'kick'], onHit(id, when) { if (when !== 'before') return; if (job >= 0 && job < 3) { answer(id); return false; } if (!c.audio.playing) { return true; } set(id, !T.off[id]); return false; } }); T.pattern = () => BASE; ['hat', 'snare', 'kick'].forEach((k) => T.tag(k));
      const set = (id, v) => { if (v) for (const k of ['hat', 'snare', 'kick']) if (k !== id && T.off[k]) { T.mute(k, false); off[KEY[k]] = false; vs.set(KEY[k], true); } T.mute(id, v); off[KEY[id]] = v; vs.set(KEY[id], !v); now = v ? id : null; since = 0; line.textContent = v ? FEEL[id] : ''; };
      const FEEL = { kick: '바닥이 사라졌어요. 비트가 붕 떠 있는 느낌이 드나요?', snare: '‘딱’ 하는 대답이 사라졌어요. 둘째 박과 넷째 박이 밋밋해졌나요?', hat: '박과 박 사이가 비었어요. 다음 소리까지 기다리는 시간이 길게 느껴지나요?' };
      const vs = c.add(c.voices(['closedHat', 'snare', 'kick'], { change(k, v) { if (job >= 0 && job < 3) { vs.set(k, true); answer(PART[k]); return; } set(PART[k], !v); } })), line = c.add(c.p('', 'big'));
      c.onbeat = (ev) => { if (now && ev.step % 4 === 0 && !out.has(now) && ++since >= 4) { out.add(now); if (!g.has('out')) g.text('out', `듣기를 누르고, 세 악기를 한 번씩 빼 봐요 ${out.size}/3`); if (out.size === 3) c.later(jobs, 1500); } };
      const JOBS = [['박과 박 사이를 고르게 나누는 일', 'hat', '하이햇이 여덟 번 고르게 쳐서 시간의 눈금이 돼요.'], ['둘째 박과 넷째 박에 세게 대답하는 일', 'snare', '스네어가 둘째 박과 넷째 박을 도드라지게 해요.'], ['낮은 소리로 바닥을 받치는 일', 'kick', '킥이 마디의 시작과 가운데를 잡아 줘요.']]; let rows, btns, tried = 0;
      const jobs = () => { if (!g.ok('out')) return; set('kick', false); set('snare', false); set('hat', false); now = null; job = 0; vs.hidden = true; c.say('이 일은 누가 맡고 있을까요?', '비트를 들으면서, 맡은 일에 맞는 악기를 세트에서 눌러요.'); line.textContent = ''; rows = JOBS.map(([t]) => c.h('div.so-job', {}, c.h('span', {}, t), c.h('b'))); btns = c.row(...['hat', 'snare', 'kick'].map((k) => c.btn(SAY[k][1], () => answer(k)))); vs.after(c.h('div.so-jobs', {}, ...rows)); line.before(btns); paint(); };
      const paint = () => rows.forEach((r, i) => { r.dataset.now = i === job ? '1' : '0'; if (i < job) r.lastChild.innerHTML = dot(JOBS[i][1]) + SAY[JOBS[i][1]][1]; });
      const answer = (id) => { const [, want, why] = JOBS[job]; if (!tried++) c.store.answer(`sounds.job${job}@악기`, id === want); if (id !== want) { line.textContent = `${SAY[id][1]}만 빼 볼게요. 그 일이 사라지나요?`; T.mute(id, true); off[KEY[id]] = true; c.later(() => { T.mute(id, false); off[KEY[id]] = false; }, 2600); if (!c.audio.playing) c.start(); return; } T.hit(id, 1); T.say(id); line.textContent = why; tried = 0; job++; paint(); if (job === 3) { btns.hidden = true; g.ok('job'); line.innerHTML = '세 악기가 일을 나눠 맡아서 하나의 비트가 돼요. 드러머 한 사람이 손 둘, 발 둘로 이 일을 한꺼번에 해요.'; } else g.text('job', `맡은 일에 맞는 악기를 세트에서 눌러요 ${job}/3`); };
    } },
    { id: 'blind', name: '귀로 진단하기', enter(c) {
      const R = [
        { p: P({ snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14] }), full: P({ kick: [0, 6, 10], snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14] }), bpm: 104, a: 'kick' },
        { p: P({ kick: [0, 4, 8, 12], snare: [4, 12], openHat: [2, 6, 10, 14] }), full: null, bpm: 118, a: 'none' },
        { p: P({ kick: [0, 3, 8, 10], snare: [4, 12] }), full: P({ kick: [0, 3, 8, 10], snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14] }), bpm: 92, a: 'hat' } ];
      let n = Math.min(c.mem('n', 0), R.length), shown = false, beats = 0; c.say('불을 끄고, 귀로 진단해 보세요', '처음 듣는 비트예요. 어떤 일이 비어 있는지 귀로만 찾아요. 빠진 것이 없을 수도 있어요.');
      const g = c.goals([['r', '비트를 듣고 무엇이 비었는지 골라요']]), body = c.add(c.h('div')), T = mountKit(c, { parts: ['hat', 'snare', 'kick'], onHit: () => !T.dark && c.audio.playing === false }); T.still = true; T.dim(true);
      const cur = () => R[Math.min(n, R.length - 1)]; c.transport({ bpm: cur().bpm, get: () => { const r = cur(); c.bpm = r.bpm; return { pattern: shown && r.full ? r.full : r.p, bpm: r.bpm, steps: 16, stepsPerBeat: 4 }; } }); T.pattern = () => (shown && cur().full) || cur().p;
      const WHY = { kick: ['낮은 ‘쿵’에만 귀를 기울여 보세요. 바닥을 울리는 소리가 들리나요?'], snare: ['둘째 박과 넷째 박에서 세게 대답하는 소리가 들려요. 고개를 끄덕이며 다시 들어 보세요.'], hat: ['박과 박 사이를 채우는 쇳소리가 들리나요? 그 소리만 따라가 보세요.'], none: ['세 가지 일을 하나씩 확인해 보세요. 낮은 바닥, 둘째·넷째 박의 대답, 사이를 나누는 소리가 모두 있나요?'] };
      const OK = { kick: '낮은 바닥이 비어 있었어요. 이제 킥이 들어온 소리를 들어 보세요.', none: '세 가지 일이 모두 채워져 있어요. 하이햇은 박 사이에서 길게 열렸고요. 치는 자리가 달라도 맡은 일은 같아요.', hat: '박 사이를 나누는 소리가 비어 있었어요. 이제 하이햇이 들어온 소리를 들어 보세요.' };
      const show = () => { if (n >= R.length) return; shown = false; beats = 0; T.still = true; T.dim(true); const r = cur(); if (c.audio.playing) c.audio.stop(); g.text('r', `비트를 듣고 무엇이 비었는지 골라요 ${n}/${R.length}`);
        const box = c.ask({ id: 'blind' + n, concept: '악기', q: `비트 ${n + 1}. 어떤 일이 비어 있나요?`, before: () => { if (beats > 4) return true; c.toast(c.audio.playing ? '한 마디를 끝까지 듣고 골라요' : '먼저 아래 ‘듣기’를 눌러 비트를 들어요'); return false; }, options: [['kick', '낮은 바닥 (킥)'], ['snare', '둘째·넷째 박의 대답 (스네어)'], ['hat', '사이를 나누는 눈금 (하이햇)'], ['none', '빠진 것이 없다']].map(([k, t]) => ({ t, ok: k === r.a, why: k === r.a ? OK[k] : k === 'none' ? WHY[r.a][0] : r.a === 'none' ? WHY[k][0] : `${WHY[k][0]} 비어 있는 일은 다른 쪽이에요.`, act: () => { if (!c.audio.playing) c.start(); } })), done: () => { shown = true; T.still = false; T.dim(false); if (r.a !== 'none') T.hit(r.a, 1); c.bpm = r.bpm; c.start(); if (n + 1 >= R.length) { n++; c.keep('n', n); g.ok('r'); } else body.append(c.btn('다음 비트', () => { n++; c.keep('n', n); show(); }, { primary: true })); } }); body.replaceChildren(box); c.land(box); };
      c.onbeat = (ev) => { if (ev.step % 4 === 0) beats++; }; if (n >= R.length) { n = 0; c.keep('n', 0); } show();
    } },
  ],
};
function h2(c, tag) { return c.h(tag); }
