---
title: Vector basics
summary: Arrows with size and direction, written as components in 2D and 3D, then added, scaled and measured.
---

> [!aha] A vector is walking instructions: so far right, so far up. Where you start does not matter. Honestly, a vector is just analytic geometry wearing a physics costume. The points and Pythagoras are from analytic geometry, and "size with a direction" is the physics idea behind force and velocity.

> **Vector, from Despicable Me:**
> "It's a mathematical term, a quantity represented by an arrow with both direction and magnitude. Vector! That's me, because I commit crimes with both direction and magnitude. Oh yeah!"

## Scalar or vector

| Scalar: a number | Vector: a number with a direction |
|---|---|
| mass 5 kg | force 5 N downward |
| speed 60 km/h | velocity 60 km/h north |
| distance | displacement |

## Writing a vector

| Style | Example |
|---|---|
| two points | vector AB, from A to B |
| column | `[3, 4]` written top to bottom |
| unit vectors | `3i + 4j` |
| 3D | `2i − j + 5k` |

```math
vector AB = end − start = (x₂ − x₁) i + (y₂ − y₁) j
```

| A | B | AB | BA |
|---|---|---|---|
| (1, 2) | (4, 6) | 3i + 4j | −3i − 4j |
| (0, 5) | (2, 1) | 2i − 4j | −2i + 4j |

## Length

The arrow is the diagonal of a walk, so use Pythagoras.

```math
size of v = √(x² + y²)            3D: √(x² + y² + z²)
```

| Vector | Size |
|---|---|
| 3i + 4j | 5 |
| −5i + 12j | 13 |
| i + 2j + 2k | 3 |
| 2i − 3j + 6k | 7 |

## Direction

| Wanted | Formula |
|---|---|
| angle from the x-axis | `tan θ = y / x`, then check the quadrant |
| components from size r and angle θ | `x = r cos θ`, `y = r sin θ` |
| unit vector along v | v divided by its size |

| v | Unit vector |
|---|---|
| 3i + 4j | 0.6i + 0.8j |
| i + 2j + 2k | (i + 2j + 2k)/3 |

## Adding vectors

```widget
vecadd
```

| Way | How |
|---|---|
| head to tail | start the second arrow where the first ends |
| parallelogram | both from one point, take the diagonal |
| components | add i with i, j with j, k with k |

```math
(a i + b j) + (c i + d j) = (a + c) i + (b + d) j
```

## Subtract and scale

| Operation | Meaning |
|---|---|
| −v | same length, opposite way |
| u − v | u + (−v), the arrow from tip of v to tip of u |
| kv, k > 0 | stretched, same way |
| kv, k < 0 | stretched, reversed |

## Parallel and equal

| Relation | Test |
|---|---|
| equal | same components |
| parallel | u = k v for some number k ≠ 0 |
| points A, B, C on a line | AB parallel to AC |

## Vectors in 3D

Same walk, one more step: right (x), forward (y), then up (z).

```widget
vec3d
```

| Unit vector | Column | Points along |
|---|---|---|
| i | (1, 0, 0) | x |
| j | (0, 1, 0) | y |
| k | (0, 0, 1) | z |

### Size: Pythagoras twice

```math
floor² = x² + y²
size² = floor² + z² = x² + y² + z²
```

| v | Floor | Then up | Size |
|---|---|---|---|
| (3, 4, 12) | √(9 + 16) = 5 | √(25 + 144) | 13 |
| (2, 3, 6) | √13 | √(13 + 36) | 7 |
| (1, 2, 2) | √5 | √(5 + 4) | 3 |

### From point to point

```math
AB = (x₂ − x₁) i + (y₂ − y₁) j + (z₂ − z₁) k
```

| Find, with A(1, 2, 3) and B(3, 5, 9) | Working | Result |
|---|---|---|
| AB | (3 − 1, 5 − 2, 9 − 3) | (2, 3, 6) |
| BA | −AB | (−2, −3, −6) |
| distance | √(4 + 9 + 36) | 7 |
| midpoint | ((1 + 3)/2, (2 + 5)/2, (3 + 9)/2) | (2, 3.5, 6) |
| unit vector along AB | AB / 7 | (2/7, 3/7, 6/7) |

### Direction angles

In 3D one angle is not enough. Measure the angle to each axis.

```math
cos α = x / size,   cos β = y / size,   cos γ = z / size
cos² α + cos² β + cos² γ = 1
```

| Axis, for v = (2, 3, 6) | cos | Angle |
|---|---|---|
| x | 2/7 | about 73.4° |
| y | 3/7 | about 64.6° |
| z | 6/7 | about 31.0° |

### 3D case 1: combine

Let `u = i + 2j + 2k` and `v = 2i − j + 3k`.

| Find | Result | Size |
|---|---|---|
| u + v | 3i + j + 5k | √35 |
| u − v | −i + 3j − k | √11 |
| 3u | 3i + 6j + 6k | 9 |
| 2u − v | 5j + k | √26 |

### 3D case 2: parallel or not

| Pair | Parallel? | Why |
|---|---|---|
| (1, −2, 3), (−2, 4, −6) | yes | k = −2 |
| (1, 2, 3), (2, 4, 5) | no | 2, 2, 5/3 |

### 3D case 3: three points on one line

| A, B, C | AB | AC | Verdict |
|---|---|---|---|
| (1, 1, 1), (2, 3, 4), (4, 7, 10) | (1, 2, 3) | (3, 6, 9) | AC = 3 AB, one line |

### 3D case 4: dividing points

| Wanted | Working | Point |
|---|---|---|
| AP : PB = 1 : 2, A(1, 2, 3), B(7, 5, 9) | (2A + B)/3 | (3, 3, 5) |
| centroid of (0, 0, 0), (3, 0, 0), (0, 6, 9) | (A + B + C)/3 | (1, 2, 3) |

### 3D case 5: three forces at right angles

| Forces | Resultant |
|---|---|
| 2 N (x), 3 N (y), 6 N (z) | √(4 + 9 + 36) = 7 N |

```python
import math

A, B = (1, 2, 3), (3, 5, 9)
AB = [b - a for a, b in zip(A, B)]
d = math.sqrt(sum(v * v for v in AB))

print(AB, d)                          # [2, 3, 6] 7.0
print([v / d for v in AB])            # unit vector
print(math.dist(A, B))                # 7.0, built in
```

### Minecraft: Y is up

> [!warn] Most maths and physics books draw **z** as height. Minecraft uses **Y** as height (elevation). Real space has no built-in axis names, it is only a convention, and many game engines also pick Y up.

```widget
mcaxes
```

| Direction | Maths class | Minecraft |
|---|---|---|
| east | +x | +X |
| north | +y | −Z |
| up | +z | +Y |
| flat ground | x, y | X, Z |
| gravity points along | (0, 0, −1) | (0, −1, 0) |

```math
maths (x, y, z)  →  Minecraft (x, z, −y)
size = √(X² + Y² + Z²)          flat distance = √(X² + Z²)
```

| Case (X, Y, Z) | Vector | Answer |
|---|---|---|
| walk from (100, 64, 200) to a village at (130, 64, 240) | (30, 0, 40) | 50 blocks, same height |
| dig from (100, 64, 200) to ore at (102, 58, 203) | (2, −6, 3) | 7 blocks, 6 of height lost |
| build a tower straight up 20 | (0, 20, 0) | only Y changes |
| Nether portal for Overworld (800, 70, −1600) | (800/8, Y, −1600/8) | X = 100, Z = −200. Y is not divided |

```python
import math

def to_minecraft(x, y, z):            # maths axes (z up) to Minecraft axes (Y up)
    return (x, z, -y)

def flat_distance(a, b):              # ignore height: only X and Z
    return math.hypot(b[0] - a[0], b[2] - a[2])

print(to_minecraft(3, 4, 5))                          # (3, 5, -4)
print(flat_distance((100, 64, 200), (130, 70, 240)))  # 50.0
```

### 3D try it

1. Find the size of (2, 6, 3).
2. Find the distance from (1, 0, 2) to (5, 4, 9).
3. For which k is (2, k, 6) parallel to (1, 2, 3)?

> [!more] 3D answers
> 1. 7. 2. 9. 3. k = 4.

## Cramer's rule: split a vector

> [!aha] "How much of u and how much of v make w?" is two equations in two unknowns, so Cramer answers it with three determinants.

```math
w = a u + b v      →      uₓa + vₓb = wₓ
                          uᵧa + vᵧb = wᵧ

D = uₓvᵧ − vₓuᵧ        a = (wₓvᵧ − vₓwᵧ) / D        b = (uₓwᵧ − wₓuᵧ) / D
```

Put u and v in the **columns**. For `a`, swap w into the u column. For `b`, swap w into the v column.

### Cramer case 1: 2D

Write `w = 8i + 9j` using `u = 2i + j` and `v = i + 3j`.

| Determinant | Matrix | Value | Unknown |
|---|---|---|---|
| D | {mx:2 1;1 3} | 5 | |
| Dₐ (column 1) | {mx:8 1;9 3} | 15 | a = 3 |
| D_b (column 2) | {mx:2 8;1 9} | 10 | b = 2 |

So **w = 3u + 2v**. Check: 3(2i + j) + 2(i + 3j) = 8i + 9j ✓

### Cramer case 2: negative D

`w = 5i + j`, `u = i + j`, `v = i − j`

| Determinant | Matrix | Value | Unknown |
|---|---|---|---|
| D | {mx:1 1;1 −1} | −2 | |
| Dₐ | {mx:5 1;1 −1} | −6 | a = 3 |
| D_b | {mx:1 5;1 1} | −4 | b = 2 |

### Cramer case 3: 3D

`w = 3i + 4j + 5k` from `u = i + k`, `v = j + k`, `t = i + j`. Solve `w = au + bv + ct`.

| Determinant | Matrix | Value | Unknown |
|---|---|---|---|
| D | {mx:1 0 1;0 1 1;1 1 0} | −2 | |
| Dₐ | {mx:3 0 1;4 1 1;5 1 0} | −4 | a = 2 |
| D_b | {mx:1 3 1;0 4 1;1 5 0} | −6 | b = 3 |
| D_c | {mx:1 0 3;0 1 4;1 1 5} | −2 | c = 1 |

> [!warn] If `D = 0`, Cramer cannot be used: u and v are parallel (2D), or the three vectors lie in one plane (3D). Then w has either no split or endlessly many.

## The same idea in Python

```python
import math

def add(u, v):
    return [a + b for a, b in zip(u, v)]

def size(v):
    return math.sqrt(sum(a * a for a in v))

print(add([3, 4], [1, -2]))   # [4, 2]
print(size([3, 4]))           # 5.0
print(size([1, 2, 2]))        # 3.0
```

## All the example cases

Let `u = 2i + j` and `v = −i + 3j`.

### Case 1: combine

| Find | Result |
|---|---|
| u + v | i + 4j |
| u − v | 3i − 2j |
| 3u | 6i + 3j |
| 2u − v | 5i − j |

### Case 2: sizes

| Find | Value |
|---|---|
| size of u | √5 |
| size of v | √10 |
| size of u + v | √17 |

The size of a sum is usually **smaller** than the sum of sizes.

### Case 3: two forces at right angles

| Forces | Resultant | Angle from the 6 N force |
|---|---|---|
| 6 N and 8 N | 10 N | about 53° |

### Case 4: same line

| Forces of 6 N and 8 N | Resultant |
|---|---|
| same direction | 14 N, the largest possible |
| opposite | 2 N, the smallest possible |

### Case 5: any angle between

```math
R² = P² + Q² + 2PQ cos θ
```

| P, Q | θ | R |
|---|---|---|
| 5, 5 | 60° | 5√3 |
| 5, 5 | 120° | 5 |
| 3, 4 | 90° | 5 |

### Case 6: split into components

| Vector | x part | y part |
|---|---|---|
| 10 at 37° | 8 | 6 |
| 10 at 90° | 0 | 10 |
| 10 at 180° | −10 | 0 |
| 10 at 240° | −5 | −8.66 |

### Case 7: midpoint and section

| Point P on AB | Position vector |
|---|---|
| midpoint | (a + b)/2 |
| AP : PB = m : n | (n a + m b)/(m + n) |

### Case 8: parallel check

| Pair | Parallel? |
|---|---|
| 2i + 4j and 3i + 6j | yes, k = 1.5 |
| 2i + 4j and −i − 2j | yes, opposite |
| i + j and i − j | no |

## Try it

1. A is (2, 1) and B is (7, 13). Find AB and its size.
2. Find the unit vector along 6i − 8j.
3. For which k is `ki + 6j` parallel to `2i + 3j`?

> [!more] Answers
> 1. 5i + 12j, size 13. 2. 0.6i − 0.8j. 3. k = 4.

## Quick recap

| Idea | Picture | Note |
|---|---|---|
| vector | walking instructions | start point free |
| size | diagonal | Pythagoras |
| add | head to tail | add components |
| unit vector | length 1 | divide by size |
