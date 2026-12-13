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
 *  - 화면 분할·팝업 창으로 학습지 창이 평소보다 많이 작아진 채 5초가 지나도 '자리 비움'으로 보내요.
 *  - 학습지가 Classroom.submit({...})을 부르면 점수와 답을 허브로 보내요.
 *  - 같은 날 다시 열면 이어 가고, 40분 넘게 쉬었다 열면 "본인이 맞나요?"를 물어요(공용 태블릿 대비).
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
  var IDLE_ASK = 40 * 60000;   // 이만큼 쉬었다 다시 열면 "본인이 맞나요?"를 물어요

  var script = document.currentScript || document.querySelector('script[data-ws]');
  var WS = (script && script.getAttribute('data-ws') || '').trim();
  var TITLE = (script && script.getAttribute('data-title') || document.title || '').trim().slice(0, 60);
  var HUB = ((script && script.getAttribute('data-hub')) || HUB_URL || '').trim();
  if (!/^[a-z0-9-]{1,40}$/.test(WS)) { console.error('[classroom] data-ws는 영문 소문자·숫자·하이픈 40자 이내여야 해요:', WS); return; }

  var TEACHER = false;
  try { var q = new URLSearchParams(location.search); TEACHER = q.has('교사') || q.has('teacher'); } catch (e) {}
  // 허브 주소가 있어야 실제로 보내요. (http://localhost 는 내 컴퓨터에서 시험할 때만)
  var ONLINE = !TEACHER && (/^https:\/\/\S+$/.test(HUB) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(HUB));
  var KEY = 'classroom:' + WS;

  // ---- 이 기기에 저장해 두는 것 ------------------------------------------------
  var S = {num: '', name: '', sid: '', day: '', seenAt: 0, away: 0, awayAt: 0, awayWhy: '', big: {}, startAt: 0, attempt: 0, queue: []};
  // 이전 버전에는 연결 여부가 없었어요. 모드가 다르거나 불명확하면 새로 로그인해요.
  var modeChanged = false;
  if (!TEACHER) try {
    var old = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (old && typeof old === 'object') {
      modeChanged = old.connected !== ONLINE;
      if (!modeChanged) {
        for (var k in S) if (k in old) S[k] = old[k];
      } else {
        // 실제 연결 때 전송을 기다리던 신호만 보존해요. 연습 기록은 보내지 않아요.
        S.queue = old.queue || [];
      }
    }
  } catch (e) {}
  S.connected = ONLINE;
  if (!Array.isArray(S.queue)) S.queue = [];
  if (!S.big || typeof S.big !== 'object') S.big = {};
  function save() { if (TEACHER) return; S.seenAt = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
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
    '.cr-card .cr-who{font-size:18px;font-weight:700;color:#1f2a24}.cr-card button.cr-sub{margin-top:8px;background:#fff;color:#244b3a;border:1px solid #c9d1cb}' +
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
        if (confirm('이 기기에서 ' + S.num + ' ' + S.name + ' 학생의 사용을 마칠까요?\n확인을 누르면 이름표와 이 학습지의 입력 내용을 지우고 처음 화면으로 돌아가요. 선생님께 보낸 기록은 남아요.')) switchStudent();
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
    S.num = ''; S.name = ''; S.sid = ''; S.away = 0; S.awayAt = 0; S.awayWhy = ''; S.attempt = 0; save(); location.reload();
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
      S.away = 0; S.awayAt = 0; S.awayWhy = ''; S.attempt = 0; S.startAt = Date.now(); save();
      veil.remove(); done();
    });
    veil.appendChild(card); document.body.appendChild(veil);
  }

  // 저장된 학생으로 다시 열 때 본인인지 물어요. 아니면 다른 학생으로 바꿔요.
  function confirmDialog(done) {
    var veil = el('div', 'cr-veil'), card = el('div', 'cr-card');
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true');
    card.appendChild(el('h2', null, TITLE || '학습지'));
    card.appendChild(el('p', null, '이 기기에 저장된 학생이에요. 본인이 맞나요?'));
    var m = /^([1-3])(\d\d)(\d\d)$/.exec(S.num);
    card.appendChild(el('p', 'cr-who', (m ? m[1] + '학년 ' + Number(m[2]) + '반 ' + Number(m[3]) + '번 ' : S.num + ' ') + S.name));
    var yes = el('button', null, '네, 저예요'); yes.type = 'button';
    var no = el('button', 'cr-sub', '아니에요 (다른 학생으로 시작)'); no.type = 'button';
    yes.addEventListener('click', function () { veil.remove(); done(); });
    no.addEventListener('click', function () { switchStudent(); });
    card.appendChild(yes); card.appendChild(no);
    veil.appendChild(card); document.body.appendChild(veil);
    setTimeout(function () { yes.focus(); }, 50);
  }

  // ---- 자리 비움 감지 ------------------------------------------------------------
  // S.awayAt: 자리를 비운 시각. 복귀를 보내기 전에는 다음 자리 비움을 새로 세지 않아요.
  var tracking = false, warn = null, warnClosedAt = 0, blurTimer = null, leaving = false;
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
    btn.addEventListener('click', function () { veil.remove(); warn = null; warnClosedAt = Date.now(); markBack(); });
    card.appendChild(btn); veil.appendChild(card); document.body.appendChild(veil);
  }
  function markAway(reason) {          // reason: 'hidden'(다른 탭·앱), 'blur'(창 밖을 누름), 'small'(화면 분할·작은 창)
    if (!tracking || S.awayAt) return;
    S.away++; S.awayAt = Date.now(); S.awayWhy = reason; save(); renderChip();
    try { document.dispatchEvent(new CustomEvent('classroom:away', {detail: {away: S.away}})); } catch (e) {}
    send('away', {reason: reason});
    showWarn();
  }
  // 창이 작아서 생긴 자리 비움은 창이 다시 커져야 복귀예요(작은 창을 만지는 것만으로는 아니에요).
  function markBack() {
    if (!tracking || !S.awayAt) return;
    if (isSmall()) {
      // 다른 앱을 거쳐 분할 화면으로 돌아왔으면 복귀가 아니라 같은 자리 비움을 '작은 창'으로 바꿔 알려요(횟수는 그대로).
      if (S.awayWhy !== 'small') { S.awayWhy = 'small'; save(); send('away', {reason: 'small'}); }
      return;
    }
    var sec = Math.max(0, Math.round((Date.now() - S.awayAt) / 1000));
    S.awayAt = 0; S.awayWhy = ''; save();
    send('back', {seconds: sec});
  }

  // ---- 창 크기 (화면 분할·팝업 창) -------------------------------------------------
  // 분할·팝업이 자리 잡은 뒤에는 브라우저가 아무 신호도 주지 않고 창 크기만 평소의 절반쯤으로 줄어요.
  // 그래서 화면 방향(가로·세로)마다 지금까지 본 가장 큰 창 넓이를 이 기기에 기억해 두고, 그 65% 미만이면 '작은 창'으로 봐요.
  // 키보드가 올라오거나 주소창이 숨고 나타나는 정도로는 걸리지 않아요. 처음부터 작은 창으로 열면 잡지 못해요.
  var SMALL_RATIO = 0.65, SMALL_WAIT = 5000, WARN_AGAIN = 30000, smallSince = 0;
  // 방향은 창 모양이 아니라 기기 화면 방향으로 봐요(위아래 분할 창은 가로로 넓적해서 창 모양으로는 헷갈려요).
  function orient() {
    var t = screen.orientation && screen.orientation.type;
    if (t) return /^portrait/.test(t) ? 'P' : 'L';
    if (typeof window.orientation === 'number') return Math.abs(window.orientation) === 90 ? 'L' : 'P';
    return screen.width > screen.height ? 'L' : 'P';
  }
  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  // 실제 화면 점 기준 넓이: 화면 배율을 바꿔도 같은 창이면 같은 값이에요.
  function area() { var d = window.devicePixelRatio || 1; return window.innerWidth * d * window.innerHeight * d; }
  function typing() { var a = document.activeElement; return !!(a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable)); }
  function isSmall() {
    var big = Number(S.big[orient()]) || 0, now = area();
    return big > 0 && now > 0 && now < big * SMALL_RATIO;
  }
  function sizeCheck() {
    // 숨김·전체 화면 영상·글자 입력(키보드) 중에는 재지 않아요.
    if (!tracking || document.hidden || isFull() || typing()) { smallSince = 0; return; }
    var o = orient(), now = area();
    if (now > (Number(S.big[o]) || 0)) { S.big[o] = now; save(); }
    if (!isSmall()) {
      smallSince = 0;
      if (S.awayAt && S.awayWhy === 'small') markBack();
      return;
    }
    if (S.awayAt && S.awayWhy === 'small') {
      // 작은 창인 채로 경고를 닫았으면 30초 뒤 경고를 다시 띄워요(횟수는 늘리지 않아요).
      if (!warn && Date.now() - warnClosedAt >= WARN_AGAIN) showWarn();
      return;
    }
    if (!smallSince) smallSince = Date.now();
    else if (Date.now() - smallSince >= SMALL_WAIT && !S.awayAt) markAway('small');
  }
  window.addEventListener('resize', function () { setTimeout(sizeCheck, 300); });
  setInterval(sizeCheck, 1000);
  function backIfFocused() { if (!document.hidden && document.hasFocus()) markBack(); }
  // 새로고침·페이지 닫기는 자리 비움으로 세지 않아요.
  window.addEventListener('pagehide', function () { leaving = true; save(); });   // 마지막으로 본 시각을 남겨요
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
    if (modeChanged) {
      document.dispatchEvent(new CustomEvent('classroom:switch'));
      save();
    }
    // 같은 날 같은 기기에서 다시 열면 그대로 이어 가고, 날짜가 바뀌었으면 다시 물어요(공용 태블릿 대비).
    // 같은 날이라도 40분 넘게 쉬었다 열면(다음 시간에 다른 학생이 쓰는 경우) 본인인지 먼저 물어요.
    if (S.num && S.name && S.sid && S.day === today()) {
      var last = S.seenAt || S.startAt || 0, now = Date.now();
      if (last && now - last < IDLE_ASK && last <= now + 60000) begin(false);
      else confirmDialog(function () { begin(false); });
    }
    else loginDialog(function () { begin(true); });
  }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
})();
