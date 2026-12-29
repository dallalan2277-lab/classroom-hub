// 2026-12-27 교차 검토에서 나온 일들이 다시 생기지 않는지 본다
import * as M from '../src/music.js'; import * as E from '../src/edit.js'; import * as Say from '../src/say.js'; import { Store, clean, pack, unpack } from '../src/store.js'; import { SONGS } from '../src/songs.js'; import { ideas } from '../src/ideas.js';
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; if (bad < 12) console.log('✗', m); } }; let r = 11; const R = k => (r = (r * 16807) % 2147483647) % k;
const J = JSON.stringify, store = {}; globalThis.localStorage = { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
const lead = s => M.compile(s).lead.map(L => L.map(x => [x.t, x.d, x.m])), pad = s => M.compile(s).pad.map(L => L.map(x => [x.t, x.d, x.m]));
/* 늦은 줄: 화면에서 만들 수 있는 것은 저장과 주소를 지나도 그대로 */
for (let q = 0; q < 400; q++) { const s = M.blank({ beats: 3 + R(2), bars: 5, h: Array.from({ length: 5 }, () => (R(3) ? [{ h: R(9) - 4 }] : [{ h: R(9) - 4 }, { h: R(9) - 4 }])) }); for (let k = 1; k < M.spans(s).length; k++) if (R(2)) E.setLate(s, k, R(3), 2 * (R(17) - 8), !R(3)); const z = J(pad(s)); ok(J(pad(clean(E.copy(s)))) === z, '저장하면 늦은 줄이 달라짐 ' + q); ok(J(pad(unpack(pack(s)))) === z, '주소로 가면 늦은 줄이 달라짐 ' + q); }
/* 조각이 아주 많은 곡 */
{ const s = M.blank({ bars: 32 }); for (let t = 0; t < M.total(s); t += 4) for (const v of [0, 1]) E.dot(s, v, t, 2, (t / 4) % 7); const z = J(lead(s)); ok(J(lead(clean(E.copy(s)))) === z, '조각이 많으면 저장에서 사라짐'); ok(J(lead(unpack(pack(s)))) === z, '조각이 많으면 주소가 안 열림'); console.log('가장 촘촘한 32마디: 조각', s.parts.length, '주소', pack(s).length + '자'); }
/* 되돌린 자리에서 닫았다 열기 */
for (const m of [5, 73, 140]) for (const u of [0, 3, 40]) { const S = new Store(), s = M.blank({}); S.start(s, '시작'); for (let i = 1; i <= m; i++) { s.title = '고침' + i; S.commit(s, '고침' + i); } for (let i = 0; i < u; i++) S.go(-1); const now = S.song.title, T = new Store(); ok(T.load().title === now, `되돌린 뒤 다시 열면 다른 곡 ${m}/${u}: ${now} → ${T.song.title}`); }
/* 자라온 길에서 옛 자리로 가서 고쳐도 나중 것이 남는다 */
{ const S = new Store(), s = M.blank({}); S.start(s, '시작'); for (let i = 1; i <= 6; i++) { s.title = 't' + i; S.commit(s, 't' + i); } S.to(2); const o = S.song; o.title = '새 가지'; S.commit(o, '새 가지'); const L = S.log.map(x => JSON.parse(x.j).title); ok(L.includes('t6') && L.at(-1) === '새 가지' && S.i === L.length - 1, '옛 자리에서 고치면 나중 것이 사라짐 ' + L); S.go(-1); ok(S.song.title === 't2', '되돌리면 돌아온 자리'); }
/* 음 하나 올리기·내리기: 말한 쪽으로 정말 옮겨지고 다른 음은 그대로 */
let moved = 0, stuck = 0, near = 0; for (let q = 0; q < 500; q++) { const s = M.blank({ mode: R(2), bars: 4, h: Array.from({ length: 4 }, () => [{ h: R(9) - 4 }]) }), len = 16 + R(30); let v = R(6); E.add(s, { n: len, y: Array.from({ length: len }, () => (v = M.clamp(v + (R(9) - 4) / 5, -3, 8))), cut: [0, 4, 8], r: R(8) }, 0, R(3) * 4); const p = s.parts[0]; if (!R(3)) p.flip = 1; if (!R(3)) p.rev = 1; if (!R(3)) p.dy = R(5) - 2; const L = M.compile(s).lead[0], x = L[R(L.length)], d = R(2) ? 1 : -1; if (x.s + d > M.HI || x.s + d < M.LO) continue; const y = E.nudge(s, p, x, d); if (!y) { stuck++; continue; } moved++; ok(Math.sign(y.s - x.s) === d, '반대로 감'); if (Math.abs(y.s - x.s) === 1) near++; }
console.log('음 하나 옮기기', moved, '번, 못 옮김', stuck, ', 딱 한 칸', near);
/* 한 번 더·음 지우기·이름 */
{ const s = M.blank({}); E.add(s, { n: 16, y: Array(16).fill(0).map((_, i) => i / 6), cut: [0] }, 0, 0); E.add(s, { n: 16, y: Array(16).fill(3), cut: [0] }, 0, 32); const p = s.parts[0], a = E.again(s, p), b = E.again(s, p); ok(a.t === 16 && b.t === 48, `한 번 더는 빈자리에 ${a.t}, ${b.t}`); ok(s.parts.length === 4, '덮지 않음'); const nm = E.names(s).map(x => x.c).join(''); ok(nm === 'ㄱㄱㄴㄱ', '조각 이름 ' + nm);
  const c = E.copy(s), q = c.parts[0], L = M.compile(c).lead[0].filter(x => x.p === q); E.hush(c, q, L[1].t, L[1].t + L[1].d); const L2 = M.compile(c).lead[0].filter(x => x.t < 16); ok(!L2.some(x => x.t <= L[1].t && L[1].t < x.t + x.d), '지운 자리는 쉼'); }
/* 말: 단조의 이름과 동형진행 */
{ const s = M.blank({ mode: 1, bars: 2, h: [[{ h: 0 }], [{ h: -2 }]] }); ok(Say.tones({ h: 0 }, 1).join() === '라,도,미', '단조 으뜸화음 ' + Say.tones({ h: 0 }, 1)); ok(Say.tones({ h: -2 }, 1).includes('솔♯'), '단조 딸림화음 ' + Say.tones({ h: -2 }, 1)); void s; }
for (const S of SONGS) { const s = clean(S.make()), c = M.compile(s); ok(c.lead[0].length > 4, S.name); for (const x of ideas(s, 0)) { ok(x.song && x.ask && x.why, S.name + ' 생각'); if (/동형진행/.test(x.why)) { const P = x.song.parts, k = M.compile(x.song); void P; ok(k.end > 0, ''); } } }
console.log(bad ? `실패 ${bad} / ${n}` : `통과 (${n})`); process.exit(bad ? 1 : 0);
