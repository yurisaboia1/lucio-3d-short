// roteiro.json -> voice/final.wav + src/mapa.json + src/env.json (voz cortada, pausas internas encurtadas, volumes igualados, palavras alinhadas)
import fs from 'node:fs';import crypto from 'node:crypto';import {R,ff,pcm,silencios,whisper,lufs,lcs} from './comum.mjs';import {nm} from '../src/endereco.mjs';
const r=R(),SR=48000,pad=.05;fs.mkdirSync('voice/t',{recursive:true});const F={},SI={};
const src=(f,mus)=>{if(F[f])return;const g=Math.max(-12,Math.min(12,(mus?-15:-13.5)-lufs(f).i));F[f]=pcm(f,SR,2,(mus?'':'highpass=f=70,')+`volume=${g.toFixed(2)}dB`);if(!mus)SI[f]=silencios(f,-38,.1)};
let t=.02;const MAPF={};const B=[],put=[],maxP=r.pausaMax??.2,novaP=r.pausaNova??.12;
for(const b of r.blocos){
 if(b.musica){src(b.musica,true);const i=b.de||0,d=(b.ate??F[b.musica].length/2/SR)-i;put.push({f:b.musica,a:i,n:d,w:t,fi:.002,fo:.04});B.push({id:b.id,t:+t.toFixed(3),d:+d.toFixed(3),musica:true});t+=d+(b.pausa??.06);continue}
 const f=r.fontes[b.fonte];src(f);const S=SI[f].filter(([s,e])=>s>b.de+.05&&e<b.ate-.05&&e-s>maxP),P=[];let a=b.de;for(const[s,e]of S){P.push([a,s]);a=e}P.push([a,b.ate]);const t0=t;
 P.forEach(([s,e],i)=>{(MAPF[b.id]??=[]).push([s,e,t]);put.push({f,a:s-pad,n:e-s+2*pad,w:t-pad,fi:.01,fo:.025});t+=e-s+(i<P.length-1?novaP:0)});B.push({id:b.id,t:+t0.toFixed(3),d:+(t-t0).toFixed(3)});t+=b.pausa??.14}
const dur=+(t+(r.sobra??.3)).toFixed(3),o=new Float32Array(Math.ceil(dur*SR)*2);
for(const p of put){const b=F[p.f],a=Math.round(p.a*SR),n=Math.round(p.n*SR),w=Math.round(p.w*SR);for(let k=0;k<n;k++){const g=Math.min(1,k/(p.fi*SR),(n-k)/(p.fo*SR));for(let c=0;c<2;c++){const q=(w+k)*2+c;if(q>=0&&q<o.length)o[q]+=(b[(a+k)*2+c]||0)*g}}}
fs.writeFileSync('voice/o.f32',Buffer.from(o.buffer));ff('-f','f32le','-ar','48000','-ac','2','-i','voice/o.f32','-af','alimiter=limit=0.89:level=0','voice/final.wav');
// whisper com cada bloco isolado (em audio longo ele pula linhas); cache pelo conteudo
const pal=[];let dif=0;
// opcional: r.tempos = {fonte:"palavras.json"} com [{word,start,end}] da fonte original (ja alinhado): dispensa o whisper
const TP={};for(const[k,f]of Object.entries(r.tempos||{}))TP[k]=JSON.parse(fs.readFileSync(f,'utf8'));
for(const b of B){if(b.musica)continue;const q0=r.blocos.find(z=>z.id===b.id);
 if(TP[q0.fonte]){const W=q0.texto.split(/[ ]+/).filter(Boolean),H=TP[q0.fonte].filter(w=>w.end>q0.de-.3&&w.start<q0.ate),m=lcs(W.map(nm),H.map(w=>nm(w.word))),mp=x=>{const P=MAPF[b.id];for(const[s,e,o]of P)if(x<=e)return o+Math.max(0,x-s);const z=P.at(-1);return z[2]+z[1]-z[0]};if(m.includes(-1)){dif++;console.log('CONFERIR',b.id,W.filter((_,k)=>m[k]<0))}let u=-1;W.forEach((w,k)=>{u=Math.max(u+.06,m[k]<0?u+.2:mp(H[m[k]].start));pal.push({w,t:+u.toFixed(3),b:b.id})});continue}
 const q=q0,i=Math.max(0,Math.round((b.t-pad)*SR)*2),seg=o.slice(i,Math.round((b.t+b.d+pad)*SR)*2),h=crypto.createHash('md5').update(Buffer.from(seg.buffer)).digest('hex').slice(0,10),cf=`voice/t/${h}.palavras`;
 if(!fs.existsSync(cf)){fs.writeFileSync('voice/t/s.f32',Buffer.from(seg.buffer));ff('-f','f32le','-ar','48000','-ac','2','-i','voice/t/s.f32','-af','apad=pad_len=24000','-ac','1','-ar','16000',`voice/t/${h}.wav`);fs.writeFileSync(cf,JSON.stringify(whisper(`voice/t/${h}.wav`)))}
 const H=JSON.parse(fs.readFileSync(cf,'utf8'));H.forEach((w,k)=>{w.s=(k?Math.max(H[k-1].e,w.e-.62):Math.max(.05,w.e-.45))-pad});
 const W=q.texto.split(/\s+/).filter(Boolean),m=lcs(W.map(nm),H.map(w=>nm(w.w))),ts=m.map(k=>k<0?null:Math.min(b.d,Math.max(0,H[k].s)));if(ts[0]==null)ts[0]=0;
 for(let k=1;k<ts.length;k++)if(ts[k]==null){let z=k;while(z<ts.length&&ts[z]==null)z++;const e=z<ts.length?ts[z]:b.d;for(let y=k;y<z;y++)ts[y]=ts[k-1]+(e-ts[k-1])*(y-k+1)/(z-k+1)}
 for(let k=1;k<ts.length;k++)ts[k]=Math.max(ts[k],ts[k-1]+.06);
 const miss=W.filter((_,k)=>m[k]<0),ext=H.filter((_,k)=>!m.includes(k)).map(w=>w.w);if(miss.length||ext.length){dif++;console.log(`CONFERIR ${b.id}: roteiro [${miss.join(' ')}]  ouvido [${ext.join(' ')}]`)}
 W.forEach((w,k)=>pal.push({w,t:+(b.t+ts[k]).toFixed(3),b:b.id}))}
fs.writeFileSync('src/mapa.json',JSON.stringify({dur,blocos:B,palavras:pal}));
const n=Math.ceil(dur*30),env=f=>{const a=pcm('voice/final.wav',12000,1,f),z=[];for(let i=0;i<n;i++){let s=0;for(let k=0;k<400;k++){const v=a[i*400+k]||0;s+=v*v}z.push(Math.sqrt(s/400))}const m=[...z].sort((p,q)=>p-q)[Math.floor(z.length*.99)]||1;return z.map(v=>+Math.min(1,v/m).toFixed(3))};
fs.writeFileSync('src/env.json',JSON.stringify({low:env('lowpass=f=150'),all:env('anull')}));
console.log(`montado: ${dur}s (musica ${B.filter(b=>b.musica).reduce((a,b)=>a+b.d,0).toFixed(1)}s), ${pal.length} palavras, ${dif} bloco(s) para conferir`);
if(dur>(r.maximo??70))console.log(`AVISO: passa de ${r.maximo??70}s. Avise o usuario ANTES de renderizar e proponha cortes.`);
