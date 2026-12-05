---
title: Logarithms
summary: A logarithm answers one question, "which power?", and its rules turn multiplying into adding.
---

> [!aha] A logarithm is a power in disguise. `log₂ 8` just asks: 2 to the what gives 8?

## Asking the question backwards

| Exponential asks | Logarithm asks |
|---|---|
| 2³ = ? | 2 to the ? = 8 |
| answer 8 | answer 3 |

```math
y = aˣ    means    x = logₐ y
```

| Power form | Log form |
|---|---|
| 2⁵ = 32 | log₂ 32 = 5 |
| 10³ = 1000 | log 1000 = 3 |
| 3⁻² = 1/9 | log₃ (1/9) = −2 |
| 7⁰ = 1 | log₇ 1 = 0 |
| 9^½ = 3 | log₉ 3 = ½ |

## What is allowed

| Part | Rule |
|---|---|
| base a | a > 0 and a ≠ 1 |
| inside y | y > 0 |
| answer | any real number |

> [!warn] `log 0` and `log (−5)` do not exist, because no power of a positive base gives 0 or a negative number.

## The graph is a mirror

```widget
loggraph
```

| Feature | `y = aˣ` | `y = logₐ x` |
|---|---|---|
| domain | ℝ | x > 0 |
| range | y > 0 | ℝ |
| passes through | (0, 1) | (1, 0) |
| asymptote | y = 0 | x = 0 |
| relation | f | f⁻¹, reflected in y = x |

| Base | Log graph |
|---|---|
| a > 1 | increasing |
| 0 < a < 1 | decreasing |

## The same idea in Python

```python
import math

print(math.log2(32))      # 5.0
print(math.log10(1000))   # 3.0
print(math.log(math.e))   # 1.0, log with base e
print(math.log(81, 3))    # 4.0, any base
```

`2 ** x` and `math.log2(x)` undo each other, like a `def` and its inverse.

## The properties

| Name | Rule | Example |
|---|---|---|
| product | `logₐ (MN) = logₐ M + logₐ N` | log₂ (4·8) = 2 + 3 |
| quotient | `logₐ (M/N) = logₐ M − logₐ N` | log₃ (81/3) = 4 − 1 |
| power | `logₐ Mⁿ = n logₐ M` | log₂ 4⁵ = 5 · 2 |
| base itself | `logₐ a = 1` | log₇ 7 = 1 |
| one | `logₐ 1 = 0` | log₇ 1 = 0 |
| undo | `a^(logₐ x) = x` | 2^(log₂ 9) = 9 |
| change base | `logₐ x = log x / log a` | log₄ 8 = 3/2 |
| swap | `logₐ b · log_b a = 1` | log₂ 8 · log₈ 2 = 1 |
| base power | `log with base aᵐ of xⁿ = (n/m) logₐ x` | log₈ 16 = 4/3 |

### Why multiplying becomes adding

Let `M = aᵖ` and `N = a^q`. Then `MN = aᵖ⁺q`, so the power needed for MN is p + q. The log rules are the exponent rules read from the other side.

| Exponent rule | Log rule |
|---|---|
| powers add when you multiply | logs add |
| powers subtract when you divide | logs subtract |
| powers multiply for a power of a power | the exponent jumps to the front |

> [!warn] `log (M + N)` has **no** rule. It is not log M + log N.

## Common log and natural log

| Name | Written | Base | Used for |
|---|---|---|---|
| common | log x | 10 | size of numbers, pH, decibels |
| natural | ln x | e | growth and decay, calculus |

### Characteristic and mantissa

Write the number in scientific form, then split the log.

| N | Scientific form | Characteristic | Mantissa | log N |
|---|---|---|---|---|
| 345 | 3.45 × 10² | 2 | log 3.45 = 0.5378 | 2.5378 |
| 3.45 | 3.45 × 10⁰ | 0 | 0.5378 | 0.5378 |
| 0.00345 | 3.45 × 10⁻³ | −3 | 0.5378 | −2.4622 |

The characteristic tells the size. A whole number with n digits has characteristic n − 1.

## All the example cases

Use log 2 = 0.3010 and log 3 = 0.4771.

### Case 1: evaluate directly

| Expression | Ask | Value |
|---|---|---|
| log₅ 125 | 5³ | 3 |
| log₄ 2 | 4^½ | ½ |
| log₂ ¼ | 2⁻² | −2 |
| ln e⁵ | e⁵ | 5 |
| log 0.001 | 10⁻³ | −3 |

### Case 2: build new values

| Find | Split | Value |
|---|---|---|
| log 6 | log 2 + log 3 | 0.7781 |
| log 8 | 3 log 2 | 0.9030 |
| log 5 | log 10 − log 2 | 0.6990 |
| log 1.5 | log 3 − log 2 | 0.1761 |
| log 12 | 2 log 2 + log 3 | 1.0791 |
| log 200 | log 2 + 2 | 2.3010 |

### Case 3: combine into one log

| Expression | Combine | Value |
|---|---|---|
| log 25 + log 4 | log 100 | 2 |
| log₂ 48 − log₂ 3 | log₂ 16 | 4 |
| 2 log₆ 3 + log₆ 4 | log₆ 36 | 2 |

### Case 4: expand

| Expression | Expanded |
|---|---|
| log (x²y) | 2 log x + log y |
| log (x / y³) | log x − 3 log y |
| log √x | ½ log x |

### Case 5: change of base

| Expression | Working | Value |
|---|---|---|
| log₉ 27 | base 3: 3/2 | 1.5 |
| log₂ 3 | 0.4771 / 0.3010 | about 1.585 |
| log₂ 5 · log₅ 8 | chain gives log₂ 8 | 3 |

### Case 6: how many digits

How many digits does 2⁵⁰ have?

| Step | Working |
|---|---|
| take log | 50 × 0.3010 = 15.05 |
| characteristic | 15 |
| digits | 16 |

## Try it

1. Evaluate log₃ 81.
2. Find log 18 using the values above.
3. Simplify log₂ 12 − log₂ 3.

> [!more] Answers
> 1. 4. 2. log 2 + 2 log 3 = 1.2552. 3. log₂ 4 = 2.

## Quick recap

| Idea | Picture | Note |
|---|---|---|
| log | "which power?" | inside must be positive |
| product | turns into a sum | quotient into a difference |
| power | slides to the front | n log M |
| graph | mirror of exponential | through (1, 0) |
