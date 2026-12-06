// fundo branco -> magenta (preenche a partir da borda), para depois usar recortar.mjs. Lista as ilhas brancas internas
import {execFileSync as x} from 'node:child_process';import {readPNG,writePNG} from './png.mjs';
for(const f of process.argv.slice(2)){x('ffmpeg',['-v','error','-y','-i',f,'-pix_fmt','rgba','out/_b.png']);const im=readPNG('out/_b.png'),{w,h,d}=im;const br=i=>d[i*4]>225&&d[i*4+1]>225&&d[i*4+2]>225;const m=new Uint8Array(w*h);
 const flood=s=>{const q=[...s];let n=0,sx=0,sy=0;for(const i of q)m[i]=1;while(q.length){const i=q.pop();n++;sx+=i%w;sy+=i/w|0;const X=i%w;for(const j of[X?i-1:-1,X<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<w*h&&!m[j]&&br(j)){m[j]=1;q.push(j)}}return[n,Math.round(sx/n),Math.round(sy/n)]};
 const s=[];for(let X=0;X<w;X++)s.push(X,(h-1)*w+X);for(let Y=0;Y<h;Y++)s.push(Y*w,Y*w+w-1);flood(s.filter(br));const bgm=m.slice();const il=[];for(let i=0;i<w*h;i++)if(!m[i]&&br(i)){const k=flood([i]);if(k[0]>250)il.push(k.join(','))}
 for(let i=0;i<w*h;i++)if(bgm[i]){d[i*4]=255;d[i*4+1]=0;d[i*4+2]=255;d[i*4+3]=255}
 writePNG(f,{w,h,d});console.log(f,'ilhas (n,x,y):',il.join(' | '))}
