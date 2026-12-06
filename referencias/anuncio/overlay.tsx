const Cta:React.FC<{t:number}>=({t})=>{if(t<300)return null;
 const au=wt('aula',300),gr=wt('gratuita',300),co=wt('como',300),se=wt('sem',300),ne=wt('nenhum',300),ins=wt('instrumento',300),vo=wt('também',300)-.35,pz=wt('produzir',300),cl=wt('clique',300),sb=wt('saiba',300),ma=wt('mais',sb),ve=wt('vejo',300);
 const card:any={position:'absolute',left:90,width:900,background:'rgba(12,15,20,.95)',borderRadius:30,boxShadow:'0 20px 60px rgba(0,0,0,.5)'};
 const k1=back(pr(t,au-.1,au+.25)),x1=ease(pr(t,co-.15,co+.05)),st=back(pr(t,gr-.02,gr+.22));
 const k2=back(pr(t,se-.1,se+.25)),x2=ease(pr(t,cl-.15,cl+.05)),fill=clamp((t-vo)/(pz+.25-vo))*7,ok=t>pz;
 const k3=back(pr(t,cl-.08,cl+.25)),tap=Math.max(0,1-Math.abs(t-(sb+.12))/.1),rip=pr(t,sb+.1,sb+.6),tap2=Math.max(0,1-Math.abs(t-(ma+.1))/.1),rip2=pr(t,ma+.08,ma+.58);
 const CH=['VIOLÃO','PIANO','BATERIA','GUITARRA'],CC=['#ff5a6a','#ff8a2a','#ffd23f','#5bc8ff','#7be05a','#4dffd0','#c88aff'];
 return <>
 {x1<1&&<div style={{...card,top:640,padding:'30px 34px',border:'3px solid #7be05a',display:'flex',gap:30,alignItems:'center',opacity:clamp(k1)*(1-x1),transform:`translateY(${(1-k1)*90-x1*80}px) scale(${.9+.1*k1})`}}>
  <div style={{width:250,height:160,borderRadius:18,background:'linear-gradient(135deg,#ff8a2a,#ff2f75 55%,#8a2cff)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><div style={{width:0,height:0,borderTop:'34px solid transparent',borderBottom:'34px solid transparent',borderLeft:'56px solid #fff',marginLeft:12,transform:`scale(${1+.12*Math.sin(t*8)})`}}/></div>
  <div style={{flex:1}}><div style={{fontFamily:'Silk',fontSize:30,color:'#7be05a'}}>AULA</div><div style={{fontFamily:'Arch',fontWeight:800,fontSize:50,lineHeight:1.05,color:'#fff'}}>Produção musical</div><div style={{fontFamily:'Arch',fontWeight:600,fontSize:34,color:'#aab',marginTop:6}}>do zero ao avançado</div></div>
  {t>gr-.02&&<div style={{position:'absolute',right:-20,top:-62,background:'#7be05a',color:'#0b1a08',fontFamily:'Unb',fontSize:64,padding:'8px 30px',borderRadius:16,transform:`rotate(-9deg) scale(${lerp(2.2,1,clamp(st))})`,opacity:clamp(st*2),boxShadow:'0 10px 30px rgba(0,0,0,.5)'}}>GRÁTIS</div>}
 </div>}
 {t>se-.1&&x2<1&&<div style={{...card,top:630,padding:'28px 34px',border:`3px solid ${ok?'#4dffd0':'#ff5a6a'}`,opacity:clamp(k2)*(1-x2),transform:`translateY(${(1-k2)*90-x2*80}px) scale(${.9+.1*k2})`}}>
  <div style={{display:'flex',gap:14,justifyContent:'center'}}>{CH.map((c,i)=>{const a=back(pr(t,se+i*.12,se+i*.12+.25)),cut=ease(pr(t,ne+i*.1,ne+i*.1+.15));return <div key={i} style={{position:'relative',fontFamily:'Silk',fontSize:30,color:'#fff',background:'#2a2433',borderRadius:12,padding:'14px 16px',opacity:clamp(a)*(1-.45*cut),transform:`scale(${.6+.4*a})`}}>{c}<div style={{position:'absolute',left:-6,top:'48%',height:7,width:`${(100+12)*cut}%`,background:'#ff2f55',transform:'rotate(-8deg)',borderRadius:4}}/></div>})}</div>
  <div style={{display:'flex',justifyContent:'space-between',fontFamily:'Silk',fontSize:40,color:'#fff',marginTop:22,opacity:t>vo-.05?1:.25}}><span>SEM INSTRUMENTO</span><span style={{color:ok?'#4dffd0':'#ffb347'}}>{ok?'SOM PRONTO':'PRODUZINDO'}</span></div>
  <div style={{display:'flex',gap:10,marginTop:16,height:100}}>{Array.from({length:7},(_,i)=>{const on=i<Math.floor(fill+.1);return <div key={i} style={{flex:1,borderRadius:8,background:on?CC[i]:'#2a2433',display:'flex',alignItems:'center',justifyContent:'center',gap:4}}>{on&&[0,1,2,3,4,5].map(j=><div key={j} style={{width:8,height:20+60*Math.abs(Math.sin(j*1.4+i+t*8)),background:'rgba(0,0,0,.4)'}}/>)}</div>})}</div>
 </div>}
 {t>cl-.08&&<div style={{position:'absolute',left:90,width:900,top:700,opacity:clamp(k3),transform:`translateY(${(1-k3)*120}px)`}}>
  <div style={{position:'relative',background:'#0095f6',borderRadius:24,padding:'34px 44px',display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:'0 20px 60px rgba(0,0,0,.5)',transform:`scale(${1-.07*Math.max(tap,tap2)})`,overflow:'hidden'}}>
   <span style={{fontFamily:'Arch',fontWeight:800,fontSize:62,color:'#fff'}}>Saiba mais</span><span style={{fontFamily:'Arch',fontWeight:800,fontSize:80,color:'#fff',lineHeight:.8,transform:`translateX(${8*Math.sin(t*9)}px)`}}>›</span>
   {[rip,rip2].map((r,i)=>r>0&&r<1?<div key={i} style={{position:'absolute',left:300-r*450,top:70-r*450,width:r*900,height:r*900,borderRadius:'50%',background:`rgba(255,255,255,${.35*(1-r)})`}}/>:null)}
  </div>
  {t>sb-.3&&<div style={{position:'absolute',left:300,top:60,width:70,height:70,borderRadius:35,border:'6px solid #fff',background:'rgba(255,255,255,.35)',opacity:clamp(pr(t,sb-.3,sb-.1)),transform:`translate(${lerp(260,0,ease(pr(t,sb-.3,sb+.05)))}px,${lerp(260,0,ease(pr(t,sb-.3,sb+.05)))}px) scale(${1-.3*Math.max(tap,tap2)})`,boxShadow:'0 6px 20px rgba(0,0,0,.4)'}}/>}
 </div>}
 {t>ve-.2&&<div style={{position:'absolute',left:870,top:890}}>{[0,1,2].map(i=>{const a=clamp(pr(t,ve-.2+i*.08,ve+i*.08)),b=(Math.sin((t-i*.12)*10)+1)/2;return <div key={i} style={{width:0,height:0,margin:'0 auto',borderLeft:'64px solid transparent',borderRight:'64px solid transparent',borderTop:'58px solid #fff',opacity:a*(.45+.55*b),transform:`translateY(${i*30+b*18}px)`,filter:'drop-shadow(0 0 10px #0095f6) drop-shadow(0 4px 0 rgba(0,0,0,.5))'}}/>})}</div>}
 </>};
