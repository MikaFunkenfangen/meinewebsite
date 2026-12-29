// Das Studierzimmer: ein eigens gebautes Zimmer aus Holzprofilen, Pilastern und Bücherregalen. Farbe und Licht sind vorberechnet (raum-*.avif), das Netz steht in raum.bin.
// Beim Laden gehen die Türen auf, beim Scrollen geht man hindurch in die Landschaft. Gezeichnet wird nur, wenn sich etwas bewegt.
(()=>{const D=document,T=D.querySelector('.einzug'),C=D.querySelector('.zimmer');if(!T||!C)return;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,R=D.documentElement,klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),glatt=x=>{x=klemm(x);return x*x*(3-2*x)};
let g=null;try{g=C.getContext('webgl',{antialias:true,alpha:false,powerPreference:'low-power'})}catch(e){}
// Ohne 3D-Grafik: derselbe Gang durch die Tür, aus zwei Bildern gebaut
const ohne=()=>{if(R.classList.contains('ohne-gl'))return;R.classList.add('ohne-gl');const h=document.querySelector('.einzug-halt'),a=document.createElement('div'),b=document.createElement('div');a.className='ersatz ersatz-zimmer';b.className='ersatz ersatz-land';h.prepend(a,b);const offen=document.createElement('div');offen.className='ersatz ersatz-offen';a.append(offen);
 // erst einblenden, wenn die Bilder ganz da sind, sonst bauen sie sich streifenweise auf
 a.style.opacity='0';a.style.transition='opacity .7s ease-out';const da=()=>{a.style.opacity='1'},hol=n=>new Promise(ja=>{const i=new Image;i.onload=()=>i.decode?i.decode().then(ja,ja):ja();i.onerror=ja;i.src='studiolo/bilder/'+n+'.jpg'});Promise.all([hol('zimmer'),window.anfang]).then(da);
 const bild=y=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const e=h.parentNode,p=Math.min(1,Math.max(0,(y-e.offsetTop)/((e.offsetHeight-h.offsetHeight)*.45))),f=Math.min(1,Math.max(0,(p-.45)/.4));offen.style.opacity=(x=>x*x*(3-2*x))(Math.min(1,p/.38)).toFixed(3);a.style.transform='scale('+(1+p*p*3).toFixed(4)+')';a.style.visibility=f>=1?'hidden':'';b.style.opacity=(f*f*(3-2*f)).toFixed(3);b.style.transform='scale('+(1.16-p*.1).toFixed(4)+')'};window.zimmer={bild};bild(scrollY)};if(!g||g.isContextLost())return ohne();
const VS='attribute vec3 p;attribute vec2 u;uniform mat4 m;uniform vec4 blatt;varying vec2 v;varying vec3 w;void main(){v=u;vec3 q=p;if(blatt.w!=0.){float x=p.x*blatt.w;q=vec3(blatt.x+x*cos(blatt.y),p.y,blatt.z-abs(p.x)*sin(blatt.y));}w=q;gl_Position=m*vec4(q,1.);}';
const FS=`precision highp float;varying vec2 v;varying vec3 w;uniform sampler2D t;uniform float art,auf,licht;uniform vec3 oeff;uniform vec3 ton;uniform vec3 mL,mD;${window.mondFormel}
void main(){if(art>3.5){vec2 k=v*4.-2.;vec4 m=mondbild(t,k,mD.xy,mL,mD.z);float ra=smoothstep(.97,1.02,length(k));m.rgb+=vec3(.2,.16,.11)*(1.-ra)*(1.-m.r);gl_FragColor=vec4(m.rgb*(1.+ra*.5),m.a*(1.-ra*.7));return;}vec4 c=texture2D(t,v);
 if(art>1.5){gl_FragColor=vec4(c.rgb*ton,c.a);return;}
 vec3 L=vec3(.2,-.5,1.);float s=max(w.z+.32,0.);vec2 q=w.xy-L.xy*s;float r=.012+s*.055,h=oeff.x*.5*auf;
 float an=smoothstep(-r,r,h-abs(q.x-oeff.z))*smoothstep(-r,r,oeff.y-q.y)*smoothstep(-r,r,q.y+.02)*step(-.319,w.z);
 float ecke=smoothstep(0.,.26,.923-abs(w.x)+(art>.5?1.:0.))*.45+.55;float unten=.62+.38*smoothstep(0.,.35,w.y+(abs(w.x)<.92&&w.y<.002?.4:0.));
 float d=length(vec3(w.x-oeff.z,w.y-.7,w.z+.3));float streu=auf*mix(.62,.34,step(.5,art))/(1.+d*d*1.5);
 float tief=1.-.62*smoothstep(.35,1.5,w.z);
 vec3 f=c.rgb*(vec3(.74,.68,.62)*tief*ecke*unten+vec3(1.,.83,.6)*(streu+an*licht)*ton);
 gl_FragColor=vec4(f,1.);}`;
const baue=(a,s)=>{const o=g.createShader(a);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o};
// Raum: Farbe mal vorberechnetes Licht (Leuchter innen, Türspalt, offene Tür) und ein weicher Glanz der Türöffnung auf dem Holz
const VR='attribute vec3 p;attribute vec2 u;attribute vec4 n;uniform mat4 m;varying vec2 v;varying vec3 w,o;varying float s;void main(){v=vec2(u.x,1.-u.y);w=p*3.2767;o=n.xyz;s=n.w*127.;gl_Position=m*vec4(w,1.);}';
const FR=`precision highp float;varying vec2 v;varying vec3 w,o;varying float s;uniform sampler2D t,t1,t2,t3;uniform vec3 a,auge;uniform vec4 spalt;
vec3 li(sampler2D b){vec3 c=texture2D(b,v).rgb;return c*c*4.;}
void main(){vec3 c=texture2D(t,v).rgb,N=normalize(o),V=normalize(auge-w),l=li(t1)*a.x+li(t2)*a.y+li(t3)*a.z;float k=dot(c,vec3(.4));c=c*c;
 vec3 r=reflect(-V,N);float z=r.z<-.02?(-.32-w.z)/r.z:-1.;vec2 q=w.xy+r.xy*z;float boden=step(2.5,s)*step(s,3.5),b=(.03+boden*.05)+abs(z)*(.05+.08*(1.-boden));
 float g=z>0.?smoothstep(-b,b,spalt.y-abs(q.x-spalt.x))*smoothstep(-b,b,spalt.z-q.y)*smoothstep(-b,b,q.y+.02):0.;float f=(.03+.3*boden*pow(1.-max(dot(N,V),0.),4.))*step(-.4,N.y)*(boden>.5?1.:smoothstep(-.02,.05,w.z));
 vec3 L1=normalize(vec3(-.45,1.36,1.38)-w),L2=normalize(vec3(.45,1.36,1.38)-w);float h=pow(max(dot(N,normalize(L1+V)),0.),60.)+pow(max(dot(N,normalize(L2+V)),0.),60.);
 float verd=clamp(dot(l,vec3(.9)),0.,1.);vec3 x=c*l+vec3(1.,.8,.52)*g*f*(.5+k)*spalt.w*min(1.,verd*3.+.25)+vec3(1.,.62,.32)*h*.05*a.x*verd*(.4+k*1.5);
 x*=1.9;x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);gl_FragColor=vec4(sqrt(clamp(x,0.,1.)),1.);}`;
let P,U={},PR,UR={};try{P=g.createProgram();g.attachShader(P,baue(g.VERTEX_SHADER,VS));g.attachShader(P,baue(g.FRAGMENT_SHADER,FS));g.bindAttribLocation(P,0,'p');g.bindAttribLocation(P,1,'u');g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw 0;PR=g.createProgram();g.attachShader(PR,baue(g.VERTEX_SHADER,VR));g.attachShader(PR,baue(g.FRAGMENT_SHADER,FR));['p','u','n'].forEach((n,i)=>g.bindAttribLocation(PR,i,n));g.linkProgram(PR);if(!g.getProgramParameter(PR,g.LINK_STATUS))throw 0;for(const n of['m','t','t1','t2','t3','a','auge','spalt'])UR[n]=g.getUniformLocation(PR,n)}catch(e){return ohne()}
g.useProgram(P);for(const n of['m','blatt','t','art','auf','licht','oeff','ton','mL','mD'])U[n]=g.getUniformLocation(P,n);
// Maße in Metern des Fotos: Wand 1,846 breit und 1,78 hoch, Türöffnung 0,783 × 1,341, Laibung 0,32 tief
const X=.923,H=1.78,ox=-.426,oX=.357,oh=1.341,om=(ox+oX)/2,ow=oX-ox,Z=-.32,tief=1.545,uu=x=>(x+X)/(2*X);
const E=[];// [Bild, Ecken (ul,ur,or,ol), Bildecken, Art, Türblatt]
const q=(b,e,t,art=0,blatt=null)=>E.push({b,art,blatt,d:new Float32Array([0,1,2,0,2,3].flatMap(i=>[...e[i],...t[i]]))});
const voll=[[0,0],[1,0],[1,1],[0,1]];
q('tuer-l',[[0,0,0],[ow/2,0,0],[ow/2,oh,0],[0,oh,0]],voll,1,[ox,1]);
q('tuer-r',[[ow/2,0,0],[0,0,0],[0,oh,0],[ow/2,oh,0]],voll,1,[oX,-1]);
// Landschaft: hinten das ganze Gemälde, davor der dunkle Fels mit dem gestürzten Baum
const lz=-7.4,LB=17.5,LH=LB*9/16,ly=.95,lx=.9;
q('land',[[lx-LB/2,ly-LH/2,lz],[lx+LB/2,ly-LH/2,lz],[lx+LB/2,ly+LH/2,lz],[lx-LB/2,ly+LH/2,lz]],voll,2);
// Unter dem Bild geht das Gelände gespiegelt weiter, damit unter der Schwelle nichts Leeres steht
q('land',[[lx-LB/2,ly-LH*.8,lz],[lx+LB/2,ly-LH*.8,lz],[lx+LB/2,ly-LH/2,lz],[lx-LB/2,ly-LH/2,lz]],[[0,.3],[1,.3],[1,0],[0,0]],2);
const vz=-5.6,z0=1.62,ey=.8,vk=(z0-vz)/(z0-lz),vx=x=>x*vk,vy=y=>ey+(y-ey)*vk,oben=ly+LH/2-LH*500/1441,unten=ly+LH/2-LH*1440/1441;
q('land-vorn',[[vx(lx-LB/2),vy(unten),vz],[vx(lx+LB/2),vy(unten),vz],[vx(lx+LB/2),vy(oben),vz],[vx(lx-LB/2),vy(oben),vz]],voll,3);
// Der Mond hängt zwischen Himmel und Fels: erst im Türspalt, dann steigt er über dem Tal auf
q('mond',[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]],voll,4);E.splice(-1,0,E.pop());
for(const e of E){e.v=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,e.v);g.bufferData(g.ARRAY_BUFFER,e.d,g.STATIC_DRAW)}
const tx={},RB=['raum-farbe','raum-innen','raum-spalt','raum-offen'],namen=[...new Set(E.map(e=>e.b)),...RB];let nv=0,rv=null,ri=null;let da=0,bereit=false,auf=0,start=0,p=0,pm=0,tot=false;const grenze=g.getParameter(g.MAX_TEXTURE_SIZE),an=g.getExtension('EXT_texture_filter_anisotropic');
const scharf=innerWidth*(devicePixelRatio||1)>1500&&grenze>=4096&&!((window.leistung||{}).stufe>1),hoch=n=>Math.pow(2,Math.min(scharf?12:11,Math.ceil(Math.log2(n))));
const lege=(n,b)=>{let s=b;const W=Math.min(hoch(b.naturalWidth),grenze),Hh=Math.min(hoch(b.naturalHeight),grenze);if(W!==b.naturalWidth||Hh!==b.naturalHeight){s=D.createElement('canvas');s.width=W;s.height=Hh;s.getContext('2d').drawImage(b,0,0,W,Hh)}
 const o=tx[n]=g.createTexture();g.bindTexture(g.TEXTURE_2D,o);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,s);g.generateMipmap(g.TEXTURE_2D);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const w=g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8)};
const fertig=()=>{if(++da===namen.length+1){(window.anfang||Promise.resolve()).then(()=>{if(tot)return;bereit=true;start=performance.now()+650;male(true);requestAnimationFrame(()=>requestAnimationFrame(()=>R.classList.add('zimmer-da')))})}}; // erst deckungsgleich über das Standbild (bilder/anfang-*) blenden, dann gehen die Türen auf. Wer den Raum ändert, muss die Standbilder neu aufnehmen.
fetch('studiolo/bilder/raum.bin').then(a=>{if(!a.ok)throw 0;return a.arrayBuffer()}).then(b=>{if(tot)return;nv=b.byteLength/64;rv=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,rv);g.bufferData(g.ARRAY_BUFFER,b,g.STATIC_DRAW);const d=new Uint16Array(nv*6);for(let i=0;i<nv;i++)d.set([0,1,2,0,2,3].map(k=>k+i*4),i*6);ri=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ri);g.bufferData(g.ELEMENT_ARRAY_BUFFER,d,g.STATIC_DRAW);fertig()}).catch(ohne);
const lade=n=>{const b=new Image;let alt=false;b.onload=()=>{if(tot)return;try{lege(n,b)}catch(e){return ohne()}fertig()};
 b.onerror=()=>{if(alt)return ohne();alt=true;b.src='studiolo/bilder/'+n+(n==='land-vorn'?'.png':'.jpg')};b.src='studiolo/bilder/'+n+((n==='land'||n==='mond'||RB.includes(n))&&!scharf?'-klein':'')+'.avif'};
let B=0,Hh=0,o=0,h=0,mal=0,letzt='';
const mass=()=>{const s=(window.leistung||{}).stufe||0,d=Math.min(devicePixelRatio||1,[1.75,1.25,.8][s]);B=C.clientWidth;Hh=C.clientHeight;C.width=Math.round(B*d);C.height=Math.round(Hh*d);o=T.getBoundingClientRect().top+scrollY;h=T.offsetHeight-Hh;letzt='';male()};
const mond=(e,a)=>{const s=glatt(pm/.5),t=glatt((pm-.5)/.5),quer=a>1,z=-6.5,r=(quer?.46:.52)+.34*s+.12*t,x=(quer?-.07:-.3)+((quer?-2.7:-.75)*s)+(quer?-.7:-.2)*t,y=(quer?1.95:2.35)+(quer?.95:.75)*s+.45*t,l=window.mondLicht(-.75+pm*1.7),d=e.d,k=r*2;[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach((c,i)=>{d[i*5]=x+c[0]*k;d[i*5+1]=y+c[1]*k;d[i*5+2]=z});g.bindBuffer(g.ARRAY_BUFFER,e.v);g.bufferData(g.ARRAY_BUFFER,d,g.DYNAMIC_DRAW);g.uniform3f(U.mL,l[0],l[1],l[2]);g.uniform3f(U.mD,.3-pm*.7,.08,.016)};
const zeichne=()=>{mal=0;if(!bereit||tot)return;const jetzt=performance.now();let t=still?1:klemm((jetzt-start)/2300);auf=1-Math.pow(1-t,3.2);
 const a=B/Hh,zx=still?0:(window.zeiger||0),zy=still?0:(window.zeigerY||0),f=a>1?2:a>.62?1.7:1.52,s=p*p*(3-2*p);
 // Kamerafahrt: durch die Tür bis vor die Landschaft, die am Ende den ganzen Bildschirm füllt
 const dEnde=Math.min(6.2,.94*LH*f/2,.94*LB*f/2/a),zE=lz+dEnde,cz=z0+(zE-z0)*s,anfangY=a>1?.66:.6,cy=anfangY+(ly-.05-anfangY)*glatt((p-.25)/.75),cx=om*(a>1?.6:1)+((a>1?.62:.2)-om*(a>1?.6:1))*Math.pow(klemm((Z-.05-cz)/(Z-.05-zE+.001)),1.5);
 const frei=Math.max(0,LB/2-(cz-lz)*a/f*1.03),ran=s>.6?1:0,kx=ran?klemm(cx+zx*.035,lx-frei,lx+frei):cx+zx*.035,hf=(cz-lz)/f*1.01,ky=cz<.15&&LH/2>hf?klemm(cy-zy*.02,ly-LH/2+hf,ly+LH/2-hf):cy-zy*.02,dreh=-zx*.018,n=.02,F=40,co=Math.cos(dreh),si=Math.sin(dreh);
 const A=f/a,q1=(F+n)/(n-F),q2=2*F*n/(n-F),tX=-(co*kx+si*cz),tZ=-(-si*kx+co*cz);
 const m=[A*co,0,-si*q1,si, 0,f,0,0, A*si,0,co*q1,-co, A*tX,-f*ky,tZ*q1+q2,-tZ];
 const key=[cz.toFixed(4),kx.toFixed(4),ky.toFixed(4),auf.toFixed(4),pm.toFixed(4),C.width,C.height].join();if(key!==letzt){letzt=key;
  g.viewport(0,0,C.width,C.height);g.clearColor(.05,.04,.03,1);g.enable(g.DEPTH_TEST);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.useProgram(P);g.uniformMatrix4fv(U.m,false,m);
  const w=auf*(.72+1.*glatt(p/.34));g.uniform1f(U.auf,klemm(1-Math.cos(w)+.02));g.uniform1f(U.licht,.95);g.uniform3f(U.oeff,ow,oh,om);g.enableVertexAttribArray(0);g.enableVertexAttribArray(1);
  const drin=cz<Z-.05;if(!drin){g.useProgram(PR);g.uniformMatrix4fv(UR.m,false,m);const k1=glatt(w/.72),k2=klemm((w-.72)/.98),auf2=Math.max(.02,1-Math.cos(w));g.uniform3f(UR.a,.85,k1*(1-k2),k2);g.uniform3f(UR.auge,kx,ky,cz);g.uniform4f(UR.spalt,om,ow*.5*auf2,oh,2.6);RB.forEach((n,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,tx[n]);g.uniform1i(UR[['t','t1','t2','t3'][i]],i)});g.activeTexture(g.TEXTURE0);
   g.bindBuffer(g.ARRAY_BUFFER,rv);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ri);g.enableVertexAttribArray(2);g.vertexAttribPointer(0,3,g.SHORT,true,16,0);g.vertexAttribPointer(1,2,g.UNSIGNED_SHORT,true,16,8);g.vertexAttribPointer(2,4,g.BYTE,true,16,12);g.drawElements(g.TRIANGLES,nv*6,g.UNSIGNED_SHORT,0);g.disableVertexAttribArray(2);g.useProgram(P)}
  for(const e of E){if(drin&&cz<Z-.6&&e.art<2)continue;const v=e.art>2.5;if(v){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false)}
   g.uniform1f(U.art,e.art);const hl=e.art>1?1.42-.27*s:e.blatt?1.5:1;g.uniform3f(U.ton,hl,hl*(1-.03*(1-s)),hl*(1-.1*(1-s)));
   if(e.blatt)g.uniform4f(U.blatt,e.blatt[0],w,Z,e.blatt[1]);else g.uniform4f(U.blatt,0,0,0,0);
   if(e.art===4)mond(e,a);
   g.bindTexture(g.TEXTURE_2D,tx[e.b]);g.bindBuffer(g.ARRAY_BUFFER,e.v);g.vertexAttribPointer(0,3,g.FLOAT,false,20,0);g.vertexAttribPointer(1,2,g.FLOAT,false,20,12);g.drawArrays(g.TRIANGLES,0,6);if(v){g.disable(g.BLEND);g.depthMask(true)}}}
 if(t<1&&!still)male()};
const male=()=>{if(!mal)mal=requestAnimationFrame(zeichne)};
C.addEventListener('webglcontextlost',e=>{e.preventDefault();tot=true;ohne()});
window.zimmer={bild(y){if(y>o+h+Hh*1.1)return;p=klemm((y-o)/(h*.6));pm=still?0:klemm((y-o)/h);male()}};
namen.forEach(lade);mass();window.leistung&&leistung.vermessen(()=>{if(C.clientWidth!==B||Math.abs(C.clientHeight-Hh)>2)mass();else{o=T.getBoundingClientRect().top+scrollY;h=T.offsetHeight-Hh}});window.leistung&&leistung.bei.push(mass)})();
