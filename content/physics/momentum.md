---
title: Momentum
summary: Track mass times velocity, and the chaos of a crash becomes one equation.
---

> [!aha] In a collision the forces between the objects cancel in pairs, so total momentum before equals total momentum after.

## Momentum

```math
p = mv        unit: kg·m/s      (a vector)
```

| Object | Mass | Speed | Momentum |
|---|---|---|---|
| bowling ball | 6 kg | 5 m/s | 30 kg·m/s |
| tennis ball | 0.06 kg | 50 m/s | 3 kg·m/s |
| parked truck | 5000 kg | 0 | 0 |

## Impulse

```math
impulse = FΔt = Δp = mv − mu
```

| Same Δp, different time | Force |
|---|---|
| stop in 0.01 s | very large |
| stop in 1 s | 100 times smaller |

> [!compare] Airbags and bent knees on landing do the same thing: stretch the time to shrink the force.

On a force-time graph, the **area** is the impulse.

## Conservation

```math
m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂
```

```widget
collision
```

| Type | Momentum | Kinetic energy | After the hit |
|---|---|---|---|
| Elastic | conserved | conserved | bounce cleanly |
| Inelastic | conserved | some lost | deform, still separate |
| Perfectly inelastic | conserved | most lost | stick together |
| Explosion | conserved | increases | fly apart |

| Elastic case | Result |
|---|---|
| equal masses, one at rest | they swap velocities |
| any elastic hit in one line | u₁ + v₁ = u₂ + v₂ |

### Worked example

A 3 kg cart at 4 m/s sticks to a 1 kg cart at rest.

| Step | Working | Answer |
|---|---|---|
| momentum before | 3 × 4 | 12 |
| speed after | 12 / 4 | 3 m/s |
| KE before | ½ × 3 × 16 | 24 J |
| KE after | ½ × 4 × 9 | 18 J |
| lost to heat and sound | 24 − 18 | 6 J |

> [!warn] Momentum is a vector. Pick a positive direction and give motion the other way a minus sign.

## Setting up a collision table

Write one column for each object, before and after. Choose right as positive. Anything moving left gets a minus sign. Then add the "before" momenta and set the total equal to the "after" total.

## All the example cases

### Case 1: hit a resting object and stick

2 kg at 9 m/s into 4 kg at rest.

| Working | Common speed |
|---|---|
| 18 = 6v | 3 m/s |

### Case 2: head-on and stick

3 kg at +4 m/s and 2 kg at −6 m/s.

| Working | Common speed |
|---|---|
| 12 − 12 = 5v | 0, both stop |

### Case 3: same direction, stick

1 kg at 8 m/s catches 3 kg at 4 m/s.

| Working | Common speed |
|---|---|
| 8 + 12 = 4v | 5 m/s |

### Case 4: bounce, one speed unknown

2 kg at 5 m/s hits 3 kg at rest. The 3 kg leaves at 4 m/s.

| Step | Working | Value |
|---|---|---|
| momentum | 10 = 2v + 12 | v = −1 m/s |
| KE before | 25 J | |
| KE after | 1 + 24 = 25 J | elastic |

### Case 5: elastic, equal masses

| Before | After |
|---|---|
| A 7 m/s, B 0 | A 0, B 7 |
| A 5, B −3 | A −3, B 5 |

### Case 6: elastic, very different masses

| Case | After |
|---|---|
| light ball hits a resting wall-like mass | bounces back at nearly the same speed |
| heavy ball hits a resting light one | heavy barely changes, light leaves at nearly twice the speed |

### Case 7: recoil

4 kg gun, 0.02 kg bullet at 400 m/s.

| Working | Gun speed |
|---|---|
| 0 = 8 + 4v | 2 m/s backward |

### Case 8: explosion into two pieces

6 kg at rest breaks into 2 kg and 4 kg. The 2 kg moves at 10 m/s.

| Step | Working | Value |
|---|---|---|
| other piece | 0 = 20 + 4v | −5 m/s |
| energy released | 100 + 50 | 150 J |

### Case 9: impulse from a graph

| Force-time shape | Impulse |
|---|---|
| 20 N for 3 s (rectangle) | 60 N·s |
| rises 0 to 40 N in 2 s (triangle) | 40 N·s |
| both in a row on 5 kg from rest | final speed 100/5 = 20 m/s |

## Try it

1. A 0.5 kg ball hits a wall at 8 m/s and returns at 6 m/s. Find the size of Δp.
2. That contact lasts 0.1 s. Find the average force.
3. A 50 kg skater at rest throws a 5 kg bag at 4 m/s. How fast does the skater move back?

> [!more] Answers
> 1. 0.5 × 14 = 7 kg·m/s. 2. 70 N. 3. 0.4 m/s.

## Quick recap

| Idea | Rule |
|---|---|
| Momentum | mv, with direction |
| Impulse | force × time = change in momentum |
| Any collision | momentum conserved |
| Elastic only | kinetic energy conserved too |
