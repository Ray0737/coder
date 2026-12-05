---
title: Circular motion
summary: Going round at a steady speed is still accelerating, because the direction keeps changing.
---

> [!aha] "Centripetal force" is not a new force. It is a job, and tension, friction, gravity or the normal force does it.

## The picture

```widget
circular
```

| Quantity | Symbol | Formula | Unit |
|---|---|---|---|
| Period (one lap) | T | 1/f | s |
| Frequency | f | 1/T | Hz |
| Angular speed | ω | 2π/T = 2πf | rad/s |
| Speed | v | ωr = 2πr/T | m/s |
| Centripetal acceleration | a | v²/r = ω²r | m/s² |
| Centripetal force | F | mv²/r = mω²r | N |

## Who does the job?

| Situation | Force pointing to the centre |
|---|---|
| ball whirled on a string | tension |
| car on a flat bend | static friction |
| moon around Earth | gravity |
| rider on the inside of a drum | normal force |

## Flat and banked bends

```widget
banked
```

| Road | Condition |
|---|---|
| flat | `v_max = √(μs r g)` |
| banked, no friction needed | `tan θ = v² / rg` |

> [!compare] A banked track is like leaning your bicycle into a turn: part of the ground's push now points where you want to go.

## Vertical circle

| Point | Equation (string) |
|---|---|
| bottom | T − mg = mv²/r |
| top | T + mg = mv²/r |
| slowest speed over the top | v = √(gr) |

## Why it accelerates at constant speed

Velocity is speed **with direction**. On a circle the direction changes all the time, so the velocity changes, so there is acceleration. If the inward force disappears, the object does not fly outward. It continues straight along the tangent, which is what a stone from a sling does.

## All the example cases

All use g = 10.

### Case 1: the basic quantities

r = 2 m, 10 laps in 20 s.

| Quantity | Working | Value |
|---|---|---|
| T | 20/10 | 2 s |
| f | 1/2 | 0.5 Hz |
| ω | 2π/2 | π rad/s |
| v | π × 2 | 2π ≈ 6.28 m/s |
| a | π² × 2 | ≈ 19.7 m/s² |

### Case 2: same wheel, two points

| Point | r | ω | v |
|---|---|---|---|
| halfway out | 0.2 m | 10 | 2 m/s |
| rim | 0.4 m | 10 | 4 m/s |

Same angular speed, different speed.

### Case 3: ball on a string, horizontal and smooth

0.5 kg, r = 1 m, breaking tension 50 N.

| Working | Top speed |
|---|---|
| 50 = 0.5v²/1 | 10 m/s |

### Case 4: car on a flat bend

1000 kg, r = 40 m, 10 m/s.

| Find | Working | Value |
|---|---|---|
| force needed | 1000 × 100/40 | 2500 N |
| least μs | 100/400 | 0.25 |

### Case 5: banked bend

r = 90 m, θ = 45°.

| Working | Design speed |
|---|---|
| v² = rg tan θ = 900 | 30 m/s |

### Case 6: vertical circle, 1 kg on a 1.6 m string

| Point | Speed | Tension |
|---|---|---|
| top, slowest possible | 4 m/s | 0 |
| top at 8 m/s | 8 | 40 − 10 = 30 N |
| bottom at 8 m/s | 8 | 40 + 10 = 50 N |

### Case 7: hill and dip, car 800 kg, r = 20 m, v = 10 m/s

| Place | Equation | Road force |
|---|---|---|
| top of hill | mg − N = mv²/r | 4000 N |
| bottom of dip | N − mg = mv²/r | 12000 N |

### Case 8: conical pendulum

String at 37° from vertical, horizontal radius 0.3 m.

| Equations | Result |
|---|---|
| T cos θ = mg and T sin θ = mv²/r | tan θ = v²/rg |
| v² = 0.3 × 10 × 0.75 = 2.25 | v = 1.5 m/s |

## Try it

1. A 2 kg object moves at 3 m/s in a circle of radius 1.5 m. Find F.
2. A wheel turns at 2 Hz. Find ω.
3. Flat bend, r = 50 m, μs = 0.5, g = 10. Top safe speed?

> [!more] Answers
> 1. 12 N. 2. 4π rad/s. 3. √250 ≈ 15.8 m/s.

## Quick recap

| Idea | Rule |
|---|---|
| Velocity | along the tangent |
| Acceleration | to the centre |
| Force needed | mv²/r |
| Twice the speed | four times the force |
