---
title: Set operations
summary: Combine sets, picture them as circles, and count without counting anyone twice.
---

> [!aha] When you add two circle sizes, the overlap gets counted twice. Subtract it once. That is the whole counting formula.

## Venn diagrams

Picture two clubs in a school. The rectangle `U` is the whole school, and each circle is one club. People in both clubs stand where the circles overlap.

```widget
venn
```

## The operations

With U = {1, 2, 3, 4, 5, 6}, A = {1, 2, 3} and B = {3, 4}:

| Operation | Meaning | Word to look for | Result |
|---|---|---|---|
| `A ∪ B` | in A or B | "or", "at least one" | {1, 2, 3, 4} |
| `A ∩ B` | in A and B | "and", "both" | {3} |
| `A − B` | in A, not in B | "only A" | {1, 2} |
| `B − A` | in B, not in A | "only B" | {4} |
| `A′` | in U, not in A | "not" | {4, 5, 6} |

## Rules worth memorising

| Law | Rule |
|---|---|
| De Morgan 1 | `(A ∪ B)′ = A′ ∩ B′` |
| De Morgan 2 | `(A ∩ B)′ = A′ ∪ B′` |
| Difference | `A − B = A ∩ B′` |
| Double complement | `(A′)′ = A` |
| Distributive | `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)` |
| With U and ∅ | `A ∪ A′ = U`, `A ∩ A′ = ∅` |

> [!compare] De Morgan is like a bouncer's rule: "not (tall or fast)" means you are not tall **and** you are not fast. The "not" goes inside and the sign flips.

## Counting members

```math
n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
n(A ∪ B ∪ C) = n(A) + n(B) + n(C)
  − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)
```

### Worked example

In a class of 50, 30 study mathematics, 25 study physics and 10 study both.

| Region | Working | Students |
|---|---|---|
| Mathematics only | 30 − 10 | 20 |
| Physics only | 25 − 10 | 15 |
| Both | given | 10 |
| At least one | 20 + 15 + 10 | 45 |
| Neither | 50 − 45 | 5 |

> [!tip] In a three-circle problem, fill the middle first (all three), then the pairs, then the single regions. Work from the inside out.

## Cartesian product

`A × B` is the set of all ordered pairs, first from A, second from B. It is a menu of every combo.

| A × B | x | y |
|---|---|---|
| **1** | (1, x) | (1, y) |
| **2** | (2, x) | (2, y) |
| **3** | (3, x) | (3, y) |

```math
n(A × B) = n(A) × n(B) = 3 × 2 = 6
```

> [!warn] Order matters in a pair: `(1, x)` is not `(x, 1)`, so usually `A × B ≠ B × A`.

## How to attack any set problem

First draw the circles. Then write a **number of members** (not a name) into each separate region. A two-circle picture has four regions and a three-circle picture has eight. Once every region has a number, every possible question is only adding the right regions together. Nearly all mistakes happen because "30 like mathematics" gets written into the "mathematics only" region. The 30 is the whole circle, including the overlap.

| Phrase in the question | Region |
|---|---|
| likes A | whole circle A |
| likes only A | A minus the overlap |
| likes both | overlap |
| likes at least one | everything inside circles |
| likes exactly one | circles without the overlap |
| likes neither | outside both circles |
| likes at most one | everything except the overlap |

## All the example cases

### Case 1: operations on listed sets

U = {1, ..., 10}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7}

| Expression | Working | Result |
|---|---|---|
| `A ∪ B` | join, no repeats | {1,2,3,4,5,6,7} |
| `A ∩ B` | shared | {4,5} |
| `A − B` | remove B from A | {1,2,3} |
| `B − A` | remove A from B | {6,7} |
| `A′` | U without A | {6,7,8,9,10} |
| `B′` | U without B | {1,2,3,8,9,10} |
| `(A ∪ B)′` | outside both | {8,9,10} |
| `A′ ∪ B′` | not both | {1,2,3,6,7,8,9,10} |
| `(A − B) ∪ (B − A)` | exactly one | {1,2,3,6,7} |

### Case 2: operations on intervals

A = [1, 5], B = (3, 8)

| Expression | Result |
|---|---|
| `A ∪ B` | [1, 8) |
| `A ∩ B` | (3, 5] |
| `A − B` | [1, 3] |
| `B − A` | (5, 8) |
| `A′` | (−∞, 1) ∪ (5, ∞) |

An end that is included in one set becomes excluded when you take it away or take the complement.

### Case 3: special sets

| Condition | A ∪ B | A ∩ B | A − B |
|---|---|---|---|
| `A ⊆ B` | B | A | ∅ |
| A and B share nothing | both added | ∅ | A |
| `A = B` | A | A | ∅ |
| `B = ∅` | A | ∅ | A |
| `B = U` | U | A | ∅ |

### Case 4: find the overlap

60 students: 38 play football, 29 play basketball, 12 play neither. How many play both?

| Step | Working | Value |
|---|---|---|
| at least one | 60 − 12 | 48 |
| overlap | 38 + 29 − 48 | 19 |
| football only | 38 − 19 | 19 |
| basketball only | 29 − 19 | 10 |
| check | 19 + 19 + 10 + 12 | 60 |

### Case 5: three circles

100 people: tea 50, coffee 40, cocoa 30, tea and coffee 20, coffee and cocoa 12, tea and cocoa 10, all three 5.

| Region | Working | People |
|---|---|---|
| all three | given | 5 |
| tea and coffee only | 20 − 5 | 15 |
| coffee and cocoa only | 12 − 5 | 7 |
| tea and cocoa only | 10 − 5 | 5 |
| tea only | 50 − 15 − 5 − 5 | 25 |
| coffee only | 40 − 15 − 7 − 5 | 13 |
| cocoa only | 30 − 5 − 7 − 5 | 13 |
| none | 100 − 83 | 17 |

| Follow-up | Add these | Answer |
|---|---|---|
| exactly one drink | 25 + 13 + 13 | 51 |
| exactly two | 15 + 7 + 5 | 27 |
| at least two | 27 + 5 | 32 |

### Case 6: simplifying with laws

| Expression | Steps | Result |
|---|---|---|
| `(A − B) ∪ (A ∩ B)` | A ∩ (B′ ∪ B) | A |
| `(A′ ∩ B)′` | De Morgan | A ∪ B′ |
| `A ∪ (A′ ∩ B)` | (A ∪ A′) ∩ (A ∪ B) | A ∪ B |

## Try it

1. 40 people: 22 like tea, 18 like coffee, 7 like both. How many like neither?
2. If `n(A) = 4` and `n(B) = 5`, how many pairs are in `A × B`?
3. Simplify `(A′ ∪ B)′`.

> [!more] Answers
> 1. 40 − (22 + 18 − 7) = 7. 2. 20. 3. `A ∩ B′`, which is `A − B`.

## Quick recap

| Symbol | Picture | Counting note |
|---|---|---|
| `∪` | both circles shaded | subtract the overlap once |
| `∩` | the overlap | solve this first |
| `′` | everything outside | `n(U) − n(A)` |
| `×` | a menu of pairs | multiply the sizes |
