const data = window.ORARIO_DATA;
const days = data.dayKeys;
const dayNames = data.days;
const classSelect = document.getElementById('classSelect');
const dayTabs = document.getElementById('dayTabs');
const timetable = document.getElementById('timetable');
const dayTitle = document.getElementById('dayTitle');
const currentContent = document.getElementById('currentContent');
const currentLabel = document.getElementById('currentLabel');
const clockEl = document.getElementById('clock');
let selectedDay = todayKey();
let deferredInstall = null;
const CLASS_KEY = 'orario-marconi-classe';
const requestedClass = new URLSearchParams(location.search).get('classe');
const savedClass = localStorage.getItem(CLASS_KEY);
if (requestedClass && data.classes[requestedClass]) { classSelect.value = requestedClass; localStorage.setItem(CLASS_KEY, requestedClass); }
else if (savedClass && data.classes[savedClass]) { classSelect.value = savedClass; }

function todayKey(){ const n=new Date().getDay(); return n===0?'lun':days[n-1]; }
function timeToMinutes(t){const [h,m]=t.split(':').map(Number);return h*60+m;}
function selectedClass(){return data.classes[classSelect.value];}
function periodByNumber(n){return data.periods.find(p=>p.number===n);}
function makeTabs(){
  dayTabs.innerHTML='';
  days.forEach((key,i)=>{
    const b=document.createElement('button'); b.className='day-tab'+(key===selectedDay?' active':'');
    b.textContent=['LUN','MAR','MER','GIO','VEN'][i]; b.type='button';
    b.addEventListener('click',()=>{selectedDay=key;render();});
    dayTabs.appendChild(b);
  });
}
function render(){
  makeTabs();
  const cls=selectedClass();
  dayTitle.textContent=dayNames[days.indexOf(selectedDay)];
  document.getElementById('yearLabel').textContent='A.S. '+data.schoolYear;
  if(cls.notAvailable){timetable.innerHTML='<div class="empty"><strong>Orario 5SI non ancora disponibile.</strong><br>Lo aggiungeremo quando sarà pubblicato l’orario ufficiale.</div>';currentContent.innerHTML='<div class="current-title">Orario non ancora inserito</div><div class="current-sub">Per questa classe i dati non sono ancora disponibili.</div>';return;}
  const lessons=(cls.lessons[selectedDay]||[]).slice().sort((a,b)=>a.period-b.period);
  timetable.innerHTML='';
  if(!lessons.length)timetable.innerHTML='<div class="empty">Nessuna lezione indicata per questo giorno.</div>';
  lessons.forEach(l=>{
    const p=periodByNumber(l.period);const el=document.createElement('article');el.className='lesson';el.dataset.period=l.period;
    const iconKey=subjectIconKey(l.subject);
    const isLab=String(l.subject).toUpperCase().includes('LAB');
    el.innerHTML=`<div class="lesson-time"><span class="lesson-number">${l.period}ª ORA</span>${p.start}<br>${p.end}</div><div class="lesson-main"><div class="lesson-title-row"><img class="subject-icon" src="icons/materie/${iconKey}.svg" alt="" aria-hidden="true"><div><div class="lesson-subject">${escapeHtml(l.subject)}</div>${isLab?'<span class="lab-badge">LABORATORIO</span>':''}</div></div><div class="lesson-teacher">${escapeHtml(l.teacher||'')}</div>${l.itp?`<div class="lesson-itp">ITP: ${escapeHtml(l.itp)}</div>`:''}</div><span class="lesson-tag">${l.period===0?'SPORTELLO':'LEZIONE'}</span>`;
    timetable.appendChild(el);
  });
  renderCurrent();
}
function subjectIconKey(subject){
  const s=String(subject||'').toUpperCase();
  if(s.includes('SPORTELLO')) return 'sportello';
  if(s.includes('MAT')) return 'mat';
  if(s.includes('LIT')) return 'lit';
  if(s.includes('ING')) return 'ing';
  if(s.includes('STO')) return 'sto';
  if(s.includes('INI')) return 'ini';
  if(s.includes('SRI')) return 'sri';
  if(s.includes('TCI')) return 'tci';
  if(s.includes('TPI')) return 'tpi';
  if(s.includes('IRC')) return 'irc';
  return 'ini';
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderCurrent(){
  const now=new Date();const mins=now.getHours()*60+now.getMinutes();
  const today=days[now.getDay()-1]; const currentDay=(now.getDay()>=1&&now.getDay()<=5);
  const list=(selectedClass().lessons[selectedDay]||[]);
  const active=data.periods.find(p=>mins>=timeToMinutes(p.start)&&mins<timeToMinutes(p.end));
  document.querySelectorAll('.lesson').forEach(x=>x.classList.toggle('now',!!(currentDay&&today===selectedDay&&active&&Number(x.dataset.period)===active.number)));
  if(currentDay&&today===selectedDay&&active){
    const lesson=list.find(l=>l.period===active.number);
    currentLabel.textContent='LEZIONE IN CORSO';
    currentContent.innerHTML=lesson?`<div class="current-title">${escapeHtml(lesson.subject)} · ${escapeHtml(classSelect.value)}</div><div class="current-sub">${escapeHtml(lesson.teacher)}${lesson.itp?' · ITP: '+escapeHtml(lesson.itp):''} · termina alle ${active.end}</div>`:`<div class="current-title">Ora senza lezione indicata</div><div class="current-sub">Fascia ${active.start} – ${active.end}</div>`;
  } else {
    currentLabel.textContent='ORARIO DEL GIORNO';
    currentContent.innerHTML='<div class="current-title">'+(selectedDay===today?'Nessuna lezione in questo momento':'Consulta le lezioni')+'</div><div class="current-sub">'+(selectedDay===today?'Controlla il programma qui sotto.':'Seleziona il giorno per vedere le lezioni.')+'</div>';
  }
}
function updateClock(){clockEl.textContent=new Date().toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});if(!selectedClass().notAvailable)renderCurrent();}
classSelect.addEventListener('change',()=>{localStorage.setItem(CLASS_KEY,classSelect.value);render();history.replaceState(null,'',`orari.html?classe=${encodeURIComponent(classSelect.value)}`);});
if(!days.includes(selectedDay))selectedDay='lun';
render();updateClock();setInterval(updateClock,30000);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;document.getElementById('installBtn').hidden=false;});
const installButton=document.getElementById('installBtn');if(installButton)installButton.addEventListener('click',async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;installButton.hidden=true;});
if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}

const shareButton=document.getElementById('shareTimetable');
const shareStatus=document.getElementById('shareStatus');
function setShareStatus(message){
  if(shareStatus) shareStatus.textContent=message;
}
async function copyShareLink(url){
  try {
    if(navigator.clipboard && window.isSecureContext){
      await navigator.clipboard.writeText(url);
    } else {
      const field=document.createElement('textarea');
      field.value=url; field.setAttribute('readonly','');
      field.style.position='fixed'; field.style.left='-9999px';
      document.body.appendChild(field); field.select();
      const copied=document.execCommand('copy'); field.remove();
      if(!copied) throw new Error('Copia non disponibile');
    }
    setShareStatus('Collegamento copiato negli appunti.');
    shareButton.textContent='Collegamento copiato!';
    setTimeout(()=>{shareButton.textContent='Condividi questa classe';},2500);
  } catch(error) {
    window.prompt('Copia questo collegamento:',url);
    setShareStatus('Se non è stato copiato automaticamente, copia il collegamento dalla finestra.');
  }
}
if(shareButton) shareButton.addEventListener('click',async()=>{
  // In locale il link sarebbe un file:// o localhost, quindi non sarebbe accessibile ai compagni.
  const localHost=['localhost','127.0.0.1','::1'].includes(location.hostname);
  if(location.protocol==='file:' || localHost){
    setShareStatus('La condivisione sarà disponibile dopo la pubblicazione del sito su un indirizzo HTTPS (GitHub Pages o Netlify).');
    return;
  }
  const url=new URL('orari.html',location.href);
  url.searchParams.set('classe',classSelect.value);
  const link=url.href;
  const payload={title:`Orario ${classSelect.value} · Marconi`,text:`Consulta l'orario della classe ${classSelect.value}:`,url:link};
  if(navigator.share && window.isSecureContext){
    try { await navigator.share(payload); setShareStatus('Collegamento condiviso.'); return; }
    catch(error) { if(error && error.name==='AbortError') return; }
  }
  await copyShareLink(link);
});
const printButton=document.getElementById('printTimetable');if(printButton)printButton.addEventListener('click',()=>window.print());
