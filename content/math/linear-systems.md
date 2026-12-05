---
title: Linear systems
summary: Inverse, Cramer and row operations on 2 × 2, 3 × 3 and 4 × 4 systems, plus the cases with none or endless answers.
---

> [!aha] A system of equations is one matrix equation, AX = B. Three methods, same answer.

## From equations to a matrix

```math
2x + 3y = 8          [ 2   3 ] [ x ]   [  8 ]
 x −  y = −1         [ 1  −1 ] [ y ] = [ −1 ]
```

```widget
linesys
```

| Rows after reduction | Meaning | Solutions |
|---|---|---|
| a pivot for every unknown | everything is fixed | one |
| a row `0 0 0 ∣ k` with k ≠ 0 | says 0 = k | none |
| fewer pivots than unknowns, no bad row | some unknowns are free | endless |

## 2 × 2, all three methods

```math
2x + 3y = 8
x − y = −1
```

### Case 1: inverse

```math
    [ 2   3 ]
A = [ 1  −1 ]

      [ −1  −3 ]
adj = [ −1   2 ]

det A = −5

      [ 1/5   3/5 ]
A⁻¹ = [ 1/5  −2/5 ]

    [ 1 ]
X = [ 2 ]
```

### Case 2: Cramer

| Matrix | Entries | det | Unknown |
|---|---|---|---|
| A | {mx:2 3;1 −1} | −5 |  |
| Ax | {mx:8 3;−1 −1} | −5 | x = 1 |
| Ay | {mx:2 8;1 −1} | −10 | y = 2 |

### Case 3: row operations

```math
[ 2   3  ∣   8 ]
[ 1  −1  ∣  −1 ]

[ 1  3/2  ∣   4 ] « (1/2) R₁
[ 1   −1  ∣  −1 ]

[ 1   3/2  ∣   4 ]
[ 0  −5/2  ∣  −5 ] « R₂ − R₁

[ 1  3/2  ∣  4 ]
[ 0    1  ∣  2 ] « (−2/5) R₂

[ 1  0  ∣  1 ] « R₁ − (3/2)R₂
[ 0  1  ∣  2 ]
```

## 3 × 3, all three methods

```math
x + y + z = 6
2x − y + z = 3
x + 2y − z = 2
```

### Case 4: inverse from the adjoint

```math
    [ 1   1   1 ]
A = [ 2  −1   1 ]
    [ 1   2  −1 ]

      [ −1   3   2 ]
adj = [  3  −2   1 ]
      [  5  −1  −3 ]

det A = 7

      [ −1/7   3/7   2/7 ]
A⁻¹ = [  3/7  −2/7   1/7 ]
      [  5/7  −1/7  −3/7 ]

    [ 1 ]
X = [ 2 ]
    [ 3 ]
```

### Case 5: Cramer

| Matrix | Entries | det | Unknown |
|---|---|---|---|
| A | {mx:1 1 1;2 −1 1;1 2 −1} | 7 |  |
| Ax | {mx:6 1 1;3 −1 1;2 2 −1} | 7 | x = 1 |
| Ay | {mx:1 6 1;2 3 1;1 2 −1} | 14 | y = 2 |
| Az | {mx:1 1 6;2 −1 3;1 2 2} | 21 | z = 3 |

### Case 6: row operations

```math
[ 1   1   1  ∣  6 ]
[ 2  −1   1  ∣  3 ]
[ 1   2  −1  ∣  2 ]

[ 1   1   1  ∣   6 ]
[ 0  −3  −1  ∣  −9 ] « R₂ − 2R₁
[ 0   1  −2  ∣  −4 ] « R₃ − R₁

[ 1  1    1  ∣   6 ]
[ 0  1  1/3  ∣   3 ] « (−1/3) R₂
[ 0  1   −2  ∣  −4 ]

[ 1  0   2/3  ∣   3 ] « R₁ − R₂
[ 0  1   1/3  ∣   3 ]
[ 0  0  −7/3  ∣  −7 ] « R₃ − R₂

[ 1  0  2/3  ∣  3 ]
[ 0  1  1/3  ∣  3 ]
[ 0  0    1  ∣  3 ] « (−3/7) R₃

[ 1  0  0  ∣  1 ] « R₁ − (2/3)R₃
[ 0  1  0  ∣  2 ] « R₂ − (1/3)R₃
[ 0  0  1  ∣  3 ]
```

## 4 × 4

### Case 7: row operations

```math
w + x + y + z = 5
w + 2x + 2y + 2z = 9
w + 2x + 3y + 3z = 11
w + 2x + 3y + 4z = 14
```

```math
[ 1  1  1  1  ∣   5 ]
[ 1  2  2  2  ∣   9 ]
[ 1  2  3  3  ∣  11 ]
[ 1  2  3  4  ∣  14 ]

[ 1  1  1  1  ∣  5 ]
[ 0  1  1  1  ∣  4 ] « R₂ − R₁
[ 0  1  2  2  ∣  6 ] « R₃ − R₁
[ 0  1  2  3  ∣  9 ] « R₄ − R₁

[ 1  0  0  0  ∣  1 ] « R₁ − R₂
[ 0  1  1  1  ∣  4 ]
[ 0  0  1  1  ∣  2 ] « R₃ − R₂
[ 0  0  1  2  ∣  5 ] « R₄ − R₂

[ 1  0  0  0  ∣  1 ]
[ 0  1  0  0  ∣  2 ] « R₂ − R₃
[ 0  0  1  1  ∣  2 ]
[ 0  0  0  1  ∣  3 ] « R₄ − R₃

[ 1  0  0  0  ∣   1 ]
[ 0  1  0  0  ∣   2 ]
[ 0  0  1  0  ∣  −1 ] « R₃ − R₄
[ 0  0  0  1  ∣   3 ]
```

| Result | Value |
|---|---|
| w | 1 |
| x | 2 |
| y | −1 |
| z | 3 |

## When the answer is not unique

### Case 8: 3 × 3 with no solution

```math
x + y + z = 3
2x + 2y + 2z = 7
x − y = 1
```

```math
[ 1   1  1  ∣  3 ]
[ 2   2  2  ∣  7 ]
[ 1  −1  0  ∣  1 ]

[ 1   1   1  ∣   3 ]
[ 0   0   0  ∣   1 ] « R₂ − 2R₁
[ 0  −2  −1  ∣  −2 ] « R₃ − R₁

[ 1   1   1  ∣   3 ]
[ 0  −2  −1  ∣  −2 ] « R₂ ↔ R₃
[ 0   0   0  ∣   1 ] « R₂ ↔ R₃

[ 1  1    1  ∣  3 ]
[ 0  1  1/2  ∣  1 ] « (−1/2) R₂
[ 0  0    0  ∣  1 ]

[ 1  0  1/2  ∣  2 ] « R₁ − R₂
[ 0  1  1/2  ∣  1 ]
[ 0  0    0  ∣  1 ]
```

| Result | Value |
|---|---|
| bad row | 0 = 1 |
| solutions | none |

### Case 9: 3 × 3 with endless solutions

```math
x + 2y + 3z = 6
4x + 5y + 6z = 15
7x + 8y + 9z = 24
```

```math
[ 1  2  3  ∣   6 ]
[ 4  5  6  ∣  15 ]
[ 7  8  9  ∣  24 ]

[ 1   2    3  ∣    6 ]
[ 0  −3   −6  ∣   −9 ] « R₂ − 4R₁
[ 0  −6  −12  ∣  −18 ] « R₃ − 7R₁

[ 1   2    3  ∣    6 ]
[ 0   1    2  ∣    3 ] « (−1/3) R₂
[ 0  −6  −12  ∣  −18 ]

[ 1  0  −1  ∣  0 ] « R₁ − 2R₂
[ 0  1   2  ∣  3 ]
[ 0  0   0  ∣  0 ] « R₃ + 6R₂
```

| Result | Value |
|---|---|
| free | z = s |
| x | 0 + s |
| y | 3 − 2s |

### Case 10: 2 equations, 3 unknowns (2 × 3)

```math
x + 2y + 3z = 4
2x + 5y + 8z = 9
```

```math
[ 1  2  3  ∣  4 ]
[ 2  5  8  ∣  9 ]

[ 1  2  3  ∣  4 ]
[ 0  1  2  ∣  1 ] « R₂ − 2R₁

[ 1  0  −1  ∣  2 ] « R₁ − 2R₂
[ 0  1   2  ∣  1 ]
```

| Result | Value |
|---|---|
| free | z = s |
| x | 2 + s |
| y | 1 − 2s |

Fewer equations than unknowns can never give exactly one answer.

### Case 11: 3 equations, 2 unknowns (3 × 2)

```math
x + y = 5
x − y = 1
2x + y = 8
```

```math
[ 1   1  ∣  5 ]
[ 1  −1  ∣  1 ]
[ 2   1  ∣  8 ]

[ 1   1  ∣   5 ]
[ 0  −2  ∣  −4 ] « R₂ − R₁
[ 0  −1  ∣  −2 ] « R₃ − 2R₁

[ 1   1  ∣   5 ]
[ 0   1  ∣   2 ] « (−1/2) R₂
[ 0  −1  ∣  −2 ]

[ 1  0  ∣  3 ] « R₁ − R₂
[ 0  1  ∣  2 ]
[ 0  0  ∣  0 ] « R₃ + R₂
```

| Result | Value |
|---|---|
| x | 3 |
| y | 2 |
| third row | 0 = 0, it agrees |

### Case 12: all constants zero (homogeneous)

| det A | Solutions of AX = 0 |
|---|---|
| ≠ 0 | only X = 0 |
| = 0 | endless, including 0 |

## Which method

| Situation | Best |
|---|---|
| 2 unknowns | Cramer |
| same A, many different B | inverse |
| 3 or more unknowns | row operations |
| only one unknown wanted | Cramer |
| not square, or det = 0 | row operations |

## Try it

1. Solve `x + y = 5`, `x − y = 1`.
2. Solve `2x + y = 4`, `4x + 2y = 9`.
3. In `AX = B`, how do you get X?

> [!more] Answers
> 1. x = 3, y = 2. 2. No solution. 3. X = A⁻¹B, when det A ≠ 0.
