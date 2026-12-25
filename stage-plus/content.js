/* 음악극 탐험대 개선판 — 수업 내용, 영상 구간, 문항.
 * 채점용 id와 허용 답은 stage-class/index.html의 학습지 순서를 따라요.
 * 영상은 원본 수업 자료의 YouTube 영상과 T021에서 정한 구간을 사용해요.
 */
(function () {
  'use strict';

  var V = {
    showA: { id: '3P1CnWI62Ik', title: '공연 A', by: '', start: 0, end: 40, mode: 'board' },
    showB: { id: 'Ds8ryWd5aFw', title: '공연 B', by: '', start: 0, end: 40, mode: 'board' },
    showC: { id: 'ewOAsUWQJvo', title: '공연 C', by: '', start: 0, end: 40, mode: 'board' },
    arabianNights: { id: 'jHcOnyrHVww', title: '장면 A · 알라딘', by: '영화 《알라딘》(2019) · OneVIEW', start: 15, end: 50, mode: 'board' },
    kabukiWalk: { id: 'RPFsTSDxuXo', title: '가부키 · 여성 역할 배우의 움직임', by: 'Nippon.com · 나카무라 다카노스케 공연', start: 114, end: 145, mode: 'board' },
    heroTrial: { id: 'aKlWBROhO3o', title: '장면 B · 영웅', by: '에이콤 · 2022–23 공연', start: 155, end: 190, mode: 'board' },
    lesmis: { id: 'iK5b5DNNmdA', title: '레 미제라블 · 장발장과 자베르', by: '류박사 · 한국어 자막', start: 0, end: 120, mode: 'board' },
    queen: { id: 'YuBeBjqKSGQ', title: '마술피리 · 밤의 여왕', by: 'Royal Ballet and Opera', start: 0, end: 90, mode: 'board' },
    recitative: { id: '7J_pXgs-OYQ', title: '사랑의 묘약 · 청년과 약장수', by: '한국어 자막', start: 2435, end: 2535, mode: 'board' },
    pansori: { id: '5PzTVJ_dA2o', title: '흥보가 · 박 타는 대목', by: '국립국악원', start: 0, end: 60, mode: 'board' },
    peking: { id: 'tZwJbLXzIrI', title: '중국의 음악극', by: 'KBS 실험실', start: 136, end: 251, mode: 'board' },
    kabuki: { id: '0yBs870C6Eo', title: '일본의 음악극', by: '뮤직후', start: 0, end: 85, mode: 'board' },
    doremi: { id: 'drnBMAEA3AM', title: '사운드 오브 뮤직 · 도레미 송', by: 'Rodgers & Hammerstein', start: 0, end: 60, mode: 'board' },
    lion: { id: '7T57kzGQGto', title: '라이온 킹 · 360도 무대', by: 'Disney On Broadway', start: 0, end: 60, mode: 'board' },
    odyssey: { id: 'zz2ZH13NOi8', title: '오디세이 예고편', by: '유니버설 픽쳐스', start: 0, end: 0, mode: 'board' }
  };

  var ART = {
    start: { file: 'stage-start.webp', w: 1600, h: 900, alt: '한옥 마당과 유럽식 극장, 현대 공연 무대가 한 줄의 빛으로 이어져 있어요.' },
    musical: { file: 'stage-musical.webp', w: 1200, h: 900, alt: '조명 아래에서 외투를 입은 배우와 제복을 입은 배우가 마주 보고 노래해요.' },
    opera: { file: 'stage-opera.webp', w: 1600, h: 900, alt: '발코니가 둘러싼 극장에서 연주자들이 무대 앞에 앉아 있고, 조명 아래 한 사람이 노래해요.' },
    voices: { file: 'stage-voices.webp', w: 1200, h: 900, alt: '다섯 사람이 높이가 다른 단 위에 서서 노래해요.',
      caption: '그림의 높은 쪽과 낮은 쪽을 비교해요. 실제 오페라에는 중간 음역인 메조소프라노와 바리톤도 있어요.' },
    compare: { file: 'stage-compare.webp', w: 1200, h: 900, alt: '왼쪽 배우는 머리에 마이크를 끼고 노래하고, 오른쪽 가수는 연주자들 앞에서 마이크 없이 노래해요.' },
    pansori: { file: 'stage-pansori.webp', w: 1600, h: 900, alt: '돗자리 위에 부채를 든 사람이 서 있고, 곁에 북을 치는 사람이 앉아 있어요.',
      caption: '곁에서 북을 치며 장단을 맞추는 사람을 고수라고 해요. 부채를 펼치거나 손짓으로 상황을 보여 주는 몸짓은 발림이에요.' },
    peking: { file: 'stage-peking.webp', w: 1200, h: 900, alt: '얼굴을 색으로 분장한 배우가 채찍을 들고 말 타는 몸짓을 해요.' },
    kabuki: { file: 'stage-kabuki.webp', w: 1200, h: 900, alt: '얼굴에 붉은 선을 그린 배우가 객석 사이 통로에서 팔을 펼친 채 멈춰 서 있어요.' }
  };

  var SHOW_CHOICES = ['판소리', '오페라', '뮤지컬'];
  // 짐작은 이 장 화면에서만 골라요. 학습지 답과 분리해요.
  var WARMUP = {
    showA: { prompt: '공연 A', opts: SHOW_CHOICES },
    showB: { prompt: '공연 B', opts: SHOW_CHOICES },
    showC: { prompt: '공연 C', opts: SHOW_CHOICES },
    musical: { prompt: '말 없이 싸움 장면이 될까?', opts: ['될 것 같아요', '어려울 것 같아요'] },
    pansori: { prompt: '소리꾼 혼자 몇 사람을 맡을까?', opts: ['한 사람', '두 사람', '세 사람 이상'] }
  };

  // 공개 단추를 누르면 각 공연 바로 아래에 보여요.
  var IDENTITY = {
    showA: '한국 · 판소리',
    showB: '스페인 발렌시아 시장 · 오페라',
    showC: '네덜란드 · 뮤지컬 (동물로 변신한 배우들의 무대)'
  };

  var QUESTION_1 = '대사가 있으면 뮤지컬, 대사 없이 노래만 하면 오페라일까?';
  var QUESTION_2 = '무대 장치가 거의 없는데, 관객은 바다나 말 타는 장면을 어떻게 알아챌까?';

  function graded(id, prompt, opts, accepted, type) {
    var accept = accepted.split('|');
    return { id: id, type: type || 'radio', prompt: prompt, opts: opts, ans: accept[0], accept: accept };
  }

  var VOICES = ['테너', '소프라노', '알토', '베이스'];

  var CHAPTERS = [
    {
      id: 'start', title: '음악극의 탄생', time: '8분',
      lead: '서로 다른 공연 세 편에서 같은 점을 찾아봐요.',
      lesson: `
        <aside class="bigq"><b>오늘의 질문 1</b><p>${QUESTION_1}</p></aside>
        {teacher:plan}
        <section class="activity">
          <h2>어떤 공연일까?</h2>
          <p>세 공연의 앞 40초씩 보고, 어떤 장르일지 짐작해 봐요.</p>
          {shows:showA|showB|showC}
          <div class="reveal-row">
            <button type="button" class="mini reveal-shows" id="btnReveal" aria-expanded="false" aria-controls="showIdentities" aria-describedby="revealHint" disabled>정체 공개</button>
            <span id="revealHint">세 공연을 모두 짐작하면 열려요.</span>
          </div>
          <div id="showIdentities" hidden>{art:start}</div>
        </section>
        <section class="observation"><h2>무대에서 무엇을 발견했나요?</h2>{activity:p1-1}</section>
        <div class="define"><p><b>음악극</b>은 노래와 연기로 이야기를 들려주는 공연이에요.</p></div>`,
      qs: [
        { id: 'p1-1', label: '세 영상에서 보거나 들은 것', previousLabel: '한 장면에서 들은 소리와 본 행동', type: 'multi', activity: true,
          prompt: '세 영상 중 한 번이라도 보거나 들은 것에 체크해요.',
          opts: ['노래', '악기 연주', '춤·몸짓', '의상·분장', '등장인물과 상황(이야기)', '관객'],
          optionLabels: ['노래하는 소리', '악기를 연주하는 소리', '배우의 춤이나 몸짓', '공연 의상이나 얼굴 분장', '배우가 인물을 맡아 연기하는 모습', '공연을 보는 관객'],
          completeText: '맞아요! 세 영상을 합쳐 보면 여섯 가지가 다 나와요.' },
        graded('p1-5', '음악극은 ⟦　⟧과(와) …', ['음악', '미술', '체육'], '음악|노래'),
        graded('p1-6', '… ⟦　⟧이(가) 하나로 어우러진 공연이다.', ['그림', '극', '건축'], '극|이야기|연극|연기')
      ]
    },
    {
      id: 'musical', title: '뮤지컬', time: '10분',
      lead: '두 사람이 무대에서 맞서는 장면을 들어요.',
      lesson: `
        <div class="scene-row">
          <div>{warmup:musical}</div>
          {vid:lesmis|두 사람이 서로에게 무슨 말을 하는지 들어요.}
        </div>
        <div class="with-art">
          {art:musical}
          <div>
            <h3>뮤지컬에서는 이야기를 어떻게 이어 갈까?</h3>
            <p>친구가 떠나는 장면을 뮤지컬로 만든다고 상상해 봐요. 같은 이야기도 다르게 들려줄 수 있어요.</p>
          </div>
        </div>
        <dl class="terms terms-two">
          {term:대사에서 노래로|“벌써 가려고?” 하고 말해요.|친구가 대답한 뒤, 주인공이 차마 말하지 못한 마음을 노래해요. 「사운드 오브 뮤직」처럼 말하는 대사와 노래를 오가는 뮤지컬이 있어요.}
          {term:대화까지 노래로|“벌써 가려고?”라는 물음도 노래해요.|친구의 대답도 선율에 실려요. 「레 미제라블」처럼 작품 전체에서 말하는 대사가 거의 없이 이야기가 음악으로 이어지는 뮤지컬도 있어요.}
        </dl>
        <p class="talk"><b>용어 두 가지</b>뮤지컬 속 한 곡을 <strong>넘버</strong>라고 해요. 「사운드 오브 뮤직」의 ‘도레미 송’도 하나의 넘버예요. <strong>송스루</strong>는 「레 미제라블」처럼 작품 전체를 거의 노래로 이어 가는 방식을 가리켜요. 송스루 뮤지컬에도 여러 넘버가 있어요.</p>
        <h3>넘버의 자리를 볼까, 무대를 볼까?</h3>
        <dl class="terms terms-two">
          {term:오프닝 넘버|이야기의 문을 여는 곡|첫 노래가 인물이나 작품의 분위기를 소개해요. 배우가 노래하기 전에 오케스트라가 서곡을 연주하는 작품도 있어요.}
          {term:프로덕션 넘버|무대 전체가 함께 만드는 큰 장면|여러 배우의 노래와 춤에 의상과 조명 같은 무대 효과가 어우러져요. 이런 장면으로 공연을 열면 한 곡이 두 이름에 모두 어울려요.}
        </dl>
        <details class="more"><summary>더 알아보기</summary>
          <div class="listen-grid">{vid:doremi}{vid:lion}</div>
        </details>`,
      qs: [
        { ...graded('scene-opening', '이야기의 문을 여는 곡을 무엇이라고 할까요?', ['오프닝 넘버', '프로덕션 넘버'], '오프닝 넘버'),
          scene: '장면 A · 영화 《알라딘》', song: '아라비안 나이츠', cue: '첫 노래가 관객을 어떤 곳으로 데려가나요?', clip: 'arabianNights' },
        { ...graded('scene-production', '여러 배우의 노래와 무대 배치가 큰 장면을 만드는 방식을 무엇이라고 할까요?', ['오프닝 넘버', '프로덕션 넘버'], '프로덕션 넘버'),
          scene: '장면 B · 뮤지컬 《영웅》', song: '누가 죄인인가', cue: '재판관 아래에 선 배우들이 함께 노래하는 순간을 살펴봐요.', clip: 'heroTrial' },
        { id: 'note-musical-number', label: '필기 · 넘버', type: 'text',
          prompt: '친구가 “넘버가 뭐야?”라고 물어요. 아는 곡 하나를 예로 들어 한 줄로 답해요.',
          ph: '___은/는 ___에 나오는 넘버야. 넘버는 …' },
        { id: 'note-musical-form', label: '필기 · 뮤지컬의 대사와 송스루', type: 'text',
          prompt: '“뮤지컬에서는 대화도 전부 노래해?” 두 가지 방식을 떠올리며 친구에게 답해요.',
          ph: '어떤 뮤지컬은 … . 송스루 뮤지컬은 … .' },
        graded('p2-5', '뮤지컬을 이루는 개별 노래나 음악 장면 → ⟦　⟧', ['넘버', '앙상블', '서곡'], '넘버'),
        graded('p2-7', '말하는 대사를 거의 쓰지 않고 대화와 사건도 대부분 음악으로 이어 가는 형식 → ⟦　⟧', ['앙상블', '넘버', '송스루'], '송스루|sungthrough|성스루')
      ]
    },
    {
      id: 'opera', title: '오페라', time: '14분',
      lead: '목소리를 어떻게 써서 인물의 마음과 이야기를 전하는지 들어요.',
      lesson: `
        <div class="listen-grid">
          {vid:queen|여왕의 목소리가 가장 높아지는 순간을 찾아요.}
          {vid:recitative|청년과 약장수가 주고받는 소리에서 말과 닮은 점을 찾아요.}
        </div>
        <p class="talk"><b>짝과 30초</b> 말처럼 들렸나요, 노래처럼 들렸나요? 그렇게 느낀 까닭도 말해요.</p>
        <h3>방금 들은 장면에 이름 붙이기</h3>
        <dl class="terms terms-two">
          {term:아리아|여왕에게 귀를 기울여요.|밤의 여왕이 홀로 노래하며 치솟는 음과 빠른 소리로 분노를 드러내요.}
          {term:레치타티보|약장수는 청년을 어떻게 속였을까요?|청년 네모리노가 사랑의 묘약을 찾고 약장수 둘카마라가 둘러댈 때 말하듯 소리가 빠르게 오가요. 그 소리에는 높낮이가 있고 건반 반주도 들려요.}
        </dl>
        <div class="with-art">
          {art:opera}
          <div>
            <h3>오페라 가수의 목소리</h3>
            <p>가수가 편안하고 힘 있게 노래하는 음의 범위를 <b>음역</b>이라고 해요. 음역과 음색에 따라 목소리에 이름을 붙여요.</p>
          </div>
        </div>
        <dl class="terms terms-two">
          {term:여성 성부|높은 쪽은 소프라노, 낮은 쪽은 알토예요.|밤의 여왕은 소프라노가 맡아요. 오페라에서 낮은 여성 독창 성부는 콘트랄토라고도 해요.}
          {term:남성 성부|높은 쪽은 테너, 낮은 쪽은 베이스예요.|높고 낮다는 말은 음의 높이를 뜻해요. 베이스도 큰 소리로, 테너도 작은 소리로 부를 수 있어요.}
        </dl>
        <details class="more"><summary>목소리 높낮이 활동 (선택)</summary>
          <p>편한 높이에서 ‘아’를 조금 높게, 조금 낮게 내 봐요. 그림 설명을 읽고 높은 목소리부터 차례로 말해요.</p>
          {art:voices}
        </details>
        <details class="more"><summary>더 알아보기</summary>
          <p>오페라는 1600년 무렵 이탈리아에서 시작됐어요. 옛 그리스의 이야기를 무대에서 다시 들려주려는 시도에서 출발했어요.</p>
          {teacherVideo:odyssey}
        </details>`,
      qs: [
        { id: 'note-opera', label: '필기 · 오페라에서 들은 단서', type: 'text',
          prompt: '여왕의 독창과 약장수의 대화 중 하나를 골라요. 목소리가 어떻게 들렸는지 쓰고, 어울리는 용어를 붙여요.',
          ph: '___ 장면에서 ___처럼 들렸다. 이런 노래를 ___라고 한다.' },
        graded('p3-9', '한 인물이 자신의 감정이나 생각을 선율을 갖추어 표현하는 독창곡 → ⟦　⟧', ['아리아', '레치타티보', '서곡'], '아리아'),
        graded('p3-10', '말의 억양과 리듬을 살려 대화하듯 부르는 노래. 사건을 진행할 때 자주 쓰인다 → ⟦　⟧', ['서곡', '아리아', '레치타티보'], '레치타티보'),
        graded('p3-18', '성부 맞히기 · 밤의 여왕처럼 높은 여성 음역을 노래하는 성부는?', VOICES, '소프라노', 'pick'),
        graded('voice-bass', '성부 맞히기 · 낮은 남성 음역을 맡을 가수를 찾는다면?', VOICES, '베이스', 'pick'),
        graded('voice-alto', '성부 맞히기 · 낮은 여성 음역을 맡는 성부는?', VOICES, '알토', 'pick'),
        graded('voice-tenor', '성부 맞히기 · 높은 남성 음역을 노래하는 성부는?', VOICES, '테너', 'pick')
      ]
    },
    {
      id: 'compare', title: '뮤지컬 vs 오페라', time: '13분',
      lead: '각 문장이 한쪽에 어울리는지, 두 무대에 다 어울리는지 골라요.',
      // 2장과 3장에서 본 두 장면을 나란히 다시 보며 문항의 근거를 찾아요(영상·구간은 그 장과 같음).
      lesson: `
        <div class="listen-grid">
          {vid:lesmis|뮤지컬}
          {vid:queen|오페라}
        </div>`,
      after: `
        <p class="talk"><b>짝과 30초</b> 방금 고른 문장에서 두 무대의 가장 큰 차이 한 가지를 찾아 짝에게 말해요.</p>
        <aside class="bigq"><b>오늘의 질문 1 다시 보기</b><p>${QUESTION_1}</p>
          <small>「레 미제라블」은 말하는 대사가 거의 없이 노래로 이어지는 뮤지컬(송스루)이에요. 「마술피리」는 노래 사이에 말하는 대사가 있는 오페라(징슈필)예요.</small>
          <small>대사가 있고 없고로는 나눌 수 없어요. 그럼 무엇이 다를까요? 방금 고른 문장과 이어서 생각해 봐요.</small>
        </aside>
        {activity:t1}
        <p class="hint">1차시는 여기까지예요. 다음 시간에는 지난 시간에 들은 소리로 다시 시작해요.</p>`,
      qs: [
        graded('p7-1', '보통 마이크로 목소리를 확성한다.', ['뮤지컬', '오페라', '둘 다'], '뮤지컬'),
        graded('p7-2', '성악 발성으로 마이크 없이 객석에 소리를 전달하는 전통이 있다.', ['뮤지컬', '오페라', '둘 다'], '오페라'),
        graded('p7-5', '음악과 노래로 이야기를 전하는 음악극이다.', ['뮤지컬', '오페라', '둘 다'], '둘 다'),
        { id: 't1', label: '1차시 마무리 한 줄', type: 'text', activity: true,
          prompt: '1차시 마무리 한 줄', ph: '두 무대를 듣고 알아차린 점을 한 문장으로 써요.' }
      ]
    },
    {
      id: 'pansori', title: '판소리', time: '18분', split: true,
      lead: '지난 시간의 두 장면을 먼저 다시 들어요.',
      lesson: `
        <h2 class="body-title">소리로 떠올리기</h2>
        <div class="listen-grid">
          {vid:queen|10초만 듣고 멈춤|10}
          {vid:lesmis|10초만 듣고 멈춤|10}
        </div>
        <aside class="bigq"><b>오늘의 질문 2</b><p>${QUESTION_2}</p></aside>
        <div class="scene-row">
          <div>
            {warmup:pansori}
            <p class="talk"><b>손가락으로 세기</b> 한 사람이 여러 인물을 오가는 장면이에요. 다른 인물이 나올 때마다 손가락을 하나씩 펴요.</p>
          </div>
          {vid:pansori|목소리와 몸짓이 달라지는 순간을 살펴봐요.}
        </div>
        {art:pansori}
        <h3>방금 들은 장면에 이름 붙이기</h3>
        <dl class="terms terms-two">
          {term:소리꾼|한 사람이 장면을 이끌어요.|목소리와 표정을 바꿔 가며 인물들 사이를 오가고, 때로는 이야기를 들려주는 사람이 돼요.}
          {term:창|북소리에 맞춰 소리가 뻗어 나가요.|박을 타는 장면에서 길게 뽑는 소리와 북이 어울리는 순간을 떠올려 봐요.}
          {term:아니리|잠깐 이야기를 들려줘요.|주인공이 이제 뭘 할지, 누가 무슨 말을 했는지 들려주는 구간이에요.}
          {term:추임새|듣는 사람도 무대에 힘을 보태요.|박자를 느끼다가 소리가 한숨 쉬는 자리에 “좋다!” 하고 짧게 화답해요.}
        </dl>
        <p class="talk"><b>다 같이</b> 선생님이 손짓하면, 소리가 한숨 쉬는 곳에서 “얼씨구!”를 한 번 넣어 봐요.</p>`,
      qs: [
        { id: 'note-pansori', label: '필기 · 창과 아니리', type: 'text',
          prompt: '소리꾼이 창에서 아니리로 넘어가면 무엇이 달라질까요? 듣는 친구가 구별할 수 있게 한 줄로 써요.',
          ph: '창을 할 때는 … . 아니리를 할 때는 … .' },
        graded('p6-2', '⟦　⟧ 한 명이 해설자가 되기도 하고 여러 인물을 연기하는 1인 음악극이다.', ['고수', '소리꾼', '청중'], '소리꾼'),
        graded('p6-4', '장단에 선율을 얹어 부르는 노래 부분 → ⟦　⟧', ['창', '아니리', '발림'], '창|소리|창(소리)'),
        graded('p6-5', '노래 사이에 말로 상황을 설명하거나 대화를 이어 가는 부분 → ⟦　⟧', ['발림', '창', '아니리'], '아니리'),
        graded('p6-8', '고수나 청중이 보내는 격려와 공감의 소리 → ⟦　⟧ (예: “얼씨구”, “좋다”)', ['추임새', '아니리', '장단'], '추임새')
      ]
    },
    {
      id: 'explore', title: '골라 탐험: 경극과 가부키', time: '13분',
      lead: '배우가 관객에게 어떤 단서를 건네는지 찾아요.',
      lesson: `
        <section class="activity">
          {activity:x1}
          <p class="how">태블릿 · 각자 (소리 없음)</p>
          <section class="explore-panel" data-explore="경극" hidden>
            <dl class="terms">
              {term:창·념·작·타|노래하고, 말하고, 움직여요.|창은 노래, 념은 대사, 작은 연기, 타는 무술과 곡예예요.}
              {term:양식화된 동작|채찍 하나면 말이 나타나요.|채찍을 들고 몸을 흔들면 말을 타는 모습, 노를 젓는 몸짓이면 배가 떠가는 모습으로 읽을 수 있어요.}
              {term:검보|얼굴의 색깔도 단서예요.|얼굴에 그린 색과 무늬를 보면 배역이나 인물의 성격을 짐작할 수 있어요.}
            </dl>
          </section>
          <section class="explore-panel" data-explore="가부키" hidden>
            <dl class="terms">
              {term:미에|중요한 순간에 딱 멈춰요.|배우가 힘 있는 자세로 멈춰 서면 어떤 순간에 눈길을 줘야 하는지 알아차릴 수 있어요.}
              {term:하나미치|배우가 객석 사이를 지나가요.|객석을 가로지르는 통로 역시 무대예요. 배우가 그 길로 나타나거나 나가요.}
              {term:구마도리|얼굴의 굵은 선을 봐요.|분장 선의 색과 모양은 인물의 성격이나 힘을 강조해요.}
            </dl>
          </section>
          <div id="exploreFollowup" hidden>
            {activity:x2}
            <p class="talk"><b>짝과 30초</b> 고른 무대에서 관객이 알아챌 수 있는 단서를 하나씩 알려 줘요.</p>
          </div>
        </section>
        <details class="more"><summary>두 무대 영상 더 보기</summary>
          <div class="listen-grid">
            {vid:peking|2:16~4:11 · 배우의 움직임을 따라가요.}
            {vid:kabuki|0:00~1:25 · 얼굴과 옷차림을 살펴봐요.}
          </div>
        </details>
        <p class="talk"><b>감상 순서</b> 학습지에서 경극은 소리로, 가부키는 걸음걸이로 살펴보고 각각 한 줄을 적어요.</p>`,
      qs: [
        { id: 'note-jingju-sound', label: '경극 · 소리로 짐작한 분위기', type: 'text',
          prompt: '경극 · 12초를 듣고, 귀에 남은 소리 하나와 그 소리에서 느낀 분위기를 적어요.',
          ph: '___ 소리가 들려서 ___한 느낌이 들었다.',
          material: '<div class="scene-source"><audio controls preload="none" src="media/jingju-percussion.mp3" aria-label="경극 타악 합주 12초"></audio><small>중국희곡학원 경극 타악 합주 연습 · 녹음 xserra</small></div>',
          help: '<details class="ear-hint"><summary>낱말과 예시 보기</summary><p>긴장되는 · 들썩이는 · 묵직한 · 차분한</p><p>예를 들어, “소리가 촘촘히 이어져서 마음이 급해지는 느낌이 들었다.”</p></details>' },
        { id: 'note-kabuki-walk', label: '가부키 · 배우의 걸음걸이', type: 'text',
          prompt: '가부키 · 여성 역할을 맡은 배우가 무대를 움직이는 모습을 봐요. 보폭이나 옷자락이 움직이는 모양에서 어떤 느낌을 받았나요?',
          ph: '배우가 걸을 때 ___이 움직이는 모습이 보였다.',
          material: '{vid:kabukiWalk|무대를 가로지를 때 배우가 한 걸음씩 어떻게 이동하는지 살펴봐요.}' },
        { id: 'x1', label: '골라 탐험 고른 장르', type: 'radio', activity: true,
          prompt: '어떤 무대를 읽어 볼까요?', opts: ['경극', '가부키'], optionArt: ['peking', 'kabuki'] },
        { id: 'x2', label: '골라 탐험 단서', type: 'radio', activity: true,
          prompt: '관객이 알아챈 단서는 무엇이었나요?', opts: ['몸동작', '분장 색', '노래와 대사', '객석 통로 무대'] }
      ]
    },
    {
      id: 'terms', title: '용어 연결하기', time: '14분',
      lead: '두 시간 동안 들었던 장면에 배운 이름을 붙여요.',
      after: `
        <aside class="bigq"><b>오늘의 질문 2 다시 보기</b><p>${QUESTION_2}</p>
          <small>판소리에서는 목소리, 아니리, 발림이 장면을 떠올리게 해요. 경극은 채찍으로 말을 타는 모습을, 가부키는 미에나 하나미치로 중요한 순간과 움직임을 보여 줘요.</small>
          <small>판소리에서 하나, 내가 고른 무대에서 하나를 골라 어떤 단서였는지 짝에게 말해요.</small>
        </aside>
        <p class="hint">장마다 고른 답과 마무리 한 줄을 확인한 뒤, 마지막 화면에서 제출해요.</p>`,
      qs: [
        graded('p8-1', '한 인물의 마음을 독창의 선율로 길게 드러내는 장면', ['아리아', '레치타티보', '아니리'], '아리아'),
        graded('p8-2', '음높이와 반주를 갖추고 말의 억양처럼 대화를 부르는 장면', ['창', '아니리', '레치타티보'], '레치타티보'),
        graded('p8-3', '말하는 대사를 거의 쓰지 않고 사건과 대화를 음악으로 이어 가는 뮤지컬', ['앙상블', '송스루', '넘버'], '송스루')
      ]
    }
  ];

  CHAPTERS.forEach(function (c) {
    c.qs.forEach(function (q) {
      if (q.ans !== undefined) q.label = c.title + ' ' + q.id + ' (' + q.ans + ')';
    });
  });

  window.STAGE = { V: V, ART: ART, WARMUP: WARMUP, IDENTITY: IDENTITY, CHAPTERS: CHAPTERS };
})();
