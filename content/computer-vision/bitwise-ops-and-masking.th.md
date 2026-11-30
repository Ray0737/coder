---
title: การดำเนินการระดับบิตและการบังภาพ
summary: รวมภาพกันทีละ pixel และใช้ mask ขาวดำเก็บเฉพาะส่วนที่ต้องการ
---

> [!aha] mask คือแผ่นฉลุ สีขาวปล่อยภาพผ่าน สีดำกั้นไว้ bitwise operation คือวิธีกดแผ่นฉลุลงบนภาพ และวิธีรวมแผ่นฉลุสองแผ่นเป็นแผ่นเดียว

## สี่ operation กฎเดียว

bitwise operation เปรียบเทียบสองภาพ **ทีละ pixel** มีประโยชน์ที่สุดกับ mask ขาวดำ ที่ดำคือ 0 ขาวคือ 255 และ input ทั้งสองต้อง **ขนาดเท่ากัน** ลองแต่ละแบบกับสี่เหลี่ยมและวงกลมด้านล่าง แล้วลองแท็บสุดท้ายที่ใช้วงกลมเป็น mask บนภาพ

| Function | ขาวตรงที่... | เรียกอีกอย่าง |
|---|---|---|
| `cv.bitwise_and(a, b)` | ขาวทั้งคู่ | Intersection |
| `cv.bitwise_or(a, b)` | ขาวอย่างน้อยหนึ่ง | Union |
| `cv.bitwise_xor(a, b)` | ต่างกัน | อย่างใดอย่างหนึ่งแต่ไม่ใช่ทั้งคู่ |
| `cv.bitwise_not(a)` | input เป็นสีดำ | Inversion |

```widget
bitwiseviz
```

> [!compare] เหมือนกระจกสีสองแผ่นที่ซ้อนกันบางส่วน AND คือส่วนที่แสงลอดทั้งสองแผ่นพร้อมกัน OR คือทุกอย่างที่แผ่นใดแผ่นหนึ่งปล่อยผ่าน XOR คือแสงที่ลอดแค่แผ่นเดียวพอดี NOT คือสลับกระจกกับผนัง

> [!more] Code: สร้างรูปสองรูป
> รูปสองรูปในแผนภาพสร้างด้วย OpenCV ไม่กี่บรรทัด: canvas สีดำ แล้ววาดรูปทรงขาวทึบลงไป (`thickness=-1` คือเติมสีเต็ม)
>
> ```python
> rectangle = np.zeros((400, 400), dtype='uint8')
> cv.rectangle(rectangle, (30, 30), (370, 370), 255, thickness=-1)   # filled square
>
> circle = np.zeros((400, 400), dtype='uint8')
> cv.circle(circle, (200, 200), 200, 255, thickness=-1)              # filled circle
>
> cv.imshow('AND (intersection)', cv.bitwise_and(rectangle, circle))
> cv.imshow('OR (union)',         cv.bitwise_or(rectangle, circle))
> cv.imshow('XOR (non-overlap)',  cv.bitwise_xor(rectangle, circle))
> cv.imshow('NOT (inverted)',     cv.bitwise_not(rectangle))
> ```

## Masking: เก็บแค่บางบริเวณ

argument `mask` (ใส่หรือไม่ก็ได้) ทำ operation เฉพาะตรงที่ mask เป็นสีขาว เคล็ดลับในการตัดบริเวณออกจากภาพคือ AND ภาพกับตัวมันเองผ่าน mask: and ภาพกับตัวเองไม่เปลี่ยนอะไร ผลจึงมาจาก mask อย่างเดียว pixel ใต้สีขาวรอด pixel ใต้สีดำกลายเป็นดำ ใช้ `bitwise_not` กับ mask จะสลับว่าส่วนไหนรอด

```python
masked = cv.bitwise_and(img, img, mask=circle_mask)       # keep the circle
hidden = cv.bitwise_and(img, img, mask=cv.bitwise_not(circle_mask))   # remove it
```

## สร้าง mask จากสี

mask จาก `cv.inRange` เสียบใช้ตรงนี้ได้เลย เก็บทุก pixel สีเขียวของภาพ:

```python
mask   = cv.inRange(hsv, lower_green, upper_green)
result = cv.bitwise_and(img, img, mask=mask)
```

> [!more] สรุปสั้น: หลายสีพร้อมกัน และบทเรียนเรื่องใบหน้า
> ถ้าจะเก็บ **หลายสีพร้อมกัน** สร้าง mask สีละอัน แล้วรวมด้วย `bitwise_or` บทเรื่องเส้นเลนสีขาว เหลือง และเขียวทำแบบนี้:
>
> ```python
> pre    = cv.bitwise_or(mask_yellow, mask_green)
> pre2   = cv.bitwise_or(pre, white_mask)                  # yellow OR green OR white
> result = cv.bitwise_and(test, test, mask=pre2)
> ```
>
> บทเรื่องใบหน้าใช้แบบเดียวกันสองทิศทาง วาดวงรีทึบบน mask สีดำตรงใบหน้า แล้ว `bitwise_and` กับ mask เพื่อ **แสดงแค่ใบหน้า** หรือใช้ `bitwise_not(mask)` เพื่อ **ซ่อนใบหน้า** และเก็บส่วนอื่นไว้

## ลองทำดู

1. สี่เหลี่ยมกับวงกลมซ้อนกันตรงกลาง operation ไหนเหลือแค่ส่วนที่ซ้อน
2. จะกลับ mask ให้เก็บพื้นหลังแทนวัตถุได้อย่างไร
3. มี mask แยกของเส้นเลนสีเหลืองและสีขาว function ไหนรวมเป็นอันเดียว
4. ทำไม `cv.bitwise_and(img, img, mask=m)` ใช้ภาพเดียวกันสองครั้ง

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| Mask | แผ่นฉลุ | ดำกั้น ขาวปล่อยภาพผ่าน |
| `bitwise_and` | แสงลอดกระจกสองแผ่นพร้อมกัน | ขาวเฉพาะตรงที่ขาวทั้งคู่ |
| `bitwise_or` | แสงลอดแผ่นใดแผ่นหนึ่ง | ขาวตรงที่ขาวอย่างน้อยหนึ่ง |
| `bitwise_xor` | แสงลอดแค่แผ่นเดียว | ขาวตรงที่ต่างกัน |
| `bitwise_not` | สลับกระจกกับผนัง | กลับดำเป็นขาว |
| argument `mask=` | กดแผ่นฉลุลงไป | ทำ operation เฉพาะตรงที่ mask ขาว |
