import { P, copy, blank } from '../inst.js';
import { swap, night, marks } from './ear-missing.js';
// 백비트 자리에 치는 동그라미: 그 비트에서 센 소리를 맡은 악기의 줄에 친다
const two = (p) => [4, 12].map((step) => ({ k: p.clap.some(Boolean) ? 'clap' : 'snare', step }));
const E8 = [0, 2, 4, 6, 8, 10, 12, 14], OFF = [2, 6, 10, 14];

export default {
  check: 2, id: 'check-2', title: '2차시 확인', minutes: 3, goal: '악기의 일과 백비트를 처음 듣는 비트에서 찾아요', motif: { p: { kick: [0, 4, 8, 12], clap: [4, 12], openHat: OFF } },
  tip: '<b>3분.</b> 첫 물음은 고를 것이 하나가 아닐 수 있어요. “‘쿵’이 없으면 백비트가 아닐까요?”라고 되물어 보세요. 처음 고른 답이 따로 기록돼요.',
  scenes: [
    { id: 'back', name: '백비트 찾기', qs: ['check-2.back@백비트'], enter(c) {
      const { stage } = c, R = { a: P({ clap: [4, 12], closedHat: E8 }), b: P({ kick: [0, 3, 8], snare: [0, 8], closedHat: E8 }), d: P({ kick: [0, 4, 8, 12], snare: [4, 12], openHat: OFF }) }; let lit = false, spot = null;
      night(c); c.say('백비트가 있는 비트를 모두 찾아요', '바늘이 큰 나사 1, 2, 3, 4를 지날 때 어느 박이 세게 들리는지 들어 보세요.'); const g = c.goals([['all', '(가), (나), (다)를 모두 들어요'], ['q', '백비트가 있는 것을 모두 골라요']]);
      const draw = (k) => { if (!lit) return; stage.pattern(R[k]); spot(two(R[k])); }, cmp = c.compare([['a', '(가)'], ['b', '(나)'], ['d', '(다)']].map(([key, t]) => ({ key, t, need: 15, play: () => ({ pattern: R[key], bpm: 102 }) })), { need: () => { g.ok('all'); c.add(ask); }, onpick: draw }); cmp.el.classList.add('ck-3'); c.add(cmp.el);
      const ask = c.ask({ id: 'back', concept: '백비트', multi: true, wide: true, q: '백비트가 있는 것을 모두 고르세요.', after: '(가)와 (다)예요. ‘쿵’이 하나도 없어도, 네 박 모두 있어도, 둘째 박과 넷째 박이 세면 백비트예요.', options: [{ t: '(가)', ok: true }, { t: '(나)', why: '(나)의 센 소리는 바늘이 어느 숫자를 지날 때 나나요? 백비트는 원래 가벼운 박을 세게 치는 거예요.' }, { t: '(다)', ok: true }], done: () => { lit = true; g.ok('all'); c.add(ask); g.ok('q'); stage.ring(); c.light('lit'); spot = marks(c); draw(cmp.cur || 'a'); c.say('둘째 박과 넷째 박을 보세요', '동그라미 친 두 자리가 백비트의 자리예요. (가), (나), (다)를 눌러 거기에 센 소리가 있는지 확인해요.'); } }); ask.classList.add('ck-3');
    } },

    { id: 'role', name: '빠진 일', qs: ['check-2.role@악기'], enter(c) {
      const now = P({ kick: [0, 3, 10], snare: [4, 12] }), full = copy(now); E8.forEach((s) => { full.closedHat[s] = 1; }); const { stage } = c; let lit = false, sw = null; night(c); c.say('이 비트에는 무엇이 없을까요?', '소리의 이름보다, 그 소리가 맡은 일을 떠올려 보세요.'); const g = c.goals([['q', '듣기를 누르고, 빠진 일을 골라요']]); let bars = 0; c.beats.add((ev) => { if (ev.step % 16 === 15) bars++; });
      c.transport({ bpm: 94, get: () => ({ pattern: now }) }); const only = (k) => { const p = blank(); p[k] = now[k]; c.play({ pattern: p, bpm: 94, loops: 2, onEnd: () => !c.dead && !lit && c.start() }); };
      const ask = c.add(c.ask({ id: 'role', concept: '악기', q: '이 비트에 없는 것은 무슨 일을 하는 소리일까요?', before: () => bars > 0 || (c.toast('한 마디를 끝까지 듣고 골라요'), false), options: [
        { t: '낮은 소리로 바닥을 잡는 소리', why: '‘쿵’만 들려줄게요. 낮은 소리는 이 비트에 있어요.', act: () => only('kick') }, { t: '둘째 박과 넷째 박을 세게 치는 소리', why: '‘딱’만 들려줄게요. 둘째 박과 넷째 박의 센 소리는 이 비트에 있어요.', act: () => only('snare') }, { t: '박을 고르게 나누는 소리', ok: true, why: '‘츠’가 빠졌어요. ‘츠’를 넣은 비트와 번갈아 들어 보세요. 박 사이가 눈금처럼 고르게 채워져요.' } ],
      done: () => { lit = true; stage.ring(); c.light('lit'); const draw = (s) => stage.pattern(s === 1 ? full : now, { ghost: full }); sw = swap(c, { names: ['처음 비트', '‘츠’를 넣은 비트'], bpm: 94, pats: () => [now, full], onside: draw }); ask.before(sw.el); draw(-1); if (c.audio.playing) c.start({ at: 'step' }); c.say('박을 나누는 눈금이 없었어요', '흐린 자리가 빠져 있던 ‘츠’의 자리예요.'); g.ok('q'); } }));
    } },

    { id: 'same', name: '두 비트의 같은 점', qs: ['check-2.same@백비트'], enter(c) {
      const { stage } = c, R = { a: { bpm: 104, p: P({ kick: [0, 6, 8], snare: [4, 12], closedHat: E8 }) }, b: { bpm: 124, p: P({ kick: [0, 4, 8, 12], clap: [4, 12], openHat: OFF }) } }; let lit = false, only = null, spot = null;
      night(c); c.say('두 비트에서 똑같은 것은 무엇일까요?', '(가)는 록에서, (나)는 하우스에서 자주 쓰는 꼴이에요. 번갈아 들어 보세요.'); const g = c.goals([['two', '(가)와 (나)를 모두 들어요'], ['q', '똑같은 것을 골라요']]);
      const draw = (k) => { if (!lit) return; stage.pattern(R[k].p); spot(two(R[k].p)); }, cut = (p) => (only ? Object.fromEntries(Object.keys(p).map((k) => [k, only.includes(k) ? p[k] : p[k].map(() => 0)])) : p);
      const cmp = c.compare([['a', '(가)', '록'], ['b', '(나)', '하우스']].map(([key, t, sub]) => ({ key, t, sub, need: 15, play: () => ({ pattern: cut(R[key].p), bpm: R[key].bpm }) })), { need: () => { g.ok('two'); c.add(ask); }, onpick: draw }); c.add(cmp.el); const leave = (l) => { only = l; c.audio.stop(); cmp.pick('a'); };
      const ask = c.ask({ id: 'same', concept: '백비트', q: '(가)와 (나)에서 똑같은 것은?', options: [{ t: '둘째 박과 넷째 박의 센 소리', ok: true, why: '(가)는 ‘딱’, (나)는 ‘짝’이지만 자리가 같아요. ‘쿵’과 빠르기가 달라도 백비트는 그대로예요.' }, { t: '‘쿵’이 나오는 자리', why: '‘쿵’만 남겼어요. (가)와 (나)를 번갈아 눌러 보세요. (나)의 ‘쿵’은 큰 나사마다 나와요.', act: () => leave(['kick']) }, { t: '박이 뛰는 빠르기', why: '바늘이 한 바퀴 도는 데 걸리는 시간을 견줘 보세요. (나)가 조금 더 빨리 돌아요.' }], done: () => { lit = true; only = null; g.ok('two'); c.add(ask); g.ok('q'); stage.ring(); c.light('lit'); spot = marks(c); draw(cmp.cur || 'a'); if (c.audio.playing) { const k = cmp.cur; c.audio.stop(); cmp.pick(k || 'a'); } c.say('백비트는 그대로예요', '(가)와 (나)를 바꿔 보세요. 다른 소리는 달라지는데, 동그라미 친 둘째 박과 넷째 박에는 늘 센 소리가 있어요.'); } });
    } },
  ],
};
