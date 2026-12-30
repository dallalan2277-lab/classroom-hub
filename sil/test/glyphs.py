"""[S3] 화면에 쓰는 글자 가운데 글꼴 파일에 없는 것을 찾아요(없으면 그 글자만 다른 글꼴로 나와요). 크롬으로 그려 견줘서 따로 깔 것이 없어요.

  python sil/test/serve.py 8781      (먼저 켜 두기)
  python sil/test/glyphs.py          빠진 글자와 그 글자가 있는 파일을 적어요
"""
import json, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

SIL = Path(__file__).resolve().parent.parent; BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8781'
FILES = [SIL / 'index.html', *sorted((SIL / 'js').rglob('*.js')), *sorted((SIL / 'lesson').rglob('*.js'))]
use = {}
for f in FILES:
    t = f.read_text(encoding='utf8')
    if f.suffix == '.js': t = re.sub(r'(?m)(^|\s)//.*$|console\.error\(.*$', '', re.sub(r'(?s)/\*.*?\*/', '', t))  # 풀이의 글자는 화면에 안 나와요
    for ch in set(t):
        if ord(ch) > 0x7f and ch not in '\u2060\u200a\u200b': use.setdefault(ch, set()).add(str(f.relative_to(SIL)).replace('\\', '/'))
JS = '''async (list) => {
  const F = [['A', '/sil/fonts/wanted.woff2'], ['B', '/baroque/fonts/wanted.woff2'], ['M', '/baroque/fonts/music.woff2']], ok = [];
  for (const [n, u] of F) { try { const f = new FontFace(n, `url(${u})`, { weight: '400 900' }); await f.load(); document.fonts.add(f); ok.push(n); } catch (e) { ok.push('!' + u); } }
  const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }), x = c.getContext('2d', { willReadFrequently: true });
  const ink = (font, ch) => { x.clearRect(0, 0, 64, 64); x.font = `700 40px ${font}`; x.fillText(ch, 8, 46); return x.getImageData(0, 0, 64, 64).data.join(); };
  const has = (n, ch) => ink(`${n}, "Malgun Gothic"`, ch) === ink(`${n}, "Batang"`, ch) && ink(`${n}, "Malgun Gothic"`, ch) === ink(`${n}, "Consolas"`, ch);
  return { ok, miss: list.map((ch) => [ch, ...['A', 'B', 'M'].map((n) => has(n, ch))]) };
}'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome'); g = b.new_page(); g.goto(BASE + '/sil/style.css'); r = g.evaluate(JS, sorted(use)); b.close()
print('글꼴', r['ok']); lesson = [m for m in r['miss'] if not (m[1] or m[2] or m[3])]; first = [m for m in r['miss'] if not m[1] and (m[2] or m[3])]
print('어느 글꼴에도 없음:', ' '.join(f'{m[0]}({",".join(sorted(use[m[0]]))})' for m in lesson) or '없음')
print('sil 글꼴에만 없음(활동 글꼴이 대신 나옴):', ''.join(m[0] for m in first))
sys.exit(1 if lesson else 0)
