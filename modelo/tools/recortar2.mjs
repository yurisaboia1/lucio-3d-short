// folha magenta com 2 quadros -> public/lucio/N_<nome>a.png e b.png. uso: node tools/recortar2.mjs NOME=B [...]  (B = px reais por px de arte)
import fs from 'node:fs';import {execFileSync as x} from 'node:child_process';import {readPNG,writePNG} from './png.mjs';
for(const a of process.argv.slice(2)){const[nm,bb]=a.split('=');const B=+bb;x('ffmpeg',['-v','error','-y','-i',`gpt/novas/VSN_${nm}.png`,'-pix_fmt','rgba','out/_t.png']);const{w,h,d}=readPNG('out/_t.png');
 const mag=i=>{const r=d[i*4],g=d[i*4+1],b=d[i*4+2];return Math.min(r,b)-g>110&&Math.abs(r-b)<85&&Math.min(r,b)>150};const m=new Uint8Array(w*h);for(let i=0;i<w*h;i++)m[i]=mag(i)?1:0;
 // componentes ligados; agrupa por lado (centro do componente)
 const cols=[];for(let X=0;X<w;X++){let n=0;for(let Y=0;Y<h;Y++)if(!m[Y*w+X])n++;cols.push(n)}
 let best=w/2,bw=0;for(let X=w*.3|0;X<w*.7;){if(cols[X]>2){X++;continue}let z=X;while(z<w*.7&&cols[z]<=2)z++;if(z-X>bw){bw=z-X;best=(X+z)/2|0}X=z}
 if(!bw)console.log(nm,'SEM VAO entre os quadros');
 [[0,best,'a'],[best,w,'b']].forEach(([L,R,s])=>{let x0=R,y0=h,x1=L,y1=0;for(let Y=0;Y<h;Y++)for(let X=L;X<R;X++)if(!m[Y*w+X]){x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
  const ow=Math.ceil((x1-x0+1)/B),oh=Math.ceil((y1-y0+1)/B),o=Buffer.alloc(ow*oh*4);
  for(let Y=0;Y<oh;Y++)for(let X=0;X<ow;X++){const bins=new Map();let n=0,fg=0;for(let y=Math.round(y0+Y*B);y<Math.min(h,Math.round(y0+(Y+1)*B));y++)for(let q=Math.round(x0+X*B);q<Math.min(R,Math.round(x0+(X+1)*B));q++){n++;const i=y*w+q;if(m[i])continue;fg++;const r=d[i*4],g=d[i*4+1],b=d[i*4+2];if(Math.min(r,b)-g>55&&Math.abs(r-b)<70&&r>90)continue;const k=(r>>4)<<8|(g>>4)<<4|b>>4,e=bins.get(k)||{c:0,r:0,g:0,b:0};e.c++;e.r+=r;e.g+=g;e.b+=b;bins.set(k,e)}
   if(!n||fg<n*.5)continue;let e=null;for(const q of bins.values())if(!e||q.c>e.c)e=q;if(!e)continue;const j=(Y*ow+X)*4;o[j]=e.r/e.c;o[j+1]=e.g/e.c;o[j+2]=e.b/e.c;o[j+3]=255}
  // joga fora ilhas soltas pequenas (riscos de efeito)
  const seen=new Uint8Array(ow*oh);const C=[];for(let i=0;i<ow*oh;i++){if(seen[i]||!o[i*4+3])continue;const q=[i],L2=[];seen[i]=1;while(q.length){const k=q.pop();L2.push(k);const X=k%ow,Y=k/ow|0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const u=X+a,v=Y+b;if(u<0||v<0||u>=ow||v>=oh)continue;const z=v*ow+u;if(!seen[z]&&o[z*4+3]){seen[z]=1;q.push(z)}}}C.push(L2)}C.sort((p,q)=>q.length-p.length);C.slice(1).forEach(L2=>{if(L2.length<60)L2.forEach(k=>o[k*4+3]=0)});
  writePNG(`public/lucio/N_${nm}${s}.png`,{w:ow,h:oh,d:o});console.log(nm+s,ow+'x'+oh,'ilhas',C.length)})}
