// 우쿨렐레 학습지 묶기. src/를 고친 뒤 ukulele 폴더에서:  node build.cjs   (--watch 없음, 1~2초)
//   index.html  화면·모양·소리 판정·연습 코드(가벼운 본체)
//   tuner/      튜닝기만 바로 여는 화면(index.html·head.js). 악기 머리만 담고 네 줄 소리만 받아 가볍다
//   stage.js    3D 악기와 손(three.js 포함) — 화면이 뜬 뒤 따로 불러온다
//   videos.js   영상 목록
// 묶지 않는 것: rec/*.mp3(실제 우쿨렐레 녹음, CC0). 화면이 그대로 받아 온다. 파일을 두 번 눌러 열면 화면은 돌아가지만 소리는 안 난다.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const dir = __dirname, src = path.join(dir, 'src'), vendor = path.join(src, 'vendor');
const tryPaths = [process.env.ESBUILD, 'esbuild', '../orchestra/node_modules/esbuild', '../baroque/node_modules/esbuild'].filter(Boolean);
let esbuild;
for (const p of tryPaths) { try { esbuild = require(p.startsWith('.') ? path.join(dir, p) : p); break; } catch { /* 다음 자리 */ } }
if (!esbuild) { console.error('esbuild가 없어요. 이 폴더 밖에서 npm i esbuild 한 뒤 ESBUILD 환경 변수로 알려 주세요.'); process.exit(1); }

const common = {
  bundle: true, minify: true, format: 'iife', target: 'es2020', write: false, legalComments: 'none', charset: 'utf8',
  loader: { '.glb': 'binary', '.jpg': 'dataurl' },
  alias: { three: path.join(vendor, 'three.module.min.js'), 'three/addons': path.join(vendor, 'addons') },
};
const bundle = async (entry, more = {}) => (await esbuild.build({ ...common, entryPoints: [path.join(src, entry)], ...more })).outputFiles[0].text;
const hash = (t) => crypto.createHash('md5').update(t).digest('hex').slice(0, 8);
const kb = (t) => `${(Buffer.byteLength(t) / 1024).toFixed(0)} KB`;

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

(async () => {
  const only = process.argv[2];
  const out = {};
  const jobs = [['stage.js', 'stage/index.js', '/* three.js r160 (MIT, © 2010-2023 three.js authors) · WebXR Input Profiles generic-hand (MIT, © 2019 Amazon) — 라이선스: src/vendor/LICENSE-*.txt */\n'],
    ['videos.js', 'data/videos.js', ''],
    ['tuner/head.js', 'stage/index.js', '/* three.js r160 (MIT, © 2010-2023 three.js authors) */\n', { plugins: [light] }]];
  await Promise.all(jobs.map(async ([name, entry, banner, more]) => {
    if (only && only !== name) return;
    if (!fs.existsSync(path.join(src, entry))) return;
    out[name] = banner + await bundle(entry, more);
    fs.writeFileSync(path.join(dir, name), out[name]);
    console.log(name, kb(out[name]));
  }));
  if (only || !fs.existsSync(path.join(src, 'main.js'))) return;
  // 주소 뒤에 내용 지문을 붙여, 새로 올렸을 때 예전 파일이 섞이지 않게 한다
  const css = (await esbuild.build({ ...common, entryPoints: [path.join(src, 'css/main.css')], external: ['fonts/*'], target: ['safari14', 'chrome87'] })).outputFiles[0].text
    .replace(/([\w-]+):([^;{}]*\ddvh[^;{}]*)/g, (m, p, v) => `${p}:${v.replace(/dvh/g, 'vh')};${m}`);   // dvh를 모르는 옛 기기는 vh로
  const page = async (from, to, entry, sub) => {
    const ver = Object.fromEntries(Object.entries(out).filter(([n]) => n.startsWith('tuner/') === !!sub).map(([n, t]) => [n.replace('tuner/', ''), `${n.replace('tuner/', '')}?v=${hash(t)}`]));
    const js = (await bundle(entry)).replace(/<\/(script)/gi, '<\\/$1'), src0 = fs.readFileSync(path.join(src, from), 'utf8');
    for (const slot of ['/*CSS*/', '<!--APP-->']) if (!src0.includes(slot)) throw new Error(`${from}에 ${slot} 자리가 없어요`);
    // 3D 파일은 화면 코드가 돌기 전부터 받아 둔다(느린 휴대폰에서 0.4초쯤 빨리 뜬다)
    const big = ver[sub ? 'head.js' : 'stage.js'], head = `<link rel="preload" href="${big}" as="script">\n<style>`;
    const html = src0.replace('<style>', () => head).replace('/*CSS*/', () => (sub ? css.replace(/url\("?fonts\//g, (m) => m.replace('fonts/', '../fonts/')) : css))
      .replace('<!--APP-->', () => `<script>globalThis.UKE_FILES=${JSON.stringify(ver)}</script>\n<script>${js}</script>`);
    fs.writeFileSync(path.join(dir, to), html); console.log(to, kb(html));
  };
  await page('page.html', 'index.html', 'main.js');
  await page('tuner.html', 'tuner/index.html', 'tuner/main.js', true);
})().catch((e) => { console.error(e.message || e); process.exit(1); });
