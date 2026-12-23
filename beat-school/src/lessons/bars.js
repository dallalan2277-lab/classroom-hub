import { P } from '../inst.js';
import { svgEl } from '../stage.js';
const N = 24, X0 = -.93, PX = .36, lerp = (a, b, t) => a + (b - a) * t;

export default {
  id: 'bars', label: '박자가 모여 만드는 집: 마디(Bar)', title: '박자와 마디', minutes: 11,
  goal: '센박을 찾아 박을 묶고, 한 박을 잘게 나눠요', motif: { n: 12, p: { kick: [0], closedHat: [4, 8] } },
  tip: '<b>11분.</b> 띠를 감아 센 소리를 한 줄로 세우는 장면이 중심이에요. 답을 맞힌 뒤에는 “왜 다섯 박으로 감으면 줄이 비스듬할까요?”를 물어보세요. 박은 세는 하나하나, 박자는 묶는 틀이에요. 센박과 여린박은 진짜 큰 소리가 아니라 무겁고 가볍게 느끼는 차이이기도 해요.',
  scenes: [
    { id: 'heavy', name: '센 소리 찾기', enter(c) {
      const { stage } = c, G = 3; stage.free({ light: 'dim', steps: 12, perBeat: 1 }); stage.awake = true; c.onleave = () => { stage.awake = false; };
      c.say('눈을 감고 들어 보세요', '똑딱 소리가 두 가지 있어요. 하나는 모두 같은 크기, 하나는 가끔 더 세요.'); c.light('dim');
      const g = c.goals([['two', '두 소리를 모두 들어요'], ['tap', '‘가끔 세게’를 틀고, 센 소리가 날 때만 화면을 두드려요'], ['q', '물음에 답해요']]);
      stage.grains.put('t', { x: 0, y: 0, s: .20, a: 1, color: '#E9EAEB', shape: 'disc', snap: true });
      const same = P({ rim: Array.from({ length: 12 }, (_, i) => i) }, 12), acc = P({ rim: Object.fromEntries(Array.from({ length: 12 }, (_, i) => [i, i % G ? 3 : 2])) }, 12), opt = (pattern) => ({ pattern, steps: 12, stepsPerBeat: 1, beatsPerBar: G, bpm: 112 });
      const cmp = c.add(c.compare([{ key: 'a', t: '모두 같은 크기', need: 6, play: () => opt(same) }, { key: 'b', t: '가끔 세게', need: 7, play: () => opt(acc) }], { need: () => { g.ok('two'); c.text('이번에는 ‘가끔 세게’를 틀고, 센 소리가 날 때만 화면을 두드려요.'); }, onpick: () => { run = 0; } }));
      let run = 0, hitAt = -9; c.onbeat = (ev, t) => stage.grains.hit('t', .62, t); // 눈으로 답이 보이지 않게 늘 같은 크기로 튄다
      c.tap({ sound: null, mark: false, onTap(i) {
        if (!g.has('two') || g.has('tap')) return; if (cmp.cur !== 'b') { c.toast('‘가끔 세게’를 먼저 틀어요'); return; } const ok = i.err && ((i.err.beat % G) + G) % G === 0 && Math.abs(i.err.errBeat) < 230; if (ok && i.t - hitAt < 60 / 112 * 1.5) return; if (ok) hitAt = i.t; run = ok ? run + 1 : 0; c.pop(ok ? '세게' : '여리게', ok ? .1 : -.1, .34, { color: '#fff', size: .16 }); if (run < 4) { g.text('tap', `센 소리가 날 때만 두드려요 ${run}/4`); return; }
        g.ok('tap'); c.light('lit'); stage.grains.drop('t'); for (let k = 0; k < 12; k++) stage.grains.put('r' + k, { x: -.94 + k * .171, y: 0, s: k % G ? .034 : .078, a: 1, color: '#23262E', shape: 'disc' }); c.onbeat = (ev, t) => stage.grains.hit('r' + ev.step, ev.step % G ? .4 : .9, t);
        c.say('센 소리는 규칙적으로 돌아와요', '펼쳐 보니 센 소리가 보이죠? 센 소리부터 다음 센 소리 앞까지가 한 묶음이에요.'); c.add(q); } });
      const q = c.ask({ id: 'group', concept: '박자', q: '몇 박마다 센 소리가 돌아왔나요?', wide: true, options: [{ t: '두 박', why: '센 소리에서 “하나”라고 세기 시작해 보세요. 다음 센 소리 전까지 어디까지 세었나요?' }, { t: '세 박', ok: true, why: '하나-둘-셋, 하나-둘-셋. 무겁게 느껴지는 첫 박이 [[센박]], 나머지가 [[여린박]]이에요.' }, { t: '네 박', why: '센 소리에서 “하나”라고 세기 시작해 보세요. 넷까지 세기 전에 센 소리가 다시 나와요.' }], done: () => g.ok('q') });
    } },

    { id: 'wrap', name: '띠 감기', enter(c) {
      const { stage } = c, strips = [{ g: 4, hard: 'kick', soft: 'closedHat', bpm: 126 }, { g: 3, hard: 'snare', soft: 'snare', bpm: 138 }]; let k = 0, n = 6, solved = false, moves = 0;
      stage.free({ steps: N, perBeat: 1 }); const g = c.goals([['s0', '한 줄의 박 수를 바꿔 센 소리를 세로로 한 줄 세워요'], ['s1', '두 번째 띠도 센 소리를 한 줄로 세워요'], ['q', '물음에 답해요']]);
      c.say('센 소리를 한 줄로 세워 보세요', '박 스물네 개가 이어진 긴 띠예요. 큰 가루가 센 소리예요. 오른쪽 손잡이를 끌면 한 줄에 놓이는 박의 수가 바뀌어요.');
      const pat = () => { const s = strips[k], o = {}; o[s.hard] = {}; o[s.soft] = o[s.soft] || {}; for (let i = 0; i < N; i++) if (i % s.g) o[s.soft][i] = s.hard === s.soft ? 3 : 1; else o[s.hard][i] = 2; return P(o, N); };
      const py = () => Math.min(.30, 2.12 / Math.ceil(N / n)), pos = (i) => { const rows = Math.ceil(N / n); return { x: X0 + (i % n) * PX, y: ((rows - 1) / 2 - Math.floor(i / n)) * py() }; };
      const lay = stage.layer(), wall = svgEl('g', { class: 'wall' }, lay);
      const draw = () => { const s = strips[k], p = py(); for (let i = 0; i < N; i++) { const q = pos(i), hard = i % s.g === 0, I = c.INST[hard ? s.hard : s.soft]; stage.grains.put('b' + i, { x: q.x, y: q.y, s: Math.min(hard ? .088 : .036, p * .44), a: 1, color: I.color, shape: hard ? 'disc' : 'dot', ease: 11 }); }
        lay.querySelectorAll('.barl').forEach((e) => e.remove()); const rows = Math.ceil(N / n), top = stage.px(0, rows / 2 * p + .03)[1], bot = stage.px(0, -rows / 2 * p - .03)[1], x = stage.px(X0 + (n - .5) * PX, 0)[0]; wall.replaceChildren(); svgEl('line', { x1: x, x2: x, y1: top, y2: bot, class: 'wall-l' }, wall); svgEl('rect', { x: x - 13, y: (top + bot) / 2 - 34, width: 26, height: 68, rx: 13, class: 'wall-h' }, wall); for (const d of [-4, 4]) svgEl('line', { x1: x + d, x2: x + d, y1: (top + bot) / 2 - 11, y2: (top + bot) / 2 + 11, class: 'wall-g' }, wall);
        if (solved) { const a = stage.px(X0 - PX * .5, 0)[0]; for (let r = 0; r <= rows; r++) { const y = stage.px(0, (rows / 2 - r) * p)[1]; svgEl('line', { x1: a, x2: x, y1: y, y2: y, class: 'barl' }, lay); } svgEl('rect', { x: a, y: top, width: PX * stage.U, height: bot - top, class: 'barl col' }, lay); } };
      stage.onfit = draw; stage.ball({ per: 1, group: strips[0].g, high: .12, size: .03, first: 1, at: (st) => { const i = Math.floor(st) % N, f = st - Math.floor(st), a = pos(i), b = pos((i + 1) % N), y = .055; return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f) + Math.min(.088, py() * .44) * (i % strips[k].g ? .5 : .95) + y * .3 }; } });
      const out = c.h('output', {}, '6'), step = c.h('div.stepper', {}, c.btn('−', () => go(n - 1), { aria: '한 줄에 한 박 줄이기' }), out, c.btn('+', () => go(n + 1), { aria: '한 줄에 한 박 늘리기' }), c.p('한 줄에 놓는 박', 'hint')); c.add(step); const msg = c.add(c.p(''));
      const go = (v) => { v = Math.max(2, Math.min(6, v)); if (v === n) return; n = v; moves++; out.textContent = n; check(); draw(); };
      const check = () => { const s = strips[k], ok = n === s.g; if (g.has('s' + k)) { solved = ok; return; } solved = ok; if (!ok) { msg.innerHTML = n % s.g === 0 ? '센 소리가 두 줄로 섰어요. 한 줄만 서게 해 보세요.' : s.g % n === 0 ? '센 소리가 줄마다 있지는 않아요. 줄의 첫 자리마다 센 소리가 오게 해 보세요.' : '센 소리가 비스듬히 흩어져요. 묶음과 줄의 길이가 달라서예요.'; return; }
        c.audio.hit(s.hard, { vel: 1 }); if (k === 0) { g.ok('s0'); c.set(msg, '한 줄로 섰어요. 네 박마다 센 소리가 돌아오니 [[박자|4박자]]예요. 한 묶음이 차지한 한 줄이 한 [[마디]]고요.'); c.add(nextB); } else { g.ok('s1'); c.set(msg, '이번 띠는 세 박마다 돌아오네요. [[박자|3박자]]예요. 소리가 하나뿐이어도 세기만으로 묶음이 생겨요.'); c.add(q, fold); } };
      const nextB = c.btn('다른 띠 해 보기', () => { nextB.remove(); k = 1; solved = false; n = 5; out.textContent = 5; msg.textContent = '이번에는 소리가 하나뿐이에요. 세기만 달라요.'; draw(); if (c.audio.playing) c.start(); }, { primary: true });
      stage.onpointer = (type, p, e) => { if (type === 'down' && Math.abs(p.x - (X0 + (n - .5) * PX)) < .2) { grab = true; e.preventDefault(); try { stage.host.setPointerCapture(e.pointerId); } catch { /* 옛 기기 */ } } else if (type === 'move' && grab) go(Math.round((p.x - X0) / PX + .5)); else if (type === 'up' || type === 'leave') grab = false; }; let grab = false; stage.host.classList.add('tappable');
      const q = c.ask({ id: 'five', concept: '박자', q: '4박자 띠를 다섯 박씩 감으면 센 소리가 비스듬해져요. 왜 그럴까요?', options: [{ t: '한 줄이 묶음보다 한 박 길어서, 줄마다 센 소리가 한 칸씩 밀린다', ok: true, why: '묶음은 네 박인데 한 줄에 다섯 박을 놓으니 매 줄 한 박씩 어긋나요. 박자와 마디 길이가 맞으면 센박이 늘 마디의 맨 앞에 와요.' }, { t: '빠르기가 줄마다 달라져서', why: '공이 떨어지는 간격을 보세요. 줄이 바뀌어도 간격은 그대로예요.' }, { t: '센 소리가 줄마다 더 많아져서', why: '센 소리의 수는 여섯 개 그대로예요. 놓이는 자리만 바뀌었어요.' }], done: () => g.ok('q') });
      const fold = c.fold('악보와 정간보에서는 어떻게 적을까요?', c.p('악보 맨 앞의 <b>4/4</b>는 “사분음표를 한 박으로 세고, 한 마디에 네 박”이라는 뜻이에요. <b>3/4</b>는 한 마디에 세 박이고요. 마디와 마디 사이에는 세로줄을 그어요.'), c.p('네 박짜리 마디에서는 셋째 박도 조금 무겁게 느껴져요. 그래서 4박자의 셈여림은 ‘센-여린-중간-여린’으로 적기도 해요.'), c.p('칸으로 시간을 적는 생각은 15세기 우리 악보인 정간보에도 있었어요. 우물 정(井) 자 모양의 칸을 위에서 아래로 읽어요.'));
      c.transport({ bpm: 126, get: () => ({ pattern: pat(), steps: N, stepsPerBeat: 1, beatsPerBar: strips[k].g, bpm: strips[k].bpm }) }); c.onbeat = (ev, t) => stage.grains.hit('b' + ev.step, ev.step % strips[k].g ? .35 : .85, t); draw();
    } },

    { id: 'split', name: '한 박 나누기', enter(c) {
      const { stage } = c, tried = new Set(); let per = 1, beats = 0, lock = false; stage.ring({ nums: false, lanes: ['closedHat', 'snare', 'kick'] }); stage.ball({ group: 4 });
      const base = () => P({ kick: [0, 8], closedHat: Array.from({ length: 4 * per }, (_, i) => i * 4 / per) }); stage.pattern(base()); c.transport({ bpm: 88, get: () => ({ getPattern: extra }) });
      const g = c.goals([['split', '듣기를 누르고 하나, 둘, 넷을 차례로 들어요 0/3'], ['find', '북에서 자리를 찾아 눌러요']]); let put = null; const extra = () => { const p = base(); if (put != null) p.snare[put] = 1; return p; };
      c.say('한 박을 잘게 나눠 보세요', '공이 떨어지는 간격은 그대로 두고, 그 사이를 ‘츠’ 소리로 채워요.');
      const seg = c.add(c.seg([[1, '한 박에 하나'], [2, '둘'], [4, '넷']], 1, (v) => { per = v; beats = 0; stage.pattern(extra()); if (!c.audio.playing) c.toast('듣기를 누르고 비교해 보세요'); }, '한 박 나누기')); c.onplay = () => { beats = 0; };
      c.onbeat = (ev) => { if (ev.step % 4 || g.has('split') || ++beats < 4 || tried.has(per)) return; tried.add(per); if (tried.size < 3) { g.text('split', `듣기를 누르고 하나, 둘, 넷을 차례로 들어요 ${tried.size}/3`); return; } c.later(() => { if (g.ok('split')) hunt(); }, 700); };
      const T = [['셋째 박이 시작되는 자리', 8], ['첫째 박과 둘째 박의 한가운데', 2], ['넷째 박 바로 앞 칸', 11], ['둘째 박 바로 다음 칸', 5]]; let i = 0, miss = 0; const box = c.h('div');
      const hunt = () => { c.say('이 자리를 북에서 찾아 누르세요', '한 박이 네 칸이니 한 마디는 열여섯 칸이에요. 맨 위 큰 나사가 첫째 박, 시계 방향으로 돌아요. 숫자는 가렸어요.'); seg.remove(); per = 1; stage.pattern(extra()); c.add(box); ask(); };
      const ask = () => { miss = 0; lock = false; c.sr(`${T[i][0]}를 찾아요`); g.text('find', `${T[i][0]}를 눌러요 (${i + 1}/${T.length})`); box.replaceChildren(c.p(`<b>${T[i][0]}</b>`, 'big'), msg); msg.innerHTML = ''; }; const msg = c.p('');
      const NAME = ['첫째', '둘째', '셋째', '넷째'], at = (s) => `${NAME[s >> 2]} 박${s % 4 ? `의 ${['', '둘째', '셋째', '넷째'][s % 4]} 칸이에요` : '이 시작되는 자리예요'}`;
      stage.host.classList.add('tappable'); const ready = () => g.has('split') && !g.has('find') && !lock, key = c.aim({ ready, pick: (s) => pick(s) }); stage.onfit = key.draw; stage.onpointer = (type, p, e) => { if (type !== 'down' || !ready() || p.r < .15 || p.r > 1.2) return; e.preventDefault(); pick(p.step); };
      const pick = async (s) => { await c.audio.unlock(); if (c.dead || !ready()) return; put = s; stage.pattern(extra()); c.audio.hit('snare'); stage.strike('snare', put, 1, performance.now() / 1000); const ok = put === T[i][1]; if (!miss) c.store.answer(`bars.find${i}@칸 읽기`, ok);
        if (!ok) { miss++; c.sr(`거기는 ${at(put)}`); msg.innerHTML = miss > 2 ? `거기는 ${at(put)}. 큰 나사가 박, 그 사이 작은 나사 세 개가 나머지 칸이에요. ${T[i][0]}는 맨 위에서 ${T[i][1]}칸 간 곳이에요.` : `거기는 ${at(put)}. 큰 나사를 세어 다시 찾아보세요.`; return; }
        i++; if (i < T.length) { lock = true; msg.innerHTML = '맞았어요. 다음 자리로 가요.'; c.later(ask, 900); } else { msg.innerHTML = ''; box.replaceChildren(c.p('자리를 모두 찾았어요. 이제 “둘째 박 바로 다음 칸” 같은 말로 소리의 자리를 정확히 말할 수 있어요.')); g.ok('find'); } };
    } },

    { id: 'which', name: '몇 박자일까', enter(c) {
      let n = 0; const { stage } = c, R = [ // 처음 듣는 비트. 답을 고른 뒤에 불이 켜지고 북이 보인다
        { m: 3, bpm: 126, p: P({ kick: [0], closedHat: [4, 8], openHat: [10] }, 12) }, { m: 4, bpm: 104, p: P({ kick: [0, 6, 8], snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14] }) }, { m: 3, bpm: 96, p: P({ kick: [0, 6], snare: [4], closedHat: [0, 2, 4, 6, 8, 10], clap: [8] }, 12) } ]; let i = 0;
      const g = c.goals([['a', '듣기를 누르고 3박자인지 4박자인지 골라요']]); c.beats.add((ev) => { if (ev.step % 4 === 0) n++; }); const show = () => { const r = R[i]; n = 0; c.dark(Object.keys(r.p).filter((k) => r.p[k].some(Boolean)), { steps: r.m * 4 }); c.say(`몇 박자일까요? ${i + 1}/3`, '북을 가렸어요. 센박에서 “하나”라고 세면서 다시 센박이 올 때까지 몇 박인지 들어 보세요.'); c.transport({ bpm: r.bpm, get: () => ({ pattern: r.p, steps: r.m * 4, beatsPerBar: r.m, bpm: r.bpm }) }); if (c.audio.playing) c.start({ at: 'now' });
        const good = `${r.m === 3 ? '하나-둘-셋, 하나-둘-셋' : '하나-둘-셋-넷'}. 북에도 큰 나사가 ${r.m === 3 ? '세' : '네'} 개 있죠? 무늬가 처음으로 돌아오는 데 ${r.m === 3 ? '세' : '네'} 박이 걸려요.`; const more = c.btn('다음 비트', () => { i++; box.remove(); more.remove(); show(); }, { primary: true });
        const box = c.ask({ id: 'which' + i, concept: '박자', wide: true, before: () => { if (n > r.m) return true; c.toast(c.audio.playing ? '한 마디를 끝까지 듣고 골라요' : '먼저 아래 ‘듣기’를 눌러 비트를 들어요'); return false; }, q: '이 비트는 몇 박자인가요?', options: [3, 4].map((m) => ({ t: `${m}박자`, ok: m === r.m, why: m === r.m ? good : `“하나”를 가장 낮은 ‘쿵’에 맞추고 ${m}까지 세어 보세요. 다음 “하나”가 ‘쿵’과 만나나요?` })), done: () => { stage.ring({ steps: r.m * 4 }); stage.pattern(r.p); stage.ball({ group: r.m }); c.light('lit'); if (i < R.length - 1) c.add(more); else g.ok('a'); } }); c.add(box); };
      show();
    } },
  ],
};
