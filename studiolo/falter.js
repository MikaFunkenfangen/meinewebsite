// Ein Schwalbenschwanz (eigene Zeichnung) flattert vor der geschlossenen Tür. Geht sie beim Scrollen auf, fliegt er hinaus in die Landschaft und verschwindet; scrollt man zurück, kommt er wieder.
// Er fliegt im selben Raum wie das Zimmer (Maße in Metern, Kamera aus zimmer.js), gezeichnet wird nur ein kleines Feld um ihn herum.
(()=>{const D=document,R=D.documentElement,T=D.querySelector('.einzug'),H=D.querySelector('.einzug-halt'),Z=D.querySelector('.zimmer');if(!T||!H||!Z||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),glatt=x=>{x=klemm(x);return x*x*(3-2*x)},sin=Math.sin,cos=Math.cos,mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],kreuz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],eins=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},plus=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k);
const FL=.068,EB=315,OX=7,OY=315,SEITE=300; // Flügellänge in Metern, Bildmaßstab der Zeichnung, Ansatzpunkt, Feldgröße
const mach=()=>{const c=D.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;left:0;top:0;pointer-events:none;will-change:transform;opacity:0;width:'+SEITE+'px;height:'+SEITE+'px';return c},C=mach(),S=mach();S.style.filter='blur(4px)';
const g=C.getContext('2d'),gs=S.getContext('2d');if(!g||!gs)return;const dpr=Math.min(2,Math.max(1,devicePixelRatio||1));C.width=C.height=SEITE*dpr;S.width=S.height=SEITE/2;Z.after(S,C);
const lade=n=>new Promise((ja,nein)=>{const b=new Image;let alt=false;b.onload=()=>ja(b);b.onerror=()=>{if(alt)return nein();alt=true;b.src='studiolo/bilder/falter-'+n+'.png'};b.src='studiolo/bilder/falter-'+n+'.avif'});
const toene=(b,f)=>{const c=D.createElement('canvas');c.width=b.naturalWidth;c.height=b.naturalHeight;const x=c.getContext('2d');x.drawImage(b,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=f;x.fillRect(0,0,c.width,c.height);return c};
let oben,unten,dunkel,leib,leibD,o=0,h=1,B=0,V=0,p=0;
// Kamera: vom Zimmer; ohne 3D-Grafik der ruhende Blick mit demselben Zoom wie das Ersatzbild
const kamera=()=>{const k=!R.classList.contains('ohne-gl')&&window.zimmer&&zimmer.kamera&&zimmer.kamera();if(k)return k;const a=B/V;return{x:-.02,y:.66,z:1.62,d:0,f:Math.max(2,a/1.5*2),a,q:1+3*Math.pow(klemm((scrollY-o)/(h*.45)),2)}};
const blick=(K,P)=>{const x=P[0]-K.x,y=P[1]-K.y,z=P[2]-K.z,c=cos(K.d),s=sin(K.d),w=s*x-c*z,m=K.f*V/2/w*(K.q||1);return{x:B/2+(c*x+s*z)*m,y:V/2-y*m,m,w}};
const irr=t=>[-.03+.25*sin(.61*t)+.09*sin(1.47*t+1),.985+.12*sin(.83*t+.6)+.045*sin(2.1*t),.28+.22*sin(.43*t+2)];
// Der Weg hinaus: Türmitte, über das Tal, dem Mond entgegen
const WEG=[[-.03,.95,.25],[-.035,.86,-.32],[.10,1.02,-1.5],[.12,1.45,-3.4],[.45,2.0,-5.6]];
const weg=q=>{const u=klemm(q)*4,i=Math.min(3,Math.floor(u)),t=u-i,P=k=>WEG[klemm(k,0,4)];return[0,1,2].map(j=>{const a=P(i-1)[j],b=P(i)[j],c=P(i+1)[j],d=P(i+2)[j];return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)})};
let pos=[-.8,1.25,.42],vel=[.2,0,0],kurs=[.7,0,-.7],ph=0,sicht=0,bank=0,uhr=0,zuletzt=0,laeuft=false,da=false;
const maleFalter=(K,F,N,Q,k,hell,phi)=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,C.width,C.height);const m=C.width/2,s=k*dpr,c=cos(K.d),d=sin(K.d),X=[c,0,d],proj=v=>[dot(v,X)*s,-v[1]*s],zurKam=[-d,0,c],F2=proj(F),n=6,seiten=[-1,1].map(s=>({s,t:dot(plus(Q.map(v=>v*s*cos(phi(0))),N,sin(phi(0))),zurKam)})).sort((a,b)=>a.t-b.t),vorn=dot(N,zurKam)>0;
 const koerper=()=>{const l=Math.hypot(...F2)||1,b=s/EB,y=[-F2[0]/EB,-F2[1]/EB],x=[-F2[1]/l*b,F2[0]/l*b];const zg=(i,a)=>{g.globalAlpha=a;g.setTransform(x[0],x[1],y[0],y[1],m-x[0]*73.5-y[0]*164.5,m-x[1]*73.5-y[1]*164.5);g.drawImage(i,0,0)};zg(leib,1);zg(leibD,klemm(1-hell*.9))};
 if(!vorn)koerper();
 for(const{s:se}of seiten){let P=[0,0,0];for(let i=0;i<n;i++){const f=phi(i),Sd=plus(Q.map(v=>v*se*cos(f)),N,sin(f)),nn=plus(N.map(v=>v*cos(f)),Q,-se*sin(f)),auf=dot(nn,zurKam),x0=i?OX+i*56:0,x1=i<n-1?OX+(i+1)*56:350,sx=proj(Sd),a=proj(P);
   const licht=klemm(hell*(.72+.42*Math.abs(dot(nn,[-.12,.45,.88])))),e=m+a[0]-(sx[0]*(OX+i*56)-F2[0]*OY)/EB,ff=m+a[1]-(sx[1]*(OX+i*56)-F2[1]*OY)/EB;g.setTransform(sx[0]/EB,sx[1]/EB,-F2[0]/EB,-F2[1]/EB,e,ff);
   const br=Math.min(350,x1+1.2)-x0,bild=auf>0?oben:unten;g.globalAlpha=1;g.drawImage(bild,x0,0,br,616,x0,0,br,616);g.globalAlpha=klemm(1-licht);g.drawImage(dunkel,x0,0,br,616,x0,0,br,616);P=plus(P,Sd,56/EB)}}
 if(vorn)koerper();g.globalAlpha=1};
const bild=jetzt=>{const dt=Math.min(.05,(jetzt-zuletzt)/1000||.016);zuletzt=jetzt;p=klemm((scrollY-o)/(h*.6));
 const q=klemm((p-.10)/.48);if(scrollY>o+h*.75&&sicht<.01||scrollY>o+h){C.style.opacity=S.style.opacity=0;sicht=0;pos=WEG[4].slice();laeuft=false;return}
 uhr+=dt;const ziel=mix(irr(uhr),weg(q),glatt(q*3.2)),alt=pos;
 // Kommt man ganz schnell zurück, während die Tür schon zu ist, fliegt er von der Seite neu herein
 if(p<.05&&pos[2]<-.25){sicht=0;pos=[-.8,1.2,.42];vel=[.2,0,0]}
 pos=mix(pos,ziel,1-Math.exp(-dt*(q>0?3.4:1.7)));const v=pos.map((x,i)=>(x-alt[i])/dt);vel=mix(vel,v,1-Math.exp(-dt*5));
 const wunsch=eins([vel[0],0,vel[2]-.10-q*.5]),vorher=Math.atan2(kurs[0],-kurs[2]);kurs=eins(mix(kurs,wunsch,1-Math.exp(-dt*3.2)));let dreh=Math.atan2(kurs[0],-kurs[2])-vorher;if(Math.abs(dreh)>3)dreh=0;bank+=(klemm(dreh/dt*.28,-.5,.5)-bank)*(1-Math.exp(-dt*4));
 // Flügelschlag mit kurzen Gleitphasen; die Flügel biegen sich zur Spitze hin nach
 const eifer=Math.max(glatt((sin(uhr*.9)+sin(uhr*2.3+1)+1.15)/.7),glatt(q*6)*.9);ph+=dt*2*Math.PI*(4.6+2.4*eifer);const phi=i=>.22+eifer*(.16+.92*sin(ph-i*.16))+.03*i*(1-eifer),neig=.80+klemm(vel[1]*.9,-.25,.3)+.05*sin(ph+1);
 const F=[kurs[0]*cos(neig),sin(neig),kurs[2]*cos(neig)],N0=[-kurs[0]*sin(neig),cos(neig),-kurs[2]*sin(neig)],Q0=kreuz(F,N0),N=plus(N0.map(x=>x*cos(bank)),Q0,sin(bank)),Q=kreuz(F,N);
 const ort=plus(pos,[0,1,0],-.0055*eifer*sin(ph)),K=kamera(),b=blick(K,ort),k=b.m*FL,draussen=glatt((-.2-pos[2])/.6),ganz=b.w>.12&&k<SEITE*.42?1:0;
 sicht+=((ganz*(1-glatt((q-.80)/.18)))-sicht)*(1-Math.exp(-dt*(q>.8?6:2.2)));C.style.opacity=sicht.toFixed(3);
 if(ganz){maleFalter(K,F,N,Q,k,.90+.10*draussen,phi);C.style.transform=`translate3d(${(b.x-SEITE/2).toFixed(1)}px,${(b.y-SEITE/2).toFixed(1)}px,0)`;
  // Schatten auf der geschlossenen Tür, vom Leuchter hinter dem Betrachter
  const L=[-.1,1.5,1.9],u=(L[2]+.32)/(L[2]-ort[2]),sp=L.map((x,i)=>x+(ort[i]-x)*u),sa=(1-glatt(p/.06))*sicht*glatt((.33-Math.abs(sp[0]+.035))/.07)*.42;S.style.opacity=sa.toFixed(3);
  if(sa>.005){const w=blick(K,sp);gs.globalCompositeOperation='copy';gs.drawImage(C,0,0,S.width,S.height);gs.globalCompositeOperation='source-in';gs.fillStyle='#0a0402';gs.fillRect(0,0,S.width,S.height);S.style.transform=`translate3d(${(w.x-SEITE/2).toFixed(1)}px,${(w.y-SEITE/2).toFixed(1)}px,0) scale(${(w.m*u/b.m).toFixed(3)})`}}
 requestAnimationFrame(bild)};
const los=()=>{if(laeuft||!da||D.hidden||scrollY>o+h*.75)return;laeuft=true;zuletzt=performance.now();requestAnimationFrame(bild)};
const mass=()=>{B=H.clientWidth;V=H.clientHeight;o=T.getBoundingClientRect().top+scrollY;h=T.offsetHeight-V;los()};
Promise.all([lade('fluegel'),lade('koerper'),window.anfang]).then(([f,k])=>{oben=f;unten=toene(f,'rgba(236,214,160,.34)');dunkel=toene(f,'rgba(26,11,4,.93)');leib=k;leibD=toene(k,'rgba(26,11,4,.93)');setTimeout(()=>{da=true;mass()},500)},()=>{});
window.leistung?leistung.vermessen(mass):addEventListener('resize',mass);addEventListener('scroll',los,{passive:true});D.addEventListener('visibilitychange',los);window.falter={ort:()=>pos,sicht:()=>sicht}})();
