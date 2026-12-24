/* 국악기 · 수업과 학습지 — 화면 그리기·학습지 저장·채점·제출
 * 악기 내용은 data.js, 문항은 questions.js, 영상 구간은 video-data.js, 사진 출처는 assets.js.
 * classroom.js 가 이 파일보다 먼저 실행되어야 해요.
 * 화면은 '책가도 전시관': 시작 화면의 책가도(shelf.js)에서 칸을 고르면 그 악기의 방으로 들어가요.
 * 악기 모형을 돌리고 가까이 보고 떨림을 보여 주는 무대는 stage.js, 모형 정보는 obj.js 예요.
 * 저장·채점·제출·길찾기·수업 모드 규칙은 화면을 바꾸기 전과 같아요.
 */
(function () {
  'use strict';
  var INST = window.INSTRUMENTS || [], CQ = window.CLASS_QUESTIONS || [], RV = window.REVIEW || [];
  var REVIEW_VERSION = window.REVIEW_VERSION || 1, PV = window.PERFORMANCE_VIDEO || { scenes: [] };
  var CR = window.Classroom || null;
  var TEACHER = !!(CR && CR.teacher);
  var KEY = 'gugak-class-v1', FS_KEY = 'gugak-class-fs';
  var SHARE_URL = 'https://dallalan2277-lab.github.io/classroom-hub/gugak-class/';

  var IBY = {}; INST.forEach(function (x) { IBY[x.id] = x; });
  var ABY = {}; (window.ASSETS || []).forEach(function (a) { ABY[a.id] = a; });
  var VST = {}; PV.scenes.forEach(function (s) { VST[s.id] = +s.start || 0; });
  var STARTS = PV.scenes.map(function (s) { return +s.start || 0; }).filter(function (v, k, a) { return a.indexOf(v) === k; }).sort(function (a, b) { return a - b; });
  function nextStart(st) { for (var k = 0; k < STARTS.length; k++) if (STARTS[k] > st) return STARTS[k]; return 0; }
  // 해설 없이 그 악기 소리만 나오는 구간. 없으면 null(예전처럼 해설 시작부터 틀어요)
  var VLS = {}; PV.scenes.forEach(function (s) {
    var l = s.listen; if (l && l.length === 2 && +l[1] > +l[0]) VLS[s.id] = [+l[0], +l[1]];
  });
  var ST = window.Stage || { html: function () { return ''; }, controls: function () { return ''; }, mount: function () {}, clear: function () {}, has: function () { return false; }, thumb: function () { return ''; }, reduce: function () { return true; } };
  var WORD = { wind: '숨', strings: '줄', perc: '두드림' };
  // 무엇이 떨리나: 무대의 '무엇이 떨리나' 단추를 누르면 나오는 한 줄 설명
  var VIB = {
    '01': '입김이 취구 모서리에 부딪혀 관 속의 공기가 떨려요.', '02': '관 속의 공기가 떨리고, 청공에 붙인 청도 함께 떨려요.', '03': '입에 문 겹서가 떨리면서 관 속의 공기를 울려요.',
    '04': '입김이 취구 모서리에 부딪혀 관 속의 공기가 떨려요.', '05': '관 아래에 붙은 쇠청이 떨리면서 관 속의 공기를 울려요.', '06': '입김을 불면 흙 몸체 안에 든 공기가 떨려요.',
    '07': '입에 문 겹서가 떨리면서 관 속의 공기를 울려요.', '21': '입술이 떨리면서 긴 금속 관 속의 공기를 울려요.', '22': '입술이 떨리면서 소라 껍데기 속의 공기를 울려요.',
    '08': '활로 문지른 줄이 떨리고, 그 떨림을 울림통이 키워요.', '09': '술대로 뜯거나 친 줄이 떨리고, 그 떨림을 울림통이 키워요.', '10': '손가락으로 뜯은 줄이 떨리고, 그 떨림을 울림통이 키워요.', '11': '활로 문지른 두 줄이 떨리고, 그 떨림을 울림통이 키워요.', '12': '채로 친 금속 줄이 떨려요. 그래서 양금은 현악기예요.',
    '13': '망치로 친 종의 몸체가 떨려요.', '14': '망치로 친 돌의 몸체가 떨려요.', '15': '채로 친 작은 징의 몸체가 떨려요.', '16': '서로 부딪친 나무판이 떨려요.', '17': '방망이로 친 나무 상자가 떨려요.', '18': '채로 치고 긁은 나무 몸체가 떨려요.', '19': '채로 두드린 흙 몸체가 떨려요.', '20': '두드린 양쪽 가죽이 떨려요.'
  };
  var CMP = { '01': '02', '02': '01', '03': '04', '04': '01', '05': '02', '06': '19', '07': '03', '08': '10', '09': '10', '10': '09', '11': '08', '12': '13', '13': '14', '14': '13', '15': '13', '16': '17', '17': '18', '18': '17', '19': '06', '20': '16', '21': '07', '22': '21' };
  // 전체 모양·개수·양쪽·자세를 보라는 단서(0부터)는 확대하지 않고 정면 전체를 보여 줘요. 확대하면 그 말을 확인할 수 없어요
  var WHOLE = { '01': [0, 2], '02': [0], '03': [0], '04': [0], '05': [0], '06': [0, 1], '08': [0], '11': [1], '12': [0], '13': [1], '14': [2], '15': [1], '16': [1], '17': [0], '18': [0], '19': [0], '20': [1], '21': [0, 2], '22': [0, 2] };
  var FAMCH = { '관악기': 'wind', '현악기': 'strings', '타악기': 'perc' };
  function fam(f) { return INST.filter(function (x) { return x.family === f; }); }

  /* ---------- 장 구성 ---------- */
  function rq(i) { return { t: 'q', kind: 'review', key: String(i), q: RV[i] }; }
  var CH = [
    { id: 'kind', nav: '무엇이 떨리나', time: '10분', title: '무엇이 떨리나',
      lead: '국악기는 소리를 내는 방법에 따라 세 가족으로 나눠요. 숨, 줄, 두드림을 떠올려 봐요.',
      items: CQ.map(function (q, i) { return { t: 'q', kind: 'classification', key: String(i), q: q }; }) },
    { id: 'wind', nav: '관악기', time: '20분', title: '관악기 — 숨을 불어요', family: '관악기',
      lead: '숨을 불어 관 속의 공기를 떨게 해요. ' + fam('관악기').length + '가지 악기를 차례로 살펴봐요.',
      scene: { img: 'madang-wind.webp', alt: '대숲 사이로 바람이 불고, 한 연주자가 옆으로 대를 불어요', one: '입에 닿는 부분과 관의 모양을 살펴보세요. 가로로 불까요, 세로로 불까요?' },
      items: [0, 1, 2, 3, 4].map(rq) },
    { id: 'strings', nav: '현악기', time: '15분', title: '현악기 — 줄이 떨려요', family: '현악기', split: true,
      lead: '줄을 뜯고, 문지르고, 쳐서 소리를 내요. ' + fam('현악기').length + '가지 악기를 살펴봐요.',
      scene: { img: 'madang-strings.webp', alt: '줄을 뜯는 손가락, 활로 줄을 긋는 손, 가는 채로 줄을 치는 손', one: '줄을 어떻게 울릴까요? 손가락, 술대, 활, 채의 차이를 찾아보세요.' },
      items: [6, 7, 8, 9].map(rq) },
    { id: 'perc', nav: '타악기', time: '20분', title: '타악기 — 두드려요', family: '타악기',
      lead: '몸체나 가죽을 쳐서 소리를 내요. ' + fam('타악기').length + '가지 악기를 살펴봐요.',
      scene: { img: 'madang-perc.webp', alt: '궁궐 뜰 아침, 가죽 북과 매달린 돌, 매달린 쇠, 나무 상자', one: '재료와 모양에 주목해요. 가락을 내는 악기와 시작·끝을 알리는 악기도 있어요.' },
      items: [10, 11, 12, 13].map(rq) },
    { id: 'listen', nav: '귀로 구별하기', time: '15분', title: '귀로 구별하기',
      lead: '이제 눈을 감고 소리만으로 악기 가족을 맞혀 봐요.',
      items: [{ t: 'text', field: 'listen', max: 400, prompt: '소리만 듣고 악기 가족을 맞힌 방법을 적어 보세요. 어떤 소리가 단서였나요?' }] },
    { id: 'check', nav: '확인', time: '10분', title: '22종 한눈에',
      lead: '배운 악기를 가족별로 다시 모아 봐요.',
      items: [rq(5), { t: 'text', field: 'reflection', max: 1000, prompt: '오늘 배운 악기 가운데 가장 기억에 남는 악기와 그 까닭을 적어 보세요.' }] }
  ];
  var PAGES = [{ id: 'start', nav: '시작' }].concat(CH.map(function (c) { return { id: c.id, nav: c.nav, ch: c }; }), [{ id: 'submit', nav: '제출' }]);
  var SPLIT = 0; CH.forEach(function (c, k) { if (c.split) SPLIT = k; });
  function part(k) { return k <= SPLIT ? 1 : 2; }
  var SESSIONS = ['소리 내는 법 · 관악기·현악기', '타악기 · 귀로 구별하기·확인'];
  function isSessionEnd(cIdx) { return cIdx === SPLIT || cIdx === CH.length - 1; }
  function sessionChapters(s, exact) {
    return CH.filter(function (_, k) { return exact ? part(k) === s : part(k) <= s; });
  }
  function sessionReviewIndices(s, exact) {
    var list = [];
    sessionChapters(s, exact).forEach(function (c) {
      c.items.forEach(function (it) { if (it.t === 'q' && it.kind === 'review') list.push(+it.key); });
    });
    return list;
  }
  function sessionInst(s, exact) {
    return INST.filter(function (x) {
      var sess = x.family === '타악기' ? 2 : 1;
      return exact ? sess === s : sess <= s;
    });
  }

  var view = document.getElementById('view'), nav = document.getElementById('nav');
  var root = document.documentElement, body = document.body;
  var state, showAns = false, sending = false, lastPage = -1, sheetOn = false, classOn = false;
  var curTab = {}, coverOn = true, adOff = false, revealed = {}, nowG = '', warmPick = {};
  var sheetObserver = null, sheetVisible = false, submitConfirm = 0;

  /* ---------- 저장 ---------- */
  var saveOk = true, saveWarned = false;
  function fresh() { return { checks: {}, answers: {}, learned: {}, notes: {}, classification: {}, review: {}, first: {}, reflection: '', reviewVersion: REVIEW_VERSION, listen: '', lg: {}, done: null, owner: null }; }
  function plain(o) { return o && typeof o === 'object' && !Array.isArray(o); }
  function load() {
    var s = fresh();
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (plain(o)) {
        ['checks', 'answers', 'learned', 'notes', 'classification', 'review', 'first', 'lg'].forEach(function (k) { if (plain(o[k])) s[k] = o[k]; });
        if (typeof o.reflection === 'string') s.reflection = o.reflection.slice(0, 1000);
        if (typeof o.listen === 'string') s.listen = o.listen.slice(0, 400);
        if (plain(o.done)) s.done = o.done;
        if (o.owner) s.owner = String(o.owner);
        if (o.reviewVersion !== REVIEW_VERSION) {
          s.review = {};
          Object.keys(s.first).forEach(function (k) { if (k.indexOf('review:') === 0) delete s.first[k]; });
          s.done = null;
        }
      }
    } catch (e) {}
    s.reviewVersion = REVIEW_VERSION;
    // 방향키로 고르고 확정하기 전에 새로고침한 답도 첫 답으로 세요(화면에는 답한 것으로 보이는데 0점이 되지 않게)
    ['answers', 'classification', 'review'].forEach(function (k) { Object.keys(s[k]).forEach(function (i) { if (s[k][i] && !s.first[k + ':' + i]) s.first[k + ':' + i] = s[k][i]; }); });
    INST.forEach(function (x) { if (s.answers[x.id] === x.answer) s.learned[x.id] = true; });
    return s;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); saveOk = true; }
    catch (e) {
      saveOk = false;
      if (!saveWarned) { saveWarned = true; toast('이 기기에 답이 저장되지 않아요. 제출할 때까지 이 화면을 닫지 마세요.'); }
      var w = document.getElementById('saveWarn'); if (w) w.hidden = false;
    }
  }
  function answerSig() { return JSON.stringify([state.answers, state.classification, state.review, state.notes, state.reflection, state.listen]); }
  function answerSignature(s) {
    if (!s) return answerSig();
    var instAllowed = {}, revAllowed = {}, a = {}, n = {}, r = {};
    sessionInst(s).forEach(function (x) { instAllowed[x.id] = 1; });
    sessionReviewIndices(s).forEach(function (k) { revAllowed[String(k)] = 1; });
    Object.keys(state.answers).forEach(function (k) { if (instAllowed[k]) a[k] = state.answers[k]; });
    Object.keys(state.notes).forEach(function (k) { if (instAllowed[k]) n[k] = state.notes[k]; });
    Object.keys(state.review).forEach(function (k) { if (revAllowed[k]) r[k] = state.review[k]; });
    return JSON.stringify([a, state.classification, r, n, s >= 2 ? state.reflection : '', s >= 2 ? state.listen : '']);
  }
  state = load();
  // 이 기기에 남은 답과 체크를 지우고 처음부터: 학생이 바뀔 때, 선생님이 '새 반으로 시작'을 누를 때
  function wipe() {
    stopVideos();
    try { localStorage.removeItem(KEY); } catch (e) {}
    state = fresh(); warmPick = {}; revealed = {}; curTab = {}; coverOn = true; if (sheetOn) setSheet(false); showAns = false; sending = false; submitConfirm = 0; lastPage = -1;
    route();
  }
  document.addEventListener('classroom:switch', wipe);
  if (CR && CR.ready && CR.ready.then) CR.ready.then(function (st) {
    if (!st) return;
    var changed = !!(state.owner && st.num && state.owner !== st.num); if (changed) state = fresh();
    state.owner = st.num || state.owner; save(); if (changed) route(true);   // 같은 학생이면 방금 그린 화면을 또 그리지 않아요
  });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(msg) { var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 2600); }
  function mmss(s) { s = +s || 0; return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function art(file, alt, cls, w, h) {
    return '<div class="' + cls + '"><img class="art-img" src="img/' + file + '" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '" loading="lazy" decoding="async"></div>';
  }

  /* ---------- 채점 ---------- */
  function instQ(x) { return { q: x.question, options: x.options, answer: x.answer, explain: x.explanation, why: {} }; }
  function itemFilled(it) { return it.t === 'q' ? !!state[it.kind][it.key] : String(state[it.field] || '').trim() !== ''; }
  function isDone(id) { return !!state.learned[id]; }
  function firstScore(kind, list, keyOf, answerOf) {
    var r = { ok: 0, wrong: [], tried: 0 };
    list.forEach(function (x, i) {
      var f = state.first[kind + ':' + keyOf(x, i)]; if (!f) return;
      r.tried++; if (f === answerOf(x)) r.ok++; else r.wrong.push(i);
    });
    return r;
  }
  function stageCount() {
    var n = INST.filter(function (x) { return isDone(x.id); }).length;
    if (CQ.every(function (q, i) { return state.classification[i]; })) n++;
    if (RV.every(function (q, i) { return state.review[i]; })) n++;
    return n;
  }
  // 붙여 넣은 제어 문자는 전송할 때 \u0000 꼴로 길어져 한도를 넘길 수 있어 빼요
  function clean(s) { return String(s || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim(); }
  function result(targetSession) {
    targetSession = targetSession || 2;
    var rvIndices = sessionReviewIndices(targetSession);
    var rvScoped = firstScore('review', rvIndices.map(function (i) { return RV[i]; }), function (_, idx) { return rvIndices[idx]; }, function (q) { return q.answer; });
    var rvAll = firstScore('review', RV, function (q, i) { return i; }, function (q) { return q.answer; });
    var cl = firstScore('classification', CQ, function (q, i) { return i; }, function (q) { return q.answer; });
    var ia = firstScore('answers', INST, function (x) { return x.id; }, function (x) { return x.answer; });
    var learned = INST.filter(function (x) { return isDone(x.id); }).length;
    var sessionScores = [];
    for (var s = 1; s <= targetSession; s++) {
      var sIdx = sessionReviewIndices(s, true);
      var sRv = firstScore('review', sIdx.map(function (i) { return RV[i]; }), function (_, idx) { return sIdx[idx]; }, function (q) { return q.answer; });
      sessionScores.push(s + '차시 ' + sRv.ok + '/' + sIdx.length);
    }
    var answers = {
      '복습 첫 시도 정답': rvAll.ok + ' / ' + RV.length + ' (푼 문항 ' + rvAll.tried + ')',
      '분류 첫 시도 정답': cl.ok + ' / ' + CQ.length + ' (푼 문항 ' + cl.tried + ')',
      '악기 확인 문제 첫 시도 정답': ia.ok + ' / ' + INST.length + ' (푼 문항 ' + ia.tried + ')',
      '악기 확인 첫 오답': ia.wrong.length ? ia.wrong.map(function (i) { return INST[i].name; }).join(', ') : '없음',
      '복습 첫 오답 문항': rvAll.wrong.length ? rvAll.wrong.map(function (i) { return i + 1; }).join(', ') : '없음',
      '악기 학습 완료': learned + ' / ' + INST.length,
      '복습 완료': RV.every(function (q, i) { return state.review[i]; }) ? '예' : '아니요',
      '전체 진도': stageCount() + ' / ' + (INST.length + 2) + '단계',
      '악기 확인 고른 답': INST.filter(function (x) { return state.answers[x.id]; }).map(function (x) { return x.name + ': ' + state.answers[x.id]; }).join(' / ').slice(0, 1900) || '없음',
      '오늘의 돌아보기': clean(state.reflection).slice(0, 1000),
      '듣기 메모': clean(state.listen).slice(0, 400),
      '제출 차시': targetSession + '차시까지',
      '차시별 점수': sessionScores.join(' · ')
    };
    INST.forEach(function (x) { var n = clean(state.notes[x.id]); if (n) answers['메모 ' + x.name] = n.slice(0, 300); });
    return {
      score: rvScoped.ok,
      total: rvIndices.length,
      wrong: rvScoped.wrong.map(function (j) { return '복습 ' + (rvIndices[j] + 1); }),
      answers: answers
    };
  }

  /* ---------- 문항 조각 ---------- */
  // kind: classification | review | answers(악기 확인 문제), key: 문항 번호나 악기 id
  // 정답 보기는 자리마다 따로 켜요: 'room' 악기 방 · 'sheet' 장 학습지 · 'check' 6장 22종. 다음 문제의 정답이 묻기 전에 보이지 않게요
  function ansBtn(w) { return '<button type="button" class="mini ansBtn" data-ans="' + w + '" aria-pressed="' + (showAns === w) + '">' + (showAns === w ? '정답 숨기기' : '정답 보기') + '</button>'; }
  function qBlock(kind, key, q, n, wide) {
    var open = showAns === (kind === 'answers' ? 'room' : 'sheet'), v = state[kind][key] || '', show = !classOn || open, name = 'q-' + kind + '-' + key;
    var cls = show && v ? (v === q.answer ? ' is-ok' : ' is-no') : '';
    var fb = '';
    if (show && v) fb = v === q.answer ? '<b class="ok">맞았어요.</b> ' + esc(q.explain)
      : '<b class="no">다시 생각해 봐요.</b> ' + esc((q.why && q.why[v]) || '위의 설명과 관찰 체크를 다시 읽고 다른 답을 골라 보세요.');
    else if (open) fb = '<b class="ok">정답: ' + esc(q.answer) + '</b> ' + esc(q.explain);
    var tip = fb && v ? ' aria-describedby="' + name + '-f"' : '';
    return '<div class="q q-radio' + (wide ? ' q-wide' : '') + cls + '" id="' + name + '" data-n="' + n + '"><p class="q-p"><i>' + n + '</i><span id="' + name + '-t">' + esc(q.q) + '</span></p>' +
      '<div class="opts" role="radiogroup" aria-labelledby="' + name + '-t">' + q.options.map(function (o) {
        var isAns = open && o === q.answer;
        return '<label' + (isAns ? ' class="ans"' : '') + '><input type="radio" name="' + name + '" data-kind="' + kind + '" data-key="' + esc(key) + '" value="' + esc(o) + '"' + (o === v ? ' checked' + tip : '') + '><span>' + esc(o) + (isAns ? '<span class="sr"> (정답)</span>' : '') + '</span></label>';
      }).join('') + '</div>' + (fb ? '<p class="fb" id="' + name + '-f">' + fb + '</p>' : '') + '</div>';
  }
  function textBlock(it, n) {
    var v = String(state[it.field] || '');
    return '<div class="q q-text q-wide"><p class="q-p"><i>' + n + '</i><span>' + esc(it.prompt) + '</span></p>' +
      '<textarea data-field="' + it.field + '" rows="4" maxlength="' + it.max + '" aria-label="생각 쓰기">' + esc(v) + '</textarea><span class="cc">' + v.length + ' / ' + it.max + '</span></div>';
  }
  function sheetCount(c) { return c.items.filter(itemFilled).length; }
  function progressMessage(count, total) {
    return count === total ? '이 장 학습지를 다 풀었어요.' : total + '문항 중 <b>' + count + '문항</b>에 답했어요.';
  }
  function nextLink(c, idx, done) {
    var nextP = PAGES[idx + 2];
    if (isSessionEnd(idx)) {
      var sess = part(idx);
      var ready = done || !c.items.length;
      var submitBtn = '<a class="end-go' + (ready ? ' is-ready' : '') + '" href="#submit?s=' + sess + '">' + sess + '차시 제출하기</a>';
      if (nextP.id === 'submit') return submitBtn;
      return submitBtn + '<a class="end-go" href="#' + nextP.id + '">다음 차시 · ' + (idx + 2) + '장 ' + esc(nextP.nav) + '</a>';
    }
    return '<a class="end-go' + (done ? ' is-ready' : '') + '" href="#' + nextP.id + '">다음 장 · ' + (idx + 2) + '장 ' + esc(nextP.nav) + '</a>';
  }
  function sheetHTML(c, idx) {
    var total = c.items.length, count = sheetCount(c), done = count === total;
    var note = TEACHER ? '교사 모드예요. 답을 보내지 않고 이 기기에만 남겨요. 반이 바뀌면 시작 화면에서 ‘새 반으로 시작’을 눌러 주세요.' : '';   // 정답 보기 단추는 교사 주소(?교사)에서만 만들어요
    var units = c.items.map(function (it, i) { return { it: it, i: i, wide: it.t !== 'q' }; });
    for (var start = 0; start < units.length; ) {
      if (units[start].wide) { start++; continue; }
      var end = start;
      while (end < units.length && !units[end].wide) end++;
      if ((end - start) % 2 === 1) units[end - 1].wide = true;
      start = end;
    }
    var qsHTML = units.map(function (u) {
      return u.it.t === 'q' ? qBlock(u.it.kind, u.it.key, u.it.q, u.i + 1, u.wide) : textBlock(u.it, u.i + 1);
    }).join('');
    return '<section class="sheet" id="sheet" aria-labelledby="sheetTitle">' +
      '<header class="sheet-head"><div><h2 id="sheetTitle">이 장 학습지 · ' + total + '문항</h2>' +
      '<p class="sheet-of">' + (idx + 1) + '장 · ' + esc(c.title) + '</p></div><span class="cnt" id="cnt">' + count + ' / ' + total + '</span></header>' +
      '<div class="sheet-body">' +
      '<p class="warn" id="saveWarn"' + (saveOk ? ' hidden' : '') + '>이 기기에 답을 저장하지 못했어요. 제출할 때까지 이 화면을 닫거나 새로고침하지 마세요.</p>' +
      (note ? '<p class="t-note"><span>' + note + '</span> ' + ansBtn('sheet') + '</p>' : '') +
      '<div class="sheet-qs">' + qsHTML + '</div>' +
      '<div class="sheet-end' + (done ? ' is-done' : '') + '" id="sheetEnd">' +
        '<p class="end-msg" id="endMsg">' + progressMessage(count, total) + '</p>' +
        '<div class="sheet-end-acts">' + nextLink(c, idx, done) + '</div>' +
      '</div></div></section>';
  }

  /* ---------- 악기 탭 ---------- */
  var LIC = {
    'KOGL Type 1: Attribution': ['공공누리 제1유형(출처표시)', 'https://www.kogl.or.kr/info/licenseType1.do'],
    'KOGL Type 4: Attribution + Noncommercial + No Derivatives': ['공공누리 제4유형(출처표시·비상업적 이용·변경금지)', 'https://www.kogl.or.kr/info/licenseType4.do']
  };
  function licHTML(l) {
    if (LIC[l]) return '<a href="' + LIC[l][1] + '" target="_blank" rel="noopener">' + esc(LIC[l][0]) + '</a>';
    var m = /CC BY-SA (\d)\.0/.exec(l || '');
    return m ? '<a href="https://creativecommons.org/licenses/by-sa/' + m[1] + '.0/" target="_blank" rel="noopener">' + esc(l) + '</a>' : esc(l || '');
  }
  // near: 모형 바로 옆에서 여는 재생 자리(무대의 '소리 듣기' 단추로 열고 닫아요)
  function miniVid(x, near) {
    if (!(x.id in VST) || !PV.videoId) return '';
    var ls = VLS[x.id], st = ls ? ls[0] : VST[x.id], en = ls ? ls[1] : (nextStart(st) || st + 30);
    var solo = !!(ls || (en - st) <= 20);
    return '<figure class="vid mini"' + (near ? ' hidden' : '') + ' data-yt="' + esc(PV.videoId) + '" data-start="' + st + '" data-end="' + en + '">' +
      (near ? '<p class="vid-tip" role="status"></p>' : '<button class="vid-play" type="button" aria-label="' + esc(x.name) + ' 소리 듣기 영상 재생"><span class="play" aria-hidden="true"></span>소리 듣기 · ' + mmss(st) + '부터</button>') +
      '<figcaption><span class="play-mode' + (solo ? ' is-solo' : '') + '">' + (solo ? '태블릿 · 각자 짧게' : '칠판 · 다 같이') + '</span> <small>' + esc(PV.credit || '') + '</small></figcaption></figure>';
  }
  // 수업 모드에서 정답을 가렸으면 ✓도 감춰요(맞혔는지가 칠판에 드러나지 않게)
  function showDone(id, w) { return isDone(id) && (!classOn || showAns === w); }
  function triedWrong(id) { return !!state.answers[id] && !isDone(id) && !classOn; }
  // 진열대에서 이 악기가 차지하는 너비 비율과 칸(px)
  function grow(x) { var m = ST.has(x.id) && ST.info(x.id); return Math.max(.62, Math.min(2.1, m ? m.t[0] / m.t[1] : 1)); }
  function slot(x) { var sum = 0; fam(x.family).forEach(function (y) { sum += grow(y); }); return Math.max(grow(x) * 76, window.innerWidth * .95 * grow(x) / sum); }
  function tabLabel(x) { var ok = showDone(x.id, 'room'); return ST.thumb(x.id, slot(x), Math.min(248, window.innerHeight * .34 - 68)) + '<span class="tn' + (ok ? ' has-ck' : '') + '">' + esc(x.name) + (ok ? '<small class="ck">확인함</small>' : '') + '</span>'; }
  function shape(id) { var m = ST.has(id) && ST.info(id); if (!m) return 'photo'; var a = m.w / m.h; return a > 1.55 ? 'wide' : a < .75 ? 'tall' : 'square'; }
  function photoHTML(x) {
    var a = ABY[x.id] || {};
    return a.img ? '<figure class="ph"><div class="ph-frame"><img class="art-img" src="' + esc(a.img) + '" width="' + (a.w || 800) + '" height="' + (a.h || 600) + '" alt="' + esc(x.name) + ' 사진" loading="lazy" decoding="async"></div>' +
      '<figcaption>사진: ' + esc(a.credit || '') + ' · ' + licHTML(a.license) + '<br>' +
      (a.source ? '<a href="' + esc(a.source) + '" target="_blank" rel="noopener">사진 원본 및 이용 조건</a>' : '') +
      (x.source ? '<a href="' + esc(x.source) + '" target="_blank" rel="noopener">국악사전 설명</a>' : '') + '</figcaption></figure>' : '';
  }
  // 방은 지금 고른 악기 하나만 만들어 둬요(9개를 한꺼번에 만들면 느린 태블릿에서 오래 멈추고 그림이 메모리에 쌓여요). 쓴 답은 state에 있어서 다시 만들어도 그대로예요
  function panelHTML(c, list, x, k, sel) {
    return '<div class="tp room" role="tabpanel" data-shape="' + shape(x.id) + '" id="p-' + esc(x.id) + '" aria-labelledby="t-' + esc(x.id) + '"' + (sel ? '' : ' hidden') + ' tabindex="0">' + (sel ? roomHTML(c, list, x, k) : '') + '</div>';
  }
  function roomHTML(c, list, x, k) {
    var checks = state.checks[x.id] || [], note = String(state.notes[x.id] || ''), sh = shape(x.id);
    var nx = list[k + 1], cm = IBY[CMP[x.id]];
    var next = fromCheck ? '<a class="next-md" href="#check?i-' + esc(x.id) + '"><span><small>다 했으면</small><b>6장으로 돌아가기</b></span></a>'
      : nx ? '<button type="button" class="next-md" data-next="t-' + esc(nx.id) + '">' + ST.thumb(nx.id, 280, 190) + '<span><small>다음 악기</small><b>' + esc(nx.name) + '</b></span></button>'
      : '<a class="next-md is-sheet" href="#' + c.id + '?sheet"><span><small>이 장의 마지막 악기예요</small><b>학습지로 가기</b></span></a>';
    var stage = sh === 'photo' ? photoHTML(x) : ST.html(x.id, esc(x.name)) + ST.controls(x.id, esc(x.name), esc(VIB[x.id] || ''), !!miniVid(x));
    return '<div class="look">' +
        '<div class="show">' + stage + '</div>' +
        '<h3 class="name" data-len="' + x.name.length + '">' + esc(x.name) + '</h3>' +
        '<div class="tell">' + (sh === 'photo' ? '' : miniVid(x, true)) + '<p class="desc">' + esc(x.description) + '</p>' +
          '<dl class="facts"><div><dt>가족</dt><dd>' + esc(x.family) + '</dd></div><div><dt>소리 내는 법</dt><dd>' + esc(x.method) + '</dd></div><div><dt>재료</dt><dd>' + esc(x.material) + '</dd></div></dl></div>' +
        '<div class="see"><h4>관찰하고 체크해요 <span class="n" id="n-' + esc(x.id) + '">' + checks.length + ' / ' + x.clues.length + '</span></h4>' +
          '<ul class="clues">' + x.clues.map(function (t, i) { return '<li><label><input type="checkbox" data-clue="' + esc(x.id) + '" value="' + i + '"' + (checks.indexOf(i) >= 0 ? ' checked' : '') + '><span>' + esc(t) + '</span></label></li>'; }).join('') + '</ul>' +
          (sh === 'photo' ? '' : '<p class="see-how">단서를 체크하면 그 부분을 가까이, 또는 전체 모양을 보여 줘요.</p>') + '</div>' +
      '</div>' +
      '<div class="beside">' +
        (miniVid(x) ? '<section class="hear"><h4>소리 듣기</h4>' + miniVid(x) + '</section>' : '') +
        (sh === 'photo' ? '' : '<section class="real"><h4>실물 사진</h4>' + photoHTML(x) + '</section>') +
        (x.compare ? '<section class="cmpbox"><h4>비교해서 기억해요</h4>' + (cm && ST.has(x.id) && ST.has(cm.id) ? '<div class="pair' + (/^(0102|0201)$/.test(x.id + cm.id) ? ' is-len' : '') + '"><span>' + ST.thumb(x.id) + '<b>' + esc(x.name) + '</b></span><a href="#' + FAMCH[cm.family] + '?i-' + esc(cm.id) + '">' + ST.thumb(cm.id) + '<b>' + esc(cm.name) + '</b></a></div>' : '') + '<p>' + esc(x.compare) + '</p>' +
          (x.extra ? '<details class="ext"><summary>더 알아보기</summary><p>' + esc(x.extra) + '</p></details>' : '') + '</section>' : '') +
      '</div>' +
      '<div class="card-q"><div class="card-in">' + qBlock('answers', x.id, instQ(x), '?') +
      '<div class="q pad"><textarea data-note="' + esc(x.id) + '" rows="2" maxlength="300" aria-label="' + esc(x.name) + ' 메모" placeholder="이 악기를 친구에게 설명한다면? 기억할 단서를 내 말로 적어 보세요.">' + esc(note) + '</textarea><span class="cc">' + note.length + ' / 300</span></div>' +
      (TEACHER ? '<p class="t-note">' + ansBtn('room') + '</p>' : '') +
      '</div>' + next + '</div>';
  }
  function tabsHTML(c) {
    var list = fam(c.family), sel = curTab[c.id] && IBY[curTab[c.id]] && IBY[curTab[c.id]].family === c.family ? curTab[c.id] : list[0].id;
    curTab[c.id] = sel;
    return '<div class="tabs"><div class="tl" role="tablist" aria-label="' + esc(c.family) + '">' + list.map(function (x) {
      var on = x.id === sel;
      return '<button type="button" role="tab" id="t-' + esc(x.id) + '" data-id="' + esc(x.id) + '" style="--g:' + grow(x).toFixed(2) + '" aria-controls="p-' + esc(x.id) + '" aria-selected="' + on + '" tabindex="' + (on ? '0' : '-1') + '">' + tabLabel(x) + '</button>';
    }).join('') + '</div>' + list.map(function (x, k) { return panelHTML(c, list, x, k, x.id === sel); }).join('') + '</div>';
  }
  function askHTML(q, small) { return '<div class="bigq"><p>' + q + '</p><small>' + small + '</small></div>'; }

  /* ---------- 장 본문 ---------- */
  var WARMUP = ['02', '10', '20'];
  function warmRange(id) {
    var ls = VLS[id];
    if (ls) return [ls[0], Math.min(ls[1], ls[0] + 10)];
    var st = VST[id] || 0;
    return [st, st + 10];
  }
  function setName(el, h) { if (!el) return; var t = document.createElement('div'); t.innerHTML = h; el.innerHTML = t.firstChild.innerHTML; }
  function warmNameHTML(id) {
    var x = IBY[id] || {}, pick = warmPick[id];
    if (!pick) return '<p class="lname" aria-live="polite"></p>';
    var hint = { '관악기': '숨', '현악기': '줄', '타악기': '두드림' };
    return '<p class="lname" aria-live="polite">' + esc(x.name || id) +
      '<small>' + esc(x.family || '') + (hint[x.family] ? ' (' + hint[x.family] + ')' : '') + '</small>' +
      (pick ? (pick === x.family ? '<span class="ok">맞았어요!</span>' : '<span class="no">정답은 ' + esc(x.family) + '(' + esc(hint[x.family] || '') + ')예요</span>') : '') + '</p>';
  }
  // 가림막은 유튜브가 알려 주는 실제 상태를 따라가요(불러오는 중 · 나오는 중 · 안 나올 때 · 다 들음). 조금이라도 걷으면 영상 자막으로 답이 보여서 늘 다 가리고, 재생이 막혔을 때는 가운데를 누르면 영상에 닿게만 해요
  var LV = { wait: ['소리를 불러오고 있어요', ''], play: ['소리 먼저 들어요', '화면은 가려 두었어요.'], stuck: ['아직 소리가 안 나요', '여기 가운데를 한 번 눌러요.'], ad: ['광고가 나오고 있어요', '끝나면 소리가 나요. 건너뛰려면 화면 가리기를 꺼요. 소리가 나면 저절로 다시 가려요.'], slow: ['인터넷이 느려요', '조금만 더 기다려 봐요.'], pause: ['잠깐 멈췄어요', '여기를 누르면 이어서 나와요.'], end: ['다 들었어요', '무엇으로 낸 소리인지 골라 봐요.'] };
  function lvPlayerHTML() {
    return '<div class="lv' + (coverOn ? ' covered' : '') + '" id="lv" data-st=""><div class="lv-screen" id="lvScreen"><div class="lv-idle">듣기를 누르면 여기에서 소리가 나요.</div>' +
      '<div class="lv-cover"><div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><b id="lvMsg"></b><span id="lvSub"></span></div></div>' +
      '<div class="lv-bar"><b class="lv-now" id="lvNow" role="status"></b><button type="button" class="mini" id="lvCover" aria-pressed="' + coverOn + '">' + (coverOn ? '화면 가리기: 켬' : '화면 가리기: 끔') + '</button>' +
      '<button type="button" class="mini" id="lvStop">멈추기</button></div></div>';
  }
  function lvSrcHTML() {
    return '<p class="lv-src"><span class="play-mode is-solo">태블릿 · 각자 짧게</span> 영상: <a href="' + esc(PV.url || '#') + '" target="_blank" rel="noopener">' + esc(PV.title || '') + '</a> · ' + esc(PV.credit || '') + '</p>';
  }
  function lvState(st) {
    var lv = document.getElementById('lv'); if (!lv) return; lv.setAttribute('data-st', st);
    if (st !== 'ad' && adOff) { adOff = false; coverOn = true; syncCover(); }   // 광고를 건너뛰려고 끈 가리기는 악기 소리가 시작되면 되돌려요
    var m = LV[st] || ['', '']; document.getElementById('lvMsg').textContent = m[0]; document.getElementById('lvSub').textContent = m[1];
    var card = view.querySelector('.lcard.now'), name = card ? card.querySelector('.lh b').textContent : '';
    var say = document.getElementById('lvNow'); say.textContent = !name ? '' : st === 'play' ? name + ' 나오는 중' : st === 'end' ? name + ' 다 들었어요' : st === 'ad' ? name + ' 광고 중' : name;
    if (name && /^(stuck|slow|pause|ad)$/.test(st)) { var sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = '. ' + m[0] + '. ' + m[1]; say.appendChild(sr); }   // 가림막의 안내를 화면 낭독기도 읽게
    Array.prototype.forEach.call(view.querySelectorAll('.lplay'), function (b) {
      var c = b.closest('.lcard'), mine = c === card, on = mine && st !== 'end' && st !== '';
      if (mine && st === 'end') c.classList.add('is-heard');
      b.textContent = on ? '멈추기' : c.classList.contains('is-heard') ? '다시 듣기' : '듣기'; b.setAttribute('aria-label', c.querySelector('.lh b').textContent + ' ' + b.textContent);
    });
  }
  function kindHTML() {
    var how = { '관악기': '숨을 불어 소리를 내요.', '현악기': '줄의 떨림으로 소리를 내요.', '타악기': '몸체나 가죽 등을 두드려 소리를 내요.' };
    var word = { '관악기': '숨', '현악기': '줄', '타악기': '두드림' }, star = { '관악기': '04', '현악기': '11', '타악기': '20' };
    var tn = function (id) { return '<li>' + ST.thumb(id) + '<b>' + esc(IBY[id].name) + '</b></li>'; };
    var warm = askHTML('눈을 감고 들어도<br>무슨 악기인지 알 수 있을까?', '먼저 화면을 가린 채 소리만 짧게 듣고, 무엇으로 낸 소리인지 느낌으로 골라 봐요.') +
      '<section class="ear ear-warm" aria-label="짐작하고 듣기"><div class="ear-head"><h2>짐작하고 듣기</h2>' +
      '<p class="hint">소리마다 10초쯤 나와요. <b>숨 · 줄 · 두드림</b> 가운데 하나를 고르면 악기 이름과 가족이 열려요. (점수에 들어가지 않아요)</p></div>' + lvPlayerHTML() +
      '<ol class="wcards">' + WARMUP.map(function (id, k) {
        var rg = warmRange(id), pick = warmPick[id];
        return '<li class="lcard wcard" data-g="w:' + esc(id) + '" data-start="' + rg[0] + '" data-end="' + rg[1] + '"><div class="lh"><b>소리 ' + (k + 1) + '</b><button type="button" class="lplay" aria-label="짐작 소리 ' + (k + 1) + ' 듣기">듣기</button></div>' +
          '<div class="lg" role="group" aria-label="짐작 소리 ' + (k + 1) + ' 고르기">' + [['관악기', '숨?'], ['현악기', '줄?'], ['타악기', '두드림?']].map(function (f) {
            return '<button type="button" data-wg="' + f[0] + '" aria-pressed="' + (pick === f[0]) + '" aria-label="' + f[0] + ' (' + f[1] + ')">' + f[1] + '</button>';
          }).join('') + '</div>' + warmNameHTML(id) + '</li>';
      }).join('') + '</ol>' + lvSrcHTML() + '</section>';
    return warm + '<section class="three"><h2>소리 내는 방법으로 나눈 세 가족</h2><p class="three-note">떨림은 눈에 보이게 천천히, 크게 그렸어요.</p><div class="fam3">' + ['관악기', '현악기', '타악기'].map(function (f) {
      var l = fam(f);
      return '<div class="fold" data-room="' + FAMCH[f] + '"><div class="fold-head"><p class="fold-word" aria-hidden="true">' + word[f] + '</p><h3>' + f + '<small>' + l.length + '가지</small></h3><p class="how2">' + how[f] + '</p></div>' +
        '<div class="fold-stage" data-autovib>' + ST.html(star[f], esc(IBY[star[f]].name), { lazy: true }) + '</div><ul>' +
        l.map(function (x) { return '<li><a href="#' + FAMCH[f] + '?i-' + esc(x.id) + '">' + ST.thumb(x.id, 74, 66) + '<span>' + esc(x.name) + '</span></a></li>'; }).join('') + '</ul></div>';
    }).join('') + '</div></section>' +
      '<section class="mixup"><h2>헷갈리기 쉬운 악기</h2><div class="mix">' + ST.thumb('12') + '<p><b>양금</b>은 채로 치지만 떨리는 것은 줄이에요. 그래서 현악기예요.</p></div>' +
      '<div class="mix">' + ST.thumb('05') + '<p><b>생황</b>은 여러 관이 모여 있지만 숨을 불어 소리를 내요. 그래서 관악기예요.</p></div></section>' +
      '<section class="bow3"><h2>현악기는 줄을 울리는 방법이 세 가지예요</h2>' +
      '<div class="subs"><div><h3>발현 <small>뜯기</small></h3><ul>' + tn('10') + tn('09') + '</ul><p>가야금·거문고 — 손가락이나 술대로 줄을 뜯어요.</p></div>' +
      '<div><h3>찰현 <small>문지르기</small></h3><ul>' + tn('11') + tn('08') + '</ul><p>해금·아쟁 — 활로 줄을 문질러요.</p></div>' +
      '<div><h3>타현 <small>치기</small></h3><ul>' + tn('12') + '</ul><p>양금 — 가는 채로 줄을 쳐요.</p></div></div>' +
      '<details class="ext"><summary>더 알아보기 · 팔음</summary><p>옛날에는 악기를 만든 재료에 따라 쇠·돌·실·대나무·박·흙·가죽·나무의 여덟 가지(팔음)로 나누기도 했어요. 오늘은 소리 내는 방법으로 나눠요. <a href="https://www.gugak.go.kr/ency/topic/view/1825" target="_blank" rel="noopener">국악사전에서 더 읽기</a></p></details></section>';
  }
  var LGROUPS = ['11', '01', '16', '09', '05', '13', '03', '20', '08', '21+22', '14', '04', '12', '07', '17', '10', '02', '18+19', '06', '15'];
  function gInfo(g) {
    var ids = g.split('+'), fm = (IBY[ids[0]] || {}).family || '';
    // 묶음 카드(나발+나각, 어+부)는 두 악기의 소리 구간을 이어서 틀어요
    var ls = ids.map(function (id) { return VLS[id]; });
    if (ls.every(Boolean)) return { ids: ids, start: Math.min.apply(null, ls.map(function (l) { return l[0]; })), end: Math.max.apply(null, ls.map(function (l) { return l[1]; })), family: fm };
    var st = VST[ids[0]] || 0, nx = nextStart(st);
    return { ids: ids, start: st, end: nx ? Math.min(st + 15, nx) : st + 15, family: fm };
  }
  function lnameHTML(g) {
    var gi = gInfo(g), pick = state.lg[g];
    if (!revealed[g]) return '<p class="lname" aria-live="polite"></p>';
    return '<p class="lname" aria-live="polite">' + gi.ids.map(function (id) { return esc((IBY[id] || {}).name || id); }).join('·') +
      '<small>' + esc(gi.family) + '</small>' +
      (pick ? (pick === gi.family ? '<span class="ok">가족을 맞혔어요</span>' : '<span class="no">고른 답: ' + esc(pick) + '</span>') : '') + '</p>';
  }
  // 닫힌 책장 문. 악기 열기를 누르기 전에는 그림·색 어디에도 정답이 드러나지 않아요
  function doorThumbs(g) { return gInfo(g).ids.map(function (id) { return ST.thumb(id, 210, 160); }).join(''); }
  function doorHTML(g) {
    return '<div class="door" aria-hidden="true"><div class="door-in">' + (revealed[g] ? doorThumbs(g) : '') + '</div><i class="door-l"></i><i class="door-r"></i></div>';
  }
  function listenHTML() {
    return askHTML('눈을 감고 들어도<br>무슨 악기인지 알 수 있을까?', '이제 답해 볼까요? 아래 소리를 듣고 학습지에 내가 찾은 단서를 적어 봐요.') +
      '<div class="ear"><div class="ear-head scene-text"><p class="one">화면을 가리고 소리만 들어요. 숨소리, 줄 떨림, 두드림 가운데 무엇이 들리나요?</p><p>책장 문의 듣기를 누르면 해설 없이 그 악기 소리만 짧게 나와요. 관·현·타 가운데 하나를 고른 뒤 악기 열기로 확인해요.</p></div>' +
      lvPlayerHTML() +
      '<ol class="lcards">' + LGROUPS.map(function (g, k) {
        var gi = gInfo(g), pick = state.lg[g];
        return '<li class="lcard' + (revealed[g] ? ' is-open' : '') + '" data-g="' + g + '"' + (revealed[g] ? ' data-room="' + FAMCH[gi.family] + '"' : '') + ' data-start="' + gi.start + '" data-end="' + gi.end + '">' + doorHTML(g) + '<div class="lh"><b>소리 ' + (k + 1) + '</b><button type="button" class="lplay" aria-label="소리 ' + (k + 1) + ' 듣기">듣기</button></div>' +
          '<div class="lg" role="group" aria-label="소리 ' + (k + 1) + ' 악기 가족 고르기">' + [['관악기', '관'], ['현악기', '현'], ['타악기', '타']].map(function (f) {
            return '<button type="button" data-lg="' + f[0] + '" aria-pressed="' + (pick === f[0]) + '" aria-label="' + f[0] + '">' + f[1] + '</button>';
          }).join('') + '</div>' +
          '<button type="button" class="lopen' + (pick && !revealed[g] ? ' is-ready' : '') + '" aria-expanded="' + !!revealed[g] + '">' + (revealed[g] ? '악기 닫기' : '악기 열기') + '</button>' + lnameHTML(g) + '</li>';
      }).join('') + '</ol>' + lvSrcHTML() + '</div>';
  }
  function checkHTML() {
    var tch = TEACHER, open = tch && showAns === 'check';   // 칠판에서는 문제를 풀지 않아도 정답 보기로 22종을 제 빛깔로 볼 수 있어요
    return '<p class="check-how">확인 문제를 맞힌 악기는 제 빛깔로 서 있고, 아직인 악기는 그림자로 있어요. 그림자를 눌러 확인 문제를 풀어요.</p>' + (tch ? '<p class="check-ans">' + ansBtn('check') + '</p>' : '') + '<div class="all3">' + ['관악기', '현악기', '타악기'].map(function (f) {
      var l = fam(f), n = l.filter(function (x) { return showDone(x.id, 'check'); }).length;
      return '<div class="row3" data-room="' + FAMCH[f] + '"><h3>' + f + ' ' + l.length + (classOn && showAns !== 'check' ? '' : '<small>확인 ' + n + '</small>') + '</h3><ol>' + l.map(function (x) {
        var d = showDone(x.id, 'check');
        return '<li class="' + (d || open ? 'is-done' : 'is-yet') + '" style="--g:' + grow(x).toFixed(2) + '"><a href="#' + FAMCH[f] + '?i-' + esc(x.id) + '">' + ST.thumb(x.id, slot(x), 200) + '<span>' + esc(x.name) + '</span>' + (d ? '<em class="ok">확인</em>' : '<em>' + (open ? '' : triedWrong(x.id) ? '다시 풀기' : '아직') + '</em>') + '</a></li>';
      }).join('') + '</ol></div>';
    }).join('') + '</div><p class="home-note">남은 악기와 메모는 집에서 마저 해도 돼요. 제출은 몇 번이든 다시 할 수 있어요.</p>';
  }
  function lessonHTML(c) {
    if (c.id === 'kind') return kindHTML();
    if (c.family) return tabsHTML(c);
    if (c.id === 'listen') return listenHTML();
    if (c.id === 'check') return checkHTML();
    return '';
  }
  function chapterHTML(c, idx) {
    var total = c.items.length, count = sheetCount(c);
    var chip = total ? '<a class="sheet-chip' + (count === total ? ' is-done' : '') + '" id="headChip" href="#' + c.id +
      '?sheet">이 장 학습지 <b id="headChipCnt">' + count + '/' + total + '</b></a>' : '';
    return '<section class="lesson" data-ch="' + c.id + '"><header class="ch-head">' + (WORD[c.id] ? '<p class="ch-word" data-len="' + WORD[c.id].length + '" aria-hidden="true">' + WORD[c.id] + '</p>' : '') +
      '<div class="ch-copy"><h1 class="ch-title"><span class="ch-num">' + (idx + 1) + '장</span> <span>' + esc(c.title) + '</span></h1>' +
      '<p class="lead">' + esc(c.lead) + '</p>' +
      (c.scene ? '<p class="one">' + esc(c.scene.one) + '</p><p class="scene-how">악기를 눌러 하나씩 봐요. 모형을 돌려 보며 단서를 체크하고, 영상으로 소리를 들은 뒤 확인 문제를 풀어요.</p>' : '') +
      '<p class="ch-guide">' + part(idx) + '차시 · ' + esc(c.time) + ' · 위에서 보고 듣기, 아래에서 학습지 ' + total + '문항</p>' + chip + '</div></header>' +
      lessonHTML(c) + '</section>' +
      '<div class="bridge"><div class="bridge-copy">' +
        '<p class="bridge-norm"><b>여기까지 봤으면</b> 아래 학습지에서 ' + total + '문항을 풀어요.</p>' +
        '<p class="bridge-cls">태블릿 아래 ‘이 장 학습지’ ' + total + '문항을 풀어요</p>' +
      '</div><div class="bridge-acts">' +
        '<a class="bridge-go" href="#' + c.id + '?sheet">학습지로 내려가기</a>' +
        '<button type="button" class="mini cls" id="btnSheet" aria-pressed="' + sheetOn + '">' +
          (sheetOn ? '칠판에서 학습지 접기' : '칠판에 학습지 펼치기') + '</button>' +
      '</div></div>' + sheetHTML(c, idx);
  }

  /* ---------- 시작·제출 ---------- */
  // 1차시를 보낸 기기에서 다시 열면 2차시 첫 장부터 이어 가요
  function sentTop(d) { return d ? Math.max(d.top || 0, d.sig ? d.s || 2 : 0, sentTop(d.last)) : 0; }
  function resume() { return !TEACHER && sentTop(state.done) === 1; }
  function startHTML() {
    var row = function (c, k) { return '<li><a href="#' + c.id + '"><i>' + (k + 1) + '</i><b>' + esc(c.title) + '</b><small>' + esc(c.time) + ' · 학습지 ' + c.items.length + '문항</small></a></li>'; };
    var photoCredits = {}; (window.ASSETS || []).forEach(function (a) { photoCredits[a.credit] = 1; });
    var title = '<h1>국악기</h1><p class="lead">숨을 불고, 줄을 울리고, 두드려요. 22가지 우리 악기를 소리 내는 방법으로 나누고, 귀로도 구별해 봐요.</p>' +
      '<a class="go" href="#' + CH[resume() ? SPLIT + 1 : 0].id + '">' + (resume() ? '2차시 이어서 하기' : '수업 시작하기') + '</a>';
    var shelf = window.Shelf ? window.Shelf.html(title, function (id) { return { name: IBY[id].name, href: '#' + FAMCH[IBY[id].family] + '?i-' + id }; }) : '<section class="hero">' + title + '</section>';
    return shelf +
      '<section class="wrap two intro"><div><h2>오늘 배울 것</h2><ul class="goals"><li>국악기를 소리 내는 방법에 따라 관악기·현악기·타악기로 나눌 수 있어요.</li><li>사진과 영상으로 국악기 22종의 생김새와 소리를 알아볼 수 있어요.</li><li>소리만 듣고 악기 가족을 짐작할 수 있어요.</li></ul>' +
      '<p class="how">장마다 위쪽은 수업 화면, 아래쪽 밝은 종이는 학습지예요. 쓴 답은 이 기기에 저절로 저장되고, 차시가 끝날 때마다 그 차시까지 제출해요.</p></div>' +
      '<div><h2>오늘의 순서</h2><p class="part">1차시</p><ol class="flow">' + CH.slice(0, SPLIT + 1).map(function (c, k) { return row(c, k); }).join('') + '</ol>' +
      '<p class="part">2차시</p><ol class="flow">' + CH.slice(SPLIT + 1).map(function (c, k) { return row(c, k + SPLIT + 1); }).join('') +
      '<li><a href="#submit"><i>끝</i><b>제출하기</b><small>채점하고 선생님께 보내기</small></a></li></ol></div></section>' +
      (TEACHER ? '<p class="t-plan"><b>선생님 안내</b> <b>2차시(45분×2)</b> 기준이에요. 1차시는 1~3장(분류·관악기·현악기), 2차시는 4~6장(타악기·귀로 구별하기·확인)이에요. 학생 답은 각자 기기에 남으므로 둘째 시간에도 같은 기기·같은 브라우저로 들어오게 해 주세요. 오래 열지 않으면 지워질 수 있으니, 1차시가 끝나면 1차시 제출을 먼저 하게 해 주세요. 수업 모드를 켜면 목차가 숨고 글자가 커지며, 학습지와 정답 풀이가 가려져요. 정답 보기 버튼으로 함께 확인해요. 칠판에서 고른 답과 체크는 이 기기에 남으니, 반이 바뀌면 지우고 시작해요.<br><button type="button" class="mini" id="btnFresh">새 반으로 시작</button></p>' : '') +
      '<details class="more qr" id="qrBox"' + (TEACHER ? ' open' : '') + '><summary>학생용 QR 코드</summary><div class="qr-body"><div id="qrImg" aria-label="학생용 주소 QR 코드"></div><div><p>휴대폰·태블릿 카메라로 비추면 이 수업이 열려요. 학년·반·번호와 이름을 넣고 시작해요.</p><code>' + esc(SHARE_URL) + '</code></div></div></details>' +
      '<details class="more src"><summary>영상과 자료 출처</summary><ul>' +
      '<li>영상: ' + esc(PV.title || '') + ' — ' + esc(PV.credit || '') + ' (<a href="' + esc(PV.url || '#') + '" target="_blank" rel="noopener">YouTube</a>)</li>' +
      '<li>악기 사진: ' + Object.keys(photoCredits).map(esc).join(', ') + '. 사진마다 아래에 출처와 이용 조건(공공누리·CC BY-SA)을 적었어요.</li>' +
      '<li>내용: 중학교 음악 교과서 국악기 단원과 <a href="https://www.gugak.go.kr/ency/topic/view/1675" target="_blank" rel="noopener">국립국악원 국악사전</a>을 참고해 정리했어요.</li>' +
      '<li>악기 모형과 책가도: 이 수업을 위해 3D로 새로 만들었어요. 실물의 구조를 보고 만들었지만 실물과 조금 다를 수 있어서, 악기마다 실물 사진도 함께 실었어요(재질·그림 출처: <a href="img/CREDITS.md" target="_blank" rel="noopener">img/CREDITS.md</a>).</li>' +
      '<li>더 연습하기: <a href="https://gugak-instrument-quiz.kjw2277.chatgpt.site/" target="_blank" rel="noopener">국악기 퀴즈</a> (20종이에요. 교과서는 나발·나각을 더해 22종이에요.)</li></ul></details>';
  }
  function leftCount() {
    var n = 0; CH.forEach(function (c) { n += c.items.length - sheetCount(c); });
    return n + INST.filter(function (x) { return !state.answers[x.id]; }).length;
  }
  function submitScope() {
    var sub = hashParts().sub;
    var s = Number(new URLSearchParams(sub || '').get('s'));
    if ((s === 1 || s === 2) && Math.floor(s) === s) return s;
    var hasS2 = CH.slice(SPLIT + 1).some(function (c) { return c.items.some(itemFilled); }) ||
      sessionInst(2, true).some(function (x) { return !!state.answers[x.id]; });
    return hasS2 ? 2 : 1;
  }
  function submitHTML() {
    var targetSession = submitScope();
    var rvIndices = sessionReviewIndices(targetSession);
    var left = rvIndices.filter(function (k) { return !state.review[k]; }).length;
    var d = state.done, miss = d && /^보내지 못했어요/.test(d.msg || '') && (d.s || 2) !== targetSession ? d.s || 2 : 0; if (miss) d = d.last || null;   // 못 보낸 기록은 그 차시에서 보여 주고, 다른 차시에서는 한 줄로 알려요
    var doneScope = d ? (d.s || 2) : 0;
    var changed = d && d.sig && d.sig !== answerSignature(d.s), failed = d && /^보내지 못했어요/.test(d.msg || '');
    var scopeTabs = '<div class="submit-scope" role="navigation" aria-label="제출 차시 고르기">' +
      [1, 2].map(function (s) {
        var active = s === targetSession;
        return '<a class="scope-link' + (active ? ' is-now' : '') + '" href="#submit?s=' + s + '"' + (active ? ' aria-current="page"' : '') + '>' + s + '차시까지</a>';
      }).join('') + '</div>';
    var sumGroups = [1, 2].map(function (s) {
      var isFuture = s > targetSession;
      var instList = sessionInst(s, true);
      var instDone = instList.filter(function (x) { return !!state.answers[x.id]; }).length;
      var todo = instList.filter(function (x) { return !state.answers[x.id]; })[0], instTarget = todo && instDone ? '#' + FAMCH[todo.family] + '?i-' + todo.id : s === 1 ? '#wind' : '#perc';
      var rows = CH.map(function (c, idx) {
        if (part(idx) !== s) return '';
        return '<li><a href="#' + c.id + '?sheet"><i>' + (idx + 1) + '장</i><b>' + esc(c.title) + '</b><span>' + sheetCount(c) + ' / ' + c.items.length + ' 답함</span></a></li>';
      }).join('') +
        '<li><a href="' + instTarget + '"><i>확인</i><b>' + (s === 1 ? '관악기·현악기 확인 문제' : '타악기 확인 문제') + '</b><span>' + instDone + ' / ' + instList.length + ' 풂</span></a></li>';
      return '<section class="sum-group' + (isFuture ? ' is-future' : '') + '">' +
        '<div class="sum-head"><b>' + s + '차시 · ' + esc(SESSIONS[s - 1]) + '</b>' + (isFuture ? '<span class="sum-tag">다음 차시</span>' : '') + '</div>' +
        '<ul class="sum">' + rows + '</ul></section>';
    }).join('');
    var scopeText = targetSession === 1 ? '1차시' : '1~2차시';
    var btnLabel = sending ? '보내는 중…' : (d && doneScope >= targetSession ? (failed ? '다시 보내기' : '다시 제출하기') : targetSession + '차시까지 제출하기');
    var showConfirm = submitConfirm === targetSession && left > 0 && !sending;
    return '<section class="lesson submit-page"><header class="ch-head"><h1>제출하기</h1>' +
      '<p class="lead">' + scopeText + ' 복습 문항 ' + rvIndices.length + '개를 <b>처음 고른 답</b>으로 채점해요. 악기 확인 문제와 메모, 생각 쓰기도 함께 보내요.</p>' +
      scopeTabs + '</header>' +
      (miss ? '<p class="warn miss" id="missMsg" tabindex="-1"><b>' + miss + '차시까지 ' + (sentTop(state.done.last) >= miss ? '다시 보낸 답은' : '제출은') + ' 아직 선생님께 가지 않았어요.</b> <a href="#submit?s=' + miss + '">' + miss + '차시 다시 보내러 가기</a></p>' : '') +
      (d ? '<div class="submission-status" id="subStatus" tabindex="-1"><p class="' + (failed ? 'warn' : 'sent') + '">' + (failed ? '<b>아직 선생님께 가지 않았어요.</b> ' : '') + esc(d.msg || '') + '</p><div class="score"><b>' + d.score + '</b><span>/ ' + d.total + '점</span><small class="score-scope">(' + doneScope + '차시까지)</small></div>' +
           (changed ? '<p class="warn"><b>제출한 뒤에 답을 고쳤어요.</b> 점수는 <b>처음 고른 답</b>으로 매겨서 고쳐도 그대로예요. 새로 푼 문항과 확인 문제, 메모, 생각 쓰기는 <b>다시 제출해야</b> 전해져요.</p>' : '') + '</div>' : '') +
      '<div class="sum-groups">' + sumGroups + '</div>' +
      (left ? '<p class="warn">' + scopeText + '에서 아직 답하지 않은 채점(복습) 문항이 <b>' + left + '개</b> 있어요. 장 이름을 눌러 돌아갈 수 있어요.</p>'
            : '<p class="fine">' + scopeText + ' 채점 문항에 모두 답했어요.</p>') +
      (showConfirm ? '<div class="submit-confirm" role="alert">' +
        '<p class="warn">아직 답하지 않은 채점 문항이 <b>' + left + '개</b> 있어요. 빈 문항은 0점 처리돼요. 그래도 제출할까요?</p>' +
        '<div class="submit-confirm-btns">' +
          '<button type="button" class="mini is-ready" id="btnSubmitForce">그래도 제출하기</button>' +
          '<button type="button" class="mini" id="btnSubmitCancel">돌아가서 풀기</button>' +
        '</div></div>'
        : '<button type="button" class="go" id="btnSubmit"' + (sending ? ' disabled' : '') + '>' + btnLabel + '</button>') + '</section>';
  }
  function doSubmit(force) {
    if (sending) return;
    var targetSession = submitScope();
    var rvIndices = sessionReviewIndices(targetSession);
    var left = rvIndices.filter(function (k) { return !state.review[k]; }).length;
    if (left && !force) {
      submitConfirm = targetSession;
      route(true);
      var cancel = document.getElementById('btnSubmitCancel');
      if (cancel) { snap(function () { cancel.closest('.submit-confirm').scrollIntoView({ block: 'center' }); }); cancel.focus({ preventScroll: true }); }
      return;
    }
    submitConfirm = 0;
    var r = result(targetSession), sig = answerSignature(targetSession), sendingState = state;
    sending = true; route(true);
    var busy = document.getElementById('btnSubmit'); if (busy) snap(function () { busy.scrollIntoView({ block: 'center' }); });
    var finish = function (res) {
      if (state !== sendingState) return;
      sending = false;
      var msg = !res ? '이 기기에서만 채점했어요.' : res.teacher ? '교사 모드라 보내지 않고 채점만 했어요.' : res.ok && !res.offline ? '선생님께 보냈어요.' : res.ok ? '채점만 했어요. (허브에 연결되지 않았어요)' : '보내지 못했어요. ' + (res.error || '인터넷을 확인하고 다시 제출해 주세요.');
      var was = state.done; state.done = { score: r.score, total: r.total, s: targetSession, msg: msg, at: Date.now(), sig: res && res.ok ? sig : '' };
      if (was && /^보내지 못했어요/.test(msg)) state.done.last = /^보내지 못했어요/.test(was.msg || '') ? was.last : was;
      state.done.top = Math.max(sentTop(was), sentTop(state.done));
      save();
      if (PAGES[cur()].id === 'submit') {
        route(true);
        // 휴대폰에서도 점수와 '보냈어요'가 바로 보이게 결과 칸으로 옮겨요
        var box = document.getElementById('missMsg') || document.getElementById('subStatus');
        if (box && box.offsetParent) { snap(function () { box.scrollIntoView({ block: 'start' }); }); box.focus({ preventScroll: true }); }
        else if ((box = document.getElementById('btnSubmit'))) { box.focus({ preventScroll: true }); toast(msg); }   // 수업 모드에서는 결과 칸이 숨어서 글로 알려요
      } else { toast(msg); navHTML(cur()); }
    };
    if (!CR || !CR.submit) return finish(null);
    Promise.resolve().then(function () { return CR.submit(r); }).then(finish, function (e) { finish({ ok: false, error: e && e.message }); });
  }

  /* ---------- 길찾기 ---------- */
  function hashParts() { var h = location.hash.replace(/^#/, '').split('?'); return { id: h[0], sub: h[1] || '' }; }
  function cur() { var id = hashParts().id; for (var i = 0; i < PAGES.length; i++) if (PAGES[i].id === id) return i; return 0; }
  function navHTML(i) {
    var link = function (x, k) {
      var n = x.ch ? sheetCount(x.ch) : 0, done = x.ch ? n === x.ch.items.length : false, on = k === i;
      var h = '<a href="#' + x.id + '"' + (on ? ' class="on" aria-current="page"' : '') + '><i>' + (x.ch ? k : '') + '</i><span>' + esc(x.nav) + '</span>' + (done ? '<em class="dot" title="학습지 다 씀"></em>' : '') + '</a>';
      if (x.ch) h += '<a class="subl' + (on ? ' here' : '') + '" href="#' + x.id + '?sheet">학습지 <span>' + n + '/' + x.ch.items.length + '</span></a>';
      return h;
    };
    var grp = function (t, from, to) { var s = ''; for (var k = from; k <= to; k++) s += link(PAGES[k], k); return '<div class="grp"><p>' + t + '</p>' + s + '</div>'; };
    nav.innerHTML = link(PAGES[0], 0) + grp('1차시', 1, SPLIT + 1) + grp('2차시', SPLIT + 2, PAGES.length - 2) + link(PAGES[PAGES.length - 1], PAGES.length - 1);
    var p = PAGES[i];
    document.getElementById('burger').textContent = p && p.ch ? i + '장 · 목차' : (p && p.id === 'submit' ? '제출 · 목차' : '시작 · 목차');
  }
  function closePagerPrompt() {
    var prompt = document.getElementById('pagerPrompt');
    if (!prompt || prompt.hidden) return;
    prompt.hidden = true;
    prompt.textContent = '';
  }
  function showPagerPrompt(left) {
    var prompt = document.getElementById('pagerPrompt');
    if (!prompt) return;
    prompt.innerHTML = '<span class="prompt-msg" id="pagerPromptMsg">이 장 학습지 <b>' + left + '문항</b>이 남았어요</span>' +
      '<span class="prompt-acts">' +
        '<button type="button" class="mini is-ready prompt-sheet" aria-describedby="pagerPromptMsg">학습지로</button>' +
        '<button type="button" class="mini prompt-skip" aria-describedby="pagerPromptMsg">그냥 넘어가기</button>' +
      '</span>';
    prompt.hidden = false;
    var btn = prompt.querySelector('.prompt-sheet');
    if (btn) btn.focus({ preventScroll: true });
  }
  function focusFirstUnanswered(p) {
    if (!p || !p.ch || !p.ch.items.length) return;
    if (classOn && !sheetOn) setSheet(true);
    var targetIt = null;
    for (var k = 0; k < p.ch.items.length; k++) {
      if (!itemFilled(p.ch.items[k])) { targetIt = p.ch.items[k]; break; }
    }
    if (!targetIt) targetIt = p.ch.items[0];
    var card = targetIt.t === 'q'
      ? document.getElementById('q-' + targetIt.kind + '-' + targetIt.key)
      : view.querySelector('#sheet textarea[data-field="' + targetIt.field + '"]');
    if (!card) return;
    var qEl = card.closest ? (card.closest('.q') || card) : card;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    qEl.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    var field = qEl.querySelector('input[type="radio"]:checked, input[type="radio"], textarea');
    if (field) field.focus({ preventScroll: true });
  }
  function syncPager(i) {
    var p = PAGES[i], pgDo = document.getElementById('pgDo'), where = document.getElementById('where'), nx = document.getElementById('next');
    if (!p || !p.ch) {
      pgDo.hidden = true;
      where.hidden = false;
      where.textContent = p && p.id === 'submit' ? '제출' : '시작';
      nx.classList.toggle('is-ready', !!(p && p.id === 'start' && !resume()));
      document.getElementById('pgBar').style.width = (i / (PAGES.length - 1) * 100) + '%';
      return;
    }
    var cIdx = i - 1, total = p.ch.items.length, count = sheetCount(p.ch), done = count === total;
    var sessionEnd = isSessionEnd(cIdx), sess = part(cIdx);
    document.getElementById('pgBar').style.width = Math.min(100, (cIdx + 1) / CH.length * 100) + '%';
    if (sessionEnd && (total === 0 || done)) {
      pgDo.hidden = false;
      where.hidden = true;
      pgDo.className = 'pg-do is-ready';
      pgDo.dataset.action = 'submit';
      pgDo.dataset.session = String(sess);
      pgDo.innerHTML = '<span class="pg-long">' + sess + '차시 제출하기</span><span class="pg-short">' + sess + '차시 제출</span>';
      pgDo.setAttribute('aria-label', sess + '차시 제출하기');
      nx.classList.remove('is-ready');
    } else if (total === 0) {
      pgDo.hidden = true;
      where.hidden = false;
      where.textContent = (cIdx + 1) + ' / ' + CH.length + '장';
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
      pgDo.innerHTML = '<span class="pg-long">이 장 학습지 ' + count + '/' + total + '</span><span class="pg-short">학습지 ' + count + '/' + total + '</span>';
      pgDo.setAttribute('aria-label', '이 장 학습지 ' + count + '/' + total + ' 풀러 내려가기');
      nx.classList.remove('is-ready');
    }
  }
  function observeSheet(i) {
    if (sheetObserver) { sheetObserver.disconnect(); sheetObserver = null; }
    sheetVisible = false;
    var p = PAGES[i], sheetEl = document.getElementById('sheet');
    if (!sheetEl || !p || !p.ch || !p.ch.items.length || typeof IntersectionObserver !== 'function') return;
    sheetObserver = new IntersectionObserver(function (entries) {
      var entry = entries[entries.length - 1];
      if (!entry) return;
      if (entry.isIntersecting !== sheetVisible) {
        sheetVisible = entry.isIntersecting;
        if (lastPage === i) syncPager(i);
      }
    }, { rootMargin: '-48px 0px -70px 0px', threshold: 0 });
    sheetObserver.observe(sheetEl);
  }
  function route(keep) {
    var i = cur(), p = PAGES[i], sub = hashParts().sub;
    closePagerPrompt(); stopVideos();
    // 다른 장으로 가면 정답을 다시 가려요. 6장에서 악기 방에 다녀오는 동안만 6장의 정답 보기를 기억해요
    if (!keep) { submitConfirm = 0; if (showAns !== 'check' || !(arriving || p.id === 'check')) showAns = false; if (!arriving) fromCheck = ''; arriving = false; }
    if (!keep && p.ch && p.ch.family && /^i-/.test(sub) && IBY[sub.slice(2)]) curTab[p.ch.id] = sub.slice(2);
    var y = window.scrollY;
    ST.clear(); if (window.Shelf) window.Shelf.clear();
    body.setAttribute('data-room', WORD[p.id] ? p.id : p.id === 'start' ? 'shelf' : 'ink');
    var aligning = !!unsettle; if (aligning) unsettle();
    view.innerHTML = p.id === 'start' ? startHTML() : p.id === 'submit' ? submitHTML() : chapterHTML(p.ch, i - 1);
    navHTML(i);
    var pv = document.getElementById('prev'), nx = document.getElementById('next');
    pv.disabled = i === 0; nx.disabled = i === PAGES.length - 1;
    var prevLabel = i ? (PAGES[i - 1].ch ? (i - 1) + '장 ' + PAGES[i - 1].nav : PAGES[i - 1].nav) : '';
    var nextLabel = i < PAGES.length - 1 ? (PAGES[i + 1].ch ? (i + 1) + '장 ' + PAGES[i + 1].nav : PAGES[i + 1].nav) : '';
    pv.querySelector('b').textContent = prevLabel;
    pv.setAttribute('aria-label', i ? '이전 · ' + prevLabel : '이전');
    nx.querySelector('b').textContent = nextLabel;
    nx.setAttribute('aria-label', nextLabel ? '다음 · ' + nextLabel : '다음');
    document.title = (p.ch ? p.ch.title + ' · ' : '') + '국악기';
    if (p.id === 'start') { drawQR(); if (window.Shelf) window.Shelf.mount(view); }
    lastPage = i; wake();
    observeSheet(i);
    syncPager(i);
    if (!keep || aligning) jump(); else snap(function () { window.scrollTo(0, y); });
  }
  function setSheet(on) {
    sheetOn = on; body.classList.toggle('class-sheet', on);
    if (PAGES[lastPage] && PAGES[lastPage].ch) observeSheet(lastPage);
    var bs = document.getElementById('btnSheet');
    if (bs) { bs.setAttribute('aria-pressed', String(on)); bs.textContent = on ? '칠판에서 학습지 접기' : '칠판에 학습지 펼치기'; }
    if (PAGES[lastPage] && PAGES[lastPage].ch) syncPager(lastPage);
  }
  function jump() {
    if (unsettle) unsettle();
    var sub = hashParts().sub;
    if (sub === 'sheet') {
      if (classOn && !sheetOn) setSheet(true);
      var s = document.getElementById('sheet');
      if (s) {
        settle(function () { snap(function () { s.scrollIntoView({ block: 'start' }); }); });
        sheetVisible = true;
        if (lastPage >= 0) syncPager(lastPage);
        return;
      }
    }
    if (/^i-/.test(sub)) {
      var t = document.getElementById('t-' + sub.slice(2));
      if (t) {
        // 6장에서 아직인 악기를 눌러 왔으면 방 맨 위가 아니라 확인 문제로 바로 가요
        var toQ = fromCheck === 'q'; if (toQ) fromCheck = 'look';
        if (t.getAttribute('aria-selected') !== 'true') selectTab(t);
        settle(function () { var q = toQ && document.getElementById('q-answers-' + sub.slice(2)); if (q) snap(function () { q.scrollIntoView({ block: 'center' }); }); else toRoom(t); }); return;
      }
      var back = IBY[sub.slice(2)] && view.querySelector('.row3 a[href$="?' + sub + '"]');   // 6장으로 돌아오면 보던 악기 자리로
      if (back) { settle(function () { snap(function () { back.scrollIntoView({ block: 'center' }); }); }); return; }
    }
    snap(function () { (document.scrollingElement || root).scrollTop = 0; });   // scrollTo(0, 0)은 snap 안에서도 미끄러져서, 새 장이 아래쪽부터 보였다가 올라가요
  }
  // 주소로 바로 들어오면 글꼴·그림이 늦게 와서 윗부분 높이가 바뀌어요. 학생이 손대기 전까지(최대 8초) 자리를 다시 맞춰요
  var unsettle = null;
  function settle(go) {
    if (unsettle) unsettle(); go(); if (typeof ResizeObserver !== 'function') return;
    var evs = ['wheel', 'touchstart', 'pointerdown', 'keydown'], ro = new ResizeObserver(function () { go(); }), tm;
    unsettle = function () { ro.disconnect(); clearTimeout(tm); evs.forEach(function (e) { window.removeEventListener(e, unsettle, true); }); unsettle = null; };
    evs.forEach(function (e) { window.addEventListener(e, unsettle, { capture: true, passive: true }); });
    Array.prototype.forEach.call(view.querySelectorAll('.ch-head, .tabs'), function (e) { ro.observe(e); }); tm = setTimeout(unsettle, 8000);
  }
  function toRoom(t) { var pn = document.getElementById(t.getAttribute('aria-controls')); if (pn) snap(function () { pn.scrollIntoView({ block: 'start' }); }); }
  // 옆으로 넘치는 진열대에서 고른 악기가 보이게 해요
  function tabInView(t) { var l = t.parentNode, x = t.offsetLeft - l.offsetLeft; if (x < l.scrollLeft || x + t.offsetWidth > l.scrollLeft + l.clientWidth) l.scrollLeft = x - (l.clientWidth - t.offsetWidth) / 2; }
  // 지금 보이는 방의 무대만 살려요
  function wake() {
    Array.prototype.forEach.call(view.querySelectorAll('[role=tab][aria-selected=true]'), tabInView);
    var r = view.querySelector('.tp.room:not([hidden])'); if (r) ST.mount(r);
    body.classList.toggle('last-room', !!(r && r.querySelector('.next-md.is-sheet')));
    Array.prototype.forEach.call(view.querySelectorAll('.fold-stage'), function (f) { var st = ST.mount(f); if (st) st.setVib(true); });
  }
  // 부드러운 스크롤 없이 바로 옮겨요(오래된 브라우저도 되는 방식)
  function snap(f) { var h = document.documentElement; h.style.scrollBehavior = 'auto'; try { f(); } finally { h.style.scrollBehavior = ''; } }
  // 화면이 이어지듯 넘어가게 해요(지원하지 않는 브라우저나 움직임 줄이기에서는 바로 바꿔요)
  // 화면을 찍는 준비가 느린 기기(크게 한 번, 또는 두 번 이어서)에서는 그 뒤로 효과 없이 바로 바꿔요. 악기를 바꿀 때마다 0.4초씩 더 기다리지 않게요
  var lag = navigator.deviceMemory <= 2 ? 2 : 0;
  function morph(from, to, change) {
    if (!document.startViewTransition || lag > 1 || ST.reduce() || document.querySelector('.cr-veil')) { change(); return; }
    if (morph.el) { morph.el.style.viewTransitionName = ''; morph.el = null; }
    if (morph.from) morph.from.style.viewTransitionName = '';
    morph.from = from; if (from) from.style.viewTransitionName = 'cell';
    var mine = null, t0 = performance.now();
    var t = document.startViewTransition(function () { var ms = performance.now() - t0; lag = ms > 250 ? 2 : ms > 120 ? lag + 1 : 0; if (from) from.style.viewTransitionName = ''; change(); var e = to && to(); if (e && from) { if (morph.el) morph.el.style.viewTransitionName = ''; morph.el = mine = e; e.style.viewTransitionName = 'cell'; } });
    var end = function () { if (mine) mine.style.viewTransitionName = ''; if (morph.el === mine) morph.el = null; };
    t.ready.catch(function () {}); t.finished.then(end, end);
  }
  function openLook() { return view.querySelector('.tp.room:not([hidden]) .look'); }
  var fromCell = null;
  // 6장에서 눌러 들어온 방: 'q' 확인 문제로 바로 · 'look' 방 보기. 방 끝에 6장으로 돌아가는 길을 둬요
  var fromCheck = '', arriving = false;
  // 악기를 누르는 순간 큰 사진부터 불러요. 방을 그리느라 멈춘 동안에도 그림은 내려와요
  function fetchHero(id) { if (id && ST.has(id)) { var im = new Image(); im.fetchPriority = 'high'; im.src = 'obj/' + id + '/h.webp'; } }
  view.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[role=tab], [data-next]') : null; if (b) fetchHero(b.getAttribute('data-id') || b.getAttribute('data-next').slice(2));
    var a = e.target.closest ? e.target.closest('a[href*="?i-"]') : null; if (a) fetchHero(a.getAttribute('href').split('?i-')[1]);
    if (a && !a.closest('.row3')) fromCheck = '';
    else if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { arriving = true; fromCheck = !classOn && a.closest('li').classList.contains('is-yet') ? 'q' : 'look'; }
    fromCell = a ? (a.querySelector('.lit, .thumb') || a) : null; setTimeout(function () { fromCell = null; }, 400); }, true);
  function go(d) { var i = cur() + d; if (i >= 0 && i < PAGES.length) location.hash = PAGES[i].id; }
  window.addEventListener('hashchange', function () {
    endPress();   // 화면을 바꾸기 전에 미뤄 둔 답부터 확정해요
    closeSide();
    closePagerPrompt();
    if (cur() === lastPage && PAGES[cur()] && PAGES[cur()].ch) { jump(); return; } // 같은 장 안에서 이동할 때는 다시 그리지 않아요(영상·입력 유지)
    stopVideos();
    morph(fromCell, openLook, function () { route(); view.focus({ preventScroll: true }); });
  });

  function drawQR() {
    var d = document.getElementById('qrBox'), box = document.getElementById('qrImg'); if (!d || !box) return;
    var draw = function () {
      if (!d.open || box.firstChild) return;
      if (typeof QRCode === 'undefined') { box.textContent = 'QR 코드를 불러오지 못했어요. 옆의 주소를 칠판에 적어 주세요.'; return; }
      new QRCode(box, { text: SHARE_URL, width: 200, height: 200, colorDark: '#000000', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
    };
    d.addEventListener('toggle', draw); draw();
  }

  /* ---------- 입력 ---------- */
  function refreshCount() {
    var i = cur(), p = PAGES[i]; if (!p || !p.ch) return;
    var n = sheetCount(p.ch), m = p.ch.items.length, done = n === m;
    var c = document.getElementById('cnt'); if (c) c.textContent = n + ' / ' + m;
    var hc = document.getElementById('headChip'); if (hc) hc.classList.toggle('is-done', done);
    var hcc = document.getElementById('headChipCnt'); if (hcc) hcc.textContent = n + '/' + m;
    var se = document.getElementById('sheetEnd'); if (se) se.classList.toggle('is-done', done);
    var em = document.getElementById('endMsg'); if (em) em.innerHTML = progressMessage(n, m);
    var eg = document.querySelector('#sheetEnd .end-go'); if (eg) eg.classList.toggle('is-ready', done);
    var sl = nav.querySelector('.subl.here span'); if (sl) sl.textContent = n + '/' + m;
    var a = nav.querySelector('a.on'); if (a) { var dot = a.querySelector('.dot');
      if (done && !dot) a.insertAdjacentHTML('beforeend', '<em class="dot" title="학습지 다 씀"></em>'); else if (!done && dot) dot.remove(); }
    if (done) closePagerPrompt();
    syncPager(i);
  }
  function findQ(kind, key) {
    if (kind === 'answers') return IBY[key] ? instQ(IBY[key]) : null;
    if (kind === 'classification') return CQ[+key] || null;
    if (kind === 'review') return RV[+key] || null;
    return null;
  }
  view.addEventListener('input', function (e) {
    var el = e.target, f = el.getAttribute && (el.getAttribute('data-field') || el.getAttribute('data-note')), cc;
    if (!f) return;
    if (el.hasAttribute('data-note')) state.notes[f] = el.value.slice(0, 300); else state[f] = el.value.slice(0, f === 'reflection' ? 1000 : 400);
    save();
    cc = el.parentNode.querySelector('.cc'); if (cc) cc.textContent = el.value.length + ' / ' + el.maxLength;
    refreshCount();
  });
  view.addEventListener('change', function (e) {
    var el = e.target;
    if (el.hasAttribute && el.hasAttribute('data-clue')) {
      var id = el.getAttribute('data-clue');
      if (classOn && !el.checked) el.checked = true;   // 수업 모드에서는 앞 반이 체크해 둔 단서도 누를 때마다 다시 보여 줘요
      state.checks[id] = Array.prototype.map.call(view.querySelectorAll('input[data-clue="' + id + '"]:checked'), function (x) { return +x.value; });
      save();
      var n = document.getElementById('n-' + id), x = IBY[id]; if (n && x) n.textContent = state.checks[id].length + ' / ' + x.clues.length;
      var rm = el.closest('.room'), sg = rm && rm._stage; if (sg) { if (!el.checked) sg.whole(); else if ((WHOLE[id] || []).indexOf(+el.value) >= 0) wholeClue(sg); else sg.look('단서' + (+el.value + 1), x.clues[+el.value]); }
      return;
    }
    var kind = el.getAttribute && el.getAttribute('data-kind'), key = el.getAttribute && el.getAttribute('data-key'), q = kind && findQ(kind, key);
    if (!q) return;
    // 방향키로 선택지를 지나가는 중이면 아직 답을 정한 게 아니에요. Enter·Space를 누르거나 문항을 벗어날 때 확정해요
    if (kbPick) { kbPick = false; kbPend = el.name; state[kind][key] = el.value; save(); return; }
    pickAnswer(el, true);
  });
  // 전체를 보라는 단서: 정면 전체로 돌아가고, 이미 전체라면 살짝 커졌다 돌아와서 눌린 것을 알려요
  function wholeClue(sg) {
    sg.setVib(false); sg.whole();
    if (!ST.reduce() && sg.el.animate) sg.el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' });
  }
  var kbPick = false, kbPend = '', playAt = 0;
  view.addEventListener('keydown', function (e) {
    var el = e.target; if (!el || el.type !== 'radio' || !el.hasAttribute('data-kind')) return;
    if (/^Arrow/.test(e.key) && !e.altKey && !e.ctrlKey && !e.metaKey) kbPick = true;   // Alt+←(뒤로) 같은 조합은 보기를 바꾸지 않아요
    else if ((e.key === 'Enter' || e.key === ' ') && el.checked) { e.preventDefault(); pickAnswer(el, true); }
  });
  view.addEventListener('focusout', function (e) {
    var el = e.target, to = e.relatedTarget; if (!el || el.type !== 'radio' || !el.checked || !el.hasAttribute('data-kind')) return;
    if (to && to.name === el.name) return;
    if (pressed && pressed.contains(el)) { late = el; return; }   // 같은 문항의 다른 보기를 누르는 중이면 문항을 바꿔 그리지 않아요(누름이 사라져요)
    settlePick(el);
  });
  function settlePick(el) {
    var k = el.getAttribute('data-kind') + ':' + el.getAttribute('data-key');
    if (el.checked && document.contains(el) && (!state.first[k] || kbPend === el.name)) pickAnswer(el, false);
  }
  var pressed = null, late = null;
  function endPress() { var l = late; pressed = late = null; if (l) settlePick(l); }
  document.addEventListener('pointerdown', function (e) { endPress(); pressed = !e.button && e.target.closest ? e.target.closest('.q') : null; }, true);
  document.addEventListener('click', function () { setTimeout(endPress, 0); }, true);
  document.addEventListener('keydown', endPress, true); document.addEventListener('pointercancel', endPress, true); document.addEventListener('contextmenu', endPress, true);
  function pickAnswer(el, refocus) {
    var kind = el.getAttribute('data-kind'), key = el.getAttribute('data-key'), q = findQ(kind, key);
    if (!q) return;
    kbPend = ''; state[kind][key] = el.value;
    if (!state.first[kind + ':' + key]) state.first[kind + ':' + key] = el.value;
    if (kind === 'answers' && el.value === q.answer) state.learned[key] = true;
    save();
    var box = document.getElementById('q-' + kind + '-' + key);
    if (box) {
      var isWide = box.classList.contains('q-wide');
      var t = document.createElement('div'); t.innerHTML = qBlock(kind, key, q, box.getAttribute('data-n'), isWide);
      var nb = t.firstChild; box.replaceWith(nb);
      var inp = nb.querySelector('input[value="' + (window.CSS && CSS.escape ? CSS.escape(el.value) : el.value) + '"]'); if (inp && refocus) inp.focus();
    }
    refreshCount();
    if (kind === 'answers') {
      var tab = document.getElementById('t-' + key), x2 = IBY[key];
      if (tab && x2) tab.innerHTML = tabLabel(x2);
    }
  }
  function stopVideos() {
    Array.prototype.forEach.call(document.querySelectorAll('.vid.playing'), function (f) {
      var fr = f.querySelector('iframe'), pb = f.querySelector('.vid-play'), lk = f.closest('.look'), se = !pb && window.innerWidth < 900 && lk.querySelector('.see');
      // 무대 뒤나 화면 위로 지나간 재생기를 접으면 보던 단서가 그만큼 튀어요. 접힌 만큼 되돌려요
      var y = se && f.getBoundingClientRect().bottom < Math.max(lk.querySelector('.show').getBoundingClientRect().bottom, 110) ? se.getBoundingClientRect().top : null;
      if (fr) fr.remove(); f.classList.remove('playing'); if (pb) pb.hidden = false; else { f.hidden = true; hearSay(f, ''); hearBtn(lk, ''); }
      if (y !== null) snap(function () { window.scrollBy(0, se.getBoundingClientRect().top - y); });
    });
    var lv = document.getElementById('lv');
    Array.prototype.forEach.call(document.querySelectorAll('.lcard.now'), function (c) { c.classList.remove('now'); });
    if (lv) { var lf = lv.querySelector('iframe'); if (lf) { lf.remove(); coverOn = true; } lv.classList.remove('on'); lvState(''); }   // 가리기를 끈 것은 그 소리에만. 다음 소리는 다시 가려요
    nowG = ''; syncCover();
  }
  // 무대의 '소리 듣기' 단추 글: '' 듣기 전 · on 나오는 중 · end 다 들음
  function hearBtn(look, st) {
    var b = look && look.querySelector('[data-hear]'); if (!b) return; look.classList.toggle('is-on', !!st);
    b.textContent = st === 'on' ? '멈추기' : st === 'end' ? '다시 듣기' : '소리 듣기'; b.classList.toggle('is-now', st === 'on');
  }
  // 재생이 막혔을 때 재생기 위에 짧게 알려요. done: 다 들은 뒤(화면을 돌려도 설명이 숨지 않게)
  function hearSay(f, st) { var p = f.querySelector('.vid-tip'); if (p) p.textContent = st === 'stuck' ? '소리가 안 나면 영상 가운데를 눌러요.' : ''; f.classList.toggle('done', st === 'end'); }
  // 듣기를 누르면 재생기와 누른 단추가 함께 보이게 해요. 좁은 화면에서는 위에 붙는 재생기가 누른 단추를 덮을 수 있어요. 이미 다 보이면 그대로 둬요
  function showBoth(lv, scr, lh) {
    var y = window.scrollY, to = y, T = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 56, B = document.querySelector('.pager').getBoundingClientRect().top;
    snap(function () {
      var r = scr.getBoundingClientRect(); if (r.top < T) window.scrollBy(0, r.top - T - 8); else if (r.bottom > B) { window.scrollBy(0, Math.min(r.bottom - B + 8, r.top - T)); if (Math.abs(scr.getBoundingClientRect().top - r.top) < 1) window.scrollTo(0, y); }   // 이미 붙어 있는 재생기는 움직여도 그대로라 되돌려요
      var a = lv.getBoundingClientRect(), c = lh.getBoundingClientRect();
      if (c.left < a.right && c.right > a.left && c.top < a.bottom + 4 && c.bottom > a.top) window.scrollBy(0, c.top - a.bottom - 10);
      to = window.scrollY; window.scrollTo(0, y);
    });
    if (Math.abs(to - y) > 1) window.scrollTo(0, to);
  }
  function hear(b) {
    var look = b.closest('.look'), f = look.querySelector('.tell .vid'), was = b.classList.contains('is-now'); stopVideos(); if (was || !f) return;
    // 넓은 화면은 다 들으면 접고 설명을 다시 보여 줘요. 좁은 화면은 접으면 글이 튀어서 그대로 둬요
    var fr = ytFrame(+f.getAttribute('data-start'), +f.getAttribute('data-end'), look.querySelector('.name').textContent + ' 소리', function (st) { hearSay(f, st); if (st === 'end') { if (window.innerWidth < 900) hearBtn(look, 'end'); else stopVideos(); } else if (st === 'play') hearBtn(look, 'on'); });
    f.insertBefore(fr, f.firstChild); f.hidden = false; f.classList.add('playing'); hearBtn(look, 'on');
    snap(function () { if (window.innerWidth < 900) fr.scrollIntoView({ block: 'end' }); else f.scrollIntoView({ block: 'nearest' }); });
  }
  function syncCover() {
    var lv = document.getElementById('lv'); if (!lv) return;
    var b = document.getElementById('lvCover'); b.setAttribute('aria-pressed', String(coverOn)); b.textContent = coverOn ? '화면 가리기: 켬' : '화면 가리기: 끔';
    var isRev = nowG.indexOf('w:') === 0 ? !!warmPick[nowG.slice(2)] : !!revealed[nowG];
    lv.classList.toggle('covered', coverOn && !isRev);
  }
  // end 값만으로는 끝에서 안 멈출 때가 있어(2026-11-29 선생님 실측) 재생 시간을 받아 끝 초에서 직접 멈춰요. 다음 악기 해설이 이어 나오지 않게요
  var watch = [];
  // hide: 가림막 뒤에서 트는 소리. 전체 화면으로 커지면 답이 보여서 못 하게 해요
  function ytFrame(st, en, title, onState, hide) {
    var fr = document.createElement('iframe'), w = { fr: fr, st: st, en: +en || Infinity, t: null, s: null, on: onState || function () {}, last: '', n: 0, wait: 0 };
    fr.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(PV.videoId) + '?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=' + encodeURIComponent(location.origin) + (st ? '&start=' + st : '') + (en ? '&end=' + en : '');
    fr.title = title || '영상'; fr.allow = 'autoplay; encrypted-media' + (hide ? '' : '; picture-in-picture; fullscreen'); fr.allowFullscreen = !hide;
    watch = watch.filter(function (x) { return document.contains(x.fr); }); watch.push(w);
    // 첫 소식이 올 때까지 1초마다 다시 인사해요(느린 기기에서는 재생기가 늦게 깨어나요)
    var hello = function () { clearTimeout(w.hi); if (!fr.contentWindow || w.s !== null || w.t !== null || w.n++ > 9) return; fr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'yt', channel: 'widget' }), '*'); w.hi = setTimeout(hello, 1000); };
    fr.addEventListener('load', function () { w.n = 0; hello(); });
    tell(w, 'wait'); arm(w);
    return fr;
  }
  // 아이패드·아이폰은 재생기가 스스로 소리를 못 낼 때가 많아, 재생기가 왔는데(-1) 그대로면 바로 '눌러요'로 안내해요
  var TAP = /Apple/.test(navigator.vendor || '');
  // 4초마다 살펴봐요. 재생기가 아직 안 왔거나(12초까지) 불러오는 중이면 '느려요', 재생기는 왔는데 멈춰 있으면 '눌러요'
  function arm(w) { clearTimeout(w.tm); w.tm = setTimeout(function () { if (!document.contains(w.fr) || (w.last !== 'wait' && w.last !== 'slow')) return; tell(w, w.s === 3 || (w.s === null && ++w.wait < 3) ? 'slow' : 'stuck'); arm(w); }, 4000); }
  function pause(w) { w.fr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [], id: 'yt', channel: 'widget' }), '*'); }
  function tell(w, st) { if (w.last !== st) { w.last = st; w.on(st); } }
  window.addEventListener('message', function (e) {
    var w = watch.filter(function (x) { return x.fr.contentWindow && x.fr.contentWindow === e.source; })[0], d; if (!w || !/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
    try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
    var i = d && d.info; if (!i || typeof i !== 'object') return;
    // 앞 광고가 나오는 동안은 상태가 '시작 전(-1)'인 채로 광고의 시각만 흘러요(2026-12-24 공개 주소에서 확인). 그 시각과 끝남은 악기 소리의 것이 아니라서 버려요
    if (typeof i.playerState === 'number') { w.s = i.playerState; w.go = w.s === 1 || (w.go && w.s !== -1); }
    if (typeof i.currentTime === 'number') { if (w.s === -1 && w.t !== null && i.currentTime > w.t && i.currentTime < w.t + 2) tell(w, 'ad'); w.t = i.currentTime; }
    var over = w.go && w.t !== null && w.t >= w.en - .25; if (over && w.s === 1 && w.last === 'end') pause(w);   // 끝난 뒤 다시 틀어 끝을 또 지나가도 멈춰요
    if (w.last !== 'end' && ((w.go && w.s === 0) || over)) { pause(w); tell(w, 'end'); }
    else if (w.s === 3 && (w.last === 'stuck' || w.last === 'ad')) { tell(w, 'wait'); arm(w); }
    else if (w.s === -1 && TAP && !w.near) { w.near = 1; setTimeout(function () { if (document.contains(w.fr) && w.s === -1 && (w.last === 'wait' || w.last === 'slow')) tell(w, 'stuck'); }, 800); }
    else if (w.s === 2 && w.last === 'play') tell(w, 'pause');
    else if (w.s === 1 && (w.last !== 'end' || (w.t !== null && w.t < w.en - 1))) tell(w, 'play');
  });
  function selectTab(t, focus) {
    var list = t.parentNode, c = PAGES[cur()].ch, same = t.getAttribute('aria-selected') === 'true'; stopVideos();
    if (!same) ST.clear();   // 보던 악기를 또 누르면 돌려 둔 무대를 그대로 둬요
    if (!same && (showAns === 'room' || (showAns === 'check' && !fromCheck))) { showAns = false; Array.prototype.forEach.call(list.children, function (b) { b.innerHTML = tabLabel(IBY[b.getAttribute('data-id')]); }); }
    Array.prototype.forEach.call(list.querySelectorAll('[role=tab]'), function (b) {
      var on = b === t; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
      var pn = document.getElementById(b.getAttribute('aria-controls')); if (!pn) return;
      if (on && !pn.firstChild && c && c.family) { var l = fam(c.family), x = IBY[b.getAttribute('data-id')]; pn.innerHTML = roomHTML(c, l, x, l.indexOf(x)); } else if (!on && pn.firstChild) pn.innerHTML = '';
      pn.hidden = !on;
    });
    if (c && t.getAttribute('data-id')) curTab[c.id] = t.getAttribute('data-id');
    // 보던 악기를 주소에 남겨요. 새로고침하거나 뒤로 와도 그 악기부터 봐요(replaceState는 hashchange를 일으키지 않아요)
    var h = c && '#' + c.id + '?i-' + t.getAttribute('data-id'); if (h && location.hash !== h) try { history.replaceState(null, '', h); } catch (e) {}
    wake(); tabInView(t);
    if (focus) t.focus({ preventScroll: true });
  }
  // 본문 안 링크가 지금 주소와 같으면 hashchange가 없으니 직접 이동해요
  view.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); jump(); }
  });
  view.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button') : null; if (!t) return;
    if (t.getAttribute('role') === 'tab') { fromCheck = ''; morph(t.querySelector('.thumb'), openLook, function () { selectTab(t); toRoom(t); }); return; }
    if (t.classList.contains('next-md') && t.hasAttribute('data-next')) { var nt = document.getElementById(t.getAttribute('data-next')); if (nt) morph(t.querySelector('.thumb'), openLook, function () { selectTab(nt, true); toRoom(nt); }); return; }
    if (t.id === 'btnSheet') { setSheet(!sheetOn); if (sheetOn) { var sh = document.getElementById('sheet'); if (sh) sh.scrollIntoView({ block: 'start' }); } return; }
    if (t.classList.contains('ansBtn')) {
      var top = t.getBoundingClientRect().top, w = t.getAttribute('data-ans'); showAns = showAns === w ? false : w; route(true);
      var b2 = view.querySelector('.ansBtn[data-ans="' + w + '"]');
      if (b2) { snap(function () { window.scrollBy(0, b2.getBoundingClientRect().top - top); }); b2.focus({ preventScroll: true }); }
      return;
    }
    if (t.hasAttribute('data-hear')) { hear(t); return; }
    if (t.classList.contains('vid-play')) {
      stopVideos();
      var f = t.parentNode, st = +f.getAttribute('data-start') || 0, en = +f.getAttribute('data-end') || 0;
      t.hidden = true; f.insertBefore(ytFrame(st, en, t.getAttribute('aria-label')), f.firstChild); f.classList.add('playing'); return;
    }
    var card = t.closest('.lcard');
    if (card) {
      var g = card.getAttribute('data-g');
      if (t.classList.contains('lplay')) {
        var again = card.classList.contains('now') && document.getElementById('lv').getAttribute('data-st') !== 'end';
        stopVideos(); if (again) return;                         // 나오는 중에 다시 누르면 멈춰요
        var scr = document.getElementById('lvScreen'), lv = document.getElementById('lv'); if (!scr) return;
        lv.classList.add('on'); card.classList.add('now'); nowG = g; syncCover();
        scr.insertBefore(ytFrame(+card.getAttribute('data-start'), +card.getAttribute('data-end'), card.querySelector('.lh b').textContent, lvState, lv.classList.contains('covered')), scr.firstChild);
        showBoth(lv, scr, card.querySelector('.lh')); playAt = Date.now(); return;
      }
      if (t.hasAttribute('data-wg')) {
        var wid = g.replace(/^w:/, '');
        warmPick[wid] = t.getAttribute('data-wg');
        Array.prototype.forEach.call(card.querySelectorAll('[data-wg]'), function (b) { b.setAttribute('aria-pressed', String(warmPick[wid] === b.getAttribute('data-wg'))); });
        var wln = card.querySelector('.lname'); setName(wln, warmNameHTML(wid));
        if (g === nowG) syncCover();
        return;
      }
      if (t.hasAttribute('data-lg')) {
        var v = t.getAttribute('data-lg');
        if (state.lg[g] === v) delete state.lg[g]; else state.lg[g] = v;
        save();
        Array.prototype.forEach.call(card.querySelectorAll('[data-lg]'), function (b) { b.setAttribute('aria-pressed', String(state.lg[g] === b.getAttribute('data-lg'))); });
        var ln = card.querySelector('.lname'); setName(ln, lnameHTML(g));
        var lo = card.querySelector('.lopen'); if (lo) lo.classList.toggle('is-ready', !!(state.lg[g] && !revealed[g]));
        return;
      }
      if (t.classList.contains('lopen')) {
        revealed[g] = !revealed[g];
        t.setAttribute('aria-expanded', String(!!revealed[g])); t.textContent = revealed[g] ? '악기 닫기' : '악기 열기';
        t.classList.toggle('is-ready', !!(state.lg[g] && !revealed[g]));
        card.classList.toggle('is-open', !!revealed[g]); if (revealed[g]) card.setAttribute('data-room', FAMCH[gInfo(g).family]); else card.removeAttribute('data-room');
        if (revealed[g]) { var din = card.querySelector('.door-in'); if (din) din.innerHTML = doorThumbs(g); }
        var ln2 = card.querySelector('.lname'); setName(ln2, lnameHTML(g));
        if (g === nowG) syncCover();
        return;
      }
    }
    if (t.id === 'lvCover') { if (Date.now() - playAt < 500) return;   // 듣기를 빠르게 두 번 누를 때 그 자리로 온 단추가 눌려 답이 보이지 않게
      coverOn = !coverOn; adOff = !coverOn && document.getElementById('lv').getAttribute('data-st') === 'ad'; syncCover(); return; }
    if (t.id === 'lvStop') { stopVideos(); return; }
    if (t.id === 'btnFresh') {
      if (t.hasAttribute('data-sure')) { if (e.detail > 1) return; wipe(); view.focus({ preventScroll: true }); toast('남은 답과 체크를 지웠어요. 새 반으로 시작해요.'); return; }
      t.setAttribute('data-sure', ''); t.textContent = '한 번 더 누르면 지워져요'; setTimeout(function () { t.removeAttribute('data-sure'); t.textContent = '새 반으로 시작'; }, 4000); return;
    }
    if (t.id === 'btnSubmit') doSubmit();
    else if (t.id === 'btnSubmitForce') doSubmit(true);
    else if (t.id === 'btnSubmitCancel') {
      submitConfirm = 0;
      var todo = sessionReviewIndices(submitScope()).filter(function (k) { return !state.review[k]; })[0];
      var back = CH.filter(function (c) { return c.items.some(function (it) { return it.kind === 'review' && +it.key === todo; }); })[0];
      if (back) location.hash = back.id + '?sheet'; else route(true);
    }
  });
  view.addEventListener('keydown', function (e) {
    var t = e.target; if (!t || t.getAttribute('role') !== 'tab') return;
    var tabs = Array.prototype.slice.call(t.parentNode.querySelectorAll('[role=tab]')), k = tabs.indexOf(t), n = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (k + 1) % tabs.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (k - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = tabs.length - 1;
    if (n !== null) { e.preventDefault(); e.stopPropagation(); fromCheck = ''; selectTab(tabs[n], true); }
  });
  document.addEventListener('classroom:away', stopVideos);
  // 그림 파일이 없거나 못 불러오면 그 칸만 숨겨요(error는 거품이 없어 캡처 단계로 받아요)
  // 그림을 못 받으면 깨진 표시 대신 실물 사진을 보여 주거나 자리를 비워요
  view.addEventListener('error', function (e) {
    var t = e.target, c = t && t.classList; if (!c) return;
    if (c.contains('art-img') && t.parentNode) t.parentNode.hidden = true;
    else if (c.contains('thumb')) t.style.visibility = 'hidden';
    else if (c.contains('st-hero')) { var rm = t.closest('.tp'), ph = rm && rm.querySelector('.real img'); if (ph && t.getAttribute('src') !== ph.getAttribute('src')) t.src = ph.getAttribute('src'); else t.style.visibility = 'hidden'; }
  }, true);

  /* ---------- 틀: 목차·수업 모드·글자 크기 ---------- */
  var side = document.getElementById('side'), burger = document.getElementById('burger'), scrim = document.getElementById('scrim');
  function syncSide() {
    var hidden = !body.classList.contains('side-open');
    side.inert = hidden; if (hidden) side.setAttribute('aria-hidden', 'true'); else side.removeAttribute('aria-hidden');
    burger.setAttribute('aria-expanded', String(!hidden));
  }
  function closeSide() { body.classList.remove('side-open'); scrim.hidden = true; syncSide(); }
  burger.addEventListener('click', function () {
    var on = !body.classList.contains('side-open');
    body.classList.toggle('side-open', on); scrim.hidden = !on; syncSide();
    if (on) { var a = side.querySelector('a.on') || side.querySelector('a'); if (a) a.focus({ preventScroll: true }); }
  });
  scrim.addEventListener('click', closeSide);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && body.classList.contains('side-open')) { closeSide(); burger.focus({ preventScroll: true }); } });

  var FS_MIN = 15, FS_MAX = 30, fs = 0, fsBeforeClass = 0;
  try { fs = +localStorage.getItem(FS_KEY) || 0; } catch (e) {}
  function setFs(v, keep) {
    fs = Math.max(FS_MIN, Math.min(FS_MAX, v));
    root.style.setProperty('--fs', fs + 'px');
    if (!keep) { try { localStorage.setItem(FS_KEY, String(fs)); } catch (e) {} }
  }
  function baseFs() { return fs || parseFloat(getComputedStyle(root).fontSize) || 19; }
  if (fs) setFs(fs, true);
  document.getElementById('btnSmall').addEventListener('click', function () { setFs(baseFs() - 1); });
  document.getElementById('btnBig').addEventListener('click', function () { setFs(baseFs() + 1); });

  // iPadOS 16.3까지는 webkit 이름으로만 전체 화면이 돼요
  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function full(on) {
    var o = on ? root : document, f = on ? root.requestFullscreen || root.webkitRequestFullscreen : document.exitFullscreen || document.webkitExitFullscreen;
    try { return f ? Promise.resolve(f.call(o)) : Promise.reject(); } catch (e) { return Promise.reject(e); }
  }
  var btnClass = document.getElementById('btnClass');
  function setClass(on) {
    // 악기 방을 보던 중이면 글자가 커지고 다시 그려도 그 방을 그대로 보여 줘요
    var rm = view.querySelector('.tp.room:not([hidden])'), rb = rm && rm.getBoundingClientRect(), stay = !!rb && rb.top < window.innerHeight * .5 && rb.bottom > window.innerHeight * .4;
    classOn = on;
    closeSide();
    closePagerPrompt();
    body.classList.toggle('class-mode', on);
    if (!on && sheetOn) setSheet(false);
    showAns = false; // 수업 모드를 켜고 끌 때마다 정답 표시를 처음 상태로 돌려요
    btnClass.textContent = on ? '수업 모드 끄기' : '수업 모드 켜기'; btnClass.setAttribute('aria-pressed', String(on));
    syncSide(); burger.focus({ preventScroll: true });
    if (on) {
      fsBeforeClass = fs; setFs(Math.max(baseFs(), 24), true);
      if (!isFull()) full(true).catch(function () {});
    } else {
      if (fsBeforeClass) setFs(fsBeforeClass, true); else { fs = 0; root.style.removeProperty('--fs'); }
      if (isFull()) full(false).catch(function () {});
    }
    route(true);
    var tb = stay && view.querySelector('.tl [aria-selected=true]'); if (tb) settle(function () { toRoom(tb); });
  }
  btnClass.hidden = !TEACHER;   // 수업 모드는 선생님 주소(?교사)에서만 켤 수 있어요
  btnClass.setAttribute('aria-pressed', 'false');
  btnClass.addEventListener('click', function () { setClass(!classOn); });
  document.getElementById('btnFull').addEventListener('click', function () {
    var fail = function () { toast('이 기기에서는 전체 화면을 쓸 수 없어요.'); };
    full(!isFull()).catch(fail);
  });

  document.querySelector('.skip').addEventListener('click', function (e) { e.preventDefault(); view.focus(); });
  nav.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); closeSide(); jump(); }
  });
  syncSide();

  document.getElementById('prev').addEventListener('click', function () { closePagerPrompt(); go(-1); });
  document.getElementById('next').addEventListener('click', function () {
    var p = PAGES[lastPage];
    if (p && p.ch && !classOn && !TEACHER) {
      var left = p.ch.items.length - sheetCount(p.ch);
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
      location.hash = 'submit?s=' + (this.dataset.session || part(lastPage - 1));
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
      if (body.classList.contains('side-open')) { closeSide(); burger.focus({ preventScroll: true }); return; }
      var prompt = document.getElementById('pagerPrompt');
      if (prompt && !prompt.hidden) { closePagerPrompt(); document.getElementById('next').focus({ preventScroll: true }); return; }
    }
    var t = e.target;
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || (t && t.closest && t.closest('a, button, input, textarea, select'))) return;
    if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
  });

  route();
})();
