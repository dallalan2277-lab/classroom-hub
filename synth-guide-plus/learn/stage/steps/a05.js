// 5단계 '되풀이해 흔드는 LFO': 1 손으로 사이렌 → 2 LFO에 맡기기 → 3 같은 흔들림을 다른 곳에 → 4 무엇을 흔들었을까(세 문항)
import { FILMS, K, ORDERS, QUESTIONS, SOUNDS, placeText, tone } from '../../curriculum.js';
import { PAL, clamp, ease } from '../art.js';
import { lights } from '../lights.js';
import { question, series } from '../quiz.js';
import { words } from '../parts.js';

const RATE = K.rate, DEPTH = K.vib, PITCH = K.pitch;
const SWEEP = 4, N = 256;                         // 가로 한 바퀴의 초, 지나온 길을 적는 칸 수
const tags = who => [['base', '원래 음높이'], ['hand', who]];
const PLACES = [['pitch', '음높이', 'shakePitch'], ['filter', '필터', 'shakeFilter'], ['level', '음량', 'shakeLevel']];
const SAID = { pitch: '음이 올라갔다 내려갔다 해요', filter: '음색이 어두워졌다 밝아졌다 해요', level: '소리가 커졌다 작아졌다 해요' };
// 반음 ↔ 화면 높이(좁은 떨림도 보이고 넓은 사이렌도 화면을 넘지 않게)
const ypitch = st => .84 * Math.tanh(st / 15), stpitch = y => 15 * Math.atanh(clamp(y / .84, -.985, .985));
const FAINT = [1, .9, .9];

export default kit => {
  const { sound, KEY } = kit, L = lights(kit), did = () => kit.A.did;
  let where = .5;                                 // LFO가 있는 가로 자리(통과한 순간의 빛이 여기서 퍼진다)

  const answer = i => kit.port.order('place')[i], NAME = Object.fromEntries(PLACES.map(([k, name]) => [k, name]));
  const patchOf = k => SOUNDS['guess' + k[0].toUpperCase() + k.slice(1)];
  const hidden = ['L2', 'L3', 'L4'].map((id, i) => {
    const q = question(kit, {
      id, ...QUESTIONS[id], get answer() { return answer(i); }, get right() { return placeText.right[answer(i)]; }, get reveal() { return placeText.reveal[answer(i)]; },
      need: () => kit.left(id).length ? '가린 소리 먼저 듣기' : '', ask: '흔들린 곳 고르기',
      after: () => { if (q.over()) kit.inTurn([() => kit.hear(id, patchOf(answer(i)))]); else { kit.A.heard[id] = false; kit.sync(); } }
    });
    return q;
  });
  const guess = series(kit, 'guess', hidden), nowId = () => guess.now().q.id, truth = () => answer(guess.at());
  const ups = () => did().ups ?? 0;

  const scenes = [{
    wide: true, layout: 'one', deaf: true, title: '손으로 사이렌 소리를 내 보세요', guide: '손잡이를 잡고 천천히 왼쪽 끝, 오른쪽 끝으로 되풀이해 움직여 보세요. 반음은 피아노에서 바로 옆 건반까지의 높이 차이예요.',
    whyAsk: 'LFO는 무엇일까요?', why: '이 일을 대신 해 주는 부분이 LFO예요. ‘느린 발진기’라는 뜻의 영어 Low Frequency Oscillator를 줄인 이름이에요. 귀에 들리지 않을 만큼 느리게 떨리면서 다른 값을 흔들어요.',
    start: tone({ cut: 3000 }), dials: ['pitch'], tags: tags('지금 음높이'), keys: () => [KEY.home],
    turned(param, v) { if (!sound.held) return; const side = v > 4 ? 1 : v < -4 ? -1 : 0; if (side && side !== did().side) { if (did().side) did().ups = ups() + 1; did().side = side; } },
    todo: () => ups() >= 5 ? '' : `왔다 갔다 ${Math.floor(ups() / 2)}/3`
  }, {
    wide: true, layout: 'two', title: '이번에는 LFO에 맡겨 보세요', guide: 'LFO가 음높이를 흔들어요. 목표 사이렌을 듣고, LFO 빠르기와 LFO 폭(흔드는 폭)을 맞춰 보세요.',
    why: 'LFO는 스스로 소리를 내지 않아요. 음높이 값을 되풀이해 올리고 내릴 뿐이에요. 그래서 폭이 0이면 소리가 그대로예요.',
    start: tone({ cut: 3000, rate: 2.5, vib: 0 }), clean: true, dials: ['rate', 'depth'], grips: ['depth'], tags: tags('LFO'), check: 'L1', goal: { patch: SOUNDS.siren }, wait: 3700, song: FILMS.riser,
    hints: ['LFO 폭이 0이면 아무것도 흔들리지 않아요. 폭부터 넓혀 보세요.', '목표 사이렌이 한 번 올라갔다 내려오는 동안 천천히 숫자를 세어 보세요. 내 소리는 더 빠른가요?', '빠르기는 1초에 1번보다 조금 느리게, 폭은 위아래 7반음쯤으로 맞춰 보세요.'],
    keys: () => [KEY.goal, KEY.once, KEY.home], spots: () => [kit.goalSpot()], ...kit.checkpoint, won: () => { kit.art.burst(where); }
  }, {
    wide: true, layout: 'words', title: '같은 흔들림을 다른 곳에 이어 보세요', guide: '빠르기는 모두 1초에 3번이에요. LFO가 흔드는 곳만 바꿔 들어 보세요.',
    whyAsk: '이름 알아보기', why: '음높이를 앞에서 들은 것보다 좁고 빠르게 흔들면 비브라토, 음량을 흔들면 트레몰로라고 해요. 같은 LFO도 음높이, 필터, 음량 가운데 어디에 잇느냐에 따라 다른 소리가 돼요.',
    start: tone({ cut: 3000 }), deck: () => [words('')], lcd: () => SAID[did().place] ?? 'LFO를 어디에 이을까요?', tags: tags('LFO').slice(0, 1),
    keys: () => PLACES.map(([k, name, patch]) => ({
      label: name, icon: 'play', on: () => kit.refOn(k), seen: () => !kit.left(k).length, need: () => !!kit.left(k).length, tap: () => { did().place = k; kit.hear(k, SOUNDS[patch]); kit.sync(); }
    })),
    todo: () => { const k = PLACES.find(([k]) => kit.left(k).length); return k ? k[1] + '에 이어 듣기' : ''; }, song: FILMS.wobble
  }, {
    wide: true, layout: 'ask', asks: ['L2', 'L3', 'L4'], title: 'LFO는 무엇을 흔들고 있을까요?', guide: '이번에는 다른 파형이에요. 음이 바뀌나요, 음색이 바뀌나요, 크기가 바뀌나요? 같은 답이 두 번 나올 수도 있어요.', replay: true, start: tone({ cut: 3000 }),
    deck: () => [words('')], lcd: () => `${guess.at() + 1}/3 ` + (guess.over() ? `LFO가 ${NAME[truth()]}${truth() === 'level' ? '을' : '를'} 흔들었어요` : kit.left(nowId()).length ? '가린 소리를 들어 보세요' : 'LFO가 흔든 곳은 어디일까요?'),
    hints: ['소리를 따라 불러 보세요. 내 목소리가 오르내리면 음높이가 흔들린 거예요.', '높이가 그대로라면, 소리가 먹먹해졌다 밝아지는지, 그냥 작아졌다 커지는지 들어 보세요.'], aidOff: guess.over,
    way: { icon: 'undo', label: '앞 화면에서 다시 견주기', on: () => !guess.over() && guess.now().state().tries > 0, run: () => kit.show(2) },
    keys: guess.keys, todo: guess.todo, done: guess.done, next: () => guess.last() ? null : { label: '다음 소리', run: guess.step },
    spots: () => [{
      at: 'v0', kind: 'veil plain', solo: false, letter: '?', big: '', small: '', gone: () => guess.over(), say: () => `가린 소리 ${guess.at() + 1} 듣기`, covered: () => true,
      seen: () => !kit.left(nowId()).length, on: () => kit.refOn(nowId()), tap: () => kit.hear(nowId(), patchOf(truth()), { veil: true })
    }]
  }];

  // ------------------------------------------------------------ 빛: 음높이가 지나간 길
  // 제자리에 적으며 덮어쓴다(길이 흐르면 빠른 떨림에서 화면이 깜빡인다).
  function lightOf(art) {
    const path = new Float32Array(N);
    let from = 0, began = -1e9, who = null, id = -1, t = 0, phase = 0, laps = 0, lap = 0, head = 1, swing = 0, sung = '', x = null, join = 0;
    function reset() { who = kit.A; path.fill(0); id = -1; t = phase = laps = lap = swing = join = 0; head = 1; sung = ''; x = null; }
    // 울리는 동안: 지난 프레임부터 지금까지 지나온 칸을 채운다.
    function write(snd) {
      const fresh = id !== snd.id;
      // 0.6초 안에 다시 누르면 처음 자리로 돌아가지 않고 하던 자리에서 이어 적는다(왼쪽 끝이 번쩍이지 않게).
      if (id !== snd.id) { const at = performance.now(); from = at - began < 600 ? t % SWEEP : 0; began = at; id = snd.id; t = from; phase = 0; lap = ++laps > 1 ? 1 : 0; }
      const bin = SWEEP / (N - 1), now = snd.t + from;
      // 아직 울리지 않은 오른쪽에 앞 소리의 길이 남지 않게, 이 소리가 갈 길을 미리 깐다.
      if (fresh && snd.src === 'ref') for (let b = Math.floor(t / bin) + 1; b < N; b++) path[b] = ypitch(snd.patch[PITCH] + snd.deep * Math.sin((b * bin - t) * snd.rate * 2 * Math.PI));
      for (let b = Math.floor(t / bin) + 1; b * bin <= now; b++) path[b % (N - 1)] = ypitch(snd.patch[PITCH] + snd.deep * Math.sin((phase + (b * bin - t) * snd.rate) * 2 * Math.PI));
      if (now > t) { phase += (now - t) * snd.rate; t = now; }
      if (t >= SWEEP) lap = 1;
      path[N - 1] = path[N - 2]; head = t % SWEEP / SWEEP; swing = Math.sin(phase * 2 * Math.PI); sung = snd.rate + '|' + snd.deep + '|' + snd.patch[PITCH];
    }
    // 쉬는 동안: 손잡이가 정한 길을 미리 보인다.
    function plan(snd) {
      const tau = sung === snd.rate + '|' + snd.deep + '|' + snd.patch[PITCH] ? .16 : .07;
      for (let i = 0; i < N; i++) path[i] = ease(path[i], ypitch(snd.patch[PITCH] + snd.deep * Math.sin(i / (N - 1) * SWEEP * snd.rate * 2 * Math.PI)), art.dt, tau);
      head = 1; lap = 0;
    }
    return (view, snd) => {
      if (who !== kit.A) reset();
      const now = L.heard(snd), quiz = view.step === 3, shown = quiz ? guess.over() ? truth() : '' : view.step === 2 ? did().place : 'pitch';
      if (view.step === 1 && !kit.won('L1') && (now === 'B' || view.wait === 'B')) return L.ear(view, snd, 'B', 'coral');
      if (!shown) return quiz ? { back: L.back('coral', snd), veils: [art.circle(1, 0, { on: now === nowId(), wait: view.wait === nowId(), colors: PAL.coral, r: .7 })] } : { back: L.back('coral', snd) };
      // 필터나 음량이 흔들리는 소리는 장막으로 보인다: 필터는 윗줄이 사라졌다 나타나고, 음량은 물결 전체가 커졌다 작아진다.
      if (shown !== 'pitch') return L.mine(shown === 'level' ? { ...snd, cutoff: Math.max(snd.cutoff, 2500) } : snd, 'coral', shown === 'filter' ? { carve: true, cold: .2 } : {});
      // 정해진 소리를 듣는 장면은 쉬는 동안에도 그 소리의 길을 보인다.
      const told = quiz ? SOUNDS.guessPitch : view.step === 2 ? SOUNDS.shakePitch : null;
      if (told && snd.src === 'idle') snd = { ...snd, rate: told[RATE], deep: told[DEPTH], patch: told };
      const g = art.g, live = snd.src !== 'idle', deep = snd.deep, off = snd.patch[PITCH];
      if (live) write(snd); else plan(snd);
      const reach = Math.max(.17, Math.abs(ypitch(deep))), wide = g.box.w > 560, side = g.box.x > g.W * .2, tie = Math.abs(deep) >= .3;
      // '자동 손'은 쉬는 자리와 지금 자리 사이를 순간이동하지 않고 미끄러져 옮겨 간다.
      const rest = g.box.w < 600 ? .68 : .80;
      if (live) x = head;
      join = ease(join, live ? 1 : 0, art.dt, live ? .10 : .22);
      const k = where = clamp(rest + ((x ?? rest) - rest) * join, .03, .97);

      art.after = () => {
        const s = art.sheets[3]; if (!s.shown) return;
        const at = (u, y) => { const q = art.sky.on(s.v, u, 0); return art.sky.clip(s.v, [q[0], y, q[2]]); };
        art.line([0, .25, .5, .75, 1].map(u => at(u, 0)), 1, .42, [.9, .8, .9], { glow: 0 });
        art.at.base = art.px(...at(wide ? 0 : .02, 0)); art.at.base[0] = wide ? g.box.x + (side ? .2 : .1) * art.rem : Math.max(art.at.base[0], g.box.x + .1 * art.rem);
        const trail = (a, b, power) => {
          const n = Math.round((b - a) * (N - 1)), from = Math.round(a * (N - 1));
          if (n > 2) art.line(Array.from({ length: n + 1 }, (_, i) => at(a + i / (N - 1), path[Math.min(N - 1, from + i)])), 1.7, power, [1, .84, .88]);
        };
        trail(0, Math.max(0, Math.min(1, head) - .004), live ? .9 : .62);
        if (lap && head < .9) trail(head + .06, 1, .28);

        // 움직이는 폭의 눈금: 폭을 배우는 장면부터 곧은 자로 보인다.
        const hand = at(k, deep ? swing * reach * join : ypitch(off)), mx = at(.93, 0)[0], mark = y => [mx, at(.93, y)[1]], top = mark(reach), low = mark(-reach);
        if (view.step === 1) {
          art.line([low, mark(0), top], 1.4, .75, FAINT, { glow: 0 });
          if (tie) art.line([hand, mark(swing * reach * join)], 1, .3, FAINT, { glow: 0 });
          for (const q of [top, low]) art.line([[mx - 12 / g.W, q[1]], [mx + 12 / g.W, q[1]]], 1.6, .8, FAINT, { glow: 0 });
        }
        art.line(Array.from({ length: 29 }, (_, i) => { const a = i / 28 * 2 * Math.PI; return [hand[0] + Math.cos(a) * 26 / g.W, hand[1] + Math.sin(a) * 26 / g.H]; }), 2, .95, [1, 1, 1]);
        const floor = g.box.y + g.box.h, down = art.px(...at(k, Math.min(-reach, ypitch(off) - .12))), foot = hand[1] - 30 / g.H, stem = [hand[0], 1 - 2 * Math.min(down[1] + 10, floor - 26) / g.H];
        if (foot - stem[1] > .02) art.line([[hand[0], foot], stem], 1, .42, FAINT, { glow: 0 });
        art.sparks.push({ at: hand, size: tie ? 6 : 3.4, color: [1, 1, 1], power: tie && live ? 1 : .7 });

        art.at.hand = [down[0], Math.min(down[1], floor - (g.W < 1600 ? 2.6 : 3.4) * art.rem)];
        art.at.top = art.px(...top);
        art.unit = Math.abs(art.px(...at(k, 1))[1] - art.px(...at(k, 0))[1]);
      };

      const loud = live ? art.L : 0;
      return {
        back: art.sky0('coral', .5, -.6, .72 + .45 * art.slow),
        sheets: [null, null, null, {
          kind: 2, ...art.P(!wide ? 0 : side ? .16 : .11, -.14), scale: g.hh, yaw: 0, sway: 0, tilt: .06, width: (!wide ? 1.97 : side ? 1.64 : 1.74) * g.A, ripple: art.rip?.burst ? art.rip : null,
          tall: .30, depth: .4, foldZ: .12, foldY: .012, thin: .62, fadeL: .015, fadeR: .015, cutoff: 3600, level: .5 + .5 * loud, bright: live ? .80 + .34 * loud : .66, fill: live ? .9 + .9 * loud : .8,
          hist: path, head, fresh: live && snd.gate ? 1 : 0, old: .72, lap: live ? lap : 1, colors: PAL.coral
        }]
      };
    };
  }

  return {
    color: 'coral', scenes, light: lightOf(kit.art),
    dials: {
      pitch: { param: PITCH, label: '음높이', graph: 'slope', min: -12, max: 12, ends: ['낮게', '높게'], text: v => Math.abs(v) < .5 ? '원래 음' : `${Math.abs(Math.round(v))}반음 ${v > 0 ? '위' : '아래'}` },
      rate: { param: RATE, label: 'LFO 빠르기', graph: 'rate', min: .1, max: 20, log: true, ends: ['느리게', '빠르게'], text: v => `1초에 ${v < 10 ? v.toFixed(1) : Math.round(v)}번` },
      depth: { param: DEPTH, label: 'LFO 폭', graph: 'depth', min: 0, max: 24, pow: 1.4, ends: ['그대로', '넓게'], text: v => v < .05 ? '0반음' : `위아래 ${v < 10 ? v.toFixed(1) : Math.round(v)}반음` }
    },
    grips: {
      depth: { at: 'top', axis: 'y', param: DEPTH, words: ['넓게'], from: ypitch, to: (y0, dx, dy) => { const v = stpitch(Math.max(0, y0 - dy / kit.art.unit)); return v < 1 ? 0 : clamp(v, 0, 24); } }
    },
    stock: () => PLACES.map(([, , patch]) => SOUNDS[patch])
  };
};
