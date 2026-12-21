# 출처와 제작 기록

| 항목 | 출처 및 이용 범위 |
|---|---|
| 신디사이저 및 효과 | 표준 Web Audio API(AudioWorklet, 지원하지 않는 브라우저는 ScriptProcessor)와 JavaScript로 새로 작성했다. 발진기는 2배 오버샘플링에서 PolyBLEP로 경계를 보정하고 63탭 하프밴드 필터로 되돌린다. 필터는 되먹임 경로만 포화하는 4극 ZDF(TPT) 사다리 필터이며, 앰프·변조 엔벨로프는 독립 ADSR이다. 출력은 2.5 ms 앞을 보는 피크 리미터(천장 −0.3 dBFS)가 천장 아래 신호를 건드리지 않고 지킨다. |
| 드럼 및 리버브 | 킥, 스네어, 하이햇은 사인·부분음·걸러 낸 잡음을 식으로 합성한다(녹음 샘플 없음). 리버브는 초기 반사 12개와 주파수별로 감쇠하는 확산 잡음을 합성한 0.85초 임펄스 응답을 ConvolverNode로 섞는다. |
| 음색과 시퀀스 | 교사 요청에 따라 수업용 참고 자료인 Ableton Learning Synths의 자유 연주 패턴 9개와 프리셋 16개, 기본 음색 및 XY 매핑의 분석 데이터를 반영했다. |
| 서체 | 자유 연주 공간은 설치된 Noto Sans KR을 우선 사용하며 Windows에서는 맑은 고딕, Apple 기기에서는 Apple SD Gothic Neo로 대체한다(외부 글꼴 요청 없음). 소리 실험실(`#/ko/learn`)은 본문에 Wanted Sans Variable(SIL OFL 1.1, Wanted Lab, jsDelivr에서 불러오며 막히면 위의 시스템 글꼴로 보인다), 측정값에 Departure Mono 1.500(MIT, Helena Zhang·Tobias Fried, `fonts/DepartureMono-Regular.woff2`로 함께 배포)을 쓴다. |
| 화면 요소 | 파형, 필터, 엔벨로프, 건반, 재생 링 및 아이콘을 코드로 제작했다. 디자인 라이브러리 A08의 반복 격자, A11의 조밀한 정보 위계·시각 앵커, E01의 좌우(듣고 보기/번호 붙은 할 일) 구성을 참고했다. 라이브러리 버전은 `50cf422`이다. |
| 1차시 소리 실험실 | 중학교 1학년 45분 수업용 인터랙티브 학습 모드(`#/ko/learn`, `learn/*` 10개 파일)를 자체 설계·구현했다. `SynthDSP` 오프라인 렌더 기반 A/B 공정 비교(ITU-R BS.1770 K-가중 −16.5 LKFS 맞춤), 특성 기반 판정 엔진(277개 자동 회귀 검증), 실시간 오실로스코프(`AnalyserNode`)·0~5초 선형 엔벨로프 막대·음높이 움직임 선, `?교사` 칠판 시범·칠판 모드, `Classroom.submit` 비평가성 기록 제출을 포함한다. 에이블톤 원본의 문장·코드·음원·자산은 사용하지 않았다. |
| 소리 실험실 화면(2026-12 재디자인) | 화면 층(`learn/ui.js`, `learn/learn.css`, `learn/tokens.css`, `learn/stage/*`, `learn/viz-lab.js`)을 새로 만들었다. 그래프(파형·필터 곡선·엔벨로프·움직임 선)와 조작 부품은 코드로 그리는 기능 표시이고, 아이콘은 Lucide(lucide-static 1.94.0, ISC)의 SVG 원본을 그대로 쓴다. 디자인 방향은 Refero Styles에 실린 Elektron, teenage engineering, Telepathic Instruments, Ableton, Hume AI의 공개 디자인 기록을 참고했고, 그 사이트들의 코드·그림·글꼴은 쓰지 않았다. (미완성 작업, `DESIGN.md`는 아직 없음) |
| 기존 교실 자산 | `student-qr.png`는 classroom-hub에서 복사했다. 교실 기록과 QR 열기는 허브의 공용 `../classroom.js` 및 `../qr-dock.js`를 상대 경로로 불러온다. |

구현 근거는 승인 명세, 분석 문서, 음향 실측값과 조작 관찰, 기준 화면 P01~P11이다. 2026-12-08 음향 엔진 고도화는 참고 자료의 출력 녹음을 측정한 값(파형 방향, 필터 응답, 엔벨로프·릴리스 곡선, 음량)에 맞춰 식과 상수를 정했다. 오디오 엔진, UI, 합성 드럼과 리버브는 참고 자료의 동작을 바탕으로 독립 구현했다. 소프트웨어 코드, RNBO WASM, WAV, 글꼴, 3D 모델 및 브랜드 자산은 자체 구현과 합성으로 대체했다.
