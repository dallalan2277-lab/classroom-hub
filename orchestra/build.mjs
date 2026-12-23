// node build.mjs [--watch]  → src/main.js를 app.js 한 파일로 묶어요. 처음 한 번은 이 폴더에서 npm install.
import { build, context } from 'esbuild';
const o = { entryPoints: ['src/main.js'], bundle: true, format: 'esm', target: ['es2020', 'safari15'], outfile: 'app.js', minify: true, legalComments: 'none', logLevel: 'info', charset: 'utf8' };
if (process.argv.includes('--watch')) (await context(o)).watch(); else await build(o);
