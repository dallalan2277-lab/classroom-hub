# 비공개 링크에 올릴 사본을 만들어요: 저장소의 다른 폴더에서 빌려 쓰는 파일까지 한 폴더에 모으고 주소를 고쳐요. python link.py <만들 폴더> <mp3 폴더>
# 링크는 .m4a를 받지 않아서 소리는 미리 .mp3로 바꿔 둬요: ffmpeg -i baroque/a/hf.m4a -q:a 3 hf.mp3
import sys,os,shutil,re
here=os.path.dirname(os.path.abspath(__file__)); C=os.path.dirname(here); R=os.path.abspath(os.path.join(C,'..','..','..')); O,S=sys.argv[1],sys.argv[2]
rd=lambda p: open(p,encoding='utf-8').read()
def wr(p,s): os.makedirs(os.path.dirname(os.path.join(O,p)) or O,exist_ok=True); open(os.path.join(O,p),'w',encoding='utf-8',newline='\n').write(s)
cp=lambda a,b: (os.makedirs(os.path.dirname(os.path.join(O,b)),exist_ok=True),shutil.copyfile(a,os.path.join(O,b)))
for f in ('meet.js','talk.js','people.js'): wr(f,rd(f'{C}/{f}'))
wr('main.js',rd(f'{C}/main.js').replace("'../seam/","'./seam/").replace("'../../../baroque/'","'./'")); wr('index.html',rd(f'{C}/index.html')); wr('style.css',rd(f'{C}/style.css').replace('../../../baroque/fonts/','f/'))
for f in ('dye.js','s/gl.js','b/pal.js','b/loom.js','b/ui.js'): wr('seam/'+f,rd(f'{C}/../seam/{f}'))
wr('seam/b/sound.js',rd(f'{C}/../seam/b/sound.js').replace('${id}.m4a','${id}.mp3'))
for f in ('bach.webp','purcell.webp'): cp(f'{C}/p/{f}','p/'+f)
cp(f'{R}/baroque/fonts/wanted.woff2','f/wanted.woff2'); cp(f'{C}/f/say.woff2','f/say.woff2')
for k in ('hf','o8'): cp(f'{R}/baroque/a/{k}.json',f'a/{k}.json'); cp(f'{S}/{k}.mp3',f'a/{k}.mp3')
for d,_,fs in os.walk(O):
    for f in fs: print(os.path.relpath(os.path.join(d,f),O).replace('\\','/'),os.path.getsize(os.path.join(d,f)))
