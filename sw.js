// Offline mode. Network first, so a new push shows at once; the saved copy is used only when there is no connection.
// Everything you open is saved. The page shells and scripts are saved on the first visit.
const CACHE = 'coder-v1';
const CORE = ['/', '/chapter', '/about', '/work', '/roadmap', '/tools', '/formulas', '/glossary', '/style.css', '/favicon.svg', '/assets/fonts/lineseedsansth_rg.woff2',
  '/th.js', '/i18n.js', '/shell.js', '/md.js', '/chapter.js', '/formulas.js', '/glossary.js', '/academic.js', '/noteeditor.js', '/widgets2.js', '/widgets3.js', '/work.js', '/th-work.js', '/desmos.js', '/satfig.js', '/src.js'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(all => Promise.all(all.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

// an address never opened before: about.html is /about, and any chapter address uses the chapter shell (as vercel.json does online)
const shellFor = path => /^\/(m[4-6]|school|exam|extra)\/[^/]+\/[^/]+$/.test(path) ? '/chapter' : path.replace(/\.html$/, '').replace(/^\/index$/, '/') || '/';

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res.status === 200 && !res.redirected) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy))); }
    return res;
  }).catch(async () => await caches.match(req, { ignoreSearch: true })
    || (req.mode === 'navigate' && await caches.match(shellFor(url.pathname)))
    || Response.error()));
});
