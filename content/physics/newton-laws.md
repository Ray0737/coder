---
title: Newton laws
summary: Three rules that connect force and motion, and a drawing that stops you missing a force.
---

> [!aha] Force is not needed to keep moving. Force is needed to **change** motion.

## The three laws

| Law | Says | Everyday picture |
|---|---|---|
| First (inertia) | no net force, no change in velocity | you lurch forward when a bus brakes |
| Second | `ΣF = ma` | an empty cart speeds up easier than a full one |
| Third | forces come in equal, opposite pairs | you push the pool wall and it pushes you |

> [!warn] A third-law pair acts on **two different objects**, so it never cancels. Weight and the normal force on a book are not a pair.

## Free body diagram

Draw one object alone and every force acting **on** it.

```widget
fbd
```

| Force | Symbol | Direction | Size |
|---|---|---|---|
| Weight | W | straight down | mg |
| Normal | N | at 90° from the surface | whatever is needed |
| Tension | T | along the rope, pulling | from the equations |
| Friction | f | along surface, against sliding | μN |
| Applied | F | as given | as given |

| Step | Do |
|---|---|
| 1 | choose one object |
| 2 | draw all forces on it |
| 3 | choose axes, usually along the motion |
| 4 | write `ΣF = ma` for each axis |

## Friction

| Type | When | Size |
|---|---|---|
| Static | not yet moving | f ≤ μs N |
| Kinetic | sliding | f = μk N |

Usually μs > μk, which is why starting to push a heavy box is the hardest part.

### Worked example

A 10 kg box is pushed with 50 N on a floor with μk = 0.3 (g = 10).

| Find | Working | Answer |
|---|---|---|
| N | N = mg | 100 N |
| f | 0.3 × 100 | 30 N |
| net force | 50 − 30 | 20 N |
| a | 20 / 10 | 2 m/s² |

## Lifts

| Lift motion | Scale reading N |
|---|---|
| steady or at rest | mg |
| accelerating up | m(g + a) |
| accelerating down | m(g − a) |
| cable cut | 0 |

## Net force, not any single force

The `F` in `ΣF = ma` means everything added up with direction. Two huge forces that cancel produce no acceleration at all. So always ask "what is left over?" before dividing by mass.

| Net force | Motion |
|---|---|
| zero, object still | stays still |
| zero, object moving | same speed, same line |
| along the motion | speeds up |
| against the motion | slows down |
| sideways | changes direction |

## All the example cases

All use g = 10.

### Case 1: flat floor, smooth

4 kg pushed with 12 N.

| Working | Answer |
|---|---|
| a = 12/4 | 3 m/s² |

### Case 2: two forces, opposite

30 N right, 18 N left, 6 kg.

| Working | Answer |
|---|---|
| (30 − 18)/6 | 2 m/s² right |

### Case 3: will it even move?

10 kg box, μs = 0.5, μk = 0.4.

| Push | Compare with 50 N | Friction | a |
|---|---|---|---|
| 20 N | smaller | 20 N | 0 |
| 50 N | equal | 50 N, about to slip | 0 |
| 60 N | larger | drops to 40 N | 2 m/s² |

Static friction only pushes back as hard as it needs to.

### Case 4: pulling at an angle

5 kg, rope pulls 25 N at 37° above the floor, μk = 0.2.

| Step | Working | Value |
|---|---|---|
| horizontal pull | 25 × 0.8 | 20 N |
| vertical pull | 25 × 0.6 | 15 N |
| normal | 50 − 15 | 35 N |
| friction | 0.2 × 35 | 7 N |
| a | (20 − 7)/5 | 2.6 m/s² |

### Case 5: two boxes pushed together

2 kg and 3 kg, smooth floor, 20 N on the 2 kg box.

| Step | Working | Value |
|---|---|---|
| whole system | 20/5 | 4 m/s² |
| force on the 3 kg box | 3 × 4 | 12 N |

### Case 6: two boxes joined by a string

4 kg and 6 kg, smooth floor, 30 N pulls the 6 kg box, string pulls the 4 kg box.

| Step | Working | Value |
|---|---|---|
| a | 30/10 | 3 m/s² |
| tension | 4 × 3 | 12 N |

### Case 7: pulley with two hanging masses

3 kg and 2 kg over a smooth pulley.

| Step | Working | Value |
|---|---|---|
| a | (30 − 20)/5 | 2 m/s² |
| tension | 20 + 2×2 | 24 N |

### Case 8: one on the table, one hanging

3 kg on a smooth table, 2 kg hanging.

| Step | Working | Value |
|---|---|---|
| a | 20/5 | 4 m/s² |
| tension | 3 × 4 | 12 N |

### Case 9: lift, with a 50 kg rider

| Motion | N |
|---|---|
| at rest | 500 N |
| going up at steady speed | 500 N |
| a = 2 upward | 600 N |
| a = 2 downward | 400 N |
| going up but slowing at 2 | 400 N |
| free fall | 0 |

## Try it

1. What net force gives 4 kg an acceleration of 3 m/s²?
2. A 60 kg person is in a lift accelerating up at 2 m/s². What does the scale read?
3. Name the third-law partner of the Earth pulling you down.

> [!more] Answers
> 1. 12 N. 2. 60 × 12 = 720 N. 3. You pulling the Earth up.

## Quick recap

| Law | Short version |
|---|---|
| First | objects keep doing what they do |
| Second | `ΣF = ma` |
| Third | every push is a two-way push |
