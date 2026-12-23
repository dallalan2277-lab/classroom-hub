// 무대: 위에서 본 북(사진 같은 렌더) + 색 가루 + 선·글자(SVG) + 레슨이 올리는 HTML
import { createGrains } from './grains.js';
import { INST, ORDER } from './inst.js';
const PW = 2.96; // 북 그림 한 변(Blender 단위)
const NS = 'http://www.w3.org/2000/svg', TAU = Math.PI * 2;
const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }, lerp = (a, b, t) => a + (b - a) * t;
export const svgEl = (tag, attrs = {}, parent, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; };

export function createStage(host, { tier = 2, audio, asset = (p) => 'assets/' + p, reduced = false } = {}) {
  host.classList.add('stage');
  host.innerHTML = '<div class="plates" aria-hidden="true"></div><canvas aria-hidden="true"></canvas><svg class="over" aria-hidden="true"></svg><div class="on"></div>';
  const plates = host.children[0], canvas = host.children[1], svg = host.children[2], on = host.children[3];
  const grains = createGrains(canvas, { tier });
  const S = { host, svg, on, grains, w: 0, h: 0, cx: 0, cy: 0, U: 100, m: 0, mt: 0, steps: 16, perBeat: 4, lanes: ORDER.slice(), light: 'lit', dim: 0, needle: true, nums: true, mode: 'ring', tier };
  const hooks = new Set(); let ringG, handG, laneG, freeG, plateN = null, needleEl, lamps = [], ghosts = null;

  // ---- 자리 계산 ----
  S.px = (x, y) => [S.cx + x * S.U, S.cy - y * S.U];
  S.un = (px, py) => [(px - S.cx) / S.U, -(py - S.cy) / S.U];
  // 칸(소수 가능)·반지름 → 자리. m=0 원, m=1 왼쪽에서 오른쪽으로 펼친 줄
  S.at = (step, r, m = S.m, n = S.steps) => {
    const s = step / n, R = .6, L = S.lineW || Math.min(3.3, Math.max(1.9, S.w / S.U * .88 - .1)), off = (r - R);
    if (m <= .0005) { const a = s * TAU; return { x: Math.sin(a) * r, y: Math.cos(a) * r, r: -a, a }; }
    const A = TAU * (1 - sm((m - .22) / .78)), rot = Math.PI * (1 - sm(m / .55)), len = lerp(TAU * R, L, sm(m)), yt = lerp(R, S.lineY || 0, sm(m));
    const sc = s - (.5 - .5 / n) * sm(m) - .5 * (1 - sm(m));
    if (A < .004) return { x: sc * len, y: yt + off * (S.lineK || 1), r: 0, a: 0 };
    const rho = len / A, a = sc * A + rot, q = rho + off * lerp(1, S.lineK || 1, sm(m)); return { x: Math.sin(a) * q, y: yt - rho + Math.cos(a) * q, r: -a, a };
  };
  S.polar = (ev) => { const b = host.getBoundingClientRect(), [x, y] = S.un(ev.clientX - b.left, ev.clientY - b.top); let a = Math.atan2(x, y); if (a < 0) a += TAU; return { x, y, r: Math.hypot(x, y), a, step: Math.round(a / TAU * S.steps) % S.steps, stepf: a / TAU * S.steps }; };

  // ---- 북 사진 ----
  const cache = {};
  S.plate = (n, light = S.light) => {
    S.light = light; plateN = n; const key = n ? n + light : ''; S.dimT = light === 'dim' ? 1 : 0; host.dataset.light = light; host.dataset.plate = n ? '1' : '0';
    for (const k in cache) cache[k].classList.toggle('on', k === key);
    if (n && !cache[key]) { const im = new Image(); im.alt = ''; im.decoding = 'async'; im.draggable = false; im.src = asset(`img/drum${n}${light === 'dim' ? 'd' : ''}.webp`); cache[key] = im; plates.appendChild(im); const show = () => requestAnimationFrame(() => { place(); im.classList.toggle('on', plateN === n && S.light === light); }); im.onload = show; if (im.complete) show(); }
    place();
  };
  // 다음 장면에서 쓸 북 사진을 한가할 때 미리 받아 둔다(불이 켜지는 순간 빈 북이 보이지 않게)
  S.warm = (...keys) => keys.forEach((k) => { if (cache[k] || warm[k]) return; const im = warm[k] = new Image(); im.fetchPriority = 'low'; im.src = asset(`img/drum${k.replace('lit', '').replace('dim', 'd')}.webp`); }); const warm = {};
  function place() { const d = PW * S.U; for (const k in cache) { const st = cache[k].style; st.width = st.height = d + 'px'; st.left = S.cx - d / 2 + 'px'; st.top = S.cy - d / 2 + 'px'; } }

  // ---- 크기 ----
  S.fit = () => {
    layers(); const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; S.w = w; S.h = h; const f = S.frameFit ? S.frameFit(w, h) : null;
    S.U = f ? f.U : Math.min(w, h) / 2.42; S.cx = f ? f.cx : w / 2; S.cy = f ? f.cy : h / 2; S.busyAt = performance.now() / 1000; grains.view(S.cx, S.cy, S.U);
    grains.resize(w, h, Math.min(window.devicePixelRatio || 1, S.maxDpr || 9, [1, 1.25, 1.75, 2][tier])); svg.setAttribute('viewBox', `0 0 ${w} ${h}`); place(); drawRing(); if (S.m > 0 && S.mode === 'ring' && S.pat) S.pattern(S.pat, { ...S.patO, snap: true }); if (S.onfit) S.onfit(); hooks.forEach((f2) => f2.fit && f2.fit());
  };
  const ro = new ResizeObserver(() => S.fit()); ro.observe(host);

  // ---- 원과 바늘 ----
  function layers() { if (!ringG) { laneG = svgEl('g', { class: 'lanes' }, svg); ringG = svgEl('g', { class: 'ring' }, svg); freeG = svgEl('g', { class: 'free' }, svg); handG = svgEl('g', { class: 'hand' }, svg); } } // 크기를 아직 몰라도 겹은 먼저 만들어 둔다
  function drawRing() {
    layers(); ringG.replaceChildren(); laneG.replaceChildren(); handG.replaceChildren(); lamps = []; needleEl = null;
    const ring = S.mode === 'ring', op = ring ? 1 - sm(S.m * 3) : 0; host.style.setProperty('--plate', ring ? 1 - sm(S.m * 2.2) : 0);
    if (!ring) return; const n = S.steps, U = S.U;
    for (const k of S.lanes) { let d = ''; const cnt = S.m > 0 ? 48 : 72; for (let i = 0; i <= cnt; i++) { const p = S.at(i / cnt * (S.m > 0 ? n - 1 : n), INST[k].lane), q = S.px(p.x, p.y); d += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); } svgEl('path', { d, class: 'lane' }, laneG); }
    for (let i = 0; i < n; i++) {
      const b = i % S.perBeat === 0, p = S.at(i, 1.006), [x, y] = S.px(p.x, p.y); const c = svgEl('circle', { cx: x, cy: y, r: U * (b ? .040 : .027), class: 'lamp' + (b ? ' beat' : '') }, ringG); lamps.push(c);
      const e1 = S.at(i, S.m > .5 ? .2 : .90), e2 = S.at(i, S.m > .5 ? .9 : .925), a = S.px(e1.x, e1.y), z = S.px(e2.x, e2.y); if (S.m > .5 || !b) svgEl('line', { x1: a[0], y1: a[1], x2: z[0], y2: z[1], class: 'tick' + (b ? ' beat' : '') }, ringG);
      if (b && S.nums) { const t = S.at(i, 1.125), [tx, ty] = S.px(t.x, t.y); svgEl('text', { x: tx, y: ty, class: 'num', 'font-size': Math.max(15, U * .115) }, ringG, i / S.perBeat % (S.beatsPerBar || 99) + 1); }
    }
    needleEl = svgEl('path', { class: 'needle' }, handG); svgEl('circle', { cx: S.cx, cy: S.cy, r: U * .018, class: 'hub', style: `opacity:${op}` }, handG); ringG.style.setProperty('--lamp', op);
  }
  S.redraw = drawRing; S.wakeup = () => { S.busyAt = performance.now() / 1000; };
  function hand(step) {
    if (!needleEl) return; if (step == null || !S.needle) { needleEl.setAttribute('d', ''); return; }
    const a = S.at(step, S.m > .5 ? .16 : .02), b = S.at(step, S.m > .5 ? .92 : .925), p = S.px(a.x, a.y), q = S.px(b.x, b.y); needleEl.setAttribute('d', `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`);
  }
  S.hand = hand;

  // ---- 무늬 ----
  const cell = (k, i) => `${k}:${i}`; let shown = {};
  S.look = { size: {}, hide: false };
  S.pattern = (pat, { ghost = null, only = null, snap = false } = {}) => {
    const next = {};
    if (!S.look.hide) for (const k of S.lanes) (pat[k] || []).slice(0, S.steps).forEach((v, i) => { const g = ghost && ghost[k]?.[i]; if (!v && !g) return; if (only && !only.includes(k)) return; const I = INST[k], p = S.at(i, I.lane), id = cell(k, i); next[id] = 1;
      grains.put(id, { x: p.x, y: p.y, r: p.r, s: I.size * (v === 2 ? 1.28 : v === 3 ? .66 : 1) * (S.sizeK || 1) * (S.look.size[k] || 1), a: v ? (v === 3 ? .6 : 1) : .16, color: I.color, shape: I.shape, snap: snap || !(id in shown) }); if (!(id in shown) && !snap) { const q = grains.piles.get(id); q.a = 0; q.s = I.size * .2; } });
    for (const id in shown) if (!next[id]) grains.drop(id); shown = next; S.pat = pat; S.patO = { ghost, only };
  };
  S.power = { kick: .95, stomp: 1, snare: .6, clap: .4, closedHat: .17, openHat: .3, rim: .25 };
  S.strike = (k, step, vel, t) => {
    const I = INST[k]; if (!I || (S.mode === 'ring' && !S.lanes.includes(k) && !S.look.hide)) return; const id = cell(k, step); grains.hit(id, .32 + vel * .85, t); if (reduced) return;
    if (!S.look.hide || S.look.ripple) { const p = S.mode === 'ring' && !S.look.hide ? S.at(step, I.lane) : { x: 0, y: 0 }; if (S.m < .1 && S.mode === 'ring') grains.wave(p.x, p.y, S.power[k] * (.35 + vel * .75), I.wave[0], I.wave[1], t); }
  };
  S.lamp = (step) => { lamps.forEach((c, i) => c.classList.toggle('on', i === step)); };

  // ---- 펼치기 ----
  S.morph = (m, instant) => { S.mt = m; if (instant || reduced) { S.m = m; drawRing(); if (S.pat) S.pattern(S.pat); } };

  // ---- 장면 바꾸기 ----
  S.ring = ({ steps = 16, perBeat = 4, beatsPerBar = 0, lanes = ORDER, plate, light = 'lit', needle = true, nums = true, morph = 0 } = {}) => { S.reset(); S.nums = nums; S.mode = 'ring'; S.steps = steps; S.perBeat = perBeat; S.beatsPerBar = beatsPerBar; S.lanes = lanes.slice(); S.needle = needle; S.m = S.mt = morph; S.plate(plate === undefined ? (steps === 12 ? 12 : steps === 8 ? 8 : 16) : plate, light); S.fit(); };
  S.free = ({ light = 'lit', fit = null, steps = 16, perBeat = 4 } = {}) => { S.reset(); S.mode = 'free'; S.steps = steps; S.perBeat = perBeat; S.needle = false; S.frameFit = fit; S.plate(null, light); S.fit(); };
  S.reset = () => { grains.clear(); shown = {}; S.pat = null; S.look = { size: {}, hide: false }; S.frameFit = null; S.sizeK = 1; S.lineK = 1; S.lineY = 0; S.lineW = 0; S.onfit = null; hooks.clear(); if (freeG) freeG.replaceChildren(); on.replaceChildren(); S.onpointer = null; hand(null); S.lamp(-1); };
  S.layer = () => svgEl('g', {}, freeG);
  S.every = (fn) => { hooks.add(fn); return () => hooks.delete(fn); };
  // 원 위 도형(친 자리를 이은 다각형)
  S.poly = (id, steps, { color = '#23262E', r = .9, width = 3, fill = true } = {}) => {
    let g = freeG.querySelector(`[data-poly="${id}"]`); if (!steps || !steps.length) { if (g) g.remove(); return; } if (!g) g = svgEl('path', { 'data-poly': id, class: 'poly' }, freeG);
    g.style.stroke = color; g.style.strokeWidth = width; g.style.fill = fill ? color : 'none'; const pts = steps.map((s) => { const p = S.at(s, typeof r === 'function' ? r(s) : r); return S.px(p.x, p.y).map((v) => v.toFixed(1)).join(' '); }); g.setAttribute('d', 'M' + pts.join('L') + (steps.length > 2 && S.m < .01 ? 'Z' : '')); return g;
  };

  host.addEventListener('pointerdown', (e) => { if (S.onpointer && !e.target.closest('button,a,input,iframe')) S.onpointer('down', S.polar(e), e); });
  host.addEventListener('pointermove', (e) => { if (S.onpointer) S.onpointer('move', S.polar(e), e); });
  for (const t of ['pointerup', 'pointercancel', 'pointerleave']) host.addEventListener(t, (e) => { if (S.onpointer) S.onpointer(t === 'pointerleave' ? 'leave' : 'up', S.polar(e), e); });

  // ---- 박에 맞춰 튀는 공: 바닥에 닿는 순간이 박 ----
  let ballG = null, ballO = null, ballAt = 0, ballBeat = -1;
  S.ball = (o) => { ballO = o ? { high: .2, first: 1.35, ...o } : null; ballBeat = -1; if (!o && ballG) { ballG.remove(); ballG = null; } };
  function drawBall(pos, t) {
    if (!ballO) return; if (!ballG) { ballG = svgEl('g', { class: 'ball' }, svg); svgEl('ellipse', { class: 'sh' }, ballG); svgEl('circle', { class: 'rg', r: 0 }, ballG); svgEl('circle', { class: 'bd' }, ballG); }
    const U = S.U, [sh, rg, bd] = ballG.children, per = ballO.per || S.perBeat, st = pos ? pos.step : 0, b = Math.floor(st / per + 1e-4), f = pos ? st / per - b : 0, nb = S.steps / per, up = (b + 1) % (ballO.group || nb) === 0 ? ballO.first : 1, z = reduced ? 0 : 4 * f * (1 - f) * ballO.high * up;
    const at = ballO.at || ((x) => S.at(x, S.m > .5 ? .93 : 1.006)), a = at(reduced ? b * per : st), [x, y] = S.px(a.x, a.y), R = U * (ballO.size || .042), side = ballO.at ? 1 : sm(S.m);
    bd.setAttribute('cx', x - z * U * .12 * (1 - side)); bd.setAttribute('cy', y - R * side - z * U * lerp(.35, 1.25, side)); bd.setAttribute('r', R * (1 + z * 1.6 * (1 - side)));
    sh.setAttribute('cx', x + z * U * .42 * (1 - side)); sh.setAttribute('cy', y + z * U * .5 * (1 - side)); sh.setAttribute('rx', R * (1 + z * 1.4)); sh.setAttribute('ry', R * lerp(1 + z * 1.4, .32, side)); sh.style.opacity = .5 / (1 + z * 5);
    if (pos && b !== ballBeat) { ballBeat = b; ballAt = t; const q = at(b * per), [qx, qy] = S.px(q.x, q.y); rg.setAttribute('cx', qx); rg.setAttribute('cy', qy); } const g = (t - ballAt) / .38; rg.setAttribute('r', g < 1 && pos ? R * (1 + 1.5 * g) : 0); rg.style.opacity = g < 1 ? .55 * (1 - g) : 0;
  }
  let low = 0; S.quality = () => { low++; if (low === 1) { grains.cheap = 1; S.maxDpr = 1; S.fit(); } else if (low === 2) grains.cheap = 2; };
  let lastHit = -9; const st0 = S.strike; S.strike = (k, s, v, t) => { lastHit = t; st0(k, s, v, t); };

  // ---- 매 화면 ----
  S.tick = (t, dt, pos) => {
    if (Math.abs(S.mt - S.m) > .0008) { S.m += Math.sign(S.mt - S.m) * Math.min(Math.abs(S.mt - S.m), dt / 1.5); drawRing(); if (S.pat) S.pattern(S.pat); for (const p of grains.piles.values()) p.ease = 26; } 
    const dT = S.dimT || 0; if (Math.abs(dT - S.dim) > .002) { S.dim += (dT - S.dim) * (1 - Math.exp(-dt * 5)); grains.dim = S.dim; }
    const busy = grains.step(dt); hooks.forEach((f) => { if (typeof f === 'function') f(t, dt, pos); }); if (S.mode === 'ring') hand(pos ? pos.step : null); drawBall(pos, t);
    if (busy) S.busyAt = t; if (t - (S.busyAt || 0) < .3 || t - grains.last < 1.3 || Math.abs(dT - S.dim) > .002 || S.awake) grains.frame(t); // 가만히 있을 때는 그리지 않는다
  };
  return S;
}
