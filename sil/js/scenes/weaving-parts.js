// 마지막 직조의 재료. 날실은 네 차시에 물든 곡 여섯, 씨실은 시대 장면 다섯이에요.
// 학생 기기의 기록(store.d)은 읽기만 해요. 점수에 드는 것을 고치면 이미 보낸 차시가 '다시 보내 주세요'로 바뀌어요.
// ids: 순서 파일(js/order.js)의 id. 하나라도 했으면 물든 실이에요. n: 실 여덟 가닥이 저마다 내는 음, b: 소리 은행
// 번호 3, 5, 8이 베이스마다 어느 음인지. 3차시의 '내가 짓는 카논'(lesson/3/mine.js)과 같은 셈이에요(같은지는 test/s11.py가 봐요)
const CHD = [[50, 4], [45, 4], [47, 3], [42, 3], [43, 4], [38, 4], [43, 4], [45, 4]];
export const CELL = CHD.map(([b, t]) => { const r = {}; [[3, t], [5, 7], [8, 0]].forEach(([d, s]) => { let m = b + s; while (m < 67) m += 12; r[d] = m; }); return r; });
export const PACH = [3, 5, 3, 5, 3, 5, 3, 3], GROUND = CHD.map((c) => c[0]); // 파헬벨의 멜로디를 번호로 적은 것, 카논의 베이스
export const good = (a) => Array.isArray(a) && a.length === 8 && a.every((x) => [3, 5, 8].includes(x));
export const WARP = [
  { ids: ['air'], name: '〈에어〉', les: 1, hex: '#086b63', b: 'hf', n: [50, 62, 61, 49, 47, 59, 57, 45] },
  { ids: ['dido', 'fill', 'seam'], name: '〈디도의 탄식〉', les: 1, hex: '#6b1d44', b: 'hf', n: [55, 54, 53, 52, 51, 50, 46, 48] },
  { ids: ['canon', 'marks'], name: '〈카논〉', les: 2, hex: '#1b4fa8', b: 'hf', n: GROUND },
  { ids: ['mine', 'friend'], name: '내 멜로디', les: 3, hex: '#f6a5b4', b: 'o8', n: null }, // 내 번호 여덟 개가 정해요
  { ids: ['fugue'], name: '〈푸가 사단조〉', les: 3, hex: '#f1b512', b: 'o8', n: [67, 74, 70, 69, 67, 70, 69, 67] },
  { ids: ['spring', 'tutti'], name: '〈봄〉', les: 4, hex: '#a9cc3f', b: 'hf', n: [76, 80, 80, 80, 78, 76, 83, 83] }];
// 씨실의 음: 무대를 바꾸는 줄은 장면 끝의 화음, 춤추는 길은 〈사슬〉의 첫 멜로디, 바람은 작은 오르간으로 부른 푸가의 첫 음들, 건너간 악보는 비발디 협주곡에서 혼자 나서는 대목(17마디), 혼자 남은 반주자는 바흐가 하프시코드에 쓴 빠른 음
// art: 매달리는 판화(a/weaving/era.webp의 조각). say: 큰 글, 작은 글, 판화의 이름
export const WEFT = [
  { id: 'ropes', art: 'ropes', les: 1, who: '표를 산 관객', b: 'hf', n: [43, 50, 55, 58, 62, 67, 70, 74], say: ['표를 산 관객이<br>반대쪽 끝을 잡고 있었어요.', '표를 산 관객이 있어서 베네치아에 오페라 극장이 열렸어요.', '판화: 토렐리의 1645년 파리 무대'] },
  { id: 'dance', art: 'dance', les: 2, who: '왕', b: 'hf', n: [76, 74, 76, 72, 74, 76, 74, 72], say: ['이번에는 왕이<br>반대쪽 끝을 잡고 있었어요.', '루이 14세는 춤 아카데미를 세우고, 그 선생들에게 세금을 면제해 주었어요.', '춤추는 길을 그린 1706년 파리의 책'] },
  { id: 'wind-maker', art: 'wind', les: 3, who: '교회와 도시', b: 'o8', n: [67, 74, 70, 69, 67, 70, 69, 67], say: ['교회와 도시가<br>잡고 있었어요.', '오르간 연주자와 바람을 넣는 풀무꾼에게 품삯을 주었어요.', '판화: 1724년쯤 독일에서 찍은 오르간 그림'] },
  { id: 'crossing', art: 'crossing', les: 4, who: '악보를 산 사람들', b: 'hf', n: [76, 69, 69, 76, 77, 77, 77, 76], say: ['악보를 산 사람들이<br>잡고 있었어요.', '비발디의 악보는 여러 번 다시 인쇄됐고, 그의 곡은 독일의 바흐에게도 건너갔어요.', '그림: 1723년쯤 암스테르담에서 인쇄한 악보'] },
  { id: 'alone', art: 'alone', les: 4, who: '쾨텐의 영주', b: 'hf', n: [50, 52, 54, 55, 57, 59, 61, 62], say: ['독일 쾨텐의 영주가<br>잡고 있었어요.', '바흐에게 궁정 악단을 맡기고 해마다 일한 값을 주었어요.', '판화: 〈쾨텐〉, 1650년 독일'] }];

// 기록에서 천의 재료로. 기록이 없거나 망가졌어도 천은 언제나 다 짜여요: 안 한 곡과 장면은 물들지 않은 실로, 번호가 없으면 파헬벨의 번호로
export function material(D) {
  const o = (x) => (x && typeof x === 'object' ? x : {}), done = o(o(D).done), seen = o(o(D).seen), ear = o(o(D).ear), did = (i) => !!(done[i] || seen[i] || ear[i]), own = good(o(D).digits);
  return { warp: WARP.map((w) => w.ids.some(did)), weft: WEFT.map((w) => did(w.id)), digits: own ? D.digits.slice() : PACH.slice(), own };
}
