// 내 멜로디 짓기: 같은 베이스 위에 내 멜로디를 지어 스스로 카논이 돼요. 여기서 정한 번호 여덟 개(digits)는 저장되어 '친구의 번호'와 제출, 마지막 직조에서 다시 써요
// baroque/src/ch/mine.js의 첫 단계를 옮겨 왔어요(커밋 4c05e02의 것). [S5] 표시가 붙은 곳만 달라요
import { Stack, line } from '../scenes.js';
import { CANON } from '../data/score.js';
import { load, quiet, play, events, cl, near, nm, $ } from '../act.js';
import { PAL } from '../pal.js';
import { bassNotes } from './marks.js';

const pal = PAL.mine, C = pal.col, GR = CANON.ground;
export const VIEW = { at: [0, .25, -.6], w: 8.6, h: 3.9, yaw: .1, pitch: .16 };
// 박마다 놓을 수 있는 세 음(베이스에서 3·5·8번째). 라장조 화음: 레 라 시 파♯ 솔 레 솔 라
const CHD = [[50, 4], [45, 4], [47, 3], [42, 3], [43, 4], [38, 4], [43, 4], [45, 4]], SC = [62, 64, 66, 67, 69, 71, 73, 74, 76, 78, 79, 81, 83, 85, 86];
export const CELL = CHD.map(([b, t]) => { const r = {}; [[3, t], [5, 7], [8, 0]].forEach(([d, s]) => { let m = b + s; while (m < 67) m += 12; r[d] = m; }); return r; });
export const PACH = [3, 5, 3, 5, 3, 5, 3, 3];
export const okD = (a) => Array.isArray(a) && a.length === 8 && a.every((x) => [3, 5, 8].includes(x));
const deg = (i, m) => +Object.keys(CELL[i]).reduce((a, d) => (Math.abs(CELL[i][d] - m) < Math.abs(CELL[i][a] - m) ? d : a), 3);
const step = (m, k) => SC[cl(SC.indexOf(m) + k, 0, SC.length - 1)];
// 바퀴마다 더 잘게: 첫 바퀴는 4분음표, 둘째는 8분음표로 사이를 잇고, 셋째는 16분음표로 굴러요
export function lap(D, k = 0, at = 0) {
  const r = []; D.forEach((d, i) => { const m = CELL[i][d], x = D[i + 1] ? CELL[i + 1][D[i + 1]] : CELL[0][D[0]], u = SC.indexOf(m), v = SC.indexOf(x), dir = v > u ? 1 : v < u ? -1 : 1; if (k === 0) r.push([at + i, 1, m]); else if (k === 1) r.push([at + i, .5, m], [at + i + .5, .5, Math.abs(v - u) === 1 || v === u ? step(m, -dir) : step(x, -dir)]); else if (Math.abs(v - u) === 1) r.push([at + i, .25, m], [at + i + .25, .25, step(m, -2 * dir)], [at + i + .5, .25, step(m, -dir)], [at + i + .75, .25, m]); else r.push([at + i, .25, m], [at + i + .25, .25, step(m, 1)], [at + i + .5, .25, m], [at + i + .75, .25, v === u ? step(m, -1) : step(x, -dir)]); }); return r;
}
export const mel = (laps) => laps.flatMap((D, k) => lap(D, k % 3, k * 8));
// [S5] 문을 드나들 때 내 실이 걸리는 높이: 맨 앞 바퀴의 첫 음. 아직 없으면 첫 박의 가운데 자리
// 매듭 옆에 적는 번호 여덟 개. 휴대폰에서는 넷씩 두 줄로(한 줄에 여덟은 마지막 숫자 하나만 넘어가요)
export const tie = (t, D) => (innerWidth < 600 ? `${t}<br>${D.slice(0, 4).join(' ')}<br>${D.slice(4).join(' ')}` : `${t} ${D.join(' ')}`);
export class Mine extends Stack { get y() { return this.Y((this.mel && this.mel(.1, 0)) || CELL[0][5]); } }

export default { name: '내 멜로디 짓기', work: '내가 짓는 카논', pal,
  // [S5] 다 하고 나오면 내 번호 여덟 개가 내 실에 매듭으로 묶여요
  knot: (A) => (okD(A.D.digits) ? { d: .2, t: tie('내 번호', A.D.digits) } : null), steps: [
  { name: '내 멜로디 짓기', keys: '키보드에서는 왼쪽·오른쪽 화살표로 박을 옮기고 3, 5, 8을 눌러요.', memo: ['9분, 태블릿에서 각자', '가장 높은 음은 어디에 있나요? 바꾸고 싶은 한 박은 어디인가요?', '틀린 답은 없어요. 꼭대기가 하나면 모양이 또렷해지고, 5 5나 8 8이 이어지면 베이스와 나란히 움직여 비어 들려요.', '한 바퀴만 짓고 다음으로 가요. 두 바퀴째는 먼저 끝난 학생만 해요.', '바로크 작곡가들은 5 5, 8 8처럼 나란한 움직임을 피했어요. 파헬벨은 3과 5를 번갈아 썼어요. 이 단계는 이어폰이 있으면 더 좋아요. 앞 차시에 빠진 학생도 바로 할 수 있어요. 한 바퀴를 감으면 번호 여덟 개가 이 기기에 남아요.' /* [S5] 뒤의 두 문장 */], run(A, S) {
    const L = A.D.lines = (A.D.lines || []).filter(okD).slice(0, 3); let cur = null, f = null, last = -1, drag = false, told = false, fullAt = null, kc = -1; const g = line(bassNotes(64), .12), W = A.scene = new Mine({ col: C, keep: 2.2, dz: .7, dy: .2, link: 2, step: .0625, y0: 70, ky: .125, by: 12, wT: .075, bass: (b) => g(b), tint: (k) => [C.one, C.two, C.three][k % 3], mel: (b) => (f ? f(b) : null) }); A.view({ ...VIEW, at: [0, -.2, -.6], h: 5 }); A.pre('hf', 'o8');
    // [S5] 아직 감지 않은 바퀴도 적어 둬요. 짓다가 화면이 닫혀도 번호가 남아요
    const keep = () => { if (cur) A.D.made.cur = [k0(), ...cur]; else delete A.D.made.cur; A.store.save(); }, kept = () => { const q = A.D.made.cur; return Array.isArray(q) && q.length === 9 && q[0] === k0() && q.slice(1).every((x) => [0, 3, 5, 8].includes(x)) ? q.slice(1) : Array(8).fill(0); };
    const k0 = () => L.length, notes = (D, k, at) => lap(D.map((x) => x || 3), k % 3, at).filter((n) => D[Math.floor(n[0] - at + 1e-6)]);
    const build = () => { const X = [...mel(L), ...(cur && cur.some(Boolean) ? notes(cur, k0(), k0() * 8) : [])]; f = X.length ? line(X, .16) : null; W.upto = Math.max(8, (k0() + (cur ? 1 : 0)) * 8); W.solo = cur && k0() ? 1 : 0; W.front = k0(); W.key = ''; };
    // 세 자리: 지금 짓는 바퀴에만 보여요. 고른 번호는 맨 위에 한 줄로 모여요(친구에게 불러 줄 번호)
    const pegs = (on) => { A.unmark(/^c/); if (!on) return; CELL.forEach((c, i) => [3, 5, 8].forEach((d) => { const s = cur && cur[i] === d; A.mark(`c${i}${d}`, String(d), { cls: 'cell' + (s ? ' on' : '') + (kc === i ? ' kc' : '') + (k0() ? ' halo' : '') /* [S5] 앞 바퀴의 실이 번호 뒤로 지나가도 읽히게 */, at: () => [W.X(i + .5), s ? W.Y(79) + .5 : W.Y(c[d]), .05] }); })); };
    const set = (i, d, say) => { if (!cur || i < 0 || i > 7 || cur[i] === d) return; const had = cur.every(Boolean); cur[i] = d; keep(); /* [S5] */ build(); pegs(true); if (say) A.tell(`${i + 1}번째 박 ${d}, ${nm(CELL[i][d])}`); if (S.ready('hf') && !(A.seq && A.seq.run)) { S.play('hf', CELL[i][d], { v: .6, bus: 'up', dur: .7 }); S.play('hf', GR[i], { v: .45, bus: 'low', dur: .7 }); } full(!had); };
    // 다 채우면 한 바퀴를 듣고 나서 감아요
    const full = (just) => {
      const ok = cur && cur.every(Boolean); if (!ok) { fullAt = null; A.main('여덟 박을 채워 주세요', wind, false); return; } if (just || fullAt == null) fullAt = A.seq && A.seq.run ? A.seq.raw : 0; if (A.seq && A.seq.run && A.seq.raw - fullAt < 8) A.main('한 바퀴 들어 보는 중', wind, false); else A.main('이 바퀴 감기', wind);
      const P = cur.map((d, i) => CELL[i][d]), top = Math.max(...P), n = P.filter((x) => x === top).length, par = cur.some((x, j) => x !== 3 && x === cur[j + 1] && x === cur[j + 2]); A.where(par && !told ? '베이스를 그대로 따라가는 곳이 있어요. 다른 번호도 섞어 보세요.' : n === 1 ? '꼭대기가 하나예요. 모양이 또렷해요.' : `가장 높은 음이 ${n}번 나와요. 한 번만 남겨 볼까요?`); if (par) told = true;
    };
    const start = () => { cur = kept(); /* [S5] */ fullAt = null; kc = -1; W.lift = k0(); build(); pegs(true); A.where(''); A.say(k0() ? `<h2>${['첫', '두', '세'][k0()]} 번째 바퀴예요. <br>조금 전의 내가 따라와요.</h2><p>이번에는 음이 더 잘게 움직여요. 모양은 앞 바퀴와 다르게 그어 보세요.</p>` : `<h2>베이스 위에 <br>내 실을 그어 보세요.</h2><p>박마다 세 자리가 있어요. 그 박의 베이스와 한 <b>화음</b>을 이루는 음들이에요. 박이 바뀌면 화음도 바뀌어요.</p><p><b>쓸어서</b> 긋거나 하나씩 누르세요. 가장 높은 자리는 한 번만 넣어 보세요. 그 자리가 멜로디의 꼭대기예요. 숫자는 베이스에서 센 번호예요. 옥타브가 달라서 8이 3보다 아래에 있기도 해요.</p>`); full(); if (k0()) A.skip('여기까지만 하기', () => { if (cur && cur.every(Boolean)) L.push(cur.slice()); cur = null; keep(); /* [S5] */ done(); }); else if (A.T) A.skip('건너뛰기', () => A.next()); else A.skip(); if (A.S.ctx && A.S.ctx.state === 'running') loop(); /* [S5] 주소로 바로 열면 첫 손짓 뒤에 베이스가 돌아요(again) */ };
    const live = (a, b) => { const r = []; if (cur) for (let t = Math.floor((a + 1e-6) / 8); t * 8 < b; t++) for (const n of notes(cur, k0(), t * 8)) if (n[0] >= a - 1e-6 && n[0] < b - 1e-6) r.push({ b: n[0], m: n[2], id: 'hf', d: n[1], v: .62, bus: 'up' }); return r; };
    let arm = false; const loop = () => { if (arm) return; arm = true; quiet(load(A, 'hf', 'o8').finally(() => { arm = false; }).then(() => { const base = events([{ n: bassNotes(320), id: ['hf', 'o8'], v: [.52, .3], bus: 'low' }, ...L.map((D, k) => ({ n: Array.from({ length: 320 }, (_, t) => lap(D, k, t * 8)).flat(), id: 'o8', v: [.34, .28][k], bus: ['in', 'in2'][k] }))]); play(A, { bpm: 76, events: (a, b) => [...base(a, b), ...live(a, b)] }).start(0, .3); })); },
      // 새로 열었거나 자리를 비웠다 와서 베이스가 멈춰 있으면, 조각을 만질 때 다시 돌려요
      again = () => { if (!cur || (A.seq && A.seq.run)) return; loop(); if (cur.every(Boolean)) full(true); };
    const wind = () => { L.push(cur.slice()); cur = null; if (k0() === 1) A.D.digits = L[0].slice(); keep(); /* [S5] */ pegs(false); A.mark('beat', null); A.where(''); A.seq && A.seq.stop(); if (k0() < 3) start(); else done(); };
    const done = () => { cur = null; pegs(false); A.mark('beat', null); A.where(''); build(); W.lift = k0() - 1; A.seq && A.seq.stop(); A.say(`<h2>혼자서 ${['', '한', '두', '세'][k0()]} 사람 몫을 지었어요.</h2><p>${k0() > 1 ? '바퀴마다 멜로디는 달라졌지만 베이스는 그대로예요. 그래서 겹쳐도 어울려요.' : '한 바퀴 더 감으면 조금 전의 내가 따라와요.'}</p>`); hear(); A.main('다음', () => A.next()); A.skip('처음부터 다시 짓기', () => A.strip('지은 멜로디와 번호가 지워져요. 다시 지을까요?', [['그대로 두기', null], ['지우고 다시 짓기', () => { A.D.lines = []; A.D.digits = null; delete A.D.made.cur; /* [S5] */ A.store.save(); A.go(A.ch, A.st); }]])); };
    const hear = () => { const P = A.play(`<button type="button" class="opt snd">내 카논 듣기</button>${k0() < 3 ? '<button type="button" class="opt" id="more">한 바퀴 더 감기</button>' : ''}`), b = $('.snd', P), N = mel(L), E = k0() * 8, tot = E + 16; const stop = () => { A.seq && A.seq.stop(); b.classList.remove('run'); b.textContent = '내 카논 듣기'; W.upto = E; W.lift = k0() - 1; }; b.onclick = () => { if (A.seq && A.seq.run) { stop(); return; } b.classList.add('run'); b.textContent = '멈추기'; W.lift = 0; quiet(load(A, 'hf', 'o8').then(() => play(A, { bpm: 84, end: tot + .5, events: events([...[0, 1, 2].map((k) => ({ n: N.map((x) => [x[0] + k * 8, x[1], x[2]]), id: 'o8', v: [.44, .36, .3][k], bus: ['up', 'in', 'in2'][k] })), { n: [...bassNotes(tot / 8), [tot, 2, 38]], id: ['hf', 'o8'], v: [.52, .3], bus: 'low' }]), onend: stop }).start(0, .3))); }; const m = $('#more', P); if (m) m.onclick = () => { A.play(); start(); }; };
    const cellAt = (p) => { const h = A.cam.hit(p.u, p.v, 0), i = Math.floor(W.u(h[0])); if (i < 0 || i > 7) return null; const m = near(Object.values(CELL[i]), W.pitch(h[1])); return [i, deg(i, m), m]; };
    A.ptr = { down: (p) => { if (!cur) return; again(); drag = true; last = -1; const c = cellAt(p); if (c) { last = c[0]; set(c[0], c[1]); } }, move: (p) => { if (!drag || !cur) return; const c = cellAt(p); if (c) { if (last >= 0 && Math.abs(c[0] - last) > 1) for (let j = Math.min(c[0], last) + 1; j < Math.max(c[0], last); j++) { const y = W.pitch(A.cam.hit(p.u, p.v, 0)[1]), m = near(Object.values(CELL[j]), y); set(j, deg(j, m)); } last = c[0]; set(c[0], c[1]); } }, up: () => { drag = false; } };
    // 키보드: 화살표로 박을 옮기고 3·5·8로 자리를 골라요
    A.keyFn = (k) => { if (!cur) return; if (k === 'ArrowRight' || k === 'ArrowLeft') { kc = kc < 0 ? 0 : (kc + (k === 'ArrowRight' ? 1 : 7)) % 8; pegs(true); A.tell(`${kc + 1}번째 박${cur[kc] ? `, 지금은 ${cur[kc]}` : ''}. 3, 5, 8 가운데 하나를 누르세요.`); return false; } if ('358'.includes(k) && k.length === 1) { again(); if (kc < 0) kc = 0; const i = kc; kc = Math.min(7, kc + 1); set(i, +k, 1); pegs(true); return false; } };
    A.tick = () => { const on = A.seq && A.seq.run; if (!on) return; const b = Math.max(.01, A.seq.raw); if (cur) { const i = Math.floor(b) % 8; if (i !== W.bt) { W.bt = i; A.mark('beat', '', { cls: 'beat', at: () => [W.X((W.bt || 0) + .5), W.Yb(GR[W.bt || 0]), .1] }); } if (fullAt != null && b - fullAt >= 8 && !A.clear2) { A.clear2 = true; full(); } else if (fullAt == null || b - fullAt < 8) A.clear2 = false; } else W.upto = Math.min(k0() * 8 + 16, b); };
    A.oncut = () => { drag = false; if (cur) A.main('이어서 짓기', () => { loop(); full(true); }); else { const b = $('#play .snd'); if (b) { b.classList.remove('run'); b.textContent = '내 카논 듣기'; W.upto = k0() * 8; W.lift = k0() - 1; } } };
    if (k0() >= 1 && A.D.digits) done(); else { L.length = 0; start(); }
  } },
] };
