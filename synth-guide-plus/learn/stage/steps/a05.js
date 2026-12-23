// '움직임'(a05): 1 빠르기만 돌려 보기(폭이 0이라 그대로다) → 2 사이렌 만들기(확인하기) → 3 정리
import { PARAM_LABELS } from '../../curriculum.js';
import { PAL, clamp, ease } from '../art.js';

const RATE = 'lfo_frequency', DEPTH = 'oscillator_pitch_offset_lfo_amount';
const SWEEP = 4, N = 256;                         // 가로 한 바퀴의 초, 지나온 길을 적는 칸 수
const TAGS = [['base', '원래 음높이'], ['hand', '자동 손']];
// 반음 ↔ 화면 높이(좁은 떨림도 보이고 넓은 사이렌도 화면을 넘지 않게)
const ypitch = st => .84 * Math.tanh(st / 15), stpitch = y => 15 * Math.atanh(clamp(y / .84, -.985, .985));
const FAINT = [1, .9, .9];

export default (kit, STEP) => {
  const { sound, note, sync, KEY } = kit;
  let where = .5;                                 // '자동 손'이 있는 가로 자리(통과한 순간의 빛이 여기서 퍼진다)

  // 1장면은 폭이 0일 때의 일이다. 나중에 돌아와도 폭을 잠시 0으로 두고, 나갈 때 만들던 값을 되돌린다.
  const flat = () => { const v = sound.patch[DEPTH]; if (v > 0) { kit.A.kept = v; kit.load({ ...sound.patch, [DEPTH]: 0 }); } };
  const back = () => { const v = kit.A.kept; if (v) { kit.A.kept = null; kit.load({ ...sound.patch, [DEPTH]: v }); } };

  const scenes = [{
    wide: true, layout: 'dialask', title: '빠르기만 먼저 돌려 보세요', guide: [STEP.cards[0].text, STEP.cards[1].text], dials: ['rate'], tags: TAGS, deaf: true, intro: flat,
    turned: () => { if (sound.held) { kit.A.moved = true; kit.A.miss = false; } },
    keys: () => [KEY.loop, ...[['yes', '소리가 달라졌어요'], ['no', '소리는 그대로예요']].map(([value, label]) => ({
      label, choice: true, on: () => value === 'no' && kit.A.told, miss: () => value === 'yes' && kit.A.miss,
      off: () => kit.A.told || value === 'yes' && kit.A.miss ? 'done' : kit.A.moved ? '' : kit.A.miss ? '빠르기를 다시 돌려 들어 보세요' : '먼저 빠르기를 돌려 보세요',
      tap: () => {
        if (value === 'no') { kit.A.told = true; note('info', STEP.feedback.siren_none, '맞음: '); }
        else { kit.A.miss = true; kit.A.moved = false; note('no', '다시 들어 보세요. 빠르기를 양 끝으로 옮겨도 소리가 달라지나요?', '아직: '); }
        sync();
      }
    }))],
    todo: () => kit.A.told ? '' : kit.A.moved ? '소리가 달라졌나요?' : kit.A.miss ? '빠르기 다시 돌려 듣기' : '빠르기 돌려 듣기', next: { label: '폭 올려 보기' }
  }, {
    wide: true, layout: 'two', title: '사이렌을 만들어 보세요', guide: STEP.cards[2].text, dials: ['rate', 'depth'], grips: ['depth'], tags: TAGS, hints: STEP.hints, intro: back,
    keys: () => [KEY.once, KEY.loop, KEY.home], ...kit.checkpoint
  }, {
    // 정리 제목은 뜻이 이어지는 말끼리만 줄을 바꾼다.
    title: ['LFO는 다른 손잡이를', '저절로 되풀이해 움직이는', '자동 손이에요.'], small: true, layout: 'two', dials: ['rate', 'depth'], grips: ['depth'], tags: TAGS,
    guide: [STEP.principle.split('\n')[0].replace(/^.*?요\.\s*/, ''), STEP.feedback.explore], intro: () => { back(); note('music', STEP.principle.split('\n')[1]); },
    keys: () => [KEY.once, KEY.loop, KEY.home], todo: () => '', next: { label: '다음 단계', run: kit.finish }
  }];

  // ------------------------------------------------------------ 빛: 음높이가 지나간 길
  // 제자리에 적으며 덮어쓴다(길이 흐르면 빠른 떨림에서 화면이 깜빡인다).
  function light(art) {
    const path = new Float32Array(N);
    let from = 0, began = -1e9, who = null, id = -1, t = 0, phase = 0, laps = 0, lap = 0, head = 1, swing = 0, sung = '', x = null, join = 0;
    function reset() { who = kit.A; path.fill(0); id = -1; t = phase = laps = lap = swing = join = 0; head = 1; sung = ''; x = null; }
    // 울리는 동안: 지난 프레임부터 지금까지 지나온 칸을 채운다.
    function write(snd) {
      // 0.6초 안에 다시 누르면 처음 자리로 돌아가지 않고 하던 자리에서 이어 적는다(왼쪽 끝이 번쩍이지 않게).
      if (id !== snd.id) { const at = performance.now(); from = at - began < 600 ? t % SWEEP : 0; began = at; id = snd.id; t = from; phase = 0; lap = ++laps > 1 ? 1 : 0; }
      const bin = SWEEP / (N - 1), now = snd.t + from;
      for (let b = Math.floor(t / bin) + 1; b * bin <= now; b++) path[b % (N - 1)] = ypitch(snd.deep * Math.sin((phase + (b * bin - t) * snd.rate) * 2 * Math.PI));
      if (now > t) { phase += (now - t) * snd.rate; t = now; }
      if (t >= SWEEP) lap = 1;
      path[N - 1] = path[N - 2]; head = t % SWEEP / SWEEP; swing = Math.sin(phase * 2 * Math.PI); sung = snd.rate + '|' + snd.deep;
    }
    // 쉬는 동안: 손잡이가 정한 길을 미리 보인다.
    function plan(snd) {
      const tau = sung === snd.rate + '|' + snd.deep ? .16 : .07;
      for (let i = 0; i < N; i++) path[i] = ease(path[i], ypitch(snd.deep * Math.sin(i / (N - 1) * SWEEP * snd.rate * 2 * Math.PI)), art.dt, tau);
      head = 1; lap = 0;
    }
    return (view, snd) => {
      if (who !== kit.A) reset();
      const g = art.g, live = snd.src !== 'idle', deep = snd.deep;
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
        const hand = at(k, swing * reach * join), mx = at(.93, 0)[0], mark = y => [mx, at(.93, y)[1]], top = mark(reach), low = mark(-reach);
        if (view.step > 0) {
          art.line([low, mark(0), top], 1.4, .75, FAINT, { glow: 0 });
          if (tie) art.line([hand, mark(swing * reach * join)], 1, .3, FAINT, { glow: 0 });
          for (const q of [top, low]) art.line([[mx - 12 / g.W, q[1]], [mx + 12 / g.W, q[1]]], 1.6, .8, FAINT, { glow: 0 });
        }
        art.line(Array.from({ length: 29 }, (_, i) => { const a = i / 28 * 2 * Math.PI; return [hand[0] + Math.cos(a) * 26 / g.W, hand[1] + Math.sin(a) * 26 / g.H]; }), 2, .95, [1, 1, 1]);
        const floor = g.box.y + g.box.h, down = art.px(...at(k, -reach)), foot = hand[1] - 30 / g.H, stem = [hand[0], 1 - 2 * Math.min(down[1] + 10, floor - 26) / g.H];
        if (foot - stem[1] > .02) art.line([[hand[0], foot], stem], 1, .42, FAINT, { glow: 0 });
        art.sparks.push({ at: hand, size: tie ? 6 : 3.4, color: [1, 1, 1], power: tie && live ? 1 : .7 });

        art.at.hand = [down[0], Math.min(down[1], floor - (g.W < 1600 ? 2.6 : 3.4) * art.rem)];
        art.at.top = art.px(...top);
        art.unit = Math.abs(art.px(...at(k, 1))[1] - art.px(...at(k, 0))[1]);
      };

      const L = live ? art.L : 0;
      return {
        back: art.sky0('coral', .5, -.6, .72 + .45 * art.slow),
        sheets: [null, null, null, {
          kind: 2, ...art.P(!wide ? 0 : side ? .16 : .11, -.14), scale: g.hh, yaw: 0, sway: 0, tilt: .06, width: (!wide ? 1.97 : side ? 1.64 : 1.74) * g.A, ripple: art.rip?.burst ? art.rip : null,
          tall: .30, depth: .4, foldZ: .12, foldY: .012, thin: .62, fadeL: .015, fadeR: .015, cutoff: 3600, level: .5 + .5 * L, bright: live ? .80 + .34 * L : .66, fill: live ? .9 + .9 * L : .8,
          hist: path, head, fresh: live && snd.gate ? 1 : 0, old: .72, lap: live ? lap : 1, colors: PAL.coral
        }]
      };
    };
  }

  return {
    color: 'coral', scenes, light, demo: 1, wait: 2600,
    dials: {
      rate: { param: RATE, label: PARAM_LABELS[RATE], graph: 'rate', min: .1, max: 20, log: true, ends: ['느리게', '빠르게'], text: v => `1초에 ${v < 10 ? v.toFixed(1) : Math.round(v)}번` },
      depth: { param: DEPTH, label: PARAM_LABELS[DEPTH], graph: 'depth', min: 0, max: 24, pow: 1.4, ends: ['그대로', '넓게'], text: v => v < .05 ? '0반음' : `위아래 ${v < 10 ? v.toFixed(1) : Math.round(v)}반음` }
    },
    grips: {
      depth: { at: 'top', axis: 'y', param: DEPTH, words: ['넓게'], from: ypitch, to: (y0, dx, dy) => { const v = stpitch(Math.max(0, y0 - dy / kit.art.unit)); return v < 1 ? 0 : clamp(v, 0, 24); } }
    },
    // 1장면의 답은 저장하지 않는다(채점하지 않는 활동). 확인해 본 기록이 있으면 만들기부터 잇는다.
    recall(save) {
      const c = save.checks?.C04 ?? {}, step = c.ok ? 2 : c.tries > 0 ? 1 : 0;
      return { step, top: step, pass: c.ok === true, told: step > 0, moved: false, miss: false, kept: null };
    },
    whole: () => kit.A.pass,
    unfinished: () => Math.min(kit.A.top, 1),
    stock: () => [],
    // 통과: '자동 손'이 있는 자리에서 양끝으로 빛이 퍼진다.
    won: () => { kit.art.burst(where); }
  };
};
