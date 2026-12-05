---
title: Kinematics
summary: Describe motion with five quantities, and find any of them when you know three.
---

> [!aha] Five letters, s u v a t. With constant acceleration, knowing any three unlocks the other two.

## Scalars and vectors

Saying "walk 100 m" is not enough to find your friend. You also need a direction.

| Scalar (size only) | Vector (size and direction) |
|---|---|
| distance | displacement |
| speed | velocity |
| time, mass, energy | acceleration, force, momentum |

### One walk, two answers

Walk 3 m east, then 4 m north, in 5 s.

| Quantity | Value |
|---|---|
| Distance | 7 m |
| Displacement | 5 m, north of east |
| Average speed | 7/5 = 1.4 m/s |
| Average velocity | 5/5 = 1.0 m/s |

## The five letters

| Letter | Quantity | Unit |
|---|---|---|
| s | displacement | m |
| u | starting velocity | m/s |
| v | final velocity | m/s |
| a | acceleration | m/s² |
| t | time | s |

## SUVAT equations

| Equation | Missing letter |
|---|---|
| `v = u + at` | s |
| `s = (u + v)t / 2` | a |
| `s = ut + ½at²` | v |
| `s = vt − ½at²` | u |
| `v² = u² + 2as` | t |

> [!tip] Pick the equation that is missing the letter you neither know nor want.

### Worked example

A car starts at 10 m/s and speeds up at 2 m/s² for 5 s.

| Find | Equation | Working | Answer |
|---|---|---|---|
| v | v = u + at | 10 + 2 × 5 | 20 m/s |
| s | s = ut + ½at² | 50 + 25 | 75 m |

> [!warn] SUVAT works only when acceleration is **constant**. Choose a positive direction first and give every vector a sign.

## Units

| Change | Do | Example |
|---|---|---|
| km/h to m/s | divide by 3.6 | 72 km/h = 20 m/s |
| m/s to km/h | multiply by 3.6 | 15 m/s = 54 km/h |

## A method that always works

Physics problems hide their numbers inside sentences. Translate the sentence first, calculate second.

| Phrase | Means |
|---|---|
| starts from rest | u = 0 |
| comes to a stop | v = 0 |
| slows down, brakes | a is opposite to the motion |
| constant velocity | a = 0 |
| dropped | u = 0, a = g |
| at the highest point | v = 0 |
| returns to the start | s = 0 |

| Step | Do |
|---|---|
| 1 | draw the object and pick a positive direction |
| 2 | list s, u, v, a, t and fill in what you know |
| 3 | circle the one you want |
| 4 | choose the equation, solve, check the sign and unit |

## All the example cases

All use a straight line with constant acceleration.

### Case 1: find v (no s)

u = 4 m/s, a = 3 m/s², t = 5 s

| Working | Answer |
|---|---|
| v = 4 + 3 × 5 | 19 m/s |

### Case 2: find s (no v)

u = 6 m/s, a = 2 m/s², t = 4 s

| Working | Answer |
|---|---|
| s = 6×4 + ½×2×16 = 24 + 16 | 40 m |

### Case 3: find s (no a)

u = 10 m/s, v = 22 m/s, t = 3 s

| Working | Answer |
|---|---|
| s = (10 + 22)/2 × 3 | 48 m |

### Case 4: find a (no t)

u = 5 m/s, v = 15 m/s, s = 50 m

| Working | Answer |
|---|---|
| 225 = 25 + 100a | a = 2 m/s² |

### Case 5: find t from a quadratic

u = 5 m/s, a = 2 m/s², s = 24 m

| Working | Answer |
|---|---|
| 24 = 5t + t² gives (t − 3)(t + 8) = 0 | t = 3 s (reject −8) |

### Case 6: braking with thinking time

A car at 20 m/s, driver reacts after 0.5 s, then brakes at −5 m/s².

| Part | Working | Distance |
|---|---|---|
| reaction | 20 × 0.5 | 10 m |
| braking | 0 = 400 − 10s | 40 m |
| total | 10 + 40 | 50 m |

Double the speed and the thinking distance doubles, but the braking distance becomes **four** times.

### Case 7: turns around

u = +12 m/s, a = −4 m/s², t = 5 s

| Quantity | Working | Answer |
|---|---|---|
| final velocity | 12 − 20 | −8 m/s |
| displacement | 60 − 50 | +10 m |
| turns at | 0 = 12 − 4t | t = 3 s |
| forward distance | 144/8 | 18 m |
| backward distance | 18 − 10 | 8 m |
| total distance | 18 + 8 | 26 m |

### Case 8: one object chasing another

A runs at a steady 6 m/s. B starts from rest beside A with a = 2 m/s². When does B catch up?

| Step | Working |
|---|---|
| A | s = 6t |
| B | s = t² |
| equal | t² = 6t, so t = 6 s |
| where | 36 m, with B at 12 m/s |

## Try it

1. A bike goes from rest to 12 m/s in 4 s. Find a.
2. A car at 20 m/s brakes at 5 m/s². How far before it stops?
3. Run once round a 400 m track. What is your displacement?

> [!more] Answers
> 1. 3 m/s². 2. 0 = 400 − 10s, so 40 m. 3. Zero.

## Quick recap

| Idea | Picture | Note |
|---|---|---|
| Displacement | the arrow from start to end | has direction |
| Acceleration | how fast the speedometer changes | negative means opposite your positive direction |
| SUVAT | a five-piece puzzle | know 3, find 2 |
