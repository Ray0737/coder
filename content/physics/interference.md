---
title: Interference
summary: Light through slits makes bright and dark stripes, which is the proof that light behaves as a wave.
---

> [!aha] Add light to light and get darkness. Particles cannot do that, waves can.

## Young's double slit

```widget
doubleslit
```

| If light were only particles | What really appears |
|---|---|
| two bright lines | many bright and dark stripes |

| Needed for a clear pattern | Meaning |
|---|---|
| coherent sources | same frequency, steady phase |
| one colour | one wavelength |
| narrow, close slits | wide enough pattern to see |

## Symbols

| Letter | Meaning |
|---|---|
| d | distance between the two slits |
| L | slits to screen |
| x | centre to a stripe on the screen |
| θ | angle from the centre line |
| λ | wavelength |

## Double slit rules

```math
bright:  d sin θ = nλ              n = 0, 1, 2, …
dark:    d sin θ = (n − ½)λ        n = 1, 2, 3, …
small angle:  sin θ ≈ tan θ = x / L
```

| Stripe | Path difference | Position (small angle) |
|---|---|---|
| central bright | 0 | 0 |
| 1st dark | λ/2 | λL/2d |
| 1st bright | λ | λL/d |
| 2nd dark | 3λ/2 | 3λL/2d |
| 2nd bright | 2λ | 2λL/d |

```math
spacing between neighbouring bright stripes   Δx = λL / d
```

## What widens the pattern

| Change | Stripe spacing |
|---|---|
| longer λ (red) | wider |
| shorter λ (blue) | narrower |
| screen farther | wider |
| slits farther apart | narrower |
| whole set in water | narrower, since λ shrinks |

## Colours

| Colour | λ roughly |
|---|---|
| violet | 400 nm |
| green | 530 nm |
| yellow | 580 nm |
| red | 700 nm |

With white light the centre is white and the other stripes spread into colours, red farthest out.

## Single slit diffraction

One slit of width a also gives a pattern.

```math
dark:  a sin θ = nλ        n = 1, 2, 3, …
central bright width = 2λL / a
```

| Feature | Single slit | Double slit |
|---|---|---|
| central stripe | twice as wide, much brighter | same width as others |
| formula `... = nλ` gives | **dark** | **bright** |
| narrower slit | wider spread | |

> [!warn] The same shape of formula means dark for one slit and bright for two. Check which setup you have.

## Diffraction grating

Many slits give thin, sharp, bright lines.

```math
d sin θ = nλ        d = 1 / (lines per metre)
```

| Lines per mm | d |
|---|---|
| 100 | 10⁻⁵ m |
| 500 | 2 × 10⁻⁶ m |
| 1000 | 10⁻⁶ m |

| Largest order | Rule |
|---|---|
| sin θ cannot pass 1 | n ≤ d / λ |

## All the example cases

### Case 1: find the spacing

λ = 600 nm, L = 2 m, d = 0.3 mm.

| Working | Δx |
|---|---|
| 600×10⁻⁹ × 2 / 0.3×10⁻³ | 4 mm |

### Case 2: find the wavelength

3rd bright stripe is 9 mm from centre, d = 0.5 mm, L = 3 m.

| Working | λ |
|---|---|
| x = 3λL/d | 500 nm |

### Case 3: dark stripe position

For Case 1, the 2nd dark stripe.

| Working | x |
|---|---|
| 1.5 × 4 mm | 6 mm |

### Case 4: two colours overlap

Where does the 4th bright of 450 nm meet a bright of 600 nm?

| Condition | Order for 600 nm |
|---|---|
| 4 × 450 = n × 600 | n = 3 |

### Case 5: single slit central width

λ = 500 nm, a = 0.1 mm, L = 1 m.

| Working | Width |
|---|---|
| 2 × 500×10⁻⁹ × 1 / 10⁻⁴ | 1 cm |

### Case 6: grating angle

500 lines per mm, λ = 500 nm, first order.

| sin θ | θ |
|---|---|
| 0.25 | about 14.5° |

### Case 7: how many lines appear

Same grating.

| n max = d/λ | Bright lines you can see |
|---|---|
| 4, but n = 4 sits at 90° | 7: the centre and 3 on each side |

## Try it

1. In a double slit, λ doubles. What happens to Δx?
2. For a single slit, what does a sin θ = λ mark?
3. Find d for a grating with 200 lines per mm.

> [!more] Answers
> 1. It doubles. 2. The first dark stripe. 3. 5 × 10⁻⁶ m.

## Quick recap

| Setup | Bright | Dark |
|---|---|---|
| double slit | d sin θ = nλ | (n − ½)λ |
| single slit | centre | a sin θ = nλ |
| grating | d sin θ = nλ | broad gaps |
