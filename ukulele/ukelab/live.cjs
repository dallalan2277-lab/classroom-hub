// 올라간 공개용 사이트의 점검. 방금 묶은 dist/와 파일 하나하나 견준다.   node ukelab/live.cjs [주소] [기다릴 커밋]
// 커밋을 적으면 그 커밋이 올라올 때까지 최대 10분 기다린다(자동 배포·되돌리기 확인). 되돌린 뒤처럼 dist/가 다른 커밋의 것이면 버전만 확인하고 파일 견주기는 건너뛴다.
const fs = require('fs'), path = require('path');
const dist = path.join(__dirname, '../dist'), base = new URL(process.argv[2] || require('./site.cjs').url).href, want = process.argv[3];
const UA = { 'User-Agent': 'UkeLab-check/1.0', 'Accept-Encoding': 'gzip, br' };      // 이름 없는 도구는 Cloudflare가 막는다(1010)
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), bad = [], off = [], no = (m) => bad.push(m), differs = (m) => off.push(m);      // differs: dist/와 다름(다른 커밋으로 묶은 dist/면 고장이 아니다)
const get = async (at, more) => {      // 연결이 잠깐 끊긴 것과 진짜 고장을 가르려고 두 번 더 물어본다
  for (let n = 0; ; n++) try { const r = await fetch(new URL(at, base), { headers: UA, redirect: 'manual', signal: AbortSignal.timeout(20000), ...more }); return { status: r.status, h: r.headers, body: Buffer.from(await r.arrayBuffer()) }; } catch (e) { if (n === 2) return { status: 0, h: new Headers(), body: Buffer.alloc(0), why: String(e.cause || e) }; await wait(1000); }
};
const inBatches = async (list, f, size = 8) => { for (let i = 0; i < list.length; i += size) await Promise.all(list.slice(i, i + size).map(f)); };

// 방문 집계를 켜면 Cloudflare가 배포할 때 화면마다 집계 코드를 넣는다. 그것만 떼고 견주고, 몇 화면에 들어 있는지 센다
const COUNT = /(?:<!-- Cloudflare Pages Analytics -->)?<script\b[^>]*\bsrc=["']https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js["'][^>]*><\/script>(?:<!-- Cloudflare Pages Analytics -->)?/g;
let pages = 0, counted = 0;
const uncount = (f, b) => { if (!f.endsWith('.html')) return b; pages++; const t = b.toString('utf8'), u = t.replace(COUNT, ''); if (u === t) return b; counted++; return Buffer.from(u); };

(async () => {
  const live = async () => (await get(`version.txt?t=${Date.now()}`)).body.toString().trim();
  let v = await live();
  if (want) for (const end = Date.now() + 600000; !v.startsWith(want.slice(0, 7)) && Date.now() < end; v = await live()) await wait(5000);
  if (want && !v.startsWith(want.slice(0, 7))) no(`기다린 커밋 ${want.slice(0, 12)}이 아니에요. 지금 올라간 것: ${v}`);

  // 1. 파일마다 200이고 내용이 같다(서울에서만 500이 나는 일이 있어 하나씩 본다)
  if (!fs.existsSync(dist)) throw new Error('dist/가 없어요. 먼저 npm run build:public');
  const files = fs.readdirSync(dist, { recursive: true, withFileTypes: true }).filter((e) => !e.isDirectory()).map((e) => path.relative(dist, path.join(e.parentPath, e.name)).replace(/\\/g, '/')).filter((f) => f !== '_headers' && f !== 'version.txt');
  const places = new Set();
  await inBatches(files, async (f) => {
    if (f === '404.html') return;
    const at = `/${f.replace(/index\.html$/, '')}`, r = await get(at); places.add((r.h.get('cf-ray') || '').split('-')[1] || '?');
    if (r.status !== 200) return (r.status === 404 ? differs : no)(`${at}: ${r.status} ${r.why || ''}`);
    if (!uncount(f, r.body).equals(fs.readFileSync(path.join(dist, f)))) differs(`${at}: 내용이 dist/와 달라요(${r.body.length}바이트)`);
    const keep = r.h.get('cache-control') || '';
    if (f.startsWith('assets/') !== /immutable/.test(keep)) no(`${at}: 보관 규칙이 달라요(${keep})`);
  });

  // 2. 보안 규칙이 실제로 붙어 나온다
  const rule = fs.readFileSync(path.join(dist, '_headers'), 'utf8');
  for (const at of ['/', '/tuner/', '/info/']) { const { h } = await get(at); for (const [, k, x] of rule.split('/assets/*')[0].matchAll(/^ {2}([\w-]+): (.*)$/gm)) if (h.get(k) !== x) differs(`${at}: ${k}가 달라요(${h.get(k)})`); }

  // 3. 없는 주소는 404이고 오래 기억되지 않는다. 수업용 파일과 원본은 올라가 있지 않다
  await inBatches(['/no-such-page', '/assets/stage.00000000.js', '/classroom.js', '/hub/Code.gs', '/ukulele/', '/teacher/', '/_headers', '/build.cjs', '/package.json', '/src/main.js', '/HANDOFF.md', '/student-qr.png', '/.git/config'], async (at) => { const r = await get(at); if (r.status !== 404) no(`${at}: 404가 아니라 ${r.status}`); else if (/immutable/.test(r.h.get('cache-control') || '')) no(`${at}: 404를 오래 기억해요`); });

  const mine = fs.readFileSync(path.join(dist, 'version.txt'), 'utf8').trim(), other = off.length && mine.slice(0, 7) !== v.slice(0, 7);
  if (!other) bad.push(...off); else if (!want) no(`dist/는 다른 커밋(${mine})으로 묶은 것이라 견줄 수 없어요. ${v.slice(0, 12)}를 받아 npm run build:public 한 뒤 다시 해 주세요`);
  if (bad.length) { console.error(`${base} ✗ ${bad.length}건 (버전 ${v})\n- ${bad.join('\n- ')}`); process.exit(1); }
  console.log(`${base} ✓ ${other ? `기다린 커밋이 올라가 있음(dist/는 다른 커밋 ${mine}의 것이라 파일 견주기는 건너뜀)` : `파일 ${files.length - 1}개가 dist/와 같음`}, 버전 ${v}, 응답한 곳 ${[...places].join('·')}, 방문 집계 ${counted ? `켜짐(화면 ${pages}개 중 ${counted}개)` : '꺼짐'}`);
})().catch((e) => { console.error(e.message || e); process.exit(1); });
