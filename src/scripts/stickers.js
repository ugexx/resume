// Peel-off stickers, shared by every page.
import stickers from "../../art/stickers.json";
export const ART = Object.fromEntries(Object.entries(stickers.art).map(([k, a]) => [k, [a.box, a.svg]]));
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NAME={dog:'Black lab on a surfboard',asset:'IT asset tag',four:'4:00 in the morning',bib:'5K race bib',print:'3D printer',bot:'Robot',wsun:'Sun',wmoon:'Moon',wcloud:'Cloud',wpart:'Sun and cloud',wrain:'Rain cloud',wfog:'Fog',vta:'Ventura',still:'Be still',sun:'Sunrise',year:'2027',word:'Fouch',photo:'Photo of Colton',sso:'Passwordless',twenty:'Under 20 minutes',same:'Every Mac up to date',cache:'Download once'};
let uid=0;export const box=k=>k==='photo'?[0,0,640,764]:ART[k][0].split(' ').map(Number),art=k=>k==='photo'?'<img class="fs photo" src="/portrait.jpg" alt="" width="640" height="764" draggable="false">':`<svg class="fs" data-art="${k}" viewBox="${ART[k][0]}" aria-hidden="true"><g class="fw">${ART[k][1]}</g><g>${ART[k][1]}</g></svg>`;
function make(k,id){const b=document.createElement('button');b.className='st';b.type='button';b.dataset.k=k;b.dataset.id=id;b.setAttribute('aria-label',(NAME[k]||k)+' sticker. Drag it, or move it with the arrow keys.');b.innerHTML=art(k);return b}
/* saved places: id -> {k,t,x,y,w,a,c}, x and y as a share of the tile they sit on */
/* each page remembers its own */
const KEY='cf-stickers'+location.pathname.replace(/\/+$/,'').replaceAll('/','-');let put={};try{put=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(put))}catch{}};
function seat(el,p){const t=document.getElementById(p.t);if(!t)return;el.style.setProperty('--a',p.a+'deg');el.style.width=Math.min(p.w,innerWidth*.9)+'px';el.style.left=p.x*100+'%';el.style.top=p.y*100+'%';t.append(el)}
const ratio=(s,k)=>{const b=box(k);s.dataset.art=k;s.classList.toggle('sq',b[2]/b[3]<1.25)};
let extras={};
export function build(x){if(x)extras=x;for(const id in put)if(!document.getElementById(put[id].t))delete put[id];$$('.st').forEach(e=>e.remove());$$('.slot').forEach(e=>e.classList.remove('gone'));
 if(extras.sheet){$('#grid').innerHTML='';extras.sheet().forEach(k=>{const s=document.createElement('div');s.className='slot';ratio(s,k);s.append(make(k,'sheet'));$('#grid').append(s)})}
 $$('.slot[data-k]').forEach(s=>{const k=s.dataset.k,id=s.id=='wslot'?'h-wx':'h-'+k,el=make(k,id);ratio(s,k);s.append(el);if(put[id]){s.classList.add('gone');seat(el,put[id])}});
 extras.preset?.().forEach(({id,...p})=>seat(make(p.k,id),put[id]||p));
 Object.entries(put).forEach(([id,p])=>{if(p.c&&ART[p.k])seat(make(p.k,id),p)})}
const mid=el=>{const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:el.offsetWidth}};
function stick(el,c,a){const m=$('#m').getBoundingClientRect(),x=Math.max(30,Math.min(innerWidth-30,c.x)),y=Math.max(m.top+20,Math.min(m.bottom-40,c.y));let t,bd=1e9;
 $$('.t[id]').forEach(e=>{const r=e.getBoundingClientRect(),d=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(d<bd){bd=d;t=e}});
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
$('#back')?.addEventListener('click',()=>{put={};save();build()});
/* foil catches the light as the pointer or the page moves */
let fa=-1;const F=$('#foil');function foil(a){if(calm||Math.abs(a-fa)<1.5)return;fa=a;F.setAttribute('gradientTransform',`rotate(${a.toFixed(1)} .5 .5)`)}
addEventListener('scroll',()=>foil(scrollY*.12),{passive:true});
/* pages with an ocean follow Ventura's time of day */
export const TZ='America/Los_Angeles';
export const hr=+new Intl.DateTimeFormat('en-US',{timeZone:TZ,hour:'numeric',hourCycle:'h23'}).format(new Date);
$('#hero')?.classList.add(hr<6||hr>=19?'nite':hr<8||hr>=17?'dusk':'day');
/* light and dark, remembered under the key theme-init.js reads */
$('#theme')?.addEventListener('click',()=>{const r=document.documentElement,now=r.dataset.theme||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'),next=now==='dark'?'light':'dark';r.dataset.theme=next;try{localStorage.setItem('fouch-theme',next)}catch{}});
