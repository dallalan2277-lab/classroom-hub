# 바이올린 녹음과 오르간의 크기를 같은 마디에서 견줘요(17~21마디 혼자, 23~25마디 모두): python loud.py
import sys, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')
JS = '''async ([seg,tape,seat])=>{const {S,band,G}=lab;band.seat=seat?(e)=>e.big?(e.v==='pd'?'F':'O'):'S':()=>null;band.play([seg],{tape});band.near(1);S.bus('org').set(1,.001);await new Promise(r=>setTimeout(r,350));let s=0,n=0,pk=0;const a=new Float32Array(1024),t=performance.now();while(performance.now()-t<3600){S.an.getFloatTimeDomainData(a);for(const v of a){s+=v*v;n++;pk=Math.max(pk,Math.abs(v))}await new Promise(r=>setTimeout(r,21))}band.stop();S.hush();await new Promise(r=>setTimeout(r,900));return [+(10*Math.log10(s/n)).toFixed(1),+(20*Math.log10(pk)).toFixed(1)]}'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--mute-audio', '--autoplay-policy=no-user-gesture-required']); pg = b.new_page(viewport={'width': 640, 'height': 360}); pg.goto('http://localhost:8778/sil/lab/score/?way=b'); pg.wait_for_function('!!window.lab'); pg.click('#act'); pg.wait_for_function('lab.G.i===0', timeout=15000); pg.evaluate('lab.go(3)'); pg.wait_for_timeout(500)
    for n, seg, tape, seat in [('혼자, 바이올린', ['A', 4, 14], True, False), ('혼자, 오르간', ['A', 4, 14], False, True), ('모두, 바이올린', ['A', 24, 33], True, False), ('모두, 오르간', ['A', 24, 33], False, True), ('55마디, 바이올린', ['B', 4, 14], True, False)]: print(n, '평균과 꼭대기(dB)', pg.evaluate(JS, [seg, tape, seat]))
    b.close()
