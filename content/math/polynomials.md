---
title: Polynomials
summary: Sort the real numbers into families, then divide and factor polynomials quickly.
---

> [!aha] Dividing P(x) by (x − c) leaves a remainder of exactly P(c). One substitution replaces a whole long division.

## The family of numbers

```widget
numbersets
```

| Set | Name | Members | Examples |
|---|---|---|---|
| ℕ | counting numbers | 1, 2, 3, ... | 7, 42 |
| ℤ | integers | ..., −2, −1, 0, 1, 2, ... | −7, 0 |
| ℚ | rational | p/q with integers, q ≠ 0 | ½, −0.75, 0.333... |
| ℚ′ | irrational | decimals that never end or repeat | √2, π, e |
| ℝ | real | rational and irrational together | every point on the number line |

## Properties of + and ×

| Property | Addition | Multiplication |
|---|---|---|
| Identity | `a + 0 = a` | `a × 1 = a` |
| Inverse | `a + (−a) = 0` | `a × (1/a) = 1`, a ≠ 0 |
| Commutative | `a + b = b + a` | `ab = ba` |
| Associative | `(a + b) + c = a + (b + c)` | `(ab)c = a(bc)` |
| Distributive | `a(b + c) = ab + ac` | |

## Factoring patterns

| Pattern | Factored form |
|---|---|
| `a² − b²` | `(a − b)(a + b)` |
| `a² + 2ab + b²` | `(a + b)²` |
| `a² − 2ab + b²` | `(a − b)²` |
| `a³ − b³` | `(a − b)(a² + ab + b²)` |
| `a³ + b³` | `(a + b)(a² − ab + b²)` |

For a quadratic that will not factor nicely, use the formula.

```math
x = (−b ± √(b² − 4ac)) / 2a
```

| b² − 4ac | Real roots |
|---|---|
| positive | two |
| zero | one (repeated) |
| negative | none |

## Remainder and factor theorems

| Theorem | Says |
|---|---|
| Remainder | P(x) divided by (x − c) leaves P(c) |
| Factor | if P(c) = 0 then (x − c) is a factor |
| Rational root | a root p/q has p dividing the constant and q dividing the leading coefficient |

## Synthetic division

Divide `x³ − 6x² + 11x − 6` by `(x − 2)`. Bring down the first number, multiply by 2, add, and repeat.

| c = 2 | x³ | x² | x | constant |
|---|---|---|---|---|
| coefficients | 1 | −6 | 11 | −6 |
| 2 × previous result | | 2 | −8 | 6 |
| add down | 1 | −4 | 3 | **0** |

```math
x³ − 6x² + 11x − 6 = (x − 2)(x² − 4x + 3)
  = (x − 1)(x − 2)(x − 3)
```

## Partial fractions

Splitting one hard fraction into two easy ones is like breaking a note into coins.

```math
(5x − 1) / ((x − 1)(x + 1)) = A/(x − 1) + B/(x + 1)
5x − 1 = A(x + 1) + B(x − 1)
x = 1 gives A = 2      x = −1 gives B = 3
```

## What a polynomial is

A polynomial is a sum of terms where the letter has only whole, non-negative powers. `3x² − x + 5` is one. `1/x` and `√x` are not. The **degree** is the highest power, and it tells you the most roots the polynomial can have.

| Polynomial | Degree | Most real roots |
|---|---|---|
| `7` | 0 | none |
| `2x − 6` | 1 | 1 |
| `x² − 4` | 2 | 2 |
| `x³ + x` | 3 | 3 |

## All the example cases

### Case 1: rational or irrational

| Number | Kind | Why |
|---|---|---|
| `√16` | rational | equals 4 |
| `√8` | irrational | 2√2 |
| `0.1010010001...` | irrational | never repeats |
| `0.272727...` | rational | equals 3/11 |
| `22/7` | rational | a fraction, only close to π |
| `√2 × √2` | rational | equals 2 |

| Operation | Result |
|---|---|
| rational + rational | rational |
| rational + irrational | irrational |
| irrational + irrational | could be either |
| non-zero rational × irrational | irrational |

### Case 2: turning a repeating decimal into a fraction

| Step | x = 0.272727... |
|---|---|
| multiply by 100 | 100x = 27.2727... |
| subtract x | 99x = 27 |
| solve | x = 27/99 = 3/11 |

### Case 3: every factoring type

| Type | Example | Factored |
|---|---|---|
| common factor | `6x² − 9x` | `3x(2x − 3)` |
| difference of squares | `4x² − 25` | `(2x − 5)(2x + 5)` |
| perfect square | `x² + 10x + 25` | `(x + 5)²` |
| simple trinomial | `x² − 5x + 6` | `(x − 2)(x − 3)` |
| leading number | `2x² + 7x + 3` | `(2x + 1)(x + 3)` |
| grouping | `x³ + 2x² + 3x + 6` | `(x + 2)(x² + 3)` |
| sum of cubes | `x³ + 27` | `(x + 3)(x² − 3x + 9)` |
| hidden quadratic | `x⁴ − 5x² + 4` | `(x−1)(x+1)(x−2)(x+2)` |

### Case 4: the three discriminant cases

| Equation | b² − 4ac | Roots |
|---|---|---|
| `x² − 3x − 4 = 0` | 25 | 4 and −1 |
| `x² − 6x + 9 = 0` | 0 | 3 only |
| `x² + x + 1 = 0` | −3 | no real roots |
| `x² − 4x + 1 = 0` | 12 | 2 ± √3 |

### Case 5: finding an unknown coefficient

`(x − 2)` is a factor of `x³ + kx − 2`. Find k.

| Step | Working |
|---|---|
| factor theorem | P(2) = 0 |
| substitute | 8 + 2k − 2 = 0 |
| solve | k = −3 |

### Case 6: solving a cubic from the start

Solve `2x³ − 3x² − 3x + 2 = 0`.

| Step | Working |
|---|---|
| possible roots | ±1, ±2, ±½ |
| test x = −1 | −2 − 3 + 3 + 2 = 0, a root |
| divide by (x + 1) | 2x² − 5x + 2 |
| factor | (2x − 1)(x − 2) |
| roots | −1, ½, 2 |

## Try it

1. Find the remainder when `x³ − 2x + 5` is divided by `(x − 2)`.
2. Factor `x³ − 8`.
3. Is `(x + 1)` a factor of `x³ + 1`?

> [!more] Answers
> 1. P(2) = 9. 2. `(x − 2)(x² + 2x + 4)`. 3. Yes, because P(−1) = 0.

## Quick recap

| Tool | What it saves you |
|---|---|
| Remainder theorem | long division |
| Factor theorem | guessing factors blindly |
| Synthetic division | writing all the x's |
| Quadratic formula | factoring that will not work |
