import { P, blank, INST } from '../inst.js';
import { svgEl } from '../stage.js';
import { clamp, median, mmss, reducedMotion } from '../util.js';
// 소리 시계는 늘 1초에 S칸씩 돈다. 박은 그 위의 실제 시간 자리에 놓인다(칸 사이 나머지는 micro로). 그래서 템포를 바꿔도 바늘은 빨라지지 않는다
const S = 25, RED = INST.kick.color, HAT = [0, 2, 4, 6, 8, 10, 12, 14];

// ---- 초 눈금: 끝까지 움직이지 않는 자 ----
function ruler(c, secs, { top = 1.02, bottom = -1.1, left = .16, right = .3 } = {}) {
  const { stage } = c, g = stage.layer(), now = svgEl('line', { class: 'tp-now', style: 'display:none' }, stage.layer());
  const A = { secs, X: (t) => A.x0 + t * A.k, T: (x) => (x - A.x0) / A.k, px: (t, y) => stage.px(A.X(t), y), show(v) { g.setAttribute('class', v ? 'tp-ax' : 'tp-ax off'); },
    draw() { const W = stage.w / stage.U; A.x0 = left - W / 2; A.k = (W - left - right) / secs; g.replaceChildren(); for (let i = 0; i <= secs; i++) { const [x, y1] = A.px(i, top), y2 = A.px(i, bottom)[1]; svgEl('line', { x1: x, x2: x, y1, y2 }, g); svgEl('text', { x, y: y1 - 14, class: 'tp-s' }, g, `${i}초`); } },
    needle(s) { now.style.display = s == null ? 'none' : ''; if (s == null) return; const [x, y1] = A.px(s, top), y2 = A.px(s, bottom)[1]; for (const [k, v] of [['x1', x], ['x2', x], ['y1', y1], ['y2', y2]]) now.setAttribute(k, v); } };
  A.show(true); A.draw(); return A;
}
const arc = (A, a, b, y, high) => { const p = A.px(a, y), q = A.px(b, y), up = p[1] - A.px(a, y + high)[1]; return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}Q${((p[0] + q[0]) / 2).toFixed(1)} ${(p[1] - up * 2).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; };

// ---- 아코디언: 박 하나를 잡아 끌면 모든 박 사이가 함께 벌어지고 좁아진다 ----
function accordion(c, A, { y, size = .075, min, max, gap, rest = 0, also, pick, onmove, onup }) { // rest: 눈금 끝까지 간 뒤 쉬는 초. 박이 눈금에 딱 나누어떨어지지 않아도 마지막 간격이 짧게 들리지 않게 한다
  const { stage } = c, lay = stage.layer(), ballG = svgEl('g', { class: 'ball' }, stage.layer()), ball = svgEl('circle', { class: 'bd' }, ballG), still = reducedMotion(), cap = Math.ceil(A.secs / min) + 1; let goal = gap, rate = 14, grab = null;
  const M = { gap, n: 0, pattern: null, micro: {}, high: (g) => .4 * g * g }; // 같은 힘으로 떨어지는 공이라 간격이 좁으면 낮게 튄다
  M.lay = (g) => {
    M.gap = clamp(g, min, max); const p = blank((A.secs + rest) * S), m = []; M.n = 0; let d = ''; if (also) also(p);
    for (let k = 0; k < cap; k++) { const t = k * M.gap, on = A.secs - t > .3 * M.gap, i = Math.round(t * S); if (on) { p.kick[i] = 1; m[i] = (t - i / S) * 1000; M.n++; if (t + M.gap < A.secs + .001) d += arc(A, t, t + M.gap, y + size * .9 + .045, M.high(M.gap)); } stage.grains.put('b' + k, { x: A.X(Math.min(t, A.secs)), y, s: size, a: on ? 1 : 0, color: RED, shape: 'disc', snap: true }); }
    M.pattern = p; M.micro.kick = m; lay.replaceChildren(); svgEl('path', { d, class: 'tp-arc' }, lay);
    const [x, y0] = A.px(M.gap * 2, y - size - .03), y1 = A.px(0, y - size - .13)[1]; svgEl('line', { x1: x, x2: x, y1: y0, y2: y1, class: 'tp-stem' }, lay); svgEl('rect', { x: x - 34, y: y1, width: 68, height: 28, rx: 14, class: 'tp-h' }, lay); svgEl('text', { x, y: y1 + 15, class: 'tp-g' }, lay, '← →'); stage.wakeup();
  };
  M.to = (g, r = 14) => { goal = clamp(g, min, max); rate = r; };
  c.every((t, dt, pos) => {
    if (Math.abs(goal - M.gap) > 1e-6) M.lay(Math.abs(goal - M.gap) < .0008 ? goal : M.gap + (goal - M.gap) * (1 - Math.exp(-dt * rate)));
    const raw = pos ? pos.step / S : 0, idle = raw >= A.secs, s = idle ? 0 : raw, f = s / M.gap % 1, [bx, by] = A.px(s, y + size * .9 + .045 + (still ? 0 : 4 * f * (1 - f) * M.high(M.gap))); ball.setAttribute('cx', bx); ball.setAttribute('cy', by); ball.setAttribute('r', stage.U * .045); A.needle(pos && !idle ? s : null);
  });
  stage.host.classList.add('tappable'); c.onleave = () => stage.host.classList.remove('tappable');
  stage.onpointer = (type, p, e) => {
    if (type === 'down') { if (pick && pick(p)) return; const k = clamp(Math.round(A.T(p.x) / M.gap), 1, M.n - 1); if (p.y < y - .5 || p.y > y + .6) return; grab = { k, d: A.T(p.x) - k * M.gap }; e.preventDefault(); try { stage.host.setPointerCapture(e.pointerId); } catch { /* 옛 기기 */ } }
    else if (type === 'move' && grab) { M.to((A.T(p.x) - grab.d) / grab.k, 45); onmove && onmove(goal); }
    else if (type !== 'move' && grab) { grab = null; onup(goal); }
  };
  M.play = () => ({ getPattern: () => M.pattern, micro: M.micro, bpm: 60, steps: (A.secs + rest) * S, stepsPerBeat: S }); M.rest = (v) => { rest = v; M.lay(M.gap); if (c.audio.playing) c.audio.set({ steps: (A.secs + rest) * S }); }; M.hit = (ev, t) => { if (ev.hits.some((q) => q.inst === 'kick')) stage.grains.hit('b' + Math.round(ev.step / S / M.gap), .8, t); }; M.lay(gap); return M;
}

// ---- 영상은 무대 위쪽에, 그 아래(px로 rest만큼은 꼭 남긴다. 칠판에서는 글자가 커서 1.45배)는 모두 두드리는 곳 ----
export const zoom = () => (document.body.classList.contains('board') ? 1.45 : 1);
export function filmTop(c, rest) {
  const { stage } = c, box = c.h('div', { style: { position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)' } }); stage.on.append(box);
  const F = { f: null, y: 0, fit() { const w = Math.min(stage.w, Math.max(300, (stage.h - rest * zoom()) * 16 / 9)); box.style.width = w + 'px'; F.y = Math.max(200, w * 9 / 16) + 10; },
    // 구간이 끝난 화면에서 영상의 재생 단추를 누르면 끝 너머로 가지 않고 처음부터 다시 튼다
    put(o) { if (F.f) F.f.stop(); const f = F.f = c.film({ ...o, onplay: () => { if (f.time() > o.end - .5) c.later(() => { if (F.f === f) { F.again(); o.onplay(); } }, 80); else o.onplay(); } }, 'none'); F.again = () => { f.at = o.start; f.stamp = performance.now(); f.play(); }; box.replaceChildren(f.el); return f; },
    free() { const a = document.activeElement; if (a && a.tagName === 'IFRAME') a.blur(); } }; // 영상을 누른 뒤에도 스페이스로 두드릴 수 있게
  F.fit(); return F;
}

export default {
  id: 'tempo', label: '비트의 빠르기: 템포(BPM)', title: '템포', minutes: 10,
  goal: '박과 박 사이를 늘이고 줄여 빠르기를 바꿔요', motif: { n: 16, p: { kick: [0, 4, 8, 12] } },
  tip: '<b>10분.</b> 빨라지는 것은 시간이 아니라 박이 돌아오는 간격이에요. 첫 장면에서 “공이 4초 자리까지 가는 데 걸리는 시간도 짧아졌나요?”라고 물어보세요. 둘째 장면은 화면을 보기 전에 손을 들어 예상을 나누면 좋아요. 하이햇 말고 발로 박을 밟게 하면 차이가 분명해져요. 마지막 두 장면은 안 해도 되고, 점수가 없어요. 〈산왕의 궁전에서〉는 큰 화면에 틀고 다 같이 책상을 두드려도 좋아요.',
  scenes: [
    { id: 'gap', name: '박 사이', enter(c) {
      const { stage } = c, Y = .4, seen = new Set(), rowY = (n) => -.12 - (n - 4) * .152; stage.free({ steps: 100, perBeat: S }); let N = 6, A = ruler(c, 4); const rows = stage.layer();
      c.say('박을 잡고 밀고 당겨 보세요', '빨간 박을 잡아 옆으로 움직이면 [[템포]]가 바뀌어요. 세로줄은 1초마다 그은 눈금이에요.');
      const g = c.goals([['fast', '빨간 박을 잡아 왼쪽으로 끝까지 모아요'], ['slow', '이번에는 오른쪽으로 끝까지 벌려요'], ['q', '물음에 답해요']]);
      const paint = () => { rows.replaceChildren(); for (let n = 4; n <= 10; n++) { const [x1, y] = A.px(0, rowY(n)), x2 = A.px(4, 0)[0]; svgEl('line', { x1, x2, y1: y, y2: y, class: 'tp-row' }, rows); if (seen.has(n)) svgEl('text', { x: x2 + stage.U * .15, y, class: 'tp-n' + (n === N ? ' on' : '') }, rows, `${n}번`); } };
      const print = (n, instant) => { const fresh = !seen.has(n); seen.add(n); for (let k = 0; k < n; k++) { const o = { x: A.X(k * 4 / n), s: .034, a: 1, color: RED, shape: 'dot', ease: 7 }; if (fresh && !instant) stage.grains.put(`r${n}:${k}`, { ...o, y: Y, snap: true }); stage.grains.put(`r${n}:${k}`, { ...o, y: rowY(n), snap: instant }); } }; // 멈춘 빠르기마다 아래에 자국이 남는다
      const settle = (gap) => { N = clamp(Math.round(4 / gap), 4, 10); M.to(4 / N); s.set(N); print(N); paint(); if (!c.audio.playing) c.app.toggle(); if (N === 10) g.ok('fast'); if (N === 4) g.ok('slow'); if (seen.has(4) && seen.has(10) && !q.isConnected) c.add(q); };
      const M = accordion(c, A, { y: Y, min: .4, max: 1, gap: 4 / N, onup: settle, onmove: (v) => s.set(Math.round(4 / v)), pick: (p) => { const n = 4 + Math.round((-.12 - p.y) / .152); if (p.y > -.03 || !seen.has(n)) return false; settle(4 / n); return true; } });
      const s = c.add(c.slider({ label: '4초 동안 뛴 박', min: 4, max: 10, value: N, format: (v) => `${v}번`, ends: ['느리게', '빠르게'], input: (v) => M.to(4 / v), change: (v) => settle(4 / v) }));
      const q = c.ask({ id: 'gap', concept: '템포', multi: true, q: '템포를 올렸을 때 바뀐 것을 모두 골라요.', options: [{ t: '박과 박 사이의 간격', ok: true }, { t: '4초 안에 들어가는 박의 수', ok: true }, { t: '공이 0초에서 4초까지 가는 데 걸리는 시간', why: '검은 공만 보면서 다시 빠르게 해 보세요. 공은 언제나 4초 만에 오른쪽 끝에 닿아요.' }], after: '박 사이가 좁아지면 같은 시간에 박이 더 많이 들어가요. 시간이 빨리 가는 게 아니에요. 이 간격으로 정해지는 빠르기가 [[템포]]예요.', done: () => g.ok('q') });
      stage.onfit = () => { A.draw(); M.lay(M.gap); paint(); [...seen].forEach((n) => print(n, true)); }; print(N, true); paint();
      c.transport({ get: M.play }); c.onbeat = (ev, t) => { M.hit(ev, t); if (ev.hits.length) stage.grains.hit(`r${N}:${Math.round(ev.step / S / M.gap)}`, .4, t); };
    } },

    { id: 'dense', name: '소리가 많으면 빠를까', enter(c) {
      const { stage } = c, off = {}, R = { a: { t: 'ㄱ', bpm: 80, steps: 16, y: .36, hat: 1 }, b: { t: 'ㄴ', bpm: 120, steps: 24, y: -.62, hat: 4 } }; let A = null, lit = false, T = null; const xs = { a: [], b: [] }; // 두 비트 모두 한 바퀴가 3초
      const pat = (r) => { const o = { kick: [], snare: [], closedHat: [] }; for (let i = 0; i < r.steps; i++) { if (i % 8 === 0) o.kick.push(i); if (i % 8 === 4) o.snare.push(i); if (i % r.hat === 0) o.closedHat.push(i); } return P(o, r.steps); };
      c.say('어느 쪽 템포가 더 빠를까요?', '북을 가렸어요. 두 비트를 듣고 먼저 예상해 보세요.'); const hide = c.dark(['closedHat', 'snare', 'kick']);
      const g = c.goals([['hear', 'ㄱ과 ㄴ을 모두 들어요'], ['guess', '템포가 더 빠른 쪽을 예상해요'], ['a', 'ㄱ의 ‘쿵’과 ‘딱’에 맞춰 여덟 번 두드려요'], ['b', 'ㄴ을 틀고 ‘쿵’과 ‘딱’에 맞춰 여덟 번 두드려요'], ['q', '물음에 답해요']]);
      const cmp = c.compare(['a', 'b'].map((key) => ({ key, t: `비트 ${R[key].t}`, need: 22, play: () => ({ getPattern: () => pat(R[key]), getMuted: () => off, steps: R[key].steps, bpm: R[key].bpm }) })), { need: () => { g.ok('hear'); c.add(guess); }, onpick: (k) => { if (T && !g.has(k)) fresh(k); } }); c.add(cmp.el);
      const guess = c.h('div.tp-guess', {}, c.p('템포가 더 빠른 쪽은?', 'big'), c.row(...[['a', 'ㄱ'], ['b', 'ㄴ'], ['same', '비슷해요']].map(([v, t]) => c.btn(t, () => { c.keep('guess', v); g.ok('guess'); guess.remove(); measure(); }))));
      const msg = c.p(''), quiet = c.btn('‘츠’ 빼고 듣기', (b) => { off.closedHat = true; b.remove(); }), names = stage.layer(), lines = stage.layer();
      const draw = () => { if (!A) return; A.draw(); names.replaceChildren(); lines.replaceChildren(); for (const k of ['a', 'b']) { const r = R[k], [x, y] = A.px(0, r.y); svgEl('text', { x: x - stage.U * .13, y, class: 'tp-name' }, names, r.t); svgEl('line', { x1: x, x2: A.px(3, 0)[0], y1: y, y2: y, class: 'tp-row' }, names); if (lit) for (let t = 0; t < 2.99; t += 60 / r.bpm) svgEl('path', { d: arc(A, t, t + 60 / r.bpm, r.y + .09, .12), class: 'tp-arc' }, lines); } if (lit) { for (const k of ['a', 'b']) spread(k); return; }
        const k = g.has('a') ? 'b' : 'a'; if (!xs[k].length && !g.has(k)) svgEl('text', { x: A.px(1.5, 0)[0], y: A.px(0, R[k].y + .16)[1], class: 'tp-here' }, names, `비트 ${R[k].t}에 맞춰 여기를 두드려요`); }; // 빈 눈금에서 어디를 어떻게 할지 바로 보이게
      const fresh = (k) => { T.clear(); xs[k] = []; stage.grains.clear(`t${k}`); g.text(k, `${R[k].t}의 ‘쿵’과 ‘딱’에 맞춰 여덟 번 두드려요`); draw(); };
      const measure = () => {
        hide(); stage.free({ light: 'dim', steps: 24 }); A = ruler(c, 3, { left: .28, right: .12 }); stage.svg.querySelector('.free').append(names, lines); stage.onfit = draw; draw(); if (cmp.cur !== 'a') cmp.pick('a');
        c.say('손으로 재 보세요', '소리에 맞춰 눈금 위를 고르게 두드려요. 두드린 순간이 그 자리에 찍혀요.'); c.add(msg); let t0 = 0, fails = 0, wait = 0; const rest = () => { c.cancel(wait); wait = c.later(open, 900); }; // 손이 멎으면 펼친다
        if (c.teacher) c.add(skip);
        T = c.tap({ sound: 'rim', onTap(i, T) {
          if (wait) { rest(); return; } const k = cmp.cur, n = T.list.length; if (!k) { T.clear(); c.toast('비트 ㄱ이나 ㄴ을 먼저 틀어요'); return; } if (g.has(k)) { T.clear(); return; } if (k === 'b' && !g.has('a')) { T.clear(); c.toast('ㄱ부터 재요'); return; }
          if (n === 1) t0 = i.t; let x = (i.t - t0) % 3; if (x > 2.82) x -= 3; xs[k][n] = x; if (n === 1) draw(); stage.grains.put(`t${k}${n}`, { x: A.X(x), y: R[k].y, s: .042, a: 1, color: '#F3F4F4', shape: 'dot', snap: true }); stage.grains.hit(`t${k}${n}`, .7, performance.now() / 1000);
          g.text(k, `${R[k].t}의 ‘쿵’과 ‘딱’에 맞춰 두드려요 ${Math.min(n, 8)}/8`); const s = T.steady(), q = s ? s.bpm / R[k].bpm : 1;
          const again = (m) => { c.set(msg, m); fresh(k); if (++fails > 2 && !skip.isConnected) c.add(skip); }; if (n >= 5 && q > 1.5) { c.add(quiet); again('촘촘한 ‘츠’에 맞췄네요. 낮은 ‘쿵’과 센 ‘딱’에만 맞춰 보세요.'); return; } if (n >= 5 && q < .68) { again('하나씩 건너뛰었네요. ‘쿵’에도 ‘딱’에도 두드려요.'); return; } if (n < 8) return; if (s.wobble > .16 || Math.abs(q - 1) > .16) { again('간격이 조금 들쭉날쭉해요. 비트를 더 듣고 다시 해 봐요.'); return; } const ph = T.phase(R[k].bpm); if (ph && Math.abs(ph.m) > .32) { again('간격은 고른데 소리와 소리 사이를 두드렸어요. ‘쿵’과 ‘딱’이 나는 바로 그때 두드려 보세요.'); return; }
          g.ok(k); quiet.remove(); if (k === 'a') { c.set(msg, 'ㄱ을 쟀어요. 이제 ㄴ을 틀어요.'); T.clear(); draw(); } else { c.set(msg, 'ㄴ도 쟀어요. 둘을 펼쳐 볼게요.'); rest(); }
        } });
      };
      const spread = (k) => { const r = R[k], p = pat(r); for (const i of ['closedHat', 'snare', 'kick']) for (let s = 0; s < 24; s++) { const id = `${k}:${i}:${s}`; if (p[i][s]) stage.grains.put(id, { x: A.X(s / r.steps * 3), y: r.y + (i === 'closedHat' ? .34 : 0), s: i === 'closedHat' ? .05 : .07, a: 1, color: INST[i].color, shape: INST[i].shape }); else stage.grains.drop(id); } };
      const skip = c.btn('두드리지 않고 펼치기', () => { g.ok('a'); g.ok('b'); open(); }); // 선생님, 그리고 세 번 넘게 어려워한 사람에게만
      const open = () => {
        if (lit) return; skip.remove(); quiet.remove(); T.stop(); lit = true; for (const k in off) delete off[k]; c.light('lit'); const taps = () => { for (const k of ['a', 'b']) { const gap = 60 / R[k].bpm, d = median(xs[k].slice(1).map((x) => x - Math.round(x / gap) * gap)); xs[k].forEach((x, n) => stage.grains.put(`t${k}${n}`, { x: A.X(x - d), y: R[k].y - .17, color: '#23262E', s: .034 })); } }; stage.onfit = () => { draw(); taps(); }; draw(); taps(); msg.remove(); // 기기마다 다른 늦음은 빼고 간격만 보여 준다
        stage.onpointer = (type, p) => { if (type === 'down') cmp.pick(p.y > -.1 ? 'a' : 'b'); }; c.onbeat = (ev, t) => { for (const h of ev.hits) stage.grains.hit(`${cmp.cur}:${h.inst}:${ev.step}`, .7, t); }; c.every((t, dt, pos) => A.needle(pos ? pos.step / R[cmp.cur || 'a'].steps * 3 : null));
        c.say('ㄴ의 템포가 더 빨라요', `${c.mem('guess') === 'b' ? '예상대로예요. ' : ''}같은 3초 동안 ㄱ에는 박이 네 번, ㄴ에는 여섯 번 들어가요. 소리는 ㄱ이 훨씬 많은데도요.`); c.add(q);
      };
      const thin = () => { R.a.hat = 2; spread('a'); if (cmp.cur !== 'a' || !c.audio.playing) cmp.pick('a'); };
      const q = c.ask({ id: 'dense', concept: '템포', q: 'ㄱ의 ‘츠’를 반으로 줄이면 템포는 어떻게 될까요?', options: [{ t: '느려진다', why: '방금 ‘츠’를 반으로 줄여 틀었어요. ‘쿵’과 ‘딱’ 사이가 넓어졌나요?', act: thin }, { t: '그대로다', ok: true, why: '‘츠’가 줄어도 박과 박 사이는 그대로예요. 템포는 소리의 수가 아니라 박의 간격이에요.' }, { t: '빨라진다', why: '방금 ‘츠’를 반으로 줄여 틀었어요. ‘쿵’과 ‘딱’ 사이가 좁아졌나요?', act: thin }], done: () => { g.ok('q'); if (q.isConnected) thin(); } });
    } },

    { id: 'set', name: '1초에 두 번', enter(c) {
      const { stage } = c; let want = 2, tries = 0, done = false; stage.free({ steps: 100, perBeat: S }); const A = ruler(c, 4, { top: .54, bottom: -.86 }); A.show(false); const tag = stage.layer();
      c.say('1초에 박이 꼭 두 번 들어가게 맞춰요', '이번에는 눈금을 지웠어요. ‘똑’은 1초마다 한 번 나요. ‘똑’을 듣고 빨간 박을 밀거나 당겨요. ‘쿵’은 4초 동안 나고, 1초 쉬었다가 다시 시작해요.');
      const g = c.goals([['two', '듣기를 누르고, ‘똑’ 한 번에 ‘쿵’이 꼭 두 번 나게 맞춰요'], ['q', '물음에 답해요'], ['one', '이번에는 ‘똑’ 한 번에 ‘쿵’도 한 번 나게 맞춰요']]), msg = c.p('', 'big');
      const lock = () => { done = true; M.to(1 / want); ease = true; /* 쉬는 1초를 마저 쉬고 나서 이어 붙인다 */ A.show(true); s.hidden = true; c.set(msg, ''); if (want === 2) { g.ok('two'); c.say('딱 맞았어요. 1초에 두 번이에요', '눈금을 다시 그렸어요. 세로줄 사이마다 빨간 박이 두 번씩 있죠?'); c.add(q); if (q.solved()) next(); } else { c.say('딱 맞았어요. 1초에 한 번이에요', '1초에 한 번이면 1분에 60번, 그래서 60 BPM이에요. 숫자가 반이 되면 박 사이는 두 배로 넓어져요.'); g.ok('one'); } };
      let hold = 0, ease = false; const settle = (gap) => { c.cancel(hold); if (done) { M.to(1 / want); return; } if (!c.audio.playing) { c.app.toggle(); hold = c.later(() => { if (c.audio.playing) settle(M.gap); }, 2600); return; } const bpm = 60 / gap, far = bpm - 60 * want; if (Math.abs(far) <= 3) { lock(); return; } tries++;
        c.set(msg, tries < 3 ? `‘똑’이 날 때마다 ‘쿵’도 ${want === 2 ? '함께 나고, 그 사이에 한 번 더' : '꼭 함께'} 나는지 들어 보세요.` : `아직 조금 ${far > 0 ? '빨라요. 박 사이를 더 벌려요.' : '느려요. 박 사이를 더 모아요.'}`); if (tries > 5) A.show(true); };
      const M = accordion(c, A, { y: -.16, size: .09, min: .36, max: 1.3, gap: 60 / 82, rest: 1, also: (p) => { p.click = p.kick.map((v, i) => (i % S ? 0 : 2)); }, onmove: (v) => s.set(Math.round(60 / v)), onup: settle });
      const s = c.add(c.slider({ label: '빠르기', min: 47, max: 166, value: 82, format: () => '', ends: ['느리게', '빠르게'], input: (v) => { if (!done) M.to(60 / v, 45); }, change: (v) => settle(60 / v) })); c.add(msg);
      const q = c.ask({ id: 'bpm', concept: '템포', wide: true, q: '이 빠르기로 1분 동안 뛰면 박은 모두 몇 번일까요?', options: [{ t: '60번', why: '1초에 한 번이면 60번이 맞아요. 지금은 1초에 두 번이에요.' }, { t: '120번', ok: true, why: '60초 동안 두 번씩이니 120번이에요. 이 빠르기를 [[BPM|120 BPM]]이라고 적어요. BPM은 1분 동안 뛰는 박의 수예요.' }, { t: '240번', why: '1초에 네 번이면 240번이에요. 세로줄 사이에 빨간 박이 몇 번 시작하나요?' }], done: () => { g.ok('q'); if (q.isConnected) next(); } });
      const next = () => { if (!g.has('one')) { g.text('one', '‘1초에 한 번도 맞춰 보기’를 눌러요'); c.add(more); } };
      const more = c.btn('1초에 한 번도 맞춰 보기', () => { more.remove(); q.remove(); g.text('one', '이번에는 ‘똑’ 한 번에 ‘쿵’도 한 번 나게 맞춰요'); want = 1; tries = 0; done = ease = false; M.rest(1); msg.innerHTML = ''; A.show(false); s.hidden = false; c.say('이번에는 1초에 박이 꼭 한 번이에요', '다시 눈금을 지웠어요. ‘똑’과 ‘쿵’이 늘 함께 나게 박을 벌려 보세요.'); }, { primary: true });
      const draw = () => { tag.replaceChildren(); const [x, y] = stage.px(.12, .88); svgEl('text', { x, y, class: 'tp-tick' }, tag, '1초마다 ‘똑’'); stage.grains.put('tick', { x: -.06, y: .88, s: .06, a: 1, color: '#23262E', shape: 'dot', snap: true }); };
      stage.onfit = () => { A.draw(); M.lay(M.gap); draw(); }; draw(); const join = () => { if (ease) { ease = false; M.rest(0); } }; c.transport({ get: () => { join(); return M.play(); } }); c.onbeat = (ev, t) => { if (!ev.step) join(); M.hit(ev, t); if (ev.hits.some((h) => h.inst === 'click')) stage.grains.hit('tick', .9, t); };
    } },

    { id: 'keep', name: '혼자 박 지키기', extra: true, enter(c) {
      const { stage } = c, N = 24, ON = 8, OFF = 20, BPM = 100, p = P({ kick: Array.from({ length: N }, (_, i) => i).filter((i) => i < ON || i >= OFF) }, N); let old = '', live = '', over = true; stage.free({ steps: N, perBeat: 1 }); const back = stage.layer(), line = stage.layer(), now = svgEl('line', { class: 'tp-now' }, stage.layer());
      c.say('소리가 사라져도 박을 지켜 보세요', '여덟 번은 드럼과 함께, 그다음 열두 번은 혼자 두드려요. 내 템포가 선으로 그려져요.'); const g = c.goals([['try', '듣기를 누르고, 소리가 사라져도 끝까지 고르게 두드려요']]), msg = c.p('', 'big');
      const X = (b) => { const W = stage.w / stage.U; return -W / 2 + .14 + b * (W - .24) / (N - 1); }, Y = (bpm) => clamp((bpm / BPM - 1) / .3, -1, 1) * .55 + .12, at = (b, y) => stage.px(X(b), y);
      const base = () => { back.replaceChildren(); const [x1, y] = at(0, Y(BPM)), x2 = at(N - 1, 0)[0], a = at(ON - .5, .84), b = at(OFF - .5, -.72); svgEl('rect', { x: a[0], y: a[1], width: b[0] - a[0], height: b[1] - a[1], class: 'tp-hush', rx: 10 }, back); svgEl('line', { x1, x2, y1: y, y2: y, class: 'tp-base' }, back); const T2 = (b2, y2, t, k = 'tp-s') => { const q = at(b2, y2); svgEl('text', { x: q[0], y: q[1], class: k }, back, t); }; T2((ON + OFF - 1) / 2, .95, '소리 없이 혼자'); T2((ON - 1) / 2, .75, '빨라짐', 'tp-side'); T2((ON - 1) / 2, -.52, '느려짐', 'tp-side'); for (let i = 0; i < N; i++) if (p.kick[i]) stage.grains.put('k' + i, { x: X(i), y: -.9, s: .034, a: 1, color: RED, shape: 'disc', snap: true }); };
      // 드럼과 함께 치는 동안의 간격으로 한 박에 몇 번 치는지 먼저 정한다(두 박에 한 번, 한 박에 두 번도 괜찮다)
      const diffs = (q) => q.slice(1).map((v, i) => v - q[i]), unit = () => { const q = T.list.map((v) => v.pos).filter((v) => v != null), d = diffs(q.filter((v) => v < ON)), m = median(d.length > 1 ? d : diffs(q)) || 1; return { u: [1, .5, 2].reduce((a, b) => (Math.abs(Math.log2(m / b)) < Math.abs(Math.log2(m / a)) - .01 ? b : a)), m }; };
      const curve = () => { const q = T.list.filter((v) => v.pos != null), pts = [], { u } = unit(); for (let i = 1; i < q.length; i++) { const d = q.slice(Math.max(1, i - 2), i + 1).map((v, j) => v.pos - q[Math.max(1, i - 2) + j - 1].pos).filter((v) => v > u * .5 && v < u * 1.6); if (d.length) pts.push(at(q[i].pos, Y(BPM * u / (d.reduce((x, y) => x + y, 0) / d.length))).map((v) => v.toFixed(1)).join(' ')); } live = pts.length > 1 ? 'M' + pts.join('L') : ''; draw(); };
      const draw = () => { line.replaceChildren(); if (old) svgEl('path', { d: old, class: 'tp-old' }, line); if (live) svgEl('path', { d: live, class: 'tp-live' }, line); };
      const T = c.tap({ sound: 'rim', onTap(i, T) { if (over || !c.audio.playing) { T.list.pop(); c.toast('듣기를 누르고 시작해요'); return; } const id = 'y' + T.list.length; stage.grains.put(id, { x: X(i.pos), y: -.62, s: .032, a: 1, color: '#23262E', shape: 'dot', snap: true }); stage.grains.hit(id, .6, performance.now() / 1000); curve(); } });
      const finish = () => { over = true; const q = T.list.map((v) => v.pos).filter((v) => v > ON - .6 && v < OFF - .4), { u, m } = unit(), d = diffs(q).filter((v) => v > u * .4 && v < u * 1.6); if (Math.abs(m / u - 1) > .2) { c.set(msg, '드럼의 ‘쿵’과 다른 빠르기로 두드렸어요. ‘쿵’이 날 때마다 한 번씩 두드려 보세요.'); return; } if (d.length < 8 / u) { c.set(msg, '소리가 없는 동안에도 계속 두드려 보세요. 드럼은 곧 돌아와요.'); return; }
        const r = u / median(d.slice(-6)) - 1, how = u === 1 ? '' : u < 1 ? '한 박에 두 번씩 두드렸네요. ' : '두 박에 한 번씩 두드렸네요. '; c.set(msg, how + (Math.abs(r) < .03 ? '처음 템포를 거의 그대로 지켰어요.' : r > 0 ? '혼자 치는 동안 조금씩 빨라졌어요.' : '혼자 치는 동안 조금씩 느려졌어요.')); why.hidden = false; g.ok('try'); };
      const why = c.h('div.tp-why', { hidden: true }, c.p('혼자 치면 박은 조금씩 달라지기 쉬워요. 90초 동안 북을 치게 한 연구에서는 점점 빨라지는 쪽으로 갔어요. 그래서 합주에서는 누군가 박을 지켜 줘요.'), c.p('한 번 더 하면 앞의 선이 옅게 남아요. 견주어 보세요.', 'hint')); c.add(msg, why);
      c.transport({ bpm: BPM, get: () => { old = live || old; live = ''; over = false; T.clear(); stage.grains.clear('y'); msg.innerHTML = ''; draw(); return { pattern: p, steps: N, stepsPerBeat: 1, bpm: BPM, loops: 1, onEnd: finish }; } }); c.onbeat = (ev, t) => { if (ev.hits.length) stage.grains.hit('k' + ev.step, .7, t); };
      c.every((t, dt, pos) => { now.style.display = pos ? '' : 'none'; if (!pos) return; const [x, y1] = at(pos.step, .84), y2 = at(0, -1)[1]; for (const [k, v] of [['x1', x], ['x2', x], ['y1', y1], ['y2', y2]]) now.setAttribute(k, v); }); stage.onfit = () => { base(); old = live = ''; draw(); }; base();
    } },

    { id: 'song', name: '오케스트라의 템포 재기', extra: true, enter(c) {
      const { stage } = c, A = 60, B = 112, REF = [[65, 116], [75, 122], [85, 137], [95, 158], [105, 176], [109, 191]]; // 곡에서 10초마다 잰 템포
      const ref = (t) => { let i = 1; while (i < REF.length - 1 && REF[i][0] < t) i++; const [a, x] = REF[i - 1], [b, y] = REF[i]; return x + (y - x) * clamp((t - a) / (b - a), 0, 1); };
      let taps = [], pts = [], old = c.teacher ? [] : c.mem('song', []), over = false, drum = 0, byDrum = false; stage.free({ steps: 4, perBeat: 1 }); /* byDrum: 영상 대신 북소리로 했다 */ const F = filmTop(c, 250), back = stage.layer(), line = stage.layer(), rug = stage.layer(), top = stage.layer();
      c.say('오케스트라의 템포를 손으로 재 보세요', '그리그의 〈산왕의 궁전에서〉예요. 영상 아래를 박에 맞춰 두드리면 두드린 빠르기가 선으로 남아요.');
      const g = c.goals([['tap', '영상을 틀고, 그 아래를 박에 맞춰 끝까지 두드려요'], ['q', '물음에 답해요']]), msg = c.p('', 'big');
      const guess = c.h('div.tp-guess', {}, c.p('선은 어떤 모양이 될까요?', 'big'), c.row(...['점점 올라간다', '평평하다', '점점 내려간다'].map((t) => c.btn(t, () => { c.keep('line', t); guess.remove(); c.set(msg, `예상: ${t}. 영상을 틀고 확인해 보세요.`); }))));
      const K = {}, X = (t) => K.x0 + (t - A) / (B - A) * (K.x1 - K.x0), Y = (b) => K.y1 - Math.log2(clamp(b, 52, 230) / 52) / Math.log2(230 / 52) * (K.y1 - K.y0), txt = (x, y, t, k, g2) => svgEl('text', { x, y, class: k }, g2, t);
      const path = (p, gap = 4) => p.map((v, i) => `${i && Math.abs(Math.log2(v.b / p[i - 1].b)) < .5 && v.t - p[i - 1].t < gap ? 'L' : 'M'}${X(v.t).toFixed(1)} ${Y(v.b).toFixed(1)}`).join('');
      const base = () => { const z = zoom(); F.fit(); Object.assign(K, { x0: 46 * z, x1: stage.w - 40 * z, y0: F.y + 16 * z, y1: stage.h - 40 * z - 12 }); back.replaceChildren(); for (const b of [60, 90, 120, 180]) { svgEl('line', { x1: K.x0, x2: K.x1, y1: Y(b), y2: Y(b), class: 'tp-row' }, back); txt(K.x0 - 20 * z, Y(b), b, 'tp-s', back); } txt(K.x0 - 20 * z, Y(180) - 20 * z, 'BPM', 'tp-s', back); for (let t = A; t <= B; t += 10) txt(X(t), stage.h - 12, mmss(t), 'tp-s', back); draw(); };
      const draw = () => { line.replaceChildren(); top.replaceChildren(); rug.replaceChildren(); if (over) { svgEl('path', { d: path(REF.map(([t, b]) => ({ t, b })), 20), class: 'tp-ref' }, line); txt(X(72), Y(ref(72)) - 26, '곡에서 잰 템포', 'tp-side', line); } if (old.length) svgEl('path', { d: path(old), class: 'tp-old' }, line);
        for (const v of taps) mark(v.t); if (pts.length) svgEl('path', { d: path(pts), class: 'tp-live' }, line); const e = pts[pts.length - 1]; if (e && !over) txt(X(e.t), Y(e.b) - 22, Math.round(e.b), 'tp-now-n', top); if (!taps.length && !over) txt((K.x0 + K.x1) / 2, Y(old.length && median(old.map((v) => v.b)) < 105 ? 145 : 74), '여기를 박에 맞춰 두드려요', 'tp-here', top); };
      const mark = (t) => svgEl('line', { x1: X(t), x2: X(t), y1: stage.h - 42, y2: stage.h - 28, class: 'tp-rug' }, rug);
      const begin = () => { if (pts.length > 11) old = pts; taps = []; pts = []; over = false; again.hidden = true; stage.grains.drop('head'); c.set(msg, ''); guess.remove(); draw(); };
      const now = () => (drum ? A + (performance.now() - drum) / 1000 : F.f.playing ? F.f.time() : null);
      c.tap({ sound: 'rim', vel: .3, onTap(i) {
        F.free(); const t = now(); if (t == null || t < A - 1 || t > B) { c.toast(over ? '영상을 다시 틀면 또 두드릴 수 있어요' : '영상에서 음악이 나오면 두드려요'); return; } const p = taps[taps.length - 1]; if (p && t < p.t - 1) begin();
        const d = p ? i.t - p.at : 0; taps.push({ t, at: i.t, d }); const v = taps.slice(-5).map((q) => q.d).filter((q) => q > .2 && q < 1.7); if (v.length > 2) pts.push({ t, b: 60 / median(v) }); draw();
        const e = pts[pts.length - 1] || { t, b: 75 }; stage.grains.put('head', { x: (X(e.t) - stage.cx) / stage.U, y: (stage.cy - Y(e.b)) / stage.U, s: .04, a: 1, color: '#23262E', shape: 'dot', snap: true }); stage.grains.hit('head', .7, performance.now() / 1000);
      } });
      const again = c.btn('처음부터 다시 듣기', () => F.again()); again.hidden = true;
      const finish = () => { if (over) return; over = true; again.hidden = !!drum; alt.hidden = !drum && pts.length > 11; drum = 0; const n = pts.length, m = (p) => Math.round(median(p.map((v) => v.b))); draw(); stage.grains.drop('head');
        if (n < 12) c.set(msg, '옅은 띠가 이 곡에서 잰 템포예요. 다시 틀고 두드리면 내 선도 함께 그려져요.');
        else { const a = m(pts.slice(0, Math.max(4, n >> 3))), z = m(pts.slice(-Math.max(4, n >> 3))), k = Math.round(Math.log2(median(pts.map((v) => v.b / ref(v.t))))); c.keep('song', pts.map((v) => ({ t: +v.t.toFixed(1), b: +v.b.toFixed(1) })));
          c.set(msg, z / a > 1.12 ? `내 선이 올라갔어요. 처음에는 약 ${a}, 끝에는 약 ${z} BPM이에요.${k ? ` ${k < 0 ? '두 박에 한 번' : '한 박에 두 번'} 두드려서 옅은 띠와 높이는 다르지만, 올라가는 모양은 같아요.` : ''}` : '내 선은 거의 평평해요. 옅은 띠는 이 곡에서 잰 템포예요. 다시 틀고 끝부분의 박에 맞춰 보세요.'); }
        if (n >= 12 || c.teacher) g.ok('tap'); else g.text('tap', '다시 틀고, 눈금 위를 박에 맞춰 두드려요'); c.later(() => c.add(q), 1200); };
      const q = c.ask({ id: 'song', concept: '템포', q: '끝으로 갈수록 왜 더 급하게 들렸을까요?', options: [{ t: '소리가 점점 커져서', get why() { return byDrum ? '북소리의 크기는 처음과 끝이 같았어요. 맨 아래 자국의 간격은 어떻게 바뀌었나요?' : '소리도 점점 커졌죠. 그런데 소리만 커지면 두드리는 간격은 그대로예요. 맨 아래 자국의 간격은 어떻게 바뀌었나요?'; } }, { t: '다른 멜로디로 바뀌어서', get why() { return byDrum ? '북소리에는 멜로디가 없었어요. 맨 아래 자국의 간격은 어떻게 바뀌었나요?' : '앞부분과 끝부분을 다시 들어 보세요. 되풀이되는 멜로디를 찾을 수 있나요?'; } }, { t: '박과 박 사이가 점점 좁아져서', ok: true, get why() { return `맨 아래 자국이 오른쪽으로 갈수록 촘촘해져요. ${byDrum ? '' : '같은 멜로디가 되풀이되어도 '}박 사이가 좁아지면 템포가 빨라져요.`; } }], done: () => g.ok('q') });
      F.put({ id: 'OqvHWUZZdP0', start: A, end: B, title: '산왕의 궁전에서', by: '그리그 작곡, 런던 심포니 오케스트라', onplay: () => { byDrum = false; if (over || drum) begin(); guess.remove(); }, onend: finish });
      const alt = c.btn('영상이 안 열리면 북소리로 하기', async () => { if (drum) { c.audio.stop(); return; } F.f.stop(); if (!await c.play({ pattern: P({ kick: [0, 1, 2, 3] }, 4), steps: 4, stepsPerBeat: 1, bpm: ref(A) })) return; begin(); drum = performance.now(); byDrum = true; alt.textContent = '북소리 멈추기'; });
      c.onbeat = () => { if (drum) c.audio.set({ bpm: ref(now()) }); }; c.onstop = () => { drum = 0; alt.textContent = '영상이 안 열리면 북소리로 하기'; }; c.every(() => { if (drum && now() >= B) { finish(); c.audio.stop(); } });
      stage.onfit = base; base(); if (old.length) c.set(msg, '옅은 선은 지난번에 두드린 빠르기예요. 다시 두드리고 견주어 보세요.'); c.add(old.length ? null : guess, msg, c.row(again, alt));
    } },
  ],
};
