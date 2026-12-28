/* Lets the app open without a connection. It keeps the app's own files only;
   what people save lives in IndexedDB ("collect") and is never touched here. */
const CACHE='collect-app-1';
const FILES=["./", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png", "fonts/fonts.css", "fonts/instrument-sans-0.woff2", "fonts/instrument-sans-1.woff2", "fonts/instrument-sans-2.woff2", "fonts/instrument-sans-3.woff2", "fonts/instrument-sans-4.woff2", "fonts/instrument-sans-5.woff2", "fonts/instrument-sans-6.woff2", "fonts/instrument-sans-7.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('collect-app-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
/* newest version first; the stored copy when offline or when the network takes over 4 seconds */
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
  const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(CACHE)).put(e.request,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  const stored=()=>caches.match(e.request,{ignoreSearch:true});
  e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]).catch(async()=>await stored()||net));
});
