import stickers from "../../art/stickers.json";
// Old links to sections of the previous homepage now live on /work/.
if (["#experience", "#about", "#contact", "#stack", "#glance"].includes(location.hash)) location.replace("/work/" + location.hash);
const ART = Object.fromEntries(Object.entries(stickers.art).map(([k, a]) => [k, [a.box, a.svg]]));
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NAME={dog:'Black lab on a surfboard',asset:'IT asset tag',four:'4:00 in the morning',bib:'5K race bib',print:'3D printer',bot:'Robot',wsun:'Sun',wmoon:'Moon',wcloud:'Cloud',wpart:'Sun and cloud',wrain:'Rain cloud',wfog:'Fog',vta:'Ventura',still:'Be still',sun:'Sunrise',year:'2027',word:'Fouch'};
let uid=0;const box=k=>ART[k][0].split(' ').map(Number),art=k=>`<svg class="fs" data-art="${k}" viewBox="${ART[k][0]}" aria-hidden="true"><g class="fw">${ART[k][1]}</g><g>${ART[k][1]}</g></svg>`;
function make(k,id){const b=document.createElement('button');b.className='st';b.type='button';b.dataset.k=k;b.dataset.id=id;b.setAttribute('aria-label',(NAME[k]||k)+' sticker. Drag it, or move it with the arrow keys.');b.innerHTML=art(k);return b}
/* saved places: id -> {k,t,x,y,w,a,c}, x and y as a share of the tile they sit on */
const KEY='cf-stickers';let put={};try{put=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(put))}catch{}};
const START=[['vta',.27,.26,-5,1.5],['sun',.52,.27,6,.95],['live',.76,.25,-3,1.15],['word',.255,.57,3,1.4],['year',.755,.57,-8,1]];
function seat(el,p){const t=document.getElementById(p.t);if(!t)return;el.style.setProperty('--a',p.a+'deg');el.style.width=Math.min(p.w,innerWidth*.9)+'px';el.style.left=p.x*100+'%';el.style.top=p.y*100+'%';t.append(el)}
const ratio=(s,k)=>{const b=box(k);s.dataset.art=k;s.classList.toggle('sq',b[2]/b[3]<1.25)};
function build(){for(const id in put)if(!document.getElementById(put[id].t))delete put[id];$$('.st').forEach(e=>e.remove());$$('.slot').forEach(e=>e.classList.remove('gone'));$('#grid').innerHTML='';
 ['hello','still','star','sun','vta','live','year','dog','word'].slice(0,innerWidth<=560?9:8).forEach(k=>{const s=document.createElement('div');s.className='slot';ratio(s,k);s.append(make(k,'sheet'));$('#grid').append(s)});
 $$('.slot[data-k]').forEach(s=>{const k=s.dataset.k,id=s.id=='wslot'?'h-wx':'h-'+k,el=make(k,id);ratio(s,k);s.append(el);if(put[id]){s.classList.add('gone');seat(el,put[id])}});
 const u=$('#lid').offsetWidth*.135;START.forEach(([k,x,y,a,z])=>{const id='l-'+k;seat(make(k,id),put[id]||{t:'lap',x,y,a,w:u*z})});
 Object.entries(put).forEach(([id,p])=>{if(p.c&&ART[p.k])seat(make(p.k,id),p)})}
const mid=el=>{const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:el.offsetWidth}};
function stick(el,c,a){const m=$('#m').getBoundingClientRect(),x=Math.max(30,Math.min(innerWidth-30,c.x)),y=Math.max(m.top+20,Math.min(m.bottom-40,c.y));let t,bd=1e9;
 $$('.t').forEach(e=>{const r=e.getBoundingClientRect(),d=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(d<bd){bd=d;t=e}});
 const r=t.getBoundingClientRect(),id=el.dataset.id,p={k:el.dataset.k,t:t.id,x:(x-r.left)/r.width,y:(y-r.top)/r.height,w:Math.round(c.w),a:Math.round(a)};if(id[0]==='c')p.c=1;
 el.parentElement.closest('.slot')?.classList.add('gone');put[id]=p;seat(el,p);save()}
const press=(el,from)=>{if(!calm)el.animate([{scale:from},{scale:.975},{scale:1}],{duration:280,easing:'cubic-bezier(.2,.9,.3,1)'})};

/* peel and stick */
let d=null;
function peel(){const el=d.el;d.on=true;if(el.dataset.id==='sheet'){el.parentElement.append(make(el.dataset.k,'sheet'));el.dataset.id='c'+Date.now().toString(36)+(uid++);
  if(!d.key){const w=Math.max(el.offsetWidth,Math.min(150,innerWidth*.26)*(el.parentElement.classList.contains('sq')?.72:1));el.style.width=w+'px'}}
 if(el.parentElement.classList.contains('slot')&&el.dataset.id[0]!=='c')el.parentElement.classList.add('gone');el.classList.add('up');if(d.touch)navigator.vibrate?.(8)}
document.addEventListener('pointerdown',e=>{const el=e.target.closest?.('.st');if(!el||d||e.button>0)return;const touch=e.pointerType!=='mouse';d={el,id:e.pointerId,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,sy:scrollY,c:mid(el),touch,free:!!el.closest('#sheet')||!touch};if(!d.free)d.t=setTimeout(()=>d&&!d.on&&peel(),170)});
addEventListener('pointermove',e=>{foil(e.clientX/innerWidth*120+e.clientY/innerHeight*90);if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x,dy=e.clientY-d.y+scrollY-d.sy;
 if(!d.on){if(Math.hypot(dx,dy)<6)return;if(!d.free){clearTimeout(d.t);d=null;return}peel()}
 d.dx=dx;d.dy=dy;d.el.style.translate=`calc(-50% + ${dx}px) calc(-50% + ${dy}px)`;if(!calm){const c=v=>Math.max(-22,Math.min(22,v*1.3));d.el.style.setProperty('--ry',c(e.clientX-d.lx)+'deg');d.el.style.setProperty('--rx',c(d.ly-e.clientY)+'deg')}d.lx=e.clientX;d.ly=e.clientY});
addEventListener('touchmove',e=>{if(d?.on)e.preventDefault()},{passive:false});
const end=e=>{if(!d||e.pointerId!==d.id)return;clearTimeout(d.t);const{el,on,c,dx=0,dy=0,sy}=d;d=null;el.style.removeProperty('--rx');el.style.removeProperty('--ry');if(!on){if(e.type==='pointerup')press(el,1.06);return}
 el.classList.remove('up');el.style.translate='';stick(el,{x:c.x+dx,y:c.y+dy+sy-scrollY,w:el.offsetWidth},Math.random()*16-8);press(el,1.09)};
addEventListener('pointerup',end);addEventListener('pointercancel',end);
document.addEventListener('contextmenu',e=>{if(e.target.closest?.('.st'))e.preventDefault()});
document.addEventListener('keydown',e=>{const el=e.target.closest?.('.st'),v={ArrowLeft:[-30,0],ArrowRight:[30,0],ArrowUp:[0,-30],ArrowDown:[0,30]}[e.key];if(!el||!v)return;e.preventDefault();const c=mid(el);if(el.dataset.id==='sheet'){d={el,key:1};peel();d=null;el.classList.remove('up')}stick(el,{x:c.x+v[0],y:c.y+v[1],w:c.w},parseFloat(getComputedStyle(el).getPropertyValue('--a'))||0);el.focus()});
$('#back').onclick=()=>{put={};save();build()};
/* foil catches the light as the pointer or the page moves */
let fa=-1;const F=$('#foil');function foil(a){if(calm||Math.abs(a-fa)<1.5)return;fa=a;F.setAttribute('gradientTransform',`rotate(${a.toFixed(1)} .5 .5)`)}
addEventListener('scroll',()=>foil(scrollY*.12),{passive:true});
/* Ventura, live from Open-Meteo */
const TZ='America/Los_Angeles',part=o=>new Intl.DateTimeFormat('en-US',{timeZone:TZ,...o}).format(new Date),today=new Intl.DateTimeFormat('en-CA',{timeZone:TZ}).format(new Date),hr=+part({hour:'numeric',hourCycle:'h23'});
$('#hero').classList.add(hr<6||hr>=19?'nite':hr<8||hr>=17?'dusk':'day');
const WORD={clear:['Clear','wsun'],partly:['Partly cloudy','wpart'],cloudy:['Cloudy','wcloud'],rain:['Rain','wrain'],fog:['Foggy','wfog'],storm:['Storms','wrain'],snow:['Snow, somehow','wcloud']};
const code=n=>n<2?'clear':n==2?'partly':n==3?'cloudy':n<50?'fog':n<70||n>=80&&n<83?'rain':n<80||n<90?'snow':'storm';
function weather(w){const night=hr<6||hr>=18,days=w.days.filter(d=>d[0]>=today),T=days[0];
 if(!T)throw new Error('no forecast');
 const c=w.c;wk(c=='clear'&&night?'wmoon':WORD[c][1]);$('#temp').textContent=w.t+'°';$('#wt').textContent=WORD[c][0]+' in Ventura';$('#wd').textContent=`High ${T[1]}°, low ${T[2]}°.`;
 $('#days').innerHTML=days.slice(1,6).map(d=>`<li>${new Intl.DateTimeFormat('en-US',{timeZone:'UTC',weekday:'short'}).format(new Date(d[0]))}<svg viewBox="0 0 120 120" role="img" aria-label="${WORD[d[3]][0]}">${ART[WORD[d[3]][1]][1]}</svg><b>${d[1]}°<i>${d[2]}°</i></b></li>`).join('');
 $('#hero').classList.toggle('grey',c!='clear'&&c!='partly')}
let wkind='wsun';function wk(k){wkind=k;const s=$('#wslot');s.dataset.k=s.dataset.art=k;const old=$('.st[data-id="h-wx"]');if(old&&old.dataset.k!==k){old.dataset.k=k;old.innerHTML=art(k)}}
wk(hr<6||hr>=18?'wmoon':'wsun');build();
fetch('https://api.open-meteo.com/v1/forecast?latitude=34.2805&longitude=-119.2945&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=America%2FLos_Angeles&forecast_days=6').then(r=>r.ok?r.json():Promise.reject()).then(j=>weather({t:Math.round(j.current.temperature_2m),c:code(j.current.weather_code),days:j.daily.time.map((d,i)=>[d,Math.round(j.daily.temperature_2m_max[i]),Math.round(j.daily.temperature_2m_min[i]),code(j.daily.weather_code[i])])})).catch(()=>{$('#wd').textContent='The forecast isn’t available right now.'});
