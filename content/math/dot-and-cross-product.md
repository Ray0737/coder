---
title: Dot and cross product
summary: Two ways to multiply vectors, one gives a number about alignment, one gives a new arrow about area.
---

> [!aha] Dot asks "how much do these point the same way?" Cross asks "how much area do they open up?"

## Two products

| | Dot `u · v` | Cross `u × v` |
|---|---|---|
| result | a number | a vector |
| size formula | u v cos θ | u v sin θ |
| biggest when | parallel | perpendicular |
| zero when | perpendicular | parallel |
| order | u · v = v · u | u × v = −(v × u) |

Here u and v without direction marks mean their sizes.

## Dot product

```math
u · v = u v cos θ = x₁x₂ + y₁y₂ + z₁z₂
```

```widget
dotproj
```

| θ | cos θ | Dot is |
|---|---|---|
| 0° | 1 | u v, the largest |
| acute | positive | positive |
| 90° | 0 | 0 |
| obtuse | negative | negative |
| 180° | −1 | −u v |

### Uses of the dot product

| Want | Formula |
|---|---|
| angle between | `cos θ = (u · v) / (u v)` |
| perpendicular test | `u · v = 0` |
| length squared | `v · v = v²` |
| projection length of u on v | `(u · v) / v` |
| projection vector | `((u · v) / v²) v` |
| work | `W = F · s` |

## Cross product

Only in 3D. The result is at right angles to **both** inputs.

```math
u × v = (y₁z₂ − z₁y₂) i + (z₁x₂ − x₁z₂) j + (x₁y₂ − y₁x₂) k
```

| Right hand | Point |
|---|---|
| fingers | along u |
| curl them | toward v |
| thumb | direction of u × v |

| Pair | Result |
|---|---|
| i × j | k |
| j × k | i |
| k × i | j |
| j × i | −k |
| i × i | 0 |

## Area and volume

```widget
crossarea
```

| Shape | Formula |
|---|---|
| parallelogram | size of u × v |
| triangle | half of that |
| box with edges u, v, w | absolute value of u · (v × w) |
| pyramid on three edges (tetrahedron) | one sixth of the box |

## The same idea in Python

```python
def dot(u, v):
    return sum(a * b for a, b in zip(u, v))

def cross(u, v):
    a, b, c = u
    d, e, f = v
    return [b * f - c * e, c * d - a * f, a * e - b * d]

print(dot([1, 2, 2], [2, -2, 1]))      # 0, perpendicular
print(cross([1, 0, 0], [0, 1, 0]))     # [0, 0, 1]
```

## All the example cases

### Case 1: dot from components

| u | v | u · v |
|---|---|---|
| 2i + 3j | 4i − j | 5 |
| i + 2j + 3k | 4i + 5j + 6k | 32 |
| 3i + 4j | −4i + 3j | 0 |

### Case 2: dot from size and angle

| Sizes | θ | u · v |
|---|---|---|
| 4, 5 | 60° | 10 |
| 4, 5 | 90° | 0 |
| 4, 5 | 120° | −10 |

### Case 3: find the angle

`u = i + j`, `v = i`

| Working | Angle |
|---|---|
| cos θ = 1/√2 | 45° |

### Case 4: find k for a right angle

`ki + 2j` and `3i − 6j`

| Working | Answer |
|---|---|
| 3k − 12 = 0 | k = 4 |

### Case 5: projection

u = 3i + 4j onto v = i

| Projection length | Projection vector |
|---|---|
| 3 | 3i |

### Case 6: size of a sum

```math
size(u + v)² = u² + v² + 2 (u · v)
```

| u, v, u · v | Size of sum |
|---|---|
| 3, 4, 0 | 5 |
| 2, 3, 6 | 5 |
| 5, 5, −25 | 0 |

### Case 7: work done

Force 3i + 4j N moves an object 5i m.

| Working | Work |
|---|---|
| 3·5 + 4·0 | 15 J |

### Case 8: a cross product

`u = i + 2j + 3k`, `v = 4i + 5j + 6k`

| Component | Working |
|---|---|
| i | 2·6 − 3·5 = −3 |
| j | 3·4 − 1·6 = 6 |
| k | 1·5 − 2·4 = −3 |

Check: dotting −3i + 6j − 3k with u gives −3 + 12 − 9 = 0.

### Case 9: triangle area

Corners (0,0,0), (3,0,0), (0,4,0).

| Cross | Size | Area |
|---|---|---|
| 12k | 12 | 6 |

## Try it

1. Find (2i − j) · (i + 5j).
2. Are 2i + 3j and 6i − 4j perpendicular?
3. Find the area of the parallelogram on 2i and 3j.

> [!more] Answers
> 1. −3. 2. Yes, 12 − 12 = 0. 3. 6.

## Quick recap

| Product | Gives | Zero means |
|---|---|---|
| dot | number | perpendicular |
| cross | vector | parallel |
| dot use | angle, work, projection | |
| cross use | area, normal direction, torque | |
