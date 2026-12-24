const C='risetpedia-v13';const A=['./','index.html','katalog.json','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/logo.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))));
// Network-first for HTML/JSON so catalog updates reach returning users; cache-first for static assets.
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const fresh=u.pathname.endsWith('/')||u.pathname.endsWith('.html')||u.pathname.endsWith('.json');
  if(fresh){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))}
  else{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))}
});
