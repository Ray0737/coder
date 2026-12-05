---
title: Density and pressure
summary: How packed matter is, how force spreads over area, and why pressure grows with depth.
---

> [!aha] A drawing pin and your thumb get the same force. The tiny point gets a huge pressure.

## Density

```math
ρ = m / V        unit: kg/m³
```

| Substance | ρ (kg/m³) |
|---|---|
| air | about 1.2 |
| ice | 920 |
| water | 1000 |
| sea water | 1030 |
| aluminium | 2700 |
| iron | 7900 |
| mercury | 13 600 |

| Change | Do |
|---|---|
| g/cm³ to kg/m³ | × 1000 |
| 1 litre | 10⁻³ m³ |

```math
relative density = ρ of substance / ρ of water
```

## Mixtures

```math
ρ mix = total mass / total volume
```

| Equal volumes | Equal masses |
|---|---|
| (ρ₁ + ρ₂)/2 | 2ρ₁ρ₂/(ρ₁ + ρ₂) |

## Pressure

```math
P = F / A        1 Pa = 1 N/m²
```

| Same force, area | Pressure |
|---|---|
| large (snowshoe) | small |
| small (knife edge) | large |

## Pressure in a liquid

```widget
depth
```

```math
gauge pressure     P = ρ g h
absolute pressure  P = P₀ + ρ g h        P₀ ≈ 1.0 × 10⁵ Pa
```

| Depends on | Does not depend on |
|---|---|
| depth h | shape of the container |
| density ρ | area of the bottom |
| g | total amount of liquid |

| Rule |
|---|
| same liquid, same level, connected: same pressure |
| pressure pushes in all directions |
| it pushes at right angles to any surface |

## Why depth gives pressure

A column of water of area A and height h weighs ρAhg. Divide by A and A disappears, leaving ρgh.

| Step | Expression |
|---|---|
| volume | A h |
| mass | ρ A h |
| weight | ρ A h g |
| pressure | ρ g h |

## Atmosphere and gauges

| Instrument | Measures |
|---|---|
| barometer | air pressure |
| manometer | pressure of a gas against a liquid column |

1 atm ≈ 1.01 × 10⁵ Pa ≈ 760 mm of mercury ≈ 10 m of water.

## U-tube with two liquids

At the level of the boundary both sides match.

```math
ρ₁ h₁ = ρ₂ h₂
```

## Pascal's principle

Pressure added to an enclosed fluid reaches every part unchanged.

```widget
hydraulic
```

```math
F₁ / A₁ = F₂ / A₂        A₁ d₁ = A₂ d₂
```

| You gain | You pay |
|---|---|
| bigger force | smaller distance moved |

Work in equals work out.

## Force on a dam

```math
average pressure = ρ g H / 2        F = ½ ρ g H² × width
```

| Dam water | Force |
|---|---|
| depth doubled | 4 times |

## All the example cases

g = 10, water 1000 kg/m³.

### Case 1: density

A 5.4 kg block of volume 0.002 m³.

| ρ | Likely |
|---|---|
| 2700 kg/m³ | aluminium |

### Case 2: pressure of a box

200 N box on 0.5 m × 0.4 m, or stood on 0.4 m × 0.1 m.

| Face | Pressure |
|---|---|
| large | 1000 Pa |
| small | 5000 Pa |

### Case 3: diver

At 20 m depth.

| Gauge | Absolute |
|---|---|
| 2 × 10⁵ Pa | 3 × 10⁵ Pa |

### Case 4: force on a window

Window 0.1 m² at 5 m depth, gauge pressure.

| Force |
|---|
| 5000 N |

### Case 5: oil over water

0.5 m of oil (800) over 1 m of water.

| Gauge pressure at the bottom |
|---|
| 4000 + 10 000 = 14 000 Pa |

### Case 6: U-tube

Oil column 20 cm balances water 16 cm.

| ρ oil |
|---|
| 800 kg/m³ |

### Case 7: hydraulic lift

A₁ = 0.01 m², A₂ = 0.5 m², car weighs 15 000 N.

| Force needed | To raise the car 2 cm push |
|---|---|
| 300 N | 1 m |

### Case 8: dam

H = 10 m, width 50 m.

| Force |
|---|
| ½ × 1000 × 10 × 100 × 50 = 2.5 × 10⁷ N |

## In Python

```python
def pressure(h, rho=1000, g=10, P0=1.0e5):
    return P0 + rho * g * h

for h in (0, 5, 10, 20):
    print(h, pressure(h))
```

## Try it

1. Find the mass of 2 litres of water.
2. Find the gauge pressure 3 m under water.
3. Pistons have areas 1 and 20. A 50 N push gives what force?

> [!more] Answers
> 1. 2 kg. 2. 3 × 10⁴ Pa. 3. 1000 N.

## Quick recap

| Idea | Formula | Note |
|---|---|---|
| density | m/V | material property |
| pressure | F/A | small area, big pressure |
| depth | ρgh | shape does not matter |
| Pascal | F₁/A₁ = F₂/A₂ | force multiplier |
