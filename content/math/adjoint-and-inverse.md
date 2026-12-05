---
title: Adjoint and inverse
summary: Minor, cofactor, adjoint, inverse: every step shown for 2 × 2, 3 × 3 and 4 × 4.
---

> [!aha] The adjoint is the table of cofactors turned on its side. Divide it by det and you have the undo button.

## Four words, in order

| Word | Symbol | How to get it |
|---|---|---|
| minor | Mᵢⱼ | delete row i and column j, take det of what is left |
| cofactor | Cᵢⱼ | (−1)ⁱ⁺ʲ Mᵢⱼ |
| adjoint | adj A | transpose of the cofactor matrix |
| inverse | A⁻¹ | adj A / det A |

```math
A⁻¹ = (1 / det A) · adj A
A · adj A = (det A) · I
```

```flow
cube | A | square matrix
magnifying-glass | minor | delete a row and a column
calculator | cofactor | add checkerboard signs
reset | adjoint | transpose
check-circle | inverse | divide by det
```

## Which sizes

| Size | adjoint | inverse | Cofactors to find |
|---|---|---|---|
| 2 × 2 | yes | if det ≠ 0 | 4 |
| 2 × 3 | no | no | not square |
| 3 × 3 | yes | if det ≠ 0 | 9 |
| 4 × 4 | yes | if det ≠ 0 | 16 |

## Pick an entry and watch its cofactor

```widget
cofactorpick
```

## 2 × 2

For 2 × 2 the whole recipe shrinks to: **swap a and d, change the signs of b and c**.

```math
A = [ a  b ]        adj A = [  d  −b ]
    [ c  d ]                [ −c   a ]
```

### Case 1: whole numbers

```math
    [ 4  1 ]
A = [ 3  2 ]
```

**Step 1: determinant** det A = 5, not zero, so the inverse exists.

**Step 2: all 4 cofactors**

| Cofactor | What is left after deleting | Minor | Sign | Value |
|---|---|---|---|---|
| C₁₁ | 2 | 2 | + | 2 |
| C₁₂ | 3 | 3 | − | −3 |
| C₂₁ | 1 | 1 | − | −1 |
| C₂₂ | 4 | 4 | + | 4 |

**Step 3: put them in a matrix, then transpose**

```math
    [  2  −3 ]
C = [ −1   4 ]

      [  2  −1 ]
adj = [ −3   4 ]
```

**Step 4: divide by det**

```math
      [  2/5  −1/5 ]
A⁻¹ = [ −3/5   4/5 ]
```

**Step 5: check** A × adj must equal det × I.

```math
        [ 5  0 ]
A·adj = [ 0  5 ]
```

### Case 2: negative entries

```math
    [ 2  −3 ]
B = [ 4   1 ]
```

**Step 1: determinant** det B = 14, not zero, so the inverse exists.

**Step 2: all 4 cofactors**

| Cofactor | What is left after deleting | Minor | Sign | Value |
|---|---|---|---|---|
| C₁₁ | 1 | 1 | + | 1 |
| C₁₂ | 4 | 4 | − | −4 |
| C₂₁ | −3 | −3 | − | 3 |
| C₂₂ | 2 | 2 | + | 2 |

**Step 3: put them in a matrix, then transpose**

```math
    [ 1  −4 ]
C = [ 3   2 ]

      [  1  3 ]
adj = [ −4  2 ]
```

**Step 4: divide by det**

```math
      [ 1/14  3/14 ]
B⁻¹ = [ −2/7   1/7 ]
```

**Step 5: check** B × adj must equal det × I.

```math
        [ 14   0 ]
B·adj = [  0  14 ]
```

### Case 3: singular, no inverse

```math
    [ 2  6 ]
S = [ 1  3 ]

      [  3  −6 ]
adj = [ −1   2 ]

        [ 0  0 ]
S·adj = [ 0  0 ]
```

The adjoint still exists, but det is 0, so there is nothing to divide by.

## 3 × 3

### Case 4: det = 1, a clean inverse

```math
    [ 1  2  3 ]
A = [ 0  1  4 ]
    [ 5  6  0 ]
```

**Step 1: determinant** det A = 1, not zero, so the inverse exists.

**Step 2: all 9 cofactors**

| Cofactor | What is left after deleting | Minor | Sign | Value |
|---|---|---|---|---|
| C₁₁ | {mx:1 4;6 0} | −24 | + | −24 |
| C₁₂ | {mx:0 4;5 0} | −20 | − | 20 |
| C₁₃ | {mx:0 1;5 6} | −5 | + | −5 |
| C₂₁ | {mx:2 3;6 0} | −18 | − | 18 |
| C₂₂ | {mx:1 3;5 0} | −15 | + | −15 |
| C₂₃ | {mx:1 2;5 6} | −4 | − | 4 |
| C₃₁ | {mx:2 3;1 4} | 5 | + | 5 |
| C₃₂ | {mx:1 3;0 4} | 4 | − | −4 |
| C₃₃ | {mx:1 2;0 1} | 1 | + | 1 |

**Step 3: put them in a matrix, then transpose**

```math
    [ −24   20  −5 ]
C = [  18  −15   4 ]
    [   5   −4   1 ]

      [ −24   18   5 ]
adj = [  20  −15  −4 ]
      [  −5    4   1 ]
```

**Step 4: divide by det**

```math
      [ −24   18   5 ]
A⁻¹ = [  20  −15  −4 ]
      [  −5    4   1 ]
```

**Step 5: check** A × adj must equal det × I.

```math
        [ 1  0  0 ]
A·adj = [ 0  1  0 ]
        [ 0  0  1 ]
```

### Case 5: a fraction inverse

```math
    [ 2  0  1 ]
B = [ 1  3  2 ]
    [ 1  1  4 ]
```

**Step 1: determinant** det B = 18, not zero, so the inverse exists.

**Step 2: all 9 cofactors**

| Cofactor | What is left after deleting | Minor | Sign | Value |
|---|---|---|---|---|
| C₁₁ | {mx:3 2;1 4} | 10 | + | 10 |
| C₁₂ | {mx:1 2;1 4} | 2 | − | −2 |
| C₁₃ | {mx:1 3;1 1} | −2 | + | −2 |
| C₂₁ | {mx:0 1;1 4} | −1 | − | 1 |
| C₂₂ | {mx:2 1;1 4} | 7 | + | 7 |
| C₂₃ | {mx:2 0;1 1} | 2 | − | −2 |
| C₃₁ | {mx:0 1;3 2} | −3 | + | −3 |
| C₃₂ | {mx:2 1;1 2} | 3 | − | −3 |
| C₃₃ | {mx:2 0;1 3} | 6 | + | 6 |

**Step 3: put them in a matrix, then transpose**

```math
    [ 10  −2  −2 ]
C = [  1   7  −2 ]
    [ −3  −3   6 ]

      [ 10   1  −3 ]
adj = [ −2   7  −3 ]
      [ −2  −2   6 ]
```

**Step 4: divide by det**

```math
      [  5/9  1/18  −1/6 ]
B⁻¹ = [ −1/9  7/18  −1/6 ]
      [ −1/9  −1/9   1/3 ]
```

**Step 5: check** B × adj must equal det × I.

```math
        [ 18   0   0 ]
B·adj = [  0  18   0 ]
        [  0   0  18 ]
```

### Case 6: singular 3 × 3

```math
    [ 1  2  3 ]
S = [ 4  5  6 ]
    [ 7  8  9 ]

      [ −3    6  −3 ]
adj = [  6  −12   6 ]
      [ −3    6  −3 ]

        [ 0  0  0 ]
S·adj = [ 0  0  0 ]
        [ 0  0  0 ]
```

det S = 0, so S × adj S is the zero matrix and S has no inverse.

## 4 × 4

Same five steps, just 16 cofactors, each a 3 × 3 determinant. Work one row of cofactors at a time.

### Case 7: full 4 × 4 inverse

```math
    [ 1  1  1  1 ]
    [ 1  2  2  2 ]
A = [ 1  2  3  3 ]
    [ 1  2  3  4 ]
```

**Step 1: determinant** det A = 1, not zero, so the inverse exists.

**Step 2: all 16 cofactors**

| Cofactor | What is left after deleting | Minor | Sign | Value |
|---|---|---|---|---|
| C₁₁ | {mx:2 2 2;2 3 3;2 3 4} | 2 | + | 2 |
| C₁₂ | {mx:1 2 2;1 3 3;1 3 4} | 1 | − | −1 |
| C₁₃ | {mx:1 2 2;1 2 3;1 2 4} | 0 | + | 0 |
| C₁₄ | {mx:1 2 2;1 2 3;1 2 3} | 0 | − | 0 |
| C₂₁ | {mx:1 1 1;2 3 3;2 3 4} | 1 | − | −1 |
| C₂₂ | {mx:1 1 1;1 3 3;1 3 4} | 2 | + | 2 |
| C₂₃ | {mx:1 1 1;1 2 3;1 2 4} | 1 | − | −1 |
| C₂₄ | {mx:1 1 1;1 2 3;1 2 3} | 0 | + | 0 |
| C₃₁ | {mx:1 1 1;2 2 2;2 3 4} | 0 | + | 0 |
| C₃₂ | {mx:1 1 1;1 2 2;1 3 4} | 1 | − | −1 |
| C₃₃ | {mx:1 1 1;1 2 2;1 2 4} | 2 | + | 2 |
| C₃₄ | {mx:1 1 1;1 2 2;1 2 3} | 1 | − | −1 |
| C₄₁ | {mx:1 1 1;2 2 2;2 3 3} | 0 | − | 0 |
| C₄₂ | {mx:1 1 1;1 2 2;1 3 3} | 0 | + | 0 |
| C₄₃ | {mx:1 1 1;1 2 2;1 2 3} | 1 | − | −1 |
| C₄₄ | {mx:1 1 1;1 2 2;1 2 3} | 1 | + | 1 |

**Step 3: put them in a matrix, then transpose**

```math
    [  2  −1   0   0 ]
    [ −1   2  −1   0 ]
C = [  0  −1   2  −1 ]
    [  0   0  −1   1 ]

      [  2  −1   0   0 ]
      [ −1   2  −1   0 ]
adj = [  0  −1   2  −1 ]
      [  0   0  −1   1 ]
```

**Step 4: divide by det**

```math
      [  2  −1   0   0 ]
      [ −1   2  −1   0 ]
A⁻¹ = [  0  −1   2  −1 ]
      [  0   0  −1   1 ]
```

**Step 5: check** A × adj must equal det × I.

```math
        [ 1  0  0  0 ]
        [ 0  1  0  0 ]
A·adj = [ 0  0  1  0 ]
        [ 0  0  0  1 ]
```

### Case 8: only one entry of the inverse

You do not need all of it. The entry in row i, column j of A⁻¹ is `Cⱼᵢ / det A`. Note the swapped order.

| Wanted (matrix B above) | Needed | Value |
|---|---|---|
| row 1, column 2 of B⁻¹ | C₂₁ / det B | 1 / 18 = 1/18 |
| row 3, column 3 of B⁻¹ | C₃₃ / det B | 6 / 18 = 1/3 |

## Properties of adjoint and inverse

| Rule | Note |
|---|---|
| det (adj A) = (det A)ⁿ⁻¹ | 3 × 3 with det 2 gives 4 |
| adj (kA) = kⁿ⁻¹ adj A | one power less than det |
| adj (adj A) = (det A)ⁿ⁻² A | for n ≥ 2 |
| adj (Aᵀ) = (adj A)ᵀ |  |
| adj (AB) = adj B · adj A | order reverses |
| (AB)⁻¹ = B⁻¹A⁻¹ | order reverses |
| (A⁻¹)⁻¹ = A |  |
| (kA)⁻¹ = (1/k) A⁻¹ | k ≠ 0 |
| (Aᵀ)⁻¹ = (A⁻¹)ᵀ |  |
| det (A⁻¹) = 1 / det A |  |

## Common mistakes

| Mistake | Fix |
|---|---|
| forgetting to transpose | adj is the cofactor matrix **transposed** |
| forgetting the signs | write the checkerboard first |
| using the entry inside its own minor | its row and column are deleted |
| dividing when det = 0 | stop, there is no inverse |

## Adjoint in Python

```python
def det(M):
    if len(M) == 1:
        return M[0][0]
    return sum((-1) ** j * M[0][j] * det(delete(M, 0, j)) for j in range(len(M)))

def delete(M, i, j):                       # cross out row i and column j
    return [r[:j] + r[j + 1:] for x, r in enumerate(M) if x != i]

def adjoint(M):
    n = len(M)
    C = [[(-1) ** (i + j) * det(delete(M, i, j)) for j in range(n)] for i in range(n)]
    return [list(col) for col in zip(*C)]  # transpose

print(adjoint([[4, 1], [3, 2]]))           # [[2, -1], [-3, 4]]
```

## Try it

1. Find adj of {mx:5 2;7 3} and the inverse.
2. A is 3 × 3 with det 4. Find det (adj A).
3. In a 3 × 3 matrix, which cofactor gives row 2, column 3 of the inverse?

> [!more] Answers
> 1. det 1, so adj = inverse = {mx:3 −2;−7 5}. 2. 4² = 16. 3. C₃₂.
