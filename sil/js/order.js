// 네 차시의 차례. 장면이나 활동을 더할 때 고치는 기존 파일은 여기의 제 줄 하나뿐이에요.
//
// file   js/scenes/에 있는 파일 이름(.js 빼고). 없으면 아직 만들지 않은 자리라 건너뛰고, 앞뒤가 바로 이어져요
// lesson 차시,  min 분(어림),  name 부르는 이름,  who 반대쪽 끝을 잡은 이
// kind   'scene' 어두운 시대 장면,  'act' 음악 안에서 하는 활동,  'send' 제출
// first  이 자리가 시작할 때 화면에 있는 실 한 가닥의 두 끝,  last  이 자리가 끝날 때 남기는 실 한 가닥의 두 끝
//        ALL이면 한 가닥이 아니라 모든 실을 그대로 넘겨받고 넘겨줘요(프롤로그 안에서 장면끼리)
// color  이 자리가 끝난 뒤 그 실에 남는 색. 다음 자리의 첫 실도 이 색이에요. 적지 않으면 앞의 색 그대로예요
// warp   남기는 날실(음악),  weft  남기는 씨실(시대. 돈을 낸 사람)
//
// 끝의 자리는 화면 한가운데에서 잰 [오른쪽, 위]이고 화면 높이를 1로 봐요. 그래서 화면 모양이 달라도 같은 자리예요.
// 앞뒤 자리를 서로 다른 사람이 만들어도 실이 이어지게 하는 약속이에요. 앞 자리를 아직 만들지 않았어도 첫 실의 색은 여기 적힌 차례를 따라요.
// 만든 자리마다 첫 실과 마지막 실의 두 끝과 색이 맞는지는 python sil/test/walk.py가 확인해요(ALL인 쪽은 보지 않아요).

export const ALL = 'all';
// 처음의 그 실: 화면 아래 끝에서 위 끝까지 거의 곧게 서서, 오른쪽으로 조금 기울어요
export const ONE = [[-.085, -.5], [.085, .5]];
export const RAW = '#ffedcc'; // 물들이지 않은 실

export const ORDER = [
  // ---- 1차시. 아래에서 받치는 베이스
  { id: 'one', file: 'one', lesson: 1, kind: 'scene', name: '프롤로그: 실 한 가닥', min: 1, first: ONE, last: ONE, color: RAW },
  { id: 'pearl', file: 'pearl', lesson: 1, kind: 'scene', name: '프롤로그: 일그러진 진주', min: 1, first: ONE, last: ALL },
  { id: 'church', file: 'church', lesson: 1, kind: 'scene', name: '프롤로그: 물결치는 성당', min: 1, first: ALL, last: ALL },
  { id: 'light', file: 'light', lesson: 1, kind: 'scene', name: '프롤로그: 빛과 그림', min: 1, first: ALL, last: ALL },
  { id: 'theater', file: 'theater', lesson: 1, kind: 'scene', name: '프롤로그: 오페라 극장', min: 1, first: ALL, last: ALL },
  { id: 'seat', file: 'seat', lesson: 1, kind: 'scene', name: '프롤로그: 객석에 앉기', min: 1, first: ALL, last: ONE },
  { id: 'when', file: 'when', lesson: 1, kind: 'scene', name: '바로크는 어떤 시대였을까요', min: 1, first: ONE, last: ONE },
  { id: 'air', file: 'air', lesson: 1, kind: 'act', name: '멈춘 손가락 (바흐 에어)', who: '베이스', min: 12, first: ONE, last: ONE, color: '#086b63', warp: '옥색' },
  { id: 'bass', file: 'bass', lesson: 1, kind: 'scene', name: '왜 베이스에서 시작할까요', min: 1, first: ONE, last: ONE },
  { id: 'ropes', file: 'ropes', lesson: 1, kind: 'scene', name: '무대를 바꾸는 줄', who: '무대를 움직인 사람들', min: 4, first: ONE, last: ONE, weft: '표를 산 관객' },
  { id: 'dido', file: 'dido', lesson: 1, kind: 'act', name: '버티기 (퍼셀, 디도의 탄식)', who: '베이스', min: 5, first: ONE, last: ONE, color: '#6b1d44', warp: '자주' },
  { id: 'heart', file: 'heart', lesson: 1, kind: 'scene', name: '음악이 마음을 움직일 수 있을까요', min: 1, first: ONE, last: ONE },
  { id: 'ear1', file: 'ear', lesson: 1, kind: 'act', name: '귀로 확인', min: 5, first: ONE, last: ONE },
  { id: 'send1', file: 'send', lesson: 1, kind: 'send', name: '1차시 제출', min: 3, first: ONE, last: ONE },
  // ---- 2차시. 조금 전의 나
  { id: 'fill', file: 'fill', lesson: 2, kind: 'act', name: '세어 걸기, 사이 채우기 (숫자저음)', who: '베이스', min: 11, first: ONE, last: ONE, color: '#6b1d44', warp: '자주' },
  { id: 'seam', file: 'seam', lesson: 2, kind: 'act', name: '돌아오는 자리', who: '베이스', min: 5, first: ONE, last: ONE, color: '#6b1d44', warp: '자주' },
  { id: 'suite', file: 'suite', lesson: 2, kind: 'scene', name: '춤곡마다 무엇이 달랐을까요', min: 1, first: ONE, last: ONE },
  { id: 'dance', file: 'dance', lesson: 2, kind: 'scene', name: '춤추는 길', who: '자리를 바꾸는 춤 상대', min: 7, first: ONE, last: ONE, weft: '왕' },
  { id: 'canon', file: 'canon', lesson: 2, kind: 'act', name: '고리 폭 찾기 (파헬벨 카논)와 연주 듣기', who: '조금 전의 나', min: 10, first: ONE, last: ONE, color: '#1b4fa8', warp: '쪽' },
  { id: 'send2', file: 'send', lesson: 2, kind: 'send', name: '2차시 제출', min: 4, first: ONE, last: ONE },
  // ---- 3차시. 대답하는 목소리
  { id: 'marks', file: 'marks', lesson: 3, kind: 'act', name: '표시한 음 (파헬벨 카논)', who: '조금 전의 나', min: 4, first: ONE, last: ONE, color: '#1b4fa8', warp: '쪽' },
  { id: 'mine', file: 'mine', lesson: 3, kind: 'act', name: '내 멜로디 짓기', who: '조금 전의 나', min: 9, first: ONE, last: ONE, color: '#f6a5b4', warp: '연지' },
  { id: 'friend', file: 'friend', lesson: 3, kind: 'act', name: '친구의 번호', who: '친구', min: 7, first: ONE, last: ONE, color: '#f6a5b4', warp: '연지' },
  { id: 'point', file: 'point', lesson: 3, kind: 'scene', name: '서로 다른 멜로디를 어떻게 맞추었을까요', min: 1, first: ONE, last: ONE },
  { id: 'wind-maker', file: 'wind-maker', lesson: 3, kind: 'scene', name: '바람을 넣는 사람', who: '오르간 뒤의 사람', min: 3, first: ONE, last: ONE, weft: '교회와 도시' },
  { id: 'fugue', file: 'fugue', lesson: 3, kind: 'act', name: '푸가 사단조 (주제와 응답, 주제 붙잡기, 아홉 번 포개기)', who: '대답하는 목소리', min: 12, first: ONE, last: ONE, color: '#f1b512', warp: '치자' },
  { id: 'send3', file: 'send', lesson: 3, kind: 'send', name: '3차시 제출', min: 4, first: ONE, last: ONE },
  // ---- 4차시. 모두
  { id: 'spring', file: 'spring', lesson: 4, kind: 'act', name: '혼자와 모두 (비발디 봄)', who: '모두', min: 4, first: ONE, last: ONE, color: '#a9cc3f', warp: '쑥' },
  { id: 'tutti', file: 'tutti', lesson: 4, kind: 'act', name: '비발디가 부른 모두 (귀로 가려듣기, 돌아오는 모두)', who: '모두', min: 7, first: ONE, last: ONE, color: '#a9cc3f', warp: '쑥' },
  { id: 'crossing', lesson: 4, kind: 'scene', file: 'crossing', name: '건너간 악보', who: '남의 악보를 제 악기로 옮긴 사람', min: 6, first: ONE, last: ONE, weft: '악보를 산 사람들' },
  { id: 'four', file: 'four', lesson: 4, kind: 'act', name: '반대쪽 끝을 잡은 넷', min: 2, first: ONE, last: ONE },
  { id: 'unheard', file: 'unheard', lesson: 4, kind: 'act', name: '처음 듣는 곡', min: 6, first: ONE, last: ONE },
  { id: 'alone', file: 'alone', lesson: 4, kind: 'scene', name: '혼자 남은 반주자', who: '모두 멈춘 뒤에도 남은 반주자', min: 4, first: ONE, last: ONE, weft: '궁정의 영주' },
  { id: 'send4', file: 'send', lesson: 4, kind: 'send', name: '4차시 제출', min: 4, first: ONE, last: ONE },
  { id: 'ending', file: 'ending', lesson: 4, kind: 'scene', name: '바로크는 언제 끝났을까요', min: 1, first: ONE, last: ONE },
  { id: 'weaving', file: 'weaving', lesson: 4, kind: 'scene', name: '마지막 직조', who: '우리 반', min: 7, first: ONE, last: ONE, color: RAW },
];
