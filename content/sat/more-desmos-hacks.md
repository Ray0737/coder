---
title: More Desmos hacks
summary: Equivalent expressions, statistics, circles, constants and quick checks.
---

> [!aha] If two expressions are equal, their graphs sit on top of each other.

### Example 1: equivalent expression

**Question:** Which equals (2x + 3)(x − 5)? 2x² − 7x − 15 or 2x² + 7x − 15

```widget
dz-equal
```

| Step | Working |
|---|---|
| Type | `y=(2x+3)(x-5)` |
| Do | add each choice as a new line |
| Look at | the one that overlaps; check `f(2)` too |
| Answer | **2x² − 7x − 15** |

### Example 2: match a constant

**Question:** (x + 3)(x + a) = x² + 7x + 12 for all x. Find a.

```widget
dz-match
```

| Step | Working |
|---|---|
| Type | `f(x)=x^2+7x+12` ▸ `g(x)=(x+3)(x+a)` ▸ `g(1)~f(1)` |
| Answer | **a = 4** |

### Example 3: statistics

**Question:** Data 6, 7, 8, 9, 10. Mean, median and standard deviation?

```widget
dz-stats
```

| Step | Working |
|---|---|
| Type | `d=[6,7,8,9,10]` |
| Then | `mean(d)` ▸ `median(d)` ▸ `stdevp(d)` |
| Answer | **8, 8, 1.414** |
| Note | `stdev` is the sample version (1.581) |

### Example 4: circle

**Question:** Center and radius of x² + y² − 6x + 4y − 12 = 0?

```widget
dz-circle
```

| Step | Working |
|---|---|
| Type | `x^2+y^2-6x+4y-12=0` |
| Look at | left edge x = −2, right edge x = 8, top y = 3, bottom y = −7 |
| Work | center = middle, radius = half the width |
| Answer | **(3, −2), r = 5** |

### Example 5: percent chain

**Question:** 800 rises 25% then falls 25%.

```widget
dz-percent
```

| Step | Working |
|---|---|
| Type | `800(1.25)(0.75)` |
| Answer | **750** |

### Example 6: check a solution

**Question:** Is x = 5 a solution of 4^(x+1) = 8^(x−1)?

```widget
dz-check
```

| Step | Working |
|---|---|
| Type | `4^(5+1)` ▸ `8^(5-1)` |
| Look at | both give 4096 |
| Answer | **yes** |

### Example 7: circle in standard form

**Question:** Center and radius of (x − 2)² + (y − 3)² = 16?

```widget
dz-circle2
```

| Step | Working |
|---|---|
| Type | `(x-2)^2+(y-3)^2=16` ▸ `(2,3)` |
| Look at | the point sits in the middle; edge is 4 away |
| Answer | **(2, 3), r = 4** |

### Example 8: roots and powers

**Question:** Value of 4^(1/2), 54^(1/3) and ∣3(−4) − 6∣?

```widget
dz-roots
```

| Step | Working |
|---|---|
| Type | `4^(1/2)` ▸ `54^(1/3)` ▸ `abs(3(-4)-6)` |
| Answer | **2, 3.78, 18** |

### Example 9: infinitely many solutions, seen

**Question:** Is (−4u/5 + 2/5, u) a solution of 5x + 4y = 2 and 20x + 16y = 8 for every u?

```widget
dz-infinite
```

| Step | Working |
|---|---|
| Type | both equations ▸ `(-4u/5+2/5,u)` ▸ add slider u |
| Look at | drag u: the point never leaves the line |
| Answer | **yes, infinitely many** |

### Example 10: turn the unknown into y (Donut God trick)

**Question:** 1/(kx) = x/80 + 1/(2k) has exactly one solution. Find k.

```widget
dz-unknown-y
```

| Step | Working |
|---|---|
| Do | write y wherever k is |
| Type | `1/(yx)=x/80+1/(2y)` |
| Look at | a flat line y = k crossing once: the lowest dot (4, −5) |
| Why | crossings of y = k count the solutions |
| Answer | **k = −5** |

## When not to graph

| Question | Faster |
|---|---|
| 2x = 10 | in your head |
| answer in terms of letters | algebra, or try numbers |
| meaning of a number in a story | read the units |
| geometry proof | draw and use facts |

## Cheat sheet

| Goal | Type |
|---|---|
| solve a system | `y=...` ▸ `y=...` |
| solve for x | `3x+5=20` |
| unknown constant | slider, or `f(5)~32` |
| equation from data | `y1~mx1+b` |
| statistics | `mean([..])` |
| test choices | table with `f(x1)` |
| plot all choices | `y=[-1,0,2,4]x-3` |
| true for all x | `x1=random(67)` ▸ `~` |
| two ratios | `[3r,15r/k]~[21,14]` |
| system in x, y, z | `[a+b+c,...]~[6,...]` |
| unknown with one solution | write it as `y` |
