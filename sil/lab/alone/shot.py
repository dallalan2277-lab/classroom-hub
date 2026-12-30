# 자세 하나를 찍어요: python shot.py 이름 '{"eye":[0,3,19],"at":[0,3,-3]}' [너비 높이]
import sys, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')
OUT = sys.argv[1]; poses = json.loads(sys.argv[2]); W, H = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (1280, 720)
if isinstance(poses, dict): poses = [poses]
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio']); pg = b.new_context(viewport={'width': W, 'height': H}).new_page(); er = []
    pg.on('console', lambda m: er.append(m.text)); pg.on('pageerror', lambda e: er.append(str(e)))
    pg.goto('http://localhost:8783/sil/lab/alone/pose.html'); pg.wait_for_function("window.ready", timeout=9000)
    if er: print('\n'.join(er)[:1500])
    for i, q in enumerate(poses): print(pg.evaluate('o=>pose(o)', q)); pg.screenshot(path=f'{OUT}{i}.png')
    b.close()
