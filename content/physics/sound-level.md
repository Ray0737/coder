---
title: Sound level
summary: Sound is a pressure wave, its loudness is measured on a log scale, and it fades with distance.
---

> [!aha] Ten times the sound energy adds just 10 dB. Your ears count in powers of ten.

## What sound is

| Property | Sound |
|---|---|
| type | mechanical, longitudinal |
| needs | a medium, so none in vacuum |
| made by | something vibrating |
| carried as | squeezes and stretches of air |

| Region in air | Pressure | Particles |
|---|---|---|
| compression | high | crowded |
| rarefaction | low | spread out |

The pressure graph and the displacement graph are 90° out of phase.

## Speed of sound

```math
v ≈ 331 + 0.6 t        t in °C, v in m/s
```

| Temperature | Speed |
|---|---|
| 0 °C | 331 m/s |
| 15 °C | 340 m/s |
| 30 °C | 349 m/s |

Order of speed: solids fastest, then liquids, then gases.

## Pitch, loudness, quality

| You hear | Physics |
|---|---|
| pitch | frequency |
| loudness | amplitude, intensity |
| quality (timbre) | mix of harmonics |

| Range | Frequency |
|---|---|
| infrasound | below 20 Hz |
| human hearing | 20 Hz to 20 000 Hz |
| ultrasound | above 20 000 Hz |

## Intensity

```math
I = P / A            point source:  I = P / (4π r²)
```

Unit W/m².

```widget
soundfall
```

| Distance | Area of sphere | Intensity |
|---|---|---|
| r | 1 part | I |
| 2r | 4 parts | I/4 |
| 3r | 9 parts | I/9 |
| 10r | 100 parts | I/100 |

## Sound level in decibels

```math
β = 10 log (I / I₀)        I₀ = 10⁻¹² W/m²
```

| Sound | I (W/m²) | β |
|---|---|---|
| quietest heard | 10⁻¹² | 0 dB |
| whisper | 10⁻¹⁰ | 20 dB |
| talking | 10⁻⁶ | 60 dB |
| busy road | 10⁻⁴ | 80 dB |
| rock concert | 10⁻¹ | 110 dB |
| pain | 1 | 120 dB |

## Quick conversions

| Intensity | Level change |
|---|---|
| × 2 | about + 3 dB |
| × 4 | about + 6 dB |
| × 10 | + 10 dB |
| × 100 | + 20 dB |
| ÷ 10 | − 10 dB |

| Distance | Level change |
|---|---|
| doubled | about − 6 dB |
| ten times | − 20 dB |

```math
β₂ − β₁ = 10 log (I₂ / I₁) = 20 log (r₁ / r₂)
```

## Echo

```math
distance = v t / 2
```

The ear separates an echo when it arrives at least 0.1 s later, so the wall must be about 17 m away.

## In Python

```python
import math

def level(I):
    return 10 * math.log10(I / 1e-12)

print(level(1e-6))        # 60.0
print(level(2e-6))        # about 63.0, doubling adds 3 dB
```

## All the example cases

Use log 2 = 0.301.

### Case 1: intensity to level

| I | Working | β |
|---|---|---|
| 10⁻⁵ | 10 log 10⁷ | 70 dB |
| 1.6 × 10⁻⁵ | 10 (7 + 0.204) | about 72 dB |

### Case 2: level to intensity

35 dB.

| Working | I |
|---|---|
| 10⁻¹² × 10^3.5 | about 3.2 × 10⁻⁹ W/m² |

### Case 3: two identical sources

One machine gives 80 dB.

| Machines | Level |
|---|---|
| 2 | about 83 dB, not 160 |
| 4 | about 86 dB |
| 10 | 90 dB |

### Case 4: point source

Power 4π × 10⁻³ W, at 10 m.

| I | β |
|---|---|
| 10⁻⁵ W/m² | 70 dB |

### Case 5: step back

60 dB at 2 m. What at 20 m?

| Working | β |
|---|---|
| 60 − 20 log 10 | 40 dB |

### Case 6: echo sounding

An echo from the sea floor returns after 2 s, v = 1500 m/s.

| Depth |
|---|
| 1500 m |

### Case 7: temperature

| t | v | λ at 340 Hz |
|---|---|---|
| 15 °C | 340 m/s | 1 m |
| 30 °C | 349 m/s | about 1.03 m |

### Case 8: lightning

Thunder arrives 5 s after the flash at 340 m/s.

| Distance |
|---|
| 1700 m, not halved, since it travels one way |

## Try it

1. I = 10⁻⁸ W/m². Find β.
2. The intensity grows 1000 times. How many dB are added?
3. An echo returns in 0.5 s at 340 m/s. How far is the wall?

> [!more] Answers
> 1. 40 dB. 2. 30 dB. 3. 85 m.

## Quick recap

| Idea | Formula | Note |
|---|---|---|
| speed | 331 + 0.6t | warmer is faster |
| intensity | P / 4πr² | inverse square |
| level | 10 log (I/I₀) | log scale |
| echo | vt/2 | there and back |
