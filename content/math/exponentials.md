---
title: Exponentials
summary: Put the variable up in the power, read the two graph shapes, and solve equations by matching bases.
---

> [!aha] In `x²` the base moves. In `2ˣ` the power moves, and that one swap turns steady growth into explosive growth.

## Folding paper

Fold a sheet once and you have 2 layers. Fold again, 4. Every fold **multiplies** by 2.

| Folds x | 0 | 1 | 2 | 3 | 4 | 5 | 10 |
|---|---|---|---|---|---|---|---|
| Layers `2ˣ` | 1 | 2 | 4 | 8 | 16 | 32 | 1024 |
| Adding instead `2x` | 0 | 2 | 4 | 6 | 8 | 10 | 20 |

## Rules of exponents

| Rule | Formula | Example |
|---|---|---|
| same base, multiply | `aˣ · aʸ = aˣ⁺ʸ` | 2³ · 2⁴ = 2⁷ |
| same base, divide | `aˣ / aʸ = aˣ⁻ʸ` | 5⁶ / 5² = 5⁴ |
| power of a power | `(aˣ)ʸ = aˣʸ` | (3²)³ = 3⁶ |
| power of a product | `(ab)ˣ = aˣbˣ` | 6² = 2² · 3² |
| zero power | `a⁰ = 1` | 7⁰ = 1 |
| negative power | `a⁻ˣ = 1/aˣ` | 2⁻³ = 1/8 |
| fraction power | `aᵐᐟⁿ` = nth root of aᵐ | 8²ᐟ³ = 4 |

> [!warn] There is no rule for `aˣ + aʸ`. 2³ + 2² is 12, not 2⁵.

## The exponential function

```math
y = aˣ      with a > 0 and a ≠ 1
```

| Condition | Reason |
|---|---|
| a > 0 | a negative base gives no real value for powers like ½ |
| a ≠ 1 | 1ˣ is always 1, just a flat line |

## The two shapes

```widget
expgraph
```

| Feature | a > 1 (growth) | 0 < a < 1 (decay) |
|---|---|---|
| direction | increasing | decreasing |
| passes through | (0, 1) | (0, 1) |
| domain | ℝ | ℝ |
| range | y > 0 | y > 0 |
| flat side | far left, near 0 | far right, near 0 |
| one-to-one | yes | yes |

The graph never touches y = 0. That line is its **asymptote**.

## The same idea in Python

```python
def f(x, a=2):
    return a ** x          # ** means "to the power of"

for x in range(-2, 4):
    print(x, f(x))         # 0.25, 0.5, 1, 2, 4, 8
```

| Maths | Python |
|---|---|
| `2ˣ` | `2 ** x` |
| `eˣ` | `math.exp(x)` |
| `√2` | `2 ** 0.5` |

## The number e

e ≈ 2.718. It is the growth you get when growth is added continuously.

| Interest 100% a year, paid | 1 becomes after a year |
|---|---|
| once | 2 |
| twice | 2.25 |
| monthly | 2.613 |
| daily | 2.715 |
| every instant | e = 2.718… |

## Solving exponential equations

Because the function is one-to-one, equal values force equal powers.

```math
aˣ = aʸ   means   x = y
```

| Step | Do |
|---|---|
| 1 | write both sides with the same base |
| 2 | simplify each power |
| 3 | set the powers equal |
| 4 | check the answer in the original |

### Worked example

Solve `27ˣ⁻² = (1/9)ˣ⁺²`.

| Line | Working |
|---|---|
| same base 3 | (3³)ˣ⁻² = (3⁻²)ˣ⁺² |
| multiply powers | 3x − 6 = −2x − 4 |
| solve | 5x = 2 |
| answer | x = 2/5 |

## Exponential inequalities

| Base | When aˣ > aʸ | Sign |
|---|---|---|
| a > 1 | x > y | stays |
| 0 < a < 1 | x < y | flips |

## All the example cases

### Case 1: direct match

| Equation | Rewrite | x |
|---|---|---|
| `2ˣ = 64` | 2⁶ | 6 |
| `3ˣ = 1/27` | 3⁻³ | −3 |
| `5ˣ = 1` | 5⁰ | 0 |
| `4ˣ = 8` | 2²ˣ = 2³ | 3/2 |

### Case 2: both sides have x

`9ˣ = 3ˣ⁺⁵`

| Working | Answer |
|---|---|
| 2x = x + 5 | x = 5 |

### Case 3: hidden quadratic

`4ˣ − 6·2ˣ + 8 = 0`

| Step | Working |
|---|---|
| let t = 2ˣ | t² − 6t + 8 = 0 |
| factor | (t − 2)(t − 4) = 0 |
| back to x | 2ˣ = 2 or 2ˣ = 4 |
| answer | x = 1 or x = 2 |

### Case 4: a root that must be thrown away

`9ˣ − 2·3ˣ − 3 = 0`

| Step | Working |
|---|---|
| let t = 3ˣ | t² − 2t − 3 = 0 |
| factor | (t − 3)(t + 1) = 0 |
| t = −1 | impossible, since 3ˣ > 0 |
| answer | x = 1 |

### Case 5: take out a common factor

`2ˣ⁺² + 2ˣ = 40`

| Working | Answer |
|---|---|
| 2ˣ(4 + 1) = 40, so 2ˣ = 8 | x = 3 |

### Case 6: different bases, same power

`2ˣ = 7ˣ`

| Working | Answer |
|---|---|
| (2/7)ˣ = 1 | x = 0 |

### Case 7: inequalities

| Inequality | Working | Answer |
|---|---|---|
| `3ˣ > 81` | x > 4, sign stays | x > 4 |
| `(½)ˣ > ⅛` | (½)ˣ > (½)³, sign flips | x < 3 |
| `5ˣ ≤ 0` | never true | no solution |

### Case 8: growth and decay stories

| Story | Model | Value |
|---|---|---|
| 200 bacteria double every 3 h, after 12 h | 200 · 2⁴ | 3200 |
| 5000 baht at 2% a year, after 2 years | 5000 · 1.02² | 5202 |
| 160 g with half-life 5 days, after 20 days | 160 · (½)⁴ | 10 g |

```widget
halflife
```

## Try it

1. Solve `8ˣ = 32`.
2. Solve `25ˣ − 6·5ˣ + 5 = 0`.
3. Solve `(⅓)ˣ ≥ 9`.

> [!more] Answers
> 1. 3x = 5, so x = 5/3. 2. 5ˣ = 1 or 5, so x = 0 or 1. 3. Sign flips, x ≤ −2.

## Quick recap

| Idea | Picture | Note |
|---|---|---|
| `aˣ` | repeated multiplying | always positive |
| a > 1 | climbing wall | growth |
| a < 1 | slide down | decay |
| solving | match the bases | then match the powers |
