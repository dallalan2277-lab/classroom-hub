/* 몇 음이면 아나: 벨소리가 한 음씩 울리는 동안 알아챈 순간 누르고, 노래 이름을 고른다. 두 번째 전화는 높낮이를 없애고 리듬만 남긴다.
   점수 없음. 몇 음을 듣고 알았는지 자기 기록만 남긴다 */
import { h, josa, shuffled } from '../util.js';
import { ac, wake, machine, mainOut } from '../sound.js';
import { store } from '../store.js';
/* [반음, 박]. 모두 저작권이 끝났거나 전해 오는 노래의 첫머리. 앞 여섯 음의 길이가 같은 짝(나비야·징글벨)을 일부러 넣었다 */
const SONGS = [
  { t: '아리랑', q: 62 / 104, n: [[0, 1.5], [2, .5], [0, .5], [2, .5], [5, 1.5], [7, .5], [5, .5], [7, .5], [9, 1], [7, .5], [9, .5], [5, .5], [2, .5], [0, 1.5], [2, .5], [0, .5], [2, .5], [5, 1.5], [7, .5], [5, .5], [7, .5]] },
  { t: '작은 별', q: 62 / 116, n: [[0, 1], [0, 1], [7, 1], [7, 1], [9, 1], [9, 1], [7, 2], [5, 1], [5, 1], [4, 1], [4, 1], [2, 1], [2, 1], [0, 2]] },
  { t: '나비야', q: 62 / 116, n: [[7, 1], [4, 1], [4, 2], [5, 1], [2, 1], [2, 2], [0, 1], [2, 1], [4, 1], [5, 1], [7, 1], [7, 1], [7, 2]] },
  { t: '징글벨', q: 62 / 116, n: [[4, 1], [4, 1], [4, 2], [4, 1], [4, 1], [4, 2], [4, 1], [7, 1], [0, 1.5], [2, .5], [4, 4]] },
];
const ROUND = [{ k: '높낮이와 리듬', s: '알아챈 순간 누르세요.' }, { k: '리듬만', s: '이번에는 높낮이를 없애고 리듬만 남겼습니다. 알아챈 순간 누르세요.' }];
export const bellText = (id) => (store.pick(id) || []).map((r, i) => `${ROUND[i].k}: ${SONGS[r.s].t}, ${r.n}음`).join(' / ');
/* 전화기 한 대: 네모파 음 하나씩. 그때 벨소리처럼 세기 변화도 울림도 없다 */
class Phone {
  constructor(say) { this.say = say; this.turn = 0; this.n = 0; this.on = false; this.osc = []; }
  async ring(song, flat) {
    const my = ++this.turn, ok = await wake(); if (my !== this.turn) return null; if (!ok) return false; const c = ac(); this.m = machine('bell'); this.m.out.connect(mainOut()); let t = c.currentTime + .25; this.at = []; this.on = true; this.n = 0;
    for (const [p, d] of song.n) { const o = c.createOscillator(), a = c.createGain(), len = d * song.q * .88, f = 1046.5 * 2 ** ((flat ? 5 : p) / 12); o.type = 'square'; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.42, t + .003); a.gain.setTargetAtTime(.3, t + .01, .05); a.gain.setValueAtTime(.3, t + len - .004); a.gain.linearRampToValueAtTime(0, t + len); o.connect(a).connect(this.m.in); o.start(t); o.stop(t + len + .01); this.osc.push(o); this.at.push(t); t += d * song.q; }
    this.till = t; this.tick(); return true;
  }
  tick() { clearTimeout(this.tm); if (!this.on) return; const c = ac().currentTime, n = this.at.filter((t) => t <= c).length; if (n !== this.n) { this.n = n; this.say('note'); } if (c > this.till + .2) return this.stop('end'); this.tm = setTimeout(() => this.tick(), 25); }
  stop(why = 'stop') { this.turn++; clearTimeout(this.tm); if (!this.on) return; this.on = false; this.osc.forEach((o) => { try { o.stop(ac().currentTime + .06); } catch { /* 이미 멈춤 */ } }); this.osc = []; const m = this.m; m.out.gain.setTargetAtTime(0, ac().currentTime, .01); setTimeout(() => m.free(), 120); this.say(why); }
}
/* {left 왼쪽 벽, right 오른쪽 할 일} */
export function bells(cx, d) {
  const P = new Phone(face), order = shuffled([0, 1, 2, 3], d.id + (window.Classroom?.student?.num || '')), log = () => store.pick(d.id) || []; let r = Math.min(log().length, 1), open = false;
  const num = h('b.l4-n', { 'aria-hidden': 'true' }), unit = h('span.l4-u'), key = h('button.l4-ring', { type: 'button', on: { click: () => tap() } }, h('i', { 'aria-hidden': 'true' }), h('b')), left = h('div.l4-phone', {}, h('div.l4-nn', {}, num, unit), key);
  const what = h('p.q-ask', {}), say = h('p.q-say', { role: 'status' }), box = h('div.l4-names', { role: 'group', 'aria-label': '노래 이름' }, SONGS.map((s, i) => h('button.cell', { type: 'button', 'data-s': i, on: { click: () => name(i) } }, s.t))), list = h('ul.l4-log'), right = h('div.q', {}, what, box, say, list), song = () => SONGS[order[r]], over = () => log().length > 1;
  async function tap() { if (P.on) return P.stop('end'); cx.app.hush(); cx.deck.stop(); open = false; if (!over()) say.textContent = ''; if (await P.ring(song(), r === 1 && !over()) === false) cx.app.toast('소리가 켜지지 않았어요. 한 번 더 눌러 주세요.'); face(); }
  function name(i) {
    if (P.on || !open) return; if (i !== order[r]) { say.textContent = `${josa(SONGS[i].t, '은', '는')} 아닙니다. 다시 울리고 한두 음만 더 들어 보세요.`; box.children[i].classList.add('out'); open = false; return face(); }
    store.choose(d.id, [...log().slice(0, r), { s: i, n: P.n }]); [...box.children].forEach((b) => b.classList.remove('out')); open = false; if (r === 0) { r = 1; P.n = 0; say.textContent = '맞습니다. 전화가 한 번 더 옵니다.'; } else end(); face();
  }
  function end(quiet) { say.textContent = '소리가 나쁘고 짧아도 첫머리만으로 알아들을 수 있습니다. 벨소리는 그 짧은 토막을 팔았습니다. 두 번 울린 노래가 서로 다르니 짝의 기록과도 견주어 보세요.'; cx.done(quiet); }
  function face(w) {
    const done = over(); if (w === 'end' && !done) { open = true; say.textContent = '무슨 노래였나요?'; } num.textContent = P.on || !done ? P.n : log()[1].n; unit.textContent = '음'; key.lastChild.textContent = P.on ? done ? '멈추기' : '알겠어요' : done ? '높낮이를 넣어 다시 듣기' : P.n ? '다시 울리기' : '전화 울리기'; key.dataset.on = P.on ? 1 : 0;
    what.textContent = done ? '내 귀의 기록' : ROUND[r].s; box.hidden = done; for (const b of box.children) b.disabled = !open; list.replaceChildren(...log().map((x, i) => h('li', {}, h('b', {}, `${x.n}음`), h('span', {}, `${ROUND[i].k} · ${SONGS[x.s].t}`))));
  }
  cx.hush = cx.bye = () => P.stop(); face(); if (over()) end(true); return { left, right };
}
