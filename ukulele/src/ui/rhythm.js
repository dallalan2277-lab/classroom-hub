// 리듬: 오른손 길을 보며 코드 차례대로 친다. 화면 줄이나 내 우쿨렐레로 함께 치면 얼마나 고른지 알려 준다.
import { h, icon, button, text, put, show, choice, toggle, roJosa, toTop } from './dom.js';
import { chordOf, hasChord, CHORDS } from '../data/music.js';
import { PATTERNS, PROGRESSIONS, patternOf, slotsOf } from '../data/patterns.js';
import { readTiming } from '../sound/judge.js';
import { createWave, miniPattern } from './wave.js';
import { MIC_SAY, MIC_NOTE } from './say.js';

const MAX = 8, SAYNUM = ['하나', '둘', '셋', '넷'];
export const clampBpm = (v) => Math.max(40, Math.min(160, Math.round(+v || 70)));

export default function create(app) {
  const { data, sound, mic, stage, clock } = app, st = data.rhythm;
  let how = 'watch', slotsLog = [], taps = [], lastTap = 0, lastPluck = 0, result = null, shown = -1, turn = 0;
  st.mine = typeof st.mine === 'string' && /^[DUX.]{8}$/.test(st.mine) ? st.mine : null;
  if (!patternOf(st.pat) && !(st.pat === 'mine' && st.mine)) st.pat = 'four';
  st.custom = (st.custom || []).filter(hasChord).slice(0, MAX); if (!st.custom.length) st.custom = ['C', 'Am'];
  st.bpm = clampBpm(st.bpm);

  const mineOf = () => ({ id: 'mine', name: '내가 만든 리듬', beats: 4, sub: 2, steps: st.mine, say: '' });
  // 영상이나 곡에서 넘어온 연습은 학생이 골라 둔 설정을 건드리지 않는다
  const now = () => { const x = app.session; return { pat: (x?.patNow ?? x?.pat ?? st.pat) === 'mine' ? mineOf() : patternOf(x?.patNow ?? x?.pat ?? st.pat) || patternOf('four'), chords: (x ? x.chords : st.prog === 'custom' ? st.custom : (PROGRESSIONS.find((p) => p.id === st.prog) || PROGRESSIONS[0]).chords).map(chordOf), bars: x?.bars ?? st.bars }; };
  const setPat = (id) => { if (app.session) app.session.patNow = id; else { st.pat = id; app.save(); } };

  const big = h('p', { class: 'beat-now' }), after = h('p', { class: 'beat-next' }), say = h('p', { class: 'beat-say', role: 'status' });
  const wave = createWave({ onflip: flip });
  const go = button('시작', { ic: 'play', cls: 'main', onclick: () => { if (clock.on) stop(); else begin(); toTop(); } });
  const bpmNum = h('output', { class: 'bpm-num' }), range = h('input', { type: 'range', min: 40, max: 160, step: 1, 'aria-label': '빠르기', oninput: () => setBpm(range.value) });
  const bpm = h('div', { class: 'bpm' }, h('button', { type: 'button', class: 'btn round', 'aria-label': '5 느리게', onclick: () => setBpm(st.bpm - 5) }, icon('minus')), h('span', { class: 'bpm-val' }, bpmNum, h('small', { 'aria-hidden': 'true' }, '빠르기')), h('button', { type: 'button', class: 'btn round', 'aria-label': '5 빠르게', onclick: () => setBpm(st.bpm + 5) }, icon('plus')), range);
  const mode = choice('치는 방법', [['watch', '보고 듣기'], ['screen', '화면 줄'], ['mic', '내 우쿨렐레']], how, (v) => { how = v; restart(); idleSay(); });
  const pats = choice('리듬', [], '', (id) => { setPat(id); result = null; paint(); restart(); }, { cls: 'list' });
  const progs = choice('코드 차례', [], '', (id) => { if (id !== 'session') { app.session = null; st.prog = id; app.save(); } paint(); restart(); }, { cls: 'list' });
  const bars = choice('코드를 바꾸는 때', [[1, '한 마디마다'], [2, '두 마디마다']], st.bars, (v) => { if (app.session) app.session.bars = +v; else { st.bars = +v; app.save(); } restart(); });
  const tick = toggle('박자 소리', st.tick, (v) => { st.tick = v; app.save(); }), tone = toggle('코드 소리', st.chords, (v) => { st.chords = v; app.save(); });
  const customRow = h('div', { class: 'custom', hidden: true });
  const addSel = h('select', { class: 'select', 'aria-label': '더할 코드' }, CHORDS.map((c) => h('option', { value: c.id }, c.name)));
  const tip = h('p', { class: 'why tip' });
  const el = h('section', { 'aria-label': '리듬' }, h('h1', { class: 'sr' }, '리듬'), h('div', { class: 'beat-top' }, h('div', { class: 'beat-head' }, big, after, go), say), wave.el, bpm, mode, tip,
    h('div', { class: 'cols' }, pats, h('div', {}, progs, customRow, bars, h('div', { class: 'switches' }, tone, tick))), h('p', { class: 'fine' }, MIC_NOTE));

  function setBpm(v) { st.bpm = clampBpm(v); app.save(); paintBpm(); clock.setBpm(st.bpm); }
  function paintBpm() { text(bpmNum, st.bpm); if (+range.value !== st.bpm) range.value = st.bpm; range.style.setProperty('--p', `${(st.bpm - 40) / 1.2}%`); }
  function flip(k) {
    const p = now().pat; if (p.beats !== 4 || p.sub !== 2) { text(say, '이 리듬은 고칠 수 없어요. 여덟 칸 리듬을 골라 고쳐 봐요.'); return; }
    const a = [...p.steps]; a[k] = a[k] === '.' ? (k % 2 ? 'U' : 'D') : '.';
    if (!a.some((x) => x !== '.')) { text(say, '한 번은 쳐야 해요.'); return; }
    st.mine = a.join(''); app.save(); setPat('mine'); result = null; paint(); restart();
    wave.el.querySelectorAll('.hit')[k]?.focus({ preventScroll: true });
  }
  function paint() {
    const n = now();
    if (wave.pattern?.steps !== n.pat.steps || wave.pattern?.id !== n.pat.id) wave.set(n.pat);
    wave.setEditable(!clock.on && n.pat.beats === 4 && n.pat.sub === 2);
    pats.fill([...(st.mine ? [mineOf()] : []), ...PATTERNS].map((p) => [p.id, [h('span', { class: 'opt-name' }, p.name), miniPattern(p)]]), st.mine || '-'); pats.set(n.pat.id);
    progs.fill([...(app.session ? [['session', [h('span', { class: 'opt-name' }, app.session.title), h('span', { class: 'opt-sub' }, app.session.chords.join(' '))]]] : []), ...PROGRESSIONS.map((p) => [p.id, [h('span', { class: 'opt-name' }, p.name), h('span', { class: 'opt-sub' }, p.chords.join(' '))]]), ['custom', [h('span', { class: 'opt-name' }, '직접 만들기'), h('span', { class: 'opt-sub' }, st.custom.join(' '))]]], JSON.stringify([app.session?.title, app.session?.chords, st.custom]));
    progs.set(app.session ? 'session' : st.prog); bars.set(n.bars);
    show(customRow, !app.session && st.prog === 'custom');
    const all = () => [...customRow.querySelectorAll('button, select')], old = all(), had = old.indexOf(document.activeElement);
    put(customRow, st.custom.map((id, i) => h('button', { type: 'button', class: 'chord-pick small', 'aria-label': `${i + 1}번째 ${id} 빼기`, onclick: () => { if (st.custom.length > 1) { st.custom.splice(i, 1); app.save(); paint(); restart(); } } }, chordOf(id).name, icon('close'))), st.custom.length < MAX && h('span', { class: 'custom-add' }, addSel, h('button', { type: 'button', class: 'btn', onclick: () => { st.custom.push(addSel.value); app.save(); paint(); restart(); } }, icon('plus'), h('span', {}, '더하기'))));
    if (had >= 0) { const l = all(); l[had === old.length - 1 ? l.length - 1 : Math.min(had, l.length - 1)]?.focus({ preventScroll: true }); }
    text(tip, n.pat.tip || (n.pat.id === 'mine' ? '굵은 화살표를 누르면 헛치기가 되고, 고리를 누르면 치는 칸이 돼요.' : ''));
    tone.hidden = how !== 'watch'; tick.hidden = how === 'mic';
    paintBpm(); face(0, true);
    if (!clock.on) idleSay();
  }
  function idleSay() { if (clock.on) return; if (result) { text(say, result); return; } const p = now().pat; text(say, how === 'watch' ? (p.id === 'mine' ? '내가 만든 리듬이에요. 동그라미를 누르면 바뀌어요.' : p.say || '') : how === 'screen' ? '시작하면 위의 줄을 손가락으로 쓸어 내리고 올려요.' : '시작하면 소리 없이 손만 보여 줘요. 내 우쿨렐레로 맞춰 쳐요.'); }
  function face(k, still) {
    const n = now(), c = n.chords[k % n.chords.length], x = n.chords[(k + 1) % n.chords.length];
    text(big, c.name); text(after, n.chords.length > 1 ? `다음 ${x.name}` : ''); stage.setChord(c, still ? 300 : 260);
  }

  function restart() { if (!clock.on) { turn++; mic.close(); paint(); return; } stop(true); begin(); }
  async function begin() {
    const me = ++turn; result = null; sound.unlock(); if (how !== 'mic') mic.close();
    if (!sound.ready) { text(say, '소리를 불러오는 중이에요.'); const ok = await sound.load(); if (me !== turn) return; if (!ok) { text(say, '소리 파일을 못 읽었어요. 인터넷을 확인하고 다시 눌러 주세요.'); return; } }
    if (how === 'mic' && !mic.on) {
      text(say, '마이크를 켜는 중이에요. 허용을 물으면 눌러 주세요.');
      const r = await mic.open(); if (r === 'off' || me !== turn) { if (me === turn) idleSay(); return; }
      if (r !== 'ok') { text(say, MIC_SAY[r]); return; }
      mic.handlers.stop = (w) => { stop(); text(say, MIC_SAY[w]); };
    }
    const n = now(), p = n.pat, sl = slotsOf(p), B = p.beats, own = how !== 'watch';
    slotsLog = []; taps = []; shown = -1;
    if (how === 'mic') { mic.reset(); mic.deafen(B * 60 / st.bpm - 0.05); mic.handlers.onset = (o) => taps.push(o.at); }
    stage.setHands({ left: true, right: how !== 'screen' }); stage.setMode({ play: true, turn: false, tools: false });
    clock.start({
      bpm: st.bpm, from: -B, delay: 0.15,
      steps(b0, b1) {
        const out = [];
        for (let bar = Math.floor(b0 / B); bar * B < b1; bar++) {
          for (let i = 0; i < sl.length; i++) {
            const x = sl[i], b = bar * B + x.beat; if (b < b0 - 1e-9 || b >= b1 - 1e-9) continue;
            out.push({ b, run: (t) => step(bar, x, i, t) });
          }
        }
        return out;
      },
      frame(b) {
        if (b < -B) return;                             // 첫 박을 기다리는 짧은 틈
        wave.at(b, clock.bpm || st.bpm);
        if (b < 0) { const k = Math.max(0, Math.floor(b + B)); if (shown !== k - 100) { shown = k - 100; text(say, SAYNUM[k] || ''); } return; }
        const bar = Math.floor(b / B), k = Math.floor(bar / n.bars) % n.chords.length;
        if (shown !== bar) { shown = bar; face(k); text(say, p.say || ''); }
      },
    });
    function step(bar, x, i, t) {
      const dur = x.len * 60 / clock.bpm, nx = sl[(i + 1) % sl.length], count = bar < 0;
      if (how !== 'screen') stage.swing(t, x.down, !count && x.hit, dur, bar === -1 && i === sl.length - 1 ? sl[0].hit : !count && nx.hit);
      if (Number.isInteger(x.beat) && (count || (st.tick && how !== 'mic'))) sound.hit('tap', { when: t, gain: x.beat === 0 ? 0.52 : 0.32, rate: x.beat === 0 ? 1.25 : 1 });
      if (count) return;
      const c = n.chords[Math.floor(bar / n.bars) % n.chords.length];
      if (own) { slotsLog.push({ t, hit: x.hit, i, bar }); return; }
      if (!x.hit) return;
      if (x.cut) { if (st.chords) { sound.cut(t); for (let q = 0; q < 4; q++) stage.mute(q, t); } return; }
      if (st.chords) sound.strum(c.frets, { when: t, down: x.down, gain: x.accent ? 0.82 : 0.62, onString: (q, tt, g) => stage.pluck(q, c.frets[q], g, tt) });
    }
    go.set('멈추기', 'stop'); el.classList.add('is-playing'); wave.setEditable(false);
  }
  function stop(quiet) {
    turn++; const was = clock.on, bpmWas = clock.bpm, tEnd = sound.now(); clock.stop(); stage.clear(); sound.hush(0.05);
    mic.handlers.onset = null; if (!quiet) mic.close();
    if (!was) { if (!quiet) idleSay(); return; }
    go.set('시작', 'play'); el.classList.remove('is-playing'); wave.at(null);
    stage.setHands({ right: how !== 'screen' }); stage.setMode({ play: true, turn: true, tools: false });
    wave.setEditable(now().pat.beats === 4 && now().pat.sub === 2);
    if (quiet) return;
    if (how !== 'watch') judge(slotsLog.filter((x) => x.t < tEnd - 0.1), bpmWas);
    face(0, true); idleSay();
  }
  function judge(log, at) {
    const p = now().pat, sl = wave.slots, want = log.filter((x) => x.hit);
    if (want.length < 4) { result = '두 마디 넘게 치면 어땠는지 알려 줄게요.'; return; }
    const r = readTiming(log, taps, Math.min(...sl.map((x) => x.len)) * 60 / at), got = r.hits.filter((x) => x.d != null);
    if (got.length < want.length * 0.4) { result = taps.length < 3 ? (how === 'mic' ? '우쿨렐레 소리가 잘 안 들렸어요. 마이크 가까이에서 다시 쳐 봐요.' : '줄을 쓸어 내리고 올리며 함께 쳐 봐요.') : `박을 많이 놓쳤어요. 빠르기를 ${roJosa(String(clampBpm(at - 15)))} 낮추거나 첫 박만 쳐 봐요.`; if (taps.length >= 3) wave.scatter(got.map((x) => ({ k: x.i, d: x.d })), at); return; }
    wave.scatter(got.slice(-60).map((x) => ({ k: x.i, d: x.d })), at);
    const sp = r.spread * 1000, out = [sp < 28 ? '아주 고르게 쳤어요.' : sp < 48 ? '고르게 쳤어요.' : sp < 80 ? '조금 들쭉날쭉해요.' : '치는 때가 들쭉날쭉해요. 조금 느리게 해 봐요.'];
    // 유난히 빠르거나 늦은 칸 하나만 짚는다
    let worst = null; sl.forEach((x, k) => { const v = got.filter((g) => g.i === k).map((g) => g.d); if (v.length >= 3) { const m = v.reduce((q, w) => q + w, 0) / v.length; if (Math.abs(m) > Math.max(0.032, 3 * r.spread / Math.sqrt(v.length)) && (!worst || Math.abs(m) > Math.abs(worst.m))) worst = { k, m }; } });
    if (Math.abs(r.drift) > 0.012) out.push(r.drift < 0 ? '갈수록 빨라졌어요.' : '갈수록 느려졌어요.');
    else if (worst) { const x = sl[worst.k]; out.push(`${Math.floor(x.beat) + 1}박 ${x.down ? '내려치기' : '올려치기'}가 조금 ${worst.m < 0 ? '빨라요' : '늦어요'}.`); }
    if (r.missed > want.length * 0.12) out.push(`${want.length}번 중 ${r.missed}번을 놓쳤어요.`);
    else if (r.extra > want.length * 0.15) out.push('헛치기 칸에서 줄을 건드렸어요.');
    else if (sp < 48 && out.length === 1) out.push(at < 150 ? `빠르기를 ${roJosa(String(clampBpm(at + 10)))} 올려 봐요.` : '');
    result = out.slice(0, 3).join(' ').trim();
  }
  return {
    el, title: () => '리듬', stop: () => stop(),
    back: () => app.session?.back, backLabel: () => (app.session ? app.session.title : ''),
    enter() { stage.setActive(true); stage.setLabels({ frets: false }); stage.setHands({ left: true, right: how !== 'screen' }); stage.setView('both'); stage.setMode({ play: true, turn: true, tools: false }); result = null; paint(); if (location.hash === '#rhythm' && !app.session) app.retitle?.(); },
    leave() { stop(); wave.scatter([]); mic.close(); stage.setHands({ right: false }); stage.setLabels({ frets: true }); },
    onPluck() {
      if (how !== 'screen' || !clock.on) return;
      const n = sound.now(); if (n - lastPluck > 0.09 || n - lastTap > 0.22) { lastTap = n; taps.push(n); } lastPluck = n;
    },
  };
}
