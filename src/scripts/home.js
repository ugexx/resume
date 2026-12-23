// Old links to sections of the previous homepage now live on /work/.
if (["#experience", "#about", "#contact", "#stack", "#glance"].includes(location.hash)) location.replace("/work/" + location.hash);
import { $, ART, TZ, hr, art, build } from "./stickers.js";
/* Ventura, live from Open-Meteo */
const today=new Intl.DateTimeFormat('en-CA',{timeZone:TZ}).format(new Date);
const WORD={clear:['Clear','wsun'],partly:['Partly cloudy','wpart'],cloudy:['Cloudy','wcloud'],rain:['Rain','wrain'],fog:['Foggy','wfog'],storm:['Storms','wrain'],snow:['Snow, somehow','wcloud']};
const code=n=>n<2?'clear':n==2?'partly':n==3?'cloudy':n<50?'fog':n<70||n>=80&&n<83?'rain':n<80||n<90?'snow':'storm';
function weather(w){const night=hr<6||hr>=18,days=w.days.filter(d=>d[0]>=today),T=days[0];
 if(!T)throw new Error('no forecast');
 const c=w.c;wk(c=='clear'&&night?'wmoon':WORD[c][1]);$('#temp').textContent=w.t+'°';$('#wt').textContent=WORD[c][0]+' in Ventura';$('#wd').textContent=`High ${T[1]}°, low ${T[2]}°.`;
 $('#days').innerHTML=days.slice(1,6).map(d=>`<li>${new Intl.DateTimeFormat('en-US',{timeZone:'UTC',weekday:'short'}).format(new Date(d[0]))}<svg viewBox="0 0 120 120" role="img" aria-label="${WORD[d[3]][0]}">${ART[WORD[d[3]][1]][1]}</svg><b>${d[1]}°<i>${d[2]}°</i></b></li>`).join('');
 $('#hero').classList.toggle('grey',c!='clear'&&c!='partly')}
function wk(k){const s=$('#wslot');s.dataset.k=s.dataset.art=k;const old=$('.st[data-id="h-wx"]');if(old&&old.dataset.k!==k){old.dataset.k=k;old.innerHTML=art(k)}}
wk(hr<6||hr>=18?'wmoon':'wsun');build({
 sheet:()=>['hello','still','star','sun','vta','live','year','badge','word'].slice(0,innerWidth<=560?9:8),
 preset(){const u=$('#lid').offsetWidth*.135;return[['vta',.27,.26,-5,1.5],['sun',.52,.27,6,.95],['live',.76,.25,-3,1.15],['word',.255,.57,3,1.4],['year',.755,.57,-8,1]].map(([k,x,y,a,z])=>({id:'l-'+k,k,t:'lap',x,y,a,w:u*z}))}});
fetch('https://api.open-meteo.com/v1/forecast?latitude=34.2805&longitude=-119.2945&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=America%2FLos_Angeles&forecast_days=6').then(r=>r.ok?r.json():Promise.reject()).then(j=>weather({t:Math.round(j.current.temperature_2m),c:code(j.current.weather_code),days:j.daily.time.map((d,i)=>[d,Math.round(j.daily.temperature_2m_max[i]),Math.round(j.daily.temperature_2m_min[i]),code(j.daily.weather_code[i])])})).catch(()=>{$('#wd').textContent='The forecast isn’t available right now.'});
