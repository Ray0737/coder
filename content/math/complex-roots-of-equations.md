---
title: Complex roots of equations
summary: Solve equations that have no real roots, use conjugate pairs, and read sums and products of roots straight off the coefficients.
---

> [!aha] Every polynomial of degree n has **exactly n** roots once you allow complex ones, counting repeats. Non-real roots come in conjugate pairs, so they never arrive alone.

## Quadratics with a negative discriminant

```math
ax² + bx + c = 0      x = (−b ± √(b² − 4ac)) / 2a
```

If `b² − 4ac < 0`, the root is `√(negative) = √(positive) · i`, and the two roots are **conjugates**.

| Equation | Working | Roots |
|---|---|---|
| x² + 20 = 0 | x² = −20 | ±2√5 i |
| x² + 75 = 0 | x² = −75 | ±5√3 i |
| x² + x + 1 = 0 | (−1 ± √−3)/2 | (−1 ± √3 i)/2 |
| 2x² + 3x + 6 = 0 | (−3 ± √(9 − 48))/4 | (−3 ± √39 i)/4 |

## Higher degree: find a real root first

Use the factor theorem and synthetic division to drop the degree, then solve what is left.

### Case 1: x³ − 1 = 0

```math
x³ − 1 = (x − 1)(x² + x + 1)
```

| Factor | Roots |
|---|---|
| x − 1 | 1 |
| x² + x + 1 | (−1 ± √3 i)/2 |

These are the three cube roots of 1, spaced 120° apart on the unit circle.

### Case 2: x⁴ − x³ + 7x² − 9x − 18 = 0

Try x = 2: 16 − 8 + 28 − 18 − 18 = 0 ✓.

| Step | Working |
|---|---|
| synthetic division by (x − 2) | 1, 1, 9, 9 and remainder 0 |
| quotient | x³ + x² + 9x + 9 = (x + 1)(x² + 9) |
| factors | (x − 2)(x + 1)(x² + 9) |
| roots | 2, −1, 3i, −3i |

### Case 3: x⁵ + 8x⁴ + 24x³ + 26x² − 17x − 42 = 0

| Step | Result |
|---|---|
| test x = 1 | works, quotient x⁴ + 9x³ + 33x² + 59x + 42 |
| test x = −3 | works, quotient x³ + 6x² + 15x + 14 |
| test x = −2 | works, quotient x² + 4x + 7 |
| x² + 4x + 7 = 0 | −2 ± √3 i |
| roots | 1, −3, −2, −2 + √3 i, −2 − √3 i |

> [!tip] Real roots of an integer polynomial must be a factor of the last number divided by a factor of the first. Try those first: here ±1, ±2, ±3, ±6, ±7, ±14, ±21, ±42.

## Conjugate roots

If the coefficients are **real** and `a + bi` is a root, then `a − bi` is a root too.

| You know | You also know |
|---|---|
| 2 + √3 i is a root | 2 − √3 i is a root |
| −i is a root | i is a root |
| x² − 4x + 7 has root 2 + √3 i | the other is 2 − √3 i |

A pair multiplies to a real quadratic: `(x − p)(x − p̄) = x² − 2 Re(p) x + ∣p∣²`.

| Pair | Quadratic |
|---|---|
| 2 ± √3 i | x² − 4x + 7 |
| ±3i | x² + 9 |
| −1 ± i | x² + 2x + 2 |

> [!warn] This only works when **all coefficients are real**. x − i = 0 has the single root i and no partner.

## Sum and product of roots

For `a₀xⁿ + a₁xⁿ⁻¹ + … + aₙ = 0` with roots `x₁ … xₙ`:

| Item | Formula |
|---|---|
| sum of roots | −a₁ / a₀ |
| product of roots | (−1)ⁿ aₙ / a₀ |

| Equation | Sum | Product |
|---|---|---|
| x² + 20 = 0 | 0 | 20 |
| x³ + 2x² + 2x + 1 = 0 | −2 | −1 |
| x⁴ − 7x² + 20x + 14 = 0 | 0 | 14 |
| x⁵ + 9x³ − 8x² − 72 = 0 | 0 | 72 · (−1)⁵ · (−1) = 72 |

> [!warn] A missing power still counts, as a **zero** coefficient. x⁴ − 7x² + … has a₁ = 0, so the sum of roots is 0.

### Case 4: find the missing roots

`2 + √3 i` is a root of `x⁴ − 7x² + 20x + 14 = 0`.

| Step | Working |
|---|---|
| partner | 2 − √3 i is a root |
| sum of all four | 0, and (2 + √3 i) + (2 − √3 i) = 4, so x₃ + x₄ = −4 |
| product of all four | 14, and (2 + √3 i)(2 − √3 i) = 7, so x₃x₄ = 2 |
| quadratic for the rest | t² + 4t + 2 = 0 |
| solve | t = (−4 ± √8)/2 = −2 ± √2 |

Check with the sum and product: (−2 + √2) + (−2 − √2) = −4 ✓ and (−2 + √2)(−2 − √2) = 4 − 2 = 2 ✓.

So the four roots are 2 ± √3 i and −2 ± √2.

### Case 5: show it is a root

Show that −½ + (√3/2)i is a root of `x³ + 2x² + 2x + 1 = 0`.

| Step | Working |
|---|---|
| partner | −½ − (√3/2)i is also a root |
| the third root x₃ is real | roots come in pairs, and 3 − 2 = 1 is left over |
| sum of all three = −2 | the pair adds to −1, so x₃ = −2 − (−1) = −1 |
| check | (−1)³ + 2(−1)² + 2(−1) + 1 = −1 + 2 − 2 + 1 = 0 ✓ |

### Case 6: sum of all roots

`x⁵ + 9x³ − 8x² − 72 = 0`: there is no x⁴ term, so the sum is **0** with no solving. Check by factoring: (x³ − 8)(x² + 9) = 0 gives x = 2, −1 ± √3 i, ±3i, and 2 + (−1 + √3 i) + (−1 − √3 i) + 3i − 3i = 0 ✓.

## Build an equation from roots

Multiply a factor `(x − root)` for each root, repeats included.

### Case 7: degree 6

Roots `i` (twice), `−i` (twice) and `2` (twice), leading coefficient 1.

| Step | Working |
|---|---|
| group | (x − i)²(x + i)² = (x² + 1)² = x⁴ + 2x² + 1 |
| other factor | (x − 2)² = x² − 4x + 4 |
| multiply | (x⁴ + 2x² + 1)(x² − 4x + 4) |
| answer | x⁶ − 4x⁵ + 6x⁴ − 8x³ + 9x² − 4x + 4 = 0 |

Check: the sum of roots is 4 (i + i − i − i + 2 + 2) and the formula gives −(−4)/1 = 4 ✓.

> [!warn] `(x − 2)` gives the root **2**. `(x + 2)` gives the root −2. A sign slip here changes every coefficient.

## Try it

1. Solve x² − 2x + 5 = 0.
2. Find a real quadratic with root 1 + 2i.
3. Find the sum and product of the roots of x³ − 4x² + x − 6 = 0.
4. Solve x³ + 8 = 0.

> [!more] Answers
> 1. x = 1 ± 2i.
> 2. (x − 1 − 2i)(x − 1 + 2i) = x² − 2x + 5.
> 3. Sum 4, product −(−6) = 6.
> 4. (x + 2)(x² − 2x + 4) = 0, so x = −2 and x = 1 ± √3 i.

## Quick recap

| Idea | Rule |
|---|---|
| negative discriminant | roots are a conjugate pair |
| real coefficients | non-real roots come in conjugate pairs |
| degree n | exactly n roots, with repeats |
| sum of roots | −a₁ / a₀ (missing power = 0) |
| product of roots | (−1)ⁿ aₙ / a₀ |
| from roots to equation | multiply (x − root) for each |
