---
title: Beats and Doppler
summary: Air columns that sing, two close notes that throb, and why a passing siren drops in pitch.
---

> [!aha] An approaching source squeezes the waves together, a leaving one stretches them.

## Air columns

| End | Air there |
|---|---|
| closed | node (cannot move) |
| open | antinode (moves freely) |

## Pipe closed at one end

```math
L = n λ/4        fₙ = n v / 4L        n = 1, 3, 5, …  (odd only)
```

| Resonance | L | f |
|---|---|---|
| 1st | λ/4 | f₁ |
| 2nd | 3λ/4 | 3f₁ |
| 3rd | 5λ/4 | 5f₁ |

## Pipe open at both ends

```math
L = n λ/2        fₙ = n v / 2L        n = 1, 2, 3, …
```

| Resonance | L | f |
|---|---|---|
| 1st | λ/2 | f₁ |
| 2nd | λ | 2f₁ |
| 3rd | 3λ/2 | 3f₁ |

## The water tube experiment

Hold a tuning fork over a tube and lower the water.

| Loud positions | Air length |
|---|---|
| 1st | λ/4 |
| 2nd | 3λ/4 |
| gap between neighbours | **λ/2** |

> [!tip] Use the gap between two loud positions. It removes the small end error.

## Beats

Two notes with close frequencies make a sound that swells and fades.

```widget
beats
```

```math
beat frequency = difference of f₁ and f₂        heard pitch = (f₁ + f₂) / 2
```

| Difference | You hear |
|---|---|
| 0 | steady note, in tune |
| 1 to 7 Hz | clear throbbing |
| large | two separate notes |

## Doppler effect

```widget
doppler
```

```math
f heard = f × (v ± v listener) / (v ∓ v source)
```

| Who moves | Toward | Away |
|---|---|---|
| listener (top of fraction) | + | − |
| source (bottom of fraction) | − | + |

> [!tip] Check your sign: moving closer must raise the pitch.

| Wavelength ahead of a moving source | Behind |
|---|---|
| (v − vₛ)/f, shorter | (v + vₛ)/f, longer |

## Shock waves

| Source speed | Picture |
|---|---|
| below v | circles nested, never crossing |
| equal to v | fronts pile up |
| above v | cone, heard as a sonic boom |

```math
sin θ = v / vₛ        Mach number = vₛ / v
```

## All the example cases

v = 340 m/s.

### Case 1: closed pipe

L = 0.5 m.

| f₁ | Next two |
|---|---|
| 170 Hz | 510 Hz, 850 Hz |

### Case 2: open pipe

L = 0.5 m.

| f₁ | Next two |
|---|---|
| 340 Hz | 680 Hz, 1020 Hz |

### Case 3: water tube

680 Hz fork.

| λ | 1st air length | Gap between loud positions |
|---|---|---|
| 0.5 m | 12.5 cm | 25 cm |

### Case 4: beats

A 440 Hz fork and a string give 4 beats each second.

| Possible string frequency |
|---|
| 436 Hz or 444 Hz |
| tighten the string: if beats slow, it was 436 Hz |

### Case 5: source approaches

f = 600 Hz, source at 40 m/s toward a still listener.

| Working | Heard |
|---|---|
| 600 × 340/300 | 680 Hz |

### Case 6: source leaves

| Working | Heard |
|---|---|
| 600 × 340/380 | about 537 Hz |

### Case 7: listener moves toward

Listener at 34 m/s.

| Working | Heard |
|---|---|
| 600 × 374/340 | 660 Hz |

### Case 8: both move toward each other

Source 40 m/s, listener 34 m/s.

| Working | Heard |
|---|---|
| 600 × 374/300 | 748 Hz |

### Case 9: same velocity

| Source and listener moving together | Heard |
|---|---|
| same speed, same direction | 600 Hz, no change |

### Case 10: supersonic

| Mach | sin θ | Cone half angle |
|---|---|---|
| 2 | 0.5 | 30° |

## Try it

1. A closed pipe has f₁ = 200 Hz. What is the next resonance?
2. Notes of 256 Hz and 260 Hz sound together. Beat frequency?
3. A siren moves away. Is the pitch higher or lower?

> [!more] Answers
> 1. 600 Hz. 2. 4 Hz. 3. Lower.

## Quick recap

| Idea | Rule | Note |
|---|---|---|
| closed pipe | nv/4L | odd n only |
| open pipe | nv/2L | all n |
| beats | difference | used for tuning |
| Doppler | closer means higher | source sits below |
