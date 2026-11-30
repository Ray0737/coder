---
title: การแบ่งระดับค่าและการหาขอบ
summary: เปลี่ยนภาพเทาเป็นขาวดำล้วน และหาว่าบริเวณหนึ่งจบและอีกบริเวณเริ่มตรงไหน
---

> [!aha] ทั้งสองเทคนิคถามคำถามเดียวกับทุก pixel: "ตัวนี้สว่างไหม หรือเปลี่ยนจากเพื่อนข้างๆ แรงไหม" threshold ตอบข้อแรก edge detection ตอบข้อสอง

## Grayscale ก่อน

ขั้นเหล่านี้ส่วนใหญ่ต้องการภาพเทา **channel เดียว** ก้าวแรกจึงคือ `cv.cvtColor(img, cv.COLOR_BGR2GRAY)` ภาพเทาเก็บค่าความสว่างตัวเดียวต่อ pixel แทนค่าสีสามตัว ซึ่งคือทั้งหมดที่ threshold และ edge ต้องการ

```python
gray = cv.cvtColor(img, cv.COLOR_BGR2GRAY)
```

## แล้วเบลอ noise ออก

ภาพมีจุดสุ่มจิ๋ว (**noise**) และทุกจุดดูเหมือน edge เล็กๆ ก้าวที่สองจึงคือการเบลอให้เรียบ ขนาดเบลอคือหน้าต่าง `(5, 5)` ตัวเลขทั้งสองต้องเป็น **เลขคี่บวก** ยิ่งใหญ่ยิ่งเบลอ

```python
blur = cv.GaussianBlur(gray, (5, 5), cv.BORDER_DEFAULT)
```

## "Gaussian" blur ทำอะไรจริงๆ

การเบลอแทนทุก pixel ด้วย **ค่าเฉลี่ยของ pixel รอบๆ** ค่าเฉลี่ยธรรมดาให้ทุกเพื่อนบ้านเท่ากัน แต่ **Gaussian** blur ให้ pixel กลางหน้าต่างมีเสียงมากกว่าตัวขอบ ตามเส้นโค้งรูประฆัง จึงดูเป็นธรรมชาติและรูปทรงยังจำได้ ตารางน้ำหนักเรียกว่า **kernel** และขนาดคือเลขที่ส่งเข้าไป เลื่อนขนาดแล้วดูทั้งภาพและ kernel เปลี่ยน

```widget
gaussblur
```

> [!compare] เหมือนถามเวลาเพื่อนบ้าน ฟังคนที่อยู่ข้างตัวมากสุด บ้านถัดไปน้อยลง และแทบไม่ฟังคนสุดซอย คำตอบที่ได้คือการผสมแบบเรียบ ไม่กระโดด

> [!more] สรุปสั้น: kernel ใหญ่แค่ไหน และทำไมเป็นเลขคี่
> kernel ใหญ่ขึ้นลบ noise ได้มากขึ้น แต่เบลอ edge จริงด้วย ใช้ใหญ่เท่าที่จำเป็น เลขคี่สำคัญเพราะ kernel ต้องมี pixel กลางตัวเดียวให้วางลงไป

## Thresholding: ทุก pixel เทียบกับเลขตัวเดียว

`cv.threshold(gray, thresh, maxval, type)` ตรวจแต่ละ pixel กับ `thresh` แล้วเขียนค่าใหม่ ด้วย `THRESH_BINARY` ทุก pixel กลายเป็น 0 (ดำ) หรือ `maxval` ปกติ 255 (ขาว) ไม่มีค่าระหว่างกลาง จึงเรียกว่า binary เลือกกฎแล้วเลื่อนเส้นตัด

```widget
threshold
```

> [!compare] เหมือนตรวจข้อสอบด้วยเกณฑ์ผ่าน ใครได้เท่าเกณฑ์หรือต่ำกว่าคือ "ตก" สูงกว่าคือ "ผ่าน" เกณฑ์ผ่านคือเลขเดียวที่คุณเลือก และวางตรงไหนตัดสินว่าใครผ่าน

## คำสั่ง

function คืนสองอย่าง: `ret` คือ threshold ที่ใช้ และ `dst` คือภาพใหม่ ตรงนี้ pixel ที่สว่างกว่า 150 กลายเป็นขาว ที่เหลือกลายเป็นดำ

```python
ret, thresh = cv.threshold(gray, 150, 255, cv.THRESH_BINARY)
```

## ห้ากฎ เส้นตัดเดียว

argument ตัวสุดท้ายเลือกว่า pixel สองฝั่งเส้นตัดจะเป็นอย่างไร กฎแรกได้ขาวดำล้วน อีกสี่กฎเก็บความสว่างเดิมไว้บางส่วน

| Type | กฎของแต่ละ pixel |
|---|---|
| `THRESH_BINARY` | เกิน `thresh`: 255 ไม่อย่างนั้น 0 |
| `THRESH_BINARY_INV` | ตรงข้าม: เกินเป็น 0 ไม่อย่างนั้น 255 |
| `THRESH_TRUNC` | เกิน `thresh`: ตัดเพดานที่ `thresh` ไม่อย่างนั้นคงเดิม |
| `THRESH_TOZERO` | เกิน: เก็บค่า ไม่อย่างนั้น 0 |
| `THRESH_TOZERO_INV` | เกิน: 0 ไม่อย่างนั้นเก็บค่า |

## เมื่อเส้นตัดเดียวไม่พอ

`thresh` ค่าเดียวทั้งภาพพังเมื่อแสงไม่เท่ากัน เช่นเงาคลุมครึ่งหน้ากระดาษ มีสองทางแก้ **Otsu** เลือกเส้นตัดให้เมื่อเพิ่ม `cv.THRESH_OTSU` และส่ง `0` เป็น `thresh` ส่วน **adaptive** thresholding คิดเส้นตัดแยกสำหรับแต่ละบริเวณเล็กๆ เงาจึงไม่เป็นปัญหา

```python
_, otsu = cv.threshold(gray, 0, 255, cv.THRESH_BINARY + cv.THRESH_OTSU)

adaptive = cv.adaptiveThreshold(gray, 255, cv.ADAPTIVE_THRESH_GAUSSIAN_C,
                                cv.THRESH_BINARY, 11, 2)       # neighbourhood 11, subtract 2
```

## Edge: ตรงที่ความสว่างกระโดด

**edge** คือจุดที่ความสว่างเปลี่ยนแรง เช่นขอบของรูปทรง `cv.Canny(blur, 125, 175)` หาให้และคืนภาพขาวดำที่ขาวคือ "edge" เลขสองตัวคือขีดความแรงต่ำและสูง: pixel เกินขีดสูงเป็น edge แน่นอน ต่ำกว่าขีดต่ำไม่ใช่แน่นอน ระหว่างกลางเก็บไว้เฉพาะเมื่อแตะ edge ที่แรง ลดตัวเลขเพื่อจับ edge จางๆ เพิ่มเพื่อเก็บเฉพาะตัวแรง

```python
canny = cv.Canny(blur, 125, 175)
```

## หา edge แบบมีและไม่มี blur

ภาพด้านล่างใส่ noise นิดหน่อยโดยตั้งใจ ลองหา edge ตอนปิด blur แล้วเปิด

```widget
edgeviz
```

> [!aha] blur ไม่ใช่ของประดับ ถ้าไม่มี noise จะสร้าง edge ปลอมหลายร้อยเส้น เบลอก่อน แล้วค่อยตรวจจับ

> [!more] สรุปสั้น: แผนภาพต่างจาก Canny จริงอย่างไร
> แผนภาพใช้เส้นตัด gradient แบบง่าย Canny จริงทำเพิ่มสองอย่าง: บีบทุก edge ให้หนา pixel เดียว และใช้ขีดต่ำกับสูงร่วมกัน

## ทำให้หนาและบาง

`cv.dilate(img, kernel, iterations=1)` ขยายบริเวณขาว ทำให้ edge ขาดๆ หนาขึ้น ส่วน `cv.erode(...)` ทำตรงข้ามคือหด การ dilate แล้ว erode ด้วย kernel เดียวกันจะปิดช่องว่างเล็กๆ โดยไม่ทิ้งเส้นอ้วน

```python
import cv2 as cv
import numpy as np

kernel = np.ones((5, 5), np.uint8)
thick  = cv.dilate(canny, kernel, iterations=1)      # thicken broken edges
closed = cv.erode(thick, kernel, iterations=1)       # then shrink back: gaps stay closed
```

## Sobel และ Laplacian

detector แบบดั้งเดิมสองตัวนี้วัด **gradient** คือความสว่างเปลี่ยนเร็วแค่ไหน `cv.Sobel` หา edge แนวตั้ง (เปลี่ยนตามแกน x) ด้วย `dx=1, dy=0` และแนวนอนด้วย `dx=0, dy=1` ส่วน `cv.Laplacian` ตอบสนองทุกทิศพร้อมกัน มืดไปสว่างคือ gradient บวก สว่างไปมืดคือลบ จึงคำนวณใน `cv.CV_64F` (เลขมีเครื่องหมาย) แล้วจบด้วย `cv.convertScaleAbs(...)` ที่เอาค่าสัมบูรณ์ ไม่อย่างนั้น edge ครึ่งหนึ่งจะถูกตัดเป็น 0

```python
sobel_x   = cv.convertScaleAbs(cv.Sobel(gray, cv.CV_64F, 1, 0, ksize=3))   # vertical edges
sobel_y   = cv.convertScaleAbs(cv.Sobel(gray, cv.CV_64F, 0, 1, ksize=3))   # horizontal edges
laplacian = cv.convertScaleAbs(cv.Laplacian(gray, cv.CV_64F))              # every direction
```

## ทั้งหมดบน camera สด

ทุกอย่างจากบทนี้ รันกับทุก frame ของ webcam: grayscale, blur แล้ว Canny edge กับ threshold วางข้างกัน

```python
import cv2 as cv

cap = cv.VideoCapture(0)
while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    gray  = cv.cvtColor(frame, cv.COLOR_BGR2GRAY)
    blur  = cv.GaussianBlur(gray, (5, 5), cv.BORDER_DEFAULT)
    canny = cv.Canny(blur, 125, 175)
    _, thresh = cv.threshold(blur, 150, 255, cv.THRESH_BINARY)

    cv.imshow('Canny', canny)
    cv.imshow('Threshold', thresh)
    if cv.waitKey(1) & 0xFF == ord('q'):
        break
cap.release()
cv.destroyAllWindows()
```

## ลองทำดู

1. `THRESH` แบบไหนเปลี่ยนวัตถุมืดบนหน้าสว่างให้เป็นขาวบนดำ
2. หน้ากระดาษมีเงาเข้มคลุมมุมหนึ่ง และ threshold ค่าเดียวทำพัง บอกทางแก้สองทาง
3. ใน widget edge ทำไมการเปิด blur ถึงลบ edge ปลอมจิ๋วๆ ได้เกือบหมด
4. ทำไมขนาด Gaussian blur ต้องเป็นเลขคี่ เช่น `(5, 5)` ไม่ใช่ `(4, 4)`
5. ใน widget blur ขนาด kernel ไหนดูเรียบสุด และเสียอะไรไปเมื่อใช้ใหญ่ขนาดนั้น

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| Blur | หรี่ตาเพื่อไม่สนจุดจิ๋ว | ทำ noise ให้เรียบ จะได้ไม่เกิด edge ปลอม |
| `threshold` | เกณฑ์ผ่านข้อสอบ | เปลี่ยนแต่ละ pixel เป็นหนึ่งในสองค่าด้วยเส้นตัดเดียว |
| Otsu / adaptive | คนตรวจที่ปรับตามข้อสอบยาก | เลือกเส้นตัดให้ หรือแยกตามบริเวณ |
| `Canny` | ลากเส้นขอบด้วยปากกา | ทำเครื่องหมายตรงที่ความสว่างกระโดด |
| `dilate` / `erode` | ทำเส้นปากกาให้หนาหรือบาง | ขยายหรือหดบริเวณขาว |
| Sobel / Laplacian | วัดความชันของทางลาด | ตัวหา edge จาก gradient |
