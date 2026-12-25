/*
 * 학습지 모음 첫 화면(index.html)의 목록 — 이 파일 한 곳에서만 관리합니다.
 *
 * 원칙: 분류는 바꿔도 되고, 주소(url)는 절대 바꾸지 않습니다.
 *   - 분류는 화면에서 묶어 보여 주는 이름표일 뿐입니다. 폴더를 옮기거나 만들지 않습니다.
 *   - url은 학습지 폴더 주소 그대로 씁니다(예: "dance-class/"). QR·배포 링크가 이 주소를 씁니다.
 *
 * 새 학습지 추가: SHEETS에 { cat, url, title, desc } 한 줄을 넣으면 그 분류 안에 들어가고 개수도 저절로 늘어납니다.
 * 분류 옮기기: 그 줄의 cat만 바꿉니다(url은 그대로).
 * 새 분류 추가: CATEGORIES에 { id, name, icon } 한 줄을 넣습니다. 학습지가 하나도 없는 분류는 화면에 안 나옵니다.
 *   id는 영어 소문자 한 낱말(띄어쓰기 없이), 다른 분류와 겹치지 않게. 아이콘은 assets/hub-icons/에 넣습니다(없어도 목록은 나옴).
 * cat을 잘못 적으면 그 학습지는 사라지지 않고 맨 아래 '기타'에 나옵니다.
 * 목록 순서: CATEGORIES 순서대로 분류가, 같은 분류 안에서는 SHEETS 순서대로 학습지가 나옵니다.
 */
window.HUB_LIST = {
  CATEGORIES: [
    { id: 'play',    name: '연주·창작',      icon: 'assets/hub-icons/play.png' },
    { id: 'theory',  name: '음악의 원리',    icon: 'assets/hub-icons/theory.png' },
    { id: 'korean',  name: '한국 음악',      icon: 'assets/hub-icons/korean.png' },
    { id: 'world',   name: '세계 음악·문화', icon: 'assets/hub-icons/world.png' },
    { id: 'western', name: '서양음악사',     icon: 'assets/hub-icons/western.png' }
  ],

  SHEETS: [
    { cat: 'play',   url: 'beat-school/',       title: '비트놀이터',                             desc: '드럼으로 리듬 만들기' },
    { cat: 'play',   url: 'synth-guide/',       title: '신디사이저 교실',                         desc: 'XY 패드·14개 조절기·실시간 파형·프리셋 16종·시퀀스 9곡 자유 연주' },
    { cat: 'play',   url: 'ukulele/',           title: '우쿨렐레 손 모양 3D',                     desc: '코드 손 모양 · 마이크로 내 소리 확인 · 리듬 · 곡 따라 치기' },
    { cat: 'play',   url: 'ukulele/tuner/',     title: '우쿨렐레 조율',                           desc: '휴대폰이 소리를 듣고 어느 줄감개를 어느 쪽으로 돌릴지 알려 줘요' },
    { cat: 'play',   url: 'song-drawer/',       title: '나도 작곡가 · 송드로워',                  desc: '코드 고르기 → 음정 잇기 · 8마디 곡 만들어 듣고 저장하기' },
    { cat: 'theory', url: 'pythagoras/',        title: '비율로 만드는 도레미파솔라시도',          desc: '피타고라스와 대장장이 · 가이드 영상 → 체험 → 과제 13개 3단계' },
    { cat: 'korean', url: 'kpop-history-plus/', title: '한국 대중음악사 · 개선판',                desc: '일제강점기~K-POP 3차시 · 먼저 듣고 고르는 줄자 · 수업 모드' },
    { cat: 'korean', url: 'gugak-class/',       title: '국악기 · 수업과 학습지',                  desc: '관악기·현악기·타악기 22종 2차시 · 장마다 종이 학습지 · 수업 모드' },
    { cat: 'korean', url: 'pansori-plus/',      title: '판소리와 창극 · 수업과 학습지 (개선판)',  desc: '왼쪽 목차 · 장마다 종이 학습지 · 수업 모드' },
    { cat: 'world',  url: 'music-festival/',    title: '사시사철 음악 축제 · 수업과 학습지',      desc: '단계별 색·큰 번호 6장 · 티켓형 초대장·요약 정리 · 수업 모드' },
    { cat: 'world',  url: 'stage-plus/',        title: '세계의 음악극 · 수업과 학습지',           desc: '뮤지컬·오페라·판소리 2차시 · 장마다 종이 학습지 · 수업 모드' },
    { cat: 'world',  url: 'world-music/',       title: '방구석 세계 음악 여행 · 수업과 학습지',   desc: '세계 여러 나라 노래 4곡 2차시 · 짐작하고 듣기 · 수업 모드' },
    { cat: 'world',  url: 'dance-class/',       title: '춤을 세계 음악 속으로 · 수업과 학습지',   desc: '춤 감상 → 춤별 빈칸 → 종합 퀴즈 → 제출하기' }
  ]
};
