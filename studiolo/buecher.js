// Bücherseite: Landschaften wandern langsam mit, das blaue Blatt der Kolumnen schiebt sich herein, die Hefte fächern sich auf
(()=>{const U=window.unter,D=document,$=(s,e=D)=>e.querySelector(s),{klemm,glatt}=U,lage=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
const W=$('.welt'),wb=['winter','dunst','gruenlicht','wald'].map(n=>({e:$('.w-'+n),i:$('.w-'+n+' img'),o:n==='winter'?1:0})),licht=$('.w-licht'),wandel=$('.wandel'),gruen=$('.l-gruen'),S=$('.w-lila'),fenster=$('.fenster'),fl=[...D.querySelectorAll('.fluegel')],text=$('.w-lila .werk-text'),mehr=$('.mehr',text),tafel=$('.l-winter .buch-text'),koerper=$('.w-lila .koerper'),wege=[...D.querySelectorAll('.zurueck,.sprung')];
const reise=[...D.querySelectorAll('.reise:not(.medien)')].map(e=>({e,m:e.nextElementSibling,o:0,h:1})); // je Buch: Texte samt Medienreihe
const gR=reise.findIndex(r=>gruen.contains(r.e));let wO=0,wH=1,ex=0,dO=0,dH=1,gO=0,sH=1,fx=0,fy=0,u=1,ziel=3,offen=0,start=0,wAlt=-9,fw=-1,geladen=0;
const buch=$('.b-liebe'),figur=(U.buehnen.find(s=>s.buch.some(b=>b.b===buch))||{buch:[]}).buch.find(b=>b.b===buch);let rz=1,gr=1,blick=false,sg=-1,sAlt=-1,wAn=-1,tS=0,vor=0,nah=1,ox=0,oy=0; // sg: geglätteter Weg des Buchs, vor: Anteil, in dem am Handy erst der Text ganz ins Bild rückt
// Einige große Flocken fallen vor dem Buch, damit es wirklich mitten im Schnee schwebt
const vorn=D.createElement('canvas'),vg=vorn.getContext('2d');vorn.className='flocken-vorn';vorn.setAttribute('aria-hidden','true');$('.buehne').append(vorn);let V=[],vB=0,vH=0,tV=0;
const saeVorn=()=>{vB=innerWidth;vH=innerHeight;const d=Math.min(devicePixelRatio||1,leistung.stufe?1:1.5),m=Math.max(1,Math.min(vB,vH)/800);vorn.width=vB*d;vorn.height=vH*d;vg.setTransform(d,0,0,d,0,0);vg.fillStyle='#fff';const n=U.still?0:[vB<861?20:38,vB<861?10:18,0][leistung.stufe];V=Array.from({length:n},()=>{const q=Math.random();return{x:Math.random()*vB,y:Math.random()*vH,r:(1.8+q*2.2)*m,v:(.06+q*.07)*m,f:Math.random()*6.3}})};
const nahschnee=t=>{const dt=Math.min(50,t-tV||16);tV=t;if(!V.length)return;vg.clearRect(0,0,vB,vH);vg.beginPath();for(const f of V){f.y+=f.v*dt;f.x+=(Math.sin(t*.0007+f.f)*.03+.014)*dt;if(f.y>vH+8){f.y=-8;f.x=Math.random()*vB}if(f.x>vB+8)f.x=-8;vg.moveTo(f.x+f.r,f.y);vg.arc(f.x,f.y,f.r,0,6.3)}vg.fill()};
const fertig=k=>k.i.complete&&k.i.naturalWidth>0;wb.forEach(k=>k.i.addEventListener('load',()=>{wAlt=-9}));
const deck=(k,o)=>{if(k.o===o)return;k.o=o;k.e.style.opacity=o.toFixed(3);k.e.style.visibility=o>.002?'visible':'hidden'};
// Schnee, der beim Scrollen zu Blütenblättern wird: Jede Flocke wächst im Fallen selbst zum Blatt (g: ihr Zeitpunkt), die übrigen schmelzen
const c=$('.flocken'),g=c.getContext('2d'),BLATT=[[250,240,232],[236,205,205],[222,180,184],[172,186,128]];let F=[],cB=0,cH=0,leer=true,tA=0;
const saee=()=>{cB=innerWidth;cH=innerHeight;const d=Math.min(devicePixelRatio||1,leistung.stufe?1:1.5);c.width=cB*d;c.height=cH*d;g.setTransform(d,0,0,d,0,0);const e=cB<861,n=[e?46:110,e?24:50,0][leistung.stufe],k=e?1:Math.max(1,Math.min(cB,cH)/850);F=Array.from({length:n},(_,i)=>({x:Math.random()*cB,y:Math.random()*cH,r:1+Math.random()*1.9,v:.03+Math.random()*.05,f:Math.random()*6.3,g:Math.random(),k,b:i%5<2?BLATT[(i/5|0)%4]:null}))};
// p: Weg durch den Übergang, 0 Schnee, 1 alles Blüte; aus: Deckkraft, bis der Text kommt
const schnei=(t,p,aus)=>{const dt=Math.min(50,t-tA||16);tA=t;if(aus<=0||!F.length){if(!leer){leer=true;g.clearRect(0,0,cB,cH)}return}leer=false;g.clearRect(0,0,cB,cH);
 for(const f of F){const m=glatt((p-f.g*.6)/.4),q=t*.0009+f.f;f.y+=f.v*dt*(1-.3*m);f.x+=(Math.sin(t*.0006+f.f)*(.02+.02*m)+.012*m)*dt;if(f.y>cH+14){f.y=-14;f.x=Math.random()*cB}if(f.x>cB+14)f.x=-14;
  const o=.95*aus*(f.b?1:1-m);if(o<=.01)continue;g.globalAlpha=o;
  if(!f.b||!m){g.fillStyle='#fff';g.beginPath();g.arc(f.x,f.y,f.r,0,6.3);g.fill();continue}
  const l=f.r*(1.3+m*2*f.k),b=f.r*(1.3+m*1.1*f.k)*(1-m*.7*(1-Math.abs(Math.cos(q)))),w=q*.5+Math.sin(q)*.5,C=Math.cos(w),S=Math.sin(w),P=(x,y)=>[f.x+x*C-y*S,f.y+x*S+y*C];
  g.fillStyle=`rgb(${f.b.map(v=>Math.round(255+(v-255)*m))})`;g.beginPath();g.moveTo(...P(-l,0));g.bezierCurveTo(...P(-l*.5,-b),...P(l*.75,-b*1.25),...P(l,0));g.bezierCurveTo(...P(l*.75,b*1.25),...P(-l*.5,b),...P(-l,0));g.fill()}};
leistung.bei.push(saee,saeVorn);
// Passt der Bestellknopf nicht mit ins erste Bild (Handy), steht er in der ersten Texttafel
// Eigener Schritt vor allen anderen, damit die Textreihe gleich mit der richtigen Höhe misst
U.bei.unshift({messen(){const bu=$('.buehne');bu.style.removeProperty('--mehr');const fehlt=m=>Math.max(0,Math.ceil(text.offsetTop+text.offsetHeight+m-bu.offsetHeight));if(mehr.parentNode!==text)text.append(mehr);ex=fehlt(28);if(ex){tafel.append(mehr);ex=fehlt(14);if(ex<40&&!U.still)ex=0}if(U.still)bu.style.setProperty('--mehr',ex+'px');vor=ex?.2:0},lauf(){}});
$('.w-lila .werk-text').addEventListener('focusin',()=>{const b=$('.buehne');b.scrollTop=0;const z=sH*vor;if(!U.still&&(scrollY>z+innerHeight*.1||vor&&scrollY<z*.9))scrollTo(0,z)});
const K=$('.kolumnen'),blatt=$('.kol-halt',K),titel=$('h2',K),hefte=$('.hefte',K),akelei=$('.p-akelei',K),iris=$('.p-iris',K);let kO=0,hO=0,kH=1,steht=false,B=0,hoch=false,alt=-9,hell=false;const staub=$('.staub');
U.bei.push({messen(H){reise.forEach(r=>{r.o=lage(r.e);r.h=Math.max(1,r.e.offsetHeight+(r.m?r.m.offsetHeight:0)-H)});wO=lage(W);wH=W.offsetHeight;dO=lage(wandel);dH=wandel.offsetHeight;gO=lage(gruen);sH=Math.max(1,S.offsetHeight-H);fx=fenster.offsetLeft;fy=fenster.offsetTop;u=$('.nische').offsetWidth/2.2;ziel=Math.max(innerWidth/2/(.452*u),H/2/(.615*u))*1.03;gr=parseFloat(getComputedStyle(buch).getPropertyValue('--g'))||1;rz=Math.min(H*.66,innerWidth*.98)/(buch.offsetHeight/gr);{const c=getComputedStyle(S);nah=+c.getPropertyValue('--nah');ox=u*c.getPropertyValue('--nx');oy=u*c.getPropertyValue('--ny')}sAlt=-1;wAlt=-9;fw=-1;if(innerWidth!==cB||Math.abs(H-cH)>120){saee();saeVorn()}kO=lage(K);hO=lage(hefte);kH=K.offsetHeight;B=innerWidth;steht=getComputedStyle($('.kol-halt',K)).position==='sticky';hoch=getComputedStyle(hefte).display==='flex';alt=-9},
 lauf(t,y,H){const h=y>ex+H*.24;if(h!==hell){hell=h;staub.classList.toggle('weg',h)}
  if(!geladen&&(t>2600||y>H*.3)){geladen=1;U.lade(wb[1].e);U.lade(wb[2].e)}if(geladen<2&&y>dO-H){geladen=2;U.lade(wb[3].e)}
  // Winter wird Frühling: Der Winter verschwimmt ins Grüne, dahinter wird der Park scharf; davor werden die Flocken zu Blütenblättern
  const p=klemm(((y+H-dO)/H-.2)/.8),q=klemm((y+H-gO)/(H*.75)),da=y<wO+wH;
  if(da&&y!==wAlt){const s=(y+H-dO)/H,a=fertig(wb[1])?glatt((s-.3)/.3):0,b=fertig(wb[2])?glatt((s-.36)/.42):0,w=fertig(wb[3])?glatt((s-.72)/.5):0;deck(wb[0],a>=1||b>=1||w>=1?0:1);deck(wb[1],b>=1||w>=1?0:a);deck(wb[2],w>=1?0:b);deck(wb[3],w);licht.style.opacity=(.16*Math.sin(Math.PI*klemm((s-.4)/1))).toFixed(3);
   if(!U.still){const v=(klemm((y-wO)/Math.max(1,wH-H))*-.155*H).toFixed(1),z=reise.map(r=>((.5-klemm((y-r.o)/r.h))*.095*innerWidth).toFixed(1));wb.forEach((k,i)=>{k.i.style.transform=`translate3d(${z[i>1?gR:0]||0}px,${v}px,0)`})}}
  if(U.still){wAlt=y;return}
  if(da)schnei(t,y<S.offsetHeight&&y<H*.02?0:p,klemm((.9-q)/.4));
  // Das Buch schwebt nah vor dem Fenster. Die Seite steht still: Das Scrollen schickt zuerst nur das Buch hinaus, der Blick folgt ihm in die Landschaft
  const o=klemm(1-y/sH/.14);if(o!==wAn){wAn=o;wege.forEach(e=>{e.style.opacity=o.toFixed(2);e.style.visibility=o?'visible':'hidden'})}
  if(y<sH+H){if(!start)start=t;const a=t-start,B=innerWidth,zs=klemm(y/sH),dt=Math.min(60,t-tS||16);tS=t;sg=sg<0||y>sH+H*.5?zs:sg+(zs-sg)*(1-Math.exp(-dt/95));if(Math.abs(zs-sg)<.0004)sg=zs;const s=sg;offen=glatt((a-150)/1500);const w=80*offen+glatt((s-vor)/.3)*28;
   if(w!==fw){fw=w;fl.forEach(e=>e.style.setProperty('--w',w.toFixed(2)+'deg'))}
   const f=klemm((s-vor)/(.68-vor)),n=glatt(f/.84),k=Math.exp(Math.log(ziel)*glatt(f)),hoch=vor?ex*glatt(s/vor):0,dx=(B/2-fx)*n,dy=-hoch*(1-n)+(H/2-fy)*n;
   if(s!==sAlt){sAlt=s;fenster.style.transform=`translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) scale(${k.toFixed(4)})`;fenster.style.visibility=f>=1?'hidden':'visible';
    const v=klemm(1-f/.26);text.style.opacity=v.toFixed(2);text.style.pointerEvents=v<.4?'none':'';text.style.transform=`translate3d(${(-(1-v)*.08*B).toFixed(1)}px,${(-hoch).toFixed(1)}px,0)`;
    vorn.style.opacity=glatt((f-.34)/.4).toFixed(3)}
   const h=glatt(s/.4),e=glatt(s/.68),z=glatt((f-.5)/.4),r=Math.exp(Math.log(nah)*(1-e)+Math.log(rz)*e)*(1-.2*Math.sin(Math.PI*klemm(s/.68))),
    bx=dx+ox*(1-h)+Math.sin(t*.00042)*.03*B*z,by=dy+oy*(1-h)+Math.sin(t*.0009)*.018*H*z;
   buch.style.transform=`translate3d(${bx.toFixed(2)}px,${by.toFixed(2)}px,0) scale3d(${(r/gr).toFixed(5)},${(r/gr).toFixed(5)},${(r/gr).toFixed(5)})`;
   if(figur)figur.schau=z*(4+26*Math.sin(t*.00055));
   const auf=z>.9&&Math.sin(t*.00055)>.45;if(auf!==blick){blick=auf;buch.classList.toggle('schau',auf)}
   if(f>.34)nahschnee(t)}
  wAlt=y;
  if(y===alt||y+H<kO||y>kO+kH)return;alt=y;
  const rein=klemm((y+H-kO)/H),r=glatt(rein),halt=steht?klemm((y-kO)/Math.max(1,kH-H)):0,ganz=(rein+halt)/2;
  blatt.style.clipPath=r<1?`inset(0 ${((1-r)*.05*B).toFixed(1)}px)`:'';
  titel.style.transform=`translate3d(${((1-r)*(hoch?0:.11)*B).toFixed(1)}px,0,0)`;
  akelei.style.transform=`translate3d(0,${((.62-ganz)*.3*H).toFixed(1)}px,0)`;iris.style.transform=`translate3d(0,${((.5-ganz)*-.36*H).toFixed(1)}px,0)`;
  hefte.style.setProperty('--o',glatt(steht?(rein-.45)+halt*.6:(y+H*.92-hO)/(H*.6)).toFixed(4));hefte.style.setProperty('--z',(steht?halt:klemm((y+H*.8-hO)/(H*.75))).toFixed(4))}});
U.los()})();
