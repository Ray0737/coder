---
title: Inference
summary: Rewrite statements without changing their meaning, then draw conclusions that are guaranteed.
---

> [!aha] Equivalent statements are the same thing wearing different clothes: their truth-table columns match row for row.

## The four faces of "if p then q"

```widget
implications
```

| Name | Form | With p = "it is a dog", q = "it is an animal" |
|---|---|---|
| Original | `p → q` | if dog then animal (true) |
| Converse | `q → p` | if animal then dog (false) |
| Inverse | `¬p → ¬q` | if not a dog then not an animal (false) |
| Contrapositive | `¬q → ¬p` | if not an animal then not a dog (true) |

## Equivalence laws

| Law | Rule |
|---|---|
| Double negation | `¬(¬p) ≡ p` |
| Commutative | `p ∧ q ≡ q ∧ p` |
| Associative | `(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)` |
| Distributive | `p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)` |
| De Morgan (and) | `¬(p ∧ q) ≡ ¬p ∨ ¬q` |
| De Morgan (or) | `¬(p ∨ q) ≡ ¬p ∧ ¬q` |
| Implication | `p → q ≡ ¬p ∨ q` |
| Contrapositive | `p → q ≡ ¬q → ¬p` |
| Biconditional | `p ↔ q ≡ (p → q) ∧ (q → p)` |
| Absorption | `p ∧ (p ∨ q) ≡ p` |
| Exportation | `(p ∧ q) → r ≡ p → (q → r)` |

### Worked example

| Step | Expression | Law used |
|---|---|---|
| 1 | `¬(p → q)` | start |
| 2 | `¬(¬p ∨ q)` | implication |
| 3 | `¬(¬p) ∧ ¬q` | De Morgan |
| 4 | `p ∧ ¬q` | double negation |

## Quantifiers

| Symbol | Read | Negation |
|---|---|---|
| `∀x P(x)` | for all x | `∃x ¬P(x)` |
| `∃x P(x)` | there is some x | `∀x ¬P(x)` |

> [!compare] To disprove "all swans are white" you only need one swan that is not white.

## Rules of inference

An argument is **valid** when true premises force the conclusion to be true.

| Rule | Premises | Conclusion |
|---|---|---|
| Modus ponens | `p → q`, `p` | `q` |
| Modus tollens | `p → q`, `¬q` | `¬p` |
| Hypothetical syllogism | `p → q`, `q → r` | `p → r` |
| Disjunctive syllogism | `p ∨ q`, `¬p` | `q` |
| Simplification | `p ∧ q` | `p` |
| Conjunction | `p`, `q` | `p ∧ q` |
| Addition | `p` | `p ∨ q` |

> [!warn] Two traps look right but are wrong. From `p → q` and `q` you cannot conclude `p`. From `p → q` and `¬p` you cannot conclude `¬q`.

## Three ways to show a tautology

| Method | Idea | Good when |
|---|---|---|
| Truth table | check every row | 2 or 3 letters |
| Equivalence laws | rewrite until it becomes T | the form is simple |
| Contradiction | assume it is false and find a clash | main connective is `→` |

## What equivalence is good for

Two statements are equivalent when no situation can tell them apart. That gives you permission to **replace** one with the other anywhere. The usual goal is to remove `→` and `↔`, push every `¬` down onto single letters, and then simplify.

| Step | Rule to use |
|---|---|
| 1. remove `↔` | split into two arrows |
| 2. remove `→` | `¬p ∨ q` |
| 3. push `¬` inward | De Morgan, double negation |
| 4. tidy | distributive, absorption, `p ∨ ¬p ≡ T` |

## All the example cases

### Case 1: negating each connective

| Statement | Negation | In words, p = rain, q = cold |
|---|---|---|
| `p ∧ q` | `¬p ∨ ¬q` | not raining or not cold |
| `p ∨ q` | `¬p ∧ ¬q` | neither |
| `p → q` | `p ∧ ¬q` | it rains and it is not cold |
| `p ↔ q` | `p ↔ ¬q` | exactly one of the two |
| `¬p` | `p` | it rains |

### Case 2: negating quantified statements

| Statement | Negation |
|---|---|
| `∀x (x > 0)` | `∃x (x ≤ 0)` |
| `∃x (x² = 2)` | `∀x (x² ≠ 2)` |
| `∀x (P(x) → Q(x))` | `∃x (P(x) ∧ ¬Q(x))` |
| `∃x (P(x) ∧ Q(x))` | `∀x (P(x) → ¬Q(x))` |
| `∀x ∃y (x + y = 0)` | `∃x ∀y (x + y ≠ 0)` |

### Case 3: truth of quantified statements on ℝ

| Statement | True? | Reason |
|---|---|---|
| `∀x (x² ≥ 0)` | T | squares are never negative |
| `∀x (x² > 0)` | F | x = 0 |
| `∃x (x² = −1)` | F | no real square is negative |
| `∀x ∃y (y > x)` | T | take y = x + 1 |
| `∃y ∀x (y > x)` | F | no largest number |

The last two use the same pieces in a different order and give different answers. In `∀x ∃y` you may choose y **after** seeing x.

### Case 4: simplification chain for `(p → q) ∧ (p → ¬q)`

| Expression | Law |
|---|---|
| `(¬p ∨ q) ∧ (¬p ∨ ¬q)` | implication |
| `¬p ∨ (q ∧ ¬q)` | distributive |
| `¬p ∨ F` | negation |
| `¬p` | identity |

### Case 5: valid or not

| Premises | Conclusion | Valid? | Name or mistake |
|---|---|---|---|
| `p → q`, `p` | `q` | yes | modus ponens |
| `p → q`, `¬q` | `¬p` | yes | modus tollens |
| `p → q`, `q` | `p` | no | converse error |
| `p → q`, `¬p` | `¬q` | no | inverse error |
| `p ∨ q`, `¬q` | `p` | yes | disjunctive syllogism |
| `p ∨ q`, `p` | `¬q` | no | "or" allows both |

### Case 6: a longer proof

Premises: `p → q`, `r ∨ ¬q`, `¬r`. Show `¬p`.

| Line | Statement | From |
|---|---|---|
| 1 | `¬r` | premise |
| 2 | `¬q` | disjunctive syllogism on r ∨ ¬q |
| 3 | `p → q` | premise |
| 4 | `¬p` | modus tollens, lines 3 and 2 |

## Try it

1. Write the negation of "every student has a phone".
2. "If it rains the road is wet. The road is not wet." What follows?
3. Show that `p → (q → p)` is a tautology.

> [!more] Answers
> 1. Some student does not have a phone. 2. It did not rain (modus tollens). 3. To make it false you need p = T and `q → p` = F, which needs p = F. That is a clash, so it is always true.

## Quick recap

| Tool | Use it to |
|---|---|
| Contrapositive | swap and negate, meaning unchanged |
| De Morgan | push a "not" inside brackets |
| Modus ponens | go forward from p to q |
| Modus tollens | go backward from not q to not p |
