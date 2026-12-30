const C='izaje-v1',F=['/izaje/','/izaje/logo.png','/izaje/b400.woff2','/izaje/b600.woff2','/izaje/bc700.woff2','/izaje/xlsx.mini.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('izaje-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/izaje'))return;
 const key=e.request.mode==='navigate'?'/izaje/':u.pathname;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(key,x))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())))});
