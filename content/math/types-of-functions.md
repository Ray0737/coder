---
title: Types of functions
summary: Recognise the common graph shapes on sight and know what each number does to them.
---

> [!aha] Learn five shapes once. Everything else is one of them moved, stretched or flipped.

## The five shapes

```widget
graphtypes
```

| Function | Form | Domain | Range |
|---|---|---|---|
| Linear | `mx + c`, m ≠ 0 | ℝ | ℝ |
| Quadratic | `ax² + bx + c` | ℝ | above or below the vertex |
| Absolute value | `a·abs(x − h) + k` | ℝ | y ≥ k when a > 0 |
| Step (floor) | `⌊x⌋` | ℝ | ℤ |
| Exponential | `bˣ`, b > 0, b ≠ 1 | ℝ | y > 0 |

## Each shape as a def

| Shape | Maths | Python |
|---|---|---|
| Linear | `y = 2x + 1` | `def f(x): return 2 * x + 1` |
| Quadratic | `y = x² − 3` | `def f(x): return x ** 2 - 3` |
| Absolute value | `y = abs(x)` | `def f(x): return abs(x)` |
| Step (floor) | `y = ⌊x⌋` | `def f(x): return math.floor(x)` |
| Exponential | `y = 2ˣ` | `def f(x): return 2 ** x` |

The floor row needs `import math` at the top. A table of values is just calling the function in a loop.

```python
def f(x):
    return x ** 2 - 3

for x in range(-2, 3):
    print(x, f(x))     # these pairs are the points on the graph
```

## Quadratic in detail

```math
y = a(x − h)² + k        vertex (h, k)
h = −b/2a                k = c − b²/4a
```

| Sign of a | Opens | Vertex is |
|---|---|---|
| a > 0 | up | the minimum |
| a < 0 | down | the maximum |

### Worked example

A ball's height is `h(t) = −5t² + 20t`.

| Question | Working | Answer |
|---|---|---|
| When is it highest? | t = −20 / (2 × −5) | t = 2 s |
| How high? | −20 + 40 | 20 m |
| When does it land? | −5t(t − 4) = 0 | t = 4 s |

## Exponential growth and decay

| b | Behaviour | Real life |
|---|---|---|
| b > 1 | growth | bacteria, compound interest |
| 0 < b < 1 | decay | a cooling drink, medicine in blood |

| x | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| `2x` | 0 | 2 | 4 | 6 | 8 |
| `x²` | 0 | 1 | 4 | 9 | 16 |
| `2ˣ` | 1 | 2 | 4 | 8 | 16 |

## Moving graphs

| Change to y = f(x) | Effect |
|---|---|
| `f(x) + k` | up k |
| `f(x − h)` | **right** h |
| `−f(x)` | flip over the x-axis |
| `f(−x)` | flip over the y-axis |
| `a·f(x)`, a > 1 | stretch tall |

## Even and odd

| Kind | Test | Symmetry | Example |
|---|---|---|---|
| Even | `f(−x) = f(x)` | mirror in the y-axis | x², abs(x) |
| Odd | `f(−x) = −f(x)` | half turn about the origin | x, x³ |

## The family idea

Every graph below has a plain "parent" shape. A number outside the function moves or stretches it up and down, which behaves as you expect. A number inside, next to x, moves it sideways in the **opposite** direction: `f(x − 3)` moves right, because x has to be 3 bigger to give the old value.

## All the example cases

### Case 1: linear

| Function | Slope | y-intercept | x-intercept |
|---|---|---|---|
| `2x − 6` | 2 | −6 | 3 |
| `−x + 4` | −1 | 4 | 4 |
| `x/2` | ½ | 0 | 0 |
| `5` | 0 | 5 | none |

### Case 2: quadratic

| Function | Vertex | Opens | x-intercepts |
|---|---|---|---|
| `x² − 4` | (0, −4) | up | ±2 |
| `(x − 3)²` | (3, 0) | up | 3 only |
| `x² + 2x + 5` | (−1, 4) | up | none |
| `−x² + 6x − 5` | (3, 4) | down | 1, 5 |
| `2x² − 8x + 1` | (2, −7) | up | 2 ± √14/2 |

### Case 3: largest and smallest on an interval

`f(x) = x² − 4x + 3`

| Interval | Smallest | Largest |
|---|---|---|
| ℝ | −1 | none |
| [0, 5] | −1 | 8 |
| [3, 5] | 0 | 8 |
| [−1, 1] | 0 | 8 |

### Case 4: absolute value

| Function | Corner | Shape | Range |
|---|---|---|---|
| `abs(x − 2)` | (2, 0) | V | y ≥ 0 |
| `abs(x) + 3` | (0, 3) | V | y ≥ 3 |
| `−abs(x + 1)` | (−1, 0) | upside down | y ≤ 0 |
| `2·abs(x) − 4` | (0, −4) | steeper V | y ≥ −4 |

### Case 5: floor

| x | 2.7 | 3 | 0.5 | −0.5 | −2.1 |
|---|---|---|---|---|---|
| floor | 2 | 3 | 0 | −1 | −3 |

Floor goes **down** to the next whole number, even for negatives.

### Case 6: exponential

| Problem | Working | Answer |
|---|---|---|
| 100 bacteria double each hour, after 5 h | 100 × 2⁵ | 3200 |
| 80 mg halves every 4 h, after 12 h | 80 × (½)³ | 10 mg |
| 1000 at 10% a year, after 2 years | 1000 × 1.1² | 1210 |
| `3ˣ = 81` | 3⁴ | x = 4 |
| `2ˣ = ⅛` | 2⁻³ | x = −3 |

### Case 7: even, odd or neither

| Function | f(−x) | Kind |
|---|---|---|
| `x² + abs(x)` | same | even |
| `x³ − x` | negated | odd |
| `x² + x` | neither | neither |
| `0` | both | even and odd |

## Try it

1. Find the vertex of `y = x² − 6x + 5`.
2. How does `y = (x + 2)² − 1` move from `y = x²`?
3. Is `x⁴ + 1` even or odd?

> [!more] Answers
> 1. (3, −4). 2. Left 2, down 1. 3. Even.

## Quick recap

| Shape | Looks like | Spot it by |
|---|---|---|
| Linear | straight road | x only |
| Quadratic | a bowl | x² |
| Absolute | a V | abs |
| Step | stairs | floor |
| Exponential | a rocket | x in the power |
