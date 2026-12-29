# 143, 154, 219마디에서 화면의 실과 소리의 때를 재요: python sync.py a|b
# 소리: 스피커로 나가기 바로 앞(S.out)을 녹음해 두고, 화면이 바뀐 순간의 0.7초를 원래 파일과 맞대어 녹음의 몇 초가 들리고 있었는지 찾아요
# 기준: 원래 녹음에서 따로 잰 때. 143 낮은 두 악기의 마지막 음이 끝남 356.95, 154 네 악기의 마지막 음 384.9, 219 합주가 다시 들어옴 568.66초
# 화면: 매 장 그 악기의 실이 떨어지기 시작한 때(첫 가닥이 갈 길의 3%를 움직인 때), 제자리에 다 돌아온 때, 다시 밝아진 때를 적어요. 둘 다 소리 장치의 시계(ctx.currentTime)로 견줘요
import sys, json, base64
import numpy as np
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); way = sys.argv[1]; URL = 'http://localhost:8790/sil/lab/alone/'
REC = '''async()=>{const {S,G}=lab,C=S.ctx,src=`class R extends AudioWorkletProcessor{process(i){const a=i[0][0];if(a)this.port.postMessage([currentTime,a.slice()]);return true}}registerProcessor('r',R)`;await C.audioWorklet.addModule(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));const n=new AudioWorkletNode(C,'r');window.PCM=[];n.port.onmessage=e=>PCM.push(e.data);S.out.connect(n);n.connect(C.destination);window.LOG=[];let k=0;G.log=o=>LOG.push([o.now,o.now-o.heard,o.p,o.mv.vc,o.mv.v1,o.go.fl,o.act.vc||0,o.act.v1||0,o.act.fl||0])}'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--autoplay-policy=no-user-gesture-required', '--mute-audio']); pg = b.new_page(viewport={'width': 1180, 'height': 820}); pg.goto(URL + '?way=' + way); pg.wait_for_function('!!window.lab'); pg.wait_for_timeout(600); pg.click('#act'); pg.wait_for_function('lab.G.i>=1', timeout=15000); pg.evaluate(REC)
    if way == 'a':
        pg.wait_for_timeout(700); pg.keyboard.down(' '); pg.wait_for_timeout(2600); pg.keyboard.up(' '); pg.wait_for_function('lab.G.tip.startsWith("다시")', timeout=12000); pg.keyboard.down(' '); pg.wait_for_timeout(1100); pg.keyboard.up(' '); pg.wait_for_function('lab.G.x.b', timeout=12000); pg.wait_for_timeout(700); pg.keyboard.press(' '); pg.wait_for_function('lab.id==="back"', timeout=12000)
    else:
        pg.evaluate('lab.go(2)'); pg.wait_for_timeout(500); pg.keyboard.down(' '); pg.wait_for_function('lab.band.pos>68', timeout=45000)
    pg.wait_for_timeout(1800); sr = pg.evaluate('lab.S.ctx.sampleRate'); L = np.array(pg.evaluate('LOG')); t0 = pg.evaluate('PCM[0][0]')
    raw = pg.evaluate('''()=>{const n=PCM.length*128,f=new Float32Array(n);PCM.forEach((m,i)=>f.set(m[1],i*128));let s='';const u=new Uint8Array(f.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}'''); b.close()
x = np.frombuffer(base64.b64decode(raw), np.float32); lat = float(np.median(L[:, 1]))
def env(lo, hi, win=.05): y = sosfiltfilt(butter(4, [lo, hi], 'band', fs=sr, output='sos'), x); n = int(win * sr); return 20 * np.log10(np.sqrt(np.convolve(y * y, np.ones(n) / n, 'same')) + 1e-7)
T = lambda i: t0 + i / sr; I = lambda t: int((t - t0) * sr)
def first(col, f, after=0): r = L[(L[:, 0] > after)]; i = np.argmax(f(r[:, col])); return r[i, 0]
v143 = first(3, lambda c: c > 0); v154 = first(4, lambda c: c > 0, v143); d219 = first(4, lambda c: c <= 0, v154 + 3); l219 = first(7, lambda c: c > .5, v154 + 3)
# 화면이 바뀐 바로 그때 귀에 들린 소리가 녹음의 몇 초인지, 파일(a/bb5.mp3)과 맞대어 찾아요
import subprocess, os
src = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'a', 'bb5.mp3'), '-ac', '1', '-ar', str(int(sr)), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
def heard(v, guess):
    n = int(.35 * sr); c = x[I(v - lat) - n:I(v - lat) + n]; g0 = max(0, int((guess - 1.6) * sr)); s = src[g0:int((guess + 1.6) * sr)]; r = np.fft.irfft(np.fft.rfft(s, 1 << 19) * np.conj(np.fft.rfft(c, 1 << 19)))[:len(s) - len(c)]; k = int(np.argmax(np.abs(r))); q = (g0 + k + n) / sr; return q, float(abs(r[k]) / (np.linalg.norm(c) * np.linalg.norm(s[k:k + len(c)]) + 1e-9))
rec = lambda q: q + 346.3 if q < 57.3 else q - 57.3 + 558.3
out = {'시안': way, '지연 보정': round(lat, 3)}
for name, v, g, ref in [('143 첼로와 비올로네의 실이 움직이기 시작', v143, 10.7, 356.95), ('154 네 악기의 실이 움직이기 시작', v154, 38.5, 384.9), ('219 실이 제자리에 다 옴', d219, 67.7, 568.66), ('219 악기가 밝아짐', l219, 67.7, 568.66)]:
    q, c = heard(v, g); out[name] = {'그때 들린 녹음의 초': round(rec(q), 2), '기준': ref, '차이': round(rec(q) - ref, 2), '맞은 정도': round(c, 2)}
out['플루트 실(1=떠나 있음)'] = float(L[-1, 5]); out['219 뒤 플루트 불빛'] = float(L[L[:, 0] > d219, 8].max()); print(json.dumps(out, ensure_ascii=False, indent=1))
