---
title: Domain and range
summary: Pair inputs with outputs, and find out when a pairing deserves to be called a function.
---

> [!aha] A function is a vending machine you can trust: press one button and you always get exactly one thing.

## Relations

A **relation** from A to B is any set of ordered pairs taken from `A × B`.

| Word | Meaning | For r = {(1, a), (2, a), (3, b)} |
|---|---|---|
| Domain | all first members | {1, 2, 3} |
| Range | all second members | {a, b} |
| Inverse r⁻¹ | swap every pair | {(a, 1), (a, 2), (b, 3)} |

## Functions

A relation is a **function** when no input has two different outputs.

```widget
mapping
```

| Test | How |
|---|---|
| From pairs | no first member repeats with a different second |
| From a graph | **vertical line test**: no vertical line crosses twice |
| From an equation | solve for y and see if you get one value |

| Equation | Function? | Why |
|---|---|---|
| `y = x²` | yes | one y for each x |
| `y² = x` | no | x = 4 gives y = ±2 |
| `x² + y² = 9` | no | a circle fails the vertical line test |
| `y = abs(x)` | yes | one y for each x |

## The same idea in Python

If you have done Basic Python, you already know functions. `f(x) = 2x + 1` is a `def` that takes an **argument** and gives a value back with `return`.

```python
def f(x):              # x is the argument (the input)
    return 2 * x + 1   # return is the output

print(f(3))    # 7
print(f(10))   # 21
```

A function with two inputs just takes two arguments.

```python
def add(a, b):
    return a + b

print(add(2, 5))   # 7
```

| In maths | In Python |
|---|---|
| name `f` | `def f` |
| the variable x | the argument `x` |
| the rule `2x + 1` | `return 2 * x + 1` |
| `f(3)` | `f(3)`, a function call |
| domain | the values you are allowed to pass in |
| range | all the values that can be returned |
| value outside the domain | an error |

```python
def g(x):
    return 1 / (x - 2)

g(5)    # 0.333..., fine
g(2)    # ZeroDivisionError: 2 is not in the domain
```

## Finding the domain

Ask what would break the machine.

| Expression | Rule | Example domain |
|---|---|---|
| polynomial | anything goes | `x² + 1`: ℝ |
| `1 / g(x)` | g(x) ≠ 0 | `1/(x − 2)`: x ≠ 2 |
| `√g(x)` | g(x) ≥ 0 | `√(x − 3)`: x ≥ 3 |
| `1 / √g(x)` | g(x) > 0 | `1/√x`: x > 0 |

## Finding the range

| Method | Use it for | Example |
|---|---|---|
| Know the shape | squares, roots, absolute value | `x² + 1`: y ≥ 1 |
| Solve for x | fractions | `y = 1/(x − 2)` gives x = 2 + 1/y, so y ≠ 0 |
| Complete the square | quadratics | `x² − 4x = (x − 2)² − 4`: y ≥ −4 |

## One-to-one and onto

| Type | Meaning |
|---|---|
| One-to-one | different inputs give different outputs |
| Onto B | every member of B is used |
| Correspondence | both: a perfect pairing |

## Why one output matters

If a thermometer could show two temperatures at once, you could not use it. A function promises that the input settles the output. The reverse is not promised: two different times of day can share one temperature, and that is perfectly fine.

## All the example cases

### Case 1: function or not

| Relation | Function? | Reason |
|---|---|---|
| {(1,2), (2,3), (3,4)} | yes | no repeated first member |
| {(1,5), (2,5), (3,5)} | yes | repeated outputs are fine |
| {(1,2), (1,3)} | no | 1 has two outputs |
| {(1,2), (1,2)} | yes | the same pair twice |
| `y = 3x − 1` | yes | one y each |
| `x = 4` | no | one x, every y |
| `y = 4` | yes | constant function |
| `abs(y) = x` | no | y = ±x |
| `y = √x` | yes | √ means the positive root |
| `y³ = x` | yes | one real cube root |

### Case 2: every domain type

| Function | Condition | Domain |
|---|---|---|
| `3x⁴ − x` | none | ℝ |
| `1/(x² − 9)` | x ≠ ±3 | all except ±3 |
| `1/(x² + 9)` | never zero | ℝ |
| `√(10 − 2x)` | 10 − 2x ≥ 0 | x ≤ 5 |
| `√(x² − 4)` | x² ≥ 4 | x ≤ −2 or x ≥ 2 |
| `√(9 − x²)` | x² ≤ 9 | [−3, 3] |
| `√(x − 1) / (x − 5)` | both rules | x ≥ 1, x ≠ 5 |
| `1/√(x + 2)` | x + 2 > 0 | x > −2 |
| `√x + √(4 − x)` | both roots | [0, 4] |

### Case 3: every range type

| Function | Idea | Range |
|---|---|---|
| `2x + 7` | a full line | ℝ |
| `7` | constant | {7} |
| `x² − 3` | squares start at 0 | y ≥ −3 |
| `5 − x²` | flipped | y ≤ 5 |
| `−x² + 4x` | −(x−2)² + 4 | y ≤ 4 |
| `√(x − 1) + 2` | root starts at 0 | y ≥ 2 |
| `√(9 − x²)` | top half circle | [0, 3] |
| `3 − abs(x)` | upside-down V | y ≤ 3 |
| `(2x + 1)/(x − 3)` | x = (3y + 1)/(y − 2) | y ≠ 2 |
| `1/(x² + 1)` | bottom at least 1 | (0, 1] |

### Case 4: restricted domain changes the range

| `y = x²` on | Range |
|---|---|
| ℝ | y ≥ 0 |
| [1, 3] | [1, 9] |
| [−2, 3] | [0, 9] |
| [−3, −1] | [1, 9] |

On [−2, 3] the smallest value is 0, not 4, because the bottom of the bowl lies inside the interval.

### Case 5: values

For `f(x) = x² − 2x`:

| Input | Working | Output |
|---|---|---|
| f(3) | 9 − 6 | 3 |
| f(−1) | 1 + 2 | 3 |
| f(a + 1) | (a+1)² − 2(a+1) | a² − 1 |
| f(x) = 0 | x(x − 2) = 0 | x = 0 or 2 |

## Try it

1. Find the domain of `√(4 − x)`.
2. Find the range of `abs(x) + 2`.
3. Is `{(1, 2), (2, 2), (1, 3)}` a function?

> [!more] Answers
> 1. x ≤ 4. 2. y ≥ 2. 3. No: input 1 has outputs 2 and 3.

## Quick recap

| Idea | Picture | Check |
|---|---|---|
| Domain | buttons on the machine | what is allowed in |
| Range | snacks that can come out | what can appear |
| Function | a trustworthy machine | one output per input |
