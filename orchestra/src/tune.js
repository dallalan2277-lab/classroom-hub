// 자유 연주의 음악 규칙: 악기마다 낼 수 있는 음, 줄에 놓을 음, 함께 연주할 때 누가 어느 음을 맡는지. 음높이는 모두 실제로 울리는 음(미디 번호)이에요
import { WAY } from './band.js';

// [가장 낮은 음, 가장 높은 음, 처음 여는 자리의 '도']
export const SPAN = {
  piccolo: [76, 98, 84], flute: [60, 96, 72], oboe: [60, 84, 72], clarinet: [50, 86, 60], bassoon: [36, 69, 48],
  violin: [55, 93, 72], viola: [48, 79, 60], cello: [36, 72, 48], bass: [28, 55, 36], harp: [36, 91, 60],
  horn: [43, 74, 60], trumpet: [55, 82, 60], trombone: [40, 70, 48], tuba: [29, 58, 36], timpani: [41, 50, 41], xylophone: [72, 103, 72],
};
export const KETTLE = [41, 43, 45, 48, 50]; // 팀파니는 북마다 음이 정해져 있어요: 파 솔 라 도 레
export const LOW = 23, TOP = 108; // 음역 띠의 양 끝(오케스트라 전체)
const NAME = ['도', '도#', '레', '레#', '미', '파', '파#', '솔', '솔#', '라', '라#', '시'], WHITE = new Set([0, 2, 4, 5, 7, 9, 11]);
export const pc = (m) => ((Math.round(m) % 12) + 12) % 12, nameOf = (m) => NAME[pc(m)], tuned = (id) => !!SPAN[id], mid = (id) => SPAN[id][2] + 5;
export const natural = (m) => WHITE.has(pc(m));
// 그 악기가 낼 수 있는 음을 낮은 것부터(half: 반음까지)
export function scale(id, half) { if (id === 'timpani') return KETTLE; const [lo, hi] = SPAN[id], o = []; for (let m = lo; m <= hi; m++) if (half || natural(m)) o.push(m); return o; }
// 다른 악기의 음역으로 옮기기: 옥타브만 바꿔서 멜로디의 모양은 그대로예요
export function fold(id, m, ref) { const [lo, hi] = SPAN[id]; let v = m + 12 * Math.round((mid(id) - ref) / 12); while (v < lo) v += 12; while (v > hi) v -= 12; return v < lo ? v + 12 : v; }

// ---- 화음: 으뜸음, 셋째 음, 다섯째 음(다장조)
const CH = { C: [0, 4, 7], Dm: [2, 5, 9], F: [5, 9, 0], G: [7, 11, 2], Am: [9, 0, 4] };
const HIGH = { 0: 'C', 2: 'G', 4: 'C', 5: 'F', 7: 'C', 9: 'F', 11: 'G' }, BASE = { 0: 'C', 2: 'Dm', 4: 'C', 5: 'F', 7: 'G', 9: 'Am', 11: 'G' };
// 멜로디 음에 어울리는 화음. 지금 화음에 들어 있는 음이면 화음을 바꾸지 않아요. 까만 건반 음은 null(모두 같은 음으로)
export function chord(m, now, low) { const p = pc(m); if (!WHITE.has(p)) return null; if (now && !low && CH[now].includes(p)) return now; return (low ? BASE : HIGH)[p]; }
export const kettle = (m, c) => { const p = pc(m), t = c ? CH[c] : null, by = (q) => KETTLE.find((k) => pc(k) === q); return by(t ? t[0] : p) || (t && by(t[2])) || (t && by(t[1])) || by(p) || null; };
// 멜로디를 맡지 않은 악기들의 음: 가장 낮은 악기가 으뜸음, 다음이 셋째·다섯째. 앞서 내던 음에서 가까운 자리로 가요
export function parts(ids, m, c, was, low) {
  const out = {}, T = CH[c], p = pc(m), L = ids.slice().sort((a, b) => mid(a) - mid(b)), third = p === T[1]; let ord = low ? [T[1], T[2], T[0]] : L.length === 1 ? [third ? T[0] : T[1]] : third ? [T[0], T[2], T[0]] : [T[0], T[1], T[2]];
  L.forEach((id, i) => { if (id === 'timpani') { out[id] = kettle(m, c); return; } const [lo, hi] = SPAN[id], from = was[id] || mid(id); let q = ord[i % ord.length], b = null; const near = (t) => { let e = 99, r = null; for (let v = lo; v <= hi; v++) if (pc(v) === t && Math.abs(v - from) + Math.abs(v - mid(id)) * .25 < e) { e = Math.abs(v - from) + Math.abs(v - mid(id)) * .25; r = v; } return r; }; b = near(q); if (b < 48 && q === T[1] && i === 0) b = near(T[0]); /* 낮은 데서 셋째 음은 웅웅거려요 */ out[id] = b; });
  return out;
}
export const strum = (c, at = 60) => CH[c].map((q) => { let v = at - 6; while (pc(v) !== q) v++; return v; }).sort((a, b) => a - b);

// ---- 음높이가 없는 타악기를 치는 법 [이름, 소리]
export const ARTS = {
  bassdrum: [['치기', 'hit']], cymbals: [['울리게', 'hit'], ['짧게', 'short']], tambourine: [['치기', 'hit'], ['흔들기', 'shake']], triangle: [['울리게', 'hit'], ['잡고 짧게', 'mute']], snare: [['울림줄 걸고', 'hit'], ['울림줄 풀고', 'off']],
  woodblock: [['치기', 'hit']], castanets: [['치기', 'hit']], tamtam: [['치기', 'hit'], ['손으로 멈추기', 'damp']], whip: [['치기', 'hit']],
};
export const how = (id) => WAY[id].how;
// 누르고 있으면: roll 굴려 치기(녹음), rep 잇달아 치기
export const LONG = { timpani: 'roll', bassdrum: 'roll', snare: 'roll', tambourine: 'roll', triangle: 'roll', xylophone: 'rep', woodblock: 'rep', castanets: 'rep' };
// 한 숨에 불 수 있는 길이(초, 보통 세기). 세게 불면 더 짧아요
export const BREATH = { piccolo: 10, flute: 9, oboe: 20, clarinet: 15, bassoon: 12, horn: 12, trumpet: 12, trombone: 8, tuba: 6 };

// ---- 눈에 보이는 손놀림: 진짜 연주법에서 셈한 부품 자리
const COMBO = [[], [2], [1], [1, 2], [2, 3], [1, 3], [1, 2, 3]], OPEN = { trumpet: [58, 65, 70, 74, 77, 82], horn: [41, 48, 53, 57, 60, 65, 67, 69, 72, 74], tuba: [36, 43, 48, 52, 55, 60], trombone: [46, 53, 58, 62, 65, 70] };
const under = (id, m) => { let b = 9; for (const o of OPEN[id]) if (o >= m - .3) b = Math.min(b, o - m); return b > 6 ? 6 : Math.max(0, b); }; // 가장 가까운 열린 음에서 몇 반음 내려왔나
export function hands(id, m, names) {
  const o = {}; if (m == null) return o;
  if (id === 'trombone') { o.slide = under(id, m) / 6 * .62; return o; }
  if (OPEN[id]) { for (const v of COMBO[Math.round(under(id, m))]) for (const k of ['valve', 'rotor', 'link', 'slide']) o[k + v] = k === 'slide' ? .5 : 1; return o; }
  const K = names.filter((k) => /^(key|left|right|low)/.test(k) && !/low_e|a_flat|whisper/.test(k)), n = Math.round((1 - pc(m) / 11) * K.length); K.forEach((k, i) => { if (i < n) o[k] = 1; }); if (m > mid(id)) { o.octave_key = o.register_key = o.key_whisper = 1; } return o; // 목관: 낮은 음일수록 더 많은 구멍을 막아요
}
