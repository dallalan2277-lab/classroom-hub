// 영상 보며 치기. 영상은 한 번 열면 화면을 옮겨도 지우지 않고 멈춰만 둔다(연습하고 돌아오면 그 자리부터 잇는다).
import { h, icon, button, link, text, put, show } from './dom.js';
import { chordOf, hasChord } from '../data/music.js';
import { PATTERNS } from '../data/patterns.js';
import { chordBox } from './chordbox.js';

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const HOSTS = ['https://www.youtube-nocookie.com', 'https://www.youtube.com'];

// 영상 만든 이가 붙인 영어 차례 이름을 우리말로
const PARTS = [[/^play along.*/i, '함께 치기'], [/^intro$/i, '처음'], [/^chords?( \(.*\))?$/i, '코드'], [/^strumming pattern.*/i, '리듬 배우기'], [/^cutting$/i, '컷'], [/^verse rhythm$/i, '앞부분 리듬'], [/^pre-?ch\w* rhythm$/i, '후렴 바로 앞 리듬'], [/^ch\w* rhythm$/i, '후렴 리듬'], [/^slow go go rhythm\s*(\d?).*/i, '슬로우고고 리듬 $1']];
const easy = (t) => { for (const [re, to] of PARTS) if (re.test(t)) return t.replace(re, to).trim(); return t.replace(/컷팅/g, '컷'); };

// teacher: 유튜브로 나가는 단추를 보일지. 수업용 학생에게는 숨긴다(새 창이 자리 비움으로 기록된다). 공개용은 기록이 없어 누구에게나 보인다
export default function create(app) {
  const { stage } = app, teacher = !inClassroom || !!globalThis.Classroom?.isTeacher || /[?&](교사|teacher)/.test(decodeURIComponent(location.search));
  let v = null, frame = null, playing = '', slow = 0, alive = false;
  const screen = h('div', { class: 'tv' }), title = h('h1', { class: 'song-name' }), by = h('p', { class: 'why' }), noteP = h('p', { class: 'why' }), capo = h('p', { class: 'why', hidden: true }), low = h('p', { class: 'why', hidden: true }, '솔 줄이 낮은 우쿨렐레(Low G)로 찍었어요. 내 우쿨렐레로 쳐도 돼요. 소리만 조금 달라요.');
  const boxes = h('div', { class: 'boxes' }), chapters = h('div', { class: 'chapters' }), flow = h('dl', { class: 'flow' });
  const chapSec = h('section', { class: 'group' }, h('h2', { class: 'group-name' }, '영상에서 골라 보기'), chapters);
  const practice = link('이 코드로 리듬 연습', '#rhythm', { cls: 'main', ic: 'right', onclick: () => { app.session = { title: v.title, chords: (v.prog?.length ? v.prog : v.chords.slice(0, 8)).filter(hasChord), pat: v.pat || 'four', bars: v.bars || 1, back: `#video/${v.id}` }; } });
  const swap = link('코드 바꾸기', '#change', { ic: 'swap', onclick: () => { app.from = { label: v.title, hash: `#video/${v.id}` }; } });
  const trouble = h('div', { class: 'tv-trouble', role: 'status', hidden: true });
  const el = h('section', { 'aria-label': '영상' }, screen, trouble, h('div', { class: 'video-body' }, h('div', {}, title, by, boxes, noteP, capo, low, h('div', { class: 'acts' }, practice, swap), flow), chapSec));

  const send = (func, args = []) => frame?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  addEventListener('message', (e) => {
    if (!frame || e.source !== frame.contentWindow || !HOSTS.includes(e.origin)) return;
    alive = true; clearTimeout(slow); show(trouble, false);
    let d; try { d = JSON.parse(e.data); } catch { return; }
    if (d.event === 'onError') fail('이 영상은 지금 여기서 열리지 않아요.');
    if ((el.hidden || document.hidden) && d.info?.playerState === 1) pause();      // 떠난 뒤에 늦게 켜진 영상
    const t = d.info?.currentTime; if (typeof t === 'number') now(t);
  });
  function now(t) { if (!v?.chapters.length) return; let k = -1; v.chapters.forEach(([s], i) => { if (t >= s - 0.5) k = i; }); [...chapters.children].forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))); }
  function fail(msg) { put(trouble, h('p', {}, msg), button('다시 열기', { ic: 'redo', onclick: () => open(0) }), teacher && link('유튜브에서 열기', `https://www.youtube.com/watch?v=${v.yt}`, { ic: 'out', target: '_blank', rel: 'noopener' })); show(trouble, true); }

  function open(at) {
    clearTimeout(slow); show(trouble, false); alive = false; playing = v.id;
    const q = new URLSearchParams({ autoplay: 1, playsinline: 1, rel: 0, enablejsapi: 1, ...(at ? { start: Math.floor(at) } : {}), ...(location.protocol.startsWith('http') ? { origin: location.origin } : {}) });
    frame = h('iframe', { src: `${HOSTS[0]}/embed/${v.yt}?${q}`, title: v.ytTitle || v.title, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', referrerpolicy: 'strict-origin-when-cross-origin', allowfullscreen: true });
    frame.addEventListener('load', () => { const f = frame; let n = 0; const hi = () => { if (frame !== f || alive || n++ > 20) return; f.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*'); setTimeout(hi, 500); }; hi(); });
    put(screen, frame);
    // 느린 학교 와이파이에서는 오래 걸리기도 한다. 영상을 지우지 않고 안내만 보탠다
    slow = setTimeout(() => { if (!alive) fail('영상이 늦게 열리고 있어요. 조금 더 기다리거나 다시 열어 주세요.'); }, 20000);
  }
  function poster() {
    frame = null; playing = '';
    put(screen, h('button', { type: 'button', class: 'poster', onclick: () => { app.sound.hush(); open(0); } }, h('img', { src: `https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg`, alt: '', referrerpolicy: 'no-referrer', loading: 'eager' }), h('span', { class: 'poster-go' }, icon('play'), h('span', {}, `${inClassroom ? '' : '유튜브 '}영상 보기 ${mmss(v.sec)}`))));
  }
  const pause = () => send('pauseVideo');
  // 아직 안 열린 영상은 멈추라는 말을 못 들으므로 거둬들인다(떠난 뒤에 소리만 나지 않게)
  const quiet = () => { clearTimeout(slow); if (!frame) return; if (alive) pause(); else { show(trouble, false); poster(); } };

  function update([id]) {
    app.loadVideos().then((list) => {
      //#public
      if (!list.some((q) => q.id === id)) { if (app.screenId === 'video' && location.hash.endsWith(id ? `/${encodeURIComponent(id)}` : '#video')) app.lose('찾는 영상이 없어요. 다른 영상을 골라 보세요.'); return; }      // 목록을 받는 사이에 다른 화면으로 갔으면 그대로 둔다
      //#end
      const x = list.find((q) => q.id === id) || list[0]; if (v?.id === x.id) return; v = x;
      clearTimeout(slow); show(trouble, false); poster();
      text(title, v.title); text(by, [v.by, v.kind === 'lesson' && v.arr].filter(Boolean).join(' · ')); if (!inClassroom) text(by, `${by.textContent} · 유튜브 ${v.channel}`); text(noteP, v.note || ''); show(low, !!v.lowG); show(capo, !!v.capo); if (v.capo) text(capo, `카포(줄을 한꺼번에 눌러 주는 집게)를 ${v.capo}프렛에 끼우고 찍었어요. 카포 없이 치면 영상보다 소리가 낮아요.`);
      const cs = v.chords.filter(hasChord).map(chordOf);
      put(boxes, cs.map((c) => h('button', { type: 'button', class: 'box-btn', 'aria-label': `${c.name} 코드 소리 듣기`, onclick: () => { pause(); app.stage.strum(c); } }, h('span', {}, c.name), chordBox(c))));
      put(chapters, v.chapters.map(([s, label]) => h('button', { type: 'button', class: 'chapter', onclick: () => { if (playing !== v.id) open(s); else { send('seekTo', [s, true]); send('playVideo'); } } }, h('span', { class: 'time' }, mmss(s)), h('span', {}, easy(label)))));
      show(chapSec, v.chapters.length > 0);
      const beat = v.pat && PATTERNS.find((p) => p.id === v.pat);
      // 빗금은 '한 마디에 두 코드'라는 뜻이라 분수 코드로 읽히지 않게 마디 줄로 나눠 적는다
      put(flow, (v.flow || []).map(([a, b, c]) => [h('dt', {}, a), h('dd', {}, b.split(' ').map((x) => x.replace('/', '·')).join(' | '), h('span', {}, ` ${[c, b.includes('/') && !c && '점으로 이은 두 코드는 반 마디씩'].filter(Boolean).join(' ')}`))]), beat && [h('dt', {}, '리듬'), h('dd', {}, beat.name)]);
      show(practice, cs.length > 0); show(swap, cs.length > 1); if (cs.length > 1) swap.href = `#change/${encodeURIComponent(cs[0].id)}-${encodeURIComponent(cs[1].id)}`;
      if (app.screenId === 'video') app.retitle();
    }).catch(() => { put(screen, h('p', { class: 'tv-empty' }, '영상 목록을 못 불러왔어요. 인터넷을 확인하고 새로 고쳐 주세요.')); });
  }
  return { el, title: () => v?.title || '영상', update, back: () => '#songs', backLabel: () => '곡 목록', enter(args) { stage.setActive(false); update(args); }, leave: quiet, stop: quiet };
}
