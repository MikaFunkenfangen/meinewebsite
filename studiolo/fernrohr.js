// Der Menüknopf als historisches Fernrohr: Messing und geprägtes Leder, dreht sich zum Zeiger, zieht sich aus und wirft einen Lichtstrahl.
// Ziehen lenkt den Strahl durch den Raum, Antippen öffnet das Menü. Dort zeigt der Strahl auf den gewählten Punkt.
// Gezeichnet wird nur, solange sich etwas bewegt. Das Menü selbst steckt in seite.js und unterseiten.js.
(()=>{const D=document,R=D.documentElement,K=D.querySelector('.siegel'),M=D.querySelector('.menue');if(!K||!M)return;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),glatt=x=>{x=klemm(x);return x*x*(3-2*x)},PI=Math.PI,G=PI/180,ORT=(D.currentScript?D.currentScript.src:'studiolo/').replace(/[^/]*$/,'');
const css=D.createElement('style');css.textContent=`
:root{--fr:max(1.15px,min(.096vw,.17vh,2.1px))}
.siegel.fernrohr{width:calc(var(--fr)*160);height:calc(var(--fr)*116);border-radius:12px;overflow:visible;box-shadow:none;background:none;top:max(8px,env(safe-area-inset-top));right:max(8px,min(1.4vw,30px));touch-action:none;cursor:pointer;font-size:max(17px,calc(var(--fr)*15));-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
.siegel.fernrohr>img:not(.fr-ersatz){display:none}.siegel.fernrohr:hover{box-shadow:none}.siegel.fernrohr.weg-da{transform:translateY(-190%)}
.fernrohr canvas,.fernrohr .fr-ersatz{position:absolute;left:calc(var(--fr)*-38);top:calc(var(--fr)*-84);width:calc(var(--fr)*300);height:calc(var(--fr)*260);max-width:none;max-height:none;pointer-events:none;z-index:1;filter:drop-shadow(0 calc(var(--fr)*5) calc(var(--fr)*5) rgba(0,0,0,.45))}
.siegel.fernrohr>span{position:absolute;left:calc(var(--fr)*112);bottom:0;transform:translateX(-50%);min-width:calc(var(--fr)*76);height:max(28px,calc(var(--fr)*30));padding:0 .7em .12em;border-radius:5px;color:#ffe9c4;background:linear-gradient(#2c1a10,#150c07);box-shadow:0 0 0 1px rgba(226,178,98,.75),0 0 0 3px #1b1009,0 0 0 4px rgba(226,178,98,.32),0 6px 16px rgba(0,0,0,.45);transition:box-shadow .3s,color .3s}
.siegel.fernrohr>span svg{width:22px;height:22px}.menue-offen .siegel.fernrohr>span{justify-items:end;padding-right:.55em}@media(hover:hover){.siegel.fernrohr:hover>span{color:#fff6e2;box-shadow:0 0 0 1px #f0d3a0,0 0 0 3px #1b1009,0 0 0 4px rgba(240,211,160,.6),0 0 30px rgba(255,205,130,.45)}}
.siegel.fernrohr:focus-visible{outline:none}.siegel.fernrohr:focus-visible>span{outline:2px solid #ffe3b0;outline-offset:6px}
.fr-licht{position:fixed;top:0;left:0;right:0;bottom:0;z-index:79;overflow:hidden;pointer-events:none;opacity:0;visibility:hidden}.menue-offen .fr-licht{z-index:80}
.fr-licht *{position:absolute;left:0;top:0;display:block;will-change:transform}
.menue{padding-top:calc(max(8px,env(safe-area-inset-top)) + var(--fr)*128)!important}
@media(max-width:860px),(orientation:portrait){:root{--fr:max(.7px,min(.16vw,1.35px))}}
@media(max-height:520px) and (orientation:landscape){:root{--fr:.7px}.menue{padding-top:calc(var(--fr)*60)!important;padding-right:calc(var(--fr)*178)!important}}
@media print{.siegel,.fr-licht{display:none}}`;D.head.append(css);K.classList.add('fernrohr');

// ── Form: Umrisse werden um die Achse gedreht. [Lage auf der Achse, Halbmesser, Stoff]  Stoff 0 Messing, 1 Leder, 2 Glas, 3 dunkles Innenrohr, 4 heller Messingauszug
const LINSE=86,netze=[];
const wulst=(x,r,b,h,m=0)=>[0,1,2,3,4,5,6].map(i=>{const a=PI*i/6;return[x-b/2*Math.cos(a),r+h*Math.sin(a),m]});
const drehe=(P,N=56)=>{const n=[];for(let i=0;i<P.length-1;i++){const dx=P[i+1][0]-P[i][0],dr=P[i+1][1]-P[i][1],l=Math.hypot(dx,dr)||1;n.push([-dr/l,dx/l])}const o=[];
 for(let i=0;i<P.length-1;i++){const nk=(j,k)=>{const a=n[j],b=n[k];if(!b||a[0]*b[0]+a[1]*b[1]<.72)return a;const x=a[0]+b[0],y=a[1]+b[1],l=Math.hypot(x,y);return[x/l,y/l]},A=nk(i,i-1),B=nk(i,i+1),p=P[i],q=P[i+1];if(Math.hypot(q[0]-p[0],q[1]-p[1])<1e-4)continue;
  for(let k=0;k<N;k++){const a=2*PI*k/N,b=2*PI*(k+1)/N,e=(u,w,v)=>o.push(u[0],u[1]*Math.cos(w),u[1]*Math.sin(w),v[0],v[1]*Math.cos(w),v[1]*Math.sin(w),q[2],w);e(p,a,A);e(q,a,B);e(q,b,B);e(p,a,A);e(q,b,B);e(p,b,A)}}return o};
// Hauptrohr mit Leder, Beschlägen und ausgestellter Haube
const haupt=[[-34,8.6,0],[-34,12.4,0],...wulst(-32,12.4,4,1.5),[-29.5,12.3,0],[-26,12.1,0],...wulst(-25,11.8,2,.8),[-23.6,11.3,0],[-23.6,11.1,1],[-9,11.3,1],[-9,12.6,0],...wulst(-7.6,12.7,2.6,1.1),[-6,13,0],[6,13.1,0],...wulst(7.6,12.8,2.6,1.1),[9,12.7,0],[9,11.6,1],[50,12.4,1],[50,13.2,0],...wulst(51.6,13.3,3,1.2),[54,13.4,0],[60,13.6,0],...wulst(61.4,13.6,2.2,.9),[63,13.8,0],[68,14.2,0],[73,15.2,0],[78,16.8,0],[81,17.6,0],...wulst(83.5,17.7,5,1.5),[86.4,17.4,0],[86.8,16.2,0],[84,15,0],[80,14.6,3],[79.8,13.9,0],[79,13.8,0]];
const glas=[[79,13.9,2],[80.4,11,2],[81.5,7.6,2],[82.1,4,2],[82.3,.01,2]].reverse();
const zug1=[[-62,6.6,0],[-62,9,0],...wulst(-60.4,9.1,3.2,1.3),[-58,8.9,0],[-57,8.2,4],[-30,8.2,4],[-20,8.2,4]];
const zug2=[[-84,.01,3],[-85,4.6,3],[-87.6,7.6,0],[-88.4,9,0],...wulst(-87.4,9.2,2.6,1),[-85,8.4,0],[-82,6.9,0],[-79,6.5,0],...wulst(-77.6,6.6,2.4,1),[-76,6.3,0],[-75,5.9,4],[-50,5.9,4]];
// Stativ, um die Senkrechte gedreht (Achse zeigt nach oben)
const fuss=[[-43,.01,0],[-43,13,0],...wulst(-41.6,13,2.6,1.2),[-39.8,11,0],[-37.6,6.4,0],[-36,4.4,0],...wulst(-34.8,4.4,2,1.2),[-33,3.4,0],[-29.5,3.1,0],[-26.6,4.8,0],[-24.4,5.8,0],[-22.4,4.8,0],[-20.8,3.2,0],...wulst(-19.8,3.4,1.8,1.4),[-18.4,3.2,0],[-17,2.6,0]];
// Bügel: halber Ring, der das Rohr trägt, dazu zwei Rändelschrauben
const buegel=()=>{const o=[],r=17,m=2.1,N=26,Q=14;for(let i=0;i<N;i++)for(let k=0;k<Q;k++){const e=(i,k)=>{const a=PI+PI*i/N,b=2*PI*k/Q,c=Math.cos(a),s=Math.sin(a);o.push((r+m*Math.cos(b))*s,m*1.5*Math.sin(b),(r+m*Math.cos(b))*c,Math.cos(b)*s,Math.sin(b),Math.cos(b)*c,0,0)};e(i,k);e(i+1,k);e(i+1,k+1);e(i,k);e(i+1,k+1);e(i,k+1)}
 for(const z of[1,-1]){const S=drehe([[12.6,1.6,0],[14.4,3.9,0],[19,4.1,0],...wulst(20,4,2.2,.9),[21.4,3.4,0],[22.4,.01,0]],20);for(let i=0;i<S.length;i+=8)o.push(S[i+1],S[i+2],S[i]*z,S[i+4],S[i+5],S[i+3]*z,S[i+6],S[i+7])}return o};
const VS='attribute vec3 p,n;attribute vec2 s;uniform mat3 m;uniform float zug;uniform vec3 mass;varying vec3 N,W,O;varying vec2 S;void main(){O=p;vec3 q=m*(p+vec3(zug,0.,0.));N=m*n;W=q;S=s;float w=1.-q.z*.0016;gl_Position=vec4(q.xy*mass.xy,-q.z*mass.z*w,w);}';
const FS=`precision highp float;varying vec3 N,W,O;varying vec2 S;uniform float licht;uniform vec3 achse;uniform float zug;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4371.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
// Der Raum, der sich im Messing spiegelt: hohes Fenster links, Kerzen rechts, dunkles Holz
vec3 raum(vec3 r,float g){float o=.5+.5*r.y;vec3 c=mix(vec3(.10,.05,.025),vec3(.34,.23,.13),smoothstep(.2,.95,o));float w=.05+g*.35;
 float f=smoothstep(-w,w,.34-abs(r.x+.42))*smoothstep(-w,w,.30-abs(r.y-.62));float sp=1.-.75*(1.-smoothstep(0.,.03+g*.2,abs(r.x+.42)));c+=vec3(1.9,1.7,1.35)*f*mix(sp,1.,g);
 float k=pow(max(dot(r,normalize(vec3(.75,.25,.6))),0.),mix(70.,9.,g));c+=vec3(1.9,1.05,.42)*k;c+=vec3(.5,.36,.2)*smoothstep(.12,0.,abs(r.y+.1))*.35;return c;}
void main(){vec3 n=normalize(N),v=vec3(0.,0.,1.);float m=floor(S.x+.5);vec3 c;
 if(m>1.5&&m<2.5){float f=pow(1.-max(n.z,0.),3.);vec3 r=reflect(-v,n);float q=length(O.yz)/13.9;c=vec3(.03,.04,.055)+raum(r,.1)*(.16+.6*f)+vec3(.12,.2,.34)*pow(q,3.)*.6;c+=licht*vec3(1.7,1.28,.7)*(1.15-.55*q*q);}
 else{vec3 fa;float g=.16;float kr=0.;if(m<.5||m>3.5){float ri=ns(vec2(O.x*5.,S.y*3.))*.5+ns(vec2(O.x*17.,S.y*1.3))*.5;n=normalize(n+achse*(ri-.5)*(m>3.5?.07:.11));float pa=ns(O.xy*.16+O.z*.11)*.6+ns(O.yz*.5+O.x*.3)*.4;fa=mix(vec3(.98,.70,.31),vec3(.60,.34,.13),smoothstep(.42,.9,pa)*.55);if(m>3.5)fa=mix(fa,vec3(1.,.80,.45),.55);g=.1+pa*.22;}
  else if(m>2.5){gl_FragColor=vec4(vec3(.035,.02,.012)+licht*vec3(.8,.5,.2),1.);return;}
  else{float x=O.x,a=S.y;vec2 q=vec2(x*1.1,a*11.);float e=.7;float n0=ns(q)+.5*ns(q*2.3),nx=ns(q+vec2(e,0.))+.5*ns((q+vec2(e,0.))*2.3),ny=ns(q+vec2(0.,e))+.5*ns((q+vec2(0.,e))*2.3);vec3 t=normalize(cross(n,achse));n=normalize(n+achse*(n0-nx)*.2+t*(n0-ny)*.2);
   // Goldprägung: Doppellinien, Rautenband
   float b=x>0.?min(abs(x-12.5),abs(x-46.5)):min(abs(x+20.6),abs(x+12.));float li=1.-smoothstep(.25,.6,b);b=x>0.?min(abs(x-14.6),abs(x-44.4)):9.;li=max(li,1.-smoothstep(.12,.4,b));
   if(x>16.5&&x<42.5){vec2 z=vec2((x-29.5)/6.5,a/6.2832*8.);vec2 u=abs(fract(z+.5)-.5);float ra=abs(u.x+u.y-.5);li=max(li,(1.-smoothstep(.018,.05,ra))*.9);li=max(li,1.-smoothstep(.07,.11,length(u*vec2(1.,1.))));}
   fa=mix(vec3(.23,.075,.045),vec3(.13,.04,.026),n0*.7);kr=li;if(li>.4){fa=vec3(.95,.68,.3);g=.3;}}
  vec3 r=reflect(-v,n);float metall=m>.5&&m<1.5?step(.4,kr):1.;float fr=pow(1.-max(n.z,0.),5.);vec3 dif=raum(n,1.);
  float dunkel=mix(.55,1.,smoothstep(-.9,.5,n.y));if(m<1.5&&m>.5)dunkel*=.7+.3*smoothstep(9.,12.5,abs(O.x))*smoothstep(50.,46.,O.x);
  c=metall>.5?(raum(r,g)*(fa+(1.-fa)*fr)*1.05+fa*dif*.16)*dunkel:(fa*(dif*1.5+.12)+raum(r,.55)*(.05+.5*fr))*dunkel;
  if(licht>0.&&O.x>66.&&m<.5)c+=licht*vec3(1.,.62,.24)*smoothstep(66.,88.,O.x)*.35;}
 c=c*(2.2*c+.05)/(c*(2.*c+.6)+.12);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.5)),1.);}`;
let g=null,U={},teil={},C=null,E=null;
const bau=()=>{if((window.leistung||{}).stufe>1)return false;C=D.createElement('canvas');C.setAttribute('aria-hidden','true');try{g=C.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});if(!g)return false;
 const s=(a,t)=>{const o=g.createShader(a);g.shaderSource(o,t);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o},P=g.createProgram();g.attachShader(P,s(g.VERTEX_SHADER,VS));g.attachShader(P,s(g.FRAGMENT_SHADER,FS));['p','n','s'].forEach((n,i)=>g.bindAttribLocation(P,i,n));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw 0;g.useProgram(P);
 for(const n of['m','zug','mass','licht','achse'])U[n]=g.getUniformLocation(P,n);for(const[n,d]of Object.entries({haupt:drehe(haupt),glas:drehe(glas),zug1:drehe(zug1),zug2:drehe(zug2),fuss:drehe(fuss,40),buegel:buegel()})){const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.STATIC_DRAW);teil[n]=[b,d.length/8]}
 [0,1,2].forEach(i=>g.enableVertexAttribArray(i));g.enable(g.DEPTH_TEST)}catch(e){if(window.console&&typeof e==='string')console.warn(e);g=null;return false}
 C.addEventListener('webglcontextlost',()=>{g=null;C.remove();ersatz();regt()});K.prepend(C);return true};
// Ohne 3D-Grafik: dasselbe Fernrohr als zwei Bilder, gedreht wird trotzdem
const ersatz=()=>{E=['stativ','rohr'].map(n=>{const b=new Image;b.alt='';b.className='fr-ersatz';b.src=ORT+'bilder/fernrohr-'+n+'.png';return b});K.prepend(...E)};
let fr=1,dpr=1;const mass=()=>{fr=K.offsetWidth/160||1;dpr=Math.min(2,Math.max(1.5,devicePixelRatio||1));if(C){const w=Math.round(300*fr*dpr),h=Math.round(260*fr*dpr);if(C.width!==w||C.height!==h){C.width=w;C.height=h}}};
// Zustand: Winkel in der Bildebene (0 = rechts, im Uhrzeigersinn), Neigung zum Betrachter, Auszug, Licht, Länge des Strahls
const z={w:160*G,v:0,n:.42,a:.15,l:0,s:300},ziel={w:160*G,n:.42,a:.15,l:0,s:300};
const richtung=()=>{const c=Math.cos(z.n);return[Math.cos(z.w)*c,-Math.sin(z.w)*c,Math.sin(z.n)]};
const zeichne=()=>{const f=richtung(),k=1/(1-LINSE*f[2]*.0016);
 if(g&&!g.isContextLost()){const u=[Math.sin(z.w),Math.cos(z.w),0],v=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]],rohr=[...f,...u,...v];
  g.viewport(0,0,C.width,C.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform3f(U.mass,1/150,1/130,1/200);g.uniform1f(U.licht,z.l);
  const mal=(n,m,a,x)=>{const[b,c]=teil[n];g.bindBuffer(g.ARRAY_BUFFER,b);g.vertexAttribPointer(0,3,g.FLOAT,false,32,0);g.vertexAttribPointer(1,3,g.FLOAT,false,32,12);g.vertexAttribPointer(2,2,g.FLOAT,false,32,24);g.uniformMatrix3fv(U.m,false,m);g.uniform3fv(U.achse,a);g.uniform1f(U.zug,x);g.drawArrays(g.TRIANGLES,0,c)};
  const nur=zeichne.nur,q=z.n+.1,cq=Math.cos(q),sq=Math.sin(q);if(nur!=='rohr'){mal('fuss',[0,1,0,-1,0,0,0,0,1],[0,1,0],0);mal('buegel',[0,1,0,-cq,0,sq,sq,0,cq],[0,1,0],0)}
  if(nur!=='stativ'){mal('haupt',rohr,f,0);mal('glas',rohr,f,0);mal('zug1',rohr,f,22-22*z.a);mal('zug2',rohr,f,44-44*z.a)}}
 else if(E)E[1].style.transform=`rotate(${(z.w/G-180).toFixed(2)}deg)`;
 // Lichtstrahl beginnt genau an der Linse
 L.style.visibility=z.l>.004?'visible':'hidden';L.style.opacity=z.l.toFixed(3);if(z.l>.004){const x=mx+f[0]*LINSE*k*fr,y=my-f[1]*LINSE*k*fr,l=Math.max(60,z.s-LINSE*fr*.9),w=z.w/G;
  kegel.style.transform=`translate3d(${x.toFixed(1)}px,${(y-128).toFixed(1)}px,0) rotate(${w.toFixed(2)}deg) scale(${(l*1.12/512).toFixed(4)},${((l*.36+30*fr)/256).toFixed(4)})`;
  const px=x+Math.cos(z.w)*l,py=y+Math.sin(z.w)*l,r=(l*.17+26*fr)*(1+blitz*.5);fleck.style.transform=`translate3d(${(px-128).toFixed(1)}px,${(py-128).toFixed(1)}px,0) rotate(${w.toFixed(2)}deg) scale(${(r*1.35/128).toFixed(4)},${(r/128).toFixed(4)})`;
  const s=fr*(74+blitz*60)/128;schein.style.transform=`translate3d(${(x-128).toFixed(1)}px,${(y-128).toFixed(1)}px,0) scale(${s.toFixed(4)})`}};
// Licht: drei kleine gemalte Vorlagen, die nur noch verschoben und gedreht werden
const L=D.createElement('div');L.className='fr-licht';L.setAttribute('aria-hidden','true');const hell=matchMedia('print').matches?0:D.body.classList.contains('m-seite');
const lein=(w,h,f)=>{const c=D.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const[r,gg,b,a]=f(i/w,(j+.5)/h*2-1),k=(j*w+i)*4;d.data[k]=r;d.data[k+1]=gg;d.data[k+2]=b;d.data[k+3]=a*255+Math.random()-.5}x.putImageData(d,0,0);L.append(c);return c};
const T=hell?[250,186,72]:[255,222,160];
const kegel=lein(512,256,(x,y)=>{const b=.1+.9*x,q=Math.abs(y)/b,ra=1-glatt((q-.45)/.55),kern=Math.exp(-q*q*5);return[...T,ra*(.16+.34*kern)*Math.pow(1-x,.55)*glatt(x*14)*(hell?1.15:1)*(1+.12*Math.sin(y/b*23)*x)]});
const fleck=lein(256,256,(x,y)=>{const q=Math.hypot(x*2-1,y);return[...T,(1-glatt((q-.35)/.65))*(hell?.4:.27)]});
const schein=lein(256,256,(x,y)=>{const q=Math.hypot(x*2-1,y);return[255,232,180,Math.pow(klemm(1-q),2.6)*.95]});kegel.style.transformOrigin='0 50%';D.body.append(L);
let mx=0,my=0,blitz=0;const lage=()=>{const t=K.classList.contains('weg-da');if(!t){const r=K.getBoundingClientRect();mx=r.left+112*fr;my=r.top+46*fr}};
// Bewegung
let laeuft=false,vor=0,drauf=false,offen=false,zieht=false,x0=0,y0=0,weit=0,punkt=null,gruss=0,aus=0;
const hin=(x,y)=>{const a=Math.atan2(y-my,x-mx),w=a<-PI/2?a+2*PI:a;ziel.w=klemm(w<0?PI*.62:w,114*G,196*G);const d=Math.hypot(x-mx,y-my);ziel.s=Math.max(110*fr,d);ziel.n=.3+.35*klemm(1-d/700)};
const ruhe=()=>{ziel.w=(160-(scrollY/Math.max(1,R.scrollHeight-innerHeight))*26)*G;ziel.n=.42;ziel.a=.15;ziel.l=0};
const lauf=t=>{const d=Math.min(.04,(t-vor)/1000);vor=t;
 if(drauf&&!zieht&&!offen){ziel.w=(150+22*Math.sin((t-aus)*.0011))*G;ziel.s=Math.min(620*fr,innerWidth*.7);ziel.a=1;ziel.l=.85}
 if(gruss){const q=(t-gruss)/2600;if(q>=1){gruss=0;ruhe()}else{ziel.w=(182-60*glatt(q*1.2))*G;ziel.a=.9;ziel.s=Math.min(560*fr,innerWidth*.62);ziel.l=.8*glatt(q*5)*(1-glatt((q-.75)/.25))}}
 z.v+=((ziel.w-z.w)*(offen?95:70)-z.v*(offen?13.5:12.5))*d;z.w+=z.v*d;const e=(k,r)=>{z[k]+=(ziel[k]-z[k])*(1-Math.exp(-r*d))};e('n',6);e('a',7);e('l',ziel.l>z.l?9:6);e('s',9);blitz*=Math.exp(-5*d);zeichne();
 if(drauf&&!offen||zieht||gruss||blitz>.01||Math.abs(z.v)>.002||Math.abs(ziel.w-z.w)>.001||['n','a','l'].some(k=>Math.abs(ziel[k]-z[k])>.002)||Math.abs(ziel.s-z.s)>.5)requestAnimationFrame(lauf);else laeuft=false};
const regt=()=>{if(still){Object.assign(z,ziel,{v:0});blitz=0;zeichne();return}if(laeuft||D.hidden)return;laeuft=true;vor=performance.now();requestAnimationFrame(lauf)};
const zeige=e=>{const r=e.getBoundingClientRect(),li=e.closest('nav').getBoundingClientRect();hin(li.left+Math.min(li.width*.3,110),r.top+r.height/2);ziel.a=1;ziel.l=.9;regt()};
const links=[...M.querySelectorAll('a')];links.forEach(a=>{a.addEventListener('pointerenter',()=>offen&&zeige(a));a.addEventListener('focus',()=>offen&&zeige(a))});
new MutationObserver(()=>{const o=R.classList.contains('menue-offen');if(o===offen)return;offen=o;gruss=0;if(o){lage();blitz=1;setTimeout(()=>offen&&zeige(links.find(a=>a.hasAttribute('aria-current'))||links[0]),30)}else{drauf=drauf&&K.matches(':hover');if(!drauf)ruhe()}regt()}).observe(R,{attributes:true,attributeFilter:['class']});
K.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;drauf=true;gruss=0;aus=performance.now();lage();if(!offen)regt()});K.addEventListener('pointerleave',()=>{drauf=false;if(!offen&&!zieht){ruhe();regt()}});
K.addEventListener('focus',()=>{let v=false;try{v=K.matches(':focus-visible')}catch(e){}if(v&&!offen){lage();ziel.a=1;ziel.l=.8;ziel.w=145*G;ziel.s=420*fr;regt()}});K.addEventListener('blur',()=>{if(!offen&&!drauf){ruhe();regt()}});
// Drücken und ziehen: der Strahl folgt Finger oder Maus
K.addEventListener('pointerdown',e=>{if(e.button)return;zieht=true;weit=0;x0=e.clientX;y0=e.clientY;gruss=0;lage();try{K.setPointerCapture(e.pointerId)}catch(x){}if(!offen){ziel.a=1;ziel.l=1;ziel.w=138*G;ziel.s=Math.min(520*fr,innerWidth*.7);blitz=.6;regt()}});
K.addEventListener('pointermove',e=>{if(!zieht)return;weit=Math.max(weit,Math.hypot(e.clientX-x0,e.clientY-y0));if(weit>14&&!offen){hin(e.clientX,e.clientY);ziel.l=1;ziel.a=1;regt()}});
const los=()=>{if(!zieht)return;zieht=false;if(!offen&&!K.matches(':hover'))drauf=false;if(!offen&&weit>14){ruhe();regt()}else if(!offen)setTimeout(()=>{if(!offen&&!drauf&&!zieht){ruhe();regt()}},400)};K.addEventListener('pointerup',los);K.addEventListener('pointercancel',los);K.addEventListener('dragstart',e=>e.preventDefault());
K.addEventListener('click',e=>{if(weit>14&&e.detail){e.preventDefault();e.stopImmediatePropagation();weit=0}},true);
// Der Zeiger in der Nähe: das Rohr schaut hin, ganz nah geht das Licht an
if(!still)addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||zieht||drauf||offen||gruss||K.classList.contains('weg-da'))return;const d=Math.hypot(e.clientX-mx,e.clientY-my),n=glatt(1-(d-150*fr)/(260*fr));hin(e.clientX,e.clientY);ziel.a=.15+.6*n;ziel.l=.7*n;regt()},{passive:true});
D.addEventListener('mouseleave',()=>{if(!offen){drauf=false;ruhe();regt()}});addEventListener('scroll',()=>{if(!offen&&!drauf&&!zieht&&!gruss&&!still&&!matchMedia('(hover:hover)').matches){ruhe();regt()}},{passive:true});
const neu=()=>{mass();lage();if(offen)zeige(links.find(a=>a===D.activeElement)||links[0]);else regt();if(!laeuft)zeichne()};
if(!bau()){g=null;if(C)C.remove();C=null;ersatz()}ruhe();Object.assign(z,ziel);neu();addEventListener('resize',neu);D.addEventListener('visibilitychange',()=>{laeuft=false;if(!D.hidden)regt()});
window.leistung&&leistung.bei.push(s=>{if(s>1&&g){g=null;C.remove();C=null;ersatz();neu()}});
// Einmal beim Ankommen auf der Startseite: das Fernrohr sucht den Raum ab
if(!still&&D.querySelector('.einzug')&&!location.hash&&!location.search){const w=setInterval(()=>{if(R.classList.contains('laedt'))return;clearInterval(w);setTimeout(()=>{if(!offen&&!drauf&&!zieht&&scrollY<innerHeight*.3){lage();gruss=performance.now();regt()}},2200)},200)}
window.fernrohr={z,ziel,zeichne,netz:()=>C,regt}})();
