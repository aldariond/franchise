const CACHE='fhq-static-v2.2';
const SHELL=['/offline.html','/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png','/helmets/generic.svg'];

self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));

self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('fhq-static-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('/offline.html')));return;}
 if(!/^\/(assets|helmets|icons)\//.test(u.pathname))return;
 e.respondWith(caches.match(r).then(c=>c||fetch(r).then(async response=>{if(response.ok&&response.type==='basic'){const cache=await caches.open(CACHE);await cache.put(r,response.clone())}return response})));});
