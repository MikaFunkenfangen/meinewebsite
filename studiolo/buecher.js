// Bücherseite: Landschaften wandern langsam mit, das blaue Blatt der Kolumnen schiebt sich herein, die Hefte fächern sich auf
(()=>{const U=window.unter,D=document,$=(s,e=D)=>e.querySelector(s),{klemm,glatt}=U,lage=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
const W=$('.welt'),wb=['winter','tau','fruehling','wald'].map(n=>({e:$('.w-'+n),i:$('.w-'+n+' img'),o:n==='winter'?1:0})),licht=$('.w-licht'),wandel=$('.wandel'),gruen=$('.l-gruen'),S=$('.w-lila'),fenster=$('.fenster'),fl=[...D.querySelectorAll('.fluegel')],mitte=$('.w-lila .mitte'),text=$('.w-lila .werk-text'),koerper=$('.w-lila .koerper'),neben=[...D.querySelectorAll('.w-lila .hoer,.w-lila .cover-label')];
const reise=[...D.querySelectorAll('.reise:not(.medien)')].map(e=>({e,m:e.nextElementSibling,o:0,h:1})); // je Buch: Texte samt Medienreihe
let wO=0,wH=1,ex=0,dO=0,dH=1,gO=0,sH=1,fx=0,fy=0,u=1,ziel=3,offen=0,start=0,wAlt=-9,fw=-1,geladen=0;
const fertig=k=>k.i.complete&&k.i.naturalWidth>0;wb.forEach(k=>k.i.addEventListener('load',()=>{wAlt=-9}));
const deck=(k,o)=>{if(k.o===o)return;k.o=o;k.e.style.opacity=o.toFixed(3);k.e.style.visibility=o>.002?'visible':'hidden'};
// Flocken im Winter, Blütenblätter im Frühling
const c=$('.flocken'),g=c.getContext('2d');let F=[],cB=0,cH=0,leer=true,tA=0;
const saee=()=>{cB=innerWidth;cH=innerHeight;const d=Math.min(devicePixelRatio||1,leistung.stufe?1:1.5);c.width=cB*d;c.height=cH*d;g.setTransform(d,0,0,d,0,0);const n=[cB<861?46:110,cB<861?24:50,0][leistung.stufe];F=Array.from({length:n},()=>({x:Math.random()*cB,y:Math.random()*cH,r:1+Math.random()*1.9,v:.03+Math.random()*.05,f:Math.random()*6.3,w:Math.random()}))};
const schnei=(t,p)=>{const dt=Math.min(50,t-tA||16);tA=t;if(p>=1.9||!F.length){if(!leer){leer=true;g.clearRect(0,0,cB,cH)}return}leer=false;g.clearRect(0,0,cB,cH);const bl=klemm((p-.35)/.4),aus=klemm((1.9-p)/.4);
 for(const f of F){f.y+=f.v*dt*(1-.35*bl);f.x+=Math.sin(t*.0006+f.f)*.02*dt+.012*dt*bl;if(f.y>cH+8){f.y=-8;f.x=Math.random()*cB}if(f.x>cB+8)f.x=-8;
  const rosa=f.w<bl;g.globalAlpha=rosa?(f.w<.62?.92*aus:0):(1-bl)*.95;if(!g.globalAlpha)continue;g.fillStyle=rosa?(f.w<.3?'#fffaf6':'#f6d3da'):'#fff';g.beginPath();if(rosa){const q=t*.0012+f.f;g.ellipse(f.x,f.y,f.r*2.1,Math.abs(Math.cos(q))*f.r*1.1+.5,q*.6,0,6.3)}else g.arc(f.x,f.y,f.r,0,6.3);g.fill()}};
leistung.bei.push(saee);
$('.w-lila .werk-text').addEventListener('focusin',()=>{if(scrollY>ex+innerHeight*.12)scrollTo(0,ex)});
const K=$('.kolumnen'),blatt=$('.kol-halt',K),titel=$('h2',K),hefte=$('.hefte',K),akelei=$('.p-akelei',K),iris=$('.p-iris',K);let kO=0,hO=0,kH=1,steht=false,B=0,hoch=false,alt=-9,hell=false;const staub=$('.staub');
U.bei.push({messen(H){{const bu=$('.buehne');bu.style.removeProperty('--mehr');ex=Math.max(0,Math.ceil(text.offsetTop+text.offsetHeight+34-bu.offsetHeight));bu.style.setProperty('--mehr',ex+'px')}reise.forEach(r=>{r.o=lage(r.e);r.h=Math.max(1,r.e.offsetHeight+(r.m?r.m.offsetHeight:0)-H)});wO=lage(W);wH=W.offsetHeight;dO=lage(wandel);dH=wandel.offsetHeight;gO=lage(gruen);sH=Math.max(1,S.offsetHeight-H-ex);fx=fenster.offsetLeft;fy=fenster.offsetTop;u=$('.nische').offsetWidth/2.2;ziel=Math.max(innerWidth/2/(.452*u),H/2/(.615*u))*1.03;wAlt=-9;fw=-1;if(innerWidth!==cB||Math.abs(H-cH)>120)saee();kO=lage(K);hO=lage(hefte);kH=K.offsetHeight;B=innerWidth;steht=getComputedStyle($('.kol-halt',K)).position==='sticky';hoch=getComputedStyle(hefte).display==='flex';alt=-9},
 lauf(t,y,H){const h=y>H*.4;if(h!==hell){hell=h;staub.classList.toggle('weg',h)}
  if(!geladen&&(t>2600||y>H*.3)){geladen=1;U.lade(wb[1].e);U.lade(wb[2].e)}if(geladen<2&&y>dO-H){geladen=2;U.lade(wb[3].e)}
  // Winter wird Frühling: erst schmilzt der Schnee, dann treiben die Bäume aus, zuletzt steht man im Grünen
  const p=(y+H-dO)/(dH+H*.35),q=klemm((y+H-gO)/(H*.75)),da=y<wO+wH;
  if(da&&y!==wAlt){const a=fertig(wb[1])?glatt((p-.42)/.26):0,b=fertig(wb[2])?glatt((p-.6)/.27):0,w=fertig(wb[3])?glatt((q-.3)/.5):0;deck(wb[0],a>=1||b>=1||w>=1?0:1);deck(wb[1],b>=1||w>=1?0:a);deck(wb[2],w>=1?0:b);deck(wb[3],w);licht.style.opacity=Math.max(.62*Math.sin(Math.PI*klemm((p-.36)/.56)),.6*Math.sin(Math.PI*q)).toFixed(3);
   if(!U.still){const v=(klemm((y-wO)/Math.max(1,wH-H))*-.155*H).toFixed(1),z=reise.map(r=>((.5-klemm((y-r.o)/r.h))*.095*innerWidth).toFixed(1));wb.forEach((k,i)=>{k.i.style.transform=`translate3d(${z[i>2?1:0]||0}px,${v}px,0)`})}}
  if(U.still){wAlt=y;return}
  if(da)schnei(t,y<S.offsetHeight&&y<H*.02?0:p+q);
  // Das Fenster geht auf, der Blick zieht hinaus, das Buch schwebt ins Tal
  if(y<sH+H+ex){if(!start)start=t;offen=glatt((t-start-500)/2100);const s=klemm((y-ex)/sH),w=62*offen+glatt(s/.32)*46;
   if(w!==fw){fw=w;fl.forEach(e=>e.style.setProperty('--w',w.toFixed(2)+'deg'))}
   if(y!==wAlt){const z=glatt((s-.06)/.56),n=glatt((s-.04)/.5),k=Math.exp(Math.log(ziel)*z),dx=(innerWidth/2-fx)*n,dy=(H/2+ex-fy)*n;
    fenster.style.transform=`translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) scale(${k.toFixed(4)})`;fenster.style.visibility=z>=1?'hidden':'visible';
    const e=glatt((s-.42)/.58),r=(1+.22*glatt(s/.42))*Math.exp(Math.log(.1)*e),bx=dx+.17*u*n+innerWidth*.1*e,by=dy-.27*u*n-H*.2*e;
    mitte.style.transform=`translate3d(${bx.toFixed(1)}px,${by.toFixed(1)}px,0) scale(${r.toFixed(4)})`;koerper.parentNode.style.opacity=klemm((1-s)/.1).toFixed(2);koerper.parentNode.style.pointerEvents=s>.8?'none':'';
    const v=klemm(1-s/.2);text.style.opacity=v.toFixed(2);text.style.pointerEvents=v<.4?'none':'';text.style.transform=`translate3d(${(-(1-v)*.08*innerWidth).toFixed(1)}px,0,0)`;neben.forEach(e=>{e.style.opacity=v.toFixed(2);e.style.pointerEvents=v<.4?'none':''})}}
  wAlt=y;
  if(y===alt||y+H<kO||y>kO+kH)return;alt=y;
  const rein=klemm((y+H-kO)/H),r=glatt(rein),halt=steht?klemm((y-kO)/Math.max(1,kH-H)):0,ganz=(rein+halt)/2;
  blatt.style.clipPath=r<1?`inset(0 ${((1-r)*.05*B).toFixed(1)}px)`:'';
  titel.style.transform=`translate3d(${((1-r)*(hoch?0:.11)*B).toFixed(1)}px,0,0)`;
  akelei.style.transform=`translate3d(0,${((.62-ganz)*.3*H).toFixed(1)}px,0)`;iris.style.transform=`translate3d(0,${((.5-ganz)*-.36*H).toFixed(1)}px,0)`;
  hefte.style.setProperty('--o',glatt(steht?(rein-.45)+halt*.6:(y+H*.92-hO)/(H*.6)).toFixed(4));hefte.style.setProperty('--z',(steht?halt:klemm((y+H*.8-hO)/(H*.75))).toFixed(4))}});
U.los()})();
