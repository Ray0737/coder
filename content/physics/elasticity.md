---
title: Elasticity
summary: How solids stretch, spring back or break, described fairly for any size of sample.
---

> [!aha] A thick rope and a thin thread feel different forces, but the material inside is judged by force per area.

## Elastic or plastic

| Behaviour | After the force is removed | Example |
|---|---|---|
| elastic | returns to its shape | rubber band, gently |
| plastic | stays changed | clay |
| fracture | breaks | glass |

## Stress

```math
stress  σ = F / A        unit: N/m² = Pa
```

| Kind | Force |
|---|---|
| tensile | pulls |
| compressive | pushes |
| shear | slides one face past another |

## Strain

```math
strain  ε = ΔL / L₀        no unit
```

| L₀ | ΔL | Strain |
|---|---|---|
| 2 m | 2 mm | 0.001 |
| 10 m | 2 mm | 0.0002 |

## Young's modulus

```math
Y = stress / strain = F L₀ / (A ΔL)
```

| Material | Y (Pa), roughly |
|---|---|
| rubber | 10⁷ |
| wood | 10¹⁰ |
| aluminium | 7 × 10¹⁰ |
| copper | 1.1 × 10¹¹ |
| steel | 2 × 10¹¹ |

Large Y means stiff.

## The stress-strain curve

```widget
stressstrain
```

| Point | Meaning |
|---|---|
| proportional limit | straight line ends |
| elastic limit | last point that still springs back |
| yield point | stretches a lot with little extra stress |
| ultimate strength | largest stress it can take |
| breaking point | it snaps |

| Curve shape | Material type | Example |
|---|---|---|
| long plastic region | ductile | copper |
| breaks soon after elastic | brittle | glass, cast iron |

## Link to Hooke's law

```math
F = (Y A / L₀) ΔL        so the "spring constant"  k = Y A / L₀
```

| Change | Stretch for the same force |
|---|---|
| twice as long | twice |
| twice the area | half |
| twice the radius | one quarter |
| stiffer material | less |

## Energy stored

```math
energy = ½ F ΔL        per volume = ½ × stress × strain
```

## Safety factor

```math
safety factor = breaking stress / working stress
```

| Use | Typical factor |
|---|---|
| building steel | 2 to 3 |
| lift cables | about 10 |

## All the example cases

### Case 1: stress

500 N on a wire of area 2 × 10⁻⁶ m².

| Stress |
|---|
| 2.5 × 10⁸ Pa |

### Case 2: strain and Y

The same wire is 3 m long and stretches 3.75 mm.

| Strain | Y |
|---|---|
| 1.25 × 10⁻³ | 2 × 10¹¹ Pa |

### Case 3: find the stretch

Y = 10¹¹ Pa, L₀ = 2 m, A = 10⁻⁶ m², F = 100 N.

| Working | ΔL |
|---|---|
| FL₀ / AY | 2 mm |

### Case 4: compare two wires

Same material and force. B is twice as long with twice the diameter.

| Factor from length | Factor from area | ΔL of B |
|---|---|---|
| × 2 | ÷ 4 | half of A |

### Case 5: pillar in compression

A 20 000 N load on a column of 0.01 m².

| Stress |
|---|
| 2 × 10⁶ Pa |

### Case 6: largest safe load

Breaking stress 4 × 10⁸ Pa, area 5 × 10⁻⁵ m², safety factor 4.

| Breaking force | Safe load |
|---|---|
| 20 000 N | 5000 N |

### Case 7: energy in a stretched wire

F = 200 N, ΔL = 2 mm.

| Energy |
|---|
| 0.2 J |

### Case 8: series wires

| Two wires end to end | Each feels | Total stretch |
|---|---|---|
| same force F | F | sum of both |

## Try it

1. Find the stress from 100 N on 1 mm².
2. A 4 m rod shortens by 2 mm. Find the strain.
3. Which is stiffer, Y = 10⁷ or 10¹¹?

> [!more] Answers
> 1. 10⁸ Pa. 2. 5 × 10⁻⁴. 3. 10¹¹.

## Quick recap

| Idea | Formula | Note |
|---|---|---|
| stress | F/A | pressure-like |
| strain | ΔL/L₀ | pure number |
| Young's modulus | stress/strain | stiffness of the material |
| elastic limit | returns | past it, damage stays |
