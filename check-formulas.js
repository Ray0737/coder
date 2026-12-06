// Self-check for the formula sheet: node check-formulas.js
// every Math, Physics and Chemistry chapter that has a lesson is on the sheet once, in its year, and every row is complete
const assert = require('assert'), fs = require('fs');
const sheet = require('./formulas.js');
const notes = eval(fs.readFileSync('shell.js', 'utf8').match(/const notes = (\[[\s\S]*?\n\]);/)[1]);
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const want = [], have = [];
for (const [g, , , names, yr] of notes) {
  if (!Object.hasOwn(sheet, slug(g))) continue;
  for (const n of names) if (fs.existsSync(`content/${slug(g)}/${slug(n)}.md`)) want.push(`${slug(g)} ${yr} ${slug(n)}`);
}
let count = 0;
for (const [sub, years] of Object.entries(sheet)) for (const [yr, chapters] of years) for (const [ch, rows] of chapters) {
  have.push(`${sub} ${yr} ${ch}`);
  for (const r of rows) {
    assert(r.length >= 3 && r.every(Boolean), `${ch}: ${r[0]}`);
    for (const f of [r[2], r[3] || r[2]]) assert.strictEqual(f.split('(').length, f.split(')').length, `${ch}: brackets in ${f}`);
    count++;
  }
}
assert.deepStrictEqual(have.sort(), want.sort());
console.log(`ok, ${have.length} chapters, ${count} formulas`);
