// node build.mjs l3 → 그 차시만 넣어 app.l3.js·style.l3.css·l3.html로 따로 만든다(여럿이 동시에 만들 때 서로 안 막히게. 다 되면 지운다)
// node build.mjs [--dev] → src/main.js를 app.js로, src/css/*.css를 style.css로 묶는다. esbuild는 ../orchestra/node_modules 것을 같이 쓴다
import { createRequire } from 'node:module';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url)), { build } = createRequire(path.join(here, '../orchestra/package.json'))('esbuild'), dev = process.argv.includes('--dev'), d = path.join(here, 'src/css'), only = process.argv.slice(2).find((a) => /^l\d$/.test(a)), tail = only ? '.' + only : '';
const css = ['base.css', ...readdirSync(d).filter((f) => f.endsWith('.css') && f !== 'base.css' && (!only || !/^l\d/.test(f) || f.startsWith(only))).sort()].map((f) => readFileSync(path.join(d, f), 'utf8')).join('\n');
const one = { name: 'one', setup(b) { if (only) b.onLoad({ filter: /rooms[\\/]index\.js$/ }, (a) => ({ contents: readFileSync(a.path, 'utf8').replace(/^import \{ L\d \} from .*$/gm, (l) => (l.includes(`/${only}.js`) ? l : '')).replace(/ROOMS = \[.*?\]/, `ROOMS = [...${only.toUpperCase()}]`), loader: 'js' })); } };
if (only) writeFileSync(path.join(here, only + '.html'), readFileSync(path.join(here, 'index.html'), 'utf8').replace(/app\.js\?v=\d+/, `app${tail}.js`).replace(/style\.css\?v=\d+/, `style${tail}.css`));
await Promise.all([build({ plugins: [one], entryPoints: ['src/main.js'], bundle: true, format: 'esm', target: ['es2020', 'safari15'], outfile: `app${tail}.js`, minify: !dev, legalComments: 'none', charset: 'utf8', absWorkingDir: here, logLevel: 'info' }), build({ stdin: { contents: css, loader: 'css', resolveDir: here }, minify: !dev, charset: 'utf8', target: ['chrome90', 'safari15'], outfile: `style${tail}.css`, absWorkingDir: here, logLevel: 'info' })]);
