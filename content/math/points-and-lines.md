---
title: Points and lines
summary: Measure distance, find middle points, and describe any straight line with an equation.
---

> [!aha] Almost every formula here is a right-angled triangle in disguise: a step across (Δx) and a step up (Δy).

## It is all just walking

Say you walk **3 steps right** and then **4 steps up**. You could also have cut straight across on the diagonal. Pythagoras tells you how long that straight cut is. In vector language the walk is the arrow (3, 4), and its length is 5.

```widget
walk
```

```math
length = √(right² + up²)
```

Most of analytic geometry is this one picture. Subtract two points to get "how far right" and "how far up", then ask about the diagonal.

## Points on a plane

A point `(x, y)` is like a seat number: how far across, then how far up.

```widget
distance
```

| Want | Formula |
|---|---|
| Distance PQ | `d = √((x₂ − x₁)² + (y₂ − y₁)²)` |
| Midpoint | `M = ((x₁ + x₂)/2, (y₁ + y₂)/2)` |
| Point dividing PQ in ratio m : n | `((nx₁ + mx₂)/(m + n), (ny₁ + my₂)/(m + n))` |
| Centre of a triangle (centroid) | `((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3)` |

### Worked example

For P(1, 1) and Q(7, 4):

| Quantity | Working | Result |
|---|---|---|
| Δx, Δy | 7 − 1, 4 − 1 | 6, 3 |
| Distance | √(36 + 9) | √45 = 3√5 |
| Midpoint | (8/2, 5/2) | (4, 2.5) |
| Slope | 3/6 | 1/2 |

## Slope

Slope is the steepness of a road: how much you climb for each step forward.

```math
m = (y₂ − y₁) / (x₂ − x₁) = tan θ
```

| Slope | The line |
|---|---|
| m > 0 | goes up to the right |
| m < 0 | goes down to the right |
| m = 0 | flat |
| undefined | vertical, x = a |

```widget
slopeline
```

## Equations of a line

| Form | Equation | Use when you know |
|---|---|---|
| Slope and intercept | `y = mx + c` | slope and y-intercept |
| Point and slope | `y − y₁ = m(x − x₁)` | one point and slope |
| Intercepts | `x/a + y/b = 1` | both intercepts |
| General | `Ax + By + C = 0` | slope is −A/B |

## Two lines

| Relationship | Condition | Meet? |
|---|---|---|
| Parallel | `m₁ = m₂`, different intercept | never |
| Same line | `m₁ = m₂`, same intercept | everywhere |
| Perpendicular | `m₁ × m₂ = −1` | once, at 90° |
| Other | `m₁ ≠ m₂` | once |

## Distances to a line

| From | Formula |
|---|---|
| Point (x₀, y₀) to `Ax + By + C = 0` | `d = abs(Ax₀ + By₀ + C) / √(A² + B²)` |
| Between `Ax + By + C₁ = 0` and `Ax + By + C₂ = 0` | `d = abs(C₁ − C₂) / √(A² + B²)` |

## Where the formulas come from

Take two points and drop a horizontal and a vertical line to make a right-angled triangle. The horizontal side is `x₂ − x₁` and the vertical side is `y₂ − y₁`. Pythagoras gives the distance, dividing the sides gives the slope, and taking half of each side gives the midpoint. If you forget a formula, draw that triangle.

## All the example cases

### Case 1: distance and midpoint

| Points | Distance | Midpoint |
|---|---|---|
| (0, 0), (3, 4) | 5 | (1.5, 2) |
| (−2, 1), (4, 9) | 10 | (1, 5) |
| (5, 2), (5, −6) | 8 | (5, −2) |
| (−3, 7), (9, 7) | 12 | (3, 7) |

### Case 2: working backwards from a midpoint

M(3, −1) is the midpoint of A(1, 4) and B. Find B.

| Coordinate | Equation | Value |
|---|---|---|
| x | (1 + x)/2 = 3 | 5 |
| y | (4 + y)/2 = −1 | −6 |

### Case 3: dividing in a ratio

From P(1, 2) to Q(10, 14).

| Ratio PR : RQ | R |
|---|---|
| 1 : 1 | (5.5, 8) |
| 1 : 2 | (4, 6) |
| 2 : 1 | (7, 10) |
| 3 : 1 | (7.75, 11) |

### Case 4: building a line from different clues

| Clue | Working | Line |
|---|---|---|
| slope 3, through (0, −2) | y = mx + c | y = 3x − 2 |
| slope −2, through (1, 5) | y − 5 = −2(x − 1) | y = −2x + 7 |
| through (1, 2) and (3, 8) | m = 3 | y = 3x − 1 |
| x-intercept 4, y-intercept 3 | x/4 + y/3 = 1 | 3x + 4y = 12 |
| parallel to y = 5x, through (2, 1) | m = 5 | y = 5x − 9 |
| perpendicular to y = 5x, through (5, 1) | m = −1/5 | y = −x/5 + 2 |
| horizontal through (2, 7) | m = 0 | y = 7 |
| vertical through (2, 7) | undefined m | x = 2 |

### Case 5: how two lines meet

| Pair | Result |
|---|---|
| y = x + 1 and y = −x + 5 | meet at (2, 3) |
| y = 2x + 1 and y = 2x − 4 | parallel |
| x + y = 2 and 2x + 2y = 4 | same line |
| y = 3x and y = −x/3 | meet at 90° |

### Case 6: distances and areas

| Question | Working | Answer |
|---|---|---|
| (2, 3) to 4x − 3y + 6 = 0 | abs(8 − 9 + 6)/5 | 1 |
| between 3x + 4y = 2 and 3x + 4y = 12 | 10/5 | 2 |
| area of (0,0), (6,0), (2,4) | ½ × 6 × 4 | 12 |
| are (1,1), (2,3), (4,7) on one line? | both slopes are 2 | yes |

## Try it

1. Find the line through (2, 3) perpendicular to `y = 2x + 1`.
2. How far is (0, 0) from `3x + 4y − 10 = 0`?
3. Find the midpoint of (−2, 5) and (6, −1).

> [!more] Answers
> 1. `y − 3 = −½(x − 2)`, so `x + 2y − 8 = 0`. 2. 10/5 = 2. 3. (2, 2).

## Quick recap

| Idea | Picture | Formula |
|---|---|---|
| Distance | the long side of a triangle | Pythagoras |
| Midpoint | the average seat | average x and y |
| Slope | road steepness | rise over run |
| Perpendicular | a plus sign | slopes multiply to −1 |
