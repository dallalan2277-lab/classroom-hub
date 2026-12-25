/* 쌓았다 터뜨리기: 누르고 있는 동안 쌓이고, 떼면 다음 박에서 모든 소리가 한 박 비었다가 터진다. 터진 뒤의 소리는 언제나 같은 녹음이라 크기도 같다 */
import { h, calm } from '../util.js';
import { ac, wake, sample, shot, info, mainOut, preload, LAYERS } from '../sound.js';
import { store } from '../store.js';
import { vote } from '../quiz.js';
import { ride } from './l4-reel.js';
const PRE = .15, ID = 'p13', ALL = { drum: true, bass: true, chord: true, mel: true }, NONE = { drum: false, bass: false, chord: false, mel: false }, GAP = 31, BACK = 27;
class Burst {
  constructor() { this.subs = new Set(); this.turn = 0; this.jobs = []; this.st = 'idle'; this.slot = Object.fromEntries(LAYERS.map((k) => [k, { id: ID, tag: 'ari', key: k }])); this.beat = info(ID, 'build').sec / 32; }
  listen(f) { this.subs.add(f); return () => this.subs.delete(f); }
  go(st) { this.st = st; this.subs.forEach((f) => f(st)); }
  /* 포스터가 읽는 값: 쌓는 동안 연주자는 자국만 남고, 터지는 순간 한꺼번에 찍힌다 */
  get playing() { return this.st === 'drop'; } get on() { return this.st === 'idle' || this.st === 'drop' ? ALL : NONE; } get step() { return this.playing ? Math.floor(Math.max(0, ac().currentTime - this.td) / this.beat * 4) : 0; }
  get held() { return this.st === 'up' ? Math.max(0, ac().currentTime - this.t0) : 0; }
  put(tag, k, b, opt) { const j = shot(this.buf[tag][k], opt); this.jobs.push(j); return j; }
  async down() {
    this.off(); const my = ++this.turn; this.go('wait'); const get = (tag) => Promise.all(LAYERS.map((k) => sample(`${ID}-${tag}-${k}`))); let B; try { B = await Promise.all([get('build'), get('ari')]); } catch (e) { if (my === this.turn) this.go('idle'); throw e; } if (my !== this.turn || !(await wake()) || my !== this.turn) { if (my === this.turn) this.go('idle'); return false; }
    const c = ac(); this.B = B; this.bus = c.createGain(); this.bus.connect(mainOut()); this.t0 = c.currentTime + .04; B[0].forEach((b) => this.jobs.push(shot(b, { at: this.t0, from: PRE, dur: GAP * this.beat, to: this.bus }))); this.more = this.t0 + GAP * this.beat; this.go('up'); this.keep(); return true;
  }
  /* 끝까지 쌓고도 안 떼면 마지막 네 박을 되풀이하며 버틴다 */
  keep() { clearTimeout(this.tm); if (this.st !== 'up') return; while (this.more < ac().currentTime + .6) { this.B[0].forEach((b) => this.jobs.push(shot(b, { at: this.more, from: PRE + BACK * this.beat, dur: (GAP - BACK) * this.beat, to: this.bus }))); this.more += (GAP - BACK) * this.beat; } this.tm = setTimeout(() => this.keep(), 120); }
  up() {
    if (this.st === 'wait') { this.turn++; this.go('idle'); return; } if (this.st !== 'up') return; clearTimeout(this.tm); const c = ac().currentTime, n = Math.max(1, Math.ceil((c - this.t0) / this.beat + .1)), tb = this.t0 + n * this.beat, I = info(ID, 'ari'), my = ++this.turn; this.secs = n * this.beat; this.td = tb + this.beat; this.bus.gain.setValueAtTime(1, tb - .008); this.bus.gain.linearRampToValueAtTime(0, tb); this.jobs.forEach((j) => { try { j.n.stop(tb + .01); } catch { /* 이미 멈춤 */ } });
    this.jobs = this.B[1].map((b) => shot(b, { at: this.td, from: PRE, dur: I.sec })); this.go('gap'); const wait = () => { if (my !== this.turn) return; const t = ac().currentTime; if (this.st === 'gap' && t >= this.td) this.go('drop'); if (t >= this.td + I.sec) return this.off(); this.tm = setTimeout(wait, 15); }; wait();
  }
  /* 떼고 나서 다음 박을 기다리는 사이에도 쌓던 소리가 이 묶음에 남아 있으므로, 묶음째로 끈다 */
  off() { this.turn++; clearTimeout(this.tm); this.jobs.forEach((j) => j.stop()); this.jobs = []; const b = this.bus; if (b) { this.bus = null; b.gain.cancelScheduledValues(0); b.gain.setTargetAtTime(0, ac().currentTime, .012); setTimeout(() => b.disconnect(), 150); } if (this.st !== 'idle') this.go('idle'); }
}
/* {left 벽 아래 큰 단추, right 할 일}. d: {id 느낌을 저장할 이름, ask, opts, after} */
export function burst(cx, d) {
  const B = new Burst(), un = ride(cx, B); preload(ID, 'build').catch(() => {}); preload(ID, 'ari').catch(() => {}); const runs = []; let raf = 0;
  const big = h('button.l4-hold', { type: 'button' }, h('b', {}, '누르고 있기'), h('b.up', { 'aria-hidden': 'true' }, '누르고 있기')), tog = h('button.btn.line', { type: 'button', on: { click: () => (B.st === 'up' ? B.up() : down()) } }, '한 번씩 눌러서 하기'), left = h('div.l4-holdw', {}, big, tog);
  const list = h('ol.l4-runs', { 'aria-label': '쌓은 시간' }), q = h('div', { hidden: true }, vote(cx, { id: d.id, ask: d.ask, opts: d.opts, after: () => { told.textContent = d.why; } })), told = h('p.then.l4-told', { role: 'status' }), right = h('div.q', {}, list, q, told);
  async function down() { cx.app.hush(); cx.deck.stop(); try { await B.down(); } catch { cx.app.toast('소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'); } }
  big.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); big.focus({ preventScroll: true }); try { big.setPointerCapture(e.pointerId); } catch { /* 붙잡을 손가락이 없음 */ } down(); }); for (const x of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) big.addEventListener(x, () => B.up()); big.addEventListener('contextmenu', (e) => e.preventDefault());
  big.addEventListener('keydown', (e) => { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (!e.repeat) down(); }); big.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); B.up(); } });
  const fill = () => { cancelAnimationFrame(raf); if (B.st === 'up' && big.isConnected) { big.style.setProperty('--f', String(Math.min(1, B.held / (GAP * B.beat)))); raf = requestAnimationFrame(fill); } };
  B.listen((st) => {
    big.dataset.st = st; for (const e of big.children) e.textContent = { up: '떼면 터집니다', wait: '불러오는 중' }[st] || '누르고 있기'; tog.textContent = st === 'up' ? '터뜨리기' : '한 번씩 눌러서 하기'; if (st === 'up') { big.style.setProperty('--f', '0'); if (!calm()) fill(); else big.style.setProperty('--f', '1'); }
    if (st === 'idle' || st === 'drop') big.style.setProperty('--f', '0'); if (st === 'drop') { runs.push(B.secs); if (runs.length > 4) runs.shift(); face(); }
  });
  function face() { list.replaceChildren(...runs.map((s) => h('li', { style: { '--w': Math.min(1, s / 18) } }, h('i', { 'aria-hidden': 'true' }), h('span', {}, `${Math.round(s)}초 쌓음`)))); if (store.pick(d.id) !== undefined || runs.length > 1 && Math.max(...runs) - Math.min(...runs) >= 4) { q.hidden = false; if (store.pick(d.id) === undefined) told.textContent = ''; } else if (runs.length) told.textContent = runs.length > 1 ? '쌓은 시간이 비슷합니다. 이번에는 훨씬 짧게, 또는 훨씬 길게 눌러 보세요.' : '이번에는 쌓는 시간을 바꿔 보세요.'; }
  cx.hush = () => B.off(); cx.bye = () => { B.off(); un(); cancelAnimationFrame(raf); }; face(); return { left, right };
}
/* 이어 붙일 조각: 쌓기 마지막 두 마디 + 터진 뒤 두 마디. 채운 쪽은 같은 녹음의 바로 앞 박을 한 번 더 울려 만든다.
   따로 녹음한 buildf는 쓰지 않는다: 연주자마다 1~3.5dB 작게 담겨 있어 '한 박만 다르다'가 거짓이 된다 */
export const EMPTY = () => [{ id: ID, tag: 'build', from: 6, bars: 2 }, { id: ID, tag: 'ari', from: 0, bars: 2 }];
export const FILLED = () => [{ id: ID, tag: 'build', from: 6, bars: 1.75 }, { id: ID, tag: 'build', from: 7.5, bars: .25 }, { id: ID, tag: 'ari', from: 0, bars: 2 }];
/* 맞힌 뒤에 찍는 크기 칸: 터지기 앞 한 마디와 뒤 한 마디, 16분음표마다 */
export function printed() {
  const sum = (tag, from) => { const L = LAYERS.map((k) => info(ID, tag).lay[k].e); return Array.from({ length: 16 }, (_, i) => L.reduce((s, e) => s + e[from * 16 + i], 0) / 396); }, a = sum('build', 7), b = [...a.slice(0, 12), ...a.slice(8, 12)], c = sum('ari', 0);
  return h('div.l4-print', { role: 'img', 'aria-label': '터지기 앞 한 마디와 뒤 한 마디의 소리 크기. 가는 터지기 바로 앞 네 칸이 비어 있고 나는 차 있습니다.' }, [['가', a], ['나', b]].map(([t, x]) => h('div', {}, h('b', {}, t), h('span', {}, [...x, ...c].map((v, i) => h('i', { class: `${i > 11 && i < 16 ? 'gap' : ''} ${i === 16 ? 'hit' : ''}`, style: { '--v': `${Math.max(3, v * 100)}%` } }))))));
}
/* 무엇을 세나: 세는 항목을 켜고 끄면 순위가 바뀌고, 1위가 된 노래가 흘러나온다.
   d: {items:[{t, s}], songs:[{t, pan, n:[점수]}], on:[처음에 켤 항목], turned() 순위가 한 번 뒤집힌 뒤} */
export function ballot(cx, d) {
  const on = d.items.map((_, i) => d.on.includes(i)), S = cx.stage, D = cx.deck, tops = new Set(), all = Math.max(...d.songs.map((s) => s.n.reduce((a, b) => a + b, 0))); let top = -2; if (!D.playing) for (const k of LAYERS) D.on[k] = true; /* 앞 화면에서 한 사람만 듣던 것이 남지 않게 */
  const keys = h('div.l4-keys.col', { role: 'group', 'aria-label': '세는 것' }, d.items.map((x, i) => h('button.l4-key', { type: 'button', 'data-i': i, on: { click: () => { on[i] = !on[i]; face(); } } }, h('i', { 'aria-hidden': 'true' }), h('b', {}, x.t), h('span', {}, x.s)))), list = h('ol.l4-chart', { 'aria-label': '순위' }), play = h('button.btn', { type: 'button', on: { click: async () => { if (D.playing) return D.stop(); if (top < 0) return; D.machine('clean'); /* 불러오는 동안 1위가 바뀌면 새 1위를 건다 */ let was; do { was = top; const job = S.hang(...d.songs[was].pan), n = D.turn; if ((await job) === false || S.cx !== cx || n !== D.turn) return; } while (top >= 0 && top !== was); if (top >= 0) await S.play(0); } } }, '1위 노래 듣기'), say = h('p.l4-top', { role: 'status' });
  const rows = d.songs.map((s) => h('li', {}, h('b.l4-r'), h('div', {}, h('strong', {}, s.t), h('span.l4-pt'), h('div.l4-seg', { 'aria-hidden': 'true' }, s.n.map((v, j) => h('i', { 'data-i': j, style: { '--v': `${v / all * 100}%` } }))))));
  function face() {
    [...keys.children].forEach((b, i) => b.setAttribute('aria-pressed', String(on[i]))); const pt = d.songs.map((s) => s.n.reduce((a, v, i) => a + (on[i] ? v : 0), 0)), none = !on.some(Boolean), was = top, order = d.songs.map((_, i) => i).sort((a, b) => pt[b] - pt[a]); top = none ? -1 : order[0];
    order.forEach((i, r) => { const li = rows[i]; li.style.order = none ? i : r; li.classList.toggle('first', !none && r === 0); li.querySelector('.l4-r').textContent = none ? '–' : `${r + 1}위`; li.querySelector('.l4-pt').textContent = `${pt[i]}점`; [...li.querySelectorAll('.l4-seg i')].forEach((e, j) => e.classList.toggle('off', !on[j])); });
    play.disabled = none; if (none) { D.stop(); say.textContent = '세는 것이 없으면 순위도 없습니다.'; } else { say.textContent = was >= 0 && was !== top ? `1위가 ${d.songs[top].t}로 바뀌었습니다.` : `지금 1위는 ${d.songs[top].t}입니다.`; if (was >= 0 && was !== top && D.playing) S.hang(...d.songs[top].pan); tops.add(top); if (tops.size > 1) d.turned?.(); }
  }
  cx.hook(() => { play.textContent = D.playing ? '멈추기' : '1위 노래 듣기'; }); list.append(...rows); face(); return h('div.l4-ballot', {}, keys, list, h('div.row', {}, play, say));
}
