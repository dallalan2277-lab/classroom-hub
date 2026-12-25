// 코드: 누르면 바로 들리고 손이 움직인다.
import { h, icon, link, text, put, show, toTop } from './dom.js';
import { GROUPS, chordOf, hasChord, fingerLines } from '../data/music.js';
import { chordBox } from './chordbox.js';

// 바꾸기 연습에서 바로 이어 볼 짝
export const PARTNER = { C: 'Am', Am: 'F', F: 'G7', G7: 'C', G: 'Em', Em: 'C', Dm: 'G7', D: 'G', A: 'D', A7: 'D', C7: 'F', E7: 'Am', Em7: 'C', Cmaj7: 'Am', D7: 'G', B7: 'Em', Am7: 'C', Gsus4: 'G', 'F#m': 'D', Gm: 'C7', Csus4: 'C', Esus4: 'E7', Gm7: 'C7', Gmaj7: 'C', Cm: 'G7', Bm7: 'E7', Bb: 'F', Bm: 'G', B: 'Em' };

export default function create(app) {
  const { data, stage } = app;
  let cur = null;
  const name = h('button', { type: 'button', class: 'chord-name', onclick: () => stage.strum(cur) });
  const tones = h('p', { class: 'tones' }), fingers = h('ul', { class: 'fingers' }), box = h('div', { class: 'now-box' });
  const mine = link('내 소리 확인', '#check', { ic: 'mic', cls: 'main' });
  const swap = link('코드 바꾸기', '#change', { ic: 'swap' });
  // 오늘 조율한 기록이 없으면 먼저 조율하게 권한다. 줄이 틀어져 있으면 손을 잘 짚어도 코드가 맞게 안 들린다
  const tuneHint = h('p', { class: 'tune-hint' }, '치기 전에 줄부터 맞춰요. ', h('a', { href: '#tune' }, '조율하기'));
  // 프렛이라는 말은 처음 며칠만 풀어 준다(소리 확인을 한 번이라도 마치면 숨긴다)
  const fretHint = h('p', { class: 'why fret-hint' }, '프렛은 쇠막대로 나뉜 칸이에요. 줄감개 쪽부터 1, 2, 3이에요.');
  const items = new Map();
  const rows = GROUPS.map((g, k) => h('div', { class: 'chords', role: 'group', 'aria-label': g.name }, g.ids.map((id) => {
    const c = chordOf(id), b = h('button', { type: 'button', class: 'chord-pick', onclick: () => { app.go(`#chord/${encodeURIComponent(id)}`, { replace: true }); stage.strum(c); if (k) toTop(); } }, c.name, h('span', { class: 'done', hidden: true }, icon('check'), h('span', { class: 'sr' }, '확인함')));
    items.set(id, b); return b;
  })));
  const groups = GROUPS.slice(1).map((g, i) => h('section', { class: 'group' }, h('h2', { class: 'group-name' }, g.name), g.note && h('p', { class: 'why group-note' }, g.note), rows[i + 1]));
  const songs = link('이 코드가 나오는 곡', '#songs', { cls: 'plain', ic: 'right' });
  const el = h('section', { 'aria-label': '코드' },
    h('div', { class: 'now' }, h('h1', { class: 'now-name' }, name), h('div', { class: 'now-text' }, tones, fingers), box), rows[0],
    tuneHint, h('div', { class: 'acts' }, mine, swap), fretHint, h('div', { class: 'groups' }, groups), h('div', { class: 'acts end' }, songs));

  function update([id]) {
    const c = chordOf(hasChord(id) ? id : hasChord(data.chord) ? data.chord : 'C');
    if (c === cur) { paintDone(); return; }
    cur = c; data.chord = c.id; app.save();
    text(name, c.name); name.setAttribute('aria-label', `${c.name}(${c.say}) 코드 소리 듣기`); name.dataset.len = c.name.length;
    text(tones, c.tones.split(' ').join(' · ')); tones.setAttribute('aria-label', `이 코드의 음: ${c.tones}`);
    const lines = fingerLines(c);
    put(fingers, lines.length ? lines.map((l) => h('li', {}, h('i', { class: 'finger-no', 'aria-hidden': 'true' }, String(l.f)), h('b', {}, l.name), ` ${l.text}`)) : h('li', {}, '누르는 줄이 없어요. 네 줄을 그대로 쳐요.'));
    put(box, chordBox(c));
    for (const [k, b] of items) b.setAttribute('aria-pressed', String(k === c.id));
    mine.href = `#check/${encodeURIComponent(c.id)}`; swap.href = `#change/${encodeURIComponent(c.id)}-${encodeURIComponent(PARTNER[c.id] || 'C')}`; songs.href = `#songs/${encodeURIComponent(c.id)}`;
    stage.setChord(c); paintDone(); app.screen && app.retitle?.();
  }
  function paintDone() { show(fretHint, !Object.keys(data.passed).length); show(tuneHint, !(Date.now() - (data.tuned || 0) < 12 * 3600e3)); for (const [k, b] of items) show(b.querySelector('.done'), !!data.passed[k]); }
  return {
    el, title: () => `${cur?.name || ''} 코드`, update,
    enter(args) { stage.setActive(true); stage.setHands({ left: true, right: false }); cur = null; update(args); stage.setView(data.view || 'front'); },
  };
}
