// Seitwärts blättern: das Scrollen führt waagerecht durch die Landschaft; wischen, ziehen, Tasten und der Wegweiser gehen auch
(()=>{const U=window.unter,D=document,W=window,$$=(s,e=D)=>[...e.querySelectorAll(s)],$=(s,e=D)=>e.querySelector(s),{klemm,raus}=U;
const fest=!U.still&&W.CSS&&CSS.supports('overflow','clip')&&CSS.supports('position','sticky');
const lage=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y},hin=(y,weich)=>scrollTo({top:y,behavior:weich?'smooth':'instant'});
const R=$$('.reise').map(e=>{const r={e,buehne:$('.reise-halt',e),bahn:$('.bahn',e),land:e.closest('.land'),x:-1,soll:0,oben:0,weg:1,hub:1,v:0,B:1,zieht:false,jetzt:-1};r.bild=$('.land-halt picture',r.land);
 r.P=$$('.halt',e).map(h=>({h,v:+h.style.getPropertyValue('--v')||0,innen:$('.holz',h),F:$$('.falte',h).map(e=>({e,x:0,b:1,w:-1})),N:h.matches('.lang')?$('figcaption',h):null,nx:-1,x:0,b:0,y:0,fern:null,da:false}));
 if(!fest)return r;e.classList.add('fest');
 r.P.forEach(p=>{
  if(p.h.classList.contains('worte')){const T=[],q=$('.quote-text',p.h),w=D.createTreeWalker(q,4);while(w.nextNode())T.push(w.currentNode);T.forEach(n=>{const f=D.createDocumentFragment();n.data.split(/(\s+)/).forEach(s=>{if(!s.trim())f.append(s);else{const k=D.createElement('span');k.className='wort';k.textContent=s;f.append(k)}});n.replaceWith(f)});p.W=$$('.wort',q);p.w=-1}});
 return r});
// Wegweiser: gilt für alle Reihen desselben Buches (Texte und Medien)
if(fest)R.forEach(r=>{const e=r.e,l=D.createElement('div');l.className='leiste';l.setAttribute('role','group');l.setAttribute('aria-label','Weiter zu');r.K=R.filter(q=>q.land===r.land).flatMap(q=>q.P.filter(p=>p.h.dataset.name).map(p=>({p,q}))).map(({p,q})=>{const b=D.createElement('button');b.type='button';b.textContent=p.h.dataset.name;b.addEventListener('click',()=>{ // auf dem Handy steht nur ein Name da: Tippen führt zum nächsten
   let z={p,q};if(r.K.length>1&&!r.K.some(k=>k.b!==b&&k.b.offsetWidth)){z=r.K[Math.min(r.K.length-1,r.K.findIndex(k=>k.b===b)+1)]}hin(z.q.oben+ziel(z.q,z.p)*z.q.hub,true)});l.append(b);return{p,q,b}});
 r.strich=D.createElement('i');l.append(r.strich);r.buehne.append(l);
 // Wischen und Ziehen
 let x=0,y=0,id=null,t=0;const h=r.buehne;
 h.addEventListener('pointerdown',a=>{if(a.button||id!==null||a.target.closest('.leiste')||(a.pointerType==='mouse'&&a.target.closest('p')))return;id=a.pointerId;x=a.clientX;y=a.clientY;r.zieht=false;r.v=0;r.zug=0});
 addEventListener('pointermove',a=>{if(a.pointerId!==id)return;const d=a.clientX-x;if(!r.zieht){if(Math.abs(d)<7||Math.abs(d)<Math.abs(a.clientY-y))return;r.zieht=true;r.start=scrollY;x=a.clientX;e.classList.add('zieht');t=a.timeStamp;return}
  const n=Math.max(1,a.timeStamp-t);r.v=r.v*.6+-d/n*16*.4;t=a.timeStamp;x=a.clientX;r.zug=performance.now();r.start-=d*r.hub;hin(klemm(r.start,r.oben-1,r.oben+r.weg*r.hub+1))});
 const los=a=>{if(a.pointerId!==id)return;id=null;if(r.zieht){r.zieht=false;r.zug=performance.now();e.classList.remove('zieht');if(a.timeStamp-t>90)r.v=0}};addEventListener('pointerup',los);addEventListener('pointercancel',los);
 h.addEventListener('dragstart',a=>a.preventDefault());h.addEventListener('click',a=>{if(r.zug&&performance.now()-r.zug<300){a.preventDefault();a.stopPropagation()}},true);
 h.addEventListener('wheel',a=>{if(Math.abs(a.deltaX)<=Math.abs(a.deltaY)||a.ctrlKey)return;a.preventDefault();hin(scrollY+a.deltaX*r.hub)},{passive:false});
 h.addEventListener('scroll',()=>{h.scrollLeft=0;h.scrollTop=0});
 e.addEventListener('focusin',a=>{const p=r.P.find(p=>p.h.contains(a.target));if(p&&a.target.matches(':focus-visible'))hin(r.oben+ziel(r,p)*r.hub,true)})});
// Wie weit das Buch insgesamt durchwandert ist: das Bild dahinter springt so nicht zwischen den Reihen
const anteil=r=>{let a=0,w=0;R.forEach(q=>{if(q.land!==r.land)return;w+=q.weg;a+=q===r?r.x:klemm((scrollY-q.oben)/q.hub,0,q.weg)});return a/w};
const ziel=(r,p)=>klemm(p.b>r.B*.92?p.x-r.B*.06:p.x+p.b/2-r.B/2,0,r.weg); // breite Blätter beginnen am linken Rand
if(fest)U.bei.push({messen(H){R.forEach(r=>{const B=r.B=r.buehne.clientWidth,luft=H*(H<560?.07:.09),platz=H-luft-Math.max(70,H*.11);
  // Passt ein Blatt nicht auf den Schirm, werden alle ein wenig kleiner
  let k=1;r.bahn.style.setProperty('--k',1);for(let i=0;i<6;i++){const m=Math.max(...r.P.map(p=>p.h.offsetHeight));if(m<=platz)break;k=Math.max(.78,k*Math.max(.9,platz/m));r.bahn.style.setProperty('--k',k.toFixed(3));if(k<=.78)break}
  r.P.forEach(p=>{p.x=p.h.offsetLeft;p.b=p.h.offsetWidth;const o=p.h.offsetTop,frei=Math.max(0,platz-p.h.offsetHeight);p.y=luft+frei/2*(1+p.v*.72)-o;p.fern=null;p.breit=p.b>B*.92;p.F.forEach(f=>{f.x=f.e.offsetLeft;f.b=f.e.offsetWidth;f.w=-1});if(p.N){p.nx=-1;p.nr=p.N.offsetLeft;p.nw=Math.max(0,p.N.parentNode.offsetWidth-p.N.offsetWidth-p.nr*2)}});
  r.weg=Math.max(1,r.bahn.scrollWidth-B);r.hub=H<560&&B>H?.3:B>H?.42:.58;const h=Math.round(H+r.weg*r.hub)+'px';if(r.e.style.height!==h)r.e.style.height=h;r.oben=lage(r.e);r.x=-1;r.alt=-1})},
 lauf(t,y,H){R.forEach(r=>{if(!r.zieht&&Math.abs(r.v)>.3){hin(y+r.v*r.hub);r.v*=.94;if(y<=r.oben||y>=r.oben+r.weg*r.hub)r.v=0}
  if(y+H<r.oben||y>r.oben+r.weg*r.hub+H)return;const B=r.B,s=klemm((y-r.oben)/r.hub,0,r.weg);if(r.x<0)r.x=s;const d=s-r.x;r.x=Math.abs(d)<.3?s:r.x+d*(r.zieht?.5:.17);
  const vor=klemm((r.oben-y)/H),z=r.x+vor*1e-4;if(z===r.alt&&vor===r.vor)return;r.alt=z;r.vor=vor;
  r.bahn.style.transform=`translate3d(${(-r.x).toFixed(1)}px,0,0)`;r.strich.style.transform=`scaleX(${(r.x/r.weg).toFixed(4)})`;
  if(r.bild)r.bild.style.transform=`scale(1.13) translate3d(${((.5-anteil(r))*.1*B).toFixed(1)}px,0,0)`;
  let hier=r.K.findIndex(k=>k.q===r);r.K.forEach((k,i)=>{if(k.q===r&&k.p.x-r.x<B*.55)hier=i});if(hier!==r.jetzt){r.jetzt=hier;r.K.forEach((k,i)=>k.b.classList.toggle('hier',i===hier))}
  const flach=W.leistung.stufe>1;
  r.P.forEach(p=>{const l=p.x-r.x,fern=l>B*1.12||l+p.b<-B*.12;if(fern!==p.fern){p.fern=fern;p.h.classList.toggle('fern',fern)}if(fern)return;
   const an=raus((B*1.04-l)/(B*.42)),ab=klemm(-(l+p.b*.5)/(p.b*.7)),m=(l+p.b/2)/B-.5;
   p.h.style.transform=flach||p.breit?`translate3d(0,${p.y.toFixed(1)}px,0)`:`perspective(1500px) translate3d(${((1-an)*.05*B).toFixed(1)}px,${(p.y+(1-an)*H*.09*(p.v<0?-1:1)).toFixed(1)}px,0) rotateY(${((1-an)*-34+ab*24).toFixed(2)}deg) rotate(${((1-an)*(p.v<0?-3:3)).toFixed(2)}deg)`;
   // Das Faltblatt klappt Seite um Seite auf; beim langen Brief wandert der Name mit, damit immer klar ist, wer spricht
   p.F.forEach((f,i)=>{const w=flach||!i?0:Math.round((1-klemm((B-l-f.x)/(f.b*.8)))*-78);if(w!==f.w){f.w=w;f.e.style.transform=w?`perspective(1800px) rotateY(${-w}deg)`:'';f.e.style.setProperty('--falz',(w/-78).toFixed(2))}});
   if(p.N){const n=Math.round(klemm(-l,0,p.nw));if(n!==p.nx){p.nx=n;p.N.style.transform=n?`translate3d(${n}px,0,0)`:''}}
   if(p.innen)p.innen.style.setProperty('--px',(m*-7).toFixed(2)+'%');
   if(!p.da&&l<B*.88&&vor<.6){p.da=true;p.h.classList.add('da')}
   if(p.W){const n=Math.round(klemm(((B-l)/B-.12)/.55)*klemm((1-vor)/.75)*p.W.length);if(n>p.w){for(let i=Math.max(0,p.w);i<n;i++)p.W[i].classList.add('da');p.w=n}}})})}});
})();
