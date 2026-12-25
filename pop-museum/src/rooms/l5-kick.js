/* 두드림 종이: 듣고 따라 두드린 자리가 한 마디 열여섯 칸에 찍히고, 여러 번 겹친 칸이 진해진다.
   학생이 제 손으로 만든 증거라서 답을 미리 보여 주지 않는다. 진짜 킥 자리는 맞힌 뒤에만 찍힌다 */
import { h } from '../util.js';
import { LAYERS, ac, mainOut } from '../sound.js';
import { pads } from '../kit.js';
const REAL = [[0, 4, 8, 12], [0, 4, 8, 11, 14]], mem = REAL.map(() => new Array(16).fill(0)), NM = ['가', '나'], MODE = [['넷이 함께', LAYERS], ['북만', ['drum']], ['킥만', ['drum']]];
/* 킥만 남기는 길: 아주 낮은 소리만 지나가게 하고, 작은 스피커에서도 들리도록 그 소리의 배음을 조금 더한다 */
function tube() {
  const c = ac(), G = (v) => { const g = c.createGain(); g.gain.value = v; return g; }, F = (t, f) => { const n = c.createBiquadFilter(); n.type = t; n.frequency.value = f; return n; }, input = F('lowpass', 130), b = F('lowpass', 130), out = G(1), sh = c.createWaveShaper(), k = new Float32Array(1024); for (let i = 0; i < 1024; i++) k[i] = Math.tanh((i / 511.5 - 1) * 5); sh.curve = k;
  const up = F('highpass', 190), top = F('lowpass', 1000); input.connect(b); b.connect(G(1.35)).connect(out); b.connect(sh).connect(up).connect(top).connect(G(.42)).connect(out); return { in: input, out };
}
export function kick(cx) {
  const D = cx.deck, at = () => (D.slot.drum?.key === 'drum_b' ? 0 : 1); let mode = 0, T = null, took = false; D.stop(); D.machine('clean');
  const way = () => { const b = D.bus(); b.disconnect(); if (mode === 2) { T = T || tube(); b.connect(T.in); T.out.connect(mainOut()); } else b.connect(mainOut()); };
  const it = (t, s, keys) => ({ t, s, pan: ['p22', 'ari', keys], get on() { return MODE[mode][1]; } }), P = pads(cx, [it('가', '네 박 킥', { drum: ['p22', 'ari', 'drum_b'] }), it('나', '새 킥')]);
  const pick = h('div.kk-m', { role: 'group', 'aria-label': '무엇을 들을까' }, MODE.map(([t], i) => h('button', { type: 'button', 'aria-pressed': 'false', on: { click: () => { mode = i; way(); D.solo(MODE[i][1]); face(); } } }, t)));
  const lane = mem.map((m, r) => h('div.kk-l', { role: 'img' }, m.map((_, i) => h('i', { class: i % 4 ? '' : 'b' })))), rows = lane.map((l, r) => h('div.kk-r', {}, h('b', {}, NM[r]), l));
  const hit = h('button.kk-hit', { type: 'button', on: { pointercancel: () => { took = false; }, pointerdown: (e) => { e.preventDefault(); took = true; hit.focus({ preventScroll: true }); tap(); }, keydown: (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) tap(); } }, keyup: (e) => { if (e.key === ' ') e.preventDefault(); }, /* 화면을 읽어 주는 기능은 click만 보낸다 */ click: () => { if (took) { took = false; return; } tap(); } } }, '킥을 따라 두드리기'), wipe = h('button.kk-x', { type: 'button', on: { click: () => { mem[at()].fill(0); face(); } } }, '지우기');
  function tap() { if (!D.playing) return; mem[at()][Math.round(D.at * D.bars % 1 * 16) % 16]++; hit.classList.remove('on'); void hit.offsetWidth; hit.classList.add('on'); face(); }
  function face() {
    [...pick.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === mode))); hit.disabled = !D.playing; wipe.disabled = !mem[at()].some(Boolean);
    lane.forEach((l, r) => { const top = Math.max(3, ...mem[r]); [...l.children].forEach((c, i) => { c.style.setProperty('--a', mem[r][i] ? .25 + .75 * mem[r][i] / top : 0); c.classList.toggle('r', real && REAL[r].includes(i)); }); rows[r].classList.toggle('on', r === at() && D.playing); const n = mem[r].map((v, i) => (v ? `${Math.floor(i / 4) + 1}박${i % 4 ? ' 뒤' : ''}` : '')).filter(Boolean); l.setAttribute('aria-label', `${NM[r]} 판. ${n.length ? '두드린 자리: ' + n.join(', ') : '아직 두드리지 않음'}`); });
  }
  /* 하나만 들었으면 무엇이 남았는지 말해 준다 */
  const more = () => { const s = cx.stage.bench.querySelector('.q-say'), n = [...P.children].map((b) => b.classList.contains('got')); if (n[0] !== n[1] && /^(먼저|모두) 들/.test(s?.textContent || '')) s.textContent = `이제 ‘${NM[n.indexOf(false)]}’도 들어 보세요.`; };
  let real = false, last = -1; const t = setInterval(() => { const i = D.playing ? D.step % 16 : -1, k = i < 0 ? -1 : at() * 16 + i; if (k === last) return; last = k; more(); lane.forEach((l, r) => [...l.children].forEach((c, j) => c.classList.toggle('now', r * 16 + j === k))); }, 30);
  const bye = cx.bye; cx.bye = () => { clearInterval(t); bye(); if (mode === 2) { mode = 0; way(); } if (T) T.out.disconnect(); }; cx.hook(face); cx.kicks = () => { real = true; face(); }; face();
  return h('div.kk', {}, P, pick, h('div.kk-p', {}, ...rows, h('div.kk-n', { 'aria-hidden': 'true' }, [1, 2, 3, 4].map((n) => h('span', {}, `${n}박`)))), h('div.kk-f', {}, hit, wipe));
}
