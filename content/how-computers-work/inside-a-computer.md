---
title: Inside a computer
summary: What the CPU, RAM, storage and GPU each do, and how to read a spec sheet.
---

> [!aha] A computer takes input, works on it, and gives output. Every part helps with one of those steps or with remembering.

## The parts as a kitchen

| Part | Kitchen picture | Job |
|---|---|---|
| CPU | The cook | Follows instructions |
| RAM | The counter | Holds what is in use right now |
| Storage (SSD, HDD) | The fridge and cupboards | Keeps things when power is off |
| GPU | A team of helpers doing the same chop | Many similar sums at once: graphics, AI |
| Motherboard | The kitchen itself | Connects the parts |
| Power supply, battery | Gas and electricity | Feeds everything |

## How a program runs

```
Storage  ->  RAM  ->  CPU
(program      (loaded     (runs it,
 is saved)     to run)     step by step)
```

This is why work that was not saved is lost when power fails: it was only in RAM.

## Reading a spec sheet

| You see | Means | Matters for |
|---|---|---|
| Cores | How many workers in the CPU | Doing several things at once |
| GHz | Clock speed | Compare only between similar CPUs |
| RAM, such as 16 GB | Size of the counter | Many tabs, large projects |
| SSD or HDD | Type of storage | An SSD starts and opens things much faster |
| VRAM | The GPU's own memory | Games, video, running AI models |

A bigger number in one place does not fix a small one elsewhere. If the computer slows down with many programs open, check RAM first.

## Small computers too

| | Laptop | Raspberry Pi | Arduino Uno |
|---|---|---|---|
| Runs an operating system | Yes | Yes, usually Linux | No |
| Runs | Many programs | Many programs | One program, over and over |
| Good for | Everyday work | Small servers, camera projects | Sensors and motors |

## See your own

| System | Where |
|---|---|
| Windows | `Ctrl+Shift+Esc`, then the Performance tab |
| macOS | Activity Monitor |
| Linux, Raspberry Pi | `lscpu`, `free -h`, `df -h` |

## Try it

1. Find how much RAM and free storage your computer has.
2. Open many browser tabs and watch the memory use.
