// Der Schwalbenschwanz der Startseite (falter.js, dieselbe Zeichnung) besucht die Unterseiten: Er kommt, flattert, ruht manchmal kurz und verschwindet wieder.
// Bei „Grüne Seelen“ fliegt er aus dem Wald herbei und setzt sich aufs Buch, bei „Über mich“ steigt er aus der Wiese auf und zieht später an den Büchern vorbei.
(()=>{const D=document,$=s=>D.querySelector(s);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const ORT=D.currentScript.src.replace(/[^/]*$/,''),klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),glatt=x=>{x=klemm(x);return x*x*(3-2*x)},{sin,cos}=Math,mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),plus=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],kreuz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],eins=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const r=s=>{const e=typeof s==='string'?$(s):s,b=e.getBoundingClientRect();return{x:b.left,y:b.top,w:b.width,h:b.height}};
// Wegpunkte [x, y, Größe, Sekunden bis zum nächsten Punkt, sitzt]. Größe: 1 = ganz nah, klein = weit weg
const SZENEN=[
 {o:'.w-gruen.werk',a:'.w-gruen .b-seelen .deckel',schatten:0,pause:16,weg(B,V,k,s){const b=r(this.a),X=u=>b.x+b.w*u,Y=u=>b.y+b.h*u,e=Math.min(B*.93,B-k);
  return[[X(-.62),Y(.30),.16,1.5],[X(-.34),Y(.16),.42,1.3],[X(-.12),Y(.40),.85,1.2],[X(.42),Y(.52),1.12,1.2],[X(1.12),Y(.22),1.05,1.2],[X(.92),Y(-.10),.98,.9],[X(.66),Y(.012)-k*.30,.92,3.6,1],[X(.66),Y(.012)-k*.30,.92,.9,1],[X(.95),Y(-.13),.85,1.3],[(X(1)+e)/2,s.y+Math.min(V*.13,s.h*.13),.55,1.5],[e,s.y+Math.min(V*.07,s.h*.07),.26,1.2],[e+k*.3,s.y+V*.03,.13,0]]}},
 {o:'.wiese',a:'.rasen',schatten:1,pause:14,weg(B,V,k){const b=r(this.a),X=u=>b.x+b.w*u,tief=V>B?.21:0,Y=u=>b.y+Math.min(b.h,V*1.1)*(u*(1-tief)+tief);
  return[[X(.52),Y(.50),.42,1.2],[X(.40),Y(.32),.75,1.2],[X(.24),Y(.14),1,1.3],[X(.52),Y(.03),1.1,1.3],[X(.72),Y(.20),1,1.3],[X(.44),Y(.24),1.05,1.3],[X(.30),Y(.04),1,1.3],[X(.62),Y(-.05),.95,1.4],[Math.max(X(1),B)+k*2.5,Y(-.02),.9,0]]}},
 {o:'.veroeff',a:'.veroeff .mitte',schatten:1,pause:15,weg(B,V,k,s){const l=r('.veroeff .b-liebe .deckel'),g=r('.veroeff .b-seelen .deckel'),m=(l.x+l.w+g.x)/2;
  return[[-k*2.5,s.y+s.h*.24,.8,1.6],[B*.2,l.y-l.h*.16,.9,1.6],[l.x+l.w*.3,l.y-l.h*.05,1,1.3],[l.x+l.w*.8,l.y+l.h*.30,1.15,1.2],[m,l.y+l.h*.62,1.15,1.2],[g.x+g.w*.35,g.y+g.h*.78,1.1,1.3],[g.x+g.w*.75,g.y+g.h*.25,1.05,1.3],[g.x+g.w*.6,g.y-g.h*.10,.95,1.3],[B+k*2.5,g.y-g.h*.16,.9,0]]}}
].filter(s=>$(s.o)&&$(s.a));if(!SZENEN.length)return;
const EB=315,OX=7,OY=315,schwach=()=>(window.leistung||{}).stufe>0;let F0=0,dpr=1,B=0,V=0,k0=0;
const mach=z=>{const c=D.createElement('canvas');c.className='falter-besuch';c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;left:0;top:0;pointer-events:none;opacity:0;visibility:hidden;z-index:'+z;D.body.append(c);return c},S=mach(38),C=mach(39),g=C.getContext('2d'),gs=S.getContext('2d');if(!g||!gs)return;S.style.filter='blur(5px)';
const mass=()=>{const b=D.documentElement.clientWidth,v=innerHeight;if(b===B&&v===V)return;B=b;V=v;k0=klemm(16+B*.024,28,80);F0=Math.ceil(k0*5.4);dpr=schwach()?1:Math.min(2,Math.max(1,devicePixelRatio||1));C.width=C.height=F0*dpr;S.width=S.height=F0/2;for(const c of[C,S])c.style.width=c.style.height=F0+'px'};
const lade=n=>new Promise((ja,nein)=>{const b=new Image;let alt=false;b.onload=()=>ja(b);b.onerror=()=>{if(alt)return nein();alt=true;b.src=ORT+'bilder/falter-'+n+'.png'};b.src=ORT+'bilder/falter-'+n+'.avif'}),toene=(b,f)=>{const c=D.createElement('canvas');c.width=b.naturalWidth;c.height=b.naturalHeight;const x=c.getContext('2d');x.drawImage(b,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=f;x.fillRect(0,0,c.width,c.height);return c};
let oben,unten,dunkel,leib,geholt=false,da=false;const hol=()=>{if(geholt)return;geholt=true;Promise.all([lade('fluegel'),lade('koerper')]).then(([f,k])=>{oben=f;unten=toene(f,'rgba(236,214,160,.34)');dunkel=toene(f,'rgba(26,11,4,.93)');leib=k;da=true;los()},()=>{})};
// Der Betrachter schaut leicht von oben auf ihn, damit man die Flügel sieht
const NEIGE=.62,ce=cos(NEIGE),se=sin(NEIGE),sicht3=v=>[v[0],v[1]*ce-v[2]*se,v[1]*se+v[2]*ce];
const male=(F,N,Q,k,phi)=>{[F,N,Q]=[F,N,Q].map(sicht3);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,C.width,C.height);const m=C.width/2,s=k*dpr,proj=v=>[v[0]*s,-v[1]*s],f2=proj(F),n=6,seiten=[-1,1].map(s=>({s,t:plus(Q.map(v=>v*s*cos(phi(0))),N,sin(phi(0)))[2]})).sort((a,b)=>a.t-b.t),vorn=N[2]>0;
 const koerper=()=>{const l=Math.hypot(...f2)||1,b=s/EB,y=[-f2[0]/EB,-f2[1]/EB],x=[-f2[1]/l*b,f2[0]/l*b];g.globalAlpha=1;g.setTransform(x[0],x[1],y[0],y[1],m-x[0]*73.5-y[0]*164.5,m-x[1]*73.5-y[1]*164.5);g.drawImage(leib,0,0)};
 if(!vorn)koerper();
 for(const{s:u}of seiten){let P=[0,0,0];for(let i=0;i<n;i++){const f=phi(i),R=plus(Q.map(v=>v*u*cos(f)),N,sin(f)),nn=plus(N.map(v=>v*cos(f)),Q,-u*sin(f)),x0=i?OX+i*56:0,x1=i<n-1?OX+(i+1)*56:350,sx=proj(R),a=proj(P),licht=klemm(.74+.36*Math.abs(dot(nn,[-.35,.62,.70]))),br=Math.min(350,x1+1.2)-x0;
   g.setTransform(sx[0]/EB,sx[1]/EB,-f2[0]/EB,-f2[1]/EB,m+a[0]-(sx[0]*(OX+i*56)-f2[0]*OY)/EB,m+a[1]-(sx[1]*(OX+i*56)-f2[1]*OY)/EB);g.globalAlpha=1;g.drawImage(nn[2]>0?oben:unten,x0,0,br,616,x0,0,br,616);g.globalAlpha=klemm(1-licht);g.drawImage(dunkel,x0,0,br,616,x0,0,br,616);P=plus(P,R,56/EB)}}
 if(vorn)koerper();g.globalAlpha=1};
// Weicher Weg durch alle Punkte
const auf=(P,t)=>{let i=0;while(i<P.length-2&&t>P[i][3]){t-=P[i][3];i++}const u=klemm(t/(P[i][3]||1)),h=j=>P[klemm(j,0,P.length-1)],a=h(i-1),b=h(i),c=h(i+1),d=h(i+2),fest=b[4]&&c[4];return{p:[0,1,2].map(j=>fest?b[j]:.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u*u*u)),sitz:fest?1:c[4]&&!b[4]?glatt((u-.55)/.45):b[4]?1-glatt(u/.25):0}};
let Z=null,dauer=0,pos=null,vel=[0,0,0],kurs=[1,0,0],ph=0,bank=0,uhr=0,zuletzt=0,laeuft=false,seit=0,wartet=null;
const aus=()=>{Z=null;for(const c of[C,S]){c.style.opacity=0;c.style.visibility='hidden'}};
const imBlick=s=>{const b=r(s.a),m=b.y+Math.min(b.h,V)*.45;return m>V*.16&&m<V*.80};
const beginne=s=>{const o=r(s.o),P=s.weg(B,V,k0,o);Z=s;dauer=P.reduce((a,p)=>a+p[3],0);pos=[P[0][0]-o.x,P[0][1]-o.y,P[0][2]];vel=[0,0,0];kurs=eins([P[1][0]-P[0][0],0,-60]);bank=0;C.style.visibility='visible';S.style.visibility=s.schatten&&!schwach()?'visible':'hidden'};
const flug=t=>{const dt=klemm((t-zuletzt)/1000,.004,.05);zuletzt=t;uhr+=dt;const o=r(Z.o),P=Z.weg(B,V,k0,o),T=Z.zeit=(Z.zeit||0)+dt;
 if(T>dauer+.4||o.y>V*1.2||o.y+o.h<-V*.2){Z.zeit=0;Z.frei=t+Z.pause*1000;aus();return}
 const w=auf(P,T),z=w.p,frei=1-w.sitz,kz=k0*z[2],irr=[(.34*sin(uhr*2.1)+.2*sin(uhr*4.7+1))*kz*frei,(.42*sin(uhr*2.9+.6)+.22*sin(uhr*5.9))*kz*frei],ziel=[z[0]-o.x+irr[0],z[1]-o.y+irr[1],z[2]],alt=pos;
 pos=mix(pos,ziel,1-Math.exp(-dt*(4.2+5*w.sitz)));const v=pos.map((x,i)=>(x-alt[i])/dt);vel=mix(vel,v,1-Math.exp(-dt*5));
 // Flugrichtung: seitlich aus der Bewegung, nach vorn oder hinten aus dem Größerwerden; ruhend schaut er ruhig schräg vom Betrachter weg
 const wunsch=eins(mix([vel[0]/k0,0,vel[2]*5-.75],[.45,0,-.9],w.sitz)),vorher=Math.atan2(kurs[0],-kurs[2]);kurs=eins(mix(kurs,wunsch,1-Math.exp(-dt*3.4)));let dreh=Math.atan2(kurs[0],-kurs[2])-vorher;if(Math.abs(dreh)>3)dreh=0;bank+=(klemm(dreh/dt*.26,-.5,.5)*frei-bank)*(1-Math.exp(-dt*4));
 const eifer=Math.max(glatt((sin(uhr*.9)+sin(uhr*2.3+1)+1.35)/.7),glatt(vel[1]/k0*-.8))*frei;ph+=dt*2*Math.PI*(4.6+2.4*eifer);
 const atem=.78+.50*sin(uhr*2.1),phi=i=>(.22+eifer*(.16+.92*sin(ph-i*.16))+.03*i*(1-eifer))*frei+atem*w.sitz,neig=(.52+klemm(-vel[1]/k0*.12,-.25,.3)+.05*sin(ph+1))*frei+.42*w.sitz;
 const F=[kurs[0]*cos(neig),sin(neig),kurs[2]*cos(neig)],N0=[-kurs[0]*sin(neig),cos(neig),-kurs[2]*sin(neig)],Q0=kreuz(F,N0),N=plus(N0.map(x=>x*cos(bank)),Q0,sin(bank)),k=k0*pos[2],x=pos[0]+o.x,y=pos[1]+o.y+eifer*sin(ph)*k*.09;
 const da=glatt(T/.9)*glatt((dauer+.3-T)/1);male(F,N,kreuz(F,N),k,phi);C.style.opacity=da.toFixed(3);C.style.transform=`translate3d(${(x-F0/2).toFixed(1)}px,${(y-F0/2).toFixed(1)}px,0)`;
 if(Z.schatten&&!schwach()){gs.globalCompositeOperation='copy';gs.drawImage(C,0,0,S.width,S.height);gs.globalCompositeOperation='source-in';gs.fillStyle='#3a2412';gs.fillRect(0,0,S.width,S.height);S.style.opacity=(da*.17).toFixed(3);S.style.transform=`translate3d(${(x-F0/2+k*.5).toFixed(1)}px,${(y-F0/2+k*.95).toFixed(1)}px,0)`}};
const bild=t=>{laeuft=false;if(D.hidden)return;if(Z){flug(t);laeuft=true;requestAnimationFrame(bild);if(!Z)pruef()}};
const los=()=>{if(!laeuft&&Z&&!D.hidden){laeuft=true;zuletzt=performance.now();requestAnimationFrame(bild)}};
// Kommt eine der Stellen zur Ruhe ins Bild, fliegt er los; bleibt man dort, kommt er nach einer Pause wieder
const pruef=()=>{if(D.hidden||Z||D.documentElement.classList.contains('menue-offen'))return;const t=performance.now(),s=SZENEN.find(imBlick);if(!s){seit=0;wartet=null;return}hol();if(wartet!==s){wartet=s;seit=t}if(da&&t-seit>900&&t>(s.frei||0)){s.zeit=0;beginne(s);los()}};
mass();addEventListener('resize',mass);setInterval(pruef,350);D.addEventListener('visibilitychange',los);
window.falterBesuch={szenen:SZENEN,jetzt:()=>Z&&[Z.o,+(Z.zeit||0).toFixed(1),+dauer.toFixed(1)]}})();
