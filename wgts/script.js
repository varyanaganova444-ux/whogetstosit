const $=s=>document.querySelector(s);
const person=c=>`<span class="person" style="color:${c}" aria-hidden="true"></span>`;$('#crowd').innerHTML=Array.from({length:87},(_,i)=>person(i<46?'#242824':i<77?'#82956c':i<85?'#e8a18b':'#7774a0')).join('');function bars(el,data){$(el).innerHTML=data.map(([l,n])=>`<div>${l} — ${n} (${(n/87*100).toFixed(1)}%)</div><div class="bar"><i style="width:${n/87*100}%"></i></div>`).join('')}bars('#languages',[['German',46],['Russian',31],['English',8],['Croatian / Serbian / Bosnian',2]]);bars('#gender-bars',[['Both equally',31],['Not sure',29],['Women',23],['Men',4]]);
const clouds={transport:[['Overcrowding',52],['Delays & cancellations',39],['Not enough seats',29],['Noise',25],['Rude behaviour',15],['Cleanliness',11],['Lack of consideration',13]],people:[['Blocked doors',52],['Personal space',25],['Lack of consideration',23],['Loud behaviour',19],['Not offering seats',9]]};
const cloudItems = new Map();
for (const [group, entries] of Object.entries(clouds)) {
 for (const [label, count] of entries) {
  if (!cloudItems.has(label)) cloudItems.set(label, []);
  cloudItems.get(label).push({group,count});
 }
}
for (const [label, entries] of cloudItems) {
 const b=document.createElement('button');
 const n=Math.max(...entries.map(e=>e.count));
 b.textContent=label;
 b.dataset.group=entries.length>1?'both':entries[0].group;
 b.style.fontSize=`clamp(16px, ${1+n/16}vw, ${16+n}px)`;
 b.onclick=()=>$('#cloud-info').textContent=label+': '+entries.map(e=>`${e.count} of 87 (${(e.count/87*100).toFixed(1)}%) — ${e.group==='transport'?'transport system':'passenger behaviour'}`).join('; ');
 $('#cloud').append(b);
}
document.querySelectorAll('.bus').forEach(b=>b.innerHTML=Array.from({length:87},(_,i)=>person(i<+b.dataset.count?'#242824':'#c9c8be')).join(''));
const choices=[['Older person',100],['Pregnant person',97.8],['Visible disability',97.8],['Person with a child',69.6],['Tired person',23.9],['Someone who asks',69.6]];
function renderChoice(b,i,show){const img=document.createElement('img');img.className='choice-icon';img.src=`assets/choice-${i}.png`;img.alt='';const label=document.createElement('span');label.className='choice-label';label.textContent=choices[i][0];if(show){const small=document.createElement('small');small.textContent=choices[i][1]+'%';label.append(small)}b.replaceChildren(img,label)}
let shown=false;choices.forEach(([l,v],i)=>{let b=document.createElement('button');renderChoice(b,i,false);b.setAttribute('aria-pressed','false');b.onclick=()=>{if(!shown)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};$('#choices').append(b)});$('#reveal').onclick=()=>{shown=!shown;
document.querySelectorAll('#choices button').forEach((b,i)=>{renderChoice(b,i,shown);if(!shown)b.setAttribute('aria-pressed','false')});$('#reveal').textContent=shown?'Try again':'Compare with survey results';$('#choice-note').textContent=shown?'German-language survey · n = 46 · preliminary figures':''};

$("#phone-toggle").onclick=()=>{const scene=$(".phone-scene");
const lowered=scene.classList.toggle("lowered");$("#phone-toggle").textContent=lowered?"↑":"↓";$("#phone-toggle").setAttribute("aria-expanded",lowered);$("#phone-toggle").setAttribute("aria-label",lowered?"Raise phone":"Lower phone to reveal passengers");};

$('#recent-people').innerHTML=Array.from({length:87},(_,i)=>person(i<32?'#526b3d':i<72?'#f4f1e8':i<83?'#b65f49':'#242824')).join('');
// Reveal content as it enters the viewport; keep content visible without JS.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
 }),{threshold:0.08});
 document.querySelectorAll('main section > h2, main section > h3, main section > .split, .cloud button, .choices button, .dialogue p, .emotion, .recent-people, .recent-legend, .night, .why, .phone-scene, .demographics, .experiments article').forEach((el,i)=>{
  el.classList.add('reveal-on-scroll');el.style.setProperty('--delay',`${(i%4)*65}ms`);observer.observe(el);
 });
}

// Highlight the self-reported behaviour groups, including keyboard access.
{
 const chart=$('#recent-people');
 const legend=[...document.querySelectorAll('.recent-legend > div')];
 const counts=[32,40,11,4];
 const labels=['Offered their seat','Had no opportunity','Did not offer their seat','Rarely or never use public transport'];
 const tip=document.createElement('p');tip.className='recent-tooltip';tip.textContent='Explore the groups by hovering over the people or the legend.';chart.after(tip);
 [...chart.children].forEach((el,i)=>{el.dataset.group=i<32?0:i<72?1:i<83?2:3;});
 function activate(i){chart.dataset.active=i;legend.forEach((el,j)=>el.classList.toggle('active',i===j));tip.textContent=`${labels[i]} — ${counts[i]} of 87 (${(counts[i]/87*100).toFixed(1)}%)`;}
 function clear(){delete chart.dataset.active;legend.forEach(el=>el.classList.remove('active'));tip.textContent='Explore the groups by hovering over the people or the legend.';}
 chart.addEventListener('pointerover',e=>{if(e.target.dataset.group!==undefined)activate(+e.target.dataset.group);});chart.addEventListener('pointerleave',clear);
 legend.forEach((el,i)=>{el.tabIndex=0;el.addEventListener('pointerenter',()=>activate(i));el.addEventListener('pointerleave',clear);el.addEventListener('focus',()=>activate(i));el.addEventListener('blur',clear);el.addEventListener('click',()=>activate(i));});
}

// V10: animate data once when it enters the viewport.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const animate = new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return; animate.unobserve(target);target.classList.add('data-live');
  target.querySelectorAll('.person').forEach((p,i)=>{p.style.setProperty('--step',`${i*12}ms`);});
  const numbers=target.matches('.emotion,.phone-overlay,.dialogue p')?target.querySelectorAll('strong,b'):[];
  numbers.forEach(el=>{const raw=el.textContent.trim();if(!/^\d+(\.\d+)?%$/.test(raw))return;const n=parseFloat(raw),digits=raw.includes('.')?1:0;let start;function tick(t){start??=t;const f=Math.min(1,(t-start)/850);el.textContent=f===1?raw:(n*(1-Math.pow(1-f,3))).toFixed(digits)+'%';if(f<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);});
 }),{threshold:.15});
 document.querySelectorAll('.bus,.recent-people,#crowd,#languages,.gender-ring,#gender-bars,.why,.phone-overlay,.emotion,.dialogue p').forEach((el,i)=>{el.classList.add('data-ready');animate.observe(el);});
 document.querySelectorAll('.why .lead').forEach(el=>{const lines=el.innerHTML.split(/<br\s*\/?\s*>/i);el.replaceChildren(...lines.map((line,i)=>{const span=document.createElement('span');span.className='why-question';span.textContent=line.trim();span.style.setProperty('--step',`${i*160}ms`);return span;}));});
}
// Explore highlighted and remaining respondents in each pictogram chart.
document.querySelectorAll('.bus').forEach(bus=>{const n=+bus.dataset.count;[...bus.children].forEach((p,i)=>p.dataset.kind=i<n?'selected':'remaining');const tip=document.createElement('div');tip.className='bus-tip';tip.textContent=`${n} / 87 · ${(n/87*100).toFixed(1)}%`;bus.after(tip);bus.tabIndex=0;bus.addEventListener('pointerover',e=>{const k=e.target.dataset.kind;if(!k)return;bus.dataset.active=k;const v=k==='selected'?n:87-n;tip.textContent=`${v} / 87 · ${(v/87*100).toFixed(1)}%`;});bus.addEventListener('pointerleave',()=>{delete bus.dataset.active;tip.textContent=`${n} / 87 · ${(n/87*100).toFixed(1)}%`;});});

// V11: animate survey-language counts and link each bar to its pictogram group.
const languageColors=['#242824','#82956c','#e8a18b','#7774a0'];
const languageCounts=[46,31,8,2];
const languageRows=[...document.querySelector('#languages').children];
const languageCrowd=document.querySelector('#crowd');
[...languageCrowd.children].forEach((p,i)=>p.dataset.language=i<46?0:i<77?1:i<85?2:3);
for(let i=0;i<4;i++){
 const label=languageRows[i*2],bar=languageRows[i*2+1];
 const row=document.createElement('div');row.className='language-row';row.tabIndex=0;label.before(row);row.append(label,bar);bar.firstElementChild.style.background=languageColors[i];
 const raw=label.textContent;const name=raw.split(' — ')[0];
 const activate=()=>languageCrowd.dataset.active=i;const clear=()=>delete languageCrowd.dataset.active;
 row.addEventListener('pointerenter',activate);row.addEventListener('pointerleave',clear);row.addEventListener('focus',activate);row.addEventListener('blur',clear);
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const obs=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))return;obs.disconnect();let start;function tick(t){start??=t;const f=Math.min(1,(t-start)/900),n=languageCounts[i]*(1-(1-f)**3);label.textContent=f===1?raw:`${name} — ${Math.round(n)} (${(n/87*100).toFixed(1)}%)`;if(f<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);},{threshold:.2});obs.observe(row);}
}
languageCrowd.addEventListener('pointerover',e=>{if(e.target.dataset.language!==undefined)languageCrowd.dataset.active=e.target.dataset.language;});languageCrowd.addEventListener('pointerleave',()=>delete languageCrowd.dataset.active);
;(()=>{const g=document.querySelector('.mascot-gallery');if(!g)return;const photos=[...g.querySelectorAll('img')];let i=0;function show(n){i=(n+photos.length)%photos.length;photos.forEach((p,j)=>p.hidden=j!==i);g.querySelector('.mascot-count').textContent=`${i+1} / ${photos.length}`;}g.querySelector('.mascot-prev').addEventListener('click',()=>show(i-1));g.querySelector('.mascot-next').addEventListener('click',()=>show(i+1));g.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(i+(e.key==='ArrowRight'?1:-1));}});})();
