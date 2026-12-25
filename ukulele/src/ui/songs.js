// 곡 고르기: 바로 반주가 나오는 멜로디 곡과 영상으로 치는 노래
import { h, icon, link, text, put, show, choice } from './dom.js';
import { SONGS, readSong } from '../data/songs.js';
import { chordOf, hasChord, CHORDS } from '../data/music.js';

export default function create(app) {
  const { data, stage } = app;
  let mode = 'all', only = null, q = '', loaded = false, rows = [];
  const names = (ids) => ids.map((id) => chordOf(id)?.name || id).join('  ');
  const knows = (ids) => ids.length > 0 && ids.every((id) => data.passed[id]);

  const pick = choice('곡 거르기', [['all', '모두'], ['can', '잡아 본 코드만'], ['few', '네 코드까지']], mode, (v) => { mode = v; paint(); }, { hideLegend: true });
  const chordSel = h('select', { class: 'select', 'aria-label': '이 코드가 나오는 곡', onchange: () => { only = chordSel.value || null; paint(); } }, h('option', { value: '' }, '코드로 찾기'), CHORDS.map((c) => h('option', { value: c.id }, c.name)));
  const find = h('input', { type: 'search', class: 'select find', placeholder: '제목으로 찾기', 'aria-label': '제목으로 찾기', oninput: () => { q = find.value.trim().toLowerCase().replace(/\s/g, ''); paint(); } });
  const lists = { play: h('ul', { class: 'songs' }), song: h('ul', { class: 'songs' }), lesson: h('ul', { class: 'songs' }) };
  const heads = { play: '반주에 맞춰 바로 치는 곡', song: '영상을 보며 치는 노래', lesson: '주법을 배우는 영상' };
  const secs = Object.fromEntries(Object.entries(lists).map(([k, ul]) => [k, h('section', { class: 'group' }, h('h2', { class: 'group-name' }, heads[k]), ul)]));
  const none = h('p', { class: 'why', role: 'status', hidden: true });
  const el = h('section', { 'aria-label': '곡' }, h('h1', { class: 'sr' }, '곡'), h('div', { class: 'filters' }, pick, h('div', { class: 'filters-more' }, chordSel, find)), none, h('div', { class: 'song-cols' }, secs.play, secs.song), secs.lesson);

  function row(kind, item, href, chords, extra) {
    const li = h('li', {}, h('a', { class: 'song-row', href }, h('span', { class: 'song-title' }, item.title), h('span', { class: 'song-chords' }, chords.length ? names(chords) : extra || ''), icon('right')));
    rows.push({ li, kind, chords, key: `${item.title}${item.by || item.from || ''}`.toLowerCase().replace(/\s/g, '') });
    return li;
  }
  function build() {
    if (loaded) return; loaded = true;
    put(lists.play, SONGS.map((s) => row('play', s, `#song/${s.id}`, readSong(s).chords)));
    app.loadVideos().then((list) => {
      const chordCount = (v) => v.chords.length || 99;
      put(lists.song, list.filter((v) => v.kind === 'song').sort((a, b) => chordCount(a) - chordCount(b)).map((v) => row('song', v, `#video/${v.id}`, v.chords)));
      put(lists.lesson, list.filter((v) => v.kind === 'lesson').map((v) => row('lesson', v, `#video/${v.id}`, [], v.channel)));
      paint();
    }).catch(() => { put(lists.song, h('li', { class: 'why' }, '영상 목록을 못 불러왔어요. 인터넷을 확인하고 새로 고쳐 주세요.')); });
  }
  function paint() {
    const n = { play: 0, song: 0, lesson: 0 };
    for (const r of rows) {
      const on = (!q || r.key.includes(q)) && (r.kind === 'lesson' ? mode === 'all' && !only : (!only || r.chords.includes(only)) && (mode !== 'can' || knows(r.chords)) && (mode !== 'few' || r.chords.length <= 4));
      show(r.li, on); if (on) n[r.kind]++;
    }
    for (const k in secs) show(secs[k], n[k] > 0 || (k === 'song' && !rows.some((r) => r.kind === 'song')));
    const any = n.play + n.song + n.lesson > 0, known = Object.keys(data.passed).length;
    show(none, !any); text(none, mode === 'can' && !known ? '아직 확인한 코드가 없어요. 코드 화면에서 ‘내 소리 확인’을 하면 여기에 칠 수 있는 곡이 모여요.' : '맞는 곡이 없어요.');
  }
  function update([a]) {
    if (a === 'can') { mode = 'can'; only = null; } else if (a && hasChord(a)) { only = a; mode = 'all'; }
    pick.set(mode); chordSel.value = only || ''; build(); paint();
  }
  return { el, remember: true, title: () => '곡', update, enter(args) { stage.setActive(true); stage.setHands({ left: false, right: false }); stage.hideFingers(true); stage.setView('strip'); stage.setMode({ tools: false }); update(args); }, leave() { stage.hideFingers(false); } };
}
