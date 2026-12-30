// Goldener Pfeil unten in der Mitte: Er bleibt auf jeder Seite stehen, solange es nach unten weitergeht, und verschwindet erst am Seitenende.
// Antippen gleitet ein Stück weiter, auf der Startseite von Station zu Station. Für Tastatur und Vorlesen ist er nur Schmuck, dort gibt es Menü und Links.
(()=>{const D=document,R=D.documentElement,$=s=>D.querySelector(s),einzug=$('.einzug'),halt=$('.einzug-halt'),raeume=$('.raeume'),shorts=$('.shorts'),start=einzug&&raeume&&shorts;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,N=D.querySelectorAll('.raum').length,K=D.createElement('button');K.type='button';K.className='weiter';K.tabIndex=-1;K.setAttribute('aria-hidden','true');
// Er ist geformt wie der Zeiger einer alten Himmelsuhr: Knauf, gedrechselter Schaft, geschliffene Spitze mit eingerollten Enden (eigene Zeichnung)
const ort=D.currentScript.src.replace(/weiter\.js.*$/,'bilder/zeiger');
K.innerHTML=`<span><picture><source type="image/avif" srcset="${ort}.avif"><img src="${ort}.png" alt="" width="185" height="330" draggable="false"></picture></span>`;
const oben=e=>e.getBoundingClientRect().top+scrollY,ende=()=>R.scrollHeight-innerHeight;
const ziele=()=>{if(!start)return[];const H=halt.offsetHeight,ro=oben(raeume),rh=raeume.offsetHeight-H,Z=still?[...D.querySelectorAll('.satz,.raum')].map(oben):[oben(einzug)+(einzug.offsetHeight-H)*.56,...Array.from({length:N},(_,i)=>ro+rh*(i+.6)/N)];return Z.concat(oben(shorts))};
// nach der letzten Station, und auf den Unterseiten: fast eine Bildschirmhöhe weiter, höchstens bis zum nächsten Abschnitt
const naechstes=()=>{const y=scrollY,H=innerHeight,z=ziele().find(x=>x>y+H*.12);if(z)return z;const s=[...D.querySelectorAll('main>section,body>section')].map(oben).find(x=>x>y+H*.25&&x<y+H*1.02);let w=H*.8;
 // Steigen gerade die Buchseiten herein, fährt er so weit, bis sie stehen und er frei unter ihnen liegt
 for(const e of D.querySelectorAll('.reise.fest')){const o=e.getBoundingClientRect().top;if(o>H*.12&&o>w&&o-w<H*.65){w=o+2;break}}
 return Math.min(ende(),w!==H*.8?y+w:s||y+w)};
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
