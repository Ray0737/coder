---
title: Subsets
summary: Put things into clearly defined groups, then count the groups inside the group.
---

> [!aha] A set only cares about one question: is this thing inside or not? Order does not matter and repeats do not count.

## What is a set?

Think of a set as a school bag. Something is either in the bag or it is not. A **set** is a collection whose members are clearly defined, written with curly brackets `{ }`. Each thing inside is an **element**.

```math
A = {1, 2, 3, 4, 5}      n(A) = 5
3 ∈ A      9 ∉ A
```

| Symbol | Read it as | Example |
|---|---|---|
| `∈` | is an element of | `2 ∈ {1, 2, 3}` |
| `∉` | is not an element of | `7 ∉ {1, 2, 3}` |
| `n(A)` | number of elements in A | `n({a, b}) = 2` |
| `∅` or `{ }` | the empty set | `n(∅) = 0` |
| `U` | the universal set | everything the question talks about |

## Two ways to write a set

| Way | Looks like | Best for |
|---|---|---|
| Listing (roster) | `{2, 4, 6, 8, 10}` | small sets, you see every member |
| Condition (set-builder) | `{x : x is even, 1 ≤ x ≤ 10}` | large or infinite sets |

## Kinds of sets

| Kind | Meaning | Example |
|---|---|---|
| Finite | the counting ends | `{1, 2, 3}` |
| Infinite | the counting never ends | `{1, 2, 3, ...}` |
| Empty | no members at all | `{x ∈ ℕ : x < 1}` |
| Equal | exactly the same members | `{1, 2, 3} = {3, 1, 2}` |
| Equivalent | the same number of members | `{1, 2}` and `{a, b}` |

## Subsets

A **subset** is a smaller selection from the same bag. `A ⊆ B` means every element of A is also in B. A **proper subset**, `A ⊂ B`, is a subset that is not the whole of B.

| Statement | With B = {1, 2, 3} | True? |
|---|---|---|
| `{1, 2} ⊆ B` | both members are in B | yes |
| `{1, 4} ⊆ B` | 4 is missing from B | no |
| `B ⊆ B` | every set is its own subset | yes |
| `B ⊂ B` | proper subset cannot be itself | no |
| `∅ ⊆ B` | the empty set is inside every set | yes |

To build a subset, each element answers one yes or no question: "do you come in?" With n elements that is 2 choices, n times.

| Counting | Formula | When n = 3 |
|---|---|---|
| All subsets | 2ⁿ | 8 |
| Proper subsets | 2ⁿ − 1 | 7 |
| Non-empty subsets | 2ⁿ − 1 | 7 |
| Non-empty proper subsets | 2ⁿ − 2 | 6 |

```widget
subsettree
```

## Power set

The **power set** P(A) is the set of all subsets of A. Its members are themselves sets.

```math
A = {1, 2}
P(A) = { ∅, {1}, {2}, {1, 2} }
n(P(A)) = 2ⁿ⁽ᴬ⁾ = 4
```

> [!warn] `∅` and `{∅}` are different. `∅` is an empty bag. `{∅}` is a bag holding one empty bag, so `n({∅}) = 1`.

| Question about P(A) | Answer |
|---|---|
| Is `∅ ∈ P(A)`? | always |
| Is `A ∈ P(A)`? | always |
| Is `1 ∈ P(A)` when A = {1, 2}? | no, but `{1} ∈ P(A)` |
| What is `P(∅)`? | `{∅}`, which has 1 member |

## Reading a set carefully

Most mistakes with sets come from not noticing what the members are. A member can be a number, a letter, or even another set. Count only what is separated by commas at the **outer** level. In `{1, {2, 3}, 4}` there are three members: the number 1, the set `{2, 3}`, and the number 4. The numbers 2 and 3 are hidden one level down, so they are not members of the big set.

The two symbols `∈` and `⊆` ask different questions. `∈` asks "is this exact object one of the items in the list?". `⊆` asks "if I open up the left side, is each of its items in the list on the right?". Keep those two sentences in your head and almost every true or false question becomes easy.

## All the example cases

### Case 1: counting members

| Set | Members at the outer level | n |
|---|---|---|
| `{5, 6, 7}` | 5, 6, 7 | 3 |
| `{5, 5, 6}` | 5, 6 (repeats count once) | 2 |
| `{{5, 6}, 7}` | {5, 6} and 7 | 2 |
| `{∅}` | ∅ | 1 |
| `{∅, {∅}}` | ∅ and {∅} | 2 |
| `{x ∈ ℤ : x² = 9}` | −3, 3 | 2 |
| `{x ∈ ℕ : x² = 9}` | 3 | 1 |

### Case 2: element or subset, with A = {1, 2, {3}}

| Statement | True? | Reason |
|---|---|---|
| `1 ∈ A` | yes | 1 is in the list |
| `3 ∈ A` | no | only {3} is in the list |
| `{3} ∈ A` | yes | {3} is one item |
| `{3} ⊆ A` | no | would need 3 ∈ A |
| `{{3}} ⊆ A` | yes | its only item {3} is in A |
| `{1, 2} ⊆ A` | yes | both 1 and 2 are in A |
| `{1, 2} ∈ A` | no | that set is not an item |
| `∅ ⊆ A` | yes | always |
| `∅ ∈ A` | no | ∅ is not listed |

### Case 3: counting subsets with conditions, A = {1, 2, 3, 4, 5}

When an element **must** be in the subset, or must stay out, it no longer has a choice. Count only the free elements.

| Question | Free elements | Answer |
|---|---|---|
| all subsets | 5 | 32 |
| subsets containing 1 | 4 | 16 |
| subsets not containing 1 | 4 | 16 |
| containing 1 and 2 | 3 | 8 |
| containing 1 but not 2 | 3 | 8 |
| containing 1 **or** 2 | 32 minus the 8 with neither | 24 |
| with exactly 2 elements | choose 2 of 5 | 10 |

### Case 4: sandwich questions

How many sets B satisfy `{1, 2} ⊆ B ⊆ {1, 2, 3, 4}`?

| Step | Working |
|---|---|
| forced in | 1 and 2 |
| free | 3 and 4 |
| count | 2² = 4 |
| list | {1,2}, {1,2,3}, {1,2,4}, {1,2,3,4} |

### Case 5: finding n from a count

| Given | Equation | n |
|---|---|---|
| 64 subsets | 2ⁿ = 64 | 6 |
| 15 proper subsets | 2ⁿ − 1 = 15 | 4 |
| n(P(P(A))) = 16 | 2^(2ⁿ) = 2⁴, so 2ⁿ = 4 | 2 |

### Case 6: building a power set in order

For A = {a, b, c}, list by size so nothing is missed.

| Size | Subsets | How many |
|---|---|---|
| 0 | ∅ | 1 |
| 1 | {a}, {b}, {c} | 3 |
| 2 | {a,b}, {a,c}, {b,c} | 3 |
| 3 | {a,b,c} | 1 |

## Try it

1. List all subsets of `{x, y, z, w}`. How many are there?
2. A set has 31 proper subsets. How many elements does it have?
3. True or false: `{2} ∈ {1, 2, 3}`.

> [!more] Answers
> 1. 16 subsets. 2. 5 elements, because 2⁵ − 1 = 31. 3. False: 2 is an element, but `{2}` is a subset.

## Quick recap

| Idea | Picture | Rule |
|---|---|---|
| Element `∈` | one item in the bag | in or out |
| Subset `⊆` | a selection from the bag | every member also in B |
| Number of subsets | yes or no for each item | 2ⁿ |
| Power set | a catalogue of all selections | a set of sets |
