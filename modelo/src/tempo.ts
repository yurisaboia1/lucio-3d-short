// tempo real (segundos do audio final) <-> tempo de ensaio da cena ativa
import M from './mapa.json';import R from './roteiro.json';import C from './cenas.json';import {instancias,interp,ler} from './endereco.mjs';
const Mx=M as any,Rx=R as any;export const DUR=Mx.dur as number;export const IMAGENS:string[]=Rx.imagens||[];export const POSES_EXTRA:string[]=Rx.poses||[];
export const INST:any[]=instancias(Mx,Rx.plano,C as any);
export let OPT:any={bpm:Rx.bpm||200};let at=0;
export const ativa=(rt:number)=>{let i=0;while(i+1<INST.length&&rt>=INST[i+1].ini-1e-4)i++;at=i;OPT={bpm:Rx.bpm||200,arroba:Rx.arroba,programa:Rx.programa,...(Rx.padrao||{}),...INST[i].op};return i};ativa(0);
// fonte unica dos tempos de ensaio: cenas.json (CK = chave de uma cena, CA/CB = inicio/fim)
export const CK=(cena:string,chave:string):number=>{const v=(C as any)[cena]?.chaves?.[chave];if(v==null)throw new Error(`chave ${chave} nao existe na cena ${cena}`);return v};
export const CA=(cena:string):number=>(C as any)[cena].a;export const CB=(cena:string):number=>(C as any)[cena].b;
export const cenaAtual=()=>INST[at].cena as string;
export const toDesign=(r:number)=>interp(INST[at].mapa,r,1,0);export const toReal=(d:number)=>interp(INST[at].mapa,d,0,1);
export const relogio=(d:number)=>{const x=toReal(d);const m=INST[at].musica;return m!=null?x-m+64:x};
// frases: uma por item de "textos" do bloco; palavras na ordem falada
export const FRASES:any[]=[];
for(const b of Rx.blocos){if(!b.textos)continue;const P=Mx.palavras.filter((p:any)=>p.b===b.id);let i=0;for(const f of b.textos){const p0=P[i];const lines=f.L.map((l:string)=>l.split(' ').map((tok:string)=>{const k='*#_~'.includes(tok[0])?tok[0]:'';const w=P[i++];if(!w)throw new Error('texto maior que a fala no bloco '+b.id);return{k,txt:w.w,t:w.t}}));FRASES.push({...f,y:f.y??250,lines,st:p0.t,b:b.id})}}
FRASES.forEach((f,i)=>{const bi=Mx.blocos.findIndex((b:any)=>b.id===f.b),n=Mx.blocos[bi+1];const fim=n?(n.musica?n.t+n.d:n.t):Mx.dur+1;const nx=FRASES[i+1];f.end=Math.min(fim,nx?nx.st-.05:1e9,f.ate!=null?ler(Mx,f.ate):1e9)});
