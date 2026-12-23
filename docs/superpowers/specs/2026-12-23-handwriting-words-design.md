# Handwriting words and joins: design

Date: 2026-12-23. Project 1 of 2. Project 2 (the local AI editor) comes later and only imports the file this one exports.

## Why

The handwriting engine (`hand.js`, used by `pdf.html` and `hand-cli/`) looks about 80% real. It fails for people who write a bit cursive and don't lift the pen. Every letter is drawn alone on its own card, so the joins between letters never get captured and the text looks pieced together. Thai is worse than English. In Thai, the pen runs from a consonant into its upper vowel and tone mark (ที่, ได้), and into า or ำ (การ, น้ำ), all inside one syllable.

Success: typed text, Thai above all, looks like it was written in one go by the user.

## Goals

1. **All characters mandatory.** Greek, Math and x² x₂ stop being optional: `CORE` becomes `ALL`. Add the missing physics symbols: ϑ ℓ ϖ ⟂ ∯ and a vector arrow. Greek capitals that look like Latin letters keep sharing one drawing (`SAME` in hand.js). Writing on a PDF stays locked until every character is drawn.
2. **Word practice (stage 2, optional, unlocks after stage 1).** A new screen in pdf.html shows practice sentences with each target word in its own box (approach B below). The user writes inside the boxes.
   ```
   [ the ] [ cat ] [ ที่ ] [ ไม่ ] [ ได้ ] [ ∂/∂t ]
   ```
   Target units:
   - English: about 60 of the most common words (the, and, of, to, in, is, that …)
   - Thai: about 120 of the most common words and syllables (ที่ ไม่ ได้ การ เป็น ใน มี และ ว่า จะ ก็ ให้ …). Each one must be spelled the way `Intl.Segmenter('th')` splits it, so lookup matches.
   - Math and physics: about 15 combos (dx, dt, ∂/∂t, x², Δv, sinθ …)
   - 2 versions of each unit. Each unit appears at least twice across the sentence set.
3. **Joins (connectors).** Each letter gets an entry point (where its first stroke starts) and an exit point (where its last stroke ends). These are found automatically from the drawing, and the user can drag them in the letter editor to fix them. When two letters touch in a word that has no drawn version, a smooth curve in the same pen links one letter's exit to the next one's entry.
4. **Layout order.** For each word from the segmenter: use a drawn word if one exists (pick a version by the existing hash), otherwise use letters plus connectors.
5. **Export v2.** `my-handwriting.json` becomes `{v: 2, pen, glyphs, words, anchors}`. Old v1 files still import; they simply have no words or joins. `readExport` in hand.js reads both versions, so hand-cli gets the feature without changes of its own.
6. **Plain UI for new screens.** Plain rectangles, LINE Seed font, hover makes a colour darker or brighter. No restyle of the existing screens.

## Non-goals

- The local AI app (project 2).
- Automatic cutting of freely written lines (approach A).
- Restyling pdf.html.
- Pairs of letters stored on their own. Whole words replace them.

## Anti-goals (a failure even if it works)

- Breaking existing v1 handwriting files or the live `/pdf` tool.
- Drawn words that look worse than the letter fallback, with no way to remove them. Each drawn word can be deleted or redrawn.
- One word repeated in a paragraph looking stamped. The 2 versions plus the hash choice prevent this.
- Linking the secret `/pdf` page from the site, or adding it to the sitemap or search indexing.

## Approaches considered

- **A. Free writing, then fix the cuts.** Most natural. The app guesses where each word starts and ends, and the user drags the cut marks. Cutting Thai automatically is unreliable, so this means a lot of fixing by hand. Not chosen.
- **B. One box per word. CHOSEN by Ray.** The box is the unit, so nothing has to be guessed. The joins that matter happen inside words, and words are separated by spaces anyway, so nothing is lost.
- **C. Bigger cards, one per word.** Reuses the most code, but it feels like filling in a form and the shapes come out less natural. That works against the goal. Not chosen.

## Decided by Ray

- pdf.html keeps all of its current features and adds stage 2 and the v2 export. The local app later only imports the file and has no drawing screen.
- Every character is mandatory first, including Greek and the advanced math and physics symbols.
- Practice size was left to me (see the calls below).
- For now the UI is plain rectangles with hover feedback in LINE Seed. A cleanup comes later.

## My calls (Ray can override)

- Unit counts: 60 English, 120 Thai, 15 math, 2 versions each, about 25 to 35 sentences in total.
- Sentences are a fixed list in a data file, not generated. Writing them by hand is less code, and every unit can be checked to appear twice.
- Stage 2 is optional. Writing works after stage 1, and every drawn word improves it.
- Thai connectors stay **off** by default and English connectors stay **on**. Thai fallback joins look wrong more often, and Thai realism comes mainly from the drawn words. One setting switches each on or off.
- Entry and exit points are found automatically and can be edited, not placed by hand.

## Left to the builder

- The exact word lists (from a frequency list, checked against `Intl.Segmenter` output).
- The curve shape of the connectors, and when a gap is too big to join.
- Box widths, which can be proportional to the unit's letter count.
- Where the new data lives (inside hand.js or a new `hand-words.js`).
- The check: extend `check-hand.mjs` so it covers v2 import, v1 still importing, a drawn word being used over the letter fallback, and connector placement.
