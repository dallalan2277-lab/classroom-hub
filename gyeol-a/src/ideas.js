// '만약에': 막혔을 때 한 가지만 바꿔서 들려준다. 고르는 것은 학생이다. 같은 곡에서는 언제나 같은 차례로 나온다(무작위 없음).
import * as M from './music.js';
import * as E from './edit.js';
import * as Say from './say.js';
export function ideas(s, sel) {
  const out = [], sp = M.spans(s), last = sp.length - 1, end = M.total(s), add = (ask, why, f) => { const c = E.copy(s); if (f(c) === false) return; E.gc(c); if (JSON.stringify(c) !== JSON.stringify(s)) out.push({ ask, why, song: c }); };
  let i = s.parts.length - 1; if (sel != null && s.parts[sel]) i = sel; else for (let k = i; k >= 0; k--) { const y = s.motifs[s.parts[k].m].y.filter(v => v != null); if (Math.max(...y) - Math.min(...y) >= 1) { i = k; break; } }   // 고른 조각, 없으면 가장 나중에 놓은 '움직이는' 조각
  const p = s.parts[i], free = (v, a, b) => !s.parts.some(q => q.v === v && q.t < b && E.endOf(s, q) > a), nm = p ? E.names(s).find(x => x.p === p) : null, w = nm ? `‘${nm.c}’ 조각` : '';
  if (p) {
    const g = E.pitchOf(s, p), t1 = p.t + g; if (t1 + E.lenOf(s, p) <= end && free(p.v, t1, t1 + g)) { // 한 칸 위나 아래에서 되풀이: 실제로 앉은 음이 정말 같은 모양이면 그쪽을 먼저 권하고, 그때만 동형진행이라고 부른다
      const T = [1, -1].map(d => { const c = E.copy(s), a = c.parts[i], q = E.echo(c, a, 1, d)[0]; return { d, why: q ? Say.echoed(M.compile(c), a, [q]) : '' }; }), x = T.find(y => y.why.includes('동형')) || T[0];
      add(`${w}이 한 칸 ${x.d > 0 ? '위' : '아래'}에서 한 번 더 나온다면?`, x.why, c => { E.echo(c, c.parts[i], 1, x.d); }); add(`${w}을 거울처럼 뒤집어 대답하면?`, '오르던 곳은 내려가고 내리던 곳은 올라가요.', c => { const q = E.echo(c, c.parts[i], 1, 0)[0]; if (!q) return false; q.flip = 1; }); }
    const m = s.motifs[p.m]; if (!m.r && !m.dot) add(`${w}이 엇박으로 움직인다면?`, '선은 그대로인데 소리 나는 때만 달라져요.', c => { c.motifs[p.m].r = 5; });
    if (m.r !== 6) add(`${w}에 쉼을 넣는다면?`, '비워 둔 곳도 리듬이에요.', c => { c.motifs[p.m].r = 6; });
    const d = 2 * M.TICKS; if (!s.parts.some(q => q.v === 1 - p.v) && p.t + d + E.lenOf(s, p) <= end) add('조금 전의 내가 두 박 뒤에서 따라 부른다면?', '같은 멜로디가 겹치며 새 어울림이 생겨요(모방).', c => { const q = c.parts[i]; c.parts.push({ ...q, v: 1 - q.v, t: q.t + d }); });
  }
  const L = sp[last]; if (M.rootOf(L.c.h) !== 0) add('끝을 집(으뜸화음)에 내려놓는다면?', '긴장이 풀리고 끝났다는 느낌이 나요.', c => { E.setCell(c, last, { h: 0 }); }); else if (last > 1) add('끝을 집 밖에 둔 채 멈춘다면?', '물음표처럼 열린 끝이 돼요.', c => { E.setCell(c, last, { h: -2 }); });
  const mid = sp.findIndex(x => x.t1 >= end / 2); if (mid > 0 && mid < last && sp[mid].c.h === 0) add('가운데에서 한 번 멈칫한다면?', '딸림화음은 다음 말을 기다리게 해요.', c => { E.setCell(c, mid, { h: -2 }); });
  for (let k = 1; k <= last; k++) { if (sp[k].c.late) continue; const A = [0, 1, 2].map(x => M.strandAt(sp[k - 1].c, x)), B = [0, 1, 2].map(x => M.strandAt(sp[k].c, x)), x = [0, 1, 2].find(q => M.hangs(sp[k - 1].c, sp[k].c, q, s.mode, [0, 1, 2].map(r => (r === q ? M.TICKS : 0))) === 'sus'); if (x == null) continue; const c = E.copy(s); if (!E.setLate(c, k, x, M.TICKS)) continue; out.push({ ask: `${sp[k].bar + 1}마디에서 ‘${M.solName(B[x], sp[k].c, s.mode)}’가 한 박 늦게 온다면?`.replace(/’가/, () => (Say.has(M.solName(B[x], sp[k].c, s.mode)) ? '’이' : '’가')), why: '앞 화음의 소리가 남아 부딪쳤다가 풀려요(걸림음).', song: c, span: k }); break; }
  if (sp.length > 2) { const k = sp.findIndex((x, q) => q > 0 && q < last && x.c.h === 0 && sp[q - 1].c.h === 0); if (k > 0) add(`${sp[k].bar + 1}마디의 ‘${M.solName(4, sp[k].c, s.mode)}’ 줄을 한 칸 올린다면?`, '음 하나만 움직여도 화음의 색이 달라져요.', c => { E.setCell(c, k, { h: 1 }); }); }
  if (new Set(s.dyn).size < 3) add('여리게 시작해서 점점 커진다면?', '같은 음도 셈여림에 따라 다르게 들려요.', c => { const n = c.dyn.length; c.dyn = c.dyn.map((_, q) => Math.round((.2 + .75 * Math.sin(Math.min(1, q / (n * .75)) * Math.PI / 2)) * 20) / 20); });
  if (s.drum === 0) add('북을 더한다면?', '박이 또렷해지면 몸이 먼저 움직여요.', c => { c.drum = 2; });
  add(s.mode ? '장조로 바꾼다면?' : '단조로 바꾼다면?', s.mode ? '으뜸음에서 셋째·여섯째·일곱째 음이 반음씩 올라가요.' : '으뜸음에서 셋째·여섯째·일곱째 음이 반음씩 내려가요.', c => { c.mode = s.mode ? 0 : 1; });
  const was = heard(s); return out.filter(x => heard(x.song) !== was);          // 귀에 달라지는 것이 없으면 내놓지 않는다
}
const heard = s => { const c = M.compile(s); return JSON.stringify([c.lead, c.pad, s.feel ? c.low : c.bass, c.pluck, c.drum].map(L => L.flat().map(x => [x.t, x.d, x.m, x.k])).concat([s.dyn, s.tempo, s.band])); };

// 두 곡에서 귀에 달라지는 곳: 박마다 견주어 이어 붙인 [시작, 끝] 틱 목록. 길이나 박자가 다르면 null
export function diff(a, b) {
  if (a.bars !== b.bars || a.beats !== b.beats) return null; const X = M.compile(a), Y = M.compile(b), T = M.TICKS, out = [];
  const at = (s, c, t) => { const in1 = L => L.filter(n => n.t < t + T && n.t + n.d > t).map(n => [n.m, Math.max(n.t, t), Math.min(n.t + n.d, t + T)]), on = L => L.filter(n => n.t >= t && n.t < t + T).map(n => [n.t, n.m || n.k]); return JSON.stringify([c.lead.map(in1), c.pad.map(in1), s.feel ? on(c.low) : in1(c.bass), on(c.pluck), on(c.drum), s.dyn[t / T]]); };
  for (let t = 0; t < X.end; t += T) if (at(a, X, t) !== at(b, Y, t)) { const l = out[out.length - 1]; if (l && l[1] === t) l[1] = t + T; else out.push([t, t + T]); }
  return out;
}
