---
title: Inclined planes
summary: Tilt your axes along the slope and a hard picture becomes two easy lines.
---

> [!aha] Turn your axes to match the slope. Then only gravity needs to be split.

## Splitting the weight

```widget
incline
```

| Part of mg | Size | Job |
|---|---|---|
| along the slope | `mg sin θ` | pulls the box down the slope |
| into the slope | `mg cos θ` | presses the surfaces together |

> [!tip] Check with θ = 0: a flat floor has no pull along it, and sin 0 = 0. So sine goes along the slope.

## The cases

| Situation | Equation along the slope | Acceleration |
|---|---|---|
| smooth, sliding | mg sin θ = ma | g sin θ |
| rough, sliding down | mg sin θ − μk mg cos θ = ma | g(sin θ − μk cos θ) |
| rough, sliding up | −mg sin θ − μk mg cos θ = ma | −g(sin θ + μk cos θ) |
| at rest | f = mg sin θ | 0 |
| about to slip | mg sin θ = μs mg cos θ | tan θ = μs |

> [!aha] Mass cancels. A heavy box and a light box on the same slope slide with the same acceleration.

## Useful angles

| θ | sin θ | cos θ | tan θ |
|---|---|---|---|
| 30° | 0.50 | 0.87 | 0.58 |
| 37° | 0.60 | 0.80 | 0.75 |
| 45° | 0.71 | 0.71 | 1.00 |
| 53° | 0.80 | 0.60 | 1.33 |
| 60° | 0.87 | 0.50 | 1.73 |

### Worked example

A 5 kg box slides down a 37° slope with μk = 0.25 (g = 10).

| Find | Working | Answer |
|---|---|---|
| N | 50 × 0.8 | 40 N |
| f | 0.25 × 40 | 10 N |
| pull down slope | 50 × 0.6 | 30 N |
| a | (30 − 10) / 5 | 4 m/s² |

## Which way does friction point?

Friction opposes **sliding**, not any particular force. First decide which way the object moves, or would move without friction. Friction goes the other way.

| Situation | Friction points |
|---|---|
| sliding down | up the slope |
| sliding up | down the slope |
| resting, nothing else pushing | up the slope |
| held by a strong pull up the slope, about to go up | down the slope |

## All the example cases

All use a 4 kg box, θ = 37°, g = 10. So mg sin θ = 24 N and mg cos θ = 32 N.

### Case 1: smooth, released

| Working | Answer |
|---|---|
| a = 24/4 | 6 m/s² down |

### Case 2: rough, slides down, μk = 0.5

| Working | Answer |
|---|---|
| (24 − 16)/4 | 2 m/s² down |

### Case 3: rough and stays put, μs = 0.8

| Check | Result |
|---|---|
| most friction available | 0.8 × 32 = 25.6 N |
| needed | 24 N |
| verdict | stays, friction is 24 N |

### Case 4: kicked up the slope, μk = 0.5

| Working | Answer |
|---|---|
| −(24 + 16)/4 | −10 m/s² |
| from 10 m/s, distance up | 100/20 = 5 m |
| coming back down | 2 m/s² |

It climbs and returns with different accelerations, because friction flips.

### Case 5: pushed up at steady speed, smooth

| Force along slope | Value |
|---|---|
| needed | 24 N |

### Case 6: pushed up with 60 N, μk = 0.5

| Working | Answer |
|---|---|
| (60 − 24 − 16)/4 | 5 m/s² up |

### Case 7: horizontal push P holds it still, smooth

| Axis | Equation |
|---|---|
| along slope | P cos θ = mg sin θ |
| result | P = mg tan θ = 30 N |
| normal | mg cos θ + P sin θ = 32 + 18 = 50 N |

## Try it

1. Smooth 30° slope. Find a.
2. A box just starts to slip at 45°. Find μs.
3. For the worked example, find the speed after sliding 8 m from rest.

> [!more] Answers
> 1. 5 m/s². 2. 1. 3. v² = 2 × 4 × 8 = 64, so 8 m/s.

## Quick recap

| Idea | Rule |
|---|---|
| Along slope | mg sin θ |
| Into slope | mg cos θ |
| Normal force | mg cos θ, if nothing else pushes |
| Slip angle | tan θ = μs |
