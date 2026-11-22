const CACHE='orario-marconi-v2';
const FILES=['./','./index.html','./style.css','./app.js','./manifest.json','./orari/2026-2027.js','./icons/icon.svg','./icons/materie/mat.svg','./icons/materie/lit.svg','./icons/materie/ing.svg','./icons/materie/sto.svg','./icons/materie/ini.svg','./icons/materie/sri.svg','./icons/materie/tci.svg','./icons/materie/tpi.svg','./icons/materie/irc.svg','./icons/materie/sportello.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return response;}).catch(()=>caches.match('./index.html'))));});
