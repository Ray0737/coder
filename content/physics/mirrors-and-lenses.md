---
title: Mirrors and lenses
summary: Treat light as straight rays to explain mirrors, bending at surfaces, total internal reflection and images.
---

> [!aha] One equation, 1/f = 1/s + 1/s′, covers both mirrors and lenses. The signs do the rest.

## Reflection

| Rule |
|---|
| angle of incidence = angle of reflection |
| both measured from the normal |

### Plane mirror image

| Property | Value |
|---|---|
| distance | as far behind as the object is in front |
| size | same |
| way up | upright, left and right swapped |
| type | virtual |

```widget
mirrorplane
```

## Refraction and Snell's law

```math
n = c / v                n₁ sin θ₁ = n₂ sin θ₂
```

| Material | n |
|---|---|
| vacuum, air | 1.00 |
| water | 1.33 |
| glass | about 1.5 |
| diamond | 2.42 |

```widget
snell
```

| Going into | Ray bends |
|---|---|
| higher n (slower) | toward the normal |
| lower n (faster) | away from the normal |

### Apparent depth

```math
apparent depth = real depth × (n of viewer side / n of object side)
```

A pool 2 m deep looks about 1.5 m deep from above.

## Total internal reflection

```math
sin θc = n₂ / n₁        needs n₁ > n₂
```

| Incidence | Result |
|---|---|
| below θc | mostly passes through |
| at θc | skims the surface |
| above θc | all reflects |

Used in optical fibre, binocular prisms and the sparkle of diamond.

## Dispersion

| Colour | n in glass | Bending |
|---|---|---|
| red | smallest | least |
| violet | largest | most |

## Curved mirrors and thin lenses

| Device | Shape effect | Focal length f |
|---|---|---|
| concave mirror | gathers | + |
| convex mirror | spreads | − |
| convex lens | gathers | + |
| concave lens | spreads | − |

Mirror: `f = R / 2`.

## Points on a mirror or lens

| Point | Name | Meaning |
|---|---|---|
| P | pole (mirror) | middle of the mirror surface |
| O | optical centre (lens) | middle of the lens |
| F | focus | where parallel rays meet, or seem to come from |
| C | centre of curvature (mirror) | centre of the sphere the mirror is cut from, PC = 2f |
| 2F | twice the focal length (lens) | plays the role of C |

## Easy rays for a curved mirror

| Ray goes in | Comes back |
|---|---|
| parallel to the axis | through F (convex: as if from F) |
| through F (convex: toward F) | parallel to the axis |
| through C (convex: toward C) | straight back on itself |
| to the pole P | at the same angle on the other side of the axis |

> [!tip] Drag the slider, or press a stage button. Solid lines are real light. Dashed lines are where the light only seems to come from. The diagrams below draw only two rays: the parallel ray and the ray to the pole P.

### Concave mirror: gathers light

```widget
mirrorconcave
```

| Object at | s | s′ | M | Image |
|---|---|---|---|---|
| beyond C | 30 cm | 15 cm | −0.5 | real, inverted, smaller |
| C | 20 cm | 20 cm | −1 | real, inverted, same size |
| between C and F | 15 cm | 30 cm | −2 | real, inverted, bigger |
| F | 10 cm | none | | rays leave parallel |
| inside F | 5 cm | −10 cm | +2 | virtual, upright, bigger |

### Convex mirror: spreads light

```widget
mirrorconvex
```

| s | s′ | M | Image |
|---|---|---|---|
| 30 cm | −7.5 cm | +0.25 | virtual, upright, smaller |
| 15 cm | −6 cm | +0.4 | virtual, upright, smaller |
| 5 cm | −3.33 cm | +0.67 | virtual, upright, smaller |

## Three easy rays for a convex lens

| Ray goes in | Comes out |
|---|---|
| parallel to the axis | through the far focus |
| through the centre | straight on |
| through the near focus | parallel to the axis |

The diagram draws two of them: the parallel ray and the ray through the centre.

```widget
lensconvex
```

## Concave lens: spreads light

| Ray goes in | Comes out |
|---|---|
| parallel to the axis | as if from the near focus |
| through the centre | straight on |
| toward the far focus | parallel to the axis |

```widget
lensconcave
```

## The equations

```math
1/f = 1/s + 1/s′          M = −s′/s = h′/h
```

| Sign | Positive means | Negative means |
|---|---|---|
| s′ | real image | virtual image |
| M | upright | upside down |
| size of M | above 1 is bigger | below 1 is smaller |

## Convex lens or concave mirror, all positions

| Object at | Image | Type | Size | Used in |
|---|---|---|---|---|
| very far | at F | real, inverted | tiny | telescope |
| beyond 2F | between F and 2F | real, inverted | smaller | camera, eye |
| at 2F | at 2F | real, inverted | same | copier |
| between F and 2F | beyond 2F | real, inverted | bigger | projector |
| at F | no image | rays leave parallel | | torch |
| inside F | same side as object | virtual, upright | bigger | magnifier |

## Concave lens or convex mirror

| Object anywhere | Image |
|---|---|
| in front | virtual, upright, smaller |

## Eyes

| Problem | Image forms | Fix |
|---|---|---|
| short sight | in front of the retina | concave lens |
| long sight | behind the retina | convex lens |

Lens power: `P = 1/f` in dioptres, with f in metres.

## All the example cases

f = 10 cm, convex lens.

### Case 1: far object

| s | s′ | M |
|---|---|---|
| 30 cm | 15 cm | −0.5 |

### Case 2: at 2F

| s | s′ | M |
|---|---|---|
| 20 cm | 20 cm | −1 |

### Case 3: between F and 2F

| s | s′ | M |
|---|---|---|
| 15 cm | 30 cm | −2 |

### Case 4: inside F

| s | s′ | M |
|---|---|---|
| 5 cm | −10 cm | +2 |

### Case 5: concave lens, f = −10 cm

| s | s′ | M |
|---|---|---|
| 10 cm | −5 cm | +0.5 |

### Case 6: convex mirror, R = 40 cm

| f | s | s′ | M |
|---|---|---|---|
| −20 cm | 30 cm | −12 cm | +0.4 |

### Case 7: Snell

Air to water, θ₁ = 53°, n = 4/3.

| sin θ₂ | θ₂ |
|---|---|
| 0.8 × 3/4 = 0.6 | 37° |

### Case 8: critical angle

| Boundary | sin θc | θc |
|---|---|---|
| water to air | 0.75 | about 49° |
| glass to air | 0.67 | about 42° |

## Try it

1. f = 20 cm, s = 60 cm. Find s′.
2. Which mirror is used on a shop corner for a wide view?
3. A lens has f = 0.5 m. Find its power.

> [!more] Answers
> 1. 30 cm. 2. Convex. 3. 2 dioptres.

## Quick recap

| Idea | Rule | Note |
|---|---|---|
| bending | n₁ sin θ₁ = n₂ sin θ₂ | from the normal |
| total reflection | above θc | slow to fast only |
| image | 1/f = 1/s + 1/s′ | signs matter |
| size | M = −s′/s | negative is inverted |
