// Fußzeile: Aus dem großen „Funkenfangen“ wachsen Blumen, Ranken und Wurzeln. Zwei Leinwände, eine hinter und eine vor den Buchstaben: So flicht sich eine Ranke wirklich durch das Wort.
// Jeder Buchstabe leuchtet in der Farbe seiner Blüte. Blüten und Blätter: gemaltes Florilegium von 1608 (bilder/kraut.avif), derselbe Bogen wie bei „… die im Herzen wurzeln“ (ranken.js)
(()=>{const D=document,fuss=D.querySelector('.fuss'),marke=fuss&&fuss.querySelector('.fuss-marke');if(!marke)return;
const ort0=D.currentScript.src.replace(/fussranken\.js.*$/,'bilder/kraut'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,stufe=()=>(window.leistung||{}).stufe||0;
const hell=D.body.classList.contains('m-seite'),buch=D.body.classList.contains('b-seite');
fuss.classList.add('blueht');
const TEILE={tulpe:[4,4,300,262],pfingst:[308,4,290,279],dunkel:[602,4,197,230],knospe:[803,4,114,190],boretsch:[4,287,200,190],masslieb:[208,287,128,130],stern:[340,287,146,150],rosen:[490,287,125,150],sonne:[619,287,144,150],korn:[767,287,158,160],a:[929,287,53,300],b:[4,591,63,270],c:[71,591,63,240]};
const KELCH={tulpe:1,dunkel:1,knospe:1,pfingst:1},GROSS={tulpe:112,pfingst:120,dunkel:84,knospe:66,boretsch:66,masslieb:48,stern:58,rosen:58,sonne:54,korn:58};
// Farben wie aus dem Malkasten der Zeit: Krapp, Ocker, Azurit, Malachit, Siena. Danach stark mit dem Schriftton gemischt
const FARBE=hell?{pfingst:'#8d3f45',boretsch:'#345070',sonne:'#8a6420',dunkel:'#7d2a2c',korn:'#2f5561',rosen:'#8f4d2b',tulpe:'#852f36',stern:'#345070',masslieb:'#8a3a34',knospe:'#8d3f45'}
 :{pfingst:'#a65a48',boretsch:'#5f7c86',sonne:'#c08a35',dunkel:'#9c4636',korn:'#6f8468',rosen:'#b07040',tulpe:'#9f4a3b',stern:'#5f7c86',masslieb:'#a8553f',knospe:'#a65a48'};
const BLUETE=['pfingst','boretsch','sonne','dunkel','korn','rosen','tulpe','stern','masslieb','sonne','boretsch','knospe'];
// Das Wort gibt es sichtbar nur einmal, Buchstabe für Buchstabe. Für Vorleseprogramme bleibt es als Ganzes im Text
const ganz=D.createElement('span');ganz.className='fuss-ganz';
const licht=D.createElement('span');licht.className='fuss-licht';licht.setAttribute('aria-hidden','true');const text=marke.textContent.trim();
const misch=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*k+parseInt(b.substr(i,2),16)*(1-k)).toString(16).padStart(2,'0')).join('');
const B0=[...text].map((z,i)=>{const e=D.createElement('i');e.textContent=z;const f=FARBE[BLUETE[i%12]];e.style.setProperty('--t',hell?misch(f,'#1f1510',.2):misch(f,'#dcc79c',.2));licht.append(e);return e});
ganz.textContent=text;marke.textContent='';marke.append(ganz,licht);
// Einzelne Buchstaben verlieren die feinen Abstände der Schrift (Unterschneidung), hier kommen sie wieder dazu
const abstand=fs=>{const g=D.createElement('canvas').getContext('2d'),b=x=>g.measureText(x).width;g.font=getComputedStyle(marke).font;B0.forEach((e,i)=>{if(i)e.style.marginLeft=((b(text[i-1]+text[i])-b(text[i-1])-b(text[i]))/fs).toFixed(4)+'em'})};
const leinwand=k=>{const c=D.createElement('canvas');c.className='fuss-ranken '+k;c.setAttribute('aria-hidden','true');fuss.append(c);return{c,g:c.getContext('2d')}},hinten=leinwand('hinten'),vorn=leinwand('vorn');
const bogen=new Image();let da=false;const hole=()=>{if(bogen.src)return;bogen.onload=()=>{da=true;stempeln();neu=true;an()};bogen.onerror=()=>{bogen.onerror=null;bogen.src=ort0+'.png'};bogen.src=ort0+'.avif'};
let keim=1;const z=()=>{keim=keim*48271%2147483647;return keim/2147483647},zw=(a,b)=>a+z()*(b-a),klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),raus=x=>1-(1-x)*(1-x);
let W=0,H=0,oben=0,d=1,u=1,P=[],L=[],B=[],ENDE=0,t=0,los=still,lief=0,laeuft=false,neu=true,nah=false,nr=0;
const weich=q=>{const o=[];for(let i=0;i<q.length-1;i++){const a=q[Math.max(0,i-1)],b=q[i],e=q[i+1],f=q[Math.min(q.length-1,i+2)],n=Math.max(2,Math.round(Math.hypot(e[0]-b[0],e[1]-b[1])/(6*u)));for(let k=0;k<n;k++){const s=k/n,s2=s*s,s3=s2*s;o.push([0,1].map(m=>.5*(2*b[m]+(e[m]-a[m])*s+(2*a[m]-5*b[m]+4*e[m]-f[m])*s2+(3*b[m]-a[m]-3*e[m]+f[m])*s3)))}}o.push(q[q.length-1]);return o};
// art 0 Wurzel, 1 Ranke; ebene 0 hinter, 1 vor der Schrift
const biege=(T,a,b)=>{T.fl=T.s.map(v=>a+b*Math.pow(v/T.l,1.5));return T};
const trieb=(q,w0,w1,t0,dauer,art,ebene=0)=>{const n=q.length,s=[0];for(let i=1;i<n;i++)s.push(s[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const l=s[n-1]||1,N=q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(n-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],h=Math.hypot(x,y)||1;return[-y/h,x/h]}),kn=zw(0,6);
 const w=s.map(v=>{const f=v/l;return(w0+(w1-w0)*Math.pow(f,.72))*(1+(art?.05:.17)*Math.sin(v/(17*u)+kn)*(1-f))}),T={q,N,s,l,w,t0,dauer,art,ebene,kn,drin:false,fest:0};biege(T,0,0);P.push(T);return T};
const zeit=(T,f)=>T.t0+T.dauer*(1-Math.sqrt(1-f)),ort=(T,f)=>{let i=0;while(i<T.s.length-2&&T.s[i]<f*T.l)i++;const a=T.q[i],b=T.q[i+1];return{x:a[0],y:a[1],w:Math.atan2(b[1]-a[1],b[0]-a[0]),b:T.w[i],fl:T.fl[i],i}};
const bau=()=>{W=fuss.clientWidth;const fs=parseFloat(getComputedStyle(marke).fontSize);if(!W)return;abstand(fs);u=klemm(fs/84,.62,1.8);oben=buch?Math.round(64*u):0;H=fuss.clientHeight+oben;d=Math.min(devicePixelRatio||1,W<700?2:[2,1.25,1][stufe()]);
 for(const k of[hinten,vorn]){k.c.width=Math.round(W*d);k.c.height=Math.round(H*d);k.c.style.cssText=`width:${W}px;height:${H}px;top:${-oben}px`}
 // erst jetzt messen: Eine kleinere Leinwand kann am Seitenende die Seite verschieben
 const h=fuss.getBoundingClientRect(),R=e=>{const r=e.getBoundingClientRect();return{l:r.left-h.left,r:r.right-h.left,o:r.top-h.top+oben,u:r.bottom-h.top+oben}};
 const pr=D.createElement('span');pr.style.cssText='display:inline-block;width:0;height:0';licht.append(pr);const grund=pr.getBoundingClientRect().bottom-h.top+oben;pr.remove();
 const Z=B0.map(R),w={l:Z[0].l,r:Z[Z.length-1].r,o:grund-fs*.72,u:grund},m=(w.l+w.r)/2,br=w.r-w.l;
 // Textzeilen darunter bleiben frei
 const rg=D.createRange(),zeilen=[];fuss.querySelectorAll('.fuss-spruch,p').forEach(e=>{rg.selectNodeContents(e);for(const r of rg.getClientRects())if(r.width>4)zeilen.push({l:r.left-h.left,r:r.right-h.left,o:r.top-h.top+oben,u:r.bottom-h.top+oben})});
 const wortK={l:w.l,r:w.r,o:grund-fs*.74,u:grund+fs*.1},imText=(x,y,p=0)=>zeilen.some(k=>x>k.l-p-6*u&&x<k.r+p+6*u&&y>k.o-p&&y<k.u+p),imWort=(x,y,p=0)=>x>wortK.l-p&&x<wortK.r+p&&y>wortK.o-p&&y<wortK.u+p;
 keim=20260+(W<700?7:0);P=[];L=[];B=[];nr=0;const ml=w.l,mr=W-w.r,eng=ml<190*u,boe=(eng?6:12)*u;
 const blatt=(x,y,a,l,t0,e=1,fl=0)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;if(imText(X,Y,3*u)||imText((x+X)/2,(y+Y)/2,2*u))return;if(X<2+fl||X>W-2-fl||Y<3||Y>H-3)return;L.push({x,y,a,l,t0,n:'abc'[Math.floor(z()*3)],s:z()<.5?-1:1,f:zw(0,6),e,fl})};
 const frei=(x,y,r,p=.92)=>x>r*1.03+boe&&x<W-r*1.03-boe&&y>r*1.08+boe*.2&&y<H-r*1.1-boe*.2&&!imText(x,y,r)&&B.every(b=>Math.hypot(b.x-x,b.y-y)>(b.r+r)*p);
 // Wurzeln: aus dem Fuß jedes Buchstabens, außen am Text vorbei in die Tiefe
 const wurzel=(x,y,a,l,w0,t0,dauer,tiefe,fl=0)=>{const q=[[x,y]],st=10*u,n=Math.max(3,Math.round(l/st)),ziel=a;let k=0;for(let i=0;i<n;i++){k=k*.74+zw(-.34,.34)*(tiefe?.6:1);a+=k*.55+(ziel-a)*.17;let X=x+Math.cos(a)*st,Y=y+Math.sin(a)*st;
   if(imText(X,Y,9*u)){const s=x<m?1:-1;let ok=false;for(const da of[.5,.9,1.3,1.7]){const b=a+s*da;X=x+Math.cos(b)*st;Y=y+Math.sin(b)*st;if(!imText(X,Y,9*u)){a=b;ok=true;break}}if(!ok)break}
   if(Y>H-3||X<3||X>W-3)break;x=X;y=Y;q.push([x,y])}if(q.length<3)return;
  const T=biege(trieb(weich(q),w0,.95*u,t0,dauer,0),fl,Math.max(0,7*u-fl));if(tiefe<3){const v=Math.round(T.l/((tiefe?42:34)*u));for(let i=0;i<v;i++){const f=zw(.12,.86),o=ort(T,f);wurzel(o.x,o.y,o.w+(i%2?1:-1)*zw(.45,1),T.l*(1-f)*zw(.35,.6)+15*u,Math.max(.7*u,o.b*.55),zeit(T,f),dauer*.6,tiefe+1+(tiefe?1:0),o.fl);T.fest=Math.max(T.fest,f)}}};
 Z.forEach((k,i)=>{const f=(k.l+k.r)/2,s=(f-m)/(br/2),n=eng?1:2;for(let j=0;j<n;j++){const x=k.l+(k.r-k.l)*(n>1?.24+.52*j:.5),aus=Math.sign(s||1)*Math.pow(Math.abs(s),.8);wurzel(x,grund-fs*.02,Math.PI/2-aus*1.12+zw(-.12,.12),fs*(.55+Math.abs(s)*(eng?2.6:1.9))*zw(.75,1.1),(j?5.4:7.6)*u*(eng?.8:1),.05+Math.abs(s)*.25+j*.12,1.5,j?1:0)}});
 // Seitentriebe rollen sich ein wie im Rankenwerk der Renaissance, in der Mitte sitzt eine Blüte
 const rolle=(o,t0,name,sg,gr)=>{const r=GROSS[name]*u*.5*(eng?.8:1);for(const[s1,k]of[[sg,1],[-sg,1],[sg,.75],[-sg,.75],[sg,.52],[-sg,.52]]){let x=o.x,y=o.y,a=o.w+s1*.5,q=[[x,y]];const n=20,st=gr*k*u/n*3.1;for(let i=0;i<n;i++){a+=s1*(-.07+.46*Math.pow(i/n,1.35));x+=Math.cos(a)*st;y+=Math.sin(a)*st;q.push([x,y])}
   if(!frei(x,y,r)||imWort(x,y,r*.95+boe*.5)||q.slice(4).some(p=>imText(p[0],p[1],4*u)||imWort(p[0],p[1],0)||p[0]<2||p[0]>W-2||p[1]<3||p[1]>H-3))continue;const T=biege(trieb(weich(q),Math.max(2.2*u,o.b*.62),1.5*u,t0,.95,1),o.fl,Math.max(2*u,boe-o.fl)),e=ort(T,1);for(let i=0;i<3;i++){const f=.2+i*.2,p=ort(T,f);blatt(p.x,p.y,p.w-s1*zw(.5,.95),zw(24,40)*u*(k*.4+.6),zeit(T,f)+.12,1,p.fl)}
   B.push({x,y,r,fl:e.fl,n:name,t0:t0+.78,a:KELCH[name]?klemm(Math.atan2(Math.sin(a+Math.PI/2),Math.cos(a+Math.PI/2)),-.9,.9):zw(-.5,.5),f:zw(0,6)});return true}return false};
 const folge=['pfingst','korn','masslieb','tulpe','stern','sonne','dunkel','boretsch','rosen','knospe'];
 const waehle=o=>{for(let k=0;k<10;k++){const n=folge[(nr+k)%10];if(B.every(b=>b.n!==n||Math.hypot(b.x-o.x,b.y-o.y)>330*u))return n}return folge[nr%10]};
 const beranke=(T,zahl,gr)=>{biege(T,0,boe*.8);for(let i=0;i<zahl;i++){const f=.16+.76*i/Math.max(1,zahl-1),o=ort(T,f);if(rolle(o,zeit(T,f),waehle(o),i%2?1:-1,zw(gr*.8,gr*1.15)))nr++}
  const e=ort(T,.999);// Jede Ranke endet in einer Blüte: notfalls eine kleinere, ein Stück weiter vorn oder innen
  fertig:for(const g of[1,.8,.62,.5])for(const n of[waehle(e),'dunkel','rosen','masslieb','boretsch']){const r=GROSS[n]*u*.5*(eng?.76:.95)*g,x=klemm(e.x,r*1.04+boe,W-r*1.04-boe),y=Math.max(e.y,r*1.1+boe*.2);if(Math.hypot(x-e.x,y-e.y)<r*.7&&frei(x,y,r,.85)&&!imWort(x,y,r*.95)){B.push({x,y,r,fl:e.fl,n,t0:zeit(T,1)-.1,a:klemm(Math.cos(e.w)*.6,-.7,.7),f:zw(0,6)});nr++;break fertig}}
  const k=Math.round(T.l/(27*u));for(let i=1;i<k;i++){const f=i/k,p=ort(T,f);if(!imWort(p.x,p.y,2*u))blatt(p.x,p.y,p.w+(i%2?1:-1)*zw(.5,1.05),zw(36,64)*u*(eng?.75:1),zeit(T,f)+.1,1,p.fl)}};
 // zu beiden Seiten hinaus: eine Ranke steigt auf, eine zieht unten am Text vorbei
 for(const s of[-1,1]){const x0=s<0?w.l+fs*.2:w.r-fs*.16,M=s<0?ml:mr,X=f=>(s<0?w.l:w.r)+s*M*f,t0=s<0?.55:.7;
  if(eng){const T=trieb(weich([[x0,grund-3*u],[X(.3),grund+fs*.34],[X(.62),grund+fs*1.05],[X(.4),grund+fs*1.75],[X(.7),grund+(H-grund)*.62],[X(.42),H-30*u]]),5.6*u,1.8*u,t0,2.1,1);beranke(T,4,40);
   const T2=trieb(weich([[x0,grund-fs*.05],[X(.25),grund-fs*.18],[X(.62),grund-fs*.62],[X(.46),grund-fs*1.25],[X(.66),Math.max(26*u,grund-fs*1.95)]]),4.6*u,1.8*u,t0+.1,1.7,1);beranke(T2,3,34)}
  else{const T=trieb(weich([[x0,grund-3*u],[X(.06),grund+fs*.2],[X(.24),grund+fs*.02],[X(.4),grund-fs*.46],[X(.58),grund-fs*.62],[X(.74),grund-fs*.18],[X(.88),grund-fs*.5],[X(s<0?.86:.84),Math.max(50*u-oben*.0,grund-fs*1.42)]]),8.6*u,2.4*u,t0,2.4,1);beranke(T,6,72);
   const T2=trieb(weich([[x0-s*fs*.1,grund-3*u],[X(.02),grund+fs*.42],[X(.14),grund+fs*.86],[X(.32),grund+fs*.74],[X(.5),grund+fs*1.12],[X(.68),grund+fs*.8],[X(.84),grund+fs*1.18]]),7.4*u,2.2*u,t0+.15,2.2,1);beranke(T2,5,58)}}
 // Blumen wachsen oben aus den Buchstaben, abwechselnd hoch und niedrig
 const HOCH={F:.7,k:.72,f:.72,l:.72};[6,0,3,9,1,11,4,7,2,8,5,10].forEach(i=>{const k=Z[i];if(!k)return;const n=BLUETE[i],x=(k.l+k.r)/2+zw(-.06,.06)*fs,top=grund-fs*(HOCH[text[i]]||.47);for(const[hf,gf]of[[i%3===0?.95:.55,.86],[.75,.8],[.42,.74],[1.15,.74],[.3,.62]]){const r=GROSS[n]*u*.5*gf*(eng?.86:1),neig=zw(-.16,.16)*fs,X=x+neig,Y=top-fs*hf*(eng?1.25:1);
   if(Y<r*1.02||!frei(X,Y,r,.86)||Y+r*.75>top)continue;const j=KELCH[n]?r*.86:0,T=biege(trieb(weich([[x,top+fs*.2],[x-neig*.4,top-fs*.04],[x+neig*.15,(top+Y+j)/2],[X,Y+j]]),4.6*u,2.4*u,.5+i%4*.16+zw(0,.2),1.15,1),0,(eng?5:8)*u*(.6+hf*.5));
   for(let b=0;b<3;b++){const f=.36+b*.17,p=ort(T,f);blatt(p.x,p.y,p.w+(b%2?1:-1)*zw(.4,.75),zw(26,44)*u*(eng?.7:1),zeit(T,f)+.1,1,p.fl)}
   B.push({x:X,y:Y,r,fl:T.fl[T.fl.length-1],n,t0:T.t0+1,a:KELCH[n]?neig/fs*.9:zw(-.4,.4),f:zw(0,6),fuss:j,licht:i});return}});
 // Flechtranke: läuft durch das ganze Wort, abwechselnd vor und hinter den Buchstaben
 const q=[],bo=eng?4:6;for(let i=0;i<=bo*2;i++){const f=i/(bo*2);q.push([w.l-fs*.1+(br+fs*.2)*f,grund-fs*(.16+(i%2?.085:-.085)+zw(-.02,.02))])}const F=trieb(weich(q),(eng?3:3.7)*u,(eng?2:2.4)*u,.35,2.6,1);F.flecht=[];
 // Wo liegt die Ranke wirklich auf Farbe? Nur zwischen den Strichen wechselt sie die Seite, darum sieht man nie ein Ende
 const mk=D.createElement('canvas'),mg=mk.getContext('2d',{willReadFrequently:true}),mx=w.l-fs,mo=grund-fs;mk.width=Math.ceil(br+2*fs);mk.height=Math.ceil(fs*1.5);mg.font=getComputedStyle(marke).font;Z.forEach((k,i)=>mg.fillText(text[i],k.l-mx,fs));
 const px=mg.getImageData(0,0,mk.width,mk.height).data,auf=F.q.map((p,i)=>[-1,0,1].some(k=>{const X=Math.round(p[0]+F.N[i][0]*k*3*u-mx),Y=Math.round(p[1]+F.N[i][1]*k*3*u-mo);return X>=0&&Y>=0&&X<mk.width&&Y<mk.height&&px[(Y*mk.width+X)*4+3]>60}));
 const lagen=[];for(let i=0;i<auf.length;i++)if(auf[i]){const a=i;while(i<auf.length-1&&auf[i+1])i++;lagen.push([a,i])}
 lagen.forEach((k,i)=>{if(i%2)return;const v=i?lagen[i-1][1]:0,n=i<lagen.length-1?lagen[i+1][0]:auf.length-1;F.flecht.push([F.s[Math.round((v+k[0])/2)]/F.l,F.s[Math.round((k[1]+n)/2)]/F.l])});
 const nf=Math.round(F.l/(40*u));for(let i=1;i<nf;i++){const f=i/nf,p=ort(F,f),v=F.flecht.some(k=>f>k[0]&&f<k[1]);blatt(p.x,p.y,p.w+(i%2?1:-1)*zw(.5,.9),zw(15,23)*u,zeit(F,f)+.1,v?1:0)}
 ENDE=Math.max(...P.map(p=>p.t0+p.dauer),...L.map(l=>l.t0+.7),...B.map(b=>b.t0+.9));leer();grabZuletzt=-9;B0.forEach((e,i)=>{const b=B.find(b=>b.licht===i);e.ab=b?b.t0:1.4+i*.12});if(da)stempeln();neu=true;if(still)t=ENDE;an()};
// Wind: eine Böe läuft von links nach rechts durchs Bild, dazwischen wird es ruhiger. Liefert -1 bis 1
let luft=0,grab=0;const KRAFT=1.5,wind=(x,y)=>{if(still)return 0;const p=luft*.17-x/(1900*u)+.12*Math.sin(luft*.21),b=Math.pow(.5+.5*Math.sin(p*6.283),2);return KRAFT*((.2+.8*b)*(.42+.58*Math.sin(luft*1.25-x/(210*u)+y/(330*u)))-.12+.1*Math.sin(luft*2.3+x/(80*u))*b)};
// Wurzeln: ein langsames Winden, das mit dem Ort wandert; am Buchstaben ruhig, zur Spitze hin stärker
const regung=T=>{const n=T.q.length,o=new Array(n);if(T.art){for(let i=0;i<n;i++){const p=T.q[i],f=T.fl[i],g=f?wind(p[0],p[1])*f:0;o[i]=f?[p[0]+g,p[1]+Math.abs(g)*.16]:p}}
 else{const k=Math.min(1,grab/4);for(let i=0;i<n;i++){const p=T.q[i],f=T.fl[i]*k;o[i]=[p[0]+f*(Math.sin(p[1]/(30*u)-grab*.62+Math.sin(p[0]/(70*u)))-Math.sin(p[1]/(30*u)+Math.sin(p[0]/(70*u)))*.3),p[1]+f*.55*Math.sin(p[0]/(34*u)+grab*.47)]}}return o};
// Die Spitzen graben: schieben sich in Schüben vor und ziehen sich unmerklich wieder zurück, nie weiter als bis zur letzten Abzweigung
const vortrieb=T=>{if(!grab)return 1;const p=grab*.11+T.kn/6.283,h=x=>{x-=Math.floor(x);return x<.62?raus(x/.62)*.9+.1*Math.sin(x/.62*9.42)*(1-x/.62):.9*(1-(x-.62)/.38)*(1-(x-.62)/.38)},a=Math.min(1-T.fest-(T.fest?14*u/T.l:0),.42);return 1-Math.max(0,a)*Math.min(1,grab/5)*(1-klemm(h(p)))};
// Ein Trieb als sich verjüngendes Band: Umriss, Körper, Schattenseite, Lichtkante, Schraffur wie im Kupferstich. von–bis: nur ein Stück davon
const band=(T,v,von=0,bis=1)=>{const Q=still||T.flecht||!T.art&&!grab?T.q:regung(T),spitz=v>=1&&!grab,g1=Math.min(v,bis)*T.l,g0=von*T.l,sp=(T.art||!grab?46:12)*u,A=new Path2D,S=new Path2D,Li=new Path2D,Sc=new Path2D,l=[],r=[],m=[];for(let i=0;i<T.q.length&&T.s[i]<=g1;i++){if(T.s[i]<g0)continue;const b=T.w[i]*.5*(spitz||T.art&&v>=1?1:Math.min(1,(v*T.l-T.s[i])/sp+(T.art||!grab?.08:.5))),q=Q[i],n=T.N[i],o=n[0]+n[1]>0?1:-1;/* Schatten immer rechts unten */l.push([q[0]+n[0]*b*o,q[1]+n[1]*b*o]);r.push([q[0]-n[0]*b*o,q[1]-n[1]*b*o]);m.push([q[0]+n[0]*b*.1*o,q[1]+n[1]*b*.1*o]);if(b>1.5*u&&stufe()<2){Sc.moveTo(q[0]+n[0]*b*o,q[1]+n[1]*b*o);Sc.lineTo(q[0]-n[0]*b*o*(i%3?.05:.45),q[1]-n[1]*b*o*(i%3?.05:.45))}}
 if(l.length<2)return null;const lin=(p,a,c)=>a.forEach((q,k)=>k||c?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));
 // Kanten ohne Seitentausch: Umriss läuft über die feste Normale
 const e1=[],e2=[];let k=0;for(let i=0;i<T.q.length&&T.s[i]<=g1;i++){if(T.s[i]<g0)continue;const n=T.N[i],o=n[0]+n[1]>0?1:-1;e1.push(o>0?l[k]:r[k]);e2.push(o>0?r[k]:l[k]);k++}
 lin(A,e1);lin(A,e2.reverse(),1);A.closePath();lin(S,m.map((p,i)=>[(p[0]*.35+l[i][0]*.65),(p[1]*.35+l[i][1]*.65)]));lin(Li,r.map((p,i)=>[p[0]*.62+m[i][0]*.38,p[1]*.62+m[i][1]*.38]));return{A,S,Li,Sc,b:T.w[0]}};
const farben=hell?[['#4a3018','#b98d58','rgba(74,42,18,.5)','rgba(255,232,186,.7)'],['#26301a','#7f9150','rgba(34,48,20,.5)','rgba(236,240,190,.75)']]:[['#140b05','#c4955e','rgba(52,27,11,.62)','rgba(255,222,165,.75)'],['#0f150a','#86984f','rgba(26,38,15,.62)','rgba(232,240,176,.75)']];
const mal=(b,a,g,schatten)=>{const F=farben[a],dick=b.b;if(schatten&&stufe()<2){g.save();g.translate(2.6*u,4.4*u);g.fillStyle=hell?'rgba(60,40,20,.22)':'rgba(10,5,2,.42)';g.fill(b.A);g.restore()}g.lineJoin='round';g.lineWidth=a?Math.max(1,1.5*u):Math.max(.6,klemm(dick*.3,.45*u,1.5*u));g.strokeStyle=F[0];g.stroke(b.A);g.fillStyle=F[1];g.fill(b.A);g.lineWidth=Math.max(.6,dick*.34);g.strokeStyle=F[2];g.stroke(b.S);if(dick>2.4*u){g.lineWidth=Math.max(.5,.5*u);g.strokeStyle=F[0];g.globalAlpha=.4;g.stroke(b.Sc);g.globalAlpha=1}if(dick>1.6*u){g.lineWidth=Math.max(.6,dick*.12);g.strokeStyle=F[3];g.stroke(b.Li)}};
// Blüten einmal in richtiger Größe vorbereiten: Licht von links oben, Schatten rechts unten, Schlagschatten
const stempeln=()=>{for(const b of B){const q=TEILE[b.n],k=2*b.r/Math.max(q[2],q[3]),w=q[2]*k,h=q[3]*k,r=14*u,e=D.createElement('canvas');e.width=Math.ceil((w+2*r)*d);e.height=Math.ceil((h+2*r)*d);const g=e.getContext('2d');g.setTransform(d,0,0,d,0,0);g.imageSmoothingQuality='high';g.drawImage(bogen,q[0],q[1],q[2],q[3],r,r,w,h);
  g.globalCompositeOperation='multiply';g.globalAlpha=.34;g.drawImage(bogen,q[0],q[1],q[2],q[3],r,r,w,h);g.globalAlpha=1;g.globalCompositeOperation='source-atop';let f=g.createRadialGradient(r+w*.32,r+h*.26,0,r+w*.45,r+h*.42,Math.max(w,h)*.72);f.addColorStop(0,'rgba(255,248,226,.2)');f.addColorStop(.45,'rgba(255,240,210,0)');f.addColorStop(1,'rgba(28,10,18,.46)');g.fillStyle=f;g.fillRect(0,0,w+2*r,h+2*r);
  const s=D.createElement('canvas');s.width=e.width;s.height=e.height;const y=s.getContext('2d');y.shadowColor=hell?'rgba(60,38,20,.38)':'rgba(6,3,1,.5)';y.shadowBlur=7*u*d;y.shadowOffsetX=3.5*u*d;y.shadowOffsetY=6*u*d;y.drawImage(e,0,0);b.bild=s;b.w=w+2*r;b.h=h+2*r}};
const lage=(()=>{const e=D.createElement('canvas');return{e,g:e.getContext('2d'),voll:false}})();
const leer=()=>{lage.e.width=lage.e.height=1;lage.voll=false;P.forEach(T=>{T.drin=false})};
const dazu=(T,v=1)=>{const b=lage;if(!b.voll){b.e.width=hinten.c.width;b.e.height=hinten.c.height;b.g.setTransform(d,0,0,d,0,0);b.voll=true}const x=band(T,v);if(x)mal(x,0,b.g,0);T.drin=true};
// Wurzeln bewegen sich langsam: Es genügt, sie nur bei jedem dritten Bild neu zu malen
let grabZuletzt=0;const grabe=()=>{if(grab-grabZuletzt<[.09,.14,.25][stufe()])return;grabZuletzt=grab;if(lage.voll)lage.g.clearRect(0,0,W,H);for(const T of P)if(!T.art)dazu(T,vortrieb(T))};
const zeichne=()=>{const g=hinten.g,v0=vorn.g;for(const x of[g,v0]){x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H)}if(t<=0)return;
 if(grab)grabe();const w=[];for(const T of P){if(T.drin||T.art)continue;const v=raus(klemm((t-T.t0)/T.dauer));if(v>=1)dazu(T);else if(v>0)w.push([T,v])}
 if(lage.voll)g.drawImage(lage.e,0,0,W,H);for(const[T,v]of w){const b=band(T,v);if(b)mal(b,0,g,0)}
 for(const T of P)if(T.art){const v=raus(klemm((t-T.t0)/T.dauer));if(v>0){const b=band(T,v);if(b)mal(b,1,g,1)}}
 for(const T of P)if(T.flecht){const v=raus(klemm((t-T.t0)/T.dauer));for(const[a,b]of T.flecht)if(v>a){const x=band(T,v,a,b);if(x)mal(x,1,v0,0)/* ohne Schatten auf den Buchstaben */}}
 if(!da)return;const weht=still?0:1;
 for(const l of L){const x=klemm((t-l.t0)/.7);if(x<=0)continue;const k=raus(x),q=TEILE[l.n],h=l.l*k,b=h*q[2]/q[3]*1.14*(.25+.75*x),m=wind(l.x,l.y),a=l.a+(1-k)*l.s*.7+weht*Math.sin(luft*2.1+l.f)*(.035+.06*Math.abs(m))+m*.13*-Math.sin(l.a),G=l.e?v0:g;G.save();G.translate(l.x+m*l.fl,l.y+Math.abs(m*l.fl)*.16);G.rotate(a+Math.PI/2);G.scale(l.s,1);G.drawImage(bogen,q[0],q[1],q[2],q[3],-b/2,-h,b,h);G.restore()}
 for(const b of B){const x=klemm((t-b.t0)/.9);if(x<=0||!b.bild)continue;const y=1-x,k=1-y*y*y*(1-1.9*x),j=b.fuss||0,m=wind(b.x,b.y+j);v0.save();v0.translate(klemm(b.x+m*b.fl,b.r*1.03,W-b.r*1.03),b.y+j+Math.abs(m*b.fl)*.16);v0.rotate(b.a+(KELCH[b.n]?-.5*y*y:-1.5*y*y)+weht*Math.sin(luft*1.4+b.f)*.03+m*.17);v0.scale(k*(KELCH[b.n]?.45+.55*Math.min(1,x*1.5):1),k);v0.drawImage(b.bild,-b.w/2,-b.h/2-j,b.w,b.h);v0.restore()}};
// Fertig gewachsen: weiter wehen und graben, mit weniger Bildern je Sekunde; auf schwachen Geräten noch sparsamer
let zuletzt=0,kosten=0;const lauf=jetzt=>{const dt=Math.min(.05,(jetzt-lief)/1000);lief=jetzt;if(los&&da)t=klemm(t+dt,0,ENDE);const fertig=t>=ENDE&&da,s=stufe();luft+=dt;if(fertig&&!still)grab+=dt;B0.forEach(e=>{if(!e.an&&t>=e.ab){e.an=true;e.classList.add('an')}});
 const takt=Math.max(fertig?[30,38,62][s]:s?30:0,kosten*3);if(neu||t>0&&jetzt-zuletzt>=takt-4){neu=false;zuletzt=jetzt;const a=performance.now();zeichne();kosten=kosten*.9+(performance.now()-a)*.1}
 if(D.hidden||!sichtbar||still&&da){laeuft=false;return}requestAnimationFrame(lauf)};
const an=()=>{if(laeuft||!W)return;laeuft=true;lief=performance.now();requestAnimationFrame(lauf)};
let sichtbar=!('IntersectionObserver'in window);if(!sichtbar){new IntersectionObserver(E=>{nah=E[0].isIntersecting;if(nah)hole()},{rootMargin:'900px'}).observe(fuss);new IntersectionObserver(E=>{const e=E[E.length-1];sichtbar=e.isIntersecting;fuss.classList.toggle('zu-sehen',sichtbar);if(e.intersectionRatio>=.42||e.intersectionRect.height>innerHeight*.45)los=true;if(sichtbar)an()},{threshold:[0,.2,.42,.6]}).observe(fuss)}else{los=true;hole()}
D.addEventListener('visibilitychange',()=>{if(!D.hidden)an()});
let lw=0,lh=0;const pruef=()=>{if(fuss.clientWidth!==lw||Math.abs(fuss.clientHeight-lh)>1){lw=fuss.clientWidth;lh=fuss.clientHeight;bau()}};pruef();addEventListener('resize',pruef);if(window.ResizeObserver)new ResizeObserver(pruef).observe(fuss,{box:'border-box'});D.fonts&&D.fonts.ready.then(bau);window.leistung&&leistung.bei.push(bau);
})();
