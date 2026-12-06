// opcional: alinhamento por mediana (words.json antigo em audio/ se houver + whisper por trecho + silabas) -> audio/palavras.json; ligue com "tempos":{"n":"audio/palavras.json"} no roteiro. Fonte: audio/narracao.wav
import fs from 'node:fs';import {J,R,silencios,lcs} from './comum.mjs';import {nm} from '../src/endereco.mjs';import crypto from 'node:crypto';
const A=J('voice/analise.json')['audio/narracao.wav'].trechos,W0=fs.existsSync('audio/words.json')?J('audio/words.json'):[],r=R();
const T=r.blocos.flatMap(b=>b.texto.split(' ').map(w=>({w,b})));
// whisper por trecho isolado
const {ff,whisper}=await import('./comum.mjs');fs.mkdirSync('voice/t',{recursive:true});
// palavras de cada trecho: pelo texto do analisador (lcs com o roteiro)
const heard=A.flatMap((t,i)=>t.texto.split(' ').map(w=>({w:nm(w),i})));const m=lcs(T.map(x=>nm(x.w)),heard.map(h=>h.w));let seg=0;T.forEach((x,k)=>{if(m[k]>=0)seg=heard[m[k]].i;x.seg=seg});
const m0=lcs(T.map(x=>nm(x.w)),W0.map(w=>nm(w.word)));
const sil=w=>Math.max(1,(nm(w).match(/[aeiou]+/g)||['x']).length)+(w.length>9?.3:0);const out=[];
A.forEach((s,i)=>{const X=T.filter(x=>x.seg===i),idx=T.indexOf(X[0]);const f=`voice/t/seg${i}`;if(!fs.existsSync(f+'.json')){ff('-ss',Math.max(0,s.de-.1)+'','-to',(s.ate+.1)+'','-i','audio/narracao.wav','-af','apad=pad_len=24000','-ac','1','-ar','16000',f+'.wav');fs.writeFileSync(f+'.json',JSON.stringify(whisper(f+'.wav')))}
 const H=J(f+'.json'),mh=lcs(X.map(x=>nm(x.w)),H.map(h=>nm(h.w)));const tot=X.reduce((a,x)=>a+sil(x.w),0);let c=0;const cor=silencios('audio/narracao.wav',-38,.08);
 X.forEach((x,k)=>{const pS=s.de+(s.ate-s.de)*c/tot;c+=sil(x.w);const o=[pS];if(mh[k]>0)o.push(s.de-.1+H[mh[k]-1].e);const q=m0[idx+k];if(q>=0)o.push(Math.min(s.ate-.1,Math.max(s.de,W0[q].start)));o.sort((a,b)=>a-b);let t=k===0?s.de:o.length===3?o[1]:o.reduce((a,b)=>a+b)/o.length;const p=out.at(-1);if(p&&k)t=Math.max(t,p.start+.07);out.push({word:x.w,start:+t.toFixed(3),end:+(t+.1).toFixed(3)});console.log(i,x.w,t.toFixed(2),' [',o.map(v=>v.toFixed(2)).join(' '),']')})});
fs.writeFileSync('audio/palavras.json',JSON.stringify(out));
