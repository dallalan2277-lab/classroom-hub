// 공개용 묶음(dist/)을 내보내기 전의 검사. 하나라도 걸리면 멈추고, 자동 배포도 거기서 멈춘다.   node ukelab/check.cjs [폴더]
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const dir = path.join(__dirname, '..'), dist = path.resolve(process.argv[2] || path.join(dir, 'dist'));
const bad = [], no = (m) => bad.push(m);
if (!fs.existsSync(dist)) { console.error('dist/가 없어요. 먼저 node build.cjs --public'); process.exit(1); }
const files = fs.readdirSync(dist, { recursive: true, withFileTypes: true }).filter((e) => !e.isDirectory()).map((e) => path.relative(dist, path.join(e.parentPath, e.name)).replace(/\\/g, '/')).sort();
const body = Object.fromEntries(files.map((f) => [f, fs.readFileSync(path.join(dist, f))]));
const text = (f) => body[f].toString('utf8');
const page = (f) => body[f] && text(f);

// 1. 정해 둔 파일만 나간다
const KNOWN = [/^(index|404|tuner\/index|info\/index)\.html$/, /^(_headers|licenses\.txt|version\.txt)$/, /^(icon|icon-180)\.png$/, /^og\.jpg$/, /^assets\/(stage|videos|head|qrcode)\.[0-9a-f]{8}\.js$/, /^assets\/film(-s)?\.[0-9a-f]{8}\.(mp4|jpg)$/, /^assets\/fonts\.[0-9a-f]{8}\/(bagel|sign|wanted)\.woff2$/, /^assets\/rec\.[0-9a-f]{8}\/([gcea]\d|chuck|tap)\.mp3$/];
for (const f of files) if (!KNOWN.some((re) => re.test(f))) no(`모르는 파일이 들어 있어요: ${f}`);
for (const re of KNOWN) if (!files.some((f) => re.test(f))) no(`있어야 할 파일이 없어요: ${re}`);
// 404.html이 없으면 Cloudflare가 없는 주소에 첫 화면을 200으로 내보내고, /assets/에서는 그것을 1년 동안 기억한다
for (const f of ['index.html', '404.html', 'tuner/index.html', 'info/index.html', '_headers', 'licenses.txt', 'version.txt', 'icon.png', 'icon-180.png', 'og.jpg', 'assets/stage.', 'assets/head.', 'assets/videos.', 'assets/qrcode.', 'assets/film.', 'assets/film-s.']) if (!files.some((x) => x === f || (f.endsWith('.') && x.startsWith(f)))) no(`있어야 할 파일이 없어요: ${f}`);
// 소개 영상: 네 파일이 다 있고, 휴대폰으로 받을 만한 크기이고, 앞머리(moov)가 먼저 온다
for (const [n, max] of [['film', 5e6], ['film-s', 3e6]]) {
  const v = files.find((x) => x.startsWith(`assets/${n}.`) && x.endsWith('.mp4')), j = files.find((x) => x.startsWith(`assets/${n}.`) && x.endsWith('.jpg'));
  if (!v || !j) no(`소개 영상 파일이 없어요: ${n}`); else if (body[v].length > max || body[j].length > 2e5 || body[v].indexOf('moov') > body[v].indexOf('mdat')) no(`소개 영상이 너무 크거나 앞머리가 뒤에 있어요: ${v}`);
}

// 2. 수업 관리(로그인·자리 비움·제출·현황판)와 개인 주소의 흔적이 없다
const NEVER = [/script\.google|macros\/s\/|googleusercontent/i, /classroom/i, /data-(ws|hub)\b/, /HUB_URL|\bhub=/, /dallalan/i, /github\.io/i, /자리 ?비움|학번|현황판|이탈|로그인|제출/, /sendBeacon|XMLHttpRequest|WebSocket|EventSource/, /google-?analytics|gtag\(|googletagmanager|cloudflareinsights/i, /[\w.+-]+@(?:(?:gmail|naver|daum|hanmail|kakao)\.\w+|[\w.-]+\.kr\b)/i, /[A-Z]:[\\/]Users[\\/]/i, /sourceMappingURL/, /student-qr/];
const HUB = path.join(dir, '../classroom.js');                       // 수업용 허브의 실제 주소도 함께 찾는다
if (fs.existsSync(HUB)) for (const [id] of fs.readFileSync(HUB, 'utf8').matchAll(/AKfyc[\w-]{20,}/g)) NEVER.push(new RegExp(id));
// Cloudflare 방문 집계: 보안 규칙(_headers)에 적은 이 두 주소만 된다. 집계 코드는 Cloudflare가 배포할 때 넣으므로 묶음의 다른 파일에는 없어야 한다
const COUNT = { code: 'https://static.cloudflareinsights.com/beacon.min.js', to: 'https://cloudflareinsights.com/cdn-cgi/rum' };
const plain = (f) => (f === '_headers' ? text(f).replace(` ${COUNT.code} `, ' ').replace(` ${COUNT.to};`, ';') : text(f));      // 한 번씩만 지운다: 더 적혀 있으면 걸린다
for (const f of files) { const t = plain(f); for (const re of NEVER) { const m = t.match(re); if (m) no(`${f}에 나가면 안 되는 말: "${t.slice(Math.max(0, m.index - 30), m.index + 50).replace(/\s+/g, ' ')}"`); } }
// 이름표(.cr-chip)는 classroom.js가 만드는 것이라 공개용에는 모양도 없다
for (const f of files) if (/\bcr-(chip|teacher)\b/.test(text(f))) no(`${f}에 수업용 이름표 모양이 남아 있어요`);

// 3. 바깥 주소는 아는 곳뿐이다(보안 규칙에 적힌 주소와 //로 시작하는 주소도 본다)
const HOSTS = new Set(['www.youtube-nocookie.com', 'www.youtube.com', 'i.ytimg.com', 'www.w3.org', 'discourse.threejs.org', 'policies.google.com', 'www.cloudflare.com', 'docs.google.com', new URL(process.env.UKELAB_URL || require('./site.cjs').url).host]);
for (const f of files) if (/\.(html|js|svg)$|^_headers$/.test(f)) for (const [, a, b] of plain(f).matchAll(/https?:\/\/([\w.-]+)|\b(?:src|href|action)=["']?\/\/([\w.-]+)/g)) if (!HOSTS.has(a || b)) no(`${f}에 모르는 바깥 주소: ${a || b}`);

// 4. 화면이 부르는 파일이 모두 있고, 이름의 지문이 내용과 맞는다
const refs = new Set(); for (const f of files) if (/\.html$/.test(f)) for (const [, r] of text(f).matchAll(/["'(](\/assets\/[\w./-]+)/g)) refs.add(r);
for (const r of refs) if (!(r.endsWith('/') ? files.some((f) => `/${f}`.startsWith(r)) : body[r.slice(1)])) no(`부르는 파일이 없어요: ${r}`);
for (const f of files) { const m = f.match(/^assets\/[\w-]+\.([0-9a-f]{8})\.\w+$/); if (m && crypto.createHash('md5').update(body[f]).digest('hex').slice(0, 8) !== m[1]) no(`이름의 지문이 내용과 달라요: ${f}`); }
const samples = fs.readFileSync(path.join(dir, 'src/sound/samples.js'), 'utf8');
for (const [, n] of samples.matchAll(/(?:file: |chuck: |tap: )'(\w+)'/g)) if (!files.some((f) => f.endsWith(`/${n}.mp3`))) no(`소리 파일이 없어요: ${n}.mp3`);

// 공유 미리보기: 두 화면 모두 제목·설명·그림이 있고, 화면이 부르는 글꼴 주소가 비어 있지 않다
for (const f of ['index.html', 'tuner/index.html']) for (const w of ['og:title', 'og:description', 'og:image', 'rel="canonical"', 'href="/icon.png"']) if (!(page(f) || '').includes(w)) no(`${f}에 ${w}가 없어요`);
for (const f of files) if (/\.html$/.test(f) && /url\(["']?fonts\/|\/\*PLAIN\*\//.test(text(f))) no(`${f}의 글꼴 주소가 묶이지 않았어요`);

// 공유 미리보기의 주소가 정해 둔 것과 같고, 그림이 진짜 그림이고, 검색을 막는 표시는 없는 주소 화면에만 있다
const site = require('./site.cjs'), home = new URL(process.env.UKELAB_URL || site.url).href, og = body['og.jpg'] || Buffer.alloc(0);
for (const [f, x] of [['index.html', site.home], ['tuner/index.html', site.tuner]]) {
  const t = page(f) || '';
  for (const w of [`<title>${x.title}</title>`, `rel="canonical" href="${home}${x.at}"`, `property="og:url" content="${home}${x.at}"`, `property="og:title" content="${x.title}"`, `property="og:description" content="${x.says}"`, `property="og:image" content="${home}og.jpg"`]) if (!t.includes(w)) no(`${f}의 공유 미리보기가 site.cjs와 달라요: ${w}`);
  if (/name="robots"[^>]*noindex/.test(t)) no(`${f}에 검색을 막는 표시가 있어요`);
}
if (!/noindex/.test(page('404.html') || '')) no('404.html에 검색을 막는 표시가 없어요');
if (og.length < 10240 || og.length > 307200 || og[0] !== 0xff || og[1] !== 0xd8) no(`og.jpg가 이상해요(${og.length}바이트)`);
// 화면에 나오는 한글이 모두 글꼴에 들어 있다. stage.js·head.js는 화면에 안 나오는 글자가 섞여 있어 보지 않는다
const have = new Set(fs.readFileSync(path.join(__dirname, 'fonts/chars.txt'), 'utf8')), lack = new Set();
for (const f of files) if (/\.html$|\/videos\./.test(f)) for (const ch of text(f).match(/[가-힣]/g) || []) if (!have.has(ch)) lack.add(ch);
if (lack.size) no(`글꼴에 없는 글자가 있어요: ${[...lack].join('')} — python fonts/build.py --public을 돌려 주세요`);

// 5. 보안 규칙: 화면 안의 코드마다 지문이 있고, 자료를 보낼 수 있는 곳은 자기 자신, '의견 보내기' 폼, 방문 집계뿐이다
const headers = page('_headers') || '', csp = (headers.match(/Content-Security-Policy: (.*)/) || [])[1] || '';
for (const f of ['index.html', 'tuner/index.html']) {
  const t = page(f) || '', all = [...t.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
  if (all.length < 2) no(`${f}에 화면 코드가 없어요`);
  for (const [, attr, js] of all) {
    const src = (attr.match(/\bsrc="([^"]*)"/) || [])[1];
    if (src ? !src.startsWith('/assets/') : !csp.includes(`'sha256-${crypto.createHash('sha256').update(js).digest('base64')}'`)) no(`${f}: 보안 규칙에 없는 코드 ${src || js.slice(0, 40)}`);
  }
}
const FORM = (fs.readFileSync(path.join(__dirname, 'app/feedback.js'), 'utf8').match(/https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/formResponse/) || [])[0];
if (!FORM || !csp.includes(`; connect-src 'self' data: blob: ${FORM} ${COUNT.to};`)) no("connect-src가 자기 자신, '의견 보내기' 폼, 방문 집계만이 아니에요");
if (!csp.includes(`; script-src 'self' blob: ${COUNT.code} 'sha256-`)) no('script-src에 방문 집계 코드의 주소가 없어요');
if (!/방문 수/.test(page('info/index.html') || '')) no('이용 안내에 방문 집계 이야기가 없어요');
for (const f of files) for (const [u] of text(f).matchAll(/https?:\/\/docs\.google\.com[\w./-]*/g)) if (u !== FORM) no(`${f}에 '의견 보내기' 폼이 아닌 구글 문서 주소: ${u}`);
if (/script-src[^;]*'unsafe-(inline|eval)'/.test(csp)) no('script-src가 느슨해요');
// 하나라도 풀리면 자료가 나갈 길이 생기거나, 마이크·유튜브가 막힌다
for (const w of ["default-src 'none';", "form-action 'none';", "base-uri 'none';", 'microphone=(self)', 'Referrer-Policy: strict-origin-when-cross-origin', '/assets/*\n  Cache-Control: public, max-age=31536000, immutable']) if (!headers.includes(w)) no(`_headers에 "${w.split('\n').pop().trim()}"가 없어요`);
if (/[\s;]https?:[\s;]|[\s;]\*[\s;]/.test(csp)) no('보안 규칙이 아무 주소나 허락해요');
if (/^\s*!/m.test(headers) || headers.match(/Content-Security-Policy:/g)?.length !== 1 || csp.match(/connect-src/g)?.length !== 1) no('보안 규칙을 지우거나 두 번 적었어요');
for (const line of headers.split('\n')) if (line.length > 2000) no(`_headers 한 줄이 2,000자를 넘어요(${line.length})`);

// 6. 이용 조건 글이 함께 나간다
for (const w of ['three.js authors', 'Copyright (c) 2009 Kazuhiko Arase', 'Amazon', 'Phosphor Icons', 'SIL OPEN FONT LICENSE', 'Sadiquecat', 'freepats']) if (!(page('licenses.txt') || '').includes(w)) no(`licenses.txt에 "${w}"가 없어요`);

// 7. Cloudflare Pages 무료 한도(파일 하나 25MiB, 2만 개)
const size = files.reduce((n, f) => n + body[f].length, 0);
for (const f of files) if (body[f].length > 25 * 1024 * 1024) no(`25MiB를 넘어요: ${f}`);
if (files.length > 20000) no('파일이 2만 개를 넘어요');

if (bad.length) { console.error(`공개용 검사 ✗ ${bad.length}건\n- ${bad.slice(0, 30).join('\n- ')}`); process.exit(1); }
console.log(`공개용 검사 ✓ 파일 ${files.length}개, ${(size / 1048576).toFixed(2)}MB, 버전 ${text('version.txt').trim()}`);
