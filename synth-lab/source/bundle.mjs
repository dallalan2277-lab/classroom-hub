// 나눠 짠 시안을 브라우저로 바로 열 수 있는 한 파일로 묶는다. synth-lab/source에서: node bundle.mjs index.html ../index.html (소리 엔진·판정·수업 문구는 synth-guide 것을 그대로 불러온다)
import fs from 'node:fs'; import path from 'node:path';
function pack(entry) {
  const ids = new Map(), out = [];
  const visit = file => {
    file = path.resolve(file); if (ids.has(file)) return ids.get(file);
    const id = ids.size; ids.set(file, id);
    let code = fs.readFileSync(file, 'utf8'); const names = [], deps = [];
    const dep = p => { const n = visit(path.join(path.dirname(file), p)); return n; };
    code = code.replace(/^[ \t]*import\s*\*\s*as\s+(\w+)\s+from\s*['"]([^'"]+)['"];?/gm, (_, n, p) => `const ${n} = __m(${dep(p)});`)
      .replace(/^[ \t]*import\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"];?/gm, (_, n, p) => `const {${n.replace(/\s+as\s+/g, ': ')}} = __m(${dep(p)});`)
      .replace(/^[ \t]*import\s*['"]([^'"]+)['"];?/gm, (_, p) => `__m(${dep(p)});`)
      .replace(/^export\s+(async\s+function\*?|function\*?|class|const|let|var)\s+(\w+)/gm, (_, k, n) => { names.push(n); return `${k} ${n}`; })
      .replace(/^export\s*\{([^}]*)\};?/gm, (_, list) => { for (const s of list.split(',')) { const [a, b] = s.trim().split(/\s+as\s+/); if (a) names.push(b ? `${b}: ${a}` : a); } return ''; });
    if (/^\s*(import|export)\s/m.test(code.replace(/\/\*[\s\S]*?\*\//g, ''))) throw new Error('바꾸지 못한 import/export: ' + file);
    code = code.replace(/new URL\(\s*'\.\/engine\.worklet\.js'\s*,\s*import\.meta\.url\s*\)/, '__worklet()');
    out[id] = `/* ${path.basename(file)} */ (exports) => {\n${code}\nObject.assign(exports, { ${names.join(', ')} });\n}`;
    return id;
  };
  const root = visit(entry);
  return `(() => { 'use strict'; const __d = [\n${out.join(',\n')}\n], __c = []; const __m = i => { if (!__c[i]) { __c[i] = {}; __d[i](__c[i]); } return __c[i]; }; __m(${root}); })();`;
}
const [, , src, dst] = process.argv, dir = path.dirname(src); let html = fs.readFileSync(src, 'utf8');
html = html.replace(/<link rel="stylesheet" href="(\.\/[^"]+)">/g, (_, p) => `<style>\n${fs.readFileSync(path.join(dir, p), 'utf8')}\n</style>`);
html = html.replace(/<script type="module" src="(\.\/[^"]+)"><\/script>/g, (_, p) => {
  const worklet = pack(path.join(dir, '../../synth-guide/audio/engine.worklet.js'));
  const safe = s => s.replace(/<\/script/gi, '<\\/script');
  return `<script>\nconst __worklet = () => 'data:text/javascript;charset=utf-8,' + encodeURIComponent(${safe(JSON.stringify(worklet))});\n${safe(pack(path.join(dir, p)))}\n</script>`;
});
fs.writeFileSync(dst, html); console.log(dst, (html.length / 1024).toFixed(0) + 'KB');
