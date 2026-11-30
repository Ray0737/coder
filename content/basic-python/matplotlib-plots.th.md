---
title: Matplotlib: กราฟ
summary: เปลี่ยน list และ array เป็นกราฟเส้น แท่ง scatter และ histogram ใส่ป้าย และบันทึกเป็นรูป
---

> [!aha] ตัวเลขใน list ตัดสินยาก ตัวเลขเดียวกันเมื่อเป็นรูปจะเห็นแนวโน้มในวินาทีเดียว: กำลังขึ้นไหม มีค่าหลุดไหม กระจุกอยู่ตรงไหน **Matplotlib** วาดรูปนั้นจากโค้ดไม่กี่บรรทัด

## ติดตั้งและ import

ติดตั้งครั้งเดียวด้วย `pip install matplotlib` แล้ว import โดย `plt` คือชื่อย่อที่ทุกคนใช้

```bash
pip install matplotlib
```

```python
import matplotlib.pyplot as plt
```

> [!more] สรุปสั้น: ติดตั้ง
> `pip install matplotlib` แล้ว `import matplotlib.pyplot as plt`

## กราฟแรกของเรา

ให้ list ของค่า x และ list ของค่า y แล้ว `plt.show()` จะเปิดหน้าต่าง ใส่**ชื่อกราฟ**และ**ป้ายแกน**เสมอ เพราะกราฟไม่มีป้ายคือปริศนา ไม่ใช่ข้อมูล `plt.plot(hours, score)` ลากเส้นผ่านทุกคู่ (hours, score) สามบรรทัดถัดมาใส่ชื่อและป้ายสองแกน และ `plt.show()` อยู่ท้ายสุดเพราะมันเปิดหน้าต่างแล้วรอ

```python
import matplotlib.pyplot as plt

hours = [1, 2, 3, 4, 5, 6]
score = [52, 58, 65, 70, 78, 85]

plt.plot(hours, score)
plt.title("Score vs study hours")
plt.xlabel("Hours studied")
plt.ylabel("Score")
plt.show()
```

> [!more] สรุปสั้น: กราฟแรก
> `plt.plot(x, y)` ลากเส้น และ `plt.show()` เปิดหน้าต่าง ใส่ชื่อและป้ายแกนเสมอ

## เลือกกราฟให้ถูก

ลองแต่ละชนิดกับข้อมูลชุดเดียวกัน เปิดปิดป้ายและเส้นตารางแล้วดูโค้ดเปลี่ยน

```widget
plotbuilder
```

> [!compare] นึกถึงการเลือกภาชนะ เส้นคือถนน แท่งคือชั้นวางสูงต่ำ จุด scatter คือดาวบนฟ้า และ histogram คือการแยกลูกแก้วลงโหลตามขนาดแล้วนับแต่ละโหล ข้อมูลเดียวกัน แต่ภาชนะกำหนดว่าตอบคำถามไหน

> [!more] สรุปสั้น: เลือกกราฟ
> คำถามเป็นตัวเลือกกราฟ: เปลี่ยนยังไง เปรียบเทียบ สัมพันธ์กัน หรือกระจายยังไง

## กราฟสี่แบบ

แต่ละแบบตอบคำถามต่างกัน จึงเลือกจากคำถามที่เรากำลังถาม

| กราฟ | คำสั่ง | ใช้แสดง |
|---|---|---|
| line | `plt.plot(x, y)` | บางอย่าง**เปลี่ยน**ตามเวลาหรือขั้นยังไง |
| bar | `plt.bar(x, y)` | **เปรียบเทียบ**ปริมาณระหว่างกลุ่ม |
| scatter | `plt.scatter(x, y)` | สองอย่าง**สัมพันธ์**กันไหม |
| histogram | `plt.hist(values, bins=5)` | ค่า**กระจาย**ยังไง |

> [!more] สรุปสั้น: กราฟสี่แบบ
> line แสดงการเปลี่ยนแปลง bar เปรียบเทียบ scatter แสดงความสัมพันธ์ และ histogram แสดงการกระจาย

## กราฟแท่งที่มีชื่อเป็นข้อความ

ถ้าเป็นกลุ่มที่เป็นข้อความ ให้ใส่ชื่อเป็น x ของ `bar` ในที่นี้ `fruit` เก็บชื่อกลุ่ม `sales` เก็บความสูงแท่ง และ `color` ตั้งสีแท่ง

```python
fruit = ["apple", "banana", "cherry"]
sales = [30, 55, 12]
plt.bar(fruit, sales, color="orchid")
plt.show()
```

> [!more] สรุปสั้น: แท่งที่มีชื่อ
> `plt.bar(names, heights)` รับข้อความเป็น x และ `color` ตั้งสี

## หลายเส้นและ legend

เรียก `plot` มากกว่าหนึ่งครั้ง ให้ `label` แต่ละเส้น แล้วเพิ่ม `plt.legend()` กราฟการ train คือตัวอย่างคลาสสิก เมื่อเส้น validation เริ่มขึ้นขณะที่เส้น training ยังลง แปลว่า model **overfit** ซึ่งบท AI จะอธิบาย การเรียก `plot` หนึ่งครั้งคือหนึ่งเส้น `label` ตั้งชื่อให้ legend และ `plt.legend()` วาดคำอธิบายสัญลักษณ์ ในตัวเลขชุดนี้ training loss ลดต่อจนถึง 0.25 ส่วน validation loss หักขึ้นหลัง epoch 4

```python
epochs = [1, 2, 3, 4, 5]
train_loss = [0.9, 0.6, 0.4, 0.3, 0.25]
val_loss = [1.0, 0.7, 0.55, 0.5, 0.52]

plt.plot(epochs, train_loss, label="training")
plt.plot(epochs, val_loss, label="validation")
plt.xlabel("Epoch")
plt.ylabel("Loss")
plt.legend()
plt.show()
```

> [!more] สรุปสั้น: legend
> เรียก `plot` มากกว่าหนึ่งครั้ง ให้ `label` แต่ละเส้น แล้วเพิ่ม `plt.legend()`

## สไตล์และขนาด

ไม่กี่คำสั่งตั้งขนาด รูปแบบเส้น เส้นตาราง และช่วงของแกน `figsize` ตั้งกว้างและสูงเป็นนิ้ว `color`, `linestyle` และ `marker` แต่งเส้น `plt.grid(True)` เพิ่มเส้นนำสายตาจาง ๆ `plt.xlim` ล็อกช่วงแกน x และ `tight_layout()` กันป้ายถูกตัดที่ขอบ

```python
plt.figure(figsize=(8, 4))                  # width and height in inches
plt.plot(x, y, color="green", linestyle="--", marker="o")
plt.grid(True)                              # light grid lines
plt.xlim(0, 10)                             # limit the x range
plt.tight_layout()                          # stop labels being cut off
```

> [!more] สรุปสั้น: สไตล์และขนาด
> `figsize`, `color`, `linestyle`, `marker`, `plt.grid` และ `plt.xlim` คุมหน้าตากราฟ

## บันทึกเป็นรูป

`savefig` เขียนกราฟลงไฟล์ เรียก**ก่อน** `plt.show()` เพราะหลังปิดหน้าต่าง figure จะหายไปและเราจะได้รูปเปล่า

```python
plt.savefig("scores.png", dpi=150)
plt.show()
```

> [!more] สรุปสั้น: บันทึก
> `plt.savefig("name.png")` ต้องมาก่อน `plt.show()` ไม่งั้นได้รูปเปล่า

## แสดงรูปภาพ: imshow

รูปภาพคือ array และ `imshow` วาด array นี่คือวิธีดูรูปหรือ heat map: `np.random.default_rng(0).random((10, 10))` สร้างตารางเลขสุ่ม 10 x 10 โดย 0 คือ seed จึงเหมือนกันทุกครั้ง `imshow` ระบายแต่ละช่องตามค่าด้วยชุดสี `viridis` และ `colorbar()` เพิ่มแถบบอกว่าสีไหนคือเลขอะไร

```python
import numpy as np

grid = np.random.default_rng(0).random((10, 10))   # 10 x 10 random numbers
plt.imshow(grid, cmap="viridis")
plt.colorbar()
plt.show()
```

> [!warn] รูปของ OpenCV เป็น **BGR** แต่ Matplotlib ต้องการ **RGB** ถ้าจะแสดงรูป OpenCV ให้สีถูก ให้แปลงก่อน: `plt.imshow(cv.cvtColor(img, cv.COLOR_BGR2RGB))`

> [!more] สรุปสั้น: imshow
> `plt.imshow(array)` วาด array ใด ๆ เป็นรูปหรือ heat map

## หลายกราฟในหน้าต่างเดียว

`subplots` ให้ตารางของกราฟเล็ก ๆ วาดบนแต่ละอันผ่าน `ax` ของมัน ซึ่งใช้คำสั่ง `set_title`, `set_xlabel` และ `set_ylabel` ไม่ใช่ `title` และ `xlabel` `plt.subplots(1, 2)` คืน figure กับสองแกน โค้ดตั้งชื่อว่า `left` และ `right` แล้ววาดแยกกัน เส้นทางซ้ายและแท่งทางขวา ส่วน `tight_layout()` กันไม่ให้ทับกัน

```python
fig, (left, right) = plt.subplots(1, 2, figsize=(9, 3))   # 1 row, 2 charts
left.plot(hours, score)
left.set_title("Line")
right.bar(hours, score)
right.set_title("Bar")
plt.tight_layout()
plt.show()
```

> [!more] สรุปสั้น: subplots
> `fig, axes = plt.subplots(1, 2)` ให้ตารางกราฟ วาดบนแต่ละแกนด้วย `set_title` และ `set_xlabel`

## ไม่มีจอ ก็บันทึกแทน

บน Raspberry Pi ผ่าน SSH หรือ server ที่ไม่มี display `plt.show()` เปิดหน้าต่างไม่ได้ บอก Matplotlib ให้วาดโดยไม่ใช้หน้าต่างแล้วเขียนเป็นไฟล์ และวางบรรทัด `matplotlib.use` **ก่อน** `import matplotlib.pyplot` โดย `Agg` คือ back end ที่วาดลงหน่วยความจำโดยไม่มีหน้าต่าง และ `savefig` เขียนผลลง `out.png` ซึ่งเปิดดูหรือคัดลอกมาที่ computer ได้

```python
import matplotlib
matplotlib.use("Agg")                # a back end that needs no screen
import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [3, 1, 2])
plt.savefig("out.png")
```

> [!more] สรุปสั้น: ไม่มีจอ
> ใส่ `matplotlib.use("Agg")` ก่อน import pyplot แล้วบันทึกด้วย `savefig` ใช้ได้บน Pi ผ่าน SSH

## ลองทำดู

1. plot ค่ายกกำลังสองของ 1 ถึง 10 เป็นเส้น พร้อมชื่อและป้ายทั้งสองแกน
2. ทำกราฟแท่งของผลไม้สามชนิดกับจำนวนที่ขายได้
3. วาด histogram ของตัวเลข 20 ตัวที่คิดขึ้นเอง ลอง `bins=3` และ `bins=10` อะไรเปลี่ยน
4. plot สองเส้นในกราฟเดียวและใส่ legend
5. ทำไม `plt.savefig` ต้องมาก่อน `plt.show()`

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `plt.plot` | ถนนที่ลากผ่านจุด | กราฟเส้นแสดงการเปลี่ยนแปลง |
| `plt.bar` | ชั้นวางสูงต่ำ | เปรียบเทียบปริมาณ |
| `plt.scatter` | ดาวบนฟ้า | ดูว่าสองอย่างสัมพันธ์กันไหม |
| `plt.hist` | แยกลูกแก้วลงโหล | ดูการกระจายของค่า |
| `title`, `xlabel`, `ylabel`, `legend` | ป้ายบนแผนที่ | ทำให้กราฟอ่านรู้เรื่อง |
| `plt.savefig` | ถ่ายรูป | บันทึกกราฟเป็นไฟล์รูป |
| `plt.imshow` | แขวนรูป | วาด array เป็นรูปภาพ |
