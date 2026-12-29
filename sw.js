const C='cuidasalud-v1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','lib/chart.js','lib/jspdf.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cuidasalud-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// primero la red (para recibir actualizaciones); sin conexión, la copia guardada
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
