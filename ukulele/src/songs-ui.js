import catalog from './songs.json';
import { BARRE_CHORD_2D, BARRE_GUIDE_VIDEO_ID, CHORDS, FINGER_COLORS, FINGER_NAMES, STRINGS, silencePreview, strum, webglAvailable } from './app.js';

const { songs } = catalog;
const barreGuide = songs.find(({ video }) => video.videoId === BARRE_GUIDE_VIDEO_ID);
const chords3D = new Map(CHORDS.map((chord) => [normalizeChord(chord.id), chord]));
const barreChords = new Map(Object.values(BARRE_CHORD_2D).map((chord) => [normalizeChord(chord.id), chord]));
const levels = [
  ['all', '전체'],
  ['beginner', '초급 (코드 ≤4)'],
  ['intermediate', '중급 (코드 5~6)'],
  ['advanced', '고급 (코드 ≥7)'],
  ['special', '주법·타브 특강'],
];
const apiTimeoutMs = 12000;
const videoErrors = {
  2: '영상 주소를 확인할 수 없어요.',
  5: '이 브라우저에서 영상을 재생하지 못했어요.',
  100: '삭제되었거나 비공개로 바뀐 영상이에요.',
  101: '이 페이지 안에서 재생할 수 없어요. YouTube에서 직접 열어 주세요.',
  150: '이 페이지 안에서 재생할 수 없어요. YouTube에서 직접 열어 주세요.',
  153: 'YouTube가 이 페이지의 영상 요청을 확인하지 못했어요. YouTube에서 직접 열어 주세요.',
};

function normalizeChord(value) {
  const id = value.normalize('NFKC').replaceAll('♭', 'b').replaceAll('♯', '#').replace(/M7$/, 'maj7');
  return id[0].toUpperCase() + id.slice(1).toLowerCase();
}

const songEntries = songs.map((song) => ({
  song,
  chords: new Set(song.confirmedChords.map(normalizeChord)),
  text: [song.songTitle, song.artistOrOrigin, song.video.title, song.video.channel, song.genre,
    song.strum, song.arrangementName, song.levelLabel, song.tuning.label].filter(Boolean).join(' ').normalize('NFKC').toLowerCase(),
}));

const filterChords = [...new Map(songs.flatMap((song) => song.confirmedChords)
  .map((id) => [normalizeChord(id), id])).values()];

let apiRequest;
let apiRetries = 0;
function loadYouTubeAPI() {
  if (apiRequest) return apiRequest;
  if (window.YT?.Player) return Promise.resolve(window.YT);

  const script = document.createElement('script');
  const apiUrl = new URL('https://www.youtube.com/iframe_api');
  // Retry with a new URL so the browser cannot reuse a stalled script request.
  if (apiRetries) apiUrl.searchParams.set('retry', apiRetries);
  script.src = apiUrl.href;
  script.async = true;
  const previous = window.onYouTubeIframeAPIReady;
  apiRequest = new Promise((resolve, reject) => {
    function cleanup() {
      clearTimeout(timer);
      script.onerror = null;
      if (window.onYouTubeIframeAPIReady === onReady) window.onYouTubeIframeAPIReady = previous;
    }
    function fail(message) {
      cleanup();
      apiRetries++;
      script.remove();
      reject(new Error(message));
    }
    function onReady() {
      if (window.YT?.Player) {
        cleanup();
        resolve(window.YT);
      }
      previous?.();
    }
    const timer = setTimeout(() => fail('YouTube 연결에 응답이 없어요.'), apiTimeoutMs);
    window.onYouTubeIframeAPIReady = onReady;
    script.onerror = () => fail('YouTube 재생 도구를 불러오지 못했어요.');
    document.head.appendChild(script);
  }).finally(() => { apiRequest = null; });
  return apiRequest;
}

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label) node.textContent = label;
  return node;
}

function button(label, action, className) {
  const node = element('button', className, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function displayChord(id) {
  return id.replace('b', '♭').replace('#', '♯');
}

function drawSongChordSvg(svg, chord) {
  const fretY = (fret) => 12 + (fret - 0.5) * 11;
  const stringX = (i) => 10 + 16 * i;
  const fretRows = Math.max(4, ...chord.frets);
  const bottom = 12 + fretRows * 11;
  svg.setAttribute('viewBox', `0 0 68 ${bottom + 13}`);
  svg.innerHTML = `
    <path d="M10 12H58" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <path d="${STRINGS.map((_, i) => `M${stringX(i)} 12V${bottom}`).join(' ')}
             ${Array.from({ length: fretRows }, (_, i) => `M10 ${23 + i * 11}H58`).join(' ')}"
          fill="none" stroke="#72766f"/>
    ${chord.barre ? `<path d="M${stringX(chord.barre.from)} ${fretY(chord.barre.fret)}H${stringX(chord.barre.to)}"
          fill="none" stroke="${FINGER_COLORS[1]}" stroke-width="8" stroke-linecap="round"/>` : ''}
    ${STRINGS.map(({ en }, i) => {
      const x = stringX(i);
      const fret = chord.frets[i], finger = chord.fingers[i];
      const y = fretY(fret);
      const dot = fret
        ? `<circle cx="${x}" cy="${y}" r="4.6" fill="${FINGER_COLORS[finger]}"/>
           <text x="${x}" y="${y}" dy=".34em" font-size="7" font-weight="800" fill="white">${finger}</text>`
        : `<circle cx="${x}" cy="6" r="2.6" fill="none" stroke="currentColor"/>`;
      return `<g text-anchor="middle">${dot}<text x="${x}" y="${bottom + 10}" font-size="8" fill="currentColor">${en}</text></g>`;
    }).join('')}
  `;
}

function practiceRequest(song) {
  const link = song.practiceLink;
  if (!link?.canLoadIntoPractice) return null;
  return {
    songId: song.id,
    songTitle: song.songTitle,
    arrangementName: song.arrangementName,
    chordIds: link.progression,
    patternId: link.warmupPatternId,
    bpm: song.bpm,
    bars: link.barsPerChord,
    isPrep: link.prepMode !== 'progression',
    isWarmup: link.prepMode === 'warmup_pattern',
    note: link.note,
  };
}

export function initSongsModule({
  root = document.getElementById('songsModule'),
  onOpenChord3D,
  onLoadSongPractice,
  onVideoPlayStart = silencePreview,
  playChordPreview = strum,
  drawMiniChordSvg = drawSongChordSvg,
} = {}) {
  root.innerHTML = `
    <div id="songListView" class="song-library">
      <h2>곡별 영상 학습</h2>
      <div id="songLevelFilters" class="song-filters" role="group" aria-label="난이도와 특강"></div>
      <div class="song-search-tools">
        <label for="songSearch">곡 검색</label>
        <input id="songSearch" type="search" placeholder="곡명, 가수, 채널, 주법, 코드">
        <label for="songGenre">장르</label>
        <select id="songGenre"></select>
        <button id="songReset" type="button">필터 초기화</button>
      </div>
      <div id="songChordFilters" class="song-filters" role="group" aria-label="필요 코드"></div>
      <p class="song-filter-note">코드 이름까지 확인된 곡을 필요 코드로 찾을 수 있어요. 코드 수만 확인된 곡의 코드명은 영상에서 확인하세요.</p>
      <p id="songResults" role="status" aria-atomic="true"></p>
      <ul id="songCards" class="song-cards"></ul>
    </div>
    <div id="songDetailView" class="song-detail" hidden></div>
  `;
  const $ = (id) => root.querySelector(`#${id}`);
  const listView = $('songListView'), detailView = $('songDetailView');
  const levelFilters = $('songLevelFilters'), chordFilters = $('songChordFilters');
  const search = $('songSearch'), genre = $('songGenre');
  const cards = $('songCards'), results = $('songResults');
  const isFile = window.location.protocol === 'file:';
  const selectedChords = new Set();
  const cardButtons = new Map();
  let level = 'all', currentSong = null, returnId = null;
  let playerRegion, videoStatus, videoError, retryButton, activeVideo;

  for (const [id, label] of levels) {
    const control = button(label, () => {
      level = id;
      paintList();
    }, 'song-filter');
    control.dataset.level = id;
    levelFilters.appendChild(control);
  }
  for (const id of filterChords) {
    const key = normalizeChord(id);
    const control = button(
      displayChord(id) + (chords3D.has(key) ? '' : ' · 3D 미지원'),
      () => {
        if (selectedChords.has(key)) selectedChords.delete(key);
        else selectedChords.add(key);
        paintList();
      }, 'song-filter');
    control.dataset.chord = key;
    chordFilters.appendChild(control);
  }
  genre.add(new Option('전체 장르', ''));
  for (const name of new Set(songs.map((song) => song.genre))) genre.add(new Option(name, name));

  function makeCard(song) {
    const card = button('', () => {
      returnId = song.id;
      openSong(song.id);
    }, 'song-card');
    card.dataset.songId = song.id;
    const image = element('img', 'song-card-image');
    image.src = song.video.thumbnailUrl;
    image.alt = '';
    image.loading = 'lazy';
    image.referrerPolicy = 'no-referrer';
    const copy = element('span', 'song-card-copy');
    copy.append(element('strong', 'song-card-title', song.songTitle),
      element('span', 'song-card-origin', song.artistOrOrigin),
      element('span', 'song-card-level', song.category === 'song'
        ? `${song.levelLabel} · 코드 ${song.chordCount}개` : '주법·타브 특강'),
      element('span', 'song-card-channel', song.video.channel));
    if (song.tuning.isLowG) copy.append(element('span', 'song-low-g', 'Low-G'));
    card.append(image, copy);
    cardButtons.set(song.id, card);
    const li = element('li');
    li.appendChild(card);
    return li;
  }

  function paintList() {
    const terms = search.value.trim().normalize('NFKC').split(/[\s,·]+/).filter(Boolean);
    const requestedChords = [...selectedChords];
    const words = [];
    for (const term of terms) {
      if (/^[A-G][#♯b♭]?(?:maj|min|m|sus|dim|aug|add)?\d*$/i.test(term)) requestedChords.push(normalizeChord(term));
      else words.push(term.toLowerCase());
    }
    const matches = songEntries.filter(({ song, chords, text }) =>
      (level === 'all' || song.level === level) && (!genre.value || song.genre === genre.value) &&
      requestedChords.every((id) => chords.has(id)) && words.every((word) => text.includes(word)));
    for (const control of levelFilters.children) control.setAttribute('aria-pressed', String(control.dataset.level === level));
    for (const control of chordFilters.children) control.setAttribute('aria-pressed', String(selectedChords.has(control.dataset.chord)));
    results.textContent = matches.length ? `영상 ${matches.length}편` : '조건에 맞는 영상이 없어요. 검색어 또는 필터를 바꿔 보세요.';
    cardButtons.clear();
    cards.replaceChildren(...matches.map(({ song }) => makeCard(song)));
  }

  search.addEventListener('input', paintList);
  genre.addEventListener('change', paintList);
  $('songReset').addEventListener('click', () => {
    level = 'all';
    search.value = genre.value = '';
    selectedChords.clear();
    paintList();
  });

  function directLink(song, chapter) {
    const link = element('a', chapter ? 'song-chapter' : 'song-direct-link',
      chapter ? `${chapter.time} ${chapter.label} ↗` : 'YouTube에서 직접 열기 ↗');
    const url = new URL(song.video.url);
    if (chapter?.sec) url.searchParams.set('t', `${chapter.sec}s`);
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.addEventListener('click', () => {
      stopVideo();
      onVideoPlayStart();
    });
    return link;
  }

  function showThumbnail() {
    const song = currentSong;
    const image = element('img', 'song-video-image');
    image.alt = '';
    image.src = song.video.thumbnailUrl;
    if (isFile) {
      playerRegion.replaceChildren(image);
      videoStatus.textContent = '파일로 직접 열면 YouTube 연결이 제한될 수 있어요(오류 153). 아래 링크에서 영상을 열어 주세요.';
      return;
    }
    const control = button('', () => startVideo(), 'song-video-play');
    control.append(image, element('span', 'song-video-play-label', '▶ 영상 재생'));
    control.setAttribute('aria-label', `${song.songTitle} 영상 재생`);
    playerRegion.replaceChildren(control);
  }

  function releaseVideo() {
    if (!activeVideo) return;
    const attempt = activeVideo;
    activeVideo = null;
    clearTimeout(attempt.timer);
    try {
      attempt.player?.destroy();
    } catch {
      // Even if the API is unavailable, removing the iframe stops its media.
    } finally {
      attempt.iframe?.remove();
    }
  }

  function stopVideo() {
    if (!currentSong || (!activeVideo && videoError.hidden)) return;
    const focusPreview = playerRegion.contains(document.activeElement) ||
      document.activeElement === videoStatus || document.activeElement === retryButton;
    releaseVideo();
    videoStatus.textContent = '';
    videoError.hidden = true;
    showThumbnail();
    if (focusPreview) playerRegion.querySelector('button')?.focus();
  }

  function failVideo(attempt, message) {
    if (activeVideo !== attempt) return;
    const focused = playerRegion.contains(document.activeElement) || document.activeElement === videoStatus;
    releaseVideo();
    videoStatus.textContent = '';
    retryButton.dataset.seconds = attempt.seconds;
    videoError.hidden = false;
    videoError.querySelector('[role="alert"]').textContent = message;
    showThumbnail();
    if (focused) retryButton.focus();
  }

  function waitForVideo(attempt, message) {
    clearTimeout(attempt.timer);
    attempt.timer = setTimeout(() => failVideo(attempt, message), apiTimeoutMs);
  }

  function startVideo(seconds = 0) {
    const song = currentSong;
    if (isFile || !song) return;
    onVideoPlayStart();

    if (activeVideo?.ready) {
      const attempt = activeVideo;
      attempt.seconds = seconds;
      try {
        attempt.player.seekTo(seconds, true);
        attempt.player.playVideo();
      } catch {
        failVideo(attempt, '영상 구간을 열지 못했어요.');
      }
      return;
    }

    releaseVideo();
    const attempt = { seconds };
    activeVideo = attempt;
    const restoreFocus = playerRegion.contains(document.activeElement) || document.activeElement === retryButton;
    videoError.hidden = true;
    playerRegion.replaceChildren();
    videoStatus.textContent = '영상을 불러오는 중…';
    if (restoreFocus) videoStatus.focus();

    loadYouTubeAPI().then((YT) => {
      if (activeVideo !== attempt) return;
      const url = new URL(song.video.embedUrl);
      url.search = new URLSearchParams({ enablejsapi: '1', rel: '0', autoplay: '1', playsinline: '1', origin: window.location.origin });
      if (seconds) url.searchParams.set('start', seconds);
      const iframe = element('iframe', 'song-video-frame');
      iframe.title = song.video.title;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.src = url.href;
      iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
      attempt.iframe = iframe;
      playerRegion.appendChild(iframe);
      waitForVideo(attempt, '영상 재생 도구의 응답이 없어요.');

      attempt.player = new YT.Player(iframe, {
        events: {
          onReady: () => {
            if (activeVideo !== attempt) return;
            attempt.ready = true;
            if (document.activeElement === videoStatus) iframe.focus();
            if (!attempt.stateSeen) {
              videoStatus.textContent = '영상 재생 준비가 되었어요.';
              waitForVideo(attempt, '영상 재생 응답이 없어요.');
            }
          },
          onError: ({ data }) => failVideo(attempt, videoErrors[data] ?? '영상을 재생하지 못했어요.'),
          onAutoplayBlocked: () => {
            if (activeVideo !== attempt) return;
            attempt.stateSeen = true;
            clearTimeout(attempt.timer);
            videoStatus.textContent = '영상 화면의 재생 버튼을 눌러 주세요.';
          },
          onStateChange: ({ data }) => {
            if (activeVideo !== attempt) return;
            switch (data) {
              case 1:
                attempt.stateSeen = true;
                clearTimeout(attempt.timer);
                onVideoPlayStart();
                videoStatus.textContent = '영상 재생 중';
                break;
              case 0:
              case 2:
              case 5:
                attempt.stateSeen = true;
                clearTimeout(attempt.timer);
                videoStatus.textContent = { 0: '영상 재생이 끝났어요.', 2: '영상을 일시정지했어요.', 5: '영상 화면의 재생 버튼을 눌러 주세요.' }[data];
                break;
              case 3:
                attempt.stateSeen = true;
                videoStatus.textContent = '영상을 불러오는 중…';
                waitForVideo(attempt, '영상이 계속 준비 중이에요. 연결을 확인하고 다시 시도해 보세요.');
                break;
            }
          },
        },
      });
    }, (error) => failVideo(attempt, error.message))
      .catch(() => failVideo(attempt, '영상 재생 도구를 열지 못했어요.'));
  }

  function paintVideo(song) {
    const section = element('div', 'song-video-panel');
    playerRegion = element('div', 'song-video-region');
    videoStatus = element('p', 'song-video-status');
    videoStatus.tabIndex = -1;
    videoStatus.setAttribute('role', 'status');
    videoError = element('div', 'song-video-error');
    videoError.hidden = true;
    const alert = element('p');
    alert.setAttribute('role', 'alert');
    retryButton = button('다시 시도', () => startVideo(Number(retryButton.dataset.seconds || 0)), 'song-video-retry');
    videoError.append(alert, retryButton);
    section.append(playerRegion, videoStatus, videoError, directLink(song));
    showThumbnail();

    if (song.video.chapters.length) {
      const chapters = element('div', 'song-chapters');
      chapters.setAttribute('role', 'group');
      chapters.setAttribute('aria-label', '영상 구간 바로가기');
      for (const chapter of song.video.chapters) {
        chapters.appendChild(isFile ? directLink(song, chapter) : button(
          `${chapter.time} ${chapter.label}`, () => startVideo(chapter.sec), 'song-chapter'));
      }
      section.appendChild(chapters);
    }
    return section;
  }

  function panel(title, className) {
    const section = element('section', `song-panel ${className}`);
    section.appendChild(element('h3', 'song-panel-title', title));
    return section;
  }

  function paintChordPanel(song) {
    const section = panel('확인된 코드와 운지', 'song-chord-panel');
    if (!song.confirmedChords.length) {
      section.appendChild(element('p', '', song.chordsStatus === 'count_only'
        ? `코드 ${song.chordCount}개 사용 · 개별 코드명은 영상 화면에서 확인하세요.`
        : '영상에서 주법이나 타브 연주를 확인하세요.'));
      return section;
    }

    const chips = element('div', 'song-chord-chips');
    chips.setAttribute('role', 'group');
    chips.setAttribute('aria-label', '확인된 코드');
    const diagram = element('div', 'song-chord-diagram');
    const status = element('p', 'song-chord-status');
    status.setAttribute('role', 'status');
    const songBarreChords = new Set(song.barreChords.map(normalizeChord));
    const chordFor = (key) => songBarreChords.has(key)
      ? barreChords.get(key) : chords3D.get(key) ?? barreChords.get(key);
    let selectedChord;

    function select(id) {
      selectedChord = id;
      for (const chip of chips.children) chip.setAttribute('aria-pressed', String(chip.dataset.chord === id));
      status.textContent = '';
      diagram.replaceChildren();
      const key = normalizeChord(id);
      const chord = chordFor(key);
      if (!chord) {
        diagram.appendChild(element('p', '', '이 코드의 운지는 영상에서 확인하세요.'));
        return;
      }

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'song-chord-svg');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', `${chord.name} 코드표 (4번 줄부터 1번 줄 순서)`);
      svg.setAttribute('width', '136');
      svg.setAttribute('height', '138');
      if (chord.barre) drawSongChordSvg(svg, chord);
      else drawMiniChordSvg(svg, chord);
      diagram.appendChild(svg);

      const fingerings = element('ul', 'song-fingerings');
      STRINGS.forEach(({ no, ko }, i) => {
        const fret = chord.frets[i];
        const label = fret ? `${fret}프렛 · ${FINGER_NAMES[chord.fingers[i]]}` : '개방현 (누르지 않음)';
        fingerings.appendChild(element('li', '', `${no}번 줄(${ko}) · ${label}`));
      });
      diagram.appendChild(fingerings);

      if (chord.id === 'D7') diagram.appendChild(element('p', 'song-chord-note', '이 코드표는 네 손가락을 각각 쓰는 D7 운지예요.'));
      if (chord.barre) diagram.appendChild(element('p', 'song-chord-note', `3D 바레 미지원 · 2D/영상 참고. ${chord.note}`));
      if (chord.id === 'B7' && chord.barre) diagram.appendChild(element('p', 'song-chord-note', 'B7 비바레 운지에서는 줄마다 손가락을 따로 써요.'));
      const actions = element('div', 'song-chord-actions');
      actions.appendChild(button('♪ 코드 소리 듣기', async () => {
        stopVideo();
        status.textContent = '';
        try {
          await playChordPreview(chord, { lowG: song.tuning.isLowG, animate: false });
        } catch {
          if (currentSong === song && selectedChord === id) status.textContent = '코드 소리를 시작하지 못했어요. 다시 눌러 보세요.';
        }
      }, 'song-chord-audio'));

      if (chord.barre && barreGuide) {
        actions.appendChild(button('바레코드 강좌 보기 →', () => {
          if (currentSong !== barreGuide) openSong(barreGuide.id);
          else {
            const chapter = detailView.querySelector('.song-chapter');
            (chapter || detailView.querySelector('.song-direct-link')).focus();
          }
        }, 'song-chord-3d'));
      }
      const alternate3D = chord.barre && chords3D.has(key);
      if ((!chord.barre || alternate3D) && webglAvailable && onOpenChord3D) {
        const label = alternate3D ? `${chord.name} 비바레 3D 보기 →` : '3D 손 모양으로 크게 보기 →';
        actions.appendChild(button(label, () => {
          stopVideo();
          silencePreview();
          onOpenChord3D(chord.id);
        }, 'song-chord-3d'));
      } else if (!chord.barre && !webglAvailable) {
        diagram.appendChild(element('p', 'song-chord-note', '이 기기에서는 3D 손 모양을 표시할 수 없어요.'));
      }
      diagram.appendChild(actions);
    }

    for (const id of song.confirmedChords) {
      const key = normalizeChord(id);
      const barreLabel = chordFor(key)?.barre ? (chords3D.has(key) ? ' · 바레형' : ' · 3D 미지원') : '';
      const chip = button(displayChord(id) + barreLabel, () => select(id), 'song-chord-chip');
      chip.dataset.chord = id;
      chips.appendChild(chip);
    }
    section.append(chips, diagram, status);
    select(song.confirmedChords[0]);
    return section;
  }

  function paintPracticePanel(song) {
    const section = panel('박자·코드 진행 연습', 'song-practice-panel');
    const request = practiceRequest(song);
    section.appendChild(element('p', '', song.practiceLink?.note || '영상의 시범을 보며 연습하세요.'));
    if (request && onLoadSongPractice) {
      if (!request.patternId) section.appendChild(element('p', 'song-practice-note', '리듬은 내 연습 설정으로 시작해요.'));
      if (request.bpm == null) section.appendChild(element('p', 'song-practice-note', '빠르기는 내 연습 설정으로 시작해요.'));
      if (song.tuning.isLowG) section.appendChild(element('p', 'song-practice-note', '박자 연습기의 소리는 표준 High-G로 들려요.'));
      const label = request.isWarmup ? '리듬 워밍업 열기 →'
        : request.isPrep ? '단일 코드 반복 연습 열기 →' : '코드 진행 연습 열기 →';
      section.appendChild(button(label, () => {
        stopVideo();
        silencePreview();
        onLoadSongPractice(practiceRequest(song));
      }, 'song-practice-load'));
    }
    return section;
  }

  function paintInfo(song) {
    const info = panel('곡 정보와 연습 가이드', 'song-info-panel');
    const data = element('dl', 'song-facts');
    function add(label, value) {
      data.append(element('dt', '', label), element('dd', '', value));
    }
    add('코드 수 근거', song.chordCountEvidence || '주법·타브 특강');
    add('주법', song.strum || '영상에서 확인');
    add('주법 근거', song.strumEvidence);
    add('튜닝', song.tuning.isLowG ? song.tuning.label : '코드표는 표준 High-G (G–C–E–A) 기준');
    if (song.capo) add('카포', song.capo.value);
    info.appendChild(data);
    for (const note of [song.studentGuide?.honestNotice, song.studentGuide?.firstStep, song.studentGuide?.fallbackGuide]) {
      if (note) info.appendChild(element('p', '', note));
    }
    if (!song.studentGuide?.fallbackGuide) info.appendChild(element('p', '', '재생이 어려우면 위의 YouTube 직접 열기 링크를 이용하세요.'));
    return info;
  }

  function backToList() {
    stopVideo();
    silencePreview();
    currentSong = null;
    detailView.hidden = true;
    detailView.replaceChildren();
    listView.hidden = false;
    (cardButtons.get(returnId) || search).focus();
    returnId = null;
  }

  function openSong(songId) {
    const song = songs.find(({ id }) => id === songId);
    if (!song) return false;
    if (song === currentSong) {
      detailView.querySelector('.song-back').focus();
      return true;
    }
    stopVideo();
    silencePreview();
    currentSong = song;
    const back = button('← 곡 목록으로', backToList, 'song-back');
    const title = element('h2', 'song-detail-title', song.songTitle);
    const subtitleParts = new Set([song.artistOrOrigin, song.arrangementName, song.video.channel].filter(Boolean));
    const subtitle = element('p', 'song-detail-meta', [...subtitleParts].join(' · '));
    const layout = element('div', 'song-detail-layout');
    const side = element('div', 'song-detail-side');
    side.append(paintChordPanel(song), paintPracticePanel(song), paintInfo(song));
    layout.append(paintVideo(song), side);
    listView.hidden = true;
    detailView.replaceChildren(back, title, subtitle, layout);
    if (song.tuning.isLowG) subtitle.append(' ', element('span', 'song-low-g', 'Low-G'));
    detailView.hidden = false;
    back.focus();
    return true;
  }

  paintList();
  return { openSong, backToList, stopVideo, getCurrentSong: () => currentSong };
}
