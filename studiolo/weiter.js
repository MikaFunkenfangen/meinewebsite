// Goldener Pfeil unten in der Mitte: Er bleibt auf jeder Seite stehen, solange es nach unten weitergeht, und verschwindet erst am Seitenende.
// Antippen gleitet ein Stück weiter, auf der Startseite von Station zu Station. Für Tastatur und Vorlesen ist er nur Schmuck, dort gibt es Menü und Links.
(()=>{const D=document,R=D.documentElement,$=s=>D.querySelector(s),einzug=$('.einzug'),halt=$('.einzug-halt'),raeume=$('.raeume'),shorts=$('.shorts'),start=einzug&&raeume&&shorts;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,N=D.querySelectorAll('.raum').length,K=D.createElement('button');K.type='button';K.className='weiter';K.tabIndex=-1;K.setAttribute('aria-hidden','true');
// dunkler Umriss unter dem Gold: so bleibt der Pfeil auf Schnee, Papier und Nachthimmel gleich gut sichtbar
const weg='M12 2.5v24M4.5 19.5q5 2.6 7.5 7.5 2.5-4.900 7.5-7.5';
K.innerHTML=`<span><svg viewBox="0 0 24 30"><defs><linearGradient id="weiter-gold" gradientUnits="userSpaceOnUse" x1="4" y1="2" x2="20" y2="28"><stop offset="0" stop-color="#fff0c4"/><stop offset=".45" stop-color="#f0c264"/><stop offset="1" stop-color="#d79a35"/></linearGradient></defs><path class="saum" d="${weg}"/><path d="${weg}" stroke="url(#weiter-gold)"/></svg></span>`;
const oben=e=>e.getBoundingClientRect().top+scrollY,ende=()=>R.scrollHeight-innerHeight;
const ziele=()=>{if(!start)return[];const H=halt.offsetHeight,ro=oben(raeume),rh=raeume.offsetHeight-H,Z=still?[...D.querySelectorAll('.satz,.raum')].map(oben):[oben(einzug)+(einzug.offsetHeight-H)*.56,...Array.from({length:N},(_,i)=>ro+rh*(i+.6)/N)];return Z.concat(oben(shorts))};
// nach der letzten Station, und auf den Unterseiten: fast eine Bildschirmhöhe weiter, höchstens bis zum nächsten Abschnitt
const naechstes=()=>{const y=scrollY,H=innerHeight,z=ziele().find(x=>x>y+H*.12);if(z)return z;const s=[...D.querySelectorAll('main>section,body>section')].map(oben).find(x=>x>y+H*.25&&x<y+H*1.02);return Math.min(ende(),s||y+H*.8)};
let faehrt=0;const ab=()=>{cancelAnimationFrame(faehrt);faehrt=0};
const fahre=z=>{if(still)return scrollTo({top:z,behavior:'instant'});ab();const a=scrollY,w=z-a,d=Math.min(2200,1000+Math.abs(w)*.5);let s=0;
 const f=t=>{if(!s)s=t;const p=Math.min(1,(t-s)/d);if(window.haltY)return ab();scrollTo({top:a+w*(p<.5?4*p*p*p:1-Math.pow(2-2*p,3)/2),behavior:'instant'});faehrt=p<1?requestAnimationFrame(f):0};faehrt=requestAnimationFrame(f)};
['wheel','touchstart','keydown'].forEach(n=>addEventListener(n,ab,{passive:true}));
K.addEventListener('click',()=>{if(!window.haltY)fahre(naechstes())});
// Hält die Seite kurz an (Ranken wachsen), wird er blasser; wer länger verweilt, den ruft er etwas deutlicher
// In Abschnitten mit viel Text weicht er an den rechten Rand aus, damit er nie auf den Zeilen liegt
const LESEN=[...D.querySelectorAll('.presse,.kontakt,.legal,.fuss,.m-seite main>section:not(:first-of-type)')];
let bereit=false,wartet=false,uhr=0,ruf=0;const pruef=()=>{wartet=false;if(!bereit)return;K.classList.toggle('da',scrollY<ende()-24);K.classList.toggle('ruht',!!window.haltY);const u=innerHeight-24;K.classList.toggle('rand',LESEN.some(e=>{const r=e.getBoundingClientRect();return r.top<u&&r.bottom>u}));clearTimeout(uhr);if(window.haltY)uhr=setTimeout(pruef,250)};
const bald=()=>{if(!wartet){wartet=true;requestAnimationFrame(pruef)}},verweilt=()=>{K.classList.remove('ruft');clearTimeout(ruf);ruf=setTimeout(()=>K.classList.add('ruft'),5000)};
addEventListener('scroll',()=>{bald();verweilt()},{passive:true});addEventListener('resize',bald);if(window.ResizeObserver)new ResizeObserver(bald).observe(D.body);
D.body.append(K);(window.anfang||Promise.resolve()).then(()=>setTimeout(()=>{bereit=true;pruef();verweilt()},start?1300:900))})();
