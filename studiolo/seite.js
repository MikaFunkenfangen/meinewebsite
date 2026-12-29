// Ablauf der Seite: Einzug, vier Räume, drehbare Bücher, Kurzvideos, Menü, Impressum
(()=>{const D=document,R=D.documentElement,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),glatt=x=>{x=klemm(x);return x*x*(3-2*x)},raus=x=>1-Math.pow(1-klemm(x),3);if(still)R.classList.add('ruhig');
// Bilder: erst laden, wenn man in die Nähe kommt
const lade=e=>{e.querySelectorAll('[data-srcset]').forEach(s=>{s.srcset=s.dataset.srcset;s.removeAttribute('data-srcset')});e.querySelectorAll('[data-src]').forEach(b=>{b.src=b.dataset.src;b.removeAttribute('data-src')})};
if('IntersectionObserver'in window){const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){lade(e.target);io.unobserve(e.target)}}),{rootMargin:'160% 0px'});$$('.kontakt').concat(still?$$('.raum'):[]).forEach(e=>io.observe(e))}else lade(D);
$$('.figur img').forEach(b=>b.addEventListener('load',()=>{if(!/\.avif/.test(b.currentSrc))b.classList.add('maske')}));
// Der Satz leuchtet Wort für Wort auf
const satz=$('.satz'),woerter=[];(function teile(n){[...n.childNodes].forEach(k=>{if(k.nodeType===3){const f=D.createDocumentFragment();k.data.split(/(\s+)/).forEach(t=>{if(!t.trim())return f.append(t);const s=D.createElement('span');s.className='w';s.textContent=t;woerter.push(s);f.append(s)});k.replaceWith(f)}else teile(k)})})(satz);
const titel=$('.titel'),schleier=$('.schleier'),einzug=$('.einzug'),halt=$('.raeume'),raum=$$('.raum'),N=raum.length;let H=0,eo=0,eh=0,ro=0,rh=0,alt=-1,zx=0,zy=0,zX=0,zY=0,geladen=-1,wach=true;
const teile=raum.map(r=>({grund:r.querySelector('.grund,.r-hexe .kreis:not(.vorn)'),text:r.querySelector('.k-text'),rahmen:r.querySelector('.rahmen'),korb:r.querySelector('.korb'),ringa:r.querySelector('.ring-a'),ringi:r.querySelector('.ring-i'),berge:r.querySelector('.berge'),bl:r.querySelector('.baum-l'),br:r.querySelector('.baum-r'),kreis:r.querySelector('.kreis:not(.vorn)'),vorn:r.querySelector('.vorn')}));
const messen=()=>{H=$('.einzug-halt').offsetHeight;eo=einzug.offsetTop;eh=einzug.offsetHeight-H;ro=halt.offsetTop;rh=halt.offsetHeight-H;alt=-1};
const T=(e,s)=>{if(e)e.style.transform=s},px=x=>x.toFixed(1)+'px';
// Bücher: aus dem Schrank heran, beim Scrollen weitergedreht, mit Maus oder Finger frei drehbar
const buecher=$$('[data-buch]').map((e,i)=>({e,k:e.querySelector('.koerper'),grund:i?27:-24,neig:i?-2:3,dreh:0,v:0,zieht:false,x:0,weg:0,nah:-1,s:0}));let zug=0;
buecher.forEach(b=>{b.e.addEventListener('pointerdown',e=>{if(e.button)return;b.zieht=true;b.x=e.clientX;b.weg=0;b.v=0;if(e.pointerType==='mouse')try{b.e.setPointerCapture(e.pointerId)}catch(x){}});
 b.e.addEventListener('pointermove',e=>{if(!b.zieht)return;const d=e.clientX-b.x;b.x=e.clientX;b.weg+=Math.abs(d);b.v=d*.42;b.dreh=klemm(b.dreh+b.v,-95,95)});
 const los=()=>{if(!b.zieht)return;b.zieht=false;if(b.weg>8)zug=performance.now()};b.e.addEventListener('pointerup',los);b.e.addEventListener('pointercancel',los);b.e.addEventListener('dragstart',e=>e.preventDefault())});
raum.forEach(r=>{r.draggable=false;r.addEventListener('dragstart',e=>e.preventDefault());r.addEventListener('click',e=>{if(performance.now()-zug<350){e.preventDefault();e.stopPropagation()}},true)});
// Nie weiter als bis zum Buchrücken oder Seitenschnitt: eine Rückseite gibt es nicht zu sehen
const buchbild=(t,q)=>buecher.forEach((b,i)=>{if(!b.zieht){b.dreh=klemm(b.dreh+b.v,-95,95);b.v*=.94;if(Math.abs(b.v)<.15){b.dreh*=.955;if(Math.abs(b.dreh)<.02)b.dreh=0}}
 const an=still?1:raus((q-.02-i*.09)/.5),wiege=still?0:Math.sin(t*.0007+i*2.1)*2.6,roh=b.grund+b.dreh+wiege+(1-an)*(i?62:-60)-(i&&!still?glatt((q-.4)/.25)*38:0)+(still?0:(q-.6)*(i?-22:20))+zx*9,w=i?klemm(roh,-62,84):klemm(roh,-84,62),nk=b.neig-zy*5+(1-an)*16;
 b.k.style.transform=`translate3d(${px((1-an)*(i?60:-90))},${px((1-an)*H*.16+(still?0:Math.sin(t*.0009+i*1.7)*5))},${px((1-an)*-1500)}) rotateX(${nk.toFixed(2)}deg) rotateY(${w.toFixed(2)}deg)`;b.k.style.setProperty('--gx',(50+Math.sin(w*Math.PI/180)*70).toFixed(1)+'%');b.k.style.opacity=klemm(an*3).toFixed(2);const zu=Math.abs(w)>52;b.e.classList.toggle('zu',zu);b.e.classList.toggle('offen',!still&&!zu&&q>.5)});
// q: 0 beim Betreten eines Raums, 1 beim Verlassen
const bild=(i,q)=>{const t=teile[i],z=1+q*.09,x=zx,y=zy;
 if(t.grund&&!t.kreis)T(t.grund,`translate3d(${px(x*-10)},${px(y*-6)},0) scale(${(1.04+q*.1).toFixed(4)})`);
 if(!still)t.text.style.opacity=(glatt((q-.14)/.18)*(i===N-1?1:1-glatt((q-.9)/.1))).toFixed(3);T(t.text,`translate3d(0,${px((1-raus(q/.34))*46-q*14)},0)`);
 if(t.korb)T(t.korb,`translate3d(${px(x*-26)},${px((1-raus(q/.5))*H*.2-y*8)},0) scale(${(1+q*.07).toFixed(4)})`);
 if(t.rahmen)T(t.rahmen,`translate3d(${px(x*-14)},${px((1-raus(q/.45))*H*(i===1?.12:.07)-q*H*.02)},0) scale(${(.94+raus(q/.6)*.06+q*.03).toFixed(4)})`);
 if(t.ringa){T(t.ringa,`rotate(${(q*70-30).toFixed(2)}deg)`);T(t.ringi,`rotate(${(20-q*105).toFixed(2)}deg)`);T(t.berge,`translate3d(${px(x*-12)},${px(q*-H*.03)},0)`);T(t.bl,`translate3d(${px(x*-34-(q-.4)*H*.12)},0,0) scale(${z.toFixed(4)})`);T(t.br,`translate3d(${px(x*-34+(q-.4)*H*.12)},0,0) scale(${z.toFixed(4)})`)}
 if(t.kreis){T(t.kreis,`translate3d(${px(x*-8)},0,0) scale(${(1+q*.04).toFixed(4)})`);T(t.vorn,`translate3d(${px(x*-22)},${px(q*H*.01)},0) scale(${(1+q*.085).toFixed(4)})`)}};
const lauf=t=>{if(!wach)return;requestAnimationFrame(lauf);const y=scrollY;zx+=(zX-zx)*.06;zy+=(zY-zy)*.06;window.zeiger=zx;window.zeigerY=zy;const ruhe=Math.abs(zX-zx)+Math.abs(zY-zy)<.002;const neu=y!==alt||!ruhe;
 const s=still?-1:(y-ro)/rh*N; // Raumnummer mit Nachkommastelle
 if(neu){alt=y;window.mond&&mond.bild(y);if(y<eo+eh+H*1.2){window.zimmer&&zimmer.bild(y);if(!still){const p=klemm((y-eo)/eh),w=klemm(p/.17);titel.style.opacity=(1-w).toFixed(3);titel.style.visibility=w>=1?'hidden':'';T(titel,`translate3d(0,${px(-w*H*.06)},0) scale(${(1+w*.14).toFixed(4)})`);schleier.style.opacity=(1-w*.8).toFixed(3);const n=(p-.33)/.2*woerter.length;woerter.forEach((e,i)=>e.classList.toggle('an',i<n));satz.style.opacity=(1-glatt(s/.13)).toFixed(3)}}
  if(!still&&y>ro-H*2.5&&y<ro+rh+H*1.6){const nahe=Math.min(N-1,Math.floor(Math.max(0,s))+1);while(geladen<nahe)lade(raum[++geladen]);
   raum.forEach((r,i)=>{const q=s-i,ein=glatt((q+.02)/.3),letzter=i===N-1,o=q<0?0:(!letzter&&q>1.32?0:ein),da=o>0;if(r._da!==da){r._da=da;r.classList.toggle('da',da)}if(!da)return;r.style.zIndex=i;const os=o.toFixed(3);if(r._o!==os){r._o=os;r.style.opacity=os}r.classList.toggle('vorne',Math.round(klemm(s-.15,0,N-.01)-.5)===i&&o>.5);if(q<1.35||letzter)bild(i,klemm(q,0,1.3))})}}
 if(still||s>-.05&&s<1.35)buchbild(t,still?.8:klemm(s,0,1.3))};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!still){zX=e.clientX/innerWidth*2-1;zY=e.clientY/innerHeight*2-1}},{passive:true});
D.addEventListener('visibilitychange',()=>{const v=wach;wach=!D.hidden;if(wach&&!v)requestAnimationFrame(lauf)});
window.leistung?leistung.vermessen(messen):(messen(),addEventListener('resize',messen));requestAnimationFrame(lauf);
// Tastatur: ein angesteuerter Raum wird auch gezeigt
if(!still)raum.forEach((r,i)=>r.addEventListener('focus',()=>{let v=false;try{v=r.matches(':focus-visible')}catch(e){}if(v)scrollTo({top:ro+rh*(i+.62)/N,behavior:'instant'})}));
// Kurzvideos
(()=>{const G=$('.shorts-gallery'),S=$$('.short'),[zur,vor]=[$('.shorts-arrow--prev'),$('.shorts-arrow--next')];let m=1,x=null,gez=0;
 const lege=()=>{S.forEach((e,i)=>{const d=i-m,a=Math.abs(d),eng=innerWidth<861||innerHeight>innerWidth;e.style.zIndex=9-a;e.classList.toggle('mitte',!d);e.style.transform=`translate3d(${d*(eng?46:98)}%,${a*(eng?4:6)}%,0) rotate(${d*(eng?6:4.5)}deg) scale(${1-a*(eng?.14:.08)})`});zur.disabled=m<=0;vor.disabled=m>=S.length-1};
 const geh=d=>{m=klemm(m+d,0,S.length-1);lege()};zur.addEventListener('click',()=>geh(-1));vor.addEventListener('click',()=>geh(1));addEventListener('resize',lege);lege();
 S.forEach((e,i)=>e.addEventListener('focus',()=>{let v=false;try{v=e.matches(':focus-visible')}catch(x){}if(v){m=i;lege()}}));
 G.addEventListener('pointerdown',e=>{x=e.clientX});addEventListener('pointerup',e=>{if(x===null)return;const d=e.clientX-x;x=null;if(Math.abs(d)>40){gez=performance.now();geh(d<0?1:-1)}});addEventListener('pointercancel',()=>{x=null});G.addEventListener('dragstart',e=>e.preventDefault());
 let box=null,von=null;const zu=()=>{if(!box)return;box.remove();box=null;R.style.overflow='';if(von)von.focus({preventScroll:true})};
 S.forEach((b,i)=>b.addEventListener('click',()=>{if(performance.now()-gez<350)return;if(i!==m&&(innerWidth<861||innerHeight>innerWidth)){m=i;lege();return}von=b;box=D.createElement('div');box.className='shorts-box';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Kurzvideo');
  box.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.dataset.video+'?autoplay=1&playsinline=1&rel=0" title="Kurzvideo" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe><button class="shorts-box-close" type="button" aria-label="Video schließen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.shorts-box-close'))zu()});box.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();box.querySelector(D.activeElement.tagName==='IFRAME'?'button':'iframe').focus()}});D.body.append(box);R.style.overflow='hidden';box.querySelector('button').focus()}));
 addEventListener('keydown',e=>{if(e.key==='Escape')zu()})})();
// Impressum und Datenschutz, auch über ?tab=… von den Unterseiten
const tab=(id,hin)=>{$$('.legal-tab').forEach(b=>{const a=b.dataset.tab===id;b.classList.toggle('active',a);b.setAttribute('aria-pressed',a)});$$('.legal-content').forEach(c=>c.classList.toggle('active',c.id==='tab-'+id));if(hin)$('#legal').scrollIntoView({behavior:hin==='sofort'?'instant':'smooth'})};
$$('.legal-tab').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));$$('[data-zu]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();tab(a.dataset.zu,true)}));
const wunsch=new URLSearchParams(location.search).get('tab');if(wunsch==='impressum'||wunsch==='datenschutz'){tab(wunsch,'sofort');addEventListener('load',()=>tab(wunsch,'sofort'))}
// Menü mit denselben sechs Wegen
(()=>{const W=$$('.wege .weg'),K=D.createElement('button');K.type='button';K.className='siegel';K.setAttribute('aria-expanded','false');K.setAttribute('aria-controls','menue');K.innerHTML='<img src="studiolo/bilder/siegel.jpg" alt=""><span>Menü</span>';
 const M=D.createElement('div');M.className='menue';M.id='menue';M.setAttribute('role','dialog');M.setAttribute('aria-modal','true');M.setAttribute('aria-label','Menü');
 M.innerHTML='<nav aria-label="Hauptmenü"><ul>'+W.map(a=>{const c=a.cloneNode(false);c.className='';c.textContent=a.querySelector('.weg-name').textContent;return'<li>'+c.outerHTML+'</li>'}).join('')+'</ul></nav><div class="menue-bild" aria-hidden="true">'+W.map(a=>`<img data-gross="${a.querySelector('img').getAttribute('src').replace('.jpg','-gross.jpg')}" alt="">`).join('')+'</div>';
 D.body.prepend(K,M);const L=[...M.querySelectorAll('a')],B=[...M.querySelectorAll('img')];let offen=false;
 const zeig=i=>{L.forEach((a,j)=>a.classList.toggle('da',i===j));B.forEach((b,j)=>b.classList.toggle('da',i===j))},stell=(o,f)=>{offen=o;if(o)B.forEach(b=>{if(b.dataset.gross){b.src=b.dataset.gross;b.removeAttribute('data-gross')}});R.classList.toggle('menue-offen',o);K.setAttribute('aria-expanded',o);K.lastChild.innerHTML=o?'<svg viewBox="0 0 24 24" width="30" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>':'Menü';o?K.setAttribute('aria-label','Menü schließen'):K.removeAttribute('aria-label');K.classList.remove('weg-da');[$('main'),$('.fuss')].forEach(e=>{e.inert=o});if(!o&&f)K.focus()};zeig(0);
 K.addEventListener('click',()=>stell(!offen,true));L.forEach((a,i)=>{a.addEventListener('pointerenter',()=>zeig(i));a.addEventListener('focus',()=>zeig(i));a.addEventListener('click',()=>stell(false))});
 addEventListener('keydown',e=>{if(!offen)return;if(e.key==='Escape')return stell(false,true);if(e.key!=='Tab')return;const F=[K,...L],i=F.indexOf(D.activeElement);e.preventDefault();F[(i+(e.shiftKey?-1:1)+F.length)%F.length].focus()});addEventListener('pageshow',e=>{if(e.persisted)stell(false)});
 let a=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-a)<14)return;K.classList.toggle('weg-da',!offen&&y>a&&y>innerHeight*.6);a=y},{passive:true})})()})();
