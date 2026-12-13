# 수업·평가 관리 허브 만드는 법 (AI에게 주는 안내문)

> 이 글 전체를 쓰고 계신 AI(ChatGPT, Gemini, Claude 등)에 붙여 넣으세요.
> AI가 한 단계씩 안내해 줍니다. 설치는 휴대폰보다 컴퓨터에서 하는 것이 편합니다.

---

## AI에게: 이렇게 도와 주세요

당신은 지금부터 중학교 교사의 설치를 돕는 안내자입니다. 이 선생님은 개발자가 아닙니다.

- 한 번에 **한 단계만** 안내하고, 선생님이 "했어요"라고 하면 다음 단계로 넘어가세요.
- 쉬운 말로, 어느 메뉴의 어느 버튼을 누르는지까지 알려 주세요.
- 허브 코드(`Code.gs`)와 연결 파일(`classroom.js`)은 **새로 짜지 마세요.** 허브 코드는 아래 주소의 공개 코드를, 연결 파일은 이 글 2부에 들어 있는 핵심판을 그대로 쓰게 안내하세요.
- 연결 파일을 인터넷에서 찾아 불러오게 하지 마세요. 만든 사람의 사이트에 있는 `classroom.js`는 만든 사람의 허브에 묶여 있어서, 그것을 쓰면 학생 기록이 **다른 선생님의 시트로** 갑니다. 반드시 2부의 핵심판을 선생님 학습지 옆에 파일로 두고, 그 안에 선생님의 허브 주소를 넣게 하세요.
- 막히면 화면에 보이는 글자를 그대로 알려 달라고 하세요.
- 안내를 시작하기 전에 아래 「허브 코드」의 주소를 열어 직접 읽어 보세요. 링크를 열 수 없으면 추측하지 말고, 선생님께 그 주소를 열어 내용을 붙여 넣어 달라고 하세요. 연결 파일은 이 글 안에 전부 들어 있어 링크가 필요 없습니다.
- 시작할 때 먼저 물어보세요: "허브에 연결할 웹 학습지가 이미 있나요, 아니면 학습지부터 만들어야 하나요?"

## 허브 코드

교실에서 실제로 쓰고 있는 허브 코드입니다. 글자만 나오는 주소라 그대로 열어 읽을 수 있습니다.

- 주소: https://raw.githubusercontent.com/dallalan2277-lab/classroom-hub/main/hub/Code.gs
- 볼 곳: 맨 위 설정(`ALERT_EMAIL`, `DASH_SHEETS`), `setup`, `showDashboardLink`, `doGet`, `doPost`
- 이 코드는 붙여 넣은 사람의 구글 시트에만 기록합니다. 그대로 붙여 넣어도 만든 사람 쪽으로 가는 것은 없습니다.
- `DASH_SHEETS`와 `EXAM_WORKSHEETS`에는 만든 사람의 학습지 이름이 들어 있습니다. `DASH_SHEETS`는 2부에서 선생님 것으로 바꾸고, `EXAM_WORKSHEETS`(시험 채점용, 비공개 정답 파일이 따로 필요함)는 건드리지 않아도 됩니다.

## 무엇을 만드나요

학생의 학습 활동부터 평가 결과까지 구글 시트 하나로 모으는 허브입니다.

- 학생 접속 및 참여 관리: 누가 시작했고 지금 하고 있는지 현황판에 보입니다.
- 화면 이탈 감지 및 알림: 다른 탭이나 다른 앱으로 가면 기록되고 선생님에게 보입니다.
- 학습지·평가 결과 수집: 제출한 점수와 답이 시트에 쌓입니다.
- 자동 채점 및 성적 처리: 학습지가 채점한 점수를 함께 받습니다. (정답을 숨겨야 하는 시험은 허브에서 채점하는 방식도 있지만, 비공개 정답 파일이 따로 필요합니다.)

```
학생 학습지(웹 페이지) ──신호──▶ 허브(구글 Apps Script) ──▶ 선생님 구글 시트
      └ classroom.js 연결                               └ 선생님 현황판(10초마다 새로 고침)
```

- 보내는 신호는 시작, 자리 비움, 복귀, 제출 네 가지입니다.
- **막는 기능이 아니라 알려 주는 기능**입니다. 다른 앱에서 무엇을 했는지는 알 수 없습니다.
- 학생 정보는 선생님 본인의 구글 시트에만 저장됩니다.

## 준비물

- 구글 계정 (학교 계정에서 배포가 막히면 개인 계정을 쓰세요)
- 컴퓨터와 크롬 브라우저
- 허브 코드(위 「허브 코드」의 주소)와 연결 파일(2부에 들어 있는 핵심판)
- 돈은 들지 않습니다. 유료 AI가 아니어도 됩니다.

## 1부. 허브 설치 (처음 한 번, 10분쯤)

1. 구글 드라이브에서 새 구글 시트를 만듭니다. 이름 예: `학습지 허브`
2. 시트 메뉴에서 **확장 프로그램 → Apps Script**를 엽니다.
3. 편집기에 원래 있던 내용을 모두 지웁니다. 위의 허브 코드 주소를 새 탭에서 열어 전체 선택(Ctrl+A), 복사(Ctrl+C)한 뒤 편집기에 붙여 넣고 저장(Ctrl+S)합니다.
4. 왼쪽 톱니바퀴(프로젝트 설정)에서 시간대를 **(GMT+09:00) 서울**로 바꿉니다.
5. 편집기로 돌아와 위쪽 함수 목록에서 **setup**을 고르고 **실행**을 누릅니다. 권한을 묻는 창이 나오면 본인 계정을 고르고 허용합니다. ("확인되지 않은 앱"이라고 나오면 **고급 → (프로젝트 이름)(으)로 이동**을 누릅니다. 본인이 만든 것이라 괜찮습니다.)
6. 오른쪽 위 **배포 → 새 배포**를 누릅니다. 유형은 **웹 앱**, 실행은 **나**, 액세스 권한은 **모든 사용자**로 하고 배포합니다. 나온 **웹 앱 URL**(`/exec`로 끝남)을 메모장에 복사해 둡니다. 이것이 **내 허브 주소**입니다.
7. 함수 목록에서 **showDashboardLink**를 골라 실행합니다. 아래 실행 로그에 나온 주소가 **선생님 현황판 주소**입니다. 즐겨찾기해 두세요.

주의할 점

- 현황판 주소에는 비밀 키가 들어 있습니다. 학생에게 보여 주지 마세요. 새어 나갔다면 `resetDashboardKey`를 실행하면 예전 주소가 막힙니다.
- 나중에 허브 코드를 고칠 때는 **배포 → 배포 관리 → 연필 → 버전: 새 버전**으로 배포합니다. "새 배포"를 또 누르면 주소가 바뀌어 학습지가 모두 끊깁니다.

## 2부. 학습지에 연결하기

### 2-1. 연결 파일 만들기

아래 코드를 전부 복사해 `classroom.js`라는 이름의 파일로 저장하고, 학습지 HTML과 **같은 폴더**에 둡니다.
그리고 위쪽의 `var HUB_URL = '';` 따옴표 안에 1부 6번에서 복사한 **내 허브 주소**를 넣습니다.

- 허브 주소를 넣지 않으면 '연습 모드'로 열립니다. 화면은 똑같이 동작하지만 아무 데도 보내지 않고, 왼쪽 아래 이름표에 "연습 모드(허브 주소 없음)"라고 보입니다.
- 이 파일은 실제 교실에서 쓰는 연결 파일에서 꼭 필요한 부분만 추린 핵심판입니다. 허브와 주고받는 신호 모양은 같습니다.

```js
/*
 * classroom.js (핵심판) — 학습지를 내 허브에 연결하는 파일
 *
 * 쓰는 법
 *  1) 바로 아래 HUB_URL 따옴표 안에 내 허브 주소(/exec로 끝남)를 넣어요.
 *  2) 이 파일을 학습지 HTML과 같은 폴더에 classroom.js 라는 이름으로 둬요.
 *  3) 학습지 HTML의 <head> 안, 학습지 자체 코드보다 앞에 한 줄을 넣어요.
 *       <script src="classroom.js" data-ws="my-worksheet" data-title="현황판에 보일 제목"></script>
 *
 * 하는 일
 *  - 처음 열면 학년·반·번호·이름을 받아요(학번은 1학년 7반 12번 → 10712).
 *  - 다른 탭·앱으로 가면 '자리 비움'을, 돌아오면 '복귀'를 허브로 보내고 학생에게 경고를 보여 줘요.
 *  - 학습지가 Classroom.submit({...})을 부르면 점수와 답을 허브로 보내요.
 *  - 주소 뒤에 ?교사 를 붙여 열면 아무것도 묻지 않고 보내지도 않아요(선생님 미리 보기).
 *
 * 학습지 코드에서 쓰는 것
 *  Classroom.ready          : 학번·이름 입력이 끝나면 풀리는 Promise({num, name})
 *  Classroom.submit(result) : result = {score, total, wrong:[...], answers:{문항: '답'}}
 *                             → Promise<{ok, error?, offline?}>
 *  Classroom.student / .away / .online / .teacher / .switchStudent()
 *  document 이벤트 'classroom:away'(자리 비움 생김), 'classroom:switch'(학생 바뀜 → 학습지 기록 지우기)
 */
(function () {
  'use strict';

  var HUB_URL = '';      // ← 내 허브 주소(/exec로 끝남). 비워 두면 연습 모드(아무것도 보내지 않음)
  var MAX_CLASS = 9;     // 한 학년의 반 수(최대)
  var MAX_NO = 30;       // 한 반의 번호(최대). 현황판 자리표도 30번까지예요.

  var script = document.currentScript || document.querySelector('script[data-ws]');
  var WS = (script && script.getAttribute('data-ws') || '').trim();
  var TITLE = (script && script.getAttribute('data-title') || document.title || '').trim().slice(0, 60);
  var HUB = (script && script.getAttribute('data-hub')) || HUB_URL;
  if (!/^[a-z0-9-]{1,40}$/.test(WS)) { console.error('[classroom] data-ws는 영문 소문자·숫자·하이픈 40자 이내여야 해요:', WS); return; }

  var TEACHER = false;
  try { var q = new URLSearchParams(location.search); TEACHER = q.has('교사') || q.has('teacher'); } catch (e) {}
  // 허브 주소가 있어야 실제로 보내요. (http://localhost 는 내 컴퓨터에서 시험할 때만)
  var ONLINE = !TEACHER && (/^https:\/\/\S+$/.test(HUB) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(HUB));
  var KEY = 'classroom:' + WS;

  // ---- 이 기기에 저장해 두는 것 ------------------------------------------------
  var S = {num: '', name: '', sid: '', day: '', away: 0, awayAt: 0, startAt: 0, attempt: 0, queue: []};
  if (!TEACHER) try {
    var old = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (old && typeof old === 'object') for (var k in S) if (k in old) S[k] = old[k];
  } catch (e) {}
  if (!Array.isArray(S.queue)) S.queue = [];
  function save() { if (!TEACHER) try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }

  // ---- 허브로 보내기 -----------------------------------------------------------
  // 허브가 받는 모양: {v, ws, title, type(start·away·back·submit), sid, num, name, t(ISO 시각), away, data}
  function body(type, data) {
    return JSON.stringify({v: 1, ws: WS, title: TITLE, type: type, sid: S.sid, num: S.num, name: S.name,
      t: new Date().toISOString(), away: S.away, data: data || {}});
  }
  // Content-Type을 text/plain으로 보내야 Apps Script가 사전 확인(CORS preflight) 없이 받아요.
  function post(text) {
    return fetch(HUB, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: text})
      .then(function (r) { return r.json(); });
  }
  // 시작·자리 비움·복귀는 대기열에 넣고 앞에서부터 하나씩 보내요(순서가 뒤바뀌지 않게).
  // 실패하면 대기열에 남겨 두었다가 15초 뒤에 다시 보내요. 같은 신호가 두 번 가도 허브가 한 번만 기록해요.
  var sending = false, retry = null;
  function flush() {
    if (sending || !ONLINE || !S.queue.length || document.hidden) return;
    sending = true;
    var item = S.queue[0];
    var done = function (r) {
      sending = false;
      if (r && (r.ok || r.error && !/잠시 후/.test(r.error))) {   // 받았거나, 다시 보내도 소용없는 거절
        if (!r.ok) console.warn('[classroom]', r.error);
        var i = S.queue.indexOf(item); if (i >= 0) S.queue.splice(i, 1);
        save(); flush();
      } else { clearTimeout(retry); retry = setTimeout(flush, 15000); }
    };
    post(item).then(done, function () { done(null); });
  }
  function send(type, data) {
    if (!ONLINE) return;
    var text = body(type, data);
    S.queue.push(text); if (S.queue.length > 30) S.queue.shift();
    save();
    // 화면이 가려지는 순간에는 sendBeacon으로 먼저 보내요(페이지가 숨겨져도 끝까지 보내짐).
    if (document.hidden) try { navigator.sendBeacon(HUB, new Blob([text], {type: 'text/plain;charset=utf-8'})); } catch (e) {}
    flush();
  }
  window.addEventListener('online', flush);

  // ---- 화면(입력 창·경고 창·이름표) ----------------------------------------------
  var style = document.createElement('style');
  style.textContent =
    '.cr-veil{position:fixed;inset:0;z-index:2147483000;background:rgba(20,28,24,.55);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.cr-card{background:#fff;color:#1f2a24;border-radius:14px;max-width:360px;width:100%;padding:24px 22px;line-height:1.6;box-shadow:0 18px 50px rgba(0,0,0,.25)}' +
    '.cr-card h2{margin:0 0 6px;font-size:19px}.cr-card p{margin:0 0 12px;font-size:14px;color:#55615a}' +
    '.cr-card label{display:block;font-size:13px;font-weight:700;margin:10px 0 4px}' +
    '.cr-row{display:flex;gap:8px}' +
    '.cr-card select,.cr-card input{flex:1;min-width:0;width:100%;box-sizing:border-box;font-size:16px;padding:10px 8px;border:1px solid #c9d1cb;border-radius:8px;background:#fff;color:#1f2a24}' +
    '.cr-card button{margin-top:16px;width:100%;font-size:16px;font-weight:700;padding:12px;border:0;border-radius:10px;background:#244b3a;color:#fff;cursor:pointer}' +
    '.cr-card .cr-err{color:#b3261e;min-height:1em;margin:8px 0 0}.cr-warn h2{color:#b3261e}' +
    '.cr-chip{position:fixed;left:12px;bottom:12px;z-index:2147482999;background:#fff;border:1px solid #d5dbd6;border-radius:999px;padding:6px 12px;font-size:12px;color:#33413a;cursor:pointer}' +
    '.cr-chip.cr-off{background:#fff4d6;border-color:#e0b23c;color:#5a4300}' +
    '@media print{.cr-chip,.cr-veil{display:none!important}}';
  (document.head || document.documentElement).appendChild(style);
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  var chip;
  function renderChip() {
    if (!chip) {
      chip = el('button', 'cr-chip'); chip.type = 'button';
      chip.addEventListener('click', function () {
        if (TEACHER) { if (confirm('교사 모드를 끄고 학생 화면으로 열까요?')) location.href = location.pathname; return; }
        if (confirm(S.num + ' ' + S.name + ' 학생이 아닌가요?\n확인을 누르면 이 기기의 학습 기록을 지우고 다시 입력해요.')) switchStudent();
      });
      document.body.appendChild(chip);
    }
    chip.className = 'cr-chip' + (ONLINE ? '' : ' cr-off');
    chip.textContent = TEACHER ? '교사 모드 · 기록 안 보냄 · 끄기'
      : S.num + ' ' + S.name + ' · 자리 비움 ' + S.away + '회' + (ONLINE ? '' : ' · 연습 모드(허브 주소 없음)');
  }
  // 다른 학생으로 바꿔요. 학습지는 'classroom:switch' 이벤트를 받아 자기 기록을 지워요.
  function switchStudent() {
    try { document.dispatchEvent(new CustomEvent('classroom:switch')); } catch (e) {}
    S.num = ''; S.name = ''; S.sid = ''; S.away = 0; S.awayAt = 0; S.attempt = 0; save(); location.reload();
  }

  function loginDialog(done) {
    var veil = el('div', 'cr-veil'), card = el('form', 'cr-card');
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true');
    card.appendChild(el('h2', null, TITLE || '학습지'));
    card.appendChild(el('p', null, ONLINE ? '학년·반·번호를 고르고 이름을 쓰면 시작해요. 학습 기록과 화면 이탈이 선생님께 전달돼요.'
      : '학년·반·번호를 고르고 이름을 쓰면 시작해요. (연습 모드: 허브 주소가 없어 선생님께 전송되지 않아요)'));
    var pre = /^([1-3])(\d\d)(\d\d)$/.exec(S.num) || [];
    function pick(max, unit, label, val) {
      var s = el('select'); s.setAttribute('aria-label', label);
      var o = el('option', null, label); o.value = ''; s.appendChild(o);
      for (var n = 1; n <= max; n++) { var op = el('option', null, n + unit); op.value = String(n); s.appendChild(op); }
      if (val) s.value = String(Number(val));
      return s;
    }
    var sg = pick(3, '학년', '학년', pre[1]), sc = pick(MAX_CLASS, '반', '반', pre[2]), sn = pick(MAX_NO, '번', '번호', pre[3]);
    var row = el('div', 'cr-row'); [sg, sc, sn].forEach(function (s) { row.appendChild(s); });
    var l2 = el('label', null, '이름'), name = el('input'); name.id = 'crName'; l2.htmlFor = 'crName';
    name.autocomplete = 'off'; name.maxLength = 20; name.value = S.name;
    var err = el('p', 'cr-err'); err.setAttribute('role', 'alert');
    var btn = el('button', null, '시작하기'); btn.type = 'submit';
    [el('label', null, '학번'), row, l2, name, err, btn].forEach(function (n) { card.appendChild(n); });
    card.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var miss = !sg.value ? sg : !sc.value ? sc : !sn.value ? sn : null;
      if (miss) { err.textContent = '학년·반·번호를 모두 골라 주세요.'; miss.focus(); return; }
      if (!name.value.trim()) { err.textContent = '이름을 써 주세요.'; name.focus(); return; }
      S.num = sg.value + ('0' + sc.value).slice(-2) + ('0' + sn.value).slice(-2);
      S.name = name.value.trim(); S.sid = newId(); S.day = today();
      S.away = 0; S.awayAt = 0; S.attempt = 0; S.startAt = Date.now(); save();
      veil.remove(); done();
    });
    veil.appendChild(card); document.body.appendChild(veil);
  }

  // ---- 자리 비움 감지 ------------------------------------------------------------
  // S.awayAt: 자리를 비운 시각. 복귀를 보내기 전에는 다음 자리 비움을 새로 세지 않아요.
  var tracking = false, warn = null, blurTimer = null, leaving = false;
  function warnText() {
    return '지금까지 자리 비움 ' + S.away + '회가 기록되었어요' + (ONLINE ? ' (선생님께 전송됨)' : '') + '. 학습을 마칠 때까지 이 화면에 머물러 주세요.';
  }
  function showWarn() {
    if (warn) { warn.textContent = warnText(); return; }
    var veil = el('div', 'cr-veil'), card = el('div', 'cr-card cr-warn');
    card.setAttribute('role', 'alertdialog'); card.setAttribute('aria-modal', 'true');
    card.appendChild(el('h2', null, '학습지 화면을 벗어났어요'));
    warn = el('p', null, warnText()); card.appendChild(warn);
    var btn = el('button', null, '학습지로 돌아가기'); btn.type = 'button';
    btn.addEventListener('click', function () { veil.remove(); warn = null; markBack(); });
    card.appendChild(btn); veil.appendChild(card); document.body.appendChild(veil);
  }
  function markAway(reason) {          // reason: 'hidden'(다른 탭·앱) 또는 'blur'(창 밖을 누름)
    if (!tracking || S.awayAt) return;
    S.away++; S.awayAt = Date.now(); save(); renderChip();
    try { document.dispatchEvent(new CustomEvent('classroom:away', {detail: {away: S.away}})); } catch (e) {}
    send('away', {reason: reason});
    showWarn();
  }
  function markBack() {
    if (!tracking || !S.awayAt) return;
    var sec = Math.max(0, Math.round((Date.now() - S.awayAt) / 1000));
    S.awayAt = 0; save();
    send('back', {seconds: sec});
  }
  function backIfFocused() { if (!document.hidden && document.hasFocus()) markBack(); }
  // 새로고침·페이지 닫기는 자리 비움으로 세지 않아요.
  window.addEventListener('pagehide', function () { leaving = true; });
  window.addEventListener('beforeunload', function () { leaving = true; });
  window.addEventListener('pageshow', function () { leaving = false; });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (!leaving) markAway('hidden'); return; }
    flush(); backIfFocused(); setTimeout(backIfFocused, 700);
  });
  // 창이 보이는 채로 초점만 3초 넘게 잃으면(옆 창을 누름) 자리 비움. 학습지 안의 영상(iframe)을 누른 것은 아니에요.
  window.addEventListener('blur', function () {
    clearTimeout(blurTimer);
    blurTimer = setTimeout(function () {
      var a = document.activeElement;
      if (leaving || a && a.tagName === 'IFRAME') return;
      if (!document.hasFocus() && !document.hidden) markAway('blur');
    }, 3000);
  });
  window.addEventListener('focus', function () { clearTimeout(blurTimer); backIfFocused(); });
  ['pointerdown', 'keydown'].forEach(function (t) {
    window.addEventListener(t, function () { if (!document.hidden) markBack(); }, {capture: true, passive: true});
  });

  // ---- 학습지가 쓰는 것 -----------------------------------------------------------
  var resolveReady;
  window.Classroom = {
    ws: WS, online: ONLINE, teacher: TEACHER,
    ready: new Promise(function (r) { resolveReady = r; }),
    get student() { return S.num ? {num: S.num, name: S.name} : null; },
    get away() { return S.away; },
    switchStudent: switchStudent,
    submit: function (result) {
      result = result || {};
      if (TEACHER) return Promise.resolve({ok: true, offline: true, teacher: true});
      if (!tracking) return Promise.resolve({ok: false, error: '학번과 이름을 먼저 확인해 주세요.'});
      var answers = {};
      Object.keys(result.answers || {}).slice(0, 200).forEach(function (key) {
        answers[String(key).slice(0, 40)] = String(result.answers[key] == null ? '' : result.answers[key]).slice(0, 2000);
      });
      var data = {
        score: Math.max(0, Math.round(Number(result.score) || 0)),
        total: Math.max(0, Math.round(Number(result.total) || 0)),
        minutes: Math.max(0, Math.round((Date.now() - (S.startAt || Date.now())) / 60000)),
        attempt: S.attempt + 1,
        wrong: (result.wrong || []).slice(0, 100).map(function (w) { return String(w).slice(0, 100); }),
        answers: answers
      };
      if (data.score > data.total) data.total = data.score;
      if (!ONLINE) { S.attempt = data.attempt; save(); return Promise.resolve({ok: true, offline: true}); }
      return post(body('submit', data)).then(function (r) {
        if (r && r.ok) { S.attempt = data.attempt; save(); return {ok: true}; }
        return {ok: false, error: (r && r.error) || '전송에 실패했어요. 잠시 후 다시 눌러 주세요.'};
      }).catch(function () { return {ok: false, error: '인터넷 연결을 확인하고 다시 눌러 주세요.'}; });
    }
  };

  // ---- 시작 ------------------------------------------------------------------------
  function begin(isNew) {
    tracking = true; renderChip();
    if (isNew) send('start'); else { markBack(); flush(); }   // 자리를 비운 채 새로고침했다면 복귀로 알려요.
    resolveReady({num: S.num, name: S.name});
  }
  function boot() {
    if (TEACHER) { S.num = '00000'; S.name = '교사 모드'; renderChip(); resolveReady({num: S.num, name: S.name}); return; }
    // 같은 날 같은 기기에서 다시 열면 그대로 이어 가고, 날짜가 바뀌었으면 다시 물어요(공용 태블릿 대비).
    if (S.num && S.name && S.sid && S.day === today()) begin(false);
    else loginDialog(function () { begin(true); });
  }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
})();
```

### 2-2. 학습지에 한 줄 넣기

학습지 HTML의 `<head>` 안, 학습지 자체 코드보다 **앞에** 아래 한 줄을 넣습니다.

```html
<script src="classroom.js" data-ws="my-worksheet" data-title="현황판에 보일 제목"></script>
```

- `data-ws`: 학습지 구분 이름. 영문 소문자·숫자·하이픈만, 40자 이내. 학습지마다 다르게 짓습니다.
- `data-title`: 현황판에 보일 제목.

이 한 줄만으로 학번·이름 입력 창, 자리 비움 감지, 돌아왔을 때의 경고가 모두 동작합니다.

### 2-3. 점수와 답 보내기

점수나 답까지 받고 싶으면 학습지의 제출 버튼에서 `Classroom.submit`을 부릅니다. 아래는 그대로 열어 볼 수 있는 가장 작은 학습지입니다.

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>연결 시험 학습지</title>
<script src="classroom.js" data-ws="my-worksheet" data-title="연결 시험 학습지"></script>
</head>
<body>
<h1>연결 시험 학습지</h1>
<p>1번. 장구는 어떤 악기일까요?</p>
<label><input type="radio" name="q1" value="타악기"> 타악기</label>
<label><input type="radio" name="q1" value="현악기"> 현악기</label>
<p><button id="send">제출하기</button> <span id="msg"></span></p>
<script>
document.getElementById('send').addEventListener('click', function () {
  var picked = document.querySelector('input[name=q1]:checked');
  var answer = picked ? picked.value : '';
  var right = answer === '타악기';
  Classroom.submit({score: right ? 1 : 0, total: 1, wrong: right ? [] : ['1번'], answers: {'1번': answer}})
    .then(function (r) {
      document.getElementById('msg').textContent =
        !r.ok ? r.error : r.offline ? '연습 모드라 전송되지 않았어요.' : '제출했어요.';
    });
});
// 다른 학생으로 바꾸면(왼쪽 아래 이름표) 이 학습지에 저장해 둔 답을 지워요.
document.addEventListener('classroom:switch', function () { /* 저장해 둔 답이 있으면 여기서 지움 */ });
</script>
</body>
</html>
```

- `score`·`total`은 0 이상의 정수, `wrong`은 틀린 문항 이름 목록, `answers`는 문항 이름과 학생 답(글자)입니다.
- 학습지가 직접 채점해서 점수를 보내는 방식입니다. 정답이 학습지 코드 안에 들어 있다는 점을 선생님께 알려 주세요.

### 2-4. 현황판에 보이게 하기

허브 코드 위쪽의 `DASH_SHEETS` 목록을 내 학습지로 바꿉니다. (`data-ws`에 쓴 이름과 **글자 하나까지 똑같아야** 현황판에 보입니다.)

```js
const DASH_SHEETS = [
  ['my-worksheet', '현황판에 보일 제목']
];
```

바꾼 뒤에는 **배포 관리 → 새 버전**으로 다시 배포합니다.

## 3부. 학습지가 아직 없다면

- AI에게 "○○ 단원 웹 학습지를 HTML 파일 하나로 만들어 줘"라고 부탁한 뒤, 2부의 연결 파일과 한 줄을 넣어 달라고 하세요.
- 학습지는 `https://`로 시작하는 인터넷 주소로 열려야 합니다. 무료로 올릴 수 있는 곳 가운데 GitHub Pages를 썼습니다. 올릴 때 학습지 HTML과 `classroom.js`를 같은 폴더에 함께 올립니다. 올리는 방법도 AI에게 한 단계씩 물어보세요.

## 확인하기

1. 휴대폰으로 학습지 주소를 열고 학년·반·번호·이름을 넣습니다. 왼쪽 아래 이름표에 "연습 모드"라고 보이면 허브 주소가 아직 안 들어간 것입니다.
2. 다른 앱에 잠깐 갔다가 돌아옵니다. 경고 창이 뜨면 성공입니다.
3. 컴퓨터의 현황판에 방금 넣은 이름과 자리 비움 횟수가 보이는지 확인합니다. 구글 시트의 `기록` 탭에도 줄이 쌓입니다.
4. 선생님이 미리 볼 때는 주소 뒤에 `?교사`를 붙이면 기록이 남지 않습니다.

## 알아 둘 한계

- 다른 기기를 쓰는 것, 다른 앱에서 한 일은 알 수 없습니다.
- 기기와 브라우저에 따라 감지가 조금씩 다릅니다. 기록만으로 부정행위라고 단정하지 마세요.
- 핵심판은 화면을 둘로 나눠 쓰는 것(화면 분할·작은 창)은 잡지 못합니다. 다른 탭·다른 앱으로 가는 것과 창 밖을 누르는 것만 잡습니다.
- 학습지 주소가 공개되어 있어, 마음먹으면 기록을 꾸며 보낼 수 있습니다.

## 실제 사례

- 이 허브에 연결해 쓰고 있는 학습지 모음: https://dallalan2277-lab.github.io/classroom-hub/
