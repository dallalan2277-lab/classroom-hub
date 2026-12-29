// 한 일을 말로 옮긴다. 맞다·틀리다가 아니라 '무엇이 어떻게 달라졌는지'만 말한다. 이름(계이름·화음 기호)은 손으로 한 다음에 붙는다.
import * as M from './music.js';
// 받침: ♭(플랫)은 있고 ♯(샤프)은 없다. 낱자(ㄱ, ㄴ …)는 이름(기역, 니은 …)이 모두 받침으로 끝난다
export const has = w => { const c = String(w).replace(/[’”)\s]+$/, '').slice(-1), k = c.charCodeAt(0); return c === '♭' || (k >= 0x3131 && k <= 0x314e) ? 19 : k >= 0xac00 && k <= 0xd7a3 ? (k - 0xac00) % 28 : 0; };
export const J = (w, a, b) => w + (has(w) ? a : b);           // 받침이 있으면 a, 없으면 b
export const ro = w => w + (has(w) && has(w) !== 8 ? '으로' : '로');
const list = L => L.join('·');
export const tones = (c, mode) => [0, 1, 2].map(i => M.solName(M.strandAt(c, i), c, mode));
// 화음 부르는 말: 구성음은 밑음부터
export function chord(c, mode) { const n = M.chordName(c, mode), P = [...(c.d && M.bassPc(c) === n.root ? [M.bassStep(c)] : []), ...[0, 1, 2].map(i => M.strandAt(c, i))].filter((s, i, L) => L.findIndex(x => M.mod(x - s, 7) === 0) === i).sort((a, b) => M.mod(a - n.root, 7) - M.mod(b - n.root, 7)); return { ...n, tones: P.map(s => M.solName(s, c, mode)) }; }
const HOME = { 0: '집처럼 느껴지는 화음이에요', 4: '흔히 집(으뜸화음)으로 돌아가고 싶게 들려요', 3: '집에서 한 걸음 나온 느낌이 나요' };
export function cell(c, mode) { const k = chord(c, mode); return `${k.extra ? k.rn : `${k.ko} ${k.rn}`} (${list(k.tones)}${k.inv ? `, 베이스 ${k.inv}` : ''})`; }
export const location = (s, t) => (Math.floor(t / M.barTicks(s)) + 1) + '마디 ' + when(t, s);
export function logText(A, i) {
  // 예전 버전에서 남긴 설명도 평가 기록에서 답의 단서가 되지 않게 한다.
  const entry = A.store.log[i];
  if (!A.lesson?.exam) return entry.say || '고쳤어요';
  if (i === 0) return '평가 시작';
  return i + '번째 편집 · ' + new Date(entry.n).toLocaleTimeString('ko-KR');
}
export function note(n, L, G, mode, examSong = null) {
  if (examSong) return location(examSong, n.t) + ' · ' + M.solAt(n.s, G.at(n.t), mode) + ' 선택.'; const i = L.indexOf(n), z = G.at(n.t), w = M.solAt(n.s, z, mode), k = M.motion(L, i); return k === 'chord' ? `${w}: ${NOTE.chord}. 결 위에 앉아 있어요.` : `${w}: ${NOTE[k]}`; }
const S0 = mode => ({ tonic: 0, mode });
export function pulled(a, b, bar, mode, half) {
  const up = [], down = [], stay = [];
  for (let i = 0; i < 3; i++) { const x = M.strandAt(a, i), y = M.strandAt(b, i), n = M.solName(x, a, mode), m = M.solName(y, b, mode), d = M.midi(y, b, S0(mode)) - M.midi(x, a, S0(mode)); (d > 0 ? up : d < 0 ? down : stay).push(d ? [n, m, x === y] : m); }
  const mv = (L, w) => L.map(([n, m, half]) => `${J(n, '이', '가')} ${ro(m)}${half ? ' 반음' : ''}`).join(', ') + ' ' + w, k = chord(b, mode);
  const s = [up.length ? mv(up, '올라갔어요') : '', down.length ? mv(down, '내려갔어요') : ''].filter(Boolean).join(', ');
  return `${bar + 1}마디${half ? ' 뒤쪽' : ''}: ${s || '제자리예요'}${stay.length && stay.length < 3 ? `. ${list(stay)}${has(stay[stay.length - 1]) ? '은' : '는'} 그대로` : ''} → ${list(k.tones)}, ${k.extra ? k.rn : `${k.ko} ${k.rn}`}${k.inv ? `(베이스는 ${k.inv})` : ''}`;
}
export const why = (c, mode) => { const r = M.rootOf(c.h); return HOME[r] || ''; };
// 길이와 때를 부르는 말: 2틱 = 반 박
const NUM = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟'], ORD = ['첫째', '둘째', '셋째', '넷째'];
export const beats = t => { const n = Math.abs(t) / M.TICKS, k = Math.floor(n); return !k ? '반 박' : `${NUM[k] || k} 박${n % 1 ? ' 반' : ''}`; };
export const when = (t, s) => { const k = M.mod(t, M.barTicks(s)); return `${ORD[Math.floor(k / M.TICKS)]} 박${k % M.TICKS ? ' 뒤쪽' : ''}`; };
// 한 줄씩 다른 때에 오는 화음: 실제로 저장된 값으로, 움직이는 줄만 부른다
const HANG = { sus: '앞 화음의 소리가 남아 부딪쳤다가 풀려요(걸림음)', up: '앞 화음의 소리가 남아 부딪쳤다가 올라가며 풀려요', clash: '앞 화음의 소리가 남아 잠깐 부딪쳐요', '': '앞 화음의 소리가 조금 더 남아요' };
export function late(a, b, mode, neutral = false) {
  const l = b.late || [0, 0, 0], I = [0, 1, 2].filter(i => l[i]).sort((x, y) => Math.abs(l[x]) - Math.abs(l[y]) || x - y), nm = i => M.solName(M.strandAt(b, i), b, mode); if (!I.length) return '세 줄이 모두 제때 움직여요';
  const say = L => { const by = []; for (const i of L) { const g = by.find(x => l[x[0]] === l[i]); if (g) g.push(i); else by.push([i]); } return by.map(g => `${J(list(g.map(nm)), '이', '가')} ${beats(l[g[0]])}`).join(', '); }, A = I.filter(i => l[i] > 0), B = I.filter(i => l[i] < 0), H = A.map(i => M.hangs(a, b, i, mode)), h = ['sus', 'up', 'clash', ''].find(x => H.includes(x));
  if (neutral) return [A.length ? say(A) + ' 늦게' : '', B.length ? say(B) + ' 일찍' : ''].filter(Boolean).join(', ') || '제때';
  return [A.length ? `${say(A)} 늦게 따라와요. ${HANG[h]}` : '', B.length ? `${say(B)} 먼저 움직여요. 다음 화음의 소리가 미리 들려요(앞당김음)` : ''].filter(Boolean).join('. ');
}
// 조각 하나의 음을 말로. all = 그 목소리 전체(조각의 끝 음도 다음 조각과 이어서 본다)
export function line(all, part, mode, G) {
  const I = all.map((n, i) => i).filter(i => all[i].p === part); if (!I.length) return '';
  const w = I.slice(0, 7).map(i => M.solAt(all[i].s, G.at(all[i].t), mode)).join(' '), out = I.map(i => M.motion(all, i)), n = (...k) => out.filter(x => k.includes(x)).length, A = [], p = n('pass'), e = n('neigh'), u = n('sus'), y = n('stay'), h = n('ahead'), l = n('lean', 'open');
  if (p) A.push(`지나가는 음 ${p}개`); if (e) A.push(`이웃한 음에 다녀온 곳 ${e}군데`); if (u) A.push(`화음이 바뀌어도 남았다가 풀리는 음(걸림음) ${u}개`); if (y) A.push(`화음이 바뀌어도 그대로 남은 음 ${y}개`); if (h) A.push(`다음 화음의 음을 미리 낸 곳 ${h}군데`); if (l) A.push(`화음 밖에 머문 음 ${l}개`);
  return `${w}${I.length > 7 ? ' …' : ''}${A.length ? ` · ${A.join(', ')}` : ' · 모두 결(화음 구성음) 위에 앉았어요'}`;
}
// 이어 놓은 조각이 처음과 얼마나 같은가: 실제로 앉은 음끼리 견준다. same 똑같음 · seq 같은 모양이 자리만 옮김 · like 리듬과 오르내림만 같음
export function alike(a, b) {
  if (!a.length || a.length !== b.length || !a.every((n, i) => n.t - a[0].t === b[i].t - b[0].t && (i === a.length - 1 || n.d === b[i].d))) return '';
  const k = b[0].s - a[0].s; if (a.every((n, i) => b[i].s - n.s === k)) return !k ? 'same' : a.length > 1 ? 'seq' : ''; return a.every((n, i) => !i || Math.sign(n.s - a[i - 1].s) === Math.sign(b[i].s - b[i - 1].s)) ? 'like' : '';
}
export function echoed(c, from, to) { const f = p => c.lead[p.v].filter(n => n.p === p), a = f(from), L = to.map(q => alike(a, f(q))); return L.every(x => x === 'same') ? '똑같이 되풀이돼요(되풀이).' : L.every(x => x === 'seq') ? '같은 모양이 자리만 옮겨 되풀이돼요(동형진행).' : L.every(x => x) ? '리듬과 오르내림은 같고, 음은 결에 맞춰 조금 달라졌어요.' : '결에 맞춰 모양이 조금 달라졌어요.'; }
// 셈여림을 손으로 그은 모양
const LOUD = ['아주 여리게', '여리게', '보통으로', '세게', '아주 세게']; export const loud = v => LOUD[Math.min(4, Math.floor(v * 5))];
export function breath(V) {
  const a = V[0], z = V[V.length - 1], hi = Math.max(...V), lo = Math.min(...V); if (hi - lo < .15) return loud((hi + lo) / 2);
  const d = Math.max(a, z), e = Math.min(a, z); if (hi - d > .12 && e - lo > .12) return '커졌다 작아졌다 해요'; if (hi - d > .12) return `커졌다 작아져요(가장 클 때 ${loud(hi)})`; if (e - lo > .12) return `작아졌다 커져요(가장 작을 때 ${loud(lo)})`; return `${z > a ? '점점 세게' : '점점 여리게'}(${loud(a)} → ${loud(z)})`;
}
export const NOTE = { chord: '화음 구성음', pass: '지나가는 음(경과음)', neigh: '이웃한 음에 다녀오는 음(보조음)', lean: '화음 밖에 머물다 옆 음으로 풀려요', open: '화음 밖에 머무는 음이에요', sus: '화음이 바뀌어도 남아 있다가 한 칸 내려와 풀려요(걸림음)', stay: '화음이 바뀌어도 그대로 남아 있는 음이에요', ahead: '다음 화음의 음을 미리 내요(앞당김음)' };
