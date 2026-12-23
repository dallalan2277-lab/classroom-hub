// node build.mjs [--dev] → src/main.js를 app.js로, src/kit3d.js를 kit3d.js로, src/css를 style.css로 묶어요.
// node build.mjs --lab=이름 --only=레슨id,레슨id → _lab/이름/ 에 그 레슨만 든 시험판을 만들어요(여럿이 동시에 만들 때 서로 깨지지 않게).
// esbuild와 three는 ../orchestra/node_modules 것을 같이 써요(처음 한 번 orchestra 폴더에서 npm install).
import { createRequire } from 'node:module';
import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url)), lib = path.join(here, '../orchestra/node_modules'), arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const { build } = createRequire(path.join(here, '../orchestra/package.json'))('esbuild');
const lab = arg('lab'), dev = process.argv.includes('--dev') || !!lab, out = lab ? path.join(here, '_lab', lab) : here; if (lab) mkdirSync(out, { recursive: true });
const dir = path.join(here, 'src/lessons'), every = readdirSync(dir).filter((f) => f.endsWith('.js') && f !== 'index.js').map((f) => f.slice(0, -3)), only = arg('only')?.split(',') || every;
// 레슨 폴더의 파일을 모아 주는 가짜 모듈: 레슨을 새로 넣을 때 목록을 고칠 필요가 없어요(차례는 lessons/index.js)
const lessons = { name: 'lessons', setup(b) { b.onResolve({ filter: /^virtual:lessons$/ }, () => ({ path: 'lessons', namespace: 'v' })); b.onLoad({ filter: /.*/, namespace: 'v' }, () => ({ resolveDir: dir, contents: only.map((id, i) => `import l${i} from './${id}.js';`).join('') + `export default [${only.map((_, i) => 'l' + i)}];` })); } };
const base = { bundle: true, target: 'es2020', minify: !dev, legalComments: 'none', logLevel: 'info', charset: 'utf8', nodePaths: [lib], absWorkingDir: here, format: 'iife', plugins: [lessons] };
const css = ['base', ...only].map((n) => path.join(here, 'src/css', n + '.css')).filter(existsSync).map((f) => readFileSync(f, 'utf8')).join('\n');
const jobs = [build({ ...base, entryPoints: ['src/main.js'], outfile: path.join(out, 'app.js') })];
if (dev) writeFileSync(path.join(out, 'style.css'), lab ? css.replaceAll('url(assets/', 'url(../../assets/') : css); else jobs.push(build({ stdin: { contents: css, loader: 'css', resolveDir: here }, minify: true, charset: 'utf8', target: ['chrome90', 'safari14'], outfile: path.join(out, 'style.css'), logLevel: 'info', absWorkingDir: here }));
if (!lab && existsSync(path.join(here, 'src/kit3d.js'))) jobs.push(build({ ...base, plugins: [], entryPoints: ['src/kit3d.js'], globalName: 'BeatKit3D', outfile: 'kit3d.js' }));
if (lab) { let s = readFileSync(path.join(here, 'index.html'), 'utf8'); s = s.replace('<head>', '<head>\n  <base href="../../">').replace(/(href|src)="(style\.css|app\.js)[^"]*"/g, `$1="_lab/${lab}/$2"`); writeFileSync(path.join(out, 'index.html'), s); }
await Promise.all(jobs);
