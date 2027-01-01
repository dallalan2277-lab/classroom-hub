/* 피타고라스의 대장간 · 두 길동무 / 원 수업 위에 얹는 시제품 전용 문구
   정답·학생 기록을 읽지 않는다. 이벤트 등록·오디오·포커스 변경 없음. */
(() => {
  'use strict';
  const guide = (text,target,timing='after',delay=0) => ({role:'sage',text,target,timing,delay});
  const peer = (text,target,timing='after',delay=0) => ({role:'student',text,target,timing,delay});
  const pages = {
    start:[
      guide('대장간에 소리가 둘이래. 어떤 차이인지 네 귀로 확인해 줄래?', '#startBtn'),
      peer('나는 들은 것을 이야기할게. 너는 눈에 보인 것과 맞는지 봐 줘.', '#startBtn')
    ],
    step1:[
      guide('영상에서는 대장장이의 손과 두드리는 물건을 나눠서 봐.', '#watch'),
      peer('내가 먼저 하나를 들어 볼게. 다른 하나도 들으면 뭐가 다를까?', '#work'),
      guide('긴 칼과 짧은 칼을 각각 두드린 다음, 번갈아 들어 봐.', '#gL'),
      peer('과제에는 내가 추측한 것보다 실제로 듣고 본 것을 남기자.', '#tasksLabel')
    ],
    step2:[
      peer('막대의 길이를 바꾸기 전에 영상에서 두 막대 중 어느 쪽을 기준으로 삼는지 볼래?', '#watch'),
      guide('실험과 과제에서 비율 하나를 골라. 소리를 먼저 듣고 막대 그림을 확인해.', '#work'),
      peer('다른 비율로 바꾸면 아까 들은 두 소리의 관계도 바뀔까?', '#r2'),
      guide('귀로 맞히기에서는 내가 가리키지 않을게. 필요하면 같은 소리를 다시 들어.', '#earT','quiet'),
      peer('내가 고른 답과 막대 실험이 맞는지는 과제에서 비교할 수 있어.', '#tasksLabel')
    ],
    step3:[
      peer('이번에는 막대 하나에서 어떻게 다음 막대가 생기는지 보고 싶어.', '#watch'),
      guide('실험과 과제로 가면 바꿀 막대부터 골라. 다음에 비율을 정하는 순서야.', '#work'),
      peer('점선은 내가 고른 길이야. 만들어진 것과 같을지 지켜보자.', '#bars'),
      guide('만든 막대는 음계 칸에서 확인하고, 막히면 힌트를 한 번만 열어 봐.', '#slotCount'),
      peer('과제에서 이유를 고를 땐 처음 막대와 마지막 막대를 떠올려 봐.', '#tasksLabel')
    ],
    finish:[
      guide('돌아보고 싶은 과제가 있으면 이 목록에서 그 과제로 바로 갈 수 있어.', '#status'),
      peer('마지막으로 들어 보자. 아까 네가 만든 소리를 알아볼 수 있겠어?', '#finPlay')
    ]
  };
  const events=[];
  const at=(page,selector,cue)=>events.push({selector,page,cue});
  // 영화·실험 전환은 수업 소유. 재생 중에는 등장인물이 말하거나 이동하지 않는다.
  at('*','#gvPoster, #gvReplay, #chapters .ch, .vid-ref',
    guide('지금은 영상 차례야. 나는 여기서 기다릴게.', '#watch','quiet',250));
  at('step1','#work, #leaveFilm, #gvToExp',guide('같은 손으로 두 칼을 차례로 두드려 봐. 다시 들을 수도 있어.', '#gL'));
  at('step2','#work, #leaveFilm, #gvToExp',guide('이 실험은 여러 번 해도 돼. 지금 보이는 과제부터 시작하자.', '#tasksLabel'));
  at('step3','#work, #leaveFilm, #gvToExp',guide('먼저 막대를 골라. 그다음에야 어느 길이로 바꿀지 정할 수 있어.', '#bars'));
  at('step1','#hitL, #gL',peer('이번에는 짧은 칼도 들어 볼까? 어느 쪽이 더 높게 들렸어?', '#hitS','quiet',900));
  at('step1','#hitS, #gS',peer('긴 칼 소리와 견줘 봐. 크기 말고 높이는 어땠어?', '#hitL','quiet',900));
  at('step1','#alt',guide('눈을 감고도 두 소리를 구별할 수 있는지 들어 봐.', '#alt','quiet',3200));
  at('step2','#r2 button[data-i]',peer('위아래 막대 길이를 보고, 방금 들은 두 소리와 짝지어 보자.', '#b2b','quiet',1800));
  at('step2','#again',guide('따로 들으면 어느 소리가 먼저였는지 구별하기 좋아.', '#again','quiet',1750));
  at('step2','#both',peer('같이 들었을 때와 따로 들었을 때, 같은 점은 뭐였어?', '#both','quiet',1350));
  at('step2','#earPlay',guide('귀로만 들어 봐. 다시 듣고 싶으면 같은 버튼을 눌러.', '#earT','quiet',1700));
  at('step2','#earOpts button',peer('필요하면 방금 들은 소리를 다시 떠올려 봐.', '#earT','quiet',900));
  at('step2','#earNext, #earAgain',guide('새 소리를 들을 때도 네 귀가 먼저야.', '#earT','quiet',300));
  at('step3','#bars .bar',guide('방금 고른 막대를 출발점으로 삼아. 어느 비율을 시험할래?', '#ratios','quiet',1000));
  at('step3','#ratios button[data-n]',peer('막대 위 점선이 움직였네. 타격할 때는 대장간의 신호를 보자.', '#timing'));
  at('step3','#forgeBtn',guide('막대가 생겼는지는 대장간 안내와 음계 칸에서 확인해.', '#msg','quiet',1250));
  at('step3','#hint',peer('힌트에서 바꿔 보라는 것 하나만 골라 시험해 보자.', '#msg'));
  at('step3','#play, #donePlay',guide('지금은 음계만 들어 보자.', '#slotCount','quiet',4000));
  at('step3','#del',guide('다음 출발점으로 삼을 막대를 다시 골라 봐.', '#bars'));
  at('step3','#doneKeep',peer('새로 해 보고 싶은 변형이 있다면 출발할 막대를 골라.', '#bars'));
  at('*','#qNext',guide('다음 과제의 첫 문장을 읽고 필요한 장면으로 돌아가도 돼.', '#tasksLabel'));
  at('finish','#finPlay',peer('마지막 소리까지 듣고 처음 대장간에서 들은 차이와 비교해 볼래?', '#statusLabel','quiet',4000));
  window.PythCues={pages,events};
})();
