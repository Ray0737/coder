---
title: Complex arithmetic
summary: The number i, the form a + bi, the four operations, powers of i, conjugates, size, and the circles and lines they draw.
---

> [!aha] No real number squared is −1, so we **invent** one and call it `i`. Everything else is ordinary algebra with one extra rule: `i² = −1`.

## The number i

```math
i = √−1        i² = −1
```

A complex number is `z = a + bi` with `a` and `b` real.

| Part | Name | Example `z = 3 − 4i` |
|---|---|---|
| a | real part, `Re(z)` | 3 |
| b | imaginary part, `Im(z)` | −4 (the number, **not** −4i) |

| z | Re z | Im z | Kind |
|---|---|---|---|
| 5 | 5 | 0 | real |
| 7i | 0 | 7 | pure imaginary |
| 2 − i | 2 | −1 | both |

### Square roots of negatives

Pull the minus out first: `√−n = √n · i`.

| Write | Answer |
|---|---|
| √−25 | 5i |
| √−8 | 2√2 i |
| √−75 | 5√3 i |

> [!warn] Only do this one root at a time. `√−4 · √−9` is `2i · 3i = −6`, **not** `√36 = 6`. The rule √a·√b = √ab needs a, b ≥ 0.

## Pairs and equality

`a + bi` is the same as the pair `(a, b)`. Two complex numbers are equal when **both** parts match.

```math
a + bi = c + di     ⟺     a = c   and   b = d
```

### Case 1: find x and y

| Equation | Real part | Imaginary part | Answer |
|---|---|---|---|
| 8 + yi = 4x + 3xi | 8 = 4x | y = 3x | x = 2, y = 6 |
| (x − y) + (4 + y)i = 9 | x − y = 9 | 4 + y = 0 | y = −4, x = 5 |
| (x + 3i)(5 + 2i) = 7 + yi | 5x − 6 = 7 | 2x + 15 = y | x = 13/5, y = 56/5 |
| (x + yi)(2 − 3i) = 5 + 3i | 2x + 3y = 5 | −3x + 2y = 3 | x = 1/13, y = 21/13 |
| x² + y² + 2xyi − 1 − i = 0 | x² + y² = 1 | 2xy = 1 | x = y = 1/√2, or x = y = −1/√2 |

Always **expand first**, collect into `(real) + (imaginary)i`, then match.

## Add, subtract, multiply

| Operation | Rule |
|---|---|
| add / subtract | do the real parts and the imaginary parts separately |
| multiply | expand like brackets, then use `i² = −1` |

```math
(a + bi)(c + di) = (ac − bd) + (ad + bc)i
```

### Case 2: add and subtract

| Question | Working | Answer |
|---|---|---|
| (4 + 3i) + (1 + 2i) | 4 + 1, 3 + 2 | 5 + 5i |
| (−5 + i) + (6 + 3i) | −5 + 6, 1 + 3 | 1 + 4i |
| (4 + 2i) + (3 + 8i) | 7, 10 | 7 + 10i |
| 4i − 5 − 2 − 3i | −7, 4 − 3 | −7 + i |

### Case 3: multiply

| Question | Working | Answer |
|---|---|---|
| (4 + 3i)(1 + 2i) | 4 + 8i + 3i + 6i² = 4 + 11i − 6 | −2 + 11i |
| (−5 + i)(6 + 3i) | −30 − 15i + 6i + 3i² | −33 − 9i |
| (4 + 2i)(3 + 8i) | 12 + 32i + 6i + 16i² | −4 + 38i |
| (4i − 5)(2 − 3i) | 8i − 12i² − 10 + 15i | 2 + 23i |
| (3 + i)(2 − 5i)(7 + i) | (11 − 13i)(7 + i) | 90 − 80i |
| (1 + i)⁴ | ((1 + i)²)² = (2i)² | −4 |

> [!tip] For a power like `(1 + i)⁴`, square twice. `(1 + i)² = 2i` is worth remembering.

## Powers of i

They repeat every 4.

| n | i⁰ | i¹ | i² | i³ | i⁴ | i⁵ |
|---|---|---|---|---|---|---|
| iⁿ | 1 | i | −1 | −i | 1 | i |

```math
iⁿ = i^(n mod 4)
```

Divide the power by 4 and keep the **remainder**.

| Power | n ÷ 4 remainder | Answer |
|---|---|---|
| i¹⁰ | 2 | −1 |
| i¹² | 0 | 1 |
| i¹⁷ | 1 | i |
| i⁷⁸ | 2 | −1 |
| i⁹⁹ | 3 | −i |
| i²⁴⁷ | 3 | −i |
| i⁵⁶³ | 3 | −i |
| i²⁸⁰¹ | 1 | i |
| i⁴³⁰² | 2 | −1 |

### Sums of powers

Any **4 in a row** add to zero: `i + i² + i³ + i⁴ = i − 1 − i + 1 = 0`.

| Sum | Terms | Groups of 4 | Answer |
|---|---|---|---|
| i + i² + i³ + i⁴ | 4 | 1 | 0 |
| i¹⁰ + i¹¹ + i¹² + i¹³ | 4 | 1 | 0 |
| i + i² + … + i²⁰ | 20 | 5 | 0 |
| i¹⁰ + i¹¹ + … + i⁸¹ | 72 | 18 | 0 |
| i¹⁰ · i¹¹ · i¹² · i¹³ | add powers: i⁴⁶ | | −1 |

If the count is not a multiple of 4, drop whole groups and add what is left.

## Conjugate

Flip the sign of the imaginary part.

```math
z = a + bi        z̄ = a − bi        z · z̄ = a² + b²
```

| z | z̄ | z · z̄ |
|---|---|---|
| 3 + 4i | 3 − 4i | 25 |
| 6 + 4i | 6 − 4i | 52 |
| −2 + 2i | −2 − 2i | 8 |

| Property | |
|---|---|
| z + z̄ | 2 Re(z), always real |
| z − z̄ | 2 Im(z) i, pure imaginary |
| conjugate of a sum, product, quotient | the sum, product, quotient of the conjugates |

## Divide and inverse

Multiply top and bottom by the **conjugate of the bottom**. The bottom becomes a real number.

```math
1 / z = z̄ / (a² + b²)
```

### Case 4: the inverse

z = 6 + 4i

| Item | Working | Answer |
|---|---|---|
| −z | flip both signs | −6 − 4i |
| z̄ | flip the i sign | 6 − 4i |
| z⁻¹ | (6 − 4i) / (36 + 16) | (3 − 2i)/26 |

### Case 5: divide

| Question | Working | Answer |
|---|---|---|
| (4 − 3i)/(2 + 4i) | (4 − 3i)(2 − 4i) / 20 = (−4 − 22i)/20 | (−2 − 11i)/10 |
| (2 − 3i)/(1 + i) | (2 − 3i)(1 − i) / 2 = (−1 − 5i)/2 | (−1 − 5i)/2 |
| 1/(1 + i)³ | (1 + i)³ = −2 + 2i, so (−2 − 2i)/8 | (−1 − i)/4 |

### Case 6: a stack of fractions

```math
z = 1 + i / (1 + i / (1 + i / (1 + i)))
```

Work from the **bottom** up.

| Step | Value |
|---|---|
| i/(1 + i) | (1 + i)/2 |
| 1 + that | (3 + i)/2 |
| i / that = 2i/(3 + i) | (1 + 3i)/5 |
| 1 + that | (6 + 3i)/5 |
| i / that = 5i/(6 + 3i) | (1 + 2i)/3 |
| z = 1 + that | **(4 + 2i)/3** |

## Size (modulus)

```math
|z| = √(a² + b²)
```

It is the distance from 0 to the point `(a, b)`.

| z | ∣z∣ |
|---|---|
| 5 + 12i | 13 |
| √2 + √3 i | √5 |
| 3 − 4i | 5 |

| Rule | Formula |
|---|---|
| product | ∣z₁z₂∣ = ∣z₁∣ ∣z₂∣ |
| quotient | ∣z₁/z₂∣ = ∣z₁∣ / ∣z₂∣ |
| power | ∣zⁿ∣ = ∣z∣ⁿ |
| conjugate | ∣z̄∣ = ∣z∣ |

> [!warn] ∣z₁ + z₂∣ is **not** ∣z₁∣ + ∣z₂∣. Add first, then take the size. Only products and quotients split.

### Case 7: size without multiplying out

| Question | Working | Answer |
|---|---|---|
| (2 + i)(2 − i) | √5 · √5 | 5 |
| 3i(4i + 7)(3i − 2) | 3 · √65 · √13 = 3 · 13√5 | 39√5 |
| (3 − 2i)(5 + 2i) / ((2 − 3i)(2 + 5i)) | √13√29 / (√13√29) | 1 |
| (1 + i)²⁵(3 − 4i)⁶ / ((1 − i)³³(4 + 3i)⁷) | 2^(12.5 − 16.5) · 5⁶⁻⁷ = (1/16)(1/5) | 1/80 |

## Pictures: the plane

Plot `a + bi` at `(a, b)`. Put `z = x + yi` and use `|z − c|` as the distance from z to the point c.

| Condition | Picture |
|---|---|
| ∣z − c∣ = r | circle, centre c, radius r |
| ∣z − c∣ < r | inside the circle |
| ∣z − c∣ ≥ r | outside and on the circle |
| Re(z) ≤ k | left of the line x = k |
| Im(z) > k | above the line y = k |
| ∣z − p∣ = ∣z − q∣ | the line halfway between p and q |

### Case 8: sketch

| Condition | Working | Picture |
|---|---|---|
| ∣z − i∣ = 5 | x² + (y − 1)² = 25 | circle, centre (0, 1), radius 5 |
| ∣z + 1 − 2i∣ < 3 | (x + 1)² + (y − 2)² < 9 | inside, centre (−1, 2), dashed |
| ∣z − 3 + 4i∣ ≥ 2 | (x − 3)² + (y + 4)² ≥ 4 | outside, centre (3, −4), solid |
| Im(z − 2i + 1) > 4 | y − 2 > 4 | above y = 6, dashed |
| Re(z − i + 1) ≤ 2 | x + 1 ≤ 2 | left of x = 1, solid |
| ∣z − 2∣ ≥ ∣z∣ | x² − 4x + 4 + y² ≥ x² + y² | x ≤ 1, left of x = 1 |
| z + z̄ = ∣z∣ | 2x = √(x² + y²), so y² = 3x² **and x ≥ 0** | two rays from 0, slopes ±√3, on the right |

> [!warn] When you square both sides, check the sign of the side you squared. In `2x = √(x² + y²)` the right side is ≥ 0, so x must be ≥ 0. That keeps only the right half of the two lines.

Dashed line = not included (`<` or `>`). Solid line = included (`≤` or `≥`).

## The same idea in Python

```python
z = 3 + 4j
print(z.real, z.imag)      # 3.0 4.0
print(z.conjugate())       # (3-4j)
print(abs(z))              # 5.0
print(1 / z)               # (0.12-0.16j)
print((1 + 1j) ** 4)       # (-4+0j)
```

## Try it

1. Find (2 + 3i)(1 − i).
2. Find i²⁰²⁶.
3. Find 1/(3 − 4i).
4. Find |(1 + i)(2 − 2i)|.
5. Describe ∣z + 2∣ = 3.

> [!more] Answers
> 1. 5 + i (2 − 2i + 3i − 3i² = 5 + i).
> 2. 2026 ÷ 4 leaves 2, so −1.
> 3. (3 + 4i)/25.
> 4. √2 · 2√2 = 4.
> 5. Circle, centre (−2, 0), radius 3.

## Quick recap

| Idea | Rule |
|---|---|
| i | i² = −1, powers repeat every 4 |
| equal | real = real and imaginary = imaginary |
| multiply | expand, then i² = −1 |
| divide | times conjugate of the bottom |
| size | √(a² + b²), splits over × and ÷ only |
| ∣z − c∣ = r | circle centre c |
