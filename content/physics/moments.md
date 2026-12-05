---
title: Moments
summary: When nothing speeds up or spins up, forces and turning effects must both balance.
---

> [!aha] A door handle is far from the hinge for a reason. Turning effect is force **times distance**.

## Conditions for balance

| Kind | Condition | Meaning |
|---|---|---|
| Translation | ΣF = 0 | no acceleration |
| Rotation | ΣM = 0 | no spinning up |
| Full equilibrium | both | a bridge that stays put |

## Moment of a force

```math
M = F × d      (d at 90° from the force to the pivot)
unit: N·m
```

```widget
seesaw
```

| Same force, different place | Moment with 20 N |
|---|---|
| 0.1 m from hinge | 2 N·m |
| 0.5 m from hinge | 10 N·m |
| 0.9 m from hinge | 18 N·m |
| pushing straight at the hinge | 0 |

## Principle of moments

```math
total clockwise moment = total anticlockwise moment
```

> [!tip] Take moments about a point where an unknown force acts. That force drops out of the equation.

### Worked example

A uniform 4 m plank weighing 100 N rests on supports A (left end) and B (right end). A 200 N box sits 1 m from A.

| Step | Working | Answer |
|---|---|---|
| moments about A | R_B × 4 = 100 × 2 + 200 × 1 | R_B = 100 N |
| forces up = down | R_A + 100 = 300 | R_A = 200 N |

## Lami's theorem

Three forces meeting at a point, in equilibrium:

```widget
lami
```

```math
F₁ / sin α = F₂ / sin β = F₃ / sin γ
```

Each force is divided by the sine of the angle **opposite** it (between the other two).

## Tension

| Setup | Tension |
|---|---|
| mass hanging still | mg |
| two vertical ropes, shared evenly | mg/2 each |
| two ropes each at θ above horizontal | mg / (2 sin θ) each |

> [!warn] As ropes get nearly flat, sin θ gets tiny and the tension becomes huge.

## Choosing the pivot

In equilibrium the moments balance about **every** point, so you may choose whichever makes life easy. Pick the point where the most unknown forces act. Their distance is zero, so they vanish.

| Thing | Where its weight acts |
|---|---|
| uniform rod or plank | exactly in the middle |
| uniform square or circle | centre |
| non-uniform rod | at its centre of gravity, often the unknown |

## All the example cases

All use g = 10.

### Case 1: simple seesaw

| Left | Right | Unknown | Answer |
|---|---|---|---|
| 200 N at 3 m | 300 N at d | d | 2 m |
| 150 N at 2 m | F at 1.5 m | F | 200 N |

### Case 2: several forces

Left: 40 N at 2 m and 30 N at 1 m. Right: F at 2.5 m.

| Working | Answer |
|---|---|
| 80 + 30 = 2.5F | F = 44 N |

### Case 3: force at an angle

Door width 0.8 m, force 20 N at the edge.

| Angle to the door | Moment |
|---|---|
| 90° | 16 N·m |
| 30° | 8 N·m |
| 0° (along the door) | 0 |

### Case 4: beam on two supports

Uniform 6 m beam, 120 N, supports at both ends, 180 N load 2 m from the left.

| Step | Working | Value |
|---|---|---|
| about left end | 6R = 120×3 + 180×2 | R_right = 120 N |
| vertical | 300 − 120 | R_left = 180 N |

### Case 5: about to tip

Uniform 4 m plank, 200 N, overhangs a table by 1.5 m. How far can a 500 N person walk past the edge?

| Step | Working |
|---|---|
| plank centre | 0.5 m inside the edge |
| balance | 200 × 0.5 = 500 × x |
| answer | x = 0.2 m |

### Case 6: two ropes, different angles

100 N weight, ropes at 30° and 60° above horizontal.

| Rope | Using Lami | Tension |
|---|---|---|
| at 30° | opposite angle 150° | 50 N |
| at 60° | opposite angle 120° | about 86.6 N |

The ropes are 90° apart, and the steeper rope carries more.

### Case 7: ladder against a smooth wall

Uniform ladder, 200 N, leaning at θ to the floor.

| Force | Value |
|---|---|
| floor normal | 200 N |
| wall push | 200 / (2 tan θ) |
| floor friction | equal to wall push |
| at θ = 45° | 100 N, so μs at least 0.5 |

## Try it

1. A child of 300 N sits 2 m from a seesaw pivot. Where should a 400 N child sit?
2. A 10 kg mass hangs from two ropes, each 30° above horizontal (g = 10). Find T.
3. Why is a long spanner easier to use?

> [!more] Answers
> 1. 1.5 m on the other side. 2. 100 N each. 3. Larger distance, so more moment for the same force.

## Quick recap

| Idea | Rule |
|---|---|
| Moment | F × perpendicular distance |
| Balance | ΣF = 0 and ΣM = 0 |
| Lami | force over sine of opposite angle |
