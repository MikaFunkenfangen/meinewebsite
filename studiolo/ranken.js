// „… die im Herzen wurzeln.“ Sobald das letzte Wort erscheint, treiben seine Buchstaben Wurzeln, Ranken legen sich um den Satz, Blätter und Blüten gehen auf.
// Gezeichnet wird auf eine Leinwand hinter dem Satz. Blüten und Blätter: gemaltes Florilegium von 1608 (bilder/kraut.avif, ein Bogen mit allen Teilen).
(()=>{const D=document,satz=D.querySelector('.satz'),halt=D.querySelector('.einzug-halt');if(!satz||!halt)return;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,stufe=()=>(window.leistung||{}).stufe||0;
if(!still)D.querySelector('.einzug').style.height='calc(var(--svh)*400)'; // etwas mehr Weg, damit man das Wachsen in Ruhe sieht
const c=D.createElement('canvas'),g=c.getContext('2d');c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;top:0;left:0;pointer-events:none;visibility:hidden';still?satz.after(c):satz.before(c); // im ruhigen Modus hat der Satz ein eigenes Bild, die Ranken liegen darüber
const TEILE={tulpe:[4,4,300,262],pfingst:[308,4,290,279],dunkel:[602,4,197,230],knospe:[803,4,114,190],boretsch:[4,287,200,190],masslieb:[208,287,128,130],stern:[340,287,146,150],rosen:[490,287,125,150],sonne:[619,287,144,150],korn:[767,287,158,160],
 a:[929,287,53,300],b:[4,591,63,270],c:[71,591,63,240]};
const KELCH={tulpe:1,dunkel:1,knospe:1,pfingst:1},GROSS={tulpe:112,pfingst:124,dunkel:84,knospe:72,boretsch:66,masslieb:46,stern:56,rosen:58,sonne:50,korn:54};
const bogen=new Image();let da=false;const hole=()=>{if(bogen.src)return;bogen.onload=()=>{da=neu=true;an()};bogen.onerror=()=>{bogen.onerror=null;bogen.src='studiolo/bilder/kraut.png'};bogen.src='studiolo/bilder/kraut.avif'};
let keim=1;const z=()=>{keim=keim*48271%2147483647;return keim/2147483647},zw=(a,b)=>a+z()*(b-a);
const klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),raus=x=>1-(1-x)*(1-x);
let W=0,H=0,d=1,u=1,P=[],L=[],B=[],ENDE=0,t=0,wort=null,lief=0,laeuft=false;
// Weg durch Stützpunkte legen (Catmull-Rom) und gleichmäßig abtasten
const weich=q=>{const o=[];for(let i=0;i<q.length-1;i++){const a=q[Math.max(0,i-1)],b=q[i],e=q[i+1],f=q[Math.min(q.length-1,i+2)],n=Math.max(2,Math.round(Math.hypot(e[0]-b[0],e[1]-b[1])/(7*u)));for(let k=0;k<n;k++){const s=k/n,s2=s*s,s3=s2*s;o.push([0,1].map(m=>.5*(2*b[m]+(e[m]-a[m])*s+(2*a[m]-5*b[m]+4*e[m]-f[m])*s2+(3*b[m]-a[m]-3*e[m]+f[m])*s3)))}}o.push(q[q.length-1]);return o};
const trieb=(q,w0,w1,t0,dauer,art)=>{const n=q.length,s=[0];for(let i=1;i<n;i++)s.push(s[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const l=s[n-1]||1;
 const N=q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(n-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],h=Math.hypot(x,y)||1;return[-y/h,x/h]}),knoten=zw(0,6);
 const w=s.map(v=>{const f=v/l;return(w0+(w1-w0)*Math.pow(f,.72))*(1+(art?.05:.16)*Math.sin(v/(17*u)+knoten)*(1-f))});const T={q,N,s,l,w,t0,dauer,art,fertig:null};P.push(T);return T};
const zeit=(T,f)=>T.t0+T.dauer*(1-Math.sqrt(1-f)),ort=(T,f)=>{let i=0;while(i<T.s.length-2&&T.s[i]<f*T.l)i++;const a=T.q[i],b=T.q[i+1];return{x:a[0],y:a[1],w:Math.atan2(b[1]-a[1],b[0]-a[0]),b:T.w[i]}};
const bau=()=>{W=halt.clientWidth;H=halt.clientHeight;const W1=satz.querySelectorAll('.w');wort=W1[W1.length-1];if(!wort||!W)return;d=Math.min(devicePixelRatio||1,[2,1.25,1][stufe()]);c.width=Math.round(W*d);c.height=Math.round(H*d);c.style.width=W+'px';c.style.height=H+'px';
 const h=halt.getBoundingClientRect(),R=e=>{const r=e.getBoundingClientRect();return{l:r.left-h.left,r:r.right-h.left,o:r.top-h.top,u:r.bottom-h.top}};const pr=D.createElement('span');pr.style.cssText='display:inline-block;width:0;height:0';wort.append(pr);const w=R(wort),fs=parseFloat(getComputedStyle(satz).fontSize),tiefer=w.u-(pr.getBoundingClientRect().bottom-h.top);pr.remove();
 const T={l:1e9,r:-1e9,o:1e9,u:-1e9};W1.forEach(e=>{const r=R(e);T.l=Math.min(T.l,r.l);T.r=Math.max(T.r,r.r);T.o=Math.min(T.o,r.o);T.u=Math.max(T.u,r.u)});
 const hoch=satz.offsetHeight,sicht=Math.min(H,innerHeight*1.02),eng=W<861||sicht>W;u=klemm(Math.min(W/(eng?560:1180),sicht/(eng?900:820)),.6,2.4);keim=eng?90210:4711;P=[];L=[];B=[];const wh=fs;w.u-=tiefer;T.u-=tiefer;T.o=T.o+(w.u+tiefer-w.o)-tiefer-fs*.76;const fuss=w.u-fs*.03,mitte=(w.l+w.r)/2,tief=Math.min(H,T.u+sicht*.46);
 const imText=(x,y,p=0)=>x>T.l-p&&x<T.r+p&&y>T.o-p*.9&&y<T.u+p*.6;
 // Wurzeln: aus jedem Buchstaben eine, mit Seitenwurzeln und feinen Haaren
 const wurzel=(x,y,a,l,w0,t0,dauer,tiefe)=>{const q=[[x,y]],st=13*u,n=Math.max(3,Math.round(l/st)),ziel=a;let k=0;for(let i=0;i<n;i++){k=k*.74+zw(-.34,.34);a+=k*.55+(ziel-a)*.17;x+=Math.cos(a)*st;y+=Math.sin(a)*st;q.push([x,y])}
  const T1=trieb(weich(q),w0,.5*u,t0,dauer,0);if(tiefe<3){const m=tiefe?Math.round(l/(46*u)):Math.round(l/(40*u));for(let i=0;i<m;i++){const f=zw(.12,.9),o=ort(T1,f),sg=(i%2?1:-1);wurzel(o.x,o.y,o.w+sg*zw(.45,1),l*(1-f)*zw(.35,.62)+16*u,Math.max(.7*u,o.b*.55),zeit(T1,f),dauer*.6,tiefe+1+(tiefe?1:0))}}return T1};
 const Z=eng?7:9;for(let i=0;i<Z;i++){const f=i/(Z-1)-.5,x=w.l+(w.r-w.l)*(.07+.86*(i/(Z-1)));wurzel(x,fuss,Math.PI/2-f*(eng?1.15:1.7),(tief-fuss)*(1-Math.abs(f)*.5)*zw(.72,1),(i%2?7:9.4)*(eng?1:1.25)*u,Math.abs(f)*.25,1.7,0)}
 // Ranken: vom Wort unter der letzten Zeile hinaus, an den Seiten hinauf, oben wieder zueinander
 const ml=Math.min(T.l,170*u),mr=Math.min(W-T.r,170*u),ob=Math.max(20*u,T.o-(eng?74:70)*u),un=T.u+(eng?46:52)*u,hm=(T.o+T.u)/2,br=T.r-T.l;
 const links=[[mitte-(w.r-w.l)*.12,fuss+4*u],[mitte-(w.r-w.l)*.42,un+4*u],[T.l+br*.34,un+20*u],[T.l+br*.1,un-2*u],[T.l-ml*.5,T.u-10*u],[T.l-ml*.34,hm],[T.l-ml*.62,T.o+8*u],[T.l-ml*.1,ob+12*u],[T.l+br*.16,ob-14*u],[T.l+br*.33,ob+14*u],[T.l+br*.45,ob-8*u]];
 const rechts=[[mitte+(w.r-w.l)*.12,fuss+4*u],[mitte+(w.r-w.l)*.36,un+8*u],[Math.max(w.r+20*u,T.r-br*.14),un+(eng?26:22)*u],[T.r+mr*.36,T.u-6*u],[T.r+mr*.62,hm+4*u],[T.r+mr*.34,T.o+10*u],[T.r+mr*.2,ob+6*u],[T.r-br*.14,ob-16*u],[T.r-br*.3,ob+12*u],[T.r-br*.42,ob-22*u]];
 const S=[trieb(weich(links),10*u,2.4*u,.75,2.3,1),trieb(weich(rechts),10*u,2.4*u,.85,2.1,1)];S.forEach(T1=>{T1.stamm=1});
 const blatt=(x,y,a,l,t0)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;if(imText(X,Y,3*u)||imText((x+X)/2,(y+Y)/2,2*u))return;L.push({x,y,a,l,t0,n:'abc'[Math.floor(z()*3)],s:z()<.5?-1:1,f:zw(0,6)})};
 const frei=(x,y,r)=>x>r*.35&&x<W-r*.35&&y>r*.6&&y<(still?H:sicht)-r*.3&&!imText(x,y,r*1.02)&&B.every(b=>Math.hypot(b.x-x,b.y-y)>(b.r+r)*.92);
 // Seitentriebe rollen sich ein wie im Rankenwerk der Renaissance und tragen in der Mitte eine Blüte
 const folge=['boretsch','pfingst','masslieb','korn','tulpe','rosen','stern','dunkel','sonne','knospe','boretsch','masslieb'];let nr=0;
 const rolle=(o,t0,name,sg,gr)=>{const r=GROSS[name]*u*.5*(eng?.84:1);for(const [s1,k] of [[sg,1],[-sg,1],[sg,.72],[-sg,.72],[sg,.5],[-sg,.5]]){let x=o.x,y=o.y,a=o.w+s1*.5,q=[[x,y]];const n=20,st=gr*k*u/n*3.1;for(let i=0;i<n;i++){a+=s1*(-.07+.46*Math.pow(i/n,1.35));x+=Math.cos(a)*st;y+=Math.sin(a)*st;q.push([x,y])}
   if(!frei(x,y,r)||q.slice(4).some(p=>imText(p[0],p[1],4*u)||p[0]<2||p[0]>W-2||p[1]<4))continue;const T1=trieb(weich(q),Math.max(2.2*u,o.b*.62),1.5*u,t0,.95,1);for(let i=0;i<3;i++){const f=.2+i*.2,p=ort(T1,f);blatt(p.x,p.y,p.w-s1*zw(.5,.95),zw(26,42)*u*(k*.4+.6),zeit(T1,f)+.12)}
   B.push({x,y,r,n:name,t0:t0+.78,a:KELCH[name]?klemm(Math.atan2(Math.sin(a+Math.PI/2),Math.cos(a+Math.PI/2)),-1.1,1.1):zw(-.5,.5),f:zw(0,6)});return true}return false};
 S.forEach((T1,j)=>{const m=eng?8:9;for(let i=0;i<m;i++){const f=.13+.8*(i+.5*j*.6)/m,o=ort(T1,f);if(rolle(o,zeit(T1,f),folge[nr%folge.length],(i+j)%2?1:-1,zw(62,92)*(eng?.8:1)))nr++}
  const e=ort(T1,.999),n=[j?'dunkel':'pfingst',j?'rosen':'masslieb'].find(n=>B.every(b=>Math.hypot(b.x-e.x,b.y-e.y)>(b.r+GROSS[n]*u*.46)*.8))||'',r=GROSS[n]*u*.5*(eng?.8:.92);if(n)B.push({x:e.x,y:e.y-r*.25,r,n,t0:zeit(T1,1)-.1,a:j?-.25:.2,f:zw(0,6)});
  const k=Math.round(T1.l/(30*u));for(let i=1;i<k;i++){const f=i/k,p=ort(T1,f),sg=i%2?1:-1;blatt(p.x,p.y,p.w+sg*zw(.5,1.05),zw(42,72)*u*(eng?.8:1),zeit(T1,f)+.1)}});
 leer();
 ENDE=Math.max(...P.map(p=>p.t0+p.dauer),...L.map(l=>l.t0+.7),...B.map(b=>b.t0+.9));neu=true;if(still)t=ENDE;an()};
// ein Trieb als sich verjüngendes Band: Umriss, Körper, Schattenseite, Lichtkante, Schraffur wie im Kupferstich
const band=(T,v)=>{const g1=v*T.l,sp=46*u,A=new Path2D,S=new Path2D,Li=new Path2D,Sc=new Path2D,l=[],r=[],m=[];let i=0;for(;i<T.q.length&&T.s[i]<=g1;i++){const b=T.w[i]*.5*(v>=1?1:Math.min(1,(g1-T.s[i])/sp+.08)),q=T.q[i],n=T.N[i];l.push([q[0]+n[0]*b,q[1]+n[1]*b]);r.push([q[0]-n[0]*b,q[1]-n[1]*b]);m.push([q[0]+n[0]*b*.1,q[1]+n[1]*b*.1]);if(b>1.5*u&&i%1===0){Sc.moveTo(q[0]+n[0]*b,q[1]+n[1]*b);Sc.lineTo(q[0]-n[0]*b*(i%3?.05:.45)+n[1]*b*.5,q[1]-n[1]*b*(i%3?.05:.45)-n[0]*b*.5)}}
 if(i<2)return null;l.forEach((p,k)=>k?A.lineTo(p[0],p[1]):A.moveTo(p[0],p[1]));for(let k=r.length-1;k>=0;k--)A.lineTo(r[k][0],r[k][1]);A.closePath();
 l.forEach((p,k)=>k?S.lineTo(p[0],p[1]):S.moveTo(p[0],p[1]));for(let k=m.length-1;k>=0;k--)S.lineTo(m[k][0],m[k][1]);r.forEach((p,k)=>{const x=p[0]*.72+m[k][0]*.28,y=p[1]*.72+m[k][1]*.28;k?Li.lineTo(x,y):Li.moveTo(x,y)});return{A,S,Li,Sc,b:T.w[0]}};
const farben=[['#1d1109','#cb9f69','rgba(58,31,13,.55)','rgba(255,226,170,.75)'],['#131a0c','#8b9a55','rgba(34,48,20,.55)','rgba(232,238,176,.7)']];
const mal=(b,a,g)=>{const F=farben[a];g.lineWidth=Math.max(1.1,1.7*u);g.strokeStyle=F[0];g.stroke(b.A);g.fillStyle=F[1];g.fill(b.A);g.fillStyle=F[2];g.fill(b.S);if(b.b>2.4*u){g.lineWidth=Math.max(.5,.55*u);g.strokeStyle=F[0];g.globalAlpha=.55;g.stroke(b.Sc);g.globalAlpha=1}if(b.b>1.6*u){g.lineWidth=Math.max(.6,.8*u);g.strokeStyle=F[3];g.stroke(b.Li)}};
// Fertige Triebe stehen auf zwei eigenen Blättern (Wurzeln unter den beiden Hauptranken, Seitentriebe darüber), neu gezeichnet wird nur, was gerade wächst
const blaetter=[0,1].map(()=>{const e=D.createElement('canvas');return{e,g:e.getContext('2d'),voll:false}});
const leer=()=>{blaetter.forEach(b=>{b.e.width=b.e.height=1;b.voll=false});P.forEach(T=>{T.drin=false})};
const dazu=(b,T)=>{if(!b.voll){b.e.width=c.width;b.e.height=c.height;b.g.setTransform(d,0,0,d,0,0);b.voll=true}T.fertig=T.fertig||band(T,1);if(T.fertig)mal(T.fertig,T.art,b.g);T.drin=true};
const triebe=()=>{if(P.some(T=>T.drin&&t<T.t0+T.dauer))leer();const lege=b=>{if(b.voll)g.drawImage(b.e,0,0,W,H)},waechst=[[],[],[]];
 for(const T of P){if(T.drin)continue;const v=raus(klemm((t-T.t0)/T.dauer));if(v<=0)continue;if(v>=1&&!T.stamm)dazu(blaetter[T.art],T);else waechst[T.stamm?1:T.art*2].push([T,v])}
 const zieh=l=>{for(const[T,v]of l){const b=v>=1?T.fertig=T.fertig||band(T,1):band(T,v);if(b)mal(b,T.art,g)}};lege(blaetter[0]);zieh(waechst[0]);zieh(waechst[1]);lege(blaetter[1]);zieh(waechst[2])};
const zeichne=(jetzt)=>{g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);if(t<=0)return;const weht=still?0:Math.sin(jetzt*.0011);
 triebe();
 if(!da)return;for(const l of L){const x=klemm((t-l.t0)/.7);if(x<=0)continue;const k=raus(x),q=TEILE[l.n],h=l.l*k,b=h*q[2]/q[3]*1.12*(.25+.75*x);const a=l.a+(1-k)*l.s*.7+(still?0:Math.sin(jetzt*.0012+l.f)*.045);g.save();g.translate(l.x,l.y);g.rotate(a+Math.PI/2);g.scale(l.s,1);g.drawImage(bogen,q[0],q[1],q[2],q[3],-b/2,-h,b,h);g.restore()}
 for(const b of B){const x=klemm((t-b.t0)/.9);if(x<=0)continue;const y=1-x,k=1-y*y*y*(1-1.9*x),q=TEILE[b.n],m=2*b.r/Math.max(q[2],q[3])*k,w=q[2]*m,h=q[3]*m;g.save();g.translate(b.x,b.y);g.rotate(b.a+(KELCH[b.n]?-.5*y*y:-1.5*y*y)+(still?0:Math.sin(jetzt*.0009+b.f)*.05));if(KELCH[b.n])g.scale(.45+.55*Math.min(1,x*1.5),1);g.drawImage(bogen,q[0],q[1],q[2],q[3],-w/2,-h/2,w,h);g.restore()}};
let nrb=0,neu=true;const sichtbar=()=>still?1:+(satz.style.opacity||1);
const lauf=jetzt=>{const o=sichtbar(),auf=still||wort&&wort.classList.contains('an');const dt=Math.min(.05,(jetzt-lief)/1000);lief=jetzt;t=klemm(t+(auf?dt:-dt*4),0,ENDE);
 c.style.opacity=o;c.style.visibility=t>0&&o>0?'visible':'hidden';const ruht=auf&&t>=ENDE;
 // fertig gewachsen: nur noch leises Wiegen, auf schwachen Geräten steht das Bild
 if(o>0&&(neu||still||!(ruht&&nrb++%(stufe()?9:2)&&da))){neu=false;zeichne(jetzt)}
 if(D.hidden||o<=0||(!auf&&t<=0)||still||(ruht&&stufe()>0&&da)){laeuft=false;return}requestAnimationFrame(lauf)};
const an=()=>{if(laeuft||!wort)return;laeuft=true;lief=performance.now();requestAnimationFrame(lauf)};
addEventListener('scroll',()=>{if(scrollY>innerHeight*.15)hole()},{passive:true});
new MutationObserver(()=>{if(!wort)return;const o=sichtbar();if(o<=0)c.style.visibility='hidden';if(!laeuft&&o>0&&(wort.classList.contains('an')||t>0)){an();c.style.opacity=o}}).observe(satz,{attributes:true,attributeFilter:['class','style'],subtree:true});
D.addEventListener('visibilitychange',()=>{if(!D.hidden)an()});if(still)hole();
let lw=0,lh=0;const pruef=()=>{const r=satz.offsetHeight;if(halt.clientWidth!==lw||Math.abs(halt.clientHeight-lh)>1||r!==pruef.r){lw=halt.clientWidth;lh=halt.clientHeight;pruef.r=r;bau()}};
pruef();addEventListener('resize',pruef);if(window.ResizeObserver){const ro=new ResizeObserver(pruef);ro.observe(halt);ro.observe(satz)} // auch wenn Bilder oder Schrift erst später Platz brauchen
D.fonts&&D.fonts.ready.then(()=>bau());window.leistung&&leistung.bei.push(bau);
// Innehalten: beim ersten Mal bleibt die Seite beim Satz stehen, bis alles gewachsen ist. Zurück nach oben, Menü und Sprünge gehen immer.
if(!still){const R=D.documentElement,einzug=D.querySelector('.einzug');let fertig=false,haelt=false,rollt=false,altY=scrollY,ty=0,uhr=0,notaus=0,ab=0;
 const punkt=()=>einzug.getBoundingClientRect().top+scrollY+(einzug.offsetHeight-halt.offsetHeight)*.56;
 const los=ganz=>{clearInterval(uhr);if(ganz)fertig=true;if(!haelt)return;haelt=false;window.haltY=null;R.style.overflow='';R.style.scrollbarGutter=''};
 // Am iPhone rollt die Seite mit Schwung weiter: so lange zurückholen, bis sie steht. Gelingt das nicht, sofort freigeben, damit sie nie an falscher Stelle festhängt
 const zurueck=()=>{const h=punkt();if(Math.abs(scrollY-h)<2){ab=0;return}const n=performance.now();if(!ab)ab=n;if(n-ab>900)los(true);else scrollTo({top:h,behavior:'instant'})};
 const stopp=()=>{haelt=true;ab=0;window.haltY=punkt(); // das Bild steht sofort still, auch wenn der Schwung noch nachzittert
  if(innerWidth>R.clientWidth)R.style.scrollbarGutter='stable';R.style.overflow='hidden';scrollTo({top:punkt(),behavior:'instant'});notaus=performance.now()+(ENDE+2)*1000;
  uhr=setInterval(()=>{if(ENDE&&t>=ENDE||performance.now()>notaus)los(true);else zurueck()},60)};
 const hoch=()=>{if(haelt)los(false)};
 addEventListener('wheel',e=>{if(e.deltaY)rollt=e.deltaY>0;if(e.deltaY<0&&haelt){hoch();scrollBy({top:e.deltaY,behavior:'instant'})}},{passive:true});
 addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{passive:true});
 addEventListener('touchmove',e=>{const y=e.touches[0].clientY;if(Math.abs(y-ty)<3)return;rollt=y<ty;if(y-ty>8)hoch();ty=y},{passive:true});
 addEventListener('keydown',e=>{if(['ArrowDown','PageDown'].includes(e.key)||e.key===' '&&!e.shiftKey)rollt=true;else{rollt=false;if(['ArrowUp','PageUp','Home','End','Tab',' '].includes(e.key))hoch()}});
 addEventListener('click',e=>{if(e.target.closest('a')){rollt=false;hoch()}},true);
 addEventListener('hashchange',()=>{rollt=false;hoch()});addEventListener('resize',()=>{if(haelt)window.haltY=punkt();if(haelt)scrollTo({top:punkt(),behavior:'instant'})});
 addEventListener('scroll',()=>{const y=scrollY,v=altY;altY=y;if(haelt)return zurueck();if(fertig||!rollt||y<=v||R.classList.contains('menue-offen'))return;const h=punkt();if(v<=h&&y>=h&&t<ENDE)stopp()},{passive:true})}
})();
