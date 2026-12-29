// 들어볼 곡: 모두 이 화면에서 손으로 할 수 있는 일만으로 만든 짧은 곡. 고쳐 보라고 둔 재료다.
import * as M from './music.js';
// '칸:틱' 묶음을 그 자리의 결 자리로 바꾸어 멜로디 조각 하나로 놓는다(손으로 그은 것과 같은 자료). r = 쉼
export function lay(s, id, bar, txt, o = {}) {
  const G = new M.Ground(s), t0 = bar * M.barTicks(s) + (o.at || 0), y = [], cut = []; let k = 0;
  for (const w of txt.split(' ')) { const [st, d] = w.split(':'), n = +d; cut.push(k); for (let q = 0; q < n; q++) y.push(st === 'r' ? null : M.phiIn(G.at(t0 + k + q).p, +st)); k += n; }
  s.motifs[id] = { n: k, y, cut, r: o.r || 0, g: o.g == null ? 0 : o.g }; put(s, id, bar, o); return s;
}
export function put(s, id, bar, o = {}) { const p = { m: id, v: o.v || 0, t: bar * M.barTicks(s) + (o.at || 0) }; if (o.dy) p.dy = o.dy; if (o.flip) p.flip = 1; if (o.rev) p.rev = 1; s.parts.push(p); return s; }
const H = (...L) => L.map(x => (Array.isArray(x) ? x.map(h => (typeof h === 'object' ? h : { h })) : [typeof x === 'object' ? x : { h: x }]));
const swell = (s, f) => { s.dyn = s.dyn.map((_, i) => Math.round(f(i / s.beats) * 20) / 20); return s; };
export const SONGS = [
  { name: '한 줄로 부른 노래', about: '느리게. 같은 선이 다섯 번 나와요. 결이 바뀌면 다르게, 처음 결로 돌아오면 똑같이 들려요', try: '아무 줄이나 당겨 보세요. 멜로디가 따라 움직여요.', make() {
    const s = M.blank({ title: '한 줄로 부른 노래', tempo: 76, feel: 2, band: 0, h: H(0, 1, 2, { h: -2, late: [8, 0, 0] }, 0, 1, [3, 5], 7) });
    lay(s, 'a', 0, '4:6 5:2 4:4 2:4'); for (const b of [1, 2, 3, 4]) put(s, 'a', b); lay(s, 'b', 5, '7:4 8:2 7:2 5:4 4:4'); lay(s, 'c', 6, '3:4 5:4 4:2 3:2 1:4'); lay(s, 'd', 7, '0:12');
    return swell(s, b => .42 + .4 * Math.sin(Math.min(1, b / 8) * Math.PI * .92)); } },
  { name: '장날', about: '빠르고 신나게. 엇박 조각 하나가 화음을 따라 자리를 옮겨요', try: '‘반주와 북’에서 북을 바꾸거나 빼 보세요.', make() {
    const s = M.blank({ title: '장날', tempo: 124, feel: 3, drum: 2, band: 2, h: H(0, 2, -2, 0, 1, 3, 5, 7) });
    lay(s, 'a', 0, '4:2 4:2 2:2 4:4 5:2 4:4'); for (const b of [1, 2]) put(s, 'a', b); lay(s, 'b', 3, '2:2 1:2 0:4 r:4 0:2 1:2'); for (const b of [4, 5]) put(s, 'a', b); lay(s, 'c', 6, '4:2 5:2 6:4 4:2 5:2 6:4'); lay(s, 'd', 7, '7:4 4:2 2:2 0:6');
    return swell(s, b => (b < 4 ? .6 : .6 + (b - 4) * .08)); } },
  { name: '밤길', about: '단조, 세 박. 둘째 목소리가 두 마디 뒤에서 같은 선을 낮게 따라 불러요(모방)', try: '마지막 화음은 집 밖에 멈춰 있어요. 끝을 바꿔 보세요.', make() {
    const s = M.blank({ title: '밤길', tempo: 92, beats: 3, mode: 1, feel: 1, band: 0, h: H(0, 1, 2, -2, 0, -1, 2, -2) });
    lay(s, 'a', 0, '4:4 3:2 2:2 1:2 2:2 0:12'); lay(s, 'b', 2, '7:6 5:2 4:4 6:8 4:4'); put(s, 'a', 4); lay(s, 'c', 6, '7:6 5:2 4:4 6:12');
    for (const b of [2, 6]) put(s, 'a', b, { v: 1, dy: -7 });
    return swell(s, b => .4 + .45 * Math.sin(Math.PI * Math.min(1, b / 7.2))); } },
];
