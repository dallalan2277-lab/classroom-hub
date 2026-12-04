/**
 * 대한민국 아이들을 위한 12단계 인터랙티브 비트 학습 커리큘럼
 * Ableton Learning Music - Beats 단원의 교육 흐름을 우리말과 초등·청소년 눈높이로 재구성했습니다.
 */

(function (global) {
  'use strict';

  function emptyPattern(steps = 16) {
  return {
    openHat: Array(steps).fill(false),
    closedHat: Array(steps).fill(false),
    clap: Array(steps).fill(false),
    snare: Array(steps).fill(false),
    kick: Array(steps).fill(false),
  };
}

/**
 * 0-indexed 스텝 번호 배열을 받아 boolean 배열로 변환하는 헬퍼
 */
function stepsToBool(indices, total = 16) {
  const arr = Array(total).fill(false);
  indices.forEach((i) => {
    if (i >= 0 && i < total) arr[i] = true;
  });
  return arr;
}

  function makePattern(spec, total = 16) {
  const base = emptyPattern(total);
  for (const [inst, indices] of Object.entries(spec)) {
    if (base[inst]) {
      base[inst] = stepsToBool(indices, total);
    }
  }
  return base;
}

  const LESSONS = [
  // 1. 비트 만들기
  {
    id: 'make-beats',
    number: 1,
    shortTitle: '비트 만들기',
    title: '1. 첫 번째 비트 만들기',
    badge: '입문',
    bpm: 110,
    totalSteps: 16,
    showTempoControl: false,
    showInstrumentCards: false,
    showBarGuide: false,
    showPlaygroundTools: false,
    visibleInstruments: ['openHat', 'closedHat', 'clap', 'snare', 'kick'],
    paragraphs: [
      '음악에서 <strong>비트(Beat)</strong>는 우리 몸을 절로 흔들게 만드는 규칙적인 리듬의 뼈대예요. 심장이 두근두근 뛰는 것과 비슷하답니다!',
      '아래에 보이는 알록달록한 네모 상자들이 바로 <strong>드럼 머신</strong>이에요. 먼저 <strong>▶ 재생</strong> 버튼을 눌러 소리를 들어보고, 빈 네모 칸을 마우스나 손가락으로 자유롭게 눌러 보세요. 누른 칸에 불이 들어오면서 소리가 빙글빙글 반복돼요!',
    ],
    keyPoint: '네모 칸을 켜고 끄기만 해도 누구나 멋진 드럼 리듬을 만들 수 있어요.',
    teacherTip: '아이들에게 1~2분 동안 규칙 없이 마음껏 칸을 눌러보며 소리가 나는 즐거움을 먼저 느끼게 해주세요. 드래그해서 여러 칸을 한 번에 칠하는 것도 알려주면 좋아합니다.',
    mission: {
      title: '미션: 나만의 첫 소리 추가하기',
      description: '재생 버튼을 누른 상태에서, 빈 칸을 3개 이상 더 눌러 나만의 리듬으로 바꿔 보세요!',
      check: (pattern) => {
        const count = Object.values(pattern).flat().filter(Boolean).length;
        return {
          passed: count >= 15,
          message: count >= 15
            ? '훌륭해요! 나만의 첫 비트를 멋지게 바꿨어요! 🎉'
            : `지금 불이 켜진 칸이 ${count}개예요. 빈 칸을 조금 더 눌러 15개 이상 채워 보세요!`,
        };
      },
    },
    initialPattern: makePattern({
      closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
      snare: [4, 12],
      kick: [0, 8],
    }),
    presets: [
      {
        label: '기본 예시로 되돌리기',
        bpm: 110,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 8],
        }),
      },
    ],
  },

  // 2. 사운드에 관하여
  {
    id: 'sounds',
    number: 2,
    shortTitle: '드럼 소리 알아보기',
    title: '2. 이 소리들은 무슨 악기일까요?',
    badge: '악기 탐험',
    bpm: 110,
    totalSteps: 16,
    showTempoControl: false,
    showInstrumentCards: true,
    showDrumKit: true,
    showBarGuide: false,
    showPlaygroundTools: false,
    visibleInstruments: ['openHat', 'closedHat', 'clap', 'snare', 'kick'],
    paragraphs: [
      '드럼은 여러 개의 북과 심벌즈가 한 세트로 조립된 악기예요! 아래 <strong>실제 드럼 그림의 각 부위를 직접 눌러 보면서</strong> 어디를 어떻게 치는지, 어떤 소리가 나는지 탐험해 보세요.',
      '<strong>킥(큰북 · 쿵!)</strong>은 발로 페달을 밟아 치고, <strong>스네어(작은북 · 딱!)</strong>는 채로 쳐서 경쾌한 소리를 내요. 오른쪽의 <strong>하이햇</strong>은 두 장의 심벌즈가 겹쳐 있는데, 아래 <strong>발 페달을 눌러 닫으면 “츠!”</strong>, <strong>열면 “치이~”</strong> 소리가 난답니다!',
    ],
    keyPoint: '실제 드럼을 눌러 보며 이름과 소리를 익힌 뒤, 아래 시퀀서를 재생해 드럼이 연주하는 모습도 지켜보세요!',
    teacherTip: '실제 드럼을 처음 보는 아이들에게 그림의 "이름표 보기" 버튼을 껐다 켰다 하며 부위 이름 맞히기 퀴즈를 내 보세요! 탐탐과 크래시 심벌즈도 보너스로 직접 쳐볼 수 있습니다.',
    mission: {
      title: '미션: 다섯 친구 모두 모아 연주하기',
      description: '5가지 악기 줄(열린 하이햇, 닫힌 하이햇, 박수, 스네어, 킥)마다 각각 1칸 이상 불을 켜서 함께 연주해 보세요!',
      check: (pattern) => {
        const missing = [];
        const labels = {
          openHat: '열린 하이햇',
          closedHat: '닫힌 하이햇',
          clap: '박수',
          snare: '스네어',
          kick: '킥',
        };
        for (const [id, name] of Object.entries(labels)) {
          if (!pattern[id] || !pattern[id].some(Boolean)) {
            missing.push(name);
          }
        }
        return {
          passed: missing.length === 0,
          message: missing.length === 0
            ? '완벽해요! 5가지 드럼 친구들이 모두 한자리에 모였어요! 🥁'
            : `아직 소리가 꺼져 있는 악기가 있어요: ${missing.join(', ')}`,
        };
      },
    },
    initialPattern: makePattern({
      kick: [0, 8],
      snare: [4, 12],
    }),
    presets: [
      {
        label: '다섯 악기 어울림 예시',
        bpm: 110,
        pattern: makePattern({
          openHat: [14],
          closedHat: [0, 2, 4, 6, 8, 10, 12],
          clap: [12],
          snare: [4, 12],
          kick: [0, 6, 8],
        }),
      },
    ],
  },

  // 3. 비트와 템포
  {
    id: 'tempo',
    number: 3,
    shortTitle: '비트와 템포',
    title: '3. 비트의 빠르기: 템포(BPM)',
    badge: '빠르기',
    bpm: 100,
    totalSteps: 16,
    showTempoControl: true,
    showInstrumentCards: false,
    showBarGuide: false,
    showPlaygroundTools: false,
    visibleInstruments: ['openHat', 'closedHat', 'clap', 'snare', 'kick'],
    paragraphs: [
      '똑같은 드럼 리듬이라도 <strong>얼마나 빠르게 연주하느냐</strong>에 따라 느낌이 확 달라져요. 음악의 빠르기를 <strong>템포(Tempo)</strong>라고 해요.',
      '템포는 <strong>BPM(1분당 박자 수)</strong>이라는 숫자로 나타내요. <strong>60 BPM</strong>은 시계 초침처럼 1초에 딱 한 번 뛰는 빠르기이고, <strong>120 BPM</strong>은 1초에 두 번 뛰는 신나는 빠르기예요! 아래 슬라이더를 왼쪽·오른쪽으로 움직이며 귀로 느껴 보세요.',
    ],
    keyPoint: 'BPM 숫자가 작으면 차분하고 느리게, 숫자가 크면 신나고 빠르게 느껴져요.',
    teacherTip: '60 BPM에 맞춰 시계 초침 소리("똑-딱")와 비교해 보거나, 아이들이 자기 손목 맥박을 짚어보며 BPM 개념을 몸으로 느끼게 해주세요.',
    mission: {
      title: '미션: 아주 느린 비트와 아주 빠른 비트 체험하기',
      description: '템포 슬라이더를 움직여 140 BPM 이상의 신나는 빠른 비트로 올려 보세요!',
      check: (pattern, state) => {
        const hasNotes = Object.values(pattern).flat().some(Boolean);
        const passed = hasNotes && state.bpm >= 140;
        return {
          passed,
          message: passed
            ? `우와! ${state.bpm} BPM으로 엄청 신나고 빠른 비트가 되었어요! ⚡`
            : `현재 ${state.bpm} BPM이에요. 슬라이더를 오른쪽으로 밀어 140 BPM 이상으로 올려 보세요!`,
        };
      },
    },
    initialPattern: makePattern({
      closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
      snare: [4, 12],
      kick: [0, 8, 10],
    }),
    presets: [
      {
        label: '🐢 느리게 (70 BPM)',
        bpm: 70,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 8, 10],
        }),
      },
      {
        label: '🚶 보통 (105 BPM)',
        bpm: 105,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 8, 10],
        }),
      },
      {
        label: '🏃 빠르게 (150 BPM)',
        bpm: 150,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 8, 10],
        }),
      },
    ],
  },

  // 4. 템포와 장르
  {
    id: 'tempo-genre',
    number: 4,
    shortTitle: '템포와 장르',
    title: '4. 빠르기에 따라 달라지는 음악 장르',
    badge: '장르 탐험',
    bpm: 90,
    totalSteps: 16,
    showTempoControl: true,
    showInstrumentCards: false,
    showBarGuide: false,
    showPlaygroundTools: false,
    visibleInstruments: ['openHat', 'closedHat', 'clap', 'snare', 'kick'],
    paragraphs: [
      '우리가 좋아하는 음악 장르들은 저마다 <strong>잘 어울리는 빠르기(BPM)</strong>가 있어요.',
      '<strong>힙합(약 85~95 BPM)</strong>은 고개를 끄덕이기 좋은 느긋한 빠르기이고, <strong>팝과 록(약 110~120 BPM)</strong>은 경쾌하게 걷는 느낌, <strong>댄스·하우스(약 125~130 BPM)</strong>는 춤추기 딱 좋은 빠르기, <strong>드럼 앤 베이스(약 165 BPM)</strong>는 달리기처럼 에너지가 넘친답니다! 아래 장르 버튼들을 눌러 차이를 비교해 보세요.',
    ],
    keyPoint: '같은 드럼 악기라도 빠르기(BPM)와 리듬 조합에 따라 완전히 다른 음악 장르가 태어나요.',
    teacherTip: '각 장르 버튼을 누를 때 아이들에게 "이 음악은 어떤 장면에 어울릴까? (달리기, 춤, 랩, 행진 등)" 질문하며 상상력을 자극해 보세요.',
    mission: {
      title: '미션: 4가지 장르 중 나만의 베스트 골라 꾸미기',
      description: '아래 장르 프리셋 중 마음에 드는 것을 하나 고른 뒤, 박수(짝!) 소리를 원하는 칸에 1개 이상 추가해 보세요!',
      check: (pattern) => {
        const hasClap = pattern.clap && pattern.clap.some(Boolean);
        const hasKick = pattern.kick && pattern.kick.some(Boolean);
        return {
          passed: hasClap && hasKick,
          message: hasClap && hasKick
            ? '멋져요! 박수 소리가 더해져 리듬이 훨씬 생생해졌어요! 👏'
            : '박수(초록색) 줄에 원하는 칸을 1개 이상 눌러 추가해 보세요!',
        };
      },
    },
    initialPattern: makePattern({
      closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
      snare: [4, 12],
      kick: [0, 7, 10],
    }),
    presets: [
      {
        label: '🎤 힙합 (88 BPM)',
        bpm: 88,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 7, 10],
        }),
      },
      {
        label: '🎸 팝/록 (115 BPM)',
        bpm: 115,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 8],
        }),
      },
      {
        label: '🪩 댄스/하우스 (126 BPM)',
        bpm: 126,
        pattern: makePattern({
          openHat: [2, 6, 10, 14],
          clap: [4, 12],
          kick: [0, 4, 8, 12],
        }),
      },
      {
        label: '🚀 드럼앤베이스 (165 BPM)',
        bpm: 165,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 10],
        }),
      },
    ],
  },

  // 5. 백비트
  {
    id: 'backbeats',
    number: 5,
    shortTitle: '백비트 (쿵-딱)',
    title: '5. 몸이 절로 흔들리는 비밀: 백비트',
    badge: '핵심 리듬',
    bpm: 108,
    totalSteps: 16,
    showTempoControl: true,
    showInstrumentCards: false,
    showBarGuide: true,
    showPlaygroundTools: false,
    visibleInstruments: ['closedHat', 'clap', 'snare', 'kick'],
    paragraphs: [
      '노래를 들으며 <strong>“하나, 둘, 셋, 넷!”</strong> 하고 박자를 셀 때, 보통 어디서 박수를 치나요? 신기하게도 대부분의 팝·케이팝·록 음악에서는 <strong>2번 박자와 4번 박자</strong>에 “딱!” 하고 강한 스네어나 박수가 들어가요.',
      '이렇게 <strong>2박과 4박을 강조하는 리듬</strong>을 <strong>백비트(Backbeat)</strong>라고 불러요! 1박·3박의 킥(“쿵”)과 2박·4박의 스네어(“딱”)가 만나면 우리가 늘 듣던 <strong>“쿵-딱-쿵-딱”</strong> 리듬이 완성된답니다.',
    ],
    keyPoint: '1·3박은 킥(쿵!), 2·4박은 스네어·박수(딱!) → 이것이 바로 백비트예요.',
    teacherTip: '1·3박에 박수를 칠 때(행진곡 느낌)와 2·4박에 박수를 칠 때(팝/가요 느낌)를 교실에서 다 같이 박수 치며 비교해 보세요!',
    mission: {
      title: '미션: 백비트 완성하기!',
      description: '지금은 킥(쿵!)만 있어요. 2번 박자 첫 칸(5번째 칸)과 4번 박자 첫 칸(13번째 칸)에 스네어나 박수를 찍어 백비트를 완성해 보세요!',
      check: (pattern) => {
        const beat2 = pattern.snare[4] || pattern.clap[4];
        const beat4 = pattern.snare[12] || pattern.clap[12];
        return {
          passed: beat2 && beat4,
          message: beat2 && beat4
            ? '정답이에요! 2박과 4박에 딱! 들어가니 리듬이 확 살아나죠? 🎵'
            : '위쪽 숫자 2번과 4번이 시작하는 바로 아래 칸에 스네어(노랑) 또는 박수(초록)를 눌러 보세요!',
        };
      },
    },
    initialPattern: makePattern({
      closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
      kick: [0, 8],
    }),
    presets: [
      {
        label: '예시: 쿵-딱 백비트 듣기',
        bpm: 108,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 8],
        }),
      },
      {
        label: '비교: 1·3박 행진곡 느낌',
        bpm: 108,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [0, 8],
          kick: [0, 4, 8, 12],
        }),
      },
    ],
  },

  // 6. 마디 (Bars) - 사용자가 보내주신 페이지!
  {
    id: 'bars',
    number: 6,
    shortTitle: '마디 (Bars)',
    title: '6. 박자가 모여 만드는 집: 마디(Bar)',
    badge: '핵심 개념',
    bpm: 100,
    totalSteps: 16,
    showTempoControl: true,
    showInstrumentCards: false,
    showBarGuide: true,
    showPlaygroundTools: false,
    visibleInstruments: ['openHat', 'closedHat', 'clap', 'snare', 'kick'],
    paragraphs: [
      '대부분의 음악은 박자를 <strong>4개씩 한 묶음</strong>으로 묶어서 세요. <strong>“하나, 둘, 셋, 넷!”</strong> 이렇게 4박자가 모인 한 묶음을 <strong>1마디(Bar 또는 Measure)</strong>라고 부릅니다.',
      '아래 드럼 격자를 자세히 살펴보세요! <strong>진한 색과 연한 색</strong>으로 4칸씩 4묶음, 총 <strong>16칸</strong>으로 나뉘어 있죠? 1박자 안을 다시 4개의 작은 칸(16분음표)으로 쪼개 놓았기 때문에, 칸 사이에 엇박자 리듬도 정교하게 찍을 수 있어요. 위쪽 <strong>1 · 2 · 3 · 4 박자 불빛</strong>을 보며 한 마디가 돌아가는 느낌을 익혀 보세요!',
    ],
    keyPoint: '1박자 = 작은 칸 4개, 4박자(총 16칸) = 1마디(Bar)예요.',
    teacherTip: '바로 선생님이 보내주신 에이블턴 "Bars" 레슨의 핵심 내용입니다! 상단 메트로놈 스위치를 켜고 "1-2-3-4"를 소리 내어 세면서 16칸이 4칸씩 4묶음으로 나뉘는 구조를 짚어 주세요.',
    mission: {
      title: '미션: 매 박자마다 하이햇 찍고, 4박자 안에 나만의 1마디 만들기',
      description: '1, 2, 3, 4 각 박자의 첫 번째 칸(1, 5, 9, 13번째 칸)에 닫힌 하이햇을 모두 찍어 한 마디의 4박을 표시해 보세요!',
      check: (pattern) => {
        const beats = [0, 4, 8, 12];
        const ok = beats.every((i) => pattern.closedHat[i]);
        return {
          passed: ok,
          message: ok
            ? '정확해요! 1·2·3·4 네 박자가 모여 깔끔한 1마디가 완성되었어요! 👏'
            : '닫힌 하이햇(파랑) 줄에서 숫자 1, 2, 3, 4가 적힌 바로 아래 칸을 모두 켜 보세요!',
        };
      },
    },
    initialPattern: makePattern({
      snare: [4, 12],
      kick: [0, 8],
    }),
    presets: [
      {
        label: '4박자 기본 (4분음표)',
        bpm: 100,
        pattern: makePattern({
          closedHat: [0, 4, 8, 12],
          snare: [4, 12],
          kick: [0, 8],
        }),
      },
      {
        label: '8등분 쪼개기 (8분음표)',
        bpm: 100,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 8],
        }),
      },
      {
        label: '16등분 촘촘히 (16분음표)',
        bpm: 100,
        pattern: makePattern({
          closedHat: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
          snare: [4, 12],
          kick: [0, 6, 8],
        }),
      },
    ],
  },

  // 7. 귀로 찾기: 사라진 소리 (복습 · 듣고 비교하기)
  {
    id: 'ear-missing',
    number: 7,
    shortTitle: '사라진 소리 찾기',
    title: '7. 귀로 찾기: 사라진 소리',
    badge: '귀로 듣기',
    bpm: 92,
    totalSteps: 16,
    showTempoControl: false,
    showInstrumentCards: false,
    showBarGuide: false,
    showPlaygroundTools: false,
    visibleInstruments: ['closedHat', 'snare', 'kick'],
    paragraphs: [
      '이번에는 눈 대신 <strong>귀</strong>로 비트를 살펴볼 차례예요. 격자의 비트 표시는 답할 때까지 숨겨 두었어요.',
      '<strong>원래 비트</strong>와 <strong>바뀐 비트</strong>를 번갈아 들어 보세요. 바뀐 비트에서는 소리 <strong>한 개</strong>가 사라졌어요. 격자 위 <strong>1 · 2 · 3 · 4 박자 불빛</strong>을 보며 몇 번째 박에서, 어떤 악기 소리가 사라졌는지 찾아보세요!',
    ],
    keyPoint: '박을 세면서 두 비트를 번갈아 들으면, 사라진 소리가 들려요.',
    teacherTip: '처음 한 문제는 다 같이 박을 소리 내어 세며 칠판에서 풀어 보세요. 악기 이름 오른쪽 🔊 버튼으로 한 악기만 꺼 두고 들으면 찾기가 쉬워진다는 것도 알려 주세요.',
    ear: {
      type: 'missing',
      rounds: [
        {
          pattern: makePattern({ closedHat: [0, 2, 4, 6, 8, 10, 12, 14], snare: [4, 12], kick: [0, 8] }),
          remove: { inst: 'snare', step: 12 },
        },
        {
          pattern: makePattern({ closedHat: [0, 2, 4, 6, 8, 10, 12, 14], snare: [4, 12], kick: [0, 8] }),
          remove: { inst: 'kick', step: 8 },
        },
        {
          pattern: makePattern({ closedHat: [0, 2, 4, 6, 8, 10, 12, 14], snare: [4, 12], kick: [0, 6, 8] }),
          remove: { inst: 'kick', step: 6 },
        },
        {
          pattern: makePattern({ closedHat: [0, 2, 4, 6, 8, 10, 12, 14], snare: [4, 12], kick: [0, 8] }),
          remove: { inst: 'closedHat', step: 10 },
        },
      ],
    },
    mission: {
      title: '미션: 사라진 소리 4문제 풀기',
      description: '네 문제를 끝까지 풀면 미션 완료예요. 틀려도 정답을 확인하고 다음 문제로 넘어갈 수 있어요.',
      check: () => ({ passed: false, message: '위쪽 활동 상자에서 문제를 풀어 주세요.' }),
    },
    initialPattern: emptyPattern(16),
  },

  // 8. 귀로 비트 따라 만들기 (복습 · 듣고 그대로 찍기)
  {
    id: 'ear-copy',
    number: 8,
    shortTitle: '귀로 따라 만들기',
    title: '8. 귀로 비트 따라 만들기',
    badge: '귀로 듣기',
    bpm: 88,
    totalSteps: 16,
    showTempoControl: false,
    showInstrumentCards: false,
    showBarGuide: false,
    showPlaygroundTools: false,
    visibleInstruments: ['closedHat', 'snare', 'kick'],
    paragraphs: [
      '이번에는 정답 칸이 보이지 않아요. <strong>문제 비트</strong>를 잘 듣고, 아래 빈 격자에 <strong>똑같이</strong> 찍어 보세요.',
      '<strong>내 비트</strong> 버튼으로 내가 만든 비트와 번갈아 들으며 다른 곳을 찾으면 돼요. 다 됐다고 생각하면 <strong>확인하기</strong>를 누르세요. 틀린 칸은 “3박 킥”처럼 말로 알려 줄게요.',
    ],
    keyPoint: '킥(쿵) → 스네어(딱) → 하이햇(츠) 순서로 한 악기씩 들으면 쉬워요.',
    teacherTip: '킥만 먼저 찾고, 다음에 스네어, 마지막에 하이햇을 찾게 하면 어려워하는 학생도 따라옵니다. 첫 확인에서는 빠진 칸의 줄과 개수만, 두 번째 확인부터는 정확한 박까지 알려 줍니다.',
    ear: {
      type: 'copy',
      rounds: [
        { pattern: makePattern({ snare: [4, 12], kick: [0, 8] }) },
        { pattern: makePattern({ closedHat: [0, 4, 8, 12], snare: [4, 12], kick: [0, 8, 10] }) },
        { pattern: makePattern({ closedHat: [0, 2, 4, 6, 8, 10, 12, 14], snare: [4, 12], kick: [0, 6, 10] }) },
      ],
    },
    mission: {
      title: '미션: 들은 비트 3개 똑같이 만들기',
      description: '세 문제를 모두 맞히면 미션 완료예요. 몇 번이든 고쳐서 다시 확인할 수 있어요.',
      check: () => ({ passed: false, message: '위쪽 활동 상자에서 확인해 주세요.' }),
    },
    initialPattern: emptyPattern(16),
  },

  // 9. 록과 하우스
  {
    id: 'rock-and-house',
    number: 9,
    shortTitle: '록과 하우스',
    title: '9. 두 가지 대표 비트: 록 vs 하우스',
    badge: '비교 학습',
    bpm: 120,
    totalSteps: 16,
    showTempoControl: true,
    showInstrumentCards: false,
    showBarGuide: true,
    showPlaygroundTools: false,
    visibleInstruments: ['openHat', 'closedHat', 'clap', 'snare', 'kick'],
    paragraphs: [
      '전 세계 수많은 노래들이 크게 두 가지 비트 스타일에서 출발해요. 바로 <strong>록(Rock) 비트</strong>와 <strong>하우스(House) 비트</strong>예요!',
      '<strong>록 비트</strong>는 1박과 3박에 킥(“쿵”), 2박과 4박에 스네어(“딱”)가 번갈아 나와요. 반면 <strong>하우스(댄스) 비트</strong>는 1·2·3·4 <strong>모든 박자마다 킥이 “쿵-쿵-쿵-쿵!”</strong> 울려요. 이걸 영어로 <em>‘포 온 더 플로어(Four on the floor)’</em>라고 부른답니다!',
    ],
    keyPoint: '킥이 1·3박에만 나오면 록 느낌, 1·2·3·4 모든 박에 나오면 신나는 댄스(하우스) 느낌!',
    teacherTip: '현재 록 비트가 재생되고 있을 때, 아이들이 직접 2박과 4박에 킥을 2개만 추가해 보게 하세요. 딱 2칸만 바꿨는데 분위기가 록에서 댄스로 변하는 순간 아이들이 가장 놀라워합니다.',
    mission: {
      title: '미션: 록 비트를 하우스(댄스) 비트로 변신시키기!',
      description: '지금 있는 록 비트에서 킥(빨강)을 1, 2, 3, 4 모든 박자의 첫 칸에 다 채워 ‘쿵-쿵-쿵-쿵’ 하우스 비트로 만들어 보세요!',
      check: (pattern) => {
        const fourOnFloor = [0, 4, 8, 12].every((i) => pattern.kick[i]);
        return {
          passed: fourOnFloor,
          message: fourOnFloor
            ? '대단해요! 딱 두 칸을 더 눌렀을 뿐인데 신나는 댄스 하우스 비트로 변신했어요! 🪩'
            : '킥(빨강) 줄의 1, 2, 3, 4박 첫 칸(1, 5, 9, 13번째 칸)을 모두 켜 보세요!',
        };
      },
    },
    initialPattern: makePattern({
      closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
      snare: [4, 12],
      kick: [0, 8],
    }),
    presets: [
      {
        label: '🎸 록 비트 (1·3박 킥)',
        bpm: 116,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 8],
        }),
      },
      {
        label: '🪩 하우스 비트 (1·2·3·4박 킥)',
        bpm: 124,
        pattern: makePattern({
          openHat: [2, 6, 10, 14],
          clap: [4, 12],
          snare: [4, 12],
          kick: [0, 4, 8, 12],
        }),
      },
    ],
  },

  // 8. 유명한 비트 ① "We Will Rock You" 스타일
  {
    id: 'we-will-rock-you',
    number: 10,
    shortTitle: '명곡 비트 ① 쿵쿵짝',
    title: '10. 전설의 리듬 따라 만들기: “쿵-쿵-짝!”',
    badge: '도전 1',
    bpm: 84,
    totalSteps: 16,
    showTempoControl: true,
    showInstrumentCards: false,
    showBarGuide: true,
    showPlaygroundTools: false,
    visibleInstruments: ['clap', 'snare', 'kick'],
    paragraphs: [
      '전 세계 경기장에서 모두가 발을 구르고 박수를 치는 유명한 리듬 <strong>“쿵-쿵-짝! 쿵-쿵-짝!”</strong>(퀸의 ‘We Will Rock You’ 스타일)을 들어 본 적 있나요?',
      '아주 단순해 보이지만 엄청난 힘을 가진 리듬이에요! <strong>1박에서 킥을 두 번(“쿵-쿵”)</strong> 빠르게 밟고, <strong>2박에서 박수(“짝!”)</strong>를 한 번 쳐요. 그리고 3박과 4박에서도 똑같이 반복하면 완성된답니다. 직접 찍어서 만들어 볼까요?',
    ],
    // 원곡 영상 (에이블톤 Learning Music "We Will Rock You" 쪽과 같은 영상·시작 초)
    video: {
      id: '-tJYN-eG1zk',
      start: 5,
      title: 'Queen – We Will Rock You (원곡)',
      note: '원곡의 드럼 소리는 모두 몸으로 낸 소리예요. “쿵”은 나무 바닥을 발로 구른 소리, “짝”은 진짜 손뼉 소리랍니다.',
    },
    keyPoint: '복잡한 악기가 없어도 킥 2번 + 박수 1번만으로 전 세계가 아는 명곡 비트를 만들 수 있어요.',
    teacherTip: '먼저 교실에서 발 구르기 2번 + 손뼉 1번으로 몸으로 쳐본 뒤, 그대로 화면의 격자에 옮겨 찍으면 리듬과 칸의 대응 관계를 완벽히 이해합니다.',
    mission: {
      title: '미션: “쿵-쿵-짝! 쿵-쿵-짝!” 완성하기',
      description: '1박(1번·3번 칸)과 3박(9번·11번 칸)에 킥을 찍고, 2박(5번 칸)과 4박(13번 칸)에 박수(또는 스네어)를 찍어 보세요!',
      check: (pattern) => {
        const kicksOk = [0, 2, 8, 10].every((i) => pattern.kick[i]);
        const hitsOk = (pattern.clap[4] || pattern.snare[4]) && (pattern.clap[12] || pattern.snare[12]);
        return {
          passed: kicksOk && hitsOk,
          message: kicksOk && hitsOk
            ? '와아! 경기장이 들썩이는 “쿵-쿵-짝!” 명곡 비트를 완벽하게 만들었어요! 🏆'
            : '힌트: 킥은 1·3·9·11번째 칸에, 박수는 5·13번째 칸에 찍어 보세요! (예시 버튼도 눌러볼 수 있어요)',
        };
      },
    },
    initialPattern: makePattern({
      kick: [0, 2],
      clap: [4],
    }),
    presets: [
      {
        label: '정답 예시 들어보기',
        bpm: 84,
        pattern: makePattern({
          kick: [0, 2, 8, 10],
          clap: [4, 12],
          snare: [4, 12],
        }),
      },
      {
        label: '처음 상태로 (절반만 완성)',
        bpm: 84,
        pattern: makePattern({
          kick: [0, 2],
          clap: [4],
        }),
      },
    ],
  },

  // 9. 유명한 비트 ② 엇박자 팝 리듬 (Single Ladies 스타일 개념)
  {
    id: 'syncopation-pop',
    number: 11,
    shortTitle: '명곡 비트 ② 엇박자 팝',
    title: '11. 통통 튀는 팝 리듬: 엇박자의 마법',
    badge: '도전 2',
    bpm: 97,
    totalSteps: 16,
    showTempoControl: true,
    showInstrumentCards: false,
    showBarGuide: true,
    showPlaygroundTools: false,
    visibleInstruments: ['openHat', 'closedHat', 'clap', 'snare', 'kick'],
    paragraphs: [
      '지금까지는 주로 1·2·3·4 정박자에 맞춰 소리를 찍었어요. 그런데 최신 팝송이나 K-POP이 유독 <strong>통통 튀고 세련되게 들리는 이유</strong>는 바로 <strong>엇박자(당김음, Syncopation)</strong> 때문이에요!',
      '정박자(1, 5, 9, 13번째 칸)가 아닌 <strong>박자와 박자 사이의 빈칸</strong>에 킥이나 박수를 톡톡 넣어 보세요. 예상치 못한 타이밍에 소리가 나오면서 훨씬 춤추고 싶은 멋진 그루브가 생긴답니다!',
      '대표적인 곡이 비욘세의 <strong>‘Single Ladies’</strong>예요. 아래 원곡을 먼저 들어 보고, 박자 사이에서 톡 튀어나오는 소리를 찾아보세요!',
    ],
    // 원곡 영상 (에이블톤 Learning Music "Single Ladies" 쪽과 같은 영상)
    video: {
      id: '4m1EFMoRFvY',
      start: 0,
      title: 'Beyoncé – Single Ladies (Put a Ring on It) (원곡)',
      note: '이 곡에는 하이햇이 없어요! 대신 박수가 반 박마다 꾸준히 울리고, 스네어는 박과 박 사이(엇박자)에 딱 한 번만 나와요. 귀 기울여 찾아보세요.',
    },
    keyPoint: '정박자 사이의 작은 칸(엇박자)에 소리를 넣으면 리듬이 통통 튀며 힙해져요!',
    teacherTip: '박수가 정박(5, 13칸)뿐 아니라 사이 칸(8칸, 15칸 등)에 들어갈 때 느낌이 어떻게 달라지는지 들어보며, 아이들이 자유롭게 엇박자 칸을 탐험하게 해주세요.',
    mission: {
      title: '미션: 나만의 엇박자 포인트 넣기',
      description: '정박자(1, 5, 9, 13번째 칸)가 아닌 ‘사이 칸’에 킥이나 박수를 2개 이상 넣어 통통 튀는 리듬을 만들어 보세요!',
      check: (pattern) => {
        let offbeatCount = 0;
        for (let i = 0; i < 16; i++) {
          if (i % 4 !== 0 && (pattern.kick[i] || pattern.clap[i])) {
            offbeatCount++;
          }
        }
        return {
          passed: offbeatCount >= 2,
          message: offbeatCount >= 2
            ? '최고예요! 엇박자가 들어가니 진짜 팝송처럼 통통 튀는 그루브가 생겼어요! ✨'
            : '정박(1, 5, 9, 13칸) 사이의 칸에 킥(빨강)이나 박수(초록)를 2개 이상 눌러 보세요!',
        };
      },
    },
    initialPattern: makePattern({
      closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
      clap: [4, 12],
      kick: [0, 8],
    }),
    presets: [
      {
        label: '✨ 엇박자 팝 리듬 예시',
        bpm: 97,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          clap: [4, 7, 12, 15],
          snare: [4, 12],
          kick: [0, 3, 6, 10],
        }),
      },
      {
        label: '💃 신나는 K-POP 댄스 예시',
        bpm: 118,
        pattern: makePattern({
          openHat: [14],
          closedHat: [0, 2, 4, 6, 8, 10, 12],
          clap: [4, 12],
          snare: [4, 12, 15],
          kick: [0, 3, 6, 8, 11],
        }),
      },
    ],
  },

  // 10. 나만의 비트 놀이터 (종합 스튜디오)
  {
    id: 'playground',
    number: 12,
    shortTitle: '비트 놀이터 (스튜디오)',
    title: '12. 나만의 비트 놀이터 🎉',
    badge: '자유 창작',
    bpm: 114,
    totalSteps: 16,
    showTempoControl: true,
    showInstrumentCards: false,
    showBarGuide: true,
    showPlaygroundTools: true,
    visibleInstruments: ['openHat', 'closedHat', 'clap', 'snare', 'kick'],
    paragraphs: [
      '축하해요! 지금까지 <strong>드럼 소리, 템포, 장르, 백비트, 마디, 록·하우스, 엇박자</strong>까지 모두 배웠어요. 이제 여러분이 진짜 <strong>작곡가(비트메이커)</strong>가 될 시간이에요!',
      '여기서는 <strong>1마디 / 2마디 전환</strong>, <strong>랜덤 비트 뽑기</strong>, <strong>WAV 음악 파일로 저장하기</strong>, 그리고 <strong>친구에게 내 비트 링크 공유하기</strong>까지 모두 할 수 있답니다. 멋진 나만의 비트를 만들어 발표해 보세요!',
    ],
    keyPoint: '정답은 없어요! 내가 듣고 신나면 그게 바로 세상에서 제일 멋진 비트예요.',
    teacherTip: '수업 마무리 활동으로 아이들이 만든 비트를 WAV로 저장하거나 링크를 학급 패들렛/게시판에 공유해 서로 감상하고 박수쳐 주는 발표회를 열어 보세요!',
    mission: null,
    initialPattern: makePattern({
      openHat: [14],
      closedHat: [0, 2, 4, 6, 8, 10, 12],
      clap: [4, 12],
      snare: [4, 12],
      kick: [0, 6, 8, 10],
    }),
    presets: [
      {
        label: '🎸 기본 록',
        bpm: 112,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 8],
        }),
      },
      {
        label: '🪩 하우스 댄스',
        bpm: 124,
        pattern: makePattern({
          openHat: [2, 6, 10, 14],
          clap: [4, 12],
          kick: [0, 4, 8, 12],
        }),
      },
      {
        label: '🎤 힙합 붐뱁',
        bpm: 90,
        pattern: makePattern({
          closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
          snare: [4, 12],
          kick: [0, 7, 10],
        }),
      },
      {
        label: '⚡ K-POP 그루브',
        bpm: 118,
        pattern: makePattern({
          openHat: [14],
          closedHat: [0, 2, 4, 6, 8, 10, 12],
          clap: [4, 12],
          snare: [4, 12, 15],
          kick: [0, 3, 6, 8, 11],
        }),
      },
    ],
  },
];

  global.BeatSchool = global.BeatSchool || {};
  global.BeatSchool.emptyPattern = emptyPattern;
  global.BeatSchool.makePattern = makePattern;
  global.BeatSchool.LESSONS = LESSONS;
})(window);
