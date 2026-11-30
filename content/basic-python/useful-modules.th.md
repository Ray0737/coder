---
title: โมดูลที่มีประโยชน์
summary: ยืมเครื่องมือสำเร็จรูป: math, random, time, datetime, statistics และ json พร้อมวิธี import
---

> [!aha] ไม่มีใครเขียนทุกอย่างจากศูนย์ Python แถมกล่องเครื่องมือขนาดใหญ่เรียกว่า **standard library** แบ่งเป็นลิ้นชักเรียกว่า **module** เปิดลิ้นชักด้วย `import` แล้วเครื่องมือข้างในก็เป็นของเรา

## import ได้สามแบบ

เปิดทั้งลิ้นชัก หยิบแค่หนึ่งสองชิ้น หรือเปิดโดยตั้งชื่อให้สั้นลง

```python
import math                    # open the whole drawer: math.sqrt(16)
from math import pi, sqrt      # take just two tools: sqrt(16)
import random as rnd           # open it under a shorter name: rnd.randint(1, 10)
```

> [!more] สรุปสั้น: import สามแบบ
> `import math` แล้ว `math.sqrt(16)` ยังเห็นชื่อ module จึงรู้เสมอว่าเครื่องมือมาจากไหน `from math import sqrt` แล้ว `sqrt(16)` สั้นกว่าแต่ซ่อนที่มา `import math as m` ให้ชื่อสั้นลง ซึ่งเป็นวิธีที่ `np` และ `pd` ใช้กับ NumPy และ Pandas เลี่ยง `from math import *` เพราะอาจทับชื่อของเราแบบเงียบ ๆ

## ใช้แบบไหนตอนไหน

ทั้งสามแบบต่างกันที่สิ่งที่ต้องพิมพ์ต่อจากนั้น เลือกแบบที่ทำให้โค้ดอ่านชัด

| แบบ | แล้วพิมพ์ว่า | ใช้เมื่อ |
|---|---|---|
| `import math` | `math.sqrt(16)` | อยากให้ชัดว่าเครื่องมือมาจากไหน |
| `from math import sqrt` | `sqrt(16)` | ใช้เครื่องมือหนึ่งสองตัวบ่อยมาก |
| `import random as rnd` | `rnd.randint(1, 6)` | ชื่อยาว |

> [!warn] อย่าตั้งชื่อไฟล์ของเราตามชื่อ module ไฟล์ชื่อ `random.py` หรือ `math.py` ที่อยู่ข้าง script จะถูก import **แทน**ของจริง แล้วจะเจอ error แปลก ๆ อย่าง `AttributeError: module 'random' has no attribute 'randint'`

> [!more] สรุปสั้น: ใช้แบบไหน
> ใช้ `import` ธรรมดาเมื่ออยากให้ชื่อ module บอกที่มา และใช้ `from` เมื่อใช้หนึ่งสองตัวบ่อย ๆ

## ไฟล์ของเราก็เป็น module

ไฟล์ `.py` ของเราก็เป็น module ถ้ามี `my_module.py` ที่มี function `say_hello` ไฟล์อื่นในโฟลเดอร์เดียวกันเขียน `import my_module` แล้วเรียก `my_module.say_hello()` ได้

> [!more] สรุปสั้น: module ของเราเอง
> ไฟล์ `.py` ใด ๆ ในโฟลเดอร์เดียวกัน import ด้วยชื่อไฟล์ได้ และใช้ function ข้างในแบบ `name.function()`

## math: ตัวเลข

module `math` มีตัวช่วยคณิตศาสตร์ที่ operator ธรรมดาทำไม่ได้ แต่ละบรรทัดเรียกหนึ่ง function: `pi` คือค่าคงที่ `sqrt` คือรากที่สอง `ceil` ปัดขึ้นเสมอ `floor` ปัดลงเสมอ และ `hypot(3, 4)` คือความยาวด้านตรงข้ามมุมฉากของสามเหลี่ยมที่มีด้าน 3 และ 4

```python
import math

print(math.pi)            # 3.141592653589793
print(math.sqrt(49))      # 7.0
print(math.ceil(2.1))     # 3, always rounds up
print(math.floor(2.9))    # 2, always rounds down
print(math.hypot(3, 4))   # 5.0, the long side of a right triangle
```

> [!more] สรุปสั้น: math
> `math` มี `pi`, `sqrt`, `ceil`, `floor` และ `hypot` สำหรับคณิตที่ operator ธรรมดาทำไม่ได้

## ตัวช่วยที่มีมาในตัว

Python ยังมี built-in ที่ไม่ต้อง import: `abs(-5)` คือ 5, `round(3.14159, 2)` คือ 3.14, `max`, `min`, `sum` และ `pow(2, 3)`

```python
print(abs(-5), round(3.14159, 2), pow(2, 3))     # 5 3.14 8
print(max(4, 9, 1), min(4, 9, 1), sum([4, 9, 1]))   # 9 1 14
```

> [!tip] `round()` ปัดค่าครึ่งไปหา**เลขคู่ที่ใกล้ที่สุด**: `round(2.5)` ได้ 2 และ `round(3.5)` ได้ 4 ถ้าต้องการปัดแบบที่เรียนในโรงเรียน ให้บวก 0.5 แล้วใช้ `math.floor` เช่น `math.floor(2.5 + 0.5)` ได้ 3

> [!more] สรุปสั้น: built-in
> `abs`, `round`, `max`, `min`, `sum` และ `pow` ไม่ต้อง import

## random: ความน่าจะเป็น

module `random` ให้การทอยลูกเต๋า สับไพ่ และสุ่มหยิบ `randint(1, 6)` คือทอยลูกเต๋า `random()` คือทศนิยมตั้งแต่ 0 ถึง 1 `uniform` ให้ทศนิยมในช่วง และ `choice` หยิบหนึ่งชิ้นจาก list `shuffle` สลับลำดับ list เดิมเลย ส่วน `sample` หยิบหลายชิ้นที่ไม่ซ้ำโดยไม่แตะ list

```python
import random

print(random.randint(1, 6))               # 1 to 6, both ends included (a dice)
print(random.random())                    # 0.0 up to, not including, 1.0
print(random.uniform(1.5, 2.5))           # a random decimal in a range
print(random.choice(["rock", "paper", "scissors"]))

cards = ["A", "K", "Q", "J"]
random.shuffle(cards)                     # shuffles the list itself
print(cards)
print(random.sample(cards, 2))            # 2 different items, list untouched
```

> [!more] สรุปสั้น: random
> `randint`, `random`, `uniform`, `choice` และ `shuffle` ให้ลูกเต๋า ทศนิยม และการสุ่มหยิบ

## คำสั่งของ random

แต่ละคำสั่งให้อะไรกลับมา พร้อมจุดที่คนมักพลาด

| คำสั่ง | ได้ | ข้อควรจำ |
|---|---|---|
| `randint(a, b)` | จำนวนเต็มจาก a ถึง b | **รวม b ด้วย** |
| `randrange(a, b)` | จำนวนเต็มจาก a ถึงก่อน b | เหมือน `range` คือ**ไม่**รวม b |
| `choice(items)` | หนึ่งชิ้น | list ต้องไม่ว่าง |
| `shuffle(items)` | ไม่คืนอะไร แค่สลับ list | แก้ list เดิม |
| `sample(items, k)` | k ชิ้นที่ต่างกัน | ไม่หยิบซ้ำ |

## ล็อกผลการสุ่ม

เลขสุ่มไม่ได้สุ่มจริง มันมาจากสูตร และ `random.seed(42)` กำหนดจุดเริ่ม เลข "สุ่ม" ชุดเดิมจึงออกมาทุกครั้งที่รัน มีประโยชน์ตอนทดสอบหรือแชร์ผลให้คนอื่น

```python
random.seed(42)
print(random.randint(1, 6), random.randint(1, 6))   # the same two numbers every run
```

> [!more] สรุปสั้น: seed
> `random.seed(42)` กำหนดจุดเริ่ม จึงได้เลขชุดเดิมทุกครั้ง มีประโยชน์ตอนทดสอบ

## time: รอและจับเวลา

`time.time()` คือจำนวนวินาทีนับตั้งแต่ 1 มกราคม 1970 เป็นตัวเลขธรรมดา ใช้วัดว่าอะไรใช้เวลานานเท่าไร และ `perf_counter()` คือนาฬิกาจับเวลาที่แม่นกว่า ส่วนแรกพิมพ์ หยุด 2 วินาทีด้วย `sleep` แล้วพิมพ์อีกครั้ง ส่วนที่สองจดเวลาก่อนและหลังบวกเลขหนึ่งล้านตัว ผลต่างคือเวลาที่ใช้

```python
import time
print("Wait for it...")
time.sleep(2)                    # pause 2 seconds
print("Done")

start = time.perf_counter()
total = sum(range(1_000_000))
print(f"Took {time.perf_counter() - start:.4f} seconds")
```

> [!warn] อย่าใช้ `time.sleep()` ในหน้าต่าง Tkinter เพราะทั้งหน้าต่างจะค้าง ให้ใช้ `root.after(milliseconds, function)` แทน ตามในบท Tkinter GUI

> [!more] สรุปสั้น: time
> `time.sleep()` หยุดรอ และ `time.time()` หรือ `perf_counter()` วัดว่าใช้เวลาเท่าไร

## datetime: วันที่และนาฬิกา

`strftime` เปลี่ยนวันที่**เป็น**ข้อความ และ `strptime` อ่านข้อความ**เป็น**วันที่ ตัวอักษรหลัง `%` เลือกว่าจะเอาส่วนไหน ในโค้ด `now()` คือวันเวลาปัจจุบัน `date.today()` คือแค่วันที่ การลบวันที่สองวันได้ผลต่างของเวลาซึ่ง `.days` คือจำนวนวันระหว่างนั้น และการบวก `timedelta` เลื่อนวันที่ไปข้างหน้า

```python
from datetime import datetime, date, timedelta

now = datetime.now()
print(now)                                   # 2026-11-21 14:03:09.123456
print(now.strftime("%Y-%m-%d %H:%M:%S"))     # 2026-11-21 14:03:09
print(date.today())                          # 2026-11-21

due = datetime.strptime("2026-12-31", "%Y-%m-%d")   # text to a date
print((due - now).days)                      # days between two dates
print(now + timedelta(days=7))               # one week from now
```

> [!more] สรุปสั้น: datetime
> `strftime` เปลี่ยนวันที่เป็นข้อความ และ `strptime` อ่านข้อความเป็นวันที่ การลบวันที่สองวันได้ผลต่างของเวลา

## ลองรูปแบบของเราเอง

พิมพ์รูปแบบเองแล้วดูวันที่กลายเป็นข้อความ

```widget
timefmt
```

## รหัสรูปแบบ

นี่คือตัวอักษรที่ใช้หลัง `%` ได้

| รหัส | ได้ |
|---|---|
| `%Y` / `%y` | ปี 2026 / 26 |
| `%m` / `%d` | เดือน / วัน สองหลักเสมอ |
| `%B` / `%b` | ชื่อเดือน November / Nov |
| `%A` / `%a` | ชื่อวัน Saturday / Sat |
| `%H` / `%I %p` | ชั่วโมงแบบ 24 ชั่วโมง / แบบ 12 ชั่วโมงพร้อม AM หรือ PM |
| `%M` / `%S` | นาที / วินาที |

## statistics: สรุปค่าอย่างเร็ว

module `statistics` ให้ค่าสรุปที่ใช้บ่อยของ list ในคำสั่งเดียว `mean` คือค่าเฉลี่ย `median` คือค่ากลางเมื่อเรียงแล้ว และ `mode` คือค่าที่เจอบ่อยสุด สำหรับคะแนนชุดนี้คำตอบคือ 78, 85 และ 85

```python
import statistics

scores = [70, 85, 90, 85, 60]
print(statistics.mean(scores))      # 78
print(statistics.median(scores))    # 85, the middle value
print(statistics.mode(scores))      # 85, the most common
```

> [!more] สรุปสั้น: statistics
> `mean`, `median` และ `mode` สรุป list ได้ในคำสั่งเดียว

## json: บันทึกข้อมูลลงไฟล์

ตัวแปรหายไปเมื่อโปรแกรมจบ ถ้าอยากเก็บข้อมูลต้องเขียนลงไฟล์ **JSON** เป็นรูปแบบข้อความที่หน้าตาเหมือน dictionary และ list ของ Python จึงเป็นวิธีบันทึกที่ง่ายสุด ในโค้ด `json.dump` เขียน dictionary ลง `data.json` (`indent=4` ทำให้อ่านง่าย) และ `json.load` อ่านกลับเป็น dictionary `loaded["tasks"][0]` จึงคืองานแรก

```python
import json

data = {"tasks": ["read chapter 4", "python quiz"], "done": 1}

with open("data.json", "w") as f:       # "w" writes, and replaces the old file
    json.dump(data, f, indent=4)

with open("data.json", "r") as f:       # "r" reads
    loaded = json.load(f)
print(loaded["tasks"][0])               # read chapter 4
```

> [!more] สรุปสั้น: json
> `json.dump(data, file)` เขียน dictionary หรือ list ลงไฟล์เป็นข้อความ และ `json.load(file)` อ่านกลับเป็นโครงสร้างเดิม ตัวแปรหายเมื่อโปรแกรมจบ นี่จึงเป็นวิธีง่ายสุดในการเก็บคะแนน การตั้งค่า หรือรายการซื้อของข้ามการรัน ใช้ `with open(..., "w") as f:` เพื่อให้ไฟล์ถูกปิดให้เอง

## เช็กว่าไฟล์มีอยู่

`with open(...)` ปิดไฟล์ให้แม้เกิด error และ `"a"` จะ**เขียนต่อท้าย**แทนการเขียนทับ ถ้าไฟล์อาจยังไม่มี ให้เช็กก่อน `os.path.exists` คืน True ถ้ามีไฟล์ `if` จึงอ่านเมื่อปลอดภัยเท่านั้น

```python
import os

if os.path.exists("data.json"):
    ...                                  # safe to read
```

> [!compare] นึกถึงชั้นเครื่องมือในห้องช่าง module แต่ละตัวคือลิ้นชักติดป้าย: `math` ไว้วัด `random` คือลูกเต๋า `time` คือนาฬิกา `json` คือตู้เอกสาร เราไม่ต้องสร้างเครื่องมือเอง แค่เปิดลิ้นชักให้ถูก

> [!more] สรุปสั้น: ไฟล์
> `with open(...)` ปิดไฟล์ให้ `"a"` เขียนต่อท้าย และ `os.path.exists` เช็กก่อนอ่าน

## ไม่แน่ใจว่า module ทำอะไรได้?

ถาม Python เลย รายการทางการอยู่ที่ `docs.python.org/3/library` ส่วนเครื่องมือที่**ไม่ได้**มีมาในตัว เช่น NumPy และ Pandas ต้องติดตั้งก่อนด้วย `pip install numpy` แล้ว import แบบเดียวกัน

```python
import math
print(dir(math))            # every name inside the module
help(math.sqrt)             # what one tool does
```

> [!more] สรุปสั้น: หา module
> อ่านที่ `docs.python.org/3/library` module ที่ไม่ได้มีมาในตัว เช่น NumPy ต้อง `pip install` ก่อน

## ลองทำดู

1. ทำโปรแกรมทอยลูกเต๋าสองลูกด้วย `randint` แล้วพิมพ์ผลรวม
2. สุ่มหยิบหนึ่งอย่างจาก list ขนมห้าอย่างด้วย `random.choice`
3. พิมพ์วันที่วันนี้ในรูปแบบ `21/11/26` ด้วย `strftime`
4. ถามปี เดือน และวัน แล้วพิมพ์ว่าวันนั้นห่างจากวันนี้กี่วัน
5. บันทึก dictionary ที่มีสามรายการลงไฟล์ JSON แล้วโหลดกลับมาพิมพ์หนึ่งค่า

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `import x` / `from x import y` | เปิดลิ้นชัก / หยิบเครื่องมือชิ้นเดียว | นำ module เข้ามา |
| `math` | ไม้บรรทัดกับเครื่องคิดเลข | pi รากที่สอง ceil และ floor |
| `random` | ลูกเต๋าและสำรับไพ่ที่สับแล้ว | เลขสุ่มและการสุ่มเลือก |
| `time.sleep` / `perf_counter` | ปุ่มหยุดชั่วคราวกับนาฬิกาจับเวลา | รอ หรือวัดเวลาที่ใช้ |
| `datetime` + `strftime` | ปฏิทิน | วันที่ และเปลี่ยนวันที่เป็นข้อความ |
| `statistics` | ใบสรุปย่อ | mean, median, mode |
| `json` + `with open` | ตู้เอกสาร | บันทึกข้อมูลและอ่านกลับ |
