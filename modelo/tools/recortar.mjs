// recorta fundo magenta e reduz para a grade (moda por bloco) -> public/lucio/LT_*.png
import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';import {execFileSync as x} from 'node:child_process';
const {readPNG,writePNG}=await import(pathToFileURL(path.resolve('tools/png.mjs')));
const B=8.225;const rep=[];
for(const f of fs.readdirSync('gpt').filter(f=>/^LT_.*png$/.test(f)&&!/METRO/.test(f))){
 const t='out/_t.png';x('ffmpeg',['-v','error','-y','-i','gpt/'+f,'-pix_fmt','rgba',t]);const im=readPNG(t),{w,h,d}=im;
 const P=/LT_P\d/.test(f);const mag=i=>{const r=d[i],g=d[i+1],b=d[i+2];if(P)return r>222&&b>222&&g<75;return Math.min(r,b)-g>120&&Math.abs(r-b)<70&&r>165&&g<110};
 const m=new Uint8Array(w*h);let x0=w,y0=h,x1=0,y1=0;for(let i=0;i<w*h;i++)m[i]=mag(i*4)?1:0;
 for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++)if(!m[Y*w+X]){if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y}
 const ow=Math.ceil((x1-x0+1)/B),oh=Math.ceil((y1-y0+1)/B),o=Buffer.alloc(ow*oh*4);
 for(let Y=0;Y<oh;Y++)for(let X=0;X<ow;X++){const bins=new Map();let n=0,fg=0;for(let y=Math.round(y0+Y*B);y<Math.min(h,Math.round(y0+(Y+1)*B));y++)for(let q=Math.round(x0+X*B);q<Math.min(w,Math.round(x0+(X+1)*B));q++){n++;const i=y*w+q;if(m[i])continue;fg++;const r=d[i*4],g=d[i*4+1],b=d[i*4+2];if(P?(r>205&&b>205&&g<90):(Math.min(r,b)-g>70&&Math.abs(r-b)<60&&r>110)){continue}const k=(r>>3)<<10|(g>>3)<<5|b>>3,e=bins.get(k)||{c:0,r:0,g:0,b:0};e.c++;e.r+=r;e.g+=g;e.b+=b;bins.set(k,e)}
  const j=(Y*ow+X)*4;if(!n||fg<n*.5)continue;let best=null;for(const e of bins.values())if(!best||e.c>best.c)best=e;if(!best){ // bloco todo arroxeado: se for da roupa (LT_P), mantem media
    let r=0,g=0,b=0,c=0;for(let y=Math.round(y0+Y*B);y<Math.min(h,Math.round(y0+(Y+1)*B));y++)for(let q=Math.round(x0+X*B);q<Math.min(w,Math.round(x0+(X+1)*B));q++){const i=y*w+q;if(m[i])continue;r+=d[i*4];g+=d[i*4+1];b+=d[i*4+2];c++}best={c,r,g,b};if(!/LT_P\d/.test(f))continue}
  o[j]=best.r/best.c;o[j+1]=best.g/best.c;o[j+2]=best.b/best.c;o[j+3]=255}
 // sobra magenta no contorno
 let left=0;for(let i=0;i<ow*oh;i++){const j=i*4;if(o[j+3]&&Math.min(o[j],o[j+2])-o[j+1]>90&&!/LT_P\d/.test(f)){o[j+3]=0;left++}}
 writePNG('public/lucio/'+f,{w:ow,h:oh,d:o});rep.push(`${f} ${ow}x${oh} limpos:${left}`)}
console.log(rep.join('\n'));
