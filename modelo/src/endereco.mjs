// endereco de tempo: "A" inicio do bloco | "A>" fim | "A.palavra" | "A.palavra#2" (2a vez) | sufixo +0.2 / -0.1
export const nm=w=>String(w).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
export const ler=(M,e)=>{if(typeof e==='number')return e;const m=/^([\p{L}\p{N}_]+)(?:(>)|\.([\p{L}\p{N}]+)(?:#(\d+))?)?([+-][\d.]+)?$/u.exec(e);if(!m)throw new Error('endereco invalido: '+e);const b=M.blocos.find(q=>q.id===m[1]);if(!b)throw new Error('bloco nao existe: '+e);let t=b.t;if(m[2])t=b.t+b.d;else if(m[3]){const p=M.palavras.filter(p=>p.b===m[1]&&nm(p.w)===nm(m[3]))[(+(m[4]||1))-1];if(!p)throw new Error('palavra nao existe: '+e);t=p.t}return t+(+(m[5]||0))};
// instancias das cenas: cada uma liga o tempo de ensaio (cenas.json) ao tempo real
export const instancias=(M,plano,C)=>{const ini=plano.map((p,i)=>i===0?0:Math.max(0,ler(M,p.de)-(/[.>+-]/.test(p.de)?0:.06)));return plano.map((p,i)=>{const c=C[p.cena];if(!c)throw new Error('cena nao existe: '+p.cena);const a=ini[i],z=i+1<plano.length?ini[i+1]:M.dur;const K=[];
 for(const[n,d]of Object.entries(c.chaves||{})){let r=null;if(p.chaves?.[n]!=null)r=ler(M,p.chaves[n]);else if(n==='musica'){const b=M.blocos.find(q=>q.musica&&q.t>=a-.1&&q.t<z-.1);if(b)r=b.t}if(r!=null)K.push([d,r,n])}
 for(const n in p.chaves||{})if(!(n in(c.chaves||{})))throw new Error(`chave "${n}" nao existe na cena ${p.cena}`);
 K.sort((x,y)=>x[0]-y[0]);return{cena:p.cena,ini:a,fim:z,mapa:[[c.a,a],...K.map(k=>[k[0],k[1]]),[c.b,z]],nomes:K.map(k=>k[2]),op:p.op||{},trans:p.trans||'corte',cores:p.cores||['#000','#ff6a1a','#fff','#f4a271'],musica:K.find(k=>k[2]==='musica')?.[1]}})};
export const interp=(P,x,i,o)=>{let k=0;while(k<P.length-2&&x>P[k+1][i])k++;const a=P[k],b=P[k+1],d=b[i]-a[i];return d<=1e-6?a[o]:a[o]+(x-a[i])/d*(b[o]-a[o])};
