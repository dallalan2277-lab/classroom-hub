import { P } from '../inst.js';
import { svgEl } from '../stage.js';
import { stacked } from '../util.js';
const H8 = [0, 2, 4, 6, 8, 10, 12, 14], BAR = 16, KICK = '#E2332C', SNARE = '#F0A000', CLAP = '#0B9B5E';
const near8 = (i) => (((Math.round(i.pos / 2) * 2) % 16) + 16) % 16; // 친 자리를 가까운 8분음표로
// 낮은 건반: 마디가 새로 시작하는 곳에서 으뜸음으로 돌아온다. “하나”를 귀로 찾을 실마리
const BASS = [{ step: 0, midi: 33, len: 6, vel: .85, voice: 'bass' }, { step: 8, midi: 40, len: 4, vel: .5, voice: 'bass' }, { step: 14, midi: 31, len: 2, vel: .5, voice: 'bass' }];
// 어둠 속에서 몇째 박인지만 알려 주는 숫자 넷
const counter = (c) => { const { stage } = c, l = stage.layer(), t = [0, 1, 2, 3].map((i) => svgEl('text', { class: 'bb-n' }, l, i + 1)); stage.onfit = () => t.forEach((e, i) => { const [x, y] = stage.px(-.69 + i * .46, 0); e.setAttribute('x', x); e.setAttribute('y', y); e.setAttribute('font-size', stage.U * .36); }); stage.onfit(); return (b) => t.forEach((e, i) => e.classList.toggle('on', i === b)); };

// 어두운 장면에서는 북의 테두리가 없어 어디까지가 두드리는 곳인지 보이지 않는다. 넓은 화면에서는 단추를 뺀 나머지 자리도 모두 받는다(휴대폰은 화면을 내리는 손가락과 헷갈려서 뺀다)
export const wide = (c, until) => c.on(document.querySelector('#lesson'), 'pointerdown', (e) => { if (until() || stacked() || e.target.closest('#stage,button,a,input,summary,.ask')) return; e.preventDefault(); c.tapFrom(e); });

// 실제 곡에 맞추기(레슨 ‘록과 하우스’도 쓴다). 곡의 첫 박(t0초)을 0으로 센 박 번호로 바꿔 준다.
// 영상이 알려 주는 시각과 귀에 들리는 때는 조금 어긋나서, 그 차이(lag, 박)를 학생이 두드린 때로 고친다. 영상 대신 트는 비트에도 똑같이 쓴다
export function follow(c, o) {
  const { audio, stage } = c, beat = 60 / o.bpm, steps = o.steps || 16, TAU = Math.PI * 2; let ahead = [], near = [], lag = 0, src = '', hand = null, cell = null;
  const S = { get playing() { return S.film.playing || (audio.playing && audio.tag === 'song'); }, get lag() { return lag; }, r: 0, m: 0,
    at(ms = performance.now()) { if (S.film.playing) return ahead.length ? (ms / 1000 + Math.max(...ahead) - o.t0) / beat : null; const p = audio.playing && audio.tag === 'song' ? audio.pos() : null; return p ? (p.loop * steps + p.step) / 4 - (o.lead || 0) - (performance.now() - ms) / 1000 / beat : null; },
    // 두드린 때의 박 번호. 소리가 나지 않거나 광고가 나오는 동안에는 null
    hear(e) { const q = S.at(e.timeStamp > 1e12 ? e.timeStamp - performance.timeOrigin : e.timeStamp); if (q == null || (S.film.playing && (q < (o.start - o.t0) / beat - 2 || q > (o.end - o.t0) / beat + 2))) return null;
      const from = S.film.playing ? 'film' : 'beat'; if (src !== from) { if (src && o.onswap) o.onswap(); src = from; near = []; lag = 0; } near.push(q); if (near.length > 8) near.shift(); let x = 0, y = 0; for (const v of near) { x += Math.cos(TAU * v); y += Math.sin(TAU * v); } S.r = Math.hypot(x, y) / near.length; S.m = Math.atan2(y, x) / TAU; if (near.length > 2 && S.r > .75 && Math.abs(S.m) < .34) lag = S.m; return q; },
    steady: () => S.r > .7 && Math.abs(S.m) < .34, beat: (q) => ((Math.round(q - lag) % 4) + 4) % 4, spot: (q) => (((q - lag) * 4) % 16 + 16) % 16, forget() { near = []; },
    // 북이 노래와 함께 뛴다: 바늘이 돌고, 칸이 바뀔 때마다 fn(칸, 박 번호). when이 거짓이면 쉰다
    run(fn, when = () => true) { hand = svgEl('path', { class: 'needle' }, stage.layer()); const off = c.every((t) => { const q = S.at(), on = q != null && when() && q - lag > (o.from || 0) - .05; if (!on) { if (cell != null) { cell = null; hand.setAttribute('d', ''); stage.lamp(-1); } return; } const s = S.spot(q), a = stage.at(s, .02), b = stage.at(s, .925), p = stage.px(a.x, a.y), z = stage.px(b.x, b.y), k = Math.floor(s + .02) % 16; hand.setAttribute('d', `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${z[0].toFixed(1)} ${z[1].toFixed(1)}`); if (k !== cell) { cell = k; stage.lamp(k); fn(k, q - lag, t); } }); return () => { off(); hand.remove(); stage.lamp(-1); }; },
    // 영상이 안 열릴 때 대신 쓰는 비트(다시 누르면 멈춘다)
    alt(label, cls) { const beat = async () => { S.beaten = true; if (await c.play({ pattern: o.pattern, bpm: o.bpm, steps, tag: 'song', ...(o.loops ? { loops: o.loops } : {}) })) b.textContent = '비트 멈추기'; }, b = c.btn(label, () => { if (audio.playing && audio.tag === 'song') audio.stop(); else beat(); }, { cls }); S.replay = (from) => { if (S.beaten) { audio.stop(); beat(); } else S.film.play(from); }; c.stops.add(() => { b.textContent = label; if (o.onhalt) o.onhalt(); }); return b; } };
  S.film = c.film({ id: o.id, start: o.start, end: o.end, title: o.title, by: o.by, onplay: () => { ahead = []; S.beaten = false; if (o.onplay) o.onplay(); }, ontime: (t) => { if (!S.film.playing) return; const x = t - performance.now() / 1000; if (ahead.length && Math.abs(x - Math.max(...ahead)) > .3) ahead = []; ahead.push(x); if (ahead.length > 9) ahead.shift(); if (o.ontime) o.ontime(t); }, onend: o.onend }, null); return S;
}

export default {
  id: 'backbeats', label: '몸이 절로 흔들리는 비밀: 백비트', title: '백비트', minutes: 11,
  goal: '가벼운 박을 일부러 세게 치면 무엇이 달라지는지 들어요', motif: { p: { kick: [0, 8], snare: [4, 12] } },
  tip: '<b>11분.</b> 첫 장면은 발로 박을 밟고 입으로 세면서 하면 쉬워요. “쿵과 짝이 같이 나면 틀린 비트일까요?”를 꼭 물어봐 주세요. 틀린 것이 아니라 느낌이 다른 선택이에요. 작은 점 셋은 더 해 보기라 안 해도 레슨이 끝나요. 〈Butter〉는 칠판 스피커로 틀고 다 같이 손뼉을 쳐도 좋고, 공연 영상은 발로 ‘하나’를 밟으며 보면 바뀌는 때가 잘 들려요. 영상에는 앞 광고가 나올 수 있어요. 접는 칸에 적은 백비트의 뿌리는 여러 갈래의 이야기를 짧게 줄인 말이에요.',
  scenes: [
    { id: 'loud', name: '가장 큰 소리', enter(c) {
      const { stage } = c, beat = P({ kick: [0, 8, 10], snare: { 4: 2, 12: 2 }, closedHat: Object.fromEntries(H8.map((i) => [i, 3])) }), got = { one: [], loud: [] }, used = new Set(), ASK = { one: '“하나”를 셀 때마다 두드려요', loud: '가장 크게 나는 소리마다 두드려요' }; let k = 'one', n = 0;
      c.transport({ bpm: 92, get: () => ({ pattern: beat, tones: BASS }) }); const off = c.dark();
      c.say('“하나”가 어디인지 두드려 보세요', '듣기를 누르고 하나, 둘, 셋, 넷을 되풀이해서 세요. “하나”를 셀 때만 화면을 두드려요.');
      const g = c.goals([['one', '듣기를 누르고, “하나”를 셀 때마다 화면을 두드려요'], ['loud', '이번에는 가장 크게 나는 소리마다 두드려요'], ['q', '물음에 답해요']]), msg = c.add(c.p(''));
      c.tap({ sound: null, mark: false, onTap(i) {
        if (g.has('loud')) return; if (i.pos == null) { c.toast('먼저 듣기를 눌러요'); return; } const at = near8(i), ok = (k === 'one' ? [0] : [4, 12]).includes(at), need = k === 'one' ? 3 : 4, id = k + Math.round(i.abs / 2); if (ok && used.has(id)) return; used.add(id); n++; if (ok) got[k].push(i.pos); else { got[k] = []; g.text(k, `${ASK[k]} 0/${need}`); }
        c.pop(k === 'one' ? '하나' : '크게', .52, 0, { color: '#fff', size: .17 }); if (k === 'one' && n === 3) c.store.answer('backbeats.one@듣기', got.one.length > 1);
        if (got[k].length < need) { if (ok) { msg.textContent = ''; g.text(k, `${ASK[k]} ${got[k].length}/${need}`); } else hint(at); return; }
        if (k === 'loud' && [4, 12].some((x) => !got.loud.some((p) => near8({ pos: p }) === x))) { msg.textContent = '큰 소리는 한 마디에 두 번 나요. 나머지 하나도 찾아보세요.'; return; }
        msg.textContent = ''; n = 0; if (k === 'one') { c.store.answer('backbeats.one@듣기', true); g.ok('one'); k = 'loud'; c.say('이번에는 가장 큰 소리를 두드려요', '같은 비트예요. 세지 말고, 가장 크게 나는 소리가 들릴 때마다 두드려요.'); } else { g.ok('loud'); show(); }
      } });
      c.onplay = () => used.clear(); wide(c, () => g.has('loud'));
      const hint = (at) => {
        if (k === 'loud') { msg.textContent = n < 5 ? '그보다 더 큰 소리가 있어요. 한 마디를 다 듣고 다시 두드려 보세요.' : '가장 날카롭게 튀는 ‘딱’을 골라 들어 보세요.'; return; }
        if (n > 9) { c.pulse = true; c.audio.set({ pulse: true }); msg.textContent = '박 소리를 넣었어요. 가장 높은 ‘띡’이 나는 곳이 “하나”예요.'; return; }
        msg.textContent = at === 4 || at === 12 ? '방금 그 자리에서는 ‘딱’이 났어요. 멈췄다가 다시 틀어 보세요. 맨 처음 나는 소리가 “하나”예요.' : at === 8 || at === 10 ? '거기는 셋째 박이에요. 낮은 건반이 새로 시작하는 곳을 들어 보세요.' : '박과 박 사이를 두드렸어요. 발로 박을 고르게 밟으면서 세어 보세요.';
      };
      const show = () => { // 불을 켜면 두드린 자리가 북 위에 그대로 남아 있다
        off(); stage.ring({ lanes: ['closedHat', 'snare', 'kick'] }); stage.pattern(beat); c.light('lit'); stage.host.classList.remove('tappable');
        [...got.one, ...got.loud].forEach((s, i) => { const p = stage.at(s % 16, .885); stage.grains.put('tap:' + i, { x: p.x, y: p.y, s: .036, a: 1, color: '#23262E', shape: 'dot' }); });
        c.onbeat = (ev) => { if (!ev.step || ev.hits.some((x) => x.inst === 'snare')) { const p = stage.at(ev.step, .57); c.pop(ev.step ? '딱' : '하나', p.x, p.y, { size: .15, color: ev.step ? '#855600' : '#17191E' }); } };
        c.say('“하나”와 가장 큰 소리는 자리가 달라요', '검은 점이 방금 두드린 자리예요. “하나”는 첫째 박에 모였고, 가장 큰 소리는 둘째 박과 넷째 박에 모였어요.'); c.add(q); };
      const quiet = async () => { if (await c.play({ pattern: beat, tones: BASS, bpm: 92, muted: { snare: 1 }, pulse: true, loops: 2, onEnd: () => { stage.pattern(beat); c.start(); } })) stage.pattern(beat, { only: ['kick', 'closedHat'] }); }; c.onstop = () => { if (g.has('loud')) stage.pattern(beat); };
      const q = c.ask({ id: 'first', concept: '박자', q: '가장 큰 소리가 “하나”가 아니어도 괜찮을까요?', options: [
        { t: '괜찮다. 무거운 박과 크게 치는 소리는 다른 것이다', ok: true, why: '첫째 박은 묶음이 시작되는 [[센박]]이에요. 크게 치는 것은 [[강세]]고요. 강세는 어느 박에나 넣을 수 있어요.' },
        { t: '안 된다. 마디는 가장 큰 소리에서 시작한다', why: '그러면 한 마디에 “하나”가 두 번 나와요. ‘딱’을 빼고 들려줄게요. 그래도 “하나”가 들리나요?', act: quiet },
        { t: '괜찮다. 이 비트에는 “하나”가 없다', why: '“하나”가 없다면 어디서부터 셀지 정할 수 없어요. ‘딱’을 빼고 들려줄게요. 낮은 소리가 새로 시작하는 곳을 찾아보세요.', act: quiet } ], done: () => g.ok('q') });
    } },

    { id: 'turn', name: '박수 돌리기', enter(c) {
      const { stage } = c, heard = new Set(), base = P({ kick: [0, 8], closedHat: H8 }); let ang = 0, goal = 0, off = 0, grab = null, n = 0, corner = null; // ang: 박수 막대가 놓인 칸(소수), off: 소리가 나는 칸
      stage.ring({ lanes: ['closedHat', 'clap', 'kick'] }); stage.pattern(base); c.transport({ bpm: 100, pulse: false, get: () => ({ getPattern: () => P({ kick: [0, 8], closedHat: H8, clap: { [off]: 2, [off + 8]: 2 } }) }) });
      c.say('박수를 돌려 보세요', '쿵과 짝이 한 줄로 겹쳐 있어요. 초록 막대를 잡고 돌리면 박수의 자리가 바뀌어요.');
      const g = c.goals([['turn', '듣기를 누르고, 막대를 돌려 박수를 쿵이 없는 박에 놓아요'], ['three', '세 자리를 한 마디씩 들어요'], ['q', '물음에 답해요']]), line = c.add(c.p('', 'big'));
      const lay = stage.layer(), bar = svgEl('line', { class: 'bb-bar' }, lay), knob = [0, 8].map(() => { const k = svgEl('g', { class: 'bb-knob' }, lay); svgEl('rect', { x: -33, y: -17, width: 66, height: 34, rx: 17 }, k); svgEl('text', { y: 1, 'font-size': 17 }, k, '← →'); return k; });
      const where = () => (off === 0 ? 0 : off === 4 ? 4 : 2);
      const draw = () => {
        stage.poly('kick', [0, 8], { color: KICK, r: .9, width: 9, fill: false }).style.strokeOpacity = .32; const e = [0, 8].map((d) => stage.at(ang + d, .925)).map((p) => stage.px(p.x, p.y)); bar.setAttribute('x1', e[0][0]); bar.setAttribute('y1', e[0][1]); bar.setAttribute('x2', e[1][0]); bar.setAttribute('y2', e[1][1]);
        knob.forEach((k, i) => k.setAttribute('transform', `translate(${e[i][0].toFixed(1)} ${e[i][1].toFixed(1)}) rotate(${ang * 22.5 + (i ? 180 : 0)})`)); [0, 8].forEach((d, i) => { const p = stage.at(ang + d, .56); stage.grains.put('cl' + i, { x: p.x, y: p.y, s: .082, a: 1, color: CLAP, shape: 'cluster', snap: true }); });
        if (corner) corner.remove(); corner = null; if (ang % 8 === 4 || ang % 8 === -4) { const u = stage.U * .1; corner = svgEl('path', { class: 'bb-corner', d: `M${stage.cx + u} ${stage.cy}v${-u}h${-u}` }, lay); } stage.wakeup(); };
      const settle = () => { const o = ((Math.round(ang) % 8) + 8) % 8; if (o === off) return; off = o; n = 0; if (!c.audio.playing) { c.audio.hit('clap', { vel: 1 }); if (!off) c.audio.hit('kick'); } if (seg) seg.set(where()); tell(); };
      const tell = () => c.set(line, off === 0 ? '박수가 <b>첫째 박과 셋째 박</b>에 있어요. 쿵과 함께 나요.' : off === 4 ? '박수가 <b>둘째 박과 넷째 박</b>에 있어요. 쿵과 번갈아 나요.' : '박수가 <b>박과 박 사이</b>에 있어요.');
      c.every((t, dt) => { if (grab || Math.abs(goal - ang) < .001) return; ang += (goal - ang) * (1 - Math.exp(-dt * 9)); if (Math.abs(goal - ang) < .02) ang = goal; settle(); draw(); });
      stage.host.classList.add('tappable'); stage.onpointer = (type, p, e) => {
        if (type === 'down' && p.r > .16 && p.r < 1.25) { e.preventDefault(); c.audio.unlock(); grab = { a: p.a, way: 0 }; try { stage.host.setPointerCapture(e.pointerId); } catch { /* 옛 기기 */ } }
        else if (type === 'move' && grab) { let d = p.a - grab.a; d -= Math.round(d / 6.28318) * 6.28318; grab.a = p.a; grab.way += Math.abs(d); ang += d / 6.28318 * 16; settle(); draw(); } else if ((type === 'up' || type === 'leave') && grab) { if (type === 'up' && grab.way < .06) to(p.step); else goal = Math.round(ang); grab = null; if (!c.audio.playing && goal % 8) c.toast('듣기를 누르고 어떻게 들리는지 확인해 보세요'); } };
      c.onkey = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return false; goal = Math.round(goal) + d; return true; };
      let seg = null; const to = (v) => { goal = ang + ((v - ang + 4) % 8 + 8) % 8 - 4; goal = Math.round(goal); };
      c.onbeat = (ev, t) => { if (ev.hits.some((x) => x.inst === 'clap')) stage.grains.hit((((Math.round(ang) % 16) + 16) % 16) === ev.step ? 'cl0' : 'cl1', 1.1, t); if (grab) { n = 0; return; } if (++n < BAR) return; heard.add(where());
        if (!g.has('turn')) { if (off !== 4) return; g.ok('turn'); c.say('쿵과 짝이 번갈아 나요', '두 줄이 직각으로 만났죠? 한 바퀴를 똑같이 넷으로 나눈 거예요. 이제 세 자리를 번갈아 들어 보세요. 어디에서 몸이 가장 잘 움직이나요?'); seg = c.seg([[0, '첫째·셋째 박'], [2, '박 사이'], [4, '둘째·넷째 박']], 4, to, '박수 자리'); c.reveal(c.add(c.row(seg))); }
        if (heard.size < 3) g.text('three', `세 자리를 한 마디씩 들어요 ${heard.size}/3`); else if (g.ok('three')) c.add(q); };
      const q = c.ask({ id: 'why', concept: '백비트', q: '박수를 첫째·셋째 박에서 둘째·넷째 박으로 옮기면 무엇이 달라지나요?', options: [
        { t: '박수를 더 많이 치게 된다', why: '박수는 어디에 놓아도 한 마디에 두 번이에요. 돌려도 수는 바뀌지 않았어요.' }, { t: '비트가 더 빨라진다', why: '아래의 ‘박 소리’를 켜고 다시 돌려 보세요. 박이 뛰는 간격이 달라지나요?' },
        { t: '원래 가벼운 박이 도드라진다', ok: true, why: '여린 둘째 박과 넷째 박을 일부러 세게 치는 것을 [[백비트]]라고 해요. 많은 팝과 록이 고른 자리예요. 다른 자리도 틀린 소리는 아니에요.' } ], done: () => { g.ok('q'); if (q.isConnected) to(4); } });
      tell(); stage.onfit = draw; draw();
    } },

    { id: 'kick', name: '쿵을 바꾸면', enter(c) {
      const { stage } = c, LOAN = { a: [0, 7, 10], b: [0, 10], c: [0, 4, 8, 12] }, heard = new Set(); let kick = [0, 8], n = 0, edits = 0, loan = null, count = null, seg = null, row = null, whole = false;
      const pat = () => P({ kick, snare: { 4: 2, 12: 2 }, closedHat: H8 });
      stage.ring({ lanes: ['closedHat', 'snare', 'kick'] }); c.transport({ bpm: 92, get: () => ({ getPattern: pat }) });
      c.say('쿵의 자리를 마음대로 바꿔 보세요', '북을 누르면 그 자리에 쿵이 들어가고, 다시 누르면 빠져요. ‘딱’은 둘째 박과 넷째 박에 그대로 있어요.');
      const g = c.goals([['edit', '듣기를 누르고, 북을 눌러 쿵을 세 번 바꿔요'], ['borrow', '실제 음악의 쿵을 하나씩 들어요 0/3'], ['ear', '처음 듣는 비트에 백비트가 있는지 골라요']]), line = c.add(c.p('', 'big'));
      const draw = () => { stage.poly('snare', [4, 12], { color: SNARE, r: .9, width: 5, fill: false }); stage.poly('kick', kick.length > 1 ? kick : null, { color: KICK, r: .27, width: 3 }); if (key >= 0) mark(key); };
      const put = (list) => { kick = list.slice().sort((x, y) => x - y); stage.pattern(pat()); draw(); c.set(line, !kick.length ? '쿵이 하나도 없어요. 그래도 노란 줄은 그 자리에 있죠?' : edits > 1 && !row ? '빨간 모양은 바뀌어도 노란 줄은 그대로예요.' : ''); };
      stage.host.classList.add('tappable'); const flip = async (s) => { await c.audio.unlock(); if (c.dead) return; const on = !kick.includes(s); loan = null; if (seg) seg.set(null); put(on ? [...kick, s] : kick.filter((x) => x !== s)); if (!c.audio.playing) { if (on) c.audio.hit('kick'); if (!g.has('edit')) c.toast('듣기를 누르면 바뀐 비트가 바로 들려요'); return; }
        if (on) stage.strike('kick', s, .8, performance.now() / 1000); if (++edits < 3) g.text('edit', `북을 눌러 쿵을 세 번 바꿔요 ${edits}/3`); else if (!g.has('edit')) { n = 0; g.text('edit', '바꾼 비트를 한 마디 들어요'); } };
      stage.onpointer = (type, p, e) => { if (type !== 'down' || count || p.r < .1 || p.r > 1.2) return; e.preventDefault(); mark(-1); flip(p.step); };
      // 글쇠로도 할 수 있게: ←→로 자리를 고르고 ↑로 넣고 ↓로 뺀다. 고른 자리는 글쇠를 쓸 때만 보인다
      const spot = svgEl('circle', { class: 'bb-spot' }, stage.layer()), mark = (s) => { key = s; const q = stage.at(Math.max(0, s), .27), [x, y] = stage.px(q.x, q.y); spot.setAttribute('cx', x); spot.setAttribute('cy', y); spot.setAttribute('r', s < 0 ? 0 : stage.U * .12); }; let key = -1;
      c.onkey = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (count) return false; if (d) { if (key < 0) c.toast('↑로 쿵을 넣고 ↓로 빼요'); mark(key < 0 ? 0 : (key + d + 16) % 16); return true; } if (key < 0 || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return false; if (kick.includes(key) === (e.key === 'ArrowDown')) flip(key); return true; };
      c.onbeat = (ev) => { if (count) { count(ev.beat); if (!ev.loop && !ev.step) n = 0; if (++n >= BAR) whole = true; return; } n++; if (edits > 2 && !g.has('edit') && n > BAR) { g.ok('edit'); c.say('실제 음악에서 빌려 온 쿵이에요', '빠르기는 그대로 두고 쿵의 자리만 옮겨 왔어요. 셋을 번갈아 듣고, 쿵이 바뀌어도 남는 것을 찾아보세요.'); seg = c.seg([['a', '붐뱁 힙합'], ['b', '드럼앤베이스'], ['c', '하우스']], null, (k) => { loan = k; n = 0; put(LOAN[k]); if (!c.audio.playing) c.start(); }, '빌려 온 쿵'); c.reveal(c.add(row = c.row(seg))); }
        if (loan && n >= BAR && !heard.has(loan)) { heard.add(loan); if (heard.size < 3) g.text('borrow', `실제 음악의 쿵을 하나씩 들어요 ${heard.size}/3`); else { g.ok('borrow'); c.set(line, '쿵은 셋 다 다르지만, ‘딱’은 늘 둘째 박과 넷째 박에 있어요.'); c.add(go); } } };
      const go = c.btn('귀로만 가려 보기', () => { go.remove(); row.remove(); line.remove(); c.audio.stop(); ear(0); }, { primary: true });
      const R = [ // 쿵이 없는 백비트 / 백비트가 아닌 무늬(레게톤) / 쿵이 네 번인 백비트
        { bpm: 100, yes: true, keys: ['closedHat', 'snare'], p: P({ snare: { 4: 2, 12: 2 }, closedHat: { 0: 1, 2: 3, 3: 3, 4: 1, 6: 3, 8: 1, 10: 3, 11: 3, 12: 1, 14: 3 } }), good: '쿵이 하나도 없어도 백비트예요. 둘째 박과 넷째 박의 ‘딱’이면 충분해요.', bad: '쿵이 없어서 그렇게 골랐나요? 숫자를 보면서, ‘딱’이 몇에서 나는지만 들어 보세요.' },
        { bpm: 96, yes: false, keys: ['closedHat', 'snare', 'kick'], p: P({ kick: [0, 4, 8, 12], snare: { 3: 1, 6: 1, 11: 1, 14: 1 }, closedHat: H8 }), good: '‘딱’이 둘째 박과 넷째 박을 비켜 가요. 레게톤에서 쓰는 무늬예요. 백비트가 아니어도 멋진 비트예요.', bad: '‘딱’이 들리긴 하죠. 그런데 숫자 2와 4가 켜지는 순간에 나나요?' },
        { bpm: 118, yes: true, keys: ['closedHat', 'clap', 'kick'], p: P({ kick: [0, 4, 8, 12], clap: { 4: 2, 12: 2 }, closedHat: H8 }), good: '쿵이 박마다 나도 백비트예요. ‘짝’이 둘째 박과 넷째 박에 놓여서 그 두 박이 도드라져요.', bad: '쿵이 박마다 나서 헷갈리죠? 쿵은 흘려보내고, ‘짝’이 몇에서 나는지 들어 보세요.' } ];
      const ear = (i) => { const r = R[i]; n = 0; whole = false; stage.free({ light: 'dim' }); c.light('dim'); count = counter(c); stage.host.classList.remove('tappable');
        c.say(`백비트가 있을까요? ${i + 1}/3`, '처음 듣는 비트예요. 숫자는 몇째 박인지만 알려 줘요. 세게 치는 소리가 어느 박에 오는지 들어 보세요.'); c.transport({ bpm: r.bpm, get: () => ({ pattern: r.p, tones: BASS }) }); g.text('ear', '듣기를 누르고, 백비트가 있는지 골라요');
        const more = c.btn('다음 비트', () => { box.remove(); more.remove(); c.audio.stop(); ear(i + 1); }, { primary: true });
        const box = c.ask({ id: 'ear' + i, concept: '백비트', wide: true, q: '이 비트에 백비트가 있나요?', before: () => whole || (c.toast('먼저 듣기를 눌러 한 마디를 끝까지 들어요'), false), options: [true, false].map((v) => ({ t: v ? '있다' : '없다', ok: v === r.yes, why: v === r.yes ? r.good : r.bad })), done: () => { count = () => {}; g.text('ear', '다음 비트로 넘어가요'); c.text('불을 켰어요. 세게 치는 소리가 2와 4에 놓였는지 북에서 확인해 보세요.'); stage.ring({ lanes: r.keys }); stage.pattern(r.p); c.light('lit'); const hit = r.p.clap.some(Boolean) ? 'clap' : 'snare'; const f = () => stage.poly('b', r.p[hit].flatMap((v, s) => (v ? [s] : [])), { color: hit === 'clap' ? CLAP : SNARE, r: r.yes ? .9 : .425, width: 5, fill: false }); stage.onfit = f; f(); if (i < 2) c.add(more); else g.ok('ear'); } }); c.add(box); };
      stage.onfit = draw; put(kick);
    } },

    { id: 'song', name: '노래에 손뼉 얹기', extra: true, enter(c) {
      // 먼저 편한 박에, 그다음 한 박 옮겨서 친다. 두 자리를 다 쳐 본 뒤 노래의 ‘딱’이 어느 쪽과 함께 나는지 귀로 가린다
      const { stage } = c, SONG = P({ kick: [0, 8], snare: { 4: 2, 12: 2 } }), NEED = 6, R = [.6, .8], NAME = ['첫째 박과 셋째 박', '둘째 박과 넷째 박']; let set = [[], []], k = 0, first = 0, n = 0, plays = 0, open = false;
      const board = (l) => { stage.ring({ lanes: l, needle: false }); c.auto = false; stage.onfit = () => draw(); }; board(['clap']);
      const g = c.goals([['free', '영상을 틀고, 두 박에 한 번씩 북을 두드려 손뼉을 쳐요'], ['move', '손을 한 박 쉬었다가 다시 쳐요'], ['q', '물음에 답해요']]), msg = c.p('');
      const intro = ['노래에 손뼉을 얹어 보세요', '방탄소년단의 〈Butter〉예요. 두 박에 한 번씩, 마음 가는 박에 북을 두드려요. 친 자리가 북에 남아요.'];
      const spot = (v) => v.s ?? S.spot(v.q), draw = (hit) => set.forEach((l, i) => l.forEach((v) => { const p = stage.at(spot(v), R[i] + (v.n % 3 - 1) * .045); stage.grains.put('me' + v.n, { x: p.x, y: p.y, s: .05, a: 1, color: CLAP, shape: 'cluster', snap: v.n === hit }); if (v.n === hit) stage.grains.hit('me' + v.n, .8, performance.now() / 1000); }));
      const wipe = (i) => { set[i].forEach((v) => stage.grains.drop('me' + v.n)); set[i] = []; };
      const S = follow(c, { id: 'WMweEpGlu_U', t0: 6.2, bpm: 110, start: 6, end: 20, title: 'Butter', by: '방탄소년단 (2021)', pattern: P({ kick: [0, 8], snare: { 4: 2, 12: 2 }, closedHat: H8 }), onswap: () => { if (!open && k < 2) wipe(k); }, ontime: () => { again.hidden = true; }, onend: () => { again.hidden = false; if (!open && k < 2 && ++plays > 1) skip.hidden = false; } });
      const again = c.btn('처음부터 다시 듣기', () => S.film.play()), only = c.spare(S.film, S.alt('영상이 안 열리면 비트로 하기', 'bb-low')), skip = c.btn('듣고 바로 답하기', () => { k = 2; ask(); }, { cls: 'bb-low' }); again.hidden = skip.hidden = true;
      const ask = () => { skip.remove(); c.set(msg, ''); g.ok('free'); g.ok('move'); c.say('이제 손을 멈추고 들어 보세요', '노래에서 가장 날카롭게 튀는 ‘딱’을 찾아요. 어느 손뼉과 같은 때에 나나요?'); c.add(q); };
      c.tap({ sound: 'clap', vel: .6, mark: false, onTap(i) {
        if (k > 1) return; const t = S.hear(i.e); if (t == null) { c.toast(S.film.playing || S.film.coming ? '노래가 나오면 두드려요' : '먼저 영상을 틀어요'); return; }
        const L = set[k]; L.push({ q: t, n: ++n }); if (L.length > NEED) stage.grains.drop('me' + L.shift().n); draw(n); if (n > 40) skip.hidden = false;
        const odd = L.filter((v) => S.beat(v.q) % 2).length, got = k ? (first ? L.length - odd : odd) : L.length, full = L.length >= NEED; g.text(k ? 'move' : 'free', `${k ? `${NAME[1 - first]}에` : '두 박에 한 번씩'} 손뼉을 쳐요${k || !full ? ` ${Math.min(NEED - full, got)}/${NEED}` : ''}`); if (!full) return;
        if (!S.steady()) { c.set(msg, '박과 박 사이에 들어간 손뼉이 있어요. 고개가 내려가는 순간에 쳐 보세요.'); return; } if (odd > 1 && odd < NEED - 1) { c.set(msg, '박마다 이어서 쳤어요. 한 번 치고, 한 박은 쉬어요.'); return; } const side = odd > 2 ? 1 : 0; c.set(msg, '');
        if (!k) { first = side; k = 1; S.forget(); g.ok('free'); c.say(`손뼉이 ${NAME[side]}에 모였어요`, `이번에는 ${NAME[1 - side]}으로 옮겨 볼까요? 손을 한 박만 쉬었다가 이어서 쳐요.`); }
        else if (side === first) c.set(msg, `아직 ${NAME[side]}이에요. 한 박을 더 기다렸다가 쳐 보세요.`); else { k = 2; ask(); }
      } }); const down = stage.onpointer;
      const q = c.ask({ id: 'song', concept: '백비트', q: '노래의 ‘딱’은 어느 손뼉과 함께 나나요?', options: [
        { t: '첫째 박과 셋째 박의 손뼉', why: '첫째 박과 셋째 박에는 낮은 ‘쿵’이 나요. 영상을 다시 틀고, 하나-둘-셋-넷을 세면서 높은 소리만 골라 들어 보세요.' }, { t: '둘째 박과 넷째 박의 손뼉', ok: true, why: '이 노래도 [[백비트]]로 가요. 둘째 박과 넷째 박의 손뼉은 ‘딱’에, 첫째 박과 셋째 박의 손뼉은 ‘쿵’에 힘을 보태요.' }, { t: '두 손뼉 모두와 함께 난다', why: '그러면 한 마디에 ‘딱’이 네 번 나야 해요. 하나-둘-셋-넷을 세는 동안 ‘딱’이 몇 번 나는지 세어 보세요.' } ],
        done: () => { if (open) return; open = true; k = 2; const old = c.mem('song', null); if (!n && old) set = old.map((l) => l.map((s) => ({ s, n: ++n }))); else { set.forEach((l) => l.forEach((v) => { v.s = +S.spot(v.q).toFixed(2); })); if (n) c.keep('song', set.map((l) => l.map((v) => v.s))); } skip.remove(); g.ok('free'); g.ok('move');
          board(['clap', 'snare', 'kick']); stage.onpointer = down; stage.pattern(SONG); draw(); S.run((s, b, t) => { for (const x of ['kick', 'snare']) if (SONG[x][s]) stage.strike(x, s, .85, t); }); c.say('내 손뼉과 노래를 겹쳤어요', '빨간 ‘쿵’과 노란 ‘딱’은 이 노래에서 재어 찾은 자리예요. 영상을 다시 틀면 북이 노래와 함께 뛰어요.'); if (!S.playing) again.hidden = false; g.ok('q'); } });
      c.say(...intro); c.add(S.film.el, msg, again, only, skip); if (c.store.q('backbeats.song@백비트')?.ok) c.add(q);
    } },

    { id: 'extra', name: '한 박 끼워 넣기', extra: true, enter(c) {
      const { stage } = c, BARS = 80, STEPS = (BARS * 4 + 40) * 2, DY = .29, X = (k) => -.8 + k * .4, Y = (r) => .74 - (r - scroll) * DY, tones = []; let len, start, pat, cur = 0, scroll = 0, put = -1, rows = new Map();
      // 관객은 두 박마다 손뼉을 친다(바뀌지 않음). 연주자의 마디만 길어질 수 있다
      const build = () => { start = [0]; const s = { kick: {}, closedHat: {}, pedalHat: {}, snare: {}, clap: {} }; tones.length = 0; for (let i = 0; i < BARS; i++) { const b = start[i] * 2; start.push(start[i] + len[i]); s.kick[b] = 1; s.kick[b + 4] = 3; for (const k of [0, 2, 3, 4, 6, 7]) s.closedHat[b + k] = 3; s.pedalHat[b + 2] = 1; s.pedalHat[b + 6] = 1; [33, 37, 40, 42].forEach((m, k) => tones.push({ step: b + k * 2, midi: m + (i % 2 && k === 3 ? 1 : 0), len: 1.8, vel: k ? .6 : .9, voice: 'bass' })); if (len[i] > 4) { s.snare[b + 8] = 1; tones.push({ step: b + 8, midi: 32, len: 1.8, vel: .8, voice: 'bass' }); } } for (let b = 0; b < STEPS; b += 4) s.clap[b] = 2; pat = P(s, STEPS); };
      const cell = (b) => { let i = Math.max(0, cur - 2); while (i < BARS && start[i + 1] <= b) i++; return { i, k: b - start[i] }; }, reset = () => { len = Array(BARS).fill(4); cur = 0; put = -1; build(); paint(); };
      stage.free({ steps: STEPS, perBeat: 2 }); const band = stage.layer(), cols = stage.layer(); const head = [0, 1, 2, 3].map((k) => svgEl('text', { class: 'bb-h' }, cols, k + 1)), shade = [1, 3].map(() => svgEl('rect', { class: 'bb-col', rx: 10 }, cols));
      const next = () => { const p = c.audio.pos(); let i = p && c.audio.playing ? cell(Math.floor(p.step / 2)).i : cur; if (p && c.audio.playing && start[i + 1] - p.step / 2 < .8) i++; return i; }; // 마디가 거의 끝났으면 다음 마디에 넣는다
      const paint = () => { // 마디 하나가 한 줄. 줄마다 연주자의 박(점)과 관객의 손뼉(가루)
        const U = stage.U; band.replaceChildren(); rows = new Map(); stage.grains.clear('c'); for (let i = Math.max(0, cur - 2); i < Math.min(BARS, cur + 8); i++) { const r = svgEl('g', {}, band), w = (len[i] - 1) * .4 + .36; svgEl('rect', { class: 'bb-strip' + (len[i] > 4 ? ' long' : ''), x: stage.px(X(0) - .18, 0)[0], y: -U * .12, width: w * U, height: U * .24, rx: 10 }, r); for (let k = 0; k < len[i]; k++) { const x = stage.px(X(k), 0)[0]; if ((start[i] + k) % 2) svgEl('circle', { class: 'bb-dot', cx: x, cy: 0, r: U * .02 }, r); if (k === 4) svgEl('text', { class: 'bb-plus', x: x + U * .115, y: -U * .065, 'font-size': U * .08 }, r, '+1'); } rows.set(i, r); }
        head.forEach((e, k) => { const [x, y] = stage.px(X(k), 1.0); e.setAttribute('x', x); e.setAttribute('y', y); e.setAttribute('font-size', U * .13); }); shade.forEach((e, j) => { const [x, y] = stage.px(X(1 + j * 2) - .16, 1.09); e.setAttribute('x', x); e.setAttribute('y', y); e.setAttribute('width', U * .32); e.setAttribute('height', U * 2.24); }); place(); };
      const fade = (y) => Math.max(0, Math.min(1, Math.min((.9 - y) / .1, (y + 1.14) / .1)));
      const place = () => { for (const [i, r] of rows) { const y = Y(i), a = fade(y); r.setAttribute('transform', `translate(0 ${stage.px(0, y)[1].toFixed(1)})`); r.style.opacity = a; for (let k = 0; k < len[i]; k++) { const b = start[i] + k; if (b % 2 === 0) stage.grains.put('c' + b, { x: X(k), y, s: .075, a, color: CLAP, shape: 'cluster', snap: true }); } } stage.wakeup(); };
      c.every((t, dt) => { const to = Math.max(0, cur - 2); if (Math.abs(to - scroll) < .002) return; scroll += (to - scroll) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - scroll) < .004) scroll = to; place(); });
      c.say('관객의 손뼉을 회색 칸으로 옮겨 보세요', '관객은 두 박마다 손뼉을 치고, 멈추거나 바꾸지 않아요. 연주자인 내가 마디 하나에 박을 더 넣으면 어떻게 될까요?');
      const g = c.goals([['add', '듣기를 누르고, 연주가 흐를 때 한 박을 끼워 넣어요'], ['see', '손뼉이 어느 칸으로 가는지 지켜봐요'], ['q', '물음에 답해요']]), line = c.p('', 'big');
      const add = () => { if (!c.audio.playing) { c.toast('먼저 듣기를 눌러 연주를 시작해요'); return; } if (put >= 0 && !g.has('see')) { c.toast('손뼉이 어느 칸으로 가는지 먼저 지켜봐요'); return; } const i = next(); if (i > BARS - 4 || len[i] > 4) return; len[i] = 5; put = i; build(); paint(); g.ok('add'); };
      c.add(c.btn('한 박 끼워 넣기', add, { primary: true }), line);
      c.transport({ bpm: 126, get: () => { reset(); return { getPattern: () => pat, tones, steps: STEPS, stepsPerBeat: 2, beatsPerBar: 4, swing: 1, crowd: 10, loops: 1 }; } });
      const tell = () => { const odd = start[cur] % 2; c.set(line, len[cur] > 4 ? '이 마디만 <b>다섯 박</b>이에요.' : `손뼉이 <b>${odd ? '둘째 박과 넷째 박' : '첫째 박과 셋째 박'}</b>에 떨어져요.`); };
      c.onbeat = (ev, t) => { if (ev.step % 2) return; const b = ev.step / 2, w = cell(b); if (w.i !== cur) { cur = w.i; paint(); } if (!w.k) tell(); if (b % 2 === 0) stage.grains.hit('c' + b, .9, t);
        if (put >= 0 && w.i === put + 2 && !w.k && g.has('add') && !g.has('see')) { g.ok('see'); c.say('손뼉은 그대로, 마디가 밀렸어요', '관객은 두 박마다 똑같이 쳤어요. 한 마디가 다섯 박이 되자, 그 뒤로 손뼉이 둘째 박과 넷째 박에 떨어져요.'); c.add(q, ...(q.solved() ? [story, root] : [])); } };
      stage.ball({ per: 2, group: 4, high: .1, size: .032, first: 1, at: (st) => { const b = st / 2, i = Math.floor(b), f = b - i, p = cell(i), n = cell(i + 1), a = Y(p.i), z = Y(n.i); return { x: X(p.k) + (X(n.k) - X(p.k)) * f, y: a + (z - a) * f + .1 }; } });
      const q = c.ask({ id: 'again', concept: '박자', q: '한 박을 한 번 더 끼워 넣으면 손뼉은 어디에 떨어질까요?', options: [
        { t: '다시 첫째 박과 셋째 박', ok: true, why: '관객은 두 박마다 쳐요. 그래서 마디가 두 박 밀리면 처음 자리로 돌아와요. 단추를 눌러 확인해 보세요.' }, { t: '그대로 둘째 박과 넷째 박', why: '단추를 한 번 더 눌러 확인해 보세요. 손뼉은 그대로 가는데 마디가 또 밀려요.' }, { t: '박과 박 사이', why: '한 박을 통째로 넣었어요. 반 박이 아니라서 손뼉은 늘 박 위에 떨어져요.' } ], done: () => { g.ok('q'); if (q.isConnected) c.add(story, root); } });
      const story = c.p('정말 이렇게 한 연주자가 있어요. 다음 장면에서 공연을 들어 봐요.');
      const root = c.fold('백비트는 누가 처음 만들었을까요?', c.p('한 사람이 발명한 것이 아니에요. 미국 흑인들이 함께 노래하며 치던 손뼉과 발 구르기에서 이어졌다고 봐요. 1950년대 로큰롤과 함께 세계로 퍼졌고, 지금은 드럼의 스네어가 주로 맡아요.'));
      stage.onfit = paint; reset(); tell();
    } },

    { id: 'show', name: '공연에서 찾기', extra: true, enter(c) {
      // 손뼉이 옮겨 가는 때를 귀로 찾아 띠에 표시한다. 약 40초는 언론 보도와 영상 속 악보(5/4 마디)로 확인한 값이라 앞뒤로 넉넉하게 본다
      const { stage } = c, A = 10, B = 60, OK = [38, 50], K = {}; let mark = c.mem('show', null), tight = false, open = false, told = false, miss = 0, zone = null; stage.free(); c.auto = false;
      const lay = stage.layer(), cur = svgEl('path', { class: 'bb-cur' }, stage.layer()), box = c.h('div.bb-film'), X = (t) => K.x + (t - A) / (B - A) * K.w, txt = (x, y, t, cls) => svgEl('text', { x, y, class: cls }, lay, t), rect = (x, y, w, h, cls) => svgEl('rect', { x, y, width: Math.max(0, w), height: h, rx: 6, class: cls }, lay);
      const g = c.goals([['find', '영상을 틀고, 손뼉이 발과 엇갈리기 시작하면 영상 아래를 눌러요'], ['q', '물음에 답해요']]), msg = c.p('');
      const F = c.film({ id: 'mI-CU2VTVic', start: A, end: B, title: '해리 코닉 주니어의 공연', by: '피아노를 치며 ‘Come by Me’를 불러요', onend: () => { if (open) return; if (mark == null) { c.set(msg, '아직 누른 곳이 없어요. 처음에는 ‘하나’에 발과 손뼉이 함께 나요. 그 짝이 깨지는 때를 찾아요.'); again.hidden = false; } else judge(); } }, null);
      box.append(F.el); stage.on.append(box); const free = () => { const a = document.activeElement; if (a && a.tagName === 'IFRAME') a.blur(); };
      const draw = () => { const small = stage.w < 520, rest = small ? 210 : 230, w = Math.min(stage.w, 1200, Math.max(200, stage.h - rest) * 16 / 9), fh = Math.max(200, w * 9 / 16), x = (stage.w - w) / 2; box.style.cssText = `left:${x}px;width:${w}px;height:${fh}px`; Object.assign(K, { x: x + 4, w: w - 8, y: fh + 34, h: 34, z: fh + 104 }); lay.replaceChildren();
        if (open) { rect(X(A), K.y, X(39) - X(A) - 2, K.h, 'bb-seg'); rect(X(39), K.y, X(42) - X(39), K.h, 'bb-five'); rect(X(42) + 2, K.y, X(B) - X(42) - 2, K.h, 'bb-seg'); txt((X(A) + X(39)) / 2, K.y + K.h / 2, '손뼉 첫째·셋째 박', 'bb-s'); txt((X(42) + X(B)) / 2, K.y + K.h / 2, small ? '둘째·넷째 박' : '손뼉 둘째·넷째 박', 'bb-s'); } else { rect(K.x, K.y, K.w, K.h, 'bb-seg'); if (tight) rect(X(35), K.y, X(47) - X(35), K.h, 'bb-near'); }
        for (let t = A; t <= B; t += 10) txt(Math.min(K.x + K.w - 14, Math.max(K.x + 14, X(t))), K.y + K.h + 16, `0:${t}`.replace('0:60', '1:00'), 'bb-t'); if (mark != null) { svgEl('path', { d: `M${X(mark)} ${K.y - 6}V${K.y + K.h}`, class: 'bb-mark' }, lay); txt(Math.min(K.x + K.w - 30, Math.max(K.x + 30, X(mark))), K.y - 17, '내가 누른 곳', 'bb-t on'); }
        if (!open) { const zh = Math.max(60, Math.min(120, stage.h - K.z - 4)); zone = rect(K.x, K.z, K.w, zh, 'bb-zone'); txt(stage.w / 2, K.z + zh / 2, '손뼉이 발과 엇갈리면 여기를 눌러요', 'bb-here'); }
        if (told) { const bw = K.w / 13, H = Math.min(112, bw * 1.7), y = K.z + H / 2; for (const [b, len] of [[0, 4], [4, 5], [9, 4]]) { rect(K.x + b * bw + 3, y - H / 2, len * bw - 6, H, 'bb-strip' + (len > 4 ? ' long' : '')); for (let i = 0; i < len; i++) txt(K.x + (b + i + .5) * bw, y + H * .28, i + 1, 'bb-s' + ((b + i) % 2 ? ' bb-off' : '')); } for (let b = 0; b < 13; b += 2) { const [ux, uy] = stage.un(K.x + (b + .5) * bw, y - H * .17); stage.grains.put('c' + b, { x: ux, y: uy, s: Math.min(24, bw * .3) / stage.U, a: 1, color: CLAP, shape: 'cluster' }); } stage.wakeup(); } }; // 네 박, 다섯 박, 네 박: 손뼉은 두 박마다 그대로
      const press = () => { free(); if (open) return; const t = F.playing ? F.time() : null; if (t == null || t < A - 1 || t > B + 1) { c.toast(F.playing || F.coming ? '공연이 나오면 눌러요' : '먼저 영상을 틀어요'); return; } mark = t; c.set(msg, ''); draw(); const z = zone; z.classList.add('on'); c.later(() => z.classList.remove('on'), 160); if (sure.hidden) { sure.hidden = false; c.reveal(sure); } g.text('find', '더 뚜렷한 곳이 있으면 다시 누르고, 정했으면 확인해요'); };
      const judge = () => { const ok = mark >= OK[0] && mark <= OK[1]; c.store.answer('backbeats.show-find@듣기', ok); sure.hidden = true; again.hidden = false; if (ok) { reveal(); return; } if (++miss > 1) tight = true; draw(); g.text('find', '띠를 눌러 다시 듣고, 손뼉이 발과 엇갈리기 시작하면 아래를 눌러요');
        c.set(msg, miss > 2 ? '약 40초부터예요. 띠에서 그 조금 앞을 눌러 듣고, ‘하나’에 손뼉이 비는 때 아래를 눌러 보세요.' : miss > 1 ? '진하게 칠한 구간에 있어요. 띠를 누르면 그 자리부터 들려요. ‘하나’에 발만 나고 손뼉은 비는 때를 찾아요.' : `그 자리보다 조금 ${mark < OK[0] ? '뒤' : '앞'}예요. 띠를 누르면 그 자리부터 다시 들을 수 있어요.`); };
      const reveal = () => { if (open) return; open = true; if (mark != null) c.keep('show', mark); only.remove(); sure.remove(); again.hidden = false; again.textContent = '바뀌는 곳 다시 보기'; c.set(msg, ''); draw(); c.say('약 40초부터 손뼉이 옮겨 갔어요', '진한 칸이 바뀌는 곳이에요. 다시 보면서 영상 속 악보의 박자표도 살펴보세요.'); g.ok('find'); c.add(q); };
      const sure = c.btn('여기로 정했어요', () => judge(), { primary: true }), again = c.btn('처음부터 다시 보기', () => F.play(open ? 33 : A)), only = c.btn('영상이 안 열리면 바로 보기', () => reveal(), { cls: 'bb-low' }); sure.hidden = again.hidden = true;
      const q = c.ask({ id: 'show', concept: '박자', q: '손뼉은 왜 둘째 박과 넷째 박으로 옮겨 갔을까요?', options: [
        { t: '관객이 손뼉을 한 박 쉬었다', why: '바뀌는 곳을 다시 보면서 손뼉만 따라 쳐 보세요. 손뼉 사이가 벌어지는 때가 있나요?', act: () => F.play(33) }, { t: '연주가 갑자기 빨라졌다', why: '발로 박을 밟으면서 다시 들어 보세요. 박 사이의 간격이 달라지나요?', act: () => F.play(33) }, { t: '연주자가 마디 하나에 한 박을 더 넣었다', ok: true, why: '그 마디만 다섯 박이에요. 영상 속 악보에도 5/4라고 적혀 있어요. 관객은 두 박마다 그대로 쳤는데, 마디가 한 박 밀렸어요.' } ], done: () => { told = true; box.classList.add('bb-told'); reveal(); draw(); g.ok('q'); } });
      c.tapping = true; c.tapFrom = press; stage.host.classList.add('tappable'); c.onleave = () => stage.host.classList.remove('tappable');
      stage.onpointer = (type, p, e) => { if (type !== 'down') return; e.preventDefault(); const [px, py] = stage.px(p.x, p.y); if (py > K.y - 10 && py < K.y + K.h + 24 && F.frame) { F.play(Math.max(A, Math.min(B - 3, A + (px - K.x) / K.w * (B - A)) - 1)); return; } if (py > K.z - 10) press(); };
      c.every(() => { const t = F.frame && F.time(); cur.setAttribute('d', t && t >= A && t <= B ? `M${X(t).toFixed(1)} ${K.y - 5}V${K.y + K.h + 5}` : ''); });
      c.say('손뼉이 옮겨 가는 때를 찾아요', '발로 ‘하나’를 밟으며 들어요. 처음에는 관객의 손뼉이 발과 함께 나요.'); c.add(msg, sure, again, only, c.p('악보를 붙인 사람이 따로 올린 영상이에요.', 'hint')); stage.onfit = draw; draw();
      if (c.store.q('backbeats.show@박자')?.ok) c.add(q);
    } },
  ],
};
