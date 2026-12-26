// The worker owns only this project path. Updates and external media always use the network.
const scopeURL = new URL(self.registration.scope);
const prefix = 'terra-story-atlas:'+scopeURL.pathname+':';
const cacheId = prefix+'d532ffa93ac2004d92faa67b';
const home = scopeURL.href;
const assets = ['fonts/Saira.ttf','favicon.svg'].map(s=>new URL(s,home).href);

function validPage(response) {
  return response.ok && !response.redirected && response.headers.get('content-type')?.includes('text/html');
}

self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache = await caches.open(cacheId);
  const fresh = await fetch(home+'?build=d532ffa93ac2004d92faa67b',{cache:'no-cache'});
  if (!validPage(fresh) || !(await fresh.clone().text()).includes('data-atlas-site="d532ffa93ac2004d92faa67b"')) throw Error('Incomplete site');
  await cache.put(home,fresh);
  await Promise.allSettled(assets.map(url=>cache.add(url)));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys = await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheId).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if (event.request.method!=='GET') return;
  const url = new URL(event.request.url);
  if (url.origin!==scopeURL.origin) return;
  if (event.request.mode==='navigate' && (url.pathname===scopeURL.pathname||url.pathname===scopeURL.pathname+'index.html')) {
    event.respondWith((async()=>{
      const cache=await caches.open(cacheId);
      const stored=await cache.match(home);
      try {
        const response=await fetch(event.request,{cache:'no-cache',...(stored?{signal:AbortSignal.timeout(4000)}:{})});
        if (!stored || (validPage(response)&&(await response.clone().text()).includes('data-atlas-site="'))) return response;
      } catch { /* The last complete page is usable even when DNS fails. */ }
      return stored||Response.error();
    })());
  } else {
    url.search='';
    if (assets.includes(url.href)) event.respondWith(caches.open(cacheId).then(async cache=>
      (await cache.match(url.href))||fetch(event.request)));
  }
});
