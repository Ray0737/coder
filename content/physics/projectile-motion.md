---
title: Projectile motion
summary: One curved path is two simple motions happening at the same time.
---

> [!aha] Sideways and up-down do not talk to each other. A bullet fired flat and a bullet dropped from the same height land together (ignoring air).

## Two motions in one

| | Horizontal (x) | Vertical (y) |
|---|---|---|
| Acceleration | 0 | −g |
| Starting velocity | `u cos θ` | `u sin θ` |
| Velocity at time t | `u cos θ` | `u sin θ − gt` |
| Position at time t | `(u cos θ)t` | `(u sin θ)t − ½gt²` |
| Shared | time t | time t |

```widget
projectile
```

## Shortcut formulas

Only when it lands at the **same height** it started.

| Quantity | Formula |
|---|---|
| Time in the air | `T = 2u sin θ / g` |
| Greatest height | `H = u² sin² θ / 2g` |
| Range | `R = u² sin 2θ / g` |

| Angle | What happens (same speed) |
|---|---|
| 45° | longest range |
| 30° and 60° | same range, different height and time |
| 90° | straight up, range 0 |

## At the highest point

| Quantity | Value |
|---|---|
| vertical velocity | 0 |
| horizontal velocity | u cos θ |
| acceleration | g downward |

## Launched flat from a height

### Worked example

A ball rolls off a 20 m cliff at 15 m/s (g = 10).

| Step | Working | Answer |
|---|---|---|
| time (from y) | 20 = 5t² | 2 s |
| distance (from x) | 15 × 2 | 30 m |
| vertical speed at landing | 10 × 2 | 20 m/s |
| total speed | √(15² + 20²) | 25 m/s |

> [!tip] Make a two-column table, x and y. Find t from whichever column has enough information, then carry it across.

## Drawing the split

At any instant the velocity is an arrow along the path. Break it into a sideways piece that never changes and an up-down piece that gravity changes by 10 m/s every second. The path looks curved only because one piece keeps changing while the other does not.

## All the example cases

All use g = 10.

### Case 1: ground to ground, u = 50 m/s at 37°

ux = 40, uy = 30.

| Find | Working | Answer |
|---|---|---|
| time to top | 30/10 | 3 s |
| total time | 2 × 3 | 6 s |
| greatest height | 900/20 | 45 m |
| range | 40 × 6 | 240 m |

### Case 2: velocity at a moment

Same launch, t = 1 s and t = 5 s.

| t | vx | vy | speed |
|---|---|---|---|
| 1 s | 40 | +20 | √2000 ≈ 44.7 |
| 3 s | 40 | 0 | 40 |
| 5 s | 40 | −20 | √2000 ≈ 44.7 |

### Case 3: flat launch from 45 m at 10 m/s

| Find | Working | Answer |
|---|---|---|
| time | 45 = 5t² | 3 s |
| distance out | 10 × 3 | 30 m |
| vy at landing | 30 | 30 m/s |

### Case 4: launched upward from a cliff

From 40 m high, ux = 15, uy = +10.

| Step | Working |
|---|---|
| ground | −40 = 10t − 5t² |
| solve | (t − 4)(t + 2) = 0 |
| time | 4 s |
| distance out | 15 × 4 = 60 m |
| greatest height above ground | 40 + 5 = 45 m |

### Case 5: launched downward

From 25 m, ux = 8, uy = 20 downward.

| Step | Working |
|---|---|
| down positive | 25 = 20t + 5t² |
| solve | (t − 1)(t + 5) = 0 |
| answer | 1 s, 8 m out |

### Case 6: will it clear a wall?

ux = 20, uy = 20, wall 15 m high, 20 m away.

| Step | Working |
|---|---|
| time to wall | 20/20 = 1 s |
| height then | 20 − 5 = 15 m |
| verdict | just touches the top |

### Case 7: find the launch speed

At 45° the range is 90 m.

| Working | Answer |
|---|---|
| 90 = u² × 1 / 10 | u = 30 m/s |

## Try it

1. u = 20 m/s at 30° (g = 10). Find T.
2. For the same launch, find H.
3. Which angle gives the same range as 20°?

> [!more] Answers
> 1. 2 s. 2. 5 m. 3. 70°.

## Quick recap

| Idea | Rule |
|---|---|
| x motion | steady speed |
| y motion | free fall |
| Link | the same clock |
| Best range | 45° on flat ground |
