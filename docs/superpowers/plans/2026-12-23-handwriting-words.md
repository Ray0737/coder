# Handwriting Words and Joins Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make typed text look like it was written in one go: mandatory Greek/math, whole drawn words (word-box practice), and connector strokes between letters.

**Architecture:** All engine logic stays in `hand.js` (pure, shared by pdf.html and hand-cli). Drawn words live in the same `glyphs` map as letters, under multi-character keys (`"the"`, `"ที่"`), so storage, export and import need no new fields; the export just bumps to `v: 2`. `layout()` replaces any known word inside a typed word by greedy longest match, and adds connector strokes between letters that touch. The practice sentences live in a new data file `hand-words.js`. pdf.html gets one new screen.

**Tech Stack:** Vanilla ES modules, Node `assert` checks (`node check-hand.mjs`, `node hand-cli/check-cli.mjs`). No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-23-handwriting-words-design.md`

## Global Constraints

- Up to 4 versions per glyph or word (`VARS = 4` in pdf.html). Words get 2 versions from practice.
- English connectors on by default and Thai connectors off; setting values `'none' | 'en' | 'all'`, default `'en'`.
- Old v1 exports and bare glyph maps must still import.
- New UI: plain rectangles, `"LINE Seed"`, hover = darker or brighter background. No restyle of existing screens.
- `/pdf` stays unlinked, `noindex`, and out of the sitemap.
- Deviation from spec, recorded here: there are no separate `words`/`anchors` fields. Words are multi-character glyph keys, and anchors are an optional `a` on each variant. Same data, less code.

## Review Focus

1. A typed word with punctuation ("the," or "(ที่)") must still use the drawn word. Greedy matching runs inside the glued word, which covers this. Test in Task 2.
2. A drawn word must never cut a Thai cluster: "ที่" must not match inside "ที่" + a following mark, nor start on a mark. Test in Task 2.
3. A word that wraps across lines must not get a connector stretched across the line break. Test in Task 3.
4. Importing a v2 file whose word keys are too long or junk is rejected, and a 4-version letter is accepted. Test in Task 1.
5. Every practice unit appears at least twice in the sentences, so each gets 2 versions. Test in Task 4.

---

### Task 1: Mandatory sets, physics symbols, v2-ready validation

**Files:**
- Modify: `hand.js:27-45` (SETS, CORE, SAME), `hand.js:158-166` (validGlyphs/readExport)
- Modify: `pdf.html:540` (comment), `pdf.html:153` and `pdf.html:952` (export `v: 2`)
- Test: `check-hand.mjs`

**Interfaces:**
- Produces: `CORE === ALL`. `readExport(o)` accepts glyph keys of 1 to 16 characters, up to 4 variants each, optional `a` as an array of 4 finite numbers.

- [ ] **Step 1: Update the tests in `check-hand.mjs`**
  - Replace line 90 with: `assert.strictEqual(CORE, ALL); assert.ok(['α','∫','²','ϑ','ϖ','ℓ','∯'].every(c => CORE.includes(c)));`
  - Add: `assert.deepStrictEqual(layout('⟂', { '⊥': [mu] }, { size: 10 }).missing, []);` (⟂ maps to ⊥)
  - Add: `assert.ok(readExport({ v: 2, glyphs: { a: [base, base, base, base] } }), '4 variants rejected');`
  - Add: `assert.ok(readExport({ v: 2, glyphs: { 'ที่': [base], a: [{ ...base, a: [0.3, 0.5, 0.5, 0.7] }] } }));`
  - Add: `assert.strictEqual(readExport({ glyphs: { ['x'.repeat(17)]: [base] } }), null);` and `assert.strictEqual(readExport({ glyphs: { a: [{ ...base, a: [1, 2] }] } }), null);`
- [ ] **Step 2: Run `node check-hand.mjs`.** Expected: FAIL on the CORE assert.
- [ ] **Step 3: Implement.** Drop the third field `1` from the Greek, Math and x² x₂ rows. Add `ϑϖ` to Greek and `ℓ∯` to Math. Add `'⟂': '⊥'` to `SAME`. In `validGlyphs`, change `[...k].length === 1` to `1..16` and `l.length <= 3` to `<= 4`, and allow `v.a === undefined || (Array.isArray(v.a) && v.a.length === 4 && v.a.every(Number.isFinite))`. Update the comment on line 36, the pdf.html `ready()` comment, and the home card text ("Greek and math symbols too" becomes "Greek and math symbols included"). The pdf.html export writes `v: 2`.
- [ ] **Step 4: Run `node check-hand.mjs` and `node hand-cli/check-cli.mjs`.** Expected: `hand.js ok` and cli ok.
- [ ] **Step 5: Commit** `feat(hand): Greek and math mandatory, 4 variants import, v2 keys`

### Task 2: Drawn words in layout

**Files:**
- Modify: `hand.js:132-134` (inside `layout`)
- Test: `check-hand.mjs`

**Interfaces:**
- Consumes: multi-character keys in `glyphs` (Task 1).
- Produces: `units(word: string, glyphs) -> Array<{ch: string, marks: string[]}>`, exported. It is like `clusters`, but any span that matches a multi-character glyph key (longest first) becomes one unit `{ ch: span, marks: [] }`.

- [ ] **Step 1: Write the tests**
  - `units('the,', { the: [base] })` deep-equals `[{ ch: 'the', marks: [] }, { ch: ',', marks: [] }]`
  - `units('ที่นี่', { 'ที่': [base] })` starts with `{ ch: 'ที่', marks: [] }`, then the clusters of `นี่`
  - `units('ที่', { 'ท': [base], 'ที': [base] })`: the key `ที` must NOT match, because it would end before the mark `่`. Expect `clusters('ที่')`.
  - `units('the', { th: [base], the: [base] })` gives a single unit `the` (longest wins)
  - `layout('the', { the: [base] }, { size: 10 }).missing` deep-equals `[]`, and `strokes.length === 1`
- [ ] **Step 2: Run `node check-hand.mjs`.** Expected: FAIL, `units` not exported.
- [ ] **Step 3: Implement `units`** and use it in place of `clusters(word)` on line 134. Matching rule: at each position i, try keys of length `maxLen..2` (maxLen = the longest multi-character key, computed once per layout call). A span `word.slice(i, j)` is accepted only if `glyphs[span]?.length`, `!isMark(word[i])`, and `!isMark(word[j] ?? '')`. Anything not matched goes through `clusters`. `measure`/`draw` already work when `ch` is a word: bbox, the variant hash, and TALL/DESC checks are all string-safe.
- [ ] **Step 4: Run `node check-hand.mjs`.** Expected: `hand.js ok`.
- [ ] **Step 5: Commit** `feat(hand): use drawn words in layout`

### Task 3: Connectors

**Files:**
- Modify: `hand.js` `draw()` (lines 95-112) and the word loop in `layout()`
- Test: `check-hand.mjs`

**Interfaces:**
- Produces: `layout(text, glyphs, { ..., join = 'en' })` with `join` one of `'none' | 'en' | 'all'`. `draw()` returns `{ entry: [x, y], exit: [x, y] } | null` in placed cell coordinates.
- Anchor of a variant: `v.a = [inX, inY, outX, outY]` if set, else the first point of the first stroke and the last point of the last stroke.

- [ ] **Step 1: Write the tests** (fake glyph `cur = { s: [[0.3, 0.6, 0.5, 0.6]] }`, which enters at its left and exits at its right)
  - `layout('ab', {a:[cur], b:[cur]}, { size: 10, natural: false }).strokes.length === 3` (two letters plus a connector)
  - same with `join: 'none'` gives `2`
  - `layout('กน', {ก:[cur], น:[cur]}, { size: 10 }).strokes.length === 2` (Thai is off by default) and `=== 3` with `join: 'all'`
  - `'a b'` gives no connector across the space (`2` strokes)
  - the connector's first point equals the end of stroke 0, and its last point equals the start of stroke 2
  - wrap: `layout('aaaa', {a:[cur]}, { size: 10, width: <2 letters wide> })` adds no connector that spans two lines (check that no connector stroke's y-range is larger than `LINE * 0.5 * cell`)
  - a drawn word unit is never joined from inside, but it is joined to its neighbours like a letter
- [ ] **Step 2: Run `node check-hand.mjs`.** Expected: FAIL on the 3-stroke count.
- [ ] **Step 3: Implement.** In `draw`, return the placed entry and exit (use `place` on the anchor points). In the word loop, keep `prev = { exit, line, script }`. Before pushing a connector, require all of these: same word, same line, both units have a base, script allowed by `join` (`/[A-Za-z]/` = en; `/[\u0E01-\u0E5B]/` = th, enabled only for `'all'`), and `Math.hypot(dx, dy) < JOIN_MAX` with `JOIN_MAX = 0.35` (cell units). Connector = quadratic curve from exit to entry, control point `[(x1 + x2) / 2, Math.max(y1, y2) + 0.02]`, sampled at 6 points, pushed as a stroke.
  `// ponytail: one fixed curve shape and a distance cutoff; upgrade = learn connector shapes from the drawn words`
- [ ] **Step 4: Run `node check-hand.mjs` and `node hand-cli/check-cli.mjs`.** Expected: both ok.
- [ ] **Step 5: Commit** `feat(hand): cursive connectors between letters`

### Task 4: Practice data

**Files:**
- Create: `hand-words.js`
- Test: `check-hand.mjs`

**Interfaces:**
- Produces: `export const SENTENCES: string[][]` (each sentence is a list of units, each unit written in its own box) and `export const UNITS: string[]` (unique units in order of first appearance).

- [ ] **Step 1: Write the tests**
  - every unit is `[...u].length >= 2` and `<= 16`, and every character of it is in `ALL` or is a Thai mark
  - every unit in `UNITS` appears at least 2 times across `SENTENCES`
  - English units are lowercase; the count of `/^[a-z]+$/` units is ≥ 55; Thai units (`/[\u0E01-\u0E5B]/`) ≥ 110; the rest ≥ 12
  - `SENTENCES.length` is between 25 and 40, and each sentence has 3 to 10 units
- [ ] **Step 2: Run.** Expected: FAIL, missing module.
- [ ] **Step 3: Write the data.** English: about 60 of the most common words (the, and, of, to, in, is, that, it, for, you, was, with, on, as, have, be, at, by, this, from, or, not, but, what, all, are, were, we, when, there, can, an, your, which, their, said, if, do, will, each, about, how, up, out, them, then, she, many, some, so, these, would, other, into, has, more, her, two, like). Thai: about 120 common words and syllables (ที่ ไม่ ได้ การ เป็น ใน มี และ ว่า จะ ก็ ให้ ของ คน นี้ ไป มา กับ แล้ว อยู่ …). Math and physics: about 15 combos (dx dt dy ∂/∂t ∂/∂x x² x³ Δv Δt sinθ cosθ ∫dx ℏω mc² F=ma). Each sentence mixes scripts like the spec's example. `UNITS` is derived from the sentences: `[...new Set(SENTENCES.flat())]`.
- [ ] **Step 4: Run.** Expected: `hand.js ok`.
- [ ] **Step 5: Commit** `feat(hand): practice sentences`

### Task 5: Word-practice screen and join setting in pdf.html

**Files:**
- Modify: `pdf.html` (new `<section id="wview">`, a "Words" button in the `#gview` toolbar, the join `<select>` in `#gview`, `render()`/`outBytes()` pass `join`)
- Modify: `pdf.css` (a small block for `#wview`)

**Interfaces:**
- Consumes: `SENTENCES`, `UNITS` (Task 4); `layout` with `join` (Task 3); `thin`, `GUIDES` from hand.js; the existing `G`, `glyphsChanged()`, `ready()`, `ask()`, `esc()`.
- Produces: words stored as `G[unit] = [variant, ...]`. A box's variant index = how many times this unit already appeared earlier in `SENTENCES` order (0 or 1). Join setting: `localStorage['hw-join']`, default `'en'`.

- [ ] **Step 1: Build the screen.** It shows one sentence at a time: a row of canvases, one per unit. Box height = the letter card height, width = height × max(1, 0.5 × the unit's letter count). Guides and a faint ghost of the unit text in LINE Seed are painted like `paintCard`. Strokes are stored in box units (y 0..1 = height, x 0..width/height), the same coordinate frame as letters, so `bbox` and the layout handle them unchanged. Controls (plain rectangle buttons, darker on hover): Prev, Next, "Clear box", a counter "12 / 180 words". It reuses the existing pointer handlers' logic (palm rejection, coalesced events, `thin`). Every stroke calls `glyphsChanged()`. The "Words" button is disabled with title "Draw every letter first" until `ready()`.
- [ ] **Step 2: Add the join setting.** A `<select>` in `#gview` with options Off / English / English + Thai, mapping to `'none' | 'en' | 'all'`. Saved to `hw-join`. `render()` and `outBytes()` pass `join`.
- [ ] **Step 3: Manual check in the browser.** Serve the folder (`npx serve .` or the existing dev setup) and open `/pdf`.
  1. Import a file with every letter, then open Words and draw "the" and "ที่".
  2. Type "the ที่" on a PDF: the drawn words show up.
  3. Export, Clear all, then Import: the words come back.
  4. Switch the join setting: English letters link or unlink.
- [ ] **Step 4: Run `node check-hand.mjs` and `node hand-cli/check-cli.mjs`.** Both ok.
- [ ] **Step 5: Commit** `feat(pdf): word practice screen and join setting`

### Task 6: Editable anchors

**Files:**
- Modify: `pdf.html` letter editor (`paintCard`, the pointer handlers)

**Interfaces:**
- Consumes: the anchor rule from Task 3.
- Produces: `G[c][i].a = [inX, inY, outX, outY]` once the user drags a dot.

- [ ] **Step 1: Implement.** When the join setting is not `'none'`, each drawn card shows two small squares: a hollow one at the entry and a filled one at the exit, using the same auto rule as Task 3. A pointerdown within 0.04 cell of a square drags it instead of drawing. On release, store `v.a` and call `glyphsChanged()`.
- [ ] **Step 2: Manual check.** Drag the exit of "a", then type "ab": the connector starts at the new point.
- [ ] **Step 3: Run both checks.** Both ok.
- [ ] **Step 4: Commit** `feat(pdf): drag letter join points`
