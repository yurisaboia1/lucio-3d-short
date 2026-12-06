// gera src_ad/ (versao ANUNCIO): sem "me segue", CTA final trocado pelo CTA de anuncio (ad/cta_anuncio_bruto.mp4)
// rodar na raiz do projeto: node ad/mk_ad.mjs
import fs from 'node:fs';
const S0=11.13,S1=15.82,SH=S1-S0,C0=75.13,A0=C0-SH,OFF=0.45,LEN=14.8,D0=300;
fs.rmSync('src_ad',{recursive:true,force:true});fs.cpSync('src','src_ad',{recursive:true});
const J=f=>JSON.parse(fs.readFileSync(f,'utf8')),put=(f,o)=>fs.writeFileSync(f,typeof o==='string'?o:JSON.stringify(o));
// ---- warp: pecas [[projeto,real]...]
const W=J('src/warp.json');
const W2=W[2].map(([p,r])=>[p,+(r-SH).toFixed(4)]);
put('src_ad/warp.json',[W[0],W2,[[D0,A0],[D0+LEN,A0+LEN]]]);
put('src_ad/warp.ts',`// versao anuncio: pecas genericas
import A from './warp.json';import words from './words.json';
const W=A as number[][][];const I=(p:number[][],x:number,i:number,o:number)=>{let k=0;while(k<p.length-2&&x>p[k+1][i])k++;const a=p[k],b=p[k+1];return a[o]+(x-a[i])/(b[i]-a[i])*(b[o]-a[o])};
export const toDesign=(r:number)=>{let p=W[0];for(const q of W)if(r>=q[0][1]-1e-4)p=q;return I(p,r,1,0)};
const BYD=[...W].sort((a,b)=>a[0][0]-b[0][0]);
export const toReal=(d:number)=>{let p=BYD[0];for(const q of BYD)if(d>=q[0][0]-1e-4)p=q;return I(p,d,0,1)};
export const DUR=W[W.length-1][1][1];
const nm=(w:string)=>w.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
export const wt=(w:string,from=0)=>(words as any[]).find(q=>q.t>=from-.01&&q.t<from+30&&nm(q.w)===nm(w))?.t??from;
`);
// ---- palavras
const AW=J('ad/ad_words.json');let pe=0;
const adw=AW.map((w,i)=>{const s=i===0?Math.max(OFF+.06,w.e-.25):Math.max(pe,w.e-.32);pe=w.e;return{w:w.w,t:+(D0+s-OFF).toFixed(3),r:+(A0+s-OFF).toFixed(3)}});
const words=J('src/words.json').filter(w=>!(w.t>=100&&w.t<106)&&w.t<200).map(w=>({...w,r:w.r>S1-.01?+(w.r-SH).toFixed(3):w.r}));
put('src_ad/words.json',[...words,...adw]);
// ---- envelope (beat) emendado
const E=J('src/env.json'),f=x=>Math.round(x*30),N=f(A0+LEN);const env={};for(const k of Object.keys(E)){const a=E[k];env[k]=[...a.slice(0,f(S0)),...a.slice(f(S1),f(C0))];while(env[k].length<N)env[k].push(0)}
put('src_ad/env.json',env);
// ---- index.tsx
let ix=fs.readFileSync('src/index.tsx','utf8');const rep=(s,a,b)=>{if(!s.includes(a))throw new Error('nao achei: '+a.slice(0,80));return s.split(a).join(b)};
const lines=ix.split('\n');
const ph=lines.filter(l=>l.startsWith(' ph('));
const keep=ph.filter(l=>!/^ ph\((999|104\.62),/.test(l));
const AD=[
 ` ph(999,240,['Se você quer aprender','#produção #musical'],{c:'#ff8a2a',fx:'bin',sz:.6}),`,
 ` ph(999,240,['do *absoluto','#zero'],{c:'#ffd23f',sz:.78}),`,
 ` ph(999,240,['até o mais','*avançado,'],{c:'#4dffd0',sz:.95,tilt:-4}),`,
 ` ph(999,240,['eu preparei uma','#aula'],{c:'#ff8a2a',sz:.8}),`,
 ` ph(999,240,['totalmente','*gratuita'],{c:'#7be05a',arc:true,sz:.95}),`,
 ` ph(999,240,['onde você vai','*entender'],{c:'#ffb347',fx:'type',sz:.9}),`,
 ` ph(999,240,['como mesmo','sem _saber'],{c:'#ff5a6a',tilt:5}),`,
 ` ph(999,240,['tocar #nenhum','*instrumento,'],{c:'#ff5a6a',sz:.6}),`,
 ` ph(999,240,['você também','pode *produzir.'],{c:'#4dffd0',sz:.95}),`,
 ` ph(999,240,['Clique em','#saiba #mais'],{c:'#5bc8ff',sz:.62}),`,
 ` ph(999,240,['e eu te vejo','do outro *lado.'],{c:'#ffd23f',sz:.95}),`];
const i0=lines.findIndex(l=>l.startsWith(' ph(')),i1=lines.length-1-[...lines].reverse().findIndex(l=>l.startsWith(' ph('));
ix=[...lines.slice(0,i0),...keep,...AD,...lines.slice(i1+1)].join('\n');
// overlay do anuncio no lugar do Cta
const ADOV=fs.readFileSync('ad/overlay.tsx','utf8').trim();
ix=ix.replace(/^const Cta:React\.FC[\s\S]*?\n(?=const Style)/m,ADOV+'\n');
ix=rep(ix,"[100,['#ff2f75','#8a2cff','#fff','#ff8a2a']],[200,['#ff6a1a','#4dffd0','#000','#fff']]","[13,['#ff2f75','#8a2cff','#fff','#ff8a2a']],[300,['#5bc8ff','#ff8a2a','#000','#fff']]");
put('src_ad/index.tsx',ix);
// ---- shots: cena do anuncio
let sh=fs.readFileSync('src/shots.ts','utf8');
sh=rep(sh,'export const SHOTS=S;',fs.readFileSync('ad/shot.ts','utf8').trim()+'\nexport const SHOTS=S;');
put('src_ad/shots.ts',sh);
// ---- voz: final.wav sem o "me segue" + CTA de anuncio
console.log('A0',A0,'fim',A0+LEN,'palavras',words.length+adw.length,'| anuncio:',adw.map(w=>w.w+'@'+w.t).join(' '));
