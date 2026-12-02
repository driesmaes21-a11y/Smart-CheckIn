/* Offline cache for the standalone (home screen) version. Not used inside the Claude artifact. */
const CACHE='sci-v10';
const FILES=['./','./index.html','./pdf.js','./demo-db.js','./manifest.json','./kamux-icon-32-v2.png','./kamux-icon-180-v2.png','./kamux-icon-192-v2.png','./kamux-icon-512-v2.png',
 './Barlow-Regular.ttf','./Barlow-SemiBold.ttf','./BarlowCondensed-ExtraBoldItalic.ttf',
 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
 'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c)).catch(()=>{});return r}).catch(()=>caches.match(e.request)))});
