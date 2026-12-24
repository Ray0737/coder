// Self-check for the handwriting engine (hand.js): node check-hand.mjs
import assert from 'assert';
import { clusters, units, anchors, layout, pathD, thin, ALL, CORE, CELL, fixThai, readExport, STYLE } from './hand.js';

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
assert.ok(Math.abs(one.width - (0.2 + 0.045 + 0.2) * 10 * CELL) < 1e-9, 'width ' + one.width);

// wrapping: a narrow box makes more lines and a taller box; words stay whole when they fit
const wide = layout('ab ab ab', G, { size: 10, width: 1000 });
const narrow = layout('ab ab ab', G, { size: 10, width: 0.5 * 10 * CELL });
assert.ok(narrow.height > wide.height * 2, 'narrow box should wrap to 3 lines');
assert.ok(narrow.width <= 0.5 * 10 * CELL + 1e-9, 'line wider than the box');
// a newline always starts a line
assert.ok(layout('a\nb', G, { size: 10 }).height > one.height);

// punctuation stays with its word: the box fits "ab (" but not "ab (ab)", so "(ab)" must move to line 2 whole
const G2 = { ...G, '(': [base], ')': [base] }, adv = 0.245 * 10 * CELL;
const p2 = layout('ab (ab)', G2, { size: 10, width: 4.5 * adv });
assert.ok(Math.abs(p2.width - (4 * adv - 0.045 * 10 * CELL)) < 1e-9 && p2.height > one.height, 'punctuation split from its word');

// a mark lines up with the right edge of its base, wherever the base is
const mk = layout('ก่', G, { size: 1, natural: false }).strokes[1];
assert.ok(Math.abs(mk[0] / CELL - (0.2 - (0.6 - 0.5))) < 1e-9, 'mark x ' + mk[0] / CELL);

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
assert.deepStrictEqual(readExport({ v: 1, pen: 0.03, glyphs: { ก: [base] } }), { glyphs: { ก: [base] }, pen: 0.03, style: STYLE });
assert.deepStrictEqual(readExport({ ก: [base] }), { glyphs: { ก: [base] }, pen: undefined, style: STYLE });
// style: known keys inside their range are kept, the rest falls back to the default
assert.deepStrictEqual(readExport({ glyphs: { ก: [base] }, style: { slant: 12, messy: 9, word: 'x', evil: 1 } }).style, { ...STYLE, slant: 12 });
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
assert.strictEqual(lk('aaaa', { width: 2.1 * 0.245 * 10 * CELL }).length, 6, 'connector across a line break');
assert.strictEqual(lk('athe').length, 3, 'drawn word not joined to its neighbour');
assert.strictEqual(lk('a+b').length, 3, 'symbol joined');
assert.strictEqual(lk('aก').length, 2, 'joined across scripts');
// a stored anchor wins over the auto one
const an = layout('ab', { a: [{ ...cur, a: [0.3, 0.6, 0.4, 0.65] }], b: [cur] }, { size: 1, natural: false }).strokes[1];
assert.ok(Math.abs(an[1] / CELL - 0.65 + 0.18) < 1e-9, 'anchor y ' + an[1] / CELL);

// join anchors: stored ones win, else first stroke's start and last stroke's end; nothing drawn = none
assert.deepStrictEqual(anchors({ s: [[0, 1, 2, 3], [], [4, 5, 6, 7]] }), [0, 1, 6, 7]);
assert.deepStrictEqual(anchors({ s: [[0, 1]], a: [1, 2, 3, 4] }), [1, 2, 3, 4]);
assert.strictEqual(anchors({ s: [] }), null);

// built-in object names typed as text are not drawn words, and cannot sneak in through an import
assert.deepStrictEqual(layout('toString constructor', { abcdefghijklmno: [base] }, { size: 10 }).missing.length, 10);
assert.strictEqual(readExport(JSON.parse('{"glyphs":{"__proto__":[{"s":[[0,0]]}]}}')), null);

// math, fractions and measured Thai marks (same tests as Blackbird's check/hand.check.mjs)
{
// every glyph is one stroke from the cap line to the baseline, 0.2 wide
const G = Object.fromEntries([...'xik25/01.f'].map(c => [c, [{ s: [[0.1, 0.35, 0.3, 0.7]] }]]));
const L = t => layout(t, G, { size: 10, natural: false, join: 'none' });
const ys = s => [Math.min(s[1], s[3]), Math.max(s[1], s[3])];
const tall = s => ys(s)[1] - ys(s)[0];

const plain = L('x2').strokes, sup = L('x^2').strokes, sub = L('x_2').strokes;
assert.strictEqual(sup.length, 2); assert.deepStrictEqual(L('x^2').missing, [], '^ must not be asked for');
assert.ok(tall(sup[1]) < tall(plain[1]) * 0.7, 'superscript not smaller');
assert.ok(ys(sup[1])[1] < ys(plain[1])[1] - 1, 'superscript not raised');
assert.ok(ys(sub[1])[1] > ys(plain[1])[1], 'subscript not lowered');
assert.ok(L('x^2').width < L('x2').width, 'superscript takes full width');
assert.deepStrictEqual(L('x²').strokes, sup, 'undrawn ² should fall back to ^2');
assert.deepStrictEqual(L('x^{10}').strokes.length, 3);
assert.deepStrictEqual(L('x_f').missing, []); assert.deepStrictEqual(L('x_q').missing, ['q']);

// fractions stack: numerator over a drawn bar over denominator, for 1/2, ½, 5/0.01 and {m v^2}/{2}; dates and units do not
const half = L('1/2').strokes, [hn, hd, hbar] = half;
assert.strictEqual(half.length, 3, 'expected 1, 2 and a bar');
assert.ok(ys(hn)[1] < ys(hbar)[0] && ys(hbar)[1] < ys(hd)[0], 'numerator, bar, denominator not stacked');
assert.ok(Math.abs(hn[0] - hd[0]) < 1e-9, 'parts not centred over each other');
assert.deepStrictEqual(L('½').strokes, half);
assert.strictEqual(L('5/0.01').strokes.length, 6, '5/0.01 should stack (5, 0 . 0 1, bar)');
assert.strictEqual(L('{m v^2}/{2}').missing.join(), 'm,v', 'braces or ^ leaked into the text');
assert.strictEqual(L('2026/12/23').strokes.length, 8, 'a date must stay as written'); // 6 and 3 are not drawn here
assert.ok(L('1/2').height > L('12').height, 'fraction lines need more height');
// the bar covers both parts' ink, with the same overhang each side, even with the natural lean and wobble
{
  const W = Object.fromEntries([...'0123456789x'].map(c => [c, [{ s: [[0.05, 0.3, 0.35, 0.3, 0.05, 0.7, 0.35, 0.7]] }]]));
  for (const t of ['{400x4}/{7}', '{1}/{2}', '{3}/{70x10^{10}x3}']) {
    const st = layout(t, W, { size: 10, natural: true, join: 'none' }).strokes, bar = st.at(-1), parts = st.slice(0, -1);
    const xs = parts.flatMap(q => q.filter((_, i) => !(i % 2))), l = Math.min(...xs), r = Math.max(...xs);
    assert.ok(bar[0] < l && bar.at(-2) > r, `${t}: ink sticks out of the bar (${bar[0].toFixed(2)}-${bar.at(-2).toFixed(2)} vs ${l.toFixed(2)}-${r.toFixed(2)})`);
    assert.ok(Math.abs((l - bar[0]) - (bar.at(-2) - r)) < 0.05, `${t}: overhang lopsided`);
  }
}
// powers inside a part never touch the bar: each part is measured and kept clear of it, and the bar is dead straight
for (const t of ['{x}/{10^{10}x}', '{f^{2}}/{2}', '{x_{i}}/{k}']) {
  const st = L(t).strokes, bar = st.at(-1), yb = bar.filter((_, i) => i % 2);
  assert.ok(yb.every(v => v === yb[0]), 'bar should be straight');
  const ink = st.slice(0, -1).map(ys), up = ink.filter(([, b2]) => b2 < yb[0]), down = ink.filter(([a2]) => a2 > yb[0]);
  assert.strictEqual(up.length + down.length, ink.length, `${t}: a part touches the bar`);
  assert.ok(up.length && down.length, `${t}: missing a part`);
  assert.ok(Math.min(...down.map(d => d[0])) - yb[0] < 1.5 && yb[0] - Math.max(...up.map(u => u[1])) < 1.5, `${t}: parts float far from the bar`);
}
// a drawn ² is used as drawn
assert.deepStrictEqual(layout('x²', { ...G, '²': [{ s: [[0, 0, 0.1, 0.1]] }] }, { size: 10, natural: false, join: 'none' }).strokes[1].length, 4);


// x_i^2: the 2 sits over the i (same x), not after it
const st = L('x_i^2').strokes;
assert.ok(Math.abs(Math.min(st[1][0], st[1][2]) - Math.min(st[2][0], st[2][2])) < 1e-9, 'sup not stacked over sub');
assert.ok(L('x_i^2').width < L('x_i2').width + 1e-9 && L('x_i^2').width === L('x_i').width, 'stack should not add width');

const tf = L('x_f^2').strokes, ti = L('x_i^2').strokes;
assert.ok(ys(tf[2])[1] < ys(ti[2])[1], 'sup over a tall subscript should sit higher');


// Thai marks: drawn too low, ี then ่ on ท each end up clear of the ink below; ุ under ญ (tail) goes under the tail
const TH = { 'ท': [{ s: [[0.1, 0.5, 0.3, 0.7]] }], 'ญ': [{ s: [[0.1, 0.5, 0.3, 0.8]] }], 'ี': [{ s: [[0.1, 0.45, 0.3, 0.52]] }], '่': [{ s: [[0.2, 0.42, 0.2, 0.5]] }], 'ุ': [{ s: [[0.2, 0.72, 0.2, 0.78]] }] };
const T = t => layout(t, TH, { size: 10, natural: false, join: 'none' }).strokes;
const [base, vow, tone] = T('ที่');
assert.ok(ys(vow)[1] < ys(base)[0], 'upper vowel touches the consonant');
assert.ok(ys(tone)[1] < ys(vow)[0], 'tone mark touches the upper vowel');
assert.ok(ys(T('ท่')[1])[1] < ys(T('ท่')[0])[0], 'tone mark touches the consonant');
const [nyo, u] = T('ญุ'); assert.ok(ys(u)[0] > ys(nyo)[1], 'below vowel overlaps the tail');
}

console.log('hand.js ok');

{ // style: slant leans the letters, messy 0 removes the wobble, word widens spaces
  const g = { a: [{ s: [[0.4, 0.5, 0.4, 0.7]] }] }, xs = r => r.strokes.map(st => st[0] - st[2]);
  const flat = layout('aaaa', g, { size: 20, join: 'none', style: { messy: 0 } });
  assert.ok(xs(flat).every(d => Math.abs(d) < 1e-9), 'messy 0 still wobbles');
  assert.ok(xs(layout('aaaa', g, { size: 20, join: 'none', style: { messy: 0, slant: 15 } })).every(d => d > 1), 'slant does not lean right');
  const w = word => layout('a a', g, { size: 20, style: { messy: 0, word } }).width;
  assert.ok(w(2) > w(1) + 4, 'word spacing ignored');
}
console.log('style ok');


{ // hand-font.js: a real .ttf, its table list, letter count, character map and whole-file checksum
  const { fontFile } = await import('./hand-font.js');
  const f = fontFile({ a: [{ s: [[0.3, 0.5, 0.5, 0.7]] }], 'ก': [{ s: [[0.3, 0.4, 0.4, 0.7]] }], '่': [{ s: [[0.5, 0.2, 0.5, 0.3]], r: 0.6 }], 'ที่': [{ s: [[0, 0, 1, 1]] }] }, 0.03, 'Test Hand');
  const dv = new DataView(f.buffer), n = dv.getUint16(4), tags = [];
  for (let i = 0; i < n; i++) tags.push(String.fromCharCode(...f.slice(12 + i * 16, 16 + i * 16)));
  assert.deepStrictEqual(tags, ['OS/2', 'cmap', 'glyf', 'head', 'hhea', 'hmtx', 'loca', 'maxp', 'name', 'post']);
  const at = t => dv.getUint32(12 + tags.indexOf(t) * 16 + 8);
  assert.strictEqual(dv.getUint16(at('maxp') + 4), 5, 'notdef + space + a + ก + tone; word keys skipped');
  let s = 0; for (let i = 0; i < f.length; i += 4) s = (s + dv.getUint32(i)) >>> 0;
  assert.strictEqual(s, 0xB1B0AFBA, 'whole-file checksum');
  const c4 = at('cmap') + 12, seg = dv.getUint16(c4 + 6) / 2, ends = [...Array(seg)].map((_, i) => dv.getUint16(c4 + 14 + i * 2));
  assert.deepStrictEqual(ends, [32, 97, 0x0E01, 0x0E48, 0xFFFF], 'cmap codes');
  console.log('font ok');
}
