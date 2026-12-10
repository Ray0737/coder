---
title: Quartiles and box plot
summary: Cut sorted data into four equal parts, then draw the five-number summary as a box.
---

> [!aha] A box plot is a sorted queue cut into four equal groups. The box holds the middle half.

## Quartiles

Sort the data. Three cut points split it into four parts with the same number of values.

| Cut | Name | Holds below it |
|---|---|---|
| Q1 | lower quartile | 25% |
| Q2 | median | 50% |
| Q3 | upper quartile | 75% |

```math
position of Qₖ = k(N + 1) / 4
```

When the position is not a whole number, go between the two neighbours. Position 2.75 means 3/4 of the way from the 2nd value to the 3rd.

### Worked example

Sorted data `2 3 3 4 5 5 5 7 8 10`, N = 10.

| Quartile | Position | Value |
|---|---|---|
| Q1 | 1 × 11 ÷ 4 = 2.75 | 3 + 0.75 × (3 − 3) = 3 |
| Q2 | 2 × 11 ÷ 4 = 5.5 | between 5 and 5, so 5 |
| Q3 | 3 × 11 ÷ 4 = 8.25 | 7 + 0.25 × (8 − 7) = 7.25 |

## Five-number summary and box plot

| Number | Here |
|---|---|
| Minimum | 2 |
| Q1 | 3 |
| Q2 (median) | 5 |
| Q3 | 7.25 |
| Maximum | 10 |

```widget
boxplot
```

| Part of the drawing | Means |
|---|---|
| Left whisker | lowest value inside the fence to Q1 |
| Box left edge to line | Q1 to Q2, second quarter |
| Line to box right edge | Q2 to Q3, third quarter |
| Right whisker | Q3 to highest value inside the fence |

| Measure | Formula | Here |
|---|---|---|
| Range | max − min | 10 − 2 = 8 |
| Interquartile range (IQR) | Q3 − Q1 | 7.25 − 3 = 4.25 |

## N + 1 or N?

Both appear in textbooks, and they answer different cases.

| Case | Position of Qₖ | Why |
|---|---|---|
| Raw data (every value listed) | k(N + 1) / 4 | counts the gaps around the values, so the cuts fall between them |
| Grouped data (class intervals) | kN / 4 | the values are smeared over a class, so N is the whole length of the ruler |

The same holds for the median: raw data uses (N + 1) / 2, grouped data uses N / 2.

## Quartiles from grouped data

```math
Qₖ = L + ((kN/4 − F) / f) × I
```

L, F, f and I mean the same as in the grouped median, but for the **quartile class**: the first class whose cumulative frequency reaches kN/4. Q2 is the grouped median.

| Quartile | Target kN/4 | Class | Working | Result |
|---|---|---|---|---|
| Q1 | 14/4 = 3.5 | 4–7 | 3.5 + ((3.5 − 3) / 5) × 4 | 3.9 |
| Q2 | 14/2 = 7 | 4–7 | 3.5 + ((7 − 3) / 5) × 4 | 6.7 |
| Q3 | 3 × 14/4 = 10.5 | 8–11 | 7.5 + ((10.5 − 8) / 3) × 4 | ≈ 10.83 |

For a box plot of grouped data, draw the whiskers from the lower boundary of the first class (−0.5) to the upper boundary of the last class (15.5), because the raw values are gone.

## Outliers: values far away from the box

A value that sits much further than the box is wide is an **outlier**. The rule uses fences 1.5 box-widths beyond Q1 and Q3.

```math
lower fence = Q1 − 1.5 × IQR
upper fence = Q3 + 1.5 × IQR
```

| A value is | When |
|---|---|
| inside | between the two fences |
| an outlier | below the lower fence or above the upper fence |

| Drawing rule | Do this |
|---|---|
| Whisker end | the lowest and highest values still inside the fences |
| Outlier | its own dot or ✕ beyond the whisker, never joined to it |

### Worked example

Change the 10 to 20 in the data `2 3 3 4 5 5 5 7 8 20`. Then Q1 = 3, Q3 = 7.25, IQR = 4.25.

| Step | Working | Result |
|---|---|---|
| Lower fence | 3 − 1.5 × 4.25 | −3.375 |
| Upper fence | 7.25 + 1.5 × 4.25 | 13.625 |
| Check 20 | 20 > 13.625 | outlier |
| Whisker end | highest value still inside | 8 |

Type that data into the box plot above. The 20 turns into a ✕ and the right whisker stops at 8.

## Reading a box plot

| You see | It means |
|---|---|
| Long box | data is spread out in the middle |
| Median line near the left of the box | lower half is packed tightly, the upper half is stretched |
| One long whisker | a few values far from the rest |
| A lone ✕ or dot | an outlier, check if it is a typing mistake |
| Two box plots side by side | compare two classes at once |

## Try it

Data `1 2 4 6 9`, N = 5. Q1 position 1.5, so 1.5; Q2 = 4; Q3 position 4.5, so 7.5.
