// 2단계 '떨림과 파형'(발진기): 1 떨림 횟수와 폭 → 2 떨림의 모양 → 3 한 음 속에 숨은 소리 → 4 가린 소리 맞히기(세 문항)
import { FILMS, K, LEVEL, ORDERS, PATTERNS, QUESTIONS, SOUNDS, only, tone, waveText } from '../../curriculum.js';
import { PAL } from '../art.js';
import { lights } from '../lights.js';
import { question, series } from '../quiz.js';
import { hertz, words } from '../parts.js';

const KINDS = ['saw', 'pulse', 'noise'], NAME = { saw: '톱니파', pulse: '사각파', noise: '잡음' };
const F0 = 196, times = st => F0 * 2 ** (st / 12);
const LENS = { saw: tone({ cut: 150, res: .97, level: .42 }), pulse: only('pulse', { cut: 150, res: .97, level: .3 }) };

export default kit => {
  const { sound, KEY } = kit, L = lights(kit), did = () => kit.A.did;
  const q3 = question(kit, { id: 'Q3', ...QUESTIONS.Q3, need: () => did().low && did().high ? did().small ? '' : '떨림 폭 바꿔 듣기' : did().low ? '떨림 횟수 끝까지 올리기' : '떨림 횟수 끝까지 내리기', ask: '음높이를 바꾼 것 고르기' });

  // 가락이 흐르는 동안 떨림의 모양만 바꾼다.
  const now = () => KINDS.find(k => sound.patch[K[k]] > .5) ?? 'saw';
  // 누르자마자가 아니라 그 모양으로 가락이 1.2초 울린 뒤에 들은 것으로 친다.
  let trying = '', timer = 0;
  const trial = () => !!trying && sound.grooving && now() === trying && !did()[trying];
  const shape = k => ({
    label: NAME[k], icon: 'play', press: true, on: () => sound.grooving && now() === k, seen: () => !!did()[k], need: () => !did()[k],
    tap: () => {
      if (trial() && trying === k) return;
      if (sound.grooving) sound.set(SOUNDS[k + 'Tune']); else kit.own(() => { sound.set(SOUNDS[k + 'Tune']); sound.groove(PATTERNS.today); });
      const here = kit.A; trying = k; clearTimeout(timer);
      timer = setTimeout(() => { if (kit.A === here && trial()) did()[k] = true; trying = ''; kit.sync(); }, 1200);
      kit.sync();
    }
  });

  // 돋보기: 차단 주파수를 배음 위에 놓으면 그 배음만 또렷해진다.
  const found = k => did()['found-' + k] ??= new Set();
  const near = hz => { const n = Math.round(hz / F0); return n > 0 && n < 13 && Math.abs(hz / F0 / n - 1) < .05 ? n : 0; };
  const lens = () => sound.patch[K.pulse] > .5 ? 'pulse' : 'saw';
  // 그 파형에 들어 있는 배음인지(사각파에는 짝수 배음이 없다). 끝까지 휙 밀지 않고 잠깐(0.4초) 머물러야 찾은 것으로 친다.
  const has = n => n > 0 && (lens() === 'saw' || n % 2 === 1);
  let spot = 0, dwell = 0;
  function seek(v) {
    const n = near(v), k = lens();
    if (n === spot) return;
    spot = n; clearTimeout(dwell);
    if (n > 1 && has(n)) dwell = setTimeout(() => { if (sound.held && lens() === k && near(sound.patch[K.cut]) === n) { found(k).add(n); kit.note(); kit.sync(); } }, 400);
  }
  // 숨은 소리를 찾았는데 너무 빨리 손을 뗐다.
  function missed() { const n = near(sound.patch[K.cut]); if (n > 1 && has(n) && !enough(lens()) && !found(lens()).has(n)) kit.note('info', '여기예요! 손을 떼지 말고 그 자리에서 잠깐 더 들어 보세요.'); }
  const enough = k => found(k).size >= 3;
  const swap = k => ({
    label: NAME[k] + '에서 찾기', choice: true, said: ', 지금', on: () => lens() === k, off: () => k === 'pulse' && !enough('saw') ? '톱니파에서 먼저 세 개를 찾아보세요.' : '', need: () => enough('saw') && lens() !== k && k === 'pulse',
    tap: () => { const cut = sound.patch[K.cut]; kit.load({ ...LENS[k], [K.cut]: cut }); spot = 0; for (const r of kit.rulers) r.put(r.at); kit.sync(); }
  });

  const texts = i => { const a = ORDERS.wave[0].length ? kit.port.order('wave')[i] : 'saw'; return { answer: a, right: waveText.right[a], reveal: waveText.reveal[a] }; };
  const hidden = ['W1', 'W2', 'W3'].map((id, i) => {
    const q = question(kit, {
      id, ...QUESTIONS[id], get answer() { return texts(i).answer; }, get right() { return texts(i).right; }, get reveal() { return texts(i).reveal; },
      need: () => kit.left(id).length ? '가운데 소리 먼저 듣기' : '', ask: '파형 고르기',
      after: () => { if (q.over()) kit.inTurn([() => kit.hear(id, SOUNDS[texts(i).answer])]); else { kit.A.heard[id] = false; kit.sync(); } }
    });
    return q;
  });
  const guess = series(kit, 'guess', hidden), id = () => guess.now().q.id, truth = () => texts(guess.at()).answer;
  const side = (k, at) => ({ at, kind: 'side', big: NAME[k], say: `${NAME[k]} 듣기`, on: () => kit.refOn('ref-' + k), tap: () => kit.hear('ref-' + k, SOUNDS[k]) });

  const scenes = [{
    wide: true, layout: 'dialask', deaf: true, asks: ['Q3'], title: '떨림이 빨라지면 소리가 어떻게 달라질까요?',
    guide: '흰 선은 0.08초 동안의 떨림이에요. 위아래로 클수록 떨림 폭이 크고, 같은 모양이 많이 되풀이될수록 떨림 횟수가 많아요.',
    whyAsk: '몇 번 떨려야 음으로 들릴까요?', why: '스피커가 떨리면 공기도 떨리고, 그 떨림이 귀에 닿아 소리로 들려요. 1초에 떨리는 횟수를 Hz(헤르츠)로 적어요. 20 Hz쯤보다 느리면 떨림이 하나씩 따로 들리고, 그보다 빠르면 이어져서 음으로 들려요.',
    start: tone({}), dials: ['count', 'width'], aim: () => did().low && did().high ? did().small ? '' : 'width' : 'count', group: '음높이를 바꾼 것은?', keys: q3.keys, todo: q3.todo,
    turned(param, v) { if (param === K.level) { if (Math.abs(v - LEVEL.saw) > .12) did().small = true; } else if (v < -40) did().low = true; else if (did().low && v > 17) did().high = true; },
    light(view, snd) { art.after = () => L.scope('blue', { seconds: .08, key: 'count', still: still.saw, gain: 2.1 }); return { back: L.back('blue', snd) }; }
  }, {
    wide: true, layout: 'one', title: '떨림의 모양을 바꿔 보세요', guide: '가락이 흐르는 동안 모양을 바꿔 보세요. 음과 빠르기는 그대로예요. 따라 부를 수 없는 소리도 하나 있어요.',
    why: '이 모양을 파형이라고 해요. 톱니파와 사각파는 같은 모양이 되풀이돼서 음높이가 들려요. 잡음은 되풀이되는 모양이 없어서 따라 부를 높이가 없어요.',
    start: SOUNDS.sawTune, deck: () => [words('')], lcd: () => !sound.grooving ? '모양을 하나 골라 보세요' : { saw: '톱니파: 꽉 차고 날카로운 느낌이 나요', pulse: '사각파: 텅 빈 느낌이 나요', noise: '잡음: 바람 소리 같아요' }[now()],
    keys: () => KINDS.map(shape), still: trial, job: () => trial() ? null : kit.keys.find(k => k.need()) ?? null,
    todo: () => { const k = KINDS.find(k => !did()[k]); return trial() ? '듣고 있어요' : k ? NAME[k] + ' 듣기' : ''; }, song: FILMS.game,
    light(view, snd) { art.after = () => L.scope('blue', { seconds: .02, key: 'shape', still: still[now()], gain: 2.1 }); return { back: L.back('blue', snd) }; }
  }, {
    layout: 'two', wide: true, title: '한 음 속에 숨은 소리를 찾아보세요', guide: '돋보기를 아주 천천히 옮겨 보세요. 숨어 있던 높은 소리가 또렷해지는 자리마다 손을 떼지 말고 잠깐 멈추세요.',
    whyAsk: '숨은 소리는 무엇일까요?', why: '음높이를 정하는 바탕 떨림과 함께, 그 2배, 3배, 4배로 떨리는 소리도 울리고 있었어요. 이것을 배음이라고 해요. 사각파에는 홀수 배음만 있어서 톱니파와 음색이 달라요.',
    start: LENS.saw, dials: ['lens'], grips: [], tags: [['lens', '돋보기']], keys: () => [swap('saw'), swap('pulse'), KEY.loop],
    turned: (param, v) => seek(v), played: () => { spot = 0; seek(sound.patch[K.cut]); }, letgo: missed, aim: () => lens() === 'saw' && enough('saw') ? '' : 'lens',
    todo: () => !enough('saw') ? `숨은 소리 찾기 ${found('saw').size}/3` : enough('pulse') ? '' : lens() === 'saw' ? '사각파에서도 찾기' : `숨은 소리 찾기 ${found('pulse').size}/3`,
    light(view, snd) {
      const out = L.mine(snd, 'blue', { yaw: -.1, tilt: .14, foldZ: .14, foldY: .1, carve: true, cold: .4 }), n = near(snd.cutoff);
      art.after = () => { const s = art.sheets[3]; if (!s.shown) return; art.ends(s); const y = Math.log2(Math.max(.8, snd.cutoff / F0)) / 5.3219 * 2 - 1; art.at.lens = art.px(...art.onSheet(s.v, .86, y)); art.line([art.onSheet(s.v, 0, y), art.onSheet(s.v, .5, y), art.onSheet(s.v, 1, y)], 1.4, has(n) ? 1 : .5, PAL.moon[2]); };
      return out;
    }
  }, {
    wide: true, layout: 'ask', asks: ['W1', 'W2', 'W3'], title: '가운데 소리는 어떤 파형일까요?', guide: '양옆 소리와 번갈아 들어 보세요. 같은 파형이 두 번 나올 수도 있어요.', replay: true, song: FILMS.layers, start: tone({}),
    deck: () => [words('')], lcd: () => `${guess.at() + 1}/3 ` + (guess.over() ? `이 소리는 ${NAME[truth()]}` : kit.left(id()).length ? '가운데 소리를 들어 보세요' : '어떤 파형으로 들리나요?'),
    hints: ['사각파는 텅 빈 느낌, 톱니파는 꽉 차고 날카로운 느낌이 나요.', '가운데 소리를 따라 불러 보세요. 따라 부를 높이가 없으면 잡음이에요.'], aidOff: guess.over,
    keys: guess.keys, todo: guess.todo, done: guess.done, next: () => guess.last() ? null : { label: '다음 소리', run: guess.step },
    spots: () => [side('pulse', 's0'), {
      at: () => guess.over() && art.at.s2 ? 's2' : 'v0', over: 'v0', kind: 'veil plain', letter: '?', big: () => guess.over() ? NAME[truth()] : '', say: () => guess.over() ? `${NAME[truth()]} 다시 듣기` : `가린 소리 ${guess.at() + 1} 듣기`,
      covered: () => !guess.over(), seen: () => !kit.left(id()).length, on: () => kit.refOn(id()), tap: () => kit.hear(id(), SOUNDS[truth()], { veil: !guess.over() })
    }, side('saw', 's1')],
    light(view, snd) {
      const g = art.g, now = L.heard(snd), open = guess.over(), k = truth(), wave = 5.15 / (g.A * g.hh), base = { tilt: .16, foldZ: .16, foldY: .22, weave: 2, cutoff: 9000, colors: PAL.blue };
      const pure = k => ({ saw: +(k === 'saw'), pulse: +(k === 'pulse'), noise: +(k === 'noise') });
      const ref = (k, i) => art.sing({ ...base, ...pure(k), ...art.P(i ? .74 : -.74, .1), scale: .6 * g.hh, yaw: i ? .22 : -.22, width: .74 * g.A, tall: .56, fadeL: .06, fadeR: .06, wave, share: .4, bright: .8 }, now === 'ref-' + k);
      const dust = k === 'noise' ? .2 : .06;
      art.after = () => art.sheets.forEach((s, i) => { if (s.shown && i < 3) art.at['s' + i] = [art.px(...art.onSheet(s.v, .5, 0))[0], g.box.y + g.box.h - .5 * art.rem]; });
      return {
        back: L.back('blue', snd),
        sheets: [ref('pulse', 0), ref('saw', 1), open ? art.sing({ ...base, ...pure(k), ...art.P(0, .1), scale: g.hh, yaw: -.1, width: .9 * g.A, tall: .6, foldY: .24, fadeL: dust, fadeR: dust, wave, climb: true }, now === id()) : null],
        veils: [art.circle(1, 0, { on: now === id(), wait: view.wait === id(), open, colors: PAL.blue, r: .78 })]
      };
    }
  }];

  // 소리가 쉬는 동안에도 떨림 선이 보이도록, 미리 만든 소리에서 한 조각을 가져온다.
  const still = {}, { art } = kit;
  for (const k of KINDS) kit.port.rendered(SOUNDS[k]).then(entry => { if (entry) still[k] = { x: entry.render.x, rate: entry.render.rate, at: Math.round(entry.render.rate * .6) }; });

  return {
    color: 'blue', scenes, grips: {},
    dials: {
      count: { param: K.pitch, label: '떨림 횟수', graph: 'rate', min: -48, max: 24, ends: ['느리게', '빠르게'], text: v => `1초에 ${Math.round(times(v))}번` },
      width: { param: K.level, label: '떨림 폭', graph: 'amount', shape: 'saw', min: .04, max: .6, ends: ['좁게', '넓게'], text: v => Math.round(v / .6 * 100) + '%' },
      lens: { param: K.cut, label: '돋보기', graph: 'rate', min: 150, max: 1800, log: true, ends: ['낮은 소리', '높은 소리'], text: v => { const n = near(v); return !n ? hertz(v) : n === 1 ? '바탕 떨림' : has(n) ? `바탕 떨림의 ${n}배` : `${n}배 떨림은 없어요`; } }
    },
    stock: () => KINDS.map(k => SOUNDS[k])
  };
};
