const CACHE='vaymyplan-shell-v12',FILES=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vaymyplan-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 if(u.pathname.endsWith('/release.json')||u.searchParams.has('refresh')&&e.request.mode!=='navigate'){
  e.respondWith(fetch(e.request,{cache:'no-store'}));return;
 }
 if(e.request.mode==='navigate'){
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(async r=>{if(!r.ok)throw Error('Network response');const c=await caches.open(CACHE);await c.put('./index.html',r.clone());return r;}).catch(()=>caches.match('./index.html').then(r=>r||Response.error())));return;
 }
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(r=>r||Response.error())));
});