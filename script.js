'use strict';
const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
const paths={house:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 14a4 4 0 0 1 6 0m-4 3a1 1 0 0 1 2 0"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',moon:'<path d="M20.8 13.3A9 9 0 0 1 10.7 3.2a9 9 0 1 0 10.1 10.1Z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',rotate:'<path d="M3 12a9 9 0 1 1 3 6.7M3 4v8h8"/>',cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',radio:'<circle cx="12" cy="12" r="2"/><path d="M7 7a7 7 0 0 0 0 10m10-10a7 7 0 0 1 0 10M4 4a11 11 0 0 0 0 16M20 4a11 11 0 0 1 0 16"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',chart:'<path d="M3 3v18h18M7 15l4-4 4 2 5-7"/>',lightbulb:'<path d="M9 18h6m-5 3h4M8 15c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7z"/>',thermometer:'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 9v8"/>',shield:'<path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z"/><path d="m8 12 3 3 5-6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',droplet:'<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z"/>','cloud-rain':'<path d="M6 16a5 5 0 1 1 1-10 7 7 0 0 1 13 4 3 3 0 0 1 0 6M8 18l-1 3m5-3-1 3m5-3-1 3"/>',activity:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',maximize:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>'};
function icon(el,name){el.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||''}</svg>`;}$$('[data-icon]').forEach(el=>icon(el,el.dataset.icon));
let theme='dark';try{const saved=localStorage.getItem('smart-thesis-theme');if(saved==='dark'||saved==='light')theme=saved;}catch(e){}function applyTheme(){document.documentElement.dataset.theme=theme;icon($('#theme [data-icon]'),theme==='dark'?'sun':'moon');$('#theme .theme-label').textContent=theme==='dark'?'Φωτεινό':'Σκοτεινό';$('#theme').setAttribute('aria-pressed',String(theme==='dark'));$('#theme').setAttribute('aria-label',theme==='dark'?'Φωτεινό θέμα':'Σκοτεινό θέμα');}applyTheme();$('#theme').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';applyTheme();try{localStorage.setItem('smart-thesis-theme',theme);}catch(e){}});
const nav=$('#nav'),menu=$('#menu');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});$$('#nav a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const sections=$$('main>section[id]');function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;$('#progress').style.width=`${max>0?Math.min(100,scrollY/max*100):0}%`;let current='home';for(const s of sections){if(s.getBoundingClientRect().top<=150)current=s.id;}if(current==='results' && document.querySelector('.final-contact.is-interactive'))current='contact';$$('#nav a').forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}let pending=false;addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{updateScroll();pending=false;});}},{passive:true});addEventListener('resize',updateScroll);updateScroll();
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const journey=$('#home'),stage=$('.door-stage'),left=$('.door-left'),right=$('.door-right');
function updateDoors(){
 const travel=Math.max(1,journey.offsetHeight-stage.offsetHeight);
 const p=reduce.matches?1:Math.max(0,Math.min(1,-journey.getBoundingClientRect().top/travel));
 const opening=Math.min(1,p/.82); const angle=opening*108;
 stage.style.setProperty('--opening',opening);stage.style.setProperty('--angle',angle+'deg');
 stage.style.setProperty('--prompt',Math.max(0,1-opening*3));
 stage.style.setProperty('--scene-text',Math.max(0,Math.min(1,(opening-.28)/.45)));
 stage.style.setProperty('--scene-scale',1.09-opening*.09);
 stage.classList.toggle('opened',opening>.96);
 $('.inside-link').tabIndex=opening>.78?0:-1;
}
let doorPending=false;function scheduleDoors(){if(!doorPending){doorPending=true;requestAnimationFrame(()=>{updateDoors();doorPending=false;});}}
addEventListener('scroll',scheduleDoors,{passive:true});addEventListener('resize',scheduleDoors);reduce.addEventListener('change',scheduleDoors);updateDoors();
const flowData={devices:['Επίπεδο συσκευών & πλατφορμών','Στο κατώτερο επίπεδο βρίσκεται η φυσική υποδομή της κατοικίας, με Arduino/ESP32 και πληθώρα αισθητήρων.'],network:['Επίπεδο επικοινωνίας','Wi-Fi και MQTT συνδέουν επιλεγμένους κόμβους με τον Mosquitto broker στο Raspberry Pi 4. Η μονόδρομη ζεύξη LoRa στα 433 MHz χρησιμοποιείται ανεξάρτητα για το σενάριο βροχής.'],services:['Επίπεδο υπηρεσιών','Αυτοματισμός, αποθήκευση και οπτικοποίηση μέσω Home Assistant, Mosquitto MQTT, InfluxDB και Grafana.']};$$('.flow-node').forEach(b=>b.addEventListener('click',()=>{$$('.flow-node').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});const [title,detail]=flowData[b.dataset.node];$('#flow-title').textContent=title;$('#flow-text').textContent=detail;}));
const dialog=$('#diagram-dialog');$('.diagram-open').addEventListener('click',()=>dialog.showModal());$('#close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
$$('.filter').forEach(b=>b.addEventListener('click',()=>{const filter=b.dataset.filter;let n=0;$$('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});$$('.scenario-card').forEach(c=>{c.hidden=filter!=='all'&&c.dataset.category!==filter;if(!c.hidden)n++;});$('#scenario-count').textContent=filter==='all'?`${n} ομάδες · 14 σενάρια`:`${n} ομάδες`;}));

// The ending uses native sticky positioning and reversible scroll progress.
const finale=$('.finale-journey'), finaleStage=$('.finale-stage'), finalContact=$('.final-contact');
document.documentElement.classList.add('finale-enabled');
let finalPending=false;
function updateFinale(){
 const viewport=document.documentElement.clientHeight;
 const stageHeight=finaleStage.offsetHeight;
 const top=Math.min(0,viewport-stageHeight);
 finaleStage.style.setProperty('--finale-top',top+'px');
 const travel=Math.max(1,finale.offsetHeight-stageHeight);
 const p=reduce.matches?1:Math.max(0,Math.min(1,(top-finale.getBoundingClientRect().top)/travel));
 const smooth=p*p*(3-2*p), card=Math.max(0,Math.min(1,(p-.15)/.72));
 finaleStage.style.setProperty('--finale-p',smooth);
 finaleStage.style.setProperty('--finale-card-p',card);
 finaleStage.style.setProperty('--finale-blur',smooth*12+'px');
 finaleStage.style.setProperty('--finale-y',(1-card)*36+'px');
 finalContact.classList.toggle('is-visible',p>.005);
 finalContact.classList.toggle('is-interactive',p>.85);
 finalContact.inert=p<=.85;
 updateScroll();
}
function scheduleFinale(){if(!finalPending){finalPending=true;requestAnimationFrame(()=>{finalPending=false;updateFinale();});}}
addEventListener('scroll',scheduleFinale,{passive:true});addEventListener('resize',scheduleFinale);reduce.addEventListener('change',scheduleFinale);
new ResizeObserver(scheduleFinale).observe($('.finale-background'));
updateFinale();

// Section 04 — illustration spotlight and photographic floor plan.
(()=>{
 const spotlight=$('#scenario-spotlight');
 const views={all:['Όλοι οι χώροι','Επιλέξτε Κατοικία ή Κήπος για να τονίσετε τους αντίστοιχους χώρους.'],home:['Κατοικία','Τονίζονται η κατοικία και τα οικιακά συστήματα της εικόνας.'],garden:['Κήπος','Τονίζονται οι εξωτερικοί χώροι και ο κήπος. Η εικόνα δεν απεικονίζει κάθε επιμέρους σενάριο.']};
 const names=Object.fromEntries([...$('#plan-room-select').options].map(o=>[o.value,o.textContent]));
 const fresh=()=>Object.fromEntries(Object.keys(names).map(k=>[k,{light:false,window:false,temp:22,water:false}]));
 let data=fresh(),selected='living';
 const report=t=>$('#plan-feedback').textContent=t;
 function render(){
  const s=data[selected],garden=selected==='garden';
  $$('.photo-pin').forEach(b=>{const k=b.dataset.room,r=data[k];b.classList.toggle('selected',k===selected);b.classList.toggle('lit',r.light);b.setAttribute('aria-pressed',String(k===selected));});
  $$('.photo-zone').forEach(z=>{const k=z.dataset.zone;z.classList.toggle('lit',data[k].light);z.classList.toggle('selected',k===selected);});
  $$('.photo-window').forEach(w=>w.classList.toggle('open',data[w.dataset.windowRoom].window));
  $('.photo-water').classList.toggle('watering',data.garden.water);
  $('#plan-selected').textContent=names[selected];$('#plan-room-select').value=selected;
  $('#plan-light').setAttribute('aria-checked',String(s.light));$('#plan-light-status').textContent=s.light?'Αναμμένος':'Σβηστός';
  $('#plan-window-card').hidden=garden;$('#plan-window').setAttribute('aria-checked',String(s.window));$('#plan-window-status').textContent=s.window?'Ανοιχτά':'Κλειστά';
  $('#plan-climate').hidden=garden;$('#plan-water-card').hidden=!garden;$('#plan-temp').value=s.temp;$('#plan-temp-output').textContent=s.temp+' °C';$('#plan-water').setAttribute('aria-checked',String(s.water));$('#plan-water-status').textContent=s.water?'Ενεργό':'Ανενεργό';
  $('#plan-light-count').textContent=Object.values(data).filter(r=>r.light).length+' / '+Object.keys(data).length;
  $('#plan-window-count').textContent=Object.values(data).filter(r=>r.window).length+' / '+(Object.keys(data).length-1);
 }
 function choose(k){selected=k;render();report('Επιλεγμένος χώρος: '+names[k]+'.');}
 $$('.filter').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.filter;spotlight.dataset.view=k;$('#spotlight-mode').textContent=views[k][0];$('#spotlight-caption').textContent=views[k][1];if(k==='garden')choose('garden');else if(k==='home'&&selected==='garden')choose('living');}));
 $$('.photo-pin').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.room)));
 $$('.photo-zone').forEach(z=>z.addEventListener('click',()=>choose(z.dataset.zone))); 
 $('#plan-room-select').addEventListener('change',e=>choose(e.target.value));
 $('#plan-light').addEventListener('click',()=>{const s=data[selected];s.light=!s.light;render();report(names[selected]+' · Φωτισμός '+(s.light?'αναμμένος.':'σβηστός.'));});
 $('#plan-window').addEventListener('click',()=>{if(selected==='garden')return;const s=data[selected];s.window=!s.window;render();report(names[selected]+' · Παράθυρα '+(s.window?'ανοιχτά.':'κλειστά.'));});
 $('#plan-temp').addEventListener('input',e=>{data[selected].temp=Number(e.target.value);render();report(names[selected]+' · Ενδεικτικός στόχος: '+data[selected].temp+' °C.');});
 $('#plan-water').addEventListener('click',()=>{if(selected!=='garden')return;data.garden.water=!data.garden.water;render();report('Κήπος · Πότισμα '+(data.garden.water?'ενεργό.':'ανενεργό.'));});
 $('#plan-reset').addEventListener('click',()=>{data=fresh();render();report('Η προσομοίωση επανήλθε στις αρχικές ρυθμίσεις.');});render();
})();

// Navigation polish: keep active links and the mobile menu accessible.
(()=>{const header=$('.site-header');const sync=()=>header.classList.toggle('is-scrolled',scrollY>24);addEventListener('scroll',sync,{passive:true});sync();document.addEventListener('pointerdown',e=>{if(!header.contains(e.target))closeMenu();});matchMedia('(min-width:1101px)').addEventListener('change',closeMenu);})();
