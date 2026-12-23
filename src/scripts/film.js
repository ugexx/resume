/* One painting, filmed. depth.png gives it parallax, move.png says what moves (red water, green sky, blue hair and leaves),
   and a list of shots, one per section, drives the camera. To swap in new art, replace the files in art/film and re-aim
   the shots and the blob() centres in the shader. Both use pixels in a 1536 x 1024 picture. */
import artUrl from "../../art/film/art.webp?url";
import depthUrl from "../../art/film/depth.png?url";
import moveUrl from "../../art/film/move.png?url";
import tapeUrl from "../../art/film/tape.mp3?url";

const $=s=>document.querySelector(s),cv=$('#c'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,body=document.body;
const W0=1536,H0=1024,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>(t=clamp(t,0,1),t*t*(3-2*t)),k=(t,a,b)=>clamp((t-a)/(b-a),0,1);
/* x,y: what to look at. w: how much of the picture fits across. px,py: where on screen it sits (0 to 1) */
const HOME=[
 {x:790,y:500,w:1536,px:.5,py:.5,pan:[470,1010,.2]},
 {x:1170,y:205,w:760,px:.62,py:.42},
 {x:445,y:735,w:800,px:.64,py:.43},
 {x:600,y:430,w:1010,px:.52,py:.45,pan:[430,780,.4]},
 {x:170,y:850,w:640,px:.3,py:.6,low:1},
 {x:1000,y:385,w:450,px:.31,py:.56},
 {x:1290,y:560,w:830,px:.68,py:.45},
 {x:258,y:232,w:430,px:.6,py:.42},
 {x:148,y:240,w:430,px:.28,py:.52},
 {x:790,y:500,w:1440,px:.5,py:.5}];
/* the work page. to: where the camera has drifted by the end of a long chapter */
const WORK=[
 {x:437,y:740,w:880,px:.27,py:.5},
 {x:420,y:270,w:900,px:.27,py:.45,to:{x:420,y:330,w:700,px:.27,py:.5}},
 {x:262,y:235,w:470,px:.3,py:.42},
 {x:650,y:480,w:1050,px:.27,py:.48,to:{x:770,y:540,w:760,px:.27,py:.5}},
 {x:1310,y:560,w:1000,px:.3,py:.45,to:{x:1310,y:610,w:640,px:.27,py:.45}},
 {x:1195,y:260,w:860,px:.62,py:.42}];
const LOST=[{x:770,y:540,w:900,px:.3,py:.5}];
const root=document.documentElement,page=body.dataset.film,shots={home:HOME,work:WORK,lost:LOST}[page];
const VS='attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D art,dep,mov,str;uniform vec2 res,par,jit;uniform vec4 view;uniform float t,mus;
const vec2 S=vec2(1536.,1024.);
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float blob(vec2 p,vec2 c,vec2 r){vec2 q=(p-c)/r;return exp(-dot(q,q));}
vec3 A(vec2 p){return texture2D(art,clamp(p/S,.001,.999)).rgb;}
void main(){
 vec2 s=vec2(u.x,1.-u.y),q=view.xy+s*view.zw;                                   /* picture pixel under this screen pixel */
 float d=texture2D(dep,q/S).r;for(int i=0;i<4;i++)d=texture2D(dep,(q-par*(d-.5))/S).r;vec2 p=q-par*(d-.5);
 vec3 m=texture2D(mov,p/S).rgb;
 /* breathing, a bob, a finger that can't hold still, hair and leaves in the breeze */
 float bt=floor(t*12.)/12.;
 p.y+=blob(p,vec2(350.,480.),vec2(210.,170.))*sin(bt*1.5)*2.6+blob(p,vec2(425.,270.),vec2(150.,170.))*(sin(bt*1.5+.5)*2.+mus*max(0.,sin(t*7.96))*5.);
 p.y+=blob(p,vec2(765.,520.),vec2(125.,130.))*(sin(bt*3.1)*3.2+mus*max(0.,sin(t*7.96+1.))*4.);p.x+=blob(p,vec2(765.,520.),vec2(125.,130.))*sin(bt*1.9)*2.4;
 p+=blob(p,vec2(972.,565.),vec2(62.,46.))*vec2(max(0.,sin(bt*4.4))*5.,sin(bt*8.8)*3.);
 p.x+=blob(p,vec2(106.,640.),vec2(44.,80.))*smoothstep(716.,690.,p.y)*(n(vec2(p.y*.04+t*1.15,3.))-.5)*26.;
 p+=m.b*vec2(sin(bt*1.7+p.y*.021)+.5*sin(bt*3.3+p.x*.04),.35*sin(bt*2.1+p.x*.03))*5.;
 /* the print head slides, the octopus grows a hair */
 p.x+=smoothstep(52.,34.,abs(p.x-1322.))*smoothstep(72.,58.,abs(p.y-508.))*sin(t*3.1)*5.;
 /* rough brush edges, redrawn eight times a second */
 float z=res.x/view.z;vec3 k=texture2D(str,p/430.+jit).rgb-.5,k2=texture2D(str,p/170.-jit*1.7).rgb-.5;vec2 b=(k.rg*1.9+k2.rg*1.5)*(1.-.5*smoothstep(1.4,3.,z));
 vec3 c=A(p+b);
 /* clouds and water keep moving: two looping offsets, cross-faded */
 float a=fract(t*.05),a2=fract(t*.05+.5),f=abs(a-.5)*2.;
 vec2 o1=vec2(34.,2.)*(a-.5),o2=vec2(34.,2.)*(a2-.5);o1*=texture2D(mov,(p+o1)/S).g;o2*=texture2D(mov,(p+o2)/S).g;
 c=mix(c,mix(A(p+b+o1),A(p+b+o2),f),m.g);
 float w=fract(t*.32),w2=fract(t*.32+.5),wf=abs(w-.5)*2.;vec2 rip=vec2(n(vec2(p.x*.05,p.y*.32-t*1.3))-.5,(n(vec2(p.x*.03+t*.6,p.y*.25))-.5)*.5)*8.;
 vec2 r1=vec2(0.,-9.)*(w-.5)+rip,r2=vec2(0.,-9.)*(w2-.5)+rip;r1*=texture2D(mov,(p+r1)/S).r;r2*=texture2D(mov,(p+r2)/S).r;
 c=mix(c,mix(A(p+b+r1),A(p+b+r2),wf),m.r);
 float g=m.r*step(.62,n(vec2(p.x*.09,p.y*.55-t*1.7)))*step(.5,n(vec2(p.x*.03+t*.8,p.y*.2)))*exp(-pow((p.x-1195.)/(30.+(p.y-235.)*.34),2.));c+=g*vec3(.85,.5,.2)*.75;
 /* light that breathes: sun, printer lamp, lighthouse */
 c+=vec3(1.,.5,.2)*blob(p,vec2(1195.,222.),vec2(130.,90.))*(.10+.05*sin(t*1.1));
 float fl=.6+.4*n(vec2(t*5.,2.));c+=c*vec3(1.,.6,.25)*blob(p,vec2(1270.,540.),vec2(120.,150.))*fl*.28;
 /* the little computer thinks, its lights blink */
 c+=vec3(.2,.75,.35)*blob(p,vec2(277.,196.),vec2(17.,16.))*(.12+.5*n(vec2(t*2.2,5.)));c+=vec3(.5,.9,.3)*(blob(p,vec2(268.,245.),vec2(13.,5.))*step(.45,h(vec2(floor(t*5.),1.)))+blob(p,vec2(268.,277.),vec2(13.,5.))*step(.45,h(vec2(floor(t*4.),2.))))*.35;
 /* light sweeps round the record as it turns */
 vec2 D=(p-vec2(140.,248.))/vec2(59.,17.);float R=length(D),an=atan(D.y,D.x)-t*(1.6+mus*2.4);c+=vec3(1.,.72,.5)*(pow(abs(cos(an)),26.)+.6*pow(abs(cos(an+.9)),40.))*smoothstep(1.,.93,R)*smoothstep(.40,.46,R)*.26;c*=1.-.3*pow(abs(cos(an*.5+.4)),30.)*smoothstep(.36,.3,R)*smoothstep(.1,.14,R);
 /* steam */
 float sr=blob(p,vec2(106.,600.),vec2(34.,92.))*smoothstep(722.,700.,p.y);c+=vec3(.62,.56,.52)*smoothstep(.5,.85,n(vec2(p.x*.055+n(vec2(p.y*.03+t*.8,1.))*2.4,p.y*.022+t*.75)))*sr*.42;
 /* gulls */
 for(int i=0;i<4;i++){float L=float(i),sp=13.+L*4.;vec2 gp=vec2(mod(420.*L+t*sp,900.)+720.,150.+30.*sin(L*2.3)+9.*sin(t*.5+L*2.));vec2 v=(p-gp)/(1.+.22*sin(L*5.));float X=abs(v.x+v.y*.25),wing=(1.-.35*X/14.)*X*(.34+.42*sin(t*(3.2+L*.4)+L)*step(.0,sin(t*.7+L*1.9)+.35));float w0=1.9*(1.-X/17.);c=mix(c,vec3(.23,.15,.24),smoothstep(w0+.8,w0-.5,abs(v.y+wing-2.))*step(X,15.)*m.g*.9);}
 c*=1.+.07*blob(p,vec2(560.,960.),vec2(420.,120.))*sin(t*.7);
 /* dust in the sunbeam */
 for(int i=0;i<3;i++){float L=float(i),e=34.+L*22.;vec2 v=(q+par*(.4+L*.35))/e+vec2(t*(.10+.04*L),-t*.07+sin(t*.3+L)*.3),I=floor(v),F=fract(v)-.5;float r=h(I+L*17.);vec2 o=(vec2(h(I+3.1),h(I+7.7))-.5)*.7;c+=vec3(1.,.74,.42)*smoothstep(.035,.0,length(F-o))*step(.80,r)*(.5+.5*sin(t*2.+r*40.))*.7*smoothstep(1020.,300.,q.y);}
 /* canvas and lens */
 float l=dot(c,vec3(.3,.59,.11));c+=(k.b*.10+k2.b*.07)*(.3+l)*smoothstep(1.,2.4,z);vec2 e=s-.5;c*=1.-dot(e,e)*.45;gl_FragColor=vec4(c,1.);}`;

async function start(){
 const pic=f=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=f});const im=await Promise.all([artUrl,depthUrl,moveUrl].map(pic));
 const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)throw 'no webgl';
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n),loc={};for(const n of['res','par','jit','view','t','mus'])loc[n]=U(n);
 const tex=(i,s,rep)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);const c=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,c);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,c);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)};
 const sc=document.createElement('canvas');sc.width=sc.height=512;{const x=sc.getContext('2d');x.fillStyle='rgb(128,128,128)';x.fillRect(0,0,512,512);let r=7;const R=()=>(r=r*16807%2147483647)/2147483647;x.lineCap='round';for(let i=0;i<3000;i++){const X=R()*512,Y=R()*512,a=-.55+(R()-.5)*1.1,l=14+R()*46;x.strokeStyle=`rgba(${R()*255|0},${R()*255|0},${R()*255|0},.42)`;x.lineWidth=2+R()*9;for(const dx of[0,-512,512])for(const dy of[0,-512,512]){x.beginPath();x.moveTo(X+dx,Y+dy);x.lineTo(X+dx+Math.cos(a)*l,Y+dy+Math.sin(a)*l);x.stroke()}}}
 [...im,sc].forEach((s,i)=>tex(i,s,i==3));['art','dep','mov','str'].forEach((n,i)=>gl.uniform1i(U(n),i));
 let W,H,q=1,mx=0,my=0,tx=0,ty=0,intro=-1,on=0,last=0,slow=0,first=1;const secs=[...document.querySelectorAll('[data-shot]')];
 root.classList.add('film-on');
 const size=()=>{W=innerWidth;H=$('#stage').clientHeight;const r=Math.min(devicePixelRatio||1,2,Math.sqrt(2.6e6/(W*H)))*q;cv.width=W*r;cv.height=H*r;gl.viewport(0,0,cv.width,cv.height)};
 const mix=(a,b,t)=>{const o={low:0};a={low:0,...a};b={low:0,...b};for(const n in a)o[n]=n=='w'?Math.exp(lerp(Math.log(a.w),Math.log(b.w),t)):lerp(a[n],b[n],t);return o};
 /* fit a shot to any screen without ever showing past the picture's edge (plus a margin for parallax) */
 const M=26,fit=s=>{const a=W/H,tall=a<1;let w=tall?s.w*.62:s.w;w=Math.min(w,W0-2*M,(H0-2*M)*a);const h=w/a,px=tall?.5:s.px,py=tall?lerp(.38,.72,s.low||0):s.py;return[clamp(s.x-w*px,M,W0-M-w),clamp(s.y-h*py,M,H0-M-h),w,h]};
 const scrolled=t=>{const y=scrollY+innerHeight*.5,L=innerHeight*.5;let i=0;while(i<secs.length-1&&secs[i+1].offsetTop<=y)i++;const s=secs[i],f=(y-(s.offsetTop+s.offsetHeight)+L)/L;const S=j=>{let {pan,to,...o}=shots[j];if(to){const n=secs[j],k=ease((y-n.offsetTop)/n.offsetHeight);o=mix(o,to,k)}if(pan&&W<=H)o.x=lerp(pan[0],pan[1],.5-.5*Math.cos(t*pan[2]));return o}; /* tall screens can't fit everyone, so some shots pan */
  if(f>0&&i<secs.length-1)return mix(S(i),S(i+1),ease(f)*.5);const g=(y-s.offsetTop)/L;if(i&&g<1)return mix(S(i-1),S(i),.5+ease(g)*.5);return S(i)};
 /* opening: his glasses, her face, the octopus, then pull back */
 const opening=t=>{const c=(x,y,w)=>({x,y,w,px:.5,py:.5});
  if(t<2.2)return mix(c(480,285,440),c(478,300,350),t/2.2);
  if(t<4.2)return mix(c(775,540,500),c(860,545,500),ease(k(t,2.2,4.2)));
  if(t<5.8)return mix(c(1322,470,430),c(1312,600,340),ease(k(t,4.2,5.8)));
  if(t>6.6)root.classList.remove('intro');return mix(c(1000,560,900),{x:790,y:500,w:1536,px:.5,py:.5},1-(1-k(t,5.8,8.4))**3)};
 const draw=(t,s)=>{const v=fit(s),z=1536/v[2],amp=calm?0:lerp(15,9,k(z,1,4));mx+=(tx-mx)*.07;my+=(ty-my)*.07;
  gl.uniform2f(loc.res,cv.width,cv.height);gl.uniform4f(loc.view,...v);gl.uniform2f(loc.par,(Math.sin(t*.42)*1.0+mx*1.5)*amp,(Math.cos(t*.31)*.5+my*.9)*amp);const j=Math.floor(t*8);gl.uniform2f(loc.jit,calm?0:j*.37%1,calm?0:j*.61%1);gl.uniform1f(loc.t,t);gl.uniform1f(loc.mus,on);gl.drawArrays(gl.TRIANGLES,0,3);if(first){first=0;cv.classList.add('r')}};
 const end=()=>{intro=-1;if(page=='home')try{sessionStorage.setItem('film-seen','1')}catch{}root.classList.remove('intro')},begin=()=>{scrollTo(0,0);intro=performance.now()/1000;root.classList.add('intro')};
 const loop=ms=>{requestAnimationFrame(loop);if(document.hidden||ms-last<30)return;if(last&&ms-last>58&&++slow>20&&q>.5){q*=.8;slow=0;size()}last=ms;const t=ms/1000;let s;if(intro>=0){s=opening(t-intro);if(t-intro>8.4)end()}else s=scrolled(t);draw(t,s)};
 size();addEventListener('resize',size);cv.addEventListener('webglcontextlost',()=>cv.classList.remove('r'));
 if(calm){end();const st=()=>draw(2,scrolled(20));st();addEventListener('scroll',()=>requestAnimationFrame(st),{passive:true});addEventListener('resize',st)}
 else{if(root.classList.contains('intro')&&scrollY<40)begin();else end();$('#again')?.addEventListener('click',begin);for(const n of['keydown','focusin'])addEventListener(n,()=>intro>=0&&performance.now()/1000-intro>.4&&end());addEventListener('scroll',()=>{if(scrollY>30&&intro>=0)end()},{passive:true});addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){tx=1-2*e.clientX/W;ty=1-2*e.clientY/H}},{passive:true});$('#stage').onclick=()=>intro>=0&&end();requestAnimationFrame(loop)}
 nod=v=>on=v?1:0}

let nod=()=>{},ac,gain,playing=false,load;const snds=[...document.querySelectorAll('.snd')],say=(s,p)=>snds.forEach(b=>{b.textContent=s;b.setAttribute('aria-pressed',p)});
const toggle=async()=>{playing=!playing;nod(playing);say(playing?'Pause music':'Play music',playing);try{if(!ac){ac=new AudioContext;gain=ac.createGain();gain.gain.value=0;gain.connect(ac.destination)}ac.resume();load||=fetch(tapeUrl).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.2;s.loopEnd=25.463;s.connect(gain);s.start(0,.2)});await load;gain.gain.cancelScheduledValues(ac.currentTime);gain.gain.setTargetAtTime(playing?.55:0,ac.currentTime,.25)}catch{load=0;playing=false;nod(false);say('Music didn’t load. Try again',false)}};snds.forEach(b=>b.onclick=toggle);
start().catch(e=>{console.error(e);root.classList.remove('intro')});

