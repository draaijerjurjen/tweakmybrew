// Keeps the whole app on the phone. The version changes with every build, and the new one is used the next time the app is opened
const V='tweakmybrew-0e028668bd',F=["./", "espresso-still.webp", "espresso.webp", "gabarito.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable.png", "manifest.json", "roast-dark.webp", "roast-light.webp", "roast-medium.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tweakmybrew-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(m=>m||fetch(r)))});
