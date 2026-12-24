// 4단계 '크기의 변화를 그리는 엔벨로프': 1 두 소리 견주기 → 2 어택과 릴리스 → 3 디케이와 서스테인 → 4 튕기는 소리를 피어나는 소리로
import { FILMS, K, QUESTIONS, SOUNDS, tone } from '../../curriculum.js';
import { PAL, clamp } from '../art.js';
import { question } from '../quiz.js';
import { words } from '../parts.js';

const { a: ATTACK, d: DECAY, s: SUSTAIN, r: RELEASE } = K;
const SPANS = [5, 7, 5, 7], PAIR = ['A', 'B'];    // 장면마다 가로로 보이는 초
const sec = ms => (ms / 1000).toFixed(2) + ' 초';
const seconds = (list = [0, 2, 4, 6], cls = 'sec') => list.map(s =>
  ['sec' + s, { 0: '0초, 건반 누름', 2: '2초, 손 뗌' }[s] ?? s + '초', cls]);

// 손잡이가 정한 크기의 길. 어택이 길어 꼭대기에 닿기 전에 손을 떼면 그때의 크기부터 줄어든다.
const curve = (x, k) => Math.expm1(-clamp(x) * k) / Math.expm1(-k);
const tallness = v => Math.max(0, v) ** .6;
function shapeOf(p, t, hold = 2) {
  const a = Math.max(1, p[ATTACK]) / 1000, r = Math.max(1, p[RELEASE]) / 1000;
  const d = Math.max(1, p[DECAY]) / 1000, s = p[SUSTAIN];
  const x = Math.min(t, hold);
  const on = x < a ? curve(x / a, 2.4) : 1 + (s - 1) * curve((x - a) / d, 4);
  return t < hold ? on : on * (1 - curve((t - hold) / r, 3.1));
}

export default kit => {
  const { sound, art, KEY } = kit, did = () => kit.A.did, both = ['attack', 'release'];
  const pair = [{ name: '튕기는 소리', patch: SOUNDS.plucked }, { name: '피어나는 소리', patch: SOUNDS.bloom }];
  const q4 = question(kit, { id: 'Q4', ...QUESTIONS.Q4, need: () => kit.left(PAIR).length ? 'A와 B를 먼저 듣기' : '', ask: '다른 점 고르기' });
  const practice = () => [KEY.once, KEY.home];
  const slowStart = () => sound.patch[ATTACK] >= 400, longEnd = () => sound.patch[RELEASE] >= 900, falls = () => sound.patch[SUSTAIN] <= .06;
  // 서스테인을 내려 한 번 들은 뒤(d0 = 그때의 디케이), 디케이를 귀에 띄게(1.5배쯤) 바꿨는지
  const moved = () => !!did().d0 && Math.abs(Math.log2(sound.patch[DECAY] / did().d0)) >= .6;

  const scenes = [{
    wide: true, layout: 'ask', deaf: true, asks: ['Q4'], title: '두 소리는 무엇이 다를까요?', guide: '두 소리 모두 건반을 2초 동안 눌렀다가 뗐어요. 가로는 시간, 세로는 소리의 크기예요.',
    why: '엔벨로프는 건반을 누를 때마다 값이 어떻게 변해 갈지 정해요. 여기서는 소리의 크기가 엔벨로프를 따라 변해요.',
    deck: () => [words('')], lcd: () => q4.over() ? '이 모양은 엔벨로프가 정해요' : kit.left(PAIR).length ? '먼저 A와 B를 들어 보세요' : 'A와 B에서 다른 것은 무엇일까요?', tags: seconds([0, 2, 4], 'sec near'),
    spots: () => pair.map(({ name, patch }, i) => ({
      kind: 'row', at: 's' + i, end: 'e' + i, over: 'v' + i, big: PAIR[i], small: () => q4.over() ? name : '', seen: () => !!kit.A.heard[PAIR[i]], on: () => kit.refOn(PAIR[i]), tap: () => kit.hear(PAIR[i], patch, { match: false })
    })),
    keys: q4.keys, todo: q4.todo
  }, {
    wide: true, layout: 'two', title: '시작과 끝을 늘려 보세요', guide: '어택은 소리가 가장 커질 때까지 걸리는 시간, 릴리스는 손을 뗀 뒤 사라지는 시간이에요. 손잡이를 옮겼다 놓으면 건반을 2초 동안 눌렀다가 뗀 소리가 나요.',
    why: '어택이 길면 천천히 커지고, 릴리스가 길면 손을 뗀 뒤에도 남아요. 바이올린을 부드럽게 켜면 스르르 커지고, 기타 줄은 튕기는 순간 가장 커요.',
    start: tone({}), dials: both, grips: both, keys: practice, tags: seconds(), aim: () => !did().a ? 'attack' : !did().r ? 'release' : '',
    played: () => { if (slowStart()) did().a = true; }, letgo: () => { if (longEnd()) did().r = true; },
    todo() {
      if (!did().a) return slowStart() ? '한 번 듣기' : '어택 0.5초쯤으로 늘리기';
      if (did().r) return '';
      return longEnd() ? sound.held ? '손을 뗀 뒤까지 듣기' : '한 번 듣기' : '릴리스 1초 넘게 늘리기';
    },
    job: () => !sound.held && (!did().a ? slowStart() : longEnd()) ? kit.keys[0] : null, still: () => sound.held
  }, {
    wide: true, layout: 'two', title: '누르고 있어도 사라지게 해 보세요', guide: '디케이는 가장 커진 뒤 줄어드는 시간, 서스테인은 누르고 있는 동안 남는 크기예요. 서스테인이 100%이면 줄어들지 않고 계속 울려요.',
    why: '서스테인이 0이면 누르고 있어도 피아노나 기타처럼 소리가 사라지고, 디케이가 짧을수록 더 빨리 사라져요. 넷 가운데 서스테인만 시간이 아니라 크기예요.',
    start: tone({ d: 700 }), dials: ['decay', 'sustain'], keys: practice, tags: seconds([0, 1, 2, 3, 4]),
    aim: () => !falls() ? 'sustain' : did().s && !moved() ? 'decay' : '',
    letgo: () => { if (!falls()) return; if (moved()) did().d = true; else if (!did().s) { did().s = true; did().d0 = sound.patch[DECAY]; } },
    song: FILMS.pluck, todo: () => did().d ? '' : !falls() ? '서스테인 끝까지 내리기' : did().s && !moved() ? '디케이 바꿔 듣기' : sound.held ? '사라지는지 듣기' : '한 번 듣기',
    job: () => !did().d && falls() && !sound.held && (!did().s || moved()) ? kit.keys[0] : null, still: () => sound.held
  }, {
    wide: true, layout: 'three', title: '튕기는 소리를 피어나는 소리로 바꿔 보세요', guide: '목표 소리를 듣고 생각해 보세요. 시작, 누르는 동안, 손을 뗀 뒤 가운데 어디가 다른가요?',
    why: '파형도 음높이도 그대로인데 전혀 다른 악기처럼 들려요. 소리가 커지고 사라지는 모양도 악기를 알아듣게 하는 중요한 실마리예요.',
    start: SOUNDS.plucked, clean: true, dials: ['attack', 'decay', 'sustain', 'release'], grips: both, tags: [...seconds(), ['goal', '목표 소리의 모양']],
    check: 'E1', goal: { patch: SOUNDS.bloom, match: false }, wait: 2900, song: FILMS.shape,
    hints: ['목표 소리는 누르고 있는 동안 사라지지 않아요. 누르는 동안 남는 크기를 정하는 손잡이는 무엇이었나요?', '목표 소리는 천천히 커지고, 손을 뗀 뒤에도 남아요. 시작과 끝을 정하는 두 손잡이를 오른쪽으로 옮겨 보세요.', '서스테인을 끝까지 올리고 어택은 1초, 릴리스는 2초쯤으로 맞춰 보세요.'],
    keys: () => [KEY.goal, KEY.once, KEY.home], spots: () => [kit.goalSpot()], ...kit.checkpoint, won() { sound.riff([[55, 1.1, .35], [59, 1.1, .35], [62, 1.5, .1]]); }
  }];

  // ------------------------------------------------------------ 빛: 가로는 시간, 높이는 소리의 크기
  function lightOf() {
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
        if (art.g.W < 560 && Number(name.slice(3)) % 2) { delete art.at[name]; continue; }      // 휴대폰에서는 짝수 초만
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

    // 밑선 아래 시간 글자('2초, 손 뗌')에 드는 높이. gap = stage.css의 .ls-tag.sec 여백
    const timeRoom = (W, gap) => art.rem * (gap + (W < 1600 ? .9375 : 1.25) * 1.5);
    function compare(view, snd, back) {
      const { W, H, box, hh } = art.g, radius = clamp(Math.min(box.h * .135, box.w * .13), 26, 110);
      // 낮은 무대에서는 두 그림의 키를 줄여, 이름표가 위의 글이나 옆 그림의 밑선을 덮지 않게 한다. (foot = B의 밑선, crown = A의 가운데)
      // 이름표와 시간 글자의 키만큼 자리를 먼저 떼어 놓는다(칠판 모드에서는 글자가 크다).
      const low = box.h < 260, S = art.rem, name = 4 + S * (W < 1600 ? 1.9 : 2.3), time = timeRoom(W, .5);
      const tall = clamp(Math.min(.34, .4375 - 32.5 / box.h, .5 - (name + time / 2) / box.h), .12, .34);
      const foot = Math.max(low ? -.75 : W < 1600 ? -.80 : -.77, 2 * time / box.h - 1), crown = Math.min(low ? .47 : W < 1600 ? .50 : .53, 1 - tall - 2 * name / box.h);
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
      const goal = step === 3 && kit.won('E1');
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
      const crest = .80 - .19 * low, foot = Math.max(-.68 + .25 * low, 2 * timeRoom(g.W, 1.5) / g.box.h - 1);
      const place = { ...art.P(0, (crest + foot) / 2), scale: g.hh, tall: (crest - foot) / 2 };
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
            const b = SOUNDS.bloom, target = k => tallness(shapeOf(b, k * span));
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

  const grip = (at, name, param, min, max) => ({
    at, param, axis: 'x', words: [name], from: v => v, to: (v, dx) => clamp(v + dx / kit.art.unit * 1000, min, max)
  });
  return {
    color: 'mint', scenes, light: lightOf(), strike: true,
    dials: {
      attack: { param: ATTACK, label: '어택', graph: 'attack', min: 0, max: 3000, pow: 2, ends: ['바로', '천천히'], text: sec },
      decay: { param: DECAY, label: '디케이', graph: 'decay', min: 1, max: 5000, pow: 2, ends: ['짧게', '오래'], text: sec },
      sustain: { param: SUSTAIN, label: '서스테인', graph: 'sustain', min: 0, max: 1, ends: ['사라짐', '그대로'], text: v => Math.round(v * 100) + '%' },
      release: { param: RELEASE, label: '릴리스', graph: 'release', min: 1, max: 5000, pow: 2, ends: ['짧게', '오래'], text: sec }
    },
    grips: { attack: grip('peak', '어택', ATTACK, 0, 3000), release: grip('tail', '릴리스', RELEASE, 1, 5000) },
    stock: () => pair.map(it => it.patch)
  };
};
