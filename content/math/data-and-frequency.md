---
title: Data and frequency
summary: Sort data into four levels, then squeeze a long list into a frequency table and a histogram.
---

> [!aha] The level of a variable decides which averages make sense. You can average heights, but you cannot average phone numbers.

## Four levels of data

Think of a school. Class names are just labels, exam grades have an order, temperatures have equal steps, and weights have a true zero.

| Level | Thai | What you can do | Example |
|---|---|---|---|
| Nominal | นามบัญญัติ | name and group only | blood type, class room |
| Ordinal | อันดับ | put in order, gaps unequal | grade A to F, race position |
| Interval | อันตรภาค | equal gaps, zero is only a mark | temperature in °C, year |
| Ratio | อัตราส่วน | equal gaps and a true zero | height in cm, money in baht |

| Test | Ask yourself |
|---|---|
| Names only? | nominal |
| Order, but the gaps are unclear? | ordinal |
| Is "twice as much" meaningless (0 °C is not "no heat")? | interval |
| Is "twice as much" meaningful? | ratio |

Data is also **qualitative** (words, categories: nominal and ordinal) or **quantitative** (numbers: interval and ratio).

## Frequency distribution

A raw list of 40 scores is hard to read. Group them into **classes**, then count how many fall in each. The count is the **frequency**.

| Step | Do this |
|---|---|
| 1 | find the range = max − min |
| 2 | choose the class width, so there are about 5 to 10 classes |
| 3 | write the classes, each one starting where the last ended |
| 4 | tally and count |

| Word | Thai | Meaning |
|---|---|---|
| Lower limit | ขีดจำกัดล่าง | smallest value written in the class, such as 10 in 10–17 |
| Upper limit | ขีดจำกัดบน | largest value written in the class, such as 17 in 10–17 |
| Lower boundary | ขอบล่าง | lower limit − 0.5 (for whole numbers), so 9.5 |
| Upper boundary | ขอบบน | upper limit + 0.5, so 17.5 |
| Class width | ความกว้างชั้น | upper boundary − lower boundary = 17.5 − 9.5 = 8 |
| Midpoint | จุดกึ่งกลางชั้น | (lower limit + upper limit) ÷ 2 = (10 + 17) ÷ 2 = 13.5 |
| Frequency (f) | ความถี่ | how many data fall in the class |
| Relative frequency | ความถี่สัมพัทธ์ | f ÷ N, often shown as a percent |
| Cumulative frequency | ความถี่สะสม | running total of f, up to this class |

The gap between 17 and 18 is empty, so the boundary closes it: the class 10–17 really covers 9.5 to 17.5, and the next class starts where it stops.

```widget
freqdist
```

### Worked example

Scores of 14 students: `2 3 3 4 5 5 5 7 8 10 11 12 12 14`, class width 4.

| Class limits | Boundaries | Midpoint | f | Relative | Cumulative |
|---|---|---|---|---|---|
| 0–3 | −0.5–3.5 | 1.5 | 3 | 3/14 | 3 |
| 4–7 | 3.5–7.5 | 5.5 | 5 | 5/14 | 8 |
| 8–11 | 7.5–11.5 | 9.5 | 3 | 3/14 | 11 |
| 12–15 | 11.5–15.5 | 13.5 | 3 | 3/14 | 14 |

The last cumulative value must equal N. That is your check.

## Try it

| Task | Answer |
|---|---|
| Is "shirt size S, M, L" nominal or ordinal? | ordinal, it has an order |
| Is "temperature in °F" interval or ratio? | interval, 0 °F is not "no heat" |
| Midpoint of the class 8–11? | (8 + 11) ÷ 2 = 9.5 |
| Boundaries of the class 8–11? | 7.5 and 11.5 |
