---
title: Row operations
summary: Three legal moves, the staircase forms, and full step by step reductions from 2 × 2 to 4 × 4.
---

> [!aha] Row operations rewrite equations without changing their answers. Aim for zeros, one column at a time.

## The three moves

| Move | Written | Same as, for equations | Effect on det |
|---|---|---|---|
| swap two rows | R₁ ↔ R₂ | change the order | × (−1) |
| scale a row | kR₁ , k ≠ 0 | multiply both sides | × k |
| add a multiple | R₂ + kR₁ | add equations | none |

> [!warn] Never multiply a row by 0, and never mix row and column moves while solving.

## The target shapes

| Form | Rules |
|---|---|
| row echelon form (REF) | each leading 1 is to the right of the one above, zeros below it, zero rows at the bottom |
| reduced form (RREF) | REF, and also zeros **above** each leading 1 |
| rank | number of non-zero rows at the end |

```math
      [ 1  *  * ]           [ 1  0  0 ]
REF   [ 0  1  * ]    RREF   [ 0  1  0 ]
      [ 0  0  1 ]           [ 0  0  1 ]
```

## The recipe

| Step | Do |
|---|---|
| 1 | go to the leftmost column that still has a non-zero |
| 2 | if the pivot spot is 0, swap a row up |
| 3 | scale the pivot row so the pivot is 1 |
| 4 | subtract multiples of it to clear the rest of that column |
| 5 | move down one row and right, repeat |

## Step through a 3 × 3

```widget
rowsteps
```

## 2 × 2

### Case 1: reduce to I

```math
[ 4  1 ]
[ 3  2 ]

[ 1  1/4 ] « (1/4) R₁
[ 3    2 ]

[ 1  1/4 ]
[ 0  5/4 ] « R₂ − 3R₁

[ 1  1/4 ]
[ 0    1 ] « (4/5) R₂

[ 1  0 ] « R₁ − (1/4)R₂
[ 0  1 ]
```

## 2 × 3

### Case 2: two independent rows

```math
[ 1  2  3 ]
[ 2  5  8 ]

[ 1  2  3 ]
[ 0  1  2 ] « R₂ − 2R₁

[ 1  0  −1 ] « R₁ − 2R₂
[ 0  1   2 ]
```

| Result | Value |
|---|---|
| rank | 2 |
| free columns | 1 |

### Case 3: one row is a copy

```math
[ 2  4  6 ]
[ 1  2  3 ]

[ 1  2  3 ] « (1/2) R₁
[ 1  2  3 ]

[ 1  2  3 ]
[ 0  0  0 ] « R₂ − R₁
```

| Result | Value |
|---|---|
| rank | 1 |
| free columns | 2 |

## 3 × 3

### Case 4: a matrix that loses rank

```math
[ 1  2  3 ]
[ 4  5  6 ]
[ 7  8  9 ]

[ 1   2    3 ]
[ 0  −3   −6 ] « R₂ − 4R₁
[ 0  −6  −12 ] « R₃ − 7R₁

[ 1   2    3 ]
[ 0   1    2 ] « (−1/3) R₂
[ 0  −6  −12 ]

[ 1  0  −1 ] « R₁ − 2R₂
[ 0  1   2 ]
[ 0  0   0 ] « R₃ + 6R₂
```

| Result | Value |
|---|---|
| rank | 2 |
| det | 0 |

## 3 × 4

### Case 5: a column with no pivot

```math
[ 1  2  1   4 ]
[ 2  4  3  11 ]
[ 3  6  4  15 ]

[ 1  2  1  4 ]
[ 0  0  1  3 ] « R₂ − 2R₁
[ 0  0  1  3 ] « R₃ − 3R₁

[ 1  2  0  1 ] « R₁ − R₂
[ 0  0  1  3 ]
[ 0  0  0  0 ] « R₃ − R₂
```

| Result | Value |
|---|---|
| rank | 2 |
| pivot columns | 1, 3 |

## Inverse by row operations

Write A and I side by side. Do the same moves to both until the left side is I.

```math
[ A ∣ I ]   ⟶   [ I ∣ A⁻¹ ]
```

### Case 6: inverse of a 2 × 2

```math
[ 4  1  ∣  1  0 ]
[ 3  2  ∣  0  1 ]

[ 1  1/4  ∣  1/4  0 ] « (1/4) R₁
[ 3    2  ∣    0  1 ]

[ 1  1/4  ∣   1/4  0 ]
[ 0  5/4  ∣  −3/4  1 ] « R₂ − 3R₁

[ 1  1/4  ∣   1/4    0 ]
[ 0    1  ∣  −3/5  4/5 ] « (4/5) R₂

[ 1  0  ∣   2/5  −1/5 ] « R₁ − (1/4)R₂
[ 0  1  ∣  −3/5   4/5 ]
```

The left half became I, so the right half is the inverse.

```math
      [  2/5  −1/5 ]
A⁻¹ = [ −3/5   4/5 ]
```

### Case 7: inverse of a 3 × 3

```math
[ 1  2  3  ∣  1  0  0 ]
[ 0  1  4  ∣  0  1  0 ]
[ 5  6  0  ∣  0  0  1 ]

[ 1   2    3  ∣   1  0  0 ]
[ 0   1    4  ∣   0  1  0 ]
[ 0  −4  −15  ∣  −5  0  1 ] « R₃ − 5R₁

[ 1  0  −5  ∣   1  −2  0 ] « R₁ − 2R₂
[ 0  1   4  ∣   0   1  0 ]
[ 0  0   1  ∣  −5   4  1 ] « R₃ + 4R₂

[ 1  0  0  ∣  −24   18   5 ] « R₁ + 5R₃
[ 0  1  0  ∣   20  −15  −4 ] « R₂ − 4R₃
[ 0  0  1  ∣   −5    4   1 ]
```

The left half became I, so the right half is the inverse.

```math
      [ −24   18   5 ]
A⁻¹ = [  20  −15  −4 ]
      [  −5    4   1 ]
```

### Case 8: inverse of a 4 × 4

```math
[ 1  1  1  1  ∣  1  0  0  0 ]
[ 1  2  2  2  ∣  0  1  0  0 ]
[ 1  2  3  3  ∣  0  0  1  0 ]
[ 1  2  3  4  ∣  0  0  0  1 ]

[ 1  1  1  1  ∣   1  0  0  0 ]
[ 0  1  1  1  ∣  −1  1  0  0 ] « R₂ − R₁
[ 0  1  2  2  ∣  −1  0  1  0 ] « R₃ − R₁
[ 0  1  2  3  ∣  −1  0  0  1 ] « R₄ − R₁

[ 1  0  0  0  ∣   2  −1  0  0 ] « R₁ − R₂
[ 0  1  1  1  ∣  −1   1  0  0 ]
[ 0  0  1  1  ∣   0  −1  1  0 ] « R₃ − R₂
[ 0  0  1  2  ∣   0  −1  0  1 ] « R₄ − R₂

[ 1  0  0  0  ∣   2  −1   0  0 ]
[ 0  1  0  0  ∣  −1   2  −1  0 ] « R₂ − R₃
[ 0  0  1  1  ∣   0  −1   1  0 ]
[ 0  0  0  1  ∣   0   0  −1  1 ] « R₄ − R₃

[ 1  0  0  0  ∣   2  −1   0   0 ]
[ 0  1  0  0  ∣  −1   2  −1   0 ]
[ 0  0  1  0  ∣   0  −1   2  −1 ] « R₃ − R₄
[ 0  0  0  1  ∣   0   0  −1   1 ]
```

The left half became I, so the right half is the inverse.

```math
      [  2  −1   0   0 ]
      [ −1   2  −1   0 ]
A⁻¹ = [  0  −1   2  −1 ]
      [  0   0  −1   1 ]
```

Compare with the adjoint chapter: same answer, far less work than 16 cofactors.

### Case 9: a swap is needed

```math
[ 0  1  ∣  1  0 ]
[ 1  0  ∣  0  1 ]

[ 1  0  ∣  0  1 ] « R₁ ↔ R₂
[ 0  1  ∣  1  0 ] « R₁ ↔ R₂
```

The left half became I, so the right half is the inverse.

```math
      [ 0  1 ]
A⁻¹ = [ 1  0 ]
```

### Case 10: no inverse

```math
[ 2  6  ∣  1  0 ]
[ 1  3  ∣  0  1 ]

[ 1  3  ∣  1/2  0 ] « (1/2) R₁
[ 1  3  ∣    0  1 ]

[ 1  3  ∣   1/2  0 ]
[ 0  0  ∣  −1/2  1 ] « R₂ − R₁
```

A row of zeros appeared on the left, so I can never be reached. **No inverse.**

## Row operations in Python

```python
from fractions import Fraction

def rref(M):
    M = [[Fraction(v) for v in r] for r in M]
    row = 0
    for col in range(len(M[0])):
        pick = next((i for i in range(row, len(M)) if M[i][col]), None)
        if pick is None:
            continue                                  # no pivot in this column
        M[row], M[pick] = M[pick], M[row]             # swap
        M[row] = [v / M[row][col] for v in M[row]]    # scale
        for i in range(len(M)):
            if i != row:
                M[i] = [a - M[i][col] * b for a, b in zip(M[i], M[row])]   # add a multiple
        row += 1
        if row == len(M):
            break
    return M

for r in rref([[1, 2, 3], [2, 5, 8]]):
    print([str(v) for v in r])        # ['1', '0', '-1']  then  ['0', '1', '2']
```

## Try it

1. Reduce {mx:1 2;3 7} to I and name the moves.
2. What is the rank of {mx:1 1 1;2 2 2}?
3. Which move changes the sign of det?

> [!more] Answers
> 1. R₂ − 3R₁, then R₁ − 2R₂. 2. 1. 3. A row swap.
