// Opens without internet. Newest version first, saved copy if offline. Podcasts always stream.
const C="lock-in-1",F=["./","skills.js","pods.js","manifest.json","icon-192.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.pathname.endsWith(".mp3")||(u.origin!==location.origin&&!/fonts\.g/.test(u.host)))return;
  e.respondWith(fetch(e.request,u.origin===location.origin?{cache:"no-cache"}:{}).then(r=>{if(r.ok||r.type==="opaque"){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match("./"))))});
