// 우쿨렐레 손 모양 3D — 한 장짜리 index.html 만들기
// src/page.html(화면) + src/main.js·app.js(코드) + src/vendor(three.js, 손 모형)를
// 모두 index.html 안에 넣는다. 그래서 인터넷이 느려도, 파일을 두 번 눌러 열어도 손이 뜬다.
//
// 쓰는 법:  (esbuild가 있는 폴더에서 npm i esbuild 한 뒤)
//   set ESBUILD=<esbuild 폴더>\node_modules\esbuild   (없으면 그냥 require('esbuild'))
//   node ukulele/build.cjs
const fs = require('fs');
const path = require('path');
const esbuild = require(process.env.ESBUILD || 'esbuild');

const dir = __dirname;
const src = path.join(dir, 'src');
const vendor = path.join(src, 'vendor');

esbuild.build({
  entryPoints: [path.join(src, 'main.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020',
  write: false,
  loader: { '.glb': 'binary', '.jpg': 'dataurl' },
  alias: {
    three: path.join(vendor, 'three.module.min.js'),
    'three/addons': path.join(vendor, 'addons'),
  },
  legalComments: 'none',
}).then((r) => {
  const js = r.outputFiles[0].text.replace(/<\/(script)/gi, '<\\/$1');
  const page = fs.readFileSync(path.join(src, 'page.html'), 'utf8');
  if (!page.includes('<!--APP-->')) throw new Error('page.html에 <!--APP--> 자리가 없어요');
  const banner = '/* three.js r160 (MIT, © 2010-2023 three.js authors) · WebXR Input Profiles generic-hand (MIT, © 2019 Amazon) — 라이선스: src/vendor/LICENSE-*.txt */\n';
  const out = page.replace('<!--APP-->', () => `<script>\n${banner}${js}</script>`);
  fs.writeFileSync(path.join(dir, 'index.html'), out);
  console.log(`index.html ${(out.length / 1024).toFixed(0)} KB`);
}).catch((e) => { console.error(e); process.exit(1); });
