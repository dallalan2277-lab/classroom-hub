import { P } from '../inst.js';
import { svgEl } from '../stage.js';
const seq = (a, b, d) => Array.from({ length: Math.ceil((b - a) / d) }, (_, i) => a + i * d);

export default {
  check: 1, id: 'check-1', title: '1차시 확인', minutes: 3, goal: '박·템포·박자를 처음 듣는 비트에서 찾아요', motif: { n: 12, p: { kick: [0], clap: [8], closedHat: [2, 6, 10] } },
  tip: '<b>3분.</b> 처음 듣는 비트 세 가지예요. 북을 가렸으니 고르기 전에 발로 박을 밟아 보게 해 주세요. 처음 고른 답이 따로 기록돼요. 틀린 학생이 많은 물음은 불이 켜진 북을 칠판에 띄워 놓고 함께 세어 보세요.',
  scenes: [
    { id: 'still', name: '조용한 마디', qs: ['check-1.still@박'], enter(c) {
      const { stage } = c, one = { kick: [0, 3, 8], clap: [4, 12], openHat: [6, 14] }, beat = P(one, 32), tap = P({ ...one, rim: [16, 20, 24, 28] }, 32); let pat = beat, lit = false;
      c.dark(['openHat', 'clap', 'kick']); c.say('드럼이 한 마디를 쉬어요', '한 마디는 치고, 한 마디는 쉬어요. 쉬는 동안에도 속으로 박을 세어 보세요.'); const g = c.goals([['q', '듣기를 누르고, 조용한 동안 지나간 박을 세어요']]);
      c.transport({ bpm: 100, get: () => ({ getPattern: () => pat, steps: 32 }) }); let rests = 0; c.beats.add((ev) => { if (ev.step === 31) rests++; });
      c.onbeat = (ev) => { if (lit && ev.step > 15 && ev.step % 4 === 0) { const p = stage.at(ev.step - 16, .76); c.pop(String((ev.step - 16) / 4 + 1), p.x, p.y, { size: .26 }); } };
      const help = () => { pat = tap; if (!c.audio.playing) c.start(); };
      const ask = c.add(c.ask({ id: 'still', concept: '박', wide: true, q: '드럼이 쉬는 동안 박은 몇 번 지나갔나요?', before: () => rests > 0 || (c.toast('조용한 마디가 끝날 때까지 듣고 골라요'), false), options: [
        { t: '한 번도 없다', why: '조용한 마디에 ‘탁’ 소리로 박을 넣었어요. 다시 듣고 세어 보세요.', act: help }, { t: '두 번', why: '조용한 마디에 ‘탁’ 소리로 박을 넣었어요. 드럼이 돌아올 때까지 ‘탁’을 세어 보세요.', act: help }, { t: '네 번', ok: true, why: '드럼은 쉬어도 박은 같은 간격으로 네 번 지나가요. 북에서 쉬는 마디의 박을 세어 보세요.' } ],
      done: () => { lit = true; pat = beat; stage.ring(); c.light('lit'); stage.pattern(P(one)); stage.ball({ group: 4 }); c.say('쉬는 마디에도 박은 네 번 가요', '소리는 멈췄지만 공은 그대로 떨어져요.'); g.ok('q'); } })); ask.classList.add('ck-3');
    } },

    { id: 'fast', name: '빠른 쪽', qs: ['check-1.fast@템포'], enter(c) { // 가: 박은 느리고 촘촘하다. 나: 박은 빠르고 성기다. 두 줄의 길이는 똑같이 약 3초
      const { stage } = c, A = { p: P({ kick: [0, 8], snare: [4, 12], closedHat: seq(0, 16, 1) }), steps: 16, bpm: 74 }, B = { p: P({ kick: [0, 8, 16], snare: [4, 12, 20], closedHat: seq(0, 24, 4) }, 24), steps: 24, bpm: 111 }, R = { a: A, b: B };
      c.dark(); c.say('박이 더 빠른 쪽은 어디일까요?', '(가)와 (나)를 듣고, 발로 박을 밟아 보세요.'); const g = c.goals([['two', '(가)와 (나)를 모두 들어요'], ['q', '박이 더 빠른 쪽을 골라요']]);
      const cmp = c.add(c.compare([['a', '(가)'], ['b', '(나)']].map(([key, t]) => ({ key, t, need: 8, play: () => ({ pattern: R[key].p, steps: R[key].steps, bpm: R[key].bpm }) })), { need: () => { g.ok('two'); c.add(ask); } }).el);
      const ask = c.ask({ id: 'fast', concept: '템포', wide: true, q: '박이 더 빠르게 뛰는 것은?', options: [{ t: '(가)', why: '(가)는 ‘츠’가 촘촘해요. ‘츠’ 말고 ‘쿵’과 ‘딱’이 번갈아 나오는 간격을 발로 밟아 보세요.' }, { t: '(나)', ok: true, why: '(가)는 한 박을 넷으로 잘게 나눴을 뿐이에요. 같은 3초 동안 (가)는 4박, (나)는 6박이 지나가요.' }, { t: '똑같다', why: '번갈아 들으며 ‘쿵’과 ‘딱’에만 발을 맞춰 보세요. 발이 더 바빠지는 쪽이 있어요.' }], done: () => { g.ok('two'); c.add(ask); g.ok('q'); open(); } });
      ask.classList.add('ck-3'); const open = () => { stage.free(); c.light('lit'); const row = { a: .42, b: -.34 }, lay = stage.layer();
        const draw = () => { const w = Math.min(1.12, stage.w / stage.U / 2 - .16), x = (k, s) => -w + .07 + (2 * w - .07) * s / R[k].steps; lay.replaceChildren(); for (const k of ['a', 'b']) { const y = row[k], L = stage.px(-w, y), Z = stage.px(w, y); svgEl('line', { x1: L[0], x2: Z[0], y1: L[1], y2: Z[1], class: 'ck-line' }, lay); svgEl('text', { x: L[0], y: stage.px(0, y + .27)[1], class: 'ck-t', 'font-size': Math.max(16, stage.U * .085) }, lay, k === 'a' ? '(가) 74 BPM, 4박' : '(나) 111 BPM, 6박'); }
          for (const k of ['a', 'b']) for (let s = 0; s < R[k].steps; s++) { if (s % 4 === 0) stage.grains.put(`${k}b${s}`, { x: x(k, s), y: row[k], s: .062, a: 1, color: '#23262E', shape: 'disc' }); if (R[k].p.closedHat[s]) stage.grains.put(`${k}h${s}`, { x: x(k, s), y: row[k] - .17, s: .045, a: 1, color: c.INST.closedHat.color, shape: 'tick' }); } }; stage.onfit = draw; draw();
        c.onbeat = (ev, t) => { const k = (ev.tag || '').slice(4); if (!R[k]) return; if (ev.step % 4 === 0) stage.grains.hit(`${k}b${ev.step}`, .8, t); if (R[k].p.closedHat[ev.step]) stage.grains.hit(`${k}h${ev.step}`, .5, t); };
        c.say('촘촘한 것과 빠른 것은 달라요', '검은 가루가 박, 파란 가루가 ‘츠’예요. 두 줄은 똑같이 약 3초예요. 박 사이가 좁은 쪽이 빠른 쪽이에요.'); };
    } },

    { id: 'three', name: '3박자 찾기', qs: ['check-1.three@박자'], enter(c) { // 두 비트 모두 ‘짝’이 셋째 박에 있어서, 다음 ‘쿵’이 언제 오는지 끝까지 세어야 안다
      const { stage } = c, R = { a: { n: 16, m: 4, p: P({ kick: [0], clap: [8], closedHat: seq(0, 16, 2) }) }, b: { n: 12, m: 3, p: P({ kick: [0], clap: [8], closedHat: seq(0, 12, 2) }, 12) } }; let lit = false, pulse = false;
      c.dark(['closedHat', 'clap', 'kick']); c.say('3박자는 어느 쪽일까요?', '빠르기도 소리도 같아요. ‘쿵’에서 “하나”를 세기 시작해, 다음 ‘쿵’까지 몇 박인지 세어 보세요.'); const g = c.goals([['two', '(가)와 (나)를 모두 들어요'], ['q', '3박자로 묶인 쪽을 골라요']]);
      const draw = (k) => { if (!lit) return; if (stage.steps !== R[k].n || stage.mode !== 'ring') stage.ring({ steps: R[k].n }); stage.pattern(R[k].p); stage.ball({ group: R[k].m }); };
      const cmp = c.compare([['a', '(가)'], ['b', '(나)']].map(([key, t]) => ({ key, t, need: 14, play: () => ({ pattern: R[key].p, steps: R[key].n, beatsPerBar: R[key].m, bpm: 116, pulse }) })), { need: () => { g.ok('two'); c.add(ask); }, onpick: draw }); c.add(cmp.el);
      const ask = c.ask({ id: 'three', concept: '박자', wide: true, q: '3박자로 묶인 것은?', options: [{ t: '(가)', why: '박 소리를 같이 켰어요. 높은 ‘딸깍’에서 “하나”를 세면, 다음 높은 ‘딸깍’까지 몇 박인가요?', act: () => { pulse = true; c.audio.stop(); cmp.pick('a'); } }, { t: '(나)', ok: true, why: '(나)는 세 박마다, (가)는 네 박마다 ‘쿵’이 돌아와요. 셋째 박 ‘짝’까지는 똑같고, 그다음이 달라요.' }], done: () => { lit = true; pulse = false; g.ok('two'); c.add(ask); g.ok('q'); stage.ring({ steps: 12 }); c.light('lit'); draw('b'); if (c.audio.playing) { c.audio.stop(); cmp.pick('b'); } c.say('(나)는 큰 나사가 세 개예요', '(가)를 누르면 북이 네 박짜리로 바뀌어요. 두 북을 견줘 보세요.'); } });
    } },
  ],
};
