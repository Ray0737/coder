---
title: Harmonic motion
summary: Back and forth motion pulled toward the middle, read as the shadow of a circle.
---

> [!aha] Shine a light on a spinning peg. Its shadow moves in simple harmonic motion.

## Oscillation words

| Word | Symbol | Meaning | Unit |
|---|---|---|---|
| equilibrium | x = 0 | the rest position | |
| displacement | x | distance from rest, with sign | m |
| amplitude | A | largest displacement | m |
| period | T | time for one full cycle | s |
| frequency | f | cycles each second | Hz |
| angular frequency | ω | radians each second | rad/s |

```math
f = 1/T        ω = 2πf = 2π/T
```

| One full cycle | Path |
|---|---|
| start at +A | +A, 0, −A, 0, back to +A |
| distance covered | 4A |
| displacement after it | 0 |

## What makes it "simple harmonic"

```math
a = −ω² x
```

| Part | Meaning |
|---|---|
| minus sign | acceleration points back to the middle |
| proportional to x | twice as far, twice the pull |

## The shadow of a circle

```widget
shmshadow
```

| Circle | Shadow |
|---|---|
| radius | amplitude A |
| angular speed | angular frequency ω |
| time for one turn | period T |
| angle θ = ωt + φ | phase |

## The three equations

```math
x = A sin(ωt + φ)
v = ωA cos(ωt + φ)
a = −ω²A sin(ωt + φ)
```

| Without time | Formula |
|---|---|
| speed at displacement x | `v = ω √(A² − x²)` |
| acceleration | `a = −ω² x` |

## Where is it fastest

| Position | Speed | Acceleration size |
|---|---|---|
| middle, x = 0 | maximum ωA | 0 |
| ends, x = ±A | 0 | maximum ω²A |
| x = ±A/2 | about 0.87 ωA | ω²A/2 |

## Graphs

```widget
shmgraphs
```

| Graph | Leads x by |
|---|---|
| v | a quarter cycle (90°) |
| a | half a cycle (180°) |

| On a graph | Read |
|---|---|
| height of x-t | amplitude |
| gap between two crests | period |
| slope of x-t | velocity |
| slope of v-t | acceleration |

## Phase

| φ | At t = 0 the object is |
|---|---|
| 0 | at the middle, moving positive |
| π/2 | at +A, at rest |
| π | at the middle, moving negative |
| 3π/2 | at −A, at rest |

## All the example cases

### Case 1: counting

An object makes 30 swings in 60 s.

| T | f | ω |
|---|---|---|
| 2 s | 0.5 Hz | π rad/s |

### Case 2: read the equation

`x = 0.2 sin(4πt)` in metres.

| A | ω | f | T |
|---|---|---|---|
| 0.2 m | 4π | 2 Hz | 0.5 s |

### Case 3: maximum values

For `x = 0.2 sin(4πt)`:

| Max speed | Max acceleration |
|---|---|
| 0.8π ≈ 2.5 m/s | 3.2π² ≈ 31.6 m/s² |

### Case 4: value at a time

`x = 10 sin(πt/6)` cm at t = 1 s.

| Working | x |
|---|---|
| 10 sin 30° | 5 cm |

### Case 5: speed at a place

A = 5 cm, ω = 4 rad/s.

| x | Speed |
|---|---|
| 0 | 20 cm/s |
| 3 cm | 16 cm/s |
| 4 cm | 12 cm/s |
| 5 cm | 0 |

### Case 6: find A and ω from maxima

v max = 2 m/s and a max = 8 m/s².

| Working | Answer |
|---|---|
| ω = a max / v max | 4 rad/s |
| A = v max / ω | 0.5 m |

### Case 7: time between positions

Start at the middle, period 12 s.

| To reach | Time |
|---|---|
| +A | 3 s |
| +A/2 | 1 s |
| back to middle | 6 s |
| −A | 9 s |

> [!warn] Half the distance does **not** take half the time. It is faster near the middle.

### Case 8: write the equation

A = 0.1 m, T = 2 s, starts at +A.

| Equation |
|---|
| `x = 0.1 sin(πt + π/2)`, the same as `0.1 cos(πt)` |

## In Python

```python
import math

A, w = 0.2, 4 * math.pi
for i in range(5):
    t = i / 8                              # steps of 0.125 s
    print(t, round(A * math.sin(w * t), 3))
```

## Try it

1. f = 5 Hz. Find T and ω.
2. A = 0.1 m, ω = 10 rad/s. Find the maximum speed.
3. Where is the acceleration zero?

> [!more] Answers
> 1. 0.2 s and 10π rad/s. 2. 1 m/s. 3. At the equilibrium position.

## Quick recap

| Idea | Picture | Note |
|---|---|---|
| SHM | circle's shadow | a = −ω²x |
| middle | fastest | no acceleration |
| ends | stopped | biggest pull |
| phase | where you start | shifts the wave |
