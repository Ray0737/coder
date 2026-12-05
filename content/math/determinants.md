---
title: Determinants
summary: Find the determinant of every size from 1 × 1 to 4 × 4, by formula, Sarrus, cofactors and row operations.
---

> [!aha] The determinant is an area (or volume) scale factor. If it is 0, the matrix squashes space flat.

## Which sizes have a determinant

| Size | Has det? | Best method |
|---|---|---|
| 1 × 1 | yes | it is the number itself |
| 2 × 2 | yes | ad − bc |
| 2 × 3 | **no**, not square | none |
| 3 × 3 | yes | Sarrus or cofactors |
| 4 × 4 | yes | cofactors on a row with zeros, or row operations |

## 2 × 2

```math
det [ a  b ] = ad − bc
    [ c  d ]
```

```widget
detarea
```

| Matrix | Working | det | Meaning |
|---|---|---|---|
| {mx:4 1;3 2} | 4·2 − 1·3 | 5 | area × 5 |
| {mx:2 −3;4 1} | 2·1 − (−3)·4 | 14 | negative terms, watch signs |
| {mx:2 6;1 3} | 2·3 − 6·1 | 0 | flat, no inverse |
| {mx:1 2;3 4} | 1·4 − 2·3 | −2 | flipped |
| {mx:1 0;0 1} | 1·1 − 0·0 | 1 | identity, nothing changes |

## 3 × 3: Sarrus

Copy columns 1 and 2 to the right. Add the three down diagonals, subtract the three up diagonals. **Sarrus works for 3 × 3 only.**

```math
    [ 2  0  1 ]
B = [ 1  3  2 ]
    [ 1  1  4 ]

[ 2  0  1  2  0 ]
[ 1  3  2  1  3 ]
[ 1  1  4  1  1 ]
```

| Part | Working | Sum |
|---|---|---|
| down | 2·3·4 + 0·2·1 + 1·1·1 | 25 |
| up | 1·3·1 + 2·2·1 + 0·1·4 | 7 |
| det | 25 − 7 | 18 |

## 3 × 3: cofactor expansion

Pick any row or column. Multiply each entry by its cofactor and add. A cofactor is the minor with a checkerboard sign.

```math
[ +  −  + ]
[ −  +  − ]
[ +  −  + ]
```

### Case 1: expand along row 1

```math
    [ 1  2  3 ]
A = [ 0  1  4 ]
    [ 5  6  0 ]
```

| Entry | Minor matrix | cofactor | Entry × cofactor |
|---|---|---|---|
| a₁₁ = 1 | {mx:1 4;6 0} | −24 | −24 |
| a₁₂ = 2 | {mx:0 4;5 0} | 20 | 40 |
| a₁₃ = 3 | {mx:0 1;5 6} | −5 | −15 |
| **det** |  |  | **1** |

### Case 2: same matrix along row 2, the zero saves work

| Entry | Minor matrix | cofactor | Entry × cofactor |
|---|---|---|---|
| a₂₁ = 0 | skip | skip | 0 |
| a₂₂ = 1 | {mx:1 3;5 0} | −15 | −15 |
| a₂₃ = 4 | {mx:1 2;5 6} | 4 | 16 |
| **det** |  |  | **1** |

### Case 3: a singular 3 × 3

```math
    [ 1  2  3 ]
S = [ 4  5  6 ]
    [ 7  8  9 ]
```

| Entry | Minor matrix | cofactor | Entry × cofactor |
|---|---|---|---|
| a₁₁ = 1 | {mx:5 6;8 9} | −3 | −3 |
| a₁₂ = 2 | {mx:4 6;7 9} | 6 | 12 |
| a₁₃ = 3 | {mx:4 5;7 8} | −3 | −9 |
| **det** |  |  | **0** |

The middle row is the average of the other two, so the three rows lie on one flat plane.

## 4 × 4: cofactor expansion

A 4 × 4 breaks into 3 × 3 determinants. Always choose the row with the most zeros.

```math
    [ 2  0  0  1 ]
    [ 0  1  3  0 ]
G = [ 1  0  2  0 ]
    [ 0  4  0  1 ]

[ +  −  +  − ]
[ −  +  −  + ]
[ +  −  +  − ]
[ −  +  −  + ]
```

| Entry | Minor matrix | cofactor | Entry × cofactor |
|---|---|---|---|
| a₁₁ = 2 | {mx:1 3 0;0 2 0;4 0 1} | 2 | 4 |
| a₁₂ = 0 | skip | skip | 0 |
| a₁₃ = 0 | skip | skip | 0 |
| a₁₄ = 1 | {mx:0 1 3;1 0 2;0 4 0} | −12 | −12 |
| **det** |  |  | **−8** |

## 4 × 4: row operations

Make zeros under the diagonal. Adding a multiple of one row to another never changes det, so at the end just multiply the diagonal.

```math
[ 2  0  0  1 ]
[ 0  1  3  0 ]
[ 1  0  2  0 ]
[ 0  4  0  1 ]

[ 2  0  0     1 ]
[ 0  1  3     0 ]
[ 0  0  2  −1/2 ] « R₃ − (1/2) R₁
[ 0  4  0     1 ]

[ 2  0    0     1 ]
[ 0  1    3     0 ]
[ 0  0    2  −1/2 ]
[ 0  0  −12     1 ] « R₄ − (4) R₂

[ 2  0  0     1 ]
[ 0  1  3     0 ]
[ 0  0  2  −1/2 ]
[ 0  0  0    −2 ] « R₄ + (6) R₃
```

| Step | Working | Value |
|---|---|---|
| multiply the diagonal | 2 · 1 · 2 · (−2) | −8 |

## Properties that save time

| Action on the matrix | Effect on det |
|---|---|
| swap two rows | sign changes |
| multiply one row by k | det × k |
| multiply the whole n × n matrix by k | det × kⁿ |
| add a multiple of one row to another | no change |
| two equal or proportional rows | 0 |
| a whole row of zeros | 0 |
| transpose | no change |
| triangular matrix | product of the diagonal |
| AB | det A · det B |
| A⁻¹ | 1 / det A |

### Case 4: A is 4 × 4 with det 3

| Find | Working | Value |
|---|---|---|
| det (2A) | 2⁴ · 3 | 48 |
| det (−A) | (−1)⁴ · 3 | 3 |
| det (A²) | 3² | 9 |
| det (A⁻¹) | 1/3 | 1/3 |
| det (Aᵀ) | same | 3 |

## Determinant of any size in Python

```python
def det(M):
    if len(M) == 1:
        return M[0][0]
    total = 0
    for j, a in enumerate(M[0]):                       # walk along row 1
        minor = [row[:j] + row[j + 1:] for row in M[1:]]
        total += (-1) ** j * a * det(minor)            # entry times cofactor
    return total

print(det([[4, 1], [3, 2]]))                           # 5
print(det([[1, 2, 3], [0, 1, 4], [5, 6, 0]]))          # 1
```

## Try it

1. Find det of {mx:3 5;2 4}.
2. Find det of {mx:1 0 0;5 2 0;7 8 3}.
3. Does a 2 × 3 matrix have a determinant?

> [!more] Answers
> 1. 2. 2. Triangular, so 1·2·3 = 6. 3. No, it is not square.
