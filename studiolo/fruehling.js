// Bücherseite: Der Winter verschwimmt ins Grüne, dann wächst der Frühling: Ranken steigen an den Seiten auf und schließen sich oben zum Bogen, unten treiben Tulpen aus. Dahinter wird der Park scharf.
// Gezeichnet wird immer nur, was neu dazukommt; das hält auch schwache Geräte flüssig. Blätter und Blüten: Florilegium von 1608 (bilder/kraut.avif)
(()=>{const D=document,U=window.unter,L=window.leistung,halt=D.querySelector('.welt-halt'),wandel=D.querySelector('.wandel');if(!U||!L||!halt||!wandel)return;const {still,klemm,glatt,raus}=U;
// Zwei Blätter: unten alles Fertige, darüber nur, was gerade aufgeht (wird bei jedem Bild frisch gezeichnet). Sie reichen unter den Bildrand hinaus und laufen dort weich aus
const c=D.createElement('div'),[g,g2]=[0,1].map(()=>c.appendChild(D.createElement('canvas')).getContext('2d')),UNTEN=1.26;c.className='fr-ranken';c.setAttribute('aria-hidden','true');halt.append(c);
let keim=1;const z=()=>{keim=keim*48271%2147483647;return keim/2147483647},zw=(a,b)=>a+z()*(b-a),lage=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
const TEILE={tulpe:[4,4,300,262],pfingst:[308,4,290,279],dunkel:[602,4,197,230],knospe:[803,4,114,190],boretsch:[4,287,200,190],masslieb:[208,287,128,130],stern:[340,287,146,150],rosen:[490,287,125,150],sonne:[619,287,144,150],korn:[767,287,158,160],a:[929,287,53,290],b:[4,591,63,250],c:[71,591,63,215]},
 GR={tulpe:104,pfingst:118,dunkel:78,knospe:62,boretsch:72,masslieb:50,stern:62,rosen:62,sonne:56,korn:60},KELCH={tulpe:1,pfingst:1,dunkel:1,knospe:1},FOLGE=['rosen','masslieb','boretsch','pfingst','sonne','stern','knospe','korn','rosen','dunkel'];
const bogen=new Image();let da=false,teile=null;const hole=()=>{if(bogen.src)return;bogen.onload=()=>{const f=()=>{teile=D.createElement('canvas');teile.width=bogen.naturalWidth;teile.height=bogen.naturalHeight;teile.getContext('2d').drawImage(bogen,0,0);da=true};bogen.decode?bogen.decode().then(f,f):f()};bogen.onerror=()=>{bogen.onerror=null;bogen.src='../studiolo/bilder/kraut.png'};bogen.src='../studiolo/bilder/kraut.avif'};
let W=0,H=0,u=1,S=[],p=0,rest=true,dO=0,gO=0,alt=0,op=-1,ty=-1,leer=true,wach=false;
const weich=(q,st)=>{const o=[];for(let i=0;i<q.length-1;i++){const a=q[Math.max(0,i-1)],b=q[i],e=q[i+1],f=q[Math.min(q.length-1,i+2)],n=Math.max(2,Math.round(Math.hypot(e[0]-b[0],e[1]-b[1])/st));for(let k=0;k<n;k++){const s=k/n,s2=s*s,s3=s2*s;o.push([0,1].map(m=>.5*(2*b[m]+(e[m]-a[m])*s+(2*a[m]-5*b[m]+4*e[m]-f[m])*s2+(3*b[m]-a[m]-3*e[m]+f[m])*s3)))}}o.push(q[q.length-1]);return o};
const winkel=(q,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)];return Math.atan2(b[1]-a[1],b[0]-a[0])};
const blatt=(T,i,w,l)=>T.kinder.push({i,art:'blatt',b:'abc'[Math.floor(z()*3)],x:T.q[i][0],y:T.q[i][1],w,g:l*u,p:0,d:620});
const bluete=(T,b,k,d)=>{const i=T.q.length-1;T.kinder.push({i,art:'bluete',b,x:T.q[i][0],y:T.q[i][1],w:winkel(T.q,i),g:GR[b]*u*k,p:0,d})};
// eingerollter Seitentrieb mit Blüte in der Mitte
const spirale=(P,i,s,rad,b)=>{let [x,y]=P.q[i],a=winkel(P.q,i)+s*.5;const st=3.4*u,q=[[x,y]],n=Math.round(rad*4.5/st);for(let k=0;k<n;k++){a+=s*st/(rad*(1.25-.92*k/n));x+=Math.cos(a)*st;y+=Math.sin(a)*st;q.push([x,y])}
 const T={i,art:'trieb',q,j:0,w0:3.4*u,w1:1.4*u,p:0,d:1000,kinder:[]};P.kinder.push(T);for(let k=8;k<n*.78;k+=Math.round(zw(7,11)))blatt(T,k,winkel(q,k)-s*zw(.7,1.1),zw(20,32));bluete(T,b,klemm(rad/(44*u),.7,1.15),700)};
// ein Haupttrieb; von/bis: wann er beim Wachsen dran ist
const stamm=(q,von,bis,o)=>{const P={q:weich(q,4.5*u),i:0,w0:(o.w||8)*u,w1:2*u,kinder:[],von,bis};S.push(P);const n=P.q.length,frei=(x,y)=>x>8*u&&x<W-8*u&&y>8*u;let sg=o.sg||1,nr=o.nr||0;
 if(o.ab)for(let i=Math.round(o.ab*.4);i<n-14;i+=Math.round(o.ab*zw(.85,1.15))){const [x,y]=P.q[i],w=winkel(P.q,i),rad=zw(.85,1.2)*(o.r||44)*u,ok=s=>frei(x+Math.cos(w+s*1.5)*rad*1.7,y+Math.sin(w+s*1.5)*rad*1.7);let s=sg;sg=-sg;if(!ok(s))s=-s;if(ok(s))spirale(P,i,s,rad,FOLGE[nr++%FOLGE.length])}
 for(let i=6;i<n-4;i+=Math.round(zw(7,11)))blatt(P,i,winkel(P.q,i)+(i%2?1:-1)*zw(.5,.95),zw(34,60)*(1-.3*i/n)*(o.l||1));if(o.ende)bluete(P,o.ende,o.g||1,800)};
const bau=()=>{W=halt.clientWidth;H=halt.clientHeight;const eng=W<H,d=Math.min(devicePixelRatio||1,[eng?1.75:2,1.25,1][L.stufe]),m=(q,s)=>q.map(([x,y])=>[(s?1-x:x)*W,y*H]);u=eng?klemm(Math.min(W/560,H/900),.62,1.9):klemm(Math.min(W/1240,H/800),.55,2.6);
 for(const b of[g,g2]){const e=b===g?d:Math.min(d,1.25);b.canvas.width=Math.round(W*e);b.canvas.height=Math.round(H*(b===g?UNTEN:1.04)*e);b.setTransform(e,0,0,e,0,0)}g.lineCap=g.lineJoin='round';wach=false;S=[];keim=1608;leer=true;rest=true;
 if(eng){stamm(m([[.2,1.27],[.07,.86],[.15,.68],[.06,.5],[.13,.32],[.07,.17],[.22,.075],[.44,.1]]),0,1,{ab:30,r:38,sg:1,ende:'dunkel',w:7});stamm(m([[.24,1.27],[.08,.84],[.14,.65],[.07,.46],[.14,.29],[.08,.14],[.26,.055],[.52,.065]],1),.06,1,{ab:30,r:38,sg:-1,nr:4,ende:'stern',g:.8,w:7})}
 else{stamm(m([[.13,1.27],[.05,.84],[.1,.62],[.045,.4],[.085,.2],[.19,.09],[.32,.13],[.47,.07]]),0,1,{ab:33,r:46,sg:1,ende:'dunkel'});stamm(m([[.15,1.27],[.055,.82],[.105,.58],[.05,.37],[.1,.17],[.22,.1],[.35,.12],[.485,.1]],1),.05,1,{ab:33,r:46,sg:-1,nr:4,ende:'tulpe',g:.85});
  stamm(m([[.1,1.27],[.18,.9],[.27,.95],[.37,.89]]),.15,.8,{ab:34,r:34,sg:-1,nr:2,ende:'boretsch',w:6});stamm(m([[.09,1.27],[.17,.91],[.28,.95],[.36,.9]],1),.2,.85,{ab:34,r:34,sg:1,nr:7,ende:'rosen',w:6})}
 // Tulpen und Pfingstrosen treiben unten aus dem Boden
 const n=eng?6:13;for(let i=0;i<n;i++){const x=(i+.5+zw(-.25,.25))/n,rand=Math.abs(x-.5)*2,h=(.09+.13*rand*rand+zw(0,.07))*(eng?.8:1),k=zw(-.02,.02);stamm(m([[x,1.27],[x+k,1.02-h*.5],[x+k*.4,1-h]]),.18+.5*z(),.8+.2*z(),{ende:['tulpe','knospe','pfingst','dunkel','knospe'][i%5],g:zw(.72,1),w:5,l:1.25})}};
const blass=y=>klemm((H*1.24-y)/(H*.22));
const zug=(q,a,b,T)=>{const n=q.length-1,z1=(von,f,m,plus)=>{g.strokeStyle=f;for(let i=Math.max(0,von);i<b;i+=4){const e=Math.min(b,i+4);g.globalAlpha=blass(q[i][1]);g.lineWidth=(T.w0+(T.w1-T.w0)*i/n)*m+plus;g.beginPath();g.moveTo(...q[i]);for(let k=i+1;k<=e;k++)g.lineTo(...q[k]);g.stroke()}};z1(a,'#2f3d18',1,1.6*u);z1(a-3,'#7f9446',.8,0);z1(a-3,'#b3c179',.2,0)};
const kind=(k,dt,so)=>{if(k.p>=1)return false;if(k.art!=='trieb'&&!da)return true;k.p=so?1:Math.min(1,k.p+dt/k.d);const e=raus(k.p);
 if(k.art==='trieb'){const j=Math.round(e*(k.q.length-1));if(j>k.j){zug(k.q,k.j,j,k);k.j=j}}
 else{const [sx,sy,sw,sh]=TEILE[k.b],bl=k.art==='blatt',ke=KELCH[k.b],w=bl?k.g*e*sw/sh*1.3:k.g*e,h=bl?k.g*e:w*sh/sw,G=k.p<1?g2:g;if(k.p<1)wach=true;G.save();G.globalAlpha=blass(k.y);G.translate(k.x,k.y);if(bl||ke)G.rotate(k.w+Math.PI/2);G.drawImage(teile,sx,sy,sw,sh,-w/2,bl?-h*.96:ke?-h*.94:-h/2,w,h);G.restore()}
 return k.p<1};
const geh=(M,bis,dt,so)=>{let o=false;for(const k of M){if(k.i>bis)continue;if(kind(k,dt,so))o=true;if(k.kinder&&k.j&&geh(k.kinder,k.j,dt,so))o=true}return o};
const wachse=(dt,so)=>{let o=false;if(wach){g2.clearRect(0,0,W,H*1.04);wach=false}for(const T of S){const n=T.q.length-1,j=Math.round(klemm((p-T.von)/(T.bis-T.von))*n);if(j>T.i){zug(T.q,T.i,j,T);T.i=j}if(geh(T.kinder,T.i,dt,so))o=true}leer=false;return o};
L.bei.push(()=>{if(W){bau();if(p>0)rest=wachse(0,true)}});
U.bei.push({messen(){dO=lage(wandel);gO=dO+wandel.offsetHeight;if(halt.clientWidth!==W||Math.abs(halt.clientHeight-H)>2){bau();if(p>0)rest=wachse(0,true)}},
 lauf(t,y,h){const s=(y+h-dO)/h,dt=Math.min(60,t-alt||16);alt=t;if(s>-1.5)hole();
  const o=glatt((s-.6)/.3),weg=Math.max(0,y+h-gO-.04*h),raus1=weg>h*1.3;
  if(o!==op||raus1!==(ty<0)){op=o;c.style.opacity=o.toFixed(3);c.style.visibility=o>0&&!raus1?'visible':'hidden'}
  if(raus1){ty=-1;return}
  if(weg!==ty){ty=weg;c.style.transform=`translate3d(0,${(-weg).toFixed(1)}px,0)`}
  // wieder im Winter: alles auf Anfang, damit der Frühling neu wachsen kann
  if(o<=0){if(!leer){p=0;bau()}return}
  const ziel=still?1:klemm((s-.66)/.5);if(still){if(p<1||rest){p=1;rest=wachse(0,true)}return}
  let neu=false;if(ziel>p){p=Math.min(ziel,p+dt/1150);neu=true}if(neu||rest)rest=wachse(dt,false)||p<ziel}})})();
