// „Über mich“: Blick aus dem Kerzenlicht in die Kuppel, durch ihre Öffnung ins Freie, dann der Weg durch den Wald
(()=>{const U=window.unter,{klemm,glatt,raus}=U,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];if(U.still){U.los();return}
const A=$('.aufstieg'),kuppel=$('.kuppel'),himmel=$('.himmel'),kerze=$('.kerze'),name=$('.name'),dunkel=$('.dunkel'),ein=$$('.einleitung'),zeilen=$$('.zitat span'),bl=$$('.blueten img'),K=$('.kreuzgang-halt picture'),UR=$('.ursprung'),W=$('.wald'),wb=$('.wald .halt>picture'),st=$$('.station');
let ao=0,ah=1,uo=0,uh=1,wo=0,wh=1,kw=1,kh=1,ww=1,whh=1,B=1,HH=1,alt=-1,az=9;const hochkant=()=>B<HH;
const mix=(a,b,t)=>a+(b-a)*t,zeig=(e,o)=>{o=o<.004?0:o;const s=o.toFixed(3);if(e._o===s)return;e._o=s;e.style.opacity=s;e.style.visibility=o?'visible':'hidden'};
// Kamera auf einem Gemälde: Blickpunkt (Anteil am Bild) und Vergrößerung, nie über den Bildrand hinaus
const kamera=(e,w,h,fx,fy,z,sy=.5)=>{const x=klemm(B/2-fx*w*z,B-w*z,0),y=klemm(HH*sy-fy*h*z,HH-h*z,0);e.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${z.toFixed(4)})`;return[x+fx*w*z,y+fy*h*z]};
// Fahrplan der Kamera in der Kuppel: Fortschritt, Blickpunkt x/y, Vergrößerung
const F=[[0,.5,.7,1.12],[.16,.5,.64,1.12],[.36,.51,.4,1.1],[.52,.5245,.16,1.5],[.64,.5245,.1162,2.3],[.8,.5245,.1162,15]];
const fahrt=p=>{let i=0;while(i<F.length-2&&p>F[i+1][0])i++;const a=F[i],b=F[i+1],t=klemm((p-a[0])/(b[0]-a[0])),g=i===F.length-2?t*t:t*t*(3-2*t);return[mix(a[1],b[1],g),mix(a[2],b[2],g),Math.exp(mix(Math.log(a[3]),Math.log(b[3]),g))]};
// Gänseblümchen: Start, Richtung, Größe, Drehung
const Z=bl.map((_,i)=>({s:.4+i*.026,x:Math.sin(i*2.4)*.46,g:.5+((i*37)%10)/11,d:i%2?1:-1,f:i*1.7}));
const aufstieg=(t,y)=>{const p=klemm((y-ao)/ah),k=glatt((p-.07)/.11);
 zeig(kerze,1-k);if(k<1)kerze.style.transform=`scale(${(1.02+p*1.1).toFixed(4)})`;zeig(name,1-glatt((p-.045)/.08));name.style.transform=`translate3d(0,${hochkant()?'':'calc(-50% + '}${(-p*HH*.7).toFixed(1)}px${hochkant()?'':')'},0)`;
 const[fx,fy,z]=fahrt(p),durch=glatt((z-4.2)/6);zeig(kuppel,k>0||p>0?1-durch:1);let o=[B/2,HH*.3];if(durch<1)o=kamera(kuppel,kw,kh,fx,fy,z,mix(.62,mix(.24,.5,glatt((p-.7)/.1)),glatt((p-.3)/.24)));
 // der Himmel sinkt, bis der See zu sehen ist
 const h=glatt((p-.62)/.36);himmel.style.transform=`translate3d(${(U.zx*-9).toFixed(1)}px,0,0) scale(${(1.62-h*.56).toFixed(4)})`;
 const e1=glatt((p-.165)/.045)*(1-glatt((p-.265)/.035)),e2=glatt((p-.295)/.045)*(1-glatt((p-.425)/.035));[e1,e2].forEach((o,i)=>{zeig(ein[i],o);if(o)ein[i].style.transform=`translate3d(0,calc(-50% + ${((i?.36:.215)-p)*HH*.9}px),0)`});
 const q=glatt((p-.46)/.04);dunkel.style.opacity=(Math.max(e1,e2)*.62+(q*(1-glatt((p-.64)/.1)))*.2+glatt((p-.64)/.12)*.4).toFixed(3);
 zeilen.forEach((e,i)=>{const a=[.47,.52,.72,.775][i],o=glatt((p-a)/.045)*(1-glatt((p-.985)/.03)*.0);zeig(e,o);if(o<1)e.style.transform=`translate3d(0,${((1-raus((p-a)/.06))*HH*.06).toFixed(1)}px,0)`;else if(e._f!==1){e.style.transform='none'}e._f=o===1?1:0});
 Z.forEach((f,i)=>{const e=bl[i],q=(p-f.s)/.3;if(q<=0||q>=1)return zeig(e,0);const w=t*.0006+f.f,s=(.06+Math.pow(q,1.25)*1.25)*f.g,X=o[0]+f.x*B*Math.pow(q,1.1)+Math.sin(w)*B*.012-e.offsetWidth/2,Y=klemm(o[1],HH*.08,HH*.5)+(Math.pow(q,1.7)*1.12-.02*Math.sin(w*1.3))*HH-e.offsetHeight/2;
  zeig(e,klemm(q*9)*klemm((1-q)*8));e.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0) rotateX(${(Math.sin(q*7+f.f)*52).toFixed(1)}deg) rotateY(${(Math.cos(q*6+f.f)*46).toFixed(1)}deg) rotate(${(f.d*q*230).toFixed(1)}deg) scale(${s.toFixed(3)})`})};
const wald=(t,y)=>{const p=klemm((y-wo)/wh);kamera(wb,ww,whh,mix(.5,.46,p),mix(.56,.36,glatt(p)),1.02+p*.85,.5);
 st.forEach((e,i)=>{const d=p*4.12-i-.42,o=d<0?glatt((d+.46)/.3):(i===3?1:1-glatt((d-.3)/.24));zeig(e,o);if(!o)return;const s=d<0?1+d*.62:1+d*d*(i===3?.06:hochkant()?.5:1.5);e.style.transform=`translate3d(${((i%2?1:-1)*d*B*.03).toFixed(1)}px,calc(-50% + ${(d<0?d*HH*-.02:d*HH*.1*(i===3?.4:1)).toFixed(1)}px),0) scale(${s.toFixed(4)})`})};
U.bei.push({messen(H){B=innerWidth;const L=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};HH=$('.aufstieg .halt').offsetHeight;ao=L(A);ah=A.offsetHeight-HH;uo=L(UR);uh=UR.offsetHeight;wo=L(W);wh=W.offsetHeight-HH;kw=kuppel.offsetWidth;kh=kuppel.offsetHeight;ww=wb.offsetWidth;whh=wb.offsetHeight;alt=-1},
 lauf(t,y){const bewegt=y!==alt;alt=y;if(y<ao+ah+HH)aufstieg(t,y);if(!bewegt&&Math.abs(U.zx-az)<.001)return;az=U.zx;
  if(y+HH>uo&&y<uo+uh){const q=(y+HH-uo)/(uh+HH);K.style.transform=`translate3d(${((.5-q)*B*.085-U.zx*8).toFixed(1)}px,${((.5-q)*HH*.05).toFixed(1)}px,0) scale(${(1+q*.06).toFixed(4)})`}
  if(y+HH>wo&&y<wo+wh+HH)wald(t,y)}});U.los()})();
