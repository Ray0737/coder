---
title: Graphs and free fall
summary: Read a story from a graph, then let gravity supply the acceleration.
---

> [!aha] On a graph, **slope** takes you down the chain (position to velocity to acceleration) and **area** brings you back up.

## Reading motion graphs

| Graph | Slope gives | Area gives |
|---|---|---|
| position-time (s-t) | velocity | nothing useful |
| velocity-time (v-t) | acceleration | displacement |
| acceleration-time (a-t) | nothing needed | change in velocity |

```widget
vtgraph
```

## Shapes and meanings

| Motion | s-t graph | v-t graph | a-t graph |
|---|---|---|---|
| at rest | flat line | zero | zero |
| constant velocity | straight slope | flat line | zero |
| speeding up | curve getting steeper | straight slope up | flat, positive |
| slowing down | curve getting flatter | straight slope down | flat, negative |

> [!warn] Area **below** the time axis on a v-t graph is movement backwards. Subtract it for displacement, add it for distance.

## Free fall

Without air, a feather and a hammer hit the ground together. Everything falls with the same acceleration, g ≈ 9.8 m/s² (often rounded to 10).

```widget
freefall
```

| Time (s) | Speed (m/s) | Fallen (m) |
|---|---|---|
| 0 | 0 | 0 |
| 1 | 10 | 5 |
| 2 | 20 | 20 |
| 3 | 30 | 45 |
| 4 | 40 | 80 |

## Thrown straight up

Take up as positive, so a = −g.

| Moment | Velocity | Acceleration |
|---|---|---|
| leaving the hand | +u | −g |
| at the top | 0 | still −g |
| back at hand height | −u | −g |

| Quantity | Formula |
|---|---|
| time to the top | u / g |
| greatest height | u² / 2g |
| total time in air | 2u / g |

## How to read a graph in three questions

Ask: what is on the vertical axis? What does the slope mean here? What does the area mean here? The same drawn shape tells a completely different story on a position graph and on a velocity graph. Always read the axis label before the line.

## All the example cases

### Case 1: a three-stage trip on a v-t graph

Rest to 10 m/s in 5 s, steady for 10 s, back to rest in 2 s.

| Stage | Acceleration | Area (distance) |
|---|---|---|
| 0 to 5 s | +2 m/s² | 25 m |
| 5 to 15 s | 0 | 100 m |
| 15 to 17 s | −5 m/s² | 10 m |
| total | | 135 m |
| average speed | 135 / 17 | about 7.9 m/s |

### Case 2: graph that goes below zero

Velocity falls steadily from +8 to −4 m/s in 6 s.

| Quantity | Working | Answer |
|---|---|---|
| acceleration | −12/6 | −2 m/s² |
| crosses zero | 8/2 | t = 4 s |
| area above | ½×4×8 | 16 m |
| area below | ½×2×4 | 4 m |
| displacement | 16 − 4 | 12 m |
| distance | 16 + 4 | 20 m |

### Case 3: s-t graph shapes

| Line on s-t | Meaning |
|---|---|
| straight, going up | steady velocity forward |
| straight, going down | steady velocity backward |
| flat | stopped |
| steeper segment | faster |
| curving upward | speeding up |
| peak | turning around |

### Case 4: dropped

Dropped from 45 m (g = 10).

| Find | Working | Answer |
|---|---|---|
| time | 45 = 5t² | 3 s |
| landing speed | 10 × 3 | 30 m/s |
| fall in the last second | 45 − 20 | 25 m |

### Case 5: thrown down

u = 5 m/s downward, t = 2 s, down positive.

| Find | Working | Answer |
|---|---|---|
| v | 5 + 20 | 25 m/s |
| s | 10 + 20 | 30 m |

### Case 6: thrown up from the ground

u = 20 m/s, up positive.

| t (s) | v (m/s) | height (m) |
|---|---|---|
| 0 | 20 | 0 |
| 1 | 10 | 15 |
| 2 | 0 | 20 |
| 3 | −10 | 15 |
| 4 | −20 | 0 |

### Case 7: thrown up from a building

From 25 m high, u = 20 m/s up. When does it reach the ground?

| Step | Working |
|---|---|
| ground means | s = −25 |
| equation | −25 = 20t − 5t² |
| solve | (t − 5)(t + 1) = 0 |
| answer | t = 5 s, landing at 30 m/s downward |

## Try it

1. A stone falls for 3 s (g = 10). How far?
2. A ball is thrown up at 30 m/s. How high does it go?
3. What does a flat line on an s-t graph mean?

> [!more] Answers
> 1. 45 m. 2. 900/20 = 45 m. 3. The object is not moving.

## Quick recap

| Idea | Rule |
|---|---|
| Slope | goes from s to v to a |
| Area | goes from a to v to s |
| Free fall | a = g downward, for any mass |
| Top of a throw | v = 0 but a is not 0 |
