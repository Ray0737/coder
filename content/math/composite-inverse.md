---
title: Composite, inverse
summary: Chain machines together, then build a machine that undoes the work.
---

> [!aha] To undo "put on socks, then shoes" you take off the shoes first. Inverses reverse both the steps and their order.

## Combining functions

| Operation | Definition | Domain |
|---|---|---|
| `(f + g)(x)` | f(x) + g(x) | shared domain |
| `(f − g)(x)` | f(x) − g(x) | shared domain |
| `(fg)(x)` | f(x) × g(x) | shared domain |
| `(f/g)(x)` | f(x) / g(x) | shared, and g(x) ≠ 0 |

## Composite functions

`(f ∘ g)(x) = f(g(x))`: do **g first**, then feed the result into f.

```widget
machine
```

| With f(x) = x², g(x) = x + 3 | Result |
|---|---|
| `f(g(x))` | `(x + 3)²` |
| `g(f(x))` | `x² + 3` |
| `f(f(x))` | `x⁴` |

> [!warn] Order matters. `f ∘ g` and `g ∘ f` are usually different.

## Composite in Python

A composite is nothing more than taking what one function **returns** and passing it straight into the next one.

```python
def g(x):
    return x + 3

def f(x):
    return x ** 2

step = g(2)        # g returns 5
result = f(step)   # 5 goes into f, which returns 25

print(f(g(2)))     # the same thing in one line: 25
print(g(f(2)))     # other order: 7
```

| Maths | Python | What happens |
|---|---|---|
| `g(2)` | `g(2)` | returns 5 |
| `(f ∘ g)(2)` | `f(g(2))` | the 5 becomes f's argument |
| `(g ∘ f)(2)` | `g(f(2))` | f runs first and returns 4, then g gives 7 |
| `(f ∘ g)(x)` | `def h(x): return f(g(x))` | a new function built from two |

```flow
play | x = 2 | the input
gear-six | g(x) | returns 5
gear-six | f(5) | returns 25
check-circle | answer | 25
```

An inverse is a second `def` that undoes the first.

```python
def f(x):
    return (2 * x - 1) / 3

def f_inverse(y):
    return (3 * y + 1) / 2

print(f_inverse(f(8)))   # 8.0, back where we started
```

## Inverse functions

`f⁻¹` sends every output back to its input. It exists as a function only when f is **one-to-one**.

| Step | For `f(x) = (2x − 1)/3` |
|---|---|
| write y = f(x) | y = (2x − 1)/3 |
| swap x and y | x = (2y − 1)/3 |
| solve for y | y = (3x + 1)/2 |
| name it | f⁻¹(x) = (3x + 1)/2 |

| Fact | Rule |
|---|---|
| Domain of f⁻¹ | range of f |
| Range of f⁻¹ | domain of f |
| Graphs | mirror images in the line y = x |
| Composing | `f(f⁻¹(x)) = x` |
| Inverse of a chain | `(f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹` |

> [!tip] `f⁻¹(x)` is **not** `1/f(x)`. The small −1 means "undo".

## Reading a composite

Read `f(g(x))` from the inside out, like unwrapping a parcel from the innermost box. The output of g must be something f accepts. So the domain of `f ∘ g` keeps only the x values where g works **and** g(x) is inside f's domain.

## All the example cases

### Case 1: values from formulas

f(x) = 2x + 1, g(x) = x² − 3

| Expression | Working | Result |
|---|---|---|
| (f ∘ g)(2) | f(1) | 3 |
| (g ∘ f)(2) | g(5) | 22 |
| (f ∘ f)(2) | f(5) | 11 |
| (g ∘ g)(2) | g(1) | −2 |
| (f ∘ g)(x) | 2(x² − 3) + 1 | 2x² − 5 |
| (g ∘ f)(x) | (2x + 1)² − 3 | 4x² + 4x − 2 |

### Case 2: from lists

f = {(1,4), (2,5), (3,6)}, g = {(7,1), (8,2), (9,5)}

| Expression | Path | Result |
|---|---|---|
| (f ∘ g)(7) | 7, 1, 4 | 4 |
| (f ∘ g)(8) | 8, 2, 5 | 5 |
| (f ∘ g)(9) | 9, 5, stop | undefined |
| f ∘ g | | {(7,4), (8,5)} |
| f⁻¹ | swap pairs | {(4,1), (5,2), (6,3)} |

### Case 3: find the missing function

| Known | Working | Missing |
|---|---|---|
| f(x) = x + 4, f(g(x)) = 3x | g(x) + 4 = 3x | g(x) = 3x − 4 |
| g(x) = x − 1, f(g(x)) = x² | let t = x − 1 | f(t) = (t + 1)² |
| f(2x + 3) = 4x | t = 2x + 3 | f(t) = 2t − 6 |

### Case 4: every common inverse

| f(x) | f⁻¹(x) | Note |
|---|---|---|
| `x + 9` | `x − 9` | |
| `4x` | `x/4` | |
| `3x − 5` | `(x + 5)/3` | |
| `x³ + 1` | `∛(x − 1)` | |
| `√(x − 2)` | `x² + 2` | only for x ≥ 0 |
| `x²`, x ≥ 0 | `√x` | restriction needed |
| `x²`, x ≤ 0 | `−√x` | restriction needed |
| `1/x` | `1/x` | its own inverse |
| `(x + 1)/(x − 2)` | `(2x + 1)/(x − 1)` | x ≠ 1 |

### Case 5: has an inverse function?

| f | One-to-one? |
|---|---|
| any slanted line | yes |
| constant | no |
| `x²` on ℝ | no |
| `x³` | yes |
| `abs(x)` | no |
| `2ˣ` | yes |

### Case 6: using values without finding the formula

f(x) = x³ + x. Find f⁻¹(10).

| Step | Working |
|---|---|
| ask | which x gives 10? |
| try x = 2 | 8 + 2 = 10 |
| answer | f⁻¹(10) = 2 |

## Try it

1. If `f(x) = 2x` and `g(x) = x − 5`, find `(f ∘ g)(8)`.
2. Find the inverse of `f(x) = x + 7`.
3. If `f(3) = 10`, what is `f⁻¹(10)`?

> [!more] Answers
> 1. f(3) = 6. 2. `x − 7`. 3. 3.

## Quick recap

| Idea | Picture | Rule |
|---|---|---|
| Composite | an assembly line | inside first |
| Inverse | the undo button | swap x and y |
| Mirror | folding along y = x | domain and range swap |
