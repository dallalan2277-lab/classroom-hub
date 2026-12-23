// '재료'(a02): 1 가린 세 소리에 낱말 고르기 → 2 재료를 바꾸고 섞어 듣기 → 3 가린 소리 X 맞히기(세 문항) → 4 정리
import { PARAM_LABELS } from '../../curriculum.js';
import { PAL } from '../art.js';
import { TAGS, listen, missing, words } from '../parts.js';

const HIDDEN = ['X', 'Y', 'Z'];

export default (kit, STEP) => {
  const { port, sound, note, hear, refOn, inTurn, sync, KEY } = kit;
  const KINDS = STEP.materials.map(m => m.key), MAT = Object.fromEntries(STEP.materials.map(m => [m.key, m]));
  const { abx } = STEP;
  const item = () => port.view().abx.items[kit.A.quiz.i];           // 지금 보이는 문항. 답을 해도 '다음 문항'을 누를 때까지 그대로다
  const open = () => item().finished;
  const allDone = () => port.view().abx.done;

  // 재료 하나를 통째로 불러와 들려준다. 눈금도 그 재료의 값으로 옮겨 간다.
  const hit = k => { kit.A.solo = false; kit.load(MAT[k].patch); return hear(k, MAT[k].patch); };
  const solo = () => { kit.A.solo = true; };                        // 눈금을 잡으면 내가 섞은 소리 하나만 크게 보인다
  const mixName = () => {
    const on = KINDS.filter(k => sound.patch[`oscillator_${k}_amplitude`] > .005);
    return on.length > 1 ? '섞은 소리' : on.length ? MAT[on[0]].label : '소리 없음';
  };
  const mixSpot = () => ({ at: 'mix', kind: 'side', big: mixName, say: () => mixName() + ' 듣기', gone: () => !kit.A.solo, on: () => KEY.once.on(), tap: () => KEY.once.tap() });
  const materialKeys = list => list.map(k => ({ label: MAT[k].label, icon: 'play', on: () => refOn(k), seen: () => kit.A.tried.has(k), tap: () => hit(k) }));
  // 낱말을 고를 차례인 소리: 방금 들은 소리가 비어 있으면 그것부터
  const want = () => { const { words: w, pick } = kit.A; return pick && !w[pick].length ? pick : HIDDEN.find(k => !w[k].length); };
  const spotOf = k => kit.spots.find(s => s.letter === k) ?? null;
  const side = (k, at) => ({ at, kind: 'side', big: `기준 ${MAT[k].label}`, say: `기준 소리 ${MAT[k].label} 듣기`, on: () => refOn('ref-' + k), tap: () => hear('ref-' + k, MAT[k].patch) });

  function tell(k) {
    const before = item(), last = before.tries + 1 >= abx.maxTries, q = kit.A.quiz, right = before.answer;
    port.answer('C01', k);
    if (k === right) note('ok', abx.right[right], '맞음: ');
    else if (last) note('no', abx.reveal.replace('{answer}예요', MAT[right].label + (right === 'noise' ? '이에요' : '예요')).replace('{clue}', abx.clues[right]));
    else note('no', right === 'noise' ? abx.wrong.noise : abx.wrong.tonal, '아직: ');
    q.wrong = k === right ? null : k; q.again = !open();
    sync();
    // 답이 드러나는 순간, 검은 원이 제 소리와 함께 걷힌다.
    if (open()) inTurn([() => hear('X', MAT[right].patch)]); else sound.stop();
  }
  function nextItem() {
    kit.halt(); Object.assign(kit.A.quiz, { i: kit.A.quiz.i + 1, heard: false, again: false, wrong: null });
    note(); sync();
  }

  const scenes = [{
    wide: true, layout: 'words', title: '세 소리에 어울리는 낱말을 골라 보세요', guide: '세 소리는 높이도 크기도 같아요. 그런데 색깔이 달라요. 검은 원을 누르면 들려요.', deaf: true,
    deck: () => [words('')], lcd: () => kit.A.pick ? `소리 ${kit.A.pick}에 어울리는 낱말은?` : '소리를 하나 눌러 들어 보세요',
    keys: () => STEP.hidden.words.map(w => ({
      label: w, choice: true, said: '', on: () => !!kit.A.pick && kit.A.words[kit.A.pick].includes(w),
      off: () => !kit.A.pick ? '먼저 소리를 하나 들어 보세요' : kit.A.words[kit.A.pick].length > 2 && !kit.A.words[kit.A.pick].includes(w) ? '낱말은 세 개까지 골라요. 켜진 낱말을 다시 누르면 꺼져요.' : '',
      tap: () => { const list = kit.A.words[kit.A.pick], i = list.indexOf(w); if (i >= 0) list.splice(i, 1); else list.push(w); sync(); }
    })),
    spots: () => HIDDEN.map((k, i) => ({
      at: 'v' + i, letter: k, big: k, small: () => kit.A.words[k].join(', '), say: () => `가린 소리 ${k} 듣기` + (kit.A.words[k].length ? `, 고른 낱말 ${kit.A.words[k].join(', ')}` : ''),
      covered: () => true, seen: () => kit.A.heard.has(k), pick: () => kit.A.pick === k, on: () => refOn(k),
      tap: () => { kit.A.pick = k; hear(k, MAT[kit.A.order[i]].patch, { veil: true }); sync(); }
    })),
    heard: k => kit.A.heard.add(k),
    todo: () => { const k = want(); return listen(missing(HIDDEN, kit.A.heard)) || (k ? k + (kit.A.pick === k ? '의 낱말 고르기' : ' 듣고 낱말 고르기') : ''); },
    job: () => { const k = HIDDEN.find(h => !kit.A.heard.has(h)) ?? (kit.A.pick === want() ? null : want()); return k ? spotOf(k) : null; },
    next: { label: '빛으로 보기' }
  }, {
    wide: true, layout: 'three', title: '재료를 바꾸며 다시 들어 보세요', guide: STEP.cards[1].text, dials: () => kit.A.order, tags: TAGS, group: '재료 바꾸기',
    keys: () => materialKeys(kit.A.order), grab: solo,
    // 처음 들어오면 세 재료가 차례로 울리며 검은 원이 하나씩 걷힌다.
    intro: () => { kit.A.solo = false; if (!kit.A.tried.size) inTurn(kit.A.order.map(k => () => hit(k))); },
    spots: () => [...kit.A.order.map((k, i) => {
      const L = HIDDEN[i], seen = () => kit.A.tried.has(k);
      return {
        at: () => (seen() ? 's' : 'v') + i, kind: 'sheet', letter: L, big: MAT[k].label, covered: () => !seen(), say: () => seen() ? `${MAT[k].label} 듣기` : `가린 소리 ${L} 듣기`,
        small: () => kit.A.words[L].length ? (kit.art.g.box?.h < 200 ? '' : '내 말: ') + kit.A.words[L].join(', ') : '', gone: () => kit.A.solo, on: () => refOn(k), tap: () => hit(k)
      };
    }), mixSpot()],
    heard: k => { if (MAT[k]) kit.A.tried.add(k); },
    todo: () => listen(missing(kit.A.order, kit.A.tried).map(k => MAT[k].label)),
    job: () => { const k = missing(kit.A.order, kit.A.tried)[0]; return k ? kit.keys[kit.A.order.indexOf(k)] : null; },
    next: { label: '맞히기' }
  }, {
    wide: true, layout: 'ask', title: '가린 소리 X는 어떤 재료일까요?', guide: abx.prompt, replay: true,
    deck: () => [words('')],
    lcd: () => {
      const n = `${kit.A.quiz.i + 1}/3 `;
      return n + (open() ? `이 소리는 ${MAT[item().answer].label}!` : !kit.A.quiz.heard || kit.A.quiz.again ? item().tries ? '가린 X를 다시 들어 보세요' : '새로 가린 X를 들어 보세요' : item().tries ? '두 번째 기회예요' : '어떤 재료로 들리나요?');
    },
    hints: [STEP.hints[0], STEP.hints[2]], aidOff: open,
    way: { icon: 'undo', label: '재료 바꾸기로 비교', on: () => !open() && (!!kit.A.quiz.wrong || kit.A.tips > 1), run: () => kit.show(1) },
    keys: () => abx.choices.map(k => ({
      label: MAT[k].label, choice: true, on: () => open() && item().answer === k, miss: () => kit.A.quiz.wrong === k,
      off: () => open() || kit.A.quiz.wrong === k ? 'done' : !kit.A.quiz.heard ? '가린 소리 X를 먼저 들어 보세요' : kit.A.quiz.again ? 'X를 다시 듣고 골라 보세요' : '',
      tap: () => tell(k)
    })),
    spots: () => [side('pulse', 's0'), {
      at: () => open() && kit.art.at.s2 ? 's2' : 'v0', over: 'v0', kind: 'veil plain', letter: 'X', big: () => open() ? MAT[item().answer].label : 'X',
      say: () => open() ? `X, ${MAT[item().answer].label} 다시 듣기` : '가린 소리 X 듣기',
      covered: () => !open(), seen: () => kit.A.quiz.heard, on: () => refOn('X'), tap: () => hear('X', MAT[item().answer].patch, { veil: !open() })
    }, side('saw', 's1')],
    heard: k => { if (k === 'X') { kit.A.quiz.heard = true; kit.A.quiz.again = false; } },
    job: () => kit.A.quiz.heard && !kit.A.quiz.again ? null : spotOf('X'), done: allDone,
    todo: () => open() ? '' : !kit.A.quiz.heard ? 'X 듣기' : kit.A.quiz.again ? 'X 다시 듣기' : '재료 고르기',
    next: () => kit.A.quiz.i < 2 ? { label: '다음 문항', run: nextItem } : { label: '정리하기' }
  }, {
    // 정리 제목은 뜻이 이어지는 말끼리만 줄을 바꾼다.
    title: ['재료마다 함께 울리는', '높은 성분(배음)이 달라서', '색깔이 달라요.'], small: true, layout: 'three', dials: () => KINDS, tags: TAGS, group: '재료 바꾸기',
    guide: () => (allDone() ? `세 문항을 모두 마쳤어요. 맞힌 문항 ${port.view().abx.items.filter(i => i.ok).length} / 3. ` : '') + STEP.principle.split('\n')[0].replace(/^.*?요\.\s*/, ''),
    clean: true, intro: () => { kit.A.solo = false; note('music', STEP.principle.split('\n')[1]); },
    keys: () => materialKeys(KINDS).map(k => ({ ...k, seen: undefined })), grab: solo,
    spots: () => [...KINDS.map((k, i) => ({ at: 's' + i, kind: 'sheet', big: MAT[k].label, gone: () => kit.A.solo, on: () => refOn(k), tap: () => hit(k) })), mixSpot()],
    todo: () => '', next: { label: '다음 단계', run: kit.finish }
  }];

  // ------------------------------------------------------------ 빛: 어떤 줄이 있는가
  function light(art) {
    const shape = { tilt: .16, foldZ: .16, foldY: .22, weave: 2, cutoff: 9000, colors: PAL.blue };
    const mats = k => ({ saw: +(k === 'saw'), pulse: +(k === 'pulse'), noise: +(k === 'noise') });
    // 물결 하나의 길이는 어느 재료든, 넓어져도 좁아져도 같다. 세 소리의 음높이가 같기 때문이다.
    const wave = () => 5.15 / (art.g.A * art.g.hh);
    const gutter = () => art.g.W < 700 ? 0 : .06;                   // 왼쪽에 '높은 성분·낮은 성분'을 적을 자리
    // 셋을 나란히 놓을 자리. 울리는 재료(hot)가 넓어지며 무대를 차지하고, 나머지는 비켜선다.
    function slot(i, hot) {
      const w = [0, 1, 2].map(n => hot < 0 ? 1 : n === hot ? 1.5 : .75);
      return { u: (w.slice(0, i).reduce((a, b) => a + b, 0) + w[i] / 2) / 1.5 - 1, w: w[i] };
    }
    function trio(i, k, mine, hot) {
      const g = art.g, q = Math.min(1, g.A / 1.2), s = slot(i, hot), big = hot < 0 ? 1 : mine ? 1.16 : .82, dust = k === 'noise', fade = dust ? .22 : .05, room = 1 - gutter();
      return art.sing({
        ...shape, ...mats(k), ...art.P(s.u * room + gutter(), .08), scale: .96 * q * g.hh * big, yaw: -.10, tall: .56, wave: wave(), climb: true,
        width: .66 * g.A / q * s.w / big * room * (dust ? .88 : 1), fadeL: fade, fadeR: fade, share: dust ? 1 : .6, bright: .95
      }, mine, mine ? {} : { fill: .45 });
    }
    // 장막 셋. seen이 있으면 이미 들은 것만 빛으로 보이고, 모두 걷힌 뒤부터 울리는 것이 넓어진다.
    function line(list, heard, seen) {
      const g = art.g, all = !seen || list.every(k => seen.has(k)) && art.veils.every(v => v.cover < .02 || v.show < .02), hot = all ? list.indexOf(heard) : -1;
      art.after = () => {
        art.sheets.forEach((s, i) => { if (s.shown && i < 3) art.at['s' + i] = [art.px(...art.onSheet(s.v, .5, 0))[0], foot()]; });
        art.at.wide = [0, 1, 2].map(i => slot(i, hot).w * g.box.w / 3);
        if (gutter()) art.ends(art.sheets[0]);
      };
      return list.map((k, i) => !seen || seen.has(k) ? trio(i, k, heard === k, hot) : null);
    }
    const foot = () => art.g.box.y + art.g.box.h - .5 * art.rem;
    // 내가 섞은 소리: 큰 장막 하나
    function mixed(snd) {
      const g = art.g, sum = Math.max(1, snd.saw + snd.pulse + snd.noise);
      art.after = () => { const s = art.sheets[3]; art.ends(s); if (s.shown) art.at.mix = [g.box.x + g.box.w / 2, foot()]; };
      return [null, null, null, art.sing({
        ...shape, ...art.P(0, .06), scale: .98 * g.hh, yaw: -.16, tilt: .18, width: 1.98 * g.A, tall: .58, foldZ: .20, fadeL: .06, fadeR: .06, weave: 0, bright: .95,
        cutoff: Math.min(9000, snd.cutoff), saw: snd.saw, pulse: snd.pulse, noise: snd.noise ** .6 / sum
      }, snd.src !== 'idle')];
    }
    const wait = (view, k) => view.wait === k;
    function quiz(view, heard) {
      const g = art.g, ans = item().answer, seen = open(), dust = ans === 'noise' ? .2 : .06;
      const ref = (k, i) => art.sing({ ...shape, ...mats(k), ...art.P(i ? .74 : -.74, .10), scale: .60 * g.hh, yaw: i ? .22 : -.22, width: .74 * g.A, tall: .56, fadeL: .06, fadeR: .06, wave: wave(), share: .4, bright: .8 }, heard === 'ref-' + k);
      art.after = () => art.sheets.forEach((s, i) => { if (s.shown && i < 3) art.at['s' + i] = [art.px(...art.onSheet(s.v, .5, 0))[0], foot()]; });
      return {
        sheets: [ref('pulse', 0), ref('saw', 1), seen ? art.sing({
          ...shape, ...mats(ans), ...art.P(0, .10), scale: g.hh, yaw: -.10, width: .90 * g.A, tall: .60, foldY: .24, fadeL: dust, fadeR: dust, wave: wave(), climb: true
        }, heard === 'X') : null],
        veils: [art.circle(1, 0, { on: heard === 'X', wait: wait(view, 'X'), open: seen, colors: PAL.blue, r: .78 })]
      };
    }
    return (view, snd) => {
      const heard = snd.src === 'ref' ? snd.label : '', { A } = kit, back = art.sky0('blue', .35, -.7, .75 + .5 * art.slow * (snd.veil ? .8 : 1));
      if (view.step === 0) return { back, veils: HIDDEN.map((k, i) => art.circle(3, i, { on: heard === k, wait: wait(view, k), colors: PAL.blue, r: .74 })) };
      if (view.step === 2) return { back, ...quiz(view, heard) };
      if (A.solo) return { back, sheets: mixed(snd) };
      if (view.step === 3) return { back, sheets: line(KINDS, heard) };
      return { back, sheets: line(A.order, heard, A.tried), veils: A.order.map((k, i) => art.circle(3, i, { on: heard === k, wait: wait(view, k), open: A.tried.has(k), colors: PAL.blue, r: .74 })) };
    };
  }

  return {
    color: 'blue', scenes, light, demo: 1, wait: 1500, grips: {},
    dials: Object.fromEntries(KINDS.map(k => {
      const param = `oscillator_${k}_amplitude`;
      return [k, { param, label: PARAM_LABELS[param].replace('(재료 양)', '(재료\u00a0양)'), graph: 'amount', shape: k, min: 0, max: 1, ends: ['없음', '많이'], text: v => Math.round(v * 100) + '%' }];
    })),
    // 낱말과 바꿔 들은 재료는 저장하지 않는다(채점하지 않는 활동). 맞히기를 시작한 기록이 있으면 그 문항부터 잇는다.
    recall(save) {
      const { abx: q, hidden } = port.view(), begun = q.items.some(i => i.tries), now = q.current ?? q.items[2], once = now.tries && !now.finished;
      const step = q.done ? 3 : begun ? 2 : 0;
      return {
        step, top: step, order: hidden, heard: new Set(begun ? HIDDEN : []), pick: null, words: { X: [], Y: [], Z: [] }, tried: new Set(begun ? KINDS : []), solo: false,
        quiz: { i: now.index, heard: now.finished, again: false, wrong: once ? save.checks?.C01?.final?.[now.index] ?? null : null }
      };
    },
    whole: allDone,
    unfinished: () => Math.min(kit.A.top, 2),
    stock: () => STEP.materials.map(m => m.patch),
    won() {}
  };
};
