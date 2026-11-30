---
title: sys: ค่าที่ส่งเข้าโปรแกรม
summary: ส่งค่าตั้งให้ script จาก command line จบด้วย exit code และถามว่า Python ตัวไหนกำลังรัน
---

> [!aha] ที่ผ่านมา script ถามคำถามด้วย `input()` แต่เครื่องมือจริงรับค่าตั้ง**ตอนเริ่ม**: `python train.py --epochs 10` module `sys` คือวิธีที่ script อ่านคำเหล่านั้น และบอก terminal ว่าทำสำเร็จไหม

## sys.argv: คำที่เราพิมพ์

ตอนรัน script ทุกอย่างที่พิมพ์หลัง `python` ถูกส่งให้ script เป็น list ของข้อความชื่อ `sys.argv` ชิ้นแรก `sys.argv[0]` คือชื่อของ script เองเสมอ รัน `python greet.py hello 3` แล้ว list จะมีชื่อ script ตามด้วย `'hello'` และ `'3'` ทั้งหมดเป็นข้อความ

```python
# greet.py
import sys

print(sys.argv)
```

```bash
python greet.py hello 3
# ['greet.py', 'hello', '3']
```

> [!more] สรุปสั้น: sys.argv
> `sys.argv` คือ list ของคำที่พิมพ์หลัง `python` และ `sys.argv[0]` คือชื่อของ script เอง

## ดู list เปลี่ยน

เปลี่ยนคำสั่งแล้วดู list เปลี่ยน ค่าที่อยู่ในเครื่องหมายคำพูดจะรวมเป็นชิ้นเดียว

```widget
argvviz
```

> [!warn] ทุกชิ้นใน `sys.argv` เป็น**ข้อความ** แม้แต่ `3` กับดักเดียวกับ `input()`: แปลงด้วย `int()` หรือ `float()` ก่อนเอาไปคำนวณ

> [!more] สรุปสั้น: ดู argv
> ทุกคำกลายเป็นหนึ่งชิ้น และค่าในเครื่องหมายคำพูดรวมเป็นชิ้นเดียว

## ใช้ arguments

เช็ก `len(sys.argv)` **ก่อน** เพราะการขอ `sys.argv[2]` ตอนที่ให้ argument มาแค่ตัวเดียวจะหยุดด้วย `IndexError: list index out of range` การพิมพ์ข้อความ "Usage:" สั้น ๆ เมื่อขาดอะไรคือวิธีล้มเหลวอย่างสุภาพ script ต้องการสอง argument ถ้า list สั้นกว่า 3 (ชื่อ script นับเป็นหนึ่ง) จะพิมพ์บรรทัดวิธีใช้แล้วออกด้วย code 1 ไม่อย่างนั้น `word` คือ argument แรก `count` คือตัวที่สองที่แปลงเป็นตัวเลข และผลคือคำนั้นซ้ำ `count` ครั้ง

```python
import sys

if len(sys.argv) < 3:
    print("Usage: python repeat.py WORD COUNT")
    sys.exit(1)                      # stop here, and report a problem

word = sys.argv[1]
count = int(sys.argv[2])
print(word * count)
```

```bash
python repeat.py ha 3
# hahaha
```

> [!compare] นึกถึงการสั่งของที่เคาน์เตอร์ `input()` คือแคชเชียร์ถามทีละข้อ ส่วน command-line argument คือการยื่นใบสั่งที่กรอกครบตั้งแต่แรก ครัวจึงเริ่มได้โดยไม่ต้องถามอะไร

> [!more] สรุปสั้น: ใช้ arguments
> ทุกอย่างใน `sys.argv` เป็นข้อความ แปลงตัวเลขด้วย `int()` หรือ `float()` เช็ก `len(sys.argv)` ก่อนอ่าน เพราะขอ `sys.argv[2]` ตอนมี argument เดียวจะหยุดด้วย `IndexError` พิมพ์ข้อความ `Usage:` สั้น ๆ แล้วเรียก `sys.exit(1)` เมื่อขาดอะไร นั่นคือวิธีล้มเหลวอย่างสุภาพ

## sys.exit: หยุดพร้อมผลลัพธ์

`sys.exit()` จบโปรแกรมทันที ตัวเลขที่ให้คือ **exit code**: `0` คือสำเร็จ อย่างอื่นคือมีปัญหา script ที่รัน script อื่น และเครื่องมืออย่าง scheduler อ่านรหัสนี้ สามบรรทัดแสดงสามวิธีออก: `sys.exit(0)` สำเร็จ `sys.exit(1)` มีปัญหา และการส่งข้อความจะพิมพ์ข้อความนั้นเป็น error แล้วออกด้วย 1

```python
import sys

sys.exit(0)                    # finished fine
sys.exit(1)                    # a problem
sys.exit("Could not open the file")   # prints the message to the error stream and exits with 1
```

> [!more] สรุปสั้น: sys.exit
> `sys.exit(0)` จบแบบสำเร็จ ตัวเลขอื่นคือล้มเหลว เครื่องมืออื่นอ่านรหัสนี้

## Python ตัวไหนกำลังรัน

เวลา package "หาไม่เจอ" ทั้งที่ติดตั้งแล้ว บ่อยครั้งคือเรารัน **Python คนละตัว** กับที่ติดตั้งไว้ ให้ถามดู ถ้า `sys.executable` ชี้ไป folder ของ virtual environment (`venv`) แปลว่าเราอยู่ในนั้น ถ้าไม่ใช่ก็กำลังใช้ Python ของระบบ บน Raspberry Pi บรรทัดนี้บรรทัดเดียวอธิบาย error ได้เยอะ

```python
import sys

print(sys.executable)      # the full path of the Python that is running this
print(sys.version)         # its version
print(sys.platform)        # 'win32', 'linux', 'darwin'
```

> [!more] สรุปสั้น: Python ตัวไหน
> `sys.executable` บอกว่า Python ตัวไหนกำลังรัน เวลา package "หาไม่เจอ" บ่อยครั้งเป็น Python คนละตัวกับที่ติดตั้งไว้

## import ค้นหาที่ไหน

`sys.path` คือ list ของ folder ที่ Python ค้นเมื่อเขียน `import something` ถ้า import ล้มเหลว พิมพ์ `sys.path` จะเห็นว่า Python ไปดูที่ไหน

```python
import sys
print(sys.path)
```

> [!more] สรุปสั้น: sys.path
> `sys.path` แสดง folder ที่ Python ค้นตอน import พิมพ์ดูเมื่อ import ล้มเหลว

## อ่านและเขียนหน้าจอ

จริง ๆ แล้ว `print()` เขียนไปที่ `sys.stdout` และข้อความ error ไปที่ `sys.stderr` เราเขียนไปตรง ๆ ได้ ซึ่งเป็นวิธีที่โปรแกรมแยกผลลัพธ์กับข้อความ error ส่วน `sys.stdin` คือที่ที่ `input()` อ่าน และ script อ่านบรรทัดที่โปรแกรมอื่น pipe เข้ามาได้ด้วย `for line in sys.stdin:`

```python
import sys

sys.stdout.write("normal output\n")
sys.stderr.write("something went wrong\n")
```

> [!more] สรุปสั้น: stdin, stdout, stderr
> `print` เขียนไป `sys.stdout` ส่วน error ไป `sys.stderr` ผลลัพธ์กับ error จึงแยกกันได้

## เมื่อ argument เริ่มซับซ้อน

ค่าไม่กี่ตัว `sys.argv` กำลังดี แต่ถ้าต้องมีตัวเลือกที่มีชื่อ ค่าเริ่มต้น และข้อความช่วยเหลือ Python มี `argparse` มันแปลงชนิด จัดการ `--help` และพิมพ์ error ชัด ๆ ให้ ตอนนี้ยังไม่ต้องใช้ แต่จะเจอใน script train AI แทบทุกตัว ในโค้ด `add_argument("--epochs", type=int, default=5)` นิยามค่าตั้งแบบมีชื่อที่ไม่บังคับ แปลงเป็นจำนวนเต็ม และเป็น 5 ถ้าไม่ใส่ ส่วน `add_argument("path")` นิยามค่าบังคับ `parse_args()` อ่านสิ่งที่พิมพ์แล้วใส่คำตอบไว้ใน `args`

```python
import argparse

parser = argparse.ArgumentParser()
parser.add_argument("--epochs", type=int, default=5)
parser.add_argument("path")
args = parser.parse_args()
print(args.epochs, args.path)
```

> [!more] สรุปสั้น: argparse
> ถ้าต้องการตัวเลือกมีชื่อ ค่าเริ่มต้น และ `--help` ใช้ `argparse` ส่วนค่าไม่กี่ตัว `sys.argv` ก็พอ

## ลองทำดู

1. เขียน script ที่พิมพ์ว่าได้รับ argument กี่ตัว
2. ทำ `add.py` ที่บวกตัวเลขสองตัวจาก command line: `python add.py 3 4` พิมพ์ 7
3. ให้พิมพ์ข้อความ "Usage" และออกด้วย code 1 เมื่อให้ตัวเลขน้อยกว่าสองตัว
4. พิมพ์ `sys.executable` มันอยู่ใน folder `venv` ไหม
5. ทำไม `sys.argv[0]` ไม่ใช่สิ่งแรกที่พิมพ์หลังชื่อ script

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `sys.argv` | ใบสั่งที่ยื่นให้ตั้งแต่แรก | list ของคำที่พิมพ์หลัง `python` |
| `sys.argv[0]` | ชื่อบนใบสั่ง | ชื่อของ script |
| `len(sys.argv)` | นับบรรทัดบนใบสั่ง | เช็กว่าได้ argument ครบ |
| `sys.exit(code)` | ปิดร้านพร้อมทิ้งโน้ต | หยุดทันที 0 คือสำเร็จ |
| `sys.executable` | บัตรประจำตัวของ Python ที่ใช้อยู่ | Python ตัวไหนกำลังรัน |
| `sys.path` | ที่ที่จะไปหาเครื่องมือ | ที่ที่ `import` ค้นหา |
| `argparse` | แบบฟอร์มสั่งของที่เป็นระบบ | ตัวเลือกมีชื่อ ค่าเริ่มต้น และ `--help` |
