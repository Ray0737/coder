---
title: Circle and parabola
summary: Cut a cone to get curves, starting with the two you meet most often.
---

> [!aha] Every conic is defined by distances. A circle keeps one distance fixed. A parabola keeps two distances equal.

## Conics are mostly just distance

Do not start by memorising equations. Start with a walk: to get from one point to another you move some amount **left or right**, then some amount **up or down**. The straight diagonal line between them is a vector, and Pythagoras gives its length.

```widget
walk
```

A conic is only a rule about those diagonal lengths. Write the rule with Pythagoras, tidy the algebra, and the famous equation falls out.

| Curve | Rule in words | In distances |
|---|---|---|
| Circle | the diagonal from the centre is always r | `PC = r` |
| Parabola | as far from the focus as from the directrix | `PF = distance to line` |
| Ellipse | two diagonals add to a constant | `PF₁ + PF₂ = 2a` |
| Hyperbola | two diagonals differ by a constant | `abs(PF₁ − PF₂) = 2a` |

### Circle, built from the walk

| Step | Expression |
|---|---|
| walk from the centre (h, k) to (x, y) | right `x − h`, up `y − k` |
| length of the diagonal | √((x − h)² + (y − k)²) |
| the rule | that length equals r |
| square both sides | (x − h)² + (y − k)² = r² |

### Parabola, built from the walk

Focus (0, c), directrix y = −c, point (x, y).

| Step | Expression |
|---|---|
| diagonal to the focus | √(x² + (y − c)²) |
| straight down to the line | y + c |
| the rule: equal | x² + (y − c)² = (y + c)² |
| tidy | x² = 4cy |

## Four cuts of a cone

Shine a torch at a wall and tilt it. The edge of the light turns into each of these curves.

| Curve | How the cone is cut | In `Ax² + Cy² + Dx + Ey + F = 0` |
|---|---|---|
| Circle | flat, level cut | A = C ≠ 0 |
| Ellipse | tilted a little | A, C same sign, A ≠ C |
| Parabola | parallel to the side | only one of A, C is zero |
| Hyperbola | steep, through both cones | A, C opposite signs |

## Circle

All points at distance r from the centre (h, k).

```math
(x − h)² + (y − k)² = r²
```

```widget
circleplot
```

### Finding the centre by completing the square

| Step | Expression |
|---|---|
| start | x² + y² − 4x + 6y − 12 = 0 |
| group | (x² − 4x) + (y² + 6y) = 12 |
| complete | (x − 2)² + (y + 3)² = 12 + 4 + 9 |
| read off | centre (2, −3), radius 5 |

| Point compared with circle | Test |
|---|---|
| inside | distance to centre < r |
| on | distance = r |
| outside | distance > r |

## Parabola

All points equally far from a point (the **focus**) and a line (the **directrix**). Satellite dishes use it to gather signals at the focus.

```widget
parabola
```

| Form | Opens | Focus | Directrix |
|---|---|---|---|
| `(x − h)² = 4c(y − k)` | up if c > 0, down if c < 0 | (h, k + c) | y = k − c |
| `(y − k)² = 4c(x − h)` | right if c > 0, left if c < 0 | (h + c, k) | x = h − c |

| Part | Value |
|---|---|
| Vertex | (h, k) |
| Latus rectum length | 4 × abs(c) |
| Axis of symmetry | through vertex and focus |

> [!tip] The squared letter tells you the axis it does **not** open along. `x²` opens up or down.

## Where the circle equation comes from

A point (x, y) is on the circle when its distance to (h, k) equals r. Write that with the distance formula, square both sides, and you have the equation. Nothing new to memorise.

The signs trip people up: `(x − h)` means the centre is at **+h**. So `(x + 3)² + (y − 1)² = 16` has centre (−3, 1).

## All the example cases

### Case 1: reading a circle

| Equation | Centre | Radius |
|---|---|---|
| `x² + y² = 49` | (0, 0) | 7 |
| `(x − 2)² + y² = 5` | (2, 0) | √5 |
| `(x + 3)² + (y − 1)² = 16` | (−3, 1) | 4 |
| `x² + y² − 6x = 0` | (3, 0) | 3 |
| `2x² + 2y² − 8y = 10` | (0, 2) | 3 |

If the right side becomes 0 the "circle" is one point, and if it becomes negative there is no graph.

### Case 2: building a circle

| Clue | Working | Equation |
|---|---|---|
| centre (1, 2), through (4, 6) | r = 5 | (x−1)² + (y−2)² = 25 |
| ends of a diameter (0, 0), (6, 8) | centre (3, 4), r = 5 | (x−3)² + (y−4)² = 25 |
| centre (2, 5), touches the x-axis | r = 5 | (x−2)² + (y−5)² = 25 |
| centre (2, 5), touches the y-axis | r = 2 | (x−2)² + (y−5)² = 4 |

### Case 3: line meets circle

Compare the distance d from the centre to the line with r.

| Circle x² + y² = 25 and line | d | Result |
|---|---|---|
| y = 3 | 3 | cuts twice |
| y = 5 | 5 | touches (tangent) |
| y = 7 | 7 | misses |

### Case 4: all four parabola directions

| Equation | c | Opens | Focus | Directrix |
|---|---|---|---|---|
| `x² = 8y` | 2 | up | (0, 2) | y = −2 |
| `x² = −8y` | −2 | down | (0, −2) | y = 2 |
| `y² = 8x` | 2 | right | (2, 0) | x = −2 |
| `y² = −8x` | −2 | left | (−2, 0) | x = 2 |

### Case 5: shifted parabola

`x² − 4x − 8y + 12 = 0`

| Step | Working |
|---|---|
| group | x² − 4x = 8y − 12 |
| complete | (x − 2)² = 8y − 8 |
| factor | (x − 2)² = 8(y − 1) |
| read | vertex (2, 1), c = 2 |
| result | focus (2, 3), directrix y = −1, latus rectum 8 |

### Case 6: a real dish

A dish is 8 m wide and 1 m deep. Where is the receiver?

| Step | Working |
|---|---|
| vertex at origin | x² = 4cy |
| rim point | (4, 1) |
| solve | 16 = 4c, so c = 4 |
| answer | 4 m above the bottom |

## Try it

1. Find the circle with centre (−1, 4) and radius 3.
2. Find the focus and directrix of `x² = 12y`.
3. Which way does `(y − 1)² = −8x` open?

> [!more] Answers
> 1. `(x + 1)² + (y − 4)² = 9`. 2. c = 3, focus (0, 3), directrix y = −3. 3. Left.

## Quick recap

| Curve | Rule | Key numbers |
|---|---|---|
| Circle | fixed distance from centre | h, k, r |
| Parabola | focus distance = directrix distance | h, k, c |
