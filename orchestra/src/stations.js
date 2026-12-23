// 아홉 장의 차례. 한 화면에 할 일은 하나, 오른쪽 아래 단추가 늘 '지금 할 일'이에요.
//  활동 코드: s_open(1~2장) s_family(3~6장) s_film(영상) s_whole(7~8장) s_mine(9장, 보내기) · 함께 쓰는 것: kit
import { F, L1, has } from './kit.js';
import { famName } from './ui.js';
import { opening, ground, firstEar, relay, timbre } from './s_open.js';
import { film } from './s_film.js';
import { meet, wake, close1, warm } from './s_family.js';
import { build, dark } from './s_whole.js';
import { lastEar, mine } from './s_mine.js';

const wk = (f) => (A) => { const l = F[f].filter(has), n = l.filter((i) => A.D.awake[i]).length; return n ? `${n} / ${l.length} 깨어남` : ''; };
const fml = (f, lesson, pre, post) => ({ id: f, name: famName(f), f, lesson, names: [...(pre ? [pre[0]] : []), '만나기', '귀로 깨우기', '브리튼의 무대', ...(post ? [post[0]] : [])], steps: [...(pre ? [pre[1]] : []), meet(f), wake(f), film(f), ...(post ? [post[1]] : [])], done: wk(f) });
export const STATIONS = [
  { id: 'open', name: '문 열기', lesson: 1, names: ['시작', '무슨 색일까', '처음 귀'], steps: [opening, ground, firstEar] },
  { id: 'theme', name: '멜로디와 음색', lesson: 1, names: ['이어받기', '견줘 듣기', '브리튼의 무대'], steps: [relay, timbre, film('theme')], done: (A) => (A.D.ans.timbre ? '음색을 알아요' : '') },
  fml('wood', 1), fml('strings', 1, null, ['1차시 마무리', close1]),
  fml('brass', 2, ['지난 소리', warm]), fml('perc', 2),
  { id: 'fugue', name: '다시 흰빛으로', lesson: 2, names: ['하나씩 부르기', '브리튼의 푸가'], steps: [build, film('fugue')], done: (A) => (A.D.seen.white ? '흰빛을 만들었어요' : '') },
  { id: 'dark', name: '불 끈 무대', lesson: 2, names: ['귀 연습'], steps: [dark], done: (A) => (A.D.prac.n ? `${A.D.prac.ok} / ${A.D.prac.n} 맞힘` : '') },
  { id: 'mine', name: '나의 오케스트라', lesson: 2, names: ['지금 귀', '무슨 색일까'], steps: [lastEar, mine], done: (A) => (A.D.sent ? '보냈어요' : '') },
];
export { L1 };
