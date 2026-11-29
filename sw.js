self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('fin1').then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
