/* 사시사철 음악 축제 — 화면 · 저장 · 허브 제출
 * 수업 내용과 문항은 content.js에 두고, 학번·이름과 허브 연결은 classroom.js에 맡겨요.
 */
(function () {
  'use strict';
  var DATA = window.FESTIVAL;
  var V = DATA.V;
  var CH = DATA.CHAPTERS;
  var FESTS = DATA.FESTIVALS;
  var CR = window.Classroom || null;
  var TEACHER = !!(CR && CR.teacher);

  var KEY = 'music-festival-v2';
  var FS_KEY = 'music-festival-fs';
  var SIDE_KEY = 'music-festival-side';
  var TITLE = '사시사철 음악 축제';

  var PAGES = CH.map(function (c) { return { id: c.id, nav: c.title, ch: c }; });
  PAGES.push({ id: 'submit', nav: '제출' });

  var ALLQ = [];
  var QBY = {};
  var FESTBY = {};
  FESTS.forEach(function (f) { FESTBY[f.name] = f; });
  CH.forEach(function (c) {
    c.sheet = c.qs;
    c.qs.forEach(function (q) {
      QBY[q.id] = q;
      ALLQ.push(q);
    });
  });
  var GRADED = ALLQ.filter(function (q) { return q.ans !== undefined; });

  var view = document.getElementById('view');
  var nav = document.getElementById('nav');
  var sideProg = document.getElementById('sideProg');
  var stepRibbon = document.getElementById('stepRibbon');
  var root = document.documentElement;
  var body = document.body;

  var showAns = false;
  var sending = false;
  var lastPage = -1;
  var sheetOn = false;
  var classOn = false;
  var pendingRadio = null;
  var sheetObserver = null;
  var sheetVisible = false;
  var submitConfirm = false;

  var QSIG = ALLQ.map(function (q) { return q.id; }).join(',');
  var saveOk = true;
  var saveWarned = false;

  function fresh() { return { a: {}, guesses: {}, revealed: false, done: null, qs: QSIG }; }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && s.a && typeof s.a === 'object') {
        if (s.qs !== QSIG) {
          var a = {};
          ALLQ.forEach(function (q) {
            if (Object.prototype.hasOwnProperty.call(s.a, q.id)) a[q.id] = s.a[q.id];
          });
          return { a: a, guesses: s.guesses || {}, revealed: !!s.revealed, done: null, qs: QSIG };
        }
        if (!s.guesses) s.guesses = {};
        return s;
      }
    } catch (e) {}
    return fresh();
  }
  var state = load();

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      saveOk = true;
    } catch (e) {
      saveOk = false;
      if (!saveWarned) {
        saveWarned = true;
        toast('이 기기에 답이 저장되지 않아요. 제출할 때까지 이 화면을 닫지 마세요.');
      }
    }
    var w = document.getElementById('saveWarn');
    if (w) w.hidden = saveOk;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }

  /* ---------- 채점 ---------- */
  function val(q) {
    if (!q) return '';
    var v = state.a[q.id];
    if (q.type === 'multi') return Array.isArray(v) ? v : [];
    return typeof v === 'string' ? v : '';
  }
  function valText(q) {
    var v = val(q);
    return q.type === 'multi' ? q.opts.filter(function (o) { return v.indexOf(o) >= 0; }).join(', ') : v.trim();
  }
  function answered(q) { return valText(q) !== ''; }
  function correct(q) { return q.ans !== undefined && val(q) === q.ans; }
  function answerSig() { return JSON.stringify(ALLQ.map(valText)); }
  function submittedAnswers() { return !!(state.done && state.done.sig === answerSig()); }

  function marking() {
    if (classOn) return '';
    if (TEACHER) return showAns ? 'key' : '';
    return submittedAnswers() ? 'result' : '';
  }

  function markHTML(q, mode) {
    if (q.ans === undefined || !mode) return '';
    if (mode === 'key') return '<span class="mk key">정답(교사 보기) · ' + esc(q.ans) + '</span>';
    if (!answered(q)) return '';
    var ok = correct(q);
    return '<span class="mk ' + (ok ? 'ok' : 'no') + '">' +
      (ok ? '✓ 정답' : '✕ 다시 확인 · 정답: ' + esc(q.ans)) + '</span>';
  }

  /* ---------- 단계별 테마 색 적용 ---------- */
  function applyStepTheme(p) {
    var c = p && p.ch ? p.ch : { color: '#3F368A', soft: '#EAE8F8', dark: '#2E2769' };
    root.style.setProperty('--step-c', c.color);
    root.style.setProperty('--step-soft', c.soft);
    root.style.setProperty('--step-dark', c.dark);
  }

  /* ---------- 수업 화면 조각 ---------- */
  function vidHTML(key) {
    var v = V[key];
    var title = esc(v.title);
    var mode = v.mode === 'solo' ? '태블릿 · 각자 짧게' : '칠판 · 다 같이';
    var dur = (v.end - v.start) + '초 듣기';
    var thumb = v.blind ? '' : '<img class="vid-thumb" src="https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg" alt="" loading="lazy">';
    var player = v.id
      ? '<button class="vid-play' + (v.blind ? ' is-blind' : '') + '" type="button" aria-label="' + title + ' 재생">' +
          thumb + '<span class="vid-play-scrim" aria-hidden="true"></span>' +
          '<span class="vid-play-center"><span class="play" aria-hidden="true"></span><span class="vid-mask">' + title + '</span></span>' +
          '<span class="vid-mode-tag">' + mode + '</span></button>'
      : '<div class="vid-pending"><span class="vid-mask">' + title + '</span><small>영상 준비 중</small></div>';
    return '<figure class="vid" data-video="' + esc(key) + '" data-yt="' + esc(v.id) + '" data-start="' + v.start + '" data-end="' + v.end + '">' +
      player + '<figcaption><div class="vid-head"><b>' + title + '</b><span class="vid-state">▶ ' + dur + '</span></div>' +
      (v.by ? '<small>' + esc(v.by) + '</small>' : '') + '</figcaption></figure>';
  }

  function artHTML(key) {
    var a = DATA.ART[key];
    if (!a) return '';
    return '<div class="scene-art"><img class="art-img" src="img/' + esc(a.file) + '" alt="' + esc(a.alt) + '" width="' + a.w + '" height="' + a.h + '" decoding="async"></div>';
  }

  function warmupHTML(key) {
    var w = DATA.WARMUP[key];
    var picked = state.guesses[key] || '';
    return '<div class="guess" data-guess="' + esc(key) + '" role="group" aria-labelledby="guess-' + key + '">' +
      '<p id="guess-' + key + '">' + esc(w.prompt) + '</p>' +
      w.opts.map(function (o) {
        var on = picked === o;
        return '<button type="button" aria-pressed="' + on + '">' + esc(o) + '</button>';
      }).join('') + '</div>';
  }

  function teacherHTML(key) {
    if (!TEACHER || key !== 'plan') return '';
    return '<details class="more teacher-guide"><summary>교사용 시간표 · 1차시 45분</summary><div class="time-plan"><ol>' +
      CH.map(function (c) {
        return '<li><b>' + c.stepNum + ' · ' + esc(c.time) + ' · ' + esc(c.title) + '</b><span>' + esc(c.task) + '</span></li>';
      }).join('') + '</ol></div></details>';
  }

  function build(html) {
    return (html || '').replace(/\{(\w+):([^}]*)\}/g, function (_, kind, value) {
      var p = value.split('|');
      if (kind === 'vid') return vidHTML(p[0]);
      if (kind === 'art') return artHTML(p[0]);
      if (kind === 'warmup') return warmupHTML(p[0]);
      if (kind === 'teacher') return teacherHTML(p[0]);
      return '';
    });
  }

  /* ---------- 축제 초대장 미리보기 (5장 티켓) ---------- */
  function ticketHTML(forSubmit) {
    var fname = val(QBY['p-fest']);
    var fest = FESTBY[fname];
    var who = val(QBY['p-who']);
    var vibes = val(QBY['p-vibe']);
    var slogan = val(QBY['p-slogan']).trim();
    var plan = val(QBY['p-plan']).trim();

    if (!fest && !who && !vibes.length && !slogan && !plan) {
      return '<div class="ticket-pass is-empty"><div class="ticket-main">' +
        '<p class="ticket-kicker">MY FESTIVAL PASS · 미리보기</p>' +
        '<h3>아직 초대장이 비어 있어요</h3>' +
        '<p class="ticket-plan">위 학습지에서 가고 싶은 축제와 한 줄 문구를 고르거나 쓰면 나만의 초대장 티켓이 완성돼요.</p>' +
        '</div><div class="ticket-stub"><dl><div><dt>상태</dt><dd>작성 대기 중</dd></div></dl><div class="ticket-barcode" aria-hidden="true"></div></div></div>';
    }

    var vibeChips = vibes.length
      ? '<ul class="ticket-vibes">' + vibes.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + '</ul>'
      : '';

    return '<article class="ticket-pass" aria-label="완성된 축제 초대장">' +
      '<div class="ticket-main">' +
        '<p class="ticket-kicker">' + (forSubmit ? '완성된 축제 초대장' : 'MY FESTIVAL PASS · 나만의 초대장') + '</p>' +
        '<h3>' + esc(fest ? fest.name : '어느 축제로 초대할까요?') + '</h3>' +
        (slogan
          ? '<p class="ticket-slogan">“' + esc(slogan) + '”</p>'
          : '<p class="ticket-slogan is-dim">“초대장 홍보 한 줄을 써 보세요”</p>') +
        vibeChips +
        (plan ? '<p class="ticket-plan">' + esc(plan) + '</p>' : '') +
      '</div>' +
      '<div class="ticket-stub">' +
        '<dl>' +
          '<div><dt>계절 · 시기</dt><dd>' + esc(fest ? fest.season + ' · ' + fest.month : '미선택') + '</dd></div>' +
          '<div><dt>장소</dt><dd>' + esc(fest ? fest.region : '미선택') + '</dd></div>' +
          '<div><dt>함께 갈 사람</dt><dd>' + esc(who || '아직 안 골랐어요') + '</dd></div>' +
          (fest ? '<div><dt>주변 볼거리</dt><dd>' + esc(fest.nearby) + '</dd></div>' : '') +
        '</dl>' +
        '<div class="ticket-barcode" aria-hidden="true"></div>' +
      '</div></article>';
  }

  function renderInvite() {
    var box = document.getElementById('invitePreview');
    if (box) box.innerHTML = ticketHTML(false);
  }

  /* ---------- 6장 Summary 빈칸 종합 카드 ---------- */
  function slotHTML(text, placeholder, href) {
    if (text) return '<span class="sum-slot is-filled">' + esc(text) + '</span>';
    return '<a class="sum-slot is-empty" href="' + href + '">' + esc(placeholder) + '</a>';
  }

  function summaryHTML() {
    var fest = val(QBY['p-fest']);
    var who = val(QBY['p-who']);
    var slogan = val(QBY['p-slogan']).trim();
    var valueText = val(QBY['t-value']).trim();
    var q1Text = val(QBY['t-q1']).trim();

    return '<section class="summary-sheet" aria-label="오늘의 배움 한 문단 정리">' +
      '<div class="summary-head"><h3>오늘 배움 요약 · Summary</h3><span>앞선 활동과 내 답이 한 문단으로 모여요</span></div>' +
      '<p class="summary-prose">' +
        '나는 ' + slotHTML(fest, '5장에서 축제 고르기 →', '#explore?sheet') + '에 ' +
        slotHTML(who, '함께 갈 사람 고르기 →', '#explore?sheet') + ' 함께 가고 싶다. ' +
        '이 축제를 한 줄로 소개하면 ' + slotHTML(slogan ? '“' + slogan + '”' : '', '홍보 한 줄 쓰기 →', '#explore?sheet') + '이다. ' +
        '또한 음악 축제는 지역 홍보·예술 문화 확산·공동체 의식 외에도 ' +
        slotHTML(valueText, '내가 찾은 가치 쓰기 →', '#value?sheet') + ' 같은 좋은 점을 만든다. ' +
        '결국 사람들이 집에서 음원을 듣지 않고 축제에 모이는 까닭은 ' +
        slotHTML(q1Text, '오늘의 질문 답 쓰기 →', '#value?sheet') + ' 때문이다.' +
      '</p></section>';
  }

  function renderSummary() {
    var box = document.getElementById('summarySheet');
    if (box) box.innerHTML = summaryHTML();
  }

  /* ---------- 학습지 문항 ---------- */
  function isRowRadio(q) {
    if (!q.opts || q.id === 'p-fest') return false;
    return q.opts.some(function (o) { return o.length > 12; });
  }

  function qHTML(q, i, marks) {
    var v = val(q);
    var h = '';
    var name = 'q-' + q.id;
    var label = ' aria-labelledby="' + name + '-prompt"';
    var numStr = (i < 10 ? '0' : '') + i;

    if (q.type === 'text') {
      var vocab = q.vocab && q.vocab.length
        ? '<div class="vocab-row" role="group" aria-label="표현 도우미 어휘"><span class="vocab-label">표현 칩</span>' +
          q.vocab.map(function (w) {
            return '<button type="button" class="vocab-chip" data-vocab-for="' + q.id + '" data-word="' + esc(w) + '">+ ' + esc(w) + '</button>';
          }).join('') + '</div>'
        : '';
      h = vocab + '<textarea data-q="' + q.id + '" rows="2" maxlength="400" placeholder="' + esc(q.ph || '') + '"' + label + '>' + esc(v) + '</textarea>';
    } else if (q.type === 'multi') {
      h = '<div class="opts opts-multi" role="group"' + label + '>' + q.opts.map(function (o) {
        var checked = v.indexOf(o) >= 0;
        return '<label><input type="checkbox" name="' + name + '" data-q="' + q.id + '" value="' + esc(o) + '"' + (checked ? ' checked' : '') + '><span>' + esc(o) + '</span></label>';
      }).join('') + '</div>';
    } else {
      var rowsCls = isRowRadio(q) ? ' opts-rows' : '';
      h = '<div class="opts' + rowsCls + '" role="radiogroup"' + label + '>' + q.opts.map(function (o) {
        var checked = o === v;
        return '<label><input type="radio" name="' + name + '" data-q="' + q.id + '" value="' + esc(o) + '"' + (checked ? ' checked' : '') + '><span>' + esc(o) + '</span></label>';
      }).join('') + '</div>';
    }

    var prompt = esc(q.prompt).replace(/&lt;(\/?b)&gt;/g, '<$1>');
    var multiBadge = q.type === 'multi' ? '<span class="q-multi-cnt" id="cnt-' + q.id + '">선택 ' + v.length + ' / ' + q.max + '</span>' : '';

    return '<div class="q q-' + q.type + '" id="' + name + '">' +
      '<span class="q-no" aria-hidden="true">' + numStr + '</span>' +
      '<div class="q-main">' +
        '<div class="q-p-row"><p class="q-p" id="' + name + '-prompt">' + prompt + '</p>' + multiBadge + '</div>' +
        h + markHTML(q, marks) +
      '</div></div>';
  }

  function refreshMarks() {
    var mode = marking();
    GRADED.forEach(function (q) {
      var box = document.getElementById('q-' + q.id);
      if (!box) return;
      var old = box.querySelector('.mk');
      if (old) old.remove();
      var mark = markHTML(q, mode);
      if (mark) box.querySelector('.q-main').insertAdjacentHTML('beforeend', mark);
    });
    var btn = document.getElementById('btnAns');
    if (btn) {
      btn.setAttribute('aria-pressed', String(showAns));
      btn.textContent = showAns ? '정답 숨기기' : '정답 보기';
    }
  }

  function progressMessage(total, left) {
    return left ? '학습지 ' + total + '문항 중 <b>' + (total - left) + '문항</b>에 답했어요.' : '이 장 학습지를 다 풀었어요.';
  }

  function nextEndHTML(c, idx) {
    var nextP = PAGES[idx + 1];
    var total = c.sheet.length;
    var left = total - c.sheet.filter(answered).length;
    var ready = left === 0;
    var label = nextP.id === 'submit' ? '제출하기 →' : '다음 장 · ' + nextP.ch.stepNum + ' ' + esc(nextP.nav) + ' →';
    var box = total ? 'sheet-end' : 'lesson-end';
    var msg = total ? progressMessage(total, left) : '활동을 마치면 다음 장으로 가요.';
    return '<div class="' + box + (ready ? ' is-done' : '') + '" id="sheetEnd"><div class="sheet-end-row">' +
      '<p class="end-msg" id="endMsg">' + msg + '</p><a class="end-go' + (ready ? ' is-ready' : '') +
      '" id="endGo" href="#' + nextP.id + '">' + label + '</a></div></div>';
  }

  function sheetHTML(c, idx) {
    var total = c.sheet.length;
    var n = c.sheet.filter(answered).length;
    var marks = marking();
    var gradedInSheet = c.sheet.filter(function (q) { return q.ans !== undefined; });
    var cntLabel = (marks === 'result' && gradedInSheet.length)
      ? '정답 ' + gradedInSheet.filter(correct).length + ' / ' + gradedInSheet.length
      : '작성 ' + n + ' / ' + total;
    var qsHTML = c.sheet.map(function (q, i) { return qHTML(q, i + 1, marks); }).join('');
    return '<section class="sheet" id="sheet" aria-labelledby="sheetTitle">' +
      '<header class="sheet-head"><div><p class="eyebrow">STEP ' + c.stepNum + ' WORKSHEET · ' + esc(c.title) + '</p>' +
      '<h2 id="sheetTitle">이 장 학습지 · ' + total + '문항</h2></div><span class="cnt" id="cnt">' + cntLabel + '</span></header>' +
      '<div class="sheet-body">' +
      '<p class="warn" id="saveWarn"' + (saveOk ? ' hidden' : '') + '>이 기기에 답이 저장되지 않아요. 제출할 때까지 이 화면을 닫거나 새로고침하지 마세요.</p>' +
      (TEACHER ? '<p class="t-note">교사 모드예요. <button type="button" class="mini" id="btnAns" aria-pressed="' +
        showAns + '">' + (showAns ? '정답 숨기기' : '정답 보기') + '</button></p>' : '') +
      '<div class="sheet-qs">' + qsHTML + '</div>' +
      (c.after ? '' : nextEndHTML(c, idx)) + '</div></section>';
  }

  function heroHTML(c) {
    var total = c.sheet.length;
    var n = c.sheet.filter(answered).length;
    var guide = total ? '이 장: 위에서 보고 듣기 → 아래 학습지 ' + total + '문항' : '이 장은 학습지 없이 세 축제의 소리를 듣고 짐작해요';
    var chip = total
      ? '<a class="sheet-chip' + (n === total ? ' is-done' : '') + '" id="headChip" href="#' + c.id + '?sheet">이 장 학습지 <b id="headChipCnt">' + n + '/' + total + '</b> ↓</a>'
      : '';
    var art = DATA.ART[c.artKey];
    var rightCol = '';
    if (c.hideHeroArtUntilReveal && !state.revealed) {
      rightCol = '<div class="hero-blind-card">' +
        '<small>BLIND LISTENING · 스포일러 방지</small>' +
        '<b>아직 무대 그림을 가려 두었어요</b>' +
        '<p>먼저 아래 15초 소리 세 편을 듣고 장르를 짐작해 보세요. 정체 공개를 누르면 사계절 축제 지도가 나타나요.</p>' +
        '</div>';
    } else if (art) {
      rightCol = '<figure class="hero-art' + (art.w === 1200 ? ' is-four-three' : '') + '">' +
        '<img class="art-img" src="img/' + esc(art.file) + '" alt="' + esc(art.alt) + '" width="' + art.w + '" height="' + art.h + '" decoding="async">' +
        '</figure>';
    }

    return '<header class="step-hero">' +
      '<div class="hero-copy">' +
        '<div class="hero-kicker-row"><span class="hero-badge">' + esc(c.stepLabel) + '</span><span class="hero-time">' + esc(c.time) + '</span></div>' +
        '<div class="hero-title-row"><span class="hero-num" aria-hidden="true">' + c.stepNum + '</span><h1>' + esc(c.title) + '</h1></div>' +
        '<p class="lead">' + esc(c.lead) + '</p>' +
        '<div class="hero-foot"><span class="hero-guide">' + guide + '</span>' + chip + '</div>' +
      '</div>' +
      rightCol +
      '</header>';
  }

  function chapterHTML(c, idx) {
    var total = c.sheet.length;
    var head = '<section class="lesson">' + heroHTML(c) + build(c.lesson) + (total ? '' : nextEndHTML(c, idx)) + '</section>';
    if (!total) return head;
    return head +
      '<div class="bridge"><div class="bridge-card"><div class="bridge-copy">' +
        '<p class="bridge-norm"><b>여기까지 봤으면</b> 아래 학습지에서 ' + total + '문항을 풀어요.</p>' +
        '<p class="bridge-cls">태블릿 아래 ‘이 장 학습지’ ' + total + '문항을 풀어요</p></div>' +
        '<div class="bridge-acts"><a class="bridge-go" href="#' + c.id + '?sheet">학습지로 ↓</a>' +
        '<button type="button" class="mini cls" id="btnSheet" aria-pressed="' + sheetOn + '">' +
          (sheetOn ? '칠판에서 학습지 접기' : '칠판에 학습지 펼치기') + '</button></div></div></div>' +
      sheetHTML(c, idx) +
      (c.after ? '<section class="lesson after-sheet">' + build(c.after) + nextEndHTML(c, idx) + '</section>' : '');
  }

  /* ---------- 제출 ---------- */
  function result() {
    var wrong = [];
    var score = 0;
    GRADED.forEach(function (q) {
      if (correct(q)) score++;
      else if (answered(q)) wrong.push(q.label);
    });
    var answers = {};
    ALLQ.forEach(function (q) { answers[q.label] = valText(q).slice(0, 400); });
    return { score: score, total: GRADED.length, wrong: wrong, answers: answers };
  }

  function submitHTML() {
    var left = GRADED.filter(function (q) { return !answered(q); }).length;
    var d = state.done;
    var current = submittedAnswers();
    var changed = d && d.sig && !current;
    var rows = CH.map(function (c) {
      var n = c.qs.filter(answered).length;
      var g = c.sheet.filter(function (q) { return q.ans !== undefined; });
      var hits = !classOn && current && g.length ? '<span class="sum-correct"> · ' + g.filter(correct).length + ' / ' + g.length + ' 맞음</span>' : '';
      return '<li><a href="#' + c.id + (c.sheet.length ? '?sheet' : '') + '"><i>' + c.stepNum + '</i><b>' + esc(c.title) +
        '</b><span>' + (c.qs.length ? n + ' / ' + c.qs.length + ' 답함' : '듣기·말하기') + hits + '</span></a></li>';
    }).join('');
    var showConfirm = submitConfirm && left > 0 && !sending;
    var btnLabel = sending ? '보내는 중…' : d ? '다시 제출하기' : '채점하고 제출하기';

    return '<section class="lesson">' +
      '<header class="step-hero"><div class="hero-copy">' +
        '<div class="hero-kicker-row"><span class="hero-badge">FINAL · 마무리</span></div>' +
        '<div class="hero-title-row"><span class="hero-num" aria-hidden="true">✓</span><h1>제출하기</h1></div>' +
        '<p class="lead">고르기 ' + GRADED.length + '문항을 채점해요. 축제 초대장과 생각 한 줄은 쓴 만큼 점수 없이 함께 보내요. 빈 글 칸이 있어도 제출할 수 있어요.</p>' +
      '</div>' +
      '<div class="hero-blind-card"><small>CHECKLIST</small><b>아직 풀지 않은 채점 문항: ' + left + '개</b><p>아래 목록에서 장 이름을 누르면 해당 학습지로 바로 이동해요.</p></div>' +
      '</header>' +
      (d ? '<div class="score"><b>' + d.score + '</b><span>/ ' + d.total + '점</span></div><p>' + esc(d.msg || '') + '</p>' +
           (changed ? '<p class="warn">제출한 뒤에 답을 고쳤어요. 위 점수는 전에 낸 답의 점수예요. 고친 답을 다시 제출할 수 있어요.</p>' : '')
         : '') +
      '<ul class="sum">' + rows + '</ul>' +
      (left ? '<p class="warn">아직 답하지 않은 채점 문항이 <b>' + left + '개</b> 있어요. 장 이름을 눌러 돌아갈 수 있어요.</p>' :
        '<p class="fine">채점 문항에 모두 답했어요.</p>') +
      (showConfirm ? '<div class="submit-confirm" role="alert">' +
        '<p class="warn">아직 답하지 않은 채점 문항이 <b>' + left + '개</b> 있어요. 빈 문항은 0점 처리돼요. 그래도 제출할까요?</p>' +
        '<div class="submit-confirm-btns">' +
          '<button type="button" class="mini is-ready" id="btnSubmitForce">그래도 제출하기</button>' +
          '<button type="button" class="mini" id="btnSubmitCancel">돌아가서 풀기</button>' +
        '</div></div>'
        : '<button type="button" class="go" id="btnSubmit"' + (sending ? ' disabled' : '') + '>' + btnLabel + '</button>') +
      '<h2 class="submit-subhead">내가 만든 축제 초대장</h2>' +
      ticketHTML(true) +
      '<div style="margin-top:20px;">' + summaryHTML() + '</div>' +
      '</section>';
  }

  function doSubmit(force) {
    if (sending) return;
    var left = GRADED.filter(function (q) { return !answered(q); }).length;
    if (left && !force) {
      submitConfirm = true;
      route(true);
      var cancel = document.getElementById('btnSubmitCancel');
      if (cancel) cancel.focus({ preventScroll: true });
      return;
    }
    submitConfirm = false;
    var r = result();
    var sig = answerSig();
    var sendingState = state;
    sending = true;
    route(true);
    var finish = function (res) {
      if (state !== sendingState) return;
      sending = false;
      var msg = !res ? '이 기기에서만 채점했어요.' : res.teacher ? '교사 모드라 이 화면에서만 채점했어요.' :
        res.ok && !res.offline ? '선생님께 보냈어요.' : res.ok ? '허브에 연결되면 제출할 수 있어요.' :
        '보내지 못했어요. 인터넷을 확인하고 다시 제출해 주세요.' + (res.error ? ' (' + res.error + ')' : '');
      state.done = { score: r.score, total: r.total, msg: msg, at: Date.now(), sig: res && res.ok ? sig : '' };
      save();
      if (PAGES[cur()].id === 'submit') {
        route(true);
        var btn = document.getElementById('btnSubmit');
        if (btn) btn.focus({ preventScroll: true });
      } else {
        toast(msg);
        refreshMarks();
      }
    };
    if (!CR || !CR.submit) return finish(null);
    Promise.resolve().then(function () { return CR.submit(r); }).then(finish, function (e) {
      finish({ ok: false, error: e && e.message });
    });
  }

  /* ---------- 길찾기 ---------- */
  function hashParts() {
    var h = location.hash.slice(1).split('?');
    return { id: h[0], sub: h[1] || '' };
  }
  function cur() {
    var i = PAGES.findIndex(function (p) { return p.id === hashParts().id; });
    return Math.max(0, i);
  }

  function navHTML(i) {
    var link = function (p, k) {
      var qs = p.ch ? p.ch.sheet : [];
      var n = qs.filter(answered).length;
      var on = k === i;
      var num = p.ch ? p.ch.stepNum : '✓';
      var c = p.ch ? p.ch.color : '#3F368A';
      var soft = p.ch ? p.ch.soft : '#EAE8F8';
      var h = '<a href="#' + p.id + '"' + (on ? ' class="on" aria-current="page"' : '') +
        ' style="--nav-c:' + c + ';--nav-soft:' + soft + '"><i>' + num + '</i><span>' + esc(p.nav) + '</span>' +
        (qs.length && n === qs.length ? '<em class="dot" title="학습지 다 풂"></em>' : '') + '</a>';
      if (qs.length) {
        h += '<a class="subl' + (on ? ' here' : '') + '" href="#' + p.id + '?sheet">학습지 <span>' + n + '/' + qs.length + '</span></a>';
      }
      return h;
    };
    var chapters = PAGES.slice(0, CH.length).map(function (p, k) { return link(p, k); }).join('');
    nav.innerHTML = '<div class="grp"><p>1차시 · 6단계</p>' + chapters + '</div>' + link(PAGES[CH.length], CH.length);

    if (stepRibbon) {
      stepRibbon.innerHTML = PAGES.map(function (p, k) {
        var on = k === i;
        var num = p.ch ? p.ch.stepNum : '✓';
        var c = p.ch ? p.ch.color : '#3F368A';
        var shortNav = p.ch ? p.nav : '제출';
        return '<a class="sr-pill' + (on ? ' is-on' : '') + '" href="#' + p.id + '" style="--pill-c:' + c + '">' +
          '<b>' + num + '</b><span>' + esc(shortNav) + '</span></a>';
      }).join('');
    }
    var p = PAGES[i];
    document.getElementById('burger').textContent = p && p.ch ? p.ch.stepNum + ' · 목차' : '제출 · 목차';
  }

  function refreshSideProg() {
    if (!sideProg) return;
    var done = ALLQ.filter(answered).length;
    var total = ALLQ.length;
    var pct = total ? Math.round(done / total * 100) : 0;
    sideProg.innerHTML = '<div class="side-prog-head"><span>학습지 진행</span><b>' + done + ' / ' + total + '</b></div>' +
      '<span class="side-prog-bar"><i style="width:' + pct + '%"></i></span>' +
      '<small>1차시 · 45분 · ' + CH.length + '장</small>';
  }

  function closePagerPrompt() {
    var prompt = document.getElementById('pagerPrompt');
    if (!prompt || prompt.hidden) return;
    prompt.hidden = true;
    prompt.replaceChildren();
  }

  function showPagerPrompt(left) {
    var prompt = document.getElementById('pagerPrompt');
    if (!prompt) return;
    prompt.innerHTML = '<span class="prompt-msg" id="pagerPromptMsg">이 장 학습지 <b>' + left + '문항</b>이 남았어요</span>' +
      '<span class="prompt-acts">' +
        '<button type="button" class="mini is-ready prompt-sheet" aria-describedby="pagerPromptMsg">학습지로 ↓</button>' +
        '<button type="button" class="mini prompt-skip" aria-describedby="pagerPromptMsg">그냥 넘어가기 →</button>' +
      '</span>';
    prompt.hidden = false;
    var btn = prompt.querySelector('.prompt-sheet');
    if (btn) btn.focus({ preventScroll: true });
  }

  function focusFirstUnanswered(p) {
    if (!p || !p.ch || !p.ch.sheet.length) return;
    if (classOn && !sheetOn) setSheet(true);
    var targetQ = p.ch.sheet.find(function (q) { return !answered(q); }) || p.ch.sheet[0];
    var card = document.getElementById('q-' + targetQ.id);
    if (!card) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    var field = card.querySelector('input:checked, input, select, textarea');
    if (field) field.focus({ preventScroll: true });
  }

  function syncPager(i) {
    var p = PAGES[i];
    var pgDo = document.getElementById('pgDo');
    var where = document.getElementById('where');
    var nx = document.getElementById('next');
    if (!p || !p.ch) {
      pgDo.hidden = true;
      where.hidden = false;
      where.textContent = '제출';
      nx.classList.remove('is-ready');
      document.getElementById('pgBar').style.width = '100%';
      return;
    }
    var total = p.ch.sheet.length;
    var count = p.ch.sheet.filter(answered).length;
    var lastCh = i === CH.length - 1;
    var done = count === total;
    document.getElementById('pgBar').style.width = Math.min(100, (i + 1) / CH.length * 100) + '%';

    if (lastCh && (total === 0 || done)) {
      pgDo.hidden = false;
      where.hidden = true;
      pgDo.className = 'pg-do is-ready';
      pgDo.dataset.action = 'submit';
      pgDo.innerHTML = '<span class="pg-long">제출하기 →</span><span class="pg-short">제출하기 →</span>';
      pgDo.setAttribute('aria-label', '제출하기');
      nx.classList.remove('is-ready');
    } else if (total === 0) {
      pgDo.hidden = true;
      where.hidden = false;
      where.textContent = p.ch.stepNum + ' / 0' + CH.length;
      nx.classList.add('is-ready');
    } else if (done) {
      pgDo.hidden = false;
      where.hidden = true;
      pgDo.className = 'pg-do is-done';
      pgDo.dataset.action = 'to-sheet';
      pgDo.innerHTML = '<span class="pg-long">학습지 ' + total + '/' + total + ' 완료</span><span class="pg-short">' + total + '/' + total + ' 완료</span>';
      pgDo.setAttribute('aria-label', '학습지 ' + total + '/' + total + ' 완료, 학습지 보기');
      nx.classList.add('is-ready');
    } else if (sheetVisible) {
      pgDo.hidden = false;
      where.hidden = true;
      pgDo.className = 'pg-do is-working';
      pgDo.dataset.action = 'first-unanswered';
      pgDo.innerHTML = '<span class="pg-long">학습지 ' + count + '/' + total + '</span><span class="pg-short">학습지 ' + count + '/' + total + '</span>';
      pgDo.setAttribute('aria-label', '안 푼 문항으로 가기, 학습지 ' + count + '/' + total);
      nx.classList.remove('is-ready');
    } else {
      pgDo.hidden = false;
      where.hidden = true;
      pgDo.className = 'pg-do is-ready';
      pgDo.dataset.action = 'to-sheet';
      pgDo.innerHTML = '<span class="pg-long">↓ 이 장 학습지 ' + count + '/' + total + '</span><span class="pg-short">학습지 ' + count + '/' + total + ' ↓</span>';
      pgDo.setAttribute('aria-label', '이 장 학습지 ' + count + '/' + total + ' 풀러 내려가기');
      nx.classList.remove('is-ready');
    }
  }

  function observeSheet(i) {
    if (sheetObserver) { sheetObserver.disconnect(); sheetObserver = null; }
    sheetVisible = false;
    var p = PAGES[i];
    var sheetEl = document.getElementById('sheet');
    if (!sheetEl || !p || !p.ch || !p.ch.sheet.length || typeof IntersectionObserver !== 'function') return;
    sheetObserver = new IntersectionObserver(function (entries) {
      var entry = entries[entries.length - 1];
      if (!entry) return;
      if (entry.isIntersecting !== sheetVisible) {
        sheetVisible = entry.isIntersecting;
        if (lastPage === i) syncPager(i);
      }
    }, { rootMargin: '-68px 0px -70px 0px', threshold: 0 });
    sheetObserver.observe(sheetEl);
  }

  function refreshCount() {
    var i = lastPage;
    var c = PAGES[i] && PAGES[i].ch;
    var total = c ? c.sheet.length : 0;
    var n = total ? c.sheet.filter(answered).length : 0;
    var left = total - n;
    var all = total > 0 && left === 0;
    var nx = document.getElementById('next');
    var nextP = PAGES[i + 1];
    if (nextP) nx.setAttribute('aria-label', '다음 · ' + (nextP.ch ? nextP.ch.stepNum + ' ' : '') + nextP.nav + (all ? ' (이 장 학습지 완료)' : ''));
    else nx.removeAttribute('aria-label');

    refreshSideProg();
    if (!total) { syncPager(i); return; }

    var marks = marking();
    var gradedInSheet = c.sheet.filter(function (q) { return q.ans !== undefined; });
    var cntEl = document.getElementById('cnt');
    if (cntEl) {
      cntEl.textContent = (marks === 'result' && gradedInSheet.length)
        ? '정답 ' + gradedInSheet.filter(correct).length + ' / ' + gradedInSheet.length
        : '작성 ' + n + ' / ' + total;
    }
    var chipCnt = document.getElementById('headChipCnt');
    if (chipCnt) chipCnt.textContent = n + '/' + total;
    var headChip = document.getElementById('headChip');
    if (headChip) headChip.classList.toggle('is-done', all);
    var sublSpan = nav.querySelector('.subl.here span');
    if (sublSpan) sublSpan.textContent = n + '/' + total;
    var a = nav.querySelector('a.on');
    if (a) {
      var dot = a.querySelector('.dot');
      if (all && !dot) a.insertAdjacentHTML('beforeend', '<em class="dot" title="학습지 다 풂"></em>');
      else if (!all && dot) dot.remove();
    }
    var sheetEnd = document.getElementById('sheetEnd');
    if (sheetEnd) sheetEnd.classList.toggle('is-done', all);
    var endGo = document.getElementById('endGo');
    if (endGo) endGo.classList.toggle('is-ready', all);
    var endMsg = document.getElementById('endMsg');
    if (endMsg) endMsg.innerHTML = progressMessage(total, left);
    if (all) closePagerPrompt();
    syncPager(i);
  }

  function syncRevealUI() {
    var btn = document.getElementById('btnReveal');
    var box = document.getElementById('showIdentities');
    var hint = document.getElementById('revealHint');
    if (!btn || !box) return;
    var guessedCount = ['mysA', 'mysB', 'mysC'].filter(function (k) { return !!state.guesses[k]; }).length;
    var ready = TEACHER || guessedCount === 3 || state.revealed;
    btn.disabled = !ready;
    btn.classList.toggle('is-ready', ready && !state.revealed);
    btn.setAttribute('aria-expanded', String(!!state.revealed));
    btn.textContent = state.revealed ? '정체 숨기기' : '정체 공개';
    box.hidden = !state.revealed;
    if (hint) {
      hint.textContent = state.revealed
        ? '정체를 확인했어요! 사계절 지도와 함께 아래 짝 활동을 진행해요.'
        : ready
          ? '세 소리를 모두 골랐어요. 버튼을 눌러 정체를 열어 보세요.'
          : '세 소리의 장르를 모두 고르면 열려요 (' + guessedCount + '/3)';
    }
    var stepItems = view.querySelectorAll('.step-band .sb-item');
    if (stepItems.length === 3) {
      stepItems[0].classList.toggle('is-on', guessedCount === 0 && !state.revealed);
      stepItems[1].classList.toggle('is-on', guessedCount > 0 && !state.revealed);
      stepItems[2].classList.toggle('is-on', !!state.revealed);
    }
  }

  function route(keep) {
    var i = cur();
    var p = PAGES[i];
    closePagerPrompt();
    if (!keep) {
      if (pendingRadio) storeAnswer(pendingRadio);
      submitConfirm = false;
      stopVideos();
    }
    pendingRadio = null;
    applyStepTheme(p);
    view.innerHTML = p.ch ? chapterHTML(p.ch, i) : submitHTML();
    lastPage = i;
    navHTML(i);

    var pv = document.getElementById('prev');
    var nx = document.getElementById('next');
    pv.disabled = i === 0;
    nx.disabled = i === PAGES.length - 1;
    var prevLabel = i ? (PAGES[i - 1].ch ? PAGES[i - 1].ch.stepNum + ' ' + PAGES[i - 1].nav : PAGES[i - 1].nav) : '';
    var nextLabel = nx.disabled ? '' : (PAGES[i + 1].ch ? PAGES[i + 1].ch.stepNum + ' ' + PAGES[i + 1].nav : PAGES[i + 1].nav);
    pv.querySelector('b').textContent = prevLabel;
    pv.setAttribute('aria-label', i ? '이전 · ' + prevLabel : '이전');
    nx.querySelector('b').textContent = nextLabel;

    document.title = (p.ch ? p.ch.title + ' · ' : '') + TITLE;
    observeSheet(i);
    refreshCount();
    syncRevealUI();
    renderInvite();
    renderSummary();
    if (!keep) jump();
  }

  function setSheet(on) {
    sheetOn = on;
    body.classList.toggle('class-sheet', on);
    var sh = document.getElementById('sheet');
    if (!on && sh) stopVideos(sh);
    if (PAGES[lastPage] && PAGES[lastPage].ch) observeSheet(lastPage);
    var bs = document.getElementById('btnSheet');
    if (bs) {
      bs.setAttribute('aria-pressed', String(on));
      bs.textContent = on ? '칠판에서 학습지 접기' : '칠판에 학습지 펼치기';
    }
    if (PAGES[lastPage] && PAGES[lastPage].ch) syncPager(lastPage);
  }

  function jump() {
    var s = hashParts().sub === 'sheet' && document.getElementById('sheet');
    if (s) {
      if (classOn && !sheetOn) setSheet(true);
      s.scrollIntoView({ block: 'start', behavior: 'instant' });
      sheetVisible = true;
      if (lastPage >= 0) syncPager(lastPage);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function go(d) {
    var i = cur() + d;
    if (i >= 0 && i < PAGES.length) location.hash = PAGES[i].id;
  }

  window.addEventListener('hashchange', function () {
    closeSide();
    closePagerPrompt();
    if (cur() === lastPage) { jump(); return; }
    stopVideos();
    route();
    view.focus({ preventScroll: true });
  });

  /* ---------- 계절·해외 탭 ---------- */
  function selectTab(tab) {
    if (!tab) return;
    var list = tab.closest('[role="tablist"]');
    if (!list) return;
    list.querySelectorAll('[role="tab"]').forEach(function (b) {
      var on = b === tab;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(b.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (tab.scrollIntoView) tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  /* ---------- 입력 · 활동 ---------- */
  function storeAnswer(el) {
    var id = el.dataset.q;
    var q = QBY[id];
    if (!q) return;
    if (q.type === 'radio') {
      if (!el.checked) return;
      pendingRadio = null;
    }
    if (q.type === 'multi') {
      if (q.max && el.checked && el.closest('.opts').querySelectorAll('input:checked').length > q.max) {
        el.checked = false;
        toast('최대 ' + q.max + '개까지 골라요. 바꾸려면 고른 항목을 먼저 해제해요.');
        return;
      }
      state.a[id] = Array.from(el.closest('.opts').querySelectorAll('input:checked'), function (x) { return x.value; });
      var multiCnt = document.getElementById('cnt-' + id);
      if (multiCnt) multiCnt.textContent = '선택 ' + state.a[id].length + ' / ' + q.max;
    } else {
      if (state.a[id] === el.value) return;
      state.a[id] = el.value;
    }
    save();
    refreshCount();
    if (id.indexOf('p-') === 0) renderInvite();
    if (id === 't-value' || id === 't-q1' || id.indexOf('p-') === 0) renderSummary();
    if (state.done || TEACHER) refreshMarks();
  }

  view.addEventListener('input', function (e) { if (e.target.tagName === 'TEXTAREA') storeAnswer(e.target); });
  view.addEventListener('change', function (e) { storeAnswer(e.target); });

  // 방향키로 옮겨 보는 값은 저장하지 않고, Enter·Space, 클릭 또는 문항을 벗어날 때 확정해요.
  view.addEventListener('keydown', function (e) {
    var el = e.target;
    if (el.getAttribute('role') === 'tab' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      var tabs = Array.from(el.closest('[role="tablist"]').querySelectorAll('[role="tab"]'));
      var next = tabs[(tabs.indexOf(el) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      e.preventDefault();
      selectTab(next);
      next.focus();
      return;
    }
    if (el.type !== 'radio' || !el.dataset.q || e.altKey || e.ctrlKey || e.metaKey) return;
    if (/^Arrow(Up|Down|Left|Right)$/.test(e.key)) {
      var radios = Array.from(el.closest('.opts').querySelectorAll('input'));
      var step = e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 1;
      pendingRadio = radios[(radios.indexOf(el) + step + radios.length) % radios.length];
      e.preventDefault();
      pendingRadio.checked = true;
      pendingRadio.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      el.checked = true;
      storeAnswer(el);
    }
  });
  view.addEventListener('focusout', function (e) {
    if (pendingRadio && pendingRadio.name === e.target.name && (!e.relatedTarget || e.relatedTarget.name !== pendingRadio.name)) {
      storeAnswer(pendingRadio);
    }
  });

  function stopVideos(scope) {
    (scope || view).querySelectorAll('.vid.playing').forEach(function (f) {
      var ifr = f.querySelector('iframe');
      if (ifr) ifr.remove();
      f.classList.remove('playing');
      var btn = f.querySelector('.vid-play');
      if (btn) btn.hidden = false;
      var st = f.querySelector('.vid-state');
      if (st) st.textContent = '▶ ' + (Number(f.dataset.end) - Number(f.dataset.start)) + '초 듣기';
    });
  }

  function playVideo(button) {
    stopVideos();
    var f = button.parentNode;
    var st = Number(f.dataset.start);
    var en = Number(f.dataset.end);
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(f.dataset.yt) +
      '?autoplay=1&rel=0&playsinline=1' + (st ? '&start=' + st : '') + (en ? '&end=' + en : '');
    frame.title = button.getAttribute('aria-label');
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    button.hidden = true;
    f.prepend(frame);
    f.classList.add('playing');
    var stLabel = f.querySelector('.vid-state');
    if (stLabel) stLabel.textContent = '● 재생 중';
  }

  view.addEventListener('click', function (e) {
    var el = e.target;
    if (el.type === 'radio' && el.dataset.q) storeAnswer(el);

    var a = el.closest('a');
    if (a && a.getAttribute('href') === location.hash) {
      e.preventDefault();
      jump();
      return;
    }

    var t = el.closest('button');
    if (!t) return;

    if (t.getAttribute('role') === 'tab') {
      selectTab(t);
    } else if (t.dataset.nextTab !== undefined) {
      var target = document.getElementById('tab-' + t.dataset.nextTab);
      if (target) { selectTab(target); target.focus(); }
    } else if (t.dataset.pickFest !== undefined) {
      var fname = t.dataset.pickFest;
      state.a['p-fest'] = fname;
      save();
      var radio = view.querySelector('input[data-q="p-fest"][value="' + fname.replace(/"/g, '\\"') + '"]');
      if (radio) radio.checked = true;
      refreshCount();
      renderInvite();
      renderSummary();
      toast('‘' + fname + '’ 축제를 초대장에 담았어요!');
    } else if (t.classList.contains('vocab-chip')) {
      var qid = t.dataset.vocabFor;
      var word = t.dataset.word;
      var ta = view.querySelector('textarea[data-q="' + qid + '"]');
      if (!ta) return;
      var start = ta.selectionStart != null ? ta.selectionStart : ta.value.length;
      var end = ta.selectionEnd != null ? ta.selectionEnd : ta.value.length;
      var before = ta.value.slice(0, start);
      var after = ta.value.slice(end);
      var padLeft = before && !/\s$/.test(before) ? ' ' : '';
      var padRight = after && !/^\s/.test(after) ? ' ' : '';
      ta.value = before + padLeft + word + padRight + after;
      ta.focus();
      var pos = (before + padLeft + word).length;
      ta.setSelectionRange(pos, pos);
      storeAnswer(ta);
    } else if (t.id === 'btnSheet') {
      setSheet(!sheetOn);
      if (sheetOn) document.getElementById('sheet').scrollIntoView({ block: 'start' });
    } else if (t.classList.contains('vid-play')) {
      playVideo(t);
    } else if (t.parentNode.classList.contains('guess')) {
      var grp = t.parentNode;
      state.guesses[grp.dataset.guess] = t.textContent.trim();
      grp.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === t)); });
      save();
      syncRevealUI();
    } else if (t.id === 'btnReveal') {
      state.revealed = !state.revealed;
      save();
      route(true);
    } else if (t.id === 'btnAns' && TEACHER && !classOn) {
      showAns = !showAns;
      refreshMarks();
    } else if (t.id === 'btnSubmit') {
      doSubmit();
    } else if (t.id === 'btnSubmitForce') {
      doSubmit(true);
    } else if (t.id === 'btnSubmitCancel') {
      submitConfirm = false;
      route(true);
      var btn = document.getElementById('btnSubmit');
      if (btn) btn.focus({ preventScroll: true });
    }
  });

  document.addEventListener('classroom:away', function () { stopVideos(); });
  view.addEventListener('toggle', function (e) {
    var d = e.target;
    if (d.tagName !== 'DETAILS' || d.open) return;
    d.querySelectorAll('.vid.playing').forEach(function () { stopVideos(d); });
  }, true);

  document.addEventListener('classroom:switch', function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    state = fresh();
    pendingRadio = null;
    showAns = false;
    sending = false;
    lastPage = -1;
    route();
  });

  view.addEventListener('error', function (e) {
    if (e.target.classList && e.target.classList.contains('art-img') && e.target.parentNode) {
      e.target.parentNode.style.display = 'none';
    }
  }, true);

  /* ---------- 목차·접기·글자 크기·수업 모드 ---------- */
  var side = document.getElementById('side');
  var burger = document.getElementById('burger');
  var scrim = document.getElementById('scrim');
  var btnCollapse = document.getElementById('btnCollapse');
  var mq = window.matchMedia('(max-width: 820px)');
  var sideClosed = false;
  try { sideClosed = localStorage.getItem(SIDE_KEY) === '1'; } catch (e) {}

  function syncSide() {
    var hidden = (mq.matches || body.classList.contains('side-closed')) && !body.classList.contains('side-open');
    side.inert = hidden;
    if (hidden) side.setAttribute('aria-hidden', 'true');
    else side.removeAttribute('aria-hidden');
    burger.setAttribute('aria-expanded', String(!hidden));
  }
  function setSideClosed(on, persist) {
    sideClosed = !!on;
    body.classList.toggle('side-closed', sideClosed);
    if (sideClosed) body.classList.remove('side-open');
    if (persist) { try { localStorage.setItem(SIDE_KEY, sideClosed ? '1' : '0'); } catch (e) {} }
    syncSide();
  }
  function closeSide() { body.classList.remove('side-open'); scrim.hidden = true; syncSide(); }
  if (sideClosed) body.classList.add('side-closed');

  if (mq.addEventListener) mq.addEventListener('change', syncSide);
  else if (mq.addListener) mq.addListener(syncSide);

  burger.addEventListener('click', function () {
    if (!mq.matches && !classOn && body.classList.contains('side-closed')) {
      setSideClosed(false, true);
      btnCollapse.focus();
      return;
    }
    var on = !body.classList.contains('side-open');
    body.classList.toggle('side-open', on);
    scrim.hidden = !on;
    syncSide();
    if (on) (side.querySelector('a.on') || side.querySelector('a')).focus();
  });

  btnCollapse.addEventListener('click', function () {
    if (mq.matches || classOn) {
      closeSide();
      burger.focus();
    } else {
      setSideClosed(true, true);
      burger.focus();
    }
  });
  scrim.addEventListener('click', closeSide);

  var FS_MIN = 15, FS_MAX = 30, fs = 0, fsBeforeClass = 0;
  try { fs = +localStorage.getItem(FS_KEY) || 0; } catch (e) {}
  function setFs(v, keep) {
    fs = Math.max(FS_MIN, Math.min(FS_MAX, v));
    root.style.setProperty('--fs', fs + 'px');
    if (!keep) { try { localStorage.setItem(FS_KEY, String(fs)); } catch (e) {} }
  }
  function baseFs() { return fs || parseFloat(getComputedStyle(root).fontSize) || 18; }
  if (fs) setFs(fs, true);
  document.getElementById('btnSmall').addEventListener('click', function () { setFs(baseFs() - 1); });
  document.getElementById('btnBig').addEventListener('click', function () { setFs(baseFs() + 1); });

  var btnClass = document.getElementById('btnClass');
  function setClass(on) {
    classOn = on;
    showAns = false;
    closePagerPrompt();
    closeSide();
    body.classList.toggle('class-mode', on);
    body.classList.toggle('side-closed', on ? true : sideClosed);
    if (!on && sheetOn) setSheet(false);
    else if (on && PAGES[lastPage] && PAGES[lastPage].ch) {
      var sh = document.getElementById('sheet');
      if (sh) stopVideos(sh);
      observeSheet(lastPage);
      syncPager(lastPage);
    }
    btnClass.textContent = on ? '수업 모드 끄기' : '수업 모드 켜기';
    btnClass.setAttribute('aria-pressed', String(on));
    refreshMarks();
    syncSide();
    if (on) {
      burger.focus();
      fsBeforeClass = fs;
      setFs(Math.max(baseFs(), 24), true);
      try { if (!document.fullscreenElement && root.requestFullscreen) root.requestFullscreen().catch(function () {}); } catch (e) {}
    } else {
      if (fsBeforeClass) setFs(fsBeforeClass, true);
      else { fs = 0; root.style.removeProperty('--fs'); }
      try { if (document.fullscreenElement) Promise.resolve(document.exitFullscreen()).catch(function () {}); } catch (e) {}
      if (mq.matches || sideClosed) burger.focus();
      else btnClass.focus();
    }
  }
  btnClass.setAttribute('aria-pressed', 'false');
  btnClass.addEventListener('click', function () { setClass(!classOn); });

  document.getElementById('btnFull').addEventListener('click', function () {
    var fail = function () { toast('이 기기에서는 전체 화면을 쓸 수 없어요.'); };
    try { Promise.resolve(document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(fail); } catch (e) { fail(); }
  });
  document.getElementById('btnPrint').addEventListener('click', function () { window.print(); });
  document.querySelector('.skip').addEventListener('click', function (e) { e.preventDefault(); jump(); view.focus({ preventScroll: true }); });

  nav.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (a && a.getAttribute('href') === location.hash) {
      e.preventDefault();
      closeSide();
      jump();
    }
  });

  if (stepRibbon) {
    stepRibbon.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (a && a.getAttribute('href') === location.hash) {
        e.preventDefault();
        jump();
      }
    });
  }

  syncSide();

  document.getElementById('prev').addEventListener('click', function () { closePagerPrompt(); go(-1); });
  document.getElementById('next').addEventListener('click', function () {
    var p = PAGES[lastPage];
    if (p && p.ch && !classOn && !TEACHER) {
      var left = p.ch.sheet.filter(function (q) { return !answered(q); }).length;
      if (left > 0) { showPagerPrompt(left); return; }
    }
    closePagerPrompt();
    go(1);
  });

  document.getElementById('pgDo').addEventListener('click', function () {
    closePagerPrompt();
    var p = PAGES[lastPage];
    if (!p || !p.ch) return;
    var action = this.dataset.action;
    if (action === 'submit') {
      location.hash = 'submit';
    } else if (action === 'first-unanswered') {
      focusFirstUnanswered(p);
    } else if (action === 'to-sheet') {
      if (classOn && !sheetOn) setSheet(true);
      var targetHash = '#' + p.id + '?sheet';
      if (location.hash === targetHash) jump();
      else location.hash = targetHash;
    }
  });

  document.getElementById('pagerPrompt').addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    if (btn.classList.contains('prompt-sheet')) {
      closePagerPrompt();
      focusFirstUnanswered(PAGES[lastPage]);
    } else if (btn.classList.contains('prompt-skip')) {
      closePagerPrompt();
      go(1);
    }
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('#pagerPrompt, #next')) closePagerPrompt();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (body.classList.contains('side-open')) { closeSide(); burger.focus(); return; }
      var prompt = document.getElementById('pagerPrompt');
      if (prompt && !prompt.hidden) { closePagerPrompt(); document.getElementById('next').focus(); return; }
    }
    if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName || '') ||
        e.target.getAttribute('role') === 'tab') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1);
  });

  route();
})();
