---
name: 우쿨렐레
description: 하늘색 종이 위에 놓인 우쿨렐레 하나를 만지며 조율하고, 코드를 잡고, 곡을 치는 수업 화면과 튜닝기
colors:
  ground: "#bcdcf2"
  ink: "#14202b"
  ink-hover: "#26394a"
  soft: "#31495a"
  tint: "#a9cce5"
  tint-2: "#97bdd8"
  light: "#d8ebf8"
  string-sol: "#ffd12e"
  string-do: "#ff6b54"
  string-mi: "#4db4ff"
  string-la: "#5fd99b"
typography:
  display:
    fontFamily: "'Uke Disp', 'Uke Sign', 'Uke Sans', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
    fontSize: "clamp(38px, 11.5vw, 68px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Uke Disp', 'Uke Sign', 'Uke Sans', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
    fontSize: "clamp(28px, 7.6vw, 42px)"
    fontWeight: 400
    lineHeight: 1.15
  chord-name:
    fontFamily: "'Uke Sans', 'Uke Sign', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif"
    fontSize: "clamp(64px, 20vw, 92px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.045em"
  title:
    fontFamily: "'Uke Sans', 'Uke Sign', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "'Uke Sans', 'Uke Sign', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.5
  action:
    fontFamily: "'Uke Sans', 'Uke Sign', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.25
  note:
    fontFamily: "'Uke Sans', 'Uke Sign', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "'Uke Sans', 'Uke Sign', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.35
rounded:
  row: "12px"
  menu: "14px"
  key: "16px"
  pill: "999px"
  circle: "50%"
spacing:
  chip-gap: "6px"
  key-gap: "8px"
  action-gap: "10px"
  gutter: "clamp(16px, 4vw, 32px)"
  group: "32px"
  column-gap: "48px"
components:
  button-main:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "48px"
  button-main-hover:
    backgroundColor: "{colors.ink-hover}"
  button-second:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "48px"
  button-second-hover:
    backgroundColor: "{colors.tint-2}"
  chord-pick:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    padding: "0 14px"
    height: "52px"
  chord-pick-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  option:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 16px"
    height: "46px"
  option-selected:
    backgroundColor: "{colors.light}"
  string-key:
    backgroundColor: "{colors.string-sol}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    height: "66px"
  field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "48px"
  tab:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "48px"
  tab-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
---

# Design System: 우쿨렐레

## Overview

**Creative North Star: "하늘색 종이 위의 우쿨렐레 하나"**

화면 끝까지 하늘색 종이 한 장이에요. 그 위에 진짜처럼 만든 3D 우쿨렐레 하나가 놓이고, 그림자가 종이에 떨어져요. 악기는 틀에 갇히지 않고 화면 양옆으로 지나가요.

주인공은 우쿨렐레예요. 조율할 때는 머리를 세워 보여 주고, 코드를 잡을 때는 손이 있는 목을, 리듬을 칠 때는 울림구멍까지 보여 줘요. 화면이 바뀌어도 같은 악기를 다른 자리에서 볼 뿐이에요. 글과 단추는 진한 잉크색과 하늘색만 써요. 노랑, 산호, 파랑, 초록은 네 줄의 색이에요.

수업 화면과 혼자 쓰는 튜닝기(`tuner/`)는 같은 모양 파일(`src/css/main.css`)을 써요. 튜닝기는 화면이 하나라 아래 메뉴가 없어요.

**Key Characteristics:**
- 화면 전체를 채운 하늘색 한 가지 바탕
- 테두리와 상자 없이 화면 끝까지 지나가는 3D 우쿨렐레 하나
- 줄에만 쓰는 네 가지 색과, 색 옆에 늘 붙는 줄 이름
- 크게 쓴 코드 이름과 통통한 한글 제목
- 지금 할 일을 알려 주는 진한 단추 하나

## Colors

하늘색 한 가지의 밝고 어두운 단계에 잉크색을 얹고, 색은 줄에만 써요. 원본은 `src/css/main.css` 맨 위이고, 줄 색만 `src/data/music.js`에 있어요.

### Primary
- **잉크** (`ink`): 글, 큰 단추, 고른 코드, 지금 있는 메뉴, 손가락 번호, 초점 테두리, 막대와 선. 글자색이면서 '지금 이것'을 알리는 색이에요. 바탕과의 대비는 11.5:1이에요.
- **옅어진 잉크** (`ink-hover`): 큰 단추에 마우스를 올렸을 때만 써요.

### Secondary
네 줄의 색이에요. 3D 줄, 줄 이름표, 조율 단추, 소리 확인 줄, 악보의 음 조각이 같은 색을 나눠 써요.
- **솔 노랑** (`string-sol`): 4번 줄.
- **도 산호** (`string-do`): 3번 줄.
- **미 파랑** (`string-mi`): 2번 줄.
- **라 초록** (`string-la`): 1번 줄.

줄 색 위의 글자는 늘 잉크색이에요(가장 낮은 산호에서도 5.9:1). 줄 색은 바탕과 밝기가 비슷해서(1.0~2.0:1) 글자색이나 가는 선으로 쓰면 안 보여요. 넓은 면으로 칠하고 그 안에 이름을 써요.

### Neutral
- **하늘 종이** (`ground`): 화면 바탕. 3D 무대의 바탕, 주소창 색, 큰 단추 위의 글자색도 이 색이에요.
- **가라앉은 하늘** (`tint`): 보통 단추, 고를 수 있는 것, 마우스를 올린 줄.
- **진한 하늘** (`tint-2`): 보통 단추에 마우스를 올렸을 때, 비어 있는 막대, 목록 사이의 선.
- **밝은 하늘** (`light`): 고른 항목, 지금 연주하는 마디, '보기' 메뉴 바탕.
- **흐린 잉크** (`soft`): 덧붙이는 설명, 작은 안내, 다음 코드. 바탕에서 6.6:1이에요.

### Named Rules
**The Strings Own The Colour Rule.** 노랑, 산호, 파랑, 초록은 그 줄을 가리킬 때만 써요. 단추, 제목, 꾸밈, 맞고 틀림에는 쓰지 않아요.

**The Name Beside Colour Rule.** 줄 색에는 줄 이름(솔·도·미·라)이 함께 있어요. 색이나 소리만으로 알려 주지 않아요. 맞았을 때는 체크 표시와 글이 함께 나오고, 멈춰야 할 때는 칸이 잉크색으로 바뀌면서 "멈춰요"라고 써요.

## Typography

**Display Font:** Bagel Fat One (`Uke Disp`). 통통한 한글 글꼴이에요. 우리말 제목과 조율할 때의 큰 말에만 써요.
**Body Font:** Wanted Sans (`Uke Sans`), 굵기 400~800. 나머지 글 전부와 숫자, 코드 이름에 써요.
**Sign Font:** Noto Sans Symbols (`Uke Sign`). 두 글꼴에 없는 ♯과 ♭ 두 글자만 채워요.

**Character:** 통통한 한글이 화면에 말을 걸고, 단단하고 반듯한 글자가 코드와 숫자를 또렷하게 보여 줘요.

글꼴 파일에는 화면에 나오는 글자만 들어 있어요. 문구를 고치면 `python fonts/build.py --check`로 빠진 글자가 있는지 보고, 있으면 `python fonts/build.py`로 다시 만들어요. 빠진 글자는 기기 글꼴로 보여요.

### Hierarchy
- **Display** (한글 400·섞인 글자 800, 38~68px, 1.08): 조율할 때의 큰 말. "솔 줄을 조여요". 여덟 자가 넘으면 30~54px로 줄어요.
- **Headline** (한글 400·섞인 글자 800, 28~42px, 1.15): 곡 제목과 영상 제목. '내 소리 확인'의 큰 말은 거의 같은 크기(27~40px, 1.18)예요.
- **Chord name** (800, 64~92px, 0.95): 지금 코드. 글자가 네다섯 개면 48~80px, 두 코드를 나란히 둘 때는 52~84px, 리듬과 곡에서는 50~76px이에요.
- **Title** (700, 18px, 1.3): 곡 목록의 제목.
- **Group title** (한글 400, 26~34px, 1.2): 곡 목록의 큰 제목. "반주에 맞춰 치는 곡". 목록을 훑을 때 제일 먼저 보여야 해요.
- **Group name** (800, 21px, 1.3): 다른 화면의 묶음 이름. "손가락 세 개". 설정의 제목(빠르기, 치는 방법)은 19px이에요. 본문(17px)과 같은 크기로 두지 않아요. 넓은 화면에서는 본문이 20px로 커지므로 각각 25px, 23px이에요.
- **Body** (500, 17px, 1.5): 설명. 한 줄은 60자까지예요. 넓은 화면(폭 1200px·높이 700px 이상)은 20px, 폭 359px 이하는 16px이에요.
- **Action** (700, 17px, 1.25): 단추와 메뉴.
- **Note** (500, 15px): 마이크 안내 같은 작은 글.
- **Label** (700, 12~14px): 악기 위의 줄 이름, 프렛 번호, 손가락 번호.

한글은 낱말 중간에서 끊지 않아요. 큰 말은 줄 길이를 고르게 맞춰요. 바뀌는 숫자는 폭이 같은 숫자를 써요.

### Named Rules
**The Hangul Only Rule.** Bagel Fat One은 한글에만 써요. 숫자, 코드 이름, ♯·♭에는 쓰지 않아요. 크게 쓴 B가 8로 보여요. 이런 글자는 Wanted Sans 800으로 써요. CSS에서는 `unicode-range`로 막아 두어서, 큰 말 안에 섞인 숫자와 코드 이름은 저절로 Wanted Sans로 넘어가요.

## Layout

화면은 위 줄, 무대, 내용, 메뉴 네 칸이에요. 페이지 전체는 움직이지 않고 내용 칸만 위아래로 움직여요. 그래서 악기와 메뉴는 늘 제자리에 있어요.

- **위 줄** (52px, 넓은 화면 60px): 화면 이름 또는 뒤로 가기, 이름표, QR.
- **무대**: 악기가 화면 폭 전체를 지나가요. 높이는 화면의 43%까지(최대 470px), 리듬과 곡은 35%, 곡 목록은 17%로 얇은 띠예요. 세로로 든 휴대폰에서는 코드와 코드 바꾸기 38%, 리듬과 곡 28%로 줄여서 할 일이 먼저 보이게 해요.
- **내용**: 가장 넓어도 1080px, 조율은 720px이에요. 좌우 여백은 16~32px이에요.
- **메뉴**: 조율, 코드, 리듬, 곡. 휴대폰에서는 아래, 넓은 화면에서는 위 줄에 있어요.

단추 사이는 10px, 코드 사이는 6px, 묶음 사이는 32px, 두 단 사이는 48px이에요. 휴대폰의 홈 막대와 화면 구멍 자리(`safe-area`)는 비워 둬요.

- **720px 이상**: 메뉴가 위로 올라가고 내용이 두 단이 돼요. 악보는 한 줄에 두 마디에서 네 마디로 늘어요.
- **1024px 이상**: '보기' 단추가 무대의 오른쪽 위로 가요.
- **1200px 이상, 높이 700px 이상** (칠판·PC): 글자가 커지고 코드표가 설명 바로 옆에 놓여요.
- **눕힌 휴대폰** (높이 520px 이하 가로): 왼쪽 46%가 악기, 오른쪽이 내용이에요. 메뉴는 위 줄에 있어요.
- **낮은 세로 화면** (높이 700px 이하): 무대를 화면의 27~38%로 줄여서 큰 단추가 스크롤 없이 보이게 해요.
- **아주 좁은 화면** (340px 이하): 코드 줄이 잘리지 않고 다음 줄로 넘어가요.

2026-12-25에 크롬에서 390×844, 1280×800, 844×390, 360×640의 몇 화면을 열어 봤고 옆으로 넘치는 곳이 없었어요. 실제 휴대폰, 전자칠판, 밝은 교실에서의 모습은 확인하지 못했어요.

### Named Rules
**The Small Phone First Rule.** 360×640 휴대폰과 844×390으로 눕힌 휴대폰에서 악기, 지금 할 일, 큰 단추가 처음 화면에 함께 보여야 해요.

**The Head Stays Rule.** 지금 코드, 시작 단추, 조율의 큰 말은 내용을 내려도 위에 붙어 있어요. 바뀌는 글의 자리는 높이를 미리 잡아서 아래 단추가 밀리지 않게 해요. 휴대폰에서는 붙어 있는 자리의 끝에 2px 선을 그어, 잘린 글이 이어진 것처럼 보이지 않게 해요. 영상도 휴대폰에서는 위에 붙어 있어요.

## Elevation & Depth

깊이는 3D 무대 안에만 있어요. 우쿨렐레와 손의 그림자가 하늘색 종이에 옅게 떨어져요. 무대 아래쪽(눕힌 휴대폰은 오른쪽)은 바탕색으로 서서히 이어져서 경계선이 없어요. 글, 단추, 목록에는 그림자가 없고 하늘색의 밝기 차이로 나눠요.

### Shadow Vocabulary
- **악기 그림자**: 3D 안에서 남색(#1b3a52)을 15%로 옅게. 빛은 따뜻한 흰색이에요.
- **떠 있는 메뉴** (`box-shadow: 0 10px 26px -8px rgb(20 50 75 / .45)`): '보기'를 눌렀을 때 뜨는 메뉴와 처음 온 학생에게 한 번 뜨는 안내, 이 두 가지에만 써요.

### Named Rules
**The Only The Instrument Casts Rule.** 그림자는 악기와 손, 그리고 잠깐 떴다 사라지는 메뉴와 처음 안내에만 있어요. 내용 칸의 단추와 목록은 납작해요.

## Shapes

둥근 모양이 기본이에요. 모서리의 둥글기로 무엇인지 알 수 있어요.

- **알약** (999px): 단추, 고르기, 메뉴, 찾기 칸, 줄 이름표.
- **둥근 네모** (16px): 코드 단추와 조율 줄 단추. 소리가 나는 것이에요.
- **옅은 둥근 줄** (10~12px): 곡 목록, 영상의 차례. 평소에는 바탕이 없고 마우스를 올리면 하늘색이 깔려요. 글의 왼쪽 끝이 다른 글과 맞도록 바탕만 12px 밖으로 나가요.
- **동그라미**: 손가락 번호, 빠르기 단추, 리듬의 치는 자리, 막대의 손잡이.

선은 뜻이 있을 때만 써요. 고른 것은 2.5px 안쪽 테두리, 줄 단추를 고르면 4px 안쪽 테두리, 악보의 마딧줄은 2px, 소리 확인 줄 사이는 2px이고 지금 줄은 4px이에요.

아이콘은 모두 Phosphor Icons(`src/ui/icons.js`)예요. 코드표, 리듬의 물결, 악보는 그림이 아니라 자료를 보여 주는 도표예요.

## Components

### Buttons
- **큰 단추**: 잉크색 바탕, 하늘색 글자, 알약 모양, 높이 48px 이상, 좌우 18px. 아이콘과 할 일을 함께 써요. 보기: "마이크로 조율하기".
- **보통 단추**: 가라앉은 하늘색 바탕. 큰 단추 옆의 다른 길이에요.
- **글자 단추**: 바탕이 없어요. 뒤로 가기, 전체 화면, 다른 화면으로 가는 길에 써요.
- **둥근 단추**: 48px. 빠르기의 빼기와 더하기.
- **마우스를 올림 / 누름**: 바탕이 한 단계 진해져요(0.15초). 누르는 동안 97%로 작아져요.
- **초점**: 잉크색 3px 테두리를 3px 띄워요. 모든 조작에 같아요.
- **못 누름**: 진하기 50%.
- **공개용(우쿨랩)**: 화면마다 하나인 큰 단추가 52px, PC에서는 58px에 글자 20px이에요. 모양은 `ukelab/extra.css`에만 적어요.

### Chips
- **코드 단추**: 높이 52px, 코드 이름은 굵기 800에 21px. 누르면 바로 소리가 나고 3D 손이 그 코드를 잡아요. 고른 코드는 잉크색으로 차고, 소리를 확인한 코드에는 체크가 붙어요.
- **하나 고르기**: 알약 모양, 높이 46px. 고르면 밝은 하늘색에 잉크색 테두리가 생기고 글자가 굵어져요. 리듬처럼 긴 목록은 바탕 없이 줄로 늘어놓아요.
- **켜고 끄기**: 26px 네모 칸. 켜면 잉크색으로 차고 체크가 나와요.

### Inputs / Fields
- **찾기와 고르기 칸**: 하늘색 바탕에 2px 잉크 테두리, 알약 모양, 높이 48px.
- **빠르기 막대**: 6px 줄에 28px 동그란 손잡이. 양쪽의 빼기·더하기 단추로도 바꿀 수 있어요.

### Lists
- **곡 묶음**: 반주 곡, 영상 곡, 주법 영상. 휴대폰에서는 위쪽 단추 세 개로 한 묶음씩 보고, 넓은 화면에서는 두 묶음이 나란히 있어요. 부르는 말은 늘 '곡'이에요('노래'와 섞지 않아요).
- **곡 줄**: 제목(영상 곡은 아래에 가수), 쓰는 코드, 화살표가 한 줄에 있어요. 높이 58px 이상. 상자로 감싸지 않아요.
- **소리 확인 줄**: 줄 이름(줄 색 알약), 나야 할 음, 짚는 자리, 체크. 지금 할 줄은 아래 선이 굵어져요.

### Navigation
- **메뉴**: 글자만 네 개예요. 지금 있는 곳은 잉크색 알약이에요. 높이 48px(눕힌 휴대폰 44px).
- **위 줄**: 화면 안으로 들어가면 이름 대신 뒤로 가기가 나와요. 오른쪽에는 이름표와 학생용 QR이 있어요. 두 가지는 이 저장소의 공용 부품이라 모양이 조금 달라요.

### Signature Component: 3D 우쿨렐레
모든 화면이 같은 악기 하나를 써요. 줄을 쓸면 소리가 나고 줄이 떨려요.
- **재질**: 몸통은 결이 보이고 윤이 나는 나무, 지판과 머리는 짙은 나무, 줄감개는 금속이에요. 나무 결은 사진 같은 그림 파일이에요. 네 줄은 줄 색이에요.
- **보는 자리**: 앞에서, 치는 사람 눈으로, 코드표처럼 세워서(이 셋은 '보기'에서 골라요). 조율은 머리를 세우고 돌릴 줄감개 쪽으로 살짝 돌아가요. 곡과 리듬은 두 손이 다 보이게, 곡 목록은 지판만 얇게 보여 줘요. 자리를 옮길 때는 빠르게 출발해 부드럽게 멈춰요.
- **이름표**: 줄 이름은 줄 색 알약, 손가락 번호는 잉크색 동그라미, 다음에 짚을 자리는 줄 색에 잉크 테두리를 두른 동그라미예요.
- **조율 화살표**: 돌릴 줄감개가 그 줄의 색으로 바뀌고 옆에 화살표가 떠요. 같은 내용을 글로도 써요.
- **그리기**: 손, 줄, 줄감개, 보는 자리가 움직일 때만 다시 그려요. 느린 기기에서는 선명도, 그림자, 나무의 윤기를 저절로 낮춰요.
- **3D가 안 되는 기기**: 큰 코드표와 줄 이름이 적힌 단추 네 개로 바뀌어요.
- **움직임 줄이기**: 켜 두면 단추의 변화, 보는 자리, 손 모양이 중간 움직임 없이 바로 바뀌어요. 코드에서만 확인했고, 켠 채로 화면을 보지는 않았어요.

### Signature Component: 처음 안내
처음 온 학생에게 한 번만 떠요. 돌리기, 크게 보기, 줄 쓸기, 보는 모습 고르기 네 걸음이에요. 악기는 가리지 않고 아래 내용 자리에만 카드가 떠요. 악기가 먼저 스스로 움직여 보이고 동그란 점이 손가락 자리를 알려 줘요. 읽고 '다음'을 눌러도 되지만, 직접 따라 하면 3초 뒤에 저절로 넘어가요. 마지막 걸음만 학생이 '시작하기'로 닫아요. 마지막 걸음에서는 '보기' 메뉴와 같은 고르기가 카드 안에 있고, 악기가 세 모습을 차례로 보여 준 뒤 처음 모습으로 돌아와요. 고르면 그 모습으로 시작해요. 진짜 '보기' 단추에는 잉크색 테두리를 둘러 자리를 알려 주고, 누르면 안내가 끝나면서 메뉴가 열려요. 로그인 창이 닫힌 뒤에 뜨고, '보기'의 '처음 안내 다시 보기'로 다시 볼 수 있어요. 움직임 줄이기를 켠 기기에서는 시범 없이 글로만 알려요.

### Signature Component: 공개용 첫 화면
공개용(우쿨랩)에만 있어요. 줄을 한 번 쓸 때마다 〈작은 별〉이 한 음씩 나아가요. 설명보다 먼저 만지게 해요.
- **무대**: 다른 화면과 같은 악기예요. 이름 '우쿨랩'은 하늘색 종이에 인쇄된 글자처럼 악기 뒤에 크게 놓여요.
- **노래 지도**: 세로줄은 마디, 조각의 높이는 음의 높이예요. 다음 음은 잉크색 테두리, 친 음은 그 음을 낸 줄의 색으로 차요. 지도 전체가 '한 번 치기' 단추라 쓸기 어려운 사람과 자판도 끝까지 칠 수 있어요.
- **아래로 이어지는 자리**: 조율, 코드, 리듬, 곡, 수업에서 쓰기. 자리마다 제목, 한 줄, 해 볼 것 하나, 가는 단추만 있어요. 악기가 그 자리에 맞는 자세로 바뀌어요.
- **움직임 줄이기**를 켜면 시범 손가락이 안 나오고 자세가 바로 바뀌어요.

### Signature Component: 공유 창
공개용에만 있어요. 이 화면, 첫 화면, 조율기 가운데 하나를 골라 QR과 주소를 보여 줘요. QR은 흰 바탕에 검정으로 크게 두어 뒷자리에서도 찍을 수 있게 해요.

### Signature Component: 큰 말
조율과 소리 확인은 화면이 짧은 한마디로 시켜요. 큰 말 하나, 그 아래 이유나 방법 한두 문장, 그 아래 단추예요. 맞는 정도를 점수로 보여 주지 않아요. 조율 막대는 낮음과 높음 사이에서 지금 소리의 자리만 보여 줘요. 줄이 끊어질 수 있으면 큰 말의 칸 전체가 잉크색으로 바뀌어요.

### Signature Component: 리듬 물결
점선은 손이 오르내리는 길이에요. 치는 자리는 화살표가 든 잉크색 동그라미, 치지 않고 지나가는 자리는 빈 동그라미예요. 흰 동그라미가 박자에 맞춰 물결을 따라가요. 아래에 박 번호, 위에 "쿵 쿵 쿵 쿵" 같은 입소리가 함께 있어요.

## Do's and Don'ts

### Do:
- **Do** 악기는 화면에 하나만 두고, 바탕 위에 틀 없이 놓아요.
- **Do** 줄 색을 쓸 때는 줄 이름을 함께 써요.
- **Do** 한 상태에는 진한 단추를 하나만 두고, 할 일을 단추에 적어요.
- **Do** 숫자와 코드 이름은 Wanted Sans로 써요.
- **Do** 새로 만드는 누르는 곳은 높이 44px 이상으로 해요.
- **Do** 소리와 색으로 알리는 것은 글이나 모양으로도 알려요.
- **Do** 360×640과 844×390에서 큰 단추가 보이는지 확인해요.
- **Do** 문구를 고치면 글꼴에 빠진 글자가 없는지 확인해요.

### Don't:
- **Don't** 점수, 퍼센트, 연속 기록, 순위를 보여 주지 않아요. 30초 동안 바꾼 횟수처럼 학생이 직접 센 수는 괜찮아요.
- **Don't** 노랑, 산호, 파랑, 초록을 줄이 아닌 것에 쓰지 않아요.
- **Don't** 줄 색으로 글자를 쓰지 않아요. 하늘색 바탕에서 안 보여요.
- **Don't** Bagel Fat One으로 숫자, 코드 이름, ♯·♭을 쓰지 않아요.
- **Don't** 그림이나 아이콘을 코드로 새로 그리지 않아요. 아이콘은 Phosphor에서 가져와요.
- **Don't** 내용 칸의 글과 목록을 그림자 있는 카드에 담지 않아요.
- **Don't** 움직이는 것이 없는데 3D를 계속 다시 그리지 않아요.
