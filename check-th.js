// Self-check for Thai: node check-th.js
// 1. the word-list lookup works  2. every .th.md keeps the English file's code and widgets  3. lists chapters with no Thai yet
const assert = require('assert'), fs = require('fs');
const { trText } = require('./i18n.js');

const dict = { 'Done': 'เสร็จแล้ว', 'Home': 'หน้าแรก' };
const res = [[/^Next: (.*)$/, (tr, m, n) => 'ถัดไป: ' + tr(n)]];
const t = s => trText(s, dict, res);
assert.strictEqual(t('Done'), 'เสร็จแล้ว');
assert.strictEqual(t('  Done\n '), '  เสร็จแล้ว\n ');
assert.strictEqual(t('Coder › Home'), 'Coder › หน้าแรก');
assert.strictEqual(t('Next: Home'), 'ถัดไป: หน้าแรก');
assert.strictEqual(t('Not listed'), 'Not listed');
assert.strictEqual(t('constructor'), 'constructor');

// Thai text is watched too, so a translation that is itself a key would be translated a second time
const { TH } = new Function(fs.readFileSync('th.js', 'utf8') + '\nreturn { TH };')();
assert.deepStrictEqual(Object.entries(TH).filter(([k, v]) => v !== k && Object.hasOwn(TH, v) && TH[v] !== v), [], 'translated twice');

// blocks that are the same in every language. Prose blocks (cta, terms, cards, flow, tgrid) are translated, so only their line count must match
const fences = src => [...src.replace(/\r/g, '').matchAll(/^(?:> )*(```|~~~)[ \t]*(\w*)\n([\s\S]*?)^(?:> )*\1/gm)]
  .map(([, , lang, body]) => /^(cta|terms|cards|flow|tgrid\d?)$/.test(lang) ? `${lang}:${body.trim().split('\n').length}` : `${lang}:${body}`);

let total = 0, missing = [], bad = [];
for (const dir of fs.readdirSync('content', { withFileTypes: true })) {
  if (!dir.isDirectory() || dir.name.startsWith('_')) continue;
  for (const f of fs.readdirSync(`content/${dir.name}`)) {
    if (!f.endsWith('.md') || f.endsWith('.th.md')) continue;
    total++;
    const en = `content/${dir.name}/${f}`, th = en.replace(/\.md$/, '.th.md');
    if (!fs.existsSync(th)) { missing.push(en); continue; }
    if (JSON.stringify(fences(fs.readFileSync(en, 'utf8'))) !== JSON.stringify(fences(fs.readFileSync(th, 'utf8')))) bad.push(th);
  }
}
console.log(`Thai chapters: ${total - missing.length}/${total}`);
if (process.argv.includes('--missing')) console.log(missing.join('\n'));
assert.deepStrictEqual(bad, [], 'code or widget blocks differ from English');
console.log('ok');
