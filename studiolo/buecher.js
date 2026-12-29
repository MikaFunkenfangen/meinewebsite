// Bücherseite: Landschaften wandern langsam mit, das blaue Blatt der Kolumnen schiebt sich herein, die Hefte fächern sich auf
(()=>{const U=window.unter,D=document,$=(s,e=D)=>e.querySelector(s),{klemm,glatt}=U,lage=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
const L=[...D.querySelectorAll('.land')].map(e=>({e,b:$('.land-halt img',e),oben:0,hoch:1,z:-1}));
const K=$('.kolumnen'),blatt=$('.kol-halt',K),titel=$('h2',K),hefte=$('.hefte',K),akelei=$('.p-akelei',K),iris=$('.p-iris',K);let kO=0,hO=0,kH=1,steht=false,B=0,hoch=false,alt=-9,hell=false;const staub=$('.staub');
U.bei.push({messen(H){L.forEach(l=>{l.oben=lage(l.e);l.hoch=l.e.offsetHeight;l.z=-1});kO=lage(K);hO=lage(hefte);kH=K.offsetHeight;B=innerWidth;steht=getComputedStyle($('.kol-halt',K)).position==='sticky';hoch=getComputedStyle(hefte).display==='flex';alt=-9},
 lauf(t,y,H){const m=y+H*.55,h=L.some(l=>m>l.oben&&m<l.oben+l.hoch)||(m>kO&&m<kO+kH);if(h!==hell){hell=h;staub.classList.toggle('weg',h)}if(U.still)return;
  for(const l of L){if(y+H<l.oben||y>l.oben+l.hoch)continue;const z=klemm((y+H-l.oben)/(l.hoch+H));if(Math.abs(z-l.z)>.0002){l.z=z;l.b.style.transform=`translate3d(0,${(z*-.16*H).toFixed(1)}px,0)`}}
  if(y===alt||y+H<kO||y>kO+kH)return;alt=y;
  const rein=klemm((y+H-kO)/H),r=glatt(rein),halt=steht?klemm((y-kO)/Math.max(1,kH-H)):0,ganz=(rein+halt)/2;
  blatt.style.clipPath=r<1?`inset(0 ${((1-r)*.05*B).toFixed(1)}px)`:'';
  titel.style.transform=`translate3d(${((1-r)*(hoch?0:.11)*B).toFixed(1)}px,0,0)`;
  akelei.style.transform=`translate3d(0,${((.62-ganz)*.3*H).toFixed(1)}px,0)`;iris.style.transform=`translate3d(0,${((.5-ganz)*-.36*H).toFixed(1)}px,0)`;
  hefte.style.setProperty('--o',glatt(steht?(rein-.45)+halt*.6:(y+H*.92-hO)/(H*.6)).toFixed(4));hefte.style.setProperty('--z',(steht?halt:klemm((y+H*.8-hO)/(H*.75))).toFixed(4))}});
U.los()})();
