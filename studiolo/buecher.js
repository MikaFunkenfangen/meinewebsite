// Bücherseite: Landschaften wandern langsam mit, das blaue Blatt der Kolumnen schiebt sich herein, die Hefte fächern sich auf
(()=>{const U=window.unter,D=document,$=(s,e=D)=>e.querySelector(s),{klemm,glatt}=U,lage=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
const W=$('.welt'),wb=['winter','tau','fruehling','wald'].map(n=>({e:$('.w-'+n),i:$('.w-'+n+' img'),o:n==='winter'?1:0})),licht=$('.w-licht'),wandel=$('.wandel'),gruen=$('.l-gruen'),S=$('.w-lila'),fenster=$('.fenster'),fl=[...D.querySelectorAll('.fluegel')],mitte=$('.w-lila .mitte'),text=$('.w-lila .werk-text'),koerper=$('.w-lila .koerper'),neben=[...D.querySelectorAll('.w-lila .hoer,.w-lila .cover-label')];
const reise=[...D.querySelectorAll('.reise:not(.medien)')].map(e=>({e,m:e.nextElementSibling,o:0,h:1})); // je Buch: Texte samt Medienreihe
let wO=0,wH=1,ex=0,dO=0,dH=1,gO=0,sH=1,fx=0,fy=0,u=1,ziel=3,offen=0,start=0,wAlt=-9,fw=-1,geladen=0;
const buch=$('.b-liebe'),boden=$('.boden',buch)||D.createElement('i'),figur=(U.buehnen.find(s=>s.buch.some(b=>b.b===buch))||{buch:[]}).buch.find(b=>b.b===buch);let rz=1,gr=1,blick=false;
// Einige große Flocken fallen vor dem Buch, damit es wirklich mitten im Schnee schwebt
const vorn=D.createElement('canvas'),vg=vorn.getContext('2d');vorn.className='flocken-vorn';vorn.setAttribute('aria-hidden','true');$('.buehne').append(vorn);let V=[],vB=0,vH=0,tV=0;
const saeVorn=()=>{vB=innerWidth;vH=innerHeight;const d=Math.min(devicePixelRatio||1,leistung.stufe?1:1.5),m=Math.max(1,Math.min(vB,vH)/800);vorn.width=vB*d;vorn.height=vH*d;vg.setTransform(d,0,0,d,0,0);vg.fillStyle='#fff';const n=U.still?0:[vB<861?20:38,vB<861?10:18,0][leistung.stufe];V=Array.from({length:n},()=>{const q=Math.random();return{x:Math.random()*vB,y:Math.random()*vH,r:(1.8+q*2.2)*m,v:(.06+q*.07)*m,f:Math.random()*6.3}})};
const nahschnee=t=>{const dt=Math.min(50,t-tV||16);tV=t;if(!V.length)return;vg.clearRect(0,0,vB,vH);vg.beginPath();for(const f of V){f.y+=f.v*dt;f.x+=(Math.sin(t*.0007+f.f)*.03+.014)*dt;if(f.y>vH+8){f.y=-8;f.x=Math.random()*vB}if(f.x>vB+8)f.x=-8;vg.moveTo(f.x+f.r,f.y);vg.arc(f.x,f.y,f.r,0,6.3)}vg.fill()};
const fertig=k=>k.i.complete&&k.i.naturalWidth>0;wb.forEach(k=>k.i.addEventListener('load',()=>{wAlt=-9}));
const deck=(k,o)=>{if(k.o===o)return;k.o=o;k.e.style.opacity=o.toFixed(3);k.e.style.visibility=o>.002?'visible':'hidden'};
// Flocken im Winter, Blütenblätter im Frühling
const c=$('.flocken'),g=c.getContext('2d');let F=[],cB=0,cH=0,leer=true,tA=0;
const saee=()=>{cB=innerWidth;cH=innerHeight;const d=Math.min(devicePixelRatio||1,leistung.stufe?1:1.5);c.width=cB*d;c.height=cH*d;g.setTransform(d,0,0,d,0,0);const n=[cB<861?46:110,cB<861?24:50,0][leistung.stufe];F=Array.from({length:n},()=>({x:Math.random()*cB,y:Math.random()*cH,r:1+Math.random()*1.9,v:.03+Math.random()*.05,f:Math.random()*6.3,w:Math.random()}))};
const schnei=(t,p)=>{const dt=Math.min(50,t-tA||16);tA=t;if(p>=1.9||!F.length){if(!leer){leer=true;g.clearRect(0,0,cB,cH)}return}leer=false;g.clearRect(0,0,cB,cH);const bl=klemm((p-.35)/.4),aus=klemm((1.9-p)/.4);
 for(const f of F){f.y+=f.v*dt*(1-.35*bl);f.x+=Math.sin(t*.0006+f.f)*.02*dt+.012*dt*bl;if(f.y>cH+8){f.y=-8;f.x=Math.random()*cB}if(f.x>cB+8)f.x=-8;
  const rosa=f.w<bl;g.globalAlpha=rosa?(f.w<.62?.92*aus:0):(1-bl)*.95;if(!g.globalAlpha)continue;g.fillStyle=rosa?(f.w<.3?'#fffaf6':'#f6d3da'):'#fff';g.beginPath();if(rosa){const q=t*.0012+f.f;g.ellipse(f.x,f.y,f.r*2.1,Math.abs(Math.cos(q))*f.r*1.1+.5,q*.6,0,6.3)}else g.arc(f.x,f.y,f.r,0,6.3);g.fill()}};
leistung.bei.push(saee,saeVorn);
$('.w-lila .werk-text').addEventListener('focusin',()=>{if(scrollY>ex+innerHeight*.12)scrollTo(0,ex)});
const K=$('.kolumnen'),blatt=$('.kol-halt',K),titel=$('h2',K),hefte=$('.hefte',K),akelei=$('.p-akelei',K),iris=$('.p-iris',K);let kO=0,hO=0,kH=1,steht=false,B=0,hoch=false,alt=-9,hell=false;const staub=$('.staub');
U.bei.push({messen(H){{const bu=$('.buehne');bu.style.removeProperty('--mehr');ex=Math.max(0,Math.ceil(text.offsetTop+text.offsetHeight+34-bu.offsetHeight));bu.style.setProperty('--mehr',ex+'px')}reise.forEach(r=>{r.o=lage(r.e);r.h=Math.max(1,r.e.offsetHeight+(r.m?r.m.offsetHeight:0)-H)});wO=lage(W);wH=W.offsetHeight;dO=lage(wandel);dH=wandel.offsetHeight;gO=lage(gruen);sH=Math.max(1,S.offsetHeight-H-ex);fx=fenster.offsetLeft;fy=fenster.offsetTop;u=$('.nische').offsetWidth/2.2;ziel=Math.max(innerWidth/2/(.452*u),H/2/(.615*u))*1.03;gr=parseFloat(getComputedStyle(buch).getPropertyValue('--g'))||1;rz=Math.min(H*.66,innerWidth*.98)/(buch.offsetHeight/gr);wAlt=-9;fw=-1;if(innerWidth!==cB||Math.abs(H-cH)>120){saee();saeVorn()}kO=lage(K);hO=lage(hefte);kH=K.offsetHeight;B=innerWidth;steht=getComputedStyle($('.kol-halt',K)).position==='sticky';hoch=getComputedStyle(hefte).display==='flex';alt=-9},
 lauf(t,y,H){const h=y>ex+H*.24;if(h!==hell){hell=h;staub.classList.toggle('weg',h)}
  if(!geladen&&(t>2600||y>H*.3)){geladen=1;U.lade(wb[1].e);U.lade(wb[2].e)}if(geladen<2&&y>dO-H){geladen=2;U.lade(wb[3].e)}
  // Winter wird Frühling: erst schmilzt der Schnee, dann treiben die Bäume aus, zuletzt steht man im Grünen
  const p=(y+H-dO)/(dH+H*.35),q=klemm((y+H-gO)/(H*.75)),da=y<wO+wH;
  if(da&&y!==wAlt){const a=fertig(wb[1])?glatt((p-.42)/.26):0,b=fertig(wb[2])?glatt((p-.6)/.27):0,w=fertig(wb[3])?glatt((q-.3)/.5):0;deck(wb[0],a>=1||b>=1||w>=1?0:1);deck(wb[1],b>=1||w>=1?0:a);deck(wb[2],w>=1?0:b);deck(wb[3],w);licht.style.opacity=Math.max(.62*Math.sin(Math.PI*klemm((p-.36)/.56)),.6*Math.sin(Math.PI*q)).toFixed(3);
   if(!U.still){const v=(klemm((y-wO)/Math.max(1,wH-H))*-.155*H).toFixed(1),z=reise.map(r=>((.5-klemm((y-r.o)/r.h))*.095*innerWidth).toFixed(1));wb.forEach((k,i)=>{k.i.style.transform=`translate3d(${z[i>2?1:0]||0}px,${v}px,0)`})}}
  if(U.still){wAlt=y;return}
  if(da)schnei(t,y<S.offsetHeight&&y<H*.02?0:p+q);
  // Das Fenster geht sofort auf, das Buch hebt ab und schwebt hinaus; draußen bleibt es groß in der Luft und zeigt sich im Schnee
  if(y<sH+H+ex){if(!start)start=t;const a=t-start,s=klemm((y-ex)/sH),B=innerWidth;offen=glatt((a-150)/1500);const w=80*offen+glatt(s/.3)*28;
   if(w!==fw){fw=w;fl.forEach(e=>e.style.setProperty('--w',w.toFixed(2)+'deg'))}
   const n=glatt(s/.38),k=Math.exp(Math.log(ziel)*glatt(s/.46)),dx=(B/2-fx)*n,dy=(H/2+ex-fy)*n,ox=-.17*u,oy=.27*u,mx=dx+(k-1)*ox,my=dy+(k-1)*oy;
   if(y!==wAlt){fenster.style.transform=`translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) scale(${k.toFixed(4)})`;fenster.style.visibility=s>=.46?'hidden':'visible';
    mitte.style.transform=`translate3d(${mx.toFixed(1)}px,${my.toFixed(1)}px,0) scale(${k.toFixed(4)})`;
    const v=klemm(1-s/.16);text.style.opacity=v.toFixed(2);text.style.pointerEvents=v<.4?'none':'';text.style.transform=`translate3d(${(-(1-v)*.08*B).toFixed(1)}px,0,0)`;neben.forEach(e=>{e.style.opacity=v.toFixed(2);e.style.pointerEvents=v<.4?'none':''});
    vorn.style.opacity=glatt((s-.16)/.26).toFixed(3)}
   const l=glatt((a-650)/1900),e=glatt(s/.42),z=glatt((s-.24)/.24),r=Math.exp(Math.log(1-.16*l)*(1-e)+Math.log(rz)*e),
    bx=(ox*(1-l))*(1-e)+(B/2-fx)*e+Math.sin(t*.00042)*.03*B*z,by=(oy*(1-l)-.03*u*l)*(1-e)+(H/2+ex-fy)*e+Math.sin(t*.0009)*.018*H*z;
   buch.style.transform=`translate3d(${((bx-ox-mx)/k).toFixed(2)}px,${((by-oy-my)/k).toFixed(2)}px,0) scale3d(${(r/gr/k).toFixed(5)},${(r/gr/k).toFixed(5)},${(r/gr).toFixed(5)})`;
   boden.style.opacity=(1-l).toFixed(2);if(figur)figur.schau=z*(4+26*Math.sin(t*.00055));
   const auf=z>.9&&Math.sin(t*.00055)>.45;if(auf!==blick){blick=auf;buch.classList.toggle('schau',auf)}
   if(s>.16)nahschnee(t)}
  wAlt=y;
  if(y===alt||y+H<kO||y>kO+kH)return;alt=y;
  const rein=klemm((y+H-kO)/H),r=glatt(rein),halt=steht?klemm((y-kO)/Math.max(1,kH-H)):0,ganz=(rein+halt)/2;
  blatt.style.clipPath=r<1?`inset(0 ${((1-r)*.05*B).toFixed(1)}px)`:'';
  titel.style.transform=`translate3d(${((1-r)*(hoch?0:.11)*B).toFixed(1)}px,0,0)`;
  akelei.style.transform=`translate3d(0,${((.62-ganz)*.3*H).toFixed(1)}px,0)`;iris.style.transform=`translate3d(0,${((.5-ganz)*-.36*H).toFixed(1)}px,0)`;
  hefte.style.setProperty('--o',glatt(steht?(rein-.45)+halt*.6:(y+H*.92-hO)/(H*.6)).toFixed(4));hefte.style.setProperty('--z',(steht?halt:klemm((y+H*.8-hO)/(H*.75))).toFixed(4))}});
U.los()})();
