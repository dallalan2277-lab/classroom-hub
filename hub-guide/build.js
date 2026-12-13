// 다른 선생님께 나눠 줄 허브 꾸러미를 만들어요. 실행: node hub-guide/build.js
//  1) hub/Code.gs(지금 쓰는 허브)를 바탕으로 hub-guide/Code.gs(나눠 줄 허브)를 만들어요.
//     우리 학교 학습지 목록·시험 설정을 비우고, 현황판이 학습지를 스스로 목록에 올리게 바꿔요.
//     hub/Code.gs가 바뀌어 아래 바꿀 곳을 못 찾으면 멈추고 알려 줘요(두 파일이 따로 놀지 않게).
//  2) guide.md · Code.gs · classroom.js · example.html 을 hub-guide/classroom-hub-kit.zip 으로 묶어요.
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const HERE = __dirname;
const ROOT = path.join(HERE, '..');

// ---- 1. 나눠 줄 Code.gs ---------------------------------------------------------
const EDITS = [
  ['// 7. 5번의 웹 앱 URL을 Claude에게 알려 주면 모든 학습지에 연결해 줘요.',
   '// 7. 5번의 웹 앱 URL을 AI에게 알려 주면 학습지에 연결해 줘요.'],
  ["const EXAM_WORKSHEETS = ['gugak-exam'];",
   '// 정답을 허브에만 두는 시험용이에요. 따로 정답표 파일을 붙인 선생님만 학습지 이름을 적어요. 보통은 비워 둬요.\n' +
   'const EXAM_WORKSHEETS = [];'],
  [/\/\/ 현황판 '학습지' 목록에 보일 학습지[^\n]*\nconst DASH_SHEETS = \[[\s\S]*?\n\];/,
   "// 현황판 '학습지' 목록이에요. 비워 두면 학생 신호가 온 학습지가 저절로 목록에 생겨요(다시 배포하지 않아도 돼요).\n" +
   "// 목록 순서나 보이는 이름을 정하고 싶을 때만 ['영문-이름', '보이는 제목'] 을 적어요.\n" +
   'const DASH_SHEETS = [];'],
  // 편집기에서 얻는 주소는 선생님(소유자)만 열려요. 현황판에는 괜찮지만 학생용으로 쓰면 안 되니 다르게 안내해요.
  ["console.log('선생님 현황판: ' + link);",
   "console.log('선생님 현황판(선생님 계정으로 로그인한 브라우저에서 열려요): ' + link);"],
  ["console.log('학습지 연결용 웹 앱 주소(Claude에게 알려 줄 주소): ' + url);",
   "console.log('학습지에는 이 주소가 아니라, 배포할 때 나온 웹 앱 URL(/exec)을 넣으세요. 이 로그는 통째로 AI에게 붙여 넣지 마세요.');"],
  // 알림 메일은 늘 비워서 나눠 줘요.
  [/const ALERT_EMAIL = '[^'\n]*';/, "const ALERT_EMAIL = '';"],
  // 현황판: 신호가 온 학습지를 목록에 더하고, 목록이 비어도 멈추지 않게 해요.
  ['function draw(){if(!data)return;var ok={},best="",bestAt="";',
   'function addSheets(){var have={};SHEETS.forEach(function(w){have[w[0]]=1});data.rows.forEach(function(r){if(r.ws&&!have[r.ws]){have[r.ws]=1;SHEETS.push([r.ws,r.title||r.ws])}})}' +
   'function draw(){if(!data)return;addSheets();var ok={},best="",bestAt="";'],
  ['picked=best||SHEETS[0][0];var s=$("ws");s.textContent="";',
   'picked=best||(SHEETS[0]?SHEETS[0][0]:"");var s=$("ws");s.textContent="";' +
   'if(!SHEETS.length){var o0=document.createElement("option");o0.value="";o0.textContent="아직 들어온 학습지가 없어요";s.appendChild(o0)}'],
  // 알림판(휴대폰 알림)은 원래 허브 주소에 묶여 있어 나눠 줄 판에서는 숨겨요.
  ['<button id="alertBtn">알림판 열기</button>', '<button id="alertBtn" hidden>알림판 열기</button>'],
  ['var ALERT_BASE="https://dallalan2277-lab.github.io/classroom-hub/teacher/#k="+encodeURIComponent(KEY),ALERT_URL=ALERT_BASE;',
   'var ALERT_BASE="",ALERT_URL="";'],
  // 알림판 QR용 외부 스크립트는 숨긴 알림판에만 쓰여요. 학교망에서 막히면 현황판이 늦게 열리니 빼요.
  ['<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>', '']
];

function buildCode() {
  let src = fs.readFileSync(path.join(ROOT, 'hub', 'Code.gs'), 'utf8').replace(/\r\n/g, '\n');
  EDITS.forEach(function (e, i) {
    const find = e[0];
    const count = typeof find === 'string' ? src.split(find).length - 1 : (src.match(new RegExp(find.source, 'g')) || []).length;
    if (count !== 1) throw new Error('바꿀 곳 ' + (i + 1) + '번을 ' + count + '군데에서 찾았어요(1군데여야 해요). hub/Code.gs가 바뀌었는지 보고 build.js를 고쳐 주세요.');
    src = src.replace(find, function () { return e[1]; });
  });
  // 나눠 줄 파일에 우리 학교 흔적이 남지 않았는지 확인해요.
  ['dallalan', 'gugak-exam', 'kpop-history', 'Claude에게', 'qrcode.min.js'].forEach(function (w) {
    if (src.indexOf(w) >= 0) throw new Error('나눠 줄 Code.gs에 "' + w + '"가 남아 있어요.');
  });
  checkPrivate('Code.gs', src);
  fs.writeFileSync(path.join(HERE, 'Code.gs'), src);
  return src;
}

// ---- 2. ZIP 묶기(추가 프로그램 없이) ----------------------------------------------
const CRC_TABLE = (function () {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c; }
  return t;
})();
function crc32(buf) { let c = -1; for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8); return (c ^ -1) >>> 0; }

function makeZip(files) {           // files: [{name, data(Buffer)}]
  const locals = [], centrals = [];
  let offset = 0;
  const DOS_TIME = 0, DOS_DATE = (2026 - 1980) << 9 | 1 << 5 | 1;   // 날짜를 고정해 같은 내용이면 같은 파일이 나와요
  files.forEach(function (f) {
    const name = Buffer.from(f.name, 'utf8');
    const packed = zlib.deflateRawSync(f.data, {level: 9});
    const crc = crc32(f.data);
    const h = Buffer.alloc(30);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8);
    h.writeUInt16LE(DOS_TIME, 10); h.writeUInt16LE(DOS_DATE, 12); h.writeUInt32LE(crc, 14);
    h.writeUInt32LE(packed.length, 18); h.writeUInt32LE(f.data.length, 22); h.writeUInt16LE(name.length, 26); h.writeUInt16LE(0, 28);
    locals.push(h, name, packed);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10);
    c.writeUInt16LE(DOS_TIME, 12); c.writeUInt16LE(DOS_DATE, 14); c.writeUInt32LE(crc, 16);
    c.writeUInt32LE(packed.length, 20); c.writeUInt32LE(f.data.length, 24); c.writeUInt16LE(name.length, 28);
    c.writeUInt32LE(offset, 42);
    centrals.push(c, name);
    offset += h.length + name.length + packed.length;
  });
  const central = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(central.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat(locals.concat([central, end]));
}

// 메일 주소, 실제 허브 주소(배포 ID)가 섞여 나가지 않게 마지막으로 확인해요.
function checkPrivate(name, text) {
  const mail = text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z.]{2,}/);
  if (mail) throw new Error(name + '에 메일 주소처럼 보이는 글자가 있어요: ' + mail[0]);
  if (/macros\/s\/[A-Za-z0-9_-]{20,}/.test(text)) throw new Error(name + '에 실제 허브 주소가 들어 있어요.');
}

function buildZip() {
  const names = ['guide.md', 'Code.gs', 'classroom.js', 'example.html'];
  const files = names.map(function (n) {
    const p = path.join(HERE, n);
    if (!fs.existsSync(p)) throw new Error(n + ' 파일이 hub-guide 폴더에 없어요.');
    const text = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
    checkPrivate(n, text);
    if (n === 'classroom.js' && text.indexOf("var HUB_URL = '';") < 0) throw new Error("classroom.js의 HUB_URL이 비어 있지 않아요. var HUB_URL = ''; 로 되돌려 주세요.");
    return {name: n, data: Buffer.from(text, 'utf8')};
  });
  fs.writeFileSync(path.join(HERE, 'classroom-hub-kit.zip'), makeZip(files));
}

buildCode();
console.log('hub-guide/Code.gs 만듦');
if (process.argv.indexOf('--code-only') < 0) { buildZip(); console.log('hub-guide/classroom-hub-kit.zip 만듦'); }
