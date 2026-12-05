---
title: Matrix operations
summary: A matrix is a table of numbers with its own rules for adding, scaling, transposing and multiplying.
---

> [!aha] A matrix is a spreadsheet that can do maths with another spreadsheet.

## Rows and columns

```math
A = [ 1  2  3 ]
    [ 4  5  6 ]        size 2 × 3 : rows first, then columns
```

| Symbol | Means | In A |
|---|---|---|
| size m × n | m rows, n columns | 2 × 3 |
| `aᵢⱼ` | row i, column j | a₂₁ = 4 |
| equal matrices | same size and same entries | |

## Special matrices

| Name | Look | Rule |
|---|---|---|
| row matrix | {mx:1 2 3} | one row |
| column matrix | {mx:1;2} | one column |
| square | n × n | rows equal columns |
| zero | all 0 | adding it changes nothing |
| identity I | 1 on the diagonal, 0 elsewhere | AI = IA = A |
| diagonal | non-zero only on the diagonal | |

## The same idea in Python

```python
A = [[1, 2, 3],
     [4, 5, 6]]          # a list of rows

print(A[1][0])           # 4, Python counts from 0
print(len(A), len(A[0])) # 2 3
```

| Maths | Python |
|---|---|
| a₁₁ | `A[0][0]` |
| a₂₃ | `A[1][2]` |
| size 2 × 3 | `len(A)`, `len(A[0])` |

## Add, subtract, scale

Only matrices of the **same size** can be added.

| Operation | Rule | Example |
|---|---|---|
| A + B | add matching places | {mx:1 2} + {mx:3 4} = {mx:4 6} |
| A − B | subtract matching places | {mx:5 5} − {mx:3 4} = {mx:2 1} |
| kA | multiply every entry | 3·{mx:1 2} = {mx:3 6} |

## Transpose

Rows become columns.

| A | Aᵀ |
|---|---|
| {mx:1 2 3;4 5 6} | {mx:1 4;2 5;3 6} |
| 2 × 3 | 3 × 2 |

| Property |
|---|
| `(Aᵀ)ᵀ = A` |
| `(A + B)ᵀ = Aᵀ + Bᵀ` |
| `(AB)ᵀ = BᵀAᵀ` |

## Multiplication: row meets column

```widget
matmul
```

| Check | Rule |
|---|---|
| can multiply? | columns of A = rows of B |
| size of AB | rows of A × columns of B |
| entry in row i, column j | row i of A dotted with column j of B |

| A | B | AB |
|---|---|---|
| 2 × 3 | 3 × 4 | 2 × 4 |
| 1 × 3 | 3 × 1 | 1 × 1 |
| 3 × 1 | 1 × 3 | 3 × 3 |
| 2 × 3 | 2 × 3 | not possible |

### Worked example

```math
[ 1 2 ]   [ 5 6 ]   [ 19 22 ]
[ 3 4 ] × [ 7 8 ] = [ 43 50 ]
```

| Entry | Working |
|---|---|
| row 1, column 1 | 1·5 + 2·7 = 19 |
| row 1, column 2 | 1·6 + 2·8 = 22 |
| row 2, column 1 | 3·5 + 4·7 = 43 |
| row 2, column 2 | 3·6 + 4·8 = 50 |

### Multiplication as three loops

```python
def multiply(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(len(B)))
             for j in range(len(B[0]))]
            for i in range(len(A))]

print(multiply([[1, 2], [3, 4]], [[5, 6], [7, 8]]))
# [[19, 22], [43, 50]]
```

## What a matrix means

A price list times a shopping list is a bill.

| | Pen | Book |
|---|---|---|
| Ann buys | 3 | 1 |
| Ben buys | 0 | 4 |

| Item | Price |
|---|---|
| Pen | 10 |
| Book | 40 |

| Person | Row times column | Pays |
|---|---|---|
| Ann | 3·10 + 1·40 | 70 |
| Ben | 0·10 + 4·40 | 160 |

## Properties

| True | Not true in general |
|---|---|
| A + B = B + A | AB = BA |
| (AB)C = A(BC) | AB = 0 forces A = 0 or B = 0 |
| A(B + C) = AB + AC | AB = AC forces B = C |
| AI = A | (A + B)² = A² + 2AB + B² |

## All the example cases

Let `A = [[2,0],[1,3]]` and `B = [[1,4],[2,1]]`.

### Case 1: add and scale

| Find | Result |
|---|---|
| A + B | {mx:3 4;3 4} |
| A − B | {mx:1 −4;−1 2} |
| 2A − B | {mx:3 −4;0 5} |

### Case 2: order matters

| Find | Result |
|---|---|
| AB | {mx:2 8;7 7} |
| BA | {mx:6 12;5 3} |

### Case 3: powers

| Find | Result |
|---|---|
| A² = A·A | {mx:4 0;5 9} |

> [!warn] `A²` is not "square every entry".

### Case 4: row times column and column times row

| Product | Size | Result |
|---|---|---|
| {mx:1 2 3} × {mx:4;5;6} | 1 × 1 | {mx:32} |
| {mx:1;2} × {mx:3 4} | 2 × 2 | {mx:3 4;6 8} |

### Case 5: zero without zeros

| A | B | AB |
|---|---|---|
| {mx:1 0;0 0} | {mx:0 0;0 1} | {mx:0 0;0 0} |

### Case 6: find unknown entries

{mx:x 2;1 y} + {mx:3 0;0 4} = {mx:8 2;1 6}

| Match | Answer |
|---|---|
| x + 3 = 8 | x = 5 |
| y + 4 = 6 | y = 2 |

### Case 7: solve a matrix equation

`2X + [[1,1],[1,1]] = [[5,7],[1,3]]`

| Working | X |
|---|---|
| 2X = {mx:4 6;0 2} | {mx:2 3;0 1} |

## Size by size: add, scale, transpose

### 2 × 2

```math
    [ 1  2 ]
A = [ 3  4 ]

    [ 0   1 ]
B = [ 5  −2 ]
```

```math
        [ 1  3 ]
A + B = [ 8  2 ]

        [  1  1 ]
A − B = [ −2  6 ]
```

```math
     [ 3   6 ]
3A = [ 9  12 ]

     [ 1  3 ]
Aᵀ = [ 2  4 ]
```

### 2 × 3

```math
    [ 1  2  3 ]
A = [ 4  5  6 ]

    [ 6  5  4 ]
B = [ 3  2  1 ]
```

```math
        [ 7  7  7 ]
A + B = [ 7  7  7 ]

        [ −5  −3  −1 ]
A − B = [  1   3   5 ]
```

```math
     [  3   6   9 ]
3A = [ 12  15  18 ]

     [ 1  4 ]
Aᵀ = [ 2  5 ]
     [ 3  6 ]
```

A 2 × 3 transposed becomes 3 × 2.

### 3 × 3

```math
    [ 1  0  2 ]
A = [ 3  1  0 ]
    [ 0  4  1 ]

    [ 2  1  0 ]
B = [ 0  3  1 ]
    [ 1  0  2 ]
```

```math
        [ 3  1  2 ]
A + B = [ 3  4  1 ]
        [ 1  4  3 ]

        [ −1  −1   2 ]
A − B = [  3  −2  −1 ]
        [ −1   4  −1 ]
```

```math
     [ 3   0  6 ]
3A = [ 9   3  0 ]
     [ 0  12  3 ]

     [ 1  3  0 ]
Aᵀ = [ 0  1  4 ]
     [ 2  0  1 ]
```

### 4 × 4

```math
    [ 1   0  2  −1 ]
    [ 3   1  0   2 ]
A = [ 0   4  1   1 ]
    [ 2  −2  3   0 ]

    [ 1  1  1  1 ]
    [ 1  2  2  2 ]
B = [ 1  2  3  3 ]
    [ 1  2  3  4 ]
```

```math
        [ 2  1  3  0 ]
        [ 4  3  2  4 ]
A + B = [ 1  6  4  4 ]
        [ 3  0  6  4 ]

        [  0  −1   1  −2 ]
        [  2  −1  −2   0 ]
A − B = [ −1   2  −2  −2 ]
        [  1  −4   0  −4 ]
```

```math
     [ 3   0  6  −3 ]
     [ 9   3  0   6 ]
3A = [ 0  12  3   3 ]
     [ 6  −6  9   0 ]

     [  1  3  0   2 ]
     [  0  1  4  −2 ]
Aᵀ = [  2  0  1   3 ]
     [ −1  2  1   0 ]
```

## Size by size: multiplication

### Case 8: 2 × 2 times 2 × 2

```math
    [ 1  2 ]
A = [ 3  4 ]

    [ 0   1 ]
B = [ 5  −2 ]

     [ 10  −3 ]
AB = [ 20  −5 ]
```

| Entry | Row of A times column of B | Value |
|---|---|---|
| c₁₁ | 1·0 + 2·5 | 10 |
| c₁₂ | 1·1 + 2·(−2) | −3 |
| c₂₁ | 3·0 + 4·5 | 20 |
| c₂₂ | 3·1 + 4·(−2) | −5 |

### Case 9: 2 × 3 times 3 × 2 gives 2 × 2

```math
    [  1  2  0 ]
A = [ −1  3  4 ]

    [ 2   1 ]
B = [ 0  −1 ]
    [ 3   5 ]

     [  2  −1 ]
AB = [ 10  16 ]
```

| Entry | Row of A times column of B | Value |
|---|---|---|
| c₁₁ | 1·2 + 2·0 + 0·3 | 2 |
| c₁₂ | 1·1 + 2·(−1) + 0·5 | −1 |
| c₂₁ | (−1)·2 + 3·0 + 4·3 | 10 |
| c₂₂ | (−1)·1 + 3·(−1) + 4·5 | 16 |

### Case 10: the same two the other way gives 3 × 3

```math
    [ 2   1 ]
A = [ 0  −1 ]
    [ 3   5 ]

    [  1  2  0 ]
B = [ −1  3  4 ]

     [  1   7   4 ]
AB = [  1  −3  −4 ]
     [ −2  21  20 ]
```

| Entry | Row of A times column of B | Value |
|---|---|---|
| c₁₁ | 2·1 + 1·(−1) | 1 |
| c₁₂ | 2·2 + 1·3 | 7 |
| c₁₃ | 2·0 + 1·4 | 4 |
| c₂₁ | 0·1 + (−1)·(−1) | 1 |
| c₂₂ | 0·2 + (−1)·3 | −3 |
| c₂₃ | 0·0 + (−1)·4 | −4 |
| c₃₁ | 3·1 + 5·(−1) | −2 |
| c₃₂ | 3·2 + 5·3 | 21 |
| c₃₃ | 3·0 + 5·4 | 20 |

### Case 11: 2 × 3 times 3 × 1 gives 2 × 1

```math
    [  1  2  0 ]
A = [ −1  3  4 ]

    [ 1 ]
B = [ 2 ]
    [ 3 ]

     [  5 ]
AB = [ 17 ]
```

| Entry | Row of A times column of B | Value |
|---|---|---|
| c₁₁ | 1·1 + 2·2 + 0·3 | 5 |
| c₂₁ | (−1)·1 + 3·2 + 4·3 | 17 |

### Case 12: 3 × 3 times 3 × 3

```math
    [ 1  0  2 ]
A = [ 3  1  0 ]
    [ 0  4  1 ]

    [ 2  1  0 ]
B = [ 0  3  1 ]
    [ 1  0  2 ]

     [ 4   1  4 ]
AB = [ 6   6  1 ]
     [ 1  12  6 ]
```

| Entry | Row of A times column of B | Value |
|---|---|---|
| c₁₁ | 1·2 + 0·0 + 2·1 | 4 |
| c₁₂ | 1·1 + 0·3 + 2·0 | 1 |
| c₁₃ | 1·0 + 0·1 + 2·2 | 4 |
| c₂₁ | 3·2 + 1·0 + 0·1 | 6 |
| c₂₂ | 3·1 + 1·3 + 0·0 | 6 |
| c₂₃ | 3·0 + 1·1 + 0·2 | 1 |
| c₃₁ | 0·2 + 4·0 + 1·1 | 1 |
| c₃₂ | 0·1 + 4·3 + 1·0 | 12 |
| c₃₃ | 0·0 + 4·1 + 1·2 | 6 |

### Case 13: 4 × 4 times its inverse gives I

```math
    [ 1  1  1  1 ]
    [ 1  2  2  2 ]
A = [ 1  2  3  3 ]
    [ 1  2  3  4 ]

    [  2  −1   0   0 ]
    [ −1   2  −1   0 ]
B = [  0  −1   2  −1 ]
    [  0   0  −1   1 ]

     [ 1  0  0  0 ]
     [ 0  1  0  0 ]
AB = [ 0  0  1  0 ]
     [ 0  0  0  1 ]
```

| Entry | Row of A times column of B | Value |
|---|---|---|
| c₁₁ | 1·2 + 1·(−1) + 1·0 + 1·0 | 1 |
| c₁₂ | 1·(−1) + 1·2 + 1·(−1) + 1·0 | 0 |
| c₁₃ | 1·0 + 1·(−1) + 1·2 + 1·(−1) | 0 |
| c₁₄ | 1·0 + 1·0 + 1·(−1) + 1·1 | 0 |
| c₂₁ | 1·2 + 2·(−1) + 2·0 + 2·0 | 0 |
| c₂₂ | 1·(−1) + 2·2 + 2·(−1) + 2·0 | 1 |
| c₂₃ | 1·0 + 2·(−1) + 2·2 + 2·(−1) | 0 |
| c₂₄ | 1·0 + 2·0 + 2·(−1) + 2·1 | 0 |
| c₃₁ | 1·2 + 2·(−1) + 3·0 + 3·0 | 0 |
| c₃₂ | 1·(−1) + 2·2 + 3·(−1) + 3·0 | 0 |
| c₃₃ | 1·0 + 2·(−1) + 3·2 + 3·(−1) | 1 |
| c₃₄ | 1·0 + 2·0 + 3·(−1) + 3·1 | 0 |
| c₄₁ | 1·2 + 2·(−1) + 3·0 + 4·0 | 0 |
| c₄₂ | 1·(−1) + 2·2 + 3·(−1) + 4·0 | 0 |
| c₄₃ | 1·0 + 2·(−1) + 3·2 + 4·(−1) | 0 |
| c₄₄ | 1·0 + 2·0 + 3·(−1) + 4·1 | 1 |

### Case 14: sizes that cannot multiply

| A | B | Why |
|---|---|---|
| 2 × 3 | 2 × 3 | 3 ≠ 2 |
| 3 × 3 | 2 × 3 | 3 ≠ 2 |
| 4 × 1 | 4 × 4 | 1 ≠ 4 |

## Try it

1. What size is the product of a 3 × 2 and a 2 × 5 matrix?
2. Find {mx:1 1;0 1} squared.
3. Find the transpose of {mx:7 8 9}.

> [!more] Answers
> 1. 3 × 5. 2. {mx:1 2;0 1}. 3. A column {mx:7;8;9}.

## Quick recap

| Operation | Needs | Gives |
|---|---|---|
| add | same size | same size |
| scale | anything | same size |
| transpose | anything | n × m |
| multiply | inner sizes equal | outer sizes |
