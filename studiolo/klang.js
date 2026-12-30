// Musik der Startseite: ein Blashorn aus Messing links oben (eigene Zeichnung), das Gegenstück zum Fernrohr. Antippen schaltet die Musik aus und wieder an.
// „Agony of the Flower“, 2:03 bis 2:35, mit weichem Ein- und Ausklang, läuft in Schleife. Browser erlauben Ton oft erst nach der ersten Berührung der Seite, dann setzt er genau dort ein.
(()=>{const D=document,R=D.documentElement,ORT=(D.currentScript?D.currentScript.src:'studiolo/').replace(/[^/]*$/,'');
const css=D.createElement('style');css.textContent=`
.horn{position:fixed;z-index:41;top:max(8px,env(safe-area-inset-top));left:max(8px,min(1.4vw,30px));width:calc(var(--fr,1.6px)*150);height:calc(var(--fr,1.6px)*116);padding:0;border:0;background:none;cursor:pointer;touch-action:manipulation;font:italic max(17px,calc(var(--fr,1.6px)*15))/1 "EB Garamond",serif;color:#ffe9c4;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;transform-origin:0 0;transition:opacity .7s ease-out,transform .7s cubic-bezier(.3,.7,.2,1)}
.laedt .horn{opacity:0}
.horn picture,.horn svg{position:absolute;pointer-events:none}.horn picture{left:calc(var(--fr,1.6px)*-14);top:calc(var(--fr,1.6px)*-6);width:calc(var(--fr,1.6px)*144)}
.horn img{display:block;width:100%;height:auto;filter:drop-shadow(0 calc(var(--fr,1.6px)*5) calc(var(--fr,1.6px)*5) rgba(0,0,0,.5));transition:filter .5s}
.horn svg{left:0;top:0;width:calc(var(--fr,1.6px)*150);height:calc(var(--fr,1.6px)*116);overflow:visible;fill:none;stroke:#ffdf9f;stroke-width:2.1;stroke-linecap:round;filter:drop-shadow(0 0 3px rgba(20,10,3,.9)) drop-shadow(0 0 7px rgba(255,196,96,.55))}
.horn path{opacity:0;transition:opacity .4s}
.horn.an path{animation:klingt 2.1s ease-in-out infinite}.horn.an path:nth-child(2){animation-delay:.28s}.horn.an path:nth-child(3){animation-delay:.56s}
@keyframes klingt{0%,100%{opacity:.28}38%{opacity:1}}
.horn:not(.an) img{filter:drop-shadow(0 calc(var(--fr,1.6px)*5) calc(var(--fr,1.6px)*5) rgba(0,0,0,.5)) brightness(.66) saturate(.8)}
.horn>span{position:absolute;left:calc(var(--fr,1.6px)*4);bottom:0;display:grid;place-items:center;white-space:nowrap;height:max(28px,calc(var(--fr,1.6px)*30));padding:0 .75em .12em;border-radius:5px;background:linear-gradient(#2c1a10,#150c07);box-shadow:0 0 0 1px rgba(226,178,98,.75),0 0 0 3px #1b1009,0 0 0 4px rgba(226,178,98,.32),0 6px 16px rgba(0,0,0,.45);transition:opacity .4s,box-shadow .3s,color .3s}
@media(hover:hover){.horn:hover>span{color:#fff6e2;box-shadow:0 0 0 1px #f0d3a0,0 0 0 3px #1b1009,0 0 0 4px rgba(240,211,160,.6),0 0 30px rgba(255,205,130,.45)}}
.horn:focus{outline:none}.horn:focus-visible>span{outline:2px solid #ffe3b0;outline-offset:6px;opacity:1!important}
.horn.klein{transform:scale(.62)}.horn.klein>span{opacity:0}@media(hover:hover){.horn.klein:hover>span{opacity:1}}
@media(prefers-reduced-motion:reduce){.horn.an path{opacity:.9}}
@media print{.horn{display:none}}`;D.head.append(css);
const K=D.createElement('button');K.type='button';K.className='horn';
K.innerHTML=`<picture><source type="image/avif" srcset="${ORT}bilder/horn.avif"><img src="${ORT}bilder/horn.png" alt="" width="560" height="420" draggable="false"></picture><svg viewBox="0 0 150 116" aria-hidden="true"><path d="M121.2 17.0A36 36 0 0 1 124.2 46.1"/><path d="M128.2 11.2A45 45 0 0 1 132.3 50.4"/><path d="M134.8 4.8A54 54 0 0 1 140.1 55.2"/></svg><span></span>`;
D.body.insertBefore(K,D.querySelector('main'));const schild=K.lastChild;
const A=new Audio;A.loop=true;A.preload='auto';A.volume=0;const LAUT=.8;
let will=true,an=false,stumm=0,bereit=false;
const zeig=()=>{K.classList.toggle('an',an);K.setAttribute('aria-pressed',an);K.setAttribute('aria-label',an?'Musik ausschalten':'Musik einschalten');schild.textContent=an?'Musik an':'Musik aus'};
// Lautstärke gleitet. Auf iPhone und iPad bestimmt sie allein das Gerät, A.volume bleibt dort stehen: Dann gilt der Schritt sofort als erledigt, sonst würde die Musik nie anhalten
const gleite=(z,dann)=>{clearInterval(stumm);const fertig=()=>{clearInterval(stumm);A.volume=z;dann&&dann()},schritt=()=>{const v=A.volume,d=z-v;if(Math.abs(d)<.03)return fertig();A.volume=Math.min(1,Math.max(0,v+Math.sign(d)*.03));if(Math.abs(A.volume-v)<.005)fertig()};stumm=setInterval(schritt,25);schritt()};
const GESTEN=['pointerdown','pointerup','touchend','keydown','click'];
const warte=o=>GESTEN.forEach(n=>(o?addEventListener:removeEventListener)(n,geste,{capture:true,passive:true}));
const stoert=()=>D.hidden||!!D.querySelector('.shorts-box');
const spiel=()=>{if(!bereit||!will||stoert())return;if(!A.src)A.src=ORT+'klang/agony-of-the-flower.m4a';clearInterval(stumm);const p=A.play();if(p)p.then(()=>{if(!will||stoert())return halt();an=true;warte(false);zeig();gleite(LAUT)},()=>{an=false;zeig();if(will)warte(true)})};
const halt=()=>{an=false;zeig();gleite(0,()=>{if(!an)A.pause()})};
function geste(e){if(!an&&!(e.target.closest&&e.target.closest('.horn')))spiel()}
// Entscheidend ist, ob wirklich etwas zu hören ist: Solange Musik läuft, schaltet jedes Antippen sie aus
K.addEventListener('click',()=>{bereit=true;if(will&&(an||!A.paused)){will=false;warte(false);halt()}else{will=true;spiel()}});
// Hält das Gerät die Musik selbst an (Anruf, Kopfhörer, Sperrbildschirm), zeigt das Horn es an und bleibt aus
A.addEventListener('pause',()=>{if(an){an=false;will=false;warte(false);clearInterval(stumm);zeig()}});
// Verlässt man den Reiter oder schaut ein Kurzvideo, schweigt die Musik und kommt danach wieder
const pruef=()=>{if(stoert()){if(an||!A.paused){an=false;clearInterval(stumm);A.volume=0;A.pause();zeig()}}else if(will&&!an)spiel()};
D.addEventListener('visibilitychange',pruef);new MutationObserver(pruef).observe(D.body,{childList:true});addEventListener('pagehide',()=>{an=false;A.pause()});addEventListener('pageshow',e=>{if(e.persisted){an=false;pruef()}});
// Hinter der Tür wird das Horn kleiner, bleibt aber immer erreichbar
let klein=false;const mass=()=>{const k=scrollY>innerHeight*.35;if(k!==klein){klein=k;K.classList.toggle('klein',k)}};addEventListener('scroll',mass,{passive:true});mass();
zeig();(window.anfang||Promise.resolve()).then(()=>{bereit=true;spiel()});window.klang={ton:A,an:()=>an}})();
