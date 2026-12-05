---
title: Springs and pendulums
summary: The period of a mass on a spring and of a simple pendulum, their energy, and why pushing in time builds big swings.
---

> [!aha] A heavy mass makes a spring lazy. It does nothing to a pendulum.

## Hooke's law

```math
F = −k x
```

| Letter | Meaning | Unit |
|---|---|---|
| F | force from the spring | N |
| k | spring constant, stiffness | N/m |
| x | stretch or squeeze | m |

## Mass on a spring

Newton gives `ma = −kx`, so `a = −(k/m) x`. Compare with `a = −ω² x`.

```math
ω = √(k/m)        T = 2π √(m/k)
```

## Simple pendulum

```math
ω = √(g/L)        T = 2π √(L/g)
```

> [!warn] The pendulum formula holds for small angles, under about 15°.

## What changes the period

```widget
periodlab
```

| Change | Spring T | Pendulum T |
|---|---|---|
| mass × 4 | × 2 | no change |
| stiffness k × 4 | ÷ 2 | |
| length L × 4 | | × 2 |
| gravity weaker (Moon) | no change | longer |
| amplitude (small) | no change | no change |

## Combining springs

| Arrangement | Total k | Feels |
|---|---|---|
| series, end to end | `1/k = 1/k₁ + 1/k₂` | softer |
| parallel, side by side | `k = k₁ + k₂` | stiffer |
| spring cut in half | 2k each | stiffer |

## Energy in the swing

```math
total = ½kA² = ½mv² + ½kx²
```

| Position | Potential | Kinetic |
|---|---|---|
| middle | 0 | all |
| ends | all | 0 |
| x = A/2 | ¼ of total | ¾ of total |
| x = A/√2 | half | half |

Double the amplitude and the energy becomes four times.

## Pendulum in a lift

| Lift | Effective g | Period |
|---|---|---|
| steady | g | normal |
| accelerating up | g + a | shorter |
| accelerating down | g − a | longer |
| free fall | 0 | does not swing |

## Natural frequency and resonance

| Term | Meaning |
|---|---|
| natural frequency | the rate a system likes when left alone |
| driving frequency | the rate you push at |
| resonance | driving = natural, so amplitude grows large |
| damping | friction that removes energy |

```widget
resonance
```

| Damping | Behaviour |
|---|---|
| light | swings many times, sharp tall resonance |
| critical | returns fastest without swinging |
| heavy | creeps back slowly |

### In real life

| Example | Resonance is |
|---|---|
| pushing a swing in time | wanted |
| tuning a radio | wanted |
| bridge under marching feet | dangerous |
| tall tower in wind, such as Taipei 101 | fought with a huge hanging damper |

## All the example cases

Use π² ≈ 10 and g = 10.

### Case 1: spring period

m = 0.2 kg, k = 5 N/m.

| Working | T |
|---|---|
| 2π √(0.04) = 0.4π | about 1.26 s |

### Case 2: find k from a stretch

A 0.5 kg mass stretches a spring 10 cm.

| k = mg/x | ω | T |
|---|---|---|
| 50 N/m | 10 rad/s | about 0.63 s |

### Case 3: pendulum length

100 s for 20 swings.

| T | L = gT² / 4π² |
|---|---|
| 5 s | 6.25 m |

### Case 4: seconds pendulum

| T | Length |
|---|---|
| 2 s | about 1 m |

### Case 5: energy

k = 100 N/m, A = 0.2 m, m = 1 kg.

| Total | Max speed | Speed at x = 0.1 m |
|---|---|---|
| 2 J | 2 m/s | √3 ≈ 1.73 m/s |

### Case 6: springs together

Two springs of 20 N/m.

| Arrangement | k | T compared with one spring |
|---|---|---|
| series | 10 N/m | × √2 |
| parallel | 40 N/m | ÷ √2 |

### Case 7: new mass

T is 2 s with mass m. What with 9m?

| Spring | Pendulum |
|---|---|
| 6 s | 2 s |

### Case 8: resonance match

A bridge has a natural frequency of 2 Hz.

| Steps per second | Result |
|---|---|
| 0.5 | small shake |
| 2 | large shake |
| 6 | small shake |

## Try it

1. k = 200 N/m, m = 2 kg. Find ω.
2. A pendulum is made 9 times longer. What happens to T?
3. Why do soldiers break step on a bridge?

> [!more] Answers
> 1. 10 rad/s. 2. 3 times longer. 3. To avoid driving the bridge at its natural frequency.

## Quick recap

| System | Period | Depends on |
|---|---|---|
| spring | 2π √(m/k) | mass and stiffness |
| pendulum | 2π √(L/g) | length and gravity |
| resonance | drive = natural | large amplitude |
