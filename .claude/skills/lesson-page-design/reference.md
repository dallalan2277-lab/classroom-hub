# 디자인 지침 참고값 (reference)

[SKILL.md](SKILL.md)의 수치·CSS 조각. 클래스 이름은 예시다. 이미 있는 화면을 고칠 때는 그 화면의 클래스 이름에 맞춰 옮기고, 문항 `id`·정답·`data-ws`·`KEY`는 건드리지 않는다.

## 1. 바탕 프리셋 3종 (하나를 고르고 `--accent` 계열만 단원에 맞춘다)

| | ① 벨벳 무대 | ② 도록 라이트 | ③ 아카이브 페이퍼 |
|---|---|---|---|
| 어울리는 단원 | 공연·춤·감상 몰입 | 세계 탐험·축제·음악극 | 역사·전통·기록 |
| 바탕 `--stage` | `#100F17`(차가운 남흑, 갈색 어둠 금지) | `#EAEEEF` 또는 `#EFECE4` | `#EFEAE0` |
| 바탕 위 글자 / 보조 | `#F6F1E9` / `#BDB5C9` | `#181715` / `#4F4B44` | `#181715` / `#5A554C` |
| 바탕 위 선 | `rgba(255,255,255,.13)` | `#D3CEC3` | `#2A2622`(2px 구획선) + `#D6CFC2` |
| 무게중심 | 장 머리 전폭 무대(그림 또는 큰 명조) | **장 머리를 짙은 강조색/먹색 띠로**(옅은 단색 도배가 '밋밋'의 원인) | 굵은 먹선과 연도·곡명 같은 줄 배치 |
| 강조 `--accent` 예 | 금 `#E8B04A`(글자는 `#14110C`) | 단원별 진한 1색(흰 글자 대비 4.5:1↑) | 버건디 `#7A232E`·청자 `#1F4E46` |

세 프리셋 공통 — 학습지 종이(바탕에 관계없이 같음):

```css
:root{
  --sheet:#FFFFFF; --sheet-head:#F8F3E8; --sheet-line:#D8D2C5; --sheet-rule:#E6E0D4;
  --sheet-ink:#181715; --sheet-muted:#5A554C;
  --paper-accent:#7A4E00;   /* 종이 위 번호·윗선. 흰 바탕 대비 4.5:1↑ 인 단원색으로 교체 */
  --blank-bg:#F6F3EC; --blank-line:#6E675B;  /* 밑줄은 빈칸 바탕 위 대비 4.5:1↑ */
  --ok:#1E6B45; --ok-bg:#E8F4ED; --no:#B4322A; --no-bg:#FCECEB; --key:#6E4E00; --key-bg:#F9EED6;
  --font-display:'Gowun Batang','Noto Serif KR',serif;
  --font-sans:'Pretendard Variable','Pretendard','Noto Sans KR',system-ui,sans-serif;
}
```

- 장 색(`--topic-c`, 다항목 단원)은 목차 점·장 번호·장 머리·학습지 윗선에만. 연한 색(예: `#ECE8F6`)은 종이 위에서 사라지므로(대비 1.09:1) 종이 위에서는 같은 색상의 진한 값으로 바꾼다.
- 명도비 확인: 종이(`#FFF`)와 바탕은 1.15:1 이상. `#EAEEEF`(1.17)·`#EFECE4`(1.18)·`#EFEAE0`(1.20)은 통과, `#F8F6F1`은 1.08:1로 탈락(첫 지침의 웜 페이퍼 바탕이 학습지를 지운 이유).

## 2. 글자 크기와 폭

| 자리 | 크기 (본문 20px 기준) | 비고 |
|---|---|---|
| 표지 제목 | `clamp(48px, 6vw, 84px)` 명조 700, 자간 `-0.02em` | 약 4.2배 |
| 감상 장 제목 | `clamp(36px, 4.5vw, 64px)` 명조 700 | 약 3배, 2줄 이내 |
| 학습지 제목 | `clamp(26px, 2.4vw, 32px)` 명조 | 약 1.6배 |
| 본문 | `calc(18px * var(--font-scale))` ~ 20px, 행간 1.65 | 수업 모드 `--font-scale:1.25` |
| 키커·라벨 | 본문의 0.7배, 600, 자간 `0.12em`, 강조색 | |
| 그림 없는 장의 중심 숫자 | `56~84px` 명조 | `3/4`, `1990s`, `A vs B` |

```css
.main{container-type:inline-size;container-name:view}
.wrap{max-width:1240px;margin:0 auto;padding:0 clamp(16px,4vw,52px)}
.prose,.lead{max-width:40em}
.watch{display:grid;gap:24px}
@container view (min-width:960px){ .watch{grid-template-columns:1.45fr 1fr} }   /* 감상 2단 */
.q-pair{display:grid;gap:12px}
@container sheet (min-width:640px){ .q-pair{grid-template-columns:1fr 1fr} }      /* 소리 A·B 짝만 */
```

간격: 한 묶음 안 8~16px, 묶음 사이 24~40px, 장의 큰 구역 사이 48~64px(바깥 간격이 안쪽보다 커야 묶음이 보인다).

## 3. 학습지 종이와 문항

```css
.sheet{container-type:inline-size;container-name:sheet;max-width:860px;
  background:var(--sheet);color:var(--sheet-ink);color-scheme:light;
  border:1.5px solid var(--sheet-line);border-top:5px solid var(--paper-accent);
  border-radius:12px;box-shadow:none}
.sheet-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;
  padding:20px 32px;background:var(--sheet-head);border-bottom:1px solid var(--sheet-line)} /* sticky 금지 */
.sheet-head .count{font-variant-numeric:tabular-nums;color:var(--sheet-muted)}       /* 작성 2/3 → 정답 1/3 */
.q{display:grid;grid-template-columns:2.4em 1fr;gap:0 12px;padding:24px 32px;
  border-top:1px solid var(--sheet-rule);background:none}                            /* 문항에 색 상자 금지 */
.q-no{font:600 18px/1.5 var(--font-display);font-variant-numeric:tabular-nums;color:var(--paper-accent)} /* 01, 배지 없음 */
@media (max-width:560px){ .sheet-head,.q{padding-left:16px;padding-right:16px} }
```

빈칸과 낱말 보기:

```css
.q-text{line-height:2}
.blank{min-width:5.5em;min-height:44px;padding:0 .4em;font:inherit;color:inherit;
  border:0;border-bottom:2px solid var(--blank-line);background:var(--blank-bg);border-radius:4px 4px 0 0}
.blank:focus-visible{outline:3px solid var(--paper-accent);outline-offset:2px}
.bank{display:flex;flex-wrap:wrap;gap:8px}
.bank button{min-height:44px;padding:0 14px;border:1.5px solid var(--sheet-line);border-radius:999px;background:#fff}
.bank button.used{opacity:.45;text-decoration:line-through}
.bank-list{color:var(--sheet-muted)}  /* 누를 수 없는 참고 낱말: 칩 없이 '·'로 잇는 글줄 */
```

- 답 길이가 비슷한 빈칸은 같은 폭(정답 글자 수가 새지 않게). 줄 끝에 안 맞으면 빈칸 통째로 다음 줄.
- 보기 칩을 누르면 지금 초점이 있거나 비어 있는 첫 빈칸에 들어가고, 빈칸을 다시 누르면 빠진다. 보기가 3줄을 넘으면 `<details><summary>낱말 보기 N개</summary>`로 접어 첫 문항이 첫 화면에 들게 한다.

객관식·서술형·채점:

| 상태 | 모양 |
|---|---|
| 보기(12자 이하) | 가로 알약, `min-height:44px`, 간격 8px |
| 보기(13자 이상) | 세로 한 열, 행 전체 버튼, 왼쪽 정렬, `border-radius:10px`, 둘째 줄 시작선 맞춤 |
| 고름 | 꽉 찬 강조색 + 흰 글자 + 앞에 `✓` |
| 채점: 맞음 | `--ok` 2px 실선 + `--ok-bg` + `✓ 정답` |
| 채점: 고른 오답 | `--no` 2px 실선 + `--no-bg` + `✕ 다시 확인`(`✓` 지움), 정답 보기에 `정답` 글자 |
| 교사 정답 보기 | `--key` 선 + `--key-bg` + `정답(교사 보기)` — 오답 빨강을 쓰지 않는다 |
| 서술형 답칸 | `min-height:5.2em; line-height:1.75; border:1px solid #B8B0A2`, 질문에 기대 분량, 어휘 칩은 칸 바로 위(넣은 칩은 `넣음`) |

채점 표시는 제출한 차시 문항에만, 수업 모드에서는 숨긴다(제출 시점은 lesson-page-plus를 따른다).

## 4. 그림 자리

- 그림은 네온 이미지 생성 WebP. 자리는 미리 잡는다: 장 머리 `aspect-ratio:8/3`(대상은 오른쪽 1/3, 왼쪽에 제목 2줄이 얹혀도 얼굴·손·악기를 안 가림), 장면 `16/9` 또는 `4/3`.
- 제목을 그림 위에 얹을 때만 그림 쪽에 어둡게 깔리는 덧칠을 허용(글자 대비용). 장식용 그라데이션은 아니다.
- `hidden`으로 숨겼다 `load` 때 펼치지 않는다. 자리는 처음부터 있고 그림만 나타난다.
- 재생 중 붙는 영상은 폭 상한(`max-width:360px` 또는 감상 단의 폭)을 둔다.

## 5. 상태 문구

| 자리 | 문구 순서 |
|---|---|
| 듣기 버튼 | `▶ 15초 듣기` → 누름 즉시 `불러오는 중` → 실제 재생 `재생 중 · 멈추기` → 끝 `▶ 다시 듣기` |
| 학습지 진도 | 쓰는 중 `작성 2/3` → 채점 뒤 `정답 1/3` |
| 비어 있는 회수 칸 | `선택 안 함`만 찍지 말고 `아직 안 골랐어요 · N장에서 고르기` 링크 |
| 제출 요약 표 | 장 번호 열 `min-width:2.6em` 고정(9장/10장 시작선 맞춤) |

## 6. 인쇄 (모든 프리셋 공통, 어두운 단원 필수)

```css
@media print{
  @page{size:A4 portrait;margin:16mm 14mm}
  :root{--stage:#fff;--text:#111;--muted:#333;--line:#999;--accent:#111;--paper-accent:#111}
  html,body{background:#fff!important;color:#111!important}
  #side,.side,.topbar,.pager,.pager-prompt,.qr,.qr-dock,.media,.player,.scrim,#burger{display:none!important}
  .main,main{margin:0!important;padding:0!important;max-width:none!important}
  .hero,.d-hero{min-height:0!important;background:none!important;color:#111!important}
  .sheet{border:1px solid #333;border-top:3px solid #111;break-inside:auto}
  .q{break-inside:avoid;page-break-inside:avoid}
  .blank{background:transparent!important;border-bottom:1.5px solid #111}
  textarea{border:0;border-bottom:1px solid #333;background:repeating-linear-gradient(transparent 0 7.4mm,#999 7.4mm 7.5mm)}
  *{print-color-adjust:exact;-webkit-print-color-adjust:exact;box-shadow:none!important}
}
```

`:root` 변수 이름은 그 화면의 실제 변수에 맞춘다. 인쇄 뒤 확인: 제목·표 머리가 흰 종이 위에 연한 색으로 남지 않는지(어두운 단원에서 자주 생김), 선택한 보기의 `✓`가 글자로 남는지.

## 7. 사례 메모

| 사례 | 배울 점 | 따라 하지 말 점 |
|---|---|---|
| `dance-class` | 장 제목 96px : 본문 20px, 칸 나눈 사실 띠, 무대 → 종이 전환, 춤마다 같은 틀·같은 색 | 학습지 장 첫 화면에 문항 없음, 눌리지 않는 보기 칩, 본문 QR 상자 중복, `@media print` 없음, 제목 앞 이모지, 코드로 그린 실루엣(지금 규칙으로는 생성 그림) |
| `world-music` | 블라인드 비교의 단계 띠, 재생 버튼이 첫 화면에 보임 | 옅은 청록 단색 도배로 무게중심 없음, 학습지 문항에 색 상자(종이 안 구멍), 교사 정답에 오답 빨강 |
| `kpop-history-plus`(첫 지침 재도장판, 미커밋) | 시대별 재생 기계가 단원 표정 | 820px 한 열·제목 38px 상한·흰 바탕 위 흰 학습지·`이전` 버튼 삭제·영어 허브 링크 |
