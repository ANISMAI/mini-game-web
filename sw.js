// Ambil yang terbaru dari internet dulu. Kalau tak ada internet, guna salinan yang disimpan
const C='mini-game-v74',FONT='mini-game-font',F=["./","poker.html","cara.js","battle.js","games/2048.html","games/bangunan.html","games/base.css","games/base.js","games/blok.html","games/bom.html","games/dam-otak.js","games/dam.html","games/kemas-art.js","games/kemas.html","games/meowdoku.html","games/parking.html","games/password.html","games/pilih.js","games/pulau-otak.js","games/pulau.html","games/susun.html","games/ular.html","games/warna-susah.js","games/warna.html","manifest.webmanifest","icon-app.png","icon-512.png","icon-192.png","icon-180.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(k=>k.startsWith('mini-game-')&&k!==C&&k!==FONT).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(FONT).then(async c=>{const h=await c.match(e.request),n=fetch(e.request).then(r=>{c.put(e.request,r.clone());return r});if(h){n.catch(()=>{});return h}return n}));return}
  if(u.origin!==location.origin)return;
  const old=()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}));
  e.respondWith((async()=>{const net=fetch(u.href,{cache:'no-cache'}).then(r=>r.ok?r:Promise.reject(r)),slow=new Promise(r=>setTimeout(r,4000));
    try{return await Promise.race([net,slow.then(old).then(r=>r||net)])}catch(x){return await old()||(x instanceof Response?x:Response.error())}})());
});
