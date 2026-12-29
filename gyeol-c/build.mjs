// node build.mjs [--watch]  → src/main.js를 app.js 한 파일로 묶는다. esbuild는 이 저장소의 다른 폴더에 깔린 것을 빌려 쓴다.
import { pathToFileURL } from 'node:url'; import { createRequire } from 'module'; import { existsSync } from 'fs';
const here = new URL('.', import.meta.url), from = ['./', '../baroque/', '../orchestra/', '../ukulele/'].map(p => new URL(p, here)).concat(process.env.GYEOL_ESBUILD_FROM ? [pathToFileURL(process.env.GYEOL_ESBUILD_FROM + '/')] : []).find(u => existsSync(new URL('node_modules/esbuild/package.json', u)));
if (!from) { console.error('esbuild가 없습니다. 이 폴더에서 npm install esbuild 를 한 번 실행하세요.'); process.exit(1); }
const { build, context } = createRequire(new URL('x.js', from))('esbuild');
const o = { absWorkingDir: decodeURI(here.pathname.replace(/^\/([A-Za-z]:)/, '$1')), entryPoints: ['src/main.js'], bundle: true, format: 'esm', target: ['es2020', 'safari15'], outfile: 'app.js', minify: true, legalComments: 'none', logLevel: 'info', charset: 'utf8' };
if (process.argv.includes('--watch')) (await context(o)).watch(); else await build(o);
