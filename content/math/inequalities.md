---
title: Inequalities
summary: Solve fraction, absolute value and root problems, and check which answers really survive.
---

> [!aha] An inequality is a question about signs. Find where each factor becomes zero, and the sign can only change at those points.

## Interval notation

| Inequality | Interval | Ends |
|---|---|---|
| `a < x < b` | (a, b) | both left out |
| `a ≤ x ≤ b` | [a, b] | both included |
| `a < x ≤ b` | (a, b] | only b included |
| `x ≥ a` | [a, ∞) | ∞ is never included |

> [!warn] Multiplying or dividing an inequality by a negative number flips the sign: `−2x < 6` gives `x > −3`.

## The sign chart

Move the two roots and watch where the product is positive.

```widget
signchart
```

For `(x − 1)(x − 4) ≤ 0`:

| Region | x − 1 | x − 4 | Product |
|---|---|---|---|
| x < 1 | − | − | + |
| 1 < x < 4 | + | − | − |
| x > 4 | + | + | + |

The answer is [1, 4].

## Fraction equations

| Step | Do this | Example `1/x + 1/(x − 2) = 1` |
|---|---|---|
| 1 | state what x cannot be | x ≠ 0, 2 |
| 2 | multiply by the common denominator | (x − 2) + x = x(x − 2) |
| 3 | solve | x² − 4x + 2 = 0 |
| 4 | check against step 1 | x = 2 ± √2, both allowed |

> [!warn] In a fraction **inequality** do not multiply across by an unknown denominator, because you do not know its sign. Move everything to one side, make one fraction, and use a sign chart. A root of the denominator is never included.

## Absolute value

`|x|` is the distance from zero, and distance is never negative.

| Form (k > 0) | Means | Picture |
|---|---|---|
| `∣x∣ = k` | x = k or x = −k | two points |
| `∣x∣ < k` | −k < x < k | one piece in the middle |
| `∣x∣ > k` | x < −k or x > k | two pieces outside |
| `∣x − a∣ < k` | within k of a | a window around a |
| `∣a∣ = ∣b∣` | a = b or a = −b | same distance |

```math
|2x − 3| ≤ 5
−5 ≤ 2x − 3 ≤ 5
−1 ≤ x ≤ 4
```

## Root equations

Squaring can create fake answers, so every answer must be checked in the original.

| Step | `√(x + 2) = x` |
|---|---|
| square | x + 2 = x² |
| solve | x = 2 or x = −1 |
| check x = 2 | √4 = 2, true |
| check x = −1 | √1 = 1, not −1, **reject** |

## Why the sign chart works

A polynomial is a smooth curve with no jumps. To get from positive to negative it has to pass through zero. So between two neighbouring roots the sign cannot change, and testing **one** number in each region tells you the sign of the whole region.

| Power of the factor | At that root the sign |
|---|---|
| odd, like `(x − 2)` or `(x − 2)³` | changes |
| even, like `(x − 2)²` | stays the same |

## All the example cases

### Case 1: linear inequalities

| Problem | Steps | Answer |
|---|---|---|
| `3x − 4 < 8` | 3x < 12 | x < 4 |
| `5 − 2x ≥ 11` | −2x ≥ 6, flip | x ≤ −3 |
| `−1 < 2x + 3 ≤ 9` | subtract 3, halve | (−2, 3] |
| `2x < 2x + 1` | 0 < 1 | all real x |
| `x + 5 < x` | 5 < 0 | no solution |

### Case 2: quadratic inequalities

| Problem | Roots | Answer |
|---|---|---|
| `x² − 5x + 6 > 0` | 2, 3 | x < 2 or x > 3 |
| `x² − 5x + 6 ≤ 0` | 2, 3 | [2, 3] |
| `(x − 1)² > 0` | 1 twice | every x except 1 |
| `(x − 1)² ≤ 0` | 1 twice | x = 1 only |
| `x² + 4 > 0` | none | all real x |
| `x² + 4 < 0` | none | no solution |
| `−x² + 9 ≥ 0` | ±3 | [−3, 3] |

### Case 3: higher powers

`(x + 2)(x − 1)²(x − 4) ≤ 0`

| Region | Sign |
|---|---|
| x < −2 | + |
| −2 to 1 | − |
| 1 to 4 | − (no change at the squared root) |
| x > 4 | + |

Answer: [−2, 4].

### Case 4: fraction inequality, moved to one side

`2/(x − 1) < 1`

| Step | Working |
|---|---|
| move | 2/(x − 1) − 1 < 0 |
| one fraction | (3 − x)/(x − 1) < 0 |
| critical points | 1 and 3 |
| signs | x < 1: −, between: +, x > 3: − |
| answer | x < 1 or x > 3 |

### Case 5: every absolute value type

| Problem | Answer |
|---|---|
| `∣x − 3∣ = 5` | x = 8 or −2 |
| `∣x − 3∣ = 0` | x = 3 |
| `∣x − 3∣ = −1` | no solution |
| `∣x − 3∣ < −1` | no solution |
| `∣x − 3∣ > −1` | all real x |
| `∣2x + 1∣ ≥ 7` | x ≤ −4 or x ≥ 3 |
| `∣x − 1∣ = ∣x + 5∣` | x = −2 |
| `∣x − 2∣ = 2x − 1` | x = 1 only |

In the last one, the right side must not be negative. Solving gives x = −1 or x = 1, and x = −1 makes `2x − 1` negative, so it is rejected.

### Case 6: root equations

| Problem | After squaring | Survivors |
|---|---|---|
| `√(x − 1) = 3` | x = 10 | 10 |
| `√(x + 7) = x + 1` | x = 2 or −3 | 2 only |
| `√(2x) = √(x + 4)` | x = 4 | 4 |
| `√x = −2` | x = 4 | none |

## Try it

1. Solve `(x + 3)/(x − 1) ≥ 0`.
2. Solve `|x − 4| > 2`.
3. Solve `√(2x + 3) = x`.

> [!more] Answers
> 1. (−∞, −3] ∪ (1, ∞). 2. x < 2 or x > 6. 3. x = 3 only, since −1 fails the check.

## Quick recap

| Problem | First move | Must check |
|---|---|---|
| Polynomial inequality | factor, find roots | which ends are included |
| Fraction | list forbidden values | denominator never zero |
| Absolute value | split into cases | both sides |
| Root | square both sides | plug answers back |
