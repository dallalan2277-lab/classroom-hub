"""[S9] 143, 154, 219마디에서 화면의 실과 귀에 들리는 소리의 때를 재요(기준 0.3초 안). 플루트의 실이 끝까지 돌아오지 않는지도 봐요.

소리: 스피커로 나가기 바로 앞을 받아 적어 두고, 화면이 바뀐 순간의 0.7초를 a/alone/bb5.mp3와 맞대어 녹음의 몇 초가 들리고 있었는지 찾아요. 소리 장치가 스스로 알려 주는 늦음(스피커까지)을 더해요.
기준: 원래 녹음에서 따로 잰 때(.project/stages/S9.md). 143마디 낮은 두 악기의 마지막 음이 끝남 356.95초, 154마디 네 악기의 마지막 음 384.9초, 219마디 합주가 다시 들어옴 568.66초
화면: 매 장 그 악기의 실이 떨어지기 시작한 때, 제자리에 다 돌아온 때, 다시 밝아진 때를 적어요. 둘 다 소리 장치의 시계로 견줘요.

  SIL_BASE=http://localhost:8900 SIL_HUB=http://localhost:8901/ python sil/test/s9_sync.py [걸음 줄이기는 calm]      1분쯤. 준비: ffmpeg
"""
import base64, os, subprocess, sys, time
import numpy as np
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding='utf-8'); base, hub = os.environ.get('SIL_BASE', 'http://localhost:8781'), os.environ.get('SIL_HUB', 'http://localhost:8768/'); HERE = os.path.dirname(os.path.abspath(__file__))
REC = '''async()=>{const S=sil.c.S,C=S.ctx,src=`class R extends AudioWorkletProcessor{process(i){const a=i[0][0];if(a)this.port.postMessage([currentTime,a.slice()]);return true}}registerProcessor('r',R)`;await C.audioWorklet.addModule(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));const n=new AudioWorkletNode(C,'r');window.PCM=[];n.port.onmessage=e=>PCM.push(e.data);S.out.connect(n);n.connect(C.destination);window.LOG=[];const m=await import('/sil/js/scenes/alone.js');(function f(){const q=m.peek();LOG.push([S.now,S.now-S.heard,q.pos,q.mv.vc||0,q.mv.v1||0,q.go.fl,q.act.vc||0,q.act.v1||0,q.act.fl||0]);requestAnimationFrame(f)})()}'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--autoplay-policy=no-user-gesture-required', '--mute-audio']); g = b.new_page(viewport={'width': 1180, 'height': 820}, reduced_motion='reduce' if 'calm' in sys.argv else 'no-preference'); bad = []; g.on('pageerror', lambda e: bad.append(str(e)[:160]))
    step = lambda id, t=20: g.wait_for_function(f"sil.c.step.id==='{id}'&&sil.st.mode==='pull'", timeout=t * 1000)
    g.goto(f'{base}/sil/?teacher&hub={hub}#a-all', wait_until='commit'); g.wait_for_function("window.sil&&sil.all&&sil.c.step.id==='a-all'", timeout=30000); g.mouse.click(400, 60); g.wait_for_function("sil.c.S.on&&sil.c.S.recs['alone/bb5']", timeout=20000); time.sleep(1); g.evaluate(REC)
    g.keyboard.down(' '); time.sleep(2.6); g.keyboard.up(' '); step('a-low'); time.sleep(.6); g.keyboard.down(' '); time.sleep(1.1); g.keyboard.up(' '); step('a-solo'); time.sleep(.6); g.keyboard.down(' '); g.wait_for_function("sil.c.step.id==='a-back'", timeout=25000); g.keyboard.up(' '); time.sleep(2.2)
    sr = g.evaluate('sil.c.S.ctx.sampleRate'); L = np.array(g.evaluate('LOG')); t0 = g.evaluate('PCM[0][0]')
    raw = g.evaluate('''()=>{const n=PCM.length*128,f=new Float32Array(n);PCM.forEach((m,i)=>f.set(m[1],i*128));let s='';const u=new Uint8Array(f.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}'''); b.close()
x = np.frombuffer(base64.b64decode(raw), np.float32); lat = float(np.median(L[:, 1]))
def first(col, f, after=0): r = L[L[:, 0] > after]; k = f(r[:, col]); assert k.any(), '그런 때가 없음'; return r[np.argmax(k), 0]
v143 = first(3, lambda c: c > 0); v154 = first(4, lambda c: c > 0, v143); d219 = first(4, lambda c: c <= 0, v154 + 3); l219 = first(7, lambda c: c > .5, v154 + 3)
src = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(HERE, '..', 'a', 'alone', 'bb5.mp3'), '-ac', '1', '-ar', str(int(sr)), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
def heard(v, guess):
    n = int(.35 * sr); i = int((v - lat - t0) * sr); c = x[i - n:i + n]; g0 = max(0, int((guess - 1.6) * sr)); s = src[g0:int((guess + 1.6) * sr)]; r = np.fft.irfft(np.fft.rfft(s, 1 << 19) * np.conj(np.fft.rfft(c, 1 << 19)))[:len(s) - len(c)]; k = int(np.argmax(np.abs(r))); return (g0 + k + n) / sr, float(abs(r[k]) / (np.linalg.norm(c) * np.linalg.norm(s[k:k + len(c)]) + 1e-9))
rec = lambda q: q + 346.3 if q < 57.3 else q - 57.3 + 558.3; ok = not bad; print(f'스피커까지 늦음 {lat:.3f}초')
for name, v, at, ref in [('143마디 첼로와 비올로네의 실이 떨어지기 시작', v143, 10.7, 356.95), ('154마디 네 악기의 실이 떨어지기 시작', v154, 38.5, 384.9), ('219마디 다섯 악기의 실이 제자리에 다 옴', d219, 67.7, 568.66), ('219마디 악기가 밝아짐', l219, 67.7, 568.66)]:
    q, c = heard(v, at); d = rec(q) - ref; good = abs(d) <= .3 and c > .5; ok &= good; print('통과' if good else '실패', f'{name}: 그때 들린 녹음 {rec(q):.2f}초, 기준 {ref}초, 차이 {d:+.2f}초 (맞은 정도 {c:.2f})')
fl, on = float(L[-1, 5]), float(L[L[:, 0] > d219, 8].max()); good = fl > .99 and on < .01; ok &= good; print('통과' if good else '실패', f'플루트의 실 {fl:.2f}(1이면 떠나 있음), 219마디 뒤 플루트의 불빛 {on:.2f}'); print('화면 오류:', bad or '없음'); sys.exit(not ok)
