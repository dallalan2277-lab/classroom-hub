"""끝까지 지나가기만 해서는 안 가 보는 경우: 주소로 바로 열기, 손가락 둘, 다른 창으로 가기, 늦게 오는 장면, 끊긴 3D, 1초 24장 화면.  python sil/test/edges.py"""
import re, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).resolve().parent))
from walk import ROOT, SIL, serve

# 한 가닥 → 테 → 한 가닥. 이름만 바꿔 여러 장면인 척해요
SCENE = '''import { Bag, GOLD, PI, thread, y } from '../shape.js'; import { pull } from '../hands.js';
const ring = (N) => { const B = new Bag(); for (let i = 0; i < 300; i++) { const a = i / 300 * 2 * PI, c = Math.cos(a), s = Math.sin(a); B.t([3 * c - s, 3 * s + c, 0], [3 * c + s, 3 * s - c, 0], .3, GOLD, 2); } return B.fit(N); };
window.dones = 0; const hold = { ...pull, move() {}, press() {}, run(c, dt) { const { st } = c; if (st.held) st.tp = st.p = Math.min(1, st.p + dt / .5); if (st.held && st.p >= 1) c.done(); }, path: () => ({ hold: 1 }) };
export default { shapes: { first: thread, ring: { make: ring, match: [y, y], still: 'a/f0.jpg', PIC cam: { d: 14, a: 0, e: 0, at: [0, 0, 0], sh: [.2, 0], bg: [.01, .01, .01], fit: [1, 1.6] } }, last: thread },
  steps: [{ id: 'ID', from: 'first', to: 'ring', hand: hold, tip: '눌러 보세요', rest: [.55, .5], port: [.5, .5], chord: [45, 52, 57, 60, 64, 69, 72], done: () => { window.dones++; } }, { id: 'IDback', to: 'last', auto: .5 }] };'''
bad, pages = [], []


def check(name, ok, note=''):
    print('통과' if ok else '실패', name, note, flush=True)
    if not ok:
        bad.append(name)


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    server, base = serve(ROOT)
    order = re.sub(r"(?m)^  \{ id: '(?:when|bass|heart|suite|point|ending)'.*\n", '', (SIL / 'js/order.js').read_text('utf8'))  # 엔진만 보는 시험이라 배우는 글과 장면 여섯('무대를 바꾸는 줄', '춤추는 길', '바람을 넣는 사람', '건너간 악보', '혼자 남은 반주자', '마지막 직조')은 빼요. 글은 read.py가, 여섯 장면은 s6.py, s7.py, s10.py, s8.py, s9.py, s11.py가 봐요
    for f in ('ropes', 'dance', 'wind-maker', 'crossing', 'alone', 'weaving'): order = order.replace(f"file: '{f}', ", '')
    with sync_playwright() as play:
        b = play.chromium.launch(channel='chrome', args=['--mute-audio'])

        def page(hash='', add=(), late={}, js='', pic='', ratio=1, light='?light=2'):
            cx = b.new_context(viewport={'width': 1180, 'height': 820}, device_scale_factor=ratio, has_touch=True)
            p = cx.new_page()
            p.errors = []
            pages.append(p)
            p.on('pageerror', lambda e: p.errors.append(str(e)[:160]))
            if js:
                p.add_init_script(js)
            text = order
            if add:
                for id in add:
                    text = text.replace(f"{{ id: '{id}', ", f"{{ id: '{id}', file: '{id}', ")
            p.route('**/js/order.js', lambda r: r.fulfill(body=text, content_type='text/javascript; charset=utf-8'))
            if add:
                for id in add:
                    p.route(f'**/js/scenes/{id}.js', lambda r, q, id=id: (p.wait_for_timeout(late.get(id, 0)), r.fulfill(body=SCENE.replace('ID', 'x' + id).replace('PIC', pic), content_type='text/javascript; charset=utf-8')))
            p.goto(f'{base}/sil/{light or "?"}&teacher&acts=0#{hash}', wait_until='commit')
            p.wait_for_function('window.sil&&sil.st', timeout=40000)
            return p

        now = 'sil.U[sil.st.i].id'
        p = page('house')
        p.wait_for_timeout(1500)
        check('#house로 바로 열어도 그림이 나옴', p.evaluate("!!sil.world.tx['a/calling.jpg']"))

        p = page('raise')
        c = p.context.new_cdp_session(p)
        p.wait_for_timeout(500)
        x, y = p.evaluate('[sil.hand.x,sil.hand.y]')
        touch = lambda t, L: c.send('Input.dispatchTouchEvent', {'type': 'touch' + t, 'touchPoints': [{'x': a, 'y': d, 'id': i} for a, d, i in L]})
        far = p.evaluate('sil.c.H.path(sil.c)')
        X, Y = x + far['dx'] * .4, y + far['dy'] * .4
        touch('Start', [(x, y, 1)])
        touch('Move', [(X, Y, 1)])
        p.wait_for_timeout(200)
        a = p.evaluate('sil.st.tp')
        touch('Start', [(X, Y, 1), (200, 700, 2)])
        touch('Move', [(X, Y, 1), (260, 300, 2)])
        p.wait_for_timeout(200)
        d = p.evaluate('sil.st.tp')
        touch('End', [(260, 300, 2)])  # 적은 손가락만 떼요
        p.wait_for_timeout(100)
        check('둘째 손가락이 닿고 떼어도 첫 손가락의 당기기가 그대로', a > .3 and abs(a - d) < .02 and p.evaluate('sil.st.held'), f'{a:.2f} → {d:.2f}')
        touch('End', [(X, Y, 1)])
        p.wait_for_timeout(100)
        check('첫 손가락을 떼면 놓음', not p.evaluate('sil.st.held'))

        p = page('raise')
        p.wait_for_timeout(500)
        p.keyboard.down('Space')
        p.wait_for_timeout(400)
        on = p.evaluate('sil.st.held')
        p.evaluate("window.dispatchEvent(new Event('blur'))")
        p.wait_for_timeout(700)
        check('스페이스를 누른 채 다른 창으로 가면 놓음', on and not p.evaluate('sil.st.held') and p.evaluate(now) == 'raise')
        p.keyboard.up('Space')

        p = page('end')
        p.wait_for_function("sil.st.mode==='wait'", timeout=15000)
        p.wait_for_timeout(500)
        p.dblclick('#act')
        p.wait_for_timeout(500)
        check("'처음부터'를 두 번 눌러도 첫 걸음에서 기다림", p.evaluate(now) == 'open' and not p.evaluate('sil.st.held'), p.evaluate(now))

        p = page('end', ('ropes', 'dance'), {'ropes': 6000})
        p.wait_for_timeout(3000)
        early = p.evaluate("!sil.all&&!sil.U.some((o)=>o.id==='xropes')")  # 다음 장면을 아직 받는 중
        p.wait_for_function('sil.all', timeout=20000)
        p.wait_for_function(f"{now}==='xropes'", timeout=8000)
        ids = p.evaluate('sil.U.slice(-5).map((o)=>o.id).join(" ")')
        check('뒤의 장면이 늦게 와도 기다렸다가 저절로 이어지고 처음으로 안 돌아감', ids == 'end xropes xropesback xdance xdanceback' and early, f'지금 {p.evaluate(now)}, {ids}')

        p = page('xropes', ('ropes',), pic="pic: { src: 'a/f2.jpg', at: [0, 0, 6, 6], gain: 1 },")  # 1440x810: 2의 거듭제곱이 아님
        p.wait_for_timeout(1200)
        check('크기가 2의 거듭제곱이 아닌 그림도 맺힘', p.evaluate("(()=>{const w=sil.world,g=w.gl;while(g.getError());return !!w.tx['a/f2.jpg']&&(w.draw(300,200),g.getError()===0)})()"))
        x, y = p.evaluate('[sil.hand.x,sil.hand.y]')
        lead = p.evaluate('sil.c.lead.length')
        p.mouse.move(x, y)
        p.mouse.down()
        p.wait_for_timeout(2500)
        still = p.evaluate(now)
        p.mouse.up()
        p.wait_for_timeout(300)
        check('한 가닥에도 매듭이 묶임', lead > 0, f'{lead}가닥')
        check('누른 채 끝나는 손짓이 한 번만 끝남', p.evaluate('window.dones') == 1, f'{p.evaluate("window.dones")}번, 누르는 동안 {still}')
        p.wait_for_timeout(2500)
        check('저절로 끝나는 걸음이 맨 끝이면 처음으로 안 돌아가고 기다림', p.evaluate(now) == 'xropesback' and p.evaluate('sil.st.mode') == 'wait', p.evaluate('sil.st.mode'))

        p = page('raise')
        p.wait_for_timeout(500)
        p.evaluate("window.lost=sil.world.gl.getExtension('WEBGL_lose_context');lost.loseContext()")
        p.wait_for_timeout(3600)
        flat = p.evaluate("sil.c.still&&getComputedStyle(document.querySelector('#still')).display==='block'")
        p.evaluate('lost.restoreContext()')
        p.wait_for_timeout(800)
        check('3D가 끊기면 멈춘 그림으로, 돌아오면 다시 3D로', flat and p.evaluate('!sil.c.still&&!!sil.world') and not p.errors, p.errors or '')

        # 화면이 새로 그려지는 때를 흉내 내요. ms는 한 장의 시간(식)
        rate = lambda ms: f"(()=>{{let id=1;const q=new Map();window.requestAnimationFrame=(f)=>{{const k=id++;q.set(k,f);return k}};window.cancelAnimationFrame=(k)=>q.delete(k);let t=performance.now();const go=()=>{{t=Math.max(t+{ms},performance.now());setTimeout(go,t-performance.now());const L=[...q.values()];q.clear();for(const f of L)f(performance.now())}};go()}})()"
        runs = []
        for name, ms, ratio, want in (
                ('1초 24장만 나가는 화면에서 빠른 기기의 그림을 낮추지 않음', '41', 1, '2800가닥, 선명도 1'),
                ('화면 배율이 2여도 그림을 낮추지 않음', '41', 2, '2800가닥, 선명도 2'),
                ('흔들리는 기기(한 장 42~50ms)에서 오락가락하지 않음', '(42+8*Math.random())', 1, None),
                ('조금 느린 기기(한 장 44ms, 실을 줄이면 28ms)는 실을 줄임', '(window.sil&&sil.world&&sil.world.N<2000?28:44)', 2, '1700가닥, 선명도 1')):
            p = page('raise', js=rate(ms), ratio=ratio, light='')
            p.evaluate('sil.c.poke(40)')
            runs.append((name, want, p, []))
        end = time.time() + 14  # 넷을 함께 지켜봐요
        while time.time() < end:
            for _, _, p, seen in runs:
                seen.append(p.evaluate('sil.world.N+"가닥, 선명도 "+ +sil.q.toFixed(2)'))
            p.wait_for_timeout(150)
        for name, want, _, seen in runs:
            path = [x for i, x in enumerate(seen) if not i or x != seen[i - 1]]
            back = sum(y.startswith('2800') and not x.startswith('2800') for x, y in zip(path, path[1:]))
            check(name, want in (None, path[-1]) and len(path) > 1 and back <= 1, ' → '.join(path))
        check('화면 오류 없음', not [e for p in pages for e in p.errors], [e for p in pages for e in p.errors] or f'{len(pages)}번 열어 봄')
        b.close()
    server.shutdown()
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
