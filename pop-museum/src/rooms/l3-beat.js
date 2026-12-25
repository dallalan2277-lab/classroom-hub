/* 3차시 부품 하나: 북소리가 실제로 난 순간을 한 마디 위에 겹쳐 찍는 띠. 기계는 여덟 번이 한 선으로 포개지고, 사람은 흩어진다 */
import { h, calm } from '../util.js';
import { LAYERS, ac, info, sample } from '../sound.js';
import { store } from '../store.js';
import { pads } from '../kit.js';
const PRE = .15, mid = (a) => { const s = a.slice().sort((x, y) => x - y), n = s.length; return n ? (s[(n - 1) >> 1] + s[n >> 1]) / 2 : 0; };
/* 8분음표마다 소리가 처음 솟는 순간을 소리 파일에서 잰다. u: 몇째 8분음표 자리인가(소수), v: 세기 0~1, d: 어긋난 초 */
export async function strikes(name, sec, n = 64) {
  const b = await sample(name), x = b.getChannelData(0), sr = b.sampleRate, q = sec / n, w = Math.round(sr / 500), out = [];
  for (let i = 0; i < n; i++) { const e = []; for (let t = 0; t < 160; t++) { const a = Math.round((PRE + i * q - .07 + t / 1000) * sr); let s = 0; for (let j = a; j < a + w; j++) { const y = (x[j] || 0) - (x[j - 1] || 0); s += y * y; } e.push(Math.sqrt(s)); } const top = Math.max(...e); out.push({ i, v: top, d: e.findIndex((y) => y > top * .3) / 1000 - .07 }); }
  const m = mid(out.map((o) => o.d)), top = out.map((o) => o.v).sort((a, c) => c - a)[3] || 1; for (const o of out) { o.d -= m; o.u = o.i + o.d / q; o.v = Math.min(1, o.v / top); } return out;
}
/* 띠 하나: 한 마디(8분음표 여덟 자리). hits: [{u, v}]. 겹칠수록 짙어진다 */
export function lane(label, thick = .2) {
  const cv = h('canvas.l3-cv', { 'aria-hidden': 'true' }), head = h('i.l3-head', { hidden: true }), el = h('div.l3-lane.veil', { role: 'img', 'aria-label': label }, cv, head), g = cv.getContext('2d'), X = (u) => ((((u + .5) % 8) + 8) % 8) / 8; let S = [], n = 0, hot = -1;
  function paint() {
    const w = cv.clientWidth, hh = cv.clientHeight, q = Math.min(2, devicePixelRatio || 1); if (!w) return; cv.width = w * q; cv.height = hh * q; g.setTransform(q, 0, 0, q, 0, 0); const cs = getComputedStyle(cv), dark = cs.getPropertyValue('--dark').trim(), mel = cs.getPropertyValue('--mel').trim(), fs = parseFloat(cs.fontSize), base = hh - fs - 11, wd = Math.max(3, w * .011);
    g.fillStyle = dark; g.fillRect(0, base, w, 2.5); g.font = `800 ${fs}px Pan,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 8; i++) { g.globalAlpha = i % 2 ? .3 : .6; g.fillRect(X(i) * w - .75, base, 1.5, i % 2 ? 5 : 9); if (i % 2 === 0) { g.globalAlpha = 1; g.fillText(i / 2 + 1, X(i) * w, hh - fs * .6); } }
    g.globalCompositeOperation = 'multiply'; for (const s of S) { if (s.i >= n) continue; const now = hot >= 0 && s.i >= hot && s.i < hot + 8, y = Math.max(8, s.v * (base - 6)); g.globalAlpha = thick; g.fillStyle = dark; g.fillRect(X(s.u) * w - wd / 2, base - y, wd, y); if (now) { g.globalAlpha = .9; g.fillStyle = mel; g.fillRect(X(s.u) * w - wd / 2, base - y, wd, y); } } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  new ResizeObserver(paint).observe(cv);
  return { el, set(a) { S = a; n = 1e9; el.classList.remove('veil'); paint(); }, /* 한 마디씩 포개어 찍는다 */ press(a) { S = a; el.classList.remove('veil'); if (calm()) { n = 1e9; return paint(); } n = 0; const t = setInterval(() => { n += 8; paint(); if (n >= 64 || !el.isConnected) clearInterval(t); }, 130); },
    /* 지금 도는 자리: 한 바퀴 0~1 */ at(p) { const on = p != null; head.hidden = !on; const bar = on ? Math.floor(p * 8) * 8 : -1; if (on) head.style.left = X(p * 64 % 8) * 100 + '%'; if (bar !== hot) { hot = bar; if (S.length) paint(); } } };
}
/* 소리가 도는 동안만 f를 부른다 */
export function follow(cx, f) { let id = 0; const go = () => { cancelAnimationFrame(id); const on = cx.deck.playing; f(on); if (on && cx.stage.cx === cx) id = requestAnimationFrame(go); }; cx.hook(go); return () => cancelAnimationFrame(id); }
/* 소리를 불러오는 사이에 장면을 떠났으면 뒤늦게 틀지 않는다. 공통 pads는 이것을 살피지 않아 느린 망에서 다음 장면에 앞 소리가 켜진다. more: 덮어쓸 것 */
export function here(cx, more = {}) { const S = cx.stage, stage = Object.create(S, { hang: { value: (...a) => S.hang(...a) }, play: { value: async (from) => S.cx === cx && S.play(from) } }); return new Proxy(cx, { get: (o, k) => (k === 'stage' ? stage : k in more ? more[k] : o[k]) }); }
/* 앞 절반과 뒤 절반: 돌다가 가운데를 넘으면 눌린 단추도 따라 넘어간다. 멜로디만 남겨 둔 것도 단추를 바꿔 누를 때 그대로 둔다 */
export function halves(cx, names, pan) {
  const D = cx.deck; let slide = false; const el = pads(here(cx), names.map((t, i) => ({ t, pan, at: i / 2 })), { on: (i, it) => { it.on = LAYERS.filter((k) => D.on[k]); if (!slide) { D.stop(); D.rest = it.at; } } }), bye = cx.bye;
  const off = follow(cx, (on) => { const x = D.at, i = !on ? -1 : x > .5 && x < .9 ? 1 : x < .4 ? 0 : -1; if (i < 0 || slide || el.children[i].getAttribute('aria-pressed') === 'true' || el.children[1 - i].getAttribute('aria-pressed') !== 'true') return; slide = true; el.tap(i); slide = false; });
  cx.bye = () => { bye?.(); off(); }; return el;
}
/* 세 토막: 단추 셋과 띠 셋. names()로 누구인지 밝히고, press()로 자국을 찍는다 */
export function takes(cx, items) {
  const I = info('p80', 'ari'), list = items.map((it) => ({ t: it.t, name: it.who, pan: ['p80', 'ari', { drum: it.key }], look: 'p80', on: ['drum'] })), P = pads(here(cx), list, { all: true, fresh: true }), L = items.map((it) => lane(`${it.t} 토막의 북소리 자국`)), ink = Promise.all(items.map((it) => strikes(`p80-ari-${it.key}`, I.sec))), bye = cx.bye;
  const el = h('div.l3-takes', { role: 'group', 'aria-label': '북 세 토막' }, items.map((it, i) => h('div.l3-take', {}, list[i].b, L[i].el))), off = follow(cx, (on) => list.forEach((it, i) => L[i].at(on && it.b.getAttribute('aria-pressed') === 'true' ? cx.deck.at : null)));
  cx.bye = () => { bye?.(); off(); }; ink.catch(() => cx.app.toast('소리를 불러오지 못했어요. 인터넷을 확인해 주세요.')); el.names = P.name; el.press = async (quiet) => { try { (await ink).forEach((s, i) => (quiet ? L[i].set(s) : L[i].press(s))); } catch { /* 위에서 알렸다 */ } }; return el;
}
/* 내 손: 기계 북에 맞춰 한 박에 한 번씩 두드린다. 기기가 늦는 만큼은 가운데값으로 빼고 고르지 않은 정도만 찍는다 */
const MAX = 16;
export const tapText = () => { const s = store.pick('tap80'); return s ? `${s.d.length}번 두드림, 가장 멀리 벗어난 때 ${(s.max / 1000).toFixed(2)}초` : ''; };
export function tapper(cx) {
  const D = cx.deck, I = info('p80', 'ari'), beat = I.sec / 32, A = lane('기계가 친 북소리 자국'), B = lane('내 손으로 친 자국', .45), bye = cx.bye; let raw = [], ended = !!store.pick('tap80'), took = false; B.el.classList.remove('veil');
  const num = h('b', {}, String(MAX)), txt = h('span', {}, '여기를 누르면 북이 시작됩니다'), pad = h('button.l3-tap', { type: 'button', on: { pointerdown: hit, pointercancel: () => { took = false; }, keydown: (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) hit(e); } }, keyup: (e) => { if (e.key === ' ') e.preventDefault(); }, /* 누를 때 이미 셌으면 뗄 때는 세지 않는다(오래 눌러도 한 번) */ click: (e) => { if (took) { took = false; return; } hit(e); } } }, num, txt), say = h('p.q-say', { role: 'status' }), again = h('button.btn.line', { type: 'button', hidden: true, on: { click: () => { ended = false; raw = []; B.set([]); face(); hit({ timeStamp: performance.now() }); pad.focus(); } } }, '다시 두드리기');
  const off = follow(cx, (on) => { A.at(on ? D.at : null); if (!on && !ended && raw.length) { raw = []; B.set([]); } face(); });
  strikes('p80-ari-drum', I.sec).then((s) => A.set(s)).catch(() => {});
  const marks = (d) => { const m = mid(d.map((o) => o.d)); return d.map((o) => ({ i: -1, u: (o.k % 4) * 2 + (o.d - m) / beat * 2, v: .8 })); };
  async function hit(e) {
    took = false;
    if (ended || !D.playing && e.pointerType === 'touch' && e.type === 'pointerdown' && ac().state !== 'running') return; /* 잠든 소리 장치는 손가락을 뗄 때만 깨어난다: click에 맡긴다 */
    took = e.type === 'pointerdown'; if (!D.playing) { raw = []; B.set([]); D.rest = 0; await cx.stage.play(0); return face(); }
    const t = ac().currentTime - Math.max(0, performance.now() - (e.timeStamp || performance.now())) / 1000 - D.T0; if (t < -.2) return; const k = Math.round((t - mid(raw.map((o) => o.d))) / beat); /* 기기가 반 박 가까이 늦어도 같은 박으로 센다 */ if (raw.length && raw[raw.length - 1].k >= k) return; raw.push({ k, d: t - k * beat }); B.set(marks(raw)); pad.classList.remove('hit'); void pad.offsetWidth; pad.classList.add('hit'); if (raw.length >= MAX) finish(); face();
  }
  function finish() { ended = true; const m = mid(raw.map((o) => o.d)), d = raw.map((o) => ({ k: o.k, d: Math.round((o.d - m) * 1000) / 1000 })); store.choose('tap80', { d, max: Math.round(Math.max(...d.map((o) => Math.abs(o.d))) * 1000) }); setTimeout(() => { if (cx.stage.cx === cx && ended) D.stop(); }, 350); face(); cx.done(); }
  function face() { const s = store.pick('tap80'); num.textContent = ended ? '' : String(MAX - raw.length); num.hidden = ended; txt.textContent = ended ? '열여섯 번을 모두 찍었습니다' : D.playing ? '한 박에 한 번씩 두드리세요' : '여기를 누르면 북이 시작됩니다'; pad.disabled = ended; again.hidden = !ended; say.textContent = ended && s ? `내 손이 가장 멀리 벗어난 때는 ${(s.max / 1000).toFixed(2)}초였습니다. 기계는 0.00초입니다.` : ''; note.hidden = !ended; }
  const note = h('p.then', { hidden: true }, '흔들렸다고 틀린 것이 아닙니다. 사람이 연주한 음악에는 이 어긋남이 늘 들어 있습니다. 무늬를 한 번 적어 두면 똑같이 되풀이해 치는 기계를 드럼 머신이라고 합니다.');
  if (ended) { const s = store.pick('tap80'); raw = s.d; B.set(marks(raw)); queueMicrotask(() => cx.done(true)); } cx.bye = () => { bye?.(); off(); }; queueMicrotask(face);
  return { wall: h('div.l3-takes.two', {}, h('div.l3-take', {}, h('b.l3-who', {}, '기계'), A.el), h('div.l3-take', {}, h('b.l3-who', {}, '내 손'), B.el)), bench: h('div.l3-hand', {}, pad, h('div.q-foot', {}, again, say), note) };
}
