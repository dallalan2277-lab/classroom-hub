// 천의 재료. 날실은 네 차시에 물든 곡 여섯, 씨실은 시대 장면 다섯이에요. 학생 기기에 남은 기록(sil-v1)은 읽기만 하고 아무것도 적지 않아요(적으면 이미 보낸 차시가 '다시 보내 주세요'로 바뀌어요).
// ids: 순서 파일(sil/js/order.js)의 id. 하나라도 했으면 물든 실이에요. n: 실 여덟 가닥이 저마다 내는 음, b: 소리 은행
export const CHD = [[50, 4], [45, 4], [47, 3], [42, 3], [43, 4], [38, 4], [43, 4], [45, 4]];
export const CELL = CHD.map(([b, t]) => { const r = {}; [[3, t], [5, 7], [8, 0]].forEach(([d, s]) => { let m = b + s; while (m < 67) m += 12; r[d] = m; }); return r; });
export const PACH = [3, 5, 3, 5, 3, 5, 3, 3], GROUND = CHD.map((c) => c[0]);
export const okD = (a) => Array.isArray(a) && a.length === 8 && a.every((x) => [3, 5, 8].includes(x));
export const WARP = [
  { id: 'air', ids: ['air'], name: '〈에어〉', les: 1, hex: '#086b63', b: 'hf', n: [50, 62, 61, 49, 47, 59, 57, 45] },
  { id: 'dido', ids: ['dido', 'fill', 'seam'], name: '〈디도의 탄식〉', les: 1, hex: '#6b1d44', b: 'hf', n: [55, 54, 53, 52, 51, 50, 46, 48] },
  { id: 'canon', ids: ['canon', 'marks'], name: '〈카논〉', les: 2, hex: '#1b4fa8', b: 'hf', n: GROUND },
  { id: 'mine', ids: ['mine', 'friend'], name: '내 멜로디', les: 3, hex: '#f6a5b4', b: 'o8', n: null },
  { id: 'fugue', ids: ['fugue'], name: '〈푸가 사단조〉', les: 3, hex: '#f1b512', b: 'o8', n: [67, 74, 70, 69, 67, 70, 69, 67] },
  { id: 'spring', ids: ['spring', 'tutti'], name: '〈봄〉', les: 4, hex: '#a9cc3f', b: 'hf', n: [76, 80, 80, 80, 78, 76, 83, 83] }];
// 씨실의 음: 무대를 바꾸는 줄은 장면 끝의 화음, 춤추는 길은 〈사슬〉의 첫 멜로디, 바람은 작은 오르간으로 부른 푸가의 첫 음들, 건너간 악보는 비발디 협주곡의 첫 음들, 혼자 남은 반주자는 바흐가 하프시코드에 쓴 빠른 음
export const WEFT = [
  { id: 'ropes', les: 1, who: '표를 산 관객', b: 'hf', n: [43, 50, 55, 58, 62, 67, 70, 74], say: ['표를 산 관객이<br>반대쪽 끝을 잡고 있었어요.', '표를 산 관객이 있어서 베네치아에 오페라 극장이 열렸어요.', '판화: 토렐리의 1645년 파리 무대'] },
  { id: 'dance', les: 2, who: '왕', b: 'hf', n: [76, 74, 76, 72, 74, 76, 74, 72], say: ['이번에는 왕이<br>잡고 있었어요.', '루이 14세는 춤 아카데미를 세우고, 그 선생들에게 세금을 면제해 주었어요.', '1706년 파리에서 나온 춤 악보책'] },
  { id: 'wind-maker', les: 3, who: '교회와 도시', b: 'o8', n: [67, 74, 70, 69, 67, 70, 69, 67], say: ['교회와 도시가<br>잡고 있었어요.', '오르간 연주자와 바람을 넣는 풀무꾼에게 품삯을 주었어요.', '판화: 1724년쯤 독일의 오르간'] },
  { id: 'crossing', les: 4, who: '악보를 산 사람들', b: 'hf', n: [76, 69, 69, 76, 77, 77, 77, 76], say: ['악보를 산 사람들이<br>잡고 있었어요.', '비발디의 악보는 여러 번 다시 인쇄되어 다른 나라의 바흐에게도 건너갔어요.', '비발디의 악보, 암스테르담 로제 인쇄소'] },
  { id: 'alone', les: 4, who: '쾨텐의 영주', b: 'hf', n: [50, 52, 54, 55, 57, 59, 61, 62], say: ['쾨텐의 영주가<br>잡고 있었어요.', '바흐에게 궁정 악단을 맡기고 해마다 급료를 주었어요.', '판화: 〈쾨텐〉, 1650년 독일'] }];
export const RAW = '#ffedcc';

// ---- 학생 다섯. mine은 이 기기의 기록, 나머지는 시험해 보려고 지어낸 학생이에요
const doing = (les) => { const done = {}; for (const w of WARP) if (les.includes(w.les) || (w.id === 'dido' && les.includes(2)) || (w.id === 'canon' && les.includes(3))) for (const i of w.ids) done[i] = 1; for (const w of WEFT) if (les.includes(w.les)) done[w.id] = 1; return done; };
export const CASES = {
  all: { name: '네 차시를 모두 한 학생', d: { done: doing([1, 2, 3, 4]), digits: [5, 8, 3, 5, 8, 5, 3, 8] } },
  one: { name: '2차시에 빠진 학생', d: { done: (() => { const x = doing([1, 3, 4]); return x; })(), digits: [8, 5, 3, 5, 8, 3, 5, 8] } },
  three: { name: '4차시에만 온 학생', d: { done: doing([4]), digits: null } },
  none: { name: '번호를 안 만든 학생', d: { done: doing([1, 2, 3, 4]), digits: null } } };
export function saved() { try { const d = JSON.parse(localStorage.getItem('sil-v1')); return d && typeof d === 'object' && !Array.isArray(d) ? d : null; } catch (e) { return null; } }
// 기록에서 천의 재료로. D가 없거나 망가졌어도 천은 언제나 다 짜여요
export function material(D) {
  const o = (x) => (x && typeof x === 'object' ? x : {}), dn = o(o(D).done), sn = o(o(D).seen), ear = o(o(D).ear), did = (i) => !!(dn[i] || sn[i]), own = okD(o(D).digits);
  if (ear.seam || ear.tutti) { if (ear.seam) dn.seam = 1; if (ear.tutti) dn.tutti = 1; }
  return { warp: WARP.map((w) => w.ids.some(did)), weft: WEFT.map((w) => did(w.id)), digits: own ? D.digits.slice() : PACH.slice(), own };
}
