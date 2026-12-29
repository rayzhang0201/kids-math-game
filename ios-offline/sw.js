/* 由 src/build.py 產生，請改 src/sw.js */
const CACHE='math-street-3954a46f',FILES=["index.html", "huninn.woff2", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('math-street-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* 先用手機裡的檔案，沒有才上網 */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
