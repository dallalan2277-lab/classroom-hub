# 우쿨랩(UkeLab) 공개용 — 배포 안내

누구나 가입 없이 쓰는 공개용 우쿨렐레 연습 화면: **https://uke-lab.pages.dev/** (2026-12-25 첫 배포). 수업용(`https://dallalan2277-lab.github.io/classroom-hub/ukulele/`)과 **같은 원본(`ukulele/src/`)** 으로 묶고, Cloudflare Pages에 올린다.

## 1. 한눈에 보기

```
ukulele/src/ (공통 원본)
   ├─ node build.cjs            → ukulele/index.html, tuner/ …   → GitHub Pages(수업용: 로그인·자리 비움·허브)
   └─ npm run build:public      → ukulele/dist/ (저장소에 안 올림) → Cloudflare Pages(공개용: 연습 기록 없음, 전송은 의견 보내기와 방문 집계만)
```

- `main`에 푸시하면 두 곳이 함께 새 판이 된다. 수업용은 GitHub Pages가 묶어 둔 파일을 그대로 내고, 공개용은 Cloudflare가 저장소를 받아 그 자리에서 묶는다.
- 두 판을 가르는 방법은 둘이다.
  - `inClassroom`(`build.cjs`가 묶을 때 넣는 값): `if (inClassroom)` 뒤의 코드는 공개용 결과물에서 통째로 빠진다.
  - `//#public` … `//#end`(줄 첫머리에 적는 표시): 이 사이의 줄은 수업용을 묶을 때 글자째 지워진다. **공개용에서 달라지는 것은 모두 이 안에 적고, 바깥 줄은 고치지 않는다.** 그러면 수업용 결과물이 한 글자도 안 바뀐다(`node build.cjs --check`가 '수업용 파일 ✓'). 표시를 겹쳐 쓰거나 `//#end`를 빠뜨리면 묶기가 멈추고, 수업용 결과물에 '우쿨랩'이 있어도 멈춘다.
- 공개용 결과물에는 `build.cjs`의 `buildPublic()`에 적은 것만 들어간다. 저장소의 다른 학습지, `classroom.js`, 허브 주소는 들어갈 길이 없고, 그래도 들어가면 `check.cjs`가 배포를 멈춘다.

| 이 폴더의 파일 | 하는 일 |
|---|---|
| `site.cjs` | 공개 주소와, 탭·검색·메신저 미리보기에 나오는 제목과 소개 |
| `app/home.js` | 공개용 첫 화면(줄을 쓸면 〈작은 별〉이 한 음씩) |
| `app/feedback.js` | 의견 보내기. 만든 사람의 구글 폼으로 보낸다. 폼을 바꾸면 이 파일의 주소·칸 번호와 `_headers`의 주소를 함께 바꾼다 |
| `app/share.js` · `app/qrcode.js` | 공유 창과 QR 만들기. QR은 지금 열린 주소로 그 기기에서 만든다 |
| `app/film.js` | 15초 소개 영상. 처음 온 사람에게 '영상 보기'와 '바로 시작하기' 가운데 한 번 고르게 한다(다시 보려면 브라우저에서 이 사이트의 저장 자료를 지운다). 누르기 전에는 영상을 받지 않는다. 누르면 통째로 받아 기기 안에서 튼다(Cloudflare Pages는 파일을 토막 내어 주지 못해, 주소를 바로 틀면 사파리에서 막힐 수 있다) |
| `film/` | 소개 영상 네 파일: `film.mp4`(1080p, 큰 화면) · `film-s.mp4`(720p, 휴대폰·느린 망) · `film.jpg`(첫 장면) · `film-s.jpg`(첫 화면 구석에 놓이는 장면). 이름이 `ukelab-15s`로 시작하는 큰 원본은 만든 PC에만 있고 저장소에 안 올린다. 다시 뽑을 때: H.264 High 60fps·yuv420p·bt709·faststart, 큰 것 crf 26에 `-level:v 4.2`·`ref=4`(옛 태블릿도 풀게), 작은 것 crf 25 |
| `pic/` | 탭 아이콘과 메신저 미리보기 그림. 진짜 첫 화면을 찍은 것이라, 첫 화면의 문구나 악기 자리를 바꾸면 다시 찍는다(1200×630, 10~300KB) |
| `fonts/` | 공개용 글꼴과 들어 있는 글자 목록(`chars.txt`) |
| `_headers` | 보안 규칙과 보관 기간(Cloudflare가 읽음) |
| `404.html` · `info.html` · `licenses.txt` | 없는 주소 화면 · 이용 안내와 개인정보 · 쓰인 공개 자료 |
| `extra.css` | 공개용에만 더하는 모양. `src/css/main.css`는 수업용과 함께 쓰므로 공개용 때문에 고치지 않는다 |
| `plain.css` | `404.html`과 `info.html`이 함께 쓰는 모양 |
| `check.cjs` | 배포 전 검사. 걸리면 자동 배포가 멈추고 예전 판이 그대로 남는다 |
| `live.cjs` | 배포 뒤 점검. 올라간 파일을 하나씩 받아 `dist/`와 견준다 |

## 2. 고치고 올리기

1. `ukulele/src/`를 고친다. 공개용에만 필요한 것은 `ukelab/`에 두거나 `//#public` … `//#end`로 감싼다(1절).
   **화면 글을 고쳤으면** `python fonts/build.py --public`으로 공개용 글꼴도 다시 만든다(fonttools·brotli 필요). 빠진 글자가 있으면 `build:public`의 검사가 멈추고 알려 준다.
2. `ukulele` 폴더에서 차례로:

   ```powershell
   npm ci
   npm run build
   npm run build:public
   ```

   `npm ci`는 처음 한 번만. `build`는 수업용 파일, `build:public`은 공개용 `dist/`를 만들고 검사한다.
3. 커밋하고 `main`에 푸시한다. **수업용 묶음(`index.html` 등)도 함께 커밋해야 한다.** 빠뜨리면 공개용 배포가 "수업용 파일이 src/보다 예전 것이에요"라며 멈춘다(두 판이 어긋나지 않게 일부러 그렇게 했다).
4. 1분쯤 뒤 확인한다(커밋을 적으면 그 커밋이 올라올 때까지 기다린다):

   ```powershell
   node ukelab/live.cjs https://uke-lab.pages.dev/ <커밋 앞 12자>
   ```

공개용을 이 PC에서 보려면 `ukulele` 폴더에서 `npx wrangler pages dev dist`(다른 폴더에서 돌리면 이 PC의 대략 위치가 든 `.wrangler/` 폴더가 거기 생긴다. 저장소에 올리지 않는다). 다시 묶은 뒤에는 이 서버를 껐다 켠다(`_headers`를 켤 때 한 번만 읽어서, 안 그러면 새 코드가 막힌 것처럼 보인다).

## 3. Cloudflare Pages 설정값

들어가는 길: Cloudflare 대시보드 → **Workers & Pages** → **Create application** → 화면 **맨 아래**의 Pages 링크(`Get started` 또는 `Continue to Pages`) → **Import an existing Git repository** → GitHub 승인 → 저장소 고르기 → **Begin setup**. GitHub 승인은 화면이 둘이다: 먼저 **Authorize**, 돌아와서 **Connect GitHub**를 다시 누르면 **Install & Authorize**. 둘째 화면은 처음에 `All repositories`가 골라져 있으니 꼭 **Only select repositories**로 바꾼다. 맨 아래 링크가 아니라 첫 화면에서 저장소를 고르면 Workers로 만들어져 아래 값이 맞지 않는다. 표의 마지막 두 줄(`Settings →`)은 프로젝트가 만들어진 뒤에 넣는다.

| 칸 | 값 |
|---|---|
| Project name | `uke-lab` (주소가 됨. 만든 뒤 Settings의 Rename은 대시보드 안의 이름만 바꾸고 주소는 그대로다) |
| Git repository | `classroom-hub` (GitHub 앱 권한은 **Only select repositories**로 이 저장소만) |
| Production branch | `main` |
| Framework preset | None |
| Build command | `cd ukulele && npm ci && npm run build:public` |
| Build output directory | `ukulele/dist` |
| Root directory | 비움 |
| Environment variables | 없음(비밀값을 쓰지 않는다) |
| Settings → Build → Branch control | None (Disable automatic branch deployments), 운영 브랜치 자동 배포는 켬 |
| Settings → Build → Build watch paths | Include `ukulele/*`, `qr-dock.js` / Exclude 비움 |

- 감시 경로 덕분에 다른 학습지만 고친 푸시는 공개용을 다시 묶지 않는다(무료 빌드 횟수를 아낀다).
- `functions/` 폴더나 `_worker.js`를 넣지 않는다. 넣으면 정적 요청 무제한이 아니라 하루 10만 번 한도로 바뀐다.
- **방문 집계(Web Analytics)**: 켜기는 `uke-lab` → **Metrics** → Web Analytics의 **Enable**. 켠 뒤의 **다음 배포**부터 Cloudflare가 화면에 집계 코드를 넣는다(저장소에는 코드도 토큰도 없다). 숫자는 대시보드의 **Web Analytics** → `uke-lab`. '방문'은 다른 사이트나 주소로 들어온 횟수이지 사람 수가 아니다. '페이지 조회'는 화면을 옮길 때마다 늘 수 있고, 주소의 `#` 뒤(코드·곡)는 가지 않는다. 켜기 전의 방문은 알 수 없다.
  - 집계 주소 두 개는 `_headers`에 열어 두었고 `check.cjs`가 그 둘뿐인지 본다. 켜졌는지는 `live.cjs`의 마지막 줄 '방문 집계'로 안다. 그만두려면 대시보드에서 끄고, `_headers`·`check.cjs`·`info.html`의 집계 이야기도 뺀다.
- 새 프로젝트는 대시보드에서 만든다. Git 연결로 만든 프로젝트와 직접 올리기(Direct Upload)는 서로 바꿀 수 없다.

## 4. 되돌리기(롤백)

급할 때(1분 안): Cloudflare → Workers & Pages → `uke-lab` → Deployments → 되돌릴 배포의 `⋯` → **Rollback to this deployment** → **Roll back**. 2026-12-25에 해 보니 3초 만에 바뀌었다.

- 되돌려도 저장소는 그대로다. 다음 푸시가 다시 최신 `main`을 올리므로, **잘못된 커밋은 Git에서도 되돌린다**(`git revert <커밋>` 뒤 푸시).
- 배포는 30일 동안 남고, 최근 100개와 지금 쓰는 것은 계속 남는다. 지워진 배포로는 못 돌아간다.
- 수업용(GitHub Pages)은 롤백 단추가 없다. `git revert`로 되돌린다.
- 되돌아갔는지는 `https://uke-lab.pages.dev/version.txt`를 열어 커밋 앞자리로 확인한다(또는 `node ukelab/live.cjs https://uke-lab.pages.dev/ <커밋 앞 12자>`).
- 나가면 안 될 것이 올라갔을 때는 새 배포만으로 부족하다. 배포마다 따로 주소가 남으므로 **그 배포를 지운다.** 그래도 원래 주소에서 최대 일주일 동안 옛 파일이 나올 수 있으니 그 파일 주소를 그대로 열어 확인하고, 이미 공개된 것으로 여겨 비밀값은 새로 발급받는다.

## 5. 무료로 되는 범위(2026-12-25 공식 문서 확인)

| 항목 | 무료 한도 | 지금 |
|---|---|---|
| 방문·전송량 | 정적 파일은 한도 없음(망에 큰 부담을 주면 잠시 제한할 수 있다는 약관은 있음) | 처음 여는 사람 한 명이 약 1.6MB. 소개 영상은 누른 사람만 2.6MB(휴대폰) 또는 4.1MB(큰 화면)를 더 받는다 |
| 빌드 | 한 달 500번, 한 번에 하나, 20분 안 | 한 번에 30초 |
| 파일 수·크기 | 2만 개, 하나에 25MiB | 47개, 가장 큰 것 4.1MB(소개 영상) |
| 프로젝트 | 계정에 100개 | 1개 |

걸릴 수 있는 곳:

- **유튜브**: 영상 37편은 유튜브에서 온다. 학교 망이 유튜브를 막으면 영상만 안 나온다(악기·조율·리듬·곡 악보는 된다).
- **`pages.dev` 주소**: Cloudflare가 이름을 바꿀 권리를 갖고 있고, 일부 보안 필터가 `pages.dev`를 의심한다. 교육청에 따라 막힐 수 있어 학교에서 한 번 열어 봐야 한다.
- **학교 와이파이**: 30명이 한꺼번에 처음 열면 약 48MB, 소개 영상까지 함께 누르면 80~120MB가 더해진다(칠판으로 한 번 함께 보는 편이 낫다). 두 번째부터는 기기에 남은 것을 쓴다.
- **드문 500 오류**: 다른 사람의 `pages.dev` 사이트 몇 곳에서 서울로 접속할 때만 일부 파일이 500으로 나오는 것을 봤다. 배포 뒤와 학기 초에 `live.cjs`를 한국에서 돌려 본다.

## 6. 자기 도메인을 붙일 때(나중)

- 한국에서 `*.pages.dev`는 서울에서 응답했지만(국내 통신사 30곳 측정), Cloudflare **프록시(주황 구름)** 를 거치는 일반 도메인은 일본·홍콩·미국으로 돌아갔다. 먼저 `uke-lab` → **Custom domains → Set up a custom domain**에 도메인을 등록하고(이것 없이 CNAME만 만들면 522 오류), `uke-lab.pages.dev`를 가리키는 CNAME을 **DNS only(회색 구름)** 로 둔 뒤, 새 주소 뒤에 `/cdn-cgi/trace`를 붙여 `colo=ICN`인지 본다.
- `site.cjs`의 `url`을 바꿔 푸시하면 메신저 미리보기와 검색용 대표 주소가 바뀐다. 공유 창의 QR은 지금 열린 주소로 만들므로 고칠 것이 없다. 인쇄한 QR은 옛 주소이므로 `pages.dev` 주소도 살려 둔다.

## 7. 비공개 저장소로 옮길 때(나중)

**`classroom-hub`를 비공개로 바꾸면 안 된다.** GitHub 무료 요금제에서는 수업용 GitHub Pages가 모두 꺼진다. 대신:

1. 비공개 저장소를 새로 만들어 `ukulele/`와 `qr-dock.js`를 옮긴다(공개용은 `classroom.js`가 없어도 묶인다. 있으면 허브 주소가 새는지 검사할 때만 읽는다).
2. GitHub의 `Cloudflare Workers and Pages` 앱에 새 저장소 권한을 준다.
3. Cloudflare → `uke-lab` → Settings → Build → Git repository → Disconnect → 새 저장소로 Connect(운영 브랜치와 빌드 설정을 다시 확인). 프로젝트를 지우지 않으므로 주소가 그대로일 것으로 보이지만 해 보지는 않았다.
4. 이미 공개 저장소에 올라간 코드와 기록은 그대로 공개로 남는다. 앞으로 새로 쓰는 것만 비공개가 된다.

## 8. 지킬 것

- `Referrer-Policy`를 `no-referrer`나 `same-origin`으로 바꾸지 않는다. 유튜브 재생이 막힌다(오류 153).
- 화면 안에 `<script>`를 손으로 더하거나 Cloudflare의 Rocket Loader 같은 자동 삽입을 켜지 않는다. 지문이 없는 코드는 브라우저가 돌리지 않는다.
- 저작권이 있는 노래 가사(〈멋쟁이 토마토〉, 윤석중 〈비행기〉 등)를 넣지 않는다. 멜로디 악보는 저작권이 끝난 12곡뿐이고, 요즘 곡은 유튜브 영상으로만 잇는다.
- 새 외부 자료를 쓰면 `licenses.txt`에 적고, 새 바깥 주소는 `_headers`와 `check.cjs`의 `HOSTS`에 함께 더한다.
- 다른 사이트 안에 끼워 넣기(iframe)는 막아 두었다(`frame-ancestors 'self'`). 열어 달라는 요청이 많으면 그때 정한다.
