// 우쿨렐레 묶기. 같은 src/로 두 곳에 내보낸다(--watch 없음, 1~2초). src/를 고친 뒤 ukulele 폴더에서:
//   node build.cjs            수업용. 이 폴더의 파일을 새로 쓴다(GitHub Pages가 그대로 내보냄)
//   node build.cjs --check    수업용 파일이 지금 src/로 만든 것과 같은지 견주기만 한다(고치지 않음)
//   node build.cjs --public   공개용 우쿨랩. dist/에 만든다(저장소에는 넣지 않는다. 자동 배포가 스스로 만든다)
// 두 판이 다른 점: 수업용에만 로그인·자리 비움(inClassroom 스위치와 아래 HOST), QR이 가리키는 주소, 파일 이름. 공개용에만 들어가는 것은 ukelab/에 있다.
// 수업용이 만드는 파일:
//   index.html  화면·모양·소리 판정·연습 코드(가벼운 본체)
//   tuner/      튜닝기만 바로 여는 화면(index.html·head.js). 악기 머리만 담고 네 줄 소리만 받아 가볍다
//   stage.js    3D 악기와 손(three.js 포함) — 화면이 뜬 뒤 따로 불러온다
//   videos.js   영상 목록
// 묶지 않는 것: rec/*.mp3(실제 우쿨렐레 녹음, CC0). 화면이 그대로 받아 온다. 파일을 두 번 눌러 열면 화면은 돌아가지만 소리는 안 난다.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const dir = __dirname, src = path.join(dir, 'src'), vendor = path.join(src, 'vendor');
const PUBLIC = process.argv.includes('--public'), CHECK = process.argv.includes('--check'), dist = path.join(dir, 'dist');
const tryPaths = [process.env.ESBUILD, 'esbuild', '../orchestra/node_modules/esbuild', '../baroque/node_modules/esbuild'].filter(Boolean);
let esbuild;
for (const p of tryPaths) { try { esbuild = require(p.startsWith('.') ? path.join(dir, p) : p); break; } catch { /* 다음 자리 */ } }
if (!esbuild) { console.error('esbuild가 없어요. ukulele 폴더에서 npm ci를 한 번 해 주세요.'); process.exit(1); }

const common = {
  bundle: true, minify: true, format: 'iife', target: 'es2020', write: false, legalComments: 'none', charset: 'utf8',
  loader: { '.glb': 'binary', '.jpg': 'dataurl' },
  alias: { three: path.join(vendor, 'three.module.min.js'), 'three/addons': path.join(vendor, 'addons') },
};
const bundle = async (entry, more = {}) => (await esbuild.build({ ...common, entryPoints: [path.join(src, entry)], ...more })).outputFiles[0].text;
const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');       // 윈도우에서 받아도 리눅스에서 받아도 결과가 같게
const hash = (t) => crypto.createHash('md5').update(t).digest('hex').slice(0, 8);
const kb = (t) => `${(Buffer.byteLength(t) / 1024).toFixed(0)} KB`;
const compileCss = async () => (await esbuild.build({ ...common, entryPoints: [path.join(src, 'css/main.css')], external: ['fonts/*'], target: ['safari14', 'chrome87'] })).outputFiles[0].text
  .replace(/([\w-]+):([^;{}]*\ddvh[^;{}]*)/g, (m, p, v) => `${p}:${v.replace(/dvh/g, 'vh')};${m}`);   // dvh를 모르는 옛 기기는 vh로
const fill = (from, slots) => { let t = read(path.join(src, from)); for (const [slot, v] of Object.entries(slots)) { if (!t.includes(slot)) throw new Error(`${from}에 ${slot} 자리가 없어요`); t = t.replace(slot, () => v); } return t; };
const inline = (js) => js.replace(/<\/(script)/gi, '<\\/$1');

// 수업용에만 들어가는 것: 로그인·자리 비움(classroom.js)과 github.io 주소의 QR
const HOST = '<script src="../classroom.js" data-ws="ukulele" data-title="우쿨렐레 손 모양 3D" data-skip-file></script>';
const qrDock = (at, title, url, image) => `<script src="${at}" data-mode="attach" data-theme="light" data-title="${title}" data-url="${url}" data-image="${image}" data-pop-top="60" defer></script>`;
const PAGES_URL = 'https://dallalan2277-lab.github.io/classroom-hub/ukulele/';

// 튜닝기용 무대: 악기 모형에서 머리와 목만 남기고, 손과 몸통 그림은 뺀다
function headOnly(file) {
  const b = fs.readFileSync(file), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = b.subarray(28 + n);
  const nodes = j.nodes.filter((o) => /^(Head|Nut|Neck|Fretboard|Frets|Dots|Post_\d|Tuner_\d)$/.test(o.name));
  const views = [], acc = [], parts = []; let at = 0;
  const take = (i) => { const a = { ...j.accessors[i] }, v = j.bufferViews[a.bufferView], d = bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength), pad = (4 - d.length % 4) % 4; views.push({ ...v, byteOffset: at }); parts.push(d, Buffer.alloc(pad)); at += d.length + pad; a.bufferView = views.length - 1; acc.push(a); return acc.length - 1; };
  const meshes = nodes.map((o) => ({ ...j.meshes[o.mesh], primitives: j.meshes[o.mesh].primitives.map((p) => ({ ...p, indices: take(p.indices), attributes: Object.fromEntries(Object.entries(p.attributes).map(([k, i]) => [k, take(i)])) })) }));
  const g = { ...j, nodes: nodes.map((o, i) => ({ ...o, mesh: i })), meshes, accessors: acc, bufferViews: views, buffers: [{ byteLength: at }], scenes: [{ nodes: nodes.map((_, i) => i) }], scene: 0 };
  let t = Buffer.from(JSON.stringify(g)); t = Buffer.concat([t, Buffer.alloc((4 - t.length % 4) % 4, 32)]);
  const h = Buffer.alloc(20), c = Buffer.alloc(8); h.write('glTF', 0, 'latin1'); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + t.length + at, 8); h.writeUInt32LE(t.length, 12); h.write('JSON', 16, 'latin1'); c.writeUInt32LE(at, 0); c.write('BIN\0', 4, 'latin1');
  return Buffer.concat([h, t, c, ...parts]);
}
const light = { name: 'tuner-only', setup(b) {
  b.onResolve({ filter: /\/hands\.js$/ }, () => ({ path: path.join(src, 'stage/hands-none.js') }));
  b.onLoad({ filter: /ukulele\.glb$/ }, (a) => ({ contents: headOnly(a.path), loader: 'binary' }));
  b.onLoad({ filter: /wood-body\.jpg$/ }, () => ({ contents: 'export default ""', loader: 'js' }));
} };

// 이 차례가 화면에 적히는 파일 목록의 차례가 된다(묶기가 끝난 차례가 아니라). 바꾸면 수업용 index.html도 달라진다
const jobs = [['videos.js', 'data/videos.js', ''],
  ['stage.js', 'stage/index.js', '/* three.js r160 (MIT, © 2010-2023 three.js authors) · WebXR Input Profiles generic-hand (MIT, © 2019 Amazon) — 라이선스: src/vendor/LICENSE-*.txt */\n'],
  ['tuner/head.js', 'stage/index.js', '/* three.js r160 (MIT, © 2010-2023 three.js authors) */\n', { plugins: [light] }]];

// ── 수업용: 이 폴더에 바로 쓴다 ──
async function buildClassroom() {
  const only = process.argv.slice(2).find((a) => !a.startsWith('-'));
  const out = Object.fromEntries(jobs.map(([n]) => [n, ''])), old = [];
  const emit = (name, body) => {
    if (!CHECK) { fs.writeFileSync(path.join(dir, name), body); console.log(name, kb(body)); } else if (!fs.existsSync(path.join(dir, name)) || read(path.join(dir, name)) !== body) old.push(name);
  };
  await Promise.all(jobs.map(async ([name, entry, banner, more]) => {
    if (only && only !== name) return;
    if (!fs.existsSync(path.join(src, entry))) return;
    out[name] = banner + await bundle(entry, more);
    emit(name, out[name]);
  }));
  if (only || !fs.existsSync(path.join(src, 'main.js'))) return;
  // 주소 뒤에 내용 지문을 붙여, 새로 올렸을 때 예전 파일이 섞이지 않게 한다
  const css = await compileCss();
  const page = async (from, to, entry, sub, slots) => {
    const ver = Object.fromEntries(Object.entries(out).filter(([n]) => n.startsWith('tuner/') === !!sub).map(([n, t]) => [n.replace('tuner/', ''), `${n.replace('tuner/', '')}?v=${hash(t)}`]));
    const js = inline(await bundle(entry, { define: { inClassroom: 'true', REC: sub ? '"../rec/"' : '"rec/"' } }));
    // 3D 파일은 화면 코드가 돌기 전부터 받아 둔다(느린 휴대폰에서 0.4초쯤 빨리 뜬다)
    const big = ver[sub ? 'head.js' : 'stage.js'], head = `<link rel="preload" href="${big}" as="script">\n<style>`;
    const html = fill(from, { '<style>': head, '/*CSS*/': sub ? css.replace(/url\("?fonts\//g, (m) => m.replace('fonts/', '../fonts/')) : css,
      '<!--APP-->': `<script>globalThis.UKE_FILES=${JSON.stringify(ver)}</script>\n<script>${js}</script>`, ...slots });
    emit(to, html);
  };
  await page('page.html', 'index.html', 'main.js', false, { '<!--HOST-->': HOST, '<!--QR-->': qrDock('../qr-dock.js?v=1', '우쿨렐레', PAGES_URL, 'student-qr.png') });
  await page('tuner.html', 'tuner/index.html', 'tuner/main.js', true, { '<!--QR-->': qrDock('../../qr-dock.js?v=1', '우쿨렐레 튜닝기', `${PAGES_URL}tuner/`, 'qr.png') });
  if (old.length) throw new Error(`수업용 파일이 src/보다 예전 것이에요: ${old.join(', ')}\nukulele 폴더에서 node build.cjs를 돌리고 함께 커밋해 주세요.`);
  if (CHECK) console.log('수업용 파일 ✓ src/와 같음');
}

// ── 공개용: dist/를 처음부터 새로 만든다. 여기 적은 것 말고는 아무것도 나가지 않는다 ──
async function buildPublic() {
  const site = require('./ukelab/site.cjs'), own = path.join(dir, 'ukelab'), url = new URL(process.env.UKELAB_URL || site.url).href;
  const write = (name, body) => { const to = path.join(dist, name); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, body); console.log(name, kb(body)); };
  // 이름에 내용 지문을 넣는다. 내용이 바뀌면 주소도 바뀌므로 기기가 오래 기억해 두어도 예전 것이 섞이지 않는다
  const asset = (name, body) => { const at = name.replace(/(\.\w+)$/, `.${hash(body)}$1`); write(`assets/${at}`, body); return `/assets/${at}`; };
  const folder = (name, files) => { const at = `assets/${name}.${hash(Buffer.concat(files.map(([n, b]) => Buffer.concat([Buffer.from(n), b]))))}`; for (const [n, b] of files) write(`${at}/${n}`, b); return `/${at}/`; };
  const pick = (from, ext) => fs.readdirSync(path.join(dir, from)).filter((n) => n.endsWith(ext)).sort().map((n) => [n, fs.readFileSync(path.join(dir, from, n))]);
  fs.rmSync(dist, { recursive: true, force: true });

  const notice = (t) => t.replace(/src\/vendor\/LICENSE-[\w*-]+\.txt/g, '/licenses.txt');
  const files = Object.fromEntries(await Promise.all(jobs.map(async ([name, entry, banner, more]) => [path.basename(name), asset(path.basename(name), notice(banner) + await bundle(entry, more))])));
  const rec = folder('rec', pick('rec', '.mp3')), fonts = folder('fonts', pick('fonts', '.woff2'));
  const qrcode = require('qrcode-generator'), qrImage = (text) => { const q = qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 8, margin: 32 }); };
  const dock = asset('qr-dock.js', (await esbuild.transform(read(path.join(dir, '../qr-dock.js')), { minify: true, charset: 'utf8', legalComments: 'none', target: 'es2017' })).code);
  // 이름표(.cr-chip)는 classroom.js가 만드는 것이라 공개용 모양에서 뺀다
  const css = (withoutChip(await compileCss()) + (await esbuild.transform(read(path.join(own, 'extra.css')), { loader: 'css', minify: true, charset: 'utf8' })).code).replace(/url\("?fonts\//g, (m) => m.replace('fonts/', fonts));

  const page = async (from, to, entry, mine, slots) => {
    const js = inline(await bundle(entry, { define: { inClassroom: 'false', REC: JSON.stringify(rec) } }));
    const html = notice(fill(from, { '<style>': `<link rel="preload" href="${files[mine[0]]}" as="script">\n<style>`, '/*CSS*/': css,
      '<!--APP-->': `<script>globalThis.UKE_FILES=${JSON.stringify(Object.fromEntries(mine.map((n) => [n, files[n]])))}</script>\n<script>${js}</script>`, ...slots }))
      .replace(/href="(?:\.\.\/)?fonts\//g, () => `href="${fonts}`);
    write(to, html); return html;
  };
  const made = [
    await page('page.html', 'index.html', 'main.js', ['stage.js', 'videos.js'], { '<!--HOST-->\n': '', '<!--QR-->': qrDock(dock, '우쿨렐레', url, asset('qr.svg', qrImage(url))) }),
    await page('tuner.html', 'tuner/index.html', 'tuner/main.js', ['head.js'], { '<!--QR-->': qrDock(dock, '우쿨렐레 튜닝기', `${url}tuner/`, asset('qr-tuner.svg', qrImage(`${url}tuner/`))) }),
  ];

  // 화면 안에 적힌 코드의 지문을 보안 규칙에 적는다. 지문이 다른 코드는 브라우저가 돌리지 않는다
  const inlines = made.flatMap((t) => [...t.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${crypto.createHash('sha256').update(m[1]).digest('base64')}'`));
  write('_headers', read(path.join(own, '_headers')).replaceAll('{SCRIPTS}', [...new Set(inlines)].join(' ')));
  write('404.html', read(path.join(own, '404.html')));
  write('info/index.html', read(path.join(own, 'info.html')));
  const texts = { three: 'src/vendor/LICENSE-three.txt', hand: 'src/vendor/LICENSE-webxr-input-profiles.txt', icons: 'src/vendor/LICENSE-phosphor-icons.txt', fonts: 'fonts/OFL.txt' };
  write('licenses.txt', read(path.join(own, 'licenses.txt')).replace(/\{(\w+)\}/g, (m, k) => { if (!texts[k]) throw new Error(`licenses.txt의 ${m}를 모르겠어요`); return read(path.join(dir, texts[k])).trim(); }));
  write('version.txt', `${version()}\n`);
}
// 지금 올라간 것이 어느 커밋인지 확인하는 표시(자동 배포와 되돌리기를 확인할 때 쓴다)
function version() {
  const sha = process.env.GITHUB_SHA || process.env.CF_PAGES_COMMIT_SHA;
  if (sha) return sha.slice(0, 12);
  try { return `${require('child_process').execFileSync('git', ['rev-parse', '--short=12', 'HEAD'], { cwd: dir, encoding: 'utf8' }).trim()}-local`; } catch { return 'local'; }
}
// 고르는 말에 .cr-가 든 규칙만 지운다
function withoutChip(css) {
  return css.replace(/([^{}]+)(\{[^{}]*\})/g, (m, sel, body) => { if (!sel.includes('.cr-')) return m; const keep = sel.split(',').filter((x) => !x.includes('.cr-')); return keep.length ? keep.join(',') + body : ''; }).replace(/@media[^{}]+\{\}/g, '');
}

(PUBLIC ? buildPublic() : buildClassroom()).catch((e) => { console.error(e.message || e); process.exit(1); });
