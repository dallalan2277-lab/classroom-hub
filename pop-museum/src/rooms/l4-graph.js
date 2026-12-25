/* 소리 나는 그래프: 한 해가 한 마디. 그은 선의 높이가 그 해 소리의 크기가 된다.
   먼저 손으로 긋고 → 내 선을 듣고 → 실제 선이 노래와 함께 그려지는 것을 보며 견준다. 디지털과 '공짜로 오간 파일'은 연주자처럼 켜고 끈다.
   선 아래 칸은 그 순간 울리는 소리의 실제 크기(16분음표마다)에 매출을 곱한 것 */
import { h, clamp, calm } from '../util.js';
import { ac, wake, sample, shot, info, mainOut, LAYERS } from '../sound.js';
import { store } from '../store.js';
const PRE = .15, N = 8;
/* 벨소리가 담긴 벌: 섞기용 벌에 있으면 그것을, 없으면 본래 벌을 쓴다 */
export const bellTag = () => (info('p08', 'mix')?.lay.mel_bell ? 'mix' : 'ari');
/* 벨소리 녹음은 네 연주자를 합친 것보다 4.6dB 작다. 같은 돈이 같은 크기로 들리게 맞춘 값 */
export const BELL = 1.7;
/* d: {id, y0, given 처음 주어진 해 수, max, cd:[값], dig:[값], ticks, say:{end, dig, free}} */
export function songGraph(cx, d) {
  const saved = store.pick(d.id), v = d.cd.map((x, i) => (i < d.given ? x : Array.isArray(saved?.v) ? saved.v[i] : null)), on = { cd: true, dig: !!saved?.dig, free: false };
  let shown = !!saved?.shown, reach = shown ? N : 0, at = d.given, down = false, S = null, turn = 0, raf = 0;
  const year = (i) => d.y0 + i, won = (x) => `${Math.round(x).toLocaleString('ko-KR')}억 원`, full = () => v.every((x) => x != null);
  const cv = h('canvas.l4-cv', { tabindex: '0', role: 'slider', 'aria-label': '음반 매출 선 긋기. 왼쪽·오른쪽 화살표로 해를 고르고 위·아래 화살표로 높이를 정합니다.', 'aria-valuemin': '0', 'aria-valuemax': String(d.max) }), g = cv.getContext('2d');
  const hear = h('button.btn.line', { type: 'button', on: { click: () => (S ? stop() : play('mine')) } }, '내 선 듣기'), go = h('button.btn', { type: 'button', on: { click: reveal } }, '실제와 견주기'), say = h('p.q-say', { role: 'status' });
  const key = (k, t, s) => h('button.l4-key', { type: 'button', 'data-k': k, 'aria-pressed': 'false', on: { click: () => flip(k) } }, h('i', { 'aria-hidden': 'true' }), h('b', {}, t), h('span', {}, s)), keys = h('div.l4-keys', { role: 'group', 'aria-label': '그래프에 켤 것' }, key('cd', '음반', 'CD와 테이프'), key('dig', '디지털', '인터넷과 휴대전화로 판 음악'), key('free', '공짜로 오간 파일', '돈을 내지 않고 주고받은 노래')), again = h('button.btn', { type: 'button', on: { click: () => (S ? stop() : play('real')) } }, '처음부터 듣기');
  const el = h('div.l4-graph', {}, h('div.l4-cw', {}, cv), keys, h('div.q-foot', {}, hear, go, again, say)), pad = {}; let Z = 1;
  /* 칠판용 큰 글자에서는 그래프 안의 글자와 여백도 함께 키운다 */
  const size = () => { Z = document.body.classList.contains('board') ? clamp(cv.clientWidth / 1180, 1, 1.6) : 1; Object.assign(pad, { l: 66 * Z, r: 8, t: 30 * Z, b: 34 * Z }); }; size();
  const X = (i, w) => pad.l + (w - pad.l - pad.r) * (i + .5) / N, Y = (x, hh) => hh - pad.b - (hh - pad.t - pad.b) * clamp(x / d.max, 0, 1);
  /* 가운데가 그 해인 띠. 마디 안 자리 p(0~8)에서의 값은 선을 따라 이어진다 */
  const val = (a, p) => { const x = clamp(p - .5, 0, N - 1), i = Math.min(N - 2, Math.floor(x)), f = x - i; return a[i] == null || a[i + 1] == null ? (f < .5 ? a[i] : a[i + 1]) : a[i] + (a[i + 1] - a[i]) * f; };
  /* ── 소리: 네 연주자와 벨소리를 함께 돌리고, 크기만 선을 따라 움직인다 */
  const tag = bellTag(), I = info('p08', tag), bar = I.sec / N, E = energy(I);
  function energy(I) { const L = LAYERS.map((k) => I.lay[k].e), a = L[0].map((_, i) => L.reduce((s, e) => s + e[i], 0)), t = Math.max(...a); return { cd: a.map((x) => x / t), dig: I.lay.mel_bell.e.map((x) => x / 99) }; }
  async function play(m) {
    cx.app.hush(); cx.deck.stop(); const my = ++turn; let B; try { B = await Promise.all([...LAYERS, 'mel_bell'].map((k) => sample(`p08-${tag}-${k}`))); } catch { cx.app.toast('소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'); return false; } if (my !== turn || !(await wake()) || my !== turn) return false;
    const c = ac(), t0 = c.currentTime + .07, voice = (a, k, live) => { const line = c.createGain(), sw = c.createGain(); line.gain.setValueAtTime(a[0] / d.cd[0] * k, t0); a.forEach((x, i) => line.gain.linearRampToValueAtTime(x / d.cd[0] * k, t0 + (i + .5) * bar)); sw.gain.value = live ? 1 : 0; line.connect(sw).connect(mainOut()); return { line, sw }; };
    const cd = voice(m === 'mine' ? v : d.cd, 1, m === 'mine' || on.cd), dig = voice(d.dig, BELL, m === 'real' && on.dig), jobs = B.map((b, i) => shot(b, { at: t0, from: PRE, dur: I.sec, to: (i < 4 ? cd : dig).line })); S = { t0, cd, dig, jobs, m }; face(); tick(); return true;
  }
  function stop(end) { turn++; if (!S) return; const q = S; S = null; q.jobs.forEach((j) => j.stop()); setTimeout(() => { q.cd.sw.disconnect(); q.dig.sw.disconnect(); }, 200); if (shown) reach = N; face(); paint(); if (end && shown) told(); }
  const pos = () => (S ? (ac().currentTime - (ac().outputLatency || 0) - S.t0) / bar : -1);
  function tick() { cancelAnimationFrame(raf); if (!S || !el.isConnected) return; const p = pos(); if (S.m === 'real' && reach < N) reach = Math.max(reach, p); paint(); if (p >= N) return stop(true); raf = requestAnimationFrame(tick); }
  /* ── 긋기 */
  function set(e) { if (shown) return; const r = cv.getBoundingClientRect(), i = clamp(Math.floor((e.clientX - r.left - pad.l) / (r.width - pad.l - pad.r) * N), 0, N - 1), y = clamp((r.height - pad.b - (e.clientY - r.top)) / (r.height - pad.t - pad.b), 0, 1) * d.max; if (i < d.given) return; if (at !== i && down && v[at] != null) { const a = Math.min(at, i), b = Math.max(at, i); for (let j = a + 1; j < b; j++) if (j >= d.given) v[j] = v[at] + (y - v[at]) * (j - at) / (i - at); } v[i] = y; at = i; keep(); }
  function keep() { store.choose(d.id, { ...store.pick(d.id), v: v.map((x) => (x == null ? null : Math.round(x))) }); if (S) stop(); face(); paint(); }
  cv.addEventListener('pointerdown', (e) => { if (shown) return; down = true; try { cv.setPointerCapture(e.pointerId); } catch { /* 붙잡을 손가락이 없음 */ } const r = cv.getBoundingClientRect(); at = clamp(Math.floor((e.clientX - r.left - pad.l) / (r.width - pad.l - pad.r) * N), 0, N - 1); while (at > 0 && v[at] == null) at--; /* 이미 그은 해는 그 해만, 빈 해는 바로 앞에 그은 해부터 잇는다 */ set(e); }); cv.addEventListener('pointermove', (e) => { if (down) set(e); }); for (const x of ['pointerup', 'pointercancel']) cv.addEventListener(x, () => { down = false; });
  cv.addEventListener('keydown', (e) => { const m = { ArrowLeft: -1, ArrowRight: 1 }[e.key], u = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (shown || !m && !u) return; e.preventDefault(); if (m) { at = clamp(at + m, d.given, N - 1); face(); return paint(); } v[at] = clamp((v[at] ?? v[at - 1] ?? 0) + u * d.max / 18, 0, d.max); keep(); });
  function reveal() { shown = true; reach = calm() ? N : 0; store.choose(d.id, { ...store.pick(d.id), shown: 1 }); say.textContent = ''; stop(); play('real').then((ok) => { if (!ok) { reach = N; face(); paint(); told(); } else if (calm()) told(); }); face(); }
  function flip(k) { on[k] = !on[k]; if (k === 'dig' && on.dig) { store.choose(d.id, { ...store.pick(d.id), dig: 1 }); reach = N; cx.done(); } if (S && S[k]) S[k].sw.gain.setTargetAtTime(on[k] ? 1 : 0, ac().currentTime, .03); else if (on[k] && !S && k !== 'free') play('real'); say.textContent = on[k] ? d.say[k] || '' : ''; face(); paint(); }
  function told() { if (!on.dig) say.textContent = d.say.end(v[N - 1]); }
  /* ── 그리기 */
  function face() {
    hear.hidden = go.hidden = shown; keys.hidden = again.hidden = !shown; hear.disabled = go.disabled = !full(); hear.textContent = S && S.m === 'mine' ? '멈추기' : '내 선 듣기'; again.textContent = S ? '멈추기' : '처음부터 듣기'; for (const b of keys.children) b.setAttribute('aria-pressed', String(on[b.dataset.k]));
    cv.setAttribute('aria-valuenow', String(Math.round(v[at] ?? 0))); cv.setAttribute('aria-valuetext', `${year(at)}년 ${v[at] == null ? '아직 긋지 않음' : won(v[at])}`); cv.classList.toggle('fixed', shown);
  }
  function paint() {
    const w = cv.clientWidth, hh = cv.clientHeight, q = Math.min(2, devicePixelRatio || 1); if (!w) return; size(); if (cv.width !== Math.round(w * q) || cv.height !== Math.round(hh * q)) { cv.width = Math.round(w * q); cv.height = Math.round(hh * q); } g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, hh);
    const cs = getComputedStyle(cv), C = { ink: cs.getPropertyValue('--dark').trim(), cd: cs.getPropertyValue('--mel').trim(), dig: cs.getPropertyValue('--bass').trim() }, W = (w - pad.l - pad.r) / N, base = hh - pad.b, p = pos(), small = w < 560; g.lineJoin = g.lineCap = 'round'; g.textBaseline = 'middle';
    g.font = `700 ${15 * Z}px Pan,sans-serif`; g.fillStyle = C.ink; for (const t of d.ticks) { const y = Y(t, hh); g.globalAlpha = .25; g.fillRect(pad.l, y - .75, w - pad.l - pad.r, 1.5); g.globalAlpha = 1; g.textAlign = 'right'; g.fillText(t ? `${t.toLocaleString('ko-KR')}억` : '0', pad.l - 8, y); }
    const cells = (a, e, ink, half) => { const per = w < 760 ? 8 : 16, cw = W / per; g.fillStyle = ink; for (let i = 0; i < N * per; i++) { const u = (i + .5) / per, x = val(a, u); if (x == null || u > (half == null ? N : reach)) continue; const k = Math.floor(i * 16 / per), z = x / d.max * (base - pad.t) * e[k], hot = p >= 0 && Math.floor(p * per) === i; g.globalAlpha = hot ? 1 : .34; const bw = half == null ? cw - 1.5 : cw / 2 - .75; g.fillRect(pad.l + i * cw + (half ? cw / 2 : 0), base - z, bw, z); } g.globalAlpha = 1; };
    const line = (a, ink, wd, dash, upto = N) => { g.strokeStyle = ink; g.lineWidth = wd; g.setLineDash(dash || []); g.beginPath(); let open = false; for (let i = 0; i < N; i++) { if (a[i] == null) { open = false; continue; } const x0 = i + .5; if (x0 > upto) { if (open && upto > i - .5) g.lineTo(pad.l + upto * W, Y(val(a, upto), hh)); break; } open ? g.lineTo(X(i, w), Y(a[i], hh)) : g.moveTo(X(i, w), Y(a[i], hh)); open = true; } g.stroke(); g.setLineDash([]); };
    if (!shown) { cells(v, E.cd, C.ink); line(v, C.ink, 6); g.fillStyle = C.ink; v.forEach((x, i) => { if (x == null) return; g.beginPath(); g.arc(X(i, w), Y(x, hh), i === at && document.activeElement === cv ? 11 : 7, 0, 7); g.fill(); }); }
    else { if (on.cd) cells(d.cd, E.cd, C.cd, 0); if (on.dig) cells(d.dig, E.dig, C.dig, 1); line(v, C.ink, 4, [2, 10]); if (on.dig) line(d.dig, C.dig, 7, null, reach); if (on.cd) line(d.cd, C.cd, 7, null, reach); }
    g.fillStyle = C.ink; g.textAlign = 'center'; for (let i = 0; i < N; i++) { const now = p >= i && p < i + 1; g.font = `${now ? 900 : 700} ${(now ? 18 : 15) * Z}px Pan,sans-serif`; g.fillText(small ? `’${String(year(i)).slice(2)}` : year(i), X(i, w), hh - 14 * Z); }
    g.font = `800 ${16 * Z}px Pan,sans-serif`; const tagAt = (i, x, t, up, al = 'center') => { g.textAlign = al; g.lineWidth = 6 * Z; g.strokeStyle = cs.getPropertyValue('--stock').trim(); const y = Y(x, hh) + (up ? -20 : 22) * Z; g.strokeText(t, X(i, w), y); g.fillStyle = C.ink; g.fillText(t, X(i, w), y); }; const n = (x) => `${Math.round(x).toLocaleString('ko-KR')}억`;
    if (!shown) { tagAt(0, d.cd[0], `음반 ${n(d.cd[0])}`, true, small ? 'left' : 'center'); if (at >= d.given && v[at] != null) tagAt(at, v[at], n(v[at]), Y(v[at], hh) > pad.t + 24 * Z); }
    else { if (reach >= N) { if (on.cd) { tagAt(0, d.cd[0], `음반 ${n(d.cd[0])}`, true, small ? 'left' : 'center'); tagAt(N - 1, d.cd[N - 1], n(d.cd[N - 1]), true); } if (on.dig) { tagAt(N - 1, d.dig[N - 1], `디지털 ${n(d.dig[N - 1])}`, true, small ? 'right' : 'center'); tagAt(0, d.dig[0], n(d.dig[0]), true, small ? 'left' : 'center'); } } if (!small) { const far = (i) => Math.min(Math.abs(v[i] - d.cd[i]), on.dig ? Math.abs(v[i] - d.dig[i]) : 1e9), i = [2, 3, 4, 5, 6].reduce((a, b) => (far(b) > far(a) ? b : a)); tagAt(i, v[i], '내가 그은 선', v[i] > d.cd[i]); } }
    if (!shown && v.every((x, i) => i < d.given || x == null)) { g.font = `800 ${(small ? 17 : 21) * Z}px Pan,sans-serif`; g.textAlign = 'center'; g.fillStyle = C.ink; g.fillText('여기에서 이어 그으세요', (pad.l + W + w) / 2, hh * .46); }
  }
  cx.hush = () => stop(); cx.bye = () => { stop(); ro.disconnect(); cancelAnimationFrame(raf); }; const ro = new ResizeObserver(paint); ro.observe(cv); cv.addEventListener('focus', paint); cv.addEventListener('blur', paint); face(); if (shown) { told(); if (on.dig) { say.textContent = d.say.dig; queueMicrotask(() => cx.done(true)); } } return el;
}
