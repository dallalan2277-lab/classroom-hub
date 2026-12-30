"""편집용 파일을 오프라인에서 여는 여울.html 한 파일로 묶는다."""
import base64
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent


def read(name):
    return (root / name).read_text(encoding='utf-8-sig')


def style(match):
    return '<style>' + read(match[1]) + '</style>'


def script(match):
    code = read(match[1]).replace('</script>', r'<\/script>')
    return '<script>\n' + code + '\n</script>'


html = read('index.html')
html = re.sub('<link rel="stylesheet" href="(.*?)">', style, html)
font = base64.b64encode((root / 'ui.woff2').read_bytes()).decode('ascii')
html = html.replace('url(ui.woff2)', 'url(data:font/woff2;base64,' + font + ')')
html = re.sub('<script src="(.*?)"></script>', script, html)
html = html.replace('<a href="CREDITS.txt" target="_blank" rel="noopener">출처와 사용 조건</a>', '<button id="credits" type="button">출처와 사용 조건</button>')
html = html.replace('</body>',"""<script>document.addEventListener('click',e=>{if(e.target.id==='credits'){const body=document.createElement('pre');body.style='white-space:pre-wrap;font:14px/1.6 sans-serif;overflow-wrap:anywhere';body.textContent="""+json.dumps(read('CREDITS.txt')+'\n'+read('OFL.txt'),ensure_ascii=False)+""";panel('출처와 사용 조건','','credits');$('content').append(body)}});</script></body>""")
(root / '여울.html').write_bytes(html.encode('utf-8'))
