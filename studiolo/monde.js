// Wegweiser der Startseite: sechs Monde in verschiedenen Phasen, als Kugeln gerechnet und langsam gedreht.
// Oberfläche und Höhen stammen aus Messungen der NASA (LRO), die Krater werfen echte Schatten.
// Eine einzige kleine Zeichenfläche rechnet alle Monde. Ohne Grafikkarte oder mit „weniger Bewegung“ bleiben die Standbilder stehen.
(()=>{const D=document,Q=[...D.querySelectorAll('.wege .weg-bild')],L=window.leistung||{},still=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!Q.length||still&&!window.mondeStandbild)return;
// Phase: Winkel des Lichts (0 = Vollmond, π = Neumond), Startdrehung, Finsternis ja/nein
const P=[[2.0,.3,0],[1.5,.0,0],[.86,-.5,0],[.24,-.12,0],[.3,.35,1],[2.86,-.3,0]],RAND=1.36;
const vs='attribute vec2 a;varying vec2 v;void main(){v=a*'+RAND+';gl_Position=vec4(a,0.,1.);}',fs=`precision highp float;varying vec2 v;uniform sampler2D farbe,hoehe;uniform vec2 dreh;uniform vec3 L;uniform float px,finster,nah,zeit;
vec3 um(vec3 n){float a=cos(dreh.x),b=sin(dreh.x),c=cos(dreh.y),d=sin(dreh.y);n=vec3(n.x,n.y*c-n.z*d,n.y*d+n.z*c);return vec3(n.x*a+n.z*b,n.y,n.z*a-n.x*b);}
void main(){float r=length(v);vec3 n=vec3(v,sqrt(max(0.,1.-r*r))),q=um(n),l=um(L);
 vec2 u=vec2(atan(q.x,q.z)/6.2831853+.5,asin(clamp(q.y,-1.,1.))/3.1415927+.5);float cl=max(.12,sqrt(1.-q.y*q.y));vec2 e=vec2(1./1024.,1./512.);
 float ho=texture2D(hoehe,u+vec2(e.x,0.)).r-texture2D(hoehe,u-vec2(e.x,0.)).r,hn=texture2D(hoehe,u+vec2(0.,e.y)).r-texture2D(hoehe,u-vec2(0.,e.y)).r;
 vec3 ost=vec3(q.z,0.,-q.x)/cl,nord=cross(q,ost);vec3 b=normalize(q-3.4*(ho/cl*ost+hn*nord));
 vec3 t=texture2D(farbe,u).rgb;float k=smoothstep(.1,.82,dot(t,vec3(.33)));k=mix(.24,1.,k);
 float s=dot(b,l),g=dot(q,l),licht=smoothstep(-.04,.4,s)*smoothstep(-.12,.1,g);
 vec3 f=k*vec3(1.,.9,.72)*(licht*1.12*(.62+.38*n.z)+(.1+.1*max(0.,-L.z))*vec3(1.,.95,.92)*(.5+.5*n.z));
 float saum=pow(1.-n.z,3.);f+=vec3(1.,.86,.62)*saum*max(0.,dot(normalize(v+1e-4),normalize(L.xy+1e-4))*.6+.4)*(.12+.95*max(0.,-L.z));
 float w=length(v-vec2(-.62+.1*sin(zeit*.22),-.34))/1.5;vec3 kupfer=mix(vec3(.23,.075,.045),vec3(.66,.31,.16),smoothstep(.1,.86,w));kupfer=mix(kupfer,vec3(1.15,.82,.56),smoothstep(.84,1.14,w));
 f=mix(f,k*kupfer*(.35+.85*smoothstep(-.1,.7,s))*(.55+.45*n.z)*1.25,finster);
 float a=1.-smoothstep(1.-px,1.,r),h=clamp((${RAND}-r)/(${RAND}-1.),0.,1.);h=h*h*h;vec2 o=v/max(r,.001);
 float st=(.2+.3*max(0.,L.z)+.2*max(0.,dot(o,L.xy)))*(1.+nah*.9);vec3 sf=mix(vec3(1.,.76,.44),vec3(.8,.34,.16),finster)*h*st;
 gl_FragColor=mix(vec4(sf,h*st*.8),vec4(f*(1.+nah*.14),1.),a);}`;
let C,g,U={},n=0,M=[],an=false,sicht=true,vor=0,zeit=0,ende=false;
const lade=x=>new Promise((o,f)=>{const b=new Image();b.onload=()=>o(b);b.onerror=()=>{if(/avif$/.test(b.src))b.src='studiolo/bilder/'+x+'.jpg';else f()};b.src='studiolo/bilder/'+x+'.avif'});
const bau=B=>{C=D.createElement('canvas');g=C.getContext('webgl',{alpha:true,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:true});if(!g)throw 0;
 const s=(a,t)=>{const o=g.createShader(a);g.shaderSource(o,t);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o},p=g.createProgram();g.attachShader(p,s(g.VERTEX_SHADER,vs));g.attachShader(p,s(g.FRAGMENT_SHADER,fs));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw 0;g.useProgram(p);
 for(const x of['farbe','hoehe','dreh','L','px','finster','nah','zeit'])U[x]=g.getUniformLocation(p,x);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);
 B.forEach((b,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,b);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)});g.uniform1i(U.farbe,0);g.uniform1i(U.hoehe,1)};
// Alle Monde nebeneinander rechnen (doppelt fein, damit die Kanten glatt werden)
const male=()=>{g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(U.px,5/n);g.uniform1f(U.zeit,zeit);P.forEach((p,i)=>{const m=M[i]||{d:0,nah:0},w=p[0];g.viewport(i*n,0,n,n);g.uniform2f(U.dreh,p[1]+m.d+(window.zeiger||0)*.18,.1*Math.sin(zeit*.3+i*1.3)-(window.zeigerY||0)*.12);g.uniform3f(U.L,Math.sin(w)*.97,.24*Math.sin(w),Math.cos(w));g.uniform1f(U.finster,p[2]);g.uniform1f(U.nah,m.nah);g.drawArrays(g.TRIANGLE_STRIP,0,4)})};
const mess=()=>{if(!g||ende)return;const b=Q[0].offsetWidth*RAND,d=Math.min(devicePixelRatio||1,L.stufe?1:2),k=Math.max(2,Math.round(b*d));n=Math.min(420,k*2);C.width=n*P.length;C.height=n;M.forEach(m=>{m.c.width=m.c.height=k});zeig()};
const zeig=()=>{male();M.forEach((m,i)=>{const k=m.c.width;m.x.clearRect(0,0,k,k);m.x.drawImage(C,i*n,0,n,n,0,0,k,k)})};
const lauf=t=>{if(!an)return;requestAnimationFrame(lauf);if(scrollY>innerHeight*1.1){vor=t;return}const dt=t-vor;if(dt<(L.stufe?48:31))return;vor=t;if(g.isContextLost())return halt();const s=Math.min(dt,100)/1000;zeit+=s;M.forEach(m=>{m.nah+=((m.auf?1:0)-m.nah)*Math.min(1,s*6);m.d-=s*(.075+m.nah*.9)});zeig()};
const wach=()=>{const w=!ende&&sicht&&!D.hidden&&!D.documentElement.classList.contains('menue-offen');if(w&&!an){an=true;vor=performance.now();requestAnimationFrame(lauf)}else if(!w)an=false},halt=()=>{ende=true;an=false;M.forEach(m=>m.c.remove())};
if((L.stufe||0)>1&&!window.mondeStandbild)return;
Promise.all([lade('mondkugel'),lade('mondkugel-hoehe')]).then(B=>{bau(B);
 if(window.mondeStandbild){window.mondeStandbild(x=>{n=x;C.width=n*P.length;C.height=n;male();return C},P.length);return}
 M=Q.map(e=>{const c=D.createElement('canvas'),a=e.closest('.weg'),m={c,x:c.getContext('2d'),d:0,nah:0,auf:false};c.setAttribute('aria-hidden','true');e.append(c);const auf=x=>()=>{m.auf=x};a.addEventListener('pointerenter',auf(true));a.addEventListener('pointerleave',auf(false));a.addEventListener('focus',auf(true));a.addEventListener('blur',auf(false));return m});
 L.vermessen?L.vermessen(mess):(mess(),addEventListener('resize',mess));L.bei&&L.bei.push(s=>{if(s>1){ende=true;an=false}else mess()});Q.forEach(e=>e.classList.add('lebt'));
 if(window.IntersectionObserver)new IntersectionObserver(e=>{sicht=e[e.length-1].isIntersecting;wach()}).observe(Q[0].closest('.wege'));D.addEventListener('visibilitychange',wach);new MutationObserver(wach).observe(D.documentElement,{attributes:true,attributeFilter:['class']});wach()}).catch(()=>{M.forEach(m=>m.c.remove());M=[]})})();
