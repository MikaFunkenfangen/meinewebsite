// Grüne Seelen: Beim Scrollen geht man in den Park hinein. Der gemalte Park ist die Ferne, einzelne Bäume davor kommen näher und ziehen links und rechts vorbei.
(()=>{const U=window.unter,D=document,$=s=>D.querySelector(s),{klemm,glatt}=U,ferne=$('.w-wald'),bild=$('.w-wald img'),welt=$('.welt'),gruen=$('.w-gruen');if(U.still||!ferne||!gruen)return;
const P='../studiolo/bilder/wald-',lage=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
// b: Bild, q: Breite/Höhe, s: Stamm im Bild (Anteil der Breite), f: Fußpunkt (Anteil der Höhe), x: seitlicher Abstand vom Weg, h: Höhe, g: Fuß unter dem Horizont, d: Entfernung (1 = Ende des Weges), um: gespiegelt; die Werte in m gelten im Hochformat
const C={b:'c',q:1517/1800,s:.43,f:.965},E={b:'b',q:1388/2000,s:.69,f:.975},O=Object.assign,A=[
 O({x:.18,h:.3,g:.014,d:1.3,m:{x:.32,h:.28}},C),
 O({um:1,x:-.19,h:.36,g:.016,d:1.17,m:{x:-.34,h:.31}},C),
 O({x:.27,h:.42,g:.028,d:1.02,m:{x:.42,h:.36}},C),
 O({um:1,x:-.31,h:.6,g:.036,d:.86,m:{x:-.46,h:.46}},E),
 O({um:1,x:.41,h:.74,g:.055,d:.72,m:{x:.46,h:.56}},E),
 O({x:-.47,h:.86,g:.08,d:.58,m:{x:-.52,h:.68}},C),
 {b:'a',q:1568/2400,s:.71,f:.965,x:.43,h:1.5,g:.14,d:.47,m:{x:.44,h:1.15}},
 {b:'d',q:1170/2400,s:.7,f:.965,x:-.45,h:1.75,g:.22,d:.4,m:{x:-.36,h:1.25}}];
const wald=D.createElement('div');wald.className='baeume';ferne.after(wald);let B=0,H=0,cx=0,hor=0,o0=0,mitte=1,ende=1,c=-1,da=null,sig='',hoch=false,gemessen=false,geholt=false,viele=8;
// Jeder Baum wird schon weit vorher fertig entpackt auf eine eigene Leinwand gelegt, einer nach dem anderen: so stockt nichts, wenn er auftaucht
const hol=async()=>{geholt=true;const klein=Math.min(innerWidth,innerHeight)*Math.min(devicePixelRatio||1,2)<850||leistung.stufe>0,V={};
 for(const [n,a] of A.map((a,n)=>[n,a]).reverse()){if(!dabei(n))continue;const q=P+a.b+(klein||a.d>1?'-klein':'')+'.avif';
  try{const b=V[q]||(V[q]=await fetch(q).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>createImageBitmap(b))),k=D.createElement('canvas');k.width=b.width;k.height=b.height;k.getContext('2d').drawImage(b,0,0);a.i=k;wald.append(k);wald.prepend(...A.filter(x=>x.i).map(x=>x.i));stell();a.da=true;a.zart=0;sig='';await new Promise(f=>setTimeout(f,60))}catch(e){}}
 for(const q in V)V[q].close&&V[q].close()};
const dabei=n=>viele>7||n>=8-viele&&n!==3;
const wahl=()=>{viele=[8,6,4][leistung.stufe];sig=''};leistung.bei.push(wahl);wahl();
// jeder Baum liegt in seiner größten Größe bereit und wird nur verschoben und skaliert
const stell=()=>{A.forEach(a=>{const m=hoch&&a.m||a;a.X=m.x*(hoch?H*.62:Math.max(B,H*1.25));a.H=m.h*H;a.w=a.H*a.q;a.G=m.g||a.g;a.S=a.um?1-a.s:a.s;a.gross=(a.i?a.i.height:1000)/Math.min(devicePixelRatio||1,2)/a.H;
  // Bis zur Vergrößerung a.aus ist der Baum ganz am Bildrand vorbei: a.weg ist der Bogen zur Seite, der dafür zum geraden Näherkommen dazukommt
  const l=a.X<0?-1:1,innen=l>0?a.X-a.w*a.S:-a.X-a.w*(1-a.S);a.aus=Math.max(1.8,Math.min(3.2,1.9*a.gross));a.weg=l*Math.max(0,B*.6-innen*a.aus);if(a.i){a.i.style.width=a.w*a.gross+'px';a.i.style.height=a.H*a.gross+'px'}});sig=''};
U.bei.push({messen(h){B=innerWidth;H=$('.welt-halt').offsetHeight;hoch=B<H;cx=B*(hoch?.5:.52);
  const iw=B*1.1,ih=H*1.16,q=hoch?1296/2000:1.5,dh=Math.max(ih,iw/q);hor=(ih-dh)*(hoch?.4:.3)+dh*(hoch?.785:.875);
  o0=lage(gruen)-h*.45;mitte=h*1.6;ende=Math.max(h,lage(welt)+welt.offsetHeight-h*1.1-o0-mitte);stell();gemessen=true},
 lauf(t,y){if(!gemessen)return;if(!geholt&&y>o0-H*4)hol();
  const an=+ferne.style.opacity||0,z=an>.002&&y<o0+mitte+ende+H*1.6;if(z!==da){da=z;wald.style.visibility=z?'visible':'hidden'}if(!z){c=-1;return}
  // die Hälfte des Weges geht man, während das Buch erscheint, den Rest langsam beim Lesen
  const w=y-o0,soll=w<mitte?klemm(w/mitte)*.46:.46+klemm((w-mitte)/ende)*.54;c=c<0||Math.abs(soll-c)>.3?soll:c+(soll-c)*.14;if(Math.abs(soll-c)<.0002)c=soll;
  const T=bild.style.transform,s=c.toFixed(5)+T+an+U.zx.toFixed(3);if(s===sig)return;sig=s;
  const m=/\(([-\d.]+)px, ?([-\d.]+)px/.exec(T)||[0,0,0],X=cx+ +m[1]*.6-U.zx*B*.004,Y=hor+ +m[2],k=1+c*(hoch?.42:.36);
  ferne.style.transform=`translate3d(${(X*(1-k)).toFixed(2)}px,${(Y*(1-k)).toFixed(2)}px,0) scale(${k.toFixed(5)})`;wald.style.opacity=an;
  A.forEach((a,n)=>{if(!a.da)return;const r=1-c/a.d,k=r>.02?1/r:99,w=a.w*k,x=X+(a.X-U.zx*B*.012)*k+a.weg*Math.pow(Math.max(0,k-1)/(a.aus-1),1.6)-w*a.S,v=dabei(n)&&x<B&&x+w>0;if(v!==a.v){a.v=v;a.i.style.visibility=v?'inherit':'hidden'}if(!v)return;
   const g=k/a.gross;if(!a.zart){a.zart=1;a.i.style.opacity=1} // ausgeblendet wird nie: ein Baum verschwindet nur über den Rand
   a.i.style.transform=`translate3d(${(a.um?x+w:x).toFixed(2)}px,${(Y+a.G*H*k-a.H*k*a.f).toFixed(2)}px,0) scale(${(a.um?-g:g).toFixed(5)},${g.toFixed(5)})`})}});
})();
