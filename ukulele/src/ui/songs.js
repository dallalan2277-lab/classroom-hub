// 곡 고르기: 반주에 맞춰 치는 곡, 영상 보며 치는 곡, 주법 영상
// 좁은 화면은 묶음을 하나씩 보여 주고(위쪽 세 단추), 넓은 화면은 두 묶음을 나란히 놓는다. 어느 쪽인지는 CSS가 정한다
import { h, icon, button, put, show, choice } from './dom.js';
import { SONGS, readSong } from '../data/songs.js';
import { chordOf, hasChord, CHORDS } from '../data/music.js';

const KINDS = [['play', '반주 곡', '반주에 맞춰 치는 곡'], ['song', '영상 곡', '영상 보며 치는 곡'], ['lesson', '주법 영상', '주법을 배우는 영상']];
const NONE = '맞는 곡이 없어요.';

export default function create(app) {
  const { data, stage } = app;
  let kind = 'play', want = '', q = '', loaded = false, rows = [], arrive = false;      // want: 거르기('', 'can', 'few' 또는 코드 이름)
  const names = (ids) => ids.map((id) => chordOf(id)?.name || id).join('  ');
  const knows = (ids) => ids.length > 0 && ids.every((id) => data.passed[id]);

  const tabs = choice('곡 고르기', KINDS.map(([k, short]) => [k, short]), kind, (v) => { kind = v; paint(); }, { cls: 'thirds', hideLegend: true });
  const filter = h('select', { class: 'select', 'aria-label': '코드로 거르기', onchange: () => { want = filter.value; paint(); } },
    h('option', { value: '' }, '모든 코드'), h('option', { value: 'can' }, '확인한 코드만'), h('option', { value: 'few' }, '코드 네 개까지'),
    h('optgroup', { label: '이 코드가 나오는 곡' }, CHORDS.map((c) => h('option', { value: c.id }, c.name))));
  const find = h('input', { type: 'search', class: 'select find', placeholder: '제목·가수', 'aria-label': '제목이나 가수로 찾기', enterkeyhint: 'search', oninput: () => { q = find.value.trim().toLowerCase().replace(/\s/g, ''); paint(); } });
  const secs = {}, lists = {}, empty = {};
  for (const [k, , name] of KINDS) {
    lists[k] = h('ul', { class: 'songs' }); empty[k] = h('div', { class: 'none', role: 'status', hidden: true });
    secs[k] = h('section', { class: `group k-${k}` }, h('h2', { class: 'group-title' }, name), lists[k], empty[k]);
  }
  const el = h('section', { 'aria-label': '곡' }, h('h1', { class: 'sr' }, '곡'), tabs, h('div', { class: 'filters' }, filter, find), h('div', { class: 'song-cols' }, secs.play, secs.song), secs.lesson);

  function row(k, item, href, chords, sub) {
    const li = h('li', {}, h('a', { class: 'song-row', href }, h('span', { class: 'song-title' }, item.title, sub && h('span', { class: 'song-by' }, sub)), chords.length > 0 && h('span', { class: 'song-chords' }, names(chords)), icon('right')));
    rows.push({ li, kind: k, chords, key: `${item.title}${item.by || item.from || ''}`.toLowerCase().replace(/\s/g, '') });
    return li;
  }
  function build() {
    if (loaded) return; loaded = true;
    put(lists.play, SONGS.map((s) => row('play', s, `#song/${s.id}`, readSong(s).chords)));
    app.loadVideos().then((list) => {
      const chordCount = (v) => v.chords.length || 99;
      put(lists.song, list.filter((v) => v.kind === 'song').sort((a, b) => chordCount(a) - chordCount(b)).map((v) => row('song', v, `#video/${v.id}`, v.chords, v.by.replace(/\s*\(.*\)$/, ''))));
      put(lists.lesson, list.filter((v) => v.kind === 'lesson').map((v) => row('lesson', v, `#video/${v.id}`, [], v.channel)));
      paint();
    }).catch(() => { for (const k of ['song', 'lesson']) put(lists[k], h('li', { class: 'why' }, '영상 목록을 못 불러왔어요. 인터넷을 확인하고 새로 고쳐 주세요.')); });
  }
  function paint() {
    const n = { play: 0, song: 0, lesson: 0 }, has = (k) => rows.some((r) => r.kind === k);
    for (const r of rows) {
      const on = (!q || r.key.includes(q)) && (!want || (r.kind !== 'lesson' && (want === 'can' ? knows(r.chords) : want === 'few' ? r.chords.length <= 4 : r.chords.includes(want))));
      show(r.li, on); if (on) n[r.kind]++;
    }
    // 코드를 정해 들어왔는데 지금 묶음에 맞는 곡이 없으면 있는 묶음을 연다
    if (arrive && has('song')) { arrive = false; if (want && !n[kind]) kind = KINDS.map(([k]) => k).find((k) => n[k]) || kind; }
    tabs.set(kind); el.dataset.kind = kind;
    const known = Object.keys(data.passed).length;
    for (const [k] of KINDS) {
      const no = has(k) && !n[k]; secs[k].classList.toggle('is-none', no); show(empty[k], no); if (!no) { put(empty[k]); continue; }
      const other = KINDS.filter(([o]) => o !== k && n[o] > 0);
      put(empty[k], h('p', { class: 'why' }, want === 'can' && !known ? '아직 확인한 코드가 없어요. 코드 화면에서 ‘내 소리 확인’을 하면 여기에 칠 수 있는 곡이 모여요.' : k === 'lesson' ? '맞는 영상이 없어요.' : NONE),
        h('div', { class: 'acts' }, other.map(([o, short]) => button(`${short} ${n[o]}개 보기`, { cls: 'to-other', onclick: () => { kind = o; paint(); } })), (want || q) && button('모두 보기', { onclick: () => { want = q = find.value = ''; filter.value = ''; paint(); } })));
    }
    // 넓은 화면에서는 거르는 동안 빈 주법 영상 묶음을 접는다
    show(secs.lesson, n.lesson > 0 || kind === 'lesson');
  }
  function update([a]) {
    if (a === 'can' || (a && hasChord(a))) { want = a; q = find.value = ''; arrive = true; history.replaceState(null, '', '#songs'); }      // 한 번만 쓴다: 뒤로 돌아왔을 때 학생이 바꾼 거르기·찾기를 지키게
    filter.value = want; build(); paint();
  }
  return { el, remember: true, title: () => '곡', update, enter(args) { stage.setActive(true); stage.setHands({ left: false, right: false }); stage.hideFingers(true); stage.setView('strip'); stage.setMode({ tools: false }); update(args); }, leave() { stage.hideFingers(false); } };
}
