/* 악단장과 손님: 쪽지를 읽고 판을 찾는다. 쪽지마다 소리 단추의 자리가 다시 섞이고, 맞히면 그 시대 포스터가 찍힌다. 쪽지는 지어낸 것 */
import { h, shuffled } from '../util.js';
import { store } from '../store.js';
import { pads } from '../kit.js';
import { choice } from '../quiz.js';
const PAN = [['p30', 'ari'], ['p36', 'mix'], ['p55', 'mix']], NAME = ['1930년 판', '1936년 판', '1955년 판'], ABC = ['가', '나', '다'];
const NOTE = [
  { id: '311', no: '첫째', right: 0, say: '세 박에 한 바퀴씩, 빙글빙글 돌고 싶소.', back: '‘쿵’에 발을 구르고 다음 ‘쿵’까지 세어 보세요. 하나, 둘, 셋에서 돌아오나요?', why: '쿵짝짝, 한 마디가 세 박인 왈츠의 걸음입니다. 1945년 광복을 맞았지만 음반을 찍던 공장이 일본에 있어서 새 음반은 한동안 나오지 못했습니다. 사람들은 무대에서 노래를 이어 갔습니다.' },
  { id: '312', no: '둘째', right: 1, say: '네 박을 걷듯이 추려 하오. 저음이 걸음마다 쿵, 쿵 짚어 주면 좋겠소.', back: '다른 소리는 잊고 가장 낮은 소리만 따라 걸어 보세요. 걸음마다 저음이 있나요?', why: '저음이 네 박을 하나도 거르지 않고 짚어 줍니다. 1950년에 전쟁이 났고, 전쟁이 멈춘 뒤에도 미군이 남았습니다. 한국 연주자들은 미군을 위한 무대에서 미국 음악을 익혔습니다. 이것을 미8군 무대라고 부릅니다.' },
  { id: '301', no: '셋째', right: 2, say: '나무 막대가 딱딱, 쇠 종이 땡땡. 어깨가 먼저 들썩이는 판으로 부탁하오.', back: '멜로디 뒤에서 쉬지 않고 두드리는 소리를 들어 보세요. 나무와 쇠를 치는 소리가 있나요?', why: '나무 막대와 쇠 종, 손으로 치는 북이 쉬지 않고 맞물립니다. 1950년대에 유행한 춤 음악 맘보입니다. 1955년에는 〈아리랑 맘보〉라는 음반도 나왔는데, 아리랑의 노랫말을 빌렸고 멜로디는 지금 아리랑과 다릅니다.' },
];
export const NOTES = NOTE.map((n) => ({ id: n.id, label: `${n.id} ${n.no} 손님에게 튼 판`, ask: `${n.no} 손님: ${n.say}`, opts: NAME, fixed: 1, right: n.right, back: n.back, why: n.why }));
export const noteWall = (cx) => (cx.desk = h('div.nt-l'));
export function notes(cx) {
  const box = h('div.nt'), S = cx.stage, free = !!window.Classroom?.teacher || document.body.classList.contains('board'); let now = null;
  /* 쪽지마다 새로 듣게 문을 따로 단다. all: 첫 쪽지는 셋을 모두 들어야 고른다. 늦게 도착한 앞 쪽지의 소리는 틀지 않는다 */
  const own = () => { let ok = free; const L = [], c = Object.create(cx); c.hold = false; c.gate = (f) => (ok ? f() : L.push(f)); c.heard = (all) => { if (ok || c.hold && !all) return; ok = true; L.splice(0).forEach((f) => f()); }; c.done = () => {}; c.stage = { app: S.app, hang: (...a) => S.hang(...a), play: (f) => (now === c && S.cx === cx ? S.play(f) : null) }; return (now = c); };
  function turn(n) {
    const q = NOTES[n], c = own(), seed = q.id + (window.Classroom?.student?.num || ''), row = shuffled([0, 1, 2], seed + seed); /* 두 번 이어 붙여야 옆자리 번호끼리 순서가 갈린다 */ cx.deck.stop(); S.el.classList.remove('open'); S.dress(null);
    cx.desk.replaceChildren(pads(c, row.map((p, i) => ({ t: ABC[i], pan: PAN[p] })), { blind: true, all: !n }));
    box.replaceChildren(h('blockquote.nt-q', {}, NOTE[n].say), choice(c, { ...q, ask: `${NOTE[n].no} 손님에게 어느 판을 틀어 줄까요?`, opts: row.map((p, i) => ({ t: ABC[i], v: p })), after: (_, a, quiet) => {
      const on = cx.deck.playing, P = pads(own(), PAN.map((pan, i) => ({ t: NAME[i].slice(0, 5), pan })), { all: false }); cx.desk.replaceChildren(P); S.el.classList.add('open'); S.dress(PAN[q.right][0]); S.poster.fit(true); if (on && !quiet) P.tap(q.right);
      queueMicrotask(() => { const f = box.querySelector('.q-foot'); if (n < 2) f.after(h('button.btn.nt-n', { type: 'button', on: { click: () => { turn(n + 1); box.querySelector('.nt-q').scrollIntoView({ block: 'nearest' }); } } }, '다음 쪽지')); }); if (n === 2) cx.done(quiet); else if (!quiet) requestAnimationFrame(() => box.querySelector('.nt-n')?.scrollIntoView({ block: 'nearest' }));
    } }));
  }
  /* 다 풀고 다시 들어오면 첫 쪽지부터 차례로 넘겨 볼 수 있다 */
  const first = NOTES.findIndex((q) => !store.q(q.id)?.ok); turn(Math.max(0, first)); if (first < 0) cx.done(true); return box;
}
