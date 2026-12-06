// efeitos sinteticos -> voice/premix.wav. Um toque por palavra, um som por evento de cena, um por transicao
import fs from 'node:fs';import {x,J,R as rot,lufs} from './comum.mjs';import {instancias,interp,ler} from '../src/endereco.mjs';
const CJ=J('src/cenas.json'),K=(c,k)=>CJ[c].chaves[k];const M=J('src/mapa.json'),r=rot(),INST=instancias(M,r.plano,CJ);let MP=null;const R=t=>MP?interp(MP,t,0,1):t;
const SR=48000,D=M.dur,N=Math.round(D*SR),L=new Float32Array(N),Rr=new Float32Array(N);let sd=7,count=0;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/1073741823.5-1};
const raw=(t,d,f,g,pan=0)=>{const a=Math.round(t*SR),n=Math.round(d*SR);for(let i=0;i<n;i++){const k=a+i;if(k<0||k>=N)continue;const v=f(i/SR,i/n)*g;L[k]+=v*Math.min(1,1-pan);Rr[k]+=v*Math.min(1,1+pan)}};
const put=(t,d,f,g=1,pan=0)=>raw(R(t),d,f,g,pan);
const S=(f,t)=>Math.sin(6.28318*f*t);
const nz=(c)=>{let y=0;return()=>{y+=c*(rnd()-y);return y}};const hp=(c)=>{let y=0;return()=>{const r=rnd();y+=c*(r-y);return r-y}};
const impact=(t,g=.55)=>{count++;const n=hp(.25),m=nz(.5);put(t,.45,s=>Math.tanh(2.2*(S(95+260*Math.exp(-s*35),s)+.5*S(190+200*Math.exp(-s*40),s)))*Math.exp(-s*9),g*.7);put(t,.18,s=>m()*Math.exp(-s*22)*1.6,g*.7);put(t,.05,s=>n()*Math.exp(-s*120),g*.8);put(t+.03,.5,s=>m()*Math.exp(-s*8)*.25,g*.5)};
const punch=(t,g=.34)=>{count++;const n=hp(.4);put(t,.16,s=>S(170+420*Math.exp(-s*60),s)*Math.exp(-s*24),g);put(t,.03,s=>n()*Math.exp(-s*160),g*.9)};
const whoosh=(t,d=.34,g=.34,pan=0)=>{count++;const q=R(t)-d*.62;let y=0,z=0;raw(q,d,(s,k)=>{const e=Math.sin(Math.PI*Math.pow(k,.8))**2,c=.06+.5*e;y+=c*(rnd()-y);z+=.06*(y-z);return (y-z)*e*1.8},g,pan)};
const slap=(t)=>{whoosh(t,.42,.4);for(let i=0;i<12;i++){const n=hp(.3),f=240+((i*53)%9)*70;raw(R(t)-.19+i*.03,.06,s=>(n()*.7+.5*S(f,s))*Math.exp(-s*60),.2,(i%2?.5:-.5))}count+=12;impact(t+.02,.32)};
const pop=(t,f=560,g=.26,pan=0)=>{count++;put(t,.11,s=>S(f+700*Math.exp(-s*45),s)*Math.exp(-s*34),g,pan)};
const click=(t,g=.5)=>{count++;const n=hp(.35);put(t,.03,s=>(n()+.6*S(2400,s))*Math.exp(-s*220),g);put(t+.075,.03,s=>(n()+.5*S(1700,s))*Math.exp(-s*260),g*.65)};
const tick=(t,hi=false,g=.24)=>{count++;put(t,.07,s=>(S(hi?1760:1180,s)+.5*S(hi?3520:2400,s))*Math.exp(-s*70),g)};
const wood=(t,hi,g=.3)=>{count++;put(t,.09,s=>(S(hi?1050:780,s)+.6*S(hi?2300:1700,s))*Math.exp(-s*55),g)};
const ding=(t,f=1046,g=.22)=>{count++;put(t,1.1,s=>(S(f,s)+.5*S(f*2.01,s)+.3*S(f*3.02,s))*Math.exp(-s*4.2),g)};
const riser=(t,d,g=.3)=>{count++;let y=0;put(t,d,(s,k)=>{y+=(.08+.5*k)*(rnd()-y);return (y*.9+(S(200*s+400*s*s/d,1)+.4*S(400*s+800*s*s/d,1))*.18)*k*k},g)};
const key=(t,g=.17)=>{count++;const n=hp(.3);raw(t,.03,s=>(n()+.25*S(900,s))*Math.exp(-s*190),g,rnd()*.4)};
const data=(t,n,g=.15)=>{for(let i=0;i<n;i++){count++;const f=700+Math.abs(rnd())*2200;raw(R(t)+i*.028,.024,s=>Math.sign(S(f,s))*.5*Math.exp(-s*25),g,rnd()*.6)}};
const boing=(t,g=.3)=>{count++;put(t,.45,s=>S(260*s+26*Math.sin(s*42)*Math.exp(-s*5),1)*Math.exp(-s*6),g)};
const buzz=(t,g=.3)=>{count++;for(const q of[0,.17])put(t+q,.13,(s,k)=>Math.tanh(3*S(138,s)+2*S(146,s))*.5*(1-k*.4),g)};
const spark=(t,g=.14)=>{for(let i=0;i<9;i++){count++;raw(R(t)+i*.045,.3,s=>S(1800+((i*379)%7)*420,s)*Math.exp(-s*16),g,(i%2?.6:-.6))}};
const scr=(t,g=.28)=>{count++;let p=0;put(t,.34,(s,k)=>{const f=900+700*Math.sin(s*38);p+=f/SR;return (Math.sign(Math.sin(6.28*p))*.25+rnd()*.35)*Math.sin(Math.PI*k)},g)};

// --- instrumentos sinteticos (trechos curtos; Dó maior/Lá menor para combinarem)
const saw=(f,s)=>{let v=0;for(let n=1;n<9;n++)v+=Math.sin(6.28318*f*n*s)/n;return v*.5};
const nota=(t,d,fs,g,w=.02,br=.6,vib=0)=>{count++;let y=[0,0];put(t,d,(s,k)=>{let v=0;for(const f of fs)v+=saw(f*(1+vib*Math.sin(s*34)),s)+.6*saw(f*1.004,s);v/=fs.length;y[0]+=br*(v-y[0]);y[1]+=br*(y[0]-y[1]);return y[1]*Math.min(1,s/w)*Math.min(1,(1-k)*4)},g)};
const bumbo=(t,g=.5)=>{count++;put(t,.18,s=>Math.tanh(2*S(70+120*Math.exp(-s*40),s))*Math.exp(-s*16),g)};const caixa=(t,g=.35)=>{count++;const n=hp(.3);put(t,.16,s=>(n()*.9+.4*S(220,s))*Math.exp(-s*22),g)};const chimbal=(t,g=.16)=>{count++;const n=hp(.7);put(t,.05,s=>n()*Math.exp(-s*70),g)};
const bateria=(t,n=1,g=1)=>{for(let i=0;i<n;i++){const q=t+i*.5;bumbo(q,.5*g);chimbal(q+.125,.16*g);caixa(q+.25,.35*g);chimbal(q+.375,.16*g)}};
const baixo=(t,d=.5,g=.34)=>{count++;put(t,d,(s,k)=>Math.tanh(1.6*(S(110,s)+.6*S(220,s)+.3*S(330,s)))*Math.exp(-s*3)*(1-k),g)};
const tecl=(t,d=.6,g=.2)=>{count++;put(t,d,(s,k)=>[261.6,329.6,392].reduce((a,f)=>a+S(f,s)+.35*S(f*2,s)+.15*S(f*3,s),0)/3*Math.exp(-s*4)*(1-k),g)};
const guita=(t,d=.6,g=.2)=>{count++;let y=0;put(t,d,(s,k)=>{const v=Math.tanh(5*(saw(130.8,s)+saw(196,s)+saw(261.6,s)));y+=.45*(v-y);return y*Math.exp(-s*2.2)*(1-k)},g)};
const varre=(t,d=.5,g=.2)=>{count++;put(t,d,(s,k)=>S(300*s+900*s*s,1)*Math.sin(Math.PI*k)*.6+rnd()*.12*Math.sin(Math.PI*k),g)};
const coro=(t,d=.8,g=.2)=>nota(t,d,[261.6,329.6,392,523.2],g,.08,.14,.004);const metal=(t,d=.6,g=.22)=>nota(t,d,[261.6,329.6,392],g,.03,.45,.002);const cordas=(t,d=.9,g=.2)=>nota(t,d,[196,261.6,329.6,523.2],g,.12,.3,.005);
const banda1=(t,n=2,g=.6)=>{bateria(t,n,g);for(let i=0;i<n;i++){baixo(t+i*.5,.45,.28*g);guita(t+i*.5,.45,.14*g)}};
const gritos=(t,d=1.4,g=.2)=>{count++;let a=0,b=0;put(t,d,(s,k)=>{a+=.35*(rnd()-a);b+=.06*(a-b);return (a-b)*Math.sin(Math.PI*Math.pow(k,.5))*(.8+.2*Math.sin(s*23))},g)};
const fitaS=(t,d,g=.1)=>{count++;let y=0;put(t,d,(s,k)=>{y+=.2*(rnd()-y);return (y*.5+.25*S(180+60*Math.min(1,s*3),s))*Math.min(1,s*5)*Math.min(1,(1-k)*5)},g)};
// --- palavras
for(const b of r.blocos){let i=0;const P=M.palavras.filter(p=>p.b===b.id);for(const f of b.textos||[])for(const l of f.L)for(const tok of l.split(' ')){const w=P[i++];if(!w)continue;const big='*#'.includes(tok[0]);if(big){punch(w.t,.3);if(f.fx==='bin')data(w.t-.02,5,.12)}else if(f.fx==='type'){for(let k=0;k<w.w.length;k++)key(w.t+k*.03)}else if(f.fx==='bin')data(w.t,2,.07);else pop(w.t,820+((i*37)%5)*60,.06,(i%2?.3:-.3))}}
// --- sons por cena, em tempo de ensaio (cenas.json). Cena nova: acrescente aqui
const SONS={
banda:()=>{const a=CJ.banda.a,k=n=>K('banda',n);impact(a,.75);banda1(a+.05,3,.45);for(let i=0;i<4;i++)pop(k('quatro')+i*.13,420+i*110,.28);const L=[['teclado',tecl],['coral',coro],['metais',metal],['orquestra',cordas]];L.forEach(([n,f],i)=>{const t=k(n);impact(t,.38);f(t+.02,n==='coral'?.6:.75,n==='teclado'?.3:.26);for(let q=0;q<6;q++)pop(t-.1+q*.05,500+q*90,.1,q%2?.5:-.5)});riser(k('orquestra')-.5,.48,.22)},
vs:()=>{const k=n=>K('vs',n);riser(k('vs')-.5,.45,.3);impact(k('vs'),.8);ding(k('vs')+.05,1046,.16);scr(k('divide'),.2);for(let i=0;i<7;i++){pop(k('divide')+i*.04,400+i*80,.18,i%2?.5:-.5);tick(k('faixas')+i*.045,i%2,.2)}whoosh(k('faixas')+.1,.35,.35);spark(k('faixas')+.2,.1)},
faixas:()=>{const c=CJ.faixas,k=n=>K('faixas',n),T=[c.a+.06,...['f2','f3','f4','f5','f6'].map(k)];T.forEach(t=>{click(t,.35);punch(t,.18)});bateria(T[0],1,.8);baixo(T[1],.5,.4);tecl(T[2],.55,.34);guita(T[3],.5,.24);varre(T[4],.5,.26);coro(T[5],.6,.26);const s=k('solta');for(let i=0;i<6;i++)pop(s+i*.09,440+i*80,.24,i%2?.6:-.6);impact(s,.35)},
estudio70:()=>{const k=n=>K('estudio70',n);fitaS(CJ.estudio70.a+.1,k('impossivel')-CJ.estudio70.a-.2,.09);whoosh(k('cresce'),.3,.3);for(let i=0;i<16;i++){const t=k('cresce')+.2+i*.11;if(t<k('palco')-.4)tick(t,i%3===0,.2);if(i%4===0)pop(t,360+i*30,.2)}riser(k('impossivel')-.6,.55,.28);impact(k('impossivel'),.85);buzz(k('impossivel')+.06,.36);for(let i=0;i<9;i++)punch(k('palco')-.05+i*.06,.16);boing(k('palco')+.3,.2)},
ano:()=>{const k=n=>K('ano',n);whoosh(CJ.ano.a+.25,.4,.3);gritos(k('ano'),CJ.ano.b-k('ano')-.05,.2);riser(k('ano')-.5,.45,.28);impact(k('ano'),.75);spark(k('ano')+.05,.1);banda1(k('banda'),2,.42);metal(k('banda'),.5,.1);for(let i=0;i<4;i++)pop(k('banda')+i*.09,400+i*90,.2)},
fita:()=>{const k=n=>K('fita',n);whoosh(k('gravador'),.35,.35);impact(k('gravador')+.14,.75);boing(k('gravador')+.2,.16);click(k('dispara'),.7);fitaS(k('dispara'),CJ.fita.b-k('dispara')-.05,.15);for(let i=0;i<9;i++)tick(k('dispara')+.1+i*.16,i%2,.14);impact(k('vivo'),.4);gritos(k('vivo'),.5,.16)},
play:()=>{const k=n=>K('play',n);whoosh(k('play')-.5,.4,.22);click(k('play'),1);impact(k('play')+.02,.5);ding(k('play')+.05,1318,.2);fitaS(k('play')+.08,CJ.play.b-k('play')-.15,.13);whoosh(k('tocam')-.2,.45,.4);banda1(k('tocam'),3,.5);impact(k('tocam'),.4);metal(k('tocam'),.6,.1)},
evolucao:()=>{const k=n=>K('evolucao',n);fitaS(CJ.evolucao.a+.3,k('e1')-CJ.evolucao.a-.3,.1);['e1','e2','e3','e4'].forEach((n,i)=>{impact(k(n),.42);if(i)whoosh(k(n),.28,.35,i%2?.4:-.4)});fitaS(k('e1'),.28,.2);for(let i=0;i<8;i++){const n=i;put(k('e2')+.05+n*.1,.09,s=>Math.sign(S([262,330,392,523][n%4],s))*Math.exp(-s*22),.14)}bumbo(k('e3')+.02,.5);caixa(k('e3')+.17,.4);bumbo(k('e3')+.3,.4);caixa(k('e3')+.42,.35);ding(k('e4')+.05,1046,.18);ding(k('e4')+.15,1568,.16);data(k('e4')+.2,8,.12)},
reaper:()=>{const k=n=>K('reaper',n),a=CJ.reaper.a;whoosh(a+.2,.4,.4);pop(a+.3,500,.3);click(k('reaper'),.8);impact(k('reaper'),.4);bateria(k('reaper')+.05,2,.35);for(let i=0;i<8;i++)pop(k('separados')+i*.06,400+i*60,.16,i%2?.5:-.5);varre(k('auto'),.6,.2);data(k('auto'),7,.1);impact(k('clique'),.35);for(let t=k('clique')+.02,i=0;t<CJ.reaper.b;t+=.25)wood(t,i++%4===0,.34);ding(k('guia'),880,.16);pop(k('guia'),700,.26)},
fone:()=>{const k=n=>K('fone',n),a=CJ.fone.a;pop(a+.15,520,.3);for(let t=a+.2,i=0;t<k('publico')-.2;t+=.25)wood(t,i++%4===0,t>k('fone')?.4:.3);ding(k('fone'),1318,.16);impact(k('fone'),.3);whoosh(k('publico'),.45,.45);impact(k('publico')+.05,.45);gritos(k('publico'),CJ.fone.b-k('publico'),.2);banda1(k('so')-.02,1,.5);cordas(k('so'),.5,.14)},
mutar:()=>{const k=n=>K('mutar',n),a=CJ.mutar.a;whoosh(a+.5,.5,.3);banda1(a+.4,3,.28);click(k('mutar'),1);impact(k('mutar')+.02,.6);put(k('mutar'),.35,(s,q)=>S(500*s-520*s*s,1)*(1-q),.25);count++;spark(k('mutar')+.4,.1);whoosh(k('mutar')+1,.4,.35);impact(k('palco'),.5);[392,523,587,659,784,659].forEach((f,i)=>{let y=0;put(k('palco')+i*.11,.26,(s,q)=>{y+=.5*(Math.tanh(4*saw(f,s))-y);return y*(1-q)},.17)});count+=6;bateria(k('continua'),2,.55);for(let i=0;i<3;i++)baixo(k('continua')+i*.5,.45,.28);tecl(k('continua'),.6,.18);ding(k('continua')+.3,1318,.18)},
completa:()=>{const k=n=>K('completa',n);riser(k('banda')-.45,.42,.3);impact(k('banda'),.8);banda1(k('banda'),2,.45);coro(k('banda'),.8,.14);metal(k('banda'),.6,.14);cordas(k('banda'),.9,.13);for(let i=0;i<12;i++)pop(k('sem')+.2+i*.07,900-i*40,.18,i%2?.6:-.6);whoosh(k('sem')+.6,.6,.35);ding(k('sem')+1.0,1046,.18)},
crescer:()=>{const k=n=>K('crescer',n),a=CJ.crescer.a;guita(a+.1,.7,.1);for(let i=0;i<3;i++)pop(k('poucos')+i*.1,420+i*120,.26);riser(k('grande')-.9,.85,.45);impact(k('grande'),1);gritos(k('grande'),CJ.crescer.b-k('grande')-.2,.26);banda1(k('grande'),3,.4);metal(k('grande'),.7,.16);coro(k('grande'),.9,.14);for(let i=0;i<6;i++)tick(k('organizado')+i*.08,i%2,.24);impact(k('vivo'),.6);banda1(k('vivo'),1,.5);cordas(k('vivo'),1.2,.16);spark(k('vivo'),.14)},
gancho:()=>{impact(0,.8);scr(.03,.22);impact(.2,.55);data(.27,4);spark(.45,.1);riser(1.05,.62,.4);},
fala:()=>{impact(1.73,.6);for(let i=0;i<14;i++)raw(R(1.75)+i*.035,.05,s=>S(500+i*90,s)*Math.exp(-s*50),.12,rnd()*.7);ding(2.25,1318,.14);pop(2.75,500,.3);},
capas:()=>{scr(3.62,.2);for(let t=3.75;t<5.4;t+=.22)whoosh(t,.2,.14,Math.sin(t*9)*.7);},
estilos:()=>{[5.5,5.783,6.066,6.349,6.632,6.915].forEach((t,i)=>{impact(t,.34);pop(t+.02,380+i*70,.2)});},
mesa:()=>{for(let t=7.45;t<9.0;t+=.11)key(R(t)+Math.abs(rnd())*.03,.15);click(8.3,.35);},
arrastar:()=>{click(9.58,.5);for(const t of[9.65,9.8,9.95,10.1])put(t,.13,(s,k)=>(nz(.2)()+.2*S(120+30*Math.sin(s*90),s))*Math.sin(Math.PI*k),.5);count+=5;whoosh(10.15,.35,.4);click(10.28,.5);impact(10.29,.6);ding(10.34,988,.16);},
metro:()=>{put(11.3,.4,s=>(S(120,s)*.3+rnd()*.4)*Math.exp(-s*14),.4);boing(11.45,.34);for(let t=11.8,i=0;t<12.95;t+=.3)wood(t,i++%4===0,.3);spark(12.3,.09);},
fora:()=>{impact(13.0,.6);riser(13.1,.3,.3);impact(13.42,.85);buzz(13.5,.36);boing(13.95,.16);buzz(14.75,.18);},
contador:()=>{for(let t=16.25,i=0;t<17.6;t+=.055)tick(t,i++%2,.13);impact(17.63,.65);ding(17.65,784,.16);punch(18.49,.4);for(let t=17.97,i=0;t<19.4;t+=.3)wood(t,i++%4===0,.24);boing(17.65,.14);},
notempo:()=>{riser(19.85,.38,.3);impact(20.25,.6);ding(20.26,1318,.2);ding(20.38,1760,.18);spark(20.3,.12);},
vinil:()=>{scr(23.63,.3);put(23.63,1.9,(s,k)=>(S(110,s)+.6*S(164.8,s)+.45*S(220,s)+.3*S(329.6,s))*Math.sin(Math.PI*k)*.5,.16);for(let q=0;q<1.9;q+=.16)raw(R(23.63)+q+Math.abs(rnd())*.1,.02,()=>rnd(),.06);count+=12;},
menu:()=>{whoosh(25.55,.4,.45);whoosh(26.4,.6,.14);click(27.2,.75);pop(27.25,640,.26);whoosh(28.6,.3,.22);click(29.0,.6);ding(29.02,880,.12);click(30.4,.5);pop(30.47,700,.26);whoosh(30.75,.3,.22);[31.3,31.8].forEach(t=>tick(t,true,.26));click(32.4,.8);impact(32.41,.4);ding(32.44,1174,.22);spark(32.5,.1);},
dial:()=>{for(let t=35.9,i=0;t<36.6;t+=.045)tick(t,i++%2,.14);for(let t=36.67,i=0;t<37.25;t+=.5)wood(t,i++%2===0,.24);for(let t=37.31,i=0;t<40.1;t+=.4615)wood(t,i++%4===0,.18);pop(36.67,520,.3);pop(37.31,640,.3);impact(39.0,.35);},
corrida:()=>{put(40.38,.72,(s,k)=>S(620*s-230*s*s,1)*Math.sin(Math.PI*k)*.6,.26);count++;riser(40.8,.34,.35);impact(41.14,.55);for(let t=41.14;t<42.4;t+=.195){punch(t,.12)}whoosh(41.45,.35,.4,-.5);whoosh(41.95,.35,.45,.5);},
palco_forro:()=>{const n=K('palco_forro','nome');impact(n,.5);ding(n+.02,523,.14);spark(n+.05,.09);},
palco_pisadinha:()=>{const n=K('palco_pisadinha','nome');impact(n,.5);ding(n+.02,659,.14);spark(n+.05,.09);},
palco_xote:()=>{const n=K('palco_xote','nome');impact(n,.5);ding(n+.02,587,.14);spark(n+.05,.09);},
palco_romantico:()=>{const n=K('palco_romantico','nome');impact(n,.5);ding(n+.02,698,.14);spark(n+.05,.09);},
ceu:()=>{riser(61.55,.6,.35);impact(62.15,.5);for(let i=0;i<10;i++)raw(R(61.7)+i*.17,.12,s=>S(330*Math.pow(1.122,i),s)*Math.exp(-s*20),.16);count+=10;impact(62.58,.5);},
seguir:()=>{const s0=103.52,up=102.1,m=104.2;pop(100.15,500,.26);for(let i=0;i<5;i++)pop(100.4+i*.28,520+i*60,.13,(i%2?.5:-.5));whoosh(up+.2,.5,.45);riser(up,.4,.22);click(s0,.85);impact(s0+.02,.5);ding(s0+.05,1318,.24);ding(s0+.15,1760,.18);spark(s0+.05,.15);for(let i=0;i<8;i++)pop(s0+.1+i*.07,600+i*80,.12,(i%2?.5:-.5));whoosh(m,.35,.3);boing(m+.1,.2)},
cta:()=>{const ct=K('cta','comenta'),pd=K('cta','palavra'),ol=K('cta','envia'),di=K('cta','direct'),se=K('cta','dias'),so=K('cta','fim');pop(CJ.cta.a+.2,500,.26);whoosh(ct,.35,.4);pop(ct+.1,540,.3);for(let i=0;i<8;i++)key(R(pd)+i*.053,.42);click(ol-.08,.8);whoosh(ol+.05,.3,.3);pop(ol+.08,640,.25);whoosh(di-.05,.3,.35);ding(di+.02,1046,.28);ding(di+.14,1568,.26);impact(di,.35);boing(di+.1,.16);whoosh(se,.3,.3);for(let i=0;i<7;i++){const q=se+(i+.9)/7*(so-se+.1);pop(q,440+i*90,.3);tick(q,true,.14)}riser(so-.4,.4,.25);impact(so+.1,.6);ding(so+.12,1568,.24);ding(so+.2,2093,.18);spark(so+.15,.15)}};
INST.forEach((q,i)=>{MP=null;if(i){if(q.trans==='mosaico')slap(q.ini);else if(q.trans==='chicote')whoosh(q.ini,.4,.5);else whoosh(q.ini,.3,.25)}MP=q.mapa;SONS[q.cena]?.();MP=null});
// --- extras do roteiro: "sons":[{"em":"A.palavra+0.1","som":"ding","g":0.2}]
const FX={impact,punch,whoosh:(t,g)=>whoosh(t,.35,g),pop:(t,g)=>pop(t,560,g),click,tick:(t,g)=>tick(t,true,g),ding:(t,g)=>ding(t,1046,g),riser:(t,g)=>riser(t,.5,g),boing,buzz,spark,scr};for(const e of r.sons||[])FX[e.som](ler(M,e.em),e.g);
// eco curto
for(let i=Math.round(.113*SR);i<N;i++){L[i]+=Rr[i-Math.round(.113*SR)]*.12;Rr[i]+=L[i-Math.round(.097*SR)]*.12}
const o=Buffer.alloc(N*8);for(let i=0;i<N;i++){o.writeFloatLE(L[i],i*8);o.writeFloatLE(Rr[i],i*8+4)}fs.writeFileSync('voice/sfx.f32',o);
const run=a=>x('ffmpeg',['-v','error','-y',...a]);run(['-f','f32le','-ar','48000','-ac','2','-i','voice/sfx.f32','-af','highpass=f=70,alimiter=limit=0.8:level=0','voice/sfx.wav']);
run(['-i','voice/final.wav','-i','voice/sfx.wav','-filter_complex',`[0:a]aformat=channel_layouts=stereo,apad,atrim=0:${D}[v];[1:a]volume=0.55[s];[v][s]amix=2:duration=first:normalize=0,volume=-2.7dB,alimiter=limit=0.82:level=0[o]`,'-map','[o]','-ar','48000','voice/pre0.wav']);
const l0=lufs('voice/pre0.wav');run(['-i','voice/pre0.wav','-af','volume='+(-14-l0.i).toFixed(2)+'dB,alimiter=limit=0.82:level=0','-ar','48000','voice/premix.wav']);const l1=lufs('voice/premix.wav');console.log('efeitos',count,'|',l1.i,'LUFS, pico',l1.p);
