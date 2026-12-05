---
title: Log equations
summary: Solve equations and inequalities with logs, always check the inside, and use logs on real scales.
---

> [!aha] Two tools only: join the logs into one, or take a log of both sides. Then check that nothing inside went negative.

## The four moves

| Equation looks like | Move |
|---|---|
| `logₐ (stuff) = number` | rewrite as a power |
| `logₐ P = logₐ Q` | set P = Q |
| several logs added | combine first |
| `aˣ = b` with bases that will not match | take log of both sides |

## Always check

| After solving | Test |
|---|---|
| every log in the **original** equation | inside > 0 |
| every base containing x | base > 0 and ≠ 1 |

### Worked example

Solve `log₂ x + log₂ (x − 2) = 3`.

| Line | Working |
|---|---|
| combine | log₂ (x(x − 2)) = 3 |
| power form | x² − 2x = 8 |
| factor | (x − 4)(x + 2) = 0 |
| check x = −2 | log₂ (−2) does not exist |
| answer | x = 4 |

## Logarithmic inequalities

| Base | logₐ P > logₐ Q means | And also |
|---|---|---|
| a > 1 | P > Q | P > 0, Q > 0 |
| 0 < a < 1 | P < Q, sign flips | P > 0, Q > 0 |

## All the example cases

### Case 1: one log equals a number

| Equation | Power form | x |
|---|---|---|
| log₃ x = 4 | x = 3⁴ | 81 |
| log₂ (x − 1) = 5 | x − 1 = 32 | 33 |
| ln x = 2 | x = e² | about 7.39 |

### Case 2: the unknown is the base

| Equation | Power form | x |
|---|---|---|
| logₓ 49 = 2 | x² = 49 | 7 (reject −7) |
| logₓ 8 = 3 | x³ = 8 | 2 |

### Case 3: log equals log

`log (3x − 2) = log (x + 6)`

| Working | Check | Answer |
|---|---|---|
| 3x − 2 = x + 6 | both insides are 10 | x = 4 |

### Case 4: difference of logs

`log₃ (x + 6) − log₃ x = 2`

| Working | Answer |
|---|---|
| (x + 6)/x = 9, so 8x = 6 | x = ¾ |

### Case 5: hidden quadratic

`(log₂ x)² − 5 log₂ x + 6 = 0`

| Step | Working |
|---|---|
| let t = log₂ x | t² − 5t + 6 = 0 |
| t | 2 or 3 |
| x | 4 or 8 |

### Case 6: take log of both sides

`3ˣ = 20` with log 2 = 0.3010, log 3 = 0.4771

| Line | Working |
|---|---|
| log both sides | x log 3 = log 20 |
| solve | x = 1.3010 / 0.4771 |
| answer | x ≈ 2.727 |

### Case 7: two different bases

`2ˣ⁺¹ = 3ˣ`

| Line | Working |
|---|---|
| log both sides | (x + 1) log 2 = x log 3 |
| collect x | x (log 3 − log 2) = log 2 |
| answer | x = 0.3010 / 0.1761 ≈ 1.71 |

### Case 8: inequalities

| Inequality | Working | Answer |
|---|---|---|
| log₂ (x − 1) < 3 | 0 < x − 1 < 8 | 1 < x < 9 |
| log with base ½ of x > 2 | sign flips, x < ¼, and x > 0 | 0 < x < ¼ |

## Where logs live in real life

A log scale squeezes huge ranges into small numbers.

| Scale | Formula | One step up means |
|---|---|---|
| sound level (dB) | `10 log (I / I₀)` | +10 dB is 10 times the intensity |
| pH | `−log [H⁺]` | 1 pH less is 10 times more acid |
| Richter | based on log of amplitude | +1 is 10 times the shaking |

### Doubling time

How long until money at 7% a year doubles?

| Line | Working |
|---|---|
| model | 1.07ᵗ = 2 |
| log both sides | t = log 2 / log 1.07 |
| with log 1.07 = 0.0294 | t ≈ 10.2 years |

### Half-life backwards

A sample drops from 80 g to 5 g with a half-life of 6 days. How long?

| Working | Answer |
|---|---|
| 5/80 = 1/16 = (½)⁴, so 4 half-lives | 24 days |

## Logs in algorithms

```python
n, steps = 1_000_000, 0
while n > 1:
    n //= 2          # throw half away each time
    steps += 1
print(steps)         # 19, about log2 of a million
```

| Items | Check one by one | Halve each time |
|---|---|---|
| 1,000 | 1,000 steps | about 10 |
| 1,000,000 | 1,000,000 steps | about 20 |

## Try it

1. Solve log₅ (2x − 1) = 2.
2. Solve log x + log (x − 3) = 1.
3. Solve 5ˣ = 2, using log 2 = 0.3010 and log 5 = 0.6990.

> [!more] Answers
> 1. x = 13. 2. x² − 3x − 10 = 0, so x = 5 only. 3. x ≈ 0.431.

## Quick recap

| Idea | Do | Watch |
|---|---|---|
| single log | power form | base |
| many logs | combine | check each inside |
| stubborn bases | log both sides | power comes down |
| inequality | base < 1 flips | domain still applies |
