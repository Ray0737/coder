// Self-check for keyword search: node check-search.js
const assert = require('assert'), fs = require('fs');
const shell = fs.readFileSync('shell.js', 'utf8');
const code = shell.slice(shell.indexOf('// every section (from one heading'), shell.indexOf('// open the chapter at the chosen section'));
const inText = new Function('let texts = null;\n' + code + '\nreturn inText;')();

const md = '---\ntitle: T\n---\nIntro about loss.\n\n## Optimisers\n\nWe use **SGD** here. SGD again.\n\n```python\n# SGD in code, not a heading\n```\n\n### Glossary\n\nNothing.\n';
const found = inText('sgd', [{ x: 'a', t: md }]);
assert.deepStrictEqual(found.map(f => [f.h, f.hits]), [['Optimisers', 3]]);
assert.strictEqual(found[0].snip, 'We use SGD here. SGD again.');
assert.deepStrictEqual(inText('loss', [{ x: 'a', t: md }]).map(f => f.h), [''], '"loss" must not match "Glossary"');
assert.strictEqual(inText('c++ (', [{ x: 'a', t: md }]).length, 0, 'symbols are not a pattern');
assert.deepStrictEqual(inText('sgd', [{ x: 'one', t: '## A\nsgd' }, { x: 'many', t: '## B\nsgd sgd sgd' }]).map(f => f.x), ['many', 'one']);

// the real lessons
const texts = [];
for (const d of fs.readdirSync('content', { withFileTypes: true })) if (d.isDirectory()) for (const f of fs.readdirSync('content/' + d.name))
  if (f.endsWith('.md') && !f.endsWith('.th.md')) texts.push({ x: `${d.name}/${f}`, t: fs.readFileSync(`content/${d.name}/${f}`, 'utf8') });
const sgd = inText('sgd', texts);
assert(sgd.length, 'SGD is somewhere in the lessons');
console.log(`ok, search: "sgd" is in ${sgd.length} sections of ${new Set(sgd.map(s => s.x)).size} chapters`);
