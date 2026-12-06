---
title: Polar form and roots
summary: Write a complex number by its size and angle, then multiply, raise to powers and take roots by adding and dividing angles.
---

> [!aha] In `a + bi` you walk across and then up. In polar form you turn to face the point and walk straight there. Multiplying then means **multiply the distances, add the turns**.

## Polar form

Distance `r` from 0 and angle `θ` from the positive real axis.

```math
z = a + bi = r (cos θ + i sin θ) = r cis θ
r = √(a² + b²)        a = r cos θ        b = r sin θ
```

`cis θ` is just short for `cos θ + i sin θ`.

| Step | How |
|---|---|
| 1. size | r = √(a² + b²) |
| 2. reference angle | tan α = ∣b/a∣ |
| 3. quadrant | look at the signs of a and b |
| 4. angle θ | Q1: α, Q2: π − α, Q3: π + α, Q4: 2π − α |

> [!warn] `arctan(b/a)` alone cannot tell Q1 from Q3, or Q2 from Q4. Always check the signs, or you point the wrong way.

### Case 1: to polar

| z | r | Quadrant and θ | Answer |
|---|---|---|---|
| ½ + (√3/2)i | 1 | Q1, tan θ = √3, θ = π/3 | cis(π/3) |
| √2 + √2 i | 2 | Q1, tan θ = 1, θ = π/4 | 2 cis(π/4) |
| −√3 + i | 2 | Q2, α = π/6, θ = 5π/6 | 2 cis(5π/6) |
| −4 − 4i | 4√2 | Q3, α = π/4, θ = 5π/4 | 4√2 cis(5π/4) |
| −3 | 3 | on the negative real axis, θ = π | 3 cis π |
| −5i | 5 | on the negative imaginary axis, θ = 3π/2 | 5 cis(3π/2) |

Axis points have no useful tan: read the angle straight off the picture. `1: 0`, `i: π/2`, `−1: π`, `−i: 3π/2`.

## Multiply and divide

```math
r₁ cis θ₁ · r₂ cis θ₂ = r₁r₂ cis (θ₁ + θ₂)
r₁ cis θ₁ / r₂ cis θ₂ = (r₁/r₂) cis (θ₁ − θ₂)
```

| Operation | Sizes | Angles |
|---|---|---|
| multiply | multiply | add |
| divide | divide | subtract |

### Case 2: both ways

z₁ = −3√3 + 3i = 6 cis(5π/6), z₂ = 1 + √3 i = 2 cis(π/3)

| Item | Working | Answer |
|---|---|---|
| z₁ z₂ | 6 · 2, 5π/6 + π/3 | 12 cis(7π/6) |
| z₁ / z₂ | 6 / 2, 5π/6 − π/3 | 3 cis(π/2) = 3i |

Check z₁/z₂ the long way: (−3√3 + 3i)(1 − √3 i) / 4 = 12i / 4 = 3i. ✓

> [!tip] If only the polar answer is wanted, **do not** go back to `a + bi` first. Convert each number once, then add or subtract angles.

## De Moivre: powers

```math
(r cis θ)ⁿ = rⁿ cis (nθ)
```

| Question | Convert | Power | Answer |
|---|---|---|---|
| (1 + i)⁸ | √2 cis(π/4) | (√2)⁸ cis 2π | 16 |
| (−1 + √3 i)⁵ | 2 cis(2π/3) | 32 cis(10π/3) | 32 cis(4π/3) |
| ((√3 + i)/(√3 − i))¹⁰ | 2 cis(π/6) and 2 cis(−π/6) | ratio cis(π/3), then ¹⁰ | cis(10π/3) = cis(4π/3) |

Subtract whole turns of 2π to keep the angle in one lap: 10π/3 − 2π = 4π/3.

## Roots

If `wⁿ = z` there are **exactly n** answers, equally spaced round a circle.

```math
z = r cis θ     ⟹     w_k = ⁿ√r · cis ( (θ + 2πk) / n )        k = 0, 1, …, n − 1
```

| Part | Meaning |
|---|---|
| ⁿ√r | the common size: all roots sit on one circle |
| (θ + 2πk)/n | start angle θ/n, then add 2π/n each time |
| k up to n − 1 | after n roots the angles repeat |

### Case 3: cube roots of 16i

16i = 16 cis(π/2), so size ∛16 = 2∛2, first angle π/6, step 2π/3.

| k | Angle | Root |
|---|---|---|
| 0 | π/6 | ∛16 cis(π/6) |
| 1 | π/6 + 2π/3 = 5π/6 | ∛16 cis(5π/6) |
| 2 | 5π/6 + 2π/3 = 3π/2 | ∛16 cis(3π/2) = −∛16 i |

### Case 4: 4th roots of ½ + (√3/2)i

It is cis(π/3): size 1, first angle π/12, step π/2.

| k | Angle |
|---|---|
| 0 | π/12 |
| 1 | 7π/12 |
| 2 | 13π/12 |
| 3 | 19π/12 |

### Case 5: 5th roots of 5 − 5√3 i

5 − 5√3 i = 10 cis(5π/3) (Q4). Size ⁵√10, first angle π/3, step 2π/5.

| k | Angle |
|---|---|
| 0 | π/3 |
| 1 | 11π/15 |
| 2 | 17π/15 |
| 3 | 23π/15 |
| 4 | 29π/15 |

> [!warn] Do not forget the **2π k**. Dividing only θ gives one root and misses the other n − 1.

## Square roots without polar form

For `z = a + bi` with size `r`:

```math
√z = ± ( √((r + a)/2) + s · √((r − a)/2) i )        s = +1 if b ≥ 0, −1 if b < 0
```

| z | r | Working | √z |
|---|---|---|---|
| −1 + √3 i | 2 | √(½) , √(3/2) | ±(1/√2 + √(3/2) i) |
| 3 + 4i | 5 | √4, √1 | ±(2 + i) |
| 8 − 6i | 10 | √9, √1, b < 0 | ±(3 − i) |
| −5 − 12i | 13 | √4, √9, b < 0 | ±(2 − 3i) |
| −9 | 9 | √0, √9 | ±3i |
| −25i | 25 | √(25/2), −√(25/2) | ±(5/√2)(1 − i) |

Check 3 + 4i: (2 + i)² = 4 + 4i − 1 = 3 + 4i ✓.

## The same idea in Python

```python
import cmath
z = -1 + 3 ** 0.5 * 1j
r, th = cmath.polar(z)          # (2.0, 2.094...) = 2 cis(2π/3)
print(z ** 5)                   # about 32 cis(4π/3)
print(cmath.sqrt(3 + 4j))       # (2+1j)
```

## Try it

1. Write −2 + 2i as r cis θ.
2. Find (cis(π/6))¹² .
3. Multiply 3 cis(π/5) by 2 cis(3π/10).
4. List the square roots of 4 cis(π/2).

> [!more] Answers
> 1. 2√2 cis(3π/4).
> 2. cis(2π) = 1.
> 3. 6 cis(π/2) = 6i.
> 4. Size 2, angles π/4 and 5π/4: 2 cis(π/4) = √2 + √2 i, and its negative −√2 − √2 i.

## Quick recap

| Idea | Rule |
|---|---|
| polar | z = r cis θ, check the quadrant |
| × and ÷ | × or ÷ the sizes, + or − the angles |
| power | rⁿ cis nθ |
| n roots | ⁿ√r cis((θ + 2πk)/n), k = 0 … n − 1 |
| √(a + bi) | ±(√((r + a)/2) + s√((r − a)/2) i) |
