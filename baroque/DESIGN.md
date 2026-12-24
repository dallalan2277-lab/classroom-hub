---
name: 반대쪽 끝 · 실로 만지는 바로크 음악
description: 곡마다 물들인 벽 하나에, 실제 악보의 음으로 계산한 실을 거는 수업 화면
colors:
  open-wall: "#c23119"
  open-ink: "#fff8ea"
  open-accent: "#ffd84a"
  open-on: "#5a1006"
  air-wall: "#086b63"
  air-ink: "#f7fff6"
  air-accent: "#ffc857"
  air-on: "#06302d"
  dido-wall: "#6b1d44"
  dido-ink: "#ffeeea"
  dido-accent: "#ff9f80"
  dido-on: "#3a0a22"
  canon-wall: "#1b4fa8"
  canon-ink: "#fffbe8"
  canon-accent: "#ffd23f"
  canon-on: "#0c2350"
  mine-wall: "#f6a5b4"
  mine-ink: "#2a1238"
  mine-accent: "#2a1238"
  mine-on: "#ffe3e8"
  fugue-wall: "#f1b512"
  fugue-ink: "#1d1a2b"
  fugue-accent: "#b8200e"
  fugue-on: "#fff6df"
  spring-wall: "#a9cc3f"
  spring-ink: "#142a12"
  spring-accent: "#b0105a"
  spring-on: "#fff0f6"
  blank-wall: "#d6d8d4"
  blank-ink: "#23262e"
  blank-accent: "#23262e"
  blank-on: "#f4f5f2"
  class-wall: "#f1ebdc"
  class-ink: "#1b2233"
  class-accent: "#1b4fa8"
  class-on: "#ffffff"
  index-paper: "#fbfaf5"
  index-ink: "#1a2230"
typography:
  display:
    fontFamily: "Moirai, Wanted, sans-serif"
    fontSize: "min(15vw, 28vh)"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Wanted, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
    fontSize: "clamp(30px, 3.25vw, 58px)"
    fontWeight: 800
    lineHeight: 1.24
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Wanted, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
    fontSize: "clamp(20px, 1.7vw, 28px)"
    fontWeight: 700
    lineHeight: 1.45
  body:
    fontFamily: "Wanted, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
    fontSize: "clamp(17px, 1.28vw, 22px)"
    fontWeight: 500
    lineHeight: 1.6
  term:
    fontFamily: "Wanted, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
    fontSize: "1.25em"
    fontWeight: 900
  action:
    fontFamily: "Wanted, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
    fontSize: "19px"
    fontWeight: 800
  number:
    fontFamily: "Wanted, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
    fontSize: "clamp(84px, 11vw, 190px)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.04em"
  thread-name:
    fontFamily: "Wanted, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
    fontSize: "17px"
    fontWeight: 700
  music:
    fontFamily: "Music, serif"
    fontWeight: 400
    lineHeight: 1
rounded:
  md: "14px"
  lg: "18px"
  circle: "50%"
spacing:
  gutter: "3.4vw"
  column-gap: "3.6vw"
  control-gap: "10px"
  hud-gap: "12px"
components:
  button-main:
    backgroundColor: "{colors.open-accent}"
    textColor: "{colors.open-on}"
    typography: "{typography.action}"
    rounded: "{rounded.lg}"
    padding: "0 28px"
    height: "54px"
  button-option:
    textColor: "{colors.open-ink}"
    rounded: "{rounded.lg}"
    padding: "8px 20px"
    height: "54px"
  button-option-selected:
    backgroundColor: "{colors.open-ink}"
    textColor: "{colors.open-wall}"
  button-option-correct:
    backgroundColor: "{colors.open-accent}"
    textColor: "{colors.open-on}"
  code-input:
    textColor: "{colors.open-ink}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "54px"
  video-frame:
    rounded: "{rounded.md}"
    width: "46vw"
---

# Design System: 반대쪽 끝

## Overview

**Creative North Star: "물들인 벽에 건 실"**

곡 하나에 벽 하나예요. 벽은 한 가지 색으로 화면 끝까지 물들어 있어요. 그 위에 무명실이 걸리고, 실의 그림자가 벽에 떨어져요. 글은 벽에 바로 쓰여 있어요.

실은 꾸밈이 아니에요. 모든 실과 모양은 실제 악보의 음에서 계산해요. 실의 높이는 음높이이고, 두 실 사이의 색은 두 음이 얼마나 팽팽한지예요. 악보에 없는 것은 그리지 않아요.

화면은 귀를 먼저 쓰게 해요. 듣고 판단하는 동안에는 벽이 거의 비어 있어요. 학생이 답하면 물이 번지듯 색과 숫자가 들어와요. 금테, 양피지, 성당, 막대 악보, 음량 조절판 같은 바로크 화면의 흔한 모습은 쓰지 않아요.

**Key Characteristics:**
- 곡마다 화면을 가득 채운 한 가지 벽 색
- 실제 음에서 계산한 실과 벽에 떨어진 그림자
- 상자 없이 벽에 바로 놓인 큰 글
- 답하기 전의 빈 벽, 답한 뒤의 색과 숫자
- 휴대폰부터 칠판까지 같은 화면

## Colors

우리 옛 물감 이름을 빌린 진한 벽 색이에요. 한 화면에는 벽 하나, 글자색 하나, 강조색 하나만 써요. 원본은 `src/pal.js`예요.

### Primary
벽 색이에요. 장이 바뀌면 벽 전체가 부드럽게 다음 색으로 물들어요.
- **꼭두서니** (#c23119): 여는 화면.
- **옥색** (#086b63): 1장 바흐 에어.
- **자주** (#6b1d44): 2장 디도의 탄식.
- **쪽** (#1b4fa8): 3장 파헬벨 카논.
- **연지** (#f6a5b4): 4장 내가 짓는 카논.
- **치자** (#f1b512): 5장 바흐 푸가.
- **쑥** (#a9cc3f): 6장 비발디 봄.
- **재** (#d6d8d4): 귀로 확인, 처음 듣는 곡, 제출. 어느 곡의 색도 아니라서 답을 알려 주지 않아요.
- **소색** (#f1ebdc): 8장 우리 반 카논과 악보.

### Secondary
강조색은 장마다 하나예요. 큰 단추, 맞은 답, 음악 용어, 중요한 말의 밑줄, 실에 붙은 안내에 써요. 여는 화면의 '잡아 보세요'만 글자색이에요(빨간 벽에서 노랑 작은 글은 대비가 모자라요). 강조색 위의 글자는 그 장의 `on` 색을 써요.
- **어두운 벽의 강조**: 노랑과 살구(#ffd84a, #ffc857, #ff9f80, #ffd23f). 1~3장과 여는 화면에서는 베이스 실의 색이기도 해요.
- **밝은 벽의 강조**: 진한 색(#2a1238, #b8200e, #b0105a, #23262e, #1b4fa8).

### Tertiary
실에만 쓰는 색이에요. 단추나 글에는 쓰지 않아요.
- **부딪힘**: 두 음이 팽팽하거나 부딪히는 자리. 어두운 벽에서는 #ff5a36(1장), #ffe14d(2장), #ff4d3d(3장)이고 여는 화면은 #5a0f22, 밝은 벽에서는 #d3121f, #c7220f, #c20f62예요.
- **카논의 두 번째·세 번째 사람**: 3장은 #ff9d8a와 #8fe3d4, 4장은 #1c4fb0과 #07694f.
- **푸가 주제** (#c7220f): 주제를 알아챈 자리만 물들어요.
- **그림자**: 벽마다 벽보다 어두운 색 하나.

### Neutral
- **글자색**: 벽마다 하나예요(각 장의 `ink`). 어두운 벽에는 따뜻한 흰색, 밝은 벽에는 거의 검은색이에요. 단추 테두리도 같은 색이에요.
- **차례 종이** (#fbfaf5)와 **차례 글자** (#1a2230): 차례 화면에만 써요.

### Named Rules
**The One Wall Rule.** 한 장에는 벽 색 하나만 써요. 벽을 나누거나 다른 색 바탕을 얹지 않아요. 차례만 모든 벽을 이어 붙여 보여 줘요.

**The Colour After Answer Rule.** 귀로 답할 것의 색과 숫자는 학생이 답한 뒤에 들어와요. 그전에는 실 한 가닥만 두거나, 색을 뺀 실을 보여 줘요. 이미 배운 베이스와, 점수 없이 만져 보는 활동은 예외예요.

**The Never Colour Alone Rule.** 맞음, 틀림, 부딪힘을 색만으로 알리지 않아요. 글, 줄, 숫자, 소리를 함께 써요.

## Typography

**Display Font:** Moirai One(`Moirai`). 글자 하나가 실 한 가닥처럼 그려져요. 여는 화면의 제목에만 써요.
**Body Font:** Wanted Sans(`Wanted`). 굵기 400~900을 써요. 없으면 Apple SD Gothic Neo, 맑은 고딕으로 바뀌어요.
**Music Font:** Noto Music(`Music`). 음자리표와 올림표·내림표에만 써요.

글꼴 파일에는 화면에 나오는 글자만 들어 있어요. 문구를 고치면 `python fonts/build.py`로 다시 만들어요.

### Hierarchy
- **Display** (400, min(15vw, 28vh), 1.16): "반대쪽 끝" 제목. 글자가 실에 매달려요. 세로 화면은 폭에 맞추고, 납작한 화면은 min(14vw, 23vh)예요. 획이 가늘어서 테두리(.011em, 작은 화면 .02em)로 조금 굵게 해요.
- **Headline** (800, 30~58px, 1.24): 화면마다 큰 문장 하나. 세로 화면은 24~46px, 납작한 화면은 21px.
- **Lead** (700, 20~28px, 1.45): 짧은 물음이나 핵심 문장.
- **Body** (500, 17~22px, 1.6): 설명. 한 줄은 32em까지. 세로 화면은 16~22px, 납작한 화면은 15px.
- **Term** (900, 본문의 1.25배): 음악 용어. 강조색으로 쓰고 바로 아래에 한두 문장으로 풀어요.
- **Action** (800, 19px): 큰 단추. 못 누를 때는 16px, 굵기 700.
- **Number** (900, 84~190px, 1): 베이스에서 센 거리. 천 위에 크게 놓여요. 실마다 붙는 작은 숫자는 34~72px과 26~44px 두 단계예요.
- **Thread name** (700, 17px): 실에 붙는 음 이름.

한글은 낱말 중간에서 끊지 않아요(`word-break: keep-all`). 큰 문장은 줄 길이를 고르게 맞춰요(`text-wrap: balance`).

### Named Rules
**The Board Rule.** 수업 모드는 칠판에서 읽는 크기예요. 설명은 22px에서 42px까지, 단추는 20px에서 38px까지 커져요. 설명을 42px보다 키우지 않아요. 큰 문장은 기본 크기의 1.22배예요.

## Layout

글은 전시장 벽의 글처럼 위쪽에 두 단으로 놓여요. 왼쪽(9)은 큰 문장, 오른쪽(10)은 설명이에요. 글의 높이는 화면의 46%까지예요. 실은 글과 단추가 덮지 않는 자리를 재서 화면 폭을 넓게 써요.

고정된 자리는 넷이에요.
- **위 줄**: 왼쪽은 차례와 장 이름, 오른쪽은 도구.
- **조작 칸**: 왼쪽 아래. 듣기와 고르기 단추.
- **아래 줄**: 왼쪽은 이전, 오른쪽은 안내 글과 큰 단추.
- **벽**: 나머지 전부. 실이 걸리는 곳.

좌우 여백은 화면 폭의 3.4%, 두 단 사이는 3.6%예요. 단추 사이는 10px, 아래 줄은 12px이에요. 페이지는 스크롤하지 않아요. 글이 넘칠 때만 글 칸 안에서 스크롤해요.

- **세로 화면** (가로세로 비율 1:1 이하, 또는 폭 760px 이하에서 5:4 이하): 한 단이에요. 좌우 여백은 글 18px, 단추 16px이에요.
- **납작한 화면** (높이 560px 이하 가로): 글은 폭 37vw의 왼쪽 기둥이에요. 벽이 접힌 것처럼 보이고 실은 그 뒤로 지나가요. 접힌 끝은 글 칸에서 12px 떨어져요. 단추는 오른쪽 아래에 모여요.
- **좁은 휴대폰** (폭 480px 이하): 위 줄의 도구를 줄여요.
- **연주 영상**: 왼쪽 큰 문장 아래에 놓이고 폭은 46vw까지예요. 유튜브 재생기는 폭 356px, 높이 200px보다 작아지지 않아요. 세로 화면에서는 640px까지예요. 듣기용 실 한 가닥은 영상의 끝에서 시작해요.
- **수업 모드**: 선생님 도구 가운데 수업 메모, 소리, 수업 모드만 남겨요. 인쇄, QR, 이름표는 숨겨요.

### Named Rules
**The Empty Wall Rule.** 듣고 판단하는 화면의 벽은 일부러 비워 둔 거예요. 무늬, 그림, 안내 상자로 채우지 않아요. 떨리는 실은 소리의 크기만 보여 주고, 무엇이 울리는지는 알려 주지 않아요.

## Elevation & Depth

깊이는 벽과 실 사이에서만 생겨요. 빛은 왼쪽 위에서 와요. 그래서 그림자는 오른쪽 아래의 벽에 떨어져요. 그림자는 같은 실을 벽까지 밀어서 그린 것이라 실이 움직이면 함께 움직여요. 단추와 글에는 떠 보이는 그림자가 없어요.

### Shadow Vocabulary
- **실 그림자**: 실의 2배 폭으로 부드럽게, 진하기 .34(장면에 따라 .2~.34). 벽마다 정한 그림자색을 써요.
- **천 그림자**: 두 실 사이 면의 그림자. 천이 걸린 자리의 벽을 넓게 어둡게 해요.
- **제목 그림자**: 여는 화면의 제목도 실과 같은 방향으로 그림자가 져요.
- **접힌 벽** (`1px 0 0 rgba(0,0,0,.22), 8px 0 14px -4px rgba(0,0,0,.3)`): 납작한 화면에서 글 기둥의 끝에만 써요.

## Shapes

기본이 되는 모양은 팽팽한 실, 실 사이의 천, 손으로 잡는 고리예요.

- **실**: 굵으면 두 가닥을 꼰 무명실로 보여요. 긴 음에서는 아주 조금 처져요. 끝은 둥글어요.
- **천**: 이웃한 실 사이를 이어 붙인 고른 면이에요. 그 위에 세로 실을 세워요.
- **고리**: 손으로 잡는 곳이에요. 잡으면 조여요. 차례에서는 지금 있는 장에 걸려요.
- **매듭 사다리**: 베이스에서 고리를 끌어 올리면 지나온 음마다 매듭(지름 .33)이 생겨요. 매듭 수가 곧 숫자예요. 자리는 반음이 아니라 음이름 차례로 고르게 나눠요. 1번 매듭만 베이스와 같은 살구색이고, 번호를 숨길 때도 1은 남겨요.
- **빈 칸**: 악보에 적히지 않은 숫자의 자리는 점선 네모로 보여 줘요. 맞게 걸면 그 번호가 채워지고, 잊었을 때는 옅게(강조색 62%) 비춰 줘요.
- **다가오는 매듭**: 연주할 때 다음 베이스가 옅은 실을 달고 오른쪽에서 와요. 음이 바뀌기 전에 미리 보여 주는 일만 해요.
- **카논 고리**: 되풀이되는 베이스가 둥글게 닫히고 멜로디가 그 위로 감겨 올라가요.
- **밧줄**: 혼자면 풀리고 모두 모이면 꼬여요.
- **오선**: 마지막에 실이 내려앉아 악보가 돼요.

단추는 둥근 모서리(18px)에 가는 테두리(1.6px)예요. 영상과 작은 단추는 14px이에요. 점선 테두리는 아직 못 누르거나 아닌 답이라는 뜻이에요.

### Named Rules
**The Score Only Rule.** 실과 모양은 악보의 음이나 지금 나는 소리에서만 나와요. 빈자리를 채우려고 실을 더하지 않아요.

**The Five Pixel Rule.** 천의 세로 실은 화면에서 5px 넘게 떨어뜨리고, 그 뒤에 이어진 면을 깔아요. 촘촘한 실만 겹치면 물결무늬가 생겨요. 크기가 바뀔 때 새로 들어오는 옅은 실만 4.3px부터 서서히 나타나요. 이 계산은 휘장(`Weave`)과 가닥(`Strands`)에 있고, 카논 고리(`Stack`)는 박자 간격대로 세워요.

**The Front Only Rule.** 카논 고리의 음 이름은 앞쪽에 온 것만 보여요. 뒤쪽 이름은 실과 겹쳐서 숨겨요.

## Components

### Buttons
단추는 벽에 실로 두른 한 줄이에요. 큰 단추 하나만 색이 차 있어요.
- **큰 단추**: 오른쪽 아래에 늘 하나. 강조색 바탕, 18px 모서리, 높이 54px 이상, 좌우 28px. 마우스를 올리면 조금 밝아져요(`brightness(1.07)`).
- **큰 단추, 아직 못 누름**: 바탕이 없고 점선 테두리예요. 무엇을 더 해야 하는지 단추 안에 써요. 보기: "2가지 더 들어 보기".
- **큰 단추, 도움**: 바탕이 없고 실선 테두리예요. 앞에 작은 글씨로 "도움"을 달고, 누르면 어떤 도움이 나오는지 이름에 적어요. 이름은 물음꼴로 쓰지 않아요. 보기: "번호 보며 세기" → "걸 자리 보기". 가만히 있을 때 저절로 나오는 말은 물음까지만이고 답은 누른 뒤에 보여 줘요. 이미 받은 도움이나 이미 보이는 번호로 되돌아가지 않아요.
- **글자 단추**: 이전, 건너뛰기, 위 줄 도구. 테두리가 없고 마우스를 올리면 밑줄이 생겨요. 켜진 도구는 글자색으로 차요.
- **초점**: 글자색 3px 테두리, 3px 띄움. 모든 조작에 같아요.

### Chips
고르기 단추예요. 테두리 1.6px, 18px 모서리, 가로세로 54px 이상이에요.
- **마우스를 올림**: 글자색 14%가 옅게 깔려요.
- **고름**: 글자색으로 차고 글자는 벽 색이 돼요.
- **맞음**: 강조색으로 차요.
- **아님**: 점선 테두리, 취소선, "아님" 글자. 끄지 않아서 키보드 초점이 남아요.
- **잠김**: 점선 테두리, 진하기 .72. 먼저 들어야 풀려요.
- **소리 단추**: 앞에 ▶, 나오는 동안은 ■. 글자로 써요. 코드로 그린 그림을 쓰지 않아요.

### Inputs / Fields
- **한 문장 쓰기**: 상자가 없어요. 줄마다 2px 실 한 가닥이 있는 벽에 바로 써요.
- **번호 넣기**: 고르기 단추와 같은 테두리, 높이 54px 이상.

### Navigation
- **차례**: 차시마다 벽 색을 화면 끝에서 끝까지 이어 붙여요. 실 한 가닥(3.5px)이 위를 지나가고 지금 있는 장에 고리가 걸려요. 세로 화면에서는 실이 왼쪽에서 아래로 내려가요.
- **알림 띠**: 아래 줄 바로 위에 글자색으로 찬 띠. 소리가 꺼짐, 불러오기 실패, 선생님 메모처럼 꼭 알려야 할 때만 나와요.

### Signature Component: 실 조각
화면의 주인공이에요. 휘장, 매듭 사다리, 카논 고리, 가닥, 밧줄, 오선이 있어요. 조각에는 늘 단추나 키보드로 하는 방법이 함께 있어요. WebGL2를 못 쓰는 기기에서는 같은 모양을 2D로 성기게 그려요.
- **공개**: 처음 들은 자리부터 지금까지 물이 번지고, 닿은 자리에 숫자와 음 이름이 나타나요.
- **움직임**: 글은 왼쪽에서 오른쪽으로 열려요(.7초, `cubic-bezier(.16, 1, .3, 1)`). 벽 색과 보는 자리는 부드럽게 따라가요. 움직임 줄이기를 켜면 바로 바뀌고 실의 떨림은 3분의 1로 줄어요.
- **놓은 자리에 대한 답**: 구석이 아니라 큰 문장 옆 설명 자리에서 굵은 글로 바뀌어요. 자리의 높이를 붙잡아 화면이 밀리지 않게 하고, 다시 잡으면 할 일로 돌아가요.
- **가벼운 화면**: 느린 기기에서는 그림자를 한 겹으로 하고, 선명도를 1.25배로 줄이고, 천과 밧줄을 성기게 짜요. 벽 색, 글, 실의 모양, 움직임은 같아요. 그래도 느리면 선명도 → 그림자 → 선명도 차례로 하나씩 덜어요.

## Do's and Don'ts

### Do:
- **Do** 글을 물들인 벽에 바로 놓아요.
- **Do** 새 곡을 더하면 `src/pal.js`에 벽, 글자, 강조, 강조 위 글자, 실, 그림자 색을 한 벌로 정해요.
- **Do** 새 모양은 악보의 음에서 계산해요.
- **Do** 답한 뒤에 색과 숫자를 보여 줘요.
- **Do** 천의 세로 실은 5px 넘게 떨어뜨리고 이어진 면 위에 세워요.
- **Do** 본문 글자는 벽과 4.5:1 이상 차이 나게 하고, 누르는 곳은 44px 이상으로 해요.
- **Do** 화면 글에는 '멜로디'라고 써요.

### Don't:
- **Don't** 글을 카드나 판에 담지 않아요. 큰 문장 위에 작은 이름표를 달지 않아요.
- **Don't** 답하기 전의 빈 벽을 꾸미지 않아요.
- **Don't** 금테, 양피지, 성당, 막대 악보, 음량 조절판을 쓰지 않아요.
- **Don't** 장식으로 실을 더하지 않아요.
- **Don't** Moirai One을 여는 제목 말고 다른 글에 쓰지 않아요.
- **Don't** 영상을 46vw보다 넓히거나 실을 영상 위로 지나가게 하지 않아요.
- **Don't** 카논 고리의 뒤쪽 음 이름을 다시 켜지 않아요.
- **Don't** 천이나 실 위에 작은 음 이름을 그냥 올리지 않아요. 벽 색 바탕(`.tag`)을 깔아요.
