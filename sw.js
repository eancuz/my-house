// Newest version when online, the last saved copy when offline.
const C='house-3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','barndominium.html','icon.png','manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.delete('house').then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./'))))});
