// Gemeinsames für „Bücher & Kolumnen“ und „Über mich“: Menü, Aufklappen, Videos, Buchbühnen mit Papierfiguren
(()=>{const D=document,R=D.documentElement,$=(s,e=D)=>e.querySelector(s),$$=(s,e=D)=>[...e.querySelectorAll(s)],still=R.classList.contains('ruhig');
const klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),glatt=x=>{x=klemm(x);return x*x*(3-2*x)},raus=x=>1-Math.pow(1-klemm(x),3);
const U=window.unter={still,klemm,glatt,raus,bei:[],zx:0,zy:0};let zX=0,zY=0,wach=true;
// Bilder: erst laden, wenn man in die Nähe kommt
const lade=e=>{$$('[data-srcset]',e).forEach(s=>{s.srcset=s.dataset.srcset;s.removeAttribute('data-srcset')});$$('[data-src]',e).forEach(b=>{b.src=b.dataset.src;b.removeAttribute('data-src')})};U.lade=lade;
const sieh=(L,f,rand)=>{if(!('IntersectionObserver'in window))return L.forEach(e=>f(e,true));const o=new IntersectionObserver(E=>E.forEach(e=>f(e.target,e.isIntersecting,o)),{rootMargin:rand});L.forEach(e=>o.observe(e))};
sieh($$('[data-lade]'),(e,da,o)=>{if(da){lade(e);o&&o.unobserve(e)}},'140% 0px');
sieh($$('.auf'),(e,da,o)=>{if(da){e.classList.add('an');o&&o.unobserve(e)}},'0px 0px -9% 0px');
sieh($$('.szene,.schmuck'),(e,da)=>e.classList.toggle('sichtbar',da),'8% 0px');
// Weiterlesen
$$('.expand-btn').forEach(b=>{const K=b.closest('.expandable');b.setAttribute('aria-expanded','false');b.addEventListener('click',()=>{const o=K.classList.toggle('expanded');b.setAttribute('aria-expanded',o);if(!o){const r=K.getBoundingClientRect();if(r.top<0)K.scrollIntoView({block:'start',behavior:still?'instant':'smooth'})}})});
// Videos: erst nach dem Tippen verbindet sich die Seite mit YouTube
$$('.video[data-video]').forEach(b=>b.addEventListener('click',()=>{const v=D.createElement('div');v.className='video';v.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.dataset.video+'?autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';v.firstChild.title=b.dataset.titel;b.replaceWith(v);v.firstChild.focus()}));
// Bühnen: das Buch lässt sich drehen, die Figuren vom Umschlag stehen in verschiedener Tiefe darum
const px=x=>x.toFixed(1)+'px';let zug=0;
const B=$$('.szene').map(e=>({e,start:0,da:false,oben:0,hoch:1,hh:1,
 fig:$$('.fig',e).map((f,i)=>({f,i,z:+f.dataset.z||0,w:+f.dataset.w||0,r:+f.dataset.r||0,flug:f.classList.contains('falter'),aus:f.dataset.aus})),
 buch:$$('.buch',e).map((b,i)=>({b,k:$('.koerper',b),grund:+b.dataset.grund||-22,rechts:(+b.dataset.grund||-22)>0,dreh:0,v:0,zieht:false,x:0,weg:0}))}));
B.forEach(s=>s.buch.forEach(b=>{b.b.addEventListener('pointerdown',e=>{if(e.button)return;b.zieht=true;b.x=e.clientX;b.weg=0;b.v=0;if(e.pointerType==='mouse')try{b.b.setPointerCapture(e.pointerId)}catch(x){}});
 b.b.addEventListener('pointermove',e=>{if(!b.zieht)return;const d=e.clientX-b.x;b.x=e.clientX;b.weg+=Math.abs(d);b.v=d*.42;b.dreh=klemm(b.dreh+b.v,-95,95)});
 const los=()=>{if(!b.zieht)return;b.zieht=false;if(b.weg>8)zug=performance.now()};b.b.addEventListener('pointerup',los);b.b.addEventListener('pointercancel',los);b.b.addEventListener('dragstart',e=>e.preventDefault());
 b.b.addEventListener('click',e=>{if(performance.now()-zug<350){e.preventDefault();e.stopPropagation()}},true)}));
const schmuck=$$('.schmuck,.ecke').map(e=>({e,v:+e.dataset.v||.08,d:+e.dataset.d||0,oben:0})),doppel=$('.doppel'),seiten=doppel?$$('.seite',doppel):[];let dO=0,dH=1,H=1;
const lage=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
const messen=()=>{H=innerHeight;B.forEach(s=>{s.oben=lage(s.e);s.hoch=s.e.offsetHeight;s.hh=(s.buch[0]?s.buch[0].b.offsetHeight:400)});schmuck.forEach(s=>{s.oben=lage(s.e.offsetParent||s.e)+s.e.offsetTop});if(doppel){dO=lage(doppel);dH=doppel.offsetHeight}U.bei.forEach(f=>f.messen&&f.messen(H));U.neu=true};
const buehne=(s,t,y)=>{const q=(y+H-s.oben)/(H+s.hoch),nah=y+H>s.oben+s.hoch*.18&&y<s.oben+s.hoch;if(!nah)return;if(!s.start){s.start=t;if(s.oben>H*.5)s.start=t-150}
 const a=still?9:(t-s.start)/1000,m0=Math.max(0,(H/2-s.oben-s.hoch/2)/H),m=(y+H/2-(s.oben+s.hoch/2))/H-(s.oben<H*.5?m0:0); // m: 0, wenn die Bühne mittig steht
 s.buch.forEach((b,i)=>{if(!b.zieht){b.dreh=klemm(b.dreh+b.v,-95,95);b.v*=.94;if(Math.abs(b.v)<.15){b.dreh*=.955;if(Math.abs(b.dreh)<.02)b.dreh=0}}
  const an=raus((a-.08-i*.12)/1.1),w=klemm(b.grund+b.dreh+(still?0:Math.sin(t*.0007+i*2.1)*2.4)+(1-an)*(b.rechts?58:-58)+m*(b.rechts?26:-26)+U.zx*8,b.rechts?-62:-84,b.rechts?84:62);
  b.k.style.transform=`translate3d(0,${px((1-an)*s.hh*.12+(still?0:Math.sin(t*.0009+i*1.7)*4))},${px((1-an)*-700)}) rotateX(${(3-U.zy*4).toFixed(2)}deg) rotateY(${w.toFixed(2)}deg)`;b.k.style.setProperty('--gx',(50+Math.sin(w*Math.PI/180)*70).toFixed(1)+'%');b.k.style.opacity=klemm(an*3).toFixed(2);
  const zu=Math.abs(w)>52;b.b.classList.toggle('zu',zu);b.b.classList.toggle('offen',!still&&!zu&&a>1.5&&m>.07)});
 // Figuren entfalten sich hinter dem Buch hervor und richten sich auf wie in einem Aufklappbuch
 s.fig.forEach(f=>{const an=raus((a-.45-f.i*.075)/.95),tief=f.z*s.hh/500,w=Math.sin(t*.0008+f.i*1.9);let x=U.zx*-tief*.12,yy=m*tief*-.55+w*(f.flug?7:2.5),r=f.r+f.w*(1-an)+(still?0:w*(f.flug?4:1.6));
  if(f.flug){x+=Math.sin(t*.00052+f.i*2.3)*s.hh*.035;yy+=Math.sin(t*.00083+f.i)*s.hh*.022}
  const mx=(1-an)*-f.f.offsetLeft*.8,my=(1-an)*-f.f.offsetTop*.5;
  f.f.style.opacity=klemm(an*2.4).toFixed(2);f.f.style.transform=`translate3d(${px(x+mx)},${px(yy+my)},${px(tief*an)}) rotateY(${((1-an)*(f.i%2?-80:80)+(still?0:w*(f.flug?10:5))-m*tief*.08).toFixed(1)}deg) rotate(${r.toFixed(2)}deg) scale(${(.45+.55*an).toFixed(3)})`})};
const lauf=t=>{if(!wach)return;requestAnimationFrame(lauf);const y=scrollY;U.zx+=(zX-U.zx)*.06;U.zy+=(zY-U.zy)*.06;window.zeiger=U.zx;
 B.forEach(s=>{if(y+H>s.oben&&y<s.oben+s.hoch)buehne(s,t,y)});
 if(!still){schmuck.forEach(s=>{const m=(y+H/2-s.oben)/H;if(Math.abs(m)<1.3)s.e.style.transform=`translate3d(${px(U.zx*-14)},${px(m*H*-s.v)},0) rotate(${(m*s.d+Math.sin(t*.0008+s.v*40)*1.2).toFixed(2)}deg)`});
  if(doppel&&y+H>dO&&y<dO+dH){const o=(1-raus((y+H*.92-dO)/(H*.55)))*76;if(U.o!==o){U.o=o;seiten[0].style.transform=`rotateY(${(o+5).toFixed(2)}deg)`;seiten[1].style.transform=`rotateY(${(-o-5).toFixed(2)}deg)`}}}
 U.bei.forEach(f=>f.lauf(t,y,H))};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!still){zX=e.clientX/innerWidth*2-1;zY=e.clientY/innerHeight*2-1}},{passive:true});
D.addEventListener('visibilitychange',()=>{const v=wach;wach=!D.hidden;if(wach&&!v)requestAnimationFrame(lauf)});
U.los=()=>{leistung.vermessen(messen);requestAnimationFrame(lauf)};
// Menü
(()=>{const M=$('#menue'),K=D.createElement('button');K.type='button';K.className='siegel';K.setAttribute('aria-expanded','false');K.setAttribute('aria-controls','menue');K.innerHTML='<img src="../studiolo/bilder/siegel.jpg" alt=""><span>Menü</span>';D.body.prepend(K);M.setAttribute('role','dialog');M.setAttribute('aria-modal','true');M.setAttribute('aria-label','Menü');
 const L=$$('a',M),P=D.createElement('div');P.className='menue-bild';P.setAttribute('aria-hidden','true');P.innerHTML=L.map(a=>`<img data-gross="../studiolo/bilder/${a.dataset.bild}" alt="">`).join('');M.append(P);const I=$$('img',P);let offen=false;
 const zeig=i=>{L.forEach((a,j)=>a.classList.toggle('da',i===j));I.forEach((b,j)=>b.classList.toggle('da',i===j))},hier=Math.max(0,L.findIndex(a=>a.hasAttribute('aria-current')));
 const stell=(o,f)=>{offen=o;if(o)I.forEach(b=>{if(b.dataset.gross){b.src=b.dataset.gross;b.removeAttribute('data-gross')}});R.classList.toggle('menue-offen',o);K.setAttribute('aria-expanded',o);K.lastChild.innerHTML=o?'<svg viewBox="0 0 24 24" width="30" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>':'Menü';o?K.setAttribute('aria-label','Menü schließen'):K.removeAttribute('aria-label');K.classList.remove('weg-da');[$('main'),$('.fuss'),$('.zurueck'),$('.sprung')].forEach(e=>{if(e)e.inert=o});if(!o&&f)K.focus()};zeig(hier);
 K.addEventListener('click',()=>stell(!offen,true));L.forEach((a,i)=>{a.addEventListener('pointerenter',()=>zeig(i));a.addEventListener('focus',()=>zeig(i));a.addEventListener('click',()=>stell(false))});
 addEventListener('keydown',e=>{if(!offen)return;if(e.key==='Escape')return stell(false,true);if(e.key!=='Tab')return;const F=[K,...L],i=F.indexOf(D.activeElement);e.preventDefault();F[(i+(e.shiftKey?-1:1)+F.length)%F.length].focus()});addEventListener('pageshow',e=>{if(e.persisted)stell(false)});
 let a=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-a)<14)return;K.classList.toggle('weg-da',!offen&&y>a&&y>innerHeight*.6);a=y},{passive:true})})();
if(!R.classList.contains('hat-mehr'))U.los()})();
