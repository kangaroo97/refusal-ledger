const C="rl-v2";self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll([".","index.html","app.js","engine.js","app-helpers.js","styles.css"]))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
