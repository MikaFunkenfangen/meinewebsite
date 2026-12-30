// „Über mich“: gezeichneter Kompass hinter dem Text, Pollen, Textzeilen, die beim Scrollen an ihren Platz gleiten, und Ranken wie am Rand alter Handschriften.
// Ranken: Der Stängel folgt dem Scrollen, Seitentriebe, Blätter und Blüten gehen von selbst auf. Gezeichnet wird immer nur, was neu dazukommt; das hält auch schwache Geräte flüssig.
(()=>{const D=document,U=window.unter,L=window.leistung;if(!U||!L)return;const {still,klemm,glatt,raus}=U,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)];
let keim=1;const z=()=>{keim=keim*48271%2147483647;return keim/2147483647},zw=(a,b)=>a+z()*(b-a);
const leinwand=(k,wo,vor)=>{const c=D.createElement('canvas');c.className=k;c.setAttribute('aria-hidden','true');vor?wo.prepend(c):wo.append(c);return c};
const lage=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
let W=innerWidth,H=innerHeight;

/* Kompass: Windrose einer Seekarte innen, Gradkreis außen; beide zeichnen sich beim Laden und drehen sich beim Scrollen gegeneinander */
const zirkel=[0,1].map(i=>{const c=leinwand('zirkel',D.body,true);return{c,g:c.getContext('2d'),teile:[],n:0,aussen:!i}});
const zirkelBau=()=>{const gr=Math.round(Math.min(Math.max(W,H)*1.12,1900)),d=Math.min(devicePixelRatio||1,[2000,1500,1000][L.stufe]/gr);
 zirkel.forEach(Z=>{const s=Z.aussen?gr:Math.round(gr*.7),r=s/2-2;Z.c.width=Z.c.height=Math.round(s*d);Z.c.style.width=Z.c.style.height=s+'px';Z.c.style.margin=-s/2+'px 0 0 '+-s/2+'px';Z.g.setTransform(d,0,0,d,s/2*d,s/2*d);Z.g.lineCap='round';const T=Z.teile=[];Z.n=0;
  const kreis=(x,y,R,a,w=1)=>{for(let k=0;k<24;k++)T.push([a,w,g=>g.arc(x,y,R,k*Math.PI/12,(k+1)*Math.PI/12+.01)])},strich=(x,y,X,Y,a,w=1)=>T.push([a,w,g=>{g.moveTo(x,y);g.lineTo(X,Y)}]);
  if(Z.aussen){kreis(0,0,r,.3);kreis(0,0,r*.965,.22);kreis(0,0,r*.93,.3);for(let k=0;k<360;k+=2){const a=k*Math.PI/180,b=k%30?k%10?.965:.947:.9;strich(Math.cos(a)*r,Math.sin(a)*r,Math.cos(a)*r*b,Math.sin(a)*r*b,k%10?.2:.34)}
   for(let k=0;k<12;k++){const a=k*Math.PI/6;kreis(Math.cos(a)*r*.76,Math.sin(a)*r*.76,r*.17,.13)}}
  else{const P=[];for(let k=0;k<16;k++){const a=k*Math.PI/8;P.push([Math.cos(a)*r*.98,Math.sin(a)*r*.98])}for(let k=0;k<16;k++){strich(0,0,...P[k],.26);strich(...P[k],...P[(k+5)%16],.15);strich(...P[k],...P[(k+7)%16],.13)}kreis(0,0,r*.98,.26);kreis(0,0,r*.42,.24);kreis(0,0,r*.39,.16);
   for(let k=0;k<32;k++){const a=k*Math.PI/16-Math.PI/2,l=k%8?k%4?k%2?.16:.24:.31:.38,b=k%8?k%4?.035:.045:.055;T.push([.34,1,g=>{g.moveTo(Math.cos(a)*r*l,Math.sin(a)*r*l);g.lineTo(Math.cos(a+1.2)*r*b,Math.sin(a+1.2)*r*b);g.lineTo(0,0);g.closePath()},k%4===0])}}
 })};
const zirkelMal=n=>zirkel.forEach(Z=>{const g=Z.g;for(let i=0;i<n&&Z.n<Z.teile.length;i++){const t=Z.teile[Z.n++];g.beginPath();t[2](g);if(t[3]){g.fillStyle='rgba(140,58,31,.13)';g.fill()}g.strokeStyle=`rgba(122,78,34,${t[0]})`;g.lineWidth=t[1];g.stroke()}});

/* Pollen und Flugsamen */
const pc=still?null:leinwand('pollen',D.body,true),pg=pc&&pc.getContext('2d');let pd=1,K=[],schub=0,ya=scrollY,bild=0,pt=0;
const same=D.createElement('canvas');same.width=same.height=80;{const g=same.getContext('2d');g.strokeStyle='rgba(96,70,40,.75)';g.lineWidth=1.3;g.lineCap='round';g.beginPath();for(let k=0;k<13;k++){const a=-Math.PI/2+(k-6)*.19,l=26+Math.sin(k*5)*2;g.moveTo(40,38);g.lineTo(40+Math.cos(a)*l,38+Math.sin(a)*l)}g.moveTo(40,38);g.quadraticCurveTo(42,52,40,68);g.stroke();g.fillStyle='#5c3b1c';g.beginPath();g.ellipse(40,71,2.2,5.5,0,0,7);g.fill()}
const pollenBau=()=>{if(!pc)return;pd=Math.min(devicePixelRatio||1,[2,1.25,1][L.stufe]);pc.width=W*pd;pc.height=H*pd;const n=Math.round((W<861?34:80)*[1,.6,.35][L.stufe]);K=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:Math.random()*H,s:i%7===0,r:i%7===0?17+Math.random()*17:.9+Math.random()*2.1,v:.3+Math.random()*.7,f:Math.random()*6.3,c:['#a8661f','#c08a2c','#8c3a1f','#6d7a35'][i%4]}))};
const pollen=(t,y)=>{L.takt(t);schub+=((y-ya)-schub)*.2;ya=y;if(bild++%(L.stufe+1))return;const dt=Math.min(60,t-pt||16);pt=t;const g=pg;g.setTransform(pd,0,0,pd,0,0);g.clearRect(0,0,W,H);
 for(const p of K){p.x+=(Math.sin(t*.0003*p.v+p.f)*.02+(p.s?.012:.004))*dt*p.v+U.zx*.25*p.v;p.y+=(p.s?.009:-.011)*dt*p.v-schub*(p.s?.32:.14)*p.v;const m=36;if(p.y<-m)p.y=H+m;if(p.y>H+m)p.y=-m;if(p.x>W+m)p.x=-m;if(p.x<-m)p.x=W+m;
  g.globalAlpha=.42+.34*Math.sin(t*.0012*p.v+p.f*3);if(p.s){g.save();g.translate(p.x,p.y);g.rotate(Math.sin(t*.0006*p.v+p.f)*.5+klemm(schub*.02,-.6,.6));g.drawImage(same,-p.r,-p.r,p.r*2,p.r*2);g.restore()}else{g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,6.3);g.fill()}}g.globalAlpha=1};

/* Ranken; Blätter und Blüten aus dem Florilegium von 1608 (bilder/kraut.avif) */
const TEILE={tulpe:[4,4,300,262],dunkel:[602,4,197,230],knospe:[803,4,114,190],boretsch:[4,287,200,190],masslieb:[208,287,128,130],stern:[340,287,146,150],rosen:[490,287,125,150],sonne:[619,287,144,150],korn:[767,287,158,160],a:[929,287,53,290],b:[4,591,63,250],c:[71,591,63,215]},GR={tulpe:74,dunkel:56,knospe:50,boretsch:56,masslieb:38,stern:48,rosen:48,sonne:44,korn:46},KELCH={tulpe:1,dunkel:1,knospe:1};
const BL=['rosen','stern','masslieb','boretsch','sonne','knospe','korn','dunkel'];const bogen=new Image();let da=false;bogen.onload=()=>{da=true};bogen.onerror=()=>{bogen.onerror=null;bogen.src='../studiolo/bilder/kraut.png'};bogen.src='../studiolo/bilder/kraut.avif';
const weich=(q,st)=>{const o=[];for(let i=0;i<q.length-1;i++){const a=q[Math.max(0,i-1)],b=q[i],e=q[i+1],f=q[Math.min(q.length-1,i+2)],n=Math.max(2,Math.round(Math.hypot(e[0]-b[0],e[1]-b[1])/st));for(let k=0;k<n;k++){const s=k/n,s2=s*s,s3=s2*s;o.push([0,1].map(m=>.5*(2*b[m]+(e[m]-a[m])*s+(2*a[m]-5*b[m]+4*e[m]-f[m])*s2+(3*b[m]-a[m]-3*e[m]+f[m])*s3)))}}o.push(q[q.length-1]);return o};
const R=[];
// host: Kasten, an dem die Ranke sitzt; rand: wie weit die Leinwand darüber hinausreicht; plan: legt die Stängel; ziel: wie weit sie beim Scrollen gewachsen ist
const ranke=(host,o)=>{if(!host)return;const c=leinwand('ranke',host,o.hinten);R.push({host,c,g:c.getContext('2d'),...o,w:0,h:0,p:0,S:[],oben:0,rest:true})};
const winkel=(q,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)];return Math.atan2(b[1]-a[1],b[0]-a[0])};
// Stängel aus Stützpunkten; alle paar Schritte ein eingerollter Seitentrieb mit Blüte, dazwischen Blattpaare
const staengel=(r,q,o={})=>{const u=r.u,P=weich(q,4*u),S={q:P,i:0,w0:(o.w||4.6)*u,w1:1.5*u,kinder:[],zeit:0,von:o.von||0};r.S.push(S);const n=P.length,ab=Math.round((o.ab||150)/4),frei=o.frei||(()=>1);let sg=o.sg||1,bl=o.bl||0;
 for(let i=Math.round(ab*.35);i<n-12;i+=Math.round(ab*zw(.85,1.15))){const [x,y]=P[i],w=winkel(P,i);let s=sg;sg=-sg;if(!frei(x,y,w+s*1.2))s=-s;if(frei(x,y,w+s*1.2))spirale(r,S,i,x,y,w+s*.5,s,zw(.85,1.15)*(o.r||34)*u,BL[bl++%BL.length]);else blatt(S,i,x,y,w-s*.8,zw(26,36)*u)}
 for(let i=10;i<n-4;i+=Math.round(zw(11,17))){const [x,y]=P[i],w=winkel(P,i),s=i%2?1:-1;blatt(S,i,x,y,w+s*zw(.6,1),zw(18,32)*u*(1-.35*i/n))}
 if(o.ende){const w=winkel(P,n-1);S.kinder.push({i:n-1,art:'bluete',b:o.ende,x:P[n-1][0],y:P[n-1][1],w,g:GR[o.ende]*u*1.15,p:0,d:1100})}return S};
const blatt=(S,i,x,y,w,l)=>S.kinder.push({i,art:'blatt',b:'abc'[Math.floor(z()*3)],x,y,w,g:l,p:0,d:900});
const spirale=(r,S,i,x,y,a,s,rad,b)=>{const u=r.u,st=3*u,q=[[x,y]],l=rad*4.6,n=Math.round(l/st);for(let k=0;k<n;k++){const f=k/n;a+=s*st/(rad*(1.25-.92*f));x+=Math.cos(a)*st;y+=Math.sin(a)*st;q.push([x,y])}
 const T={i,art:'trieb',q,j:0,w0:2.5*u,w1:1.1*u,p:0,d:1700,kinder:[]};S.kinder.push(T);for(let k=9;k<n*.8;k+=Math.round(zw(8,12)))blatt(T,k,...q[k],winkel(q,k)-s*zw(.7,1.1),zw(13,21)*u);T.kinder.push({i:n,art:'bluete',b,x:q[n][0],y:q[n][1],w:a,g:GR[b]*u*(rad/(34*u)),p:0,d:1000});
 // Goldpunkte an feinen Haaren, wie in Stundenbüchern
 for(let k=0;k<3;k++){const m=Math.round(n*zw(.12,.55)),w=winkel(q,m)-s*zw(1.1,1.7),h=zw(11,20)*u,[X,Y]=q[m];T.kinder.push({i:m,art:'punkt',x:X,y:Y,X:X+Math.cos(w)*h,Y:Y+Math.sin(w)*h,g:2*u,p:0,d:500})}};
const strich=(g,q,a,b,S,l)=>{const n=q.length-1,zug=(von,bis,f,m)=>{g.strokeStyle=f;for(let i=Math.max(0,von);i<bis;i+=4){const e=Math.min(bis,i+4);g.lineWidth=(S.w0+(S.w1-S.w0)*i/n)*m+(m===1?1.5:0);g.beginPath();g.moveTo(...q[i]);for(let k=i+1;k<=e;k++)g.lineTo(...q[k]);g.stroke()}};zug(a,b,'#46502a',1);zug(a-3,b,'#7f8d4c',.72)};
const kind=(g,k,dt,sofort)=>{if(k.p>=1)return false;if((k.art==='blatt'||k.art==='bluete')&&!da)return true;k.p=sofort?1:Math.min(1,k.p+dt/k.d);const e=raus(k.p);
 if(k.art==='trieb'){const j=Math.round(e*(k.q.length-1));if(j>k.j){strich(g,k.q,k.j,j,k);k.j=j}}
 else if(k.art==='punkt'){if(k.p<1)return true;g.strokeStyle='rgba(70,55,28,.8)';g.lineWidth=.8;g.beginPath();g.moveTo(k.x,k.y);g.lineTo(k.X,k.Y);g.stroke();g.fillStyle='#c0922f';g.strokeStyle='#6b4a17';g.beginPath();g.arc(k.X,k.Y,k.g,0,7);g.fill();g.stroke()}
 else{const [sx,sy,sw,sh]=TEILE[k.b];g.save();g.translate(k.x,k.y);if(k.art==='blatt'){const h=k.g*e,w=h*sw/sh*1.25;g.rotate(k.w+Math.PI/2);g.drawImage(bogen,sx,sy,sw,sh,-w/2,-h*.96,w,h)}else{const w=k.g*e,h=w*sh/sw;g.rotate(KELCH[k.b]?k.w+Math.PI/2:(k.w+(1-e)*.0));g.drawImage(bogen,sx,sy,sw,sh,-w/2,KELCH[k.b]?-h*.94:-h/2,w,h)}g.restore()}
 return k.p<1};
const wachse=(r,dt,sofort)=>{let offen=false;const g=r.g;for(const S of r.S){const n=S.q.length-1,j=Math.round(klemm((r.p-S.von)/(1-S.von))*n);if(j>S.i){strich(g,S.q,S.i,j,S);S.i=j}
  const geh=(M,bis)=>{for(const k of M){if(k.i>bis)continue;if(kind(g,k,dt,sofort))offen=true;if(k.kinder&&k.j)geh(k.kinder,k.j)}};geh(S.kinder,S.i)}return offen};
const rankeBau=r=>{const w=r.host.offsetWidth,h=r.host.offsetHeight;r.oben=lage(r.host);if(Math.abs(w-r.w)<2&&Math.abs(h-r.h)<2)return;const neu=r.w>0;r.w=w;r.h=h;const m=typeof r.rand==='function'?r.rand(w,h):r.rand,d=Math.min(devicePixelRatio||1,[2,1.4,1][L.stufe]),B=w+2*m,A=h+2*m;r.c.width=Math.round(B*d);r.c.height=Math.round(A*d);r.c.style.cssText=`left:${-m}px;top:${-m}px;width:${B}px;height:${A}px`;r.g.setTransform(d,0,0,d,m*d,m*d);r.g.lineCap=r.g.lineJoin='round';r.S=[];keim=r.keim;r.u=r.mass(w);r.plan(r,w,h);r.rest=true;if(neu){wachse(r,0,true)}};
const welle=(P,a,n)=>P.map((p,i)=>i===0||i===P.length-1?p:[p[0]+n[0]*(i%2?a:-a),p[1]+n[1]*(i%2?a:-a)]),linie=(x,y,X,Y,k)=>Array.from({length:k+1},(_,i)=>[x+(X-x)*i/k,y+(Y-y)*i/k]);
const eng=()=>W<861||H>W;

// 1. um das Porträt: zwei Triebe aus der Mitte unten
ranke($('.bildnis'),{keim:4242,rand:w=>eng()?w*.26:160,mass:w=>klemm(w/600,.52,1.25),plan(r,w,h){const e=9*r.u,a=5*r.u,aus=(x,y,t)=>{const X=x+Math.cos(t)*40*r.u,Y=y+Math.sin(t)*40*r.u;return X<-4||X>w+4||Y<-4||Y>h+4};
 const li=[[w*.505,h+e],...welle(linie(w*.4,h+e,w*.06,h+e,3),a,[0,1]),[-e,h*.93],...welle(linie(-e,h*.82,-e,h*.2,5),a,[1,0]),[-e*.4,h*.06]],re=[[w*.495,h+e],...welle(linie(w*.6,h+e,w*.94,h+e,3),a,[0,1]),[w+e,h*.93],...welle(linie(w+e,h*.8,w+e,h*.34,4),a,[1,0]),[w+e*1.4,h*.24]];
 staengel(r,li,{frei:aus,sg:-1,ende:'dunkel',r:30});staengel(r,re,{frei:aus,sg:1,bl:3,ende:'tulpe',r:30})},ziel:(r,y,t)=>glatt((t-r.start-500)/4200)});
// 2. am Rand des Papierblatts
ranke($('.blatt-papier'),{keim:1608,rand:()=>eng()?64:150,mass:()=>eng()?.56:klemm(W/1440,.75,1.4),plan(r,w,h){const e=2*r.u,a=6*r.u,aus=(x,y,t)=>{const X=x+Math.cos(t)*40*r.u,Y=y+Math.sin(t)*40*r.u;return X<6*r.u||Y>h-8*r.u};
 staengel(r,[[e+14*r.u,h-e],...welle(linie(e,h*.88,e,h*.1,6),a,[1,0]),[e+6*r.u,h*.02]],{frei:aus,sg:-1,ende:'boretsch',r:30,bl:1});staengel(r,[[e+14*r.u,h-e],...welle(linie(w*.14,h-e,w*.74,h-e,5),a,[0,1]),[w*.82,h-e*3]],{frei:aus,sg:1,ende:'rosen',r:28,bl:4})},ziel:(r,y)=>klemm((y+H*.86-r.oben)/(r.h*.95))});
// 3. Zeitstrahl: ein Stängel wächst mit dem Scrollen, an jeder Station geht eine Blüte auf
const weg=$('.zeitweg'),stationen=$$('.etappe');
ranke(weg,{keim:1512,rand:()=>120*(eng()?.62:klemm(W/1440,.8,1.5)),mass:()=>eng()?.62:klemm(W/1440,.8,1.5),plan(r,w,h){const b=parseFloat(getComputedStyle(weg).paddingLeft),x=b*.36,a=b*.1,Y=stationen.map(e=>e.offsetTop+parseFloat(getComputedStyle(e).paddingTop)+parseFloat(getComputedStyle(e.firstElementChild).fontSize)*.58);
 const q=[[x,-6]];Y.forEach((y,i)=>{q.push([x+(i%2?a:-a),y-10*r.u]);q.push([x+(i%2?-a:a),(y+(Y[i+1]||h))/2])});q.push([x,h]);const S=staengel(r,q,{ab:1e6,w:5.4,ende:'knospe'});r.Y=Y;
 Y.forEach((y,i)=>{let k=0;while(k<S.q.length-1&&S.q[k][1]<y-16*r.u)k++;const p=S.q[k],zx=b*.74,T={i:k,art:'trieb',q:weich([p,[p[0]+(zx-p[0])*.45,y+7*r.u],[zx,y]],3*r.u),j:0,w0:3.2*r.u,w1:1.8*r.u,p:0,d:900,kinder:[]},m=T.q.length-1;blatt(T,Math.round(m*.45),...T.q[Math.round(m*.45)],.9,24*r.u);T.kinder.push({i:m,art:'bluete',b:['stern','sonne','boretsch','rosen'][i%4],x:zx,y,w:0,g:52*r.u,p:0,d:900});S.kinder.push(T);
  const v=Math.min(S.q.length-1,k+Math.round((34+z()*10)));spirale(r,S,v,...S.q[v],Math.PI*.75,1,20*r.u,BL[(i*3+2)%8])})},ziel:(r,y)=>klemm((y+H*.68-r.oben)/r.h),nach(r,v){/* der Text wartet nie auf die Ranke, auch bei schnellem Scrollen */r.Y.forEach((y,i)=>{if(v*r.h>=y-20)stationen[i].classList.add('an')})}});
// 4. Schluss: zwei Triebe laufen von der Akelei nach außen
ranke($('.gruss'),{keim:1503,hinten:true,rand:24,mass:()=>eng()?.6:klemm(W/1300,.8,1.7),plan(r,w,h){const y=h*(eng()?.86:.8),a=16*r.u,m=$('.akelei').offsetWidth*(eng()?.3:.47),x=Math.min(w*.455,w/2-86*r.u);/* die äußeren Blüten bleiben ganz im Bild */for(const s of[-1,1])staengel(r,[[w/2+s*m*.8,y+12*r.u],...welle(linie(w/2+s*m,y,w/2+s*(x-w*.035),y-20*r.u,eng()?2:5),a*(eng()?.5:1),[0,1]),[w/2+s*x,y-46*r.u]],{sg:s,ende:s<0?'tulpe':'dunkel',r:eng()?26:38,ab:120,bl:s<0?0:4})},ziel:(r,y)=>klemm((y+H*.92-r.oben-r.h*.3)/(r.h*.75))});

/* Zeilen, die beim Scrollen an ihren Platz gleiten; Papierblatt; Pflanzen, die hochwachsen; Tinte */
const zuege=still?[]:$$('[data-zug]').map(e=>({e,v:+e.dataset.zug,o:0,p:-1})),wuchs=still?[]:$$('.wachs').map(e=>({e,b:e.firstElementChild,o:0,h:1,p:-1})),papier=still?null:{e:$('.blatt-papier'),o:0,p:-1};
let tinte=[];if(!still)$$('.about-p').forEach(p=>{const lauf=k=>{if(k.nodeType===3){const f=D.createDocumentFragment();k.data.split(/(\s+)/).forEach(w=>{if(/\S/.test(w)){const s=D.createElement('span');s.textContent=w;f.append(s);tinte.push({e:s,o:0,p:-1})}else f.append(w)});k.replaceWith(f)}else[...k.childNodes].forEach(lauf)};[...p.childNodes].forEach(lauf)});
const messen=()=>{const w=innerWidth,h=innerHeight,neu=w!==W||Math.abs(h-H)>130||!zirkel[0].teile.length;if(neu){W=w;H=h;zirkelBau();pollenBau();if(still)zirkelMal(1e4)}
 R.forEach(rankeBau);zuege.forEach(s=>{s.o=lage(s.e);s.p=-1});wuchs.forEach(s=>{s.o=lage(s.e);s.h=s.e.offsetHeight;s.p=-1});if(papier)papier.o=lage(papier.e);tinte.forEach(s=>{s.o=lage(s.e)+s.e.offsetLeft/W*22;s.p=-1})};
const start=performance.now();R.forEach(r=>r.start=start);let alt=start;
const lauf=(t,y)=>{const dt=Math.min(60,t-alt);alt=t;if(pc)pollen(t,y);
 if(!still){zirkelMal(4);const q=y/H;zirkel.forEach((Z,i)=>{const s=Z.aussen?-1:1;Z.c.style.transform=`translate3d(${(Math.cos(q*.9)*W*.2).toFixed(1)}px,${(Math.sin(q*.7)*H*.07).toFixed(1)}px,0) rotate(${(s*(q*17+t*.0006)).toFixed(3)}deg)`})}
 for(const s of zuege){const p=raus((y+H*.98-s.o)/(H*.52));if(p!==s.p&&(p<1||s.p<1)){s.p=p;s.e.style.transform=p<1?`translate3d(${((1-p)*s.v*W).toFixed(1)}px,0,0)`:'none';s.e.style.opacity=klemm(p*1.5).toFixed(3)}}
 for(const s of wuchs){const p=glatt((y+H*.95-s.o-s.h*.1)/(Math.min(s.h,H)*.85));if(p!==s.p){s.p=p;const k=(1-p)*s.h;s.e.style.transform=p<1?`translate3d(0,${k.toFixed(1)}px,0)`:'none';s.b.style.transform=p<1?`translate3d(0,${(-k).toFixed(1)}px,0)`:'none'}}
 if(papier){const p=raus((y+H-papier.o)/(H*.7));if(p!==papier.p){papier.p=p;papier.e.style.transform=p<1?`translate3d(${((1-p)*W*.2).toFixed(1)}px,${((1-p)*70).toFixed(1)}px,0) rotate(${((1-p)*7-.6*p).toFixed(2)}deg)`:'rotate(-.6deg)'}}
 for(const s of tinte){const p=Math.round(klemm((y+H*.84-s.o)/(H*.13))*20)/20;if(p!==s.p){s.p=p;s.e.style.opacity=p<1?.16+.84*p:''}}
 for(const r of R){if(still){if(r.rest&&da){r.p=1;wachse(r,0,true);r.rest=false}continue}const da2=y+H*1.2>r.oben&&y<r.oben+r.h+H*.4;if(!da2)continue;const v=r.ziel(r,y,t);let neu=false;if(v>r.p){r.p=Math.min(v,r.p+dt/1500*Math.max(.25,Math.min(1,(v-r.p)*5)));neu=true;r.nach&&r.nach(r,v)}if(neu||r.rest)r.rest=wachse(r,dt,false)||r.p<v}};
messen();if(still)stationen.forEach(e=>e.classList.add('an'));L.bei.push(()=>{zirkelBau();pollenBau();if(still)zirkelMal(1e4)});U.bei.push({messen,lauf});L.vermessen(messen)})();
