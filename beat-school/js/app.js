/**
 * 비트 놀이터 메인 앱 컨트롤러
 * - 10단계 레슨 전환 및 진행률 저장 (localStorage)
 * - 인터랙티브 드럼 시퀀서 + 포인터 드래그 페인팅 (PC / 태블릿 / 전자칠판)
 * - 1·2·3·4 박자 실시간 시각화
 * - 미션 자동 검사 + 축하 폭죽 애니메이션
 * - 놀이터 기능: 1마디/2마디 전환, 랜덤 비트, WAV 녹음 저장, URL 해시 공유
 */

(function (global) {
  'use strict';

  const { INSTRUMENTS, INSTRUMENT_MAP, audioEngine, emptyPattern, LESSONS } = global.BeatSchool;

  const STORAGE_KEY = 'beat-school-progress-v1';

  // 실제 드럼 세트 부위별 도감 정보 (시퀀서 5종 + 보너스 탐탐/크래시)
  const DRUM_KIT_INFO = {
    kick: {
      name: '킥 드럼 (큰북)',
      en: 'Kick / Bass Drum',
      how: '🦶 오른발 페달로 밟아요',
      sound: '쿵!',
      emoji: '💥',
      color: '#ef4444',
      softBg: '#fee2e2',
      desc: '드럼 세트 맨 가운데 놓인 가장 크고 묵직한 북이에요. 오른발로 페달을 꾹 밟으면 망치(비터)가 북을 쳐서 심장처럼 단단한 "쿵!" 소리를 내요.',
    },
    snare: {
      name: '스네어 드럼 (작은북)',
      en: 'Snare Drum',
      how: '🥢 드럼 스틱(채)으로 쳐요',
      sound: '딱!',
      emoji: '🥁',
      color: '#f59e0b',
      softBg: '#fef3c7',
      desc: '드럼의 주인공 역할을 하는 납작한 작은북이에요. 북 아랫면에 얇은 쇠줄(스네어 와이어)이 붙어 있어서 채로 치면 찰지고 경쾌한 "딱!" 소리가 터져요.',
    },
    closedHat: {
      name: '닫힌 하이햇',
      en: 'Closed Hi-Hat',
      how: '🦶 왼발로 닫고 🥢 채로 쳐요',
      sound: '츠!',
      emoji: '⚡',
      color: '#0ea5e9',
      softBg: '#e0f2fe',
      desc: '심벌즈 두 장을 마주 보게 겹쳐 놓은 악기예요. 왼발 페달을 꾹 밟아 두 심벌즈를 딱 붙여 닫은 채 치면 짧고 깔끔한 "츠!" 소리가 나며 박자를 잘게 쪼개 줘요.',
    },
    openHat: {
      name: '열린 하이햇',
      en: 'Open Hi-Hat',
      how: '🦶 왼발을 살짝 떼고 🥢 채로 쳐요',
      sound: '치이~',
      emoji: '✨',
      color: '#8b5cf6',
      softBg: '#f3e8ff',
      desc: '닫힌 하이햇과 같은 악기지만, 왼발 페달에서 발을 살짝 떼어 두 심벌즈 사이가 벌어진 상태예요! 채로 치면 서로 부딪히며 "치이~" 하고 길고 시원하게 울려요.',
    },
    clap: {
      name: '박수 (클랩)',
      en: 'Hand Clap',
      how: '👏 두 손을 마주쳐요',
      sound: '짝!',
      emoji: '👏',
      color: '#10b981',
      softBg: '#d1fae5',
      desc: '실제 드럼 세트에 달린 북은 아니지만, 팝·힙합·K-POP에서 스네어와 함께 빼놓을 수 없는 리듬 친구예요! 여러 사람이 함께 손뼉을 치는 듯한 신나는 "짝!" 소리랍니다.',
    },
    tomHigh: {
      name: '높은 탐탐 (랙탐 · 보너스)',
      en: 'High Tom',
      how: '🥢 채로 굴리듯 쳐요',
      sound: '둥!',
      emoji: '🔵',
      color: '#0891b2',
      softBg: '#cffafe',
      desc: '큰북 위에 올라가 있는 높은 음의 둥근 북이에요. 노래가 다음 구간으로 넘어갈 때 "두두두둥!" 하고 멋지게 꾸며 주는 필인(Fill-in) 연주에 쓰여요!',
    },
    tomMid: {
      name: '중간 탐탐 (랙탐 · 보너스)',
      en: 'Mid Tom',
      how: '🥢 채로 굴리듯 쳐요',
      sound: '덩!',
      emoji: '💠',
      color: '#0284c7',
      softBg: '#e0f2fe',
      desc: '높은 탐탐 옆에 나란히 달린 중간 높이의 북이에요. 높은 탐탐 → 중간 탐탐 → 플로어탐 순서로 두드리면 계단처럼 음이 내려가는 멋진 리듬이 나와요!',
    },
    floorTom: {
      name: '플로어탐 (낮은 탐탐 · 보너스)',
      en: 'Floor Tom',
      how: '🥢 채로 깊게 쳐요',
      sound: '통!',
      emoji: '🟣',
      color: '#4f46e5',
      softBg: '#e0e7ff',
      desc: '바닥에 다리를 세워 놓는 크고 낮은 음의 탐탐이에요. 큰북 다음으로 묵직한 울림을 만들어 주며 웅장한 리듬에 자주 쓰여요!',
    },
    crash: {
      name: '크래시 심벌즈 (보너스 드럼)',
      en: 'Crash Cymbal',
      how: '🥢 채로 강하게 쳐요',
      sound: '쨍~!',
      emoji: '🌟',
      color: '#ca8a04',
      softBg: '#fef9c3',
      desc: '높게 세워진 반짝이는 놋쇠 심벌즈예요. 노래의 하이라이트가 시작되거나 곡이 끝날 때 "쨍~!" 하고 화려하게 터뜨려 주는 역할을 해요!',
    },
  };

  const DRUM_KEY_MAP = {
    KeyQ: 'openHat',
    KeyA: 'closedHat',
    KeyS: 'snare',
    KeyD: 'kick',
    KeyF: 'tomHigh',
    KeyG: 'crash',
    KeyH: 'clap',
  };

  const state = {
    lessonIndex: 0,
    pattern: emptyPattern(16),
    muted: {},
    bpm: 110,
    totalSteps: 16,
    completedLessons: new Set(),
    teacherMode: false,
    boardMode: false,
    showDrumKit: false,
    userToggledDrumKit: false,
    showDrumLabels: true,
    hihatOpen: false,
    // 드래그 페인팅 상태
    isDragging: false,
    dragValue: true,
    activeStep: -1,
  };

  // DOM 요소 참조
  const el = {
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    menuToggle: document.getElementById('menuToggle'),
    sidebarClose: document.getElementById('sidebarClose'),
    lessonNav: document.getElementById('lessonNav'),

    progressCount: document.getElementById('progressCount'),
    progressTotal: document.getElementById('progressTotal'),
    drumKitToggleBtn: document.getElementById('drumKitToggleBtn'),
    teacherModeBtn: document.getElementById('teacherModeBtn'),
    boardModeBtn: document.getElementById('boardModeBtn'),

    lessonBadge: document.getElementById('lessonBadge'),
    lessonTitle: document.getElementById('lessonTitle'),
    lessonStory: document.getElementById('lessonStory'),
    keyPointText: document.getElementById('keyPointText'),
    lessonVideo: document.getElementById('lessonVideo'),
    teacherTipBox: document.getElementById('teacherTipBox'),
    teacherTipText: document.getElementById('teacherTipText'),

    drumKitStage: document.getElementById('drumKitStage'),
    drumPhotoStage: document.getElementById('drumPhotoStage'),
    drumLabelsToggleBtn: document.getElementById('drumLabelsToggleBtn'),
    hihatHotspot: document.getElementById('hihatHotspot'),
    hihatPopText: document.getElementById('hihatPopText'),
    hihatLabelText: document.getElementById('hihatLabelText'),
    hihatPedalBtn: document.getElementById('hihatPedalBtn'),
    pedalLabelText: document.getElementById('pedalLabelText'),
    hihatClosedModeBtn: document.getElementById('hihatClosedModeBtn'),
    hihatOpenModeBtn: document.getElementById('hihatOpenModeBtn'),
    clapSidekickBtn: document.getElementById('clapSidekickBtn'),
    drumInspector: document.getElementById('drumInspector'),
    drumInspectorBadge: document.getElementById('drumInspectorBadge'),
    drumInspectorName: document.getElementById('drumInspectorName'),
    drumInspectorEn: document.getElementById('drumInspectorEn'),
    drumInspectorHow: document.getElementById('drumInspectorHow'),
    drumInspectorDesc: document.getElementById('drumInspectorDesc'),

    instrumentCards: document.getElementById('instrumentCards'),
    barGuide: document.getElementById('barGuide'),

    playBtn: document.getElementById('playBtn'),
    playIcon: document.getElementById('playIcon'),
    playLabel: document.getElementById('playLabel'),
    beatCounter: document.getElementById('beatCounter'),

    tempoControl: document.getElementById('tempoControl'),
    bpmSlider: document.getElementById('bpmSlider'),
    bpmValue: document.getElementById('bpmValue'),
    metronomeBtn: document.getElementById('metronomeBtn'),
    clearBtn: document.getElementById('clearBtn'),

    playgroundBar: document.getElementById('playgroundBar'),
    randomBtn: document.getElementById('randomBtn'),
    exportWavBtn: document.getElementById('exportWavBtn'),
    shareLinkBtn: document.getElementById('shareLinkBtn'),

    presetBar: document.getElementById('presetBar'),
    sequencerGrid: document.getElementById('sequencerGrid'),

    missionCard: document.getElementById('missionCard'),
    missionTitle: document.getElementById('missionTitle'),
    missionDesc: document.getElementById('missionDesc'),
    missionFeedback: document.getElementById('missionFeedback'),
    checkMissionBtn: document.getElementById('checkMissionBtn'),

    prevLessonBtn: document.getElementById('prevLessonBtn'),
    nextLessonBtn: document.getElementById('nextLessonBtn'),
    toast: document.getElementById('toast'),
    confettiCanvas: document.getElementById('confettiCanvas'),
  };

  /* ========================================================================
     유틸리티
     ======================================================================== */

  function clonePattern(src, targetSteps) {
    const out = emptyPattern(targetSteps);
    for (const inst of INSTRUMENTS) {
      const row = src[inst.id] || [];
      for (let i = 0; i < targetSteps; i++) {
        out[inst.id][i] = Boolean(row[i]);
      }
    }
    return out;
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('show');
    }, 2400);
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) {
        state.completedLessons = new Set(saved);
      }
    } catch {
      // ignore storage errors
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.completedLessons]));
    } catch {
      // ignore storage errors
    }
  }

  /* ========================================================================
     URL 해시 공유 인코딩 / 디코딩 (친구에게 내 비트 링크 공유)
     ======================================================================== */

  function encodeShareHash() {
    const bits = INSTRUMENTS.map((inst) =>
      state.pattern[inst.id].slice(0, state.totalSteps).map((v) => (v ? '1' : '0')).join('')
    ).join('-');
    return `#beat=${state.bpm}_${state.totalSteps}_${bits}`;
  }

  function tryLoadFromHash() {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#beat=')) return false;
    try {
      const payload = hash.slice(6);
      const [bpmStr, stepsStr, ...bitParts] = payload.split('_');
      const bpm = Math.max(60, Math.min(180, parseInt(bpmStr, 10) || 110));
      const steps = parseInt(stepsStr, 10) === 32 ? 32 : 16;
      const rows = bitParts.join('_').split('-');
      if (rows.length !== INSTRUMENTS.length) return false;

      const pat = emptyPattern(steps);
      INSTRUMENTS.forEach((inst, idx) => {
        const str = rows[idx] || '';
        for (let i = 0; i < steps; i++) {
          pat[inst.id][i] = str[i] === '1';
        }
      });

      // 놀이터(마지막 레슨)로 열면서 공유된 비트 로드
      loadLesson(LESSONS.length - 1, {
        overridePattern: pat,
        overrideBpm: bpm,
        overrideSteps: steps,
      });
      showToast('친구가 공유한 비트를 불러왔어요! ▶ 재생을 눌러 들어보세요!');
      return true;
    } catch {
      return false;
    }
  }

  /* ========================================================================
     사이드바 & 진행률 렌더링
     ======================================================================== */

  function renderNav() {
    const totalMissions = LESSONS.filter((l) => l.mission).length;
    el.progressTotal.textContent = totalMissions;
    el.progressCount.textContent = state.completedLessons.size;

    el.lessonNav.innerHTML = '';
    LESSONS.forEach((lesson, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isDone = state.completedLessons.has(lesson.id);
      btn.className = `nav-item${idx === state.lessonIndex ? ' active' : ''}${isDone ? ' completed' : ''}`;
      btn.innerHTML = `
        <span class="nav-num">${isDone ? '✓' : lesson.number}</span>
        <span class="nav-label">${lesson.shortTitle}</span>
        ${lesson.id === 'playground' ? '<span class="nav-check">🎛️</span>' : ''}
      `;
      btn.addEventListener('click', () => {
        loadLesson(idx);
        closeSidebar();
      });
      el.lessonNav.appendChild(btn);
    });
  }

  /* ========================================================================
     2번 레슨용 악기 체험 카드 렌더링
     ======================================================================== */

  function renderInstrumentCards() {
    el.instrumentCards.innerHTML = '';
    // 낮은 소리(킥)부터 높은 소리 순으로 배치하면 직관적
    const ordered = [...INSTRUMENTS].reverse();
    ordered.forEach((inst) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'inst-card';
      card.style.borderColor = inst.color;
      card.style.background = `linear-gradient(180deg, #ffffff 0%, ${inst.softBg} 100%)`;
      card.innerHTML = `
        <div class="inst-card-top">
          <span class="inst-card-emoji">${inst.emoji}</span>
          <span class="inst-card-sound" style="background:${inst.color}">${inst.onomatopoeia}</span>
        </div>
        <div class="inst-card-name">${inst.name}</div>
        <div class="inst-card-desc">${inst.description}</div>
      `;
      card.addEventListener('click', () => {
        audioEngine.triggerPreview(inst.id);
        hitDrumVisual(inst.id, true);
        card.classList.add('hit');
        setTimeout(() => card.classList.remove('hit'), 130);
      });
      el.instrumentCards.appendChild(card);
    });
  }

  /* ========================================================================
     시퀀서 그리드 렌더링
     ======================================================================== */

  function renderGrid() {
    const lesson = LESSONS[state.lessonIndex];
    const steps = state.totalSteps;
    const visibleIds = lesson.visibleInstruments;

    el.sequencerGrid.style.setProperty('--steps', steps);
    el.sequencerGrid.classList.toggle('bars-2', steps === 32);
    el.sequencerGrid.innerHTML = '';

    // 1) 상단 박자 헤더 행
    const headerRow = document.createElement('div');
    headerRow.className = 'grid-header-row';

    const corner = document.createElement('div');
    corner.className = 'grid-corner';
    corner.textContent = steps === 32 ? '악기 (2마디)' : '악기 (1마디)';
    headerRow.appendChild(corner);

    for (let s = 0; s < steps; s++) {
      const cell = document.createElement('div');
      const isBeatStart = s % 4 === 0;
      const isBarStart = s % 16 === 0;
      const beatInBar = Math.floor((s % 16) / 4) + 1;
      cell.className = `step-header${isBeatStart ? ' beat-start' : ''}${isBarStart ? ' bar-start' : ''}`;
      cell.dataset.step = s;
      if (isBeatStart) {
        cell.textContent = steps === 32 && isBarStart ? `${Math.floor(s / 16) + 1}마디` : `${beatInBar}`;
      } else {
        cell.textContent = '·';
      }
      headerRow.appendChild(cell);
    }
    el.sequencerGrid.appendChild(headerRow);

    // 2) 악기별 행
    INSTRUMENTS.forEach((inst) => {
      if (!visibleIds.includes(inst.id)) return;

      const row = document.createElement('div');
      row.className = `grid-row${state.muted[inst.id] ? ' is-muted' : ''}`;
      row.dataset.inst = inst.id;

      // 왼쪽 악기 미리듣기 + 음소거 버튼
      const labelWrap = document.createElement('div');
      labelWrap.className = 'row-label';

      const previewBtn = document.createElement('button');
      previewBtn.type = 'button';
      previewBtn.className = 'inst-preview-btn';
      previewBtn.title = `${inst.name} 소리 미리 듣기`;
      previewBtn.innerHTML = `
        <span class="inst-dot" style="background:${inst.color}"></span>
        <span class="inst-name-text">${inst.shortName}</span>
      `;
      previewBtn.addEventListener('click', () => {
        audioEngine.triggerPreview(inst.id);
        hitDrumVisual(inst.id, true);
      });

      const muteBtn = document.createElement('button');
      muteBtn.type = 'button';
      muteBtn.className = `mute-btn${state.muted[inst.id] ? ' muted' : ''}`;
      muteBtn.title = state.muted[inst.id] ? '소리 켜기' : '이 악기만 잠시 끄기';
      muteBtn.textContent = state.muted[inst.id] ? '🔇' : '🔊';
      muteBtn.addEventListener('click', () => {
        state.muted[inst.id] = !state.muted[inst.id];
        row.classList.toggle('is-muted', state.muted[inst.id]);
        muteBtn.classList.toggle('muted', state.muted[inst.id]);
        muteBtn.textContent = state.muted[inst.id] ? '🔇' : '🔊';
      });

      labelWrap.appendChild(previewBtn);
      labelWrap.appendChild(muteBtn);
      row.appendChild(labelWrap);

      // 스텝 패드
      for (let s = 0; s < steps; s++) {
        const pad = document.createElement('button');
        pad.type = 'button';
        const beatGroup = Math.floor(s / 4);
        const isActive = Boolean(state.pattern[inst.id][s]);

        pad.className = `pad${beatGroup % 2 === 1 ? ' beat-group-odd' : ''}${s % 4 === 0 ? ' beat-start' : ''}${s === 16 ? ' bar-divider' : ''}${isActive ? ' active' : ''}`;
        pad.style.setProperty('--inst-color', inst.color);
        pad.dataset.inst = inst.id;
        pad.dataset.step = s;
        pad.setAttribute('aria-label', `${inst.name} ${s + 1}번째 칸`);
        pad.setAttribute('aria-pressed', String(isActive));

        // 포인터 다운 (클릭 + 드래그 페인팅 시작)
        pad.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          const current = Boolean(state.pattern[inst.id][s]);
          state.isDragging = true;
          state.dragValue = !current;
          setPadValue(inst.id, s, state.dragValue, pad, true);
        });

        pad.addEventListener('pointerenter', () => {
          if (!state.isDragging) return;
          if (Boolean(state.pattern[inst.id][s]) !== state.dragValue) {
            setPadValue(inst.id, s, state.dragValue, pad, true);
          }
        });

        row.appendChild(pad);
      }

      el.sequencerGrid.appendChild(row);
    });
  }

  function setPadValue(instId, step, val, padEl, previewIfOn) {
    state.pattern[instId][step] = val;
    if (padEl) {
      padEl.classList.toggle('active', val);
      padEl.setAttribute('aria-pressed', String(val));
    }
    if (val && previewIfOn && !audioEngine.isPlaying) {
      audioEngine.triggerPreview(instId);
    }
  }

  /* ========================================================================
     실제 드럼 세트 인터랙션 & 도감 업데이트 (이미지 핫스팟 + 하이햇 페달)
     ======================================================================== */

  function syncDrumKitVisibility() {
    el.drumKitStage.classList.toggle('hidden', !state.showDrumKit);
    el.drumKitToggleBtn.setAttribute('aria-pressed', String(state.showDrumKit));
  }

  function setHiHatMode(isOpen, playSample = false) {
    state.hihatOpen = Boolean(isOpen);
    const modeId = state.hihatOpen ? 'openHat' : 'closedHat';
    const color = state.hihatOpen ? '#8b5cf6' : '#0ea5e9';

    el.hihatHotspot.style.setProperty('--part-color', color);
    el.hihatLabelText.textContent = state.hihatOpen ? '열린 하이햇 · 치이~' : '닫힌 하이햇 · 츠!';
    el.hihatPopText.textContent = state.hihatOpen ? '치이~' : '츠!';
    el.pedalLabelText.textContent = state.hihatOpen ? '🦶 페달: 열림' : '🦶 페달: 닫힘';

    el.hihatClosedModeBtn.classList.toggle('active', !state.hihatOpen);
    el.hihatOpenModeBtn.classList.toggle('active', state.hihatOpen);

    if (playSample) {
      triggerDrumPart(modeId);
    } else {
      updateDrumInspector(modeId);
    }
  }

  function updateDrumInspector(drumId) {
    const info = DRUM_KIT_INFO[drumId];
    if (!info) return;

    el.drumInspector.style.borderLeftColor = info.color;
    el.drumInspectorBadge.style.background = info.softBg;
    el.drumInspectorBadge.textContent = info.emoji;
    el.drumInspectorName.textContent = `${info.name} — “${info.sound}”`;
    el.drumInspectorEn.textContent = info.en;
    el.drumInspectorHow.textContent = info.how;
    el.drumInspectorHow.style.background = info.color;
    el.drumInspectorDesc.textContent = info.desc;

    const targetAttr = drumId === 'openHat' || drumId === 'closedHat' ? 'hihat' : drumId;
    el.drumPhotoStage.querySelectorAll('.drum-hotspot').forEach((part) => {
      part.classList.toggle('selected', part.dataset.drum === targetAttr);
    });
  }

  const drumHitTimers = new Map();
  function hitDrumVisual(drumId, updateDoc = false) {
    if (updateDoc) {
      updateDrumInspector(drumId);
    }
    if (!state.showDrumKit) return;

    let targetNode = null;
    if (drumId === 'clap') {
      targetNode = el.clapSidekickBtn;
    } else if (drumId === 'openHat' || drumId === 'closedHat') {
      targetNode = el.hihatHotspot;
      // 시퀀서 재생 중 열린/닫힌 하이햇 색과 말풍선 실시간 반영
      const isOpen = drumId === 'openHat';
      el.hihatHotspot.style.setProperty('--part-color', isOpen ? '#8b5cf6' : '#0ea5e9');
      el.hihatPopText.textContent = isOpen ? '치이~' : '츠!';
    } else {
      targetNode = el.drumPhotoStage.querySelector(`.drum-hotspot[data-drum="${drumId}"]`);
    }

    if (!targetNode) return;

    targetNode.classList.remove('is-hit');
    void targetNode.getBoundingClientRect();
    targetNode.classList.add('is-hit');

    const timerKey = drumId === 'openHat' || drumId === 'closedHat' ? 'hihat' : drumId;
    clearTimeout(drumHitTimers.get(timerKey));
    drumHitTimers.set(
      timerKey,
      setTimeout(() => {
        targetNode.classList.remove('is-hit');
        // 시퀀서 종료 후에는 사용자가 선택한 페달 색/문구로 복원
        if (timerKey === 'hihat' && !audioEngine.isPlaying) {
          el.hihatHotspot.style.setProperty('--part-color', state.hihatOpen ? '#8b5cf6' : '#0ea5e9');
          el.hihatPopText.textContent = state.hihatOpen ? '치이~' : '츠!';
        }
      }, 360)
    );
  }

  function triggerDrumPart(drumId) {
    audioEngine.triggerPreview(drumId);
    hitDrumVisual(drumId, true);
  }

  /* ========================================================================
     재생 위치 시각화 업데이트
     ======================================================================== */

  function updateStepVisual(step, fired = []) {
    // 이전 하이라이트 해제
    if (state.activeStep >= 0) {
      el.sequencerGrid
        .querySelectorAll(`[data-step="${state.activeStep}"]`)
        .forEach((node) => node.classList.remove('current'));
    }

    state.activeStep = step;

    const beatNodes = el.beatCounter.querySelectorAll('.beat-num');
    if (step < 0) {
      beatNodes.forEach((n) => n.classList.remove('active'));
      return;
    }

    el.sequencerGrid
      .querySelectorAll(`[data-step="${step}"]`)
      .forEach((node) => node.classList.add('current'));

    const currentBeat = Math.floor((step % 16) / 4);
    beatNodes.forEach((n, idx) => {
      n.classList.toggle('active', idx === currentBeat);
    });

    // 시퀀서 재생에 맞춰 실제 드럼 세트 실시간 연주 애니메이션
    if (state.showDrumKit && Array.isArray(fired)) {
      fired.forEach((instId) => hitDrumVisual(instId, false));
    }
  }

  function syncPlayButton() {
    const playing = audioEngine.isPlaying;
    el.playBtn.classList.toggle('playing', playing);
    el.playIcon.textContent = playing ? '⏹' : '▶';
    el.playLabel.textContent = playing ? '멈추기' : '재생';
  }

  function updateBpmUI(bpm) {
    state.bpm = bpm;
    audioEngine.setBpm(bpm);
    el.bpmSlider.value = bpm;
    el.bpmValue.textContent = bpm;
  }

  /* ========================================================================
     레슨 로드
     ======================================================================== */

  // 명곡 비트 원곡 영상: 처음엔 썸네일만, 누르면 그 자리에서 유튜브(nocookie) 재생.
  // 레슨을 바꾸면 iframe을 지워 소리도 함께 멈춘다.
  function renderLessonVideo(video) {
    const box = el.lessonVideo;
    if (!box) return;
    box.innerHTML = '';
    box.classList.toggle('hidden', !video);
    if (!video) return;

    const params = new URLSearchParams({ autoplay: '1', rel: '0', playsinline: '1' });
    if (video.start) params.set('start', String(video.start));
    const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?${params}`;

    const head = document.createElement('div');
    head.className = 'lesson-video-head';
    head.innerHTML = '<span class="lesson-video-tag">🎧 원곡 듣기</span>';
    const title = document.createElement('strong');
    title.textContent = video.title;
    head.appendChild(title);

    const frame = document.createElement('div');
    frame.className = 'lesson-video-frame';
    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'lesson-video-play';
    playBtn.setAttribute('aria-label', `${video.title} 영상 재생`);
    playBtn.innerHTML = `<img src="https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg" alt="" loading="lazy"><span class="lesson-video-play-icon" aria-hidden="true">▶</span>`;
    playBtn.addEventListener('click', () => {
      // 드럼 머신과 원곡이 겹치지 않게 시퀀서를 멈춘다
      audioEngine.stop();
      syncPlayButton();
      const iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = video.title;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      frame.replaceChildren(iframe);
    });
    frame.appendChild(playBtn);

    box.append(head, frame);
    if (video.note) {
      const note = document.createElement('p');
      note.className = 'lesson-video-note';
      note.textContent = video.note;
      box.appendChild(note);
    }
  }

  function loadLesson(index, options = {}) {
    if (index < 0 || index >= LESSONS.length) return;
    audioEngine.stop();
    syncPlayButton();

    state.lessonIndex = index;
    const lesson = LESSONS[index];

    const steps = options.overrideSteps || lesson.totalSteps || 16;
    const bpm = options.overrideBpm || lesson.bpm || 110;
    state.totalSteps = steps;
    state.muted = {};
    state.pattern = options.overridePattern
      ? clonePattern(options.overridePattern, steps)
      : clonePattern(lesson.initialPattern, steps);

    audioEngine.setTotalSteps(steps);
    updateBpmUI(bpm);

    // 텍스트 & 가이드 영역
    el.lessonBadge.textContent = lesson.badge;
    el.lessonTitle.textContent = lesson.title;
    el.lessonStory.innerHTML = lesson.paragraphs.map((p) => `<p>${p}</p>`).join('');
    renderLessonVideo(lesson.video);
    el.keyPointText.textContent = lesson.keyPoint;
    el.teacherTipText.textContent = lesson.teacherTip;
    el.teacherTipBox.classList.toggle('hidden', !state.teacherMode);

    // 전용 섹션 토글
    if (lesson.showDrumKit) {
      state.showDrumKit = true;
    } else if (!state.userToggledDrumKit) {
      state.showDrumKit = false;
    }
    syncDrumKitVisibility();

    el.instrumentCards.classList.toggle('hidden', !lesson.showInstrumentCards);
    if (lesson.showInstrumentCards) {
      renderInstrumentCards();
    }

    el.barGuide.classList.toggle('hidden', !lesson.showBarGuide);
    el.tempoControl.classList.toggle('hidden', !lesson.showTempoControl);
    el.playgroundBar.classList.toggle('hidden', !lesson.showPlaygroundTools);

    // 놀이터 마디 세그먼트 상태 동기화
    el.playgroundBar.querySelectorAll('.seg-btn').forEach((btn) => {
      const bars = parseInt(btn.dataset.bars, 10);
      btn.classList.toggle('active', bars * 16 === steps);
    });

    // 프리셋 바
    if (lesson.presets && lesson.presets.length > 0) {
      el.presetBar.classList.remove('hidden');
      el.presetBar.innerHTML = '<span class="preset-title">예시 불러오기:</span>';
      lesson.presets.forEach((preset) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'preset-btn';
        btn.textContent = preset.label;
        btn.addEventListener('click', () => {
          state.pattern = clonePattern(preset.pattern, state.totalSteps);
          // 2마디 모드일 때 16스텝 프리셋을 불러오면 2번째 마디에도 자연스럽게 복사
          if (state.totalSteps === 32) {
            INSTRUMENTS.forEach((inst) => {
              for (let i = 0; i < 16; i++) {
                state.pattern[inst.id][i + 16] = state.pattern[inst.id][i];
              }
            });
          }
          if (preset.bpm) updateBpmUI(preset.bpm);
          renderGrid();
          showToast(`‘${preset.label}’ 비트를 불러왔어요!`);
        });
        el.presetBar.appendChild(btn);
      });
    } else {
      el.presetBar.classList.add('hidden');
    }

    // 미션 카드
    if (lesson.mission) {
      el.missionCard.classList.remove('hidden');
      const alreadyDone = state.completedLessons.has(lesson.id);
      el.missionCard.classList.toggle('passed', alreadyDone);
      el.missionTitle.textContent = lesson.mission.title;
      el.missionDesc.textContent = lesson.mission.description;
      if (alreadyDone) {
        el.missionFeedback.className = 'mission-feedback ok';
        el.missionFeedback.textContent = '이미 완료한 미션이에요! 다시 자유롭게 변형해 보아도 좋아요 ⭐';
      } else {
        el.missionFeedback.className = 'mission-feedback hidden';
        el.missionFeedback.textContent = '';
      }
    } else {
      el.missionCard.classList.add('hidden');
    }

    // 이전/다음 버튼
    el.prevLessonBtn.disabled = index === 0;
    el.nextLessonBtn.disabled = index === LESSONS.length - 1;
    el.nextLessonBtn.textContent =
      index === LESSONS.length - 2 ? '🎉 비트 놀이터로 가기 →' : '다음 레슨 →';

    renderGrid();
    renderNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ========================================================================
     랜덤 비트 생성기 (10번 놀이터용: 음악적으로 듣기 좋은 패턴 생성)
     ======================================================================== */

  function generateMusicalRandomBeat() {
    const steps = state.totalSteps;
    const pat = emptyPattern(steps);

    const hatDensity = Math.random() > 0.35 ? 2 : 4;
    for (let s = 0; s < steps; s++) {
      // 킥: 1박은 항상 켜고, 나머지는 음악적 확률
      if (s % 16 === 0) {
        pat.kick[s] = true;
      } else if (s % 4 === 0 && Math.random() < 0.45) {
        pat.kick[s] = true;
      } else if (s % 2 === 0 && Math.random() < 0.25) {
        pat.kick[s] = true;
      } else if (Math.random() < 0.12) {
        pat.kick[s] = true;
      }

      // 스네어/박수: 2박(4)·4박(12) 백비트 중심
      if (s % 16 === 4 || s % 16 === 12) {
        pat.snare[s] = true;
        if (Math.random() < 0.65) pat.clap[s] = true;
      } else if (Math.random() < 0.08) {
        pat.clap[s] = true;
      }

      // 하이햇
      if (s % hatDensity === 0) {
        if (s % 16 === 14 && Math.random() < 0.7) {
          pat.openHat[s] = true;
        } else {
          pat.closedHat[s] = true;
        }
      }
    }

    const randomBpm = Math.floor(Math.random() * (132 - 88 + 1)) + 88;
    state.pattern = pat;
    updateBpmUI(randomBpm);
    renderGrid();
    showToast(`🎲 새로운 랜덤 비트(${randomBpm} BPM)가 탄생했어요!`);
  }

  /* ========================================================================
     축하 폭죽 애니메이션
     ======================================================================== */

  function launchConfetti() {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#ef4444', '#f59e0b', '#10b981', '#0ea5e9', '#8b5cf6', '#ec4899'];
    const particles = Array.from({ length: 75 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 13 - 4,
      size: Math.random() * 8 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.3,
      life: 1,
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.rotation += p.vr;
        p.life -= 0.015;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });

      if (alive) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(frame);
  }

  /* ========================================================================
     모바일 사이드바 제어
     ======================================================================== */

  function openSidebar() {
    el.sidebar.classList.add('open');
    el.sidebarBackdrop.classList.add('open');
  }

  function closeSidebar() {
    el.sidebar.classList.remove('open');
    el.sidebarBackdrop.classList.remove('open');
  }

  /* ========================================================================
     이벤트 바인딩 & 초기화
     ======================================================================== */

  function bindEvents() {
    // 오디오 엔진 콜백 연결
    audioEngine.getPattern = () => state.pattern;
    audioEngine.getMuted = () => state.muted;
    audioEngine.onStepVisual = updateStepVisual;

    // 드래그 종료
    window.addEventListener('pointerup', () => {
      state.isDragging = false;
    });

    // 모바일 드래그 페인팅 보완 (pointermove로 터치 이동 중 칸 인식)
    el.sequencerGrid.addEventListener('pointermove', (e) => {
      if (!state.isDragging || e.pointerType === 'mouse') return;
      const target = document.elementFromPoint(e.clientX, e.clientY);
      if (target && target.classList.contains('pad')) {
        const instId = target.dataset.inst;
        const step = Number(target.dataset.step);
        if (Boolean(state.pattern[instId][step]) !== state.dragValue) {
          setPadValue(instId, step, state.dragValue, target, false);
        }
      }
    });

    // 재생 / 정지
    el.playBtn.addEventListener('click', () => {
      audioEngine.toggle();
      syncPlayButton();
    });

    // 스페이스바 재생/정지 + 드럼 키트 키보드 연주 (Q, A, S, D, F, G, H)
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      if (e.code === 'Space' && document.activeElement.tagName !== 'BUTTON') {
        e.preventDefault();
        audioEngine.toggle();
        syncPlayButton();
        return;
      }

      if (state.showDrumKit && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const mappedDrum = DRUM_KEY_MAP[e.code];
        if (mappedDrum) {
          e.preventDefault();
          triggerDrumPart(mappedDrum);
        }
      }
    });

    // 상단 진짜 드럼 토글 버튼
    el.drumKitToggleBtn.addEventListener('click', () => {
      state.userToggledDrumKit = true;
      state.showDrumKit = !state.showDrumKit;
      syncDrumKitVisibility();
      showToast(
        state.showDrumKit
          ? '🥁 진짜 드럼 세트를 펼쳤어요! 부위를 눌러 소리를 들어보세요!'
          : '드럼 세트를 잠시 접어 두었어요.'
      );
    });

    // 드럼 이름표 보기/숨기기 (교실 깜짝 퀴즈용!)
    el.drumLabelsToggleBtn.addEventListener('click', () => {
      state.showDrumLabels = !state.showDrumLabels;
      el.drumLabelsToggleBtn.setAttribute('aria-pressed', String(state.showDrumLabels));
      el.drumPhotoStage.classList.toggle('hide-labels', !state.showDrumLabels);
      showToast(
        state.showDrumLabels
          ? '🏷️ 드럼 이름표를 켰어요!'
          : '이름표를 숨겼어요! 부위 이름 맞히기 퀴즈를 해 보세요!'
      );
    });

    // 실제 드럼 이미지 위 각 부위 핫스팟 클릭/터치 바인딩
    el.drumPhotoStage.querySelectorAll('.drum-hotspot').forEach((part) => {
      const drumId = part.dataset.drum;
      const activate = () => {
        if (drumId === 'pedal') {
          setHiHatMode(!state.hihatOpen, true);
          showToast(
            state.hihatOpen
              ? '🦶 페달에서 발을 떼어 하이햇을 열었어요! (치이~)'
              : '🦶 페달을 밟아 하이햇을 닫았어요! (츠!)'
          );
          return;
        }
        if (drumId === 'hihat') {
          triggerDrumPart(state.hihatOpen ? 'openHat' : 'closedHat');
          return;
        }
        triggerDrumPart(drumId);
      };

      part.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        activate();
      });
      part.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          activate();
        }
      });
    });

    // 하이햇 페달 하단 전환 버튼
    el.hihatClosedModeBtn.addEventListener('click', () => setHiHatMode(false, true));
    el.hihatOpenModeBtn.addEventListener('click', () => setHiHatMode(true, true));

    // 박수(클랩) 리듬 친구 패드
    el.clapSidekickBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      triggerDrumPart('clap');
    });

    // 템포 슬라이더
    el.bpmSlider.addEventListener('input', (e) => {
      updateBpmUI(Number(e.target.value));
    });

    // 메트로놈 토글
    el.metronomeBtn.addEventListener('click', () => {
      const next = !audioEngine.metronomeEnabled;
      audioEngine.setMetronome(next);
      el.metronomeBtn.setAttribute('aria-pressed', String(next));
      showToast(next ? '⏱️ 1-2-3-4 박자 소리를 켰어요!' : '박자 소리를 껐어요.');
    });

    // 모두 지우기
    el.clearBtn.addEventListener('click', () => {
      state.pattern = emptyPattern(state.totalSteps);
      renderGrid();
      showToast('모든 칸을 깨끗이 비웠어요!');
    });

    // 선생님 팁 모드
    el.teacherModeBtn.addEventListener('click', () => {
      state.teacherMode = !state.teacherMode;
      el.teacherModeBtn.setAttribute('aria-pressed', String(state.teacherMode));
      el.teacherTipBox.classList.toggle('hidden', !state.teacherMode);
    });

    // 큰 화면(전자칠판) 모드
    el.boardModeBtn.addEventListener('click', () => {
      state.boardMode = !state.boardMode;
      el.boardModeBtn.setAttribute('aria-pressed', String(state.boardMode));
      document.body.classList.toggle('board-mode', state.boardMode);
      showToast(state.boardMode ? '🖥️ 전자칠판용 큰 화면 모드를 켰어요!' : '기본 화면 크기로 돌아왔어요.');
    });

    // 사이드바 모바일 토글
    el.menuToggle.addEventListener('click', openSidebar);
    el.sidebarClose.addEventListener('click', closeSidebar);
    el.sidebarBackdrop.addEventListener('click', closeSidebar);

    // 미션 확인
    el.checkMissionBtn.addEventListener('click', () => {
      const lesson = LESSONS[state.lessonIndex];
      if (!lesson.mission) return;
      const res = lesson.mission.check(state.pattern, { bpm: state.bpm });
      el.missionFeedback.classList.remove('hidden', 'ok', 'retry');
      el.missionFeedback.classList.add(res.passed ? 'ok' : 'retry');
      el.missionFeedback.textContent = res.message;

      if (res.passed) {
        state.completedLessons.add(lesson.id);
        saveProgress();
        el.missionCard.classList.add('passed');
        renderNav();
        launchConfetti();
      }
    });

    // 이전 / 다음 레슨
    el.prevLessonBtn.addEventListener('click', () => loadLesson(state.lessonIndex - 1));
    el.nextLessonBtn.addEventListener('click', () => loadLesson(state.lessonIndex + 1));

    // 놀이터: 1마디 / 2마디 전환
    el.playgroundBar.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bars = parseInt(btn.dataset.bars, 10);
        const nextSteps = bars * 16;
        if (nextSteps === state.totalSteps) return;

        const nextPattern = emptyPattern(nextSteps);
        INSTRUMENTS.forEach((inst) => {
          for (let i = 0; i < nextSteps; i++) {
            // 1마디 -> 2마디 확장 시 앞 마디를 뒤 마디에 복제해 자연스럽게 이어지게 함
            nextPattern[inst.id][i] = Boolean(state.pattern[inst.id][i % 16]);
          }
        });

        state.totalSteps = nextSteps;
        state.pattern = nextPattern;
        audioEngine.setTotalSteps(nextSteps);

        el.playgroundBar.querySelectorAll('.seg-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderGrid();
        showToast(bars === 2 ? '2마디(32칸)로 넓어졌어요!' : '1마디(16칸)로 돌아왔어요!');
      });
    });

    // 놀이터: 랜덤 비트
    el.randomBtn.addEventListener('click', generateMusicalRandomBeat);

    // 놀이터: WAV 파일 저장
    el.exportWavBtn.addEventListener('click', async () => {
      const hasAny = Object.values(state.pattern).flat().some(Boolean);
      if (!hasAny) {
        showToast('먼저 드럼 칸을 1개 이상 찍어 주세요!');
        return;
      }
      el.exportWavBtn.disabled = true;
      el.exportWavBtn.textContent = '⏳ 저장 중...';
      try {
        const blob = await audioEngine.renderToWavBlob(state.pattern, state.bpm, state.totalSteps, 2);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `나만의_비트_${state.bpm}BPM.wav`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        showToast('💾 내 비트가 WAV 음악 파일로 저장되었어요!');
      } catch (err) {
        console.error(err);
        showToast('WAV 저장 중 오류가 발생했어요.');
      } finally {
        el.exportWavBtn.disabled = false;
        el.exportWavBtn.textContent = '💾 WAV 파일 저장';
      }
    });

    // 놀이터: 친구에게 링크 공유
    el.shareLinkBtn.addEventListener('click', async () => {
      const hash = encodeShareHash();
      const shareUrl = `${window.location.origin}${window.location.pathname}${hash}`;
      try {
        window.history.replaceState(null, '', hash);
      } catch {
        // file:// 프로토콜 등에서는 history.replaceState 무시
      }
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('🔗 내 비트 링크가 복사되었어요! 친구에게 붙여넣기 해 보세요!');
      } catch {
        window.prompt('아래 링크를 복사해 친구에게 공유하세요!', shareUrl);
      }
    });
  }

  /* ========================================================================
     학습지 허브 연결 (classroom.js): 제출 · 학생 바뀜 · 자리 비움
     ======================================================================== */

  function bindClassroom() {
    const btn = document.getElementById('submitBtn');
    const C = window.Classroom;
    if (!btn) return;
    if (!C) {
      btn.hidden = true;
      return;
    }
    let sending = false;
    btn.addEventListener('click', async () => {
      if (sending) return;
      const missions = LESSONS.filter((l) => l.mission);
      const done = missions.filter((l) => state.completedLessons.has(l.id));
      const label = (l) => l.title.replace(/^\d+\.\s*/, '');
      const answers = {};
      missions.forEach((l) => {
        answers[label(l)] = state.completedLessons.has(l.id) ? '완료' : '안 함';
      });
      sending = true;
      btn.disabled = true;
      try {
        const res = await C.submit({
          score: done.length,
          total: missions.length,
          wrong: missions.filter((l) => !state.completedLessons.has(l.id)).map(label),
          answers,
        });
        if (res && res.ok) {
          showToast(res.teacher ? '교사 모드라 기록은 보내지 않았어요.' : `📤 미션 ${done.length}/${missions.length}개를 선생님께 보냈어요!`);
        } else {
          showToast('보내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.');
        }
      } catch {
        showToast('보내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.');
      } finally {
        sending = false;
        btn.disabled = false;
      }
    });

    // 다른 학생으로 바뀌면 이 기기의 미션 기록을 지우고 처음부터
    document.addEventListener('classroom:switch', () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
      state.completedLessons = new Set();
      loadLesson(0);
    });

    // 자리 비움이 생기면 연주를 멈춤
    document.addEventListener('classroom:away', () => {
      audioEngine.stop();
      syncPlayButton();
    });
  }

  function init() {
    loadProgress();
    bindClassroom();
    bindEvents();
    if (!tryLoadFromHash()) {
      loadLesson(0);
    }
  }

  init();
})(window);
