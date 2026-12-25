/* 주고받기: 〈미인〉에서 목소리와 기타가 앞에 나서는 때를 영상 시각 그대로 두 줄에 찍는다. 시각은 소리로 잰 값 */
import { h } from '../util.js';
import { filmOn } from '../film.js';
const A = 18, B = 55, SING = [[18.3, 23], [27.3, 32.2], [36.6, 41.3], [45.6, 50.4]], PLAY = [[23, 27.3], [32.2, 36.6], [41.3, 45.6], [50.4, 55]], X = (t) => `${(t - A) / (B - A) * 100}%`;
export function duet(cx) {
  const row = (t, on, thin) => h('div.du-r', {}, h('b', {}, t), h('div.du-l', {}, on.map(([a, b]) => h('i', { style: { left: X(a), width: `calc(${X(A + b - a)} - 3px)` } })), (thin || []).map(([a, b]) => h('i.thin', { style: { left: X(a), width: `calc(${X(A + b - a)} - 3px)` } }))));
  const now = h('u', { hidden: true }), el = h('div.du', { role: 'img', 'aria-label': '목소리와 기타가 네 번 번갈아 나선다. 목소리가 나선 동안 기타는 한 음만 되풀이한다.' }, row('목소리', SING), row('기타', PLAY, SING), h('div.du-n', {}, now)), t = setInterval(() => { const f = filmOn(), s = f ? f.time() : 0; now.hidden = !(s >= A && s <= B); if (!now.hidden) now.style.left = X(s); }, 100);
  cx.bye = () => clearInterval(t); return el;
}
