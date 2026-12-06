---
title: Desmos regression
summary: The ~ sign finds equations and unknown constants for you.
---

> [!aha] Use ~ instead of = and Desmos finds the letters that make the facts true.

> [!compare] A tailor: you give the measurements (points), it cuts the cloth (the equation) to fit.

## Which model

| Pattern in y | Model | Type |
|---|---|---|
| same difference | linear | `y1~mx1+b` |
| second difference same | quadratic | `y1~ax1^2+bx1+c` |
| same ratio | exponential | `y1~ab^x1` |
| x raised to a fixed power | power | `y1~ax1^b` |

### Example 1: line from two points

**Question:** A line passes through (2, 7) and (5, 16). Find its equation.

```widget
dz-reg-line
```

| Step | Working |
|---|---|
| Type | table: x1 = 2, 5 and y1 = 7, 16, then `y1~mx1+b` |
| Look at | m = 3, b = 1 |
| Answer | **y = 3x + 1** |

### Example 2: quadratic from a table

**Question:** x: 1, 2, 3, 4 and y: 7, 13, 23, 37. Find the equation.

```widget
dz-reg-quad
```

| Step | Working |
|---|---|
| Check | differences 6, 10, 14; second differences 4, 4 |
| Type | `y1~ax1^2+bx1+c` |
| Look at | a = 2, b = 0, c = 5 |
| Answer | **y = 2x² + 5** |

### Example 3: exponential

**Question:** x: 0, 1, 2 and y: 200, 300, 450. Find the equation.

```widget
dz-reg-exp
```

| Step | Working |
|---|---|
| Check | each step × 1.5 |
| Type | `y1~ab^x1` |
| Look at | a = 200, b = 1.5 |
| Answer | **y = 200(1.5)^x** |

### Example 4: one unknown constant

**Question:** f(x) = 4x + k(x − 1) and f(5) = 32. Find f(10).

```widget
dz-reg-one
```

| Step | Working |
|---|---|
| Type | `f(x)=4x+k(x-1)` ▸ `f(5)~32` |
| Look at | k = 3 |
| Then | `f(10)` |
| Answer | **67** |

### Example 5: two unknown constants

**Question:** g(x) = ax² + bx, g(2) = 14 and g(3) = 27. Find g(5).

```widget
dz-reg-two
```

| Step | Working |
|---|---|
| Type | `g(x)=ax^2+bx` ▸ `[g(2),g(3)]~[14,27]` |
| Look at | a = 2, b = 3 |
| Then | `g(5)` |
| Answer | **65** |

> [!warn] Check that the fit is exact: R² should be 1 or the facts should come out true. If not, the model type is wrong.

> [!tip] The button above a table can add a regression for you. For exponential data, try the Log Mode box if the numbers look strange.

### Example 6: power model

**Question:** x: 1, 2, 3, 4 and y: 3, 12, 27, 48. Find y = ax^b.

```widget
dz-reg-power
```

| Step | Working |
|---|---|
| Type | table, then `y1~ax1^b` |
| Look at | a = 3, b = 2 |
| Answer | **y = 3x²** |

### Example 7: two ratios, one constant

**Question:** If 3x/y = 21 and 15x/(ky) = 14, find k.

```widget
dz-ratio
```

| Step | Working |
|---|---|
| Do | call x/y by one letter r |
| Type | `[3r,15r/k]~[21,14]` |
| Look at | r = 7, k = 7.5 |
| Answer | **k = 7.5** |

### Example 8: true for all x

**Question:** 0.3ax + 5(x + 2a) = 23x + b is true for all x. Find b.

```widget
dz-identity
```

| Step | Working |
|---|---|
| Type | `x1=random(67)` ▸ `0.3ax1+5(x1+2a)~23x1+b` |
| Why | random gives many x values, so both sides must match at all of them |
| Look at | a = 60, b = 600 |
| Answer | **b = 600** |

## Systems with x, y, z: like row operations

> [!compare] Row operations clear one letter at a time by hand. `[ ] ~ [ ]` hands Desmos all the rows at once: left sides in the first list, right sides in the second, same order.

### Example 9: three equations, three unknowns

**Question:** x + y + z = 6, 2x − y + z = 3 and x + 2y − z = 2. Find x, y and z.

```widget
dz-sys3
```

| Step | Working |
|---|---|
| Rename | x, y, z become a, b, c (x and y belong to the graph) |
| Type | `[a+b+c,2a-b+c,a+2b-c]~[6,3,2]` |
| Look at | a = 1, b = 2, c = 3 |
| Answer | **x = 1, y = 2, z = 3** |

### Example 10: two equations, three unknowns

**Question:** x + y + z = 6 and 2x + 3y + 3z = 16. Find x and y + z.

```widget
dz-sys2
```

| Step | Working |
|---|---|
| Type | `[a+b+c,2a+3b+3c]~[6,16]` |
| Then | `a` ▸ `b+c` |
| Row operation check | R2 − 2R1: y + z = 4, so x = 6 − 4 = 2 |
| Answer | **x = 2, y + z = 4** |

> [!warn] Two equations cannot fix three letters. Here a and b + c are always the same, but b and c alone are just one of endless pairs. Answer only what the question asks for, such as x or y + z.

## Try it

1. Line through (0, 4) and (3, 13).
2. h(x) = x² + kx and h(3) = 21. k = ?

> [!more] Answers
> 1. y = 3x + 4. 2. k = 4.
