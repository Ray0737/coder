// Self-check for chapter addresses: node check-routes.js
// every chapter's live path must be rewritten by vercel.json, get <base> in chapter.html and be read back by chapter.js
const assert = require('assert'), fs = require('fs');
const read = f => fs.readFileSync(f, 'utf8');
const shell = read('shell.js'), chapter = read('chapter.js');
const notes = eval(shell.slice(shell.indexOf('const notes = ') + 14, shell.indexOf('];', shell.indexOf('const notes = ')) + 1));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const start = chapter.indexOf('function chapterId()');
const chapterId = new Function('location', chapter.slice(start, chapter.indexOf('\n}', start) + 2) + '\nreturn chapterId();');
const base = new RegExp(read('chapter.html').match(/if \(\/(.+?)\/\.test\(location\.pathname\)\)/)[1]);
const rewrite = new RegExp('^/(?:' + JSON.parse(read('vercel.json')).rewrites[0].source.match(/:yr\((.+?)\)\//)[1] + ')/[^/]+/[^/]+$');

let n = 0;
for (const [g, , , names, yr] of notes) for (const c of names.filter(x => x !== 'Coming soon' && !x.startsWith('# '))) {
  const id = slug(g) + '/' + slug(c);
  const path = `/${yr.split(' ')[0].toLowerCase().replace('.', '')}/${id}`; // same rule as yrOf in shell.js
  assert(rewrite.test(path), 'vercel.json does not rewrite ' + path);
  assert(base.test(path), 'chapter.html sets no <base> for ' + path);
  assert.strictEqual(chapterId({ pathname: path, hash: '' }), id, 'chapter.js cannot read ' + path);
  n++;
}
console.log(`ok, ${n} chapter addresses`);
