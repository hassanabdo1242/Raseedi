self.addEventListener('install',e=>e.waitUntil(caches.open('r2').then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png']))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open('r2').then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
