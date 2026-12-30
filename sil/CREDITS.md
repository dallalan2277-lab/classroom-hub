# 실 — 자료 출처와 사용 조건

화면의 '자료 출처'에도 같은 내용을 쉬운 말로 적었다. 자료를 바꾸면 두 곳을 함께 고친다.

| 파일 | 무엇 | 출처 | 사용 조건 |
|---|---|---|---|
| `a/calling.jpg` | 카라바조, 〈성 마태오의 소명〉, 1599~1600년 | [위키미디어 공용 도판](https://commons.wikimedia.org/wiki/File:The_Calling_of_Saint_Matthew-Caravaggo_%281599-1600%29.jpg). 저장소의 `baroque-book/assets/calling.webp`를 1024×1024로 바꿈 | 퍼블릭 도메인(2026-12-28 도판 페이지에서 확인) |
| `a/f0.jpg`~`a/f8.jpg` | 3D가 안 되는 기기에 보여 줄 멈춘 장면 | 이 폴더의 코드로 그린 화면. `f6.jpg`에는 위 카라바조 그림이 들어 있음 | 그림 부분은 퍼블릭 도메인 |
| `a/ropes/*.jpg` | 3D가 안 되는 기기에 보여 줄 '무대를 바꾸는 줄'의 멈춘 장면 열 장 | 이 폴더의 코드로 그린 화면(`test/s6_still.py`). 옛 그림이나 사진은 들어 있지 않음 | 이 저장소 |
| `a/hf.mp3`, `a/hf.json` | 하프시코드 낱음 | [VCSL](https://github.com/sgossner/VCSL)(Versilian Studios). `baroque/`에서 쓰던 소리 묶음을 MP3로 바꿈 | CC0 1.0 |
| `a/corte.mp3` | 〈오르페오〉 토카타 앞부분, 약 10초 | 몬테베르디, 1615년 베네치아판에서 세 성부를 골라 악기 소리로 만든 것. 저장소의 `baroque-book/assets/corte.mp3`에서 앞부분만 다시 압축함. 악기 소리는 [VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/) | 악보 퍼블릭 도메인, 악기 소리 CC0 1.0 |
| `fonts/moirai.woff2` | 모이라이 원 | [JAMO-TYPEFACE/Moirai](https://github.com/JAMO-TYPEFACE/Moirai) | OFL 1.1 (`fonts/OFL.txt`) |
| `fonts/wanted.woff2` | 원티드 산스 | [wanteddev/wanted-sans](https://github.com/wanteddev/wanted-sans) | OFL 1.1 (`fonts/OFL.txt`) |

## 활동의 악보와 소리

화면에는 `lesson/credits.js`가 보여 준다. 활동은 `baroque/`의 것을 옮겨 왔고 소리와 악보 파일도 `baroque/a/`의 것을 그대로 읽는다. 아래도 그 폴더에 적힌 것과 같고, 원래 배포 페이지에서 다시 확인하지는 않았다. 활동을 더하거나 바꾸면 두 곳을 함께 고친다.

| 무엇 | 출처 | 사용 조건 |
|---|---|---|
| 바흐 에어(BWV 1068) 악보 | 뮤토피아 프로젝트 [제프 코비(Jeff Covey) 악보 242번](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=242) | CC BY-SA 3.0 |
| 비발디 봄(RV 269) 1악장 악보 | 뮤토피아 프로젝트 [smailliw 악보 301번](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=301) | CC BY-SA 3.0 |
| 파헬벨 카논 악보 | 뮤토피아 프로젝트, 미하엘 피셔 폰 몰라르트 | CC BY 4.0 |
| 바흐 푸가 사단조(BWV 578) 악보 | 뮤토피아 프로젝트, 패드라이크 패닝(Padraic Fanning) | CC BY-SA 4.0 |
| 퍼셀 디도의 탄식 악보 | 파비오 바스케스의 악보에서 음을 옮김 | CC0 |
| 바흐 파사칼리아(BWV 582), 푸가의 기법 1번, 비발디 조화의 영감 6번(RV 356) 악보 | 뮤토피아 프로젝트의 공개 악보 | `baroque/`에 조건이 따로 적혀 있지 않음 |
| 위 악보에서 옮긴 음 자료 | 이 저장소 | CC BY-SA 4.0 |
| 하프시코드와 오르간 낱음 | VCSL(Versilian Community Sample Library) | CC0 |
| 노토 뮤직 글꼴 | `baroque/fonts/music.woff2` | OFL |
| 연주 영상 | 유튜브에 공개된 것을 그 자리에서 재생(저장소에 파일 없음). 네덜란드 바흐 협회, 보이시스 오브 뮤직. 곡마다의 주소는 `lesson/data/recs.js` | 유튜브 재생기로만 |

## 만든 것과 확인 범위

- 진주, 벽, 극장, 막, 쳄발로, 의자는 자료 사진 없이 `js/scenes/`의 장면 파일에서 셈해 그린다.
- 하프시코드와 팡파르의 출처와 조건은 이 저장소의 `baroque/src/credits.js`, `baroque-book/`, `pop-museum/CREDITS.md`에 적힌 것을 따랐다. 원래 배포 페이지에서 다시 확인하지는 않았다.
- `a/`의 그림과 소리에는 만든 도구를 밝히는 꼬리표(콘텐츠 자격 증명)가 들어 있을 수 있다. 개인 정보는 아니다.

## '무대를 바꾸는 줄'의 근거 (`js/scenes/ropes.js`)

웹 주소는 2026-12-29~31에 읽었다. 더 자세한 것은 저장소의 `.project/facts/stage.md`에 있다.

| 화면의 말 | 근거 | 조심한 것 |
|---|---|---|
| 1641년 베네치아의 극장, 무대와 기계는 토렐리가 맡음 | [트레카니 인명사전 '토렐리'](https://www.treccani.it/enciclopedia/giacomo-torelli_(Dizionario-Biografico)/). 극장 이름은 노비시모 | '토렐리가 처음 발명했다'고 쓰지 않는다. 비슷한 장치가 먼저 있었다 |
| 양옆에 여덟 장씩 열여섯 장, 무대 밑의 굴대 하나로 한꺼번에 | 비사초니의 1641년 책: «li teatri tutti, che erano sedici, otto per parte». [랑자노의 글 11~12쪽 주 38](https://www.italianisti.it/pubblicazioni/atti-di-congresso/la-letteratura-degli-italiani-4-i-letterati-e-la-scena/Langiano.pdf)이 옮겨 실은 것을 읽음 | 장면 바꿈 하나를 두고 한 말이다. 뒤쪽 풍경까지 같은 줄로 바뀌었다는 근거는 없다 |
| 돌을 감아 올려 두었다가 신호가 나면 놓음, 1664년에 다른 극장을 찾은 여행자 | 스키폰의 여행기(1732년 인쇄) [506](https://archive.org/download/accountofjourney00skip/page/n153.jpg), [507](https://archive.org/download/accountofjourney00skip/page/n154.jpg), [508쪽](https://archive.org/download/accountofjourney00skip/page/n155.jpg). 산티 조반니 에 파올로 극장 | 노비시모의 기록이 아니어서 '다른 극장'이라고 쓴다. 신호가 소리였는지는 적혀 있지 않다. 휘파람은 만든 것이다 |
| 층층이 쌓인 작은 칸막이 자리를 귀족과 상인이 돈을 내고 빌림 | 같은 책 506쪽("for the noblemen, merchants, &c. who pay a set rate for every box") | 층 수는 기록마다 달라 말하지 않는다 |
| 〈디도와 에네아스〉의 마지막 막은 배가 있는 곳에서 시작 | [1689년 대본](https://en.wikisource.org/wiki/Dido_and_Aeneas_(1689)) | 디도는 베네치아가 아니라 런던의 무대에 선다 |

- 무대의 궁전과 항구, 물결치는 난간, 천장, 커튼은 **상상으로 그렸다.** 실제 무대 그림을 옮긴 것이 아니다.
- 음악은 이 장면을 위해 고른 화음이고 옛 곡이 아니다. 하프시코드 소리는 위의 `a/hf.mp3`이고, 바퀴와 돌과 휘파람 소리는 녹음이 아니라 브라우저가 만든다(`js/scenes/ropes-sound.js`).

## 화면에 적은 사실과 근거

| 화면의 말 | 근거 | 주의 |
|---|---|---|
| '바로크'는 고르지 않은 진주를 부르던 포르투갈어 barroco에서 왔다고 많이들 본다 | 널리 알려진 어원설 | **확정된 어원이 아니다.** '확실한 것은 아니에요'를 빼지 않는다 |
| 보로미니의 산 카를로 알레 콰트로 폰타네 성당은 벽이 안팎으로 물결친다 | [Smarthistory](https://smarthistory.org/), [위키백과](https://en.wikipedia.org/wiki/San_Carlo_alle_Quattro_Fontane) (2026-12-28에 읽음) | 화면의 벽은 간추린 모양이다. 천사·조각·글씨는 뺐고, 윗부분은 보로미니가 세상을 떠난 뒤 완성됐다 |
| 1637년 베네치아에서 표를 산 사람이 들어가는 오페라 극장이 열렸다 | `baroque-book/`과 같은 사실(산 카시아노 극장) | 화면의 극장은 어느 한 곳을 옮긴 것이 아니다 |
| 1615년 악보에 '막을 올리기 전에 세 번 연주한다'고 적혀 있다 | 1615년 〈오르페오〉 인쇄본, `baroque-book/`의 해설 | |

진주가 건물이 되는 것은 **비유**이고 역사적 인과가 아니다. 빛 장면의 높은 창도 실제 건물의 창이 아니다.
