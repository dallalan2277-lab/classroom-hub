// 장면이 쓰는 도구 상자. 장면은 enter(c)에서 이것만 쓰고, 나갈 때 정리는 여기서 한다
import { h, clamp, wait, median, sd } from './util.js';
import { INST, EXTRA, ORDER, PULSE } from './inst.js';
import { createGrid } from './grid.js';
import { film } from './film.js';
import { svgEl } from './stage.js';
import { WORDS } from './words.js';

const glue = (s) => String(s).replace(/([’”〉》)])(?=[가-힣])/g, '$1\u2060'); // 닫는 따옴표 뒤의 조사가 다음 줄로 떨어지지 않게
const rich = (s) => glue(s).replace(/\[\[(.+?)(?:\|(.+?))?\]\]/g, (_, a, b) => `<button type="button" class="w" data-w="${a}">${b || a}</button>`); // [[박]] 또는 [[박|박이]] → 눌러 보는 낱말

export function createContext(app, L, sc) {
  const { audio, stage, store, el: E } = app, off = [], frames = new Set(), timers = new Set(); let dead = false, goals = null, still = false; // still: 전에 푼 답을 되살리는 동안에는 소리를 내지 않는다
  const c = { app, L, sc, audio, stage, store, h, INST, ORDER, teacher: app.teacher, tier: app.tier, id: `${L.id}/${sc.id}`, tapping: false, spec: null, keys: null, onkey: null, onbeat: null, onstop: null, auto: true, g: null, bpm: 100, pulse: false, say2: null };

  // ---- 글 ----
  c.say = (title, ...body) => { E.say.replaceChildren(h('h1', { tabindex: -1 }, glue(title)), ...body.map((b) => (b.nodeType ? b : h('p', { html: rich(b) })))); return E.say; };
  c.text = (html, i = 0) => { const p = E.say.querySelectorAll('p')[i]; if (p) p.innerHTML = rich(html); else E.say.append(h('p', { html: rich(html) })); };
  c.set = (el, html) => { el.innerHTML = rich(html); return el; };
  c.p = (html, cls = '') => h('p' + (cls ? '.' + cls : ''), { html: rich(html) });
  const nodes = (n) => n.flat().filter(Boolean).map((x) => (x.nodeType ? x : x.el || x)); // compare처럼 { el }을 가진 것도 그대로 받는다
  // 장면 도중에 새로 나온 물음·단추가 화면 아래로 숨으면 그만큼만 올려 준다(손가락을 떼면)
  let live = false; const reveal = (el, ms = 260, left = 14) => { if (!live || !el || !el.nodeType) return; c.later(() => { if (app.pressed && left) { reveal(el, 180, left - 1); return; } if (!el.isConnected) return; const dock = document.querySelector('.transport'), r = el.getBoundingClientRect(), low = dock ? dock.getBoundingClientRect().top : innerHeight; if (r.height && r.bottom > low - 4) el.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }, ms); }; c.reveal = reveal;
  c.add = (...n) => { const m = nodes(n); E.panel.append(...m); reveal(m.filter((x) => x.matches && x.matches('.ask,.btn')).pop()); c.land(m.find((x) => x.matches && x.matches('.ask'))); return n[0]; };
  // 새 물음이 나오면 읽어 주고, 글쇠로 하다가 누르던 단추가 사라졌으면 초점을 새 물음으로 옮긴다
  c.land = (q) => { if (!live || !q) return; c.sr('새 물음: ' + q.querySelector('legend').textContent); if (app.byKey && (!document.activeElement || document.activeElement === document.body)) q.querySelector('button:not(:disabled)')?.focus({ preventScroll: true }); };
  c.under = (...n) => { E.deck.hidden = false; E.deck.append(...nodes(n)); return n[0]; };
  c.toast = app.toast; c.sr = app.sr;
  const onWord = (e) => { const b = e.target.closest('.w'); if (b) app.toast(`${b.dataset.w}: ${WORDS[b.dataset.w] || ''}`, 5200); }; document.addEventListener('click', onWord); off.push(() => document.removeEventListener('click', onWord));

  // ---- 할 일 ----
  c.todo = (t, done = false) => { E.todo.textContent = t || ''; E.todo.dataset.done = done ? '1' : '0'; };
  c.goals = (list) => { const left = new Map(list); goals = { ok(k, t) { if (!left.has(k)) return false; left.delete(k); if (!left.size) c.done(t); else c.todo([...left.values()][0]); return true; }, has: (k) => !left.has(k), text(k, t) { if (left.has(k)) { left.set(k, t); if ([...left.keys()][0] === k) c.todo(t); } } }; c.todo(list[0][1]); return goals; };
  c.done = (t) => { const fresh = app.sceneDone(); c.todo(t || '다 했어요. 다음으로 넘어가요.', true); if (fresh) c.sr('이 장면을 마쳤어요'); };

  // ---- 조작 부품 ----
  c.btn = (label, fn, { cls = '', primary = false, pressed = null, aria = null } = {}) => h('button.btn' + (primary ? '.pri' : '') + (cls ? '.' + cls : ''), { type: 'button', 'aria-pressed': pressed == null ? null : String(pressed), 'aria-label': aria, on: { click: (e) => fn(e.currentTarget, e) } }, label);
  c.row = (...n) => h('div.row', {}, ...n);
  c.seg = (list, val, fn, label = '') => { const el = h('div.seg', { role: 'group', 'aria-label': label || null }), bs = list.map(([v, t]) => { const b = h('button', { type: 'button', 'aria-pressed': String(v === val), on: { click: () => { set(v); fn(v); } } }, t); b._v = v; return b; }); const set = (v) => bs.forEach((b) => b.setAttribute('aria-pressed', String(b._v === v))); el.append(...bs); el.set = set; return el; };
  c.slider = ({ label, min, max, step = 1, value, format = (v) => v, input, change, ends }) => { const out = h('output', {}, format(value)), i = h('input', { type: 'range', min, max, step, value, 'aria-label': label }); const paint = () => { i.style.setProperty('--f', (i.value - min) / (max - min)); out.textContent = format(+i.value); i.setAttribute('aria-valuetext', format(+i.value)); }; i.addEventListener('input', () => { paint(); input && input(+i.value); }); i.addEventListener('change', () => change && change(+i.value)); const el = h('label.slider', {}, h('span.sl-l', {}, label), out, i, ends ? h('span.sl-e', {}, h('span', {}, ends[0]), h('span', {}, ends[1])) : null); el.input = i; el.set = (v) => { i.value = v; paint(); }; paint(); return el; };
  // 악기마다 켜고 끄는 단추(색 점 + 소리말 + 이름)
  c.voices = (keys, { on = {}, change } = {}) => { const st = Object.fromEntries(keys.map((k) => [k, on[k] !== false])), bs = {}; const el = h('div.voices', { role: 'group', 'aria-label': '소리 켜고 끄기' }); const paint = () => keys.forEach((k) => bs[k].setAttribute('aria-pressed', String(st[k]))); for (const k of keys) { const I = INST[k]; bs[k] = h('button.voice', { type: 'button', style: { '--k': I.color }, 'aria-label': `${I.name} 켜고 끄기`, on: { click: () => { st[k] = !st[k]; paint(); change && change(k, st[k]); } } }, h('i', { 'aria-hidden': 'true' }), h('b', {}, I.say), h('span', {}, I.name)); el.append(bs[k]); } el.state = st; el.muted = () => Object.fromEntries(keys.map((k) => [k, !st[k]])); el.set = (k, v) => { st[k] = v; paint(); }; paint(); return el; };
  c.fold = (title, ...n) => { const d = h('details.fold', {}, h('summary', {}, title), h('div.fold-in', {}, ...n)); d.addEventListener('toggle', () => { if (!d.open) d.querySelectorAll('.film').forEach((f) => f._f && f._f.stop()); }); return d; };
  c.film = (o, where = 'panel') => { const f = film({ ...o, onplay: () => { audio.stop(); o.onplay && o.onplay(); } }); f.el._f = f; off.push(() => f.stop()); if (where === 'stage') { const w = h('div.stage-film', {}, f.el, f.note); stage.on.replaceChildren(w); } else if (where === 'panel') c.add(f.el, f.note); return f; };

  // 영상이 안 열리거나 도중에 멎으면 다시 나오는 단추. 잠깐 버벅일 때마다 깜빡이지 않게 조금 기다렸다가 보인다
  c.spare = (F, b) => { let idle = 9; c.every((t, dt) => { idle = F.playing && performance.now() - F.stamp < 4000 ? 0 : idle + dt; const off = idle < 1.2; if (b.hidden !== off) b.hidden = off; }); return b; };

  // ---- 비교해서 듣기: [{key,t,sub,play:()=>옵션, once}] ----
  // 새 비트는 늘 첫 박부터, 앞 비트의 다음 박에서 시작한다. 고개를 끄덕이던 박이 끊기지 않는다
  c.compare = (list, { need = null, hint = '', swap = 'beat', onpick } = {}) => {
    const heard = new Set(), bs = {}; let cur = null, since = 0, turn = 0, swapping = false; const el = h('div.cmp', { role: 'group', 'aria-label': '비교해서 듣기' });
    const R = { el, heard, get cur() { return cur; }, stop() { audio.stop(); }, async pick(k) { const o = list.find((x) => x.key === k); if (!o || still) return; if (cur === k && audio.playing) { audio.stop(); return; } const my = ++turn; if (!(await audio.unlock()) || dead || my !== turn) return; const go = o.play(); cur = k; since = 0; paint(); onpick && onpick(k); swapping = true; try { audio.play({ at: audio.playing ? swap : 'now', ...go, tag: 'cmp:' + k }); } finally { swapping = false; } paint(); }, ok: () => list.every((o) => heard.has(o.key)) };
    const paint = () => { for (const o of list) { bs[o.key].setAttribute('aria-pressed', String(cur === o.key && audio.playing)); bs[o.key].dataset.heard = heard.has(o.key) ? '1' : '0'; } };
    for (const o of list) { bs[o.key] = h('button.cmp-b', { type: 'button', 'aria-pressed': 'false', on: { click: () => R.pick(o.key) } }, h('i', { 'aria-hidden': 'true' }), h('b', {}, o.t), o.sub ? h('span', {}, o.sub) : null); el.append(bs[o.key]); }
    c.beats.add((ev) => { if (cur && ev.tag === 'cmp:' + cur && !heard.has(cur)) { since++; const o = list.find((x) => x.key === cur); if (since >= (o.need || 14)) { heard.add(cur); paint(); o.onheard && o.onheard(); if (need && R.ok()) { const f = need; need = null; f(); } } } });
    if (swap === 'beat') c.stale = (ev) => cur && /^cmp:/.test(ev.tag) && ev.tag !== 'cmp:' + cur; // 바뀌기를 기다리는 한 박 동안 앞 비트의 소리를 새 그림 위에 그리지 않는다
    c.stops.add(() => { if (swapping) return; cur = null; paint(); }); if (hint) el.append(h('p.hint', {}, hint)); R.paint = paint; return R;
  };

  // ---- 물음: 처음 고른 답을 기록하고, 틀리면 까닭과 다시 들을 거리를 준다 ----
  c.ask = ({ id, q, options, concept = '리듬', multi = false, after = '', before = null, done, shuffle = false, wide = false }) => {
    const key = `${L.id}.${id}@${concept}`, rec = store.q(key); let solved = !!(rec && rec.ok), tries = 0; const box = h('fieldset.ask' + (wide ? '.wide' : ''), {}, h('legend', { html: rich(q) })), list = h('div.opts'), fb = h('p.fb', { role: 'status' }), ops = (shuffle ? options.slice().sort(() => Math.random() - .5) : options).map((o) => (typeof o === 'string' ? { t: o } : o));
    const sel = new Set(), bs = ops.map((o) => h('button.opt', { type: 'button', 'aria-pressed': 'false', on: { click: () => (multi ? tog(o) : pick(o)) } }, h('i', { 'aria-hidden': 'true' }), h('span', { html: rich(o.t) })));
    const lock = () => bs.forEach((b, i) => { b.disabled = !ops[i].ok; if (ops[i].ok) { b.dataset.r = 'ok'; b.setAttribute('aria-pressed', 'true'); } });
    const win = (o, quiet) => { solved = true; lock(); fb.dataset.r = 'ok'; fb.innerHTML = rich(o.why || after || '맞아요.'); if (!quiet) reveal(fb); if (send) send.remove(); box.querySelector('.see')?.remove(); if (done) { still = !!quiet; try { done({ first: quiet ? !!rec.first : tries === 1, again: !!quiet }); } finally { still = false; } } };
    const lose = (o) => { fb.dataset.r = 'no'; fb.innerHTML = rich(o.why || '다시 들어 보고 골라 보세요.'); reveal(fb); };
    function pick(o) { if (solved) return; if (before && before() === false) return; tries++; store.answer(key, !!o.ok); const b = bs[ops.indexOf(o)]; if (o.ok) win(o); else { b.dataset.r = 'no'; b.disabled = true; lose(o); if (o.act) o.act(); } }
    function tog(o) { if (solved) return; const b = bs[ops.indexOf(o)]; if (sel.has(o)) sel.delete(o); else sel.add(o); b.setAttribute('aria-pressed', String(sel.has(o))); send.disabled = !sel.size; }
    const send = multi ? c.btn('이렇게 고를게요', () => { if (solved) return; tries++; const bad = ops.filter((o) => sel.has(o) !== !!o.ok), good = !bad.length; store.answer(key, good); if (good) win({ why: after }); else { const extra = bad.find((o) => sel.has(o)); lose({ why: (extra && extra.why) || `아직 고르지 않은 것이 있어요.` }); } }, { primary: true }) : null; if (send) send.disabled = true;
    list.append(...bs); box.append(list); if (send) box.append(send); box.append(fb); if (app.teacher) { const t = h('button.see', { type: 'button', on: { click: () => { bs.forEach((b, i) => { if (ops[i].ok) b.dataset.r = 'ok'; }); fb.dataset.r = 'ok'; fb.innerHTML = rich(after || ops.find((o) => o.ok)?.why || ''); if (!solved) { solved = true; lock(); if (send) send.remove(); done && done({ first: false }); } t.remove(); } } }, '답 보기'); box.append(t); }
    if (solved) setTimeout(() => { if (!dead) win(ops.find((o) => o.ok) || {}, true); }, 0); box.solved = () => solved; return box;
  };

  // ---- 칸 격자 ----
  c.grid = (o, where = 'deck') => { const g = createGrid({ audio, ...o, onChange: (k, i, v) => { if (c.auto && stage.mode === 'ring') stage.pattern(g.pattern); if (k && v && !audio.playing) stage.strike(k, i, .85, performance.now() / 1000); o.onChange && o.onChange(k, i, v); } }); c.g = g; if (where === 'deck') c.under(g.el); else if (where) where.append(g.el); return g; };

  // ---- 듣기 막대 ----
  c.transport = (spec) => { c.spec = spec; E.play.hidden = !spec; E.tempo.replaceChildren(); E.tempo.hidden = !(spec && spec.bpm); if (spec) { if (typeof spec.bpm === 'object') { c.bpm = spec.bpm.value; const s = c.slider({ label: '빠르기', min: spec.bpm.min || 60, max: spec.bpm.max || 180, value: c.bpm, format: (v) => `${v} BPM`, input: (v) => { c.bpm = v; if (audio.playing) audio.set({ bpm: v }); spec.bpm.input && spec.bpm.input(v); } }); c.tempo = s; E.tempo.append(s); } else if (typeof spec.bpm === 'number') { c.bpm = spec.bpm; E.tempo.hidden = true; } }
    E.pulse.hidden = !(spec && spec.pulse != null); c.pulse = !!(spec && spec.pulse); E.pulse.setAttribute('aria-pressed', String(c.pulse)); };
  c.setBpm = (v) => { c.bpm = Math.round(v); if (c.tempo) c.tempo.set(c.bpm); if (audio.playing) audio.set({ bpm: c.bpm }); };
  c.start = (more = {}) => { if (still) return; const o = c.spec && c.spec.get ? c.spec.get() : {}; audio.play({ bpm: c.bpm, steps: stage.steps, stepsPerBeat: stage.perBeat, pulse: c.pulse, getPattern: c.g ? () => c.g.pattern : undefined, getMuted: c.g ? () => c.g.muted : undefined, ...o, ...more }); };
  c.play = async (o) => { if (still) return false; if (!(await audio.unlock()) || dead) return false; audio.play(o); return true; };
  const pulseTap = () => { c.pulse = !c.pulse; E.pulse.setAttribute('aria-pressed', String(c.pulse)); if (audio.playing) audio.set({ pulse: c.pulse }); c.onpulse && c.onpulse(c.pulse); }; E.pulse.addEventListener('click', pulseTap); off.push(() => E.pulse.removeEventListener('click', pulseTap));

  // ---- 소리에 맞춰 ----
  c.beats = new Set(); c.stops = new Set(); c.beat = (ev, t) => { if (c.stale && c.stale(ev)) return; if (c.auto) { if (stage.mode === 'ring') { stage.lamp(ev.step % stage.steps); for (const q of ev.hits) if (INST[q.inst]) stage.strike(q.inst, ev.step % stage.steps, q.vel, t); } if (c.g) c.g.play(ev.step); } c.onbeat && c.onbeat(ev, t); c.beats.forEach((f) => f(ev, t)); };
  c.played = () => { c.onplay && c.onplay(); };
  c.stopped = () => { if (c.g) c.g.play(-1); c.onstop && c.onstop(); c.stops.forEach((f) => f()); };
  c.every = (f) => { frames.add(f); return () => frames.delete(f); }; c.frame = (t, dt, pos) => frames.forEach((f) => f(t, dt, pos));
  c.later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (!dead) f(); }, ms); timers.add(id); return id; }; c.cancel = (id) => { clearTimeout(id); timers.delete(id); };
  c.wait = async (ms) => { await wait(ms); if (dead) throw new Error('left'); }; c.on = (t, n, f, o) => { t.addEventListener(n, f, o); off.push(() => t.removeEventListener(n, f, o)); };

  // ---- 두드리기: 북 아무 데나, 스페이스. 친 순간이 원 둘레에 검은 가루로 남는다 ----
  c.tap = ({ onTap, sound = 'rim', vel = .8, keep = 24, r = .885, mark = true, area = null } = {}) => {
    const T = { list: [], stop() { c.tapping = false; stage.onpointer = null; if (area) area.classList.remove('tappable'); }, clear() { T.list = []; stage.grains.clear('tap:'); }, steady() { const d = T.list.slice(-9).map((x) => x.t), g = d.slice(1).map((v, i) => v - d[i]); if (g.length < 3) return null; const m = median(g); return { gap: m, bpm: 60 / m, wobble: sd(g.filter((v) => v < m * 1.6)) / m }; }, phase(bpm, n = 8) { let x = 0, y = 0; const l = T.list.slice(-n).filter((v) => v.err); for (const v of l) { const a = v.err.errBeat / 60000 * bpm * Math.PI * 2; x += Math.cos(a); y += Math.sin(a); } return l.length ? { r: Math.hypot(x, y) / l.length, m: Math.atan2(y, x) / Math.PI / 2 } : null; } };
    let last = -1e9; c.tapping = true; c.tapFrom = async (e) => { if (!c.tapping) return; const at = (e && e.timeStamp) || performance.now(); if (at - last < 60) return; last = at; // 손가락 여러 개로 한꺼번에 누른 것은 한 번
      if (audio.state !== 'running') { await audio.unlock(); } if (dead) return; const t = audio.tapTime(e), now = performance.now() / 1000; if (sound) audio.hit(sound, { vel }); const er = audio.playing ? audio.beatError(t) : null, info = { t, n: T.list.length + 1, err: er, e };
      if (er) { const sd2 = 60 / c.bpm / stage.perBeat; info.pos = er.step + er.errStep / 1000 / sd2; const p = audio.pos(); if (p) info.abs = info.pos + p.steps * Math.round((p.loop * p.steps + p.step - info.pos) / p.steps); } T.list.push(info);
      if (mark && info.pos != null && stage.mode === 'ring') { const p = stage.at(info.pos, r), id = 'tap:' + (info.n % keep); stage.grains.drop(id, true); stage.grains.put(id, { x: p.x, y: p.y, s: .034, a: 1, color: PULSE, shape: 'dot', snap: true }); stage.grains.hit(id, .7, now); }
      if (stage.mode === 'ring' && stage.m < .1) stage.grains.wave(0, 0, .3, 26, 7, now); onTap && onTap(info, T);
    };
    stage.onpointer = (type, p, e) => { if (type === 'down') { e.preventDefault(); c.tapFrom(e); } }; stage.host.classList.add('tappable'); off.push(() => stage.host.classList.remove('tappable')); if (area) c.on(area, 'pointerdown', (e) => { e.preventDefault(); c.tapFrom(e); }); return T;
  };

  // ---- 북의 자리를 글쇠로 고르기: 화살표로 옮기고 Enter로 고른다 ----
  c.aim = ({ pick, ready = () => true }) => { let at = null, told = false; const g = stage.layer(), draw = () => { g.replaceChildren(); if (at == null || !ready()) return; const p = stage.at(at, 1.006), q = stage.px(p.x, p.y); svgEl('circle', { cx: q[0], cy: q[1], r: stage.U * .075, class: 'aim' }, g); };
    c.onkey = (e) => { if (!ready()) return false; if (e.key === 'Tab' && !told) { told = true; c.toast('화살표로 자리를 옮기고 Enter로 고를 수 있어요'); return false; } const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], n = stage.steps, b = stage.perBeat; if (d && !e.target.closest?.('input')) { e.target.blur?.(); at = at == null ? 0 : (at + d + n) % n; draw(); c.sr(`${['첫째', '둘째', '셋째', '넷째'][Math.floor(at / b)]} 박의 ${at % b + 1}번째 칸`); return true; } if (e.key !== 'Enter' || at == null || e.target.closest?.('button,summary,a')) return false; Promise.resolve(pick(at, e)).then(draw); return true; };
    return { draw, get at() { return at; } }; };

  // ---- 소리말 띄우기 ----
  c.pop = (text, x, y, { color = '#17191E', size = .2, life = 700 } = {}) => { const [px, py] = stage.px(x, y), e = h('span.pop', { 'aria-hidden': 'true', style: { left: px + 'px', top: py + 'px', color, 'font-size': size * stage.U + 'px', '--life': life + 'ms' } }, text); stage.on.append(e); setTimeout(() => e.remove(), life); return e; };
  // 귀로만 듣는 어둠: 자리는 알려 주지 않고, 어떤 소리가 났는지만 악기마다 한 무더기가 튄다
  c.dark = (keys = ['closedHat', 'snare', 'kick'], { steps = 16, perBeat = 4, plain = false } = {}) => { stage.free({ light: 'dim', steps, perBeat }); c.light('dim'); const n = keys.length; keys.forEach((k, i) => { const I = INST[k], y = n > 1 ? .52 - 1.04 * i / (n - 1) : 0; stage.grains.put('dk:' + k, { x: 0, y, s: k === 'kick' || k === 'stomp' ? .24 : .17, a: 1, color: plain ? '#E9EAEB' : I.color, shape: I.shape === 'tail' || I.shape === 'tick' ? 'disc' : I.shape, snap: true }); }); const f = (ev, t) => { if (stage.mode === 'free') for (const q of ev.hits) stage.grains.hit('dk:' + q.inst, .35 + q.vel * .5, t); }; c.beats.add(f); return () => { c.beats.delete(f); stage.grains.clear('dk:'); }; };
  c.light = (m) => { document.body.dataset.light = m; if (stage.mode === 'ring') stage.plate(stage.steps === 12 ? 12 : stage.steps === 8 ? 8 : 16, m); else { stage.dimT = m === 'dim' ? 1 : 0; stage.host.dataset.light = m; } };
  c.mem = (k, d) => store.get(`${L.id}.${k}`, d); c.keep = (k, v) => store.set(`${L.id}.${k}`, v);
  c.hush = () => { c.onhush && c.onhush(); };
  c.ready = () => { if (!c.spec) c.transport(null); if (!goals && !E.todo.textContent) c.todo(''); stage.fit(); live = true; };
  c.dispose = () => { dead = true; off.forEach((f) => f()); frames.clear(); timers.forEach(clearTimeout); c.onleave && c.onleave(); stage.onpointer = null; stage.ball(null); stage.reset(); E.todo.textContent = ''; E.todo.dataset.done = '0'; };
  Object.defineProperty(c, 'dead', { get: () => dead }); return c;
}
export { EXTRA, clamp };
