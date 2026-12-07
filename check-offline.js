// Self-check for the Glossary and offline mode: node check-offline.js
const assert = require('assert'), fs = require('fs');

// glossary: every term is complete, listed once, and its chapter exists
const { GLOSSARY, findTerms } = require('./glossary.js');
for (const t of GLOSSARY) {
  assert(t.en && t.th && t.den && t.dth && t.ch, 'incomplete: ' + t.en);
  assert(fs.existsSync(`content/${t.ch}.md`), `${t.en}: no chapter ${t.ch}`);
}
assert.strictEqual(new Set(GLOSSARY.map(t => t.en)).size, GLOSSARY.length, 'a term is listed twice');
assert(findTerms('สังยุค').some(t => t.en === 'Conjugate'), 'Thai search');
assert(findTerms('MOLE').some(t => t.en === 'Mole'), 'case does not matter');
assert.strictEqual(findTerms('zzzz').length, 0);

// offline: run sw.js against a small stand-in browser. Online saves; offline serves the saved copy
const on = {}, store = new Map(); let online = true;
const key = r => typeof r === 'string' ? r : new URL(r.url).pathname;
const cache = { add: async u => store.set(u, 'core ' + u), put: async (r, res) => store.set(key(r), res.body) };
global.caches = { open: async () => cache, keys: async () => [], match: async r => store.has(key(r)) ? { body: store.get(key(r)) } : undefined };
global.self = { location: { origin: 'https://x' }, skipWaiting() {}, addEventListener: (n, f) => { on[n] = f; } };
global.fetch = async r => { if (!online) throw new Error('offline'); const body = 'net ' + key(r); return { status: 200, redirected: false, body, clone: () => ({ body }) }; };
global.Response = { error: () => 'error' };
new Function(fs.readFileSync('sw.js', 'utf8'))();
const wait = [];
const get = async (path, mode = 'cors') => { let out; on.fetch({ request: { url: 'https://x' + path, method: 'GET', mode }, respondWith: p => { out = p; }, waitUntil: p => wait.push(p) }); const r = await out; await Promise.all(wait); return r.body || r; };

(async () => {
  let installed; on.install({ waitUntil: p => { installed = p; } }); await installed;
  // every file saved at install exists
  for (const u of store.keys()) assert(u === '/' || fs.existsSync('.' + u) || fs.existsSync('.' + u + '.html'), 'saved at install but missing: ' + u);
  assert.strictEqual(await get('/content/math/vector-basics.md'), 'net /content/math/vector-basics.md');
  online = false;
  assert.strictEqual(await get('/content/math/vector-basics.md'), 'net /content/math/vector-basics.md', 'an opened chapter reads offline');
  assert.strictEqual(await get('/about.html', 'navigate'), 'core /about');
  assert.strictEqual(await get('/m5/math/vector-basics', 'navigate'), 'core /chapter');
  assert.strictEqual(await get('/index.html', 'navigate'), 'core /');
  assert.strictEqual(await get('/content/math/never.md'), 'error');
  console.log(`ok, ${GLOSSARY.length} terms, offline`);
})();
