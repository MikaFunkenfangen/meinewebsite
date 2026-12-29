// Kleiner Pfeil unten in der Mitte: zeigt, dass es weitergeht. Beim Scrollen tritt er zurück, beim Innehalten kommt er wieder, nach dem letzten Raum verschwindet er.
// Antippen gleitet zur nächsten Station: Satz, vier Räume, Kurzvideos. Für Tastatur und Vorlesen ist er nur Schmuck, dort gibt es Menü und Links.
(()=>{const D=document,R=D.documentElement,$=s=>D.querySelector(s),einzug=$('.einzug'),halt=$('.einzug-halt'),raeume=$('.raeume'),shorts=$('.shorts'),titel=$('.titel');if(!einzug||!raeume||!shorts)return;
const still=R.classList.contains('ruhig'),N=D.querySelectorAll('.raum').length,K=D.createElement('button');K.type='button';K.className='weiter';K.tabIndex=-1;K.setAttribute('aria-hidden','true');
K.innerHTML='<span><svg viewBox="0 0 24 30"><path d="M12 2.5v24M4.5 19.5q5 2.6 7.5 7.5 2.5-4.900 7.5-7.5"/></svg></span>';
const oben=e=>e.getBoundingClientRect().top+scrollY;
const ziele=()=>{const H=halt.offsetHeight,ro=oben(raeume),rh=raeume.offsetHeight-H,Z=still?[...D.querySelectorAll('.satz,.raum')].map(oben):[oben(einzug)+(einzug.offsetHeight-H)*.56,...Array.from({length:N},(_,i)=>ro+rh*(i+.6)/N)];return Z.concat(oben(shorts))};
let faehrt=0;const ab=()=>{cancelAnimationFrame(faehrt);faehrt=0};
const fahre=z=>{if(still)return scrollTo({top:z,behavior:'instant'});ab();const a=scrollY,w=z-a,d=Math.min(2200,1000+Math.abs(w)*.5);let s=0;
 const f=t=>{if(!s)s=t;const p=Math.min(1,(t-s)/d);if(window.haltY)return ab();scrollTo({top:a+w*(p<.5?4*p*p*p:1-Math.pow(2-2*p,3)/2),behavior:'instant'});faehrt=p<1?requestAnimationFrame(f):0};faehrt=requestAnimationFrame(f)};
['wheel','touchstart','keydown'].forEach(n=>addEventListener(n,ab,{passive:true}));
K.addEventListener('click',()=>{const y=scrollY,z=ziele().find(x=>x>y+innerHeight*.12);if(z)fahre(z)});
if(still){titel.append(K);K.classList.add('da');return}
let uhr=0;const zeige=()=>{clearTimeout(uhr);if(window.haltY||faehrt||R.classList.contains('laedt')||R.classList.contains('menue-offen')){uhr=setTimeout(zeige,400);return}
 const H=halt.offsetHeight;K.classList.toggle('da',scrollY<oben(raeume)+(raeume.offsetHeight-H)*.97)};
const spaeter=ms=>{clearTimeout(uhr);uhr=setTimeout(zeige,ms)};
addEventListener('scroll',()=>{K.classList.remove('da');spaeter(900)},{passive:true});
D.body.append(K);(window.anfang||Promise.resolve()).then(()=>spaeter(1300))})();
