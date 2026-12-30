// Der Vogel aus Bruegels Winterbild wird lebendig: Er löst sich aus dem Gemälde, fliegt davon, kehrt zurück und ist wieder gemalt.
// l-vogel: links der ganze Vogel, rechts nur Leib und Schwanz; l-vogel-grund: der Himmel, der hinter ihm zum Vorschein kommt.
(()=>{const U=window.unter,D=document,bild=D.querySelector('.w-winter'),i=D.querySelector('.w-winter img'),halt=D.querySelector('.welt-halt');if(!i||U.still)return;
const {klemm,glatt}=U,N=340,LX=205,LY=168,G=400,neu=k=>{const c=D.createElement('canvas');c.className=k;c.setAttribute('aria-hidden','true');bild.append(c);return c},grund=neu('vogel-grund'),c=neu('vogel'),g=c.getContext('2d');
let V=null,W=null,geholt=false,k=0,rx=0,ry=0,gx=0,gy=0,B=1,H=1,q=1,sig='',sAlt='',steht=false,phase='sitzt',t0=0,ab=0,schlag=0,tA=0,runde=0,hin=[],her=[];
const lade=(n,f)=>{const b=new Image();b.decoding='async';b.onload=()=>f(b);b.onerror=()=>{b.onerror=null;b.src='../studiolo/bilder/'+n+'.png'};b.src='../studiolo/bilder/'+n+'.avif'};
// Wo der Vogel im gerade gezeigten Bildausschnitt sitzt (Quer- und Hochformat sind verschiedene Ausschnitte)
const ort=()=>{const nw=i.naturalWidth,nh=i.naturalHeight;if(!nw)return false;const bw=i.offsetWidth,bh=i.offsetHeight,s=Math.max(bw/nw,bh/nh),[px,py]=getComputedStyle(i).objectPosition.split(' ').map(v=>parseFloat(v)/100),hoch=nw<nh,e=hoch?nw/1296:nw/2880;
 k=s*e*(hoch?.682:1);gx=i.offsetLeft+(bw-nw*s)*px+(hoch?173:1215)*e*s;gy=i.offsetTop+(bh-nh*s)*py+(hoch?244.5:390)*e*s;
 q=Math.min(1.6,k*1.35*Math.min(2,devicePixelRatio||1));c.width=c.height=Math.ceil(G*q);c.style.width=c.style.height=G+'px';grund.style.width=grund.style.height=N*k+'px';sig=sAlt='';return true};
// Ein Flügel aus schmalen Streifen: Jeder folgt dem vorigen, die Spitze schwingt nach
const fluegel=(oben,a,p)=>{const y0=oben?LY-4:LY+4,y1=oben?44:296,h=leistung.stufe>1?4:2,n=Math.ceil(Math.abs(y1-y0)/h),r=oben?-1:1;let Y=0,Z=0;
 for(let j=0;j<n;j++){const u=j/n,w=a*1.3*(Math.sin(p)*(.55+u*.25)+Math.sin(p-1.15)*u*.75)+a*.12,dy=Math.cos(w)*h,dz=Math.sin(w)*h,Y2=Y+dy,Z2=Z+dz,v=1+Z/N*.5,s=oben?y0-(j+1)*h:y0+j*h;
  let o=y0+r*Y-Z*.42,e=y0+r*Y2-Z2*.42;if(o>e)[o,e]=[e,o];const x=oben?183:174,b=oben?53:56;
  g.drawImage(V,x,s,b,h,LX+(x-LX)*v-Z*.1,o-.35,b*v,Math.max(.5,e-o)+.7);Y=Y2;Z=Z2}};
const male=(a,p)=>{g.setTransform(q,0,0,q,(G/2-LX)*q,(G/2-LY)*q);g.clearRect(LX-G/2,LY-G/2,G,G);if(a<.004){g.drawImage(V,0,0,N,N,0,0,N,N);return}
 fluegel(true,a,p);fluegel(false,a,p);g.drawImage(V,N,0,N,N,0,0,N,N)};
// Weicher Weg durch mehrere Punkte [x,y,Größe]
const weg=(P,t)=>{const n=P.length-1,f=klemm(t)*n,j=Math.min(n-1,Math.floor(f)),u=f-j,a=P[Math.max(0,j-1)],b=P[j],d=P[j+1],e=P[Math.min(n,j+2)];return b.map((_,m)=>.5*(2*b[m]+(d[m]-a[m])*u+(2*a[m]-5*b[m]+4*d[m]-e[m])*u*u+(3*b[m]-a[m]-3*d[m]+e[m])*u*u*u))};
const los=t=>{const z=[0,.025,-.015][runde++%3]*H,R=[rx,ry,1],s=B*1.02+G*k*.7;phase='hin';t0=t;
 hin=[R,[rx+(s-rx)*.2,ry-H*.05,1.06],[rx+(s-rx)*.48,H*.075+z,1.15],[rx+(s-rx)*.76,H*.085+z,1.25],[s,H*.05,1.35]];
 her=[[-G*k*.6,H*.05+z,.72],[rx*.3,H*.07+z,.8],[rx*.68,H*.09+z,.9],[rx-B*.035,ry-H*.035,.98],R]};
U.bei.push({messen(){if(B!==halt.clientWidth){phase='sitzt';ab=0}B=halt.clientWidth;H=halt.clientHeight;ort()},
 lauf(t,y,h){if(!geholt){if(t>3200||y>h*.3){geholt=true;lade('l-vogel-grund',b=>{W=b});lade('l-vogel',b=>{V=b})}return}
  if(!V||!W||!i.complete||!i.naturalWidth)return;if(!k&&!ort())return;
  if(!steht){steht=true;grund.width=grund.height=N;grund.getContext('2d').drawImage(W,0,0);i.addEventListener('load',ort);c.style.visibility=grund.style.visibility='visible'}
  const dt=Math.min(50,t-tA||16);tA=t;if(bild.style.opacity==='0'){if(phase!=='sitzt'){phase='sitzt';sig=''}ab=0;return}
  // Das Gemälde wandert beim Scrollen: Himmelsflicken und Ruheplatz wandern mit
  const T=i.style.transform,m=/\(([-\d.]+)px, ?([-\d.]+)px/.exec(T)||[0,0,0],X=gx+ +m[1],Y=gy+ +m[2];if(T!==sAlt){sAlt=T;grund.style.transform=`translate3d(${X}px,${Y}px,0)`}
  rx=X+LX*k;ry=Y+LY*k;
  let x=rx,z=ry,s=1,dreh=0,a=0;
  if(phase==='sitzt'){if(y>h*.95){if(!ab)ab=t+1100;if(t>ab){phase='regt';t0=t;schlag=0}}else ab=0}
  if(phase==='regt'){const u=(t-t0)/900;a=glatt(u)*.75;schlag+=dt*.0125;z-=Math.sin(Math.PI*klemm(u))*3*k;if(u>=1)los(t)}
  if(phase==='hin'||phase==='her'){const raus=phase==='hin',L=raus?hin:her,dauer=raus?3300*(.75+.25*klemm(B/1500)):4300*(.55+.45*klemm(rx/800)),u=(t-t0)/dauer,w=v=>raus?Math.pow(klemm(v),1.55):1-Math.pow(1-klemm(v),1.7);
   L[raus?0:L.length-1]=[rx,ry,1];
   const P=weg(L,w(u)),Q=weg(L,w(u)+.012),R=weg(L,w(u)-.012);[x,z,s]=P;
   const ziel=klemm(Math.atan2(Q[1]-R[1],Q[0]-R[0])-.3,-.75,.35);dreh=ziel*(raus?glatt(u/.25):glatt((1-u)/.3));
   // Kräftig hinaus, dann Gleiten; bei der Rückkehr gleitend heran, kurz vor dem Ziel noch ein paar Schläge
   const kraft=raus?.92-.5*glatt((u-.6)/.25):.2+.55*Math.max(1-glatt(u/.3),Math.sin(Math.PI*klemm((u-.55)/.4)));a=kraft*(raus?1:glatt((1-u)/.12));schlag+=dt*(raus?.0205-.004*u:.0165);z-=Math.cos(schlag)*a*5*k;
   if(u>=1){if(raus){phase='fort';t0=t}else{phase='sitzt';ab=t+6500;a=0;dreh=0;x=rx;z=ry;s=1}}}
  if(phase==='fort'){x=-9999;if(t-t0>1900){phase='her';t0=t}}
  const n=a?schlag.toFixed(3)+a.toFixed(3):'ruht';if(n!==sig&&phase!=='fort'){sig=n;male(a,schlag)}
  const f=k*s;c.style.transform=`translate3d(${(x-G/2*f).toFixed(2)}px,${(z-G/2*f).toFixed(2)}px,0) scale(${f.toFixed(5)}) translate(${G/2}px,${G/2}px) rotate(${dreh.toFixed(4)}rad) translate(${-G/2}px,${-G/2}px)`}});
})();
