---
title: Wave speed
summary: Waves carry energy without carrying matter, and speed, frequency and wavelength are tied together.
---

> [!aha] In a stadium wave the wave goes round, but nobody leaves their seat.

## Energy moves, matter stays

| Throwing a ball | Sending a wave |
|---|---|
| matter travels | matter only wiggles in place |
| energy rides with the ball | energy passes neighbour to neighbour |

## Kinds of waves

| Sorted by | Kind | Meaning | Example |
|---|---|---|---|
| needs a medium? | mechanical | yes | sound, water, rope |
| | electromagnetic | no | light, radio |
| shake direction | transverse | at 90° to travel | rope, light |
| | longitudinal | along travel | sound |
| how long it lasts | pulse | one disturbance | one flick |
| | continuous | repeated | a vibrating source |

## Parts of a wave

```widget
wavelab
```

| Part | Symbol | Meaning |
|---|---|---|
| crest | | highest point |
| trough | | lowest point |
| amplitude | A | rest line to crest |
| wavelength | λ | length of one full wave |
| period | T | time for one full wave to pass |
| frequency | f | waves per second |

## Two graphs that look alike

| Graph | Horizontal axis | Gap between crests |
|---|---|---|
| snapshot (y against x) | position | λ |
| one particle (y against t) | time | T |

> [!warn] Read the axis first. The same curve means two different things.

## Wave speed

```math
v = λ / T = f λ
```

| Who decides | What |
|---|---|
| the source | frequency f |
| the medium | speed v |
| both together | wavelength λ |

### Speed on a string

```math
v = √(T / μ)        T = tension, μ = mass per metre
```

| Change | Speed |
|---|---|
| tension × 4 | × 2 |
| mass per metre × 4 | ÷ 2 |

### Typical speeds

| Wave | Speed |
|---|---|
| sound in air | about 340 m/s |
| sound in water | about 1500 m/s |
| sound in steel | about 5000 m/s |
| light in vacuum | 3 × 10⁸ m/s |

## Phase

```math
phase difference = 2π × (path gap) / λ
```

| Gap between two points | Phase difference | Called |
|---|---|---|
| 0, λ, 2λ | 0, 2π, 4π | in phase |
| λ/2, 3λ/2 | π, 3π | opposite phase |
| λ/4 | π/2 | quarter out |

## Which way is a particle moving

For a wave travelling right, each point copies what the point on its **left** is doing now.

| Left neighbour is | This point moves |
|---|---|
| higher | up |
| lower | down |

## The wave in Python

```python
import math

def y(x, t, A=2, lam=4, f=0.5):
    return A * math.sin(2 * math.pi * (f * t - x / lam))

print([round(y(x, 0), 1) for x in range(5)])   # one full wavelength
```

## All the example cases

### Case 1: basic v = fλ

| Given | Find | Answer |
|---|---|---|
| f = 50 Hz, λ = 0.4 m | v | 20 m/s |
| v = 340 m/s, f = 170 Hz | λ | 2 m |
| v = 12 m/s, λ = 3 m | f | 4 Hz |

### Case 2: counting crests

A float bobs 15 times in 30 s and crests are 4 m apart.

| f | v |
|---|---|
| 0.5 Hz | 2 m/s |

### Case 3: first crest to tenth

The distance from the 1st crest to the 10th is 18 m.

| Wavelengths | λ |
|---|---|
| 9, not 10 | 2 m |

### Case 4: crest to trough

| Horizontal gap | Vertical gap |
|---|---|
| λ/2 | 2A |

### Case 5: change the medium

A 100 Hz wave goes from 20 m/s to 30 m/s.

| | Before | After |
|---|---|---|
| f | 100 Hz | 100 Hz |
| λ | 0.2 m | 0.3 m |

### Case 6: string tension

Speed is 10 m/s. Tension becomes 9 times.

| New speed |
|---|
| 30 m/s |

### Case 7: phase between two points

λ = 8 m.

| Separation | Phase difference |
|---|---|
| 2 m | 90° |
| 4 m | 180° |
| 8 m | 360° |
| 12 m | 540°, same as 180° |

### Case 8: distance a particle travels

A = 5 cm, over 3 periods.

| Wave moves | Particle path |
|---|---|
| 3λ forward | 12A = 60 cm, ending where it began |

## Try it

1. f = 20 Hz, λ = 0.5 m. Find v.
2. Is sound transverse or longitudinal?
3. Which stays the same when a wave enters a new medium?

> [!more] Answers
> 1. 10 m/s. 2. Longitudinal. 3. Frequency.

## Quick recap

| Idea | Picture | Note |
|---|---|---|
| wave | stadium wave | energy only |
| λ | crest to crest | on a snapshot |
| v = fλ | step length × steps per second | medium sets v |
| phase | where in the cycle | λ is 360° |
