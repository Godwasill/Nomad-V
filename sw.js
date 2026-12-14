const CACHE='nomad-v0.2.1', FONT_CACHE='nomad-fonts-v1';
const ASSETS=['./','./index.html','./style.css?v=0.2.1','./plan.js?v=0.2.1','./app.js?v=0.2.1','./cloud.js?v=0.2.1','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
const FONT='https://rsms.me/inter/font-files/InterVariable.woff2?v=4.1';
async function cacheFont(){const c=await caches.open(FONT_CACHE);const old=await c.match(FONT);if(old)return old;const r=await fetch(FONT,{mode:'cors',credentials:'omit'});if(r.ok)await c.put(FONT,r.clone());return r}
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting();if(e.data?.type==='CACHE_FONT')e.waitUntil(cacheFont().catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nomad-v')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(e.request.url===FONT){e.respondWith(cacheFont().catch(()=>Response.error()));return}const u=new URL(e.request.url);if(u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(r=>r||fetch(e.request)));return}e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
