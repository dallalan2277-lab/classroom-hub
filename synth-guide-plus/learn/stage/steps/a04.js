// '모양'(a04): 1 A·B 듣고 예측 → 2 어택 늘리기 → 3 릴리스 늘리기 → 4 B처럼 만들기 → 5 정리
import { PARAM_LABELS } from '../../curriculum.js';
import { PAL, clamp } from '../art.js';
import { bare, cutLabel, listen, missing, words } from '../parts.js';

const ATTACK = 'amplitude_envelope_attack', RELEASE = 'amplitude_envelope_release';
const DECAY = 'amplitude_envelope_decay', SUSTAIN = 'amplitude_envelope_sustain';
const SPANS = [5, 3.2, 7, 7, 7], PAIR = ['A', 'B'];
const sec = ms => (ms / 1000).toFixed(2) + ' 초';
const seconds = (list = [0, 2, 4, 6], cls = 'sec') => list.map(s =>
  ['sec' + s, { 0: '0초, 건반 누름', 2: '2초, 손 뗌' }[s] ?? s + '초', cls]);

// 손잡이가 정한 크기의 길. 어택이 길어 꼭대기에 닿기 전에 손을 떼면 그때의 크기부터 줄어든다.
const curve = (x, k) => Math.expm1(-clamp(x) * k) / Math.expm1(-k);
const tallness = v => Math.max(0, v) ** .6;
function shapeOf(p, t, hold = 2) {
  const a = Math.max(1, p[ATTACK]) / 1000, r = Math.max(1, p[RELEASE]) / 1000;
  const d = Math.max(1, p.amplitude_envelope_decay) / 1000, s = p.amplitude_envelope_sustain;
  const x = Math.min(t, hold);
  const on = x < a ? curve(x / a, 2.4) : 1 + (s - 1) * curve((x - a) / d, 4);
  return t < hold ? on : on * (1 - curve((t - hold) / r, 3.1));
}

export default (kit, STEP) => {
  const { sound, KEY } = kit;
  const pair = [STEP.ab.a, STEP.ab.b], [principle, music] = STEP.principle.split('\n');
  const longAttack = () => sound.patch[ATTACK] >= 300;
  const longRelease = () => sound.patch[RELEASE] >= 600;
  const practice = () => [KEY.once, KEY.home];
  const both = ['attack', 'release'];
  // 교사 모드의 '탁의 비밀': 풀어 둔 동안에는 디케이·서스테인 눈금까지 넷이 함께 선다.
  const open = () => kit.port.view().extra.length > 0;
  const dials = list => () => open() ? ['attack', 'decay', 'sustain', 'release'] : list;
  const layout = name => () => open() ? 'three' : name;

  const scenes = [{
    wide: true, layout: 'ask', deaf: true, title: '언제 커지고 언제 사라지나요?', guide: '두 소리는 재료도 높이도 같아요. A·B를 들으며 아래 시간 막대도 보세요.',
    deck: () => [words('')], lcd: () => kit.A.heard.size < 2 ? '먼저 A와 B를 들어 보세요' : STEP.predict.question,
    tags: seconds([0, 2, 4], 'sec near'),
    spots: () => pair.map(({ label, patch }, i) => {
      const [big, small] = cutLabel(label);
      return {
        kind: 'row', at: 's' + i, end: 'e' + i, over: 'v' + i, big, small,
        seen: () => kit.A.heard.has(big), on: () => kit.refOn(big), tap: () => kit.hear(big, patch, { match: false })
      };
    }),
    heard: k => kit.A.heard.add(k),
    // 처음 예측만 남긴다. 어느 쪽을 골라도 같은 말로 안내한다.
    keys: () => STEP.predict.options.map(({ label, value }) => ({
      label, choice: true, said: ', 고름', on: () => kit.A.told === value,
      off: () => kit.A.told ? 'done' : kit.A.heard.size < 2 ? 'A와 B를 먼저 들어 보세요' : '',
      tap: () => {
        kit.A.told = value; kit.port.answer('MC01', value);
        kit.note('info', STEP.predict.after); kit.sync();
      }
    })),
    todo: () => kit.A.told ? '' : listen(missing(PAIR, kit.A.heard)) || '예측 고르기', next: { label: '직접 바꿔 보기' }
  }, {
    wide: true, title: '천천히 시작하게 해 보세요',
    guide: bare(STEP.cards[1].text).replace('한 번 떼고 다시 눌러야 시작이 들려요.', '한\u00a0번\u00a0듣기는 2초\u00a0누르고\u00a0떼는\u00a0소리예요.'),
    layout: layout('one'), dials: dials(['attack']), grips: ['attack'], keys: practice, tags: seconds([0, 1, 2, 3]),
    played: () => { if (longAttack()) kit.A.a = true; },
    todo: () => kit.A.a ? '' : longAttack() ? '한 번 듣기' : kit.rulers[0]?.touched ? '더 오른쪽으로 늘려 듣기' : '시작 시간 늘려 듣기',
    job: () => longAttack() ? kit.keys[0] : null, next: { label: '다음' }
  }, {
    wide: true, title: '손을 뗀 뒤 오래 남게 해 보세요',
    guide: STEP.cards[2].text.replace('값을 키우고 손을 뗀 뒤를', '값을 키우고, 2초에 손을 뗀 뒤를'),
    layout: layout('one'), dials: dials(['release']), grips: ['release'], keys: practice, tags: seconds(),
    letgo: () => { if (longRelease()) kit.A.r = true; },
    todo() {
      if (kit.A.r) return '';
      if (longRelease()) return sound.held ? '끝까지 듣기' : '한 번 듣기';
      return kit.rulers.at(-1)?.touched ? '더 오른쪽으로 늘려 듣기' : '여운 늘려 듣기';
    },
    job: () => longRelease() && !sound.held ? kit.keys[0] : null, still: () => longRelease() && sound.held, next: { label: '다음' }
  }, {
    wide: true, title: '서서히 피어나 오래 남는 소리를 만들어 보세요',
    guide: '목표는 B예요. 어택(시작 시간)과 릴리스(여운)를 바꾸고, 한 번 듣기로 들은 뒤 확인하기를 누르세요.',
    layout: layout('two'), dials: dials(both), grips: both, keys: () => [KEY.goal, KEY.once, KEY.home], spots: () => [kit.goalSpot()],
    tags: [...seconds(), ['goal', 'B의 모양']], hints: [STEP.hints[0], STEP.hints[2]], clean: true, ...kit.checkpoint
  }, {
    title: ['어택(시작 시간) 값이 클수록', '천천히 커지고,', '릴리스(여운) 값이 클수록', '손을 뗀 뒤 오래 남아요.'], small: true,
    guide: principle.slice(principle.indexOf('요.') + 2).trim(), intro: () => kit.note('music', music),
    layout: layout('two'), dials: dials(both), grips: both, keys: practice, tags: seconds(), todo: () => '', next: { label: '다음 단계', run: kit.finish }
  }];

  // ------------------------------------------------------------ 빛: 가로는 시간, 높이는 소리의 크기
  function light(art) {
    const trace = () => ({ id: -1, hist: new Float32Array(256), head: 0, t: 0, live: false });
    const rows = [trace(), trace()], mine = trace(), body = new Float32Array(256), previous = new Float32Array(256);
    let memory, span, hasPrevious = false;

    // 무대는 단계 파일을 한 번만 만든다. 학생이 바뀌면 사라지는 중인 장막이 물고 있는 자국까지 비운다.
    function forget(tr) {
      tr.hist.fill(0);
      Object.assign(tr, { id: -1, head: 0, t: 0, live: false, last: 0, value: 0, off: null, many: false, stamp: null });
    }
    function prepare(step, covered) {
      const goal = SPANS[step], fresh = memory !== kit.A;
      if (fresh) { memory = kit.A; rows.forEach(forget); }
      // 새 이름표가 첫 화면부터 제자리에 놓이도록 시간 눈금과 자국을 함께 바꾼다.
      if (fresh || span !== goal) {
        span = goal; forget(mine); body.fill(0); previous.fill(0); hasPrevious = false;
      }
      // 장막은 보통 천천히 사라진다. 두 줄을 떠나거나 B를 가릴 때는 앞 그림이 비치지 않게 바로 거둔다.
      art.sheets.forEach((s, i) => {
        if (s.v?.kind === 1 && (fresh || covered || (i < 2) !== (step === 0))) s.v.bright = 0;
      });
    }

    function write(tr, snd, exact) {
      if (tr.id !== snd.id) {
        if (!exact && tr.id >= 0 && tr.t > .3 && !tr.many) { previous.set(tr.hist); hasPrevious = true; }
        forget(tr); tr.id = snd.id;
      }
      if (snd.riff) tr.many = true;          // 세 음의 번호는 같다. 마지막 여운까지 한 줄에 쓴다.
      tr.t = snd.t; tr.head = clamp(snd.t / span);
      if (!snd.gate && tr.off === null) tr.off = snd.hold || snd.t;
      const end = Math.floor(tr.head * 255);
      if (exact) {
        // A·B는 미리 만든 소리라서, 지금 들은 곳까지 100분의 1초 간격으로 크기를 찾아올 수 있다.
        const o = snd.outline;
        for (let j = tr.last; j <= end; j++) {
          const i = Math.min(o.length - 1, Math.round(j / 255 * span * 100));
          tr.hist[j] = tallness((o[i] || 0) * snd.loud);
        }
        tr.last = end;
      } else if (snd.stamp !== tr.stamp) {
        // 엔진이 크기를 알려 준 때끼리만 곧게 잇는다. 그사이 임시로 채운 칸도 다시 그린다.
        const value = tallness(snd.level), count = end - tr.last;
        for (let j = tr.last; j <= end; j++) {
          tr.hist[j] = count ? tr.value + (value - tr.value) * (j - tr.last) / count : value;
        }
        tr.last = end; tr.value = value; tr.stamp = snd.stamp;
      } else {
        tr.hist.fill(tr.value, tr.last, end + 1);
      }
      tr.live = snd.t < span;
    }

    function dune(place, tr, extra) {
      const live = tr.live ? 1 : 0, L = live * Math.min(1, art.L);
      return {
        kind: 1, fine: true, ...place, yaw: 0, sway: 0, tilt: .14, width: 1.96 * art.g.A, foldZ: .15, foldY: 0,
        fadeL: .004, fadeR: .02, cutoff: 8000, res: 0, saw: 1, depth: 1, level: .72 + .28 * L,
        bright: .78 + .26 * L + .25 * live * art.kick, fill: .85, hist: tr.hist, head: tr.head,
        fresh: live, old: .82, colors: PAL.mint, flow: 0, ...extra
      };
    }
    // 한 화면에서 함께 쓰는 능선마다 점을 담을 자리를 한 번씩만 마련한다.
    const paths = [];
    let path = 0;
    function ridge(v, height, width, power, color, to = 1) {
      const pts = paths[path++] ??= new Array(141);
      for (let i = 0; i <= 140; i++) {
        const k = i / 140 * to;
        pts[i] = art.onSheet(v, k, -1 + 2 * height(k));
      }
      art.line(pts, width, power, color);
    }
    function trail(v, tr, level) {
      if (tr.id < 0) return;
      const height = k => {
        const x = k * 255, a = Math.min(254, Math.floor(x));
        return tr.hist[a] + (tr.hist[a + 1] - tr.hist[a]) * (x - a) * (a < tr.last ? 1 : 0);
      };
      ridge(v, height, 1.9, .95, PAL.mint[2], Math.max(.004, tr.head));
      if (tr.live) {
        const at = art.onSheet(v, tr.head, -1 + 2 * height(tr.head));
        art.sparks.push({ at, size: 5, color: [1, 1, 1], power: .4 + .6 * Math.min(1, level * 3) });
      }
    }

    const point = (v, k, y) => art.px(...art.onSheet(v, k, y));
    function base(v) {
      art.line([0, .25, .5, .75, 1].map(k => art.onSheet(v, k, -1)), 1, .5, [.75, .85, .85], { glow: 0 });
    }
    function ticks(v, step, song = false) {
      for (const [name] of scenes[step].tags) {
        if (!name.startsWith('sec') || song && name === 'sec2') continue;
        art.at[name] = point(v, Number(name.slice(3)) / span, -1);
      }
    }
    // 건반을 누른 동안 바닥을 따라가던 흰 선이 손을 뗀 자리에 점선을 세운다.
    function offLine(v, t, tr) {
      const k = clamp(t / span), now = tr.live ? Math.min(k, tr.head) : k;
      const p = (x, y) => art.onSheet(v, x, y);
      art.line([p(0, -1), p(now / 2, -1), p(now, -1)], 4, tr.live ? .95 : .4, [1, 1, 1], { glow: 0 });
      if (!tr.live || tr.head >= k) for (let i = 0; i < 9; i++) {
        const y = -1 + i * .23;
        art.line([p(k, y), p(k, y + .11)], 1.2, .5, [1, 1, 1], { glow: 0 });
      }
    }

    function compare(view, snd, back) {
      const { W, H, box, hh } = art.g, radius = clamp(Math.min(box.h * .135, box.w * .13), 26, 110);
      // 낮은 무대에서는 두 그림의 키를 줄여, 이름표가 위의 글이나 옆 그림의 밑선을 덮지 않게 한다. (foot = B의 밑선, crown = A의 가운데)
      const low = box.h < 260, tall = Math.min(.34, .4375 - 32.5 / box.h), foot = low ? -.75 : W < 1600 ? -.80 : -.77, crown = low ? .47 : W < 1600 ? .50 : .53;
      const sheets = [], veils = [];
      rows.forEach((tr, i) => {
        const on = snd.src === 'ref' && snd.label === PAIR[i];
        if (on) write(tr, snd, true); else tr.live = false;
        const place = { ...art.P(0, i ? foot + tall : Math.min(crown, 1 - tall - 68 / box.h)), scale: hh, tall };
        sheets.push(dune(place, tr));
        veils.push({
          x: (box.x + radius * 1.35) / W * 2 - 1, y: place.y, r: radius * 2 / H, slot: box.w,
          on, wait: view.wait === PAIR[i], progress: on ? snd.t / snd.hold : 0, cover: tr.id < 0 ? 1 : 0, colors: PAL.mint
        });
      });
      art.after = () => rows.forEach((tr, i) => {
        const s = art.sheets[i], v = s.shown && s.v.kind === 1 ? s.v : sheets[i];
        base(v); trail(v, tr, snd.level); offLine(v, 2, tr);
        art.at['s' + i] = point(v, 0, 1); art.at['e' + i] = point(v, 1, -1);
        if (i) ticks(v, 0);
      });
      return { back, sheets, veils };
    }

    return (view, snd) => {
      const { step, patch: p } = view, g = art.g;
      const goal = step === 3 && kit.A.pass;
      const covered = step !== 0 && !goal && (snd.src === 'ref' || view.wait === 'B');
      path = 0; prepare(step, covered);
      const back = art.sky0('mint', step ? -.2 : .1, -.7, .72 + .45 * art.slow, step ? .6 : 1);
      if (!step) return compare(view, snd, back);

      // 목표를 다시 듣는 동안에는 내 언덕·고리도 가린다. 통과 전에는 B의 모양을 계산하지 않는다.
      if (covered) {
        const on = snd.src === 'ref';
        return { back, veils: [art.circle(1, 0, { on, wait: !on, colors: PAL.mint, r: .6 })] };
      }
      if (snd.src === 'live') write(mine, snd, false); else mine.live = false;
      const live = snd.src === 'live', song = live && mine.many;
      // 낮은 화면(가로로 든 휴대폰)에서는 위의 고리와 아래의 시간 이름표가 들어갈 자리를 남긴다.
      const low = clamp((250 - g.box.h) / 85);
      const place = { ...art.P(0, .06 + .03 * low), scale: g.hh, tall: .74 - .22 * low };
      const plan = k => tallness(shapeOf(p, k * span));
      for (let i = 0; i < 256; i++) body[i] = plan(i / 255);
      const faint = dune(place, { hist: body, head: 1 }, { bright: live ? .20 : .66, fill: .8, share: .55, old: 1 });
      const bright = live ? dune(place, mine) : null;
      art.after = () => {
        const s = art.sheets[live ? 3 : 2], v = s.shown && s.v.kind === 1 ? s.v : bright ?? faint;
        base(v); ticks(v, step, song);
        // 통과 가락은 누르고 떼는 때가 다르므로 세 언덕만 이어 보여 준다.
        if (!song) {
          if (hasPrevious) ridge(v, k => previous[Math.floor(k * 255)], 1.1, .34, PAL.mint[1]);
          if (goal) {
            const b = STEP.ab.b.patch, target = k => tallness(shapeOf(b, k * span));
            ridge(v, target, 1.4, .7, PAL.moon[1]);
            const k = clamp((2 + b[RELEASE] * .0004) / span);
            art.at.goal = point(v, k, -1 + 2 * target(k));
          }
          ridge(v, plan, 1.5, live ? .22 : .8, [.86, 1, .95]);
          offLine(v, live ? mine.off ?? 2 : 2, mine);
        }
        if (live) trail(v, mine, snd.level);
        art.at.peak = point(v, clamp(p[ATTACK] / 1000 / span), 1);
        art.at.tail = point(v, clamp((2 + p[RELEASE] / 1000) / span), -1);
        art.unit = Math.abs(point(v, 1, 0)[0] - point(v, 0, 0)[0]) / span;
      };
      return { back, sheets: [null, null, song ? null : faint, bright] };
    };
  }

  const grip = (at, param, min, max) => ({
    at, param, axis: 'x', words: [PARAM_LABELS[param]], from: v => v,
    to: (v, dx) => clamp(v + dx / kit.art.unit * 1000, min, max)
  });
  return {
    color: 'mint', scenes, light, strike: true, wait: 2900, demo: 3,
    dials: {
      attack: { param: ATTACK, label: PARAM_LABELS[ATTACK], graph: 'attack', min: 0, max: 3000, pow: 2, ends: ['바로', '천천히'], text: sec },
      decay: { param: DECAY, label: PARAM_LABELS[DECAY], graph: 'decay', min: 1, max: 5000, pow: 2, ends: ['짧게', '오래'], text: sec },
      sustain: { param: SUSTAIN, label: PARAM_LABELS[SUSTAIN], graph: 'sustain', min: 0, max: 1, ends: ['작게', '크게'], text: v => Math.round(v * 100) + '%' },
      release: { param: RELEASE, label: PARAM_LABELS[RELEASE], graph: 'release', min: 1, max: 5000, pow: 2, ends: ['짧게', '오래'], text: sec }
    },
    grips: { attack: grip('peak', ATTACK, 0, 3000), release: grip('tail', RELEASE, 1, 5000) },
    recall(save) {
      const c = save.checks?.C03 ?? {}, told = save.predict?.A04 ?? null;
      const pass = !!c.ok, tried = pass || c.tries > 0;
      const step = pass ? 4 : tried ? 3 : told ? 1 : 0;
      return { step, top: step, pass, told, heard: new Set(told ? PAIR : []), a: tried, r: tried };
    },
    whole: () => kit.A.pass, unfinished: () => Math.min(kit.A.top, 3),
    stock: () => pair.map(x => x.patch),
    won() { sound.riff([[55, 1.1, .35], [59, 1.1, .35], [62, 1.5, .1]]); }
  };
};
