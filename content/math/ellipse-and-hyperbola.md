---
title: Ellipse and hyperbola
summary: Two foci instead of one: keep the sum of distances fixed, or keep the difference fixed.
---

> [!aha] Ellipse: the two distances **add** to a constant. Hyperbola: they **subtract** to a constant. One plus sign changes into a minus.

## Still just distance

Each focus is a point. From any point on the curve, walk across and up to reach a focus, and the straight diagonal is its distance, found by Pythagoras as always. An ellipse **adds** the two diagonals and a hyperbola **subtracts** them.

| Foci (−c, 0) and (c, 0), point (x, y) | Right or left | Up or down | Diagonal |
|---|---|---|---|
| to F₁ | x + c | y | √((x + c)² + y²) |
| to F₂ | x − c | y | √((x − c)² + y²) |

```math
ellipse:    √((x+c)² + y²) + √((x−c)² + y²) = 2a
hyperbola:  abs( √((x+c)² + y²) − √((x−c)² + y²) ) = 2a
```

Check one point on the ellipse with a = 5, c = 4: the top (0, 3). Each diagonal is √(16 + 9) = 5, and 5 + 5 = 10 = 2a.

## Ellipse

Pin two ends of a string to a board and trace with a pencil that keeps the string tight. You get an ellipse. Planets travel on ellipses with the sun at one focus.

```widget
ellipse
```

```math
(x − h)²/a² + (y − k)²/b² = 1      (wide)
(x − h)²/b² + (y − k)²/a² = 1      (tall)
c² = a² − b²,  with a > b
```

| Part | Value |
|---|---|
| Centre | (h, k) |
| Vertices | a from the centre, along the long axis |
| Foci | c from the centre, along the long axis |
| Major axis length | 2a |
| Minor axis length | 2b |
| Sum of distances to foci | 2a |
| Latus rectum | 2b²/a |
| Eccentricity e = c/a | 0 < e < 1 |

## Hyperbola

```widget
hyperbola
```

```math
(x − h)²/a² − (y − k)²/b² = 1      (opens left and right)
(y − k)²/a² − (x − h)²/b² = 1      (opens up and down)
c² = a² + b²
```

| Part | Value |
|---|---|
| Vertices | a from the centre |
| Foci | c from the centre |
| Difference of distances | 2a |
| Asymptotes (left and right) | `y − k = ±(b/a)(x − h)` |
| Asymptotes (up and down) | `y − k = ±(a/b)(x − h)` |
| Latus rectum | 2b²/a |
| Eccentricity e = c/a | e > 1 |

> [!warn] In an ellipse `a²` is the **bigger** denominator. In a hyperbola `a²` is under the **positive** term, big or small.

## Side by side

| | Ellipse | Hyperbola |
|---|---|---|
| Sign between terms | + | − |
| Relation | c² = a² − b² | c² = a² + b² |
| Foci | inside, near the middle | outside the vertices |
| Shape | closed loop | two open arms |

## How to read any conic fast

First make the right side equal 1. Then look at the sign between the two squared terms. Plus means ellipse, minus means hyperbola. For an ellipse, the long axis goes with the bigger denominator. For a hyperbola, the arms open along the letter whose term is positive.

## All the example cases

### Case 1: ellipses

| Equation | a, b, c | Long axis | Foci |
|---|---|---|---|
| `x²/25 + y²/16 = 1` | 5, 4, 3 | horizontal | (±3, 0) |
| `x²/16 + y²/25 = 1` | 5, 4, 3 | vertical | (0, ±3) |
| `x²/169 + y²/25 = 1` | 13, 5, 12 | horizontal | (±12, 0) |
| `9x² + 4y² = 36` | 3, 2, √5 | vertical | (0, ±√5) |
| `x²/9 + y²/9 = 1` | 3, 3, 0 | none, a circle | (0, 0) |

### Case 2: shifted ellipse

`4x² + 9y² − 16x + 18y − 11 = 0`

| Step | Working |
|---|---|
| group | 4(x² − 4x) + 9(y² + 2y) = 11 |
| complete | 4(x−2)² + 9(y+1)² = 11 + 16 + 9 = 36 |
| divide | (x−2)²/9 + (y+1)²/4 = 1 |
| read | centre (2, −1), a = 3, b = 2, c = √5 |

### Case 3: building an ellipse

| Clue | Working | Equation |
|---|---|---|
| vertices (±5, 0), foci (±4, 0) | b² = 25 − 16 | x²/25 + y²/9 = 1 |
| foci (0, ±6), sum of distances 20 | a = 10, b² = 64 | x²/64 + y²/100 = 1 |
| a = 6, e = ½, horizontal | c = 3, b² = 27 | x²/36 + y²/27 = 1 |

### Case 4: hyperbolas

| Equation | a, b, c | Opens | Asymptotes |
|---|---|---|---|
| `x²/16 − y²/9 = 1` | 4, 3, 5 | left, right | y = ±¾x |
| `y²/16 − x²/9 = 1` | 4, 3, 5 | up, down | y = ±(4/3)x |
| `x² − y² = 4` | 2, 2, √8 | left, right | y = ±x |
| `9y² − x² = 9` | 1, 3, √10 | up, down | y = ±x/3 |

### Case 5: shifted hyperbola

`x² − 4y² − 2x − 16y − 19 = 0`

| Step | Working |
|---|---|
| group | (x² − 2x) − 4(y² + 4y) = 19 |
| complete | (x−1)² − 4(y+2)² = 19 + 1 − 16 = 4 |
| divide | (x−1)²/4 − (y+2)² = 1 |
| read | centre (1, −2), a = 2, b = 1, c = √5 |

### Case 6: name the curve

| Equation | Curve |
|---|---|
| `x² + y² − 2x = 3` | circle |
| `3x² + y² = 6` | ellipse |
| `x² − y = 4` | parabola |
| `x² − 3y² = 6` | hyperbola |
| `y² − x² = 0` | two crossing lines, y = ±x |
| `x² + y² = −1` | no graph |

## Try it

1. Find the foci of `x²/25 + y²/9 = 1`.
2. Find the asymptotes of `x²/16 − y²/9 = 1`.
3. Name the curve: `4x² + 9y² = 36`.

> [!more] Answers
> 1. c = 4, so (±4, 0). 2. `y = ±¾x`. 3. An ellipse, `x²/9 + y²/4 = 1`.

## Quick recap

| Curve | Picture | Foci formula |
|---|---|---|
| Ellipse | string and two pins | c² = a² − b² |
| Hyperbola | two mirrored arms | c² = a² + b² |
