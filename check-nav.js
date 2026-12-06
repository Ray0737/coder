// Self-check for links and the activity bar light: node check-nav.js
const assert = require('assert'), fs = require('fs');
const shell = fs.readFileSync('shell.js', 'utf8').replace(/\r/g, '');

// 1. every link to a page of the site leads to a file that exists
const pages = fs.readdirSync('.').filter(f => f.endsWith('.html'));
const texts = pages.concat('shell.js', 'work.js', 'chapter.js', 'formulas.js');
for (const d of fs.readdirSync('content')) {
  if (d.startsWith('_') || !fs.statSync('content/' + d).isDirectory()) continue;
  for (const f of fs.readdirSync('content/' + d)) if (f.endsWith('.md')) texts.push(`content/${d}/${f}`);
}
let links = 0;
for (const f of texts) {
  for (const [, url] of fs.readFileSync(f, 'utf8').matchAll(/(?:href="|\]\(|'(?=[\w-]+\.html))\/?([\w-]+\.html)/g)) { assert(fs.existsSync(url), `${f}: ${url} does not exist`); links++; }
}
assert(links > 40, 'link pattern found too little');

// 2. the light: run the real code from shell.js against a small stand-in for the page
const code = shell.slice(shell.indexOf('let mode = null;'), shell.indexOf('// a chapter opens its own side'));
function bar(page) {
  const el = (extra = {}) => ({ hidden: false, on: false, textContent: '', ...extra, classList: { toggle(_, v) { this.o.on = v; }, contains() { return this.o.on; } } });
  const make = extra => { const e = el(extra); e.classList.o = e; return e; };
  const buttons = ['tech', 'acad'].map(m => make({ dataset: { side: m, mode: m } }));
  const file = page === 'home' ? 'index.html' : page + '.html';
  const own = ['home', 'work', 'roadmap', 'tools', 'about'].includes(page) ? make({ on: page !== 'home' }) : null;
  const main = make({ hidden: page === 'about' }), other = make();
  const $ = q => q === '#p-main' ? main : q === '#homebtn' ? own : q.startsWith('.act a[') ? own : other;
  const $$ = q => q === '.act [data-mode]' ? buttons : [];
  const api = new Function('page', 'file', '$', '$$', 'localStorage', code + '\nreturn { setMode, light };')(page, file, $, $$, { setItem() {} });
  return { ...api, main, lit: () => [...buttons.filter(b => b.on).map(b => b.dataset.mode), ...(own && own.on ? ['page'] : [])].join() };
}
for (const page of ['about', 'roadmap', 'tools']) {
  const p = bar(page);
  p.setMode('tech', false);
  assert.strictEqual(p.lit(), 'page', page + ' on arrival');
  p.main.hidden = false;
  p.setMode('acad');
  assert.strictEqual(p.lit(), 'acad', page + ' after Academic');
  p.setMode('tech');
  assert.strictEqual(p.lit(), 'tech', page + ' after Code');
}
const about = bar('about');
about.main.hidden = false; about.setMode('tech');
about.main.hidden = true; about.light(); // the outline is back
assert.strictEqual(about.lit(), 'page');
const home = bar('home'); home.setMode(null, false); assert.strictEqual(home.lit(), 'page'); home.setMode('acad'); assert.strictEqual(home.lit(), 'acad');
const work = bar('work'); work.setMode('work', false); assert.strictEqual(work.lit(), 'page'); work.setMode('tech'); assert.strictEqual(work.lit(), 'tech');
for (const page of ['chapter', 'formulas']) { const p = bar(page); p.setMode('acad', false); assert.strictEqual(p.lit(), 'acad', page); }
// 3. Settings and Developer share the main panel: only one is open at a time
const src = shell.slice(shell.indexOf('const panels = [];'), shell.indexOf('const gear = $('));
const set = new Set(), node = () => ({ hidden: false, classList: { add() {}, remove() {} }, append() {}, after() {}, remove() { set.delete(this); }, querySelector() { return this.x ||= { after() {} }; } });
const main = { ...node(), classList: { add: c => set.add(c), remove: c => set.delete(c) } };
const panel = new Function('main', 'document', 'icon', '$', src + 'return panel;')(main, { createElement: node }, () => '', () => node());
const a = panel('a', '', 'Settings', ''), b = panel('b', '', 'Developer', '');
a.open(); b.open();
assert(a.view.hidden && !b.view.hidden && set.has('sopen'), 'Developer replaces Settings');
b.close();
assert(b.view.hidden && !set.has('sopen'), 'closing gives the page back');
console.log(`ok, ${links} links, light on 7 kinds of page, panels`);
