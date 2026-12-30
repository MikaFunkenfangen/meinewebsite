// Der Mond: die Mondkarte des Johannes Hevelius von 1647, auf eine Kugel gelegt und von der Seite beleuchtet.
// Er zieht hinter Rahmen, Bergen und Figuren vorbei und nimmt dabei zu und wieder ab.
// Bei Hexenwerk steht er als Mondfinsternis: kupferrot im Erdschatten, nur eine schmale Sichel leuchtet noch und verlischt beim Weiterscrollen.
// Bei den Büchern, den Kurzvideos und „Bekannt aus“ erscheint er bewusst nicht.
// Hinter der Tür zeichnet ihn zimmer.js mit derselben Formel. Gerechnet wird nur beim Scrollen.
window.mondFormel=`
vec4 mondbild(sampler2D bild,vec2 p,vec2 dreh,vec3 L,float px){float r=length(p);vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
 float a=cos(dreh.x),b=sin(dreh.x),c=cos(dreh.y),d=sin(dreh.y);vec3 q=vec3(n.x*a+n.z*b,n.y,n.z*a-n.x*b);q=vec3(q.x,q.y*c-q.z*d,q.y*d+q.z*c);
 float k=texture2D(bild,q.xy*.455+.5).r;k=mix(.72,smoothstep(.36,.98,k),smoothstep(-.02,.2,q.z));
 float s=dot(n,L),licht=smoothstep(-.1,.42,s+(k-.6)*.12);
 vec3 f=mix(vec3(.47,.35,.23),vec3(1.,.95,.82),k)*(licht*(.74+.3*n.z)+.13);
 float rand=1.-smoothstep(1.-px,1.+px*.3,r),h=clamp((2.-r),0.,1.);
 h=h*h*h*(.34+.16*max(0.,dot(p/max(r,.001),L.xy)));float da=.4+.6*max(0.,L.z);
 vec3 schein=vec3(1.,.84,.58)*h*da;return mix(vec4(schein,h*da),vec4(f,1.),rand);}`;
// Mondlauf: [Weg 0–1, Winkel des Lichts] von Sichel über Vollmond wieder zur Sichel
window.mondLicht=g=>[Math.sin(g)*.97,.24*Math.sin(Math.abs(g)),Math.cos(g)];
(()=>{const D=document,still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>D.querySelector(s),klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),weich=x=>x*x*(3-2*x),L=window.leistung||{};
// Bahnen: [q, x, y, Durchmesser, Lichtwinkel]. x und y in Anteilen des Raums, Durchmesser in Höhen (quer) oder Breiten (hoch)
// Bei „finster“ steht an letzter Stelle statt des Lichtwinkels, wie weit die Mitte des Erdschattens entfernt ist (in Mondhalbmessern, unter 1,5 ist die Finsternis total)
// Unterseiten geben ihre eigenen Bahnen über window.mondBahnen vor; „lauf“ ist dort der Abschnitt, dessen Weg zählt
const ORT=window.mondOrt||'studiolo/bilder/',O=(window.mondBahnen||[
 {o:'.r-mich',quer:[[0,.33,-.2,.18,.7],[.55,.5,.25,.36,.5],[1.3,.66,.5,.22,.35]],hoch:[[0,-.15,-.05,.2,.7],[.55,.13,.1,.34,.5],[1.3,.5,.26,.2,.35]]},
 {o:'.r-musik',nach:'.himmelsscheibe',quer:[[0,.22,1.05,.3,.45],[.55,.435,.3,.3,.25],[1.3,.7,.02,.5,.12]],hoch:[[0,.1,.75,.24,.45],[.55,.82,.1,.32,.25],[1.3,1.05,-.05,.5,.12]]},
 {o:'.r-hexe',nach:'.kreis',finster:true,quer:[[0,1.02,.8,.24,2.5],[.55,.805,.3,.54,1.74],[1.3,.72,.16,.6,1.3]],hoch:[[0,1.1,.7,.3,2.5],[.55,.36,.36,.6,1.74],[1.3,.14,.14,.7,1.3]]},
 {o:'.kontakt',nach:'.grund',quer:[[0,.22,-.04,.2,-.5],[.46,.27,.2,.32,-.62],[.86,.32,.74,.28,-.75]],hoch:[[0,.95,-.05,.26,-.6],[.5,.8,.1,.36,-.72],[1,.88,.17,.32,-.85]]}
]).map(p=>{p.e=$(p.o);if(!p.e)return null;const c=p.c=D.createElement('canvas');c.className='mond';c.setAttribute('aria-hidden','true');const v=p.nach&&p.e.querySelector(p.nach);v?v.after(c):p.e.prepend(c);p.x=c.getContext('2d');return p}).filter(Boolean);
// Kontakt: die Berge liegen noch einmal vor dem Mond, damit er dahinter untergehen kann
const K=window.mondBahnen?null:O.find(p=>p.o==='.kontakt');let fels=null;if(K){fels=D.createElement('div');fels.className='fels';fels.setAttribute('aria-hidden','true');const q=K.e.querySelector('.grund');fels.innerHTML=q?q.innerHTML:'';K.c.after(fels)}
const b=new Image();let da=false,g=null,U={},gc=null,hoch=false,raeume=$('.raeume'),ro=0,rh=1,H=1,alt=null;
const einfach=()=>(L.stufe||0)>1;
const bau=()=>{gc=D.createElement('canvas');gc.width=gc.height=8;try{g=einfach()?null:gc.getContext('webgl',{alpha:true,antialias:false,powerPreference:'low-power'})}catch(e){}if(!g)return;
 try{const s=(a,t)=>{const o=g.createShader(a);g.shaderSource(o,t);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o},P=g.createProgram();
 g.attachShader(P,s(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*2.;gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,s(g.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 dreh;uniform vec3 L;uniform float px,schatten;'+window.mondFormel+`
 vec4 finsternis(vec4 m,vec2 p){float r=length(p),e=length(p-vec2(-.8,.6)*schatten),um=1.-smoothstep(2.36,2.7,e),k=smoothstep(.05,1.12,dot(m.rgb,vec3(.3,.5,.2)));
  vec3 rot=mix(vec3(.15,.035,.018),vec3(.74,.27,.135),k)*(.42+.62*smoothstep(.75,2.55,e));float hell=max(0.,dot(p/max(r,.001),vec2(.8,-.6)))*smoothstep(1.4,1.9,schatten);
  vec3 hof=mix(vec3(.62,.2,.09),vec3(1.,.72,.44),hell*.8);float rand=1.-smoothstep(1.-px,1.+px*.3,r),st=.85+.15*hell;return mix(vec4(hof*m.a*st,m.a*st),vec4(mix(m.rgb*.92,rot,um),1.),rand);}
 void main(){vec4 m=mondbild(t,v,dreh,L,px);gl_FragColor=schatten>0.?finsternis(m,v):m;}`));
 g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw 0;g.useProgram(P);for(const n of['dreh','L','px','schatten'])U[n]=g.getUniformLocation(P,n);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
 g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,b);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}catch(e){g=null}};
// Zeichnet eine Mondphase in die Leinwand eines Raums
const male=(p,w,dx,dy)=>{const n=p.c.width,l=window.mondLicht(p.finster?0:w);if(n<2)return;if(g&&!g.isContextLost()&&!einfach()){if(gc.width!==n)gc.width=gc.height=n;g.viewport(0,0,n,n);g.uniform2f(U.dreh,dx,dy);g.uniform3f(U.L,l[0],l[1],l[2]);g.uniform1f(U.px,6/n);g.uniform1f(U.schatten,p.finster?w:0);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLE_STRIP,0,4);p.x.clearRect(0,0,n,n);p.x.drawImage(gc,0,0);return}
 const x=p.x,m=n/2,r=n/4;x.clearRect(0,0,n,n);let f=x.createRadialGradient(m,m,r*.96,m,m,m);const hof=p.finster?'rgba(190,74,34,':'rgba(255,214,148,';f.addColorStop(0,hof+'.36)');f.addColorStop(.4,hof+'.09)');f.addColorStop(1,hof+'0)');x.fillStyle=f;x.fillRect(0,0,n,n);
 x.save();x.beginPath();x.arc(m,m,r,0,7);x.clip();x.drawImage(b,m-r*1.09,m-r*1.09,r*2.18,r*2.18);x.globalCompositeOperation='multiply';x.fillStyle='#ffedc8';x.fillRect(0,0,n,n);f=x.createRadialGradient(m+l[0]*r*1.1,m-l[1]*r,r*.3,m+l[0]*r*.75,m-l[1]*r,r*(1.05+l[2]*.75));f.addColorStop(0,'#fff');f.addColorStop(.66,'#f0e2c6');f.addColorStop(1,'#1b130c');x.fillStyle=f;x.fillRect(0,0,n,n);
 if(p.finster){const X=m-.8*w*r,Y=m-.6*w*r;f=x.createRadialGradient(X,Y,0,X,Y,r*2.64);[[0,'#2c0a05'],[.3,'#45130a'],[.62,'#782612'],[.9,'#bd4d27'],[.955,'#d98a5c'],[1,'#fff']].forEach(a=>f.addColorStop(a[0],a[1]));x.fillStyle=f;x.fillRect(0,0,n,n)}x.restore()};
const stelle=(B,q)=>{let i=0;while(i<B.length-2&&q>B[i+1][0])i++;const a=B[i],c=B[i+1],t=klemm((q-a[0])/(c[0]-a[0])),s=i?1-(1-t)*(1-t*.35):t*(2-t);return a.map((v,j)=>v+(c[j]-v)*(j===4?t:s*.6+weich(t)*.4))};
const mess=()=>{H=innerHeight;hoch=innerWidth<861&&innerHeight>innerWidth||innerHeight>innerWidth*1.05;if(raeume){ro=raeume.getBoundingClientRect().top+scrollY;rh=raeume.offsetHeight-$('.raeume-halt').offsetHeight}
 const d=Math.min(devicePixelRatio||1,L.stufe?1:1.75);O.forEach(p=>{const e=p.e;p.B=hoch?p.hoch:p.quer;p.w=e.clientWidth;p.h=Math.min(e.clientHeight,innerHeight*1.12);const l=p.lauf?$(p.lauf):e;p.oben=l.getBoundingClientRect().top+scrollY;p.hh=l.offsetHeight;p.nr=raeume?[...raeume.querySelectorAll('.raum')].indexOf(e):-1;p.raum=p.nr>=0&&!still;
  p.u=hoch?Math.min(p.w,p.h*.62):p.h;p.max=Math.max(...p.B.map(b=>b[3]))*p.u;const s=Math.round(p.max*2);p.s=s;p.c.style.width=p.c.style.height=s+'px';const n=Math.min(einfach()?420:1200,Math.round(s*d));if(p.c.width!==n){p.c.width=p.c.height=n}p.key=''});
 if(fels){const s=Math.max(K.e.clientWidth/16,K.e.clientHeight/9),w=16*s,h=9*s;fels.style.width=w+'px';fels.style.left=(K.e.clientWidth-w)*.3+'px';fels.style.height=h+'px';fels.style.top=(K.e.clientHeight-h)*.5+'px'}
 bild(alt===null?scrollY:alt)};
const bild=y=>{alt=y;if(!da)return;O.forEach(p=>{let q;if(p.raum){q=(y-ro)/rh*4-p.nr;if(q<-.02||q>1.32&&p.nr<3)return;q=klemm(q,0,1.3)}else if(still)q=.55;else{q=(y+H-p.oben)/(p.hh+H);if(q<-.05||q>1.05)return;q=klemm(q)}
 const s=stelle(p.B,q),d=s[3]*p.u,zx=(window.zeiger||0)*-18*s[3],zy=(window.zeigerY||0)*-10*s[3],f=d/p.max;p.c.style.transform=`translate3d(${(s[1]*p.w+zx-p.s/2).toFixed(1)}px,${(s[2]*p.h+zy-p.s/2).toFixed(1)}px,0) scale(${f.toFixed(4)})`;
 const dx=einfach()?0:(q-.5)*-.75,dy=einfach()?0:(q-.5)*.22,w=einfach()?p.B[1][4]:s[4],k=w.toFixed(2)+dx.toFixed(2);if(k!==p.key){p.key=k;male(p,w,dx,dy)}})};
let alter=false;b.onload=()=>{da=true;bau();mess()};b.onerror=()=>{if(!alter){alter=true;b.src=ORT+'mond.jpg'}};
b.src=ORT+'mond'+(Math.min(innerWidth,innerHeight)*(devicePixelRatio||1)<1000||einfach()?'-klein':'')+'.avif';
window.mond={bild};L.vermessen?L.vermessen(mess):(mess(),addEventListener('resize',mess));L.bei&&L.bei.push(mess)})();
