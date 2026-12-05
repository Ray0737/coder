---
title: Truth tables
summary: Decide what counts as a statement, join statements together, and check every case.
---

> [!aha] "If p then q" is only broken one way: p happens and q does not. In every other case the promise is kept.

## What is a statement?

A **statement** (proposition) is a sentence that is either true (T) or false (F), never both and never "it depends".

| Sentence | Statement? | Why |
|---|---|---|
| 2 + 2 = 4 | yes, T | can be judged |
| Bangkok is in China | yes, F | can be judged |
| Close the door! | no | a command |
| x > 3 | no | x is unknown (an open sentence) |
| What time is it? | no | a question |
| That song is great | no | an opinion |

## Connectives

Connectives are the glue between statements, like electrical switches joined in different ways.

| Symbol | Name | Read | True when |
|---|---|---|---|
| `¬p` | negation | not p | p is false |
| `p ∧ q` | conjunction | p and q | both true |
| `p ∨ q` | disjunction | p or q | at least one true |
| `p → q` | conditional | if p then q | anything except T → F |
| `p ↔ q` | biconditional | p if and only if q | same value |

> [!compare] `∧` is two switches in series: both must be on for the lamp. `∨` is two switches in parallel: either one lights it.

## The truth table

| p | q | p ∧ q | p ∨ q | p → q | p ↔ q |
|---|---|---|---|---|---|
| T | T | T | T | T | T |
| T | F | F | T | F | F |
| F | T | F | T | T | F |
| F | F | F | F | T | T |

```widget
truthtable
```

Think of `p → q` as the promise "if it rains, I will bring an umbrella". The only time you can call it a lie is when it rains and there is no umbrella.

## How many rows?

| Number of letters | Rows (2ⁿ) |
|---|---|
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| 4 | 16 |

## Building a bigger table

Work column by column, inside brackets first. Here is `(p → q) ∧ ¬q`.

| p | q | p → q | ¬q | (p → q) ∧ ¬q |
|---|---|---|---|---|
| T | T | T | F | F |
| T | F | F | T | F |
| F | T | T | F | F |
| F | F | T | T | T |

## Three kinds of result

| Kind | Final column | Example |
|---|---|---|
| Tautology | all T | `p ∨ ¬p` |
| Contradiction | all F | `p ∧ ¬p` |
| Contingency | mixed | `p → q` |

## Why the "if then" table looks strange

People find rows 3 and 4 odd: how can "if p then q" be true when p never happened? Think of a rule, not a cause. A teacher says "if you score full marks, you get a sticker". If you did **not** score full marks, the teacher has broken no promise, whether you got a sticker or not. The rule is only tested when its condition happens.

Also watch the everyday words. Mathematics ignores mood: "but", "although" and "yet" all mean `∧`.

| English | Logic |
|---|---|
| p and q, p but q, p although q | `p ∧ q` |
| p or q (or both) | `p ∨ q` |
| if p then q, q if p | `p → q` |
| p only if q | `p → q` |
| p is sufficient for q | `p → q` |
| p is necessary for q | `q → p` |
| p if and only if q | `p ↔ q` |
| neither p nor q | `¬p ∧ ¬q` |
| p unless q | `¬q → p` |

## All the example cases

### Case 1: values of single compounds

p = T, q = F, r = T

| Expression | Inside first | Result |
|---|---|---|
| `¬p ∨ r` | F ∨ T | T |
| `p ∧ ¬q` | T ∧ T | T |
| `(p ∨ q) → ¬r` | T → F | F |
| `¬(p ∧ q) ↔ r` | T ↔ T | T |
| `q → (p ∧ r)` | F → T | T |
| `(p → q) ∨ (q → r)` | F ∨ T | T |

### Case 2: working backwards

| Given | Deduce | Why |
|---|---|---|
| `p → q` is F | p = T, q = F | only one false row |
| `p ∧ q` is T | p = T, q = T | only one true row |
| `p ∨ q` is F | p = F, q = F | only one false row |
| `(p ∧ q) → r` is F | p = T, q = T, r = F | apply the rules twice |
| `p → (q ∨ r)` is F | p = T, q = F, r = F | the "or" must be false |

### Case 3: only one value is known

| Expression | Known | Value |
|---|---|---|
| `p ∨ q` | p = T | T, q does not matter |
| `p ∧ q` | p = F | F |
| `p → q` | p = F | T |
| `p → q` | q = T | T |
| `p ↔ q` | p = T | same as q, unknown |

### Case 4: a three-letter table for `(p ∧ q) → r`

| p | q | r | p ∧ q | (p ∧ q) → r |
|---|---|---|---|---|
| T | T | T | T | T |
| T | T | F | T | F |
| T | F | T | F | T |
| T | F | F | F | T |
| F | T | T | F | T |
| F | T | F | F | T |
| F | F | T | F | T |
| F | F | F | F | T |

### Case 5: classify the result

| Expression | Final column (TT, TF, FT, FF) | Kind |
|---|---|---|
| `p → (p ∨ q)` | T T T T | tautology |
| `(p ∧ q) ∧ ¬p` | F F F F | contradiction |
| `(p ∨ q) → p` | T T F T | contingency |
| `(p ∧ q) → p` | T T T T | tautology |
| `p ↔ ¬p` | F F | contradiction |

## Try it

1. Is "x² ≥ 0 for every real x" a statement?
2. Find the value of `(T → F) ∨ ¬F`.
3. Build the table of `¬p ∨ q`. Which connective column does it match?

> [!more] Answers
> 1. Yes, and it is true, because "every" settles x. 2. F ∨ T = T. 3. It matches `p → q`.

## Quick recap

| Connective | Real-life picture | False only when |
|---|---|---|
| `∧` | switches in series | either is F |
| `∨` | switches in parallel | both are F |
| `→` | a promise | T then F |
| `↔` | a matching pair | values differ |
