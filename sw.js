// Change VERSION whenever you upload new files.
const VERSION='v1',PREFIX='nebula-subs-',CACHE=PREFIX+VERSION;
const SHELL=['./','index.html','manifest.webmanifest','favicon.png','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
const EXTRA=['https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js','https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600&family=Montserrat:wght@400;600;700&family=DM+Mono&display=swap'];
const CDN=['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(SHELL);await Promise.allSettled(EXTRA.map(u=>c.add(u)));await self.skipWaiting()})));
// Only remove our own old caches: the speech model has its own cache.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||r.headers.has('range'))return;
 const own=u.origin===location.origin&&u.pathname.startsWith(new URL('./',location).pathname);
 if(!own&&!CDN.includes(u.hostname))return; // translation, AI and download requests go straight to the network
 e.respondWith((async()=>{const c=await caches.open(CACHE),put=res=>{if(res.ok)e.waitUntil(c.put(r,res.clone()).catch(()=>{}));return res};
  if(r.mode==='navigate'){try{return put(await fetch(r))}catch{return(await c.match('index.html'))||Response.error()}}
  return(await c.match(r,{ignoreVary:true}))||put(await fetch(r))})())});
