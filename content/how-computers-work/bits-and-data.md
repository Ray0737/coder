---
title: Bits and data
summary: How numbers, text, pictures and sound all become 0 and 1, and how to estimate file sizes.
---

> [!aha] A computer stores only 0 and 1. What they mean depends on how the program reads them.

## Bits and bytes

A **bit** is one 0 or 1, like a light switch. A **byte** is 8 bits and can hold 256 different values, 0 to 255.

## Counting in binary

```
place value:   8   4   2   1
binary:        1   1   0   1
sum:           8 + 4 + 0 + 1 = 13
```

```python
print(bin(13))          # 0b1101
print(int("1101", 2))   # 13
print(hex(255))         # 0xff
```

**Hexadecimal** uses 0 to 9 and A to F. One hex digit is 4 bits, which is why colours look like `#FF8800`.

## Text

Each character has a number. `A` is 65. **Unicode** gives numbers to the characters of almost every language, and **UTF-8** is the usual way to store them.

```python
print(ord("A"))                     # 65
print(len("A".encode("utf-8")))     # 1 byte
print(len("ก".encode("utf-8")))     # 3 bytes
```

If Thai text turns into strange symbols, the file was read with the wrong encoding.

## Pictures and sound

| Data | Stored as | Rough size without compression |
|---|---|---|
| Picture | A grid of pixels, usually 3 bytes each (red, green, blue) | 1920 × 1080 × 3 is about 6.2 MB |
| Sound | Many measurements per second | 1 minute of CD quality stereo is about 10.6 MB |
| Video | Many pictures per second plus sound | Very large, so it is nearly always compressed |

## Compression

| Kind | What happens | Examples |
|---|---|---|
| Lossless | Everything comes back exactly | ZIP, PNG, FLAC |
| Lossy | Some detail is thrown away for a smaller file | JPG, MP3, MP4 as usually used |

Renaming `photo.png` to `photo.jpg` does not convert it. Open it and export in the new format.

## Sizes and speeds

| Unit | About |
|---|---|
| 1 KB | 1,000 bytes |
| 1 MB | 1,000 KB |
| 1 GB | 1,000 MB |
| 1 TB | 1,000 GB |

Some systems count in steps of 1,024 and still write GB, so a new drive can look smaller than the box says.

Capital `B` is bytes, small `b` is bits. An internet speed of 100 Mbps is at most 12.5 MB per second.

## Try it

1. Write your age in binary, then check with `bin()`.
2. How long does a 500 MB file take at 100 Mbps, at best?
