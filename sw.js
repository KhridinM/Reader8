const C='skoro-v1',L='https://cdnjs.cloudflare.com/ajax/libs/';
const F=['./','index.html',L+'pdf.js/3.11.174/pdf.min.js',L+'pdf.js/3.11.174/pdf.worker.min.js',L+'jszip/3.10.1/jszip.min.js'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
