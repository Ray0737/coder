// Self-check for the handwriting engine (hand.js): node check-hand.mjs
import assert from 'assert';
import { SENTENCES, UNITS } from './hand-words.js';
import { clusters, units, anchors, layout, pathD, thin, ALL, CORE, CELL, fixThai, readExport } from './hand.js';

// fake glyphs: a base letter is one vertical stroke 0.3..0.5 wide, a mark is a short stroke drawn over a ghost whose right edge is 0.6
const base = { s: [[0.3, 0.5, 0.5, 0.7]] };
const upper = { s: [[0.45, 0.4, 0.55, 0.4]], r: 0.6 };
const tone = { s: [[0.5, 0.3, 0.55, 0.3]], r: 0.6 };
const G = { ก: [base], น: [base], า: [base], a: [base], b: [base], 'ิ': [upper], 'ํ': [upper], '่': [tone], '้': [tone] };

// clusters: marks ride on their base, ำ splits into ํ on the base + า
assert.deepStrictEqual(clusters('น้ำ'), [{ ch: 'น', marks: ['้', 'ํ'] }, { ch: 'า', marks: [] }]);
assert.deepStrictEqual(clusters('ก่a'), [{ ch: 'ก', marks: ['่'] }, { ch: 'a', marks: [] }]);
assert.deepStrictEqual(clusters('่'), [{ ch: '', marks: ['่'] }]);

// every character in the editor list is unique
assert.strictEqual(new Set(ALL).size, ALL.length, 'duplicate in SETS');

// one line, the right width, nothing missing
const one = layout('ab', G, { size: 10, join: 'none' });
assert.deepStrictEqual(one.missing, []);
assert.strictEqual(one.strokes.length, 2);
assert.ok(Math.abs(one.width - (0.2 + 0.03 + 0.2) * 10 * CELL) < 1e-9, 'width ' + one.width);

// wrapping: a narrow box makes more lines and a taller box; words stay whole when they fit
const wide = layout('ab ab ab', G, { size: 10, width: 1000 });
const narrow = layout('ab ab ab', G, { size: 10, width: 0.5 * 10 * CELL });
assert.ok(narrow.height > wide.height * 2, 'narrow box should wrap to 3 lines');
assert.ok(narrow.width <= 0.5 * 10 * CELL + 1e-9, 'line wider than the box');
// a newline always starts a line
assert.ok(layout('a\nb', G, { size: 10 }).height > one.height);

// punctuation stays with its word: the box fits "ab (" but not "ab (ab)", so "(ab)" must move to line 2 whole
const G2 = { ...G, '(': [base], ')': [base] }, adv = 0.23 * 10 * CELL;
const p2 = layout('ab (ab)', G2, { size: 10, width: 4.5 * adv });
assert.ok(Math.abs(p2.width - (4 * adv - 0.03 * 10 * CELL)) < 1e-9 && p2.height > one.height, 'punctuation split from its word');

// tone mark sits higher when an upper vowel is already on the consonant
const topOf = r => Math.min(...r.strokes.at(-1).filter((_, i) => i % 2));
assert.ok(topOf(layout('กิ่', G, { size: 10 })) < topOf(layout('ก่', G, { size: 10 })), 'tone not raised over upper vowel');

// a mark lines up with the right edge of its base, wherever the base is
const mk = layout('ก่', G, { size: 1, natural: false }).strokes[1];
assert.ok(Math.abs(mk[0] / CELL - (0.2 - (0.6 - 0.5))) < 1e-9, 'mark x ' + mk[0] / CELL);

// below-vowels drop under a consonant with a tail (ฎ ฏ ญ ฐ) so they don't hit it
const G3 = { ...G, ฎ: [base], 'ุ': [{ s: [[0.5, 0.75, 0.55, 0.8]], r: 0.6 }] };
const lowOf = t => Math.max(...layout(t, G3, { size: 10, natural: false }).strokes.at(-1).filter((_, i) => i % 2));
assert.ok(lowOf('ฎุ') > lowOf('กุ') + 1, 'below-vowel not dropped under ฎ');

// the wobble moves letters a little, never a lot, and is the same every time
const nat = layout('กกกก', G, { size: 10 }), flat = layout('กกกก', G, { size: 10, natural: false });
assert.ok(nat.strokes.flat().every((v, i) => Math.abs(v - flat.strokes.flat()[i]) < 0.6), 'wobble too big');
assert.notDeepStrictEqual(nat.strokes, flat.strokes, 'no wobble');
assert.deepStrictEqual(layout('กกกก', G, { size: 10 }).strokes, nat.strokes, 'wobble not stable');

// letter spacing widens the line by (letters - 1) gaps, in font sizes
const sp = layout('ab', G, { size: 10, spacing: 0.5 });
assert.ok(Math.abs(sp.width - one.width - 0.5 * 10) < 1e-9, 'spacing width ' + (sp.width - one.width));

// characters with no drawing are reported, not dropped silently
assert.deepStrictEqual(layout('aXz', G, { size: 10 }).missing, ['X', 'z']);

// path: smooth curve through midpoints, a lone point becomes a dot
assert.match(pathD([0, 0, 1, 1, 2, 0]), /^M0 0Q1 1 1\.5 0\.5L2 0$/);
assert.match(pathD([3, 4]), /^M3 4L3\.01 4$/);
assert.strictEqual(pathD([0, 2, 1, 3], (x, y) => [x, -y]), 'M0 -2L1 -3');

// thinning keeps the ends and drops points that are too close
assert.deepStrictEqual(thin([0, 0, 0.001, 0, 0.5, 0, 0.5005, 0]), [0, 0, 0.5, 0, 0.5005, 0]);

// Office/Canva Thai private-use glyphs map back: เป็น ใช้ นำ น้ำ
assert.strictEqual(fixThai('\u0E40\u0E1B\uF712\u0E19 \u0E43\u0E0A\uF70B \u0E19\u0E4D\u0E32 \u0E19\u0E4D\u0E49\u0E32'), 'เป็น ใช้ นำ น้ำ');

// export files: new { pen, glyphs } and old bare maps load, junk does not
assert.deepStrictEqual(readExport({ v: 1, pen: 0.03, glyphs: { ก: [base] } }), { glyphs: { ก: [base] }, pen: 0.03 });
assert.deepStrictEqual(readExport({ ก: [base] }), { glyphs: { ก: [base] }, pen: undefined });
assert.strictEqual(readExport({ ก: [{ s: [[0, 'x']] }] }), null);
assert.strictEqual(readExport(null), null);

// variants: a letter drawn twice (1 stroke vs 2) uses both shapes over a long run, and the same text picks the same ones
const two = { s: [[0.3, 0.5, 0.5, 0.7], [0.3, 0.6, 0.5, 0.6]] };
const run = t => layout(t, { a: [base, two] }, { size: 10, width: 1e6, join: 'none' }).strokes.length;
const n = run('a'.repeat(40));
assert.ok(n > 40 && n < 80, 'both variants used: ' + n);
assert.strictEqual(run('a'.repeat(40)), n);

// optional sets: Greek/math are in the editor list but not in the gate; lookalikes reuse one drawing
// every set is mandatory now, physics extras included; lookalikes reuse one drawing
assert.strictEqual(CORE, ALL);
assert.ok(['α', '∫', '²', 'ϑ', 'ϖ', 'ℓ', '∯', 'ก'].every(c => CORE.includes(c)));
const mu = { s: [[0.3, 0.5, 0.5, 0.7]] };
assert.deepStrictEqual(layout('\u00b5 \u2126 \u0391', { 'μ': [mu], 'Ω': [mu], A: [mu] }, { size: 10 }).missing, []);
assert.deepStrictEqual(layout('⟂', { '⊥': [mu] }, { size: 10 }).missing, []);

// v2 exports: 4 versions, word keys, join anchors; junk keys and anchors are refused
assert.ok(readExport({ v: 2, glyphs: { a: [base, base, base, base] } }), '4 variants rejected');
assert.ok(readExport({ v: 2, glyphs: { 'ที่': [base], a: [{ ...base, a: [0.3, 0.5, 0.5, 0.7] }] } }), 'word key or anchor rejected');
assert.strictEqual(readExport({ glyphs: { ['x'.repeat(17)]: [base] } }), null);
assert.strictEqual(readExport({ glyphs: { a: [{ ...base, a: [1, 2] }] } }), null);
assert.strictEqual(readExport({ glyphs: { '': [base] } }), null);

// drawn words: the longest drawn word inside a typed word is one unit; it never cuts a Thai stack
assert.deepStrictEqual(units('the,', { the: [base] }), [{ ch: 'the', marks: [] }, { ch: ',', marks: [] }]);
assert.deepStrictEqual(units('ที่นี่', { 'ที่': [base] }), [{ ch: 'ที่', marks: [] }, ...clusters('นี่')]);
assert.deepStrictEqual(units('ที่', { 'ท': [base], 'ที': [base] }), clusters('ที่'));
assert.deepStrictEqual(units('the', { th: [base], the: [base] }), [{ ch: 'the', marks: [] }]);
assert.deepStrictEqual(units('ab', { a: [base] }), clusters('ab'));
const wd = layout('the', { the: [base] }, { size: 10 });
assert.deepStrictEqual(wd.missing, []); assert.strictEqual(wd.strokes.length, 1);
assert.deepStrictEqual(layout('(ที่)', { 'ที่': [base], '(': [base], ')': [base] }, { size: 10 }).missing, []);

// connectors: letters that touch inside a word get a link from one's exit to the next one's entry
const cur = { s: [[0.3, 0.6, 0.5, 0.6]] }, CG = { a: [cur], b: [cur], ก: [cur], น: [cur], the: [cur], '+': [cur] };
const lk = (t, o = {}) => layout(t, CG, { size: 10, natural: false, ...o }).strokes;
assert.strictEqual(lk('ab').length, 3, 'English letters not joined');
assert.strictEqual(lk('ab', { join: 'none' }).length, 2, 'join none still joins');
assert.strictEqual(lk('กน').length, 2, 'Thai joined by default');
assert.strictEqual(lk('กน', { join: 'all' }).length, 3, 'Thai not joined with all');
assert.strictEqual(lk('a b').length, 2, 'joined across a space');
const [s0, cn, s2] = lk('ab');
assert.deepStrictEqual(cn.slice(0, 2), s0.slice(-2)); assert.deepStrictEqual(cn.slice(-2), s2.slice(0, 2));
assert.strictEqual(lk('aaaa', { width: 2.1 * 0.23 * 10 * CELL }).length, 6, 'connector across a line break');
assert.strictEqual(lk('athe').length, 3, 'drawn word not joined to its neighbour');
assert.strictEqual(lk('a+b').length, 3, 'symbol joined');
assert.strictEqual(lk('aก').length, 2, 'joined across scripts');
// a stored anchor wins over the auto one
const an = layout('ab', { a: [{ ...cur, a: [0.3, 0.6, 0.4, 0.65] }], b: [cur] }, { size: 1, natural: false }).strokes[1];
assert.ok(Math.abs(an[1] / CELL - 0.65 + 0.18) < 1e-9, 'anchor y ' + an[1] / CELL);

// practice data: every unit is drawable, appears at least twice (2 versions), and the mix is as planned
const count = {}; for (const u of SENTENCES.flat()) count[u] = (count[u] || 0) + 1;
assert.deepStrictEqual(UNITS, Object.keys(count));
for (const u of UNITS) {
  assert.ok([...u].length >= 2 && [...u].length <= 16, 'unit length ' + u);
  assert.ok([...u].every(c => ALL.includes(c) || c === 'ำ'), 'undrawable unit ' + u);
  assert.ok(count[u] >= 2, 'unit once only ' + u);
}
const en = UNITS.filter(u => /^[a-z]+$/.test(u)).length, th = UNITS.filter(u => /[\u0E01-\u0E5B]/.test(u)).length;
assert.ok(en >= 55 && th >= 110 && UNITS.length - en - th >= 12, `mix ${en} ${th} ${UNITS.length - en - th}`);
assert.ok(SENTENCES.length >= 25 && SENTENCES.length <= 40 && SENTENCES.every(r => r.length >= 3 && r.length <= 12), 'sentence sizes');
assert.ok(SENTENCES.every(r => new Set(r).size === r.length), 'unit twice in one sentence');

// join anchors: stored ones win, else first stroke's start and last stroke's end; nothing drawn = none
assert.deepStrictEqual(anchors({ s: [[0, 1, 2, 3], [], [4, 5, 6, 7]] }), [0, 1, 6, 7]);
assert.deepStrictEqual(anchors({ s: [[0, 1]], a: [1, 2, 3, 4] }), [1, 2, 3, 4]);
assert.strictEqual(anchors({ s: [] }), null);

// built-in object names typed as text are not drawn words, and cannot sneak in through an import
assert.deepStrictEqual(layout('toString constructor', { abcdefghijklmno: [base] }, { size: 10 }).missing.length, 10);
assert.strictEqual(readExport(JSON.parse('{"glyphs":{"__proto__":[{"s":[[0,0]]}]}}')), null);

console.log('hand.js ok');
