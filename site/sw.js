/* Offline-Betrieb: Die Seite kommt frisch aus dem Netz, sonst aus dem Speicher. Es wird nichts gesendet. */
var V='tz-b593dfbb08',F=["/", "/a/app.ff3133e204.js", "/a/app.154dbe89e5.css", "/icon-180.png", "/icon-192.png", "/app.webmanifest"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
function tell(c){return new Promise(function(ok){var h=new MessageChannel(),t=setTimeout(function(){if(c.navigate){c.navigate(c.url).catch(function(){})}ok()},1500);h.port1.onmessage=function(){clearTimeout(t);ok()};c.postMessage({tz:'neu'},[h.port2])})}
self.addEventListener('activate',function(e){var old=false;e.waitUntil(caches.keys().then(function(k){k=k.filter(function(x){return x.indexOf('tz-')===0&&x!==V});old=k.length>0;return Promise.all(k.map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}).then(function(){return old?self.clients.matchAll({type:'window'}).then(function(l){return Promise.all(l.map(tell))}):0}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin){return}
 if(r.mode==='navigate'){e.respondWith(new Promise(function(ok){var done=false,t=setTimeout(function(){caches.match('/').then(function(c){if(c&&!done){done=true;ok(c)}})},3500);
   fetch(r).then(function(x){clearTimeout(t);if(done){return}if(x&&x.ok){done=true;ok(x)}else{caches.match('/').then(function(c){done=true;ok(c||x)})}},function(){clearTimeout(t);caches.match('/').then(function(c){if(!done){done=true;ok(c||Response.error())}})})}));return}
 e.respondWith(caches.match(r).then(function(c){return c||fetch(r)}))});
