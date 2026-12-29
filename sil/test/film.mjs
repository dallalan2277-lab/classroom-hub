// xvfb-run -a node film.mjs W H "k:p@초,..." 이름 cols  : 모양 k에서 p까지 당긴 채 그만큼 기다린 모습
import createGL from 'gl'; import {PNG} from 'pngjs'; import fs from 'fs'; import {execSync} from 'child_process'; 
const R=new URL('..',import.meta.url).pathname,O=R+'test/out/'; fs.mkdirSync(O,{recursive:true});
const [,,W0,H0,shots,out,cols=3]=process.argv, SS=+(process.env.SS||1), W=W0*SS,H=H0*SS, gl=createGL(W,H,{preserveDrawingBuffer:true,antialias:true}); const {World}=await import(R+'js/world.js'); const t0=performance.now(), w=new World(gl,!!process.env.LITE); const im=PNG.sync.read(fs.readFileSync(O+'calling.png')); w.picture(im); let n=0,st=0,ns=0; const lead=process.env.LEAD;
for(const s of shots.split(',')){const m=s.match(/(\d+):([\d.]+)@([\d.]+)/),k=+m[1],p=+m[2],T=+m[3]; w.set(k); for(let t=0;t<T;t+=1/60){const a=performance.now();w.step(p*Math.min(1,t/Math.min(.6,T*.5+.01)),1/60,false);st+=performance.now()-a;ns++;} w.look(W,H); w.draw(W,H); const b=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,b);const g=new PNG({width:W,height:H});for(let y=0;y<H;y++)for(let x=0;x<W*4;x++)g.data[y*W*4+x]=x%4==3?255:b[(H-1-y)*W*4+x];fs.writeFileSync(`${O}${out}${n}.png`,PNG.sync.write(g));n++;}
console.log(out,'모두',(performance.now()-t0).toFixed(0),'걸음',(st/ns).toFixed(2)+'ms'); execSync(`python3 -c "
from PIL import Image
n=${n};c=${cols};k=min(1,1950/(c*${W0}));w=int(${W0}*k);h=int(${H0}*k)
a=Image.new('RGB',(c*w,((n+c-1)//c)*h))
for i in range(n): a.paste(Image.open('${O}${out}%d.png'%i).convert('RGB').resize((w,h),Image.LANCZOS),(i%c*w,i//c*h))
a.save('${O}${out}.png')"`);
