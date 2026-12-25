/* 어디까지 한국 대중음악일까: 다섯 노래를 하나씩 안팎으로 가르고, 무엇을 보고 갈랐는지 고른다.
   정답은 없다. 다 가른 뒤에는 학생이 쓴 기준이 노래마다 바뀌었는지를 되비춰 준다 */
import { h } from '../util.js';
import { store } from '../store.js';
import { film } from '../film.js';
import { recs } from '../records.js';
/* 가른 결과는 차례로만 저장된다. 공개한 뒤에는 SONG의 차례를 바꾸지 않는다 */
const BY = ['부르는 사람', '노랫말', '만든 곳', '만든 이'];
const SONG = [
  { k: 'apt', n: 'APT.', who: '로제·브루노 마스, 2024', p: '로제는 한국 그룹 블랙핑크의 멤버이고, 브루노 마스는 미국 가수입니다. 영어 노랫말 사이에 한국 놀이의 구호 ‘아파트’를 후렴으로 넣었습니다. 1982년 노래 〈Mickey〉의 작곡가들도 만든 이로 올라 있습니다.' },
  { k: 'golden', n: 'Golden', who: 'HUNTR/X, 2025', p: '미국 영화사가 만든 넷플릭스 영화 〈케이팝 데몬 헌터스〉 속 그룹의 노래입니다. K팝 연습생이던 이재(EJAE)가 함께 만들고 두 가수와 불렀습니다. ‘그래미를 받은 첫 K팝 곡’으로 보도되었습니다.' },
  { k: 'mermer', n: '꿈꾸던 어른이 되었나요?', who: '머무르, 2026', p: '노랫말과 편집은 사람이, 멜로디와 목소리는 인공지능이 맡았다고 제작진이 밝혔습니다. 2026년 11월 멜론 톱100 1위에 올랐습니다.' },
  { k: 'hanroro', n: '사랑하게 될 거야', who: '한로로, 2023', p: '노래를 직접 짓고 부르는 한로로가 2023년에 냈습니다. 3년 가까이 지난 2026년 상반기에 국내 음원 순위 써클차트 1위로 올라왔습니다.' },
  { k: '', n: '캣츠아이', who: '하이브와 게펜이 만든 그룹', p: '하이브가 미국 음반사 게펜과 함께 만든 그룹입니다. 여러 나라에서 온 멤버 가운데 한국 사람은 한 명이고, 주로 미국에서 영어로 노래합니다. ‘이것도 K팝인가’를 두고 의견이 갈립니다.' },
];
const all = () => { const v = store.pick('kpop5b'); return Array.isArray(v) && v.length === SONG.length ? v : SONG.map(() => [null, null]); }, full = (v) => v.every((x) => x[0] !== null && x[1] !== null), enough = (v) => v.filter((x) => x[0] !== null && x[1] !== null).length >= 3; /* 시간이 모자란 반을 위해 셋만 갈라도 마친 것으로 한다 */
export const lineSay = () => { const v = all(); return v.map((x, i) => (x[0] === null ? '' : `${SONG[i].n}: ${x[0] ? '안' : '밖'}${x[1] === null ? '' : `(${BY[x[1]]})`}`)).filter(Boolean).join(' / '); };
const set = (i, j, x) => { const v = all().map((a) => a.slice()); v[i][j] = x; store.choose('kpop5b', v); return v; };
/* 왼쪽 화면과 오른쪽 물음이 같은 노래를 가리킨다 */
export function sort(cx) {
  let i = Math.max(0, all().findIndex((x) => x[0] === null || x[1] === null)), F = null; const tv = h('div.tv-screen'), note = h('p.tv-note'), tabs = h('div.ln-t', { role: 'group', 'aria-label': '노래 고르기' }, SONG.map((s, j) => h('button', { type: 'button', on: { click: () => go(j) } }, h('b', {}, s.n), h('span')))), name = h('p.ln-n'), fact = h('p.ln-p');
  const side = h('div.ln-s', { role: 'group', 'aria-label': '안팎 정하기' }, ['안에 넣는다', '밖에 둔다'].map((t, a) => h('button', { type: 'button', on: { click: () => { set(i, 0, a ? 0 : 1); face(); } } }, t))), by = h('div.ln-b', { role: 'group', 'aria-label': '무엇을 보고 정했나' }, BY.map((t, b) => h('button', { type: 'button', on: { click: () => { set(i, 1, b); face(); } } }, t))), ask = h('p.q-ask', {}, '무엇을 보고 정했나요? 가장 크게 본 것 하나'), next = h('button.btn', { type: 'button', on: { click: () => go(all().findIndex((x) => x[0] === null || x[1] === null)) } }, '다음 노래');
  function go(j) { if (j < 0) return; i = j; F?.stop(); const s = SONG[i], r = s.k && recs(s.k)[0]; F = r ? film({ ...r, title: s.n, by: s.who, onplay: () => cx.deck.stop() }) : null; tv.replaceChildren(F ? F.el : h('p.ln-no', {}, '영상 없이 글로만 정하는 사례입니다.')); note.replaceChildren(...(r ? [h('a', { href: `https://youtu.be/${r.id}?t=${Math.floor(r.start || 0)}`, target: '_blank', rel: 'noopener' }, '안 보이면 유튜브에서 열기')] : [])); face(); }
  function face() {
    const v = all(), s = SONG[i], x = v[i]; name.replaceChildren(h('b', {}, s.n), ' ', h('span', {}, s.who)); fact.textContent = s.p; [...tabs.children].forEach((b, j) => { b.setAttribute('aria-pressed', String(j === i)); b.lastChild.textContent = v[j][0] === null ? '' : v[j][0] ? '안' : '밖'; b.classList.toggle('did', v[j][0] !== null && v[j][1] !== null); });
    [...side.children].forEach((b, a) => b.setAttribute('aria-pressed', String(x[0] !== null && x[0] === (a ? 0 : 1)))); [...by.children].forEach((b, a) => { b.setAttribute('aria-pressed', String(x[1] === a)); b.disabled = x[0] === null; }); by.classList.toggle('off', x[0] === null); next.hidden = full(v); next.disabled = x[0] === null || x[1] === null; if (enough(v)) cx.done(cx.lined); cx.lined = enough(v);
  }
  cx.lined = enough(all()); cx.bye = () => F?.stop(); cx.hush = () => F?.pause(); cx.line = h('div.ln', {}, tabs, name, fact, side, h('div.ln-w', {}, ask, by), h('div.q-foot', {}, next)); go(i); return h('div.tv-wall.ln-tv', {}, tv, note);
}
/* 안과 밖: 이름을 누르면 반대쪽으로 넘어간다 */
export function map(cx) {
  const box = [1, 0].map(() => h('div.ln-g')), el = h('div.ln-map', {}, h('section', {}, h('h2', {}, '한국 대중음악'), box[0]), h('section.out', {}, h('h2', {}, '그 바깥'), box[1]));
  function face() { const v = all(); [1, 0].forEach((a, q) => { const L = SONG.map((s, i) => i).filter((i) => v[i][0] === a); box[q].replaceChildren(...(L.length ? L.map((i) => h('button', { type: 'button', 'aria-label': `${SONG[i].n}, ${a ? '바깥으로' : '안으로'} 옮기기`, on: { click: () => { set(i, 0, a ? 0 : 1); face(); } } }, h('b', {}, SONG[i].n), v[i][1] === null ? null : h('span', {}, BY[v[i][1]]))) : [h('p', {}, '아직 없습니다')])); }); cx.mirror?.(); }
  cx.redraw = face; face(); return el;
}
export function mirror(cx) {
  const p = h('p.ln-m', { role: 'status' }); cx.mirror = () => { const v = all().filter((x) => x[1] !== null), n = BY.map((_, b) => v.filter((x) => x[1] === b).length), use = n.map((c, b) => [c, b]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]); p.textContent = !v.length ? '앞 화면에서 노래를 먼저 갈라 보세요.' : use.length > 1 ? `노래마다 본 것이 달랐습니다. ${use.map(([c, b]) => `${BY[b]} ${c}번`).join(', ')}. 이번에는 모두 ‘${BY[use[0][1]]}’만 보고 다시 갈라 보세요. 자리가 바뀌는 노래가 있으면 이름을 눌러 옮기세요.` : `모두 ‘${BY[use[0][1]]}’ 하나로 갈랐습니다. 이 기준 때문에 아깝게 빠졌거나, 어색하게 들어온 노래는 없나요?`; }; cx.mirror(); return p;
}
