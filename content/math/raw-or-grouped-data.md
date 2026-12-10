---
title: Raw or grouped data
summary: One page that sums up every formula, for a list of numbers and for class intervals, ending at the box plot.
---

> [!aha] Ask one question first: can I see every value? Yes means raw data and N + 1. No means class intervals and N. Both roads end at the same box plot.

## Pick the road

| You are given | Road | Position uses |
|---|---|---|
| A list: `2 3 3 4 5 ...` | raw (ungrouped) | N + 1 |
| A table of classes: `0–3, 4–7, ...` with frequencies | grouped (interval) | N |

## Side by side

| Measure | Raw data | Grouped data |
|---|---|---|
| Mean | Σx / N | Σ(f·m) / N, m = class midpoint |
| Median | value at position (N + 1) / 2 | L + ((N/2 − F) / f) × I |
| Mode | most repeated value | L + (d₁ / (d₁ + d₂)) × I |
| Qₖ | value at position k(N + 1) / 4 | L + ((kN/4 − F) / f) × I |
| IQR | Q3 − Q1 | Q3 − Q1 |
| Fences | Q1 − 1.5 IQR, Q3 + 1.5 IQR | the same |
| Whisker ends | lowest and highest value inside the fences | first class lower boundary and last class upper boundary |
| Outliers | values beyond a fence | cannot be found, raw values are gone |

Grouped symbols: L is the lower boundary of the class that holds the target, F the cumulative frequency before it, f its frequency, I the class width, d₁ and d₂ the frequency gaps to the neighbours of the modal class.

## One data set, both roads

The 14 scores `2 3 3 4 5 5 5 7 8 10 11 12 12 14`, grouped in width 4 (0–3, 4–7, 8–11, 12–15) with frequencies 3, 5, 3, 3.

| Measure | Raw road | Grouped road |
|---|---|---|
| N | 14 | 14 |
| Mean | 101 ÷ 14 = 7.21 | 101 ÷ 14 = 7.21 |
| Median | position 7.5, between 5 and 7, so 6 | 3.5 + ((7 − 3) / 5) × 4 = 6.7 |
| Mode | 5 | 5.5 |
| Q1 | position 3.75, so 3.75 | 3.5 + ((3.5 − 3) / 5) × 4 = 3.9 |
| Q3 | position 11.25, so 11.25 | 7.5 + ((10.5 − 8) / 3) × 4 ≈ 10.83 |
| IQR | 7.5 | ≈ 6.93 |
| Fences | −7.5 and 22.5 | ≈ −6.5 and 21.2 |
| Outliers | none | not checked |

The grouped answers land close to the raw ones, but not exactly. Grouping throws information away and then guesses it back.

## From numbers to the box plot

| Step | Raw | Grouped |
|---|---|---|
| 1 | sort the data | read the cumulative column |
| 2 | find Q1, Q2, Q3 at k(N + 1) / 4 | find Q1, Q2, Q3 with the class formula at kN/4 |
| 3 | IQR = Q3 − Q1, then the fences | IQR = Q3 − Q1 |
| 4 | whiskers to the last values inside the fences, ✕ for outliers | whiskers to the first and last class boundaries |
| 5 | draw the box from Q1 to Q3 with the line at Q2 | the same |

```widget
boxplot
```

## Try it

| Task | Answer |
|---|---|
| Which position for Q1 of a raw list of 11 values? | 1 × 12 ÷ 4 = 3, the 3rd value |
| Which target for Q1 of a grouped table with N = 40? | 40 ÷ 4 = 10 |
| Fences if Q1 = 20 and Q3 = 30? | IQR 10, so 5 and 45 |
