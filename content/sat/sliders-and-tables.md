---
title: Sliders and tables
summary: Find an unknown constant by dragging, and test all choices at once.
---

> [!aha] Unknown constant? Make it a slider and watch the picture do what the question says.

> [!compare] Like tuning a radio: turn the knob until the sound is clear.

## Sliders

Type an equation with a letter other than x and y, then press "add slider". Click the end numbers to change the range and step.

### Example 1: parallel lines

**Question:** 3x + 2y = 8 and 6x + ky = 5 have no solution. Find k.

```widget
dz-parallel
```

| Step | Working |
|---|---|
| Type | `3x+2y=8` ▸ `6x+ky=5` |
| Do | add slider k, drag |
| Look at | lines never meet |
| Answer | **k = 4** |

### Example 2: exactly one solution

**Question:** x² − 4x + c = 0 has exactly one solution. Find c.

```widget
dz-onesol
```

| Step | Working |
|---|---|
| Type | `y=x^2-4x+c` |
| Do | drag c |
| Look at | the curve only touches the x-axis |
| Answer | **c = 4** |

### Example 3: same line

**Question:** How many solutions: 5x + 4y = 2 and 20x + 16y = 8?

```widget
dz-sameline
```

| Step | Working |
|---|---|
| Type | `5x+4y=2` ▸ `20x+16y=8` |
| Look at | only one line is visible; turn one off to check |
| Answer | **infinitely many** |

## Tables: test the choices

### Example 4: back-solve

**Question:** Which value solves 2^x + x = 11? 2, 3, 4 or 5

```widget
dz-backsolve
```

| Step | Working |
|---|---|
| Type | `f(x)=2^x+x`, then a table with columns `x1` and `f(x1)` |
| Do | put 2, 3, 4, 5 in x1 |
| Look at | the row that gives 11 |
| Answer | **3** |

> [!tip] Dragging not exact? Click the slider value and type the choice numbers one by one.

## Lists: all choices at once

### Example 5: plot every choice

**Question:** y = kx − 3 passes through (2, 1). k = −1, 0, 2 or 4?

```widget
dz-list
```

| Step | Working |
|---|---|
| Type | `y=[-1,0,2,4]x-3` ▸ `(2,1)` |
| Look at | the line that goes through the point |
| Answer | **k = 2** |

### Example 6: no solution, messy numbers

**Question:** 90x − 120y = 90y + 45 and py = 1/6 − 12x have no solution. Find p.

```widget
dz-nosol
```

| Step | Working |
|---|---|
| Type | both equations as written ▸ add slider p |
| Do | set the slider range to −40 to −10 and drag |
| Look at | the lines turn parallel |
| Why | slopes: 3/7 = −12/p |
| Answer | **p = −28** |

## Try it

1. x² + 6x + c = 0 has one solution. c = ?
2. y = 2x + b passes through (3, 10). b = ?

> [!more] Answers
> 1. 9. 2. 4.
