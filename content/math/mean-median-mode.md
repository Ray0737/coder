---
title: Mean, median, mode
summary: Three ways to say "the typical value", and which one to trust.
---

> [!aha] Mean is the balance point, median is the middle person in the queue, and mode is the most popular choice.

## The three centres

| Centre | Thai | How to find it |
|---|---|---|
| Mean | ค่าเฉลี่ยเลขคณิต | add everything, divide by the count |
| Median | มัธยฐาน | sort, take the middle |
| Mode | ฐานนิยม | the value that appears most |

```math
mean = (x₁ + x₂ + ... + xₙ) / N
```

### Worked example

Data: `2 3 3 4 5 5 5 7 8 10`, so N = 10.

| Centre | Working | Result |
|---|---|---|
| Mean | (2+3+3+4+5+5+5+7+8+10) ÷ 10 = 52 ÷ 10 | 5.2 |
| Median | sorted, N is even, so take the two middle values 5 and 5, then average | 5 |
| Mode | 5 appears 3 times, the most | 5 |

Median position is `(N + 1) / 2`. With N = 9 it is the 5th value. With N = 10 it is 5.5, half-way between the 5th and 6th.

## Mode can be many or none

| Data | Mode |
|---|---|
| `1 2 2 3` | 2 |
| `1 1 2 2 3` | 1 and 2 (two modes) |
| `1 2 3` | none, nobody repeats |
| `red red blue` | red, so mode also works for words |

## Which one to trust

Five friends earn `20 22 24 25 400` (thousand baht). The mean is 98.2, but nobody earns near that. The median 24 describes them better.

| Situation | Use |
|---|---|
| Data is fairly even | mean |
| A few huge or tiny values (outliers) | median |
| Categories, or "most common" matters | mode |

## Grouped data (class intervals)

When data is only given as classes, you cannot sort the raw values. Use the boundaries from the chapter Data and frequency and assume the values spread evenly inside each class.

```math
median = L + ((N/2 − F) / f) × I
mode = L + (d₁ / (d₁ + d₂)) × I
mean = Σ(f·m) / N
```

| Symbol | Meaning |
|---|---|
| L | lower boundary of the median class (or modal class) |
| N | total frequency |
| F | cumulative frequency of the classes before the median class |
| f | frequency of the median class |
| I | class width |
| d₁ | frequency of the modal class − frequency of the class before it |
| d₂ | frequency of the modal class − frequency of the class after it |
| m | midpoint of a class |

The **median class** is the first class whose cumulative frequency reaches N/2. The **modal class** is the class with the largest frequency.

### Worked example

Using the 14 scores grouped before: N = 14, so N/2 = 7.

| Class | Boundaries | f | Cumulative | Midpoint m | f·m |
|---|---|---|---|---|---|
| 0–3 | −0.5–3.5 | 3 | 3 | 1.5 | 4.5 |
| 4–7 | 3.5–7.5 | 5 | 8 | 5.5 | 27.5 |
| 8–11 | 7.5–11.5 | 3 | 11 | 9.5 | 28.5 |
| 12–15 | 11.5–15.5 | 3 | 14 | 13.5 | 40.5 |
| Total | | 14 | | | 101 |

| Measure | Working | Result |
|---|---|---|
| Median | class 4–7 is first to reach 7 (cumulative 8). L = 3.5, F = 3, f = 5, I = 4, so 3.5 + ((7 − 3) / 5) × 4 | 6.7 |
| Mode | modal class 4–7, d₁ = 5 − 3 = 2, d₂ = 5 − 3 = 2, so 3.5 + (2 / (2 + 2)) × 4 | 5.5 |
| Mean | 101 ÷ 14 | ≈ 7.21 |

Grouped answers are estimates. The raw data gives median 6 and mean 7.21 for these 14 scores, so the grouped median is close but not exact.

## Frequency table

When data is in a table with values `x` and frequencies `f`:

```math
mean = Σ(f·x) / Σf
```

| x | f | f·x |
|---|---|---|
| 2 | 1 | 2 |
| 3 | 2 | 6 |
| 5 | 3 | 15 |
| Total | 6 | 23 |

Mean = 23 ÷ 6 ≈ 3.83.

```widget
boxplot
```

Type your own list in the box above and watch the mean, median and mode change.
